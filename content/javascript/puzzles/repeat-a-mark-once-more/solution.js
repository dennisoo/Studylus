function roundedCharges(charges, unit) {
  return charges.reduce((total,charge,index) => {
    const groups = index % 2 === 0 ? Math.ceil(charge / unit) : Math.floor(charge / unit);
    return total + groups * unit;
  },0);
}
