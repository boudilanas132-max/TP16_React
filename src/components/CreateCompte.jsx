
import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
  const [solde, setSolde] = useState('');
  const [type, setType] = useState('COURANT');

  const [saveCompte, { loading, error }] = useMutation(
    SAVE_COMPTE,
    {
      refetchQueries: [{ query: GET_ALL_COMPTES }],
      awaitRefetchQueries: true,
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await saveCompte({
        variables: {
          compte: {
            solde: parseFloat(solde),
            type,
          },
        },
      });

      setSolde('');
      setType('COURANT');

      alert('Compte créé avec succès !');
    } catch (err) {
      console.error(
        'Erreur lors de la création du compte :',
        err
      );
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">
        Créer un compte
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-medium mb-2">
            Solde initial :
          </label>

          <input
            type="number"
            step="0.01"
            value={solde}
            onChange={(e) => setSolde(e.target.value)}
            required
            placeholder="Entrez le solde initial"
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Type de compte :
          </label>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            className="w-full border rounded-lg p-2"
          >
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Création...' : 'Créer un compte'}
        </button>

        {error && (
          <p className="text-red-600">
            Erreur : {error.message}
          </p>
        )}

      </form>
    </div>
  );
};

export default CreateCompte;
