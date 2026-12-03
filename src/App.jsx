import './App.css';
import photo from './assets/photofiche.jpg';
import photo1 from './assets/photo1.jpg';
import photo2 from './assets/photo2.jpg';
import Header from './components/header.jsx';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';
import StudentCard from './components/Studentcard.jsx';
import { useState } from "react";

const etudiantsInitial = [
  {
    id: 1,
    nom: "hammouda",
    prenom: "mayssem",
    email: "mayssemhammouda5@gmail.com",
    telephone: "21251358",
    filiere: "Génie logiciel et Systèmes d'information",
    anneeEtude: "2026/2027",
    groupe: "GLSI2",
    ville: "mahdia",
    photo: photo,
  },
  {
    id: 2,
    nom: "sarra",
    prenom: "trabelsi",
    email: "sarra.trabelsi@gmail.com",
    telephone: "92518568",
    filiere: "Génie logiciel et Systèmes d'information",
    anneeEtude: "2026/2027",
    groupe: "GLSI1",
    ville: "sousse",
    photo: photo2,
  },
  {
    id: 3,
    nom: "zied",
    prenom: "khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "98963147",
    filiere: "Génie logiciel et Systèmes d'information",
    anneeEtude: "2026/2027",
    groupe: "GLSI1",
    ville: "nabeul",
    photo: photo1,
  },
];

function App() {
  const [etudiants, setEtudiants] = useState(etudiantsInitial);
  const [recherche, setRecherche] = useState("");

  function ajouterEtudiant() {
    const prenom = prompt("Saisir le prénom :");
    if (prenom === null || prenom.trim() === "") return;

    const nom = prompt("Saisir le nom :");
    if (nom === null || nom.trim() === "") return;

    const email = prompt("Saisir l'email :");
    if (email === null || email.trim() === "") return;

    const telephone = prompt("Saisir le téléphone :");
    if (telephone === null || telephone.trim() === "") return;

    const filiere = prompt("Saisir la filière :");
    if (filiere === null || filiere.trim() === "") return;

    const nouvelEtudiant = {
      id: Date.now(),
      prenom: prenom.trim(),
      nom: nom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere: filiere.trim(),
      anneeEtude: "2026/2027",
      groupe: "GLSI 1",
      ville: "Non renseignée",
      photo: photo,
    };

    setEtudiants((anciensEtudiants) => [
      ...anciensEtudiants,
      nouvelEtudiant,
    ]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Saisir le nouveau prénom :");

    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciensEtudiants) =>
        anciensEtudiants.map((etudiant) =>
          etudiant.id === id
            ? { ...etudiant, prenom: nouveauPrenom.trim() }
            : etudiant
        )
      );
    }
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <Navbar />

      <main className="container">
        <div className="actions">
          <button className="btn-add" onClick={ajouterEtudiant}>
            + Ajouter un étudiant
          </button>
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Rechercher par filière..."
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />
        </div>

        <h2>Liste des étudiants ({etudiantsFiltres.length})</h2>

        <div className="students-list">
          {etudiantsFiltres.length > 0 ? (
            etudiantsFiltres.map((etudiant) => (
              <StudentCard
                key={etudiant.id}
                id={etudiant.id}
                nom={etudiant.nom}
                prenom={etudiant.prenom}
                email={etudiant.email}
                telephone={etudiant.telephone}
                filiere={etudiant.filiere}
                anneeetude={etudiant.anneeEtude}
                groupe={etudiant.groupe}
                ville={etudiant.ville}
                photo={etudiant.photo}
                onSupprimer={supprimerEtudiant}
                onModifier={modifierEtudiant}
              />
            ))
          ) : (
            <p className="no-result">Aucun étudiant trouvé.</p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
