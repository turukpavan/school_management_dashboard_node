const {Student, School} = require("../models")
const studentService = require("../services/student.service.js");
const homeService = require("../services/home.service.js");
const schoolService = require("../services/schools.service.js")
const showStudent = async (req, res) => {
    try {
        const admin = await homeService.getAdminById(
            req.user.adminId
        );
        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }
        const students = await studentService.getAllStudent();
        return res.render("students/index", {
            user: admin,
            students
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

const showCreateStudent = async (req, res) => {

    try {

        const admin = await homeService.getAdminById(
            req.user.adminId
        );

        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }
        const schools = await schoolService.getAllSchools();

        if (!schools) {
            req.flash("error", "schools not found");
            return res.redirect("/login");
        }

        return res.render("students/create", {
            user: admin,
            schools
        });

    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/students");

    }
};

const createStudent = async (req, res) => {
    try {
        await studentService.createStudent(req.body);
        req.flash("success", "Student created successfully.");
        return res.redirect("/students");
    } catch (error) {
        console.error(error);
        req.flash("error", error.message);
        return res.redirect("/students/create");
    }
};


const showEditStudent = async (req, res) => {
    try {

        const admin = await homeService.getAdminById(
            req.user.adminId
        );

        if (!admin) {
            req.flash("error", "Please login again.");
            return res.redirect("/login");
        }

        const studentId = req.params.id;

        const student = await Student.findByPk(studentId);

        if (!student) {
            req.flash("error", "Student not found");
            return res.redirect("/students");
        }

        const schools = await schoolService.getAllSchools();

        return res.render("students/edit", {
            user: admin,
            student,
            schools
        });

    } catch (error) {

        console.log(error);

        req.flash("error", error.message);

        return res.redirect("/students");
    }
};



const updateStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        const {
            school_id,
            first_name,
            last_name,
            email,
            address,
            phone
        } = req.body;
        await studentService.updateStudent(
            studentId,
            {
                school_id,
                first_name,
                last_name,
                email,
                address,
                phone
            }
        );
        req.flash(
            "success",
            "Student updated successfully"
        );
        return res.redirect("/students");
    } catch (error) {
        console.log(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect(
            `/students/${req.params.id}/edit`
        );

    }

};


const deleteStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        await studentService.deleteStudent(studentId);
        req.flash(
            "success",
            "Student deleted successfully"
        );
        return res.redirect("/students");
    } catch (error) {
        console.log(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect("/students");
    }
};

module.exports = {
    showStudent, 
    showCreateStudent, 
    createStudent,
    showEditStudent,
    updateStudent,
    deleteStudent
}