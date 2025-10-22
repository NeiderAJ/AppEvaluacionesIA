import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Activities from './pages/Activities';
import ActivityDetail from './pages/ActivityDetail';
import Projects from './pages/Projects';
import Contact from './pages/Contact';


export default function App(){
return (
<div className="min-h-screen flex flex-col">
<Navbar />
<div className="flex-1">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/actividades" element={<Activities/>} />
<Route path="/actividades/:id" element={<ActivityDetail/>} />
<Route path="/proyectos" element={<Projects/>} />
<Route path="/contacto" element={<Contact/>} />
</Routes>
</div>
<Footer />
</div>
);
}