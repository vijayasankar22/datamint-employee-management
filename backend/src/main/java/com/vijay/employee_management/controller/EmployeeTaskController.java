package com.vijay.employee_management.controller;

import com.vijay.employee_management.dto.TaskHistoryResponse;
import com.vijay.employee_management.dto.TaskResponse;
import com.vijay.employee_management.dto.TaskStatusUpdateRequest;
import com.vijay.employee_management.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/employee/tasks")
public class EmployeeTaskController {
    private final TaskService taskService;

    public EmployeeTaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping("/my-tasks")
    public ResponseEntity<List<TaskResponse>> getMyTasks(Principal principal) {
        return ResponseEntity.ok(taskService.getMyTasks(principal.getName()));
    }

    @GetMapping("/{taskId}/history")
    public ResponseEntity<List<TaskHistoryResponse>> getTaskHistory(@PathVariable Long taskId,
                                                                     Principal principal) {
        return ResponseEntity.ok(taskService.getTaskHistory(taskId, principal.getName(), false));
    }

    @GetMapping("/history")
    public ResponseEntity<List<TaskHistoryResponse>> getMyTaskHistory(Principal principal) {
        return ResponseEntity.ok(taskService.getMyTaskHistory(principal.getName()));
    }

    @PatchMapping("/{taskId}/status")
    public ResponseEntity<TaskResponse> updateTaskStatus(
            @PathVariable Long taskId,
            @Valid @RequestBody TaskStatusUpdateRequest request,
            Principal principal) {
        return ResponseEntity.ok(taskService.updateTaskStatus(
                taskId, request, principal.getName()));
    }
}
