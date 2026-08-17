'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Loan extends Model {
        static associate(models) {}
    }

    Loan.init(
        {
            loan_id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false,
            },

            applicant_name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },

            loan_amount: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },

            tenure_months: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },

            loan_purpose: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            status: {
                type: DataTypes.ENUM(
                    'PENDING',
                    'APPROVED',
                    'REJECTED'
                ),
                allowNull: false,
                defaultValue: 'PENDING',
            },

            created_at: {
                type: DataTypes.DATE,
                allowNull: false,
            },

            updated_at: {
                type: DataTypes.DATE,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: 'Loan',

            tableName: 'loans',

            timestamps: true,

            createdAt: 'created_at',
            updatedAt: 'updated_at',
        }
    );

    return Loan;
};