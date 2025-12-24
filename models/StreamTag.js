const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const StreamTag = sequelize.define(
    "StreamTag",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      streaminfoID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tagID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "streamtag",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return StreamTag;
};
