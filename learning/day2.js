
const order = {
  revenue: 100000000,
  discounts: 3000000,
  refunds: 2000000,
  cogs: 50000000,
  platformFees: 8000000,
  shippingCost: 4000000,
  advertisingCost: 10000000,
  otherCosts: 1000000
};

function calculateProfit(order) {
  const netRevenue =
    order.revenue - order.discounts - order.refunds;

  const totalCosts =
    order.cogs +
    order.platformFees +
    order.shippingCost +
    order.advertisingCost +
    order.otherCosts;

  const profit = netRevenue - totalCosts;

  return {
    netRevenue,
    totalCosts,
    profit
  };
}

const result = calculateProfit(order);

console.log("===== BIZLENS PROFIT REPORT =====");
console.log("Net Revenue:", result.netRevenue);
console.log("Total Costs:", result.totalCosts);
console.log("Estimated Profit:", result.profit);
