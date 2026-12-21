/* Revora rewards preview catalogue, daily quests and badges. */
(function () {
  "use strict";

  const categories = [
    { id: "all", label: "All rewards" },
    { id: "gaming", label: "Gaming" },
    { id: "giftcards", label: "Gift cards" },
    { id: "food", label: "Food & drink" },
    { id: "style", label: "Style" },
    { id: "streaming", label: "Streaming" },
    { id: "discounts", label: "Discounts" }
  ];

  /* 100 points = £1 reward value guide. Catalogue is a preview: partners and values are not live yet. */
  const rewards = [
    {
      id: "amazon-5", brand: "Amazon", mark: "a", title: "£5 Amazon.co.uk gift card",
      detail: "Use it on books, tech, study gear and millions of other items.",
      cost: 500, value: "£5", category: "giftcards", bg: "#FF9900", fg: "#151515",
      featured: true, popularity: 99
    },
    {
      id: "roblox-5", brand: "Roblox", mark: "R", title: "£5 Robux gift card",
      detail: "Top up Robux for avatar items, game passes and more.",
      cost: 500, value: "£5", category: "gaming", bg: "#E2231A", fg: "#FFFFFF",
      featured: true, popularity: 98
    },
    {
      id: "greggs-5", brand: "Greggs", mark: "G", title: "£5 Greggs gift card",
      detail: "Sausage rolls, bakes and a well-earned doughnut.",
      cost: 500, value: "£5", category: "food", bg: "#0B3D91", fg: "#FFFFFF",
      featured: true, popularity: 96
    },
    {
      id: "spotify-1m", brand: "Spotify", mark: "S", title: "Spotify Premium — 1 month",
      detail: "A month of ad-free music for your revision soundtrack.",
      cost: 1199, value: "1 month", category: "streaming", bg: "#1DB954", fg: "#0B1F14",
      featured: true, popularity: 95
    },
    {
      id: "fortnite-10", brand: "Fortnite", mark: "F", title: "£10 V-Bucks gift card",
      detail: "Grab V-Bucks for outfits, emotes and the Battle Pass.",
      cost: 1000, value: "£10", category: "gaming", bg: "#2B2BFF", fg: "#FFFFFF",
      popularity: 93
    },
    {
      id: "xbox-10", brand: "Xbox", mark: "X", title: "£10 Xbox gift card",
      detail: "Games, add-ons, Game Pass and in-game currency.",
      cost: 1000, value: "£10", category: "gaming", bg: "#107C10", fg: "#FFFFFF",
      popularity: 90
    },
    {
      id: "playstation-10", brand: "PlayStation", mark: "PS", title: "£10 PlayStation Store card",
      detail: "Top up your wallet for games, DLC or PS Plus.",
      cost: 1000, value: "£10", category: "gaming", bg: "#003791", fg: "#FFFFFF",
      popularity: 89
    },
    {
      id: "steam-10", brand: "Steam", mark: "S", title: "£10 Steam wallet code",
      detail: "Add funds for PC games, soundtracks and workshop goodies.",
      cost: 1000, value: "£10", category: "gaming", bg: "#1B2838", fg: "#FFFFFF",
      popularity: 88
    },
    {
      id: "nintendo-10", brand: "Nintendo", mark: "N", title: "£10 Nintendo eShop card",
      detail: "Games and add-ons for Switch and Nintendo accounts.",
      cost: 1000, value: "£10", category: "gaming", bg: "#E60012", fg: "#FFFFFF",
      popularity: 86
    },
    {
      id: "minecraft-850", brand: "Minecraft", mark: "M", title: "1,720 Minecoins",
      detail: "Spend on skins, texture packs and worlds in Bedrock Edition.",
      cost: 850, value: "1,720 coins", category: "gaming", bg: "#3C8527", fg: "#FFFFFF",
      popularity: 84
    },
    {
      id: "discord-nitro", brand: "Discord", mark: "D", title: "Discord Nitro — 1 month",
      detail: "Custom emoji, bigger uploads and HD streaming for a month.",
      cost: 999, value: "1 month", category: "gaming", bg: "#5865F2", fg: "#FFFFFF",
      popularity: 83
    },
    {
      id: "googleplay-5", brand: "Google Play", mark: "▶", title: "£5 Google Play gift card",
      detail: "Apps, games, books and in-app purchases on Android.",
      cost: 500, value: "£5", category: "giftcards", bg: "#01875F", fg: "#FFFFFF",
      popularity: 92
    },
    {
      id: "apple-10", brand: "Apple", mark: "A", title: "£10 Apple Gift Card",
      detail: "Apps, games, music, iCloud+ and Apple Store goodies.",
      cost: 1000, value: "£10", category: "giftcards", bg: "#161617", fg: "#FFFFFF",
      popularity: 91
    },
    {
      id: "love2shop-10", brand: "Love2shop", mark: "L", title: "£10 Love2shop gift card",
      detail: "Spend across a huge range of UK high-street brands.",
      cost: 1000, value: "£10", category: "giftcards", bg: "#E6007E", fg: "#FFFFFF",
      popularity: 80
    },
    {
      id: "uber-eats-10", brand: "Uber Eats", mark: "U", title: "£10 Uber Eats credit",
      detail: "Takeaway night sorted, from burgers to bubble tea.",
      cost: 1000, value: "£10", category: "food", bg: "#06C167", fg: "#0B1F14",
      popularity: 90
    },
    {
      id: "mcdonalds-5", brand: "McDonald's", mark: "M", title: "£5 McDonald's gift card",
      detail: "Fries, a McFlurry or a full menu favourite.",
      cost: 500, value: "£5", category: "food", bg: "#DA291C", fg: "#FFFFFF",
      popularity: 87
    },
    {
      id: "deliveroo-10", brand: "Deliveroo", mark: "D", title: "£10 Deliveroo credit",
      detail: "A restaurant treat delivered to your door.",
      cost: 1000, value: "£10", category: "food", bg: "#00CCBC", fg: "#0B1F14",
      popularity: 82
    },
    {
      id: "costa-5", brand: "Costa", mark: "C", title: "£5 Costa gift card",
      detail: "A cosy drink and a snack for your next study session.",
      cost: 500, value: "£5", category: "food", bg: "#6D1F2C", fg: "#FFFFFF",
      popularity: 79
    },
    {
      id: "nandos-10", brand: "Nando's", mark: "N", title: "£10 Nando's gift card",
      detail: "For the peri-peri craving after a long revision day.",
      cost: 1000, value: "£10", category: "food", bg: "#171717", fg: "#FFFFFF",
      popularity: 85
    },
    {
      id: "kfc-5", brand: "KFC", mark: "K", title: "£5 KFC voucher",
      detail: "Finger lickin' good fuel for your next topic.",
      cost: 500, value: "£5", category: "food", bg: "#C8102E", fg: "#FFFFFF",
      popularity: 76
    },
    {
      id: "asos-10", brand: "ASOS", mark: "A", title: "£10 ASOS gift card",
      detail: "Refresh your wardrobe without touching your wallet.",
      cost: 1000, value: "£10", category: "style", bg: "#111111", fg: "#FFFFFF",
      popularity: 81
    },
    {
      id: "jd-10", brand: "JD Sports", mark: "JD", title: "£10 JD Sports gift card",
      detail: "Trainers, hoodies and kit for your next session.",
      cost: 1000, value: "£10", category: "style", bg: "#F5D000", fg: "#151515",
      popularity: 78
    },
    {
      id: "nike-10", brand: "Nike", mark: "N", title: "£10 Nike gift card",
      detail: "Just do it — with a little help from your revision.",
      cost: 1000, value: "£10", category: "style", bg: "#151515", fg: "#FFFFFF",
      popularity: 80
    },
    {
      id: "boots-5", brand: "Boots", mark: "B", title: "£5 Boots gift card",
      detail: "Skincare, snacks and everyday essentials.",
      cost: 500, value: "£5", category: "style", bg: "#05054B", fg: "#FFFFFF",
      popularity: 74
    },
    {
      id: "netflix-10", brand: "Netflix", mark: "N", title: "£10 Netflix gift card",
      detail: "Put it towards your next series binge.",
      cost: 1000, value: "£10", category: "streaming", bg: "#E50914", fg: "#FFFFFF",
      popularity: 88
    },
    {
      id: "youtube-1m", brand: "YouTube", mark: "▶", title: "YouTube Premium — 1 month",
      detail: "Ad-free videos, background play and downloads.",
      cost: 1199, value: "1 month", category: "streaming", bg: "#FF0033", fg: "#FFFFFF",
      popularity: 84
    },
    {
      id: "studentbeans-discount", brand: "Student Beans", mark: "SB", title: "Student Beans Plus — 3 months",
      detail: "Extra student discounts on fashion, tech, food and travel.",
      cost: 350, value: "Discounts", category: "discounts", bg: "#FF5B5B", fg: "#FFFFFF",
      popularity: 72
    },
    {
      id: "unidays-discount", brand: "UNiDAYS", mark: "U", title: "Extra student discount drop",
      detail: "Preview voucher for an extra 10% off selected partner deals.",
      cost: 300, value: "10% off", category: "discounts", bg: "#00E0C6", fg: "#0B1F14",
      popularity: 70
    },
    {
      id: "odeon-discount", brand: "Odeon", mark: "O", title: "20% off cinema tickets",
      detail: "A big-screen study break for you and a friend.",
      cost: 250, value: "20% off", category: "discounts", bg: "#111111", fg: "#FFFFFF",
      popularity: 68
    }
  ];

  const quests = [
    { id: "warmup", title: "Warm up", desc: "Answer 12 questions today", icon: "bolt", metric: "questions", target: 12, coins: 60 },
    { id: "combo", title: "On a roll", desc: "Get a 5-answer streak in one session", icon: "flame", metric: "combo", target: 5, coins: 50 },
    { id: "sharp", title: "Sharp shooter", desc: "Score 80%+ in a session of 5+ questions", icon: "target", metric: "sharp", target: 1, coins: 80 },
    { id: "boss", title: "Boss energy", desc: "Defeat a Boss Battle today", icon: "crown", metric: "boss", target: 1, coins: 100 }
  ];

  const badges = [
    { id: "first-steps", name: "First steps", desc: "Finish your first session", icon: "spark", theme: "lime" },
    { id: "hot-streak", name: "On fire", desc: "Reach a 3-day streak", icon: "flame", theme: "coral" },
    { id: "sharp-shooter", name: "Sharp shooter", desc: "Score 90%+ in a session of 8+ questions", icon: "target", theme: "sky" },
    { id: "boss-slayer", name: "Boss slayer", desc: "Win a Boss Battle", icon: "crown", theme: "amber" },
    { id: "century", name: "Century club", desc: "Answer 100 questions", icon: "bookOpen", theme: "lilac" },
    { id: "explorer", name: "Explorer", desc: "Try 3 different subjects", icon: "compass", theme: "mint" },
    { id: "flawless", name: "Flawless", desc: "Get every answer right in a Sprint, Boss or Exam", icon: "trophy", theme: "rose" },
    { id: "coin-collector", name: "Coin collector", desc: "Earn 1,000 coins in total", icon: "coin", theme: "lime" }
  ];

  window.RevoraRewards = {
    categories,
    rewards,
    quests,
    badges,
    pointRate: 100,
    welcomeCoins: 250,
    note: "Preview catalogue: reward partners, values and availability must be confirmed before real fulfilment."
  };
})();
