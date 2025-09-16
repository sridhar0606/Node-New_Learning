import express from "express";
import { addStudent, getStudents, getStudentById } from "../controllers/studentController.js";

const router = express.Router();

router.post("/addStudent", addStudent);       // POST → Add Student
router.get("/", getStudents);       // GET → All Students
router.get("/:id", getStudentById); // GET → Single Student

export default router;
