const router = require("express").Router();
const authRoute = require("./auth.route");
const homeRoute = require("./home.route");
const schoolsRoute = require("./schools.route");
const studentRoute = require("./student.route");
const subjectRoute = require("./subject.route.js");
const classRoutes = require("./class.route.js")
const teacherRoutes = require("./teacher.route.js");
const assignmentRoutes = require("./assignment.routes.js");

router.use("/admin",authRoute);
router.use("/",homeRoute);
router.use("/schools",schoolsRoute);
router.use("/students",studentRoute);
router.use("/subjects",subjectRoute)
router.use("/classes", classRoutes);
router.use("/teachers", teacherRoutes);
router.use("/assignments",assignmentRoutes)

module.exports = router