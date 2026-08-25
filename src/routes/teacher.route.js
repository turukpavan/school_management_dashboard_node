const express = require("express");

const router = express.Router();

const authenticate = require("../middlewares/auth.middleware.js");
const validate = require('../middlewares/validate.middleware.js')
const teacherController = require("../controllers/teacher.controller.js");
const {createTeacherSchema, updateTeacherSchema} = require('../validations/teacher.validation.js')


router.get("/", authenticate, teacherController.showTeachers);
router.get("/create", authenticate, teacherController.showCreateTeacher);
router.post("/create", authenticate,validate(createTeacherSchema), teacherController.createTeacher);
router.get("/:id/edit", authenticate, teacherController.showEditTeacher);
router.post("/:id/edit", authenticate,validate(updateTeacherSchema), teacherController.updateTeacher);
router.get("/:id/delete", authenticate, teacherController.deleteTeacher);


module.exports = router;