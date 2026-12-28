package com.vijay.employee_management.controller;

import com.vijay.employee_management.dto.TaskHistoryResponse;
import com.vijay.employee_management.dto.TaskRequest;
import com.vijay.employee_management.dto.TaskResponse;
import com.vijay.employee_management.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/tasks")
public class AdminTaskController {
    private final TaskService taskService;

    public AdminTaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    public ResponseEntity<TaskResponse> createTask(
            @Valid @RequestBody TaskRequest request,
            java.security.Principal principal) {
        TaskResponse response = taskService.createTask(request, principal.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks() {
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(@PathVariable Long id) {
        return ResponseEntity.ok(taskService.getTaskById(id));
    }

    @GetMapping("/{taskId}/history")
    public ResponseEntity<List<TaskHistoryResponse>> getTaskHistory(@PathVariable Long taskId,
                                                                     java.security.Principal principal) {
        return ResponseEntity.ok(taskService.getTaskHistory(taskId, principal.getName(), true));
    }

    @GetMapping("/history")
    public ResponseEntity<List<TaskHistoryResponse>> getTaskHistory() {
        return ResponseEntity.ok(taskService.getAllTaskHistory());
    }
}
