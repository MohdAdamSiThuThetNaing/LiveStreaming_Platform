const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const ChatETE = sequelize.define(
    "ChatETE",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      senderID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      receiverID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      message: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      send_time:{
        type: "TIMESTAMP",
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "chat_ete",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return ChatETE;
};
