const router = require("express").Router();
const authMiddleware = require('../middlewares/auth.middleware.js');
const validate = require('../middlewares/validate.middleware.js')
const schoolsController = require("../controllers/schools.controller.js");
const {createSchoolSchema, updateSchoolSchema} = require('../validations/school.validation.js')

router.get("/",authMiddleware,schoolsController.showSchool);
router.get("/create",authMiddleware,schoolsController.showCreateSchool);
router.post("/create",authMiddleware,validate(createSchoolSchema), schoolsController.createSchool);
router.get("/:id/edit",authMiddleware,schoolsController.showEditSchool);
router.post("/:id/edit",authMiddleware, validate(updateSchoolSchema), schoolsController.editSchool);
router.get("/:id/delete",authMiddleware,schoolsController.deleteSchool);

module.exports = router