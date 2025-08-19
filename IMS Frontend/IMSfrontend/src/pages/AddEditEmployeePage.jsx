import React, { useState, useEffect } from "react";
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Form, Button, Alert } from 'react-bootstrap';
import './FormStyles.css';

const AddEditEmployeePage = () => {
    const { employeeId } = useParams();
    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [dob, setDob] = useState("");
    const [joiningDate, setJoiningDate] = useState("");
    const [city, setCity] = useState("");
    const [address, setAddress] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (employeeId) {
            setIsEditing(true);
            const fetchEmployee = async () => {
                try {
                    const employeeData = await ApiService.getEmployeeById(employeeId);
                    if (employeeData.status === 200) {
                        setName(employeeData.employee.name);
                        setPhoneNumber(employeeData.employee.phoneNumber);
                        setEmail(employeeData.employee.email);
                        setDob(employeeData.employee.dob);
                        setJoiningDate(employeeData.employee.joiningDate);
                        setCity(employeeData.employee.city);
                        setAddress(employeeData.employee.address);
                    } else {
                        showMessage(employeeData.message);
                    }
                } catch (error) {
                    showMessage(error.response?.data?.message || "Error getting employee: " + error);
                }
            };
            fetchEmployee();
        }
    }, [employeeId]);

    const showMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => {
            setMessage("");
        }, 4000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const employeeData = {
            name,
            phoneNumber,
            email,
            dob,
            joiningDate,
            city,
            address,
        };

        try {
            if (isEditing) {
                await ApiService.updateEmployee(employeeId, employeeData);
                showMessage("Employee successfully updated");
            } else {
                await ApiService.createEmployee(employeeData);
                showMessage("Employee successfully saved");
            }
            navigate("/manage-employee");
        } catch (error) {
            showMessage(error.response?.data?.message || "Error saving employee: " + error);
        }
    };

    return (
        <Layout>
            <Container className="my-4">
                {message && <Alert variant="info">{message}</Alert>}
                <div className="form-page-container">
                    <h1>{isEditing ? "Edit Employee" : "Add Employee"}</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Employee Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Mobile No.</label>
                            <input
                                type="text"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email ID</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                value={dob}
                                onChange={(e) => setDob(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Joining Date</label>
                            <input
                                type="date"
                                value={joiningDate}
                                onChange={(e) => setJoiningDate(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>City Name</label>
                            <input
                                type="text"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <textarea
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit">
                            {isEditing ? "Update Employee" : "Add Employee"}
                        </button>
                    </form>
                </div>
            </Container>
        </Layout>
    );
};

export default AddEditEmployeePage;