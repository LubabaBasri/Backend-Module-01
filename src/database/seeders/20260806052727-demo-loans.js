'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        const now = new Date();

        await queryInterface.bulkInsert('loans', [
            {
                loan_id: Sequelize.literal('gen_random_uuid()'),
                applicant_name: 'Ali Khan',
                loan_amount: 500000.00,
                tenure_months: 24,
                loan_purpose: 'Home renovation',
                status: 'APPROVED',
                created_at: now,
                updated_at: now,
            },
            {
                loan_id: Sequelize.literal('gen_random_uuid()'),
                applicant_name: 'Sara Ahmed',
                loan_amount: 250000.00,
                tenure_months: 12,
                loan_purpose: 'Small business expansion',
                status: 'PENDING',
                created_at: now,
                updated_at: now,
            },
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('loans', null, {});
    },
};