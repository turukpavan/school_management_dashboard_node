'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

    class Class extends Model {

        static associate(models) {

            // Class belongs to a School
            Class.belongsTo(models.School, {
                foreignKey: 'school_id',
                as: 'school'
            });

            Class.belongsToMany(models.Teacher, {
                through: models.TeacherClass,
                foreignKey: 'class_id',
                otherKey: 'teacher_id',
                as: 'teachers'
            });
            Class.belongsToMany(models.Subject, {
                through: models.ClassSubject,
                foreignKey: "class_id",
                otherKey: "subject_id",
                as: "subjects"
            });
        }
    }

    Class.init(
        {
            id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true,
                autoIncrement: true
            },

            name: {
                type: DataTypes.STRING,
                allowNull: false
            },

            school_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Class',
            tableName: 'classes',
            timestamps: true
        }
    );

    return Class;
};