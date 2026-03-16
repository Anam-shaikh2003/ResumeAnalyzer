const express = require('express');
const router = express.Router();
const ResumeController = require('../Controller/resume')
const {upload} = require('../util/multer')

router.post('/addResume',upload.single("resume"), ResumeController.addResume)
router.get('/get/:user',ResumeController.getallresume)
router.get('/get',ResumeController.getresumeAdmin)

module.exports = router