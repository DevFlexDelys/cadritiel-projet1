/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Layout from '../../components/Layout';
import Image from 'next/image';
import data from '../../data/brocolis';

export async function getStaticPaths(){
  // (On génère les chemins pour chaque variété.)
  const paths = data.map(d => ({ params: { id: d.id }}));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }){
  // (On récupère la variété demandée.)
  const item = data.find(d => d.id === params.id);
  return { props: { item } };
}

export default function BrocoliDetails({ item }){
  return (
    <Layout>
      <h2>{item.nom}</h2>
      <Image src={item.image} alt={item.nom} width={1000} height={700} style={{borderRadius:12}}/>
      <p style={{marginTop:12}}>{item.description}</p>
      <p><b>Valeur nutritionnelle :</b> {item.nutrition}</p>
      <table>
        <tbody>
          <tr><th>Origine</th><td>{item.origine}</td></tr>
          <tr><th>Période de récolte</th><td>{item.recolte}</td></tr>
          <tr><th>Usages culinaires</th><td>{item.usages}</td></tr>
        </tbody>
      </table>
    </Layout>
  );
}
