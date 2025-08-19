import React, { useState, useEffect } from "react";
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Alert } from 'react-bootstrap';
import './FormStyles.css';

const AddEditProjectPage = () => {
  const { projectId } = useParams();
  const [projectName, setProjectName] = useState("");
  const [clientName, setClientName] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (projectId) {
      setIsEditing(true);
      const fetchProject = async () => {
        try {
          const projectData = await ApiService.getProjectById(projectId);
          if (projectData.status === 200) {
            setProjectName(projectData.project.projectName);
            setClientName(projectData.project.clientName);
            setAssignedTo(projectData.project.assignedTo);
            setProjectDetails(projectData.project.projectDetails);
            setStartDate(projectData.project.startDate);
            setEndDate(projectData.project.endDate);
          } else {
            showMessage(projectData.message);
          }
        } catch (error) {
          showMessage(
            error.response?.data?.message || "Error getting project: " + error
          );
        }
      };
      fetchProject();
    }
  }, [projectId]);

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const projectData = {
      projectName,
      clientName,
      assignedTo,
      projectDetails,
      startDate,
      endDate,
    };

    try {
      if (isEditing) {
        await ApiService.updateProject(projectId, projectData);
        showMessage("Project successfully updated");
      } else {
        await ApiService.createProject(projectData);
        showMessage("Project successfully saved");
      }
      navigate("/manage-project");
    } catch (error) {
      showMessage(
        error.response?.data?.message || "Error saving project: " + error
      );
    }
  };

  return (
    <Layout>
      <Container className="my-4">
        {message && <Alert variant="info">{message}</Alert>}
        <div className="form-page-container">
          <h1>{isEditing ? "Edit Project" : "Add Project"}</h1>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Client Name</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Assigned To</label>
              <input
                type="text"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Project Details</label>
              <textarea
                rows={3}
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
            <button type="submit">
              {isEditing ? "Update Project" : "Add Project"}
            </button>
          </form>
        </div>
      </Container>
    </Layout>
  );
};

export default AddEditProjectPage;
