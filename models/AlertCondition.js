const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const AlertCondition = sequelize.define(
    "AlertCondition",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      conditionName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      type:{
        type: DataTypes.INTEGER,
        allowNull: true,
      }
    },
    {
      tableName: "alert_condition",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return AlertCondition;
};
