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
            Class.hasMany(models.Teacher, {
                foreignKey: "class_id",
                as: "teachers"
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