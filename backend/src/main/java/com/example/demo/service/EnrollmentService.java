package com.example.demo.service;

import com.example.demo.dto.EnrollmentDTO;
import com.example.demo.dto.mapper.EnrollmentMapper;
import com.example.demo.entity.Course;
import com.example.demo.entity.Enrollment;
import com.example.demo.entity.User;
import com.example.demo.repository.CourseRepository;
import com.example.demo.repository.EnrollmentRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EnrollmentService {
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentMapper enrollmentMapper;

    /** ADMIN: xem tất cả enrollments */
    public Page<EnrollmentDTO> getAllEnrollments(String search, Pageable pageable) {
        if (search != null && !search.isEmpty()) {
            return enrollmentRepository.searchByUserOrCourse(search, pageable).map(enrollmentMapper::toDTO);
        }
        return enrollmentRepository.findAll(pageable).map(enrollmentMapper::toDTO);
    }

    /** USER: xem enrollments của mình */
    public Page<EnrollmentDTO> getMyEnrollments(Long userId, Pageable pageable) {
        return enrollmentRepository.findByUserId(userId, pageable).map(enrollmentMapper::toDTO);
    }

    /** USER: đăng ký khóa học */
    public EnrollmentDTO enrollCourse(Long userId, Long courseId) {
        if (enrollmentRepository.existsByUserIdAndCourseId(userId, courseId)) {
            throw new RuntimeException("You are already enrolled in this course");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Enrollment enrollment = Enrollment.builder()
                .user(user)
                .course(course)
                .build();

        return enrollmentMapper.toDTO(enrollmentRepository.save(enrollment));
    }

    /** USER: hủy enrollment của chính mình */
    public void cancelMyEnrollment(Long enrollmentId, Long userId) {
        Enrollment enrollment = enrollmentRepository.findByIdAndUserId(enrollmentId, userId)
                .orElseThrow(() -> new RuntimeException("Enrollment not found or does not belong to you"));
        enrollmentRepository.delete(enrollment);
    }

    /** ADMIN: xóa bất kỳ enrollment */
    public void deleteEnrollment(Long id) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));
        enrollmentRepository.delete(enrollment);
    }
}