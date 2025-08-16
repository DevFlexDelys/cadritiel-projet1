/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import '../styles/global.css';

export default function MyApp({ Component, pageProps }){
  // (Entrée globale: on applique les styles puis on rend la page courante.)
  return <Component {...pageProps} />;
}
