const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const VODTag = sequelize.define(
    "VODTag",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      vodID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      tagID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "vodtag",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return VODTag;
};
