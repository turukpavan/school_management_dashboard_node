const { School, Teacher, Class, TeacherClass } = require("../models");


const getTeachersBySchool = async (schoolId) => {
    return await Teacher.findAll({
        where: {
            school_id: schoolId
        },
        order: [["name", "ASC"]]
    });

};


const getClassesBySchool = async (schoolId) => {
    return await Class.findAll({
        where: {
            school_id: schoolId
        },
        order: [["name", "ASC"]]
    });

};


const assignTeacherToClass = async (
    teacherId,
    classId,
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

    const classData = await Class.findOne({
        where: {
            id: classId,
            school_id: schoolId
        }

    });

    if (!classData) {
        throw new Error(
            "Class does not belong to the selected school."
        );

    }

    const existingAssignment =
        await TeacherClass.findOne({
            where: {
                teacher_id: teacherId,
                class_id: classId
            }
        });


    if (existingAssignment) {
        throw new Error(
            "Teacher is already assigned to this class."
        );
    }


    const assignment =
        await TeacherClass.create({
            teacher_id: teacherId,
            class_id: classId
        });
    return assignment;

};


const getAllAssignments = async () => {

    return await TeacherClass.findAll({
        include: [
            {
                model: Teacher,
                as: "teacher",
                attributes: [
                    "id",
                    "name",
                    "email"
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
                model: Class,
                as: "class",
                attributes: [
                    "id",
                    "name"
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
            }

        ],

        order: [
            ["createdAt", "DESC"]
        ]

    });

};


const getEditData = async (id) => {

    const assignment =
        await TeacherClass.findByPk(id, {
            include: [
                {
                    model: Teacher,
                    as: "teacher"
                },
                {
                    model: Class,
                    as: "class",
                    include: [
                        {
                            model: School,
                            as: "school"
                        }
                    ]
                }
            ]
        });


    if (!assignment) {

        throw new Error(
            "Teacher-class assignment not found."
        );

    }


    /* --------------------------------------------- */
    /* GET SCHOOLS */
    /* --------------------------------------------- */

    const schools =
        await School.findAll({

            order: [
                ["name", "ASC"]
            ]

        });


    /* --------------------------------------------- */
    /* GET SELECTED SCHOOL */
    /* --------------------------------------------- */

    const selectedSchoolId =
        assignment.teacher
            ? assignment.teacher.school_id
            : assignment.class
                ? assignment.class.school_id
                : null;


    /* --------------------------------------------- */
    /* GET TEACHERS */
    /* --------------------------------------------- */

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


    /* --------------------------------------------- */
    /* GET CLASSES */
    /* --------------------------------------------- */

    const classes =
        selectedSchoolId
            ? await Class.findAll({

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
        classes,
        selectedSchoolId
    };

};


const updateAssignment = async (
    id,
    schoolId,
    teacherId,
    classId
) => {

    /* --------------------------------------------- */
    /* FIND ASSIGNMENT */
    /* --------------------------------------------- */

    const assignment =
        await TeacherClass.findByPk(id);


    if (!assignment) {

        throw new Error(
            "Teacher-class assignment not found."
        );

    }


    /* --------------------------------------------- */
    /* CHECK TEACHER */
/* --------------------------------------------- */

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


    /* --------------------------------------------- */
    /* CHECK CLASS */
    /* --------------------------------------------- */

    const classData =
        await Class.findOne({

            where: {
                id: classId,
                school_id: schoolId
            }

        });


    if (!classData) {

        throw new Error(
            "Class does not belong to the selected school."
        );

    }


    /* --------------------------------------------- */
    /* CHECK DUPLICATE */
/* --------------------------------------------- */

    const existing =
        await TeacherClass.findOne({

            where: {
                teacher_id: teacherId,
                class_id: classId
            }

        });


    if (
        existing &&
        existing.id !== assignment.id
    ) {

        throw new Error(
            "This teacher is already assigned to this class."
        );

    }


    /* --------------------------------------------- */
    /* UPDATE */
    /* --------------------------------------------- */

    await assignment.update({

        teacher_id: teacherId,
        class_id: classId

    });


    return assignment;

};


const deleteAssignment = async (id) => {

    const assignment =
        await TeacherClass.findByPk(id);


    if (!assignment) {

        throw new Error(
            "Teacher-class assignment not found."
        );

    }


    await assignment.destroy();


    return true;

};


module.exports = {
    getTeachersBySchool,
    getClassesBySchool,
    assignTeacherToClass,
    getAllAssignments,
    getEditData,
    updateAssignment,
    deleteAssignment

};