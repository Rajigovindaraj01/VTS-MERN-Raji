const express = require("express");
const {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

const auth = require("../middlewares/authMiddleware");
const isTeacher = require("../middlewares/roleMiddleware");

const router = express.Router();

router.get("/", auth, getStudents);
router.post("/", auth, isTeacher, createStudent);
router.put("/:id", auth, isTeacher, updateStudent);
router.delete("/:id", auth, isTeacher, deleteStudent);

module.exports = router;
