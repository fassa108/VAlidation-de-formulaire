const formulaire = document.getElementById('formulaire');
const nomprenom = document.getElementById('nomprenom');
const email = document.getElementById('email');
const select = document.getElementById('domaine');
const liste_radio = document.querySelectorAll('input[type="radio"]');
const liste_checkbox = document.querySelectorAll('input[type="checkbox"]');
const presentation = document.getElementById('pres');
const messages = document.querySelectorAll('small.error-msg');
const div_radio = document.getElementById('div-radio');
const div_checkbox = document.getElementById('div-checkbox');
const btn_envoyer = document.getElementById('btn-envoyer');
const nb_caracteres = document.getElementById('nb_caracteres');

// ─── Utilitaires ────────────────────────────────────────────────────

function setValide(champ, msgEl, erreur = null) {
    if (erreur) {
        champ?.classList.replace('is-valid', 'is-invalid') || champ?.classList.add('is-invalid');
        msgEl.textContent = erreur;
        msgEl.classList.remove('d-none', 'text-success');
        msgEl.classList.add('text-danger');
    } else {
        champ?.classList.replace('is-invalid', 'is-valid') || champ?.classList.add('is-valid');
        msgEl.textContent = '';
        msgEl.classList.add('d-none');
        msgEl.classList.remove('text-danger');
    }
    return !erreur;
}

// Validations 

function validerNomPrenom() {
    const valeur = nomprenom.value.trim();
    nomprenom.value = valeur;

    const tropCourt = valeur.length < 3;
    const erreur = tropCourt ? 'Le nom et prénom doivent comporter au moins 3 caractères.' : null;

    return setValide(nomprenom, messages[0], erreur);
}

function validerEmail() {
    const valeur = email.value.trim();
    email.value = valeur;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const formatInvalide = !emailRegex.test(valeur);
    const erreur = formatInvalide ? 'Veuillez entrer une adresse e-mail valide.' : null;

    return setValide(email, messages[1], erreur);
}

function validerSelect() {
    const aucunChoix = select.value === 'selectionne_ton_domaine';
    const erreur = aucunChoix ? 'Veuillez sélectionner un domaine.' : null;

    return setValide(select, messages[2], erreur);
}

function validerRythme() {
    const uneOptionChoisie = [...liste_radio].some(r => r.checked);
    const erreur = uneOptionChoisie ? null : 'Veuillez sélectionner une option.';

    return setValide(null, messages[3], erreur);
}

function validerPassions() {
    const nbCoches = [...liste_checkbox].filter(c => c.checked).length;
    const pasAssez = nbCoches < 2;
    const erreur = pasAssez ? 'Veuillez sélectionner au moins deux passions.' : null;

    return setValide(null, messages[4], erreur);
}

function validerPresentation() {
    const valeur = presentation.value.trim();
    presentation.value = valeur;

    const tropCourte = valeur.length < 25;
    const erreur = tropCourte ? 'Votre présentation doit comporter au moins 25 caractères.' : null;

    return setValide(presentation, messages[5], erreur);
}

// Événements 

nomprenom.addEventListener('input', validerNomPrenom);
email.addEventListener('input', validerEmail);
select.addEventListener('change', validerSelect);
div_radio.addEventListener('change', validerRythme);
div_checkbox.addEventListener('change', validerPassions);
presentation.addEventListener('change', validerPresentation);

presentation.addEventListener('input', () => {
    const restants = 255 - presentation.value.length;
    nb_caracteres.textContent = `${restants} caractères restants`;
});

// Soumission 

btn_envoyer.addEventListener('click', e => {
    e.preventDefault();

    const resultats = [
        validerNomPrenom(),
        validerEmail(),
        validerSelect(),
        validerRythme(),
        validerPassions(),
        validerPresentation()
    ];
    const formulaireValide = resultats.every(Boolean);

    if (!formulaireValide) return;

    const rythmeMatin = document.getElementById('rythme_matin').checked;
    const rythmeLibelle = rythmeMatin ? 'Matin' : 'Soir';

    const passionsChoisies = [...liste_checkbox]
        .filter(c => c.checked)
        .map(c => c.value)
        .join(', ');

    const champs = {
        'profil-nom': nomprenom.value,
        'profil-email': email.value,
        'profil-domaine': select.value,
        'profil-rythme': rythmeLibelle,
        'profil-passions': passionsChoisies,
        'profil-presentation': presentation.value
    };

    Object.entries(champs).forEach(([id, val]) => {
        document.getElementById(id).textContent = val;
    });

    document.getElementById('modal').classList.remove('d-none');
    reinitialiserFormulaire();
});

document.getElementById('btn-fermer').addEventListener('click', () => {
    document.getElementById('modal').classList.add('d-none');
});

// Réinitialisation 

function reinitialiserFormulaire() {
    formulaire.reset();
    [nomprenom, email, select, presentation].forEach(el => {
        el.classList.remove('is-valid', 'is-invalid');
    });
}