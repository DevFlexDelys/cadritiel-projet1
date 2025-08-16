/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Link from 'next/link';

export default function Navbar(){
  return (
    <nav className="navbar">
      <div style={{display:'flex', alignItems:'center', gap:12}}>
        <Link href="/"><b>Variétés de Brocolis</b></Link>
      </div>
      <div style={{display:'flex', alignItems:'center'}}>
        <Link href="/" style={{margin:'0 10px'}}>Accueil</Link>
        <Link href="/about" style={{margin:'0 10px'}}>À propos</Link>
        <Link href="/brocolis" style={{margin:'0 10px'}}>Variétés</Link>
        <Link href="/contact" style={{margin:'0 10px'}}>Contact</Link>
        <Link href="/ssr" style={{margin:'0 10px'}}>SSR</Link>
      </div>
    </nav>
  );
}
