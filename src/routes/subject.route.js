const express = require("express");

const router = express.Router();

const subjectController =
    require("../controllers/subject.controller.js");

const authenticate =
    require("../middlewares/auth.middleware.js");


// ================= SUBJECT LIST =================

router.get(
    "/",
    authenticate,
    subjectController.showSubjects
);


// ================= CREATE =================

router.get(
    "/create",
    authenticate,
    subjectController.showCreateSubject
);

router.post(
    "/create",
    authenticate,
    subjectController.createSubject
);


// ================= EDIT =================

router.get(
    "/:id/edit",
    authenticate,
    subjectController.showEditSubject
);

router.post(
    "/:id/edit",
    authenticate,
    subjectController.updateSubject
);


// ================= DELETE =================

router.get(
    "/:id/delete",
    authenticate,
    subjectController.deleteSubject
);


module.exports = router;