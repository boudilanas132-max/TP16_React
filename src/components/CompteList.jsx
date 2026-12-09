
import React from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  if (loading) {
    return <p>Chargement des comptes...</p>;
  }

  if (error) {
    return <p>Erreur : {error.message}</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        Liste des Comptes
      </h2>

      {data?.allComptes?.length === 0 && (
        <p>Aucun compte disponible.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.allComptes?.map((compte) => (
          <div
            key={compte.id}
            className="border rounded-lg p-4 shadow-sm bg-white"
          >
            <p><strong>ID :</strong> {compte.id}</p>

            <p>
              <strong>Solde :</strong> {compte.solde} €
            </p>

            <p>
              <strong>Date de création :</strong>{' '}
              {new Date(compte.dateCreation).toLocaleDateString()}
            </p>

            <p>
              <strong>Type :</strong> {compte.type}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompteList;
