import React from 'react';
import s from './Capabilities.module.css';
const capabilities=[['Precision components','Parts designed around your drawings and specifications.','feature_01.svg'],['Process planning','Coordinate materials, tooling and production requirements.','feature_02.svg'],['Quality inspection','Define inspection checkpoints before dispatch.','feature_03.svg']];
function CapabilityCard({item:[title,copy,icon]}){return <article className={s.card}><img src={`./assets/${icon}`} alt="" width="48" height="48"/><h3>{title}</h3><p>{copy}</p></article>}
export default function Capabilities(){return <section id="capabilities" className={`container ${s.section}`} aria-labelledby="capabilities-title"><h2 id="capabilities-title">Our capabilities</h2><p className={s.subtitle}>From specifications to dispatch.</p><div className={s.grid}>{capabilities.map(item=><CapabilityCard key={item[0]} item={item}/>)}</div></section>}
