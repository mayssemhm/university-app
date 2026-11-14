import '../Studentcard.css';

function StudentCard(props) {
  return (
    <div className="card">
      <h1>Fiche étudiant</h1>

      <img
        src={props.photo}
        alt="Photo de l'étudiante"
        width="150"
      />

      <p>
        <strong>Nom et prénom :</strong> {props.nom} {props.prenom}
      </p>

      <p><strong>Téléphone :</strong> {props.telephone}</p>
      <p><strong>Email :</strong> {props.email}</p>
      <p><strong>Filière :</strong> {props.filiere}</p>
      <p><strong>Année d'étude :</strong> {props.anneeetude}</p>
      <p><strong>Groupe :</strong> {props.groupe}</p>
      <p><strong>Ville :</strong> {props.ville}</p>

      <a href={`mailto:${props.email}`}>
        <button type="button">Contacter</button>
      </a>
    </div>
  );
}

export default StudentCard;