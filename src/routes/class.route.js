const express = require("express");

const router = express.Router();

const authenticate = require("../middlewares/auth.middleware.js");
const validate = require('../middlewares/validate.middleware.js')
const classController = require("../controllers/class.controller.js");
const {createClassSchema, updateClassSchema } = require('../validations/cast.validation.js')

// =====================================================
// CLASS ROUTES
// =====================================================

router.get("/", authenticate, classController.showClasses);
router.get("/create", authenticate, classController.showCreateClass);
router.post("/create", authenticate, validate(createClassSchema), classController.createClass);
router.get("/:id/edit", authenticate, classController.showEditClass);
router.post("/:id/update", authenticate,validate(updateClassSchema), classController.updateClass);
router.get("/:id/delete", authenticate, classController.deleteClass);


module.exports = router;