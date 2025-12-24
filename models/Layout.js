const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Layout = sequelize.define(
    "Layout",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      layoutName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      layoutStyle: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "layout",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Layout;
};
