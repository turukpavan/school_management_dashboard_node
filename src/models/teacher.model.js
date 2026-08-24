"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {

    class Teacher extends Model {

        static associate(models) {

            // Teacher belongs to School
            Teacher.belongsTo(models.School, {
                foreignKey: "school_id",
                as: "school"
            });

            // Teacher belongs to Class
            Teacher.belongsTo(models.Class, {
                foreignKey: "class_id",
                as: "class"
            });

        }

    }

    Teacher.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            school_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            class_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            name: {
                type: DataTypes.STRING,
                allowNull: false
            },

            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },

            address: {
                type: DataTypes.TEXT,
                allowNull: false
            },

            phone: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: "Teacher",
            tableName: "teachers",
            timestamps: true
        }
    );

    return Teacher;
};