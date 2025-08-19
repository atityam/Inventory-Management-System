package com.MajorProject.InventoryManagementSystem.services.impl;

import com.MajorProject.InventoryManagementSystem.dtos.ClientDTO;
import com.MajorProject.InventoryManagementSystem.dtos.Response;
import com.MajorProject.InventoryManagementSystem.exceptions.NotFoundException;
import com.MajorProject.InventoryManagementSystem.models.Client;
import com.MajorProject.InventoryManagementSystem.repositories.ClientRepository;
import com.MajorProject.InventoryManagementSystem.services.ClientService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final ModelMapper modelMapper;

    @Override
    public Response createClient(ClientDTO clientDTO) {
        Client client = modelMapper.map(clientDTO, Client.class);
        clientRepository.save(client);
        return Response.builder().status(200).message("Client created successfully").build();
    }

    @Override
    public Response getAllClients() {
        List<Client> clients = clientRepository.findAll();
        List<ClientDTO> clientDTOS = modelMapper.map(clients, new TypeToken<List<ClientDTO>>() {}.getType());
        return Response.builder().status(200).message("success").clients(clientDTOS).build();
    }

    @Override
    public Response getClientById(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Client not found"));
        ClientDTO clientDTO = modelMapper.map(client, ClientDTO.class);
        return Response.builder().status(200).message("success").client(clientDTO).build();
    }

    @Override
    public Response updateClient(Long id, ClientDTO clientDTO) {
        // CORRECTED: Find the existing client first
        Client existingClient = clientRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Client not found"));

        // Ensure the ID from the path is set on the DTO before mapping
        clientDTO.setId(id);

        // Map the DTO data onto the existing client instance
        modelMapper.map(clientDTO, existingClient);
        existingClient.setUpdatedAt(LocalDateTime.now());
        clientRepository.save(existingClient);

        return Response.builder().status(200).message("Client updated successfully").build();
    }

    @Override
    public Response deleteClient(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Client not found"));
        clientRepository.delete(client);
        return Response.builder().status(200).message("Client deleted successfully").build();
    }
}