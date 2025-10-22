import React from 'react';
import { useParams } from 'react-router-dom';
import ACTIVITIES from '../data/activities';


export default function ActivityDetail(){
const { id } = useParams();
const act = ACTIVITIES.find(x=> x.id === id);
if(!act) return <div className="max-w-4xl mx-auto p-8">Actividad no encontrada.</div>;


return (
<main className="max-w-4xl mx-auto px-4 py-12">
<h2 className="text-2xl font-semibold mb-4">{act.title}</h2>
<p className="text-gray-700 mb-6">{act.short}</p>


<div className="bg-white p-6 rounded-xl card-shadow">
<h3 className="font-semibold mb-2">Descripción completa</h3>
<p className="text-gray-600 mb-4">Aquí se mostrará el resumen extraído del PDF y las instrucciones detalladas para docentes. (Contenido tomado de tus PDFs.)</p>
<a href={act.drive} target="_blank" rel="noreferrer" className="inline-block px-4 py-2 border rounded-md">Ver PDFs y fuentes (Drive)</a>


<div className="mt-6">
<h4 className="font-semibold mb-2">Trabajos destacados (ejemplos de estudiantes)</h4>
<p className="text-sm text-gray-600">En esta lista se enlazan archivos .html entregados por los estudiantes. Al hacer clic se abrirán en una pestaña nueva.</p>
<ul className="mt-3 list-disc ml-6 text-gray-700">
<li><a href="#" className="hover:underline">entrega_alumno1.html (ejemplo)</a></li>
<li><a href="#" className="hover:underline">entrega_alumno2.html (ejemplo)</a></li>
</ul>
</div>
</div>
</main>
);
}