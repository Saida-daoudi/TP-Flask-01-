# TP Flask – Mini application de gestion de tâches

## Description
Cette application web permet de gérer une liste de tâches (« to-do list ») avec Flask.  
Fonctionnalités principales :
- Ajouter une tâche avec titre et priorité (basse / normale / haute)
- Marquer une tâche comme terminée
- Supprimer une tâche avec confirmation
- Rechercher une tâche en direct (filtre instantané)
- Affichage visuel selon la priorité et l’état (terminée ou non)

L'objectif de ce TP est de pratiquer :
- Flask (routes, formulaires, redirection)
- Jinja (templates, boucles, conditions)
- HTML/CSS et un peu de JavaScript (interactions côté client)

---

## Prérequis
- Python 3.10+  
- Flask

---

## Installation

1. **Cloner le dépôt :**  
```bash
git clone <votre_repo>
python -m venv venv
venv\Scripts\activate
pip install flask
python app.py
http://127.0.0.1:5000/


.
├─ app.py                  # Fichier principal Flask
├─ README.md               # Ce fichier
├─ requirements.txt        # Dépendances (optionnel)
├─ templates/
│  ├─ base.html            # Template de base
│  └─ index.html           # Page principale 
└─ static/
   ├─ main.js              # JavaScript 
   └─ style.css            # Styles optionnels
