
package com.vijay.employee_management.dto;

import com.vijay.employee_management.entity.TaskPriority;
import com.vijay.employee_management.entity.TaskStatus;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record TaskResponse(
        Long id,
        String title,
        String description,
        Long assignedEmployeeId,
        String assignedEmployeeName,
        String createdBy,
        TaskPriority priority,
        TaskStatus status,
        LocalDate deadline,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}
