function stripRefund(left,right,events) {
  const amounts = [left,right];
  const discounts = [];
  let facing = 0;
  for (const event of events) {
    if (event === 0) facing = 1 - facing;
    else if (event > 0) {
      amounts[facing] -= event;
      discounts.push([facing,event]);
    } else {
      const refund = discounts.pop();
      if (refund) amounts[refund[0]] += refund[1];
    }
  }
  return [amounts[facing],amounts[1 - facing]];
}
