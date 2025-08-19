import React, { useState, useEffect } from "react";
// Corrected import paths
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import PaginationComponent from "../component/PaginationComponent.jsx";
import { useNavigate } from "react-router-dom";
import { Table, Container, Button } from 'react-bootstrap';
import '../pages/ManagePages.css';

const ManageProjectPage = () => {
    const [projects, setProjects] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const itemsPerPage = 10;

    useEffect(() => {
        const getProjects = async () => {
            try {
                const projectData = await ApiService.getAllProjects();

                if (projectData && projectData.projects && Array.isArray(projectData.projects)) {
                    setTotalPages(Math.ceil(projectData.projects.length / itemsPerPage));
                    setProjects(
                        projectData.projects.slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                        )
                    );
                } else {
                    setProjects([]);
                    setTotalPages(0);
                    showMessage("API response did not contain a valid project array.");
                }
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error getting projects: " + error
                );
            }
        };
        getProjects();
    }, [currentPage]);

    const handleDeleteProject = async (projectId) => {
        if (window.confirm("Are you sure you want to delete this project?")) {
            try {
                await ApiService.deleteProject(projectId);
                showMessage("Project successfully deleted");
                window.location.reload();
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error deleting project: " + error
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
            {message && <div className="alert alert-info">{message}</div>}
            <Container className="my-4">
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
    <h4 className="m-0">Manage Projects</h4>
    <Button
        variant="primary"
        onClick={() => navigate("/add-project")}
    >
        Add Project
    </Button>
</div>
                {projects.length > 0 ? (
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>Project Name</th>
                                <th>Client Name</th>
                                <th>Assigned To</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project) => (
                                <tr key={project.id}>
                                    <td>{project.projectName}</td>
                                    <td>{project.clientName}</td>
                                    <td>{project.assignedTo}</td>
                                    <td>{project.startDate}</td>
                                    <td>{project.endDate}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Button
                                                className="btn-margin"
                                                variant="warning"
                                                size="sm"
                                                onClick={() => navigate(`/edit-project/${project.id}`)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleDeleteProject(project.id)}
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
                        No projects found.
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

export default ManageProjectPage;
