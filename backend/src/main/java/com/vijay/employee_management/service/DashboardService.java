
package com.vijay.employee_management.service;

import com.vijay.employee_management.dto.DashboardResponse;
import com.vijay.employee_management.entity.Employee;
import com.vijay.employee_management.entity.TaskStatus;
import com.vijay.employee_management.repository.EmployeeRepository;
import com.vijay.employee_management.repository.TaskRepository;

import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final EmployeeRepository employeeRepository;
    private final TaskRepository taskRepository;

    public DashboardService(
            EmployeeRepository employeeRepository,
            TaskRepository taskRepository) {

        this.employeeRepository = employeeRepository;
        this.taskRepository = taskRepository;
    }

    // Admin dashboard
    public DashboardResponse getAdminDashboard() {

        return new DashboardResponse(
                employeeRepository.count(),
                taskRepository.count(),
                taskRepository.countByStatus(TaskStatus.PENDING),
                taskRepository.countByStatus(TaskStatus.IN_PROGRESS),
                taskRepository.countByStatus(TaskStatus.COMPLETED)
        );
    }

    // Employee dashboard
    public DashboardResponse getEmployeeDashboard(String email) {

        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Employee not found"));

        Long employeeId = employee.getId();

        return new DashboardResponse(
                0,
                taskRepository.countByAssignedToId(employeeId),
                taskRepository.countByAssignedToIdAndStatus(
                        employeeId, TaskStatus.PENDING),
                taskRepository.countByAssignedToIdAndStatus(
                        employeeId, TaskStatus.IN_PROGRESS),
                taskRepository.countByAssignedToIdAndStatus(
                        employeeId, TaskStatus.COMPLETED)
        );
    }
}
