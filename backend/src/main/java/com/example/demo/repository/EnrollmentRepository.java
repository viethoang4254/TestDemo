package com.example.demo.repository;

import com.example.demo.entity.Enrollment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    @Query("SELECT e FROM Enrollment e WHERE " +
           "LOWER(e.user.username) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.course.title) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Enrollment> searchByUserOrCourse(@Param("keyword") String keyword, Pageable pageable);

    Page<Enrollment> findByUserId(Long userId, Pageable pageable);

    boolean existsByUserIdAndCourseId(Long userId, Long courseId);

    Optional<Enrollment> findByIdAndUserId(Long id, Long userId);
}
