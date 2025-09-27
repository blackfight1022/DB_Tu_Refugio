const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usuarios.controller');

router.post('/', ctrl.crearUsuarios);
router.get('/', ctrl.listarUsuarioss);
router.get('/:id', ctrl.obtenerUsuarios);
router.put('/:id', ctrl.actualizarUsuarios);
router.delete('/:id', ctrl.eliminarUsuarios);

module.exports = router;