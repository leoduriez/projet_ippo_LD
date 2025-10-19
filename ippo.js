"use strict";

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});


// Données des combattants
const fighters = [
    {
        id: 1,
        name: "Ippo",
        strength: 1300,
        defense: 900,
        stamina: 25000,
        speed: 180,
        techniques: [
            { name: "Smash", power: 1300 },
            { name: "Uppercut", power: 1330 },
            { name: "Gazelle Punch", power: 1320 },
            { name: "Dempsey Roll", power: 1350 }
        ]
    },
    {
        id: 2,
        name: "Challenger",
        strength: 1250,
        defense: 900,
        stamina: 26000,
        speed: 190,
        techniques: [
            { name: "Jab", power: 1250 },
            { name: "Uppercut", power: 1280 },
            { name: "Crochet", power: 1265 },
            { name: "Enchaînement", power: 1290 }
        ]
    }
];

let ippo = {
    name: fighters[0].name,
    strength: fighters[0].strength,
    defense: fighters[0].defense,
    stamina: fighters[0].stamina,
    currentStamina: fighters[0].stamina,
    speed: fighters[0].speed,
    techniques: fighters[0].techniques
};

let challenger = {
    name: fighters[1].name,
    strength: fighters[1].strength,
    defense: fighters[1].defense,
    stamina: fighters[1].stamina,
    currentStamina: fighters[1].stamina,
    speed: fighters[1].speed,
    techniques: fighters[1].techniques
};

const MAX_ROUNDS = 10;

console.log("🥊 COMBAT DE BOXE LÉGENDAIRE 🥊");
console.log("Ippo (Numéro 1) VS Challenger (Numéro 2)");
console.log("Maximum 10 rounds - 10% de chance de coup critique (K.O. instantané)");
console.log("Le plus rapide frappe en premier !\n");

function calculateDamage(attacker, technique, defender) {
    const baseDamage = technique.power;
    const defenseReduction = defender.defense * 0.3;
    const finalDamage = Math.max(baseDamage - defenseReduction, 0);
    return Math.round(finalDamage);
}

function isCriticalHit() {
    return Math.random() < 0.1;
}

function getRandomTechnique(fighter) {
    const randomIndex = Math.floor(Math.random() * fighter.techniques.length);
    return fighter.techniques[randomIndex];
}

function displayStats(round) {
    console.log("\n============================================================");
    console.log("ROUND " + round + "/" + MAX_ROUNDS);
    console.log("============================================================");
    console.log(ippo.name + " - Stamina: " + ippo.currentStamina + "/" + ippo.stamina);
    console.log(challenger.name + " - Stamina: " + challenger.currentStamina + "/" + challenger.stamina);
    console.log("============================================================\n");
}

function performAttack(attacker, defender, technique) {
    const damage = calculateDamage(attacker, technique, defender);
    const critical = isCriticalHit();

    console.log(attacker.name + " utilise " + technique.name + "!");

    if (critical) {
        console.log("💥 COUP CRITIQUE ! K.O. !");
        defender.currentStamina = 0;
        return true;
    }

    defender.currentStamina -= damage;
    console.log(defender.name + " subit " + damage + " points de dégâts!");

    if (defender.currentStamina <= 0) {
        defender.currentStamina = 0;
        console.log("💥 " + defender.name + " est K.O. !");
        return true;
    }

    return false;
}

function endFight(winner, round) {
    console.log("\n============================================================");
    console.log("🏆 " + winner.name + " remporte le combat par K.O. au round " + round + " !");
    console.log("============================================================");
    console.log("\n✅ Le combat est terminé !");
}

function determineWinner() {
    console.log("\n============================================================");
    console.log("FIN DU COMBAT - DÉCISION DES JUGES");
    console.log("============================================================");
    console.log(ippo.name + " - Stamina restante: " + ippo.currentStamina);
    console.log(challenger.name + " - Stamina restante: " + challenger.currentStamina);
    console.log("============================================================");

    if (ippo.currentStamina > challenger.currentStamina) {
        console.log("\n🏆 " + ippo.name + " remporte le combat par décision !");
    } else if (challenger.currentStamina > ippo.currentStamina) {
        console.log("\n🏆 " + challenger.name + " remporte le combat par décision !");
    } else {
        console.log("\n🤝 Match nul ! Les deux combattants ont la même stamina restante !");
    }

    console.log("\n✅ Le combat est terminé !");
}

function startFight() {
    for (let round = 1; round <= MAX_ROUNDS; round++) {
        displayStats(round);

        const challengerTechnique = getRandomTechnique(challenger);
        const ippoTechnique = getRandomTechnique(ippo);

        console.log("------------------------------------------------------------");

        let firstAttacker, secondAttacker, firstTechnique, secondTechnique;

        if (challenger.speed >= ippo.speed) {
            firstAttacker = challenger;
            secondAttacker = ippo;
            firstTechnique = challengerTechnique;
            secondTechnique = ippoTechnique;
            console.log("⚡ " + challenger.name + " est plus rapide et attaque en premier !");
        } else {
            firstAttacker = ippo;
            secondAttacker = challenger;
            firstTechnique = ippoTechnique;
            secondTechnique = challengerTechnique;
            console.log("⚡ " + ippo.name + " est plus rapide et attaque en premier !");
        }

        const firstKO = performAttack(firstAttacker, secondAttacker, firstTechnique);

        if (firstKO) {
            endFight(firstAttacker, round);
            rl.close();
            return;
        }

        const secondKO = performAttack(secondAttacker, firstAttacker, secondTechnique);

        if (secondKO) {
            endFight(secondAttacker, round);
            rl.close();
            return;
        }

        console.log("------------------------------------------------------------");
    }

    determineWinner();
    rl.close();
}

startFight();
