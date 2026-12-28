package com.vijay.employee_management.controller;

import com.vijay.employee_management.dto.UpdateNameRequest;
import com.vijay.employee_management.dto.UpdatePasswordRequest;
import com.vijay.employee_management.entity.Employee;
import com.vijay.employee_management.entity.User;
import com.vijay.employee_management.repository.EmployeeRepository;
import com.vijay.employee_management.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    public ProfileController(
            UserRepository userRepository,
            EmployeeRepository employeeRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PutMapping("/name")
    @Transactional
    public ResponseEntity<Map<String, String>> updateName(
            @Valid @RequestBody UpdateNameRequest request,
            Principal principal) {
        User user = getCurrentUser(principal);
        String name = request.name().trim();
        user.setName(name);

        employeeRepository.findByUserId(user.getId()).ifPresent(employee -> {
            employee.setName(name);
            employeeRepository.save(employee);
        });

        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Name updated successfully", "name", name));
    }

    @PutMapping("/password")
    @Transactional
    public ResponseEntity<Map<String, String>> updatePassword(
            @Valid @RequestBody UpdatePasswordRequest request,
            Principal principal) {
        User user = getCurrentUser(principal);

        if (!passwordEncoder.matches(request.currentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        if (!request.newPassword().equals(request.confirmPassword())) {
            throw new IllegalArgumentException("New password and confirmation do not match");
        }
        if (passwordEncoder.matches(request.newPassword(), user.getPassword())) {
            throw new IllegalArgumentException("New password must be different from current password");
        }

        user.setPassword(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Password updated successfully"));
    }

    private User getCurrentUser(Principal principal) {
        return userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }
}
