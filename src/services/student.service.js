const { Student, School } = require("../models");

const getAllStudent = async () => {
    const students = await Student.findAll({
        include: {
            model: School,
            as: "school",
            attributes: ["id", "name"]
        }
    });
    return students;
};

const createStudent = async (data) => {
   const {first_name, last_name, school_id, email,phone } = data;
   const student = Student.create({first_name, last_name, school_id, email, phone});
    return student;
};

const updateStudent = async (studentId, data) => {
    const student = await Student.findByPk(studentId);
    if (!student) {
        throw new Error("Student not found");
    }
    // If school_id is being changed,
    // make sure the school exists
    if (data.school_id) {
        const school = await School.findByPk(data.school_id);
        if (!school) {
            throw new Error("School not found");
        }
    }
    await student.update({
        school_id: data.school_id,
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        address: data.address,
        phone: data.phone
    });
    return student;
};




const deleteStudent = async (studentId) => {
    const student = await Student.findByPk(studentId);
    if (!student) {
        throw new Error("Student not found");
    }
    await student.destroy();
    return true;
};



module.exports = {
    getAllStudent,
    createStudent,
    updateStudent,
    deleteStudent
};