import React from 'react';

export default function CarteMateriel({ data }) {
    return (
        <article>
            <p>id: {data.id}</p>
            <p>nom: {data.nom}</p>
            <p>categorie: {data.categorie}</p>
        </article>
    );
}
