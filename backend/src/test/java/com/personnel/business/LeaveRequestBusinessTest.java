package com.personnel.business;

import com.personnel.dto.LeaveRequestDTO;
import com.personnel.entity.Employee;
import com.personnel.entity.LeaveRequest;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.EmployeeRepository;
import com.personnel.repository.LeaveRequestRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LeaveRequestBusinessTest {

    @Mock
    private LeaveRequestRepository leaveRequestRepository;

    @Mock
    private EmployeeRepository employeeRepository;

    @InjectMocks
    private LeaveRequestBusiness leaveRequestBusiness;

    private Employee employee;
    private LeaveRequest leaveRequest;

    @BeforeEach
    void setUp() {
        employee = Employee.builder().id(1L).firstName("John").lastName("Doe")
                .email("john@test.com").status(Employee.EmployeeStatus.ACTIVE).build();

        leaveRequest = LeaveRequest.builder()
                .id(1L)
                .employee(employee)
                .startDate(LocalDate.of(2024, 3, 1))
                .endDate(LocalDate.of(2024, 3, 5))
                .type(LeaveRequest.LeaveType.ANNUAL)
                .reason("Vacation")
                .status(LeaveRequest.LeaveStatus.PENDING)
                .build();
    }

    @Test
    void getAllLeaveRequests_ReturnsList() {
        when(leaveRequestRepository.findAll()).thenReturn(Arrays.asList(leaveRequest));

        List<LeaveRequestDTO> result = leaveRequestBusiness.getAllLeaveRequests();

        assertEquals(1, result.size());
        assertEquals("PENDING", result.get(0).getStatus());
    }

    @Test
    void createLeaveRequest_Success() {
        LeaveRequestDTO dto = LeaveRequestDTO.builder()
                .employeeId(1L)
                .startDate(LocalDate.of(2024, 4, 1))
                .endDate(LocalDate.of(2024, 4, 5))
                .type("SICK")
                .reason("Illness")
                .build();

        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenReturn(leaveRequest);

        LeaveRequestDTO result = leaveRequestBusiness.createLeaveRequest(dto);

        assertNotNull(result);
        verify(leaveRequestRepository).save(any(LeaveRequest.class));
    }

    @Test
    void approveLeaveRequest_Success() {
        when(leaveRequestRepository.findById(1L)).thenReturn(Optional.of(leaveRequest));
        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenReturn(leaveRequest);

        LeaveRequestDTO result = leaveRequestBusiness.approveLeaveRequest(1L);

        assertNotNull(result);
        verify(leaveRequestRepository).save(any(LeaveRequest.class));
    }

    @Test
    void rejectLeaveRequest_Success() {
        when(leaveRequestRepository.findById(1L)).thenReturn(Optional.of(leaveRequest));
        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenReturn(leaveRequest);

        LeaveRequestDTO result = leaveRequestBusiness.rejectLeaveRequest(1L);

        assertNotNull(result);
    }

    @Test
    void approveLeaveRequest_NotFound() {
        when(leaveRequestRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> leaveRequestBusiness.approveLeaveRequest(99L));
    }
}
