const { Loan } = require('../../models');
const NotFoundError = require('../errors/not-found.error');

class LoanService {
  async getAllLoans() {
    return await Loan.findAll({
      order: [['createdAt', 'DESC']],
    });
  }

  async createLoan(data) {
    return await Loan.create(data);
  }

  async getLoanById(id) {
    const loan = await Loan.findByPk(id);

    if (!loan) {
      throw new NotFoundError('Loan not found');
    }

    return loan;
  }

  async updateLoan(id, data) {
    const loan = await this.getLoanById(id);

    await loan.update(data);

    return loan;
  }

  async deleteLoan(id) {
    const loan = await this.getLoanById(id);

    await loan.destroy();

    return { message: 'Loan deleted successfully' };
  }
}

module.exports = new LoanService();
