package com.vijay.employee_management.dto;

import com.vijay.employee_management.entity.Role;

public record AuthResponse(

        String token,
        String tokenType,
        Long userId,
        String name,
        String email,
        Role role

) {}