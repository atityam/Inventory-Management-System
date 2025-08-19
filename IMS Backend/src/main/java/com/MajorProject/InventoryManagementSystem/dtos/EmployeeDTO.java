package com.MajorProject.InventoryManagementSystem.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmployeeDTO {

    private Long id;
    private String name;
    private String email;
    private String phoneNumber;
    private LocalDate dob;
    private LocalDate joiningDate;
    private String city;
    private String address;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}