const router = require("express").Router();
const authRoute = require("./auth.route");
const homeRoute = require("./home.route");
const schoolsRoute = require("./schools.route");

router.use("/admin",authRoute);
router.use("/",homeRoute);
router.use("/schools",schoolsRoute);

module.exports = router