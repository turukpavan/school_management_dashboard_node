const { School } = require("../models");


const getAllSchools = async () => {

    const schools = await School.findAll({
        order: [["createdAt", "DESC"]]
    });

    return schools;
};


const createSchool = async (data) => {
    const { name, address, email, phone } = data;
    const school = await School.create({
        name,
        address,
        email,
        phone
    });

    return school;
};


const getSchoolById = async (id) => {
    const school = await School.findByPk(id);
    return school;
};


const editSchool = async (id, data) => {

    const school = await School.findByPk(id);
    if (!school) {
        throw new Error("School not found");
    }
    await school.update({
        name: data.name,
        address: data.address,
        email: data.email,
        phone: data.phone
    });
    return school;
};


const deleteSchool = async (id) => {
    const school = await School.findByPk(id);
    if (!school) {
        throw new Error("School not found");
    }
    await school.destroy();
    return true;
};


module.exports = {
    getAllSchools,
    createSchool,
    getSchoolById,
    editSchool,
    deleteSchool
};