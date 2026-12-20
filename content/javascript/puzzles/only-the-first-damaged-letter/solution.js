function damagedFields(line, seal) {
  return line.split(".").flatMap((field, index) => {
    let errors = 0;
    for (let offset = 0; offset < field.length && errors < 2; offset += 1) {
      if (field[offset] !== seal[offset % seal.length]) errors += 1;
    }
    return errors === 1 ? [index] : [];
  });
}
