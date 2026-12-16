export type Client = {
  name: string;
  logo: string;
};

// Existing clients and identifiable primary portfolio brands.
export const clients: Client[] = [
  { name: "AFOHS Club", logo: "/images/clients/afohs-club.webp" },
  { name: "Al Hadiq Food", logo: "/images/clients/al-hadiq-food.webp" },
  { name: "Al Khan", logo: "/images/clients/al-khan.webp" },
  { name: "Butt Karahi", logo: "/images/clients/butt-karahi.webp" },
  { name: "Gloria Jean's", logo: "/images/clients/client-07.webp" },
  { name: "Second Cup", logo: "/images/clients/client-08.webp" },
  { name: "Evercare Hospital", logo: "/images/clients/evercare-hospital.webp" },
  { name: "Fri Chicks", logo: "/images/clients/fri-chicks.webp" },
  { name: "HN Foods", logo: "/images/clients/hn-foods.webp" },
  { name: "Howdy", logo: "/images/clients/howdy.webp" },
  { name: "JDW Sugar Mills", logo: "/images/clients/jdw-sugar-mills.webp" },
  { name: "Madeehas Salon", logo: "/images/clients/madeehas-salon.webp" },
  { name: "Mei Kong", logo: "/images/clients/mei-kong.webp" },
  { name: "NY 212", logo: "/images/clients/ny-212.webp" },
  { name: "V Grow", logo: "/images/clients/v-gro.webp" },
  { name: "Wateen", logo: "/images/clients/wateen.webp" },

  { name: "Ahmad Bilal Fabrics", logo: "/images/clients/ahmad-bilal-fabrics.webp" },
  { name: "Al Ehsan Eye Hospital", logo: "/images/clients/al-ehsan-eye-hospital.webp" },
  { name: "Al Nasar Lab", logo: "/images/clients/al-nasar-lab.webp" },
  { name: "Al Sudais Fabrics", logo: "/images/clients/al-sudais-fabrics.webp" },
  { name: "Bahria Town", logo: "/images/clients/bahria-town.webp" },
  { name: "Big Bite", logo: "/images/clients/big-bite.webp" },
  { name: "Big Moe’s Diner", logo: "/images/clients/big-moes-diner.webp" },
  { name: "Cheeros Pizza", logo: "/images/clients/cheeros-pizza.webp" },
  { name: "Doctors Hospital", logo: "/images/clients/doctors-hospital.webp" },
  { name: "Four Points by Sheraton", logo: "/images/clients/four-points-sheraton.webp" },
  { name: "Garrison Officers Mess", logo: "/images/clients/garrison-officers-mess.webp" },
  { name: "Grace Marketing", logo: "/images/clients/grace-marketing.webp" },
  { name: "Gulzar’s Event Complex", logo: "/images/clients/gulzars-event-complex.webp" },
  { name: "Hotel One", logo: "/images/clients/hotel-one.webp" },
  { name: "Iqbal Garden", logo: "/images/clients/iqbal-garden.webp" },
  { name: "LongWin", logo: "/images/clients/longwin.webp" },
  { name: "Lord’s Event Complex", logo: "/images/clients/lords-event-complex.webp" },
  { name: "Maira Gilani", logo: "/images/clients/maira-gilani.webp" },
  { name: "Makki Oil Store", logo: "/images/clients/makki-oil-store.webp" },
  { name: "Mr. Pizza", logo: "/images/clients/mr-pizza.webp" },
  { name: "PepsiCo", logo: "/images/clients/pepsico.webp" },
  { name: "Punjab Colleges", logo: "/images/clients/punjab-colleges.webp" },
  { name: "Qaboos Traders", logo: "/images/clients/qaboos-traders.webp" },
  { name: "Runner Seed", logo: "/images/clients/runner-seed.webp" },
  { name: "Saddam Burger", logo: "/images/clients/saddam-burger.webp" },
  { name: "Saudi Broast", logo: "/images/clients/saudi-broast.webp" },
  { name: "SereneAir", logo: "/images/clients/serene-air.webp" },
  { name: "Sichuan", logo: "/images/clients/sichuan.webp" },
  { name: "Spice Tree", logo: "/images/clients/spice-tree.webp" },
  { name: "Sweet Affairs", logo: "/images/clients/sweet-affairs.webp" },
  { name: "Too Hot Too Spicy", logo: "/images/clients/too-hot-too-spicy.webp" },
  { name: "University of Lahore", logo: "/images/clients/university-of-lahore.webp" },
  { name: "Wilshire", logo: "/images/clients/wilshire.webp" },
  { name: "ZS Traders", logo: "/images/clients/zs-traders.webp" },
];

// Secondary product, background and unclear marks from the supplied samples.
// Keep separate so their appearance does not imply a confirmed client relationship.
export const portfolioBrands: Client[] = [
  { name: "Buraa’s Kitchen", logo: "/images/clients/buraas-kitchen.webp" },
  { name: "Cakes & Bakes", logo: "/images/clients/cakes-and-bakes.webp" },
  { name: "GG Bites on the Go", logo: "/images/clients/gg-bites-on-the-go.webp" },
  { name: "Hot N Spicy", logo: "/images/clients/hot-n-spicy.webp" },
  { name: "Intikhab", logo: "/images/clients/intikhab.webp" },
  { name: "London Courtyard", logo: "/images/clients/london-courtyard.webp" },
  { name: "Lyallpur Garrison Marquee", logo: "/images/clients/lyallpur-garrison-marquee.webp" },
  { name: "Pizza Hut", logo: "/images/clients/pizza-hut.webp" },
  { name: "Pizza Market", logo: "/images/clients/pizza-market.webp" },
  { name: "Royal Forts Marquee", logo: "/images/clients/royal-forts-marquee.webp" },
  { name: "Steak Away", logo: "/images/clients/steak-away.webp" },
  { name: "Tipu Beej", logo: "/images/clients/tipu-beej.webp" },
  { name: "TUX Professional", logo: "/images/clients/tux-professional.webp" },
  { name: "Orange packaging mark", logo: "/images/clients/unidentified-orange-logo.webp" },
  { name: "Red and green packaging mark", logo: "/images/clients/unidentified-red-green-logo.webp" },
];

export const showcaseBrands: Client[] = [...clients, ...portfolioBrands];
