/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Layout from '../../components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import data from '../../data/brocolis';

export async function getStaticProps(){
  // (SSG: on prépare les données à l'avance pour une liste rapide et SEO-friendly.)
  return { props: { items: data } };
}

export default function BrocolisPage({ items }){
  return (
    <Layout>
      <h2>Variétés biologiques de serres intérieures</h2>
      <div className="grid">
        {items.map(item => (
          <div key={item.id} className="card">
            <div className="imgwrap">
              <Image src={item.image} alt={item.nom} width={800} height={540} />
            </div>
            <h3>{item.nom}</h3>
            <p>{item.description}</p>
            <Link href={`/brocolis/${item.id}`}><button className="btn" style={{marginTop:8}}>Voir la fiche</button></Link>
          </div>
        ))}
      </div>
    </Layout>
  );
}
