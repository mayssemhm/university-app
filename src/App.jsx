import './App.css';
import photo from './assets/photofiche.jpg';
import photo1 from './assets/photo1.jpg';
import photo2 from './assets/photo2.jpg';
import Header from './components/header.jsx';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';
import StudentCard from './components/Studentcard.jsx';
        const etudiants = [
    {
      nom: "hammouda",
      prénom: "mayssem",
      email: "mayssemhammouda5@gmail.com",
      téléphone: "21251358",
      Filière: "Génie logiciel et Systèmes d'information",
      Annéeétude: "2026/2027",
      Groupe: "GLSI2",
      ville: "mahdia",
      photo: photo,
    },
    {
      nom: "sarra",
      prénom: "trabelsi",
      email: "sarra.trabelsi@gmail.com",
      téléphone: "92518568",
      Filière: "Génie logiciel et Systèmes d'information",
      Annéeétude: "2026/2027",
      Groupe: "GLSI1",
      ville: "sousse",
      photo: photo2,
    },
    {
      nom: "zied",
      prénom: "khalfallah",
      email: "mariem.khalfallah@gmail.com",
      téléphone: "98963147",
      Filière: "Génie logiciel et Systèmes d'information",
      Annéeétude: "2026/2027",
      Groupe: "GLSI1",
      ville: "nabeul",
      photo: photo1,
    }
  ]
function App() {
  return (
    <div>
      <Header />
      <Navbar />
      <div className="container">
        {etudiants.map((etudiant) => (
          <StudentCard
            key={etudiant.email}
            nom={etudiant.nom}
            prenom={etudiant.prénom}
            email={etudiant.email}
            telephone={etudiant.téléphone}
            filiere={etudiant.Filière}
            anneeetude={etudiant.Annéeétude}
            groupe={etudiant.Groupe}
            ville={etudiant.ville}
            photo={etudiant.photo}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default App


