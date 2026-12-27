
package com.vijay.employee_management.dto;

import java.time.LocalDate;

public record EmployeeResponse(
        Long id,
        String employeeCode,
        String name,
        String email,
        String department,
        String designation,
        LocalDate joiningDate
) {}
