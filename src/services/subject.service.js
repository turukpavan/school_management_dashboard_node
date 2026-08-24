const { Subject, School } = require("../models");


/* ================================================= */
/* GET ALL SUBJECTS */
/* ================================================= */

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


/* ================================================= */
/* GET SUBJECT BY ID */
/* ================================================= */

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


/* ================================================= */
/* CREATE SUBJECT */
/* ================================================= */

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


/* ================================================= */
/* UPDATE SUBJECT */
/* ================================================= */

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


/* ================================================= */
/* DELETE SUBJECT */
/* ================================================= */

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