/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Layout from '../components/Layout';

export async function getServerSideProps(){
  // (SSR: exécuté à chaque requête côté serveur; parfait pour des données qui bougent souvent.)
  const now = new Date().toISOString();
  const message = "Page SSR : données générées côté serveur à chaque chargement.";
  return { props: { now, message } };
}

export default function SSRPage({ now, message }){
  return (
    <Layout>
      <h2>Exemple SSR</h2>
      <p>{message}</p>
      <p><b>Horodatage :</b> {now}</p>
    </Layout>
  );
}
