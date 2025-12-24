const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const BanType = sequelize.define(
    "BanType",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      type_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      isAdmin: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
    },
    {
      tableName: "ban_type",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return BanType;
};
