const loanService = require('../services/loan.service');
const HTTP_STATUS = require('../enums/http-status.enum');
const asyncHandler = require('../middleware/async-handler.middleware');

const getAllLoans = asyncHandler(async (req, res) => {
    const loans = await loanService.getAllLoans();

    res.status(HTTP_STATUS.OK).json(loans);
});

const createLoan = asyncHandler(async (req, res) => {
    const loan = await loanService.createLoan(req.body);

    res.status(HTTP_STATUS.CREATED).json(loan);
});

const getLoanById = asyncHandler(async (req, res) => {
    const loan = await loanService.getLoanById(req.params.loanId);

    res.status(HTTP_STATUS.OK).json(loan);
});

const updateLoan = asyncHandler(async (req, res) => {
    const loan = await loanService.updateLoan(
        req.params.loanId,
        req.body
    );

    res.status(HTTP_STATUS.OK).json(loan);
});

const deleteLoan = asyncHandler(async (req, res) => {
    const result = await loanService.deleteLoan(
        req.params.loanId
    );

    res.status(HTTP_STATUS.OK).json(result);
});

module.exports = {
    getAllLoans,
    createLoan,
    getLoanById,
    updateLoan,
    deleteLoan,
};