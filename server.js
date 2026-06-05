// Advanced Node.js/Express Backend Server with MongoDB Integration Architecture
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Essentials
app.use(cors());
app.use(express.json());

// Mock Database State for Analytics Dashboard
const projectAnalytics = {
    totalProjects: 12,
    activeDeployments: 4,
    serverStatus: "Operational",
    apiRequests24h: 1420,
    skillsEngine: ["React.js", "Node.js", "Express", "MongoDB", "MERN Stack"]
};

// REST API Endpoints
app.get('/api/v1/health', (req, res) => {
    res.status(200).json({ status: "Success", message: "Server is running smoothly", timestamp: new Date() });
});

app.get('/api/v1/analytics', (req, res) => {
    res.status(200).json({ status: "Success", data: projectAnalytics });
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: "Error", message: "Internal Server Error" });
});

app.listen(PORT, () => {
    console.log(`[SYSTEM] Advanced backend architecture running on port ${PORT}`);
});
