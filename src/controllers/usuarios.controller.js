const { Usuarios } = require('../models');

exports.crearUsuarios = async (req, res) => {
  try {
    const data = await Usuarios.create(req.body);
    res.status(201).json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.listarUsuarioss = async (req, res) => {
  try {
    const data = await Usuarios.findAll();
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.obtenerUsuarios = async (req, res) => {
  try {
    const data = await Usuarios.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Usuarios no encontrado' });
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.actualizarUsuarios = async (req, res) => {
  try {
    const data = await Usuarios.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Usuarios no encontrado' });
    await data.update(req.body);
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.eliminarUsuarios = async (req, res) => {
  try {
    const data = await Usuarios.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Usuarios no encontrado' });
    await data.destroy();
    res.json({ message: 'Usuarios eliminado' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};