/** Fotos reais do tema Paces (`public/images/products|sellers`), por tela e nome exibido, conforme o HTML original. */

const IMAGES_ROOT = `${import.meta.env.BASE_URL}images`;

export type ImageScreen =
  | "cart"
  | "categories"
  | "checkout"
  | "order-details"
  | "product-stocks"
  | "product-views"
  | "products"
  | "products-grid"
  | "refunds"
  | "reviews"
  | "seller-details";

/** Número do arquivo `products/N.png` por tela e nome do produto. */
const PRODUCT_FILES: Readonly<Record<ImageScreen, Readonly<Record<string, number>>>> = {
  "cart": {
    "Ash Linen Armchair": 1,
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
  },
  "categories": {
    "Armchairs": 1,
    "Over-Ear Audio": 2,
    "Drink Bottles": 3,
    "Task Lamps": 4,
    "Court Sneakers": 5,
    "Steel Watches": 6,
    "Day Backpacks": 7,
    "Mirrorless Cameras": 8,
    "Compact Keyboards": 9,
    "Cylinder Speakers": 10,
  },
  "checkout": {
    "Navy Over-Ear Headphones": 2,
    "White Leather Sneaker": 5,
    "Navy Flap Backpack": 7,
  },
  "order-details": {
    "Ash Linen Armchair": 1,
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
  },
  "product-stocks": {
    "Ash Linen Armchair": 1,
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
    "Articulated Desk Lamp": 4,
    "White Leather Sneaker": 5,
    "Ice Dial Steel Watch": 6,
    "Navy Flap Backpack": 7,
    "Matte Mirrorless Camera": 8,
    "Compact Wireless Keyboard": 9,
    "Graphite Cylinder Speaker": 10,
    "Slate Water Bottle II": 3,
  },
  "product-views": {
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
    "Articulated Desk Lamp": 4,
    "White Leather Sneaker": 5,
    "Ice Dial Steel Watch": 6,
    "Navy Flap Backpack": 7,
    "Matte Mirrorless Camera": 8,
    "Compact Wireless Keyboard": 9,
    "Graphite Cylinder Speaker": 10,
    "Ash Linen Armchair": 1,
  },
  "products": {
    "Ash Linen Armchair": 1,
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
    "Articulated Desk Lamp": 4,
    "White Leather Sneaker": 5,
    "Ice Dial Steel Watch": 6,
    "Navy Flap Backpack": 7,
    "Matte Mirrorless Camera": 8,
    "Compact Wireless Keyboard": 9,
    "Graphite Cylinder Speaker": 10,
  },
  "products-grid": {
    "Ash Linen Armchair": 1,
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
    "Articulated Desk Lamp": 4,
    "White Leather Sneaker": 5,
    "Ice Dial Steel Watch": 6,
    "Navy Flap Backpack": 7,
    "Matte Mirrorless Camera": 8,
    "Compact Wireless Keyboard": 9,
    "Graphite Cylinder Speaker": 10,
    "Ash Linen Armchair II": 1,
    "Navy Over-Ear Headphones II": 2,
  },
  "refunds": {
    "Ash Linen Armchair": 1,
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
    "Articulated Desk Lamp": 4,
    "White Leather Sneaker": 5,
    "Ice Dial Steel Watch": 6,
    "Navy Flap Backpack": 7,
    "Matte Mirrorless Camera": 8,
    "Compact Wireless Keyboard": 9,
    "Graphite Cylinder Speaker": 10,
  },
  "reviews": {
    "Navy Over-Ear Headphones": 2,
    "Slate Water Bottle": 3,
    "Articulated Desk Lamp": 4,
    "White Leather Sneaker": 5,
    "Ice Dial Steel Watch": 6,
  },
  "seller-details": {
    "Ash Linen Armchair": 1,
    "Compact Wireless Keyboard": 9,
    "Ice Dial Steel Watch": 6,
    "Matte Mirrorless Camera": 8,
    "Navy Over-Ear Headphones": 2,
    "Articulated Desk Lamp": 4,
    "Graphite Cylinder Speaker": 10,
    "Slate Water Bottle": 3,
    "White Leather Sneaker": 5,
    "Navy Flap Backpack": 7,
  },
};

/** Número do arquivo `sellers/N.png` por tela e nome do vendedor. */
const SELLER_FILES: Readonly<Record<string, number>> = {
  "Northline Supply": 3,
  "Harbor & Co.": 4,
  "Fieldnote Goods": 5,
  "Marlowe Studio": 6,
  "Kinfolk Market": 7,
  "Brasa Atelier": 8,
  "Lumen & Oak": 9,
  "Sable House": 10,
  "Porto Mercantile": 1,
  "Vale & Birch": 2,
  "Cedar Checkout": 1,
};

/** Normaliza aspas tipográficas para casar nomes entre o dado local e o HTML original. */
function normalize(name: string): string {
  return name.replace(/[“”]/g, '"').trim().toLowerCase();
}

function lookup(files: Readonly<Record<string, number>>, name: string): number | undefined {
  const key = normalize(name);
  const entry = Object.entries(files).find(([candidate]) => normalize(candidate) === key);
  return entry?.[1];
}

/** Foto do produto na tela indicada (`undefined` quando o original não mostra imagem para ele). */
export function productImageSrc(screen: ImageScreen, name: string): string | undefined {
  const file = lookup(PRODUCT_FILES[screen], name);
  return file === undefined ? undefined : `${IMAGES_ROOT}/products/${file}.png`;
}

/** Foto do vendedor (`sellers/N.png`). */
export function sellerImageSrc(name: string): string | undefined {
  const file = lookup(SELLER_FILES, name);
  return file === undefined ? undefined : `${IMAGES_ROOT}/sellers/${file}.png`;
}

/** Imagem grande da página de detalhes (`products/single-N.png`). */
export function productSingleSrc(index: number): string {
  return `${IMAGES_ROOT}/products/single-${index + 1}.png`;
}

/** Selos de cartão/pagamento (`cards/*.svg`) por marca. */
export const CARD_LOGO_FILES = {
  visa: "visa.svg",
  mastercard: "mastercard.svg",
  paypal: "paypal.svg",
  stripe: "stripe.svg",
  amex: "american-express.svg",
  discover: "discover-card.svg",
  unionpay: "unionpay.svg",
  wallet: "google-wallet.svg",
  payoneer: "payoneer.svg",
  bhim: "bhim.svg",
} as const;

/** Logos ao lado de cada forma de pagamento do checkout, como no original (arquivo e classe de tamanho). */
export const PAYMENT_METHOD_LOGOS: Readonly<Record<"paypal" | "card" | "payoneer" | "cod", readonly { file: string; sizeClass: string }[]>> = {
  paypal: [{ file: "paypal.svg", sizeClass: "size-8" }],
  card: ["mastercard.svg", "discover-card.svg", "visa.svg", "stripe.svg"].map((file) => ({ file, sizeClass: "size-8" })),
  payoneer: [{ file: "payoneer.svg", sizeClass: "size-8" }],
  cod: [{ file: "cod.png", sizeClass: "h-6" }],
};

export function paymentLogoSrc(file: string): string {
  return `${IMAGES_ROOT}/cards/${file}`;
}

export function cardLogoSrc(brand: keyof typeof CARD_LOGO_FILES): string {
  return `${IMAGES_ROOT}/cards/${CARD_LOGO_FILES[brand]}`;
}
