const exppress = require('express');
const router = exppress.Router();
const ResumeController = require('../Controllers/resume');
const { upload } = require('../utils/multer');

router.post('/addResume', upload.single('resume'), ResumeController.addResume);
router.get('/get/:user',ResumeController.getAllResumeForUser);
router.get('/get',ResumeController.getResumeForAdmin);
module.exports = router;