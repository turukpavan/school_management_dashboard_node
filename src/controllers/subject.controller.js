const subjectService = require("../services/subject.service.js");
const schoolService = require("../services/schools.service.js");
const homeService = require("../services/home.service.js");


/* ================================================= */
/* SHOW ALL SUBJECTS */
/* ================================================= */

const showSubjects = async (req, res) => {

    try {

        const admin = await homeService.getAdminById(
            req.user.adminId
        );


        if (!admin) {

            req.flash(
                "error",
                "Please login again."
            );

            return res.redirect("/login");

        }


        const subjects =
            await subjectService.getAllSubjects();


        return res.render("subjects/index", {

            user: admin,
            subjects

        });

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/");

    }

};


/* ================================================= */
/* SHOW CREATE SUBJECT */
/* ================================================= */

const showCreateSubject = async (req, res) => {

    try {

        const admin = await homeService.getAdminById(
            req.user.adminId
        );


        if (!admin) {

            req.flash(
                "error",
                "Please login again."
            );

            return res.redirect("/login");

        }


        const schools =
            await schoolService.getAllSchools();


        return res.render("subjects/create", {

            user: admin,
            schools

        });

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/subjects");

    }

};


/* ================================================= */
/* CREATE SUBJECT */
/* ================================================= */

const createSubject = async (req, res) => {

    try {

        await subjectService.createSubject(
            req.body
        );


        req.flash(
            "success",
            "Subject created successfully."
        );


        return res.redirect("/subjects");

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            "/subjects/create"
        );

    }

};


/* ================================================= */
/* SHOW EDIT SUBJECT */
/* ================================================= */

const showEditSubject = async (req, res) => {

    try {

        const admin = await homeService.getAdminById(
            req.user.adminId
        );


        if (!admin) {

            req.flash(
                "error",
                "Please login again."
            );

            return res.redirect("/login");

        }


        const subject =
            await subjectService.getSubjectById(
                req.params.id
            );


        if (!subject) {

            req.flash(
                "error",
                "Subject not found."
            );

            return res.redirect("/subjects");

        }


        const schools =
            await schoolService.getAllSchools();


        return res.render("subjects/edit", {

            user: admin,
            subject,
            schools

        });

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/subjects");

    }

};


/* ================================================= */
/* UPDATE SUBJECT */
/* ================================================= */

const updateSubject = async (req, res) => {

    try {

        const subjectId = req.params.id;


        const {
            name,
            school_id
        } = req.body;


        await subjectService.updateSubject(

            subjectId,

            {
                name,
                school_id
            }

        );


        req.flash(
            "success",
            "Subject updated successfully."
        );


        return res.redirect("/subjects");

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            `/subjects/${req.params.id}/edit`
        );

    }

};


/* ================================================= */
/* DELETE SUBJECT */
/* ================================================= */

const deleteSubject = async (req, res) => {

    try {

        const subjectId = req.params.id;


        await subjectService.deleteSubject(
            subjectId
        );


        req.flash(
            "success",
            "Subject deleted successfully."
        );


        return res.redirect("/subjects");

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );


        return res.redirect("/subjects");

    }

};


module.exports = {

    showSubjects,
    showCreateSubject,
    createSubject,
    showEditSubject,
    updateSubject,
    deleteSubject

};