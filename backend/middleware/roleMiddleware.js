const ApiError = require("../utils/ApiError");

const authorize = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user) {
            return next(
                new ApiError(401, "Please login first")
            );
        }

        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new ApiError(
                    403,
                    "You do not have permission to access this resource"
                )
            );
        }

        next();
    };
};

module.exports = authorize;