package com.vijay.employee_management.service;

import com.vijay.employee_management.dto.TaskHistoryResponse;
import com.vijay.employee_management.dto.TaskRequest;
import com.vijay.employee_management.dto.TaskResponse;
import com.vijay.employee_management.dto.TaskStatusUpdateRequest;
import com.vijay.employee_management.entity.*;
import com.vijay.employee_management.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final TaskHistoryRepository taskHistoryRepository;

    public TaskService(TaskRepository taskRepository,
                       EmployeeRepository employeeRepository,
                       UserRepository userRepository,
                       TaskHistoryRepository taskHistoryRepository) {
        this.taskRepository = taskRepository;
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.taskHistoryRepository = taskHistoryRepository;
    }

    @Transactional
    public TaskResponse createTask(TaskRequest request, String adminEmail) {
        Employee employee = employeeRepository.findById(request.assignedToId())
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new IllegalArgumentException("Admin not found"));

        Task task = new Task();
        task.setTitle(request.title());
        task.setDescription(request.description());
        task.setAssignedTo(employee);
        task.setCreatedBy(admin);
        task.setPriority(request.priority());
        task.setStatus(TaskStatus.PENDING);
        task.setDeadline(request.deadline());
        return mapToResponse(taskRepository.save(task));
    }

    public List<TaskResponse> getAllTasks() {
        return taskRepository.findAll().stream().map(this::mapToResponse).toList();
    }

    public TaskResponse getTaskById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));
        return mapToResponse(task);
    }

    public List<TaskResponse> getMyTasks(String email) {
        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));
        return taskRepository.findByAssignedToId(employee.getId())
                .stream().map(this::mapToResponse).toList();
    }

    @Transactional
    public TaskResponse updateTaskStatus(Long taskId,
                                         TaskStatusUpdateRequest request,
                                         String email) {
        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));

        if (!task.getAssignedTo().getId().equals(employee.getId())) {
            throw new IllegalArgumentException("You are not authorized to update this task");
        }

        TaskStatus oldStatus = task.getStatus();
        TaskStatus newStatus = request.status();
        if (oldStatus != newStatus) {
            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));
            TaskHistory history = new TaskHistory();
            history.setTask(task);
            history.setChangedBy(user);
            history.setOldStatus(oldStatus);
            history.setNewStatus(newStatus);
            taskHistoryRepository.save(history);
            task.setStatus(newStatus);
        }
        return mapToResponse(taskRepository.save(task));
    }

    @Transactional(readOnly = true)
    public List<TaskHistoryResponse> getAllTaskHistory() {
        return taskHistoryRepository.findAllByOrderByChangedAtDesc()
                .stream().map(this::mapHistory).toList();
    }

    @Transactional(readOnly = true)
    public List<TaskHistoryResponse> getMyTaskHistory(String email) {
        return taskHistoryRepository.findByChangedByEmailOrderByChangedAtDesc(email)
                .stream().map(this::mapHistory).toList();
    }

    @Transactional(readOnly = true)
    public List<TaskHistoryResponse> getTaskHistory(Long taskId, String email, boolean admin) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));

        if (!admin) {
            Employee employee = employeeRepository.findByEmail(email)
                    .orElseThrow(() -> new IllegalArgumentException("Employee not found"));
            if (!task.getAssignedTo().getId().equals(employee.getId())) {
                throw new IllegalArgumentException("You are not authorized to view this task history");
            }
        }

        return taskHistoryRepository.findByTaskIdOrderByChangedAtDesc(taskId)
                .stream().map(this::mapHistory).toList();
    }

    private TaskHistoryResponse mapHistory(TaskHistory history) {
        return new TaskHistoryResponse(
                history.getId(),
                history.getTask().getId(),
                history.getTask().getTitle(),
                history.getChangedBy().getName(),
                history.getChangedBy().getEmail(),
                history.getOldStatus(),
                history.getNewStatus(),
                history.getChangedAt()
        );
    }

    private TaskResponse mapToResponse(Task task) {
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getAssignedTo().getId(),
                task.getAssignedTo().getName(),
                task.getCreatedBy().getName(),
                task.getPriority(),
                task.getStatus(),
                task.getDeadline(),
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }
}
