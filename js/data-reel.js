// Généré par tools/build-data.js — ne pas éditer à la main
// Sources : data/mesures.json, data/fiche-pays.json, data/territoires.json, data/europe.json, data/electorat.json, data/financement.json et data/programme.json (chiffres réels sourcés ; parametres_jeu = réglages de jeu)
const MESURES_REEL = {
 "meta": {
  "titre": "Catalogue des mesures chiffrées",
  "date_de_reference": "2026-12-06",
  "lecture": "solde_md > 0 améliore le solde public (recette ou économie), solde_md < 0 le dégrade (dépense ou baisse d'impôt). Montants en Md€ par an sauf si 'nature' indique un investissement total. bas, central et haut donnent la fourchette des estimations sérieuses ; quand une seule source existe, les trois valeurs sont égales.",
  "fiabilite_chiffrage": {
   "elevee": "estimations convergentes ou montant budgétaire connu",
   "moyenne": "quelques sources, écarts modérés",
   "faible": "estimations très dispersées, contestées ou issues des promoteurs de la mesure"
  },
  "parametres_jeu": "Le bloc parametres_jeu est une proposition de réglage (segments du jeu : jeu, pop, int, cad, ind, ret ; partis fictifs : rip, tc, pps, cap, soc, fs ; statuts : marqueur, favorable, indifferent, defavorable, ligne_rouge). Ce ne sont pas des données réelles.",
  "neutralite": "Les arguments pour et contre résument les positions défendues dans le débat public, sans les reprendre à notre compte.",
  "dossiers": "Un dossier regroupe des mesures exclusives sur un même sujet, rangées en crans autour du statu quo (cran sans mesure). Chaque cran garde le chiffrage sourcé de sa mesure ; il n’y a pas d’interpolation entre les crans.",
  "statut_calcul": "Quand un chiffrage est dérivé (somme, produit, milieu de fourchette), le budget porte statut « calcul » et sa méthode."
 },
 "themes": [
  "retraites",
  "fiscalite",
  "pouvoir_achat",
  "travail_social",
  "immigration",
  "education_jeunesse",
  "defense",
  "securite_justice",
  "ecologie_energie",
  "europe",
  "institutions"
 ],
 "mesures": [
  {
   "id": "abroger_retraites_2023",
   "titre": "Abroger la réforme des retraites de 2023 (retour à 62 ans)",
   "type": "abroger",
   "theme": "retraites",
   "indicateurs_lies": [
    "retraites_depenses_md",
    "retraites_suspension_age",
    "retraites_suspension_cout"
   ],
   "description": "Revenir à un âge légal de départ de 62 ans et à la durée de cotisation antérieure à la loi du 14 avril 2023.",
   "etat_actuel": "La réforme est suspendue jusqu'en janvier 2028 : l'âge légal est gelé à 62 ans et 9 mois.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -3.4,
     "central": -10.4,
     "haut": -16
    },
    "nature": "annuel",
    "horizon": "montée en charge : 3,4 Md€ en 2025, 16 Md€ en 2032 (CNAV) ; 10,4 Md€ en 2035 pour le seul système de retraite (Cour des comptes)",
    "note": "La fourchette couvre des années différentes : le coût croît avec le temps."
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Moins d'actifs âgés de 62 à 64 ans sur le marché du travail, donc un PIB et des recettes plus faibles.",
     "quantifie": false,
     "source": {
      "organisme": "OFCE",
      "titre": "Réforme et suspension de la réforme des retraites : impacts sur la population active",
      "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2026/20260129_MD/20260129_MD.fr.pdf"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale (chiffrage CNAV cité)",
     "titre": "Amendement n° 707 : coût d'une abrogation de la réforme 2023",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0613/AN/707.pdf"
    },
    {
     "organisme": "Public Sénat (rapport de la Cour des comptes)",
     "titre": "« Si vous abrogez la réforme de 2023, c'est 10 milliards de plus »",
     "url": "https://www.publicsenat.fr/actualites/emploi/retraites-si-vous-abrogez-la-reforme-de-2023-cest-10-milliards-deuros-de-plus-quil-faut-trouver-souligne-pierre-moscovici"
    },
    {
     "organisme": "OFCE",
     "titre": "Réforme et suspension de la réforme des retraites : impacts sur la population active",
     "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2026/20260129_MD/20260129_MD.fr.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Mesure de justice pour les carrières longues et pénibles.",
     "Le système reste proche de l'équilibre à court terme selon le COR."
    ],
    "arguments_contre": [
     "Creuse le déficit des retraites d'une dizaine de milliards à moyen terme.",
     "Réduit l'emploi des seniors et la croissance."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "rtr",
     "position": -2
    },
    "effet_segments": {
     "pop": 2,
     "int": 1,
     "jeu": 1,
     "cad": -1,
     "ret": 0,
     "ind": -1
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "marqueur",
     "cap": "ligne_rouge",
     "soc": "defavorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "retraite_65_ans",
   "titre": "Reporter l'âge légal de départ à 65 ans",
   "type": "reformer",
   "theme": "retraites",
   "indicateurs_lies": [
    "retraites_depenses_md",
    "retraites_suspension_age",
    "part_65_plus"
   ],
   "description": "Poursuivre le relèvement de l'âge légal au-delà de 64 ans, jusqu'à 65 ans.",
   "etat_actuel": "Âge légal cible de 64 ans dans la loi de 2023, montée en charge suspendue jusqu'en 2028.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 8.4,
     "central": 8.4,
     "haut": 8.4
    },
    "nature": "annuel",
    "horizon": "gain à l'horizon 2045 sur un déficit projeté de 21,6 Md€",
    "note": "Une seule estimation (Cour des comptes)."
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Augmente la population active, ce qui soutient la croissance potentielle.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Moneyvox (rapport de la Cour des comptes)",
     "titre": "Retraites : pas de retour prévu à 62 ans",
     "url": "https://www.moneyvox.fr/retraite/actualites/102189/retraites-pas-de-retour-prevu-pour-age-legal-de-depart-a-la-retraite-a-62-ans"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Rapproche la France de ses voisins européens.",
     "Améliore durablement le solde des retraites."
    ],
    "arguments_contre": [
     "Pèse sur les métiers pénibles et les carrières longues.",
     "Mesure très impopulaire, source de mobilisations sociales."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "rtr",
     "position": 2
    },
    "effet_segments": {
     "pop": -2,
     "int": -1,
     "jeu": -1,
     "cad": 1,
     "ret": 0,
     "ind": 1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "ligne_rouge",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "gel_pensions_un_an",
   "titre": "Geler les pensions de retraite pendant un an (« année blanche »)",
   "type": "reformer",
   "theme": "retraites",
   "indicateurs_lies": [
    "retraites_depenses_md",
    "inflation_nov_2026"
   ],
   "description": "Ne pas revaloriser les pensions de base sur l'inflation pendant une année.",
   "etat_actuel": "Les pensions sont normalement revalorisées chaque année selon l'inflation.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 2.6,
     "central": 3,
     "haut": 3.7
    },
    "nature": "annuel",
    "note": "2,6 Md€ (retraites de base), 3,0 Md€ (IPP), 3,7 Md€ (OFCE)."
   },
   "autres_impacts": [
    {
     "domaine": "pouvoir_achat",
     "texte": "Perte moyenne de l'ordre de 350 € sur l'année pour les retraités.",
     "quantifie": true,
     "source": {
      "organisme": "Moneyvox",
      "titre": "Retraites, CAF, impôts : les perdants d'une année blanche",
      "url": "https://www.moneyvox.fr/votre-argent/actualites/104094/retraite-impots-aides-de-la-caf-voici-les-plus-grands-perdants-une-annee-blanche-en-2026"
     }
    }
   ],
   "sources": [
    {
     "organisme": "OFCE",
     "titre": "Impôts et prestations : quels effets attendre d'une « année blanche » ?",
     "url": "https://ofce.sciences-po.fr/blog2024/fr/2025/20250630_PIM/Post_AnneeBlanche.fr.pdf"
    },
    {
     "organisme": "Economie Matin (chiffrage IPP)",
     "titre": "Gel des prestations et retraites : l'année blanche",
     "url": "https://www.economiematin.fr/?p=195539"
    },
    {
     "organisme": "Moneyvox",
     "titre": "Retraites, CAF, impôts : les perdants d'une année blanche",
     "url": "https://www.moneyvox.fr/votre-argent/actualites/104094/retraite-impots-aides-de-la-caf-voici-les-plus-grands-perdants-une-annee-blanche-en-2026"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Économie rapide et certaine.",
     "Les retraités ont un niveau de vie moyen proche de celui des actifs."
    ],
    "arguments_contre": [
     "Frappe aussi les petites pensions si l'inflation remonte.",
     "Rompt la promesse d'indexation."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 1
    },
    "effet_segments": {
     "ret": -2,
     "cad": 0,
     "pop": 0,
     "jeu": 0,
     "int": 0,
     "ind": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "favorable",
     "soc": "favorable",
     "fs": "ligne_rouge"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "fin_abattement_retraites",
   "titre": "Supprimer l'abattement fiscal de 10 % sur les pensions",
   "type": "supprimer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "abattement_retraites_2025"
   ],
   "description": "Supprimer la déduction de 10 % appliquée aux pensions avant le calcul de l'impôt sur le revenu.",
   "etat_actuel": "Abattement en vigueur depuis 1978, plafonné par foyer ; coût de 4,96 Md€ en 2025.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 4.5,
     "central": 4.5,
     "haut": 5.8
    },
    "nature": "annuel",
    "note": "4,5 Md€ (Cour des comptes, 2024) ; jusqu'à 5,8 Md€ en rythme annuel selon une estimation plus récente."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Touche surtout la moitié la plus aisée des retraités ; les plus modestes, non imposables, ne sont pas concernés.",
     "quantifie": false,
     "source": {
      "organisme": "OFCE (chiffrage Cour des comptes)",
      "titre": "Quel impact de la suppression de l'abattement fiscal de 10 % sur les pensions ?",
      "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250109_PM/index.html"
     }
    }
   ],
   "sources": [
    {
     "organisme": "OFCE (chiffrage Cour des comptes)",
     "titre": "Quel impact de la suppression de l'abattement fiscal de 10 % sur les pensions ?",
     "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250109_PM/index.html"
    },
    {
     "organisme": "Previssima (propositions de la Cour des comptes)",
     "titre": "Retraites : gel des pensions, hausse des impôts…",
     "url": "https://www.previssima.fr/actualite/retraites-gel-des-pensions-hausse-des-impots-les-propositions-choc-de-la-cour-des-comptes.html"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Niche peu justifiée : les retraités n'ont pas de frais professionnels.",
     "Épargne les petites pensions."
    ],
    "arguments_contre": [
     "Hausse d'impôt pour plusieurs millions de retraités.",
     "Peut faire franchir des seuils (CSG, aides)."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 0
    },
    "effet_segments": {
     "ret": -2,
     "cad": 0,
     "pop": 0,
     "jeu": 1,
     "int": 0,
     "ind": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "indifferent",
     "cap": "indifferent",
     "soc": "ligne_rouge",
     "fs": "ligne_rouge"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "taxe_zucman",
   "titre": "Créer un impôt plancher de 2 % sur les patrimoines de plus de 100 M€",
   "type": "creer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "deficit_public_2027",
    "recettes_fiscales_nettes_2027"
   ],
   "description": "Les foyers détenant plus de 100 M€ paient au moins 2 % de leur patrimoine par an, tous impôts confondus.",
   "etat_actuel": "Mesure débattue au Parlement, rejetée par le Sénat en juin 2025.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 5,
     "central": 10,
     "haut": 20
    },
    "nature": "annuel",
    "note": "20 Md€ (± 5) selon Gabriel Zucman ; environ 5 Md€ pour le CAE ou l'Institut de l'entreprise ; moins de 7,5 Md€ avec des réactions des contribuables. Valeur centrale de jeu."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Vise environ 1 800 foyers.",
     "quantifie": true,
     "source": {
      "organisme": "Moneyvox (note du CAE)",
      "titre": "Budget : bientôt une nouvelle taxe sur les hauts patrimoines ?",
      "url": "https://www.moneyvox.fr/actu/105103/budget-bientot-une-nouvelle-taxe-sur-les-hauts-patrimoines"
     }
    },
    {
     "domaine": "economie",
     "texte": "Risques débattus d'exil fiscal et de vente forcée d'actions d'entreprises.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Proposition de loi impôt plancher sur la fortune, l'essentiel",
     "url": "https://www.senat.fr/fileadmin/cru-1750816532/Commissions/Finances/2024-2025/Textes_legislatifs/Essentiel_PPL_IPF_Post_com.pdf"
    },
    {
     "organisme": "Moneyvox (note du CAE)",
     "titre": "Budget : bientôt une nouvelle taxe sur les hauts patrimoines ?",
     "url": "https://www.moneyvox.fr/actu/105103/budget-bientot-une-nouvelle-taxe-sur-les-hauts-patrimoines"
    },
    {
     "organisme": "Institut de l'entreprise",
     "titre": "La taxe Zucman : diagnostic fiscal, rendement effectif et effets macroéconomiques (juin 2026)",
     "url": "https://www.institut-entreprise.fr/wp-content/uploads/2026/06/TCT_Taxe-Zucman-2026.pdf"
    },
    {
     "organisme": "Public Sénat",
     "titre": "Budget : la taxation des ultra-riches n'entraînerait pas d'exil fiscal significatif",
     "url": "https://www.publicsenat.fr/actualites/economie/budget-la-taxation-des-ultra-riches-nentrainerait-pas-dexil-fiscal-significatif"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Corrige le faible taux d'imposition effectif des plus grandes fortunes.",
     "Rendement élevé sans toucher aux classes moyennes."
    ],
    "arguments_contre": [
     "Rendement très incertain, peut-être divisé par quatre.",
     "Inclut les biens professionnels : risque pour les fondateurs d'entreprises."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -2
    },
    "effet_segments": {
     "pop": 1,
     "int": 1,
     "jeu": 1,
     "cad": -1,
     "ret": 0,
     "ind": -1
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "marqueur",
     "pps": "marqueur",
     "cap": "ligne_rouge",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "retablir_isf",
   "titre": "Rétablir l'impôt de solidarité sur la fortune (ISF)",
   "type": "creer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "recette_ir_2026"
   ],
   "description": "Remplacer l'impôt sur la fortune immobilière par un impôt sur l'ensemble du patrimoine, comme avant 2018.",
   "etat_actuel": "Seul l'IFI existe depuis 2018.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 2.4,
     "central": 3.5,
     "haut": 4.2
    },
    "nature": "annuel",
    "note": "L'ISF rapportait 4,2 Md€ en 2017 et l'IFI 1,8 Md€ en 2018 ; un amendement estime le rétablissement à 3,5 Md€."
   },
   "autres_impacts": [
    {
     "domaine": "economie",
     "texte": "L'évaluation du Sénat et de l'IPP n'a pas montré d'effet de « ruissellement » mesurable après la suppression.",
     "quantifie": false,
     "source": {
      "organisme": "Public Sénat (évaluation du Sénat et de l'IPP)",
      "titre": "ISF : les plus riches ont gagné 1,7 million d'euros",
      "url": "https://www.publicsenat.fr/actualites/non-classe/isf-les-plus-riches-ont-gagne-17-million-d-euros-l-economie-attend-encore-le"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Toutsurmesfinances",
     "titre": "Impôt sur la fortune en France : de l'ISF à l'IFI",
     "url": "https://www.toutsurmesfinances.com/patrimoine/?p=22702"
    },
    {
     "organisme": "Assemblée nationale",
     "titre": "Amendement : rétablissement de l'ISF",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/1976.pdf"
    },
    {
     "organisme": "Public Sénat (évaluation du Sénat et de l'IPP)",
     "titre": "ISF : les plus riches ont gagné 1,7 million d'euros",
     "url": "https://www.publicsenat.fr/actualites/non-classe/isf-les-plus-riches-ont-gagne-17-million-d-euros-l-economie-attend-encore-le"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Mesure de justice fiscale très soutenue dans l'opinion.",
     "Recette de plusieurs milliards."
    ],
    "arguments_contre": [
     "Rendement modeste au regard du déficit.",
     "Risque de départs de contribuables fortunés."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "pop": 1,
     "int": 1,
     "jeu": 0,
     "cad": -1,
     "ret": 0,
     "ind": -1
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "marqueur",
     "cap": "defavorable",
     "soc": "ligne_rouge",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "tva_energie_5_5",
   "titre": "Baisser la TVA de 20 % à 5,5 % sur les carburants, l'électricité, le gaz et le fioul",
   "type": "reformer",
   "theme": "pouvoir_achat",
   "indicateurs_lies": [
    "inflation_energie_nov_2026",
    "ges_2024"
   ],
   "description": "Appliquer le taux réduit de TVA à tous les produits énergétiques.",
   "etat_actuel": "Taux normal de 20 % sur les carburants ; prix de l'énergie en hausse de 19,2 % sur un an en novembre 2026.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -8.2,
     "central": -11.3,
     "haut": -16.8
    },
    "nature": "annuel",
    "note": "Institut Montaigne : 10,3 Md€ (2022) et 11,3 Md€ (2024) ; ministère de l'Économie : 16,8 Md€."
   },
   "autres_impacts": [
    {
     "domaine": "climat",
     "texte": "Impact jugé négatif : hausse significative des émissions de CO2.",
     "quantifie": false,
     "source": {
      "organisme": "Institut Montaigne",
      "titre": "Baisser la TVA de 20 à 5,5 % sur l'énergie (chiffrage 2022)",
      "url": "https://www.institutmontaigne.org/presidentielle-2022/legislatives-2022/rassemblement-national/baisser-la-tva-de-20-a-55-pour-les-carburants-lelectricite-le-gaz-et-le-fioul-domestique-2/"
     }
    },
    {
     "domaine": "droit",
     "texte": "Doit respecter le droit européen de la TVA.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Baisser la TVA de 20 à 5,5 % sur l'énergie (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/legislatives-2022/rassemblement-national/baisser-la-tva-de-20-a-55-pour-les-carburants-lelectricite-le-gaz-et-le-fioul-domestique-2/"
    },
    {
     "organisme": "Moneyvox (chiffrage Institut Montaigne 2024)",
     "titre": "Électricité, gaz : la facture des promesses pour l'énergie",
     "url": "https://www.moneyvox.fr/energie/actualites/98358/electricite-gaz-la-facture-salee-des-promesses-pour-energie-a-approche-des-legislatives"
    },
    {
     "organisme": "Public Sénat (chiffrage du ministère de l'Économie)",
     "titre": "Baisse de la TVA sur l'énergie : 17 milliards selon Bercy",
     "url": "https://www.publicsenat.fr/actualites/politique/baisse-de-la-tva-sur-lenergie-proposee-par-le-rn-une-mesure-chiffree-a-17-milliards-selon-bercy"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Gain immédiat de pouvoir d'achat, surtout pour ceux qui dépendent de la voiture.",
     "Réponse visible à la flambée des prix."
    ],
    "arguments_contre": [
     "Très coûteux et non ciblé : profite davantage aux gros consommateurs.",
     "Contraire aux objectifs climatiques."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": 2
    },
    "effet_segments": {
     "pop": 2,
     "ind": 2,
     "ret": 1,
     "int": 1,
     "jeu": -1,
     "cad": -1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "defavorable",
     "soc": "indifferent",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "surtaxe_is_perenne",
   "titre": "Rendre permanente la surtaxe d'impôt sur les sociétés des grandes entreprises",
   "type": "reformer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "recette_is_2026"
   ],
   "description": "Pérenniser la contribution exceptionnelle sur les bénéfices des entreprises réalisant plus d'un milliard de chiffre d'affaires.",
   "etat_actuel": "Contribution créée en 2025 et prorogée en 2026 (seuil relevé à 1,5 Md€ de chiffre d'affaires).",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 4,
     "central": 6,
     "haut": 8
    },
    "nature": "annuel",
    "note": "Rendement de 8 Md€ en 2025 et 4 Md€ en 2026 selon le taux et le seuil retenus."
   },
   "autres_impacts": [
    {
     "domaine": "economie",
     "texte": "Pèse sur l'investissement et l'attractivité selon les entreprises concernées.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Actu-Juridique",
     "titre": "Fiscalité 2025 : les très grandes entreprises mises à contribution",
     "url": "https://www.actu-juridique.fr/fiscalite/fiscal-finances/fiscalite-2025-les-tres-grandes-entreprises-mises-a-contribution/"
    },
    {
     "organisme": "Bofip",
     "titre": "Contribution exceptionnelle sur les bénéfices des grandes entreprises",
     "url": "https://bofip.impots.gouv.fr/bofip/14607-PGP.html"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Fait contribuer les plus grands groupes, environ 400 entreprises.",
     "Rendement important et rapide."
    ],
    "arguments_contre": [
     "Le taux d'IS redevient parmi les plus élevés d'Europe.",
     "Instabilité fiscale défavorable à l'investissement."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "pop": 1,
     "int": 1,
     "cad": -1,
     "ind": 0,
     "jeu": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "ligne_rouge",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "cir_divise_par_deux",
   "titre": "Réduire de moitié le crédit d'impôt recherche",
   "type": "reformer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "cir_2025"
   ],
   "description": "Diviser par deux le montant du crédit d'impôt accordé aux entreprises pour leurs dépenses de recherche.",
   "etat_actuel": "Première dépense fiscale de l'État : 7,8 Md€ en 2024, plus de 8 Md€ en 2025.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 3.9,
     "central": 4,
     "haut": 4.1
    },
    "nature": "annuel",
    "note": "Calcul : moitié du coût 2025, hors réactions des entreprises."
   },
   "autres_impacts": [
    {
     "domaine": "innovation",
     "texte": "Risque de baisse des dépenses de recherche privée.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "PLF 2026 : Remboursements et dégrèvements (crédit d'impôt recherche)",
     "url": "https://www.senat.fr/rap/l25-139-326/l25-139-326-syn.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Effets d'aubaine pour les grands groupes.",
     "Économie rapide."
    ],
    "arguments_contre": [
     "Affaiblit la recherche privée et l'attractivité.",
     "Les PME innovantes seraient aussi touchées."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "cad": -2,
     "ind": -1,
     "pop": 0,
     "int": 0,
     "jeu": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "indifferent",
     "cap": "ligne_rouge",
     "soc": "defavorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "rabot_niches",
   "titre": "Raboter les niches fiscales et sociales",
   "type": "reformer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "recettes_fiscales_nettes_2027"
   ],
   "description": "Réduire ou supprimer une série de dépenses fiscales jugées peu efficaces.",
   "etat_actuel": "Le PLF 2026 prévoyait une rationalisation des niches d'environ 5 Md€.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 3.4,
     "central": 5,
     "haut": 5
    },
    "nature": "annuel",
    "note": "3,4 Md€ (plan de juillet 2025) à près de 5 Md€ (PLF 2026)."
   },
   "autres_impacts": [],
   "sources": [
    {
     "organisme": "Ministère de l'Économie",
     "titre": "Présentation du projet de budget pour 2026",
     "url": "https://www.economie.gouv.fr/actualites/presentation-du-projet-de-budget-pour-2026"
    },
    {
     "organisme": "Moneyvox",
     "titre": "Suppression de l'abattement, année blanche : 5 mesures pour 2026",
     "url": "https://www.moneyvox.fr/votre-argent/actualites/104267/suppression-de-abattement-de-10-pour-les-retraites-caf-ces-5-mesures-pourraient-vous-toucher-en-2026"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Économie sans hausse visible des taux d'imposition.",
     "Simplifie la fiscalité."
    ],
    "arguments_contre": [
     "Chaque niche a ses bénéficiaires et ses défenseurs.",
     "Effet réel souvent inférieur à l'affichage."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 0
    },
    "effet_segments": {
     "cad": -1,
     "ind": -1,
     "ret": 0,
     "pop": 0,
     "int": 0,
     "jeu": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "favorable",
     "soc": "indifferent",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "cvae_2028",
   "titre": "Supprimer la CVAE dès 2028",
   "type": "supprimer",
   "theme": "fiscalite",
   "indicateurs_lies": [
    "recettes_fiscales_nettes_2027"
   ],
   "description": "Avancer de 2030 à 2028 la suppression de la cotisation sur la valeur ajoutée des entreprises, un impôt de production.",
   "etat_actuel": "Suppression prévue en 2030 ; l'anticipation à 2028 proposée dans le PLF 2026 a été retirée.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -1.1,
     "central": -2.2,
     "haut": -2.2
    },
    "nature": "annuel",
    "horizon": "1,1 Md€ la première année, 2,2 Md€ par an ensuite"
   },
   "autres_impacts": [
    {
     "domaine": "economie",
     "texte": "Selon des travaux de l'IPP cités au Sénat, les baisses d'impôts de production depuis 2021 n'ont pas eu d'effet clair sur l'emploi et l'investissement.",
     "quantifie": false,
     "source": {
      "organisme": "Sénat",
      "titre": "Amendement I-31 au PLF 2026 (travaux de l'IPP sur les impôts de production)",
      "url": "https://www.senat.fr/enseance/2025-2026/138/Amdt_I-31.html"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Amendement I-1369 : coût de l'anticipation de la suppression de la CVAE",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/1369.rtf"
    },
    {
     "organisme": "Service-public.fr",
     "titre": "Suppression de la CVAE en 2030",
     "url": "https://entreprendre.service-public.gouv.fr/actualites/A18078?profil=tout"
    },
    {
     "organisme": "Sénat",
     "titre": "Amendement I-31 au PLF 2026 (travaux de l'IPP sur les impôts de production)",
     "url": "https://www.senat.fr/enseance/2025-2026/138/Amdt_I-31.html"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Les impôts de production pèsent sur l'industrie.",
     "Renforce la compétitivité."
    ],
    "arguments_contre": [
     "Coût élevé en période de déficit.",
     "Effets économiques jugés faibles."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "ind": 1,
     "cad": 1,
     "pop": -1,
     "int": 0,
     "jeu": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "marqueur",
     "soc": "favorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "annuler_hausse_taxe_avion",
   "titre": "Annuler la hausse de 2025 de la taxe sur les billets d'avion",
   "type": "abroger",
   "theme": "ecologie_energie",
   "indicateurs_lies": [
    "ges_part_transport"
   ],
   "description": "Revenir sur l'augmentation de la taxe de solidarité sur les billets d'avion décidée en 2025.",
   "etat_actuel": "La hausse rapporte 850 M€ par an de plus, pour 1,3 Md€ au total.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -0.85,
     "central": -0.85,
     "haut": -0.85
    },
    "nature": "annuel"
   },
   "autres_impacts": [
    {
     "domaine": "prix",
     "texte": "La hausse avait ajouté jusqu'à deux points d'inflation sur les billets, surtout sur les vols intérieurs.",
     "quantifie": true,
     "source": {
      "organisme": "Tourmag (données DGAC)",
      "titre": "La hausse de la TSBA impacte les prix, les coûts et le trafic aérien",
      "url": "https://www.tourmag.com/DGAC-la-hausse-de-la-TSBA-impacte-les-prix-les-couts-et-la-dynamique-du-trafic-aerien_a129267.html"
     }
    },
    {
     "domaine": "climat",
     "texte": "Rendrait l'avion relativement plus attractif.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Tourmag (données DGAC)",
     "titre": "La hausse de la TSBA impacte les prix, les coûts et le trafic aérien",
     "url": "https://www.tourmag.com/DGAC-la-hausse-de-la-TSBA-impacte-les-prix-les-couts-et-la-dynamique-du-trafic-aerien_a129267.html"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Soutient le pavillon français et la desserte des territoires.",
     "Baisse le prix des billets."
    ],
    "arguments_contre": [
     "Perte de recettes.",
     "Signal contraire à la décarbonation des transports."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": 2
    },
    "effet_segments": {
     "cad": 1,
     "ind": 1,
     "jeu": -1,
     "pop": 0,
     "int": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "indifferent",
     "soc": "favorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "taxer_aerien",
   "titre": "Taxer fortement le transport aérien",
   "type": "creer",
   "theme": "ecologie_energie",
   "indicateurs_lies": [
    "ges_part_transport",
    "ges_objectif_2030"
   ],
   "description": "Porter les taxes sur les billets d'avion à un niveau cohérent avec les objectifs climatiques, surtout pour les vols longs et la classe affaires.",
   "etat_actuel": "Taxe de solidarité déjà relevée en 2025.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 4.2,
     "central": 4.2,
     "haut": 4.2
    },
    "nature": "annuel",
    "note": "Estimation des auteurs d'un amendement, non vérifiée par un organisme indépendant."
   },
   "autres_impacts": [
    {
     "domaine": "climat",
     "texte": "Réduit le trafic aérien et ses émissions.",
     "quantifie": false
    },
    {
     "domaine": "emploi",
     "texte": "Pèse sur le secteur aérien et le tourisme.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Amendement CF1073 : taxes sur les billets d'avion (estimation des auteurs)",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/CION_FIN/CF1073.pdf"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "L'aérien est peu taxé au regard de ses émissions.",
     "Recettes fléchables vers le train."
    ],
    "arguments_contre": [
     "Pénalise les liaisons avec l'outre-mer et le tourisme.",
     "Rendement incertain si le trafic baisse."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": -2
    },
    "effet_segments": {
     "jeu": 1,
     "cad": -1,
     "ind": -1,
     "pop": 0,
     "int": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "marqueur",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "ligne_rouge",
     "fs": "ligne_rouge"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "smic_1600_net",
   "titre": "Porter le SMIC à 1 600 € net",
   "type": "reformer",
   "theme": "pouvoir_achat",
   "indicateurs_lies": [
    "smic_mensuel_net",
    "inflation_nov_2026"
   ],
   "description": "Augmenter fortement le salaire minimum par décret.",
   "etat_actuel": "SMIC net d'environ 1 478 € depuis juin 2026.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -17,
     "central": -19,
     "haut": -21
    },
    "nature": "annuel",
    "horizon": "3,5 Md€ d'effet immédiat ; 19 Md€ à moyen terme selon l'Institut Montaigne",
    "note": "Le coût public vient surtout des allègements de cotisations indexés sur le SMIC."
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Destruction de 240 000 emplois selon l'Ifrap (estimation contestée).",
     "quantifie": true,
     "source": {
      "organisme": "Ifrap",
      "titre": "L'augmentation du smic à 1 600 euros détruirait 240 000 emplois",
      "url": "https://www.ifrap.org/emploi-et-politiques-sociales/laugmentation-du-smic-1-600-euros-detruirait-240-000-emplois"
     }
    },
    {
     "domaine": "pauvrete",
     "texte": "La prime d'activité réduit davantage la pauvreté qu'une hausse du SMIC de même coût.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Augmenter le Smic à 1 600 € net (chiffrage législatives 2024)",
     "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/augmenter-le-smic-a-1600-e-net"
    },
    {
     "organisme": "Ifrap",
     "titre": "L'augmentation du smic à 1 600 euros détruirait 240 000 emplois",
     "url": "https://www.ifrap.org/emploi-et-politiques-sociales/laugmentation-du-smic-1-600-euros-detruirait-240-000-emplois"
    },
    {
     "organisme": "Fondation Jean-Jaurès",
     "titre": "Pour une hausse progressive du Smic jusqu'à 1 600 euros",
     "url": "https://www.jean-jaures.org/publication/pour-une-hausse-progressive-du-smic-jusqua-1600-euros-accompagnee-dune-reduction-des-exonerations-sociales/"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Hausse directe du revenu des travailleurs modestes.",
     "Revalorise le travail face à l'inflation."
    ],
    "arguments_contre": [
     "Coût élevé pour les entreprises et les finances publiques.",
     "Tasse les salaires autour du SMIC."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -2
    },
    "effet_segments": {
     "pop": 2,
     "jeu": 2,
     "int": 1,
     "ind": -2,
     "cad": -1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "ligne_rouge",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "exonerer_hausses_salaires",
   "titre": "Exonérer de cotisations patronales les hausses de salaires de 10 %",
   "type": "creer",
   "theme": "pouvoir_achat",
   "indicateurs_lies": [
    "smic_mensuel_net",
    "inflation_nov_2026"
   ],
   "description": "Les entreprises qui augmentent les salaires de 10 % sont exonérées de cotisations patronales sur cette hausse.",
   "etat_actuel": "Pas de dispositif équivalent.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -9,
     "central": -10.5,
     "haut": -12
    },
    "nature": "annuel"
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Effet incertain sur les hausses de salaires réellement décidées.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Exonérer de cotisations patronales les hausses de salaires (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/legislatives-2022/rassemblement-national/1619"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Augmente les salaires sans alourdir le coût du travail.",
     "Laisse la décision aux entreprises."
    ],
    "arguments_contre": [
     "Coûteux pour la Sécurité sociale.",
     "Effet d'aubaine pour des hausses qui auraient eu lieu."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 1
    },
    "effet_segments": {
     "pop": 1,
     "int": 1,
     "ind": 1,
     "cad": 0,
     "jeu": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "indifferent",
     "pps": "indifferent",
     "cap": "favorable",
     "soc": "favorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "rsa_des_18_ans",
   "titre": "Ouvrir le RSA dès 18 ans",
   "type": "creer",
   "theme": "travail_social",
   "indicateurs_lies": [
    "chomage_jeunes_t3_2026",
    "pauvrete_taux"
   ],
   "description": "Permettre aux jeunes de 18 à 25 ans sans ressources de toucher le RSA.",
   "etat_actuel": "Le RSA n'est ouvert qu'à partir de 25 ans, sauf exceptions.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -6.6,
     "central": -10,
     "haut": -14
    },
    "nature": "annuel",
    "note": "6,6 Md€ (IPP, abaissement de 21 à 18 ans dans un revenu de base) à environ 14 Md€ (Institut Montaigne). Valeur centrale de jeu."
   },
   "autres_impacts": [
    {
     "domaine": "pauvrete",
     "texte": "La pauvreté est la plus forte parmi les 18-25 ans.",
     "quantifie": false,
     "source": {
      "organisme": "Institut des politiques publiques",
      "titre": "Simuler un revenu de base (rapport n° 18, 2018)",
      "url": "https://www.ipp.eu/wp-content/uploads/2018/06/synthese-revenu-de-base-experimentation-rapport-IPP-juin2018.pdf"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Fusionner le RSA et la prime d'activité, ouvert aux 18-25 ans (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/yannick-jadot/fusionner-le-rsa-et-la-prime-dactivite-afin-de-creer-un-revenu-citoyen"
    },
    {
     "organisme": "Institut des politiques publiques",
     "titre": "Simuler un revenu de base (rapport n° 18, 2018)",
     "url": "https://www.ipp.eu/wp-content/uploads/2018/06/synthese-revenu-de-base-experimentation-rapport-IPP-juin2018.pdf"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Les jeunes adultes sont les plus touchés par la pauvreté.",
     "Reconnaît leur autonomie."
    ],
    "arguments_contre": [
     "Coût élevé.",
     "Risque de découragement de l'emploi ou de la formation."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -2
    },
    "effet_segments": {
     "jeu": 2,
     "pop": 1,
     "int": 0,
     "cad": -1,
     "ind": -1,
     "ret": -1
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "marqueur",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "durcir_assurance_chomage",
   "titre": "Durcir à nouveau les règles de l'assurance chômage",
   "type": "reformer",
   "theme": "travail_social",
   "indicateurs_lies": [
    "chomage_t3_2026",
    "unedic_solde_2026"
   ],
   "description": "Réduire la durée d'indemnisation ou durcir les conditions d'accès.",
   "etat_actuel": "Cinq réformes depuis 2017 ; déficit prévu de 2,1 Md€ en 2026.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 0.9,
     "central": 3.6,
     "haut": 4
    },
    "nature": "annuel",
    "note": "900 M€ (ruptures conventionnelles, 2026) ; 3,6 Md€ (projet de 2024) ; 4 Md€ visés par le cadrage d'août 2025."
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Les règles de 2019-2021 ont réduit de 12 % la durée moyenne de chômage des plus jeunes.",
     "quantifie": true,
     "source": {
      "organisme": "Public Sénat (étude Unédic citée)",
      "titre": "L'exécutif tenté par une nouvelle réforme de l'assurance chômage",
      "url": "https://www.publicsenat.fr/actualites/economie/lexecutif-tente-par-une-nouvelle-reforme-de-lassurance-chomage-au-senat-cest-non"
     }
    },
    {
     "domaine": "efficacite",
     "texte": "Allonger la durée de cotisation exigée paraît peu efficace selon le CAE.",
     "quantifie": false,
     "source": {
      "organisme": "Conseil d'analyse économique",
      "titre": "Mesurer l'efficacité de l'assurance chômage (avril 2026)",
      "url": "https://cae-eco.fr/static/pdf/Communique-presse-N90-20260414.pdf"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Projet de loi assurance chômage, l'essentiel (2026)",
     "url": "https://www.senat.fr/rap/l25-488/l25-4881.pdf"
    },
    {
     "organisme": "Assemblée nationale",
     "titre": "Proposition de loi portant réforme de l'assurance chômage (2025)",
     "url": "https://www.assemblee-nationale.fr/dyn/17/textes/l17b1791_proposition-loi.pdf"
    },
    {
     "organisme": "Public Sénat (étude Unédic citée)",
     "titre": "L'exécutif tenté par une nouvelle réforme de l'assurance chômage",
     "url": "https://www.publicsenat.fr/actualites/economie/lexecutif-tente-par-une-nouvelle-reforme-de-lassurance-chomage-au-senat-cest-non"
    },
    {
     "organisme": "Conseil d'analyse économique",
     "titre": "Mesurer l'efficacité de l'assurance chômage (avril 2026)",
     "url": "https://cae-eco.fr/static/pdf/Communique-presse-N90-20260414.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Incite au retour à l'emploi.",
     "Rétablit les comptes de l'Unédic."
    ],
    "arguments_contre": [
     "Le chômage remonte : mauvais moment pour réduire les droits.",
     "Fragilise les plus précaires."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "pop": -1,
     "jeu": -1,
     "cad": 1,
     "ind": 1,
     "int": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "ligne_rouge",
     "cap": "marqueur",
     "soc": "favorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "ame_vers_amu",
   "titre": "Remplacer l'aide médicale de l'État par une aide médicale d'urgence",
   "type": "reformer",
   "theme": "immigration",
   "indicateurs_lies": [
    "ame_2026"
   ],
   "description": "Limiter la prise en charge des étrangers en situation irrégulière aux soins urgents.",
   "etat_actuel": "L'AME couvre environ 470 000 bénéficiaires ; dépenses réelles de 1,39 Md€ en 2024.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 0.6,
     "central": 0.6,
     "haut": 0.8
    },
    "nature": "annuel",
    "note": "Les amendements proposent de réduire les crédits de 600 à 805 M€."
   },
   "autres_impacts": [
    {
     "domaine": "sante",
     "texte": "Les opposants craignent un report des soins vers les urgences hospitalières, plus coûteuses.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "PLF 2026 : mission Santé (dépenses réelles d'AME)",
     "url": "https://www.senat.fr/rap/l25-139-327/l25-139-327_mono.html"
    },
    {
     "organisme": "Assemblée nationale",
     "titre": "Amendement : remplacer l'AME par une aide médicale d'urgence",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/2247/AN/3392.pdf"
    },
    {
     "organisme": "Assemblée nationale",
     "titre": "Amendement : réduire de 805 M€ les crédits de l'AME",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906C/AN/1374.rtf"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Les dépenses ont fortement augmenté depuis 2015.",
     "Système plus généreux que chez nos voisins selon le Sénat."
    ],
    "arguments_contre": [
     "Économie incertaine si les soins sont retardés.",
     "Enjeu de santé publique."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "imm",
     "position": 2
    },
    "effet_segments": {
     "ret": 1,
     "pop": 1,
     "ind": 1,
     "jeu": -1,
     "cad": -1,
     "int": -1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "indifferent",
     "soc": "favorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "fin_droit_du_sol",
   "titre": "Supprimer le droit du sol",
   "type": "supprimer",
   "theme": "immigration",
   "indicateurs_lies": [
    "population",
    "naissances_2025"
   ],
   "description": "Ne plus accorder la nationalité aux enfants nés en France de parents étrangers.",
   "etat_actuel": "Un enfant né en France de parents étrangers peut devenir français, sous conditions de résidence.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Impact budgétaire non significatif (estimation du jeu). Faisabilité juridique débattue."
   },
   "autres_impacts": [
    {
     "domaine": "droit",
     "texte": "Réforme de la nationalité aux conséquences juridiques durables.",
     "quantifie": false
    }
   ],
   "sources": [],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "La nationalité doit procéder d'un choix et non du lieu de naissance.",
     "Signal de maîtrise de l'immigration."
    ],
    "arguments_contre": [
     "Rupture avec une tradition républicaine ancienne.",
     "Crée des enfants étrangers dans leur pays de naissance."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "imm",
     "position": 2
    },
    "effet_segments": {
     "ret": 1,
     "pop": 1,
     "ind": 0,
     "jeu": -2,
     "cad": -1,
     "int": -1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "ligne_rouge",
     "cap": "defavorable",
     "soc": "favorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "enseignants_plus_10",
   "titre": "Augmenter de 10 % le salaire des enseignants",
   "type": "reformer",
   "theme": "education_jeunesse",
   "indicateurs_lies": [
    "credits_enseignement_scolaire_2026"
   ],
   "description": "Revaloriser sans condition la rémunération de près de 900 000 enseignants.",
   "etat_actuel": "Mission Enseignement scolaire de 64,5 Md€ hors pensions en 2026.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -4.1,
     "central": -5,
     "haut": -5.8
    },
    "nature": "annuel"
   },
   "autres_impacts": [
    {
     "domaine": "education",
     "texte": "Vise à enrayer la crise de recrutement des enseignants.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Revaloriser les salaires des enseignants de 10 % (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/legislatives-2022/ensemble/revaloriser-les-salaires-des-enseignants-de-10"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Rend le métier plus attractif.",
     "Rattrape le retard sur la moyenne de l'OCDE."
    ],
    "arguments_contre": [
     "Coût élevé et récurrent.",
     "Sans lien avec des réformes d'organisation."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "ecole",
     "position": -1
    },
    "effet_segments": {
     "int": 2,
     "cad": 1,
     "jeu": 1,
     "pop": 0,
     "ind": -1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "marqueur",
     "cap": "favorable",
     "soc": "indifferent",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "point_indice_enseignants",
   "titre": "Rattraper le gel du point d'indice depuis 2010 pour les enseignants",
   "type": "reformer",
   "theme": "education_jeunesse",
   "indicateurs_lies": [
    "credits_enseignement_scolaire_2026"
   ],
   "description": "Compenser la perte de pouvoir d'achat accumulée depuis le gel du point d'indice, puis revaloriser les grilles.",
   "etat_actuel": "Point d'indice longtemps gelé depuis 2010.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -12.2,
     "central": -13.4,
     "haut": -16
    },
    "nature": "annuel"
   },
   "autres_impacts": [],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Rattraper le gel du point d'indice depuis 2010 pour les enseignants (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/jean-luc-melenchon/rattraper-le-gel-du-point-dindice-depuis-2010-et-revaloriser-les-grilles-salariales-des-enseignants/"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Répare une perte de pouvoir d'achat réelle.",
     "Signal fort pour toute la fonction publique."
    ],
    "arguments_contre": [
     "Très coûteux.",
     "Pression pour l'étendre aux autres fonctionnaires."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "ecole",
     "position": -2
    },
    "effet_segments": {
     "int": 2,
     "cad": 0,
     "jeu": 0,
     "pop": 0,
     "ind": -1,
     "ret": -1
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "defavorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "snu_generalise",
   "titre": "Généraliser le service national universel",
   "type": "creer",
   "theme": "education_jeunesse",
   "indicateurs_lies": [
    "chomage_jeunes_t3_2026"
   ],
   "description": "Rendre obligatoire le SNU pour une classe d'âge entière, environ 850 000 jeunes.",
   "etat_actuel": "Dispositif volontaire, critiqué par la Cour des comptes.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -3.5,
     "central": -4.25,
     "haut": -5
    },
    "nature": "annuel",
    "note": "Fonctionnement selon la Cour des comptes, sans les investissements dans les centres (0,8 à 2,3 Md€)."
   },
   "autres_impacts": [
    {
     "domaine": "societe",
     "texte": "Objectifs jugés incertains et coûts sous-estimés par la Cour des comptes.",
     "quantifie": false,
     "source": {
      "organisme": "Vie publique (rapport de la Cour des comptes)",
      "titre": "SNU : le bilan critique de la Cour des comptes",
      "url": "https://www.vie-publique.fr/node/295367"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Vie publique (rapport de la Cour des comptes)",
     "titre": "SNU : le bilan critique de la Cour des comptes",
     "url": "https://www.vie-publique.fr/node/295367"
    },
    {
     "organisme": "Institut Montaigne",
     "titre": "Généraliser le SNU (investissements estimés par la Cour des comptes)",
     "url": "https://www.institutmontaigne.org/legislatives-2024/ensemble-majorite-presidentielle/generaliser-le-service-national-universel-dici-2026"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Brassage social et engagement civique.",
     "Renforce la résilience de la nation."
    ],
    "arguments_contre": [
     "Coût très supérieur aux annonces.",
     "Logistique lourde, encadrement difficile à recruter."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 1
    },
    "effet_segments": {
     "ret": 1,
     "jeu": -1,
     "pop": 0,
     "int": 0,
     "cad": 0,
     "ind": 0
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "defavorable",
     "pps": "indifferent",
     "cap": "marqueur",
     "soc": "favorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "service_militaire",
   "titre": "Rétablir un service militaire obligatoire",
   "type": "creer",
   "theme": "defense",
   "indicateurs_lies": [
    "credits_defense_2026"
   ],
   "description": "Rétablir un service militaire pour tous les jeunes d'une classe d'âge.",
   "etat_actuel": "Service militaire suspendu depuis 1997.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -15,
     "central": -15,
     "haut": -15
    },
    "nature": "annuel",
    "note": "Ordre de grandeur cité en commission de la défense de l'Assemblée."
   },
   "autres_impacts": [
    {
     "domaine": "defense",
     "texte": "Mobilise encadrement et infrastructures des armées.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Commission de la défense : compte rendu (coût d'un service militaire obligatoire)",
     "url": "https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cion_def/l17cion_def2526079_compte-rendu.pdf"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Renforce la défense et la cohésion nationale.",
     "Répond au contexte de menace en Europe."
    ],
    "arguments_contre": [
     "Coût très élevé.",
     "Les armées ont besoin de professionnels plutôt que d'appelés."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 2
    },
    "effet_segments": {
     "ret": 2,
     "pop": 0,
     "jeu": -2,
     "cad": -1,
     "int": 0,
     "ind": 1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "indifferent",
     "soc": "favorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "defense_3_5",
   "titre": "Porter l'effort de défense à 3,5 % du PIB dès le quinquennat",
   "type": "reformer",
   "theme": "defense",
   "indicateurs_lies": [
    "defense_effort_2025",
    "defense_3_5_en_euros",
    "credits_defense_2026"
   ],
   "description": "Accélérer la hausse des crédits militaires pour atteindre l'engagement OTAN bien avant 2035.",
   "etat_actuel": "Effort de 2 % du PIB en 2025 ; LPM actualisée : +36 Md€ sur 2026-2030, objectif 3,5 % en 2035.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -45,
     "central": -45,
     "haut": -45
    },
    "nature": "annuel",
    "note": "Calcul : 1,5 point de PIB 2025 (2 991 Md€) ≈ 45 Md€ par an une fois l'objectif atteint. 3,5 % du PIB représentaient 102 Md€ en 2026."
   },
   "autres_impacts": [
    {
     "domaine": "industrie",
     "texte": "Soutient l'industrie de défense et ses emplois.",
     "quantifie": false
    },
    {
     "domaine": "finances",
     "texte": "Effort supérieur à toutes les économies débattues dans les budgets récents.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Vie publique",
     "titre": "Budget de la défense : quelles étapes pour le porter à 5 % du PIB en 2035 ?",
     "url": "https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-les-etapes-pour-le-porter-5-du-pib"
    },
    {
     "organisme": "Sénat",
     "titre": "Séance du 2 juin 2026 (3,5 % du PIB = 102 Md€)",
     "url": "https://www.senat.fr/seances/s202606/s20260602/s20260602006.html"
    },
    {
     "organisme": "Insee",
     "titre": "Comptes nationaux annuels 2025",
     "url": "https://www.insee.fr/fr/statistiques/8988793"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Menace accrue en Europe.",
     "Engagement pris auprès des alliés."
    ],
    "arguments_contre": [
     "Coût difficile à financer sans hausse d'impôts ni coupes ailleurs.",
     "Pression sur les autres budgets."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 2
    },
    "effet_segments": {
     "ret": 1,
     "cad": 1,
     "ind": 0,
     "pop": -1,
     "jeu": -1,
     "int": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "indifferent",
     "cap": "marqueur",
     "soc": "marqueur",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "places_prison",
   "titre": "Construire 15 000 places de prison supplémentaires",
   "type": "creer",
   "theme": "securite_justice",
   "indicateurs_lies": [
    "densite_carcerale"
   ],
   "description": "Lancer un nouveau programme immobilier pénitentiaire équivalent au plan 15 000.",
   "etat_actuel": "Densité carcérale de 143 % ; le plan 15 000 lancé en 2018 accuse de forts retards.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -4.3,
     "central": -5.55,
     "haut": -5.6
    },
    "nature": "investissement total",
    "note": "Le plan 15 000 est passé de 4,3 à 5,55 Md€ de coûts prévisionnels."
   },
   "autres_impacts": [
    {
     "domaine": "justice",
     "texte": "La population carcérale a historiquement augmenté au même rythme que les places créées.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Plan 15 000 : coûts et retards (rapport 2023)",
     "url": "https://www.senat.fr/notice-rapport/2023/r23-037-notice.html"
    },
    {
     "organisme": "Acteurs publics (rapport de la Cour des comptes, déc. 2026)",
     "titre": "Surpopulation carcérale : la Cour des comptes pointe le défaut de pilotage de l'État",
     "url": "https://acteurspublics.fr/articles/surpopulation-carcerale-la-cour-des-comptes-pointe-le-defaut-de-pilotage-de-letat/"
    },
    {
     "organisme": "Sénat",
     "titre": "PLF 2027 : administration pénitentiaire",
     "url": "https://www.senat.fr/rap/a26-162-6/a26-162-6-syn.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Conditions de détention indignes, condamnations de la France.",
     "Permet d'exécuter les peines prononcées."
    ],
    "arguments_contre": [
     "Les plans précédents ont été en retard et plus chers.",
     "Ne règle pas la surpopulation sans politique pénale."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 2
    },
    "effet_segments": {
     "ret": 2,
     "pop": 1,
     "ind": 1,
     "jeu": -1,
     "cad": 0,
     "int": 0
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "defavorable",
     "pps": "indifferent",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "epr2_six",
   "titre": "Confirmer et accélérer la construction de six réacteurs EPR2",
   "type": "creer",
   "theme": "ecologie_energie",
   "indicateurs_lies": [
    "epr2_devis",
    "electricite_nucleaire",
    "electricite_bas_carbone"
   ],
   "description": "Lancer les chantiers de Penly, Gravelines et Bugey, avec l'option de huit réacteurs supplémentaires.",
   "etat_actuel": "Décision finale d'investissement attendue ; premier réacteur prévu en 2038.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -72.8,
     "central": -72.8,
     "haut": -72.8
    },
    "nature": "investissement total (euros 2020)",
    "note": "Porté par EDF avec un prêt public bonifié pour au moins la moitié : l'impact sur le budget de l'État n'est pas direct. Devis initial de 51,7 Md€ en 2022."
   },
   "autres_impacts": [
    {
     "domaine": "climat",
     "texte": "Production d'électricité bas carbone à partir de la fin des années 2030.",
     "quantifie": false
    },
    {
     "domaine": "energie",
     "texte": "Le mix électrique est déjà à 95 % bas carbone.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "EDF",
     "titre": "Devis prévisionnel du programme EPR2 : 72,8 Md€",
     "url": "https://www.edf.fr/groupe-edf/espaces-dedies/journalistes/tous-les-communiques-de-presse/edf-presente-son-devis-previsionnel-du-programme-epr2-a-hauteur-de-728-mdeu"
    },
    {
     "organisme": "Connaissance des énergies (AFP)",
     "titre": "Nucléaire : nouveau surcoût pour le programme des six EPR2",
     "url": "https://www.connaissancedesenergies.org/afp/nucleaire-nouveau-surcout-pour-le-programme-des-six-epr2-251218"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Électricité pilotable et bas carbone pour électrifier l'économie.",
     "Souveraineté énergétique."
    ],
    "arguments_contre": [
     "Coût en hausse de 40 % depuis 2022, risque de dérapage.",
     "Premiers kWh pas avant 2038."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": 0
    },
    "effet_segments": {
     "cad": 1,
     "ind": 1,
     "ret": 1,
     "pop": 0,
     "jeu": -1,
     "int": 0
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "ligne_rouge",
     "pps": "favorable",
     "cap": "marqueur",
     "soc": "marqueur",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "maprimerenov_doubler",
   "titre": "Doubler le budget de MaPrimeRénov'",
   "type": "reformer",
   "theme": "ecologie_energie",
   "indicateurs_lies": [
    "maprimerenov_2026",
    "ges_2024"
   ],
   "description": "Porter l'aide à la rénovation énergétique des logements de 3,6 à 7,2 Md€ par an.",
   "etat_actuel": "Budget de 3,6 Md€ en 2026 pour au moins 120 000 rénovations d'ampleur et 150 000 par geste.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -3.6,
     "central": -3.6,
     "haut": -3.6
    },
    "nature": "annuel"
   },
   "autres_impacts": [
    {
     "domaine": "climat",
     "texte": "Réduit la consommation d'énergie des logements ; l'efficacité réelle des travaux fait débat.",
     "quantifie": false,
     "source": {
      "organisme": "Assemblée nationale",
      "titre": "Question écrite n° 9948 : intérêt énergétique de MaPrimeRénov'",
      "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE9948.pdf"
     }
    },
    {
     "domaine": "emploi",
     "texte": "Activité pour les artisans du bâtiment.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Gouvernement",
     "titre": "Réouverture de MaPrimeRénov' (budget 2026)",
     "url": "https://www.info.gouv.fr/actualite/reouverture-de-maprimerenov"
    },
    {
     "organisme": "Assemblée nationale",
     "titre": "Question écrite n° 9948 : intérêt énergétique de MaPrimeRénov'",
     "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE9948.pdf"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Baisse les factures et la précarité énergétique.",
     "Emplois locaux non délocalisables."
    ],
    "arguments_contre": [
     "Coût élevé, gains énergétiques mesurés parfois décevants.",
     "Fraudes passées sur le dispositif."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": -2
    },
    "effet_segments": {
     "jeu": 1,
     "int": 1,
     "ret": 1,
     "cad": 0,
     "pop": 0,
     "ind": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "marqueur",
     "pps": "favorable",
     "cap": "indifferent",
     "soc": "defavorable",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "baisser_contribution_ue",
   "titre": "Réduire unilatéralement la contribution de la France au budget européen",
   "type": "reformer",
   "theme": "europe",
   "indicateurs_lies": [
    "contribution_ue_2026",
    "contribution_ue_2027"
   ],
   "description": "Plafonner le versement de la France à l'Union européenne au niveau de 2025.",
   "etat_actuel": "Prélèvement de 28,8 Md€ en 2026 et 30,9 Md€ prévus en 2027.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 5.7,
     "central": 5.7,
     "haut": 5.7
    },
    "nature": "annuel",
    "note": "Écart théorique avec 2025. Une baisse unilatérale placerait la France en infraction au droit de l'UE selon le Sénat."
   },
   "autres_impacts": [
    {
     "domaine": "droit",
     "texte": "Contraire aux engagements européens de la France.",
     "quantifie": false,
     "source": {
      "organisme": "Sénat",
      "titre": "Note d'actualité n° 80 : la contribution de la France au budget de l'UE",
      "url": "https://www.senat.fr/fileadmin/cru-1794931274/Europe_et_international/Europe/Notes/Note_d_actualites_PSR-UEplf2027.pdf"
     }
    },
    {
     "domaine": "retours",
     "texte": "Plus de 38 Md€ de fonds européens investis en France en 2024.",
     "quantifie": true,
     "source": {
      "organisme": "Assemblée nationale",
      "titre": "Débat sur le prélèvement sur recettes au profit de l'UE (PLF 2026)",
      "url": "https://www.assemblee-nationale.fr/dyn/crSeanceRedirect/RUANR5L17S2026IDS29922"
     }
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "PLF 2026 : participation de la France au budget de l'UE",
     "url": "https://www.senat.fr/rap/l25-139-22/l25-139-221.pdf"
    },
    {
     "organisme": "Sénat",
     "titre": "Note d'actualité n° 80 : la contribution de la France au budget de l'UE",
     "url": "https://www.senat.fr/fileadmin/cru-1794931274/Europe_et_international/Europe/Notes/Note_d_actualites_PSR-UEplf2027.pdf"
    },
    {
     "organisme": "Assemblée nationale",
     "titre": "Débat sur le prélèvement sur recettes au profit de l'UE (PLF 2026)",
     "url": "https://www.assemblee-nationale.fr/dyn/crSeanceRedirect/RUANR5L17S2026IDS29922"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "La contribution française a fortement augmenté.",
     "La France est contributrice nette."
    ],
    "arguments_contre": [
     "Juridiquement intenable.",
     "Risque de perdre des fonds européens et du crédit politique."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eur",
     "position": 2
    },
    "effet_segments": {
     "pop": 1,
     "ind": 1,
     "ret": 0,
     "cad": -2,
     "jeu": -1,
     "int": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "ligne_rouge",
     "pps": "ligne_rouge",
     "cap": "ligne_rouge",
     "soc": "defavorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "proportionnelle",
   "titre": "Instaurer la proportionnelle aux élections législatives",
   "type": "reformer",
   "theme": "institutions",
   "description": "Élire les députés à la proportionnelle, intégrale ou partielle, au lieu du scrutin majoritaire.",
   "etat_actuel": "Scrutin majoritaire à deux tours par circonscription.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Coût budgétaire négligeable (estimation du jeu)."
   },
   "autres_impacts": [
    {
     "domaine": "institutions",
     "texte": "Meilleure représentation des partis, mais majorités plus difficiles à former.",
     "quantifie": false
    }
   ],
   "sources": [],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Chaque voix compte davantage.",
     "Assemblée plus représentative."
    ],
    "arguments_contre": [
     "Coalitions instables.",
     "Affaiblit le lien entre le député et son territoire."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "inst",
     "position": -2
    },
    "effet_segments": {
     "jeu": 1,
     "int": 1,
     "pop": 0,
     "cad": 0,
     "ind": 0,
     "ret": -1
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "marqueur",
     "pps": "favorable",
     "cap": "favorable",
     "soc": "defavorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "ric",
   "titre": "Créer un référendum d'initiative citoyenne",
   "type": "creer",
   "theme": "institutions",
   "description": "Permettre aux citoyens de déclencher un référendum par pétition.",
   "etat_actuel": "Le référendum d'initiative partagée existe mais n'a jamais abouti.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Coût d'organisation limité (estimation du jeu)."
   },
   "autres_impacts": [
    {
     "domaine": "institutions",
     "texte": "Change l'équilibre entre démocratie représentative et directe.",
     "quantifie": false
    }
   ],
   "sources": [],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Redonne la parole aux citoyens.",
     "Répond à la crise de confiance."
    ],
    "arguments_contre": [
     "Risque de décisions simplistes sur des sujets complexes.",
     "Peut être capté par des minorités mobilisées."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "inst",
     "position": -2
    },
    "effet_segments": {
     "pop": 2,
     "jeu": 1,
     "int": 0,
     "cad": -1,
     "ind": 1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "indifferent",
     "cap": "defavorable",
     "soc": "defavorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "perenniser_suspension_retraites",
   "titre": "Pérenniser la suspension de la réforme des retraites (62 ans et 9 mois)",
   "type": "reformer",
   "theme": "retraites",
   "indicateurs_lies": [
    "retraites_suspension_age",
    "retraites_suspension_cout",
    "retraites_depenses_md"
   ],
   "description": "Rendre définitif le gel de l’âge légal à 62 ans et 9 mois, au lieu de reprendre la montée vers 64 ans en 2028.",
   "etat_actuel": "Montée en charge de la réforme de 2023 suspendue jusqu’en janvier 2028.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -1.8,
     "central": -1.8,
     "haut": -1.8
    },
    "nature": "annuel",
    "note": "Coût moyen annuel de la suspension sur 2026-2032 selon le COR ; le coût d’une pérennisation au-delà croît avec le temps."
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Moins de seniors en emploi qu’avec la réforme de 2023 menée à terme.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Conseil d’orientation des retraites",
     "titre": "Rapport annuel 2026, synthèse (coût de la suspension)",
     "url": "https://www.cor-retraites.fr/sites/default/files/2026-06/Synth%C3%A8se%20RA.pdf"
    },
    {
     "organisme": "OFCE",
     "titre": "Réforme et suspension de la réforme des retraites : impacts sur la population active",
     "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2026/20260129_MD/20260129_MD.fr.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Compromis entre le retour à 62 ans et le report à 64 ans.",
     "Évite une reprise de la réforme mal acceptée."
    ],
    "arguments_contre": [
     "Coût durable pour le système de retraite.",
     "Prive le système d’une partie des économies attendues."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "rtr",
     "position": -1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 1,
     "cad": 0,
     "ind": -1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "defavorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "gel_prestations_et_pensions",
   "titre": "Année blanche : geler pensions et prestations sociales pendant un an",
   "type": "reformer",
   "theme": "retraites",
   "description": "Ne pas revaloriser pendant un an les pensions de base et les prestations sociales indexées (allocations familiales, minima sociaux…).",
   "etat_actuel": "Les pensions et la plupart des prestations sont revalorisées chaque année sur l’inflation ; le gel prévu pour 2026 a été retiré au Parlement.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 2.7,
     "central": 3.6,
     "haut": 5
    },
    "nature": "annuel",
    "note": "3,6 Md€ dans le projet initial (2,5 pour la Sécurité sociale, 1,1 pour l’État), 2,7 Md€ selon le Sénat, environ 5 Md€ selon l’OFCE pour un gel de toutes les prestations indexées."
   },
   "autres_impacts": [
    {
     "domaine": "pauvrete",
     "texte": "Baisse réelle des revenus des ménages modestes et des retraités si l’inflation est positive.",
     "quantifie": false
    },
    {
     "domaine": "pouvoir_achat",
     "texte": "Perte de pouvoir d’achat équivalente à l’inflation de l’année.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Public Sénat",
     "titre": "Sécurité sociale : le budget 2026 prévoit un gel des pensions de retraite",
     "url": "https://www.publicsenat.fr/actualites/sante/securite-sociale-le-budget-plfss-2026-prevoit-un-gel-des-pensions-de-retraite-effort-depenses-de-sante"
    },
    {
     "organisme": "OFCE",
     "titre": "Impôts et prestations : quels effets attendre d’une « année blanche » ?",
     "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250630_PIM/index.html"
    },
    {
     "organisme": "Vie publique",
     "titre": "Loi de financement de la Sécurité sociale 2026",
     "url": "https://www.vie-publique.fr/loi/300445-loi-de-financement-de-la-securite-sociale-2026-retraites-lfss"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Économie rapide et certaine.",
     "Effort partagé par tous les bénéficiaires."
    ],
    "arguments_contre": [
     "Touche d’abord les plus modestes.",
     "Mesure retirée par le Parlement en 2025."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": -2,
     "int": -1,
     "cad": 1,
     "ind": 0,
     "ret": -2
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "favorable",
     "soc": "favorable",
     "fs": "ligne_rouge"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "aspa_seuil_pauvrete",
   "titre": "Porter le minimum vieillesse au niveau du seuil de pauvreté",
   "type": "reformer",
   "theme": "retraites",
   "indicateurs_lies": [
    "pauvrete_taux"
   ],
   "description": "Relever l’allocation de solidarité aux personnes âgées (ASPA) jusqu’au seuil de pauvreté.",
   "etat_actuel": "ASPA maximale de 1 034,28 € par mois pour une personne seule en 2025, sous le seuil de pauvreté.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -1.5,
     "central": -1.7,
     "haut": -1.7
    },
    "nature": "annuel",
    "note": "Chiffrage parlementaire (amendements), sur la base d’environ 700 000 bénéficiaires en 2022 ; pas d’évaluation officielle récente."
   },
   "autres_impacts": [
    {
     "domaine": "pauvrete",
     "texte": "Sortie de la pauvreté monétaire pour une partie des retraités les plus modestes.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Amendement sur l’alignement de l’ASPA sur le seuil de pauvreté",
     "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0325/AN/1853.pdf"
    },
    {
     "organisme": "DREES",
     "titre": "Minima sociaux et prestations sociales 2025, fiche 8 : les montants des minima sociaux",
     "url": "https://drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/MS2025%20-%20Fiche%2008%20-%20Les%20montants%20des%20minima%20sociaux.pdf"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Cible les retraités les plus pauvres.",
     "Coût limité au regard des dépenses de retraite."
    ],
    "arguments_contre": [
     "Chiffrage ancien et incertain.",
     "Réduit l’écart avec les petites pensions issues du travail."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 1,
     "cad": 0,
     "ind": 0,
     "ret": 2
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "indifferent",
     "soc": "indifferent",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "supprimer_ifi",
   "titre": "Supprimer l’impôt sur la fortune immobilière (IFI)",
   "type": "supprimer",
   "theme": "fiscalite",
   "description": "Supprimer l’IFI, qui a remplacé l’ISF en 2018 et ne porte que sur le patrimoine immobilier.",
   "etat_actuel": "Environ 193 600 foyers redevables en 2025.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -2.3,
     "central": -2.3,
     "haut": -2.3
    },
    "nature": "annuel",
    "note": "Rendement de l’IFI en 2025 selon la DGFiP."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Bénéficie aux ménages les plus fortunés.",
     "quantifie": false
    },
    {
     "domaine": "economie",
     "texte": "Supprime un frein à l’investissement immobilier, selon ses partisans.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "DGFiP",
     "titre": "DGFiP Statistiques : l’impôt sur la fortune immobilière en 2025",
     "url": "https://www.impots.gouv.fr/dgfip-statistiques-limpot-sur-la-fortune-immobiliere-en-2025"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Simplifie la fiscalité du patrimoine.",
     "L’immobilier est déjà taxé par la taxe foncière."
    ],
    "arguments_contre": [
     "Baisse d’impôt pour les plus aisés en période de déficit.",
     "Recette en hausse chaque année."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": -1,
     "int": -1,
     "cad": 1,
     "ind": 1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "ligne_rouge",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "taxe_holdings_tresorerie",
   "titre": "Taxer à 2 % le patrimoine des holdings patrimoniales, trésorerie comprise",
   "type": "creer",
   "theme": "fiscalite",
   "description": "Revenir à la version initiale de la taxe sur les holdings du budget 2026 : 2 % par an sur leurs actifs non professionnels, y compris la trésorerie.",
   "etat_actuel": "La loi de finances pour 2026 a créé une taxe à l’assiette réduite.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 1,
     "central": 1,
     "haut": 1
    },
    "nature": "annuel",
    "note": "Rendement estimé du projet initial du gouvernement (octobre 2025) ; la version adoptée rapporte bien moins."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Vise les grands patrimoines logés dans des sociétés.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Journal du Net",
     "titre": "Budget 2026 : le gouvernement veut instaurer une taxe de 2 % sur les holdings patrimoniales",
     "url": "https://www.journaldunet.com/business/action-publique/1545353-budget-2026-le-gouvernement-instaure-une-taxe-de-2-sur-les-holdings-patrimoniales/"
    },
    {
     "organisme": "Legifiscal",
     "titre": "PLF 2026 : la trésorerie finalement exclue de la taxe sur les holdings patrimoniales",
     "url": "https://www.legifiscal.fr/actualites-fiscales/4301-plf-2026-tresorerie-finalement-exclue-taxe-holdings-patrimoniales.html"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Limite l’optimisation fiscale des très hauts patrimoines.",
     "Déjà proposée par un gouvernement du centre."
    ],
    "arguments_contre": [
     "Risque de toucher la trésorerie utile aux entreprises.",
     "Rendement incertain et assiette mobile."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 1,
     "cad": -1,
     "ind": -1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "marqueur",
     "cap": "indifferent",
     "soc": "defavorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "annuler_csg_capital_2026",
   "titre": "Annuler la hausse de CSG de 2026 sur les revenus du capital",
   "type": "abroger",
   "theme": "fiscalite",
   "description": "Ramener de 10,6 % à 9,2 % le taux de CSG sur certains revenus du patrimoine et produits de placement.",
   "etat_actuel": "Hausse de 1,4 point votée dans la loi de financement de la Sécurité sociale pour 2026.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -1.2,
     "central": -1.2,
     "haut": -1.5
    },
    "nature": "annuel",
    "note": "1,2 Md€ selon le Sénat, environ 1,5 Md€ selon la presse fiscale."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Profite surtout aux ménages qui ont une épargne importante.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Avis sur le projet de loi de financement de la Sécurité sociale pour 2026 (recettes)",
     "url": "https://www.senat.fr/rap/a25-747/a25-7474.html"
    },
    {
     "organisme": "Legifiscal",
     "titre": "PLFSS 2026 : hausse de la CSG sur l’immobilier et l’assurance vie",
     "url": "https://www.legifiscal.fr/actualites-fiscales/4355-plfss-2026-hausse-csg-immobilier-assurance-vie.html"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Protège l’épargne des classes moyennes.",
     "Stabilité fiscale pour les épargnants."
    ],
    "arguments_contre": [
     "Prive la Sécurité sociale d’une recette.",
     "Profite d’abord aux gros patrimoines financiers."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": 0,
     "cad": 1,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "taxe_rachats_actions",
   "titre": "Taxer à 4 % les rachats d’actions des grandes entreprises",
   "type": "creer",
   "theme": "fiscalite",
   "description": "Prélever 4 % de la valeur des actions rachetées par les entreprises de plus d’un milliard d’euros de chiffre d’affaires.",
   "etat_actuel": "Rachats d’actions du CAC 40 : environ 30 Md€ en 2023.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 0.2,
     "central": 1,
     "haut": 1.2
    },
    "nature": "annuel",
    "note": "Près de 1 Md€ pour la version du Sénat à 4 % ; 200 M€ pour la version initiale du gouvernement ; 1,2 Md€ selon un amendement."
   },
   "autres_impacts": [
    {
     "domaine": "economie",
     "texte": "Incite les entreprises à investir ou à verser des salaires plutôt qu’à racheter leurs actions, selon ses partisans.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Public Sénat",
     "titre": "Budget 2025 : le Sénat renforce la taxe sur les rachats d’actions",
     "url": "https://www.publicsenat.fr/actualites/economie/budget-2025-le-senat-renforce-la-taxe-sur-les-rachats-dactions-proposee-par-le-gouvernement"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Vise une pratique jugée favorable aux seuls actionnaires.",
     "Rendement non négligeable."
    ],
    "arguments_contre": [
     "Les entreprises peuvent verser des dividendes à la place.",
     "Signal négatif pour les investisseurs."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 1,
     "pop": 1,
     "int": 1,
     "cad": -1,
     "ind": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "defavorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "baisser_plafond_qf",
   "titre": "Abaisser le plafond du quotient familial",
   "type": "reformer",
   "theme": "fiscalite",
   "description": "Réduire l’avantage fiscal maximal procuré par chaque demi-part pour enfant, comme en 2014 (de 2 000 à 1 500 €).",
   "etat_actuel": "Plafond relevé chaque année avec le barème de l’impôt.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 1,
     "central": 1,
     "haut": 1
    },
    "nature": "annuel",
    "note": "Rendement de la baisse de 2014 (environ 1 Md€) ; une nouvelle baisse de même ampleur aurait un ordre de grandeur comparable."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Touche les familles aisées avec enfants (environ 1 million de foyers en 2014).",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Legifiscal",
     "titre": "PLF 2014 : abaissement du plafond de l’avantage procuré par le quotient familial",
     "url": "https://www.legifiscal.fr/actualites-fiscales/284-plf-2014-abaissement-du-plafond-de-lavantage-procure-par-le-quotient-familial.html"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Ne touche que les foyers aisés.",
     "Mesure déjà appliquée sans difficulté."
    ],
    "arguments_contre": [
     "Pénalise les familles nombreuses.",
     "Affaiblit la politique familiale."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 0,
     "int": 0,
     "cad": -1,
     "ind": -1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "plafonner_quotient_conjugal",
   "titre": "Plafonner le quotient conjugal des couples mariés ou pacsés",
   "type": "reformer",
   "theme": "fiscalite",
   "description": "Limiter l’avantage fiscal que procure l’imposition commune aux couples dont les revenus sont très inégaux.",
   "etat_actuel": "Avantage non plafonné.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 3,
     "central": 3,
     "haut": 3
    },
    "nature": "annuel",
    "note": "Plus de 3 Md€ de recettes selon l’OFCE."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Réduit un avantage qui croît avec le revenu.",
     "quantifie": false
    },
    {
     "domaine": "emploi",
     "texte": "Peut inciter le second membre du couple à travailler davantage.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "OFCE",
     "titre": "Fiscalité des ménages : pistes de réforme (février 2025)",
     "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2025/20250204_HPMP/20250204_HPMP.fr.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Corrige un avantage qui profite surtout aux hauts revenus.",
     "Favorise l’emploi des femmes, selon plusieurs économistes."
    ],
    "arguments_contre": [
     "Hausse d’impôt pour des couples mariés.",
     "Remet en cause le principe de l’imposition commune."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 0,
     "int": 0,
     "cad": -1,
     "ind": -1,
     "ret": -1
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "indifferent",
     "cap": "indifferent",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "ir_14_tranches",
   "titre": "Rendre l’impôt sur le revenu plus progressif (14 tranches)",
   "type": "reformer",
   "theme": "fiscalite",
   "description": "Passer de 5 à 14 tranches, avec des taux plus élevés sur les plus hauts revenus.",
   "etat_actuel": "Barème à 5 tranches, taux marginal maximal de 45 %.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 4.7,
     "central": 5.2,
     "haut": 5.2
    },
    "nature": "annuel",
    "note": "5,2 Md€ selon le simulateur LexImpact cité par l’Institut Montaigne ; 4,7 Md€ pour une version voisine en 2022."
   },
   "autres_impacts": [
    {
     "domaine": "inegalites",
     "texte": "Hausse d’impôt concentrée sur les hauts revenus.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Réformer l’impôt sur le revenu et créer quatorze tranches (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/legislatives-2022/nupes/reformer-limpot-sur-le-revenu-et-creer-quatorze-tranches"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Fait davantage contribuer les plus aisés.",
     "Baisse possible pour les revenus moyens."
    ],
    "arguments_contre": [
     "Alourdit une fiscalité déjà élevée sur les hauts revenus.",
     "Risque d’exil fiscal."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -2
    },
    "effet_segments": {
     "jeu": 1,
     "pop": 1,
     "int": 1,
     "cad": -2,
     "ind": -1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "ligne_rouge",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "cheque_energie_double",
   "titre": "Doubler le chèque énergie",
   "type": "reformer",
   "theme": "pouvoir_achat",
   "indicateurs_lies": [
    "inflation_energie_nov_2026"
   ],
   "description": "Doubler le montant du chèque énergie versé aux ménages modestes.",
   "etat_actuel": "4,5 millions de foyers bénéficiaires en 2026, 153 € en moyenne.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -0.6,
     "central": -0.6,
     "haut": -0.6
    },
    "nature": "annuel",
    "note": "Doubler l’enveloppe de 600 M€ inscrite en 2026.",
    "statut": "calcul",
    "methode": "Coût supplémentaire = enveloppe 2026 du chèque énergie (600 M€), à nombre de bénéficiaires constant."
   },
   "autres_impacts": [
    {
     "domaine": "pauvrete",
     "texte": "Soutien ciblé aux ménages modestes face aux factures d’énergie.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Gouvernement",
     "titre": "Crise énergétique : envoi anticipé du chèque énergie 2026",
     "url": "https://www.info.gouv.fr/actualite/crise-energetique-envoi-anticipe-du-cheque-energie-2026"
    },
    {
     "organisme": "Ministère de l’Économie",
     "titre": "Tout savoir sur le chèque énergie",
     "url": "https://www.economie.gouv.fr/particuliers/tout-savoir-cheque-energie"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Aide ciblée, moins coûteuse qu’une baisse générale des taxes.",
     "Répond directement à la hausse des factures."
    ],
    "arguments_contre": [
     "Montant moyen encore modeste.",
     "Non-recours important."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 1,
     "pop": 2,
     "int": 1,
     "cad": 0,
     "ind": 0,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "marqueur",
     "cap": "favorable",
     "soc": "indifferent",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "tva_zero_premiere_necessite",
   "titre": "Supprimer la TVA sur une centaine de produits de première nécessité",
   "type": "reformer",
   "theme": "pouvoir_achat",
   "indicateurs_lies": [
    "inflation_nov_2026"
   ],
   "description": "Appliquer un taux de TVA nul sur un panier de produits alimentaires et d’hygiène de base.",
   "etat_actuel": "Taux réduit de 5,5 % sur l’essentiel de l’alimentation.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -4.7,
     "central": -6.75,
     "haut": -8.8
    },
    "nature": "annuel",
    "note": "Estimation de l’Institut Montaigne ; le coût dépend du périmètre retenu, qui n’a pas de définition juridique."
   },
   "autres_impacts": [
    {
     "domaine": "pouvoir_achat",
     "texte": "Baisse de prix si elle est répercutée par les distributeurs.",
     "quantifie": false
    },
    {
     "domaine": "inegalites",
     "texte": "Gain en euros plus élevé pour les ménages aisés, qui consomment davantage.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Supprimer la TVA sur les produits de première nécessité (législatives 2024)",
     "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/supprimer-la-tva-sur-les-produits-de-premiere-necessite"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Effet visible sur les prix du quotidien.",
     "Mesure simple à comprendre."
    ],
    "arguments_contre": [
     "Répercussion sur les prix non garantie.",
     "Compatibilité avec le droit européen de la TVA à vérifier."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 1,
     "pop": 2,
     "int": 1,
     "cad": 0,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "indifferent",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "ligne_rouge",
     "soc": "defavorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "heures_sup_totales",
   "titre": "Défiscaliser toutes les heures supplémentaires et supprimer leurs cotisations",
   "type": "reformer",
   "theme": "pouvoir_achat",
   "description": "Supprimer le plafond de 7 500 € d’exonération d’impôt et exonérer les heures supplémentaires de cotisations sociales.",
   "etat_actuel": "Exonération d’impôt sur le revenu jusqu’à 7 500 € par an et réduction de cotisations salariales.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -3.2,
     "central": -3.2,
     "haut": -3.2
    },
    "nature": "annuel",
    "note": "« De l’ordre de 3,2 Md€ » selon le rapporteur général du budget à l’Assemblée."
   },
   "autres_impacts": [
    {
     "domaine": "pouvoir_achat",
     "texte": "Hausse du salaire net des salariés qui font des heures supplémentaires.",
     "quantifie": false
    },
    {
     "domaine": "emploi",
     "texte": "Effet sur l’emploi discuté : peut se substituer à des embauches.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Commission des finances, compte rendu (débat sur les heures supplémentaires)",
     "url": "https://questions.assemblee-nationale.fr/dyn/17/comptes-rendus/cion_fin/l17cion_fin2425077_compte-rendu.pdf"
    },
    {
     "organisme": "OFCE",
     "titre": "Policy brief n° 23 (2017) : coût de la défiscalisation des heures supplémentaires",
     "url": "https://www.ofce.sciences-po.fr/pdf/pbrief/2017/pbrief23.pdf"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Récompense ceux qui travaillent plus.",
     "Hausse du pouvoir d’achat sans coût pour l’employeur."
    ],
    "arguments_contre": [
     "Coût élevé pour les finances publiques.",
     "Avantage les salariés qui ont accès aux heures supplémentaires."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 1,
     "cad": 0,
     "ind": 1,
     "ret": -1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "heures_sup_csg",
   "titre": "Exonérer aussi les heures supplémentaires de CSG et de CRDS",
   "type": "reformer",
   "theme": "pouvoir_achat",
   "description": "Aller au bout de la défiscalisation : ni impôt, ni cotisations, ni CSG-CRDS sur les heures supplémentaires.",
   "etat_actuel": "Les heures supplémentaires restent soumises à la CSG et à la CRDS.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -5.2,
     "central": -5.2,
     "haut": -5.2
    },
    "nature": "annuel",
    "note": "Somme des deux chiffrages du rapporteur général : 3,2 Md€ (impôt et cotisations) et 2 Md€ (CSG-CRDS).",
    "statut": "calcul",
    "methode": "Addition des deux estimations du rapporteur général du budget, sans interaction entre elles."
   },
   "autres_impacts": [
    {
     "domaine": "finances",
     "texte": "Prive la Sécurité sociale d’une partie de ses recettes.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Commission des finances, compte rendu (débat sur les heures supplémentaires)",
     "url": "https://questions.assemblee-nationale.fr/dyn/17/comptes-rendus/cion_fin/l17cion_fin2425077_compte-rendu.pdf"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Lisible : une heure supplémentaire rapporte son montant brut.",
     "Gain de pouvoir d’achat important pour les salariés concernés."
    ],
    "arguments_contre": [
     "Coût très élevé.",
     "La CSG finance la protection sociale de tous."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 1,
     "cad": 0,
     "ind": 1,
     "ret": -1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "defavorable",
     "soc": "favorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "semaine_32h",
   "titre": "Passer à la semaine de 32 heures",
   "type": "reformer",
   "theme": "travail_social",
   "description": "Baisser la durée légale du travail de 35 à 32 heures, sans baisse de salaire.",
   "etat_actuel": "Durée légale de 35 heures (1 607 heures par an).",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -4.8,
     "central": -6.2,
     "haut": -7.4
    },
    "nature": "annuel",
    "note": "Coût pour les administrations publiques estimé par l’Institut Montaigne (2022), hors effets sur l’emploi privé."
   },
   "autres_impacts": [
    {
     "domaine": "emploi",
     "texte": "Effet sur l’emploi très débattu : partage du travail ou hausse du coût du travail.",
     "quantifie": false
    },
    {
     "domaine": "societe",
     "texte": "Plus de temps libre pour les salariés.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Passer à la semaine de travail à 32 h (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/fabien-roussel/passer-a-la-semaine-de-travail-a-32h/"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Partage du travail et meilleure qualité de vie.",
     "Gains de productivité possibles."
    ],
    "arguments_contre": [
     "Hausse du coût du travail.",
     "Coût élevé dans la fonction publique."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -2
    },
    "effet_segments": {
     "jeu": 2,
     "pop": 1,
     "int": 1,
     "cad": -1,
     "ind": -2,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "defavorable",
     "cap": "ligne_rouge",
     "soc": "ligne_rouge",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "supprimer_deux_feries",
   "titre": "Supprimer deux jours fériés",
   "type": "supprimer",
   "theme": "travail_social",
   "description": "Faire de deux jours fériés (par exemple le lundi de Pâques et le 8 mai) des jours travaillés, avec une contribution des employeurs au budget.",
   "etat_actuel": "Onze jours fériés ; proposé en juillet 2025 puis abandonné.",
   "budget": {
    "sens": "recette",
    "solde_md": {
     "bas": 4.2,
     "central": 4.2,
     "haut": 4.8
    },
    "nature": "annuel",
    "note": "4,2 Md€ selon le gouvernement en 2025 ; 2,4 Md€ par jour selon une estimation du Sénat."
   },
   "autres_impacts": [
    {
     "domaine": "economie",
     "texte": "Davantage de jours travaillés, donc de production.",
     "quantifie": false
    },
    {
     "domaine": "societe",
     "texte": "Mesure très impopulaire (77 % d’opposants selon un sondage de juillet 2025).",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Gouvernement",
     "titre": "Dette et hausse de la production : les annonces du Premier ministre (juillet 2025)",
     "url": "https://www.info.gouv.fr/actualite/dette-et-hausse-de-la-production-les-annonces-de-francois-bayrou"
    },
    {
     "organisme": "Public Sénat",
     "titre": "Suppression de deux jours fériés : une idée née au Sénat",
     "url": "https://www.publicsenat.fr/actualites/politique/suppression-de-deux-jours-feries-une-idee-nee-au-senat"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Recette importante sans hausse des taux d’impôt.",
     "Les Français travaillent moins que leurs voisins sur une vie."
    ],
    "arguments_contre": [
     "Travail non rémunéré pour les salariés.",
     "Atteinte à des jours symboliques."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": -2,
     "int": -1,
     "cad": 1,
     "ind": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "ligne_rouge",
     "cap": "favorable",
     "soc": "favorable",
     "fs": "ligne_rouge"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "franchises_doublees",
   "titre": "Doubler les franchises médicales",
   "type": "reformer",
   "theme": "travail_social",
   "description": "Doubler le plafond annuel des franchises et participations forfaitaires, de 100 à 200 € par personne.",
   "etat_actuel": "Franchises et participations : 2,5 Md€ payés par 48 millions de personnes en 2025.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 0.75,
     "central": 1.5,
     "haut": 2.3
    },
    "nature": "annuel",
    "note": "750 M€ à 2 Md€ selon le ministère de la Santé (juillet 2026) ; 2,3 Md€ pour la version plus large du budget 2026."
   },
   "autres_impacts": [
    {
     "domaine": "sante",
     "texte": "Reste à charge plus élevé pour les malades chroniques, en partie couvert par les mutuelles.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "LCP",
     "titre": "Franchises médicales : ce qui va changer après les annonces du gouvernement",
     "url": "https://lcp.fr/actualites/franchises-medicales-ce-qui-va-changer-apres-les-annonces-du-gouvernement-439936"
    },
    {
     "organisme": "Public Sénat",
     "titre": "Franchises médicales : un décret en préparation pour passer de 100 à 200 euros",
     "url": "https://www.publicsenat.fr/actualites/politique/franchises-medicales-un-decret-est-en-preparation-pour-passer-de-100-a-200-euros-le-plafond-sur-les-medicaments-et-les-consultations-annonce-la-ministre-de-la-sante"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Responsabilise les patients.",
     "Économie rapide pour l’Assurance maladie."
    ],
    "arguments_contre": [
     "Pèse sur les malades et les personnes âgées.",
     "Report possible sur les cotisations de mutuelle."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "san",
     "position": 2
    },
    "effet_segments": {
     "jeu": 0,
     "pop": -1,
     "int": -1,
     "cad": 1,
     "ind": 0,
     "ret": -2
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "ligne_rouge",
     "cap": "marqueur",
     "soc": "favorable",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "supprimer_franchises",
   "titre": "Supprimer les franchises médicales",
   "type": "supprimer",
   "theme": "travail_social",
   "description": "Supprimer les franchises sur les médicaments, actes et transports, et les participations forfaitaires.",
   "etat_actuel": "2,5 Md€ payés par 48 millions de personnes en 2025.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -2.5,
     "central": -2.5,
     "haut": -2.5
    },
    "nature": "annuel",
    "note": "Rendement 2025 des franchises et participations forfaitaires selon la Cour des comptes."
   },
   "autres_impacts": [
    {
     "domaine": "sante",
     "texte": "Baisse du reste à charge des patients, surtout des malades chroniques.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Public Sénat",
     "titre": "Franchises médicales : un décret en préparation pour passer de 100 à 200 euros",
     "url": "https://www.publicsenat.fr/actualites/politique/franchises-medicales-un-decret-est-en-preparation-pour-passer-de-100-a-200-euros-le-plafond-sur-les-medicaments-et-les-consultations-annonce-la-ministre-de-la-sante"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Facilite l’accès aux soins.",
     "Supprime un prélèvement qui frappe les malades."
    ],
    "arguments_contre": [
     "Coût pour l’Assurance maladie déjà en déficit.",
     "Risque de surconsommation de soins."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "san",
     "position": -2
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 1,
     "cad": -1,
     "ind": 0,
     "ret": 2
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "ligne_rouge",
     "soc": "defavorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "allocation_sociale_unifiee",
   "titre": "Créer une allocation sociale unifiée (RSA, prime d’activité, APL)",
   "type": "creer",
   "theme": "travail_social",
   "description": "Fusionner le RSA, la prime d’activité et les aides au logement dans une seule allocation, à budget constant.",
   "etat_actuel": "Projet de loi annoncé ; environ 40 Md€ d’aides par an concernées.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Réforme présentée à enveloppe constante ; elle fait des gagnants et des perdants."
   },
   "autres_impacts": [
    {
     "domaine": "pauvrete",
     "texte": "Réduit le non-recours ; le gouvernement annonce aussi des ménages perdants.",
     "quantifie": false
    },
    {
     "domaine": "efficacite",
     "texte": "Simplifie les démarches des allocataires.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Vie publique",
     "titre": "Allocation de solidarité unifiée (ASU) : de quoi parle-t-on ?",
     "url": "https://www.vie-publique.fr/questions-reponses/303492-allocation-de-solidarite-unifiee-asu-de-quoi-parle-t"
    },
    {
     "organisme": "Banque des Territoires",
     "titre": "Allocation sociale unifiée : que contient l’avant-projet de loi ?",
     "url": "https://www.banquedesterritoires.fr/allocation-sociale-unifiee-que-contient-lavant-projet-de-loi"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Lutte contre le non-recours et les erreurs.",
     "Système plus lisible."
    ],
    "arguments_contre": [
     "Des ménages modestes y perdent à budget constant.",
     "Réforme informatique lourde."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": 1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 0,
     "int": 0,
     "cad": 1,
     "ind": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "indifferent",
     "pps": "indifferent",
     "cap": "marqueur",
     "soc": "favorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "cantine_gratuite",
   "titre": "Rendre la cantine scolaire gratuite",
   "type": "creer",
   "theme": "education_jeunesse",
   "description": "Gratuité des repas à la cantine pour tous les élèves, financée par l’État.",
   "etat_actuel": "Tarifs fixés par les collectivités, souvent selon les revenus.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -7,
     "central": -8,
     "haut": -9
    },
    "nature": "annuel",
    "note": "7 à 9 Md€ par an selon le Haut Conseil de la famille, de l’enfance et de l’âge ; valeur centrale prise au milieu de la fourchette.",
    "statut": "calcul",
    "methode": "Valeur centrale = milieu de la fourchette du HCFEA (7 à 9 Md€)."
   },
   "autres_impacts": [
    {
     "domaine": "pauvrete",
     "texte": "Un repas équilibré garanti pour chaque élève.",
     "quantifie": false
    },
    {
     "domaine": "education",
     "texte": "Favorise la fréquentation de la cantine.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Haut Conseil de la famille, de l’enfance et de l’âge",
     "titre": "Rapport sur la restauration scolaire",
     "url": "https://vie-publique.fr/files/rapport/pdf/296369.pdf"
    },
    {
     "organisme": "Fondation iFRAP",
     "titre": "Cantines scolaires : le mirage de la gratuité",
     "url": "https://www.ifrap.org/education-et-culture/cantines-scolaires-le-mirage-de-la-gratuite-plus-de-7-milliards-deuros"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Aide directe aux familles.",
     "Égalité entre élèves."
    ],
    "arguments_contre": [
     "Coût élevé, y compris pour les familles aisées.",
     "Organisation à la charge des communes."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "pa",
     "position": -1
    },
    "effet_segments": {
     "jeu": 1,
     "pop": 2,
     "int": 1,
     "cad": 0,
     "ind": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "marqueur",
     "tc": "favorable",
     "pps": "favorable",
     "cap": "defavorable",
     "soc": "defavorable",
     "fs": "indifferent"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "uniforme_generalise",
   "titre": "Généraliser l’uniforme à l’école",
   "type": "creer",
   "theme": "education_jeunesse",
   "description": "Imposer une tenue commune dans toutes les écoles et tous les établissements, financée par la puissance publique.",
   "etat_actuel": "Expérimentation depuis 2024 dans des établissements volontaires ; effets jugés limités par la DEPP.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -2,
     "central": -2.4,
     "haut": -5
    },
    "nature": "annuel",
    "note": "2 Md€ selon le gouvernement, 2,4 Md€ selon un calcul de la Banque des Territoires (200 € par trousseau, 12 millions d’élèves), 5 Md€ selon un collectif d’enseignants."
   },
   "autres_impacts": [
    {
     "domaine": "education",
     "texte": "Effets sur le climat scolaire jugés limités par l’évaluation de l’expérimentation.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Banque des Territoires",
     "titre": "Uniforme à l’école : mention passable et avenir incertain",
     "url": "https://www.banquedesterritoires.fr/uniforme-lecole-mention-passable-et-avenir-incertain"
    },
    {
     "organisme": "Gouvernement",
     "titre": "Uniformes à l’école : premières évaluations de l’expérimentation",
     "url": "https://www.info.gouv.fr/actualite/uniformes-a-lecole-premieres-evaluations-de-lexperimentation"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Gomme les différences sociales visibles.",
     "Renforce le sentiment d’appartenance."
    ],
    "arguments_contre": [
     "Coût élevé pour un effet incertain.",
     "Charge pour les collectivités."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 1
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": 0,
     "cad": 0,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "defense_3",
   "titre": "Porter l’effort de défense à 3 % du PIB en 2030",
   "type": "reformer",
   "theme": "defense",
   "indicateurs_lies": [
    "credits_defense_2026"
   ],
   "description": "Accélérer la loi de programmation militaire pour atteindre 3 % du PIB en 2030, pensions comprises.",
   "etat_actuel": "Trajectoire de la loi de programmation militaire actualisée.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -24,
     "central": -24,
     "haut": -24
    },
    "nature": "annuel",
    "note": "Environ 24 Md€ de plus en 2030 par rapport à la trajectoire actuelle, selon un calcul de la Fondation iFRAP."
   },
   "autres_impacts": [
    {
     "domaine": "defense",
     "texte": "Renforce les capacités militaires.",
     "quantifie": false
    },
    {
     "domaine": "industrie",
     "texte": "Commandes pour l’industrie de défense.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Fondation iFRAP",
     "titre": "LPM : l’objectif de 3 % du PIB",
     "url": "https://www.ifrap.org/sites/default/files/documents/2025-11/etude_ifrap_lpm_objectif_3.pdf"
    },
    {
     "organisme": "Vie publique",
     "titre": "Budget de la défense : quelles étapes pour le porter à 5 % du PIB ?",
     "url": "https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-quelles-etapes-pour-le-porter-5-du-pib"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Répond à la dégradation du contexte stratégique.",
     "Engagement pris par les alliés européens."
    ],
    "arguments_contre": [
     "Coût très élevé à financer.",
     "Effort concentré sur quelques années."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": 0,
     "cad": 1,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "defavorable",
     "pps": "favorable",
     "cap": "favorable",
     "soc": "favorable",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "policiers_10000",
   "titre": "Recruter 10 000 policiers et gendarmes de plus",
   "type": "creer",
   "theme": "securite_justice",
   "description": "Créer 10 000 postes supplémentaires de policiers et de gendarmes sur le quinquennat.",
   "etat_actuel": "Environ 10 500 postes créés entre 2017 et 2022.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -0.69,
     "central": -0.69,
     "haut": -0.69
    },
    "nature": "annuel",
    "note": "Coût annuel une fois le plan déployé.",
    "statut": "calcul",
    "methode": "10 000 agents × 68 552 € (coût annuel moyen d’un policier ou gendarme retenu par l’Institut Montaigne)."
   },
   "autres_impacts": [
    {
     "domaine": "justice",
     "texte": "Plus de présence sur la voie publique.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Institut Montaigne",
     "titre": "Renforcer la présence des forces de l’ordre sur la voie publique (chiffrage 2022)",
     "url": "https://www.institutmontaigne.org/presidentielle-2022/emmanuel-macron/renforcer-la-presence-des-forces-de-lordre-sur-la-voie-publique-creer-200-brigades-de-gendarmerie-en-milieu-rural-et-doubler-le-nombre-de-policiers-sur-le-terrain-dici-2029/"
    },
    {
     "organisme": "Fondation iFRAP",
     "titre": "Faut-il embaucher 10 000 policiers et gendarmes de plus ?",
     "url": "https://www.ifrap.org/fonction-publique-et-administration/faut-il-embaucher-10000-policiers-et-gendarmes-de-plus"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Répond à une demande forte de sécurité.",
     "Coût modéré."
    ],
    "arguments_contre": [
     "Les effectifs ont déjà beaucoup augmenté.",
     "Le manque de moyens matériels persiste."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "secu",
     "position": 1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 0,
     "cad": 1,
     "ind": 1,
     "ret": 2
    },
    "accueil_par_camp": {
     "rip": "indifferent",
     "tc": "indifferent",
     "pps": "favorable",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "cra_3000_places",
   "titre": "Achever dès 2027 le plan de 3 000 places en rétention",
   "type": "creer",
   "theme": "immigration",
   "description": "Accélérer la construction de huit centres de rétention administrative pour atteindre 3 000 places.",
   "etat_actuel": "Environ 1 959 places ; objectif repoussé à 2030 au plus tôt.",
   "budget": {
    "sens": "depense",
    "solde_md": {
     "bas": -0.3,
     "central": -0.35,
     "haut": -0.35
    },
    "nature": "investissement total",
    "note": "Construction des huit centres : 300 M€ estimés au départ, environ 350 M€ selon la DGEF ; fonctionnement en plus."
   },
   "autres_impacts": [
    {
     "domaine": "droit",
     "texte": "Plus de capacités pour exécuter les mesures d’éloignement.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Rapport de contrôle sur les centres de rétention administrative",
     "url": "https://www.senat.fr/fileadmin/cru-1758178896/Commissions/Finances/2025-2026/Controles/Essentiel_post_commission_controle_CRA.pdf"
    },
    {
     "organisme": "Ministère de l’Intérieur",
     "titre": "Augmentation de la capacité des centres de rétention administrative : 3 000 places d’ici 2027",
     "url": "https://www.interieur.gouv.fr/actualites/communiques-de-presse/augmentation-de-capacite-des-centres-de-retention-administrative-3000-places-dici-2027"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Rend les éloignements plus effectifs.",
     "Plan déjà décidé, à tenir."
    ],
    "arguments_contre": [
     "Conditions de rétention critiquées.",
     "Coût de fonctionnement durable."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "imm",
     "position": 1
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": 0,
     "cad": 1,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "favorable",
     "soc": "marqueur",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "supprimer_zfe",
   "titre": "Supprimer les zones à faibles émissions (ZFE)",
   "type": "supprimer",
   "theme": "ecologie_energie",
   "description": "Abroger les zones où les véhicules les plus polluants sont interdits de circulation.",
   "etat_actuel": "Suppression votée en avril 2026, censurée par le Conseil constitutionnel en mai 2026 (cavalier législatif) : les ZFE restent en vigueur.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Sans effet direct notable sur le solde public."
   },
   "autres_impacts": [
    {
     "domaine": "climat",
     "texte": "Moins d’incitation à renouveler les véhicules polluants ; effet sur la qualité de l’air dans les grandes villes.",
     "quantifie": false
    },
    {
     "domaine": "pouvoir_achat",
     "texte": "Évite aux ménages modestes de devoir changer de voiture.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Public Sénat",
     "titre": "Loi de simplification : le Conseil constitutionnel censure la suppression des ZFE",
     "url": "https://www.publicsenat.fr/actualites/politique/loi-de-simplification-le-conseil-constitutionnel-censure-la-suppression-des-zfe-et-lassouplissement-du-zan"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Met fin à une exclusion des ménages modestes et ruraux des centres-villes.",
     "Majorité au Parlement en 2026."
    ],
    "arguments_contre": [
     "Recul pour la qualité de l’air.",
     "Obligations européennes sur la pollution."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 1,
     "int": 0,
     "cad": 0,
     "ind": 2,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "defavorable",
     "soc": "marqueur",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "moratoire_eolien",
   "titre": "Instaurer un moratoire sur l’éolien terrestre",
   "type": "creer",
   "theme": "ecologie_energie",
   "indicateurs_lies": [
    "electricite_bas_carbone"
   ],
   "description": "Suspendre l’autorisation de nouveaux parcs éoliens terrestres.",
   "etat_actuel": "Proposition de loi déposée en 2020, non adoptée.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Pas d’effet budgétaire immédiat chiffré ; le soutien public à l’éolien passe surtout par les charges de service public de l’électricité."
   },
   "autres_impacts": [
    {
     "domaine": "energie",
     "texte": "Ralentit la production d’électricité renouvelable.",
     "quantifie": false
    },
    {
     "domaine": "climat",
     "texte": "Retarde les objectifs de production bas carbone.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Assemblée nationale",
     "titre": "Dossier législatif : moratoire sur la construction d’éoliennes terrestres",
     "url": "https://www.assemblee-nationale.fr/dyn/15/dossiers/moratoire_sur_la_construction_deoliennes_terrestres"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Répond aux oppositions locales et à l’atteinte aux paysages.",
     "Le nucléaire fournit déjà une électricité bas carbone."
    ],
    "arguments_contre": [
     "Contraire aux objectifs européens d’énergies renouvelables.",
     "Coup d’arrêt pour une filière industrielle."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": -1,
     "cad": 0,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "defavorable",
     "tc": "ligne_rouge",
     "pps": "defavorable",
     "cap": "defavorable",
     "soc": "favorable",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "leasing_social_double",
   "titre": "Doubler le leasing social de voitures électriques",
   "type": "reformer",
   "theme": "ecologie_energie",
   "description": "Porter de 50 000 à 100 000 par an le nombre de voitures électriques louées à prix réduit aux ménages modestes.",
   "etat_actuel": "Édition 2025 : environ 370 M€, financés par les certificats d’économies d’énergie.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Financé par les certificats d’économies d’énergie (payés par les fournisseurs, puis les consommateurs), pas par le budget de l’État : environ 370 M€ de plus par an hors budget."
   },
   "autres_impacts": [
    {
     "domaine": "climat",
     "texte": "Accélère le passage à la voiture électrique.",
     "quantifie": false
    },
    {
     "domaine": "pouvoir_achat",
     "texte": "Voiture neuve à environ 100 € par mois pour les ménages modestes.",
     "quantifie": false
    },
    {
     "domaine": "prix",
     "texte": "Coût répercuté sur les factures d’énergie.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Gouvernement",
     "titre": "« Leasing » social : date, montant et conditions de versement",
     "url": "https://www.info.gouv.fr/actualite/leasing-social-date-montant-et-conditions-de-versement"
    },
    {
     "organisme": "Banque des Territoires",
     "titre": "Objectif atteint de 50 000 véhicules subventionnés au titre du leasing social 2025",
     "url": "https://www.banquedesterritoires.fr/voitures-electriques-objectif-atteint-de-50000-vehicules-subventionnes-au-titre-du-leasing-social"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Dispositif populaire, objectif atteint chaque année.",
     "Aide les ménages modestes à sortir du thermique."
    ],
    "arguments_contre": [
     "Coût répercuté sur toutes les factures d’énergie.",
     "Profite en partie aux constructeurs étrangers."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "eco",
     "position": -1
    },
    "effet_segments": {
     "jeu": 1,
     "pop": 1,
     "int": 1,
     "cad": 0,
     "ind": 0,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "marqueur",
     "pps": "favorable",
     "cap": "favorable",
     "soc": "indifferent",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "reduire_parlementaires",
   "titre": "Réduire d’un tiers le nombre de parlementaires",
   "type": "reformer",
   "theme": "institutions",
   "description": "Passer de 577 à environ 385 députés et de 348 à environ 232 sénateurs.",
   "etat_actuel": "577 députés et 348 sénateurs.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 0.13,
     "central": 0.16,
     "haut": 0.26
    },
    "nature": "annuel",
    "note": "Environ 160 M€ par an selon la Fondation iFRAP ; 130 M€ pour la version du gouvernement en 2018 ; 256 M€ pour une baisse plus forte (350 députés, 150 sénateurs)."
   },
   "autres_impacts": [
    {
     "domaine": "institutions",
     "texte": "Circonscriptions plus grandes, élus moins nombreux par habitant.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Fondation iFRAP",
     "titre": "Réduction du nombre de parlementaires : une économie de 160 millions d’euros",
     "url": "https://www.ifrap.org/fonction-publique-et-administration/reduction-du-nombre-de-parlementaires-oui-une-economie-de-160-millions-deuros"
    }
   ],
   "fiabilite_chiffrage": "moyenne",
   "debat": {
    "arguments_pour": [
     "Parlement plus resserré, comme chez plusieurs voisins.",
     "Économie symbolique pour la vie publique."
    ],
    "arguments_contre": [
     "Économie résiduelle au regard du budget de l’État.",
     "Éloigne les élus des territoires."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "inst",
     "position": 1
    },
    "effet_segments": {
     "jeu": 0,
     "pop": 1,
     "int": 0,
     "cad": 1,
     "ind": 1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "defavorable",
     "pps": "defavorable",
     "cap": "marqueur",
     "soc": "indifferent",
     "fs": "favorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "vote_obligatoire",
   "titre": "Rendre le vote obligatoire",
   "type": "creer",
   "theme": "institutions",
   "description": "Rendre le vote obligatoire à toutes les élections, avec reconnaissance du vote blanc et une amende symbolique.",
   "etat_actuel": "Le vote n’est obligatoire que pour les sénatoriales (grands électeurs) ; une révision de l’article 7 de la Constitution serait nécessaire selon une proposition de loi de 2023.",
   "budget": {
    "sens": "neutre",
    "solde_md": {
     "bas": 0,
     "central": 0,
     "haut": 0
    },
    "nature": "annuel",
    "note": "Sans effet notable sur le solde public."
   },
   "autres_impacts": [
    {
     "domaine": "institutions",
     "texte": "Hausse attendue de la participation, sur le modèle belge.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Proposition de loi visant à rendre le vote obligatoire (n° 449, 2023)",
     "url": "https://www.senat.fr/leg/ppl22-449.html"
    }
   ],
   "fiabilite_chiffrage": "elevee",
   "debat": {
    "arguments_pour": [
     "Lutte contre l’abstention.",
     "Élus plus représentatifs de toute la population."
    ],
    "arguments_contre": [
     "Voter est un droit, pas une obligation.",
     "Sanctions difficiles à appliquer."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "inst",
     "position": -1
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": 1,
     "cad": 0,
     "ind": -1,
     "ret": 1
    },
    "accueil_par_camp": {
     "rip": "favorable",
     "tc": "favorable",
     "pps": "marqueur",
     "cap": "indifferent",
     "soc": "defavorable",
     "fs": "defavorable"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  },
  {
   "id": "privatiser_audiovisuel",
   "titre": "Privatiser l’audiovisuel public",
   "type": "supprimer",
   "theme": "institutions",
   "description": "Céder France Télévisions et Radio France et supprimer leur dotation publique.",
   "etat_actuel": "Dotation de l’audiovisuel public : 3,878 Md€ en 2026.",
   "budget": {
    "sens": "economie",
    "solde_md": {
     "bas": 3,
     "central": 3,
     "haut": 3
    },
    "nature": "annuel",
    "note": "« Plus de 3 Md€ » de dotations à France Télévisions et Radio France, selon un amendement d’appel ; les autres sociétés (Arte, INA…) resteraient financées."
   },
   "autres_impacts": [
    {
     "domaine": "societe",
     "texte": "Disparition d’un service public de l’information et de la culture.",
     "quantifie": false
    },
    {
     "domaine": "economie",
     "texte": "Faute d’acquéreurs, la cession est jugée difficile par des analystes.",
     "quantifie": false
    }
   ],
   "sources": [
    {
     "organisme": "Sénat",
     "titre": "Avis budgétaire « Médias, livre et industries culturelles » (audiovisuel public)",
     "url": "https://www.senat.fr/rap/a25-144-41/a25-144-41-syn.pdf"
    },
    {
     "organisme": "Public Sénat",
     "titre": "L’audiovisuel public pris en étau entre rigueur budgétaire et hostilité",
     "url": "https://www.publicsenat.fr/actualites/politique/la-croisade-contre-les-medias-publics-laudiovisuel-public-pris-en-etau-entre-rigueur-budgetaire-et-hostilite"
    }
   ],
   "fiabilite_chiffrage": "faible",
   "debat": {
    "arguments_pour": [
     "Économie budgétaire importante.",
     "Le marché offre déjà une large offre de médias."
    ],
    "arguments_contre": [
     "Fin d’un service public indépendant des intérêts privés.",
     "Pas d’acquéreur évident."
    ]
   },
   "parametres_jeu": {
    "axe": {
     "theme": "inst",
     "position": 2
    },
    "effet_segments": {
     "jeu": -1,
     "pop": 0,
     "int": -2,
     "cad": 0,
     "ind": 1,
     "ret": 0
    },
    "accueil_par_camp": {
     "rip": "ligne_rouge",
     "tc": "ligne_rouge",
     "pps": "ligne_rouge",
     "cap": "defavorable",
     "soc": "indifferent",
     "fs": "marqueur"
    },
    "note": "Proposition de réglage pour le jeu, à équilibrer : ce ne sont pas des données réelles."
   }
  }
 ],
 "dossiers": [
  {
   "id": "age_retraite",
   "titre": "Âge légal de départ à la retraite",
   "theme": "retraites",
   "question": "À quel âge peut-on partir ?",
   "crans": [
    {
     "mesure": "abroger_retraites_2023",
     "libelle": "62 ans"
    },
    {
     "mesure": "perenniser_suspension_retraites",
     "libelle": "62 ans et 9 mois"
    },
    {
     "mesure": null,
     "libelle": "64 ans (loi de 2023)"
    },
    {
     "mesure": "retraite_65_ans",
     "libelle": "65 ans"
    }
   ]
  },
  {
   "id": "revalorisation",
   "titre": "Revalorisation des pensions et prestations",
   "theme": "retraites",
   "question": "Faut-il suivre l’inflation ?",
   "crans": [
    {
     "mesure": null,
     "libelle": "Indexation sur les prix"
    },
    {
     "mesure": "gel_pensions_un_an",
     "libelle": "Gel des pensions un an"
    },
    {
     "mesure": "gel_prestations_et_pensions",
     "libelle": "Gel des pensions et des prestations un an"
    }
   ]
  },
  {
   "id": "fortune",
   "titre": "Imposition de la fortune",
   "theme": "fiscalite",
   "question": "Comment taxer les grands patrimoines ?",
   "crans": [
    {
     "mesure": "supprimer_ifi",
     "libelle": "Aucun impôt sur la fortune"
    },
    {
     "mesure": null,
     "libelle": "IFI (immobilier seulement)"
    },
    {
     "mesure": "retablir_isf",
     "libelle": "ISF rétabli"
    }
   ]
  },
  {
   "id": "temps_travail",
   "titre": "Temps de travail",
   "theme": "travail_social",
   "question": "Faut-il travailler plus ou moins ?",
   "crans": [
    {
     "mesure": "semaine_32h",
     "libelle": "Semaine de 32 heures"
    },
    {
     "mesure": null,
     "libelle": "35 heures et 11 jours fériés"
    },
    {
     "mesure": "supprimer_deux_feries",
     "libelle": "Deux jours fériés travaillés"
    }
   ]
  },
  {
   "id": "heures_sup",
   "titre": "Heures supplémentaires",
   "theme": "pouvoir_achat",
   "question": "Jusqu’où les exonérer ?",
   "crans": [
    {
     "mesure": null,
     "libelle": "Sans impôt jusqu’à 7 500 € par an"
    },
    {
     "mesure": "heures_sup_totales",
     "libelle": "Sans impôt ni cotisations, sans plafond"
    },
    {
     "mesure": "heures_sup_csg",
     "libelle": "Sans impôt, cotisations ni CSG"
    }
   ]
  },
  {
   "id": "franchises",
   "titre": "Franchises médicales",
   "theme": "travail_social",
   "question": "Combien payent les patients ?",
   "crans": [
    {
     "mesure": "supprimer_franchises",
     "libelle": "Aucune franchise"
    },
    {
     "mesure": null,
     "libelle": "Plafond de 100 € par an"
    },
    {
     "mesure": "franchises_doublees",
     "libelle": "Plafond de 200 € par an"
    }
   ]
  },
  {
   "id": "enseignants",
   "titre": "Salaire des enseignants",
   "theme": "education_jeunesse",
   "question": "Quelle revalorisation ?",
   "crans": [
    {
     "mesure": null,
     "libelle": "Pas de hausse générale"
    },
    {
     "mesure": "enseignants_plus_10",
     "libelle": "Hausse de 10 %"
    },
    {
     "mesure": "point_indice_enseignants",
     "libelle": "Rattrapage du point d’indice depuis 2010"
    }
   ]
  },
  {
   "id": "defense",
   "titre": "Effort de défense",
   "theme": "defense",
   "question": "Quelle part du PIB pour les armées ?",
   "crans": [
    {
     "mesure": null,
     "libelle": "Loi de programmation actuelle"
    },
    {
     "mesure": "defense_3",
     "libelle": "3 % du PIB en 2030"
    },
    {
     "mesure": "defense_3_5",
     "libelle": "3,5 % du PIB"
    }
   ]
  },
  {
   "id": "service",
   "titre": "Service national",
   "theme": "defense",
   "question": "Un service obligatoire pour les jeunes ?",
   "crans": [
    {
     "mesure": null,
     "libelle": "Aucun service obligatoire"
    },
    {
     "mesure": "snu_generalise",
     "libelle": "Service national universel généralisé"
    },
    {
     "mesure": "service_militaire",
     "libelle": "Service militaire obligatoire"
    }
   ]
  },
  {
   "id": "aerien",
   "titre": "Taxation du transport aérien",
   "theme": "ecologie_energie",
   "question": "Faut-il taxer davantage l’avion ?",
   "crans": [
    {
     "mesure": "annuler_hausse_taxe_avion",
     "libelle": "Annuler la hausse de 2025"
    },
    {
     "mesure": null,
     "libelle": "Taxe actuelle"
    },
    {
     "mesure": "taxer_aerien",
     "libelle": "Forte taxation"
    }
   ]
  }
 ]
};
const FICHE_PAYS = {
 "meta": {
  "titre": "Fiche pays : la France à la veille de la présidentielle 2027",
  "date_de_reference": "2026-12-06",
  "avertissement": "Chiffres réels issus de sources publiques, arrondis comme dans les sources. Les prévisions (statut « prevision ») dépendent des hypothèses du gouvernement ou des institutions citées et peuvent être révisées. Les valeurs de statut « calcul » sont dérivées par nous à partir de chiffres sourcés : la méthode est indiquée dans la note.",
  "conventions": {
   "Md€": "milliards d'euros courants",
   "pt_PIB": "points de PIB",
   "statut": [
    "constate",
    "prevision",
    "objectif",
    "calcul"
   ]
  },
  "conversion_utile": {
   "1_pt_PIB_en_Md€": 29.9,
   "note": "Calcul : 1 % du PIB 2025 (2 991,1 Md€, Insee) ≈ 29,9 Md€. Sert à traduire le coût d'une mesure en points de déficit.",
   "source": {
    "organisme": "Insee",
    "titre": "Comptes nationaux annuels 2025",
    "url": "https://www.insee.fr/fr/statistiques/8988793"
   }
  }
 },
 "calendrier_electoral": {
  "premier_tour": "2027-04-18",
  "second_tour": "2027-05-02",
  "source_dates": {
   "organisme": "Gouvernement",
   "titre": "Présidentielle 2027 : date à retenir et informations clés",
   "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles"
  },
  "parrainages": {
   "nombre": 500,
   "departements_minimum": 30,
   "regle": "Pas plus d'un dixième des parrainages venant d'un même département ou collectivité d'outre-mer.",
   "source": {
    "organisme": "Vie publique",
    "titre": "Quelles conditions pour être candidat à l'élection présidentielle ?",
    "url": "https://www.vie-publique.fr/fiches/19428-quelles-conditions-pour-etre-candidat-lelection-presidentielle"
   }
  },
  "financement_campagne": {
   "plafond_premier_tour_md": 16.851,
   "plafond_second_tour_md": 22.509,
   "remboursement": [
    {
     "condition": "moins de 5 % des suffrages exprimés au premier tour",
     "taux_du_plafond": 0.0475
    },
    {
     "condition": "plus de 5 % au premier tour",
     "taux_du_plafond": 0.475
    },
    {
     "condition": "candidats présents au second tour",
     "taux_du_plafond_second_tour": 0.475
    }
   ],
   "source": {
    "organisme": "Vie publique",
    "titre": "Élection présidentielle : comment est financée la campagne électorale ?",
    "url": "https://www.vie-publique.fr/fiches/19431-election-presidentielle-comment-est-financee-la-campagne-electorale"
   }
  }
 },
 "sections": [
  {
   "id": "finances_publiques",
   "titre": "Finances publiques (toutes administrations)",
   "indicateurs": [
    {
     "id": "deficit_public_2025",
     "libelle": "Déficit public 2025",
     "valeur": 5.1,
     "unite": "% du PIB",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Comptes nationaux des administrations publiques 2025 (Informations rapides n° 78, 27 mars 2026)",
      "url": "https://www.insee.fr/fr/statistiques/8956575"
     },
     "note": "Soit 152,5 Md€, après 5,8 % en 2024."
    },
    {
     "id": "deficit_public_2025_md",
     "libelle": "Déficit public 2025 en valeur",
     "valeur": 152.5,
     "unite": "Md€",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Vie publique",
      "titre": "152,5 milliards d'euros de déficit public en 2025",
      "url": "https://www.vie-publique.fr/en-bref/302659-1525-milliards-deuros-de-deficit-public-en-2025"
     }
    },
    {
     "id": "deficit_public_2026",
     "libelle": "Déficit public 2026 (prévision révisée)",
     "valeur": 5.4,
     "unite": "% du PIB",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "Projet de loi de finances pour 2027 : la loi en clair",
      "url": "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-de-finances-pour-2027.html"
     }
    },
    {
     "id": "deficit_public_2027",
     "libelle": "Déficit public 2027 (cible du PLF 2027)",
     "valeur": 5,
     "unite": "% du PIB",
     "periode": "2027",
     "statut": "objectif",
     "source": {
      "organisme": "Agence France Trésor",
      "titre": "Budget de l'État : projet de loi de finances pour 2027",
      "url": "https://www.aft.gouv.fr/fr/budget-etat"
     },
     "note": "Le PLF 2027 est en cours d'examen au Parlement."
    },
    {
     "id": "deficit_stabilisant_dette",
     "libelle": "Déficit qui aurait stabilisé la dette en 2025",
     "valeur": 2.2,
     "unite": "% du PIB",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Haut Conseil des finances publiques",
      "titre": "Avis sur le projet de loi relatif aux résultats de la gestion 2025 (16 avril 2026)",
      "url": "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1109784/file/Avis%20HCFP%20PLRG%202025-Final.pdf"
     },
     "note": "Écart de 2,9 points avec le déficit constaté."
    },
    {
     "id": "dette_publique_2025",
     "libelle": "Dette publique fin 2025",
     "valeur": 115.6,
     "unite": "% du PIB",
     "periode": "fin 2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Comptes nationaux des administrations publiques 2025 (Informations rapides n° 78, 27 mars 2026)",
      "url": "https://www.insee.fr/fr/statistiques/8956575"
     },
     "note": "3 460,5 Md€ ; 112,6 % fin 2024."
    },
    {
     "id": "dette_publique_2025_md",
     "libelle": "Dette publique fin 2025 en valeur",
     "valeur": 3460.5,
     "unite": "Md€",
     "periode": "fin 2025",
     "statut": "constate",
     "source": {
      "organisme": "Vie publique",
      "titre": "152,5 milliards d'euros de déficit public en 2025",
      "url": "https://www.vie-publique.fr/en-bref/302659-1525-milliards-deuros-de-deficit-public-en-2025"
     }
    },
    {
     "id": "dette_publique_t2_2026",
     "libelle": "Dette publique fin du 2e trimestre 2026",
     "valeur": 119,
     "unite": "% du PIB",
     "periode": "T2 2026",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : Engagements financiers de l'État",
      "url": "https://www.senat.fr/rap/l26-156-313/l26-156-3132.html"
     },
     "note": "3 595,5 Md€."
    },
    {
     "id": "dette_publique_2027",
     "libelle": "Dette publique fin 2027 (prévision)",
     "valeur": 121.7,
     "unite": "% du PIB",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : le budget de 2027 et son contexte économique et financier",
      "url": "https://www.senat.fr/rap/l26-156-1/l26-156-116.html"
     },
     "note": "Soit 3 814 Md€ ; 119,3 % prévu fin 2026."
    },
    {
     "id": "depenses_publiques_2025",
     "libelle": "Dépenses publiques",
     "valeur": 57.2,
     "unite": "% du PIB",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Comptes nationaux des administrations publiques 2025 (Informations rapides n° 78, 27 mars 2026)",
      "url": "https://www.insee.fr/fr/statistiques/8956575"
     }
    },
    {
     "id": "recettes_publiques_2025",
     "libelle": "Recettes publiques",
     "valeur": 52.1,
     "unite": "% du PIB",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Annexe : ratios de finances publiques 2022-2025",
      "url": "https://www.insee.fr/fr/statistiques/documentation/annexe_ir_prov_apu--20260326.pdf"
     }
    },
    {
     "id": "charge_dette_apu_2026",
     "libelle": "Charge de la dette, toutes administrations (2026)",
     "valeur": 79.2,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "Projet de loi de finances pour 2027 : la loi en clair",
      "url": "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-de-finances-pour-2027.html"
     }
    },
    {
     "id": "charge_dette_apu_2027",
     "libelle": "Charge de la dette, toutes administrations (2027)",
     "valeur": 91.2,
     "unite": "Md€",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "Projet de loi de finances pour 2027 : la loi en clair",
      "url": "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-de-finances-pour-2027.html"
     }
    }
   ]
  },
  {
   "id": "budget_etat",
   "titre": "Budget de l'État",
   "indicateurs": [
    {
     "id": "deficit_etat_2026",
     "libelle": "Déficit budgétaire de l'État 2026 (révisé)",
     "valeur": 137.2,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : rapport général, tome 1",
      "url": "https://www.senat.fr/rap/l26-156-1/l26-156-1_mono.html"
     }
    },
    {
     "id": "deficit_etat_2027",
     "libelle": "Déficit budgétaire de l'État 2027 (PLF)",
     "valeur": 156.4,
     "unite": "Md€",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : rapport général, tome 1",
      "url": "https://www.senat.fr/rap/l26-156-1/l26-156-1_mono.html"
     }
    },
    {
     "id": "besoin_financement_etat_2027",
     "libelle": "Besoin de financement de l'État 2027",
     "valeur": 339.7,
     "unite": "Md€",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Agence France Trésor",
      "titre": "Budget de l'État : projet de loi de finances pour 2027",
      "url": "https://www.aft.gouv.fr/fr/budget-etat"
     },
     "note": "Emprunts à émettre pour couvrir le déficit et rembourser la dette qui arrive à échéance."
    },
    {
     "id": "charge_dette_etat_2026",
     "libelle": "Charge budgétaire de la dette de l'État 2026",
     "valeur": 62.6,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Agence France Trésor",
      "titre": "Budget de l'État : projet de loi de finances pour 2027",
      "url": "https://www.aft.gouv.fr/fr/budget-etat"
     },
     "note": "59,3 Md€ prévus en loi de finances initiale."
    },
    {
     "id": "charge_dette_etat_2027",
     "libelle": "Charge budgétaire de la dette de l'État 2027",
     "valeur": 72.9,
     "unite": "Md€",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Agence France Trésor",
      "titre": "Budget de l'État : projet de loi de finances pour 2027",
      "url": "https://www.aft.gouv.fr/fr/budget-etat"
     }
    },
    {
     "id": "recette_ir_2026",
     "libelle": "Impôt sur le revenu net (budget de l'État)",
     "valeur": 99.3,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Assemblée nationale",
      "titre": "Évaluation des recettes du budget général pour 2026 (état A, amendement n° 4097)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/4097.pdf"
     }
    },
    {
     "id": "recette_tva_2026",
     "libelle": "TVA nette (part de l'État)",
     "valeur": 100.7,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Assemblée nationale",
      "titre": "Évaluation des recettes du budget général pour 2026 (état A, amendement n° 4097)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/4097.pdf"
     },
     "note": "Une large part de la TVA est reversée à la Sécurité sociale et aux collectivités."
    },
    {
     "id": "recette_is_2026",
     "libelle": "Impôt sur les sociétés net",
     "valeur": 57.4,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Assemblée nationale",
      "titre": "Évaluation des recettes du budget général pour 2026 (état A, amendement n° 4097)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/4097.pdf"
     }
    },
    {
     "id": "recette_accises_energie_2026",
     "libelle": "Accises sur les énergies (part de l'État)",
     "valeur": 25.7,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Assemblée nationale",
      "titre": "Évaluation des recettes du budget général pour 2026 (état A, amendement n° 4097)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/4097.pdf"
     }
    },
    {
     "id": "recettes_fiscales_nettes_2027",
     "libelle": "Recettes fiscales nettes de l'État (PLF 2027)",
     "valeur": 375.7,
     "unite": "Md€",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Moneyvox",
      "titre": "Budget 2027 : le gouvernement prévoit des recettes en hausse sur la TVA et l'impôt sur le revenu",
      "url": "https://www.moneyvox.fr/actu/110599/budget-2027-le-gouvernement-prevoit-des-recettes-en-hausse-sur-la-tva-et-impot-sur-le-revenu"
     }
    },
    {
     "id": "credits_enseignement_scolaire_2026",
     "libelle": "Mission Enseignement scolaire (hors pensions)",
     "valeur": 64.5,
     "unite": "Md€",
     "periode": "2026",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2026 : mission Enseignement scolaire, l'essentiel",
      "url": "https://www.senat.fr/rap/l25-139-313/l25-139-3131.pdf"
     },
     "note": "89,6 Md€ en incluant les pensions (AN)."
    },
    {
     "id": "credits_defense_2026",
     "libelle": "Mission Défense",
     "valeur": 57.1,
     "unite": "Md€",
     "periode": "2026",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2026 : présentation du tome 1 (commission des finances)",
      "url": "https://www.senat.fr/fileadmin/cru-1766394347/Commissions/Finances/2024-2025/Actualites/Presentation_finale_tome_1_PLF_2026_.pdf"
     },
     "note": "Crédits du PLF 2026, contre 50,5 Md€ en 2025."
    },
    {
     "id": "contribution_ue_2026",
     "libelle": "Prélèvement sur recettes au profit de l'UE",
     "valeur": 28.8,
     "unite": "Md€",
     "periode": "2026",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2026 : participation de la France au budget de l'Union européenne",
      "url": "https://www.senat.fr/rap/l25-139-22/l25-139-221.pdf"
     }
    },
    {
     "id": "contribution_ue_2027",
     "libelle": "Prélèvement sur recettes au profit de l'UE (PLF 2027)",
     "valeur": 30.9,
     "unite": "Md€",
     "periode": "2027",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : participation de la France au budget de l'Union européenne",
      "url": "https://www.senat.fr/rap/l26-156-22/l26-156-221.pdf"
     }
    },
    {
     "id": "maprimerenov_2026",
     "libelle": "Budget de MaPrimeRénov'",
     "valeur": 3.6,
     "unite": "Md€",
     "periode": "2026",
     "statut": "constate",
     "source": {
      "organisme": "Gouvernement",
      "titre": "Réouverture de MaPrimeRénov' (budget 2026)",
      "url": "https://www.info.gouv.fr/actualite/reouverture-de-maprimerenov"
     },
     "note": "Au moins 120 000 rénovations d'ampleur et 150 000 rénovations par geste."
    },
    {
     "id": "ame_2026",
     "libelle": "Crédits de l'aide médicale de l'État",
     "valeur": 1.21,
     "unite": "Md€",
     "periode": "2026-2027",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : mission Santé, l'essentiel",
      "url": "https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/Essentiels/Essentiel_-_Mission_Sante_post-commission.pdf"
     },
     "note": "Le Sénat juge ces crédits sous-évalués par rapport aux dépenses réelles."
    },
    {
     "id": "cir_2025",
     "libelle": "Coût du crédit d'impôt recherche (première dépense fiscale)",
     "valeur": 8,
     "unite": "Md€",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2026 : Remboursements et dégrèvements (crédit d'impôt recherche)",
      "url": "https://www.senat.fr/rap/l25-139-326/l25-139-326-syn.pdf"
     },
     "note": "7,8 Md€ en 2024, projeté à plus de 8 Md€ en 2025 et 2026."
    },
    {
     "id": "abattement_retraites_2025",
     "libelle": "Coût de l'abattement de 10 % sur les pensions",
     "valeur": 4.96,
     "unite": "Md€",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Moneyvox",
      "titre": "Impôts sur le revenu : le top 5 des niches fiscales les plus coûteuses",
      "url": "https://www.moneyvox.fr/impot/actualites/100196/impots-sur-les-revenus-le-top-5-des-niches-fiscales-les-plus-couteuses"
     }
    }
   ]
  },
  {
   "id": "economie_emploi",
   "titre": "Économie et emploi",
   "indicateurs": [
    {
     "id": "pib_2025",
     "libelle": "PIB 2025",
     "valeur": 2991.1,
     "unite": "Md€",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Comptes nationaux annuels 2025",
      "url": "https://www.insee.fr/fr/statistiques/8988793"
     }
    },
    {
     "id": "croissance_2025",
     "libelle": "Croissance du PIB 2025",
     "valeur": 0.8,
     "unite": "% en volume",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Comptes nationaux annuels 2025",
      "url": "https://www.insee.fr/fr/statistiques/8988793"
     },
     "note": "+1,5 % en 2024."
    },
    {
     "id": "croissance_t3_2026",
     "libelle": "Évolution du PIB au 3e trimestre 2026",
     "valeur": -0.2,
     "unite": "% sur le trimestre",
     "periode": "T3 2026",
     "statut": "constate",
     "source": {
      "organisme": "Euronews (données Insee)",
      "titre": "France's inflation slows to 2.9% in November",
      "url": "https://euronews.com/2026/11/27/frances-inflation-slows-to-29-in-november-as-energy-prices-fall"
     },
     "note": "Acquis de croissance pour 2026 : +0,1 %."
    },
    {
     "id": "chomage_t3_2026",
     "libelle": "Taux de chômage (BIT)",
     "valeur": 8.2,
     "unite": "% de la population active",
     "periode": "T3 2026",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Chômage au sens du BIT, troisième trimestre 2026",
      "url": "https://insee.fr/fr/statistiques/9118603"
     },
     "note": "2,6 millions de chômeurs ; +0,4 point sur un an."
    },
    {
     "id": "chomage_jeunes_t3_2026",
     "libelle": "Taux de chômage des 15-24 ans",
     "valeur": 21,
     "unite": "%",
     "periode": "T3 2026",
     "statut": "constate",
     "source": {
      "organisme": "Eco3min (données Insee)",
      "titre": "Taux de chômage en France",
      "url": "https://eco3min.fr/taux-de-chomage-en-france/"
     }
    },
    {
     "id": "inflation_nov_2026",
     "libelle": "Inflation (IPC) sur un an",
     "valeur": 2.9,
     "unite": "%",
     "periode": "novembre 2026",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Indice des prix à la consommation, résultats provisoires, novembre 2026",
      "url": "https://insee.fr/fr/statistiques/9161375"
     },
     "note": "3,4 % en octobre, 0,3 % en janvier 2026."
    },
    {
     "id": "inflation_ipch_nov_2026",
     "libelle": "Inflation harmonisée (IPCH)",
     "valeur": 3.2,
     "unite": "%",
     "periode": "novembre 2026",
     "statut": "constate",
     "source": {
      "organisme": "Reuters via Easybourse",
      "titre": "France : l'inflation IPCH ralentit à 3,2 % en novembre",
      "url": "https://www.easybourse.com/international/news/1542517/france-linflation-ipch-ralentit-32-en-novembre-accalmie-dans-lenergie.html"
     }
    },
    {
     "id": "inflation_energie_nov_2026",
     "libelle": "Prix de l'énergie sur un an",
     "valeur": 19.2,
     "unite": "%",
     "periode": "novembre 2026",
     "statut": "constate",
     "source": {
      "organisme": "Reuters via Easybourse",
      "titre": "France : l'inflation IPCH ralentit à 3,2 % en novembre",
      "url": "https://www.easybourse.com/international/news/1542517/france-linflation-ipch-ralentit-32-en-novembre-accalmie-dans-lenergie.html"
     },
     "note": "Hausse liée aux perturbations au Moyen-Orient selon Reuters."
    },
    {
     "id": "smic_horaire",
     "libelle": "SMIC horaire brut",
     "valeur": 12.31,
     "unite": "€",
     "periode": "depuis le 1er juin 2026",
     "statut": "constate",
     "source": {
      "organisme": "Gouvernement",
      "titre": "Le SMIC revalorisé le 1er juin 2026",
      "url": "https://www.info.gouv.fr/index.php/actualite/le-smic-revalorise-le-1er-juin-2026"
     }
    },
    {
     "id": "smic_mensuel_brut",
     "libelle": "SMIC mensuel brut (35 h)",
     "valeur": 1867.02,
     "unite": "€",
     "periode": "depuis le 1er juin 2026",
     "statut": "constate",
     "source": {
      "organisme": "Gouvernement",
      "titre": "Le SMIC revalorisé le 1er juin 2026",
      "url": "https://www.info.gouv.fr/index.php/actualite/le-smic-revalorise-le-1er-juin-2026"
     }
    },
    {
     "id": "smic_mensuel_net",
     "libelle": "SMIC mensuel net estimé",
     "valeur": 1477.93,
     "unite": "€",
     "periode": "depuis le 1er juin 2026",
     "statut": "constate",
     "source": {
      "organisme": "Gouvernement",
      "titre": "Le SMIC revalorisé le 1er juin 2026",
      "url": "https://www.info.gouv.fr/index.php/actualite/le-smic-revalorise-le-1er-juin-2026"
     },
     "note": "Revalorisation automatique de 2,41 % déclenchée par l'inflation."
    }
   ]
  },
  {
   "id": "social_retraites",
   "titre": "Social et retraites",
   "indicateurs": [
    {
     "id": "pauvrete_taux",
     "libelle": "Taux de pauvreté monétaire",
     "valeur": 15.4,
     "unite": "% de la population",
     "periode": "2024",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "L'essentiel sur la pauvreté",
      "url": "https://www.insee.fr/fr/statistiques/5759045"
     },
     "note": "9,8 millions de personnes, seuil de 1 337 € par mois."
    },
    {
     "id": "retraites_depenses_md",
     "libelle": "Dépenses de retraite",
     "valeur": 422.2,
     "unite": "Md€",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Conseil d'orientation des retraites",
      "titre": "Rapport annuel 2026, partie 2, chapitre 1",
      "url": "https://www.cor-retraites.fr/sites/default/files/2026-06/RA_Part2_Chap1.pdf"
     }
    },
    {
     "id": "retraites_depenses_pib",
     "libelle": "Dépenses de retraite",
     "valeur": 14.1,
     "unite": "% du PIB",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Conseil d'orientation des retraites",
      "titre": "Rapport annuel 2026, synthèse",
      "url": "https://www.cor-retraites.fr/sites/default/files/2026-06/Synth%C3%A8se_RA_2026.pdf"
     },
     "note": "24,3 % des dépenses publiques ; stable jusqu'en 2045 dans le scénario de référence."
    },
    {
     "id": "retraites_suspension_age",
     "libelle": "Âge légal gelé par la suspension de la réforme de 2023",
     "valeur": "62 ans et 9 mois",
     "unite": "âge",
     "periode": "jusqu'en janvier 2028",
     "statut": "constate",
     "source": {
      "organisme": "OFCE",
      "titre": "Réforme et suspension de la réforme des retraites : impacts sur la population active",
      "url": "https://www.ofce.sciences-po.fr/blog2024/fr/2026/20260129_MD/20260129_MD.fr.pdf"
     }
    },
    {
     "id": "retraites_suspension_cout",
     "libelle": "Coût moyen annuel de la suspension jusqu'en 2032",
     "valeur": 1.8,
     "unite": "Md€ par an",
     "periode": "2026-2032",
     "statut": "prevision",
     "source": {
      "organisme": "Conseil d'orientation des retraites",
      "titre": "Rapport annuel 2026, synthèse (coût de la suspension)",
      "url": "https://www.cor-retraites.fr/sites/default/files/2026-06/Synth%C3%A8se%20RA.pdf"
     }
    },
    {
     "id": "unedic_solde_2026",
     "libelle": "Solde de l'assurance chômage 2026 (avant réforme des ruptures conventionnelles)",
     "valeur": -2.1,
     "unite": "Md€",
     "periode": "2026",
     "statut": "prevision",
     "source": {
      "organisme": "Sénat",
      "titre": "Projet de loi assurance chômage et ruptures conventionnelles, l'essentiel",
      "url": "https://www.senat.fr/lessentiel/pjl25-470.pdf"
     }
    },
    {
     "id": "densite_carcerale",
     "libelle": "Densité carcérale",
     "valeur": 143.3,
     "unite": "%",
     "periode": "1er octobre 2026",
     "statut": "constate",
     "source": {
      "organisme": "Sénat",
      "titre": "PLF 2027 : administration pénitentiaire, avis",
      "url": "https://www.senat.fr/rap/a26-162-6/a26-162-6-syn.pdf"
     },
     "note": "135,8 % un an plus tôt."
    }
   ]
  },
  {
   "id": "demographie",
   "titre": "Démographie",
   "indicateurs": [
    {
     "id": "population",
     "libelle": "Population au 1er janvier 2026",
     "valeur": 69.1,
     "unite": "millions",
     "periode": "2026",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Bilan démographique 2025",
      "url": "https://www.insee.fr/fr/statistiques/8719824"
     },
     "note": "66,8 millions en métropole, 2,3 millions dans les départements d'outre-mer."
    },
    {
     "id": "naissances_2025",
     "libelle": "Naissances en 2025",
     "valeur": 645000,
     "unite": "personnes",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Maire-info (données Insee)",
      "titre": "En 2025, pour la première fois depuis 1945, plus de décès que de naissances",
      "url": "https://www.maire-info.com/da%C2%A9mographie/en-2025-pour-la-premiere-fois-depuis-1945-il-y-a-eu-plus-de-deces-que-de-naissances-en-france-article-30371"
     },
     "note": "Solde naturel négatif pour la première fois depuis 1945 (651 000 décès)."
    },
    {
     "id": "fecondite_2025",
     "libelle": "Indicateur conjoncturel de fécondité",
     "valeur": 1.56,
     "unite": "enfant par femme",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Bilan démographique 2025",
      "url": "https://www.insee.fr/fr/statistiques/8719824"
     }
    },
    {
     "id": "part_65_plus",
     "libelle": "Part des 65 ans et plus",
     "valeur": 22,
     "unite": "%",
     "periode": "1er janvier 2026",
     "statut": "constate",
     "source": {
      "organisme": "Insee",
      "titre": "Bilan démographique 2025",
      "url": "https://www.insee.fr/fr/statistiques/8719824"
     },
     "note": "Presque autant que les moins de 20 ans."
    }
   ]
  },
  {
   "id": "environnement_energie",
   "titre": "Environnement et énergie",
   "indicateurs": [
    {
     "id": "ges_2024",
     "libelle": "Émissions de gaz à effet de serre (hors puits de carbone)",
     "valeur": 367,
     "unite": "Mt CO2e",
     "periode": "2024",
     "statut": "constate",
     "source": {
      "organisme": "Ministère de la Transition écologique",
      "titre": "Le Citepa publie l'édition 2026 du rapport Secten",
      "url": "https://www.ecologie.gouv.fr/presse/baisse-emissions-gaz-effet-serre-se-poursuit-2024-2025-france-doit-accelerer-sa"
     },
     "note": "-3,0 % par rapport à 2023."
    },
    {
     "id": "ges_2025_evolution",
     "libelle": "Évolution des émissions en 2025",
     "valeur": -2.1,
     "unite": "%",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Banque des territoires",
      "titre": "Émissions de gaz à effet de serre : la baisse se confirme",
      "url": "https://www.banquedesterritoires.fr/emissions-de-gaz-effet-de-serre-la-baisse-se-confirme-mais-la-decarbonation-doit-saccelerer-plaide"
     }
    },
    {
     "id": "ges_2025_estimation",
     "libelle": "Émissions 2025 (estimation)",
     "valeur": 359.3,
     "unite": "Mt CO2e",
     "periode": "2025",
     "statut": "calcul",
     "source": {
      "organisme": "Banque des territoires",
      "titre": "Émissions de gaz à effet de serre : la baisse se confirme",
      "url": "https://www.banquedesterritoires.fr/emissions-de-gaz-effet-de-serre-la-baisse-se-confirme-mais-la-decarbonation-doit-saccelerer-plaide"
     },
     "note": "Calcul : 367,0 Mt × (1 − 2,1 %)."
    },
    {
     "id": "ges_objectif_2030",
     "libelle": "Plafond d'émissions visé en 2030",
     "valeur": 279,
     "unite": "Mt CO2e",
     "periode": "2030",
     "statut": "objectif",
     "source": {
      "organisme": "Actu-Environnement (données Citepa)",
      "titre": "Baisse des émissions de la France en 2025",
      "url": "https://www.actu-environnement.com/dit-aujourdhui/1795.html"
     }
    },
    {
     "id": "ges_part_transport",
     "libelle": "Part du transport routier dans les émissions",
     "valeur": "près d'un tiers",
     "unite": "part",
     "periode": "2024",
     "statut": "constate",
     "source": {
      "organisme": "Banque des territoires",
      "titre": "Émissions de gaz à effet de serre : la baisse se confirme",
      "url": "https://www.banquedesterritoires.fr/emissions-de-gaz-effet-de-serre-la-baisse-se-confirme-mais-la-decarbonation-doit-saccelerer-plaide"
     }
    },
    {
     "id": "electricite_production",
     "libelle": "Production d'électricité",
     "valeur": 547.6,
     "unite": "TWh",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Opéra Énergie (données CRE)",
      "titre": "Bilan 2025 de la CRE",
      "url": "https://opera-energie.com/media/bilan-2025-cre-le-nouveau-visage-du-marche-francais/"
     }
    },
    {
     "id": "electricite_bas_carbone",
     "libelle": "Part d'électricité bas carbone (nucléaire et renouvelables)",
     "valeur": 95.2,
     "unite": "%",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Connaissance des énergies (données RTE)",
      "titre": "95,2 % d'électricité bas carbone en 2025",
      "url": "https://www.connaissancedesenergies.org/node/184271"
     }
    },
    {
     "id": "electricite_nucleaire",
     "libelle": "Production nucléaire",
     "valeur": 373,
     "unite": "TWh",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Connaissance des énergies (données RTE)",
      "titre": "Production nucléaire 2025",
      "url": "https://www.connaissancedesenergies.org/la-production-electrique-bas-carbone-de-la-france-atteint-un-maximum-historique-en-2025"
     },
     "note": "68,1 % du mix électrique."
    },
    {
     "id": "electricite_exports",
     "libelle": "Solde exportateur d'électricité (record)",
     "valeur": 92.3,
     "unite": "TWh",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Selectra (données RTE)",
      "titre": "Bilan électrique RTE 2025",
      "url": "https://selectra.info/energie/actualites/marche/bilan-electrique-rte-2025-records-france-electricite"
     }
    },
    {
     "id": "epr2_devis",
     "libelle": "Devis des six EPR2",
     "valeur": 72.8,
     "unite": "Md€ (euros 2020)",
     "periode": "décembre 2025",
     "statut": "constate",
     "source": {
      "organisme": "EDF",
      "titre": "EDF présente son devis prévisionnel du programme EPR2 à hauteur de 72,8 Md€",
      "url": "https://www.edf.fr/groupe-edf/espaces-dedies/journalistes/tous-les-communiques-de-presse/edf-presente-son-devis-previsionnel-du-programme-epr2-a-hauteur-de-728-mdeu"
     },
     "note": "Premier réacteur attendu en 2038."
    }
   ]
  },
  {
   "id": "defense",
   "titre": "Défense",
   "indicateurs": [
    {
     "id": "defense_effort_2025",
     "libelle": "Effort de défense",
     "valeur": 2,
     "unite": "% du PIB",
     "periode": "2025",
     "statut": "constate",
     "source": {
      "organisme": "Vie publique",
      "titre": "Budget de la défense : quelles étapes pour le porter à 5 % du PIB en 2035 ?",
      "url": "https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-les-etapes-pour-le-porter-5-du-pib"
     }
    },
    {
     "id": "defense_lpm_hausse",
     "libelle": "Hausse de crédits prévue par la LPM actualisée (loi du 16 août 2026)",
     "valeur": 36,
     "unite": "Md€ cumulés",
     "periode": "2026-2030",
     "statut": "constate",
     "source": {
      "organisme": "Vie publique",
      "titre": "Budget de la défense : quelles étapes pour le porter à 5 % du PIB en 2035 ?",
      "url": "https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-les-etapes-pour-le-porter-5-du-pib"
     }
    },
    {
     "id": "defense_objectif",
     "libelle": "Engagement OTAN",
     "valeur": 3.5,
     "unite": "% du PIB (5 % avec la sécurité au sens large)",
     "periode": "2035",
     "statut": "objectif",
     "source": {
      "organisme": "Vie publique",
      "titre": "Budget de la défense : quelles étapes pour le porter à 5 % du PIB en 2035 ?",
      "url": "https://www.vie-publique.fr/eclairage/284741-budget-de-la-defense-les-etapes-pour-le-porter-5-du-pib"
     }
    },
    {
     "id": "defense_3_5_en_euros",
     "libelle": "Ce que représenteraient 3,5 % du PIB en 2026",
     "valeur": 102,
     "unite": "Md€",
     "periode": "2026",
     "statut": "calcul",
     "source": {
      "organisme": "Sénat",
      "titre": "Séance du 2 juin 2026",
      "url": "https://www.senat.fr/seances/s202606/s20260602/s20260602006.html"
     },
     "note": "Ordre de grandeur cité en séance au Sénat."
    }
   ]
  }
 ],
 "contexte": [
  {
   "texte": "La réforme des retraites de 2023 est suspendue par la loi de financement de la Sécurité sociale pour 2026 jusqu'en janvier 2028.",
   "source": {
    "organisme": "Vie publique",
    "titre": "Loi de financement de la sécurité sociale 2026",
    "url": "https://www.vie-publique.fr/loi/300445-loi-de-financement-de-la-securite-sociale-2026-retraites-lfss"
   }
  },
  {
   "texte": "Le gouvernement chiffrait cette suspension à 100 M€ en 2026 et 1,4 Md€ en 2027.",
   "source": {
    "organisme": "Malakoff Humanis",
    "titre": "Décryptage : suspension de la réforme des retraites",
    "url": "https://epargne.malakoffhumanis.com/sites/default/files/docs/decryptage-suspension-de-la-reforme-des-retraites-vf.pdf"
   }
  },
  {
   "texte": "Le PLF 2027 vise un déficit de 5,0 % du PIB, contre 5,4 % attendus en 2026.",
   "source": {
    "organisme": "Sénat",
    "titre": "Projet de loi de finances pour 2027 : la loi en clair",
    "url": "https://www.senat.fr/travaux-parlementaires/textes-legislatifs/la-loi-en-clair/projet-de-loi-de-finances-pour-2027.html"
   }
  },
  {
   "texte": "La charge de la dette devient une contrainte majeure : elle progresse de 12 Md€ en 2027 en comptabilité nationale.",
   "source": {
    "organisme": "Sénat",
    "titre": "PLF 2027 : rapport général, tome 1",
    "url": "https://www.senat.fr/rap/l26-156-1/l26-156-1_mono.html"
   }
  }
 ]
};
const TERRITOIRES = {
 "meta": {
  "titre": "Territoires et atouts du pays",
  "date": "2026-12-06",
  "departements": "101 départements : population municipale de référence 2023 (en vigueur au 1er janvier 2026) et nombre de communes (géographie au 1er janvier 2025), sauf Mayotte (voir sa note). Région = découpage du jeu.",
  "villes": "Population municipale de référence 2023 ; pour Paris, Marseille et Lyon, somme des arrondissements municipaux du fichier communal (statut calcul). Les maires du jeu sont fictifs.",
  "atouts": "Chaque atout a un indicateur réel sourcé ; les listes renforce / affaiblit relient des mesures du jeu (réglage de jeu, pas une donnée réelle).",
  "entreprises": "Les entreprises du jeu sont fictives ; seuls les chiffres de leur secteur sont réels.",
  "regle_parrainages": {
   "texte": "500 présentations d’élus d’au moins 30 départements ou collectivités d’outre-mer différents, sans que plus d’un dixième des signataires soient élus d’un même département ou d’une même collectivité : au-delà de 50 dans un département, les présentations sont publiées mais ne comptent pas (loi n° 62-1292 du 6 novembre 1962, article 3).",
   "source": {
    "organisme": "Conseil constitutionnel",
    "titre": "Quels sont les contrôles opérés par le Conseil constitutionnel sur les parrainages ? (présidentielle 2022)",
    "url": "https://presidentielle2022.conseil-constitutionnel.fr/les-parrainages/parrainages-les-regles/quels-sont-les-controles-operes-par-le-conseil-constitutionnel-sur-les-parrainages.html"
   }
  },
  "source_departements": {
   "organisme": "Insee",
   "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
   "url": "https://www.insee.fr/fr/statistiques/8680726"
  },
  "source_communes_cog": {
   "organisme": "Insee",
   "titre": "Code officiel géographique au 1er janvier 2025",
   "url": "https://www.insee.fr/fr/information/8377162"
  },
  "total_communes": 34875
 },
 "departements": [
  {
   "code": "01",
   "nom": "Ain",
   "region": "ara",
   "population": 679344,
   "communes": 391
  },
  {
   "code": "02",
   "nom": "Aisne",
   "region": "hdf",
   "population": 523342,
   "communes": 797
  },
  {
   "code": "03",
   "nom": "Allier",
   "region": "ara",
   "population": 333298,
   "communes": 317
  },
  {
   "code": "04",
   "nom": "Alpes-de-Haute-Provence",
   "region": "paca",
   "population": 168054,
   "communes": 198
  },
  {
   "code": "05",
   "nom": "Hautes-Alpes",
   "region": "paca",
   "population": 143467,
   "communes": 162
  },
  {
   "code": "06",
   "nom": "Alpes-Maritimes",
   "region": "paca",
   "population": 1128418,
   "communes": 163
  },
  {
   "code": "07",
   "nom": "Ardèche",
   "region": "ara",
   "population": 334231,
   "communes": 335
  },
  {
   "code": "08",
   "nom": "Ardennes",
   "region": "ge",
   "population": 265893,
   "communes": 447
  },
  {
   "code": "09",
   "nom": "Ariège",
   "region": "occ",
   "population": 155722,
   "communes": 325
  },
  {
   "code": "10",
   "nom": "Aube",
   "region": "ge",
   "population": 310447,
   "communes": 431
  },
  {
   "code": "11",
   "nom": "Aude",
   "region": "occ",
   "population": 379648,
   "communes": 433
  },
  {
   "code": "12",
   "nom": "Aveyron",
   "region": "occ",
   "population": 279609,
   "communes": 285
  },
  {
   "code": "13",
   "nom": "Bouches-du-Rhône",
   "region": "paca",
   "population": 2087658,
   "communes": 119
  },
  {
   "code": "14",
   "nom": "Calvados",
   "region": "nor",
   "population": 709441,
   "communes": 526
  },
  {
   "code": "15",
   "nom": "Cantal",
   "region": "ara",
   "population": 144196,
   "communes": 250
  },
  {
   "code": "16",
   "nom": "Charente",
   "region": "na",
   "population": 352683,
   "communes": 359
  },
  {
   "code": "17",
   "nom": "Charente-Maritime",
   "region": "na",
   "population": 672279,
   "communes": 462
  },
  {
   "code": "18",
   "nom": "Cher",
   "region": "cvl",
   "population": 298660,
   "communes": 286
  },
  {
   "code": "19",
   "nom": "Corrèze",
   "region": "na",
   "population": 240826,
   "communes": 277
  },
  {
   "code": "21",
   "nom": "Côte-d’Or",
   "region": "bfc",
   "population": 540100,
   "communes": 698
  },
  {
   "code": "22",
   "nom": "Côtes-d’Armor",
   "region": "bre",
   "population": 611859,
   "communes": 344
  },
  {
   "code": "23",
   "nom": "Creuse",
   "region": "na",
   "population": 115527,
   "communes": 255
  },
  {
   "code": "24",
   "nom": "Dordogne",
   "region": "na",
   "population": 417614,
   "communes": 503
  },
  {
   "code": "25",
   "nom": "Doubs",
   "region": "bfc",
   "population": 547163,
   "communes": 563
  },
  {
   "code": "26",
   "nom": "Drôme",
   "region": "ara",
   "population": 524207,
   "communes": 362
  },
  {
   "code": "27",
   "nom": "Eure",
   "region": "nor",
   "population": 602714,
   "communes": 585
  },
  {
   "code": "28",
   "nom": "Eure-et-Loir",
   "region": "cvl",
   "population": 433129,
   "communes": 363
  },
  {
   "code": "29",
   "nom": "Finistère",
   "region": "bre",
   "population": 933455,
   "communes": 277
  },
  {
   "code": "2A",
   "nom": "Corse-du-Sud",
   "region": "cor",
   "population": 168306,
   "communes": 124
  },
  {
   "code": "2B",
   "nom": "Haute-Corse",
   "region": "cor",
   "population": 187180,
   "communes": 236
  },
  {
   "code": "30",
   "nom": "Gard",
   "region": "occ",
   "population": 770940,
   "communes": 350
  },
  {
   "code": "31",
   "nom": "Haute-Garonne",
   "region": "occ",
   "population": 1471468,
   "communes": 586
  },
  {
   "code": "32",
   "nom": "Gers",
   "region": "occ",
   "population": 192645,
   "communes": 458
  },
  {
   "code": "33",
   "nom": "Gironde",
   "region": "na",
   "population": 1690493,
   "communes": 534
  },
  {
   "code": "34",
   "nom": "Hérault",
   "region": "occ",
   "population": 1230289,
   "communes": 341
  },
  {
   "code": "35",
   "nom": "Ille-et-Vilaine",
   "region": "bre",
   "population": 1120666,
   "communes": 332
  },
  {
   "code": "36",
   "nom": "Indre",
   "region": "cvl",
   "population": 216069,
   "communes": 241
  },
  {
   "code": "37",
   "nom": "Indre-et-Loire",
   "region": "cvl",
   "population": 619362,
   "communes": 272
  },
  {
   "code": "38",
   "nom": "Isère",
   "region": "ara",
   "population": 1298990,
   "communes": 512
  },
  {
   "code": "39",
   "nom": "Jura",
   "region": "bfc",
   "population": 257973,
   "communes": 492
  },
  {
   "code": "40",
   "nom": "Landes",
   "region": "na",
   "population": 433570,
   "communes": 327
  },
  {
   "code": "41",
   "nom": "Loir-et-Cher",
   "region": "cvl",
   "population": 328543,
   "communes": 267
  },
  {
   "code": "42",
   "nom": "Loire",
   "region": "ara",
   "population": 774133,
   "communes": 320
  },
  {
   "code": "43",
   "nom": "Haute-Loire",
   "region": "ara",
   "population": 228654,
   "communes": 257
  },
  {
   "code": "44",
   "nom": "Loire-Atlantique",
   "region": "pdl",
   "population": 1487570,
   "communes": 207
  },
  {
   "code": "45",
   "nom": "Loiret",
   "region": "cvl",
   "population": 691268,
   "communes": 325
  },
  {
   "code": "46",
   "nom": "Lot",
   "region": "occ",
   "population": 176473,
   "communes": 312
  },
  {
   "code": "47",
   "nom": "Lot-et-Garonne",
   "region": "na",
   "population": 333602,
   "communes": 319
  },
  {
   "code": "48",
   "nom": "Lozère",
   "region": "occ",
   "population": 76486,
   "communes": 152
  },
  {
   "code": "49",
   "nom": "Maine-et-Loire",
   "region": "pdl",
   "population": 833776,
   "communes": 176
  },
  {
   "code": "50",
   "nom": "Manche",
   "region": "nor",
   "population": 497522,
   "communes": 445
  },
  {
   "code": "51",
   "nom": "Marne",
   "region": "ge",
   "population": 563076,
   "communes": 610
  },
  {
   "code": "52",
   "nom": "Haute-Marne",
   "region": "ge",
   "population": 168331,
   "communes": 426
  },
  {
   "code": "53",
   "nom": "Mayenne",
   "region": "pdl",
   "population": 305468,
   "communes": 240
  },
  {
   "code": "54",
   "nom": "Meurthe-et-Moselle",
   "region": "ge",
   "population": 732236,
   "communes": 591
  },
  {
   "code": "55",
   "nom": "Meuse",
   "region": "ge",
   "population": 180290,
   "communes": 499
  },
  {
   "code": "56",
   "nom": "Morbihan",
   "region": "bre",
   "population": 783390,
   "communes": 249
  },
  {
   "code": "57",
   "nom": "Moselle",
   "region": "ge",
   "population": 1051309,
   "communes": 725
  },
  {
   "code": "58",
   "nom": "Nièvre",
   "region": "bfc",
   "population": 201417,
   "communes": 309
  },
  {
   "code": "59",
   "nom": "Nord",
   "region": "hdf",
   "population": 2615635,
   "communes": 647
  },
  {
   "code": "60",
   "nom": "Oise",
   "region": "hdf",
   "population": 829899,
   "communes": 680
  },
  {
   "code": "61",
   "nom": "Orne",
   "region": "nor",
   "population": 275201,
   "communes": 381
  },
  {
   "code": "62",
   "nom": "Pas-de-Calais",
   "region": "hdf",
   "population": 1457905,
   "communes": 887
  },
  {
   "code": "63",
   "nom": "Puy-de-Dôme",
   "region": "ara",
   "population": 664453,
   "communes": 463
  },
  {
   "code": "64",
   "nom": "Pyrénées-Atlantiques",
   "region": "na",
   "population": 706564,
   "communes": 545
  },
  {
   "code": "65",
   "nom": "Hautes-Pyrénées",
   "region": "occ",
   "population": 231349,
   "communes": 469
  },
  {
   "code": "66",
   "nom": "Pyrénées-Orientales",
   "region": "occ",
   "population": 496855,
   "communes": 226
  },
  {
   "code": "67",
   "nom": "Bas-Rhin",
   "region": "ge",
   "population": 1163810,
   "communes": 514
  },
  {
   "code": "68",
   "nom": "Haut-Rhin",
   "region": "ge",
   "population": 770738,
   "communes": 366
  },
  {
   "code": "69",
   "nom": "Rhône",
   "region": "ara",
   "population": 1914667,
   "communes": 266
  },
  {
   "code": "70",
   "nom": "Haute-Saône",
   "region": "bfc",
   "population": 233185,
   "communes": 536
  },
  {
   "code": "71",
   "nom": "Saône-et-Loire",
   "region": "bfc",
   "population": 550310,
   "communes": 563
  },
  {
   "code": "72",
   "nom": "Sarthe",
   "region": "pdl",
   "population": 566733,
   "communes": 352
  },
  {
   "code": "73",
   "nom": "Savoie",
   "region": "ara",
   "population": 448226,
   "communes": 273
  },
  {
   "code": "74",
   "nom": "Haute-Savoie",
   "region": "ara",
   "population": 861158,
   "communes": 279
  },
  {
   "code": "75",
   "nom": "Paris",
   "region": "idf",
   "population": 2103778,
   "communes": 1
  },
  {
   "code": "76",
   "nom": "Seine-Maritime",
   "region": "nor",
   "population": 1260964,
   "communes": 707
  },
  {
   "code": "77",
   "nom": "Seine-et-Marne",
   "region": "idf",
   "population": 1468108,
   "communes": 507
  },
  {
   "code": "78",
   "nom": "Yvelines",
   "region": "idf",
   "population": 1485086,
   "communes": 259
  },
  {
   "code": "79",
   "nom": "Deux-Sèvres",
   "region": "na",
   "population": 375229,
   "communes": 252
  },
  {
   "code": "80",
   "nom": "Somme",
   "region": "hdf",
   "population": 565413,
   "communes": 771
  },
  {
   "code": "81",
   "nom": "Tarn",
   "region": "occ",
   "population": 397352,
   "communes": 314
  },
  {
   "code": "82",
   "nom": "Tarn-et-Garonne",
   "region": "occ",
   "population": 265817,
   "communes": 195
  },
  {
   "code": "83",
   "nom": "Var",
   "region": "paca",
   "population": 1119307,
   "communes": 153
  },
  {
   "code": "84",
   "nom": "Vaucluse",
   "region": "paca",
   "population": 572056,
   "communes": 151
  },
  {
   "code": "85",
   "nom": "Vendée",
   "region": "pdl",
   "population": 713609,
   "communes": 253
  },
  {
   "code": "86",
   "nom": "Vienne",
   "region": "na",
   "population": 438897,
   "communes": 265
  },
  {
   "code": "87",
   "nom": "Haute-Vienne",
   "region": "na",
   "population": 373167,
   "communes": 195
  },
  {
   "code": "88",
   "nom": "Vosges",
   "region": "ge",
   "population": 357248,
   "communes": 506
  },
  {
   "code": "89",
   "nom": "Yonne",
   "region": "bfc",
   "population": 332267,
   "communes": 423
  },
  {
   "code": "90",
   "nom": "Territoire de Belfort",
   "region": "bfc",
   "population": 140255,
   "communes": 101
  },
  {
   "code": "91",
   "nom": "Essonne",
   "region": "idf",
   "population": 1338485,
   "communes": 194
  },
  {
   "code": "92",
   "nom": "Hauts-de-Seine",
   "region": "idf",
   "population": 1654712,
   "communes": 36
  },
  {
   "code": "93",
   "nom": "Seine-Saint-Denis",
   "region": "idf",
   "population": 1704316,
   "communes": 39
  },
  {
   "code": "94",
   "nom": "Val-de-Marne",
   "region": "idf",
   "population": 1426929,
   "communes": 47
  },
  {
   "code": "95",
   "nom": "Val-d’Oise",
   "region": "idf",
   "population": 1281653,
   "communes": 183
  },
  {
   "code": "971",
   "nom": "Guadeloupe",
   "region": "om",
   "population": 384160,
   "communes": 32
  },
  {
   "code": "972",
   "nom": "Martinique",
   "region": "om",
   "population": 360630,
   "communes": 34
  },
  {
   "code": "973",
   "nom": "Guyane",
   "region": "om",
   "population": 293996,
   "communes": 22
  },
  {
   "code": "974",
   "nom": "La Réunion",
   "region": "om",
   "population": 889679,
   "communes": 24
  },
  {
   "code": "976",
   "nom": "Mayotte",
   "region": "om",
   "population": 323153,
   "communes": 17,
   "note": "Population au 1er janvier 2026 issue du recensement exhaustif ; communes : Code officiel géographique au 1er janvier 2025.",
   "sources_specifiques": [
    {
     "organisme": "Insee",
     "titre": "Au 1er janvier 2026, la population à Mayotte est de 323 153 habitants",
     "url": "https://www.insee.fr/fr/information/9022279"
    },
    {
     "organisme": "Insee",
     "titre": "Code officiel géographique au 1er janvier 2025",
     "url": "https://www.insee.fr/fr/information/8377162"
    }
   ]
  }
 ],
 "villes": [
  {
   "id": "paris",
   "nom": "Paris",
   "dep": "75",
   "population": 2103778,
   "code_commune": "75056",
   "statut": "calcul",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "marseille",
   "nom": "Marseille",
   "dep": "13",
   "population": 886040,
   "code_commune": "13055",
   "statut": "calcul",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "lyon",
   "nom": "Lyon",
   "dep": "69",
   "population": 519127,
   "code_commune": "69123",
   "statut": "calcul",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "toulouse",
   "nom": "Toulouse",
   "dep": "31",
   "population": 514819,
   "code_commune": "31555",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "nice",
   "nom": "Nice",
   "dep": "06",
   "population": 357737,
   "code_commune": "06088",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "nantes",
   "nom": "Nantes",
   "dep": "44",
   "population": 327734,
   "code_commune": "44109",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "montpellier",
   "nom": "Montpellier",
   "dep": "34",
   "population": 310240,
   "code_commune": "34172",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "strasbourg",
   "nom": "Strasbourg",
   "dep": "67",
   "population": 293771,
   "code_commune": "67482",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "bordeaux",
   "nom": "Bordeaux",
   "dep": "33",
   "population": 267991,
   "code_commune": "33063",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "lille",
   "nom": "Lille",
   "dep": "59",
   "population": 238246,
   "code_commune": "59350",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "rennes",
   "nom": "Rennes",
   "dep": "35",
   "population": 230890,
   "code_commune": "35238",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "toulon",
   "nom": "Toulon",
   "dep": "83",
   "population": 179116,
   "code_commune": "83137",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "reims",
   "nom": "Reims",
   "dep": "51",
   "population": 177674,
   "code_commune": "51454",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "saint_etienne",
   "nom": "Saint-Étienne",
   "dep": "42",
   "population": 173136,
   "code_commune": "42218",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "le_havre",
   "nom": "Le Havre",
   "dep": "76",
   "population": 166687,
   "code_commune": "76351",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "dijon",
   "nom": "Dijon",
   "dep": "21",
   "population": 161830,
   "code_commune": "21231",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "saint_denis_reunion",
   "nom": "Saint-Denis (La Réunion)",
   "dep": "974",
   "population": 155634,
   "code_commune": "97411",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "tours",
   "nom": "Tours",
   "dep": "37",
   "population": 139259,
   "code_commune": "37261",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "orleans",
   "nom": "Orléans",
   "dep": "45",
   "population": 116357,
   "code_commune": "45234",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  },
  {
   "id": "ajaccio",
   "nom": "Ajaccio",
   "dep": "2A",
   "population": 76320,
   "code_commune": "2A004",
   "source": {
    "organisme": "Insee",
    "titre": "Populations de référence 2023 — régions, départements, arrondissements, cantons et communes (fichier d’ensemble)",
    "url": "https://www.insee.fr/fr/statistiques/8680726"
   }
  }
 ],
 "atouts": [
  {
   "id": "nucleaire",
   "nom": "Parc nucléaire",
   "secteur": "energie",
   "indicateur": {
    "valeur": 373,
    "unite": "TWh produits",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "RTE",
     "titre": "Bilan électrique 2025 — principaux résultats",
     "url": "https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf"
    }
   },
   "autre": {
    "valeur": 92.3,
    "unite": "TWh d’exportations nettes d’électricité (record)",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "RTE",
     "titre": "Bilan électrique 2025 — principaux résultats",
     "url": "https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf"
    }
   },
   "pourquoi": "Une électricité bas carbone abondante, exportée chez nos voisins.",
   "renforce": [
    "epr2_six"
   ],
   "affaiblit": [
    "moratoire_eolien"
   ]
  },
  {
   "id": "tourisme",
   "nom": "Tourisme",
   "secteur": null,
   "indicateur": {
    "valeur": 102,
    "unite": "millions de touristes internationaux",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "Atout France / DGE",
     "titre": "Bilan touristique 2025 : la France confirme sa place de première destination touristique mondiale",
     "url": "https://www.entreprises.gouv.fr/la-dge/actualites/bilan-touristique-2025-la-france-confirme-sa-place-de-premiere-destination"
    }
   },
   "autre": {
    "valeur": 77.5,
    "unite": "Md€ de recettes touristiques internationales",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "Atout France / DGE",
     "titre": "Bilan touristique 2025",
     "url": "https://www.entreprises.gouv.fr/la-dge/actualites/bilan-touristique-2025-la-france-confirme-sa-place-de-premiere-destination"
    }
   },
   "pourquoi": "Première destination mondiale : des emplois dans toutes les régions.",
   "renforce": [
    "annuler_hausse_taxe_avion"
   ],
   "affaiblit": [
    "taxer_aerien",
    "supprimer_deux_feries"
   ]
  },
  {
   "id": "agriculture",
   "nom": "Agriculture et agroalimentaire",
   "secteur": "agro",
   "indicateur": {
    "valeur": 0.2,
    "unite": "Md€ d’excédent commercial agricole et agroalimentaire (plus bas depuis au moins 2000)",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "Douane",
     "titre": "Résultats du commerce extérieur de la France pour l’année 2025",
     "url": "https://www.douane.gouv.fr/actualites/resultats-du-commerce-exterieur-de-la-france-pour-le-mois-de-decembre-et-pour-lannee"
    }
   },
   "autre": {
    "valeur": 5.1,
    "unite": "Md€ d’excédent en 2024",
    "periode": "2024",
    "statut": "constate",
    "source": {
     "organisme": "Insee",
     "titre": "Commerce extérieur de produits agroalimentaires — données annuelles de 2000 à 2025",
     "url": "https://www.insee.fr/fr/statistiques/2015402"
    }
   },
   "pourquoi": "Un excédent historique qui a presque disparu en 2025.",
   "renforce": [
    "tva_zero_premiere_necessite"
   ],
   "affaiblit": [
    "baisser_contribution_ue"
   ]
  },
  {
   "id": "aeronautique",
   "nom": "Aéronautique et spatial",
   "secteur": "aero",
   "indicateur": {
    "valeur": 85.6,
    "unite": "Md€ de chiffre d’affaires",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "GIFAS",
     "titre": "The French aerospace industry remains strongly positioned for the future: 2025 results",
     "url": "https://gifas.fr/en/news/the-french-aerospace-industry-remains-strongly-positioned-for-the-future-2025-results"
    }
   },
   "autre": {
    "valeur": 230500,
    "unite": "salariés",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "GIFAS",
     "titre": "Résultats 2025 de l’industrie aéronautique et spatiale",
     "url": "https://gifas.fr/en/news/the-french-aerospace-industry-remains-strongly-positioned-for-the-future-2025-results"
    }
   },
   "pourquoi": "Premier contributeur à l’excédent commercial de la France.",
   "renforce": [
    "defense_3",
    "defense_3_5"
   ],
   "affaiblit": [
    "taxer_aerien",
    "cir_divise_par_deux"
   ]
  },
  {
   "id": "cosmetique",
   "nom": "Parfums et cosmétiques",
   "secteur": "luxe",
   "indicateur": {
    "valeur": 22.4,
    "unite": "Md€ d’exportations",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "FEBEA",
     "titre": "Communiqué : exportations 2025 de la filière cosmétique",
     "url": "https://www.febea.fr/sites/default/files/2026-02/CP%20FEBEA%20Export%202025.pdf"
    }
   },
   "autre": {
    "valeur": 17,
    "unite": "Md€ d’excédent commercial (environ)",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "FEBEA",
     "titre": "Communiqué : exportations 2025 de la filière cosmétique",
     "url": "https://www.febea.fr/sites/default/files/2026-02/CP%20FEBEA%20Export%202025.pdf"
    }
   },
   "pourquoi": "Une vitrine mondiale, fragilisée par les droits de douane américains.",
   "renforce": [],
   "affaiblit": [
    "taxe_rachats_actions",
    "surtaxe_is_perenne"
   ]
  },
  {
   "id": "mer",
   "nom": "Espace maritime",
   "secteur": null,
   "indicateur": {
    "valeur": 10.2,
    "unite": "millions de km² d’espaces maritimes (2e domaine mondial)",
    "periode": "2023",
    "statut": "constate",
    "source": {
     "organisme": "Vie publique",
     "titre": "La France, une puissance maritime",
     "url": "https://www.vie-publique.fr/parole-dexpert/281092-la-france-une-puissance-maritime"
    }
   },
   "pourquoi": "97 % de cet espace est outre-mer : pêche, énergies marines, présence stratégique.",
   "renforce": [
    "defense_3",
    "defense_3_5"
   ],
   "affaiblit": []
  }
 ],
 "secteurs": [
  {
   "id": "energie",
   "nom": "Énergie",
   "indicateur": {
    "valeur": 373,
    "unite": "TWh produits",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "RTE",
     "titre": "Bilan électrique 2025 — principaux résultats",
     "url": "https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf"
    }
   }
  },
  {
   "id": "aero",
   "nom": "Aéronautique",
   "indicateur": {
    "valeur": 230500,
    "unite": "salariés",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "GIFAS",
     "titre": "Résultats 2025 de l’industrie aéronautique et spatiale",
     "url": "https://gifas.fr/en/news/the-french-aerospace-industry-remains-strongly-positioned-for-the-future-2025-results"
    }
   }
  },
  {
   "id": "luxe",
   "nom": "Luxe et cosmétiques",
   "indicateur": {
    "valeur": 22.4,
    "unite": "Md€ d’exportations",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "FEBEA",
     "titre": "Communiqué : exportations 2025 de la filière cosmétique",
     "url": "https://www.febea.fr/sites/default/files/2026-02/CP%20FEBEA%20Export%202025.pdf"
    }
   }
  },
  {
   "id": "auto",
   "nom": "Automobile",
   "indicateur": {
    "valeur": 329000,
    "unite": "salariés travaillant pour l’automobile",
    "periode": "fin 2023",
    "statut": "constate",
    "source": {
     "organisme": "Insee",
     "titre": "Le poids de la filière automobile française : 329 000 salariés (Insee Première n° 2083)",
     "url": "https://www.insee.fr/fr/statistiques/8676117"
    }
   }
  },
  {
   "id": "defense",
   "nom": "Défense",
   "indicateur": {
    "valeur": 21.6,
    "unite": "Md€ de prises de commandes à l’export",
    "periode": "2024",
    "statut": "constate",
    "source": {
     "organisme": "Ministère des Armées",
     "titre": "Rapport au Parlement 2025 sur les exportations d’armement de la France",
     "url": "https://www.vie-publique.fr/rapport/300296-exportations-darmement-de-la-france-2025-rapport-au-parlement"
    }
   }
  },
  {
   "id": "agro",
   "nom": "Agroalimentaire",
   "indicateur": {
    "valeur": 0.2,
    "unite": "Md€ d’excédent commercial agricole et agroalimentaire (plus bas depuis au moins 2000)",
    "periode": "2025",
    "statut": "constate",
    "source": {
     "organisme": "Douane",
     "titre": "Résultats du commerce extérieur de la France pour l’année 2025",
     "url": "https://www.douane.gouv.fr/actualites/resultats-du-commerce-exterieur-de-la-france-pour-le-mois-de-decembre-et-pour-lannee"
    }
   }
  },
  {
   "id": "banque",
   "nom": "Banque",
   "indicateur": {
    "valeur": 373600,
    "unite": "salariés des banques",
    "periode": "fin 2024",
    "statut": "constate",
    "source": {
     "organisme": "Fédération bancaire française",
     "titre": "Mémo : l’emploi dans la banque (septembre 2025)",
     "url": "https://www.fbf.fr/uploads/2025/09/MEMO-FBF-Emploi-dans-la-banque-sept2025-FR.pdf"
    }
   }
  }
 ]
};
const EUROPE = {
 "meta": {
  "titre": "L’Union européenne en chiffres",
  "date": "2026-12-06",
  "note": "Solde public (négatif = déficit) et dette publique au sens de Maastricht, en % du PIB ; croissance du PIB en volume. « provisoire » = valeur marquée p par Eurostat. Les pays et ces chiffres sont réels ; les dirigeants étrangers du jeu sont fictifs.",
  "maj_deficit_dette": "2026-10-21T11:00:00+0200",
  "maj_croissance": "2026-12-02T23:00:00+0100",
  "unites": {
   "deficit": "% du PIB (solde public)",
   "dette": "% du PIB",
   "croissance": "% par an, en volume"
  },
  "sources": {
   "deficit_dette": {
    "organisme": "Eurostat",
    "titre": "Déficit/surplus, dette et données associées du gouvernement (gov_10dd_edpt1), notification d’octobre 2026",
    "url": "https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table?lang=fr"
   },
   "croissance": {
    "organisme": "Eurostat",
    "titre": "PIB et principales composantes, volumes chaînés, variation annuelle (nama_10_gdp)",
    "url": "https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table?lang=fr"
   }
  },
  "regles": {
   "texte": "Valeurs de référence du traité : déficit public de 3 % du PIB, dette publique de 60 % du PIB.",
   "source": {
    "organisme": "EUR-Lex",
    "titre": "Protocole n° 12 sur la procédure concernant les déficits excessifs",
    "url": "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12008M/PRO/12"
   }
  }
 },
 "pays": [
  {
   "geo": "FR",
   "nom": "France",
   "deficit_2025": {
    "valeur": -5.1
   },
   "dette_2025": {
    "valeur": 115.7
   },
   "croissance_2025": {
    "valeur": 0.8,
    "provisoire": true
   },
   "deficit_2024": {
    "valeur": -5.8
   },
   "dette_2024": {
    "valeur": 112.6
   },
   "croissance_2024": {
    "valeur": 1.5,
    "provisoire": true
   }
  },
  {
   "geo": "DE",
   "nom": "Allemagne",
   "deficit_2025": {
    "valeur": -2.9
   },
   "dette_2025": {
    "valeur": 62.8
   },
   "croissance_2025": {
    "valeur": 0.2,
    "provisoire": true
   },
   "deficit_2024": {
    "valeur": -2.7
   },
   "dette_2024": {
    "valeur": 61.4
   },
   "croissance_2024": {
    "valeur": 0,
    "provisoire": true
   }
  },
  {
   "geo": "IT",
   "nom": "Italie",
   "deficit_2025": {
    "valeur": -3.1
   },
   "dette_2025": {
    "valeur": 136.7
   },
   "croissance_2025": {
    "valeur": 0.6
   },
   "deficit_2024": {
    "valeur": -3.4
   },
   "dette_2024": {
    "valeur": 134.3
   },
   "croissance_2024": {
    "valeur": 1.1
   }
  },
  {
   "geo": "ES",
   "nom": "Espagne",
   "deficit_2025": {
    "valeur": -2.4
   },
   "dette_2025": {
    "valeur": 100.5
   },
   "croissance_2025": {
    "valeur": 2.6,
    "provisoire": true
   },
   "deficit_2024": {
    "valeur": -3.2
   },
   "dette_2024": {
    "valeur": 101.4
   },
   "croissance_2024": {
    "valeur": 3.7,
    "provisoire": true
   }
  },
  {
   "geo": "NL",
   "nom": "Pays-Bas",
   "deficit_2025": {
    "valeur": -1.6
   },
   "dette_2025": {
    "valeur": 44.7
   },
   "croissance_2025": {
    "valeur": 1.6
   },
   "deficit_2024": {
    "valeur": -0.7
   },
   "dette_2024": {
    "valeur": 44
   },
   "croissance_2024": {
    "valeur": 1.1
   }
  },
  {
   "geo": "BE",
   "nom": "Belgique",
   "deficit_2025": {
    "valeur": -5.2
   },
   "dette_2025": {
    "valeur": 108.1
   },
   "croissance_2025": {
    "valeur": 0.9,
    "provisoire": true
   },
   "deficit_2024": {
    "valeur": -4.4
   },
   "dette_2024": {
    "valeur": 104
   },
   "croissance_2024": {
    "valeur": 0.9
   }
  },
  {
   "geo": "PL",
   "nom": "Pologne",
   "deficit_2025": {
    "valeur": -7.2
   },
   "dette_2025": {
    "valeur": 59.6
   },
   "croissance_2025": {
    "valeur": 3.8
   },
   "deficit_2024": {
    "valeur": -6.4
   },
   "dette_2024": {
    "valeur": 54.8
   },
   "croissance_2024": {
    "valeur": 3.2
   }
  },
  {
   "geo": "EA20",
   "nom": "Zone euro (20 pays)",
   "deficit_2025": {
    "valeur": -3
   },
   "dette_2025": {
    "valeur": 87.7
   },
   "croissance_2025": {
    "valeur": 1.2
   },
   "deficit_2024": {
    "valeur": -3
   },
   "dette_2024": {
    "valeur": 86.6
   },
   "croissance_2024": {
    "valeur": 1.3
   }
  },
  {
   "geo": "EU27_2020",
   "nom": "Union européenne (27 pays)",
   "deficit_2025": {
    "valeur": -3.1
   },
   "dette_2025": {
    "valeur": 81.5
   },
   "croissance_2025": {
    "valeur": 1.4
   },
   "deficit_2024": {
    "valeur": -3.1
   },
   "dette_2024": {
    "valeur": 80.3
   },
   "croissance_2024": {
    "valeur": 1.4
   }
  }
 ]
};
const ELECTORAT = {
 "meta": {
  "titre": "Électorat du jeu : onze catégories",
  "date": "2026-12-06",
  "note": "Chiffres réels de l’Insee. Le découpage en onze catégories, leur rattachement aux six familles du jeu (famille) et les réglages de vote ne sont pas des données réelles.",
  "champ": "Recensement de la population 2023 (exploitation principale, géographie au 1er janvier 2025), 17 régions. Mayotte n’a pas de dossier complet au recensement 2023 : elle n’entre pas dans la composition de l’outre-mer."
 },
 "sources": {
  "rp2023": {
   "organisme": "Insee",
   "titre": "Dossier complet — Région (recensement de la population 2023) : tableaux POP T7, FOR T1, EMP T3 et EMP T4",
   "url": "https://www.insee.fr/fr/statistiques/2011101",
   "periode": "2023"
  },
  "fonction_publique": {
   "organisme": "Insee",
   "titre": "Évolution de l’emploi public depuis 2011, Insee Références, figure 1",
   "url": "https://www.insee.fr/fr/statistiques/9032178",
   "date": "2026-11-18",
   "periode": "fin 2024"
  },
  "chefs_entreprise": {
   "organisme": "Insee",
   "titre": "Chefs d’entreprise en Île-de-France : une population peu féminisée, plutôt âgée et diplômée, Insee Analyses Île-de-France n° 161",
   "url": "https://www.insee.fr/fr/statistiques/6655650",
   "date": "2022-11-10",
   "periode": "2018"
  },
  "participation": {
   "organisme": "Insee",
   "titre": "Élections présidentielle et législatives de 2022 : seul un tiers des électeurs a voté à tous les tours, Insee Première n° 1928, figures 2 et 4",
   "url": "https://www.insee.fr/fr/statistiques/6658145",
   "date": "2022-11-17",
   "periode": "2022"
  }
 },
 "fonction_publique": {
  "effectif": 5848300,
  "unite": "agents",
  "statut": "constate",
  "parts_pct": {
   "cadres": 21,
   "prof_intermediaires": 31,
   "employes_ouvriers": 48
  },
  "source": "fonction_publique"
 },
 "chefs_entreprise": {
  "part_actifs_occupes_pct": 0.8,
  "ile_de_france": 44900,
  "province": 157000,
  "statut": "constate",
  "note": "Chefs d’au moins une entreprise de dix salariés ou plus : 0,8 % des actifs occupés en Île-de-France, « proportion comparable » en province.",
  "source": "chefs_entreprise"
 },
 "participation": {
  "presidentielle_t1_pct": 77,
  "abstention_systematique_pct": {
   "ensemble": 16.3,
   "agriculteurs": 18.6,
   "artisans_commercants_chefs": 13.1,
   "cadres": 7.4,
   "prof_intermediaires": 11.4,
   "employes_qualifies": 15.3,
   "employes_non_qualifies": 20.3,
   "ouvriers_qualifies": 17.8,
   "ouvriers_non_qualifies": 23.6,
   "jamais_travaille": 27.9,
   "age_18_24": 23.8,
   "age_65_69": 9,
   "age_70_74": 11.1,
   "age_75_79": 13.2
  },
  "note": "Abstention systématique = n’avoir voté à aucun tour de la présidentielle ni des législatives de 2022 (inscrits de 25 ans ou plus pour les groupes socioprofessionnels). 77 % des inscrits ont voté au 1er tour de la présidentielle.",
  "source": "participation"
 },
 "categories": [
  {
   "id": "etu",
   "l": "Étudiants",
   "s": "Étudiants",
   "famille": {
    "jeu": 1
   },
   "methode": "Personnes scolarisées de 18 ans ou plus (FOR T1 : 18-24, 25-29, 30 ans ou plus).",
   "abst": "age_18_24"
  },
  {
   "id": "ouv",
   "l": "Ouvriers",
   "s": "Ouvriers",
   "famille": {
    "pop": 1
   },
   "methode": "Ouvriers (POP T7) moins les ouvriers au chômage (EMP T3 : actifs − actifs ayant un emploi), moins les agents publics rattachés.",
   "abst": [
    "ouvriers_qualifies",
    "ouvriers_non_qualifies"
   ]
  },
  {
   "id": "emp",
   "l": "Employés",
   "s": "Employés",
   "famille": {
    "pop": 1
   },
   "methode": "Employés (POP T7) moins les employés au chômage, moins les agents publics rattachés.",
   "abst": [
    "employes_qualifies",
    "employes_non_qualifies"
   ]
  },
  {
   "id": "pi",
   "l": "Professions intermédiaires",
   "s": "Prof. intermédiaires",
   "famille": {
    "int": 1
   },
   "methode": "Professions intermédiaires (POP T7) moins le chômage du groupe, moins les agents publics rattachés.",
   "abst": "prof_intermediaires"
  },
  {
   "id": "cs",
   "l": "Cadres et professions libérales",
   "s": "Cadres",
   "famille": {
    "cad": 1
   },
   "methode": "Cadres et professions intellectuelles supérieures (POP T7) moins le chômage du groupe, moins les agents publics rattachés.",
   "abst": "cadres"
  },
  {
   "id": "fp",
   "l": "Agents publics",
   "s": "Agents publics",
   "famille": {
    "int": 0.6,
    "cad": 0.2,
    "pop": 0.2
   },
   "methode": "Effectif de la fonction publique réparti par groupe (21 % cadres, 31 % prof. intermédiaires, 48 % employés et ouvriers, ces derniers au prorata des actifs occupés), puis entre régions au prorata des actifs occupés de chaque groupe.",
   "abst": {
    "cadres": 21,
    "prof_intermediaires": 31,
    "employes_qualifies": 12,
    "employes_non_qualifies": 12,
    "ouvriers_qualifies": 12,
    "ouvriers_non_qualifies": 12
   },
   "abst_note": "Moyenne des groupes pondérée par la composition de la fonction publique (21 / 31 / 48 %, la dernière part répartie à égalité entre employés et ouvriers, qualifiés ou non)."
  },
  {
   "id": "ac",
   "l": "Artisans et commerçants",
   "s": "Artisans-commerçants",
   "famille": {
    "ind": 1
   },
   "methode": "Artisans, commerçants et chefs d’entreprise (POP T7) moins le chômage du groupe, moins les chefs d’entreprise de dix salariés ou plus.",
   "abst": "artisans_commercants_chefs"
  },
  {
   "id": "ce",
   "l": "Chefs d’entreprise",
   "s": "Chefs d’entreprise",
   "famille": {
    "ind": 0.5,
    "cad": 0.5
   },
   "methode": "0,8 % des actifs occupés de la région (chefs d’au moins une entreprise de dix salariés ou plus, Insee 2018), pris dans le groupe des artisans, commerçants et chefs d’entreprise.",
   "abst": "artisans_commercants_chefs"
  },
  {
   "id": "ag",
   "l": "Agriculteurs",
   "s": "Agriculteurs",
   "famille": {
    "ind": 1
   },
   "methode": "Agriculteurs exploitants (POP T7) moins le chômage du groupe.",
   "abst": "agriculteurs"
  },
  {
   "id": "ch",
   "l": "Chômeurs et autres inactifs",
   "s": "Chômeurs, inactifs",
   "famille": {
    "pop": 0.6,
    "jeu": 0.4
   },
   "methode": "Autres personnes sans activité professionnelle (POP T7) moins les 15-17 ans et les étudiants de 18 ans ou plus, plus les chômeurs ayant déjà travaillé (EMP T3).",
   "abst": "jamais_travaille"
  },
  {
   "id": "re",
   "l": "Retraités",
   "s": "Retraités",
   "famille": {
    "ret": 1
   },
   "methode": "Retraités (POP T7).",
   "abst": [
    "age_65_69",
    "age_70_74",
    "age_75_79"
   ]
  }
 ],
 "regions": {
  "idf": {
   "code_insee": "11",
   "region_jeu": "idf",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-11",
   "pop15_par_groupe": {
    "agriculteurs": 5570,
    "artisans_commercants_chefs": 339089,
    "cadres": 2091908,
    "prof_intermediaires": 1540054,
    "employes": 1544557,
    "ouvriers": 810136,
    "retraites": 1991737,
    "autres_inactifs": 1831304,
    "ensemble": 10154355
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 456701,
     "ensemble": 472162
    },
    "18_24": {
     "scolarises": 713621,
     "ensemble": 1160049
    },
    "25_29": {
     "scolarises": 110193,
     "ensemble": 902135
    },
    "30_plus": {
     "scolarises": 115616,
     "ensemble": 7602856
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 4846,
     "dont_emploi": 4674
    },
    "artisans_commercants_chefs": {
     "actifs": 321769,
     "dont_emploi": 300337
    },
    "cadres": {
     "actifs": 2041372,
     "dont_emploi": 1951657
    },
    "prof_intermediaires": {
     "actifs": 1517351,
     "dont_emploi": 1397134
    },
    "employes": {
     "actifs": 1516065,
     "dont_emploi": 1310064
    },
    "ouvriers": {
     "actifs": 793626,
     "dont_emploi": 668786
    }
   },
   "chomeurs_15_64": 704352
  },
  "hdf": {
   "code_insee": "32",
   "region_jeu": "hdf",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-32",
   "pop15_par_groupe": {
    "agriculteurs": 23604,
    "artisans_commercants_chefs": 139907,
    "cadres": 408692,
    "prof_intermediaires": 680727,
    "employes": 771279,
    "ouvriers": 691696,
    "retraites": 1312726,
    "autres_inactifs": 874979,
    "ensemble": 4903609
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 227667,
     "ensemble": 240418
    },
    "18_24": {
     "scolarises": 254287,
     "ensemble": 524951
    },
    "25_29": {
     "scolarises": 23501,
     "ensemble": 336068
    },
    "30_plus": {
     "scolarises": 29011,
     "ensemble": 3796692
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 21728,
     "dont_emploi": 21483
    },
    "artisans_commercants_chefs": {
     "actifs": 135142,
     "dont_emploi": 126176
    },
    "cadres": {
     "actifs": 401434,
     "dont_emploi": 387198
    },
    "prof_intermediaires": {
     "actifs": 675814,
     "dont_emploi": 630639
    },
    "employes": {
     "actifs": 763667,
     "dont_emploi": 648126
    },
    "ouvriers": {
     "actifs": 686422,
     "dont_emploi": 563028
    }
   },
   "chomeurs_15_64": 379180
  },
  "ge": {
   "code_insee": "44",
   "region_jeu": "ge",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-44",
   "pop15_par_groupe": {
    "agriculteurs": 32888,
    "artisans_commercants_chefs": 147612,
    "cadres": 391936,
    "prof_intermediaires": 659263,
    "employes": 727111,
    "ouvriers": 647555,
    "retraites": 1335066,
    "autres_inactifs": 719406,
    "ensemble": 4660837
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 193060,
     "ensemble": 202985
    },
    "18_24": {
     "scolarises": 221373,
     "ensemble": 456079
    },
    "25_29": {
     "scolarises": 23873,
     "ensemble": 308746
    },
    "30_plus": {
     "scolarises": 32917,
     "ensemble": 3691548
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 30627,
     "dont_emploi": 30309
    },
    "artisans_commercants_chefs": {
     "actifs": 141244,
     "dont_emploi": 133425
    },
    "cadres": {
     "actifs": 382888,
     "dont_emploi": 369170
    },
    "prof_intermediaires": {
     "actifs": 652058,
     "dont_emploi": 614023
    },
    "employes": {
     "actifs": 718047,
     "dont_emploi": 625756
    },
    "ouvriers": {
     "actifs": 640081,
     "dont_emploi": 546698
    }
   },
   "chomeurs_15_64": 293040
  },
  "nor": {
   "code_insee": "28",
   "region_jeu": "nor",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-28",
   "pop15_par_groupe": {
    "agriculteurs": 24898,
    "artisans_commercants_chefs": 94313,
    "cadres": 210075,
    "prof_intermediaires": 380138,
    "employes": 421326,
    "ouvriers": 383187,
    "retraites": 873322,
    "autres_inactifs": 395247,
    "ensemble": 2782506
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 121445,
     "ensemble": 127484
    },
    "18_24": {
     "scolarises": 121969,
     "ensemble": 261562
    },
    "25_29": {
     "scolarises": 12387,
     "ensemble": 172434
    },
    "30_plus": {
     "scolarises": 17524,
     "ensemble": 2220830
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 23108,
     "dont_emploi": 22865
    },
    "artisans_commercants_chefs": {
     "actifs": 90326,
     "dont_emploi": 85550
    },
    "cadres": {
     "actifs": 205016,
     "dont_emploi": 197603
    },
    "prof_intermediaires": {
     "actifs": 377375,
     "dont_emploi": 354832
    },
    "employes": {
     "actifs": 416231,
     "dont_emploi": 361894
    },
    "ouvriers": {
     "actifs": 379774,
     "dont_emploi": 327421
    }
   },
   "chomeurs_15_64": 167523
  },
  "bre": {
   "code_insee": "53",
   "region_jeu": "bre",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-53",
   "pop15_par_groupe": {
    "agriculteurs": 30038,
    "artisans_commercants_chefs": 107222,
    "cadres": 263034,
    "prof_intermediaires": 406213,
    "employes": 414032,
    "ouvriers": 359073,
    "retraites": 935295,
    "autres_inactifs": 380647,
    "ensemble": 2895555
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 126688,
     "ensemble": 131212
    },
    "18_24": {
     "scolarises": 135548,
     "ensemble": 265368
    },
    "25_29": {
     "scolarises": 13504,
     "ensemble": 171535
    },
    "30_plus": {
     "scolarises": 18881,
     "ensemble": 2325980
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 28980,
     "dont_emploi": 28563
    },
    "artisans_commercants_chefs": {
     "actifs": 103375,
     "dont_emploi": 98899
    },
    "cadres": {
     "actifs": 257936,
     "dont_emploi": 247641
    },
    "prof_intermediaires": {
     "actifs": 403491,
     "dont_emploi": 378225
    },
    "employes": {
     "actifs": 409574,
     "dont_emploi": 363083
    },
    "ouvriers": {
     "actifs": 355924,
     "dont_emploi": 313455
    }
   },
   "chomeurs_15_64": 146490
  },
  "pdl": {
   "code_insee": "52",
   "region_jeu": "pdl",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-52",
   "pop15_par_groupe": {
    "agriculteurs": 32072,
    "artisans_commercants_chefs": 114410,
    "cadres": 310836,
    "prof_intermediaires": 469709,
    "employes": 469246,
    "ouvriers": 452228,
    "retraites": 978751,
    "autres_inactifs": 404646,
    "ensemble": 3231898
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 149683,
     "ensemble": 155430
    },
    "18_24": {
     "scolarises": 151446,
     "ensemble": 313106
    },
    "25_29": {
     "scolarises": 13967,
     "ensemble": 204231
    },
    "30_plus": {
     "scolarises": 19652,
     "ensemble": 2555972
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 31097,
     "dont_emploi": 30672
    },
    "artisans_commercants_chefs": {
     "actifs": 111250,
     "dont_emploi": 107034
    },
    "cadres": {
     "actifs": 305989,
     "dont_emploi": 294439
    },
    "prof_intermediaires": {
     "actifs": 466533,
     "dont_emploi": 440190
    },
    "employes": {
     "actifs": 464832,
     "dont_emploi": 414177
    },
    "ouvriers": {
     "actifs": 449089,
     "dont_emploi": 398584
    }
   },
   "chomeurs_15_64": 166933
  },
  "cvl": {
   "code_insee": "24",
   "region_jeu": "cvl",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-24",
   "pop15_par_groupe": {
    "agriculteurs": 17656,
    "artisans_commercants_chefs": 73763,
    "cadres": 179857,
    "prof_intermediaires": 300536,
    "employes": 323595,
    "ouvriers": 282735,
    "retraites": 688495,
    "autres_inactifs": 288526,
    "ensemble": 2155164
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 93984,
     "ensemble": 98783
    },
    "18_24": {
     "scolarises": 83720,
     "ensemble": 188396
    },
    "25_29": {
     "scolarises": 8323,
     "ensemble": 128815
    },
    "30_plus": {
     "scolarises": 13506,
     "ensemble": 1737227
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 16289,
     "dont_emploi": 16082
    },
    "artisans_commercants_chefs": {
     "actifs": 70592,
     "dont_emploi": 67143
    },
    "cadres": {
     "actifs": 175211,
     "dont_emploi": 168984
    },
    "prof_intermediaires": {
     "actifs": 297982,
     "dont_emploi": 279976
    },
    "employes": {
     "actifs": 319723,
     "dont_emploi": 279933
    },
    "ouvriers": {
     "actifs": 279538,
     "dont_emploi": 238155
    }
   },
   "chomeurs_15_64": 126758
  },
  "bfc": {
   "code_insee": "27",
   "region_jeu": "bfc",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-27",
   "pop15_par_groupe": {
    "agriculteurs": 26351,
    "artisans_commercants_chefs": 86103,
    "cadres": 171551,
    "prof_intermediaires": 316656,
    "employes": 340321,
    "ouvriers": 332389,
    "retraites": 763899,
    "autres_inactifs": 319046,
    "ensemble": 2356316
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 98937,
     "ensemble": 103545
    },
    "18_24": {
     "scolarises": 93517,
     "ensemble": 209249
    },
    "25_29": {
     "scolarises": 9142,
     "ensemble": 140161
    },
    "30_plus": {
     "scolarises": 14632,
     "ensemble": 1902942
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 25122,
     "dont_emploi": 24933
    },
    "artisans_commercants_chefs": {
     "actifs": 82048,
     "dont_emploi": 78190
    },
    "cadres": {
     "actifs": 166879,
     "dont_emploi": 161014
    },
    "prof_intermediaires": {
     "actifs": 313353,
     "dont_emploi": 296128
    },
    "employes": {
     "actifs": 335405,
     "dont_emploi": 294586
    },
    "ouvriers": {
     "actifs": 328752,
     "dont_emploi": 284661
    }
   },
   "chomeurs_15_64": 129718
  },
  "na": {
   "code_insee": "75",
   "region_jeu": "na",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-75",
   "pop15_par_groupe": {
    "agriculteurs": 56149,
    "artisans_commercants_chefs": 229304,
    "cadres": 447408,
    "prof_intermediaires": 707239,
    "employes": 787623,
    "ouvriers": 594507,
    "retraites": 1716474,
    "autres_inactifs": 684771,
    "ensemble": 5223476
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 206904,
     "ensemble": 216960
    },
    "18_24": {
     "scolarises": 218334,
     "ensemble": 453451
    },
    "25_29": {
     "scolarises": 23925,
     "ensemble": 300759
    },
    "30_plus": {
     "scolarises": 34702,
     "ensemble": 4251553
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 52189,
     "dont_emploi": 51679
    },
    "artisans_commercants_chefs": {
     "actifs": 218869,
     "dont_emploi": 209073
    },
    "cadres": {
     "actifs": 436171,
     "dont_emploi": 418127
    },
    "prof_intermediaires": {
     "actifs": 700517,
     "dont_emploi": 654611
    },
    "employes": {
     "actifs": 775979,
     "dont_emploi": 678314
    },
    "ouvriers": {
     "actifs": 587116,
     "dont_emploi": 504985
    }
   },
   "chomeurs_15_64": 291630
  },
  "ara": {
   "code_insee": "84",
   "region_jeu": "ara",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-84",
   "pop15_par_groupe": {
    "agriculteurs": 50269,
    "artisans_commercants_chefs": 280914,
    "cadres": 762921,
    "prof_intermediaires": 1039975,
    "employes": 998251,
    "ouvriers": 792397,
    "retraites": 1879601,
    "autres_inactifs": 986105,
    "ensemble": 6790433
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 297321,
     "ensemble": 309384
    },
    "18_24": {
     "scolarises": 344150,
     "ensemble": 667542
    },
    "25_29": {
     "scolarises": 37890,
     "ensemble": 461902
    },
    "30_plus": {
     "scolarises": 50055,
     "ensemble": 5345439
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 47441,
     "dont_emploi": 47054
    },
    "artisans_commercants_chefs": {
     "actifs": 270024,
     "dont_emploi": 258366
    },
    "cadres": {
     "actifs": 749077,
     "dont_emploi": 721496
    },
    "prof_intermediaires": {
     "actifs": 1030753,
     "dont_emploi": 968057
    },
    "employes": {
     "actifs": 984126,
     "dont_emploi": 865120
    },
    "ouvriers": {
     "actifs": 783271,
     "dont_emploi": 679473
    }
   },
   "chomeurs_15_64": 381188
  },
  "occ": {
   "code_insee": "76",
   "region_jeu": "occ",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-76",
   "pop15_par_groupe": {
    "agriculteurs": 54282,
    "artisans_commercants_chefs": 231752,
    "cadres": 507817,
    "prof_intermediaires": 715657,
    "employes": 768268,
    "ouvriers": 499160,
    "retraites": 1575202,
    "autres_inactifs": 810991,
    "ensemble": 5163128
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 207554,
     "ensemble": 218391
    },
    "18_24": {
     "scolarises": 260971,
     "ensemble": 492027
    },
    "25_29": {
     "scolarises": 30903,
     "ensemble": 321664
    },
    "30_plus": {
     "scolarises": 38933,
     "ensemble": 4128646
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 50060,
     "dont_emploi": 49326
    },
    "artisans_commercants_chefs": {
     "actifs": 221935,
     "dont_emploi": 209793
    },
    "cadres": {
     "actifs": 494511,
     "dont_emploi": 471517
    },
    "prof_intermediaires": {
     "actifs": 706895,
     "dont_emploi": 652235
    },
    "employes": {
     "actifs": 757124,
     "dont_emploi": 640223
    },
    "ouvriers": {
     "actifs": 492059,
     "dont_emploi": 403153
    }
   },
   "chomeurs_15_64": 346218
  },
  "paca": {
   "code_insee": "93",
   "region_jeu": "paca",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-93",
   "pop15_par_groupe": {
    "agriculteurs": 16564,
    "artisans_commercants_chefs": 213105,
    "cadres": 437157,
    "prof_intermediaires": 603646,
    "employes": 681273,
    "ouvriers": 396479,
    "retraites": 1310269,
    "autres_inactifs": 722345,
    "ensemble": 4380838
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 171674,
     "ensemble": 180055
    },
    "18_24": {
     "scolarises": 193639,
     "ensemble": 380973
    },
    "25_29": {
     "scolarises": 23680,
     "ensemble": 269102
    },
    "30_plus": {
     "scolarises": 33551,
     "ensemble": 3551264
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 14917,
     "dont_emploi": 14607
    },
    "artisans_commercants_chefs": {
     "actifs": 202126,
     "dont_emploi": 192391
    },
    "cadres": {
     "actifs": 422381,
     "dont_emploi": 403582
    },
    "prof_intermediaires": {
     "actifs": 593641,
     "dont_emploi": 552086
    },
    "employes": {
     "actifs": 667675,
     "dont_emploi": 575919
    },
    "ouvriers": {
     "actifs": 388940,
     "dont_emploi": 328503
    }
   },
   "chomeurs_15_64": 267657
  },
  "cor": {
   "code_insee": "94",
   "region_jeu": "cor",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-94",
   "pop15_par_groupe": {
    "agriculteurs": 2644,
    "artisans_commercants_chefs": 18445,
    "cadres": 18681,
    "prof_intermediaires": 37423,
    "employes": 52630,
    "ouvriers": 29479,
    "retraites": 90511,
    "autres_inactifs": 52073,
    "ensemble": 301885
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 10040,
     "ensemble": 10582
    },
    "18_24": {
     "scolarises": 9450,
     "ensemble": 22323
    },
    "25_29": {
     "scolarises": 776,
     "ensemble": 17764
    },
    "30_plus": {
     "scolarises": 1367,
     "ensemble": 251377
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 2364,
     "dont_emploi": 2342
    },
    "artisans_commercants_chefs": {
     "actifs": 17372,
     "dont_emploi": 16841
    },
    "cadres": {
     "actifs": 17722,
     "dont_emploi": 17086
    },
    "prof_intermediaires": {
     "actifs": 36683,
     "dont_emploi": 34811
    },
    "employes": {
     "actifs": 51621,
     "dont_emploi": 45323
    },
    "ouvriers": {
     "actifs": 28843,
     "dont_emploi": 25894
    }
   },
   "chomeurs_15_64": 14290
  },
  "gp": {
   "code_insee": "01",
   "region_jeu": "om",
   "nom": "Guadeloupe",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-01",
   "pop15_par_groupe": {
    "agriculteurs": 2328,
    "artisans_commercants_chefs": 17222,
    "cadres": 17951,
    "prof_intermediaires": 39870,
    "employes": 55873,
    "ouvriers": 30311,
    "retraites": 83867,
    "autres_inactifs": 74843,
    "ensemble": 322264
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 15265,
     "ensemble": 15985
    },
    "18_24": {
     "scolarises": 13018,
     "ensemble": 28305
    },
    "25_29": {
     "scolarises": 1079,
     "ensemble": 16914
    },
    "30_plus": {
     "scolarises": 1841,
     "ensemble": 259976
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 2076,
     "dont_emploi": 1920
    },
    "artisans_commercants_chefs": {
     "actifs": 15778,
     "dont_emploi": 14160
    },
    "cadres": {
     "actifs": 17281,
     "dont_emploi": 16426
    },
    "prof_intermediaires": {
     "actifs": 38851,
     "dont_emploi": 33980
    },
    "employes": {
     "actifs": 54114,
     "dont_emploi": 41793
    },
    "ouvriers": {
     "actifs": 29269,
     "dont_emploi": 20828
    }
   },
   "chomeurs_15_64": 40192
  },
  "mq": {
   "code_insee": "02",
   "region_jeu": "om",
   "nom": "Martinique",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-02",
   "pop15_par_groupe": {
    "agriculteurs": 1718,
    "artisans_commercants_chefs": 12564,
    "cadres": 17982,
    "prof_intermediaires": 40431,
    "employes": 54591,
    "ouvriers": 30849,
    "retraites": 84939,
    "autres_inactifs": 63708,
    "ensemble": 306781
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 12688,
     "ensemble": 13291
    },
    "18_24": {
     "scolarises": 10901,
     "ensemble": 24903
    },
    "25_29": {
     "scolarises": 981,
     "ensemble": 15734
    },
    "30_plus": {
     "scolarises": 1666,
     "ensemble": 252315
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 1523,
     "dont_emploi": 1471
    },
    "artisans_commercants_chefs": {
     "actifs": 11459,
     "dont_emploi": 10517
    },
    "cadres": {
     "actifs": 17213,
     "dont_emploi": 16503
    },
    "prof_intermediaires": {
     "actifs": 39528,
     "dont_emploi": 35575
    },
    "employes": {
     "actifs": 53039,
     "dont_emploi": 43351
    },
    "ouvriers": {
     "actifs": 29900,
     "dont_emploi": 23330
    }
   },
   "chomeurs_15_64": 30145
  },
  "gf": {
   "code_insee": "03",
   "region_jeu": "om",
   "nom": "Guyane",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-03",
   "pop15_par_groupe": {
    "agriculteurs": 1435,
    "artisans_commercants_chefs": 6071,
    "cadres": 10971,
    "prof_intermediaires": 22436,
    "employes": 29359,
    "ouvriers": 23960,
    "retraites": 16805,
    "autres_inactifs": 89402,
    "ensemble": 200438
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 15840,
     "ensemble": 18080
    },
    "18_24": {
     "scolarises": 10080,
     "ensemble": 30959
    },
    "25_29": {
     "scolarises": 1105,
     "ensemble": 18802
    },
    "30_plus": {
     "scolarises": 1829,
     "ensemble": 132075
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 1286,
     "dont_emploi": 1196
    },
    "artisans_commercants_chefs": {
     "actifs": 5727,
     "dont_emploi": 4950
    },
    "cadres": {
     "actifs": 10594,
     "dont_emploi": 10286
    },
    "prof_intermediaires": {
     "actifs": 22133,
     "dont_emploi": 20550
    },
    "employes": {
     "actifs": 28904,
     "dont_emploi": 23390
    },
    "ouvriers": {
     "actifs": 23427,
     "dont_emploi": 18885
    }
   },
   "chomeurs_15_64": 34248
  },
  "re": {
   "code_insee": "04",
   "region_jeu": "om",
   "nom": "La Réunion",
   "url": "https://www.insee.fr/fr/statistiques/2011101?geo=REG-04",
   "pop15_par_groupe": {
    "agriculteurs": 5680,
    "artisans_commercants_chefs": 26664,
    "cadres": 41740,
    "prof_intermediaires": 92013,
    "employes": 136068,
    "ouvriers": 81226,
    "retraites": 125233,
    "autres_inactifs": 191049,
    "ensemble": 699674
   },
   "scolarisation": {
    "15_17": {
     "scolarises": 39403,
     "ensemble": 42287
    },
    "18_24": {
     "scolarises": 31677,
     "ensemble": 78035
    },
    "25_29": {
     "scolarises": 2777,
     "ensemble": 48469
    },
    "30_plus": {
     "scolarises": 4718,
     "ensemble": 529176
    }
   },
   "actifs_15_64_par_groupe": {
    "agriculteurs": {
     "actifs": 5385,
     "dont_emploi": 5139
    },
    "artisans_commercants_chefs": {
     "actifs": 25049,
     "dont_emploi": 22252
    },
    "cadres": {
     "actifs": 40615,
     "dont_emploi": 38402
    },
    "prof_intermediaires": {
     "actifs": 91034,
     "dont_emploi": 80345
    },
    "employes": {
     "actifs": 133751,
     "dont_emploi": 98144
    },
    "ouvriers": {
     "actifs": 80201,
     "dont_emploi": 51759
    }
   },
   "chomeurs_15_64": 111213
  }
 }
};
const FINANCEMENT = {
 "meta": {
  "titre": "Financement des partis et des campagnes",
  "date": "2026-12-06",
  "note": "Règles et montants réels. Les voix, les parlementaires et les écarts de parité des partis fictifs sont des réglages de jeu (data.js)."
 },
 "sources": {
  "decret_aide_2026": {
   "organisme": "Légifrance",
   "titre": "Décret n° 2026-149 du 3 mars 2026 pris pour l’application des articles 8, 9 et 9-1 de la loi n° 88-227 du 11 mars 1988 (aide publique 2026, annexes I et II)",
   "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053613045",
   "date": "2026-03-04"
  },
  "loi_1988": {
   "organisme": "Légifrance",
   "titre": "Loi n° 88-227 du 11 mars 1988 relative à la transparence financière de la vie politique (articles 8, 9, 9-1 et 11-4)",
   "url": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000321646"
  },
  "bofip_dons": {
   "organisme": "BOFiP-Impôts",
   "titre": "IR — Réduction d’impôt au titre des dons et cotisations versés aux partis et aux candidats (BOI-IR-RICI-250)",
   "url": "https://bofip.impots.gouv.fr/bofip/5869-PGP"
  },
  "senat_financement": {
   "organisme": "Sénat",
   "titre": "Financement et plafonnement des dépenses électorales",
   "url": "https://www.senat.fr/reglement/pouvoirs_publics34.html"
  }
 },
 "aide_publique": {
  "annee": 2026,
  "total": {
   "valeur": 64262871.05,
   "unite": "€",
   "statut": "constate",
   "source": "decret_aide_2026"
  },
  "fraction1": {
   "valeur": 30077144.37,
   "unite": "€",
   "statut": "constate",
   "source": "decret_aide_2026"
  },
  "fraction2": {
   "valeur": 34185726.68,
   "unite": "€",
   "statut": "constate",
   "source": "decret_aide_2026"
  },
  "parlementaires_rattaches": {
   "valeur": 914,
   "unite": "parlementaires",
   "statut": "constate",
   "note": "568 députés et 346 sénateurs rattachés (annexe II)",
   "source": "decret_aide_2026"
  },
  "par_voix": {
   "valeur": 1.1554,
   "unite": "€ par voix",
   "statut": "calcul",
   "methode": "Montant de la première fraction avant modulation (montant versé + modulation parité) divisé par les voix prises en compte : 10 828 928,77 € pour 9 372 399 voix (annexe I, premier parti) ; même taux pour les autres lignes.",
   "source": "decret_aide_2026"
  },
  "par_parlementaire": {
   "valeur": 37402.33,
   "unite": "€ par parlementaire",
   "statut": "calcul",
   "methode": "Seconde fraction (34 185 726,68 €) divisée par les 914 parlementaires rattachés.",
   "source": "decret_aide_2026"
  },
  "seuil_fraction1": {
   "texte": "Avoir présenté des candidats ayant obtenu au moins 1 % des suffrages exprimés dans au moins 50 circonscriptions aux dernières législatives (règles particulières outre-mer).",
   "statut": "constate",
   "source": "loi_1988"
  },
  "modulation_parite": {
   "valeur": 150,
   "unite": "% de l’écart",
   "statut": "calcul",
   "methode": "La première fraction est diminuée d’un pourcentage égal à 150 % de l’écart entre candidats hommes et femmes rapporté au nombre total de candidats (article 9-1) ; vérifié sur l’annexe I : 7,46 % de minoration pour 4,97 % d’écart.",
   "source": "loi_1988"
  }
 },
 "dons": {
  "parti_par_an": {
   "valeur": 7500,
   "unite": "€ par personne et par an",
   "statut": "constate",
   "texte": "Dons d’une personne physique à un même parti (article 11-4 de la loi de 1988).",
   "source": "bofip_dons"
  },
  "campagne_par_election": {
   "valeur": 4600,
   "unite": "€ par personne et par élection",
   "statut": "constate",
   "texte": "Dons d’une personne physique à un ou plusieurs candidats lors des mêmes élections (article L52-8 du code électoral).",
   "source": "senat_financement"
  },
  "personnes_morales": {
   "texte": "Les personnes morales, sauf les partis, ne peuvent pas financer une campagne ni un parti.",
   "statut": "constate",
   "source": "senat_financement"
  },
  "reduction_impot": {
   "valeur": 66,
   "unite": "% du don",
   "statut": "constate",
   "texte": "Réduction d’impôt sur le revenu de 66 % ; dons et cotisations aux partis retenus dans la limite de 15 000 € par foyer fiscal.",
   "source": "bofip_dons"
  }
 }
};
const PROGRAMME = {
 "meta": {
  "version": 1,
  "date": "2026-12-07",
  "note": "Grands dossiers du programme et projets de loi. Chaque mesure est une échelle de crans. « actuel » = cran en vigueur (null si la mesure n’existe pas) ; « z » = cran de référence (soldes et effets comptés à partir de lui). sol = effet sur le solde public en Md€ par an (+ = recette ou économie). est = croissance (point de PIB), chômage (point), prix (point d’inflation), climat (Mt CO2e par an) : estimations du jeu. Statut « calcul » : dérivé de chiffrages sourcés (méthode écrite) ; statut « jeu » : estimation du jeu. pref (cran préféré par famille ou catégorie d’électeurs), w (importance) et ideal (cran préféré par parti fictif) : réglages du jeu."
 },
 "dossiers": [
  {
   "id": "retraites",
   "titre": "Retraites",
   "ic": "🧓",
   "theme": "retraites",
   "lois": [
    "ret_age",
    "ret_pens",
    "ret_fin"
   ]
  },
  {
   "id": "fiscalite",
   "titre": "Impôts et patrimoine",
   "ic": "💎",
   "theme": "fiscalite",
   "lois": [
    "fis_pat",
    "fis_rev",
    "fis_cons"
   ]
  },
  {
   "id": "travail",
   "titre": "Travail et salaires",
   "ic": "⏱️",
   "theme": "travail_social",
   "lois": [
    "trv_temps",
    "trv_sal",
    "trv_chom"
   ]
  },
  {
   "id": "energie",
   "titre": "Énergie et climat",
   "ic": "⚡",
   "theme": "ecologie_energie",
   "lois": [
    "ene_prod",
    "ene_fact",
    "ene_clim"
   ]
  },
  {
   "id": "defense",
   "titre": "Défense",
   "ic": "🛡️",
   "theme": "defense",
   "lois": [
    "def_budget",
    "def_serv",
    "def_alli"
   ]
  }
 ],
 "lois": [
  {
   "id": "ret_age",
   "dos": "retraites",
   "titre": "Âge et durée de travail",
   "mes": [
    "ret_age_legal",
    "ret_duree",
    "ret_penib"
   ]
  },
  {
   "id": "ret_pens",
   "dos": "retraites",
   "titre": "Montant des pensions",
   "mes": [
    "ret_reval",
    "ret_aspa",
    "ret_abatt"
   ]
  },
  {
   "id": "ret_fin",
   "dos": "retraites",
   "titre": "Financement et régime",
   "mes": [
    "ret_capi",
    "ret_cotis",
    "ret_regsp"
   ]
  },
  {
   "id": "fis_pat",
   "dos": "fiscalite",
   "titre": "Patrimoine",
   "mes": [
    "fis_fortune",
    "fis_plancher",
    "fis_succ"
   ]
  },
  {
   "id": "fis_rev",
   "dos": "fiscalite",
   "titre": "Revenus et capital",
   "mes": [
    "fis_tmi",
    "fis_pfu",
    "fis_niches"
   ]
  },
  {
   "id": "fis_cons",
   "dos": "fiscalite",
   "titre": "Consommation et entreprises",
   "mes": [
    "fis_tva",
    "fis_is",
    "fis_cir"
   ]
  },
  {
   "id": "trv_temps",
   "dos": "travail",
   "titre": "Temps de travail",
   "mes": [
    "trv_duree",
    "trv_feries",
    "trv_hsup"
   ]
  },
  {
   "id": "trv_sal",
   "dos": "travail",
   "titre": "Salaires",
   "mes": [
    "trv_smic",
    "trv_allege",
    "trv_hausse"
   ]
  },
  {
   "id": "trv_chom",
   "dos": "travail",
   "titre": "Chômage et solidarité",
   "mes": [
    "trv_chomage",
    "trv_rsa_age",
    "trv_rsa_act"
   ]
  },
  {
   "id": "ene_prod",
   "dos": "energie",
   "titre": "Production d’électricité",
   "mes": [
    "ene_nucleaire",
    "ene_eolien",
    "ene_solaire"
   ]
  },
  {
   "id": "ene_fact",
   "dos": "energie",
   "titre": "Factures d’énergie",
   "mes": [
    "ene_tva",
    "ene_cheque",
    "ene_tarif"
   ]
  },
  {
   "id": "ene_clim",
   "dos": "energie",
   "titre": "Climat et rénovation",
   "mes": [
    "ene_renov",
    "ene_carbone",
    "ene_thermique"
   ]
  },
  {
   "id": "def_budget",
   "dos": "defense",
   "titre": "Budget des armées",
   "mes": [
    "def_effort",
    "def_effectifs",
    "def_ukraine"
   ]
  },
  {
   "id": "def_serv",
   "dos": "defense",
   "titre": "Service national et résilience",
   "mes": [
    "def_service",
    "def_reserve",
    "def_civile"
   ]
  },
  {
   "id": "def_alli",
   "dos": "defense",
   "titre": "Alliances et industrie",
   "mes": [
    "def_otan",
    "def_europe",
    "def_export"
   ]
  }
 ],
 "mesures": [
  {
   "id": "ret_age_legal",
   "l": "Âge légal de départ à la retraite",
   "loi": "ret_age",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "58 ans",
    "59 ans",
    "60 ans",
    "61 ans",
    "62 ans",
    "62 ans et 9 mois",
    "63 ans",
    "64 ans",
    "65 ans",
    "66 ans",
    "67 ans",
    "68 ans",
    "69 ans",
    "70 ans"
   ],
   "actuel": 5,
   "z": 5,
   "sol": [
    -46.4,
    -37.4,
    -28.4,
    -19.4,
    -10.4,
    0,
    0.93,
    4.66,
    8.4,
    12.1,
    15.8,
    19.5,
    23.2,
    26.9
   ],
   "statut": "calcul",
   "methode": "62 ans et 65 ans : chiffrages sourcés des mesures « abroger la réforme de 2023 » et « reporter l’âge à 65 ans », à partir de l’âge gelé à 62 ans et 9 mois. Entre les deux : interpolation linéaire. De 65 à 70 ans : prolongement linéaire. Sous 62 ans : estimation du jeu de 9 Md€ par année.",
   "sources": [
    {
     "mes": "abroger_retraites_2023"
    },
    {
     "mes": "retraite_65_ans"
    },
    {
     "ind": "retraites_suspension_age"
    }
   ],
   "est": {
    "croissance": [
     -0.2,
     -0.16,
     -0.12,
     -0.08,
     -0.04,
     0,
     0.04,
     0.08,
     0.12,
     0.16,
     0.2,
     0.24,
     0.28,
     0.32
    ],
    "chomage": [
     -0.2,
     -0.16,
     -0.12,
     -0.08,
     -0.04,
     0,
     0.04,
     0.08,
     0.12,
     0.16,
     0.2,
     0.24,
     0.28,
     0.32
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 2,
    "ouv": 2,
    "emp": 2.5,
    "int": 4,
    "cad": 7,
    "ce": 8,
    "ind": 6,
    "jeu": 4.5,
    "ret": 5,
    "ch": 3
   },
   "w": {
    "pop": 1.5,
    "int": 1,
    "cad": 0.9,
    "ind": 0.9,
    "jeu": 0.7,
    "ret": 0.5
   },
   "ideal": {
    "rip": 2,
    "pps": 4,
    "tc": 4,
    "cap": 7,
    "soc": 8,
    "fs": 4
   }
  },
  {
   "id": "ret_duree",
   "l": "Durée de cotisation pour une retraite à taux plein",
   "loi": "ret_age",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "40 ans",
    "41 ans",
    "42 ans",
    "42 ans et demi",
    "43 ans",
    "44 ans",
    "45 ans"
   ],
   "actuel": 3,
   "z": 3,
   "sol": [
    -7.5,
    -4.5,
    -1.5,
    0,
    1.5,
    4.5,
    7.5
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 3 Md€ par an et par année de cotisation, à partir de la durée gelée à 170 trimestres par la suspension.",
   "sources": [],
   "est": {
    "croissance": [
     -0.06,
     -0.04,
     -0.02,
     0,
     0.02,
     0.04,
     0.06
    ],
    "chomage": [
     -0.06,
     -0.04,
     -0.02,
     0,
     0.02,
     0.04,
     0.06
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 1,
    "int": 2,
    "cad": 4,
    "ind": 3,
    "jeu": 3,
    "ret": 3
   },
   "w": {
    "pop": 1.1,
    "int": 0.8,
    "cad": 0.7,
    "ind": 0.7,
    "jeu": 0.7,
    "ret": 0.3
   },
   "ideal": {
    "rip": 0,
    "pps": 2,
    "tc": 2,
    "cap": 4,
    "soc": 5,
    "fs": 2
   }
  },
  {
   "id": "ret_penib",
   "l": "Départ anticipé des métiers pénibles",
   "loi": "ret_age",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "Aucun",
    "1 an avant l’âge légal",
    "2 ans avant",
    "3 ans avant",
    "4 ans avant",
    "5 ans avant"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    1.2,
    0.6,
    0,
    -0.8,
    -1.6,
    -2.4
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 0,8 Md€ par an pour chaque année de départ anticipé au-delà des deux ans permis par le compte pénibilité.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 4,
    "ouv": 4.5,
    "ag": 4,
    "int": 3,
    "cad": 1,
    "ce": 1,
    "ind": 2,
    "jeu": 3,
    "ret": 2.5
   },
   "w": {
    "pop": 1.3,
    "int": 0.7,
    "cad": 0.6,
    "ind": 0.7,
    "jeu": 0.6,
    "ret": 0.4
   },
   "ideal": {
    "rip": 5,
    "pps": 4,
    "tc": 3.5,
    "cap": 2,
    "soc": 1,
    "fs": 3
   }
  },
  {
   "id": "ret_reval",
   "l": "Revalorisation annuelle des pensions",
   "loi": "ret_pens",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "Inflation − 2 points",
    "Inflation − 1,5 point",
    "Inflation − 1 point",
    "Inflation − 0,5 point",
    "Sur l’inflation",
    "Inflation + 0,5 point",
    "Inflation + 1 point",
    "Inflation + 1,5 point",
    "Inflation + 2 points"
   ],
   "actuel": 4,
   "z": 4,
   "sol": [
    5.6,
    4.2,
    2.8,
    1.4,
    0,
    -1.4,
    -2.8,
    -4.2,
    -5.6
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu à partir du gel des pensions pendant un an (3 Md€, mesure sourcée) : environ 1,4 Md€ par demi-point de revalorisation.",
   "sources": [
    {
     "mes": "gel_pensions_un_an"
    }
   ],
   "est": {
    "croissance": [
     -0.04,
     -0.03,
     -0.02,
     -0.01,
     0,
     0.01,
     0.02,
     0.03,
     0.04
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 8,
    "pop": 5,
    "int": 4,
    "cad": 3,
    "ind": 3,
    "jeu": 3
   },
   "w": {
    "ret": 1.6,
    "pop": 0.6,
    "int": 0.4,
    "cad": 0.4,
    "ind": 0.4,
    "jeu": 0.3
   },
   "ideal": {
    "rip": 7,
    "pps": 6,
    "tc": 5,
    "cap": 3,
    "soc": 3,
    "fs": 6
   }
  },
  {
   "id": "ret_aspa",
   "l": "Minimum vieillesse (personne seule, par mois)",
   "loi": "ret_pens",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "950 €",
    "1 034 €",
    "1 100 €",
    "1 150 €",
    "1 200 €",
    "1 288 € (seuil de pauvreté)"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0.56,
    0,
    -0.44,
    -0.78,
    -1.11,
    -1.7
   ],
   "statut": "calcul",
   "methode": "1 288 € : chiffrage sourcé de la mesure « minimum vieillesse au seuil de pauvreté » (1,7 Md€). Autres crans : proportionnels à l’écart avec 1 034,28 €.",
   "sources": [
    {
     "mes": "aspa_seuil_pauvrete"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 5,
    "pop": 4,
    "ch": 4,
    "int": 2,
    "cad": 1,
    "ind": 2,
    "jeu": 2
   },
   "w": {
    "ret": 1,
    "pop": 0.7,
    "int": 0.3,
    "cad": 0.3,
    "ind": 0.3,
    "jeu": 0.3
   },
   "ideal": {
    "rip": 5,
    "pps": 5,
    "tc": 4,
    "cap": 1,
    "soc": 1,
    "fs": 3
   }
  },
  {
   "id": "ret_abatt",
   "l": "Abattement fiscal de 10 % sur les pensions",
   "loi": "ret_pens",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "Supprimé",
    "Divisé par deux",
    "Maintenu",
    "Porté à 15 %"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    4.5,
    2.25,
    0,
    -2.5
   ],
   "statut": "calcul",
   "methode": "Suppression : chiffrage sourcé (4,5 Md€). Moitié : la moitié. Abattement porté à 15 % : estimation du jeu (la moitié du coût actuel de 4,96 Md€).",
   "sources": [
    {
     "mes": "fin_abattement_retraites"
    },
    {
     "ind": "abattement_retraites_2025"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 3,
    "pop": 1.5,
    "int": 1.5,
    "cad": 1.5,
    "ind": 1.5,
    "jeu": 0.8
   },
   "w": {
    "ret": 1.2,
    "pop": 0.4,
    "int": 0.4,
    "cad": 0.4,
    "ind": 0.4,
    "jeu": 0.4
   },
   "ideal": {
    "rip": 1,
    "pps": 1,
    "tc": 1,
    "cap": 1,
    "soc": 2,
    "fs": 3
   }
  },
  {
   "id": "ret_capi",
   "l": "Part de capitalisation dans les retraites",
   "loi": "ret_fin",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "Répartition seule",
    "Répartition et épargne retraite facultative",
    "Pilier de capitalisation de 2 % du salaire",
    "Pilier de capitalisation de 5 %",
    "Pilier de capitalisation de 10 %"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    1,
    0,
    -4,
    -10,
    -20
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : supprimer les avantages de l’épargne retraite rapporte environ 1 Md€ ; un pilier obligatoire détourne une partie des cotisations du régime par répartition pendant la transition.",
   "sources": [],
   "est": {
    "croissance": [
     -0.02,
     0,
     0.02,
     0.04,
     0.06
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "cad": 3,
    "ce": 3.5,
    "ind": 3,
    "jeu": 2.5,
    "pop": 1,
    "int": 1.2,
    "ret": 1,
    "fp": 0.5
   },
   "w": {
    "cad": 0.9,
    "ind": 0.9,
    "jeu": 0.8,
    "pop": 0.8,
    "int": 0.6,
    "ret": 0.8
   },
   "ideal": {
    "rip": 0,
    "pps": 0,
    "tc": 1,
    "cap": 2,
    "soc": 3,
    "fs": 1
   }
  },
  {
   "id": "ret_cotis",
   "l": "Cotisations retraite des employeurs",
   "loi": "ret_fin",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "− 2 points",
    "− 1 point",
    "Inchangées",
    "+ 1 point",
    "+ 2 points"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    -13,
    -6.5,
    0,
    6.5,
    13
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 6,5 Md€ par point de cotisation patronale.",
   "sources": [],
   "est": {
    "croissance": [
     0.06,
     0.03,
     0,
     -0.03,
     -0.06
    ],
    "chomage": [
     -0.1,
     -0.05,
     0,
     0.05,
     0.1
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 3,
    "int": 3,
    "cad": 2,
    "ind": 0,
    "ce": 0,
    "jeu": 2,
    "ret": 3
   },
   "w": {
    "pop": 0.7,
    "int": 0.6,
    "cad": 0.6,
    "ind": 1.2,
    "jeu": 0.5,
    "ret": 0.5
   },
   "ideal": {
    "rip": 4,
    "pps": 3,
    "tc": 3,
    "cap": 2,
    "soc": 1,
    "fs": 2
   }
  },
  {
   "id": "ret_regsp",
   "l": "Régimes spéciaux de retraite",
   "loi": "ret_fin",
   "dos": "retraites",
   "theme": "retraites",
   "crans": [
    "Rétablis pour les nouveaux entrants",
    "Fermés aux nouveaux entrants",
    "Alignés sur le régime général pour tous"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -0.5,
    0,
    1
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 1,
    "int": 1,
    "fp": 0.5,
    "cad": 1.8,
    "ind": 2,
    "jeu": 1,
    "ret": 1
   },
   "w": {
    "pop": 0.5,
    "int": 0.5,
    "cad": 0.5,
    "ind": 0.6,
    "jeu": 0.4,
    "ret": 0.4
   },
   "ideal": {
    "rip": 0,
    "pps": 1,
    "tc": 1,
    "cap": 2,
    "soc": 2,
    "fs": 1
   }
  },
  {
   "id": "fis_fortune",
   "l": "Impôt sur la fortune",
   "loi": "fis_pat",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "Aucun",
    "Sur l’immobilier (IFI)",
    "ISF rétabli",
    "ISF renforcé"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -2.3,
    0,
    3.5,
    5.5
   ],
   "statut": "calcul",
   "methode": "Suppression de l’IFI et rétablissement de l’ISF : chiffrages sourcés. ISF renforcé : estimation du jeu.",
   "sources": [
    {
     "mes": "supprimer_ifi"
    },
    {
     "mes": "retablir_isf"
    }
   ],
   "est": {
    "croissance": [
     0.01,
     0,
     -0.01,
     -0.02
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "cad": 1,
    "ce": 0.5,
    "ind": 1,
    "pop": 3,
    "int": 2,
    "jeu": 2,
    "ret": 1.5
   },
   "w": {
    "cad": 1.1,
    "ind": 0.9,
    "pop": 0.6,
    "int": 0.5,
    "jeu": 0.5,
    "ret": 0.5
   },
   "ideal": {
    "rip": 3,
    "pps": 2,
    "tc": 2,
    "cap": 1,
    "soc": 0,
    "fs": 1.5
   }
  },
  {
   "id": "fis_plancher",
   "l": "Impôt plancher sur les patrimoines de plus de 100 M€",
   "loi": "fis_pat",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "Aucun",
    "1 %",
    "2 %",
    "3 %"
   ],
   "actuel": null,
   "z": 0,
   "sol": [
    0,
    5,
    10,
    13
   ],
   "statut": "calcul",
   "methode": "2 % : chiffrage sourcé (10 Md€, fourchette de 5 à 20). 1 % : la moitié. 3 % : estimation du jeu, l’exil fiscal réduisant le rendement.",
   "sources": [
    {
     "mes": "taxe_zucman"
    }
   ],
   "est": {
    "croissance": [
     0,
     -0.02,
     -0.04,
     -0.06
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 3,
    "int": 2,
    "jeu": 2,
    "cad": 1,
    "ce": 0,
    "ind": 0.5,
    "ret": 1.5
   },
   "w": {
    "pop": 0.7,
    "int": 0.5,
    "jeu": 0.5,
    "cad": 0.6,
    "ind": 0.6,
    "ret": 0.4
   },
   "ideal": {
    "rip": 3,
    "pps": 2,
    "tc": 2,
    "cap": 0,
    "soc": 0,
    "fs": 0.5
   }
  },
  {
   "id": "fis_succ",
   "l": "Abattement sur les successions en ligne directe",
   "loi": "fis_pat",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "50 000 €",
    "100 000 €",
    "150 000 €",
    "200 000 €",
    "300 000 €"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    1.5,
    0,
    -1.2,
    -2.2,
    -3.8
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu à partir du barème en vigueur (100 000 € par enfant).",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 3,
    "ind": 3,
    "cad": 3,
    "pop": 2.5,
    "int": 2.5,
    "jeu": 1
   },
   "w": {
    "ret": 1,
    "ind": 0.8,
    "cad": 0.8,
    "pop": 0.6,
    "int": 0.6,
    "jeu": 0.4
   },
   "ideal": {
    "rip": 0,
    "pps": 0,
    "tc": 0,
    "cap": 1,
    "soc": 3,
    "fs": 3
   }
  },
  {
   "id": "fis_tmi",
   "l": "Taux de la tranche supérieure de l’impôt sur le revenu",
   "loi": "fis_rev",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "40 %",
    "45 %",
    "50 %",
    "55 %",
    "60 %"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -1,
    0,
    1,
    1.8,
    2.4
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : rendement décroissant (environ 1 Md€ pour 5 points au début).",
   "sources": [],
   "est": {
    "croissance": [
     0.01,
     0,
     -0.01,
     -0.02,
     -0.03
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "cad": 0.8,
    "ce": 0.5,
    "pop": 3,
    "int": 2,
    "jeu": 2,
    "ind": 1,
    "ret": 2
   },
   "w": {
    "cad": 1.1,
    "ind": 0.6,
    "pop": 0.6,
    "int": 0.5,
    "jeu": 0.5,
    "ret": 0.4
   },
   "ideal": {
    "rip": 4,
    "pps": 3,
    "tc": 3,
    "cap": 1,
    "soc": 0,
    "fs": 1
   }
  },
  {
   "id": "fis_pfu",
   "l": "Prélèvement forfaitaire sur les revenus du capital (« flat tax »)",
   "loi": "fis_rev",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "25 %",
    "30 %",
    "31,4 %",
    "35 %",
    "Supprimé : imposition au barème"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    -5.5,
    -1.2,
    0,
    2.5,
    4
   ],
   "statut": "calcul",
   "methode": "30 % : chiffrage sourcé de l’annulation de la hausse de CSG de 2026 (1,2 Md€). Autres crans : estimation du jeu, environ 0,8 Md€ par point.",
   "sources": [
    {
     "mes": "annuler_csg_capital_2026"
    }
   ],
   "est": {
    "croissance": [
     0.02,
     0.01,
     0,
     -0.01,
     -0.02
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "cad": 1,
    "ce": 0.5,
    "ind": 1,
    "ret": 2,
    "pop": 3,
    "int": 2.5,
    "jeu": 2.5
   },
   "w": {
    "cad": 1,
    "ind": 0.7,
    "ret": 0.6,
    "pop": 0.5,
    "int": 0.5,
    "jeu": 0.4
   },
   "ideal": {
    "rip": 4,
    "pps": 3,
    "tc": 3,
    "cap": 2,
    "soc": 0,
    "fs": 1
   }
  },
  {
   "id": "fis_niches",
   "l": "Niches fiscales et sociales",
   "loi": "fis_rev",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "Élargies de 5 Md€",
    "Inchangées",
    "Rabot de 5 Md€",
    "Rabot de 10 Md€",
    "Rabot de 20 Md€"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -5,
    0,
    5,
    10,
    20
   ],
   "statut": "calcul",
   "methode": "Rabot de 5 Md€ : mesure sourcée. 10 et 20 Md€ : multiples du même rabot ; l’effet sur les ménages est une estimation du jeu.",
   "sources": [
    {
     "mes": "rabot_niches"
    }
   ],
   "est": {
    "croissance": [
     0.02,
     0,
     -0.02,
     -0.04,
     -0.06
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 2,
    "int": 2,
    "cad": 1,
    "ind": 1,
    "jeu": 2,
    "ret": 1.5
   },
   "w": {
    "pop": 0.5,
    "int": 0.5,
    "cad": 0.6,
    "ind": 0.6,
    "jeu": 0.4,
    "ret": 0.5
   },
   "ideal": {
    "rip": 3,
    "pps": 3,
    "tc": 3,
    "cap": 2,
    "soc": 1,
    "fs": 2
   }
  },
  {
   "id": "fis_tva",
   "l": "Taux normal de TVA",
   "loi": "fis_cons",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "15 %",
    "17 %",
    "19 %",
    "20 %",
    "21 %",
    "22 %",
    "23 %",
    "25 %"
   ],
   "actuel": 3,
   "z": 3,
   "sol": [
    -35,
    -21,
    -7,
    0,
    7,
    14,
    21,
    35
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 7 Md€ par point de taux normal (recettes de TVA de l’État : 100,7 Md€ en 2026, hors part affectée à la Sécurité sociale).",
   "sources": [
    {
     "ind": "recette_tva_2026"
    }
   ],
   "est": {
    "croissance": [
     0.25,
     0.15,
     0.05,
     0,
     -0.05,
     -0.1,
     -0.15,
     -0.25
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     -2,
     -1.2,
     -0.4,
     0,
     0.4,
     0.8,
     1.2,
     2
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 0,
    "ouv": 0,
    "emp": 0,
    "ret": 1,
    "int": 1,
    "jeu": 1,
    "cad": 3,
    "ind": 2
   },
   "w": {
    "pop": 1.2,
    "ret": 0.7,
    "int": 0.6,
    "jeu": 0.7,
    "cad": 0.4,
    "ind": 0.5
   },
   "ideal": {
    "rip": 1,
    "pps": 2,
    "tc": 3,
    "cap": 3,
    "soc": 3.5,
    "fs": 1
   }
  },
  {
   "id": "fis_is",
   "l": "Taux de l’impôt sur les sociétés",
   "loi": "fis_cons",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "15 %",
    "20 %",
    "25 %",
    "28 %",
    "30 %",
    "33 %",
    "35 %"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    -23,
    -11.5,
    0,
    6.9,
    11.5,
    18.4,
    23
   ],
   "statut": "calcul",
   "methode": "Règle de trois statique : recettes d’impôt sur les sociétés de 57,4 Md€ en 2026 au taux de 25 %, soit 2,3 Md€ par point, sans effet de comportement.",
   "sources": [
    {
     "ind": "recette_is_2026"
    }
   ],
   "est": {
    "croissance": [
     0.2,
     0.1,
     0,
     -0.06,
     -0.1,
     -0.16,
     -0.2
    ],
    "chomage": [
     -0.1,
     -0.05,
     0,
     0.03,
     0.05,
     0.08,
     0.1
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ind": 0.5,
    "ce": 0,
    "cad": 1.5,
    "pop": 4,
    "int": 3,
    "jeu": 3,
    "ret": 3
   },
   "w": {
    "ind": 1.2,
    "cad": 0.7,
    "pop": 0.5,
    "int": 0.5,
    "jeu": 0.4,
    "ret": 0.4
   },
   "ideal": {
    "rip": 6,
    "pps": 4,
    "tc": 4,
    "cap": 2,
    "soc": 1,
    "fs": 2
   }
  },
  {
   "id": "fis_cir",
   "l": "Crédit d’impôt recherche",
   "loi": "fis_cons",
   "dos": "fiscalite",
   "theme": "fiscalite",
   "crans": [
    "Doublé",
    "Maintenu",
    "Réduit de moitié",
    "Supprimé"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -8,
    0,
    4,
    7.5
   ],
   "statut": "calcul",
   "methode": "Moitié : chiffrage sourcé (4 Md€). Doublement et suppression : estimation du jeu, à partir de son coût de 8 Md€ en 2025.",
   "sources": [
    {
     "mes": "cir_divise_par_deux"
    },
    {
     "ind": "cir_2025"
    }
   ],
   "est": {
    "croissance": [
     0.03,
     0,
     -0.03,
     -0.06
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "cad": 1,
    "ce": 0,
    "ind": 1.5,
    "pop": 2.5,
    "int": 2,
    "jeu": 2,
    "ret": 2
   },
   "w": {
    "cad": 0.8,
    "ind": 0.8,
    "pop": 0.4,
    "int": 0.4,
    "jeu": 0.4,
    "ret": 0.3
   },
   "ideal": {
    "rip": 3,
    "pps": 2,
    "tc": 2,
    "cap": 1,
    "soc": 1,
    "fs": 1.5
   }
  },
  {
   "id": "trv_duree",
   "l": "Durée légale du travail par semaine",
   "loi": "trv_temps",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "32 heures",
    "33 heures",
    "34 heures",
    "35 heures",
    "36 heures",
    "37 heures",
    "38 heures",
    "39 heures"
   ],
   "actuel": 3,
   "z": 3,
   "sol": [
    -6.21,
    -4.14,
    -2.07,
    0,
    1,
    2,
    3,
    4
   ],
   "statut": "calcul",
   "methode": "32 heures : chiffrage sourcé (6,2 Md€), réparti par heure. Au-delà de 35 heures : estimation du jeu (moins d’heures supplémentaires exonérées).",
   "sources": [
    {
     "mes": "semaine_32h"
    }
   ],
   "est": {
    "croissance": [
     -0.21,
     -0.14,
     -0.07,
     0,
     0.07,
     0.14,
     0.21,
     0.28
    ],
    "chomage": [
     -0.12,
     -0.08,
     -0.04,
     0,
     0.04,
     0.08,
     0.12,
     0.16
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 2,
    "int": 2,
    "jeu": 1.5,
    "etu": 1,
    "cad": 3,
    "ind": 5,
    "ce": 6,
    "ret": 3
   },
   "w": {
    "pop": 1,
    "ind": 1.2,
    "cad": 0.7,
    "int": 0.8,
    "jeu": 0.8,
    "ret": 0.3
   },
   "ideal": {
    "rip": 0,
    "pps": 2,
    "tc": 0.5,
    "cap": 3,
    "soc": 4.5,
    "fs": 3
   }
  },
  {
   "id": "trv_feries",
   "l": "Jours fériés par an",
   "loi": "trv_temps",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "9 jours",
    "10 jours",
    "11 jours",
    "12 jours",
    "13 jours"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    4.2,
    2.1,
    0,
    -2.1,
    -4.2
   ],
   "statut": "calcul",
   "methode": "Supprimer deux jours fériés : chiffrage sourcé (4,2 Md€), soit 2,1 Md€ par jour.",
   "sources": [
    {
     "mes": "supprimer_deux_feries"
    }
   ],
   "est": {
    "croissance": [
     0.12,
     0.06,
     0,
     -0.06,
     -0.12
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 3,
    "int": 3,
    "jeu": 3,
    "cad": 2,
    "ind": 1,
    "ret": 2.5
   },
   "w": {
    "pop": 0.7,
    "int": 0.6,
    "jeu": 0.6,
    "cad": 0.5,
    "ind": 0.7,
    "ret": 0.3
   },
   "ideal": {
    "rip": 3,
    "pps": 2.5,
    "tc": 3,
    "cap": 1.5,
    "soc": 0.5,
    "fs": 2
   }
  },
  {
   "id": "trv_hsup",
   "l": "Heures supplémentaires",
   "loi": "trv_temps",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "Ni exonérées ni défiscalisées",
    "Défiscalisées jusqu’à 7 500 € par an",
    "Défiscalisées sans plafond, sans cotisations",
    "Sans plafond, sans cotisations ni CSG"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    4,
    0,
    -3.2,
    -8.4
   ],
   "statut": "calcul",
   "methode": "Sans plafond : chiffrage sourcé (3,2 Md€) ; sans CSG : 5,2 Md€ de plus (mesure sourcée). Supprimer l’exonération : estimation du jeu.",
   "sources": [
    {
     "mes": "heures_sup_totales"
    },
    {
     "mes": "heures_sup_csg"
    }
   ],
   "est": {
    "croissance": [
     -0.03,
     0,
     0.03,
     0.06
    ],
    "chomage": [
     -0.02,
     0,
     0.02,
     0.04
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 2.5,
    "int": 2,
    "jeu": 2,
    "cad": 1.5,
    "ind": 2,
    "ret": 1
   },
   "w": {
    "pop": 0.9,
    "int": 0.6,
    "jeu": 0.6,
    "cad": 0.5,
    "ind": 0.6,
    "ret": 0.2
   },
   "ideal": {
    "rip": 0,
    "pps": 0.5,
    "tc": 0.5,
    "cap": 1.5,
    "soc": 2.5,
    "fs": 2.5
   }
  },
  {
   "id": "trv_smic",
   "l": "SMIC net mensuel",
   "loi": "trv_sal",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "1 478 €",
    "1 500 €",
    "1 550 €",
    "1 600 €",
    "1 700 €",
    "1 800 €"
   ],
   "actuel": 0,
   "z": 0,
   "sol": [
    0,
    -3.43,
    -11.21,
    -19,
    -34.57,
    -50.15
   ],
   "statut": "calcul",
   "methode": "1 600 € : chiffrage sourcé (19 Md€ par an). Autres crans : proportionnels à la hausse depuis 1 478 € (SMIC net de juin 2026).",
   "sources": [
    {
     "mes": "smic_1600_net"
    },
    {
     "ind": "smic_mensuel_net"
    }
   ],
   "est": {
    "croissance": [
     0,
     -0.01,
     -0.03,
     -0.05,
     -0.09,
     -0.13
    ],
    "chomage": [
     0,
     0.04,
     0.14,
     0.24,
     0.44,
     0.64
    ],
    "prix": [
     0,
     0.04,
     0.14,
     0.24,
     0.44,
     0.64
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 4,
    "ouv": 4,
    "emp": 4,
    "jeu": 3,
    "ch": 3,
    "int": 2,
    "cad": 1,
    "ind": 0,
    "ce": 0,
    "ret": 1
   },
   "w": {
    "pop": 1.5,
    "jeu": 0.8,
    "int": 0.6,
    "cad": 0.4,
    "ind": 1.2,
    "ret": 0.3
   },
   "ideal": {
    "rip": 4,
    "pps": 3,
    "tc": 3,
    "cap": 0.5,
    "soc": 0,
    "fs": 1
   }
  },
  {
   "id": "trv_allege",
   "l": "Allègements de cotisations sur les bas salaires",
   "loi": "trv_sal",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "Réduits de 20 Md€",
    "Réduits de 10 Md€",
    "Réduits de 5 Md€",
    "Inchangés",
    "Élargis de 5 Md€",
    "Élargis de 10 Md€"
   ],
   "actuel": 3,
   "z": 3,
   "sol": [
    20,
    10,
    5,
    0,
    -5,
    -10
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : montant brut, sans effet de comportement.",
   "sources": [],
   "est": {
    "croissance": [
     -0.06,
     -0.04,
     -0.02,
     0,
     0.02,
     0.04
    ],
    "chomage": [
     0.18,
     0.12,
     0.06,
     0,
     -0.06,
     -0.12
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ind": 5,
    "ce": 5,
    "cad": 3.5,
    "pop": 2,
    "int": 2,
    "jeu": 3,
    "ret": 2.5
   },
   "w": {
    "ind": 1.2,
    "cad": 0.6,
    "pop": 0.6,
    "int": 0.5,
    "jeu": 0.5,
    "ret": 0.3
   },
   "ideal": {
    "rip": 0,
    "pps": 1,
    "tc": 1.5,
    "cap": 3.5,
    "soc": 4.5,
    "fs": 3
   }
  },
  {
   "id": "trv_hausse",
   "l": "Hausses de salaire exonérées de cotisations patronales",
   "loi": "trv_sal",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "Aucune exonération",
    "Hausses jusqu’à 5 %",
    "Hausses jusqu’à 10 %"
   ],
   "actuel": null,
   "z": 0,
   "sol": [
    0,
    -5.25,
    -10.5
   ],
   "statut": "calcul",
   "methode": "10 % : chiffrage sourcé (10,5 Md€). 5 % : la moitié.",
   "sources": [
    {
     "mes": "exonerer_hausses_salaires"
    }
   ],
   "est": {
    "croissance": [
     0,
     0.03,
     0.06
    ],
    "chomage": [
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 2,
    "int": 2,
    "jeu": 2,
    "cad": 1.5,
    "ind": 1.5,
    "ret": 0
   },
   "w": {
    "pop": 0.8,
    "int": 0.6,
    "jeu": 0.6,
    "cad": 0.5,
    "ind": 0.6,
    "ret": 0.2
   },
   "ideal": {
    "rip": 0.5,
    "pps": 1,
    "tc": 1,
    "cap": 1,
    "soc": 1.5,
    "fs": 2
   }
  },
  {
   "id": "trv_chomage",
   "l": "Durée maximale d’indemnisation du chômage (moins de 55 ans)",
   "loi": "trv_chom",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "9 mois",
    "12 mois",
    "15 mois",
    "18 mois",
    "24 mois",
    "30 mois",
    "36 mois"
   ],
   "actuel": 3,
   "z": 3,
   "sol": [
    3.6,
    2.4,
    1.2,
    0,
    -1.8,
    -3.6,
    -5.4
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 1,2 Md€ par trimestre d’indemnisation en moins (le durcissement sourcé des règles rapporte 3,6 Md€).",
   "sources": [
    {
     "mes": "durcir_assurance_chomage"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     -0.18,
     -0.12,
     -0.06,
     0,
     0.12,
     0.24,
     0.36
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 4,
    "jeu": 4,
    "ch": 6,
    "int": 3,
    "cad": 2.5,
    "ind": 1,
    "ret": 2
   },
   "w": {
    "pop": 1.1,
    "jeu": 0.8,
    "int": 0.6,
    "cad": 0.5,
    "ind": 0.6,
    "ret": 0.3
   },
   "ideal": {
    "rip": 6,
    "pps": 4.5,
    "tc": 4,
    "cap": 2.5,
    "soc": 1,
    "fs": 3
   }
  },
  {
   "id": "trv_rsa_age",
   "l": "Âge d’ouverture du RSA",
   "loi": "trv_chom",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "18 ans",
    "21 ans",
    "25 ans"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    -10,
    -5,
    0
   ],
   "statut": "calcul",
   "methode": "18 ans : chiffrage sourcé (10 Md€). 21 ans : la moitié.",
   "sources": [
    {
     "mes": "rsa_des_18_ans"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0
    ]
   },
   "pref": {
    "jeu": 0,
    "etu": 0,
    "pop": 1,
    "ch": 0.5,
    "int": 1.5,
    "cad": 2,
    "ind": 2,
    "ret": 2
   },
   "w": {
    "jeu": 1.2,
    "pop": 0.5,
    "int": 0.4,
    "cad": 0.4,
    "ind": 0.5,
    "ret": 0.3
   },
   "ideal": {
    "rip": 0,
    "pps": 0.5,
    "tc": 0.5,
    "cap": 2,
    "soc": 2,
    "fs": 2
   }
  },
  {
   "id": "trv_rsa_act",
   "l": "Activité exigée des allocataires du RSA",
   "loi": "trv_chom",
   "dos": "travail",
   "theme": "travail_social",
   "crans": [
    "Aucune",
    "15 heures par semaine",
    "20 heures",
    "35 heures"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -0.3,
    0,
    0.4,
    0.6
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0.03,
     0,
     -0.03,
     -0.06
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 1.5,
    "ch": 0,
    "int": 1.5,
    "cad": 2,
    "ind": 2.5,
    "ret": 2,
    "jeu": 1
   },
   "w": {
    "pop": 0.6,
    "int": 0.5,
    "cad": 0.5,
    "ind": 0.6,
    "ret": 0.5,
    "jeu": 0.5
   },
   "ideal": {
    "rip": 0,
    "pps": 0.5,
    "tc": 0.5,
    "cap": 1.5,
    "soc": 2.5,
    "fs": 2.5
   }
  },
  {
   "id": "ene_nucleaire",
   "l": "Nouveaux réacteurs nucléaires",
   "loi": "ene_prod",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "Sortie progressive du nucléaire",
    "Aucun nouveau réacteur",
    "6 EPR2",
    "14 EPR2",
    "20 nouveaux réacteurs"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    3,
    7.3,
    0,
    -9.7,
    -17
   ],
   "statut": "calcul",
   "methode": "Devis de 72,8 Md€ (euros 2020) pour six EPR2, étalé sur 10 ans : 1,2 Md€ par an et par réacteur. Sortie du nucléaire : estimation du jeu (moyens de remplacement).",
   "sources": [
    {
     "mes": "epr2_six"
    },
    {
     "ind": "epr2_devis"
    }
   ],
   "est": {
    "croissance": [
     -0.04,
     -0.02,
     0,
     0.02,
     0.04
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     8,
     1,
     0,
     -1,
     -2
    ]
   },
   "pref": {
    "jeu": 1.5,
    "pop": 2.5,
    "int": 2,
    "cad": 2.5,
    "ind": 2.5,
    "ret": 3
   },
   "w": {
    "jeu": 0.6,
    "pop": 0.5,
    "int": 0.5,
    "cad": 0.6,
    "ind": 0.5,
    "ret": 0.6
   },
   "ideal": {
    "rip": 0.5,
    "pps": 1.5,
    "tc": 0,
    "cap": 3,
    "soc": 3.5,
    "fs": 4
   }
  },
  {
   "id": "ene_eolien",
   "l": "Éolien terrestre",
   "loi": "ene_prod",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "Démantèlement progressif",
    "Moratoire",
    "Rythme ralenti",
    "Rythme actuel",
    "Rythme accéléré",
    "Rythme doublé"
   ],
   "actuel": 3,
   "z": 3,
   "sol": [
    -1,
    0,
    0,
    0,
    -0.3,
    -0.6
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     3,
     2,
     1,
     0,
     -1,
     -2
    ]
   },
   "pref": {
    "jeu": 4,
    "pop": 2.5,
    "int": 3.5,
    "cad": 3.5,
    "ind": 2,
    "ag": 1.5,
    "ret": 2
   },
   "w": {
    "jeu": 0.7,
    "pop": 0.5,
    "int": 0.5,
    "cad": 0.5,
    "ind": 0.6,
    "ret": 0.6
   },
   "ideal": {
    "rip": 4,
    "pps": 4,
    "tc": 5,
    "cap": 3,
    "soc": 1.5,
    "fs": 0.5
   }
  },
  {
   "id": "ene_solaire",
   "l": "Objectif de capacité solaire en 2035",
   "loi": "ene_prod",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "50 GW",
    "65 GW",
    "75 GW",
    "100 GW",
    "130 GW"
   ],
   "actuel": null,
   "z": 1,
   "sol": [
    0.3,
    0,
    -0.3,
    -0.6,
    -0.9
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0.5,
     0,
     -0.5,
     -1,
     -1.5
    ]
   },
   "pref": {
    "jeu": 4,
    "pop": 2,
    "int": 3,
    "cad": 3,
    "ind": 2,
    "ag": 3,
    "ret": 2
   },
   "w": {
    "jeu": 0.6,
    "pop": 0.3,
    "int": 0.4,
    "cad": 0.4,
    "ind": 0.4,
    "ret": 0.3
   },
   "ideal": {
    "rip": 3.5,
    "pps": 3,
    "tc": 4,
    "cap": 2,
    "soc": 1,
    "fs": 1
   }
  },
  {
   "id": "ene_tva",
   "l": "TVA sur l’énergie (carburants, électricité, gaz)",
   "loi": "ene_fact",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "5,5 %",
    "10 %",
    "20 %"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    -11.3,
    -7.4,
    0
   ],
   "statut": "calcul",
   "methode": "5,5 % : chiffrage sourcé (11,3 Md€). 10 % : interpolation linéaire.",
   "sources": [
    {
     "mes": "tva_energie_5_5"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0
    ],
    "prix": [
     -0.9,
     -0.6,
     0
    ],
    "climat": [
     2,
     1.3,
     0
    ]
   },
   "pref": {
    "pop": 0,
    "ret": 0.5,
    "int": 1,
    "cad": 2,
    "ind": 0.5,
    "ag": 0,
    "jeu": 1
   },
   "w": {
    "pop": 1.4,
    "ret": 0.8,
    "int": 0.7,
    "cad": 0.4,
    "ind": 0.8,
    "jeu": 0.6
   },
   "ideal": {
    "rip": 0,
    "pps": 1,
    "tc": 2,
    "cap": 2,
    "soc": 1.5,
    "fs": 0
   }
  },
  {
   "id": "ene_cheque",
   "l": "Chèque énergie (montant moyen par an)",
   "loi": "ene_fact",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "Supprimé",
    "153 €",
    "230 €",
    "306 €",
    "460 €"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0.7,
    0,
    -0.3,
    -0.6,
    -1.2
   ],
   "statut": "calcul",
   "methode": "Doublement : chiffrage sourcé (0,6 Md€) ; autres crans proportionnels au montant moyen de 153 € en 2026. Suppression : estimation du jeu.",
   "sources": [
    {
     "mes": "cheque_energie_double"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 3.5,
    "ret": 3,
    "ch": 4,
    "int": 2,
    "cad": 1,
    "ind": 1.5,
    "jeu": 2.5
   },
   "w": {
    "pop": 0.6,
    "ret": 0.5,
    "int": 0.3,
    "cad": 0.3,
    "ind": 0.3,
    "jeu": 0.4
   },
   "ideal": {
    "rip": 4,
    "pps": 3,
    "tc": 3,
    "cap": 1,
    "soc": 1,
    "fs": 2.5
   }
  },
  {
   "id": "ene_tarif",
   "l": "Tarif réglementé de l’électricité",
   "loi": "ene_fact",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "Supprimé : prix de marché",
    "Maintenu",
    "Bloqué pendant deux ans",
    "Baissé de 10 %"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0,
    0,
    -3,
    -6
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu (compensation versée aux fournisseurs).",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0.2,
     0,
     -0.3,
     -0.6
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 3,
    "ret": 3,
    "int": 2,
    "cad": 1,
    "ind": 2,
    "jeu": 2
   },
   "w": {
    "pop": 0.8,
    "ret": 0.7,
    "int": 0.5,
    "cad": 0.4,
    "ind": 0.5,
    "jeu": 0.4
   },
   "ideal": {
    "rip": 3,
    "pps": 2,
    "tc": 1.5,
    "cap": 1,
    "soc": 1,
    "fs": 3
   }
  },
  {
   "id": "ene_renov",
   "l": "Budget de MaPrimeRénov’",
   "loi": "ene_clim",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "1,8 Md€",
    "3,6 Md€",
    "5,4 Md€",
    "7,2 Md€"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    1.8,
    0,
    -1.8,
    -3.6
   ],
   "statut": "calcul",
   "methode": "Doublement : chiffrage sourcé (3,6 Md€) ; autres crans par tranche de 1,8 Md€.",
   "sources": [
    {
     "mes": "maprimerenov_doubler"
    },
    {
     "ind": "maprimerenov_2026"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0.03,
     0,
     -0.03,
     -0.06
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0.6,
     0,
     -0.6,
     -1.2
    ]
   },
   "pref": {
    "pop": 2,
    "int": 2.5,
    "cad": 2,
    "ind": 2.5,
    "ac": 3,
    "ret": 2,
    "jeu": 2.5
   },
   "w": {
    "pop": 0.4,
    "int": 0.5,
    "cad": 0.4,
    "ind": 0.6,
    "ret": 0.4,
    "jeu": 0.5
   },
   "ideal": {
    "rip": 3,
    "pps": 3,
    "tc": 3,
    "cap": 1.5,
    "soc": 1,
    "fs": 1
   }
  },
  {
   "id": "ene_carbone",
   "l": "Taxe carbone (par tonne de CO2)",
   "loi": "ene_clim",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "0 €",
    "44,6 €",
    "65 €",
    "100 €",
    "150 €"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    -8.9,
    0,
    4.1,
    11.2,
    21.4
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 0,2 Md€ par euro et par tonne, sans effet de comportement (taux gelé à 44,6 € depuis 2018).",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     -0.5,
     0,
     0.2,
     0.6,
     1.1
    ],
    "climat": [
     3,
     0,
     -2,
     -5,
     -9
    ]
   },
   "pref": {
    "pop": 0.5,
    "ret": 1,
    "int": 1.5,
    "cad": 2,
    "ind": 0.5,
    "ag": 0,
    "jeu": 2.5
   },
   "w": {
    "pop": 1.2,
    "ret": 0.6,
    "int": 0.6,
    "cad": 0.5,
    "ind": 0.9,
    "jeu": 0.6
   },
   "ideal": {
    "rip": 1,
    "pps": 1.5,
    "tc": 3.5,
    "cap": 1.5,
    "soc": 0.5,
    "fs": 0
   }
  },
  {
   "id": "ene_thermique",
   "l": "Fin de la vente des voitures neuves thermiques",
   "loi": "ene_clim",
   "dos": "energie",
   "theme": "ecologie_energie",
   "crans": [
    "Jamais",
    "2040",
    "2035",
    "2030"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    0,
    0,
    0,
    0
   ],
   "statut": "jeu",
   "methode": "Sans effet budgétaire direct ; effet sur le climat : estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     3,
     1.5,
     0,
     -2
    ]
   },
   "pref": {
    "jeu": 2.5,
    "pop": 1,
    "int": 1.5,
    "cad": 2,
    "ind": 1,
    "ret": 1
   },
   "w": {
    "jeu": 0.5,
    "pop": 0.6,
    "int": 0.4,
    "cad": 0.4,
    "ind": 0.5,
    "ret": 0.4
   },
   "ideal": {
    "rip": 2.5,
    "pps": 2.5,
    "tc": 3,
    "cap": 2,
    "soc": 0.5,
    "fs": 0
   }
  },
  {
   "id": "def_effort",
   "l": "Effort de défense en 2030 (part du PIB)",
   "loi": "def_budget",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "1,5 %",
    "2 %",
    "2,5 %",
    "3 %",
    "3,5 %",
    "4 %",
    "5 %"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    15,
    0,
    -12,
    -24,
    -45,
    -60,
    -90
   ],
   "statut": "calcul",
   "methode": "3 % et 3,5 % : chiffrages sourcés (24 et 45 Md€ par an). Autres crans : 1 point de PIB ≈ 30 Md€ (PIB 2025 de 2 991 Md€). 2 % = niveau de 2025.",
   "sources": [
    {
     "mes": "defense_3"
    },
    {
     "mes": "defense_3_5"
    },
    {
     "ind": "defense_effort_2025"
    }
   ],
   "est": {
    "croissance": [
     -0.03,
     0,
     0.03,
     0.06,
     0.09,
     0.12,
     0.15
    ],
    "chomage": [
     0.02,
     0,
     -0.02,
     -0.04,
     -0.06,
     -0.08,
     -0.1
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 4,
    "cad": 4,
    "pop": 2.5,
    "int": 3,
    "ind": 3,
    "jeu": 2
   },
   "w": {
    "ret": 0.8,
    "cad": 0.6,
    "pop": 0.5,
    "int": 0.5,
    "ind": 0.5,
    "jeu": 0.4
   },
   "ideal": {
    "rip": 1,
    "pps": 3,
    "tc": 2,
    "cap": 4.5,
    "soc": 5,
    "fs": 4
   }
  },
  {
   "id": "def_effectifs",
   "l": "Effectifs militaires d’active",
   "loi": "def_budget",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "10 000 de moins",
    "Stables",
    "10 000 de plus",
    "25 000 de plus",
    "50 000 de plus"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0.6,
    0,
    -0.7,
    -1.75,
    -3.5
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : environ 70 000 € par an et par militaire.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0.02,
     0,
     -0.02,
     -0.04,
     -0.06
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 3,
    "cad": 2.5,
    "pop": 2,
    "int": 2,
    "ind": 2,
    "jeu": 1.5
   },
   "w": {
    "ret": 0.5,
    "cad": 0.4,
    "pop": 0.4,
    "int": 0.4,
    "ind": 0.4,
    "jeu": 0.3
   },
   "ideal": {
    "rip": 1,
    "pps": 2,
    "tc": 1.5,
    "cap": 2.5,
    "soc": 3,
    "fs": 3.5
   }
  },
  {
   "id": "def_ukraine",
   "l": "Aide militaire à l’Ukraine",
   "loi": "def_budget",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Arrêtée",
    "Réduite de moitié",
    "Maintenue",
    "Doublée"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    2,
    1,
    0,
    -2
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 2.5,
    "cad": 2.5,
    "int": 2,
    "pop": 1.5,
    "ind": 1.5,
    "jeu": 2
   },
   "w": {
    "ret": 0.5,
    "cad": 0.5,
    "int": 0.4,
    "pop": 0.4,
    "ind": 0.3,
    "jeu": 0.3
   },
   "ideal": {
    "rip": 0.5,
    "pps": 2.5,
    "tc": 2.5,
    "cap": 2.5,
    "soc": 2.5,
    "fs": 1
   }
  },
  {
   "id": "def_service",
   "l": "Service national",
   "loi": "def_serv",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Aucun",
    "Service volontaire",
    "SNU généralisé (un mois)",
    "Service militaire obligatoire de 3 mois",
    "Service militaire obligatoire de 6 mois",
    "Service militaire obligatoire de 12 mois"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0.1,
    0,
    -4.25,
    -6,
    -10,
    -15
   ],
   "statut": "calcul",
   "methode": "SNU généralisé et service militaire obligatoire : chiffrages sourcés (4,25 et 15 Md€, ce dernier pris pour 12 mois). 3 et 6 mois : estimation du jeu.",
   "sources": [
    {
     "mes": "snu_generalise"
    },
    {
     "mes": "service_militaire"
    }
   ],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "jeu": 0,
    "etu": 0,
    "pop": 2.5,
    "int": 2,
    "cad": 2,
    "ind": 2.5,
    "ret": 3.5
   },
   "w": {
    "jeu": 1.4,
    "pop": 0.5,
    "int": 0.4,
    "cad": 0.4,
    "ind": 0.5,
    "ret": 0.9
   },
   "ideal": {
    "rip": 1,
    "pps": 1.5,
    "tc": 1,
    "cap": 2,
    "soc": 3,
    "fs": 4
   }
  },
  {
   "id": "def_reserve",
   "l": "Objectif de réservistes opérationnels",
   "loi": "def_serv",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Réduit de moitié",
    "Objectif de la loi de programmation",
    "Doublé",
    "Triplé"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0.3,
    0,
    -0.5,
    -1
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 2,
    "cad": 2,
    "pop": 1.5,
    "int": 1.5,
    "ind": 1.5,
    "jeu": 1
   },
   "w": {
    "ret": 0.4,
    "cad": 0.3,
    "pop": 0.3,
    "int": 0.3,
    "ind": 0.3,
    "jeu": 0.3
   },
   "ideal": {
    "rip": 1,
    "pps": 1,
    "tc": 1,
    "cap": 1.5,
    "soc": 2,
    "fs": 2.5
   }
  },
  {
   "id": "def_civile",
   "l": "Préparation de la population aux crises",
   "loi": "def_serv",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Aucune",
    "Guide de résilience",
    "Plan national (exercices, stocks)",
    "Plan renforcé (abris, réserves)"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0,
    0,
    -0.5,
    -1.5
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "ret": 2,
    "cad": 2,
    "pop": 1.5,
    "int": 2,
    "ind": 1.5,
    "jeu": 1.5
   },
   "w": {
    "ret": 0.3,
    "cad": 0.3,
    "pop": 0.2,
    "int": 0.3,
    "ind": 0.2,
    "jeu": 0.2
   },
   "ideal": {
    "rip": 1,
    "pps": 2,
    "tc": 2,
    "cap": 2,
    "soc": 2,
    "fs": 2
   }
  },
  {
   "id": "def_otan",
   "l": "Place de la France dans l’OTAN",
   "loi": "def_alli",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Sortie de l’OTAN",
    "Sortie du commandement intégré",
    "Membre du commandement intégré"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    1,
    0.3,
    0
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 1.5,
    "jeu": 1.5,
    "int": 1.8,
    "cad": 2,
    "ind": 1.5,
    "ret": 1.8
   },
   "w": {
    "pop": 0.4,
    "jeu": 0.4,
    "int": 0.3,
    "cad": 0.4,
    "ind": 0.3,
    "ret": 0.4
   },
   "ideal": {
    "rip": 0,
    "pps": 2,
    "tc": 1.5,
    "cap": 2,
    "soc": 2,
    "fs": 1
   }
  },
  {
   "id": "def_europe",
   "l": "Défense européenne",
   "loi": "def_alli",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Coopération limitée",
    "Coopération renforcée",
    "Emprunt européen pour la défense",
    "Armée européenne"
   ],
   "actuel": 1,
   "z": 1,
   "sol": [
    0,
    0,
    1,
    2
   ],
   "statut": "jeu",
   "methode": "Estimation du jeu : un emprunt commun allège une partie de la dépense nationale.",
   "sources": [],
   "est": {
    "croissance": [
     0,
     0,
     0,
     0
    ],
    "chomage": [
     0,
     0,
     0,
     0
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "cad": 2.5,
    "int": 2,
    "pop": 1,
    "ind": 1,
    "jeu": 2,
    "ret": 1.5
   },
   "w": {
    "cad": 0.5,
    "int": 0.4,
    "pop": 0.4,
    "ind": 0.3,
    "jeu": 0.4,
    "ret": 0.3
   },
   "ideal": {
    "rip": 0.5,
    "pps": 2,
    "tc": 2.5,
    "cap": 2.5,
    "soc": 1,
    "fs": 0
   }
  },
  {
   "id": "def_export",
   "l": "Exportations d’armes",
   "loi": "def_alli",
   "dos": "defense",
   "theme": "defense",
   "crans": [
    "Suspendues hors d’Europe",
    "Contrôle parlementaire renforcé",
    "Règles actuelles",
    "Facilitées"
   ],
   "actuel": 2,
   "z": 2,
   "sol": [
    0,
    0,
    0,
    0
   ],
   "statut": "jeu",
   "methode": "Sans effet budgétaire direct ; croissance et emploi : estimation du jeu.",
   "sources": [],
   "est": {
    "croissance": [
     -0.05,
     -0.01,
     0,
     0.02
    ],
    "chomage": [
     0.05,
     0.01,
     0,
     -0.01
    ],
    "prix": [
     0,
     0,
     0,
     0
    ],
    "climat": [
     0,
     0,
     0,
     0
    ]
   },
   "pref": {
    "pop": 2,
    "int": 2,
    "cad": 2,
    "ind": 2,
    "jeu": 1.5,
    "ret": 2
   },
   "w": {
    "pop": 0.3,
    "int": 0.3,
    "cad": 0.3,
    "ind": 0.3,
    "jeu": 0.3,
    "ret": 0.3
   },
   "ideal": {
    "rip": 0.5,
    "pps": 1.5,
    "tc": 0.5,
    "cap": 2.5,
    "soc": 3,
    "fs": 2.5
   }
  }
 ]
};
