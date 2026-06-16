package com.example.demo.service;

import com.example.demo.dto.CourseDTO;
import com.example.demo.dto.mapper.CourseMapper;
import com.example.demo.entity.Course;
import com.example.demo.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CourseService {
    private final CourseRepository courseRepository;
    private final CourseMapper courseMapper;

    public Page<CourseDTO> getAllCourses(String search, Pageable pageable) {
        if (search != null && !search.isEmpty()) {
            return courseRepository.findByTitleContainingIgnoreCase(search, pageable).map(courseMapper::toDTO);
        }
        return courseRepository.findAll(pageable).map(courseMapper::toDTO);
    }

    public CourseDTO getCourseById(Long id) {
        return courseRepository.findById(id)
                .map(courseMapper::toDTO)
                .orElseThrow(() -> new RuntimeException("Course not found"));
    }

    public CourseDTO createCourse(CourseDTO dto) {
        if (courseRepository.existsByTitle(dto.getTitle())) {
            throw new RuntimeException("Course title already exists");
        }
        Course course = courseMapper.toEntity(dto);
        return courseMapper.toDTO(courseRepository.save(course));
    }

    public CourseDTO updateCourse(Long id, CourseDTO dto) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (dto.getTitle() != null) {
            if (courseRepository.existsByTitle(dto.getTitle()) && !existing.getTitle().equals(dto.getTitle())) {
                throw new RuntimeException("Course title already exists");
            }
            existing.setTitle(dto.getTitle());
        }
        if (dto.getDescription() != null) existing.setDescription(dto.getDescription());
        if (dto.getPrice() != null) existing.setPrice(dto.getPrice());

        return courseMapper.toDTO(courseRepository.save(existing));
    }

    public void deleteCourse(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        courseRepository.delete(course);
    }
}
