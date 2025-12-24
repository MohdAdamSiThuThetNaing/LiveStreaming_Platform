const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const OnlineUsers = sequelize.define(
    "OnlineUsers",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      online_userID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      socketID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      streamKey: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      chatRoomID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "online_user",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return OnlineUsers;
};
