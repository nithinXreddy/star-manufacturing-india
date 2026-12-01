import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Capabilities from './components/Capabilities.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
export default function App(){return <div id="top"><a className="button skip" href="#main-content">Skip to content</a><Header/><main id="main-content" tabIndex={-1}><Hero/><Capabilities/><Contact/></main><Footer/></div>}
