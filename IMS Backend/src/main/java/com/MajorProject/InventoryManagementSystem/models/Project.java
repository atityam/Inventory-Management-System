package com.MajorProject.InventoryManagementSystem.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate; // Corrected: Import LocalDate
import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String projectName;
    private String clientName;
    private String assignedTo;
    private String projectDetails;
    private LocalDate startDate; // Corrected: Changed to LocalDate
    private LocalDate endDate;   // Corrected: Changed to LocalDate

    private final LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

}