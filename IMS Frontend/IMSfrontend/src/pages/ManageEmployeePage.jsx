import React, { useState, useEffect } from "react";
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import PaginationComponent from "../component/PaginationComponent.jsx";
import { useNavigate } from "react-router-dom";
import { Table, Container, Button, Alert } from 'react-bootstrap';
import './FormStyles.css';

const ManageEmployeePage = () => {
    const [employees, setEmployees] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const itemsPerPage = 10;

    useEffect(() => {
        const getEmployees = async () => {
            try {
                const employeeData = await ApiService.getAllEmployees();

                if (employeeData && employeeData.employees && Array.isArray(employeeData.employees)) {
                    setTotalPages(Math.ceil(employeeData.employees.length / itemsPerPage));
                    setEmployees(
                        employeeData.employees.slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                        )
                    );
                } else {
                    setEmployees([]);
                    setTotalPages(0);
                    showMessage("API response did not contain a valid employee array.");
                }
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error getting employees: " + error
                );
            }
        };
        getEmployees();
    }, [currentPage]);

    const handleDeleteEmployee = async (employeeId) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            try {
                await ApiService.deleteEmployee(employeeId);
                showMessage("Employee successfully deleted");
                window.location.reload();
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error deleting employee: " + error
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
            <Container className="m-0">
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
    <h4 className="m-0 ">Manage Employees</h4>
    <Button
        variant="primary"
        onClick={() => navigate("/add-employee")}
    >
        Add Employee
    </Button>
</div>
                {employees.length > 0 ? (
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Mobile No.</th>
                                <th>Email</th>
                                <th>DOB</th>
                                <th>Joining Date</th>
                                <th>City</th>
                                <th>Address</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.name}</td>
                                    <td>{employee.phoneNumber}</td>
                                    <td>{employee.email}</td>
                                    <td>{employee.dob}</td>
                                    <td>{employee.joiningDate}</td>
                                    <td>{employee.city}</td>
                                    <td>{employee.address}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Button 
                                                variant="warning"
                                                size="sm"
                                                onClick={() => navigate(`/edit-employee/${employee.id}`)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleDeleteEmployee(employee.id)}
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
                        No employees found.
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

export default ManageEmployeePage;