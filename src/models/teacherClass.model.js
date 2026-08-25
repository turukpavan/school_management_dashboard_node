'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    class TeacherClass extends Model {

        static associate(models) {

            TeacherClass.belongsTo(models.Teacher, {
                foreignKey: 'teacher_id',
                as: 'teacher'
            });

            TeacherClass.belongsTo(models.Class, {
                foreignKey: 'class_id',
                as: 'class'
            });

        }

    }

    TeacherClass.init({

        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        teacher_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        class_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }

    }, {

        sequelize,
        modelName: 'TeacherClass',
        tableName: 'teacher_classes'

    });

    return TeacherClass;
};