import React, { useState, useEffect } from "react";
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import PaginationComponent from "../component/PaginationComponent.jsx";
import { useNavigate } from "react-router-dom";
import { Table, Container, Button, Alert } from 'react-bootstrap';
import './FormStyles.css';

const ManageClientPage = () => {
    const [clients, setClients] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const itemsPerPage = 10;

    useEffect(() => {
        const getClients = async () => {
            try {
                const clientData = await ApiService.getAllClients();
                
                if (clientData && clientData.clients && Array.isArray(clientData.clients)) {
                    setTotalPages(Math.ceil(clientData.clients.length / itemsPerPage));
                    setClients(
                        clientData.clients.slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                        )
                    );
                } else {
                    setClients([]);
                    setTotalPages(0);
                    showMessage("API response did not contain a valid client array.");
                }
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error getting clients: " + error
                );
            }
        };
        getClients();
    }, [currentPage]);

    const handleDeleteClient = async (clientId) => {
        if (window.confirm("Are you sure you want to delete this client?")) {
            try {
                await ApiService.deleteClient(clientId);
                showMessage("Client successfully deleted");
                window.location.reload();
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error deleting client: " + error
                );
            }
        }
    };

    const showMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => {
            setMessage("");
        }, 4000);
    };

    return (
        <Layout className="manage-page-grid-container">
            {message && <Alert variant="info">{message}</Alert>}
            <Container className="marginzero">
                {/* CORRECTED: Using a direct inline style to ensure alignment. */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h4 className="m-0">Manage Clients</h4>
                    <Button
                        variant="primary"
                        onClick={() => navigate("/add-client")}
                    >
                        Add Client
                    </Button>
                </div>
                {clients.length > 0 ? (
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>Client Name</th>
                                <th>Company Name</th>
                                <th>Address</th>
                                <th>City</th>
                                <th>GST No.</th>
                                <th>Email</th>
                                <th>Mobile No.</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.map((client) => (
                                <tr key={client.id}>
                                    <td>{client.name}</td>
                                    <td>{client.companyName}</td>
                                    <td>{client.address}</td>
                                    <td>{client.city}</td>
                                    <td>{client.gstNo}</td>
                                    <td>{client.email}</td>
                                    <td>{client.phoneNumber}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Button className="btn-margin"
                                                variant="warning"
                                                size="sm"
                                                onClick={() => navigate(`/edit-client/${client.id}`)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleDeleteClient(client.id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                ) : (
                    <div className="alert alert-warning text-center mt-4">
                        No clients found.
                    </div>
                )}
            </Container>
            <div className="pagination-container">
                <PaginationComponent
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </Layout>
    );
};

export default ManageClientPage;
