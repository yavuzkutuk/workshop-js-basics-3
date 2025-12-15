// Workshop JavaScript - Fonctions
// Fichier functions.js

// Exercice 1: Fonction sayHello
// TODO: Créer une fonction sayHello qui affiche "Hello Bulbi"


// Exercice 2: Return
// TODO: Modifier la fonction pour qu'elle retourne la valeur au lieu de l'afficher


// Exercice 3: Paramètre
// TODO: Ajouter un paramètre 'name' à la fonction
// TODO: Rendre le paramètre optionnel avec "Bulbi" comme valeur par défaut


// Exercice 4: Chifumi Pokemon
// Données des Pokemon par type
const pokemonTypes = {
    plante: ["Bulbizarre", "Mystherbe", "Chetiflor"],
    eau: ["Carapuce", "Stari", "Magicarpe"],
    feu: ["Salamèche"],
    sol: ["Sabelette", "Taupiqueur"]
};

// TODO: Créer une fonction fight qui prend deux noms de Pokemon
// et détermine le gagnant selon les règles:
// - Feu bat Plante
// - Plante bat Eau  
// - Eau bat Feu
// - Sol n'a pas d'avantage particulier
// - Même type = match nul


// Bonus: Fonction utilitaire pour récupérer le type d'un Pokemon
// TODO: Créer une fonction getPokemonType qui retourne le type d'un Pokemon donné