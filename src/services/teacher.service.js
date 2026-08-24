const { Teacher, School, Class } = require("../models");


/* ================================================= */
/* GET ALL TEACHERS */
/* ================================================= */

const getAllTeachers = async () => {

    return await Teacher.findAll({

        include: [

            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            },

            {
                model: Class,
                as: "class",
                attributes: ["id", "name"]
            }

        ],

        order: [["id", "DESC"]]

    });

};


/* ================================================= */
/* GET TEACHER BY ID */
/* ================================================= */

const getTeacherById = async (id) => {

    return await Teacher.findByPk(id, {

        include: [

            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            },

            {
                model: Class,
                as: "class",
                attributes: ["id", "name"]
            }

        ]

    });

};


/* ================================================= */
/* CREATE TEACHER */
/* ================================================= */

const createTeacher = async (data) => {

    const {
        name,
        email,
        address,
        phone,
        class_id,
        school_id
    } = data;


    return await Teacher.create({

        name,
        email,
        address,
        phone,
        class_id,
        school_id

    });

};


/* ================================================= */
/* UPDATE TEACHER */
/* ================================================= */

const updateTeacher = async (id, data) => {

    const teacher = await Teacher.findByPk(id);


    if (!teacher) {

        throw new Error("Teacher not found.");

    }


    await teacher.update(data);


    return teacher;

};


/* ================================================= */
/* DELETE TEACHER */
/* ================================================= */

const deleteTeacher = async (id) => {

    const teacher = await Teacher.findByPk(id);


    if (!teacher) {

        throw new Error("Teacher not found.");

    }


    await teacher.destroy();


    return true;

};


module.exports = {

    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    deleteTeacher

};