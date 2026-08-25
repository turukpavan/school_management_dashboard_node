const { Subject, School } = require("../models");


const getAllSubjects = async () => {

    return await Subject.findAll({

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


const getSubjectById = async (id) => {

    return await Subject.findByPk(id, {

        include: [
            {
                model: School,
                as: "school",
                attributes: ["id", "name"]
            }
        ]

    });

};


const createSubject = async (data) => {

    const {
        name,
        school_id
    } = data;


    return await Subject.create({

        name,
        school_id

    });

};


const updateSubject = async (id, data) => {

    const subject = await Subject.findByPk(id);


    if (!subject) {

        throw new Error("Subject not found.");

    }


    await subject.update({

        name: data.name,
        school_id: data.school_id

    });


    return subject;

};


const deleteSubject = async (id) => {

    const subject = await Subject.findByPk(id);


    if (!subject) {

        throw new Error("Subject not found.");

    }


    await subject.destroy();


    return true;

};


module.exports = {
    getAllSubjects,
    getSubjectById,
    createSubject,
    updateSubject,
    deleteSubject
};