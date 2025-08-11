package com.MajorProject.InventoryManagementSystem.services;
import com.MajorProject.InventoryManagementSystem.dtos.LoginRequest;
import com.MajorProject.InventoryManagementSystem.dtos.RegisterRequest;
import com.MajorProject.InventoryManagementSystem.dtos.Response;
import com.MajorProject.InventoryManagementSystem.dtos.UserDTO;
import com.MajorProject.InventoryManagementSystem.models.User;

public interface UserService {
    Response registerUser(RegisterRequest registerRequest);

    Response loginUser(LoginRequest loginRequest);

    Response getAllUsers();

    User getCurrentLoggedInUser();

    Response getUserById(Long id);

    Response updateUser(Long id, UserDTO userDTO);

    Response deleteUser(Long id);

    Response getUserTransactions(Long id);
}
