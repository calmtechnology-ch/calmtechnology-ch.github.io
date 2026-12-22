---
title: "Créer un assistant vocal sur le M5Stack CoreS3 avec VoiceKit Studio"
description: "Configurez un assistant vocal Gemini ou OpenAI depuis votre navigateur, puis utilisez le M5Stack CoreS3 sans ordinateur. Retour sur mes essais avec Oscar."
date: 2026-12-22
lang: "fr"
translationId: "voicekit-studio-cores3"
category: "VoiceKit"
tags: ["voicekit", "cores3", "esp32-s3", "m5stack", "gemini", "openai"]
image: "/images/articles/voicekit-studio.webp"
imageAlt: "VoiceKit Studio et l’assistant Oscar sur un M5Stack CoreS3, devant un ordinateur portable."
draft: false
---

Pour savoir si Oscar pouvait se passer de mon ordinateur, j’ai attendu que mon assistant se mette en veille, puis j’ai fermé l’onglet du navigateur. J’ai laissé le CoreS3 alimenté par USB, attendu une trentaine de secondes, puis touché **Parler** sur son écran.

« Quelle est la capitale du Japon ? »

Oscar m’a répondu « Tokyo ». Puis l’écran est revenu à **Prêt**. L’ordinateur ne servait plus qu’à alimenter le CoreS3.

C’est ce que je voulais pouvoir faire avec **VoiceKit Studio**. On prépare son assistant dans le navigateur, puis on peut fermer la page et utiliser l’appareil seul.

[Ouvrir VoiceKit Studio dans le navigateur](https://calmtechnology-ch.github.io/VoiceKit-Studio-Web/)

> **Version disponible en ligne le 22 décembre 2026** — VoiceKit Studio v0.7.3.2, firmware CoreS3 v0.5.6 et bibliothèque VoiceKit v0.6.7.2. Les mesures ci-dessous concernent cette version.

## De la bibliothèque à la première conversation

Quand j’ai créé [VoiceKit](https://github.com/calmtechnology-ch/VoiceKit), je cherchais à simplifier le travail de programmation nécessaire pour faire dialoguer un ESP32 avec un service d’intelligence artificielle. Mais pour quelqu’un qui voulait simplement entendre son CoreS3 lui répondre, il restait encore à installer un environnement de développement, préparer un projet et le compiler.

Avec Studio, on peut aller jusqu’à la première conversation sans écrire une ligne de code. Le CoreS3 réunit déjà les microphones, le haut-parleur et l’écran tactile. Côté ordinateur, il suffit d’ouvrir Studio dans Chrome ou Edge et de brancher le CoreS3 avec un câble USB‑C qui transmet les données.

Le navigateur permet d’installer le logiciel du CoreS3 si nécessaire, puis de configurer le Wi-Fi 2,4 GHz et de saisir une clé API Google Gemini ou OpenAI. Dans **Mon assistant**, on choisit son nom, sa voix, sa langue et la manière dont il doit répondre. Pour changer de service, il suffit de cliquer sur le nom du fournisseur dans la phrase **« Il utilise »**.

Un premier appui sur **Parler** ouvre le microphone. Quand l’écran indique **Écoute**, on pose sa question. Un deuxième appui la valide. On peut aussi interrompre la réponse avec **STOP**.

[![Configurer le CoreS3 par USB, choisir le Wi-Fi et le service IA, puis parler à Oscar](/images/articles/voicekit-studio-setup-fr.svg)](/images/articles/voicekit-studio-setup-fr.svg)

[Agrandir le guide de configuration](/images/articles/voicekit-studio-setup-fr.svg)

## Que fait Oscar quand je ne lui parle plus ?

Pendant les essais, j’ai découvert qu’il fallait aussi tester ce qui se passe entre deux conversations. Après deux minutes de silence, Gemini Live fermait la session. Studio affichait parfois « Gemini indisponible » et le CoreS3 tentait de se reconnecter. Sur mon bureau, les deux écrans se mettaient à clignoter alors que je n’avais rien demandé.

Dans la version Web testée, le CoreS3 reconnaît une fermeture pour inactivité lorsqu’aucune conversation n’est en cours. Il conserve le Wi-Fi et laisse la session Gemini en veille. Dans Studio, on peut le vérifier sous **Mon CoreS3 → Diagnostic**. Sur l’appareil, le bouton **Parler** reste disponible.

Pendant mon essai, Oscar est resté en veille pendant **10 minutes et 50 secondes** sans qu’aucune reconnexion soit enregistrée. Au réveil, j’ai mesuré un délai de **deux à cinq secondes** entre l’appui sur le bouton et le début de l’écoute. Il suffit d’attendre l’indication **Écoute** avant de parler.

C’est un compromis que je trouve intéressant pour un objet qui reste sur mon bureau toute la journée. J’accepte volontiers d’attendre quelques secondes au réveil si l’appareil sait rester tranquille le reste du temps.

## Cinq expériences à essayer sur le même appareil

Pour découvrir comment fonctionne une interface vocale, je conseille de commencer par deux expériences dans l’onglet **Applications**. Avec **Faire parler le CoreS3**, on écrit une phrase et on écoute le résultat. Avec **Afficher ce que je dis**, on fait le chemin inverse et on voit ses paroles apparaître à l’écran.

On peut ensuite essayer l’assistant personnel, régler le volume par commande vocale ou jouer à un quiz tactile. Le quiz peut même fonctionner hors ligne, sans synthèse vocale.

[![Du micro au haut-parleur, le trajet de la voix et les cinq applications du CoreS3](/images/articles/voicekit-studio-guide-fr.svg)](/images/articles/voicekit-studio-guide-fr.svg)

[Agrandir le schéma des cinq applications](/images/articles/voicekit-studio-guide-fr.svg)

Pour aller plus loin, **Voir le code** permet d’examiner le C++ généré et de télécharger le projet PlatformIO correspondant. On peut ainsi partir d’une expérience que l’on vient d’essayer sur le matériel pour développer sa propre application.

## Ce qui reste sur le CoreS3

Le mot de passe Wi-Fi et la clé API passent du navigateur au CoreS3 par USB. Ils sont enregistrés sur l’appareil et restent exclus des projets exportés.

Pour converser avec Gemini ou OpenAI, le CoreS3 doit être alimenté et connecté à Internet. L’audio est traité par le service choisi, dont l’utilisation peut entraîner des frais selon votre compte. Vous pouvez fermer Studio et éloigner le CoreS3 de l’ordinateur dès qu’il dispose de sa propre alimentation.

J’ai essayé Gemini et OpenAI sur mon M5Stack CoreS3, d’abord en local, puis depuis la page publique.

## Ce qui change dans la v0.7.5.1 en développement

Imaginons que je veuille garder Oscar pour mes conversations en français et créer un deuxième profil pour pratiquer l’anglais. Dans **Mon assistant**, je clique sur **Oscar** pour ouvrir **Choisir mon assistant**. Si Oscar est un profil personnel enregistré sur cet ordinateur, je peux le dupliquer, donner un autre nom à la copie et choisir l’anglais. Studio distingue les deux profils même si je les renomme ensuite.

La prochaine version de VoiceKit Studio (v0.7.5.1) associe le firmware CoreS3 v0.5.8 à la bibliothèque VoiceKit v0.6.7.2. Elle améliore aussi l’affichage sur les petits écrans.

Le lien ci-dessous ouvre l’édition Web publique.

[Essayer VoiceKit Studio](https://calmtechnology-ch.github.io/VoiceKit-Studio-Web/) · [Consulter le dépôt public de l’édition Web](https://github.com/calmtechnology-ch/VoiceKit-Studio-Web)
