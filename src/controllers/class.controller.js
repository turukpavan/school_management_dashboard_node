const classService = require("../services/class.service.js");
const schoolService = require("../services/schools.service.js");
const homeService = require("../services/home.service.js");


const showClasses = async (req, res) => {
    try {
        const admin = await homeService.getAdminById(
            req.user.adminId
        );
        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }
        const classes = await classService.getAllClasses();
        return res.render("classes/index", {
            user: admin,
            classes
        });
    } catch (error) {
        console.error(error);
        req.flash("error", error.message);
        return res.redirect("/");
    }
};


const showCreateClass = async (req, res) => {
    try {
        const admin = await homeService.getAdminById(
            req.user.adminId
        );
        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }
        const schools = await schoolService.getAllSchools();
        return res.render("classes/create", {
            user: admin,
            schools
        });
    } catch (error) {
        console.error(error);
        req.flash("error", error.message);
        return res.redirect("/classes");
    }
};


const createClass = async (req, res) => {
    try {
        const {
            name,
            school_id
        } = req.body;
        await classService.createClass({
            name,
            school_id
        });
        req.flash(
            "success",
            "Class created successfully."
        );
        return res.redirect("/classes");
    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect("/classes/create");
    }
};


const showEditClass = async (req, res) => {
    try {
        const admin = await homeService.getAdminById(
            req.user.adminId
        );
        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }
        const classData = await classService.getClassById(
            req.params.id
        );
        if (!classData) {
            req.flash(
                "error",
                "Class not found."
            );
            return res.redirect("/classes");
        }
        const schools = await schoolService.getAllSchools();
        return res.render("classes/edit", {
            user: admin,
            classData,
            schools
        });
    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect("/classes");
    }
};


const updateClass = async (req, res) => {
    try {
        const classId = req.params.id;
        const {
            name,
            school_id
        } = req.body;

        await classService.updateClass(
            classId,
            {
                name,
                school_id
            }
        );
        req.flash(
            "success",
            "Class updated successfully."
        );
        return res.redirect("/classes");
    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect(
            `/classes/${req.params.id}/edit`
        );
    }
};


const deleteClass = async (req, res) => {
    try {
        const classId = req.params.id;
        await classService.deleteClass(
            classId
        );
        req.flash(
            "success",
            "Class deleted successfully."
        );
        return res.redirect("/classes");
    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect("/classes");
    }
};


module.exports = {
    showClasses,
    showCreateClass,
    createClass,
    showEditClass,
    updateClass,
    deleteClass
};