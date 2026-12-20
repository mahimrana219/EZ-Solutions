/**
 * Locations shown on the hero globe.
 *
 * TODO(client): replace with the REAL customer cities/countries (and industry if known).
 * Until that list arrives, this only contains the one place the live site states:
 * the EZ Solutions headquarters (550 S Hill St, Los Angeles, CA 90013, USA).
 * The "4 US locations" are not named anywhere on the live site, so they are NOT plotted.
 * Do not add guessed locations here.
 */
export type CustomerLocation = {
  city: string;
  country: string;
  lat: number;
  lng: number;
  industry?: string;
  /** "hq" = EZ Solutions office, "customer" = client site */
  kind: "hq" | "customer";
};

export const customerLocations: CustomerLocation[] = [
  { city: "Los Angeles", country: "United States", lat: 34.0477, lng: -118.251, kind: "hq", industry: "EZ Solutions HQ" },
];
