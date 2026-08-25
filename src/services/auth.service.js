const { Admin } = require("../models");

const { comparePassword} = require("../helpers/bcrypt.helper");
const { generateAccessToken} = require("../helpers/jwt.helper");


const login = async (email,password) => {

    const admin = await Admin.findOne({
        where: {
            email
        }
    });
    if (!admin) {
        throw new Error(
            "Invalid email or password"
        );
    }
    const isPasswordValid =
        await comparePassword(
            password,
            admin.password
        );
    if (!isPasswordValid) {
        throw new Error(
            "Invalid email or password"
        );
    }
    const accessToken =
        generateAccessToken({
            adminId: admin.id,
            email: admin.email
        });
    return accessToken;
};


module.exports = {
    login
};