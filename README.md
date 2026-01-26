### Environment variables

This project uses environment variables to manage test credentials.
Create a `.env` file at the root of the project with the following variables:

```env
URL=<URL de test>

SAUCE_USERNAME=<username>
SAUCE_USERNAME_LOCKEDOUT=<password who's locked out>
SAUCE_PASSWORD=<password>

FIRST_NAME=<test_first_name>
LAST_NAME=<test_last_name>
POSTAL_CODE=<test_postal_code>

TAX_RATE=<tax_rate used in website>
```

---

##  Note Importante - Fichier .env Inclus Temporairement

**Pour l'évaluateur uniquement :**

Le fichier `.env` est **exceptionnellement inclus dans ce dépôt GitHub** uniquement pour faciliter l'évaluation de ce projet.

**En conditions normales de développement :**
- Le fichier `.env` est **toujours exclu** du contrôle de version (via `.gitignore`)
- Les variables d'environnement sont configurées localement ou via les secrets CI/CD
- Ce fichier contient des informations sensibles et ne doit **jamais** être versionné en production

**Après évaluation :**
- Le fichier `.env` sera supprimé du dépôt
- La ligne `.env` sera réactivée dans le `.gitignore`
- Les credentials seront gérés via des variables d'environnement sécurisées

Cette inclusion temporaire est uniquement à des fins pédagogiques pour permettre l'exécution immédiate des tests.

---
