import Image from "next/image";

const brands = [
  { name: "MB WAY", file: "mb-way.webp", width: 128, height: 62 },
  { name: "Multibanco", file: "multibanco.webp", width: 96, height: 113 },
  { name: "Bizum", file: "bizum.webp", width: 256, height: 76 },
  { name: "BLIK", file: "blik.webp", width: 96, height: 50 },
  { name: "PIX", file: "pix.png", width: 500, height: 178 },
  { name: "USDT", file: "usdt.png", width: 447, height: 447 },
  { name: "American Express", file: "amex.webp", width: 96, height: 96 },
  { name: "Bancontact", file: "bancontact.webp", width: 96, height: 72 },
  { name: "Mastercard", file: "mastercard.webp", width: 96, height: 62 },
  { name: "Visa", file: "visa.webp", width: 248, height: 89 },
];

export function PaymentBrandRail() {
  return (
    <div className="payment-brand-collection">
      <ul
        className="payment-brand-rail"
        aria-label="Marcas de meios de pagamento"
        aria-describedby="payment-availability"
      >
        {brands.map((brand) => (
          <li
            className={`payment-brand${brand.name === "USDT" ? " payment-brand--usdt" : ""}`}
            key={brand.name}
          >
            <Image
              src={`/brands/payments/${brand.file}`}
              alt={brand.name}
              width={brand.width}
              height={brand.height}
              loading="eager"
            />
            {brand.name === "USDT" && <span aria-hidden="true">USDT</span>}
          </li>
        ))}
      </ul>
      <p className="payment-availability" id="payment-availability">
        Disponibilidade sujeita a integração e homologação. Para adquirir
        licenças, utiliza apenas os meios apresentados no checkout.
      </p>
    </div>
  );
}
