
import '../Studentcard.css';
import { useState } from "react";

function StudentCard(props) {

  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  const basculerInformations = () => {
    setCoordonneesVisibles(!coordonneesVisibles);
  };

  return (
    <div className="card">
      <h1>Fiche étudiant</h1>

      <img
        src={props.photo}
        alt="Photo de l'étudiant"
        width="150"
      />

      <p>
        <strong>Nom et prénom :</strong> {props.nom} {props.prenom}
      </p>

      <p><strong>Filière :</strong> {props.filiere}</p>
      <p><strong>Année d'étude :</strong> {props.anneeetude}</p>
      <p><strong>Groupe :</strong> {props.groupe}</p>

      {coordonneesVisibles && (
        <>
          <p><strong>Téléphone :</strong> {props.telephone}</p>
          <p><strong>Email :</strong> {props.email}</p>
          <p><strong>Ville :</strong> {props.ville}</p>

          <a href={`mailto:${props.email}`}>
            <button type="button">Contacter</button>
          </a>
        </>
      )}

      <button type="button" onClick={basculerInformations}>
        {coordonneesVisibles
          ? "Masquer les informations"
          : "Afficher les informations"}
      </button>

      <button
        type="button"
        onClick={() => props.onModifier(props.id)}
      >
        Modifier
      </button>

      <button
        type="button"
        onClick={() => props.onSupprimer(props.id)}
      >
        Supprimer
      </button>

    </div>
  );
}

export default StudentCard;
