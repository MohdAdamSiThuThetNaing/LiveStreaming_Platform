const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Shop = sequelize.define(
    "Shop",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      bitsName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      charges: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      bitsCount: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      discount: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
    },
    {
      tableName: "shop",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Shop;
};
