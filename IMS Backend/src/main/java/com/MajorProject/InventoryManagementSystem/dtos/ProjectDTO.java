package com.MajorProject.InventoryManagementSystem.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate; // Corrected: Import LocalDate
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ProjectDTO {

    private Long id;
    private String projectName;
    private String clientName;
    private String assignedTo;
    private String projectDetails;
    private LocalDate startDate; // Corrected: Changed to LocalDate
    private LocalDate endDate;   // Corrected: Changed to LocalDate
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}