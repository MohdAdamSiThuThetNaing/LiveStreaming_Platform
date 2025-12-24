const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Follow = sequelize.define(
    "Follow",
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
      channelID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      isfollow: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "follow",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Follow;
};
