const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const UserAch = sequelize.define(
    "UserAch",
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
      streamKey: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      achievementID: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      status: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      totalAchGoal: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "user_ach",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return UserAch;
};
