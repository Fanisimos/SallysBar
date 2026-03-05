export interface MenuItem {
  id: number;
  name: string;
  category: string;
  desc: string;
  price: number;
  available: boolean;
}

export const categories = [
  { number: "01", name: "Signature Cocktails" },
  { number: "02", name: "Classic Cocktails" },
  { number: "03", name: "Spirits & Shots" },
  { number: "04", name: "Μπύρες" },
  { number: "05", name: "Κρασιά" },
  { number: "06", name: "Αναψυκτικά & Χυμοί" },
  { number: "07", name: "Σνακ & Συνοδευτικά" },
] as const;

export const defaultMenu: MenuItem[] = [
  // Signature Cocktails
  { id: 1, name: "Skala's Passion", category: "Signature Cocktails", desc: "Ανανάς, κανέλα, πουρές φρούτου του πάθους, λάιμ", price: 9, available: true },
  { id: 2, name: "Mandola Tai", category: "Signature Cocktails", desc: "Blend ρούμι, εσπεριδοειδή, αμύγδαλο", price: 9, available: true },
  { id: 3, name: "Ionian Sunset", category: "Signature Cocktails", desc: "Βότκα, mango, passion fruit, grenadine, σόδα", price: 10, available: true },
  { id: 4, name: "Captain's Reserve", category: "Signature Cocktails", desc: "Aged rum, espresso, Kahlúa, vanilla, κρέμα", price: 10, available: true },
  { id: 5, name: "Kefalonia Breeze", category: "Signature Cocktails", desc: "Gin, elderflower, αγγούρι, λάιμ, tonic", price: 9, available: true },
  { id: 6, name: "Sally's Secret", category: "Signature Cocktails", desc: "Tequila, watermelon, basil, agave, lime", price: 10, available: true },
  // Classic Cocktails
  { id: 7, name: "Margarita", category: "Classic Cocktails", desc: "Τεκίλα, λάιμ, triple sec", price: 8, available: true },
  { id: 8, name: "Mojito", category: "Classic Cocktails", desc: "Ρούμι, λάιμ, μέντα, ζάχαρη, σόδα", price: 8, available: true },
  { id: 9, name: "Piña Colada", category: "Classic Cocktails", desc: "Ρούμι, κρέμα καρύδας, ανανάς", price: 8, available: true },
  { id: 10, name: "Aperol Spritz", category: "Classic Cocktails", desc: "Aperol, prosecco, σόδα, πορτοκάλι", price: 8, available: true },
  { id: 11, name: "Espresso Martini", category: "Classic Cocktails", desc: "Βότκα, espresso, Kahlúa, vanilla syrup", price: 9, available: true },
  { id: 12, name: "Negroni", category: "Classic Cocktails", desc: "Gin, Campari, sweet vermouth", price: 8, available: true },
  { id: 13, name: "Long Island Iced Tea", category: "Classic Cocktails", desc: "Βότκα, ρούμι, τεκίλα, gin, triple sec, cola", price: 9, available: true },
  { id: 14, name: "Daiquiri", category: "Classic Cocktails", desc: "Ρούμι, λάιμ, ζάχαρη — classic ή φράουλα", price: 8, available: true },
  // Spirits & Shots
  { id: 15, name: "Whiskey (Jack Daniel's)", category: "Spirits & Shots", desc: "Single serve με πάγο ή cola", price: 7, available: true },
  { id: 16, name: "Vodka (Absolut)", category: "Spirits & Shots", desc: "Single serve με πάγο ή mixer", price: 6, available: true },
  { id: 17, name: "Gin (Bombay Sapphire)", category: "Spirits & Shots", desc: "Single serve με tonic ή πάγο", price: 7, available: true },
  { id: 18, name: "Tequila (José Cuervo)", category: "Spirits & Shots", desc: "Single serve ή shot με λάιμ & αλάτι", price: 6, available: true },
  { id: 19, name: "Jägermeister Shot", category: "Spirits & Shots", desc: "Ice cold shot", price: 4, available: true },
  { id: 20, name: "B-52 Shot", category: "Spirits & Shots", desc: "Kahlúa, Baileys, Grand Marnier", price: 5, available: true },
  // Beers
  { id: 21, name: "Heineken", category: "Μπύρες", desc: "Premium lager, 330ml", price: 5, available: true },
  { id: 22, name: "Corona", category: "Μπύρες", desc: "Mexican lager with lime, 330ml", price: 6, available: true },
  { id: 23, name: "Mythos", category: "Μπύρες", desc: "Ελληνική lager, 330ml", price: 4, available: true },
  { id: 24, name: "Alfa", category: "Μπύρες", desc: "Ελληνική lager, 330ml", price: 4, available: true },
  { id: 25, name: "Fix Hellas", category: "Μπύρες", desc: "Premium Ελληνική lager, 330ml", price: 4, available: true },
  { id: 26, name: "Bucket (5 μπύρες)", category: "Μπύρες", desc: "Heineken ή Corona — ιδανικό για παρέες", price: 20, available: true },
  // Wines
  { id: 27, name: "Λευκό Ρομπόλα Κεφαλονιάς", category: "Κρασιά", desc: "Τοπικό ξηρό λευκό κρασί — ποτήρι / μπουκάλι", price: 5, available: true },
  { id: 28, name: "Ροζέ", category: "Κρασιά", desc: "Ξηρό ροζέ κρασί — ποτήρι / μπουκάλι", price: 5, available: true },
  { id: 29, name: "Κόκκινο", category: "Κρασιά", desc: "Ξηρό ερυθρό — ποτήρι / μπουκάλι", price: 5, available: true },
  { id: 30, name: "Prosecco", category: "Κρασιά", desc: "Ιταλικός αφρώδης — ποτήρι / μπουκάλι", price: 6, available: true },
  // Soft Drinks
  { id: 31, name: "Coca-Cola / Zero", category: "Αναψυκτικά & Χυμοί", desc: "Classic ή Zero, 330ml", price: 3, available: true },
  { id: 32, name: "Sprite / Fanta", category: "Αναψυκτικά & Χυμοί", desc: "330ml", price: 3, available: true },
  { id: 33, name: "Σόδα / Tonic Water", category: "Αναψυκτικά & Χυμοί", desc: "Schweppes, 250ml", price: 3, available: true },
  { id: 34, name: "Φυσικός Χυμός Πορτοκάλι", category: "Αναψυκτικά & Χυμοί", desc: "Freshly squeezed", price: 4, available: true },
  { id: 35, name: "Red Bull", category: "Αναψυκτικά & Χυμοί", desc: "Energy drink, 250ml", price: 4, available: true },
  { id: 36, name: "Νερό", category: "Αναψυκτικά & Χυμοί", desc: "Εμφιαλωμένο, 500ml", price: 1.5, available: true },
  // Snacks
  { id: 37, name: "Nachos Supreme", category: "Σνακ & Συνοδευτικά", desc: "Τυρί cheddar, jalapeños, salsa, sour cream", price: 8, available: true },
  { id: 38, name: "Μικτό Πιατέλα", category: "Σνακ & Συνοδευτικά", desc: "Πατατάκια, ξηροί καρποί, breadsticks, dips", price: 7, available: true },
  { id: 39, name: "Chicken Wings", category: "Σνακ & Συνοδευτικά", desc: "BBQ ή hot sauce — 8 τεμ.", price: 9, available: true },
  { id: 40, name: "Bruschetta", category: "Σνακ & Συνοδευτικά", desc: "Ντομάτα, βασιλικός, ελαιόλαδο, φέτα — 4 τεμ.", price: 6, available: true },
];

export function getCategories(items: MenuItem[]): string[] {
  return [...new Set(items.map(i => i.category))];
}
