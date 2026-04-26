const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let player = {
  hp: 10,
  maxHp: 10,
  atk: 3,
  items: ["wooden stick"]
};

let floor = 1;

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function enemy() {
  const types = [
    { name: "Goblin", hp: 5, atk: 2 },
    { name: "Skeleton", hp: 6, atk: 3 },
    { name: "Slime", hp: 4, atk: 1 }
  ];
  return { ...types[rand(0, types.length - 1)] };
}

function fight() {
  let e = enemy();
  console.log(`\n👾 A wild ${e.name} appears!`);

  function turn() {
    if (player.hp <= 0) {
      console.log("💀 You died...");
      return rl.close();
    }

    if (e.hp <= 0) {
      console.log(`✅ You defeated the ${e.name}!`);
      loot();
      return nextFloor();
    }

    rl.question("\nChoose: (A)ttack (H)eal > ", (ans) => {
      ans = ans.toLowerCase();

      if (ans === "a") {
        let dmg = player.atk + rand(0, 2);
        e.hp -= dmg;
        console.log(`⚔️ You hit ${e.name} for ${dmg}`);
      }

      if (ans === "h") {
        if (player.items.includes("potion")) {
          player.hp = Math.min(player.maxHp, player.hp + 5);
          console.log("🧪 You healed +5 HP");
          player.items = player.items.filter(i => i !== "potion");
        } else {
          console.log("❌ No potion!");
        }
      }

      if (e.hp > 0) {
        let dmg = e.atk + rand(0, 2);
        player.hp -= dmg;
        console.log(`💥 ${e.name} hits you for ${dmg}`);
      }

      console.log(`❤️ HP: ${player.hp}/${player.maxHp}`);
      turn();
    });
  }

  turn();
}

function loot() {
  let drop = rand(1, 3);
  if (drop === 1) {
    player.items.push("potion");
    console.log("🎁 You found a potion!");
  } else if (drop === 2) {
    player.atk += 1;
    console.log("🗡️ You found a stronger weapon (+1 ATK)");
  } else {
    player.maxHp += 2;
    player.hp += 2;
    console.log("❤️ You feel stronger (+HP)");
  }
}

function nextFloor() {
  floor++;
  console.log(`\n🏰 Entering floor ${floor}...`);
  setTimeout(fight, 1000);
}

console.log("🔥 SURVIVAL DUNGEON");
console.log("Survive as long as you can...\n");

fight();
