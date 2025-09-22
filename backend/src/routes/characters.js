const express = require('express');
const router = express.Router();
const { 
  getAllCharacters, 
  getCharacterById, 
  searchCharacters 
} = require('../controllers/characterController');
const { authenticate } = require('../middleware/auth');

router.get('/', getAllCharacters);
router.get('/search', searchCharacters);
router.get('/:id', getCharacterById);

module.exports = router;