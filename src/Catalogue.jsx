import React, { useState, useEffect } from 'react';
import CarteMateriel from './CarteMateriel';

const source = '/materiels.json';

export default function Catalogue() {
  const [datad, setDatad] = useState([]);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    async function getData() {
      let response = await fetch(source);
      const datar = await response.json();
      setDatad(datar);
    }

    getData();
  }, []);

 
  const materielsFiltres = datad.filter((e) =>
    e.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section aria-label="Catalogue">
      
      <label htmlFor="recherche">Rechercher par nom : </label>
      <input
        id="recherche"
        type="text"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <p>Nombre de matériels : {materielsFiltres.length}</p>
      <h1>Catalogue</h1>

      
      {materielsFiltres.length === 0 ? (
        <p>Aucun matériel trouvé</p>
      ) : (
        materielsFiltres.map((e) => (
          <CarteMateriel key={e.id} data={e} />
        ))
      )}
    </section>
  );
}
