const express = require("express");

const router = express.Router();

const classController =
    require("../controllers/class.controller.js");

const authenticate =
    require("../middlewares/auth.middleware.js");


/* ================================================= */
/* READ */
/* ================================================= */

router.get(
    "/",
    authenticate,
    classController.showClasses
);


/* ================================================= */
/* CREATE PAGE */
/* ================================================= */

router.get(
    "/create",
    authenticate,
    classController.showCreateClass
);


/* ================================================= */
/* CREATE */
/* ================================================= */

router.post(
    "/create",
    authenticate,
    classController.createClass
);


/* ================================================= */
/* EDIT PAGE */
/* ================================================= */

router.get(
    "/:id/edit",
    authenticate,
    classController.showEditClass
);


/* ================================================= */
/* UPDATE */
/* ================================================= */

router.post(
    "/:id/update",
    authenticate,
    classController.updateClass
);


/* ================================================= */
/* DELETE */
/* ================================================= */

router.get(
    "/:id/delete",
    authenticate,
    classController.deleteClass
);


module.exports = router;