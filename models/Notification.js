const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Notification = sequelize.define(
    "Notification",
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
      channelID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      notimessage: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      bits: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      subscribeID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      followID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      donateID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "notification",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Notification;
};
