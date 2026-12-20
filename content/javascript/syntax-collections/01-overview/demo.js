const scores = [10, 20];
const expanded = [...scores, 30];
const [first, ...rest] = expanded;
const player = { name: "Ada", points: first + rest[1] };
const { name, points: score } = player;
console.log(name, score);
