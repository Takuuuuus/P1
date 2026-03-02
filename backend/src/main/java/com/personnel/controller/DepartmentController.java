package com.personnel.controller;

import com.personnel.business.DepartmentBusiness;
import com.personnel.dto.ApiResponse;
import com.personnel.dto.DepartmentDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

    private final DepartmentBusiness departmentBusiness;

    public DepartmentController(DepartmentBusiness departmentBusiness) {
        this.departmentBusiness = departmentBusiness;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<DepartmentDTO>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(departmentBusiness.getAllDepartments()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentDTO>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(departmentBusiness.getDepartmentById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<DepartmentDTO>> create(@RequestBody DepartmentDTO dto) {
        return ResponseEntity.ok(ApiResponse.success("Department created", departmentBusiness.createDepartment(dto)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentDTO>> update(@PathVariable Long id, @RequestBody DepartmentDTO dto) {
        return ResponseEntity
                .ok(ApiResponse.success("Department updated", departmentBusiness.updateDepartment(id, dto)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        departmentBusiness.deleteDepartment(id);
        return ResponseEntity.ok(ApiResponse.success("Department deleted", null));
    }
}
