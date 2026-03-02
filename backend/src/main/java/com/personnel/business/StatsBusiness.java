package com.personnel.business;

import com.personnel.dto.StatsDTO;
import com.personnel.entity.Employee;
import com.personnel.entity.LeaveRequest;
import com.personnel.entity.Project;
import com.personnel.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class StatsBusiness {

    private static final Logger logger = LoggerFactory.getLogger(StatsBusiness.class);
    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final LeaveRequestRepository leaveRequestRepository;
    private final ProjectRepository projectRepository;

    public StatsBusiness(EmployeeRepository employeeRepository,
            DepartmentRepository departmentRepository,
            AttendanceRepository attendanceRepository,
            LeaveRequestRepository leaveRequestRepository,
            ProjectRepository projectRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.leaveRequestRepository = leaveRequestRepository;
        this.projectRepository = projectRepository;
    }

    public StatsDTO getStats() {
        logger.info("Fetching dashboard statistics");
        return StatsDTO.builder()
                .totalEmployees(employeeRepository.count())
                .activeEmployees(employeeRepository.countByStatus(Employee.EmployeeStatus.ACTIVE))
                .inactiveEmployees(employeeRepository.countByStatus(Employee.EmployeeStatus.INACTIVE))
                .onLeaveEmployees(employeeRepository.countByStatus(Employee.EmployeeStatus.ON_LEAVE))
                .totalDepartments(departmentRepository.count())
                .totalProjects(projectRepository.count())
                .activeProjects(projectRepository.countByStatus(Project.ProjectStatus.ACTIVE))
                .pendingLeaves(leaveRequestRepository.countByStatus(LeaveRequest.LeaveStatus.PENDING))
                .todayAttendances(attendanceRepository.countByDate(LocalDate.now()))
                .build();
    }
}
