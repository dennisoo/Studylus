const label = "score";
const raw = 7 / 2;
const whole = Math.floor(raw);
let ready = raw > 3 && !false;
ready = ready && whole === 3;
const note = `${label}: ${whole}, ${ready}`;
console.log(note);
