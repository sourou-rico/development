const express = require('express');
const router = express.Router();
const db = require('../db');

// ➕ Ajouter un employé
router.post('/', (req, res) => {
  const { nom, salaire_base, date_embauche } = req.body;
  const sql = 'INSERT INTO employes (nom, salaire_base, date_embauche) VALUES (?, ?, ?)';
  db.query(sql, [nom, salaire_base, date_embauche], (err, result) => {
    if (err) {
      return res.status(500).json({ erreur: err.message });
    }
    res.status(201).json({ message: 'Employé ajouté', id: result.insertId });
  });
});

// 📄 Obtenir tous les employés
router.get('/', (req, res) => {
  db.query('SELECT * FROM employes', (err, results) => {
    if (err) {
      return res.status(500).json({ erreur: err.message });
    }
    res.json(results);
  });
});

// ✏️ Modifier un employé
router.put('/:id', (req, res) => {
  const { nom, salaire_base, date_embauche } = req.body;
  const sql = 'UPDATE employes SET nom = ?, salaire_base = ?, date_embauche = ? WHERE id = ?';
  db.query(sql, [nom, salaire_base, date_embauche, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ erreur: err.message });
    res.json({ message: 'Employé mis à jour' });
  });
});

// ❌ Supprimer un employé
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM employes WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ erreur: err.message });
    res.json({ message: 'Employé supprimé' });
  });
});

module.exports = router;
