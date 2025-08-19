package com.MajorProject.InventoryManagementSystem.services;

import com.MajorProject.InventoryManagementSystem.dtos.EmployeeDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;

public interface EmployeeService {
    Response createEmployee(EmployeeDTO employeeDTO);
    Response getAllEmployees();
    Response getEmployeeById(Long id);
    Response updateEmployee(Long id, EmployeeDTO employeeDTO);
    Response deleteEmployee(Long id);
}