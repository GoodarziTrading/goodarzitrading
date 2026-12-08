import { getSiteIdentity } from "./site-identity";

export function productEmailLink(_pathname: string): string {
  return `mailto:${getSiteIdentity().email}`;
}
