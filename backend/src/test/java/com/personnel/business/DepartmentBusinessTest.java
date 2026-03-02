package com.personnel.business;

import com.personnel.dto.DepartmentDTO;
import com.personnel.entity.Department;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.DepartmentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DepartmentBusinessTest {

    @Mock
    private DepartmentRepository departmentRepository;

    @InjectMocks
    private DepartmentBusiness departmentBusiness;

    private Department department;

    @BeforeEach
    void setUp() {
        department = Department.builder()
                .id(1L)
                .name("IT")
                .description("IT Department")
                .employees(new ArrayList<>())
                .build();
    }

    @Test
    void getAllDepartments_ReturnsList() {
        when(departmentRepository.findAll()).thenReturn(Arrays.asList(department));

        List<DepartmentDTO> result = departmentBusiness.getAllDepartments();

        assertEquals(1, result.size());
        assertEquals("IT", result.get(0).getName());
    }

    @Test
    void getDepartmentById_Found() {
        when(departmentRepository.findById(1L)).thenReturn(Optional.of(department));

        DepartmentDTO result = departmentBusiness.getDepartmentById(1L);

        assertNotNull(result);
        assertEquals("IT", result.getName());
    }

    @Test
    void getDepartmentById_NotFound() {
        when(departmentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> departmentBusiness.getDepartmentById(99L));
    }

    @Test
    void createDepartment_Success() {
        DepartmentDTO dto = DepartmentDTO.builder().name("HR").description("Human Resources").build();
        Department saved = Department.builder().id(2L).name("HR").description("Human Resources")
                .employees(new ArrayList<>()).build();

        when(departmentRepository.save(any(Department.class))).thenReturn(saved);

        DepartmentDTO result = departmentBusiness.createDepartment(dto);

        assertEquals(2L, result.getId());
        assertEquals("HR", result.getName());
    }

    @Test
    void updateDepartment_Success() {
        DepartmentDTO dto = DepartmentDTO.builder().name("IT Updated").description("Updated desc").build();

        when(departmentRepository.findById(1L)).thenReturn(Optional.of(department));
        when(departmentRepository.save(any(Department.class))).thenReturn(department);

        DepartmentDTO result = departmentBusiness.updateDepartment(1L, dto);

        assertNotNull(result);
        verify(departmentRepository).save(any(Department.class));
    }

    @Test
    void deleteDepartment_Success() {
        when(departmentRepository.existsById(1L)).thenReturn(true);

        departmentBusiness.deleteDepartment(1L);

        verify(departmentRepository).deleteById(1L);
    }

    @Test
    void deleteDepartment_NotFound() {
        when(departmentRepository.existsById(99L)).thenReturn(false);

        assertThrows(ResourceNotFoundException.class, () -> departmentBusiness.deleteDepartment(99L));
    }
}
