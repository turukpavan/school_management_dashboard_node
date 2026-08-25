"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {

    class ClassSubject extends Model {

        static associate(models) {

            ClassSubject.belongsTo(models.Class, {
                foreignKey: "class_id",
                as: "class"
            });

            ClassSubject.belongsTo(models.Subject, {
                foreignKey: "subject_id",
                as: "subject"
            });

        }

    }

    ClassSubject.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            class_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            subject_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: "ClassSubject",
            tableName: "class_subjects",
            timestamps: true
        }
    );

    return ClassSubject;
};