package com.personnel.business;

import com.personnel.dto.LeaveRequestDTO;
import com.personnel.entity.Employee;
import com.personnel.entity.LeaveRequest;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.EmployeeRepository;
import com.personnel.repository.LeaveRequestRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class LeaveRequestBusiness {

    private static final Logger logger = LoggerFactory.getLogger(LeaveRequestBusiness.class);
    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;

    public LeaveRequestBusiness(LeaveRequestRepository leaveRequestRepository, EmployeeRepository employeeRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<LeaveRequestDTO> getAllLeaveRequests() {
        logger.info("Fetching all leave requests");
        return leaveRequestRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public LeaveRequestDTO getLeaveRequestById(Long id) {
        logger.info("Fetching leave request: {}", id);
        LeaveRequest lr = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LeaveRequest", id));
        return toDTO(lr);
    }

    public List<LeaveRequestDTO> getLeaveRequestsByEmployee(Long employeeId) {
        logger.info("Fetching leave requests for employee: {}", employeeId);
        return leaveRequestRepository.findByEmployeeId(employeeId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public LeaveRequestDTO createLeaveRequest(LeaveRequestDTO dto) {
        logger.info("Creating leave request for employee: {}", dto.getEmployeeId());
        Employee employee = employeeRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee", dto.getEmployeeId()));

        LeaveRequest lr = LeaveRequest.builder()
                .employee(employee)
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .type(LeaveRequest.LeaveType.valueOf(dto.getType()))
                .reason(dto.getReason())
                .status(LeaveRequest.LeaveStatus.PENDING)
                .build();

        LeaveRequest saved = leaveRequestRepository.save(lr);
        logger.info("Leave request created with id: {}", saved.getId());
        return toDTO(saved);
    }

    public LeaveRequestDTO approveLeaveRequest(Long id) {
        logger.info("Approving leave request: {}", id);
        LeaveRequest lr = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LeaveRequest", id));
        lr.setStatus(LeaveRequest.LeaveStatus.APPROVED);
        return toDTO(leaveRequestRepository.save(lr));
    }

    public LeaveRequestDTO rejectLeaveRequest(Long id) {
        logger.info("Rejecting leave request: {}", id);
        LeaveRequest lr = leaveRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("LeaveRequest", id));
        lr.setStatus(LeaveRequest.LeaveStatus.REJECTED);
        return toDTO(leaveRequestRepository.save(lr));
    }

    public void deleteLeaveRequest(Long id) {
        logger.info("Deleting leave request: {}", id);
        if (!leaveRequestRepository.existsById(id)) {
            throw new ResourceNotFoundException("LeaveRequest", id);
        }
        leaveRequestRepository.deleteById(id);
    }

    private LeaveRequestDTO toDTO(LeaveRequest lr) {
        return LeaveRequestDTO.builder()
                .id(lr.getId())
                .employeeId(lr.getEmployee().getId())
                .employeeName(lr.getEmployee().getFirstName() + " " + lr.getEmployee().getLastName())
                .startDate(lr.getStartDate())
                .endDate(lr.getEndDate())
                .type(lr.getType().name())
                .reason(lr.getReason())
                .status(lr.getStatus().name())
                .build();
    }
}
