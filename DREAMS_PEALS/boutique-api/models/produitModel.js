const db = require('../config/db');

exports.getAllProduits = (callback) => {
  db.query('SELECT * FROM produits', (err, results) => {
    if (err) return callback(err, null);
    callback(null, results);
  });
};
