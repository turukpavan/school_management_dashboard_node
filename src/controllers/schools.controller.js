const homeService = require("../services/home.service");
const schoolService = require("../services/schools.service");

const showSchool = async (req, res) => {

    try {
        const admin = await homeService.getAdminById(
            req.user.adminId
        );
        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }

        const schools = await schoolService.getAllSchools();

        return res.render("schools/index", {
            user: admin,
            schools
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

const showCreateSchool = async (req, res) => {

    try {

        const admin = await homeService.getAdminById(
            req.user.adminId
        );

        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }

        return res.render("schools/create", {
            user: admin
        });

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/schools");

    }
};

const createSchool = async (req, res) => {
    try {
        await schoolService.createSchool(req.body);
        req.flash("success", "School created successfully.");
        return res.redirect("/schools");
    } catch (error) {
        console.error(error);
        req.flash("error", error.message);
        return res.redirect("/schools/create");
    }
};

const showEditSchool = async (req,res) => {
   try {
        const admin = await homeService.getAdminById(
            req.user.adminId
        );
        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }
        const school = await schoolService.getSchoolById(req.params.id);
        if(!school){
            req.flash("error","School not found");
            return res.redirect("/schools")
        }
        return res.render("schools/edit", {
            user: admin,
            school
        });
    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );

        return res.redirect("/schools");

    }
}

const editSchool = async (req, res) => {
  try {
        const schoolId = req.params.id;
        const data = req.body; 
        await schoolService.editSchool(schoolId,data);
        req.flash("success", "School data updated successfully.");
        return res.redirect("/schools");
    } catch (error) {
        console.error(error);
        req.flash("error", error.message);
        return res.redirect(`/schools/${req.params.id}/edit`);
    }
}

const deleteSchool = async (req, res) => {
    try {
        await schoolService.deleteSchool(req.params.id);
         req.flash("success", "School deleted successfully.");
        return res.redirect("/schools");
    } catch (error) {
        req.flash("error",error.message);
        return res.redirect("/schools");
    }
}

module.exports = {
    showSchool,
    showCreateSchool,
    createSchool,
    showEditSchool,
    editSchool,
    deleteSchool
};