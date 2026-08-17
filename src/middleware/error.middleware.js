const { AppError } = require('../errors/app-error');
const HTTP_STATUS = require('../enums/http-status.enum');

const errorMiddleware = (error, req, res, next) => {
    console.error(error);

    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }

    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: 'Internal server error',
    });
};

module.exports = errorMiddleware;