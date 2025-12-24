const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Achievement = sequelize.define(
    "Achievement",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      achName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      achDesc: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      achGroupID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      totalAchCount: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      icon: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "achievement",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Achievement;
};
