const { Redisclient } = require("../config/redis");
const jwt = require("jsonwebtoken");



const authUser = async (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    const isBlacklisted = await Redisclient.get(token);

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Token is blacklisted"
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (err) {

        return res.status(401).json({
            message: "Invalid Token"
        });
    }
};

module.exports = {authUser};