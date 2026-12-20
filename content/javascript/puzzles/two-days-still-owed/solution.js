function stillOwed(events) {
  const open = new Map();
  for (const event of events) {
    if (event > 0) open.set(event,0);
    else if (open.has(-event)) {
      const notices = open.get(-event) + 1;
      if (notices === 2) open.delete(-event);
      else open.set(-event,notices);
    }
  }
  return open.size;
}
