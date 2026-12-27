
package com.vijay.employee_management.dto;

import com.vijay.employee_management.entity.TaskStatus;
import jakarta.validation.constraints.NotNull;

public record TaskStatusUpdateRequest(

        @NotNull(message = "Task status is required")
        TaskStatus status

) {}
