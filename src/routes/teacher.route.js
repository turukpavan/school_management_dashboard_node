const express = require("express");

const router = express.Router();

const teacherController =
    require("../controllers/teacher.controller.js");

const authenticate =
    require("../middlewares/auth.middleware.js");


/* ================================================= */
/* TEACHERS */
/* ================================================= */

router.get(
    "/",
    authenticate,
    teacherController.showTeachers
);


/* ================================================= */
/* CREATE */
/* ================================================= */

router.get(
    "/create",
    authenticate,
    teacherController.showCreateTeacher
);


router.post(
    "/create",
    authenticate,
    teacherController.createTeacher
);


/* ================================================= */
/* EDIT */
/* ================================================= */

router.get(
    "/:id/edit",
    authenticate,
    teacherController.showEditTeacher
);


router.post(
    "/:id/edit",
    authenticate,
    teacherController.updateTeacher
);


/* ================================================= */
/* DELETE */
/* ================================================= */

router.get(
    "/:id/delete",
    authenticate,
    teacherController.deleteTeacher
);


module.exports = router;