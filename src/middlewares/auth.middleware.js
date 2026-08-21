const {verifyAccessToken} = require("../helpers/jwt.helper");

const authenticate = (req, res, next) => {
    try {
        const token = req.cookies.accessToken;

        if (!token) {
            return res.redirect("/admin/login");
        }

        const decoded = verifyAccessToken(token) 
        req.user = decoded;

        next();

    } catch (error) {
        return res.redirect("/admin/login");
    }
};

module.exports = authenticate;