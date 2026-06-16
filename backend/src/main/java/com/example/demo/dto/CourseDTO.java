package com.example.demo.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class CourseDTO {
    private Long id;
    private String title;
    private String description;
    private Double price;
    private LocalDateTime createdAt;
}
