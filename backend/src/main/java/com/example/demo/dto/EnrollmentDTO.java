package com.example.demo.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class EnrollmentDTO {
    private Long id;
    private Long userId;
    private String username;
    private Long courseId;
    private String courseTitle;
    private LocalDateTime enrolledAt;
}
