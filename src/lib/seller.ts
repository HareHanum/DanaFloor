// The seller details a remote sale has to give the buyer (Consumer Protection
// Law, section 14ג). Shown on the terms, refund and privacy pages and in the
// purchase e-mail. This repository and those pages are public.
// The owner approved publishing these details on 2026-12-24.
export const SELLER: {
  name: string;
  dealerNumber: string;
  address: string;
  phone: string;
  email: string;
} = {
  name: "דנה שמרוני – FLOOR D.a.N.A",
  dealerNumber: "316592443",
  address: "יצחק רבין 5, קרית אונו",
  phone: "052-658-9291",
  email: "dana@floor-dana.com",
};

/** The seller details as label and value. An empty value is left out. */
export function sellerLines(): { label: string; value: string }[] {
  return [
    { label: "עוסק מורשה מס'", value: SELLER.dealerNumber },
    { label: "כתובת", value: SELLER.address },
    { label: "דואר אלקטרוני", value: SELLER.email },
    { label: "טלפון", value: SELLER.phone },
  ].filter((line) => line.value);
}
