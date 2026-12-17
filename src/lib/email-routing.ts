import { getSiteEmail } from "@/lib/site-identity";

/** Route all export-sales email links to the address belonging to the active official domain. */
export function productEmailLink(_pathname: string): string {
  return `mailto:${getSiteEmail()}`;
}
