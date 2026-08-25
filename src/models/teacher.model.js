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
            Teacher.belongsToMany(models.Subject, {
                through: models.TeacherSubject,
                foreignKey: "teacher_id",
                otherKey: "subject_id",
                as: "subjects"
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