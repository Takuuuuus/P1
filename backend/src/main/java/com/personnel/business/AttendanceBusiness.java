package com.personnel.business;

import com.personnel.dto.AttendanceDTO;
import com.personnel.entity.Attendance;
import com.personnel.entity.Employee;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.AttendanceRepository;
import com.personnel.repository.EmployeeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AttendanceBusiness {

    private static final Logger logger = LoggerFactory.getLogger(AttendanceBusiness.class);
    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceBusiness(AttendanceRepository attendanceRepository, EmployeeRepository employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<AttendanceDTO> getAllAttendances() {
        logger.info("Fetching all attendances");
        return attendanceRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getAttendancesByEmployee(Long employeeId) {
        logger.info("Fetching attendances for employee: {}", employeeId);
        return attendanceRepository.findByEmployeeId(employeeId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getAttendancesByDate(LocalDate date) {
        logger.info("Fetching attendances for date: {}", date);
        return attendanceRepository.findByDate(date).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public AttendanceDTO createAttendance(AttendanceDTO dto) {
        logger.info("Recording attendance for employee: {}", dto.getEmployeeId());
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee", dto.getEmployeeId()));

        Attendance attendance = Attendance.builder()
                .employee(employee)
                .date(dto.getDate() != null ? dto.getDate() : LocalDate.now())
                .checkIn(dto.getCheckIn())
                .checkOut(dto.getCheckOut())
                .status(dto.getStatus() != null ? Attendance.AttendanceStatus.valueOf(dto.getStatus())
                        : Attendance.AttendanceStatus.PRESENT)
                .build();

        Attendance saved = attendanceRepository.save(attendance);
        logger.info("Attendance recorded with id: {}", saved.getId());
        return toDTO(saved);
    }

    public AttendanceDTO updateAttendance(Long id, AttendanceDTO dto) {
        logger.info("Updating attendance: {}", id);
        Attendance attendance = attendanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Attendance", id));

        attendance.setCheckIn(dto.getCheckIn());
        attendance.setCheckOut(dto.getCheckOut());
        attendance.setStatus(Attendance.AttendanceStatus.valueOf(dto.getStatus()));

        Attendance updated = attendanceRepository.save(attendance);
        logger.info("Attendance updated: {}", id);
        return toDTO(updated);
    }

    public void deleteAttendance(Long id) {
        logger.info("Deleting attendance: {}", id);
        if (!attendanceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Attendance", id);
        }
        attendanceRepository.deleteById(id);
    }

    private AttendanceDTO toDTO(Attendance a) {
        return AttendanceDTO.builder()
                .id(a.getId())
                .employeeId(a.getEmployee().getId())
                .employeeName(a.getEmployee().getFirstName() + " " + a.getEmployee().getLastName())
                .date(a.getDate())
                .checkIn(a.getCheckIn())
                .checkOut(a.getCheckOut())
                .status(a.getStatus().name())
                .build();
    }
}
