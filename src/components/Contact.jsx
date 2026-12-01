import React from 'react';
import s from './Contact.module.css';
export default function Contact(){return <section id="contact" className={`container ${s.contact}`} aria-labelledby="contact-title"><h2 id="contact-title">Plan your next project.</h2><p>Explore the capability checklist.</p><a className={`button ${s.cta}`} href="./project-checklist.html">View project checklist</a></section>}
