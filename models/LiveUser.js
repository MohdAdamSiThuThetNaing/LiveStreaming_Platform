const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const LiveUser = sequelize.define(
    "LiveUser",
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
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      liveHistoryID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      streamKey: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      in_time: {
        type: "TIMESTAMP",
        defaultValue: DataTypes.NOW
      },
      out_time: {
        type: 'TIMESTAMP',
        allowNull: true,
      },
    },
    {
      tableName: "live_user",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return LiveUser;
};
