export function formatMoney(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+$)/g, ".") + "đ";
}
