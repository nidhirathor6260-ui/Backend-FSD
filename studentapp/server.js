
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to read HTML form data
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB connection successful"))
.catch((err) => console.log("MongoDB connection error:", err));

// Create Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    rollno: Number,
    branch: String
});

// Create Model
const Student = mongoose.model("Student", studentSchema);

// Display HTML Form
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Store Student Data
app.post("/addStudent", async (req, res) => {
    try {
        const student = new Student({
            name: req.body.name,
            email: req.body.email,
            rollno: req.body.rollno,
            branch: req.body.branch
        });

        await student.save();

        res.send("Student data saved successfully!");

    } catch (err) {
        res.status(500).send("Error saving student data");
    }
});

// Display all students
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).send("Error fetching student data");
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


