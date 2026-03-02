package com.personnel.business;

import com.personnel.dto.DepartmentDTO;
import com.personnel.entity.Department;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.DepartmentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class DepartmentBusiness {

    private static final Logger logger = LoggerFactory.getLogger(DepartmentBusiness.class);
    private final DepartmentRepository departmentRepository;

    public DepartmentBusiness(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    public List<DepartmentDTO> getAllDepartments() {
        logger.info("Fetching all departments");
        return departmentRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public DepartmentDTO getDepartmentById(Long id) {
        logger.info("Fetching department with id: {}", id);
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", id));
        return toDTO(department);
    }

    public DepartmentDTO createDepartment(DepartmentDTO dto) {
        logger.info("Creating department: {}", dto.getName());
        Department department = Department.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .build();
        Department saved = departmentRepository.save(department);
        logger.info("Department created with id: {}", saved.getId());
        return toDTO(saved);
    }

    public DepartmentDTO updateDepartment(Long id, DepartmentDTO dto) {
        logger.info("Updating department with id: {}", id);
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", id));

        department.setName(dto.getName());
        department.setDescription(dto.getDescription());

        Department updated = departmentRepository.save(department);
        logger.info("Department updated: {}", id);
        return toDTO(updated);
    }

    public void deleteDepartment(Long id) {
        logger.info("Deleting department with id: {}", id);
        if (!departmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Department", id);
        }
        departmentRepository.deleteById(id);
        logger.info("Department deleted: {}", id);
    }

    private DepartmentDTO toDTO(Department d) {
        return DepartmentDTO.builder()
                .id(d.getId())
                .name(d.getName())
                .description(d.getDescription())
                .employeeCount(d.getEmployees() != null ? d.getEmployees().size() : 0)
                .build();
    }
}
