package com.MajorProject.InventoryManagementSystem.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate; // Corrected import
import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phoneNumber;
    private LocalDate dob; // New field
    private LocalDate joiningDate; // New field
    private String city; // New field
    private String address; // New field

    private final LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

}