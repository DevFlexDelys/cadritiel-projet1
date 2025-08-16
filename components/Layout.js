/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({children}){
  return (<>
    <Navbar />
    <main className="container">
      {children}
    </main>
    <Footer />
  </>);
}
