// Transcribed from the branch menus (November 2026).
// Item names stay in English, the same way they're printed on the menu card.
// `only` limits an item to one branch.

import type { BranchId } from "./site";

export type MenuItem = { name: string; only?: BranchId; tag?: "live" | "sunday" };
export type MenuCategory = { id: string; title: { bn: string; en: string }; items: MenuItem[] };

const i = (name: string, extra: Partial<MenuItem> = {}): MenuItem => ({ name, ...extra });

export const menu: MenuCategory[] = [
  {
    id: "main",
    title: { bn: "মেইন কোর্স", en: "Main Course" },
    items: [
      i("Mutton Kacchi"),
      i("Mutton Rezala", { only: "uttara" }),
      i("Dhakaiya Pakki Biryani"),
      i("Beef Rezala / Beef Handi"),
      i("Basonty Pulao / Peas Pulao"),
      i("Beef Tehari"),
      i("Duck Buna / Paneer Butter Masala"),
      i("Thai Fried Rice / Special Rice"),
      i("Portuguese Fish / Garlic Fish"),
      i("Thai Fried Chicken"),
      i("Steamed Rice"),
      i("Butter Dal Fry / Dal Tarka"),
      i("Butter Naan"),
      i("Plain Naan / Garlic Naan"),
      i("Chinese Vegetable / Thai Vegetable"),
      i("Satay Vegetable / Indian Vegetable"),
      i("Mutton / Beef Daal Gosht"),
      i("Mixed Chow Mein / Pad Thai"),
      i("Arabian Pasta / Potato Pasta"),
      i("Chicken Butter Masala / Chicken Kala Bhuna"),
      i("Chicken Chilli / Chicken Basil Leaf"),
      i("Tandoori Kabab"),
      i("Reshmi Kabab / Shish Tawook Kebab"),
      i("Crab Fry / BBQ Crab"),
      i("Honey Garlic Wings / Sautéed Garlic Sausages"),
    ],
  },
  {
    id: "live",
    title: { bn: "লাইভ স্টেশন", en: "Live Station" },
    items: [
      i("Whole Mutton", { tag: "sunday" }),
      i("Chicken Grill / Chicken Chap", { tag: "live" }),
      i("Rupchanda Fry / BBQ", { tag: "live" }),
      i("Tilapia BBQ / Tuna", { tag: "live" }),
      i("Chocolate & Strawberry Sauce", { tag: "live" }),
      i("Momo (Steam / Fried)", { tag: "live" }),
      i("Dosa", { tag: "live" }),
      i("Waffle", { tag: "live" }),
      i("Fuchka", { tag: "live" }),
      i("Jalebi", { tag: "live" }),
    ],
  },
  {
    id: "dessert",
    title: { bn: "ডেজার্ট", en: "Dessert" },
    items: [
      i("Gulab Jamun"),
      i("Panna Cotta"),
      i("Basbousa"),
      i("Rice Pudding / Gurer Payesh"),
      i("Red Velvet Pastry"),
      i("Shahi Tukra / Bread Roshmalai"),
      i("Shahi Jorda / Sabudana"),
      i("Fruit Custard"),
      i("Nawabi Shemai"),
      i("Laccha Semai / Vermicelli Semai"),
      i("Bread Pudding / Cream Caramel"),
      i("Whole Cake (2 types)"),
      i("Swiss Roll / Turkish Roll"),
      i("Vanilla Pastry / Orange Pastry"),
      i("Chocolate Steam Cake / Strawberry Cake"),
      i("Turkish Tulumba / Plain Cake"),
    ],
  },
  {
    id: "salad",
    title: { bn: "সালাদ", en: "Salad" },
    items: [
      i("Thai Chicken Peanut Salad"),
      i("Red Bean Salad"),
      i("Apple Cabbage Salad"),
      i("Fish Cocktail Salad"),
      i("Chana Chaat Salad"),
      i("Guava Salad / Green Mango Salad"),
      i("Pasta Salad / Sweet Corn Salad"),
      i("Green Salad"),
      i("Greek Salad"),
      i("Seafood Salad"),
      i("Cucumber, Onion, Lemon, Chilli & Carrot Slices"),
    ],
  },
  {
    id: "vorta",
    title: { bn: "ভর্তা", en: "Vorta" },
    items: [i("Chicken Vorta"), i("Begun Vorta"), i("Aloo Vorta"), i("Egg Vorta"), i("Fish Vorta"), i("Kola Vorta")],
  },
  {
    id: "appetizer",
    title: { bn: "অ্যাপেটাইজার", en: "Appetizer" },
    items: [i("Spring Roll / Papadum"), i("Fish Finger"), i("Vegetable Pakora"), i("Wedges"), i("Wonton / Arabian Onthon")],
  },
  {
    id: "soup",
    title: { bn: "স্যুপ", en: "Soup" },
    items: [i("Thai Thick Soup"), i("Corn Soup")],
  },
  {
    id: "kids",
    title: { bn: "বাচ্চাদের জন্য", en: "Kids Special" },
    items: [i("Donut"), i("Burger", { only: "mirpur" }), i("Sandwich"), i("Chocolate Balls"), i("Sweet Jelly")],
  },
  {
    id: "drinks",
    title: { bn: "জুস ও ড্রিংকস", en: "Juice & Drinks" },
    items: [i("Mineral Water"), i("Pepsi / 7UP"), i("Mojo"), i("Clemon"), i("Coke / Sprite"), i("Seasonal Juice (2 types)")],
  },
  {
    id: "sauces",
    title: { bn: "আচার ও সস", en: "Pickles & Sauces" },
    items: [
      i("Cocktail Mayonnaise"),
      i("Green Chilli Sauce"),
      i("Sweet Chilli Sauce"),
      i("Tamarind Sauce"),
      i("Coriander Sauce"),
      i("Tomato Sauce"),
      i("Cocktail Sauce"),
      i("Garlic Sauce"),
      i("Soya Sauce"),
      i("Olive Pickle"),
      i("Mango Pickle"),
      i("Black Olive Pickle"),
    ],
  },
];

export const itemsFor = (branch: BranchId) =>
  menu.map((c) => ({ ...c, items: c.items.filter((it) => !it.only || it.only === branch) }));

export const totalItems = (branch: BranchId) =>
  itemsFor(branch).reduce((n, c) => n + c.items.reduce((m, it) => m + it.name.split(" / ").length, 0), 0);
