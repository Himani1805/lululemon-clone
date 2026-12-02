const IMG = (name) => `/images/${name}`

export const PRODUCTS = [
  { id: 'wunder-train', name: 'Wunder Train High-Rise Tight 25"', price: 118, priceLabel: '$98 - $118', category: 'Women', section: 'The Wunder lineup.', description: 'Sleek, supportive fabric built for training — sweat-wicking, squat-proof and buttery soft.', src: IMG('LW5CQDS_030699_1.webp'), rating: 4.8 },
  { id: 'wunder-puff-vest', name: 'Wunder Puff 600-Down-Fill Cropped Vest"', price: 248, priceLabel: '$248', category: 'Women', section: 'The Wunder lineup.', description: 'Featherlight 600-down fill with tailored quilting for warmth without bulk.', src: IMG('LW4BWQS_031382_1.webp'), rating: 4.7 },
  { id: 'smoothcover-tight', name: 'Wunder Under SmoothCover High-Rise Tight 25"', price: 98, priceLabel: '$98', category: 'Women', section: 'The Wunder lineup.', description: 'High-rise length with SmoothCover™ matte finish for a clean, sculpting fit.', src: IMG('LW5FELS_066827_1.webp'), rating: 4.6 },
  { id: 'puff-long-jacket', name: 'Wunder Puff 600-Down-Fill Long Jacket', price: 398, priceLabel: '$398', category: 'Women', section: 'The Wunder lineup.', description: 'Long-line warmth with water-repellent shell and a polished silhouette.', src: IMG('LW4CAGS_067243_1.webp'), rating: 4.8 },
  { id: 'alpaca-cardigan', name: 'Alpaca Wool-Blend Shawl-Collar Cardigan', price: 188, priceLabel: '$188', category: 'Women', section: 'The Wunder lineup.', description: 'Soft alpaca blend with shawl collar — layer-ready for cold days.', src: IMG('LW3HZNS_067531_1.webp'), rating: 4.5 },
  { id: 'scuba-jogger', name: 'Scuba Mid-Rise Oversized Jogger Regular', price: 118, priceLabel: '$118', category: 'Women', section: 'The Wunder lineup.', description: 'Oversized Scuba™ jogger with elastic cuffs and cozy mid-rise waistband.', src: IMG('LW5GPAS_011547_1.webp'), rating: 4.7 },
  { id: 'scuba-hoodie', name: 'Scuba Full-Zip Hoodie', price: 118, priceLabel: '$118', category: 'Women', section: 'The Wunder lineup.', description: 'Full-zip Scuba™ hoodie with bungee cord and roomy fit.', src: IMG('LW4CGVS_0001_1.webp'), rating: 4.6 },
  { id: 'cashmere-sweater', name: 'Cashmere Slim-Fit Crewneck Sweater', price: 198, priceLabel: '$198', category: 'Women', section: 'The Wunder lineup.', description: 'Slim-fit crewneck in soft cashmere blend for everyday polish.', src: IMG('LW3HZQS_017314_1.webp'), rating: 4.5 },
  { id: 'belt-bag', name: 'Everywhere Belt Bag 1L', price: 38, priceLabel: '$38', category: 'Accessories', section: 'One for them, make it two.', description: '1L belt bag with adjustable strap — phone, keys, card and a snack fit inside.', src: IMG('LU9BG1S_027597_1.webp'), rating: 4.9 },
  { id: 'dual-wristlet', name: 'Dual Pouch Wristlet', price: 48, priceLabel: '$48', category: 'Accessories', section: 'One for them, make it two.', description: 'Two-pouch wristlet with zip closure and grab-and-go strap.', src: IMG('LW9EWOS_0001_1.webp'), rating: 4.6 },
  { id: 'sparkle-socks', name: "Women's Daily Stride Sparkle Quarter Socks", price: 18, priceLabel: '$18', category: 'Accessories', section: 'One for them, make it two.', description: 'Cushioned quarter socks with subtle sparkle finish.', src: IMG('LW9FHGS_067560_1.webp'), rating: 4.4 },
  { id: 'knit-beanie', name: 'Close-Fit Wool-Blend Ribbed Knit Beanie', price: 48, priceLabel: '$48', category: 'Accessories', section: 'One for them, make it two.', description: 'Close-fit ribbed beanie in warm wool blend.', src: IMG('LU9BW1S_019746_1.webp'), rating: 4.7 },
  { id: 'nano-pouch', name: 'Clippable Nano Pouch Plush Fleece', price: 34, priceLabel: '$34', category: 'Accessories', section: 'One for them, make it two.', description: 'Tiny fleece pouch that clips to your bag — perfect for earbuds and keys.', src: IMG('LU9C85S_3385_1.webp'), rating: 4.5 },
  { id: 'card-pouch', name: 'Clippable Card Pouch Iridescent', price: 38, priceLabel: '$38', category: 'Accessories', section: 'One for them, make it two.', description: 'Iridescent card pouch with clip for effortless carry.', src: IMG('LW9FJUS_068273_1.webp'), rating: 4.4 },
  { id: 'insulated-mug', name: 'Insulated Mug 12oz Shine', price: 38, priceLabel: '$38', category: 'Accessories', section: 'One for them, make it two.', description: '12oz insulated mug with shine finish — keeps drinks hot or cold.', src: IMG('LU9CS7S_0001_1.webp'), rating: 4.6 },
  { id: 'mens-socks', name: "Men's Daily Stride Ribbed Comfort Crew Socks 3 Pack", price: 48, priceLabel: '$48', category: 'Accessories', section: 'One for them, make it two.', description: '3-pack ribbed crew socks with cushioned comfort for daily stride.', src: IMG('LM9AW6S_069311_1.webp'), rating: 4.5 },
]

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || null
}
