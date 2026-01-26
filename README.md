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

TAX_RATE=<tax_rate used in website>`r`n````r`n`r`n---`r`n`r`n##  Note Importante - Fichier .env Inclus Temporairement`r`n`r`n**Pour l'évaluateur uniquement :**`r`n`r`nLe fichier `.env` est **exceptionnellement inclus dans ce dépôt GitHub** uniquement pour faciliter l'évaluation de ce projet.`r`n`r`n**En conditions normales de développement :**`r`n- Le fichier `.env` est **toujours exclu** du contrôle de version (via `.gitignore`)`r`n- Les variables d'environnement sont configurées localement ou via les secrets CI/CD`r`n- Ce fichier contient des informations sensibles et ne doit **jamais** être versionné en production`r`n`r`n**Après évaluation :**`r`n- Le fichier `.env` sera supprimé du dépôt`r`n- La ligne `.env` sera réactivée dans le `.gitignore``r`n- Les credentials seront gérés via des variables d'environnement sécurisées`r`n`r`nCette inclusion temporaire est uniquement à des fins pédagogiques pour permettre l'exécution immédiate des tests.`r`n`r`n---






