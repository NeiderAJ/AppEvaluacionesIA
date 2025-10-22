import React from 'react';


export default function Projects(){
const links = [
{title:'MiCV', url:'http://storage.googleapis.com/neiderjimenez/index.html'},
{title:'Mecadigital', url:'https://mecadigital-19.web.app'},
{title:'QuantHashLab', url:'https://neideraj.github.io/quanthashlab/'},
{title:'Simulaciones Ondas', url:'https://neideraj.github.io/LaboratorioOndas/'}
];
return (
<main className="max-w-5xl mx-auto px-4 py-12">
<h2 className="text-2xl font-semibold mb-6">Proyectos y trabajos</h2>
<div className="grid md:grid-cols-2 gap-4">
{links.map(l=> (
<a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="bg-white p-6 rounded-xl card-shadow hover:scale-[1.01] transition">
<div className="font-semibold">{l.title}</div>
<div className="text-sm text-gray-600 mt-2">Visitar</div>
</a>
))}
</div>


<div className="mt-8 text-gray-700">Físico dedicado a la econofísica, la criptografía y las finanzas descentralizadas, apasionado por la ciencia y el conocimiento.</div>
</main>
);
}