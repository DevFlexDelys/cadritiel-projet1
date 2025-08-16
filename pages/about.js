/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Layout from '../components/Layout';
import { useEffect, useState } from 'react';

export default function About(){
  // (CSR: on va lire un petit statut depuis /api/status après le rendu.)
  const [status, setStatus] = useState(null);
  useEffect(()=>{ fetch('/api/status').then(r=>r.json()).then(setStatus); },[]);

  return (
    <Layout>
      <h2>À propos</h2>
      <p>Ce répertoire présente des variétés de brocolis biologiques de serres intérieures. Le projet démontre les bases de Next.js et respecte les modalités du laboratoire.</p>
      <ul>
        <li>Rendu statique (SSG) pour la liste et les fiches</li>
        <li>Rendu côté serveur (SSR) pour une page d’exemple</li>
        <li>Rendu côté client (CSR) ici via une petite API interne</li>
      </ul>
      <div style={{marginTop:20, padding:12, border:'1px solid #223122', borderRadius:12}}>
        <b>Statut de l’application (CSR):</b>
        <pre style={{whiteSpace:'pre-wrap'}}>{status ? JSON.stringify(status, null, 2) : 'Chargement...'}</pre>
      </div>
    </Layout>
  );
}
