
package com.vijay.employee_management.controller;

import com.vijay.employee_management.dto.DashboardResponse;
import com.vijay.employee_management.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // Admin dashboard
    @GetMapping("/admin/dashboard")
    public ResponseEntity<DashboardResponse> getAdminDashboard() {

        return ResponseEntity.ok(
                dashboardService.getAdminDashboard()
        );
    }

    // Employee dashboard
    @GetMapping("/employee/dashboard")
    public ResponseEntity<DashboardResponse> getEmployeeDashboard(
            Principal principal) {

        return ResponseEntity.ok(
                dashboardService.getEmployeeDashboard(
                        principal.getName())
        );
    }
}
