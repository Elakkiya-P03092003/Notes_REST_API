
const express = require("express");

const app = express();

// Middleware to read JSON request bodies
app.use(express.json());

// Import note routes
const noteRoutes = require("./routes/noteRoutes");

// Connect note routes
app.use("/api/notes", noteRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Notes REST API");
});

// Start the server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});