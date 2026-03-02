package com.personnel.business;

import com.personnel.dto.ProjectDTO;
import com.personnel.entity.Employee;
import com.personnel.entity.Project;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.EmployeeRepository;
import com.personnel.repository.ProjectRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjectBusinessTest {

    @Mock
    private ProjectRepository projectRepository;

    @Mock
    private EmployeeRepository employeeRepository;

    @InjectMocks
    private ProjectBusiness projectBusiness;

    private Project project;
    private Employee employee;

    @BeforeEach
    void setUp() {
        employee = Employee.builder().id(1L).firstName("John").lastName("Doe")
                .email("john@test.com").status(Employee.EmployeeStatus.ACTIVE).build();

        project = Project.builder()
                .id(1L)
                .name("Project Alpha")
                .description("Test project")
                .startDate(LocalDate.of(2024, 1, 1))
                .endDate(LocalDate.of(2024, 12, 31))
                .status(Project.ProjectStatus.ACTIVE)
                .progress(50)
                .employees(new HashSet<>())
                .build();
    }

    @Test
    void getAllProjects_ReturnsList() {
        when(projectRepository.findAll()).thenReturn(Arrays.asList(project));

        List<ProjectDTO> result = projectBusiness.getAllProjects();

        assertEquals(1, result.size());
        assertEquals("Project Alpha", result.get(0).getName());
    }

    @Test
    void createProject_Success() {
        ProjectDTO dto = ProjectDTO.builder()
                .name("New Project").description("desc")
                .startDate(LocalDate.now()).status("ACTIVE").progress(0).build();

        when(projectRepository.save(any(Project.class))).thenReturn(project);

        ProjectDTO result = projectBusiness.createProject(dto);

        assertNotNull(result);
        assertEquals("Project Alpha", result.getName());
    }

    @Test
    void assignEmployee_Success() {
        when(projectRepository.findById(1L)).thenReturn(Optional.of(project));
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        when(projectRepository.save(any(Project.class))).thenReturn(project);

        ProjectDTO result = projectBusiness.assignEmployee(1L, 1L);

        assertNotNull(result);
        verify(projectRepository).save(any(Project.class));
    }

    @Test
    void deleteProject_NotFound() {
        when(projectRepository.existsById(99L)).thenReturn(false);

        assertThrows(ResourceNotFoundException.class, () -> projectBusiness.deleteProject(99L));
    }
}
