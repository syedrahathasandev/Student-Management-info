
import express from "express";

import {
    getAllStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent
} from "../Controller/studentcontroller.js";

const router = express.Router();

// Get All Students
router.get("/", getAllStudents);

// Get Student By ID
router.get("/:id", getStudentById);

// Add Student
router.post("/", addStudent);

// Update Student
router.put("/:id", updateStudent);

// Delete Student
router.delete("/:id", deleteStudent);

export default router;
