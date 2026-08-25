const assignmentService = require("../services/subjectTeacher.service");
const homeService = require("../services/home.service");


const showSubjectAssignment = async (req, res) => {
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
            await assignmentService.getAllSchools();

        const schoolId =
            req.query.schoolId;

        let teachers = [];
        let subjects = [];

        if (schoolId) {
            teachers =
                await assignmentService
                    .getTeachersBySchool(
                        schoolId
                    );

            subjects =
                await assignmentService
                    .getSubjectsBySchool(
                        schoolId
                    );
        }



        const assignments =
            await assignmentService
                .getAllAssignments();


        return res.render(
            "assignments/subject-teacher",
            {

                user: admin,
                schools,
                teachers,
                subjects,
                assignments,
                selectedSchoolId:
                    schoolId || "",
                activePage:
                    "subject-teacher"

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


const assignSubjectToTeacher = async (req, res) => {
    try {

        const {
            schoolId,
            teacherId,
            subjectId
        } = req.body;

        await assignmentService
            .assignSubjectToTeacher(
                teacherId,
                subjectId,
                schoolId
            );

        req.flash(
            "success",
            "Subject assigned to teacher successfully."
        );

        return res.redirect(
            "/assignments/subject-teacher"
        );


    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect(
            `/assignments/subject-teacher?schoolId=${req.body.schoolId}`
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
            subjects,
            selectedSchoolId
        } = await assignmentService.getEditData(id);

        return res.render(
            "assignments/subject-teacher-edit",
            {
                user: req.user,
                assignment,
                schools,
                teachers,
                subjects,
                selectedSchoolId,
                activePage:
                    "subject-teacher"

            }
        );


    } catch (error) {

        console.error(
            "Show subject-teacher edit error:",
            error
        );

        req.flash(
            "error",
            error.message
        );

        return res.redirect(
            "/assignments/subject-teacher"
        );
    }
};


const update = async (req, res) => {

    try {
        const { id } = req.params;
        const {
            schoolId,
            teacherId,
            subjectId
        } = req.body;

        await assignmentService.updateAssignment(
            id,
            teacherId,
            subjectId,
            schoolId
        );

        req.flash(
            "success",
            "Subject-teacher assignment updated successfully."
        );

        return res.redirect(
            "/assignments/subject-teacher"
        );


    } catch (error) {
        console.error(
            "Update subject-teacher assignment error:",
            error
        );
        req.flash(
            "error",
            error.message
        );


        return res.redirect(
            `/assignments/subject-teacher/${req.params.id}/edit`
        );

    }

};


const deleteSubjectTeacherAssignment = async (
    req,
    res
) => {

    try {
        const { id } = req.params;
        await assignmentService.deleteAssignment(
            id
        );

        req.flash(
            "success",
            "Subject-teacher assignment removed successfully."
        );

        return res.redirect(
            "/assignments/subject-teacher"
        );

    } catch (error) {
        console.error(
            "Delete subject-teacher assignment error:",
            error
        );

        req.flash(
            "error",
            error.message
        );

        return res.redirect(
            "/assignments/subject-teacher"
        );

    }

};


module.exports = {
    showSubjectAssignment,
    assignSubjectToTeacher,
    showEdit,
    update,
    deleteSubjectTeacherAssignment
};