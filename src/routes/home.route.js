const router = require('express').Router();
const homeController = require("../controllers/home.controller");
const authMiddleware = require("../middlewares/auth.middleware")

router.get("/",authMiddleware ,homeController.showHome);


module.exports = router