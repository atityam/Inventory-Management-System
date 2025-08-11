import React, { useEffect, useState } from "react";
import Layout from "../component/Layout.jsx";
import ApiService from "../service/ApiService.js";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

const DashboardPage = () => {
    const [message, setMessage] = useState("");
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedData, setSelectedData] = useState("amount");
    const [transactionData, setTransactionData] = useState([]); // Corrected: Initialized with an empty array

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch transaction data for the selected month and year
                const response = await ApiService.geTransactionsByMonthAndYear(selectedMonth, selectedYear);
                
                // Check if the response contains a valid array of transactions
                if (response && response.data && Array.isArray(response.data)) {
                    // Transform the valid array into the format needed for the chart
                    setTransactionData(transformTransactionData(response.data));
                } else {
                    // If the response is not a valid array, set an empty array and log the error
                    setTransactionData([]);
                    console.error("API response is not a valid array:", response);
                }
            } catch (error) {
                // Show a user-friendly error message
                showMessage(error.response?.data?.message || "Error fetching transactions: " + error);
            }
        };
        fetchData();
    }, [selectedMonth, selectedYear]);

    /**
     * Transforms raw transaction data into a daily summary format suitable for Recharts.
     * @param {Array} transactions - The array of transactions from the API.
     * @returns {Array} An array of objects, where each object represents a day.
     */
    const transformTransactionData = (transactions) => {
        const dailyData = {};
        const daysInMonths = new Date(selectedYear, selectedMonth, 0).getDate();
        
        // Initialize an object for each day of the month with default values.
        for (let day = 1; day <= daysInMonths; day++) {
            dailyData[day] = {
                day: day,
                count: 0,
                quantity: 0,
                amount: 0,
            };
        }
        
        // Populate the dailyData object with values from the transactions.
        transactions.forEach((transaction) => {
            const transactionDate = new Date(transaction.createdAt);
            const day = transactionDate.getDate();
            
            dailyData[day].count += 1;
            dailyData[day].quantity += transaction.totalProducts;
            dailyData[day].amount += transaction.totalPrice;
        });

        // Convert the final dailyData object to an array for chart compatibility.
        return Object.values(dailyData);
    };

    const handleMonthChange = (e) => {
        setSelectedMonth(parseInt(e.target.value, 10));
    };

    const handleYearChange = (e) => {
        setSelectedYear(parseInt(e.target.value, 10));
    };

    const showMessage = (msg) => {
        setMessage(msg);
        setTimeout(() => {
            setMessage("");
        }, 4000);
    };

    return (
        <Layout>
            {message && <div className="message">{message}</div>}
            <div className="dashboard-page">
                <div className="button-group">
                    <button onClick={() => setSelectedData("count")}>
                        Total No Of Transactions
                    </button>
                    <button onClick={() => setSelectedData("quantity")}>
                        Product Quantity
                    </button>
                    <button onClick={() => setSelectedData("amount")}>Amount</button>
                </div>
                
                <div className="dashboard-content">
                    <div className="filter-section">
                        <label htmlFor="month-select">Select Month:</label>
                        <select id="month-select" value={selectedMonth} onChange={handleMonthChange}>
                            {Array.from({ length: 12 }, (_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {new Date(0, i).toLocaleString("default", { month: "long" })}
                                </option>
                            ))}
                        </select>

                        <label htmlFor="year-select">Select Year:</label>
                        <select id="year-select" value={selectedYear} onChange={handleYearChange}>
                            {Array.from({ length: 5 }, (_, i) => {
                                const year = new Date().getFullYear() - i;
                                return (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    <div className="chart-section">
                        <div className="chart-container">
                            <h3>Daily Transactions</h3>
                            {/* Display the chart only if there is data to prevent the error */}
                            {transactionData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={400}>
                                    <LineChart data={transactionData}>
                                        <CartesianGrid strokeDasharray="3 3"/>
                                        <XAxis dataKey="day" label={{value: "Day", position: "insideBottomRight", offset: -5}}/>
                                        <YAxis/>
                                        <Tooltip/>
                                        <Legend/>
                                        <Line type={"monotone"}
                                            dataKey={selectedData}
                                            stroke="#008080"
                                            fillOpacity={0.3}
                                            fill="#008080"
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <p>No transaction data available for the selected period.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default DashboardPage;
