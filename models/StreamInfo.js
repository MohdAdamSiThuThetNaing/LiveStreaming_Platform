const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const StreamInfo = sequelize.define(
    "StreamInfo",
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
      streamKey: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      showpast: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      pinMessage: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      privacySetting: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      followerOnlyChat: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "streaminfo",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return StreamInfo;
};
