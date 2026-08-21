const jwt = require("jsonwebtoken");


// Generate access token
const generateAccessToken = (payload) => {

    const token = jwt.sign(
        payload,
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn:
                process.env.ACCESS_EXPIRY || "1h"
        }
    );

    return token;
};


// Verify access token
const verifyAccessToken = (token) => {

    const decoded =
        jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

    return decoded;
};


module.exports = {
    generateAccessToken,
    verifyAccessToken
};