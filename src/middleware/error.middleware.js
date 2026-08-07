const HTTP_STATUS = require("../enums/http-status.enum");

const errorMiddleware = (error, req, res, next) => {

    const statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

    res.status(statusCode).json({
        message: error.message || "Internal Server Error"
    });
};

module.exports = errorMiddleware;