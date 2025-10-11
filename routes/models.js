const express = require('express');
const router = express.Router();


const modelsController = require('../controllers/models');
const validation = require('../middleware/validate');
const { isAuthenticated } = require('../middleware/authenticate');

router.get('/', modelsController.getAll);
router.get('/:id', modelsController.getSingle);
router.post('/', isAuthenticated, validation.saveModel, modelsController.createModel);
router.put('/:id', isAuthenticated, validation.saveModel, modelsController.updateModel);
router.delete('/:id', isAuthenticated, modelsController.deleteModel);

module.exports = router;