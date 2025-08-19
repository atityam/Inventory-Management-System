package com.MajorProject.InventoryManagementSystem.services;

import com.MajorProject.InventoryManagementSystem.dtos.ProjectDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;

public interface ProjectService {
    Response createProject(ProjectDTO projectDTO);
    Response getAllProjects();
    Response getProjectById(Long id);
    Response updateProject(Long id, ProjectDTO projectDTO);
    Response deleteProject(Long id);
}