const express = require('express');
const router = express.Router();


const makesController = require('../controllers/makes');
const validation = require('../middleware/validate');
const { isAuthenticated } = require('../middleware/authenticate');

router.get('/', makesController.getAll);
router.get('/:id', makesController.getSingle);
router.post('/', isAuthenticated, validation.saveMake, makesController.createMake);
router.put('/:id', isAuthenticated, validation.saveMake, makesController.updateMake);
router.delete('/:id', isAuthenticated, makesController.deleteMake);

module.exports = router;