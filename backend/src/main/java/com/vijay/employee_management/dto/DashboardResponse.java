
package com.vijay.employee_management.dto;

public record DashboardResponse(
        long totalEmployees,
        long totalTasks,
        long pendingTasks,
        long inProgressTasks,
        long completedTasks
) {}
