const router = require('express').Router();
const validate = require('../middlewares/validate.middleware.js')
const { loginSchema } = require('../validations/auth.validation.js')
const authController = require("../controllers/auth.controller.js")


router.get("/login",authController.showLogin)
router.post("/login",validate(loginSchema),authController.login)


module.exports = router