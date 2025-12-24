const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const UserBan = sequelize.define(
    "UserBan",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      userID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      ban_userID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      ban_typeID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      ban_durationID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      ban_time: {
        type: "TIMESTAMP",
        defaultValue: DataTypes.NOW
      },
    },
    {
      tableName: "user_ban",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return UserBan;
};
