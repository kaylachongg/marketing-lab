import { ENOUGH_CONVERSIONS } from "./google-guide";

export interface OwnNumbers {
  /** RM from one customer. */
  value: number;
  /** Percentages, as typed. */
  margin: number;
  /** Share of leads that buy. 100 when people buy on the site. */
  close: number;
  /** Share of clicks that become a lead or sale. */
  rate: number;
}
/** Null until every number makes sense. Keeps half the gross profit, the rule used in the bidding lesson. */
export function ownNumbers({ value, margin, close, rate }: OwnNumbers) {
  const share = (v: number) => v > 0 && v <= 100;
  if (!(value > 0) || ![margin, close, rate].every(share)) return null;
  const most = value * (margin / 100) * (close / 100);
  const target = most / 2;
  return { most, target, click: target * (rate / 100), budget: target * ENOUGH_CONVERSIONS };
}
