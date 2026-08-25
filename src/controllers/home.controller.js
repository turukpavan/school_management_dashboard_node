const homeService = require("../services/home.service");


const showHome = async (req, res) => {
    try {
        const admin = await homeService.getAdminById(req.user.adminId)
        if (!admin) {
            return res.redirect("/login");
        }
        return res.render("home", {
            user: admin
        });
    } catch (error) {       
        console.error(error);
        req.flash(
            "error",
            "Something went wrong. Please login again."
        );
        return res.redirect("/login");
    }
};


module.exports ={showHome}

