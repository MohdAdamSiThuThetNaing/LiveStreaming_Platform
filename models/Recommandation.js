const { DataTypes } = require("sequelize");

//const customDataTypes = require('../lib/sequelize-mysql-timestamp');

module.exports = function (sequelize) {
  const Recommandation = sequelize.define(
    "Recommandation",
    {
      ID: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true,
      },
      titleHeader: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      isHome: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      api_link: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      sorting: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      params: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      categoryID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      categoryName: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      videoOrLive: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      tableName: "recommandation",
      timestamps: true,
      paranoid: false,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
    }
  );

  return Recommandation;
};
