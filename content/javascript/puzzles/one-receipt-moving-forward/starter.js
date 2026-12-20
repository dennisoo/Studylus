function receipts(customers, offers) {
  const queue = customers.map((tickets) => ({tickets: tickets.slice(), swapped: false}));
  let served = 0;
  for (const offer of offers) {
    const customer = queue.shift();
    if (!customer) break;
    if (customer.tickets[0] === offer) {
      customer.tickets.shift();
      served += 1;
    } else if (!customer.swapped && customer.tickets.length === 2) {
      customer.tickets.reverse();
      customer.swapped = false;
    }
    if (customer.tickets.length) queue.push(customer);
  }
  return served;
}
