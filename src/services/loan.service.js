const { Loan } = require('../models');
const { NotFoundError } = require('../errors/app-error');

class LoanService {
    async getAllLoans() {
        return await Loan.findAll({
            order: [['created_at', 'DESC']],
        });
    }

    async createLoan(data) {
        return await Loan.create(data);
    }

    async getLoanById(loanId) {
        const loan = await Loan.findByPk(loanId);

        if (!loan) {
            throw new NotFoundError('Loan not found');
        }

        return loan;
    }

    async updateLoan(loanId, data) {
        const loan = await this.getLoanById(loanId);

        await loan.update(data);

        return loan;
    }

    async deleteLoan(loanId) {
        const loan = await this.getLoanById(loanId);

        await loan.destroy();

        return {
            message: 'Loan deleted successfully',
        };
    }
}

module.exports = new LoanService();