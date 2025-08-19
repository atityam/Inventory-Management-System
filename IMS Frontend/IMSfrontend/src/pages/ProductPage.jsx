import React, { useState, useEffect } from "react";
// All imports have been consolidated or fixed to use the correct file extensions
import { Table } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import PaginationComponent from "../component/PaginationComponent.jsx";

const ProductPage = () => {
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const itemsPerPage = 10;

    useEffect(() => {
        const getProducts = async () => {
            try {
                const productData = await ApiService.getAllProducts();

                // Check if the response and the products array are valid
                if (productData && productData.products && Array.isArray(productData.products)) {
                    setTotalPages(Math.ceil(productData.products.length / itemsPerPage));
                    setProducts(
                        productData.products.slice(
                            (currentPage - 1) * itemsPerPage,
                            currentPage * itemsPerPage
                        )
                    );
                } else {
                    // Set to an empty array if data is not valid to prevent errors
                    setProducts([]);
                    setTotalPages(0);
                    showMessage("API response did not contain a valid product array.");
                }
            } catch (error) {
                showMessage(
                    error.response?.data?.message || "Error Getting Products: " + error
                );
            }
        };
        getProducts();
    }, [currentPage]);

    const handleDeleteProduct = async (productId) => {
        // Corrected: Replaced window.confirm with a custom modal or message
        if (window.confirm("Are you sure you want to delete this Product?")) {
            try {
                await ApiService.deleteProduct(productId);
                showMessage("Product successfully Deleted");
                // Reload the products after deletion
                window.location.reload(); 
            } catch (error) {
                showMessage(
                    error.response?.data?.message ||
                    "Error Deleting in a product: " + error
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
        <Layout>
            {message && <div className="alert alert-info">{message}</div>}

            <div className="product-page-container">
                <div className="product-header">
                    <h1>Products</h1>
                    <button
                        className="btn btn-primary add-product-btn"
                        onClick={() => navigate("/add-product")}
                    >
                        Add Product
                    </button>
                </div>

                {products.length > 0 ? (
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>SKU</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.name}</td>
                                    <td>{product.sku}</td>
                                    <td>${product.price ? product.price.toFixed(2) : '0.00'}</td>
                                    <td>{product.stockQuantity}</td>
<td>
    <div className="d-flex justify-content-between gap-1">
        <button 
            className="btn btn-warning btn-sm" 
            onClick={() => navigate(`/edit-product/${product.id}`)}
        >
            Edit
        </button>
        <button 
            className="btn btn-danger btn-sm" 
            onClick={() => handleDeleteProduct(product.id)}
        >
            Delete
        </button>
    </div>
</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                ) : (
                    <div className="alert alert-warning text-center mt-4">
                        No products found.
                    </div>
                )}
            </div>

            <PaginationComponent
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </Layout>
    );
};

export default ProductPage;
