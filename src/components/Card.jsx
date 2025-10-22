import React from 'react';
import { Link } from 'react-router-dom';


export default function Card({id, title, short}){
return (
<div className="bg-white p-6 rounded-2xl card-shadow hover:scale-[1.01] transition-transform">
<h3 className="text-lg font-semibold mb-2">{title}</h3>
<p className="text-gray-600 mb-4">{short}</p>
<Link to={`/actividades/${id}`} className="inline-block px-4 py-2 border rounded-md text-sm">Ver más</Link>
</div>
);
}