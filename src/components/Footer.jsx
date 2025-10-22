import React from 'react';


export default function Footer(){
return (
<footer className="mt-12 border-t py-8 bg-white/60">
<div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-start justify-between gap-6">
<div>
<div className="font-semibold">Neider Jiménez</div>
<div className="text-sm text-gray-600">Físico — Econofísica · Cripto · FinTech</div>
<div className="mt-3 text-sm text-gray-600">Correo: neider@example.com</div>
</div>
<div className="flex flex-col">
<div className="font-semibold">Proyectos</div>
<a href="http://storage.googleapis.com/neiderjimenez/index.html" target="_blank" rel="noreferrer" className="text-sm hover:underline">MiCV</a>
<a href="https://mecadigital-19.web.app" target="_blank" rel="noreferrer" className="text-sm hover:underline">Mecadigital</a>
<a href="https://neideraj.github.io/quanthashlab/" target="_blank" rel="noreferrer" className="text-sm hover:underline">QuantHashLab</a>
<a href="https://neideraj.github.io/LaboratorioOndas/" target="_blank" rel="noreferrer" className="text-sm hover:underline">Simulaciones Ondas</a>
</div>
</div>
</footer>
);
}