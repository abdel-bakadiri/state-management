Roadmap complète

Étape A: Signal local
Étape B: Service + Signals, store maison
Étape C: Async + loading/error avec API
Étape D: NgRx Signal Store
Étape E: NgRx Classic
Révision interview: quand choisir quoi
Ce qu’on a déjà fait

Setup minimal du projet
Étape A validée
Concepts vus dans Étape A:
signal
computed
toggle local
@if
différence Signal<T> vs WritableSignal<T>
Ce qu’on va faire maintenant
Étape B: Service + Signals

But pédagogique

Sortir l’état du composant
Le mettre dans un service Angular
Faire lire cet état par le composant
Comprendre la différence entre:
état local dans le composant
état partagé dans un service
Résultat UI attendu

Un bouton Add to cart
Un compteur Cart items: 0
À chaque clic, le compteur augmente
Cette fois, le compteur vient d’un service, pas du composant
Micro-directive 1 seulement

Crée un service Angular pour le panier
Dans ce service, ajoute un seul signal numérique qui représente le nombre d’items
Ajoute une méthode qui incrémente ce nombre de 1
Ne branche pas encore le composant si tu ne l’as pas fait
Garde ça ultra simple: juste un count + une méthode add
Quand c’est fait, envoie-moi seulement:

le nom du service
le nom du signal
le nom de la méthode d’incrément