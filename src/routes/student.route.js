const router = require("express").Router();

const authMiddleware = require('../middlewares/auth.middleware.js');
const validate = require('../middlewares/validate.middleware.js')
const studentController = require("../controllers/student.controller");
const {createStudentSchema, updateStudentSchema} = require('../validations/student.validation.js')

router.get("/", authMiddleware, studentController.showStudent);
router.get("/create",authMiddleware,studentController.showCreateStudent);
router.post("/create",authMiddleware,validate(createStudentSchema), studentController.createStudent);
router.get("/:id/edit",authMiddleware,studentController.showEditStudent);
router.post("/:id/edit",authMiddleware,validate(updateStudentSchema), studentController.updateStudent);
router.get("/:id/delete",authMiddleware,studentController.deleteStudent)
module.exports = router