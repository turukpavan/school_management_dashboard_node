const { Teacher, School } = require("../models");


const getAllTeachers = async () => {

    return await Teacher.findAll({

        include: [

            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            }

        ],

        order: [["id", "DESC"]]

    });

};


const getTeacherById = async (id) => {

    return await Teacher.findByPk(id, {

        include: [

            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            }

        ]

    });

};


const createTeacher = async (data) => {

    const {
        name,
        email,
        address,
        phone,
        school_id
    } = data;


    return await Teacher.create({

        name,
        email,
        address,
        phone,
        school_id

    });

};


const updateTeacher = async (id, data) => {

    const teacher = await Teacher.findByPk(id);


    if (!teacher) {

        throw new Error("Teacher not found.");

    }


    await teacher.update(data);


    return teacher;

};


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