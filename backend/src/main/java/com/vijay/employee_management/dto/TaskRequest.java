
package com.vijay.employee_management.dto;

import com.vijay.employee_management.entity.TaskPriority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record TaskRequest(

        @NotBlank(message = "Task title is required")
        String title,

        String description,

        @NotNull(message = "Employee ID is required")
        Long assignedToId,

        @NotNull(message = "Priority is required")
        TaskPriority priority,

        @NotNull(message = "Deadline is required")
        LocalDate deadline

) {}
