package com.personnel.controller;

import com.personnel.business.LeaveRequestBusiness;
import com.personnel.dto.ApiResponse;
import com.personnel.dto.LeaveRequestDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveRequestController {

    private final LeaveRequestBusiness leaveRequestBusiness;

    public LeaveRequestController(LeaveRequestBusiness leaveRequestBusiness) {
        this.leaveRequestBusiness = leaveRequestBusiness;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<LeaveRequestDTO>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(leaveRequestBusiness.getAllLeaveRequests()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<LeaveRequestDTO>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(leaveRequestBusiness.getLeaveRequestById(id)));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<List<LeaveRequestDTO>>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(ApiResponse.success(leaveRequestBusiness.getLeaveRequestsByEmployee(employeeId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<LeaveRequestDTO>> create(@RequestBody LeaveRequestDTO dto) {
        return ResponseEntity
                .ok(ApiResponse.success("Leave request created", leaveRequestBusiness.createLeaveRequest(dto)));
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<ApiResponse<LeaveRequestDTO>> approve(@PathVariable Long id) {
        return ResponseEntity
                .ok(ApiResponse.success("Leave request approved", leaveRequestBusiness.approveLeaveRequest(id)));
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<ApiResponse<LeaveRequestDTO>> reject(@PathVariable Long id) {
        return ResponseEntity
                .ok(ApiResponse.success("Leave request rejected", leaveRequestBusiness.rejectLeaveRequest(id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        leaveRequestBusiness.deleteLeaveRequest(id);
        return ResponseEntity.ok(ApiResponse.success("Leave request deleted", null));
    }
}
