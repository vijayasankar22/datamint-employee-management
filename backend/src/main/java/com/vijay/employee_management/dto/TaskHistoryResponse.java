package com.vijay.employee_management.dto;

import com.vijay.employee_management.entity.TaskStatus;
import java.time.LocalDateTime;

public record TaskHistoryResponse(
        Long id,
        Long taskId,
        String taskTitle,
        String changedByName,
        String changedByEmail,
        TaskStatus oldStatus,
        TaskStatus newStatus,
        LocalDateTime changedAt
) {}
