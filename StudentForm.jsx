
import { useState } from "react";
import "./StudentForm.css";

function StudentForm({
    onAjouterEtudiant,
    etudiantAModifier,
    onModifierEtudiant
}) {

    // 1. Initialisation des états
    const [nom, setNom] = useState(etudiantAModifier?.nom || "");
    const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
    const [email, setEmail] = useState(etudiantAModifier?.email || "");
    const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
    const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
    const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
    const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
    const [ville, setVille] = useState(etudiantAModifier?.ville || "");
    const [photo, setPhoto] = useState(etudiantAModifier?.photo || "");

    // 2. État pour les erreurs
    const [erreurs, setErreurs] = useState({});

    // 3. Fonction pour sélectionner une photo
    const handlePhoto = (e) => {
        const fichier = e.target.files[0];

        if (fichier) {
            setPhoto(URL.createObjectURL(fichier));
        }
    };

    // 4. Fonction de validation
    const validerFormulaire = () => {
        const nouvellesErreurs = {};

        if (!nom.trim()) {
            nouvellesErreurs.nom = "Le nom est obligatoire";
        }

        if (!prenom.trim()) {
            nouvellesErreurs.prenom = "Le prénom est obligatoire";
        }

        if (!email.trim()) {
            nouvellesErreurs.email = "L'email est obligatoire";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nouvellesErreurs.email = "Format email invalide";
        }

        if (!telephone.trim()) {
            nouvellesErreurs.telephone = "Le téléphone est obligatoire";
        }

        setErreurs(nouvellesErreurs);

        return Object.keys(nouvellesErreurs).length === 0;
    };

    // 5. Fonction de soumission
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validerFormulaire()) {
            return;
        }

        const nouvelEtudiant = {
            nom,
            prenom,
            email,
            telephone,
            filiere,
            anneeEtude,
            groupe,
            ville,
            photo
        };

        if (etudiantAModifier) {
            onModifierEtudiant(nouvelEtudiant);
        } else {
            onAjouterEtudiant(nouvelEtudiant);
        }

        // Vider le formulaire après l'ajout
        if (!etudiantAModifier) {
            setNom("");
            setPrenom("");
            setEmail("");
            setTelephone("");
            setFiliere("");
            setAnneeEtude("");
            setGroupe("");
            setVille("");
            setPhoto("");
            setErreurs({});
        }
    };

    return (
        <form className="student-form" onSubmit={handleSubmit} noValidate>

            <h2>
                {etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}
            </h2>

            <div className="form-group">
                <label htmlFor="nom">Nom :</label>
                <input
                    type="text"
                    id="nom"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                />
                {erreurs.nom && <p className="error">{erreurs.nom}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="prenom">Prénom :</label>
                <input
                    type="text"
                    id="prenom"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    required
                />
                {erreurs.prenom && <p className="error">{erreurs.prenom}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="email">Email :</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                {erreurs.email && <p className="error">{erreurs.email}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="telephone">Téléphone :</label>
                <input
                    type="tel"
                    id="telephone"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    required
                />
                {erreurs.telephone && <p className="error">{erreurs.telephone}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="filiere">Filière :</label>
                <select
                    id="filiere"
                    value={filiere}
                    onChange={(e) => setFiliere(e.target.value)}
                >
                    <option value="">Choisir une filière</option>
                    <option value="GLSI">GLSI</option>
                    <option value="DSI">DSI</option>
                    <option value="RSD">RSD</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="anneeEtude">Année d'étude :</label>
                <select
                    id="anneeEtude"
                    value={anneeEtude}
                    onChange={(e) => setAnneeEtude(e.target.value)}
                >
                    <option value="">Choisir une année</option>
                    <option value="1ère année">1ère année</option>
                    <option value="2ème année">2ème année</option>
                    <option value="3ème année">3ème année</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="groupe">Groupe :</label>
                <input
                    type="text"
                    id="groupe"
                    value={groupe}
                    onChange={(e) => setGroupe(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="ville">Ville :</label>
                <input
                    type="text"
                    id="ville"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="photo">Photo :</label>
                <input
                    type="file"
                    id="photo"
                    accept="image/*"
                    onChange={handlePhoto}
                />
            </div>

            {photo && (
                <img src={photo} alt="Photo étudiant" width="100" />
            )}

            <button type="submit">
                {etudiantAModifier ? "Enregistrer les modifications" : "Ajouter"}
            </button>

        </form>
    );
}

export default StudentForm;
