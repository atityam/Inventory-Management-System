package com.MajorProject.InventoryManagementSystem.services.impl;

import com.MajorProject.InventoryManagementSystem.dtos.EmployeeDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;
import com.MajorProject.InventoryManagementSystem.exceptions.NotFoundException;
import com.MajorProject.InventoryManagementSystem.models.Employee;
import com.MajorProject.InventoryManagementSystem.repositories.EmployeeRepository;
import com.MajorProject.InventoryManagementSystem.services.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final ModelMapper modelMapper;

    @Override
    public Response createEmployee(EmployeeDTO employeeDTO) {
        Employee employee = modelMapper.map(employeeDTO, Employee.class);
        employeeRepository.save(employee);
        return Response.builder().status(200).message("Employee created successfully").build();
    }

    @Override
    public Response getAllEmployees() {
        List<Employee> employees = employeeRepository.findAll();
        List<EmployeeDTO> employeeDTOS = modelMapper.map(employees, new TypeToken<List<EmployeeDTO>>() {}.getType());
        return Response.builder().status(200).message("success").employees(employeeDTOS).build();
    }

    @Override
    public Response getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Employee not found"));
        EmployeeDTO employeeDTO = modelMapper.map(employee, EmployeeDTO.class);
        return Response.builder().status(200).message("success").employee(employeeDTO).build();
    }

    @Override
    public Response updateEmployee(Long id, EmployeeDTO employeeDTO) {
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Employee not found"));

        employeeDTO.setId(id);

        modelMapper.map(employeeDTO, existingEmployee);
        existingEmployee.setUpdatedAt(LocalDateTime.now());
        employeeRepository.save(existingEmployee);

        return Response.builder().status(200).message("Employee updated successfully").build();
    }

    @Override
    public Response deleteEmployee(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Employee not found"));
        employeeRepository.delete(employee);
        return Response.builder().status(200).message("Employee deleted successfully").build();
    }
}