/**
 * Projet réalisé par Félix Sylvestre-Kentzinger
 * © 2025 – Tous droits réservés
 */
import Layout from '../components/Layout';
import { useState } from 'react';

export default function Contact(){
  const [form, setForm] = useState({nom:'', courriel:'', message:''});
  const [ok, setOk] = useState(false);

  return (
    <Layout>
      <h2>Contact</h2>
      <p>Formulaire fictif côté client pour le laboratoire.</p>
      <form onSubmit={(e)=>{e.preventDefault(); setOk(true);}} style={{display:'grid', gap:12, maxWidth:520}}>
        <input placeholder="Nom" value={form.nom} onChange={e=>setForm({...form, nom:e.target.value})}
          style={{padding:10, borderRadius:8, border:'1px solid #223122', background:'#121412', color:'#f5f7f5'}}/>
        <input placeholder="Courriel" value={form.courriel} onChange={e=>setForm({...form, courriel:e.target.value})}
          style={{padding:10, borderRadius:8, border:'1px solid #223122', background:'#121412', color:'#f5f7f5'}}/>
        <textarea placeholder="Message" value={form.message} onChange={e=>setForm({...form, message:e.target.value})}
          rows={5} style={{padding:10, borderRadius:8, border:'1px solid #223122', background:'#121412', color:'#f5f7f5'}}/>
        <button className="btn" type="submit">Envoyer</button>
      </form>
      {ok && <p style={{marginTop:12}}>Merci! Votre message a été noté (simulation pour le labo).</p>}
    </Layout>
  );
}
