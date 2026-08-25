const teacherClassService = require("../services/teacherClass.service");
const schoolService = require ('../services/schools.service')
const homeService = require("../services/home.service");


const showTeacherClassAssignment = async (req, res) => {

    try {

        const admin =
            await homeService.getAdminById(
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


        const schoolId =
            req.query.schoolId;


        let teachers = [];
        let classes = [];


        if (schoolId) {

            teachers =
                await teacherClassService.getTeachersBySchool(
                    schoolId
                );


            classes =
                await teacherClassService.getClassesBySchool(
                    schoolId
                );

        }


        // Get ALL assignments
        const assignments =
            await teacherClassService.getAllAssignments();


        return res.render(
            "assignments/teacher-class",
            {

                user: admin,

                schools,

                teachers,

                classes,

                assignments,

                selectedSchoolId:
                    schoolId || "",

                activePage:
                    "teacher-class"

            }
        );


    } catch (error) {

        console.error(error);

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/home");

    }

};


const assignTeacherToClass = async (req, res) => {
    try {
        const {
            schoolId,
            teacherId,
            classId
        } = req.body;

        await teacherClassService.assignTeacherToClass(
            teacherId,
            classId,
            schoolId
        );

        req.flash(
            "success",
            "Teacher assigned to class successfully."
        );

        return res.redirect("/assignments/teacher-class");

    } catch (error) {
        console.error(error);

        req.flash("error", error.message);

        return res.redirect(
            `/assignments/teacher-class?schoolId=${req.body.schoolId}`
        );
    }
};


const showEdit = async (req, res) => {

    try {

        const { id } = req.params;


        const {
            assignment,
            schools,
            teachers,
            classes,
            selectedSchoolId
        } = await teacherClassService.getEditData(id);


        return res.render(
            "assignments/teacher-class-edit",
            {

                user: req.user,

                assignment,

                schools,

                teachers,

                classes,

                selectedSchoolId,

                activePage: "teacher-class"

            }
        );


    } catch (error) {

        console.error(
            "Show teacher-class edit error:",
            error
        );


        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            "/assignments/teacher-class"
        );

    }

};


const update = async (req, res) => {

    try {

        const { id } = req.params;


        const {
            schoolId,
            teacherId,
            classId
        } = req.body;


        await teacherClassService.updateAssignment(

            id,

            schoolId,

            teacherId,

            classId

        );


        req.flash(
            "success",
            "Teacher-class assignment updated successfully."
        );


        return res.redirect(
            "/assignments/teacher-class"
        );


    } catch (error) {

        console.error(
            "Update teacher-class assignment error:",
            error
        );


        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            `/assignments/teacher-class/${req.params.id}/edit`
        );

    }

};


const deleteTeacherClassAssignment =  async (req, res) => {

        try {

            const { id } = req.params;


            await teacherClassService.deleteAssignment(id);


            req.flash(
                "success",
                "Teacher-class assignment removed successfully."
            );


            return res.redirect(
                "/assignments/teacher-class"
            );


        } catch (error) {

            console.error(
                "Delete teacher-class assignment error:",
                error
            );


            req.flash(
                "error",
                error.message
            );


            return res.redirect(
                "/assignments/teacher-class"
            );

        }

};


module.exports = {
    showTeacherClassAssignment,
    assignTeacherToClass,
    showEdit,
    update,
    deleteTeacherClassAssignment
};