"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {

    class TeacherSubject extends Model {

        static associate(models) {

            TeacherSubject.belongsTo(models.Teacher, {
                foreignKey: "teacher_id",
                as: "teacher"
            });


            TeacherSubject.belongsTo(models.Subject, {
                foreignKey: "subject_id",
                as: "subject"
            });

        }

    }


    TeacherSubject.init({

        id: {

            type: DataTypes.INTEGER,

            primaryKey: true,

            autoIncrement: true,

            allowNull: false

        },


        teacher_id: {

            type: DataTypes.INTEGER,

            allowNull: false

        },


        subject_id: {

            type: DataTypes.INTEGER,

            allowNull: false

        }

    }, {

        sequelize,

        modelName: "TeacherSubject",

        tableName: "teacher_subjects",

        timestamps: true

    });


    return TeacherSubject;

};