const { School, Teacher, Subject, TeacherSubject} = require("../models");


const getAllSchools = async () => {

    return await School.findAll({

        order: [
            ["name", "ASC"]
        ]

    });

};


const getTeachersBySchool = async (schoolId) => {

    return await Teacher.findAll({

        where: {
            school_id: schoolId
        },

        order: [
            ["name", "ASC"]
        ]

    });

};


const getSubjectsBySchool = async (schoolId) => {

    return await Subject.findAll({

        where: {
            school_id: schoolId
        },

        order: [
            ["name", "ASC"]
        ]

    });

};


const getAllAssignments = async () => {

    return await TeacherSubject.findAll({

        include: [

            {
                model: Teacher,

                as: "teacher",

                attributes: [
                    "id",
                    "name",
                    "email",
                    "school_id"
                ],

                include: [

                    {
                        model: School,

                        as: "school",

                        attributes: [
                            "id",
                            "name"
                        ]
                    }

                ]

            },

            {
                model: Subject,

                as: "subject",

                attributes: [
                    "id",
                    "name",
                    "school_id"
                ]

            }

        ],

        order: [
            ["createdAt", "DESC"]
        ]

    });

};



const assignSubjectToTeacher = async (
    teacherId,
    subjectId,
    schoolId
) => {


    const teacher = await Teacher.findOne({

        where: {

            id: teacherId,

            school_id: schoolId

        }

    });


    if (!teacher) {

        throw new Error(
            "Teacher does not belong to the selected school."
        );

    }


    const subject = await Subject.findOne({

        where: {

            id: subjectId,

            school_id: schoolId

        }

    });


    if (!subject) {

        throw new Error(
            "Subject does not belong to the selected school."
        );

    }


    const existingAssignment =
        await TeacherSubject.findOne({

            where: {

                teacher_id: teacherId,

                subject_id: subjectId

            }

        });


    if (existingAssignment) {

        throw new Error(
            "This subject is already assigned to this teacher."
        );

    }


    const assignment =
        await TeacherSubject.create({

            teacher_id: teacherId,

            subject_id: subjectId

        });


    return assignment;

};


const getEditData = async (id) => {

    const assignment =
        await TeacherSubject.findByPk(id, {

            include: [

                {
                    model: Teacher,

                    as: "teacher",

                    include: [

                        {
                            model: School,

                            as: "school"
                        }

                    ]

                },

                {
                    model: Subject,

                    as: "subject"
                }

            ]

        });


    if (!assignment) {

        throw new Error(
            "Subject-teacher assignment not found."
        );

    }


    // =============================================
    // GET ALL SCHOOLS
    // =============================================

    const schools =
        await School.findAll({

            order: [
                ["name", "ASC"]
            ]

        });


    // =============================================
    // SELECTED SCHOOL
    // =============================================

    const selectedSchoolId =
        assignment.teacher
            ? assignment.teacher.school_id
            : null;


    // =============================================
    // TEACHERS
    // =============================================

    const teachers =
        selectedSchoolId
            ? await Teacher.findAll({

                where: {
                    school_id: selectedSchoolId
                },

                order: [
                    ["name", "ASC"]
                ]

            })
            : [];


    // =============================================
    // SUBJECTS
    // =============================================

    const subjects =
        selectedSchoolId
            ? await Subject.findAll({

                where: {
                    school_id: selectedSchoolId
                },

                order: [
                    ["name", "ASC"]
                ]

            })
            : [];


    return {

        assignment,

        schools,

        teachers,

        subjects,

        selectedSchoolId

    };

};


const updateAssignment = async (
    id,
    teacherId,
    subjectId,
    schoolId
) => {


    // =============================================
    // FIND ASSIGNMENT
    // =============================================

    const assignment =
        await TeacherSubject.findByPk(id);


    if (!assignment) {

        throw new Error(
            "Subject-teacher assignment not found."
        );

    }


    // =============================================
    // VALIDATE TEACHER
    // =============================================

    const teacher =
        await Teacher.findOne({

            where: {

                id: teacherId,

                school_id: schoolId

            }

        });


    if (!teacher) {

        throw new Error(
            "Teacher does not belong to the selected school."
        );

    }


    // =============================================
    // VALIDATE SUBJECT
    // =============================================

    const subject =
        await Subject.findOne({

            where: {

                id: subjectId,

                school_id: schoolId

            }

        });


    if (!subject) {

        throw new Error(
            "Subject does not belong to the selected school."
        );

    }


    // =============================================
    // CHECK DUPLICATE
    // =============================================

    const existing =
        await TeacherSubject.findOne({

            where: {

                teacher_id: teacherId,

                subject_id: subjectId

            }

        });


    if (
        existing &&
        existing.id !== assignment.id
    ) {

        throw new Error(
            "This subject is already assigned to this teacher."
        );

    }


    // =============================================
    // UPDATE
    // =============================================

    await assignment.update({

        teacher_id: teacherId,

        subject_id: subjectId

    });


    return assignment;

};


const deleteAssignment = async (id) => {

    const assignment =
        await TeacherSubject.findByPk(id);


    if (!assignment) {

        throw new Error(
            "Subject-teacher assignment not found."
        );

    }


    await assignment.destroy();


    return true;

};


module.exports = {
    getAllSchools,
    getTeachersBySchool,
    getSubjectsBySchool,
    getAllAssignments,
    assignSubjectToTeacher,
    getEditData,
    updateAssignment,
    deleteAssignment
};