package com.MajorProject.InventoryManagementSystem.services;
import com.MajorProject.InventoryManagementSystem.dtos.CategoryDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;

public interface CategoryService {

    Response createCategory(CategoryDTO categoryDTO);

    Response getAllCategories();

    Response getCategoryById(Long id);

    Response updateCategory(Long id, CategoryDTO categoryDTO);

    Response deleteCategory(Long id);
}
