package com.MajorProject.InventoryManagementSystem.services;

import com.MajorProject.InventoryManagementSystem.dtos.ClientDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;

public interface ClientService {
    Response createClient(ClientDTO clientDTO);
    Response getAllClients();
    Response getClientById(Long id);
    Response updateClient(Long id, ClientDTO clientDTO);
    Response deleteClient(Long id);
}