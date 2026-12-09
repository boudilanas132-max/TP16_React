
import React from 'react';
import CompteList from './components/CompteList';
import CreateCompte from './components/CreateCompte';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-blue-700 text-white p-6">
        <h1 className="text-3xl font-bold text-center">
          Gestion des Comptes Bancaires
        </h1>
      </header>

      <main className="container mx-auto p-6">

        <CreateCompte />

        <div className="mt-8">
          <CompteList />
        </div>

      </main>

    </div>
  );
}

export default App;
