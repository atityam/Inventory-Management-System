package com.MajorProject.InventoryManagementSystem.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "clients")
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String companyName;
    private String address;
    private String city;
    private String gstNo;
    private String email;
    private String phoneNumber;

    private final LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;
}