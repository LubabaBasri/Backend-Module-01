'use strict';

const { randomUUID } = require('crypto');

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Loans', [
      {
        id: randomUUID(),
        applicantName: 'Ali Khan',
        loanAmount: 50000.00,
        tenureMonths: 12,
        loanPurpose: 'Business Expansion',
        status: 'PENDING',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        applicantName: 'Sara Ahmed',
        loanAmount: 120000.00,
        tenureMonths: 24,
        loanPurpose: 'Home Renovation',
        status: 'APPROVED',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Loans', null, {});
  },
};