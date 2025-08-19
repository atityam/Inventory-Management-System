import React, { useState, useEffect } from "react";
// Corrected import paths
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Alert } from 'react-bootstrap';
import './FormStyles.css';

const AddEditClientPage = () => {
  const { clientId } = useParams();
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [gstNo, setGstNo] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (clientId) {
      setIsEditing(true);
      const fetchClient = async () => {
        try {
          const clientData = await ApiService.getClientById(clientId);
          if (clientData.status === 200) {
            setName(clientData.client.name);
            setCompanyName(clientData.client.companyName);
            setAddress(clientData.client.address);
            setCity(clientData.client.city);
            setGstNo(clientData.client.gstNo);
            setEmail(clientData.client.email);
            setPhoneNumber(clientData.client.phoneNumber);
          } else {
            showMessage(clientData.message);
          }
        } catch (error) {
          showMessage(
            error.response?.data?.message || "Error getting client: " + error
          );
        }
      };
      fetchClient();
    }
  }, [clientId]);

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientData = {
      name,
      companyName,
      address,
      city,
      gstNo,
      email,
      phoneNumber,
    };

    try {
      if (isEditing) {
        await ApiService.updateClient(clientId, clientData);
        showMessage("Client successfully updated");
      } else {
        await ApiService.createClient(clientData);
        showMessage("Client successfully saved");
      }
      navigate("/manage-client");
    } catch (error) {
      showMessage(
        error.response?.data?.message || "Error saving client: " + error
      );
    }
  };

  return (
    <Layout>
      <Container className="my-4">
        {message && <Alert variant="info">{message}</Alert>}
        <div className="form-page-container">
          <h1>{isEditing ? "Edit Client" : "Add Client"}</h1>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Client Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>GST No.</label>
              <input
                type="text"
                value={gstNo}
                onChange={(e) => setGstNo(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
            <button type="submit">
              {isEditing ? "Update Client" : "Add Client"}
            </button>
          </form>
        </div>
      </Container>
    </Layout>
  );
};


export default AddEditClientPage;
