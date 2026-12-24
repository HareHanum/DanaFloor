import { SELLER, sellerLines } from "@/lib/seller";

/** Who runs the site and how to reach her: the contact block of the legal pages. */
export default function SellerDetails() {
  return (
    <p className="text-[var(--text-secondary)]">
      {SELLER.name}
      {sellerLines().map(({ label, value }) => (
        <span key={label} className="block">
          {label}: {value}
        </span>
      ))}
    </p>
  );
}
