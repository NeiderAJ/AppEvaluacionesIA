import React from 'react';
import ACTIVITIES from '../data/activities';
import Card from '../components/Card';


export default function Activities(){
return (
<main className="max-w-6xl mx-auto px-4 py-12">
<h2 className="text-2xl font-semibold mb-6">Actividades</h2>
<div className="grid md:grid-cols-2 gap-6">
{ACTIVITIES.map(a=> <Card key={a.id} {...a} />)}
</div>
</main>
);
}