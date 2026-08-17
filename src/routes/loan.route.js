const express = require('express');

const router = express.Router();

const loanController = require('../controllers/loan.controller');

const validateRequest = require('../middleware/validate-request.middleware');

const {
    createLoanSchema,
    updateLoanSchema,
} = require('../schemas/loan.schema');


router.get(
    '/',
    loanController.getAllLoans
);

router.post(
    '/',
    validateRequest(createLoanSchema),
    loanController.createLoan
);

router.get(
    '/:loanId',
    loanController.getLoanById
);

router.put(
    '/:loanId',
    validateRequest(updateLoanSchema),
    loanController.updateLoan
);

router.delete(
    '/:loanId',
    loanController.deleteLoan
);
module.exports = router;