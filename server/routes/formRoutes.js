const express = require('express');
const router = express.Router();
const Form = require('../models/formSchema');
const { submitForm, subscribeNewsletter } = require('../controllers/formController');

router.post('/submit' , submitForm)
router.post('/subscribe' , subscribeNewsletter)


module.exports = router;