const { Class, School } = require("../models");


const getAllClasses = async () => {

    return await Class.findAll({

        include: [
            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            }
        ],

        order: [
            ["id", "DESC"]
        ]

    });

};


const getClassById = async (classId) => {

    return await Class.findByPk(classId, {

        include: [
            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            }
        ]

    });

};


const createClass = async (data) => {

    const {
        name,
        school_id
    } = data;


    // Check school exists

    const school = await School.findByPk(school_id);

    if (!school) {
        throw new Error("School not found.");
    }


    // Create class

    return await Class.create({

        name,
        school_id

    });

};


const updateClass = async (classId, data) => {

    const classData = await Class.findByPk(classId);

    if (!classData) {
        throw new Error("Class not found.");
    }


    // Check school exists

    const school = await School.findByPk(data.school_id);

    if (!school) {
        throw new Error("School not found.");
    }


    await classData.update({

        name: data.name,
        school_id: data.school_id

    });


    return classData;

};


const deleteClass = async (classId) => {

    const classData = await Class.findByPk(classId);

    if (!classData) {
        throw new Error("Class not found.");
    }


    await classData.destroy();

    return true;

};


module.exports = {
    getAllClasses,
    getClassById,
    createClass,
    updateClass,
    deleteClass
};