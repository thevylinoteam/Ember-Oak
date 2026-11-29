// SPDX-License-Identifier: AGPL-3.0-only
// VYLINO showcase adaptation, 2026. Original Adminium POS retained.
import { useState, type ComponentType } from 'react';
import { MENU, BRAND } from '../data/demo';
import { goToScreen } from '../demoBridge';
import { usePos } from '../state/store';
import './showcase.css';

const groups = [
  {title:'Guest experience', screens:[['book','Book a table'],['manage','Manage booking'],['display','Customer display']]},
  {title:'Restaurant operations',screens:[['login','Staff login'],['register','Order register'],['floor','Table plan'],['kitchen','Kitchen display'],['pickup','Pickup queue'],['reservations','Reservations']]},
  {title:'Business management',screens:[['payment','Payment demo'],['refund','Refunds'],['eod','End-of-day report'],['staff','Staff clock'],['menu86','Menu availability'],['loyalty','Loyalty'],['giftcards','Gift cards'],['shiftclose','Close shift'],['tillsettings','Till settings']]},
] as const;
const categories = ['all','coffee','tea','food','bakery','cold'] as const;
const labels = {all:'All items',coffee:'Coffee',tea:'Tea',food:'Kitchen',bakery:'Bakery',cold:'Cold drinks'};
const sourceUrl='https://github.com/thevylinoteam/Ember-Oak';
function SourceNotice() {
  return <p className="eo-legal">Adapted from Adminium Point of Sale. Licensed under GNU AGPL v3; no warranty. <a href={sourceUrl} target="_blank" rel="noreferrer">Corresponding source code</a> · <a href="/LICENSE.txt" target="_blank" rel="noreferrer">Licence</a>.</p>;
}
export function Showcase({App}:{App:ComponentType}) {
  const [active,setActive]=useState(false);
  const [category,setCategory]=useState<(typeof categories)[number]>('all');
  const view=usePos(s=>s.view);
  function launch(id:string) {
    if(id==='tillsettings') usePos.getState().go('tillsettings');
    else goToScreen(id);
    setActive(true);
    window.scrollTo(0,0);
  }
  if(active) return <div className="eo-workspace">
    <header className="eo-workbar"><button onClick={()=>{setActive(false);window.scrollTo(0,0);}}>← Restaurant website</button><span>EMBER &amp; OAK / <b>DEMO ONLY</b></span><button onClick={()=>{if(window.confirm('Reset this demo session?'))window.location.reload();}}>Reset demo</button></header>
    <nav aria-label="Explore demo screens" className="eo-toolbar">{groups.flatMap(g=>g.screens.map(([id,label])=><button key={id} aria-pressed={view===id} onClick={()=>launch(id)}>{label}</button>))}{view==='login'&&<button onClick={()=>usePos.getState().autofillPin()}>Auto-fill demo PIN</button>}</nav>
    <div className="eo-app"><App/></div>
    <footer className="eo-workfooter"><span>Fictional sample venue: {BRAND} · Payments and messages are simulated.</span><SourceNotice/></footer>
  </div>;
  return <div className="eo-site">
    <header className="eo-header"><a className="eo-brand" href="#home">EMBER<span>&amp;</span>OAK</a><nav aria-label="Main navigation"><a href="#menu">Menu</a><a href="#experience">Experience</a><button className="eo-link" onClick={()=>launch('login')}>Staff demo ↗</button></nav><button className="eo-button" onClick={()=>launch('book')}>Reserve a table ↗</button></header>
    <main id="home"><section className="eo-hero"><div className="eo-hero-content"><span className="eo-kicker">A MODERN CAFÉ &amp; RESTAURANT CONCEPT</span><h1>Good food.<br/><em>Better together.</em></h1><p>A neighbourhood gathering place, from the first morning coffee to the last conversation. Explore our fictional menu and try a sample table reservation.</p><div className="eo-actions"><button className="eo-button" onClick={()=>launch('book')}>Try a reservation ↗</button><a href="#menu" className="eo-outline">Explore the menu</a></div><p className="eo-demo">Interactive portfolio by VYLINO · No real bookings or payments</p></div><div className="eo-hero-art"><span>THE EVERYDAY<br/>RITUAL.</span><img src={MENU.find(m=>m.id==='flatwhite')?.image} alt="Coffee served in a café"/><small>01 / COFFEE &amp; COMPANY</small></div></section>
    <section className="eo-section" id="menu"><div className="eo-section-head"><div><span className="eo-kicker">THE MENU / SAMPLE PRICES IN USD</span><h2>Made for the moment.</h2></div><p>Explore the same seeded catalogue used by the restaurant POS. Availability and prices are demonstration data.</p></div><div className="eo-filters" aria-label="Menu categories">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{labels[c]}</button>)}</div><div className="eo-menu">{MENU.filter(m=>category==='all'||m.cat===category).map(m=><article key={m.id}><img src={m.image} alt={m.name} loading="lazy"/><div><h3>{m.name}</h3><span>{m.available===false?'Unavailable': '$'+m.price.toFixed(2)}</span></div></article>)}</div></section>
    <section id="experience" className="eo-section eo-explore"><div className="eo-section-head"><div><span className="eo-kicker">BEHIND THE COUNTER</span><h2>Explore the whole business.</h2></div><p>Switch directly between the existing working screens. The sample POS venue is {BRAND}. No backend or actual transaction is involved.</p></div><div className="eo-groups">{groups.map(g=><article key={g.title}><h3>{g.title}</h3>{g.screens.map(([id,label])=><button key={id} onClick={()=>launch(id)}>{label} <span>↗</span></button>)}</article>)}</div><div className="eo-pin"><strong>Demo staff PINs</strong><p>Sam Rivera: 1234 · Alex Chen: 2468 · Jordan Diaz: 1357. Or select the auto-fill option on the login screen. Use fictional records only.</p></div></section>
    <section className="eo-section eo-cta"><div><span className="eo-kicker">VYLINO / DIGITAL SOLUTIONS</span><h2>Your restaurant.<br/>Your digital experience.</h2></div><a className="eo-button" href="https://vylino.com/">Discuss your project ↗</a></section></main><footer className="eo-footer"><p>EMBER &amp; OAK · Fictional demonstration, not a real restaurant.</p><SourceNotice/></footer>
  </div>;
}
