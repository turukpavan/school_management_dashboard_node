const { Admin } = require("../models");


const getAdminById = async (adminId) => {

    const admin = await Admin.findByPk(adminId);

    return admin;
};


module.exports = {
    getAdminById
};