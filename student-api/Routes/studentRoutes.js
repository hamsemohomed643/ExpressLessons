const express = require('express');
const router = express.Router();
const middleware = require('../middle_ware/student_middleware');
router.use(middleware);

router.get('/', (req, res) => {
    res.send("Middleware is running");
});
const {
    getStudents,
    addStudent
} = require('../controllers/studentController');

router.get('/', getStudents);

router.post('/', addStudent);



module.exports = router;