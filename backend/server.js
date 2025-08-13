const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 📌 CREATE - Add Student with Duplicate Check
app.post("/students", (req, res) => {
    const { name, email, course } = req.body;

    // Check if same student exists
    db.query(
        "SELECT * FROM students WHERE name = ? AND email = ? AND course = ?",
        [name, email, course],
        (err, results) => {
            if (err) throw err;

            if (results.length > 0) {
                return res.status(400).send({ message: "Student already exists" });
            }

            // Insert new student if no duplicate
            db.query(
                "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
                [name, email, course],
                (err, result) => {
                    if (err) throw err;
                    res.send({ message: "Student Added", id: result.insertId });
                }
            );
        }
    );
});

// 📌 READ - Get All Students
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) throw err;
        res.send(results);
    });
});

// 📌 UPDATE - Edit Student
app.put("/students/:id", (req, res) => {
    const { name, email, course } = req.body;
    const { id } = req.params;
    db.query(
        "UPDATE students SET name=?, email=?, course=? WHERE id=?",
        [name, email, course, id],
        (err) => {
            if (err) throw err;
            res.send({ message: "Student Updated" });
        }
    );
});

// 📌 DELETE - Remove Student
app.delete("/students/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM students WHERE id=?", [id], (err) => {
        if (err) throw err;
        res.send({ message: "Student Deleted" });
    });
});

app.listen(5000, () => {
    console.log(" Server running on http://localhost:5000");
});
