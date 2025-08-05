const produitModel = require('../models/produitModel');

exports.listerProduits = (req, res) => {
  produitModel.getAllProduits((err, produits) => {
    if (err) return res.status(500).json({ error: 'Erreur serveur' });
    res.json(produits);
  });
};
