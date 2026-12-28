package com.vijay.employee_management.repository;

import com.vijay.employee_management.entity.TaskHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskHistoryRepository extends JpaRepository<TaskHistory, Long> {

    List<TaskHistory> findByTaskIdOrderByChangedAtDesc(Long taskId);

    List<TaskHistory> findAllByOrderByChangedAtDesc();

    List<TaskHistory> findByChangedByEmailOrderByChangedAtDesc(String email);
}
