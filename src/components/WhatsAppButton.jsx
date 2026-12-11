import { company } from "../data/company";

const waNumber = String(company.contact?.whatsapp || "08132010896")
  .replace(/\D/g, "")
  .replace(/^0/, "62");

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
        "Halo DEPANEL, saya ingin bertanya mengenai produk panel beton ringan.",
      )}`}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Chat WhatsApp DEPANEL"
    >
      <i className="bi bi-whatsapp"></i>
    </a>
  );
}
