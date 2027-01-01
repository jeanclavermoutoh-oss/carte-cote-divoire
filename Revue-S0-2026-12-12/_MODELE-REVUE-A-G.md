# Revue A → G · [identifiant et intitulé]

> **Gabarit proposé · 12/12/2026.** À utiliser en complément de `_MODELE-ETAPE.md`, sans remplacer les fiches de sprint. Le protocole A → G est demandé par le porteur du projet ; ce format de suivi reste une proposition.

**Besoin ou récit utilisateur :** … · **Sprint / étape :** … · **Porte de sprint :** …  
**Responsable de la décision :** … · **Référence de départ (version, commit ou empreinte) :** …  
**Phase en cours :** A · **Dernière phase vérifiée :** aucune · **Date :** …

## Règle de passage

À chaque phase, confronter le livrable aux exigences et aux pièces déjà acceptées. Consigner le résultat dans le journal. Un test vert n'est pas une validation métier ; un schéma dessiné n'est pas un choix de technologie.

- **Cohérent** : critères démontrés, éléments traçables et arbitrages nécessaires validés. La phase suivante peut commencer.
- **En attente** : preuve manquante ou arbitrage ouvert. Nommer le manque et le responsable, puis s'arrêter.
- **Incohérent** : contradiction constatée. Revenir au premier livrable concerné, le corriger et revérifier les dépendances.
- Un point **sans objet** exige une justification vérifiable, pas une case vide. Une porte de sprint (G0 à G6) s'évalue séparément. La phase G n'est pas la porte G0.

## Livrables et contrôle de cohérence

| Phase | Livrable minimal | Condition de passage à vérifier |
|---|---|---|
| **A · Besoin** | Utilisateurs, problème, résultat observable, périmètre, exclusions, contraintes, critères d'acceptation. | Chaque critère correspond à un besoin réel ou à une hypothèse explicitée. Les cas limites et les choix qui changent le périmètre sont tranchés. |
| **B · Architecture** | Responsabilités, interfaces, flux, dépendances, modes dégradés, alternatives et décisions. | Chaque exigence A a un responsable. Les dépendances respectent les contraintes du site, du budget et du lab. Les hypothèses de B ne changent pas A en silence. |
| **C · Données** | Identifiants, relations, règles de validité, sources, droits, valeurs absentes, conservation et compatibilité. | Chaque flux B a un contrat cohérent avec A. Les identifiants, cas particuliers, unités, dates et règles d'effacement sont explicites. |
| **D · Implémentation** | Changement minimal, fichiers touchés, prérequis, intégration et procédure d'annulation. | Le changement respecte B et C. Les éventuels écarts retournent en revue. Les installations ou opérations sensibles ont été autorisées avant exécution. |
| **E · Qualité** | Résultats unitaires, intégration, cas négatifs, non-régression, validation utilisateur et mesures utiles. | Chaque critère A a une preuve pour la version D, avec l'environnement réel et les limites. Les anomalies bloquantes sont corrigées puis retestées. |
| **F · Sécurité** | Revue des risques, données personnelles, droits d'usage, contrôles et risques résiduels. | Les contrôles pertinents sont vérifiés. Les risques restants ont un responsable et une décision explicite. Toute correction repasse les contrôles affectés. |
| **G · Mise en production** | Version cible, configuration, sauvegarde si nécessaire, signaux de santé, seuils d'arrêt, retour arrière et recette après déploiement. | Les preuves A–F portent sur la même version. Les portes applicables sont franchies. Distinguer « prêt », « autorisé », « déployé » et « vérifié en production ». |

Les risques de sécurité, de licence ou de perte de données sont signalés **dès leur découverte**. La revue F ne justifie jamais d'attendre pour arrêter une action risquée.

**Contraintes du projet à rappeler si concerné :** jeu de base sans compte ni API obligatoire ; données manquantes distinctes de zéro ; vérifier la source et l'année des chiffres. Séparer les commandes PowerShell de celles des VM. Demander l'accord avant installation. Un seul démarrage de VM à la fois, nommé ; ne jamais reprovisionner `db` ni contacter Neon depuis le lab. Ne pas supposer la CI disponible.

## Fiche de la phase active · [lettre]

- **Entrée vérifiée :** référence du livrable précédent et verdict, ou mandat initial pour A.
- **Faits :** observation, environnement, source, date. Distinguer ce qui est rapporté de ce qui a été reproduit.
- **Hypothèses :** ce qui pourrait être faux et comment l'éprouver.
- **Livrable :** lien vers la version relue.
- **Contrôle :** attendu → observé → écart → conséquence.
- **Verdict :** en attente / incohérent / cohérent. **Motif :** …
- **Action unique suivante :** … · **Responsable :** …

### Traçabilité des exigences

| ID | Utilisateur et résultat attendu | Critère observable | Référence du livrable | Preuve et limite | État |
|---|---|---|---|---|---|
| A-01 | … | Étant donné … quand … alors … | … | … | À vérifier |

### Registre d'une décision

**ID :** … · **Statut :** proposée / validée / refusée / remplacée  
**Question et contraintes :** …  
**Options (dont ne rien changer) et conséquences :** …  
**Recommandation motivée :** …  
**Décision effective :** aucune tant que l'accord explicite n'est pas consigné.  
**Qui, quand, preuve de l'accord :** …  
**Signal de réexamen et moyen de revenir en arrière :** …  
**Livrables à revérifier si elle change :** …

### Journal des passages

| Date | Phase examinée | Version et preuve | Verdict | Arbitrage / responsable | Suite permise |
|---|---|---|---|---|---|
| … | A | … | En attente | … | Rester en A |

Ne pas remplir les phases futures à l'avance. Pour un projet existant, les documents déjà écrits servent de pièces à examiner et non de validations rétroactives.
