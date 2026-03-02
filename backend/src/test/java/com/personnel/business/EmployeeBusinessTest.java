package com.personnel.business;

import com.personnel.dto.EmployeeDTO;
import com.personnel.entity.Department;
import com.personnel.entity.Employee;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.DepartmentRepository;
import com.personnel.repository.EmployeeRepository;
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
class EmployeeBusinessTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private DepartmentRepository departmentRepository;

    @InjectMocks
    private EmployeeBusiness employeeBusiness;

    private Employee employee;
    private Department department;

    @BeforeEach
    void setUp() {
        department = Department.builder().id(1L).name("IT").description("IT Department").build();
        employee = Employee.builder()
                .id(1L)
                .firstName("John")
                .lastName("Doe")
                .email("john@example.com")
                .phone("0612345678")
                .position("Developer")
                .salary(50000.0)
                .hireDate(LocalDate.of(2023, 1, 15))
                .status(Employee.EmployeeStatus.ACTIVE)
                .department(department)
                .build();
    }

    @Test
    void getAllEmployees_ReturnsListOfDTOs() {
        when(employeeRepository.findAll()).thenReturn(Arrays.asList(employee));

        List<EmployeeDTO> result = employeeBusiness.getAllEmployees();

        assertEquals(1, result.size());
        assertEquals("John", result.get(0).getFirstName());
        assertEquals("IT", result.get(0).getDepartmentName());
        verify(employeeRepository, times(1)).findAll();
    }

    @Test
    void getEmployeeById_Found_ReturnsDTO() {
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));

        EmployeeDTO result = employeeBusiness.getEmployeeById(1L);

        assertNotNull(result);
        assertEquals("John", result.getFirstName());
        assertEquals("Doe", result.getLastName());
    }

    @Test
    void getEmployeeById_NotFound_ThrowsException() {
        when(employeeRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> employeeBusiness.getEmployeeById(99L));
    }

    @Test
    void createEmployee_Success() {
        EmployeeDTO dto = EmployeeDTO.builder()
                .firstName("Jane")
                .lastName("Smith")
                .email("jane@example.com")
                .position("Designer")
                .salary(45000.0)
                .status("ACTIVE")
                .departmentId(1L)
                .build();

        Employee saved = Employee.builder()
                .id(2L)
                .firstName("Jane")
                .lastName("Smith")
                .email("jane@example.com")
                .position("Designer")
                .salary(45000.0)
                .status(Employee.EmployeeStatus.ACTIVE)
                .department(department)
                .build();

        when(departmentRepository.findById(1L)).thenReturn(Optional.of(department));
        when(employeeRepository.save(any(Employee.class))).thenReturn(saved);

        EmployeeDTO result = employeeBusiness.createEmployee(dto);

        assertNotNull(result);
        assertEquals(2L, result.getId());
        assertEquals("Jane", result.getFirstName());
    }

    @Test
    void updateEmployee_Success() {
        EmployeeDTO dto = EmployeeDTO.builder()
                .firstName("John")
                .lastName("Updated")
                .email("john@example.com")
                .position("Senior Developer")
                .salary(60000.0)
                .status("ACTIVE")
                .departmentId(1L)
                .build();

        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        when(departmentRepository.findById(1L)).thenReturn(Optional.of(department));
        when(employeeRepository.save(any(Employee.class))).thenReturn(employee);

        EmployeeDTO result = employeeBusiness.updateEmployee(1L, dto);

        assertNotNull(result);
        verify(employeeRepository).save(any(Employee.class));
    }

    @Test
    void deleteEmployee_Success() {
        when(employeeRepository.existsById(1L)).thenReturn(true);

        employeeBusiness.deleteEmployee(1L);

        verify(employeeRepository).deleteById(1L);
    }

    @Test
    void deleteEmployee_NotFound_ThrowsException() {
        when(employeeRepository.existsById(99L)).thenReturn(false);

        assertThrows(ResourceNotFoundException.class, () -> employeeBusiness.deleteEmployee(99L));
    }

    @Test
    void searchEmployees_ReturnsMatchingResults() {
        when(employeeRepository.search("John")).thenReturn(Arrays.asList(employee));

        List<EmployeeDTO> result = employeeBusiness.searchEmployees("John");

        assertEquals(1, result.size());
        assertEquals("John", result.get(0).getFirstName());
    }
}
