const authService = require("../services/auth.service");


const showLogin = (req, res) => {
    res.render("auth/login");
};


const login = async (req, res) => {
    const { email, password} = req.body;
    try {
        const accessToken = await authService.login( email,password);
        res.cookie(
            "accessToken",
            accessToken,
            {
                httpOnly: true
            }
        );
        return res.redirect("/");
    } catch (error) {
        req.flash(
            "error",
            error.message
        );
        return res.redirect(
            "/admin/login"
        );

    }

};


module.exports = {
    showLogin,
    login
};