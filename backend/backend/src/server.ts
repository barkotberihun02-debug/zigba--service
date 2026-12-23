
import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
origin: "http://localhost:5173"
}));

app.use(express.json());

// Test API
app.get("/api/v1/health", (req, res) => {
res.json({
success: true,
message: "ZIGBA backend connected successfully!"
});
});

// Example services API
app.get("/api/v1/services", (req, res) => {
res.json({
success: true,
services: [
{ id: 1, name: "Plumbing", price: 500 },
{ id: 2, name: "Electrical Service", price: 700 },
{ id: 3, name: "Website Development", price: 3000 }
]
});
});

const PORT = 5000;

app.listen(PORT, () => {
console.log(`Backend running on http://localhost:${PORT}`);
});