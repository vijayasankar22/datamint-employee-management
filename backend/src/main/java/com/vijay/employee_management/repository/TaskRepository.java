package com.vijay.employee_management.repository;
import java.util.List;
import com.vijay.employee_management.entity.Task;
import com.vijay.employee_management.entity.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TaskRepository
        extends JpaRepository<Task, Long> {

    Page<Task> findByAssignedToId(
            Long employeeId,
            Pageable pageable
    );

    long countByStatus(TaskStatus status);

    long countByAssignedToId(Long employeeId);

    List<Task> findByAssignedToId(Long employeeId);

    List<Task> findByAssignedToIdAndStatus(
            Long employeeId,
            TaskStatus status
    );

    long countByAssignedToIdAndStatus(
            Long employeeId,
            TaskStatus status
    );
}