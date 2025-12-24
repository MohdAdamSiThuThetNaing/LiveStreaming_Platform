const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Donate = sequelize.define(
    "Donate",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      userID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      liveHistoryID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      bits: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "donate",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Donate;
};
