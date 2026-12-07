// Single source of truth for business facts. Edit here, every page updates.

export type Locale = "bn" | "en";
export const locales: Locale[] = ["bn", "en"];

export const site = {
  name: "The Cafe Rio",
  url: "https://caferio.xyz",
  hotline: { tel: "01992800900", label: { bn: "০১৯৯২ ৮০০ ৯০০", en: "01992 800 900" } },
  email: "thecaferioltd@gmail.com",
  social: {
    facebook: "https://www.facebook.com/thecaferio",
    instagram: "https://www.instagram.com/thecaferio/",
  },
  followers: { bn: "৩৫৩ হাজার", en: "353K" },
  // Set to a WhatsApp number in international format (e.g. "8801992800900")
  // to show a "Send on WhatsApp" button after booking. Left empty until confirmed.
  whatsapp: "",
  headOffice: {
    bn: "৬ষ্ঠ তলা, G4, গুলশান পিংক সিটি শপিং সেন্টার, গুলশান অ্যাভিনিউ, ঢাকা ১২১২",
    en: "6th Floor, G4, Gulshan Pink City Shopping Center, Gulshan Ave, Dhaka 1212",
  },
};

/** Service windows, 24h clock, Asia/Dhaka. */
export const sessions = [
  { id: "lunch", start: 13, end: 16, label: { bn: "লাঞ্চ", en: "Lunch" }, time: { bn: "দুপুর ১টা – ৪টা", en: "1 PM – 4 PM" } },
  { id: "dinner", start: 19, end: 22, label: { bn: "ডিনার", en: "Dinner" }, time: { bn: "সন্ধ্যা ৭টা – রাত ১০টা", en: "7 PM – 10 PM" } },
] as const;

export type BranchId = "uttara" | "mirpur" | "bashundhara";
export type Branch = {
  id: BranchId;
  name: { bn: string; en: string };
  area: { bn: string; en: string };
  address: { bn: string; en: string };
  phones: { tel: string; bn: string; en: string }[];
  status: "open" | "soon";
  maps: string;
  embed: string;
  geo?: { lat: number; lng: number };
};

export const branches: Branch[] = [
  {
    id: "uttara",
    name: { bn: "উত্তরা", en: "Uttara" },
    area: { bn: "সেক্টর ৩, উত্তরা", en: "Sector 3, Uttara" },
    address: {
      bn: "৫ম তলা, বাড়ি ৬, রোড ২, সেক্টর ৩, জসীমউদ্দীন অ্যাভিনিউ (KFC বিল্ডিং), ঢাকা ১২৩০",
      en: "5th Floor, House 6, Road 2, Sector 3, Jashimuddin Ave (KFC Building), Dhaka 1230",
    },
    phones: [
      { tel: "01993700800", bn: "০১৯৯৩ ৭০০ ৮০০", en: "01993 700 800" },
      { tel: "01793929230", bn: "০১৭৯৩ ৯২৯ ২৩০", en: "01793 929 230" },
    ],
    status: "open",
    maps: "https://www.google.com/maps/search/?api=1&query=The+Cafe+Rio+Uttara+Jashimuddin+Avenue+Dhaka",
    embed: "https://maps.google.com/maps?q=The%20Cafe%20Rio%20Uttara%20Jashimuddin%20Avenue%20Dhaka&z=16&output=embed",
  },
  {
    id: "mirpur",
    name: { bn: "মিরপুর", en: "Mirpur" },
    area: { bn: "মিরপুর ১২", en: "Mirpur 12" },
    address: {
      bn: "সুলতান ম্যানশন (৭ম তলা), হোল্ডিং ৩, বেগম রোকেয়া সরণী, মিরপুর ১২, ঢাকা ১২১৬",
      en: "Sultan Mansion (7th Floor), Holding 3, Begum Rokeya Sarani, Mirpur 12, Dhaka 1216",
    },
    phones: [
      { tel: "01407200300", bn: "০১৪০৭ ২০০ ৩০০", en: "01407 200 300" },
      { tel: "01407600700", bn: "০১৪০৭ ৬০০ ৭০০", en: "01407 600 700" },
    ],
    status: "open",
    maps: "https://www.google.com/maps/search/?api=1&query=The+Cafe+Rio+Mirpur+12+Sultan+Mansion+Dhaka",
    embed: "https://maps.google.com/maps?q=The%20Cafe%20Rio%20Mirpur%2012%20Dhaka&z=16&output=embed",
  },
  {
    id: "bashundhara",
    name: { bn: "বসুন্ধরা", en: "Bashundhara" },
    area: { bn: "ভাটারা", en: "Vatara" },
    address: {
      bn: "রহমান টাওয়ার (৯ম তলা), বসুন্ধরা রোড, ভাটারা, ঢাকা ১২২৯",
      en: "Rahman Tower (9th Floor), Bashundhara Road, Vatara, Dhaka 1229",
    },
    phones: [{ tel: "01993700800", bn: "০১৯৯৩ ৭০০ ৮০০", en: "01993 700 800" }],
    status: "soon",
    maps: "https://www.google.com/maps/search/?api=1&query=Rahman+Tower+Bashundhara+Road+Vatara+Dhaka",
    embed: "https://maps.google.com/maps?q=Rahman%20Tower%20Bashundhara%20Road%20Dhaka&z=16&output=embed",
  },
];

export const openBranches = branches.filter((b) => b.status === "open");

/** Weekly buffet price, NET. Index = JS weekday (0 = Sunday). */
export const regularPrice = 999;
export const priceByDay = [790, 850, 850, 850, 850, 900, 900];
export const pricePlans = [
  { id: "sun", days: [0], price: 790, name: { bn: "রবিবার", en: "Sunday" }, note: { bn: "সপ্তাহের সবচেয়ে কম দাম, ক্যাশ পেমেন্টে", en: "Lowest price of the week, cash payment" } },
  { id: "weekday", days: [1, 2, 3, 4], price: 850, name: { bn: "সোম – বৃহস্পতি", en: "Mon – Thu" }, note: { bn: "সাপ্তাহিক দিনের নিয়মিত বুফে", en: "Regular weekday buffet" } },
  { id: "weekend", days: [5, 6], price: 900, name: { bn: "শুক্র ও শনি", en: "Fri & Sat" }, note: { bn: "উইকেন্ডে পুরো আয়োজন", en: "Full weekend spread" } },
];

export const kidsPolicy = [
  { age: { bn: "১–৩ বছর", en: "Age 1–3" }, price: { bn: "ফ্রি", en: "Free" } },
  { age: { bn: "৪–৭ বছর", en: "Age 4–7" }, price: { bn: "৳৫০০", en: "৳500" } },
  { age: { bn: "৭ বছরের বেশি", en: "Above 7" }, price: { bn: "পূর্ণ মূল্য", en: "Full price" } },
];

export const bankOffers = {
  bogo: [
    { bank: { bn: "যমুনা ব্যাংক", en: "Jamuna Bank" }, bins: ["412788", "493159", "461988", "436374", "46198"] },
    { bank: { bn: "পূবালী ব্যাংক", en: "Pubali Bank" }, bins: ["400462", "409380", "52936089", "53670865"] },
  ],
  flat15: ["MTB", "UCB", "EBL", "LankaBangla Finance", "NCC Bank", "Premier Bank", "Meghna Bank", "ONE Bank", "IFIC Bank"],
  flat15Clubs: { bn: "বাংলালিংক অরেঞ্জ ক্লাব ও রবি এলিট মেম্বার", en: "Banglalink Orange Club & Robi Elite members" },
};

export const stations = [
  { id: "live", img: "buffet", name: { bn: "লাইভ কর্নার", en: "Live Corner" } },
  { id: "fuchka", img: "fuchka", name: { bn: "ফুচকা", en: "Fuchka" } },
  { id: "chotpoti", img: "chotpoti", name: { bn: "চটপটি", en: "Chotpoti" } },
  { id: "paan", img: "paan", name: { bn: "পান বার", en: "Paan Bar" } },
  { id: "juice", img: "juice", name: { bn: "জুস কর্নার", en: "Juice Corner" } },
  { id: "coffee", img: "coffee", name: { bn: "কফি ও চা", en: "Coffee & Tea" } },
  { id: "mocktail", img: "mocktail", name: { bn: "মকটেল বার", en: "Mocktail Bar" } },
  { id: "icecream", img: "icecream", name: { bn: "আইসক্রিম", en: "Ice Cream" } },
  { id: "music", img: "livesong", name: { bn: "লাইভ গান", en: "Live Music" } },
] as const;

export const partners = ["1", "2", "3", "4", "5", "6", "7", "8", "banglalink", "jamuna-bank", "lonkabangla", "group-l"];
