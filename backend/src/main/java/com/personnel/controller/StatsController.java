package com.personnel.controller;

import com.personnel.business.StatsBusiness;
import com.personnel.dto.ApiResponse;
import com.personnel.dto.StatsDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stats")
public class StatsController {

    private final StatsBusiness statsBusiness;

    public StatsController(StatsBusiness statsBusiness) {
        this.statsBusiness = statsBusiness;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<StatsDTO>> getStats() {
        return ResponseEntity.ok(ApiResponse.success(statsBusiness.getStats()));
    }
}
