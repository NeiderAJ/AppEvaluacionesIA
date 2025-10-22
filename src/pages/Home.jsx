import React from 'react';


export default function Home(){
return (
<main className="max-w-5xl mx-auto px-4 py-12">
<section className="flex flex-col md:flex-row items-center gap-8">
<img src="/assets/mifoto.png" alt="Neider" className="w-40 h-40 rounded-full border" />
<div>
<h1 className="text-2xl font-bold">Neider Jiménez</h1>
<p className="mt-2 text-gray-700">Exploraciones educativas con IA, simulaciones interactivas y ciencia aplicada al aprendizaje. Aquí presento actividades docentes, ejemplos de entregas de estudiantes y proyectos de investigación aplicada.</p>
</div>
</section>


<section className="mt-10">
<h2 className="text-xl font-semibold mb-4">Resumen rápido</h2>
<div className="grid md:grid-cols-2 gap-4">
<div className="bg-white p-6 rounded-xl">Mostré 4 actividades diseñadas para que los estudiantes usen IA para generar .html, documentos y videos.</div>
<div className="bg-white p-6 rounded-xl">El sitio está pensado para docentes que quieran revisar las guías, descargar materiales y ver mejores entregas de estudiantes.</div>
</div>
</section>
</main>
);
}