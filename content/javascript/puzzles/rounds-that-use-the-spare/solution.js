function spareRounds(units, batch, spare, minimum) {
  const complete = Math.floor(units / batch);
  const leftover = units % batch;
  return complete + Number(leftover > 0 && leftover + spare >= minimum);
}
