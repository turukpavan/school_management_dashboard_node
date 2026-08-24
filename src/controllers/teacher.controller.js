const teacherService = require("../services/teacher.service.js");
const schoolService = require("../services/schools.service.js");
const classService = require("../services/class.service.js");
const homeService = require("../services/home.service.js");


/* ================================================= */
/* SHOW ALL TEACHERS */
/* ================================================= */

const showTeachers = async (req, res) => {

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


        const teachers =
            await teacherService.getAllTeachers();


        return res.render("teachers/index", {

            user: admin,
            teachers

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
/* SHOW CREATE PAGE */
/* ================================================= */

const showCreateTeacher = async (req, res) => {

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


        const classes =
            await classService.getAllClasses();


        return res.render("teachers/create", {

            user: admin,
            schools,
            classes

        });


    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/teachers");

    }

};


/* ================================================= */
/* CREATE TEACHER */
/* ================================================= */

const createTeacher = async (req, res) => {

    try {

        await teacherService.createTeacher(
            req.body
        );


        req.flash(
            "success",
            "Teacher created successfully."
        );


        return res.redirect("/teachers");


    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            "/teachers/create"
        );

    }

};


/* ================================================= */
/* SHOW EDIT PAGE */
/* ================================================= */

const showEditTeacher = async (req, res) => {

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


        const teacher =
            await teacherService.getTeacherById(
                req.params.id
            );


        if (!teacher) {

            req.flash(
                "error",
                "Teacher not found."
            );

            return res.redirect("/teachers");

        }


        const schools =
            await schoolService.getAllSchools();


        const classes =
            await classService.getAllClasses();


        return res.render("teachers/edit", {

            user: admin,
            teacher,
            schools,
            classes

        });


    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/teachers");

    }

};


/* ================================================= */
/* UPDATE TEACHER */
/* ================================================= */

const updateTeacher = async (req, res) => {

    try {

        const teacherId = req.params.id;


        const {
            name,
            email,
            address,
            phone,
            class_id,
            school_id
        } = req.body;


        await teacherService.updateTeacher(

            teacherId,

            {
                name,
                email,
                address,
                phone,
                class_id,
                school_id
            }

        );


        req.flash(
            "success",
            "Teacher updated successfully."
        );


        return res.redirect("/teachers");


    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            `/teachers/${req.params.id}/edit`
        );

    }

};


/* ================================================= */
/* DELETE TEACHER */
/* ================================================= */

const deleteTeacher = async (req, res) => {

    try {

        const teacherId = req.params.id;


        await teacherService.deleteTeacher(
            teacherId
        );


        req.flash(
            "success",
            "Teacher deleted successfully."
        );


        return res.redirect("/teachers");


    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );


        return res.redirect("/teachers");

    }

};


module.exports = {

    showTeachers,
    showCreateTeacher,
    createTeacher,
    showEditTeacher,
    updateTeacher,
    deleteTeacher

};