const express = require("express");

const router = express.Router();

const authenticate = require("../middlewares/auth.middleware.js");
const validate = require('../middlewares/validate.middleware.js')
const subjectController = require("../controllers/subject.controller.js");
const {createSubjectSchema, updateSubjectSchema} = require('../validations/subject.validation.js');


// =====================================================
// SUBJECT ROUTES
// =====================================================

router.get("/", authenticate, subjectController.showSubjects);
router.get("/create", authenticate, subjectController.showCreateSubject);
router.post("/create", authenticate,validate(createSubjectSchema), subjectController.createSubject);
router.get("/:id/edit", authenticate, subjectController.showEditSubject);
router.post("/:id/edit", authenticate,validate(updateSubjectSchema), subjectController.updateSubject);
router.get("/:id/delete", authenticate, subjectController.deleteSubject);


module.exports = router;