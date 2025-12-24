const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const LiveHistory = sequelize.define(
    "LiveHistory",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        //autoIncrement: true,
      },
      streamKey: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      channelID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      viewCount: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      live_start: {
        type: "TIMESTAMP",
        defaultValue: DataTypes.NOW
      },
      live_end: {
        type: "TIMESTAMP",
      },
      thumbnail: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      isStart: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
    },
    {
      tableName: "live_history",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return LiveHistory;
};
