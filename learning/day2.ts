
interface ProfitInput {
  revenue: number;
  discounts: number;
  refunds: number;
  cogs: number;
  platformFees: number;
  shippingCost: number;
  advertisingCost: number;
  otherCosts: number;
}

interface ProfitResult {
  netRevenue: number;
  totalCosts: number;
  profit: number;
}

function calculateProfit(order: ProfitInput): ProfitResult {
  const netRevenue =
    order.revenue - order.discounts - order.refunds;

  const totalCosts =
    order.cogs +
    order.platformFees +
    order.shippingCost +
    order.advertisingCost +
    order.otherCosts;

  return {
    netRevenue,
    totalCosts,
    profit: netRevenue - totalCosts
  };
}

const order: ProfitInput = {
  revenue: 100000000,
  discounts: 3000000,
  refunds: 2000000,
  cogs: 50000000,
  platformFees: 8000000,
  shippingCost: 4000000,
  advertisingCost: 10000000,
  otherCosts: 1000000
};

const result = calculateProfit(order);

console.log(result);
export{};