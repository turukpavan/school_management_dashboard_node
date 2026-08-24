const router = require("express").Router();

const authMiddleware = require('../middlewares/auth.middleware.js');
const studentController = require("../controllers/student.controller");

router.get("/", authMiddleware, studentController.showStudent);
router.get("/create",authMiddleware,studentController.showCreateStudent);
router.post("/create",authMiddleware,studentController.createStudent);
router.get("/:id/edit",authMiddleware,studentController.showEditStudent);
router.post("/:id/edit",authMiddleware,studentController.updateStudent);
router.get("/:id/delete",authMiddleware,studentController.deleteStudent)
module.exports = router