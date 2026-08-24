const router = require("express").Router();
const schoolsController = require("../controllers/schools.controller.js")
const authMiddleware = require('../middlewares/auth.middleware.js');

router.get("/",authMiddleware,schoolsController.showSchool);
router.get("/create",authMiddleware,schoolsController.showCreateSchool);
router.post("/create",authMiddleware,schoolsController.createSchool);
router.get("/:id/edit",authMiddleware,schoolsController.showEditSchool);
router.post("/:id/edit",authMiddleware,schoolsController.editSchool);
router.get("/:id/delete",authMiddleware,schoolsController.deleteSchool);

module.exports = router