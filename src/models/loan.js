'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Loan extends Model {
    static associate(models) {}
  }

  Loan.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      applicantName: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      loanAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      tenureMonths: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      loanPurpose: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED'),
        allowNull: false,
        defaultValue: 'PENDING',
      },
    },
    {
      sequelize,
      modelName: 'Loan',
    }
  );

  return Loan;
};