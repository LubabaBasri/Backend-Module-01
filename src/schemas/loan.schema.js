const Joi = require('joi');

const createLoanSchema = Joi.object({
    applicant_name: Joi.string()
        .trim()
        .required()
        .max(100),

    loan_amount: Joi.number()
        .positive()
        .required(),

    tenure_months: Joi.number()
        .integer()
        .positive()
        .required(),

    loan_purpose: Joi.string()
        .trim()
        .required()
        .max(255),

    status: Joi.string()
        .valid('PENDING', 'APPROVED', 'REJECTED')
        .optional(),
});

const updateLoanSchema = Joi.object({
    applicant_name: Joi.string()
        .trim()
        .max(100),

    loan_amount: Joi.number()
        .positive(),

    tenure_months: Joi.number()
        .integer()
        .positive(),

    loan_purpose: Joi.string()
        .trim()
        .max(255),

    status: Joi.string()
        .valid('PENDING', 'APPROVED', 'REJECTED'),
}).min(1);

module.exports = {
    createLoanSchema,
    updateLoanSchema,
};