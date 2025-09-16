import Student from "../models/Student.js";

// Add new student
export const addStudent = async (req, res) => {
    console.log("Request Body:", req.body); // Debugging line
try {
    const { name, fatherName, email, phone, gender, bloodGroup } = req.body;

    // Check required fields
    if (!name || !fatherName || !email || !phone || !gender || !bloodGroup) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if student exists
    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Student already exists" });
    }

    const student = await Student.create({
      name,
      fatherName,
      email,
      phone,
      gender,
      bloodGroup,
    });

    res.status(201).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single student by ID
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
