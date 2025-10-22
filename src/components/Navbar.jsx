import React from 'react';
import { Link, NavLink } from 'react-router-dom';


export default function Navbar(){
return (
<nav className="w-full bg-white/60 backdrop-blur-sm border-b">
<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<img src="/assets/mifoto.png" alt="Neider" className="w-12 h-12 rounded-full border" />
<div>
<div className="font-semibold">Neider Jiménez</div>
<small className="text-sm text-gray-600">Innovación · IA · Econofísica</small>
</div>
</Link>
<div className="flex items-center gap-4">
<NavLink to="/" end className={({isActive})=> isActive? 'font-medium text-accent':'text-gray-700 hover:text-accent'}>Inicio</NavLink>
<NavLink to="/actividades" className={({isActive})=> isActive? 'font-medium text-accent':'text-gray-700 hover:text-accent'}>Actividades</NavLink>
<NavLink to="/proyectos" className={({isActive})=> isActive? 'font-medium text-accent':'text-gray-700 hover:text-accent'}>Proyectos</NavLink>
<NavLink to="/contacto" className={({isActive})=> isActive? 'font-medium text-accent':'text-gray-700 hover:text-accent'}>Contacto</NavLink>
</div>
</div>
</nav>
);
}