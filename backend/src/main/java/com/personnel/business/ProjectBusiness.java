package com.personnel.business;

import com.personnel.dto.ProjectDTO;
import com.personnel.entity.Employee;
import com.personnel.entity.Project;
import com.personnel.exception.ResourceNotFoundException;
import com.personnel.repository.EmployeeRepository;
import com.personnel.repository.ProjectRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProjectBusiness {

    private static final Logger logger = LoggerFactory.getLogger(ProjectBusiness.class);
    private final ProjectRepository projectRepository;
    private final EmployeeRepository employeeRepository;

    public ProjectBusiness(ProjectRepository projectRepository, EmployeeRepository employeeRepository) {
        this.projectRepository = projectRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<ProjectDTO> getAllProjects() {
        logger.info("Fetching all projects");
        return projectRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ProjectDTO getProjectById(Long id) {
        logger.info("Fetching project: {}", id);
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
        return toDTO(project);
    }

    public ProjectDTO createProject(ProjectDTO dto) {
        logger.info("Creating project: {}", dto.getName());
        Project project = Project.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .startDate(dto.getStartDate())
                .endDate(dto.getEndDate())
                .status(dto.getStatus() != null ? Project.ProjectStatus.valueOf(dto.getStatus())
                        : Project.ProjectStatus.ACTIVE)
                .progress(dto.getProgress() != null ? dto.getProgress() : 0)
                .build();

        Project saved = projectRepository.save(project);
        logger.info("Project created with id: {}", saved.getId());
        return toDTO(saved);
    }

    public ProjectDTO updateProject(Long id, ProjectDTO dto) {
        logger.info("Updating project: {}", id);
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));

        project.setName(dto.getName());
        project.setDescription(dto.getDescription());
        project.setStartDate(dto.getStartDate());
        project.setEndDate(dto.getEndDate());
        project.setStatus(Project.ProjectStatus.valueOf(dto.getStatus()));
        project.setProgress(dto.getProgress());

        Project updated = projectRepository.save(project);
        logger.info("Project updated: {}", id);
        return toDTO(updated);
    }

    public void deleteProject(Long id) {
        logger.info("Deleting project: {}", id);
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project", id);
        }
        projectRepository.deleteById(id);
    }

    public ProjectDTO assignEmployee(Long projectId, Long employeeId) {
        logger.info("Assigning employee {} to project {}", employeeId, projectId);
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", projectId));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", employeeId));

        project.getEmployees().add(employee);
        Project saved = projectRepository.save(project);
        logger.info("Employee {} assigned to project {}", employeeId, projectId);
        return toDTO(saved);
    }

    public ProjectDTO removeEmployee(Long projectId, Long employeeId) {
        logger.info("Removing employee {} from project {}", employeeId, projectId);
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", projectId));

        project.getEmployees().removeIf(e -> e.getId().equals(employeeId));
        Project saved = projectRepository.save(project);
        return toDTO(saved);
    }

    private ProjectDTO toDTO(Project p) {
        return ProjectDTO.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .startDate(p.getStartDate())
                .endDate(p.getEndDate())
                .status(p.getStatus().name())
                .progress(p.getProgress())
                .employeeIds(p.getEmployees().stream().map(Employee::getId).collect(Collectors.toList()))
                .employeeNames(p.getEmployees().stream()
                        .map(e -> e.getFirstName() + " " + e.getLastName())
                        .collect(Collectors.toList()))
                .build();
    }
}
