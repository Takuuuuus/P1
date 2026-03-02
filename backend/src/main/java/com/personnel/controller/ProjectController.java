package com.personnel.controller;

import com.personnel.business.ProjectBusiness;
import com.personnel.dto.ApiResponse;
import com.personnel.dto.ProjectDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectBusiness projectBusiness;

    public ProjectController(ProjectBusiness projectBusiness) {
        this.projectBusiness = projectBusiness;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProjectDTO>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(projectBusiness.getAllProjects()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectDTO>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(projectBusiness.getProjectById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProjectDTO>> create(@RequestBody ProjectDTO dto) {
        return ResponseEntity.ok(ApiResponse.success("Project created", projectBusiness.createProject(dto)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectDTO>> update(@PathVariable Long id, @RequestBody ProjectDTO dto) {
        return ResponseEntity.ok(ApiResponse.success("Project updated", projectBusiness.updateProject(id, dto)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        projectBusiness.deleteProject(id);
        return ResponseEntity.ok(ApiResponse.success("Project deleted", null));
    }

    @PostMapping("/{id}/assign/{employeeId}")
    public ResponseEntity<ApiResponse<ProjectDTO>> assignEmployee(
            @PathVariable Long id, @PathVariable Long employeeId) {
        return ResponseEntity
                .ok(ApiResponse.success("Employee assigned", projectBusiness.assignEmployee(id, employeeId)));
    }

    @DeleteMapping("/{id}/remove/{employeeId}")
    public ResponseEntity<ApiResponse<ProjectDTO>> removeEmployee(
            @PathVariable Long id, @PathVariable Long employeeId) {
        return ResponseEntity
                .ok(ApiResponse.success("Employee removed", projectBusiness.removeEmployee(id, employeeId)));
    }
}
