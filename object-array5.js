const game = [
  { name: "arman", job: "game", old: "16", from: "ishwargonj" },
  { name: "hasan", job: "game", old: "18", from: "ishwargonj" },
  { name: "asif", job: "game", old: "16", from: "ishwargonj" },
];
game[0].name = "joy";
console.log(game[2].old);
// ata ky looop kora jay
for (const games of game) {
  console.log(games.job, games.from);
}
for (const games of game) {
  const bap = games;
  const friend = bap.name + " : " + bap.from;

  console.log(friend);
}
