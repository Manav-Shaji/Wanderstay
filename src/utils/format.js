// This function formats a whole-number amount as Indian rupees.
export function formatRupees(amount) {
  return `₹${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}
