function bounceCell(shape, cell, step) {
  return cell.map((position, axis) => {
    if (shape[axis] === 1) return position;
    const next = position + step[axis];
    return next < 0 || next >= shape[axis] ? position - step[axis] : next;
  });
}
