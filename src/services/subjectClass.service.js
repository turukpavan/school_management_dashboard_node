const {School, Class, Subject, ClassSubject} = require("../models");


const getAllSchools = async () => {

    return await School.findAll({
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


const getSubjectsBySchool = async (schoolId) => {

    return await Subject.findAll({

        where: {
            school_id: schoolId
        },

        order: [["name", "ASC"]]

    });

};


const getAllAssignments = async () => {

    return await ClassSubject.findAll({

        include: [

            {
                model: Class,
                as: "class",

                attributes: [
                    "id",
                    "name",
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
            ["id", "DESC"]
        ]

    });

};


const assignSubjectToClass = async (
    schoolId,
    classId,
    subjectId
) => {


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
        await ClassSubject.findOne({
            where: {
                class_id: classId,
                subject_id: subjectId
            }

        });


    if (existingAssignment) {
        throw new Error(
            "This subject is already assigned to this class."
        );

    }

    const assignment =
        await ClassSubject.create({
            class_id: classId,
            subject_id: subjectId
        });
    return assignment;
};


const getEditData = async (id, schoolId = null) => {

    const assignment = await ClassSubject.findByPk(id, {
        include: [
            {
                model: Class,
                as: "class",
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
        throw new Error("Subject-class assignment not found");
    }


    // =========================================
    // GET ALL SCHOOLS
    // =========================================

    const schools = await School.findAll({
        order: [
            ["name", "ASC"]
        ]
    });


    // =========================================
    // GET CURRENT SCHOOL
    // =========================================

    const currentSchoolId =
        assignment.class
            ? assignment.class.school_id
            : null;


    // =========================================
    // USE SELECTED SCHOOL IF PROVIDED
    // OTHERWISE CURRENT SCHOOL
    // =========================================

    const selectedSchoolId =
        schoolId || currentSchoolId;


    // =========================================
    // GET CLASSES FOR SELECTED SCHOOL
    // =========================================

    const classes = selectedSchoolId
        ? await Class.findAll({
            where: {
                school_id: selectedSchoolId
            },
            order: [
                ["name", "ASC"]
            ]
        })
        : [];


    // =========================================
    // GET SUBJECTS FOR SELECTED SCHOOL
    // =========================================

    const subjects = selectedSchoolId
        ? await Subject.findAll({
            where: {
                school_id: selectedSchoolId
            },
            order: [
                ["name", "ASC"]
            ]
        })
        : [];


    // =========================================
    // RETURN DATA
    // =========================================

    return {
        assignment,
        schools,
        classes,
        subjects,
        selectedSchoolId
    };
};

const updateAssignment = async (
    id,
    schoolId,
    classId,
    subjectId
) => {

    // =========================================
    // FIND ASSIGNMENT
    // =========================================

    const assignment = await ClassSubject.findByPk(id);

    if (!assignment) {
        throw new Error(
            "Subject-class assignment not found"
        );
    }


    // =========================================
    // CHECK CLASS
    // =========================================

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


    // =========================================
    // CHECK SUBJECT
    // =========================================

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


    // =========================================
    // CHECK DUPLICATE
    // =========================================

    const existing = await ClassSubject.findOne({

        where: {
            class_id: classId,
            subject_id: subjectId
        }

    });


    if (
        existing &&
        existing.id !== assignment.id
    ) {

        throw new Error(
            "This subject is already assigned to this class."
        );

    }


    // =========================================
    // UPDATE
    // =========================================

    await assignment.update({

        class_id: classId,
        subject_id: subjectId

    });


    return assignment;
};


const deleteAssignment = async (id) => {
    const assignment =
        await ClassSubject.findByPk(id);
    if (!assignment) {
        throw new Error(
            "Assignment not found."
        );
    }
    await assignment.destroy();
    return true;
};



module.exports = {
    getAllSchools,
    getClassesBySchool,
    getSubjectsBySchool,
    getAllAssignments,
    assignSubjectToClass,
    deleteAssignment,
    updateAssignment,
    getEditData
};