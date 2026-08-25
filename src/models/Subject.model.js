'use strict';

const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class Subject extends Model {

    static associate(models) {

      Subject.belongsTo(models.School, {
        foreignKey: "school_id",
        as: "school"
      });
      Subject.belongsToMany(models.Teacher, {
        through: models.TeacherSubject,
        foreignKey: "subject_id",
        otherKey: "teacher_id",
        as: "teachers"

      });
      Subject.belongsToMany(models.Class, {
        through: models.ClassSubject,
        foreignKey: "subject_id",
        otherKey: "class_id",
        as: "classes"
      });
    }
  }

  Subject.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true
    },
    school_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }

  }, {
    sequelize,
    modelName: 'Subject',
    tableName: 'subjects',
    timestamps: true
  });

  return Subject;
};