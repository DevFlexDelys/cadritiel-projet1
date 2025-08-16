/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
export default function handler(req, res){
  // (Petite API interne pour démontrer un fetch côté client (CSR) dans la page À propos.)
  res.status(200).json({
    ok: true,
    message: "Statut API interne OK",
    time: new Date().toISOString()
  });
}
