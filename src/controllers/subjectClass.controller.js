const subjectClassService = require("../services/subjectClass.service");
const homeService = require("../services/home.service");


const showSubjectClassAssignment = async (req, res) => {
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
            await subjectClassService.getAllSchools();
        const schoolId =
            req.query.schoolId || "";
        let classes = [];
        let subjects = [];
        if (schoolId) {
            classes =
                await subjectClassService
                    .getClassesBySchool(schoolId);
            subjects =
                await subjectClassService
                    .getSubjectsBySchool(schoolId);
        }
        const assignments =
            await subjectClassService
                .getAllAssignments();
        return res.render(
            "assignments/subject-class",
            {
                user: admin,
                schools,
                classes,
                subjects,
                assignments,
                selectedSchoolId:
                    schoolId,
                activePage:
                    "subject-class"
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


const assignSubjectToClass = async (req, res) => {
    try {
        const {
            schoolId,
            classId,
            subjectId
        } = req.body;

        await subjectClassService
            .assignSubjectToClass(
                schoolId,
                classId,
                subjectId
            );

        req.flash(
            "success",
            "Subject assigned to class successfully."
        );
        return res.redirect(
            "/assignments/subject-class"
        );

    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );

        return res.redirect(
            `/assignments/subject-class?schoolId=${req.body.schoolId}`
        );

    }

};


const showEdit = async (req, res) => {
    try {
        const { id } = req.params;
        const schoolId =
            req.query.schoolId || null;

        const {
            assignment,
            schools,
            classes,
            subjects,
            selectedSchoolId
        } =
            await subjectClassService.getEditData(
                id,
                schoolId
            );

        return res.render(
            "assignments/subject-class-edit",
            {
                user: req.user,
                assignment,
                schools,
                classes,
                subjects,
                selectedSchoolId
            }
        );

    } catch (error) {
        console.error(
            "Show subject-class edit error:",
            error
        );

        req.flash(
            "error",
            error.message
        );

        return res.redirect(
            "/assignments/subject-class"
        );
    }
};


const update = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            schoolId,
            classId,
            subjectId
        } = req.body;

        await subjectClassService.updateAssignment(
            id,
            schoolId,
            classId,
            subjectId
        );

        req.flash(
            "success",
            "Subject-class assignment updated successfully."
        );

        return res.redirect(
            "/assignments/subject-class"
        );
    } catch (error) {
        console.error(
            "Update subject-class assignment error:",
            error
        );

        req.flash(
            "error",
            error.message
        );

        return res.redirect(
            `/assignments/subject-class/${req.params.id}/edit`
        );

    }

};


const deleteSubjectClassAssignment = async (
    req,
    res
) => {
    try {
        const { id } = req.params;
        await subjectClassService
            .deleteAssignment(id);

        req.flash(
            "success",
            "Subject assignment removed successfully."
        );

        return res.redirect(
            "/assignments/subject-class"
        );

    } catch (error) {
        console.error(error);
        req.flash(
            "error",
            error.message
        );
        return res.redirect(
            "/assignments/subject-class"
        );
    }
};


module.exports = {
    showSubjectClassAssignment,
    assignSubjectToClass,
    deleteSubjectClassAssignment,
    showEdit,
    update

};