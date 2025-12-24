const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const ChatRoom = sequelize.define(
    "ChatRoom",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      room_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "chat_room",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return ChatRoom;
};
