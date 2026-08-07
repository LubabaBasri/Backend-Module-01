const loanService = require('../services/loan.service');
const HTTP_STATUS = require('../enums/http-status.enum');

const getAllLoans = async (req, res, next) => {
  try {
    const loans = await loanService.getAllLoans();
    res.status(HTTP_STATUS.OK).json(loans);
  } catch (error) {
    next(error);
  }
};

const createLoan = async (req, res, next) => {
  try {
    const loan = await loanService.createLoan(req.body);
    res.status(HTTP_STATUS.CREATED).json(loan);
  } catch (error) {
    next(error);
  }
};

const getLoanById = async (req, res, next) => {
  try {
    const loan = await loanService.getLoanById(req.params.id);
    res.status(HTTP_STATUS.OK).json(loan);
  } catch (error) {
    next(error);
  }
};

const updateLoan = async (req, res, next) => {
  try {
    const loan = await loanService.updateLoan(req.params.id, req.body);
    res.status(HTTP_STATUS.OK).json(loan);
  } catch (error) {
    next(error);
  }
};

const deleteLoan = async (req, res, next) => {
  try {
    const result = await loanService.deleteLoan(req.params.id);
    res.status(HTTP_STATUS.OK).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllLoans,
  createLoan,
  getLoanById,
  updateLoan,
  deleteLoan,
};