const express = require('express');
const router = express.Router();


const versionsController = require('../controllers/versions');
const validation = require('../middleware/validate');
const { isAuthenticated } = require('../middleware/authenticate');

router.get('/', versionsController.getAll);
router.get('/:id', versionsController.getSingle);
router.post('/', isAuthenticated, validation.saveVersion, versionsController.createVersion);
router.put('/:id', isAuthenticated, validation.saveVersion, versionsController.updateVersion);
router.delete('/:id', isAuthenticated, versionsController.deleteVersion);

module.exports = router;