package com.MajorProject.InventoryManagementSystem.services.impl;

import com.MajorProject.InventoryManagementSystem.dtos.ProjectDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;
import com.MajorProject.InventoryManagementSystem.exceptions.NotFoundException;
import com.MajorProject.InventoryManagementSystem.models.Project;
import com.MajorProject.InventoryManagementSystem.repositories.ProjectRepository;
import com.MajorProject.InventoryManagementSystem.services.ProjectService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final ModelMapper modelMapper;

    @Override
    public Response createProject(ProjectDTO projectDTO) {
        Project project = modelMapper.map(projectDTO, Project.class);
        projectRepository.save(project);
        return Response.builder().status(200).message("Project created successfully").build();
    }

    @Override
    public Response getAllProjects() {
        List<Project> projects = projectRepository.findAll();
        List<ProjectDTO> projectDTOS = modelMapper.map(projects, new TypeToken<List<ProjectDTO>>() {}.getType());
        return Response.builder().status(200).message("success").projects(projectDTOS).build();
    }

    @Override
    public Response getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Project not found"));
        ProjectDTO projectDTO = modelMapper.map(project, ProjectDTO.class);
        return Response.builder().status(200).message("success").project(projectDTO).build();
    }

    @Override
    public Response updateProject(Long id, ProjectDTO projectDTO) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Project not found"));
        modelMapper.map(projectDTO, project);
        project.setUpdatedAt(LocalDateTime.now());
        projectRepository.save(project);
        return Response.builder().status(200).message("Project updated successfully").build();
    }

    @Override
    public Response deleteProject(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Project not found"));
        projectRepository.delete(project);
        return Response.builder().status(200).message("Project deleted successfully").build();
    }
}