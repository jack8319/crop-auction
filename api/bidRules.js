export const MIN_INCREMENT = 50;

export function isValidBid(currentPrice, amount) {
  return Number.isInteger(amount) && amount >= currentPrice + MIN_INCREMENT;
}