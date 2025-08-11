package com.MajorProject.InventoryManagementSystem.repositories;

import com.MajorProject.InventoryManagementSystem.models.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {
}