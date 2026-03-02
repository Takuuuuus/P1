package com.personnel.controller;

import com.personnel.business.AttendanceBusiness;
import com.personnel.dto.ApiResponse;
import com.personnel.dto.AttendanceDTO;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendances")
public class AttendanceController {

    private final AttendanceBusiness attendanceBusiness;

    public AttendanceController(AttendanceBusiness attendanceBusiness) {
        this.attendanceBusiness = attendanceBusiness;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(attendanceBusiness.getAllAttendances()));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(ApiResponse.success(attendanceBusiness.getAttendancesByEmployee(employeeId)));
    }

    @GetMapping("/date/{date}")
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getByDate(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return ResponseEntity.ok(ApiResponse.success(attendanceBusiness.getAttendancesByDate(date)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<AttendanceDTO>> create(@RequestBody AttendanceDTO dto) {
        return ResponseEntity.ok(ApiResponse.success("Attendance recorded", attendanceBusiness.createAttendance(dto)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AttendanceDTO>> update(@PathVariable Long id, @RequestBody AttendanceDTO dto) {
        return ResponseEntity
                .ok(ApiResponse.success("Attendance updated", attendanceBusiness.updateAttendance(id, dto)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        attendanceBusiness.deleteAttendance(id);
        return ResponseEntity.ok(ApiResponse.success("Attendance deleted", null));
    }
}
