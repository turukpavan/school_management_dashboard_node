const authMiddleware = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware')
const teacherClassController = require('../controllers/teacherClass.controller');
const subjectTeacherController = require('../controllers/subjectTeacher.controller');
const subjectClassController = require('../controllers/subjectClass.controller');
const {createsubjectClassSchema, updatesubjectClassSchema} = require('../validations/subjectClass.validation');
const {createTeacherClassSchema, updateTeacherClassSchema} = require('../validations/teacherClass.validation')
const {createTeacherSubjectSchema, updateTeacherSubjectSchema} = require('../validations/teacherSubject.validation');
const router = require('express').Router();


// =====================================================
// ASSIGN TEACHER TO CLASS
// =====================================================

router.get("/teacher-class", authMiddleware, teacherClassController.showTeacherClassAssignment);
router.post("/teacher-class", authMiddleware, validate(createTeacherClassSchema), teacherClassController.assignTeacherToClass);
router.get("/teacher-class/:id/edit", authMiddleware, teacherClassController.showEdit);
router.post("/teacher-class/:id/edit", authMiddleware, validate(updateTeacherClassSchema), teacherClassController.update);
router.get("/teacher-class/:id/delete", authMiddleware, teacherClassController.deleteTeacherClassAssignment);


// =====================================================
// ASSIGN SUBJECT TO TEACHER
// =====================================================

router.get("/subject-teacher", authMiddleware, subjectTeacherController.showSubjectAssignment);
router.post("/subject-teacher", authMiddleware, validate(createTeacherSubjectSchema), subjectTeacherController.assignSubjectToTeacher);
router.get("/subject-teacher/:id/edit", authMiddleware, subjectTeacherController.showEdit);
router.post("/subject-teacher/:id/edit", authMiddleware, validate(updateTeacherSubjectSchema), subjectTeacherController.update);
router.get("/subject-teacher/:id/delete", authMiddleware, subjectTeacherController.deleteSubjectTeacherAssignment);


// =====================================================
// ASSIGN SUBJECT TO CLASS
// =====================================================

router.get("/subject-class", authMiddleware, subjectClassController.showSubjectClassAssignment);
router.post("/subject-class", authMiddleware,validate(createsubjectClassSchema), subjectClassController.assignSubjectToClass);
router.get("/subject-class/:id/edit", authMiddleware, subjectClassController.showEdit);
router.post("/subject-class/:id/edit", authMiddleware,validate(updatesubjectClassSchema), subjectClassController.update);
router.get("/subject-class/:id/delete", authMiddleware, subjectClassController.deleteSubjectClassAssignment);


module.exports = router;