/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home(){
  return (
    <Layout>
      <div className="hero" style={{backgroundImage:'url(/images/brocolis/background.jpg)'}}>
        <div className="inner">
          <h1>Projet réalisé par Félix Sylvestre-Kentzinger</h1>
          <p>Découvrez 20 variétés biologiques de brocolis cultivés en serres intérieures. Un rendu Next.js propre (SSG, SSR, CSR) et un design 2025 soigné.</p>
          <div style={{display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap'}}>
            <Link href="/brocolis"><button className="btn">Voir nos produits québécois</button></Link>
            <Link href="/about"><button className="btn alt">En savoir plus</button></Link>
          </div>
        </div>
      </div>
      <section className="section">
        <h2 style={{marginTop:0}}>Aperçu</h2>
        <p>Le site illustre le rendu statique (SSG) pour les variétés, le rendu côté serveur (SSR) pour une page d’exemple et un petit rendu côté client (CSR) via une API interne.</p>
      </section>
    </Layout>
  );
}
