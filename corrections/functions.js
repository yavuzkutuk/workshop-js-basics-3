// Workshop JavaScript - Solutions des exercices
// Fichier functions.js - CORRECTIONS

// ============================================
// EXERCICE 1: Fonction sayHello
// ============================================

function sayHello() {
    console.log("Hello Bulbi");
}

// ============================================
// EXERCICE 2: Return - Fonction qui retourne une valeur
// ============================================

function sayHelloReturn() {
    return "Hello Bulbi";
}

// ============================================
// EXERCICE 3: Paramètre avec valeur par défaut
// ============================================

function sayHelloWithName(name = "Bulbi") {
    return `Hello ${name}`;
}

// ============================================
// EXERCICE 4: Chifumi Pokemon
// ============================================

// Données des Pokemon par type
const pokemonTypes = {
    plante: ["Bulbizarre", "Mystherbe", "Chetiflor"],
    eau: ["Carapuce", "Stari", "Magicarpe"],
    feu: ["Salamèche"],
    sol: ["Sabelette", "Taupiqueur"]
};

// Fonction principale de combat
function fight(pokemon1, pokemon2, pokemonData = pokemonTypes) {
    // Récupérer le type de chaque Pokemon
    const type1 = getPokemonType(pokemon1, pokemonData);
    const type2 = getPokemonType(pokemon2, pokemonData);
    
    // Vérifier si les Pokemon existent
    if (!type1) {
        return `${pokemon1} n'existe pas dans la base de données`;
    }
    if (!type2) {
        return `${pokemon2} n'existe pas dans la base de données`;
    }
    
    // Cas d'égalité de type
    if (type1 === type2) {
        return "Match nul ! Les deux Pokemon sont du même type.";
    }
    
    // Logique du combat selon les règles :
    // Feu bat Plante, Plante bat Eau, Eau bat Feu
    if (
        (type1 === "feu" && type2 === "plante") ||
        (type1 === "plante" && type2 === "eau") ||
        (type1 === "eau" && type2 === "feu")
    ) {
        return `${pokemon1} a gagné contre ${pokemon2}`;
    } else if (
        (type2 === "feu" && type1 === "plante") ||
        (type2 === "plante" && type1 === "eau") ||
        (type2 === "eau" && type1 === "feu")
    ) {
        return `${pokemon2} a gagné contre ${pokemon1}`;
    } else {
        // Cas où le type Sol est impliqué ou autres cas
        return "Combat indécis, aucun avantage de type";
    }
}

// ============================================
// BONUS: Fonction utilitaire getPokemonType
// ============================================

function getPokemonType(pokemonName, pokemonData = pokemonTypes) {
    // Parcourir chaque type de Pokemon
    for (const type in pokemonData) {
        // Vérifier si le Pokemon est dans ce type
        if (pokemonData[type].includes(pokemonName)) {
            return type;
        }
    }
    // Pokemon non trouvé
    return null;
}

// ============================================
// TESTS (optionnels pour les formateurs)
// ============================================

// Tests des fonctions
console.log("=== Tests des fonctions ===");

// Test sayHello
console.log("Test sayHello():");
sayHello();

// Test sayHelloReturn
console.log("\nTest sayHelloReturn():");
console.log(sayHelloReturn());

// Test sayHelloWithName
console.log("\nTest sayHelloWithName():");
console.log(sayHelloWithName());
console.log(sayHelloWithName("Pikachu"));

// Test fight
console.log("\nTest fight():");
console.log(fight("Salamèche", "Bulbizarre"));
console.log(fight("Carapuce", "Salamèche"));
console.log(fight("Bulbizarre", "Mystherbe"));

// Test getPokemonType
console.log("\nTest getPokemonType():");
console.log("Type de Salamèche:", getPokemonType("Salamèche"));
console.log("Type de Carapuce:", getPokemonType("Carapuce"));
console.log("Type de Pokemon inexistant:", getPokemonType("Pikachu"));