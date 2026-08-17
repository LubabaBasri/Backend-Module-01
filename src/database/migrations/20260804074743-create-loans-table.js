'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('loans', {
            loan_id: {
                type: Sequelize.UUID,
                defaultValue: Sequelize.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },

            applicant_name: {
                type: Sequelize.STRING(100),
                allowNull: false,
            },

            loan_amount: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
            },

            tenure_months: {
                type: Sequelize.INTEGER,
                allowNull: false,
            },

            loan_purpose: {
                type: Sequelize.STRING(255),
                allowNull: false,
            },

            status: {
                type: Sequelize.ENUM(
                    'PENDING',
                    'APPROVED',
                    'REJECTED'
                ),
                allowNull: false,
                defaultValue: 'PENDING',
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
            },

            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
            },
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('loans');
    },
};