import React,{useState,useRef} from 'react';
import s from './Header.module.css';
export default function Header(){
 const [open,setOpen]=useState(false); const toggle=useRef(null);
 const close=()=>setOpen(false);
 return <header className={s.header}><div className={`container ${s.inner}`} onKeyDown={e=>{if(e.key==='Escape'&&open){close();toggle.current?.focus();}}}>
 <a href="#top" aria-label="Star Manufacturing India home"><img className={s.logo} src="./assets/logo.svg" alt="Star Manufacturing India" width="290" height="48"/></a>
 <button ref={toggle} type="button" className={s.toggle} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)}><span aria-hidden="true">{open?'×':'☰'}</span></button>
 <nav id="primary-nav" aria-label="Primary navigation" className={`${s.nav} ${open?s.open:''}`}><a href="#capabilities" onClick={close}>Capabilities</a><a href="#contact" onClick={close}>Contact</a><a className={`button ${s.cta}`} href="#contact" onClick={close}>Get in touch</a></nav></div></header>;
}
