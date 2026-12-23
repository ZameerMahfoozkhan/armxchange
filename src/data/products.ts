export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category: 'second-hand-weapons' | 'new-weapons' | 'accessories' | 'pellets';
  categoryLabel: string;
  subcategory: 'air-rifles' | 'air-pistols' | 'sights' | 'footwear' | 'accessories' | 'pellets';
  subcategoryLabel: string;
  isPreOwned: boolean;
  conditionGrade: string;
  priceDisplay: string;
  priceValue: number;
  originalPriceDisplay?: string;
  originalPriceValue?: number;
  discountBadge?: string;
  taxNote: string;
  images: string[];
  shortDescription: string;
  fullDescription: string;
  specifications: Record<string, string>;
  conditionDisclosure?: string[];
  includedItems?: string[];
  badge: string;
  inStock: boolean;
  featured?: boolean;
}

// Ordered newest-added first for pre-owned inventory so latest uploads appear at the top.
export const PRODUCTS: Product[] = [
  {
    id: "walther-lg500-itec-e-oct2025-kna1177",
    slug: "october-2025-walther-lg500-itec-e-electronic-air-rifle-kna1177",
    title: "October 2025 Walther LG500 itec E Electronic 10m Match Air Rifle (Cylinder Valid to 10/35 — SN KNA1177)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Oct 2025 Model (Cylinder to 10/35)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg500-itec-e-oct2025-kna1177-1.webp",
      "/images/products/rifles/walther-lg500-itec-e-oct2025-kna1177-2.webp",
      "/images/products/rifles/walther-lg500-itec-e-oct2025-kna1177-3.webp",
      "/images/products/rifles/walther-lg500-itec-e-oct2025-kna1177-4.webp"
    ],
    shortDescription: "Verified October 2025 Walther LG500 itec E electronic 10m match air rifle (SN KNA1177) with black cylinder valid until 10/35 (SN 0121701). Blue cheekpiece, carbon shroud, Visionic rear diopter, hard case & Walther soft rifle bag.",
    fullDescription: "A virtually new latest-generation Walther flagship: authentic October 2025 Walther LG500 itec E electronic 10m competition air rifle manufactured in Germany (receiver clearly engraved 'Made in Germany DE cal. 4,5mm KNA1177 — LG500 PTB06588'). Built on Walther's black anodized itec aluminium chassis with woven carbon-fiber barrel shroud, blue anodized adjustable cheekpiece, blue front barrel trim, adjustable under-forend Walther hand rest, and crisp electronic match trigger (red trigger blade with blue electronic housing and dry-fire F/T selector). Fitted with a precision Visionic rear match diopter on twin-post elevation risers and multi-axis buttplate. Supplied with its original black Walther aluminium air cylinder clearly stamped SN 0121701 and 'Verwendbar bis / useable until: 10/35' (full 10-year ISSF validity through October 2035), plus Walther hard flight case, Walther padded soft rifle bag, tool kit, and accessory box. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG500 itec E (Electronic Trigger)",
      "Manufacture Period / SN": "October 2025 (Serial No. KNA1177 — Made in Germany)",
      "Finish": "Matte Black itec Chassis, Woven Carbon Shroud & Blue Cheekpiece",
      "Cylinder Validity": "Walther Black Cylinder SN 0121701 — Valid to 10/35 (October 2035 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Walther Electronic Match Trigger (Red Blade, F/T Dry-Fire Mode)",
      "Sighting System": "Visionic Rear Match Diopter & Twin-Post Elevation Risers",
      "Included Kit": "Walther Hard Flight Case, Walther Soft Rifle Bag & Accessory Tool Kit",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified German Walther LG500 itec E manufacture engraved 'KNA1177' in near-new October 2025 condition.",
      "Original black Walther compressed air cylinder (SN 0121701) stamped usable until 10/35 (nearly full 10-year ISSF life).",
      "Includes Visionic rear diopter sight, sight risers, Walther hard flight case, and matching Walther padded soft rifle bag.",
      "Electronic trigger, charging system, and pressure retention inspected prior to transfer."
    ],
    includedItems: [
      "October 2025 Walther LG500 itec E Electronic 10m Air Rifle (SN KNA1177)",
      "Factory Walther Black Air Cylinder (SN 0121701 — Valid to 10/35)",
      "Visionic Rear Match Diopter Sight & Elevation Risers",
      "Walther Hard Protective Flight Case & Walther Padded Soft Rifle Bag",
      "Factory Accessory Case & Maintenance Tools"
    ],
    badge: "Oct 2025 / Valid to 10/35",
    inStock: true,
    featured: true,
  },
  {
    id: "morini-cm-200ei-sn11205-01",
    slug: "morini-cm-200ei-electronic-air-pistol-dual-cylinders-sn11205",
    title: "Morini CM 200 EI Electronic 10m Match Air Pistol (Carbon Barrel / Dual Orange & Silver Cylinders — SN 11205)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Grade A / Dual Cylinders (SN 11205)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-200ei-sn11205-1.webp",
      "/images/products/pistols/morini-cm-200ei-sn11205-2.webp",
      "/images/products/pistols/morini-cm-200ei-sn11205-3.webp"
    ],
    shortDescription: "Verified pre-owned Swiss Morini CM 200 EI flagship electronic 10m match air pistol (SN 11205) featuring carbon-wrapped barrel shroud, MC 200 compensator, gold electronic trigger, dual anodized orange & champagne-silver cylinders, carbon-inlaid walnut grip & Morini hard case.",
    fullDescription: "Morini's Olympic flagship 10m match pistol: verified pre-owned Morini CM 200 EI electronic competition air pistol crafted in Switzerland (receiver engraved 'Cal. 4.5/.177 F — MADE IN SWITZERLAND — 11205'). Engineered with Morini's signature woven carbon-fiber barrel jacket, ported 'MC 200' muzzle compensator, deep blue anodized precision frame, and frictionless electronic trigger with gold trigger blade. Supplied with TWO factory Morini compressed air cylinders (one anodized vibrant orange, one champagne-silver), carbon-inlaid right-hand walnut anatomical grip bearing an official 27th A.I.K.S.S. Inter-School Shooting Championship Equipment Control seal (#05638), brass fill adapter, black Morini factory tool box, and original gold-crest Morini hard flight case (lid interior decorated with removable anime stickers). Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 200 EI (Electronic Match Flagship)",
      "Origin / Serial No.": "Made in Switzerland — Serial No. 11205",
      "Finish & Barrel": "Blue Anodized Receiver, Woven Carbon Barrel Shroud & MC 200 Compensator",
      "Cylinders": "Dual Morini Cylinders (Anodized Orange + Champagne Silver)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Morini Electronic Match Trigger (Gold Trigger Blade)",
      "Grip": "Right-Hand Cesare Morini Walnut Match Grip with Carbon Inlay",
      "Equipment Control": "27th A.I.K.S.S. Inter-School Shooting Championship (#05638)",
      "Included Kit": "Dual Cylinders, Brass Fill Adapter, Morini Tool Box & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss Morini CM 200 EI manufacture bearing engraved serial number 11205.",
      "Supplied with TWO factory cylinders (orange + champagne-silver), brass fill adapter, and black Morini tool box.",
      "Carbon-inlaid walnut grip in clean competition condition with verified Equipment Control seal (#05638).",
      "Original Morini gold-crest hard case has decorative vinyl stickers applied inside the lid liner (purely cosmetic)."
    ],
    includedItems: [
      "Morini CM 200 EI Electronic 10m Match Air Pistol (SN 11205)",
      "2x Factory Morini Air Cylinders (Orange & Champagne-Silver)",
      "Brass Fill Adapter & Morini Black Tool Box",
      "Original Morini Gold-Crest Hard Flight Case"
    ],
    badge: "CM 200 EI / Dual Cylinders",
    inStock: true,
    featured: true,
  },
  {
    id: "morini-cm-162ei-titanium-2023-sp-02",
    slug: "2023-morini-cm-162ei-titanium-electronic-air-pistol-dual-cylinders-sp-grip",
    title: "2023 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Dual Titanium Cylinders / S&P Grip)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Grade A / 2023 Titanium (Dual Cylinders)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-2023-sp-1.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Morini CM 162 EI Titanium Edition electronic 10m match air pistol with slate-titanium anodized frame, gold electronic trigger, dual matching titanium cylinders, and custom S&P ergonomic walnut match grip.",
    fullDescription: "A crisp 2023 Swiss Titanium-series competition pistol: authentic pre-owned 2023 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (receiver engraved 'MORINI® CM 162 EI' with matching Titanium ported 'CM MORINI' barrel compensator and gold electronic trigger blade). Supplied with TWO matching slate-titanium Morini Competition Arm S.A. Swiss-made compressed air cylinders offering extended ISSF competition validity through 2033, and upgraded with a sculpted blonde walnut S&P ergonomic match grip featuring an adjustable palm shelf. Electronic trigger crispness, 500g ISSF trigger compliance, and dual-cylinder pressure seals inspected directly by ArmsXchange. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition (Electronic)",
      "Manufacture Year": "2023 Model (Made in Switzerland)",
      "Finish": "Slate-Titanium Anodized Receiver & Ported CM Morini Compensator",
      "Cylinder Validity": "Dual Matching Slate-Titanium Morini Cylinders (2023 Cycle — Valid to 2033)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Morini Electronic Match Trigger (Gold Trigger Blade)",
      "Grip": "Upgraded S&P Ergonomic Walnut Match Grip (Adjustable Palm Shelf)",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2023 Morini CM 162 EI Titanium Edition with clean slate-titanium frame and compensator finish.",
      "Supplied with TWO matching slate-titanium Morini Swiss-made cylinders.",
      "Fitted with an aftermarket S&P sculpted walnut match grip (clean wood grain, minor decorative Anschütz decal on trigger guard)."
    ],
    includedItems: [
      "2023 Morini CM 162 EI Titanium Edition Electronic Air Pistol",
      "2x Matching Slate-Titanium Morini Air Cylinders",
      "Upgraded S&P Ergonomic Walnut Match Grip",
      "Protective Carrying Case"
    ],
    badge: "2023 Titanium / Dual Cyls",
    inStock: true,
    featured: false,
  },
  {
    id: "walther-lg400-e-monotec-2023-02",
    slug: "2023-walther-lg400-e-monotec-electronic-air-rifle-carbon-shroud",
    title: "2023 Walther LG400-E Monotec Electronic 10m Match Air Rifle (Carbon Shroud / Hard Flight Case)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Grade A / 2023 Electronic Monotec",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-e-monotec-2023-carbon-1.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Walther LG400-E Monotec electronic 10m competition air rifle featuring Monotec free-floating silver barrel bridge, woven silver-carbon barrel jacket, red electronic trigger blade, sight elevation riser & hard case.",
    fullDescription: "Walther's elite zero-tension chassis platform: verified pre-owned 2023 Walther LG400-E Monotec electronic 10m match air rifle manufactured in Germany (breech engraved 'electronic'). Built around Walther's vibration-isolating silver Monotec free-floating barrel bridge paired with a silver-weave carbon-fiber LG400 barrel shroud, black anodized carrier stock, red electronic match trigger shoe, contoured black anatomical grip, brushed silver cheekpiece, rear sight elevation riser block, and multi-adjustable buttplate. Bearing verified championship equipment control decals and packed securely in bubble wrap inside its protective black hard rifle case with factory documentation and safety flag. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400-E Monotec (Electronic Trigger)",
      "Manufacture Year": "2023 Model (Made in Germany)",
      "Finish & Barrel": "Black Chassis, Silver Monotec Bridge & Silver-Weave Carbon Shroud",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Walther Electronic Match Trigger (Red Trigger Shoe)",
      "Hardware": "Silver Cheekpiece, Rear Sight Elevation Riser & Multi-Axis Buttplate",
      "Included Kit": "Hard Flight Case, Safety Flag & Factory Paperwork",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2023 Walther LG400-E Monotec electronic match rifle with clean receiver and Monotec bridge.",
      "Includes rear sight elevation block, silver cheekpiece, black ergonomic grip, and hard flight case.",
      "Electronic trigger battery/charger and cylinder validity verified directly during WhatsApp inspection."
    ],
    includedItems: [
      "2023 Walther LG400-E Monotec Electronic 10m Air Rifle",
      "Rear Sight Elevation Riser Block & Safety Flag",
      "Protective Molded Hard Rifle Flight Case"
    ],
    badge: "2023 Monotec Electronic",
    inStock: true,
    featured: false,
  },
  {
    id: "morini-cm-162ei-titanium-2022-xs-sn2016670",
    slug: "2022-morini-cm-162ei-titanium-electronic-air-pistol-size-xs-sn2016670",
    title: "2022 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Size XS Grip / Dual Titanium Cylinders — SN 2016670)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Grade A / Rare Size XS Grip (SN 2016670)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-2022-xs-sn2016670-1.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-xs-sn2016670-2.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-xs-sn2016670-3.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-xs-sn2016670-4.webp"
    ],
    shortDescription: "Rare Size XS grip verified 2022 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (SN 2016670) with dual silver-titanium cylinders (SN 70488, valid to 2032), KSS Memorial 2024 & 2025 Bhopal control seals & Morini case.",
    fullDescription: "A highly sought-after junior and youth-fit Swiss flagship: verified pre-owned 2022 Morini CM 162 EI Titanium Edition electronic 10m match air pistol manufactured in Switzerland (brushed titanium receiver engraved 'MADE IN SWITZERLAND — 2016670'). Fitted with a rare factory-stamped Size XS (Extra Small) right-hand Cesare Morini walnut anatomical grip — ideal for junior, sub-junior, and smaller-handed pistol athletes who normally struggle to find factory XS Morini grips in India. Equipped with Morini's gold-blade electronic trigger, ported Titanium 'CM MORINI' compensator, and TWO matching silver-titanium Swiss-made Morini compressed air cylinders (cylinder S.Nr. 70488, 2022 cycle valid through 2032 under ISSF 10-year rules). Carries verified national Equipment Control seals from both the 22nd (June 2024) and XXIII (April–May 2025) Kumar Surendra Singh Memorial Shooting Championships at MP Shooting Academy, Bhopal. Supplied with brass fill adapter and Morini protective hard case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition (Electronic)",
      "Manufacture Year / SN": "2022 (Serial No. 2016670 — Made in Switzerland)",
      "Finish": "Brushed Titanium Receiver & Ported CM Morini Compensator",
      "Cylinder Validity": "Dual Silver-Titanium Morini Cylinders (S.Nr. 70488 — Valid to 2032 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Morini Electronic Match Trigger (Gold Trigger Blade)",
      "Grip": "Factory-Stamped Size XS (Extra Small) Right-Hand Cesare Morini Walnut Grip",
      "Equipment Control": "22nd (2024) & XXIII (2025) KSS Memorial Bhopal Weapon Control Seals",
      "Included Kit": "Dual Titanium Cylinders, Brass Fill Adapter & Morini Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss Morini CM 162 EI Titanium Edition engraved serial number 2016670.",
      "Rare factory-stamped Size XS (Extra Small) right-hand walnut grip — crisp stippling and clean battery baseplate.",
      "Supplied with TWO matching silver-titanium Morini cylinders (S.Nr. 70488, valid through 2032).",
      "Proven competition pedigree bearing 2024 & 2025 KSS Memorial Bhopal Weapon Control seals."
    ],
    includedItems: [
      "2022 Morini CM 162 EI Titanium Edition Electronic Air Pistol (SN 2016670)",
      "2x Matching Silver-Titanium Morini Air Cylinders (Valid to 2032)",
      "Factory-Stamped Size XS Right-Hand Morini Walnut Grip",
      "Brass Fill Adapter & Morini Hard Flight Case"
    ],
    badge: "2022 Titanium / Rare XS Grip",
    inStock: true,
    featured: false,
  },
  {
    id: "steyr-evo-10-silver-2020-m-765845",
    slug: "2020-steyr-evo-10-mechanical-air-pistol-silver-dual-cylinders-size-m-765845",
    title: "2020 Steyr evo 10 Mechanical 10m Match Air Pistol (Silver / Dual Silver Cylinders / Size M S&P Grip — SN 765845)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Grade A / 2020 Model (Size M Grip — SN 765845)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/steyr-evo-10-silver-2020-m-765845-1.webp",
      "/images/products/pistols/steyr-evo-10-silver-2020-m-765845-2.webp",
      "/images/products/pistols/steyr-evo-10-silver-2020-m-765845-3.webp"
    ],
    shortDescription: "Verified pre-owned 2020 Steyr evo 10 mechanical 10m match air pistol in silver finish (SN 765845) with dual silver cylinders, Size M right-hand S&P walnut grip, 2025–2026 national control seals & original green Steyr hard case.",
    fullDescription: "A competition-proven Austrian Olympic match pistol: authentic pre-owned 2020 Steyr evo 10 mechanical 10m air pistol manufactured by Steyr Sport Austria (receiver clearly stamped 'evo 10 STEYR SPORT AUSTRIA — CAL. 4.5/.177 — 765845'). Finished in classic satin silver anodized aluminium with Steyr's patented tungsten recoil stabilizer, eight-port vented barrel shroud, and crisp mechanical match trigger. Supplied with TWO matching silver Steyr compressed air cylinders (2020 cycle — ISSF valid through 2030), an ergonomic Right-Hand Size M S&P walnut grip carrying recent verified Equipment Control seals (0755 India Open Competition Bhopal Oct 2026, 43rd North Zone Dehradun, and All India G.V. Mavalankar Shooting Championship Oct–Nov 2025), green chamber safety flag, and original green velour-lined Steyr Sport hard flight case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Steyr evo 10 (Mechanical Trigger — Silver Edition)",
      "Manufacture Year / SN": "2020 (Serial No. 765845 — Made in Austria)",
      "Finish": "Satin Silver Anodized Receiver & Vented Shroud",
      "Cylinder Validity": "Dual Matching Silver Steyr Cylinders (2020 Cycle — Valid to 2030 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Steyr Mechanical Precision Match Trigger (500g ISSF Compliant)",
      "Grip": "Right-Hand Size M S&P Walnut Ergonomic Match Grip",
      "Equipment Control": "India Open Bhopal 2026, 43rd North Zone & G.V. Mavalankar 2025 Seals",
      "Included Kit": "Dual Silver Cylinders, Green Safety Flag & Original Green Steyr Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Austrian Steyr evo 10 mechanical pistol engraved serial number 765845.",
      "Supplied with TWO matching silver Steyr compressed air cylinders inside original green Steyr hard case.",
      "Right-Hand Size M S&P walnut grip shows normal match handling and verified 2025–2026 competition control seals."
    ],
    includedItems: [
      "2020 Steyr evo 10 Mechanical Silver Air Pistol (SN 765845)",
      "2x Matching Silver Steyr Air Cylinders",
      "Right-Hand Size M S&P Walnut Grip & Chamber Safety Flag",
      "Original Green Steyr Sport Hard Flight Case"
    ],
    badge: "2020 Silver / Size M / Dual Cyls",
    inStock: true,
    featured: false,
  },
  {
    id: "walther-lg400-e-alutec-2020-040499",
    slug: "2020-walther-lg400-e-alutec-electronic-air-rifle-carbon-shroud",
    title: "2020 Walther LG400-E Alutec Electronic 10m Match Air Rifle (Carbon Shroud / Cylinder to 11/29)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Grade A / 2020 Electronic (Cylinder to 11/29)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-e-alutec-2020-040499-1.webp",
      "/images/products/rifles/walther-lg400-e-alutec-2020-040499-2.webp"
    ],
    shortDescription: "Verified pre-owned 2020 Walther LG400-E Alutec electronic 10m match air rifle in silver anodized aluminium with woven carbon-fiber barrel shroud, black Walther cylinder (SN 040499, valid to 11/29) & hard flight case.",
    fullDescription: "A sharp German electronic target rifle: verified pre-owned 2020 Walther LG400-E Alutec electronic 10m match air rifle in satin silver anodized aluminium paired with Walther's lightweight woven carbon-fiber barrel jacket. Combines Walther's equalizer magnetic absorber, crisp electronic match trigger, adjustable cheekpiece, forend rest, and multi-axis buttplate. Equipped with a black Walther aluminium compressed air cylinder clearly stamped SN 040499 and 'Verwendbar bis / useable until: 11/29' (ISSF competition valid through November 2029) and supplied with a protective black molded hard rifle flight case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400-E Alutec (Electronic Trigger)",
      "Manufacture Year": "2020 Model (Made in Germany)",
      "Finish & Barrel": "Silver Anodized Alutec Chassis & Woven Carbon-Fiber Barrel Shroud",
      "Cylinder Validity": "Walther Black Cylinder SN 040499 — Valid to 11/29 (November 2029 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Walther Electronic Match Trigger",
      "Included Kit": "Walther Black Cylinder (11/29) & Hard Protective Rifle Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2020 Walther LG400-E Alutec electronic rifle with clean silver chassis and woven carbon barrel jacket.",
      "Black Walther compressed air cylinder (SN 040499) stamped usable until 11/29 — valid for ISSF & NRAI nationals.",
      "Includes hard protective flight case; electronic trigger and battery pack checked prior to dispatch."
    ],
    includedItems: [
      "2020 Walther LG400-E Alutec Electronic 10m Match Air Rifle",
      "Factory Walther Black Air Cylinder (SN 040499 — Valid to 11/29)",
      "Protective Black Molded Hard Rifle Case"
    ],
    badge: "2020 Electronic / Valid to 11/29",
    inStock: true,
    featured: false,
  },
  {
    id: "morini-cm-162ei-2020-size-s-sn35750",
    slug: "2020-morini-cm-162ei-electronic-air-pistol-red-cylinder-size-s-sn35750",
    title: "2020 Morini CM 162 EI Electronic 10m Match Air Pistol (Red Cylinder / Size S Grip — SN 35750)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Grade A / 2020 Model (Size S Grip — SN 35750)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-2020-s-sn35750-1.webp",
      "/images/products/pistols/morini-cm-162ei-2020-s-sn35750-2.webp",
      "/images/products/pistols/morini-cm-162ei-2020-s-sn35750-3.webp",
      "/images/products/pistols/morini-cm-162ei-2020-s-sn35750-4.webp"
    ],
    shortDescription: "Verified pre-owned 2020 Morini CM 162 EI electronic 10m match air pistol (SN 35750) in classic black & deep anodized red finish with gold electronic trigger, Size S right-hand Cesare Morini walnut grip & hard case.",
    fullDescription: "A clean, responsive Swiss electronic match pistol tailored for smaller hands: authentic pre-owned 2020 Morini CM 162 EI electronic 10m air pistol manufactured in Switzerland (black receiver clearly engraved 'Cal. 4.5/.177 F — MADE IN SWITZERLAND — 35750'). Paired with Morini's signature gold-blade electronic match trigger, black ported 'CM MORINI' compensator, deep anodized red compressed air cylinder (2020 cycle — ISSF valid through 2030), and a Small (Size S) right-hand Cesare Morini walnut grip with crisp palm stippling and clean battery switch recess. Includes Morini protective hard case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI (Electronic Trigger)",
      "Manufacture Year / SN": "2020 (Serial No. 35750 — Made in Switzerland)",
      "Finish": "Black Anodized Frame & Deep Red Anodized Cylinder",
      "Cylinder Validity": "2020 Cycle Red Morini Cylinder (Valid to 2030 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Morini Electronic Match Trigger (Gold Trigger Blade)",
      "Grip": "Small (Size S) Right-Hand Cesare Morini Walnut Match Grip",
      "Included Kit": "Morini Hard Carrying Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss Morini CM 162 EI engraved serial number 35750 with clean black anodized finish.",
      "Deep anodized red Morini air cylinder cleanly maintained with clear sight picture and crisp gold electronic trigger.",
      "Right-Hand Size S Cesare Morini walnut grip shows light natural palm wear with clean structural wood and working battery switch."
    ],
    includedItems: [
      "2020 Morini CM 162 EI Electronic 10m Air Pistol (SN 35750)",
      "Anodized Red Morini Air Cylinder",
      "Size S Right-Hand Cesare Morini Walnut Grip",
      "Protective Carrying Case"
    ],
    badge: "2020 / Size S Grip / Red Cyl",
    inStock: true,
    featured: false,
  },
  {
    id: "walther-lg400-anatomic-2019-01",
    slug: "2019-walther-lg400-anatomic-blue-laminate-air-rifle",
    title: "2019 Walther LG400 Anatomic 10m Match Air Rifle (Blue Laminate / Walther Diopter & Riser)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Grade B+ / 2019 Anatomic (Diopter Included)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2019-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2019-2.webp",
      "/images/products/rifles/walther-lg400-anatomic-2019-3.webp"
    ],
    shortDescription: "Verified pre-owned 2019 Walther LG400 Anatomic 10m match air rifle in blue laminated wood with Walther match rear diopter, twin-post sight elevation risers, cheekpiece balance weights, custom-puttied grip & hard flight case.",
    fullDescription: "A high-value national-calibre German target rifle: verified pre-owned 2019 Walther LG400 Anatomic 10m mechanical match air rifle built on Walther's iconic vibration-damping blue laminated wooden stock. Equipped with a Walther precision rear match diopter mounted on twin-post sight elevation risers, adjustable cheekpiece with added rear balance weights, forend palm shelf, multi-axis aluminum buttplate, and mechanical two-stage match trigger. Disclosed transparently: the pistol grip has custom molded shooter putty applied for ergonomic palm contouring (easily replaceable with any standard Walther LG400 grip if preferred). Supplied inside a black egg-foam protective hard rifle case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical Trigger)",
      "Manufacture Year": "2019 Model (Made in Germany)",
      "Stock": "Blue Laminated Wood Anatomic Stock",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Sighting System": "Walther Match Rear Diopter & Twin-Post Elevation Risers Included",
      "Trigger & Balance": "Mechanical Two-Stage Match Trigger & Cheekpiece Balance Weights",
      "Included Kit": "Walther Rear Diopter, Sight Risers & Black Egg-Foam Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2019 Walther LG400 Anatomic blue laminate match rifle with smooth mechanical action.",
      "Transparent cosmetic disclosure: grip carries custom molded palm putty (replaceable with any standard LG400 grip) and cheekpiece edge shows light range wear.",
      "Includes Walther match rear diopter sight, sight elevation risers, and protective egg-foam hard case."
    ],
    includedItems: [
      "2019 Walther LG400 Anatomic 10m Match Air Rifle (Blue Laminate)",
      "Walther Match Rear Diopter Sight & Twin-Post Elevation Risers",
      "Black Molded Egg-Foam Hard Rifle Case"
    ],
    badge: "2019 Anatomic / Diopter Kit",
    inStock: true,
    featured: false,
  },
  {
    id: "morini-cm-200ei-2018-sn10141",
    slug: "2018-morini-cm-200ei-electronic-air-pistol-dual-cylinders-sn10141",
    title: "2018 Morini CM 200 EI Electronic 10m Match Air Pistol (Carbon Barrel / Dual Cylinders — SN 10141)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Grade A / 2018 CM 200 EI (Dual 2028 Cyls)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-200ei-2018-sn10141-1.webp"
    ],
    shortDescription: "Verified pre-owned 2018 Morini CM 200 EI electronic 10m match air pistol (SN 10141) with woven carbon barrel shroud, dual anodized gold-chartreuse & orange 2018 cylinders (valid to 2028), carbon-inlaid walnut grip & Morini red-accent hard case.",
    fullDescription: "A competition-ready Swiss flagship at pre-owned value: authentic 2018 Morini CM 200 EI electronic 10m match air pistol manufactured in Switzerland (blue receiver engraved 'MADE IN SWITZERLAND — 10141'). Features Morini's ultra-light woven carbon-fiber barrel shroud, ported 'MC 200' compensator, crisp electronic match trigger, and carbon-inlaid right-hand Cesare Morini walnut grip carrying an official 42nd North Zone 2023 Weapon Control seal. Supplied with TWO matching factory Morini cylinders (gold-chartreuse + anodized orange stamped '2018 - 0.08L', valid through 2028 under ISSF 10-year rules), factory Morini black tool box, and original red-accented Morini hard flight case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 200 EI (Electronic Match Flagship)",
      "Manufacture Year / SN": "2018 (Serial No. 10141 — Made in Switzerland)",
      "Finish & Barrel": "Blue Anodized Frame, Woven Carbon Barrel Shroud & MC 200 Compensator",
      "Cylinder Validity": "Dual Morini Cylinders (Gold-Chartreuse + Orange 2018-0.08L — Valid to 2028 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Morini Electronic Match Trigger",
      "Grip": "Right-Hand Cesare Morini Walnut Match Grip with Carbon Inlay",
      "Equipment Control": "42nd North Zone 2023 Weapon Control Seal",
      "Included Kit": "Dual Cylinders, Morini Black Tool Box & Red-Accent Morini Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2018 Swiss Morini CM 200 EI engraved serial number 10141.",
      "Supplied with TWO factory cylinders (orange cylinder clearly stamped 2018 - 0.08L, valid through 2028).",
      "Carbon-inlaid walnut grip cleanly preserved with 42nd North Zone 2023 Weapon Control seal inside original red-accent Morini case."
    ],
    includedItems: [
      "2018 Morini CM 200 EI Electronic 10m Match Air Pistol (SN 10141)",
      "2x Factory Morini Air Cylinders (Gold-Chartreuse & Orange — Valid to 2028)",
      "Original Morini Black Tool Box",
      "Original Red-Accent Morini Hard Flight Case"
    ],
    badge: "2018 CM 200 EI / Dual Cyls",
    inStock: true,
    featured: false,
  },
  {
    id: "walther-lg400-anatomic-2018-01",
    slug: "2018-walther-lg400-anatomic-custom-finish-air-rifle",
    title: "2018 Walther LG400 Anatomic 10m Match Air Rifle (Custom Splatter Finish / Carbon Shroud & Hard Case)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Grade B+ / 2018 Custom Finish",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2018-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2018-2.webp",
      "/images/products/rifles/walther-lg400-anatomic-2018-3.webp",
      "/images/products/rifles/walther-lg400-anatomic-2018-4.webp"
    ],
    shortDescription: "Verified pre-owned 2018 Walther LG400 Anatomic 10m match air rifle featuring custom black/white splatter-painted laminate stock, woven carbon-fiber barrel shroud, blue cheekpiece, sight elevation riser, multi-axis buttplate & hard case.",
    fullDescription: "A distinctive, budget-friendly entry into German Olympic 10m rifle hardware: verified pre-owned 2018 Walther LG400 Anatomic mechanical match air rifle built on Walther's vibration-absorbing Anatomic wooden chassis customized in a bold black-and-white splatter finish. Fitted with a lightweight woven carbon-fiber barrel shroud, silver LG 400 receiver housing, crisp two-stage mechanical match trigger, blue adjustable cheekpiece, rear sight elevation riser block, black forend palm rest, and multi-axis aluminum match buttplate. Supplied inside a black egg-foam protective hard rifle case with safety cord. Ideal for state and national junior shooters seeking authentic Walther LG400 accuracy at accessible pre-owned pricing. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical Trigger)",
      "Manufacture Year": "2018 Model (Made in Germany)",
      "Stock & Finish": "Custom Black/White Splatter-Finish Anatomic Stock & Blue Cheekpiece",
      "Barrel Jacket": "Woven Carbon-Fiber Barrel Shroud",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger": "Walther Mechanical Two-Stage Match Trigger",
      "Hardware": "Sight Elevation Riser Block, Forend Rest & Multi-Axis Aluminum Buttplate",
      "Included Kit": "Black Egg-Foam Protective Hard Rifle Case & Safety Cord",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2018 German Walther LG400 Anatomic mechanical rifle with woven carbon-fiber barrel shroud.",
      "Transparent cosmetic disclosure: Anatomic wooden stock features custom splatter paint finish and previous shooter decals on the forend.",
      "Supplied with rear sight elevation block, blue cheekpiece, multi-axis buttplate, and black egg-foam hard flight case."
    ],
    includedItems: [
      "2018 Walther LG400 Anatomic 10m Match Air Rifle (Custom Finish)",
      "Rear Sight Elevation Riser Block & Safety Flag Cord",
      "Black Egg-Foam Molded Hard Rifle Case"
    ],
    badge: "2018 Anatomic / Carbon Shroud",
    inStock: true,
    featured: false,
  },
  {
    id: "feinwerkbau-900-alu-june-2026-01",
    slug: "june-2026-feinwerkbau-900-alu-match-air-rifle-ice-blue-complete-kit",
    title: "June 2026 Feinwerkbau 900 Alu Match Air Rifle (Ice-Blue / Silver Chassis — Complete Boxed Kit)",
    brand: "Feinwerkbau",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / June 2026 Model (Valid to 06/2036)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-june-2026-1.webp",
      "/images/products/rifles/feinwerkbau-900-alu-june-2026-2.webp"
    ],
    shortDescription: "Verified June 2026 Feinwerkbau 900 Alu 10m match air rifle (Made in Germany) in Ice-Blue/Silver anodized finish. Complete boxed kit with skeletonized sight risers, FWB match diopter & front tunnel, FWB hex multi-tool, factory accessory box, weights, sealed spares & hard case.",
    fullDescription: "A virtually brand-new current-cycle German Olympic flagship: authentic June 2026 Feinwerkbau 900 Alu 10m match air rifle manufactured in Oberndorf, Germany (breech marked 'LG Mod. 900 — Cal. 4.5/.177 F'). Finished in Feinwerkbau's striking Ice-Blue / Slate-Silver anodized aluminium stock paired with a matte silver receiver housing, integrated maintenance-free recoil absorber, precision two-stage mechanical match trigger, and polished stainless-steel match barrel tube. Fitted with matching skeletonized sight elevation risers, twin-post black and silver adjustable forend palm rest, contoured black anatomical grip, multi-axis Feinwerkbau match buttplate, and precision adjustable cheekpiece. Supplied as a complete turnkey package inside the original black molded egg-foam hard rifle case with Feinwerkbau match rear diopter sight, front sight tunnel, Feinwerkbau folding hex multi-tool, factory black accessory case containing stainless balance weights, fill adapter, sealed factory spare-parts packets, and protective barrel foam sleeve. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Feinwerkbau 900 Alu (LG Mod. 900 — Mechanical)",
      "Manufacture Period": "June 2026 (Made in Germany — Cal. 4.5/.177 F)",
      "Finish": "Ice-Blue / Slate-Silver Anodized Aluminium Chassis & Silver Receiver",
      "Cylinder Validity": "June 2026 Cycle — ISSF 10-Year Validity to June 2036 (Inspected)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger & Absorber": "FWB 900 Precision Match Trigger & Integrated Maintenance-Free Absorber",
      "Sighting System": "Feinwerkbau Match Diopter Rear Sight, Front Tunnel & Skeletonized Risers",
      "Included Kit": "FWB Folding Hex Multi-Tool, Factory Accessory Box, Weights, Sealed Spares & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified German Feinwerkbau 900 Alu manufacture ('LG Mod. 900 — Cal. 4.5/.177 F') in mint June 2026 condition.",
      "Ice-Blue/Slate-Silver anodized frame, polished barrel tube, trigger assembly, and receiver clean with negligible handling wear.",
      "Includes matching skeletonized sight elevation risers, FWB match rear diopter, front sight tunnel, and original Feinwerkbau folding hex multi-tool.",
      "Delivered in original black egg-foam hard flight case with black factory accessory box, stainless weights, adapter, and sealed factory spares."
    ],
    includedItems: [
      "June 2026 Feinwerkbau 900 Alu 10m Match Air Rifle (Ice-Blue / Silver)",
      "Feinwerkbau Match Diopter Rear Sight, Front Sight Tunnel & Skeletonized Elevation Risers",
      "Original Feinwerkbau Folding Hex Key Multi-Tool",
      "Factory Black Accessory Box with Balance Weights, Fill Adapter & Sealed Spares",
      "Original Black Molded Egg-Foam Protective Rifle Hard Case"
    ],
    badge: "June 2026 / Complete Kit",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-titanium-2022-sn2017225",
    slug: "2022-morini-cm-162ei-titanium-electronic-air-pistol-size-m-sn2017225",
    title: "2022 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Size M Grip / Dual 2033 Digital Cylinders — SN 2017225)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 2022 Model (Size M Grip — 2033 Digital Cyls)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-1.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-2.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-3.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-4.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-5.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-6.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2022-m-sn2017225-7.webp"
    ],
    shortDescription: "Verified pre-owned 2022 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (SN 2017225, Size M RH grip). Dual Titanium Digital LCD 200-bar cylinders (2023/A valid to 2033), XXIV KSS Memorial 2026 New Delhi (#3987), AHG trigger seal, tool box & hard case.",
    fullDescription: "A premier Swiss digital-gauge Titanium competition pistol: authentic 2022 Morini CM 162 EI Titanium Edition electronic 10m match air pistol manufactured in Switzerland (Serial No. 2017225, engraved 'MORINI® CM 162 EI — MADE IN SWITZERLAND'). Finished in Morini's Titanium grey anodized receiver housing paired with a ported Titanium 'CM MORINI' barrel compensator and friction-free electronic match trigger with gold trigger blade. Equipped with TWO matching Titanium Morini Competition Digital LCD 200-bar compressed air cylinders both clearly stamped '2023/A - 0.08L' (ISSF competition valid through 2033, featuring push-button digital pressure readouts). Fitted with a Medium (Size M) right-hand Cesare Morini sculpted anatomical walnut grip with stippled palm zone carrying the official Equipment Control seal (#3987) from the XXIV Kumar Surendra Singh Memorial Shooting Championship (DKSSR New Delhi, April–May 2026). Complete inside the original black molded Morini protective flight case with gold emblem, padded velvet dust sleeve, and black Morini tool box. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition (Electronic)",
      "Manufacture Year / SN": "2022 (Serial No. 2017225 — Made in Switzerland)",
      "Finish": "Titanium Grey Anodized Receiver & Ported CM Morini Compensator",
      "Cylinder Validity": "Dual Titanium Digital LCD 200 bar Cylinders (Stamped 2023/A — Valid to 2033 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger & Gauge": "Electronic Trigger (Gold Blade) with Dual Digital LCD Manometer Displays",
      "Grip": "Medium (Size M) Right-Hand Cesare Morini Walnut Match Grip",
      "Equipment Control": "XXIV Kumar Surendra Singh Memorial May 2026 (DKSSR New Delhi, #3987)",
      "Included Kit": "Dual 2023/A Digital Cylinders, Morini Tool Box, Padded Dust Sleeve & Gold-Crest Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss manufacture ('MADE IN SWITZERLAND') bearing engraved serial number 2017225 on Titanium frame.",
      "Supplied with TWO Titanium Morini Digital LCD 200-bar cylinders stamped '2023/A - 0.08L' (ISSF competition valid until 2033).",
      "Medium (Size M) right-hand walnut match grip in sharp condition with verified May 2026 KSS Memorial New Delhi (#3987) inspection seal.",
      "Includes original black Morini flight case with gold emblem, inner dust sleeve, and Morini tool box."
    ],
    includedItems: [
      "2022 Morini CM 162 EI Titanium Edition Electronic Air Pistol (SN 2017225)",
      "2x Factory Titanium Morini Digital LCD 200-Bar Air Cylinders (2023/A — Valid to 2033)",
      "Original Morini Black Tool Box & Velvet Dust Cover Sleeve",
      "Original Black Molded Morini Protective Hard Flight Case"
    ],
    badge: "2022 Titanium / Size M / Dual 2033",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-e-monotec-2023-01",
    slug: "2023-walther-lg400-e-monotec-electronic-air-rifle",
    title: "2023 Walther LG400-E Monotec Electronic 10m Match Air Rifle (USB Charger Kit & Case)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / 2023 Model (Monotec E-Trigger)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-e-monotec-2023-1.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2023-2.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Walther LG400-E Monotec electronic 10m match air rifle (Made in Germany). Features decoupled silver Monotec suspension bridge, electronic trigger with charger & USB cable, Walther diopter sights on risers, brass fill adapter & hard case.",
    fullDescription: "A precision-engineered German electronic competition rifle: authentic 2023 Walther LG400-E Monotec 10m match air rifle built on Walther's stress-free decoupled 'monotec' barrel-suspension bridge and silver woven carbon barrel jacket with aluminum Walther LG400 muzzle sleeve. Equipped with Walther's electronic match trigger (E-trigger), silver match rear diopter sight and front sight tunnel mounted on twin-post elevation risers, multi-axis articulated aluminum buttplate, adjustable cheekpiece, and ergonomic contoured match grip. Delivered complete inside a black egg-crate foam hard protective rifle case with Walther electronic battery charger, USB charging cable, brass cylinder filling adapter, folding Walther hex key set, transparent sight accessory box, and mounted black compressed air cylinder. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400-E Monotec (Electronic)",
      "Manufacture Year": "2023 (Made in Germany — Carl Walther Ulm)",
      "Cylinder Validity": "Mounted Black Walther 200 bar Compressed Air Cylinder (Inspected)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Walther Electronic Match Trigger (E-Trigger) with USB Charger & Cable",
      "Chassis Architecture": "Decoupled Silver Monotec Barrel-Suspension Bridge & Carbon Barrel Jacket",
      "Sighting System": "Walther Match Diopter Rear Sight & Front Tunnel on Twin-Post Silver Risers",
      "Included Kit": "Charger, USB Cable, Brass Fill Adapter, Walther Hex Toolkit, Sight Box & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic German Walther LG400 Monotec electronic competition rifle featuring decoupled silver barrel bridge.",
      "Includes Walther electronic trigger battery charger, USB charging cable, and mounted black compressed air cylinder.",
      "Equipped with Walther match diopter rear sight, front tunnel, twin-post risers, adjustable cheekpiece, and multi-axis buttplate.",
      "Supplied inside egg-crate foam hard rifle travel case with brass charging adapter, folding hex tool kit, and accessory box."
    ],
    includedItems: [
      "2023 Walther LG400-E Monotec Electronic 10m Match Air Rifle",
      "Mounted Black Walther Compressed Air Cylinder",
      "Walther Match Diopter Rear Sight, Front Sight Tunnel & Silver Elevation Risers",
      "Walther Electronic Trigger Power Charger, USB Cable & Brass Fill Adapter",
      "Walther Folding Hex Toolkit, Accessory Box & Egg-Foam Hard Rifle Case"
    ],
    badge: "2023 Monotec E / Charger Kit",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-itec-e-2025-kma0881",
    slug: "2025-walther-lg500-itec-e-electronic-air-rifle-kma0881",
    title: "2025 Walther LG500 itec E Electronic 10m Match Air Rifle (Blue Sight Trim / BTe Trigger — SN KMA0881)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / 2025 Model (Selection Trial Verified — SN KMA0881)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg500-itec-e-2025-kma0881-3.webp",
      "/images/products/rifles/walther-lg500-itec-e-2025-kma0881-1.webp",
      "/images/products/rifles/walther-lg500-itec-e-2025-kma0881-2.webp",
      "/images/products/rifles/walther-lg500-itec-e-2025-kma0881-4.webp",
      "/images/products/rifles/walther-lg500-itec-e-2025-kma0881-5.webp"
    ],
    shortDescription: "Verified pre-owned 2025 Walther LG500 itec E electronic 10m match air rifle (SN KMA0881). Features Walther BTe electronic trigger, black itec chassis with blue cheekpiece & muzzle extender, Bhopal Selection Trial weapon control seal, Walther soft bag, hex toolkit & hard case.",
    fullDescription: "A championship-ready current-generation German electronic air rifle: authentic 2025 Walther LG500 itec E 10m match air rifle manufactured in Germany (Serial No. KMA0881, engraved 'Made in Germany DE cal. 4,5mm'). Configured on Walther's vibration-isolating LG500 itec black aluminum chassis accented with blue anodized cheekpiece, blue buttplate assembly, and silver/blue Walther muzzle extension with carbon barrel jacket. Equipped with Walther's genuine BTe electronic match trigger unit featuring the blue electronic housing and red tactile trigger blade, silver/black match diopter sight set on elevation risers, textured black 3D match grip, and an official Equipment Control seal from Group A Selection Trials at the M.P. State Shooting Academy, Bhopal. Supplied complete inside the black molded Walther hard rifle case with inner Walther padded zip rifle sleeve, Walther folding hex key toolkit, elevation block riser, blue and white accessory organizers, and transparent storage tube. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG500 itec E (Electronic — BTe Trigger)",
      "Manufacture Year / SN": "2025 (SN KMA0881 — Made in Germany DE cal. 4,5mm)",
      "Cylinder Validity": "Factory Black Walther Compressed Air Cylinder Mounted (Inspected)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Walther BTe Electronic Match Trigger with Red Trigger Blade",
      "Chassis & Trim": "Black LG500 itec Frame with Blue Cheekpiece, Blue Buttplate Carrier & Blue Muzzle Trim",
      "Equipment Control": "Verified Group A Selection Trial Seal (M.P. Shooting Academy Bhopal)",
      "Included Kit": "Inner Walther Zip Sleeve, Sight/Riser Kit, Blue/White Tool Boxes, Hex Keys, Tube & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic German manufacture ('Made in Germany DE cal. 4,5mm') bearing serial number KMA0881.",
      "Equipped with genuine Walther BTe electronic trigger unit and red match trigger blade.",
      "Carries official Group A Selection Trial Weapon Control inspection sticker (M.P. State Shooting Academy, Bhopal).",
      "Complete with inner Walther padded rifle bag, diopter sight set, elevation riser block, tool boxes, hex keys, and hard case."
    ],
    includedItems: [
      "2025 Walther LG500 itec E Electronic 10m Match Air Rifle (SN KMA0881)",
      "Mounted Walther Black Compressed Air Cylinder",
      "Match Diopter Rear Sight, Front Sight Tunnel & Elevation Risers",
      "Walther Padded Inner Soft Rifle Sleeve & Blue Folding Hex Tool Set",
      "Hard Protective Rifle Flight Case with Accessory Organizers & Tube"
    ],
    badge: "2025 itec E / SN KMA0881",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-alutec-2021-kbb7761",
    slug: "2021-walther-lg400-alutec-silver-black-cheekpiece-air-rifle-kbb7761",
    title: "2021 Walther LG400 Alutec Match Air Rifle (Silver Frame / Black Cheekpiece — SN KBB7761)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Very Good / 2021 Model (SN KBB7761)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-alutec-silver-2021-kbb7761-1.webp",
      "/images/products/rifles/walther-lg400-alutec-silver-2021-kbb7761-2.webp",
      "/images/products/rifles/walther-lg400-alutec-silver-2021-kbb7761-3.webp",
      "/images/products/rifles/walther-lg400-alutec-silver-2021-kbb7761-4.webp"
    ],
    shortDescription: "Verified pre-owned 2021 Walther LG400 Alutec 10m match air rifle (SN KBB7761, DE 2021). Features silver Alutec stock with black cheekpiece, silver Expert buttplate, match diopter on twin-post risers, blue Walther accessory box & hard rifle case.",
    fullDescription: "A crisp, competition-proven German match air rifle: authentic 2021 Walther LG400 Alutec 10m air rifle manufactured in Germany (engraved 'Made in Germany DE 2021 cal. 4,5 F KBB7761'). Built on Walther's silver anodized Alutec aluminum frame paired with a woven silver-carbon barrel jacket, black compressed air cylinder, adjustable loading/dry-fire selector ('F / T'), and crisp mechanical match trigger. Configured with an ergonomic black Walther cheekpiece on twin pillars, silver multi-axis articulated aluminum buttplate, and Walther match diopter rear sight & front tunnel mounted on silver twin-post sight elevation risers. Supplied inside a black egg-crate foam hard protective rifle case together with the blue Walther hard accessory box. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400 Alutec (Mechanical)",
      "Manufacture Year / SN": "2021 (Receiver DE 2021 — SN KBB7761, cal. 4,5 F)",
      "Cylinder Validity": "Factory Black Walther 200 bar Match Cylinder (Inspected)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Mechanical Two-Stage Match Trigger with Dry-Fire Selector (F/T)",
      "Stock & Finish": "Silver Alutec Chassis with Black Cheekpiece & Silver Alu Buttplate",
      "Sighting System": "Walther Match Diopter Rear Sight & Front Tunnel on Silver Twin-Post Risers",
      "Included Kit": "Complete Sight Set, Walther Blue Accessory Box & Hard Egg-Foam Rifle Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified 2021 German receiver proofmark ('Made in Germany DE 2021 cal. 4,5 F') with engraved serial number KBB7761.",
      "Includes mounted black compressed air cylinder, silver twin-post sight risers, and full Walther match diopter/front tunnel assembly.",
      "Black anodized cheekpiece, black contoured grip, and silver multi-axis buttplate clean and tightly fitted.",
      "Supplied inside hard egg-foam rifle travel case with blue Walther accessory storage box."
    ],
    includedItems: [
      "2021 Walther LG400 Alutec Silver/Black 10m Match Air Rifle (SN KBB7761)",
      "Mounted Black Walther Compressed Air Cylinder",
      "Walther Match Diopter Rear Sight, Front Tunnel & Twin-Post Elevation Risers",
      "Blue Walther Accessory Box & Hard Egg-Foam Protective Rifle Case"
    ],
    badge: "2021 Build / SN KBB7761",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-titanium-2024-sn2018042",
    slug: "2024-morini-cm-162ei-titanium-electronic-air-pistol-size-s-sn2018042",
    title: "2024 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Size S Grip / Dual 2034 Cylinders — SN 2018042)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 2024 Model (Size S Grip — Valid to 2034)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-2024-sn2018042-2.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2024-sn2018042-3.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2024-sn2018042-1.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2024-sn2018042-4.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2024-sn2018042-5.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2024-sn2018042-6.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (SN 2018042, Made in Switzerland). Features Size S RH walnut grip, dual Titanium 2024/W cylinders valid to 2034, gold electronic trigger, 2025 North Zone & Mavalankar seals & hard case.",
    fullDescription: "A late-model competition-proven Swiss Titanium flagship: authentic 2024 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (Serial No. 2018042, engraved 'MADE IN SWITZERLAND — MORINI CM 162 EI'). Finished in Morini's Titanium grey anodized receiver housing paired with a ported black 'CM MORINI' barrel compensator and frictionless electronic trigger with gold trigger shoe. Features a factory-stamped Size 'S' right-hand Cesare Morini anatomical walnut grip with adjustable palm shelf bearing three 2025 championship Equipment Control inspection seals: Jaspal Rana Memorial Cup 2025 (#3774), 44th North Zone Shooting Championship 2025 (#5079), and 34th All India G.V. Mavalankar Shooting Championship 2025 (#4075). Supplied with TWO matching Titanium Morini Competition 200-bar cylinders clearly stamped '2024/W - 0.08L' (ISSF valid until 2034), screwdriver tool, seal ring, and black Morini hard case with tricolor red/blue/gold crest and red latches. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition (Electronic)",
      "Manufacture Year / SN": "2024 (Serial No. 2018042 — Made in Switzerland)",
      "Finish": "Titanium Grey Anodized Receiver & Ported CM Morini Compensator",
      "Cylinder Validity": "Dual Titanium Morini 200 bar Cylinders (Stamped 2024/W — Valid to 2034 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Friction-Free Electronic Match Trigger with Gold Trigger Blade",
      "Grip": "Factory Size S Right-Hand Cesare Morini Walnut Match Grip (Bottom Battery Cover)",
      "Equipment Control": "2025 Jaspal Rana (#3774), 44th North Zone (#5079) & 34th Mavalankar (#4075) Seals",
      "Included Kit": "Dual 2024/W Titanium Cylinders, Factory Tool, Seal Ring & Tricolor Morini Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss manufacture ('MADE IN SWITZERLAND') bearing serial number 2018042 on Titanium grey receiver.",
      "Paired with two Titanium Morini 200-bar cylinders stamped '2024/W - 0.08L', providing ISSF validity through 2034.",
      "Factory Size S right-hand walnut grip carries verified 2025 Equipment Control seals (#3774, #5079, #4075).",
      "Includes black hard Morini flight case with red/blue/gold crest, red latches, screwdriver tool, and spare seal ring."
    ],
    includedItems: [
      "2024 Morini CM 162 EI Titanium Edition Electronic Air Pistol (SN 2018042)",
      "2x Factory Titanium Morini 200-Bar Air Cylinders (Stamped 2024/W — Valid to 2034)",
      "Factory Morini Screwdriver Tool & Spare Breech Seal Ring",
      "Original Black Morini Hard Case with Tricolor Emblem & Red Latches"
    ],
    badge: "2024 Titanium / Size S / 2034",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-evo-10-black-2022-770400",
    slug: "2022-steyr-evo-10-mechanical-air-pistol-black-dual-2032-cylinders-770400",
    title: "2022 Steyr evo 10 Mechanical 10m Match Air Pistol (Black Edition / Dual 2032 Cylinders — SN 770400)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 2022 Model (Dual Cylinders to 10/32 — SN 770400)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/steyr-evo-10-black-2022-770400-1.webp",
      "/images/products/pistols/steyr-evo-10-black-2022-770400-2.webp",
      "/images/products/pistols/steyr-evo-10-black-2022-770400-3.webp"
    ],
    shortDescription: "Verified pre-owned 2022 Steyr evo 10 mechanical 10m match air pistol (SN 770400, Austria). Black finish with silver barrel shroud vents, TWO black Steyr 200-bar cylinders stamped 2022/10 (valid to Oct 2032), S&P stamped RH walnut grip & green-velvet Steyr case.",
    fullDescription: "A premier Austrian Olympic air pistol in sleek Black Edition finish: authentic 2022 Steyr evo 10 mechanical 10m match pistol manufactured in Austria (engraved 'CAL. 4.5/.177 F — 770400' and 'STEYR SPORT evo 10 AUSTRIA'). Features Steyr's patented dual-stabilizer recoil absorber, milled black barrel jacket with twin rows of triple silver balance slots, mechanical two-stage silver match trigger blade with integrated 'T / F' dry-fire mode, and a contoured right-hand anatomical walnut grip with adjustable palm shelf stamped 'S&P'. Supplied with TWO black Steyr Sport 200-bar compressed air cylinders stamped '2022/10  32' (Cylinder No. 658686 — ISSF valid until October 2032) inside the original dark green velvet-lined Steyr Sport hard flight case with green latches. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Steyr evo 10 Mechanical (Black Edition)",
      "Manufacture Year / SN": "2022 (Serial No. 770400 — Made in Austria, cal. 4.5/.177 F)",
      "Cylinder Validity": "Dual Black Steyr 200 bar Cylinders (Stamped 2022/10 — Valid to Oct 2032, No. 658686)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Mechanical Two-Stage Match Trigger with Dry-Fire Practice Selector (T/F)",
      "Finish & Shroud": "Matte Black Frame & Barrel Jacket with Twin Silver Vent Cutouts",
      "Grip": "Right-Hand Sculpted Anatomical Walnut Match Grip (Palm Shelf Stamped S&P)",
      "Included Kit": "Dual 10/2032 Black Steyr Cylinders & Original Green-Velvet Steyr Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic Austrian manufacture engraved 'CAL. 4.5/.177 F — 770400' and 'STEYR SPORT evo 10 AUSTRIA'.",
      "Includes two black factory Steyr 200-bar compressed air cylinders clearly stamped '2022/10  32' (ISSF valid until October 2032).",
      "Matte black anodizing, triple silver shroud accents, mechanical trigger, and clean unstickered walnut grip in crisp condition.",
      "Supplied inside the original green-velvet padded Steyr hard travel case."
    ],
    includedItems: [
      "2022 Steyr evo 10 Mechanical Black 10m Match Air Pistol (SN 770400)",
      "2x Factory Black Steyr 200-Bar Compressed Air Cylinders (Valid to Oct 2032)",
      "Original Green-Velvet Padded Steyr Sport Protective Hard Case"
    ],
    badge: "2022 Black / Valid Oct 2032",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-2022-sn37029",
    slug: "2022-morini-cm-162ei-electronic-air-pistol-dual-blue-red-cylinders-sn37029",
    title: "2022 Morini CM 162 EI Electronic 10m Match Air Pistol (Dual Blue & Red 2032 Cylinders — SN 37029)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / 2022 Model (Mavalankar & North Zone Verified — SN 37029)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-1.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-2.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-3.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-4.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-5.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-6.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-7.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn37029-8.webp"
    ],
    shortDescription: "Verified pre-owned 2022 Morini CM 162 EI electronic 10m match air pistol (SN 37029, Switzerland). Dual 2022 Red & Blue cylinders (2022/E — valid to 2032, green-zone manometer proven), inspected Varta-powered PCB electronics, 2025 North Zone & Mavalankar stickers, brass adapter & hard case.",
    fullDescription: "Thoroughly documented and tournament-proven Swiss electronic match pistol: authentic 2022 Morini CM 162 EI electronic 10m competition air pistol (Serial No. 37029, engraved 'MADE IN SWITZERLAND'). Powered by Morini's instant-release electronic micro-switch trigger with gold trigger blade — photographed with clean internal PCB circuit board and fresh Varta AAA batteries. Equipped with TWO matching 2022 anodized Morini Competition 200-bar cylinders: Red (2022/E-0.08L) and spare Blue (2022/E-0.08L, S.Nr. 70841), both ISSF certified until 2032 and shown holding steady green-zone ~180-bar pressure on the Morini gauge. Features a right-hand Cesare Morini anatomical walnut grip bearing verified Equipment Control stickers from the 32nd All India G.V. Mavalankar Shooting Championship 2023 (Asansol Rifle Club #100) and the 42nd North Zone Shooting Championship 2025 (#7882). Complete inside the original black Morini flight case with gold emblem, tool box, brass charging adapter, and bleed fitting. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI (Electronic)",
      "Manufacture Year / SN": "2022 (Serial No. 37029 — Made in Switzerland)",
      "Cylinder Validity": "Dual 2022 Cylinders: Red (2022/E) & Blue Spare (2022/E, S.Nr. 70841) Valid to 2032",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger & Electronics": "Electronic Trigger with Gold Blade & Inspected Clean PCB (2x AAA Varta Cells)",
      "Pressure Retention": "Manometer Verified Steady in Green Operating Zone (~180 bar)",
      "Equipment Control": "32nd All India G.V. Mavalankar 2023 (#100) & 42nd North Zone 2025 (#7882) Seals",
      "Included Kit": "Dual Blue & Red 2032 Cylinders, Tool Box, Brass Charging Adapter, Bleed Valve & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss manufacture ('MADE IN SWITZERLAND') bearing engraved serial number 37029.",
      "Dual 2022 Morini 200-bar cylinders (Red 2022/E and Blue 2022/E S.Nr. 70841) valid until 2032 with steady green-zone gauge pressure.",
      "Clean internal electronic trigger board inspected and supplied with fresh Varta AAA batteries.",
      "Includes brass charging adapter, spare fitting, black Morini tool box, gold-crest hard case, and 2023/2025 competition control seals."
    ],
    includedItems: [
      "2022 Morini CM 162 EI Electronic Air Pistol (SN 37029)",
      "2x Factory Morini 200-Bar Cylinders — Red & Blue (Both 2022/E — Valid to 2032)",
      "Brass Cylinder Charging Adapter & Bleed Fitting",
      "Original Morini Black Tool Box & Gold-Crest Hard Protective Flight Case"
    ],
    badge: "Dual Blue/Red 2032 / SN 37029",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-2022-sn36702",
    slug: "2022-morini-cm-162ei-electronic-air-pistol-red-cylinder-sn36702",
    title: "2022 Morini CM 162 EI Electronic 10m Match Air Pistol (Red 2032 Cylinder / Clean Grip — SN 36702)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 2022 Model (Valid to 2032 — SN 36702)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-2022-sn36702-1.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn36702-2.webp",
      "/images/products/pistols/morini-cm-162ei-2022-sn36702-3.webp"
    ],
    shortDescription: "Verified pre-owned 2022 Morini CM 162 EI electronic 10m match air pistol (SN 36702, Made in Switzerland). Matte black frame, red anodized Morini 200-bar cylinder (2022/E-0.08L, valid to 2032), gold electronic trigger & clean dark walnut RH grip.",
    fullDescription: "An exceptionally clean, lightly handled Swiss competition pistol: authentic 2022 Morini CM 162 EI electronic 10m match air pistol (Serial No. 36702, engraved 'MADE IN SWITZERLAND' and 'MORINI CM 162 EI'). Paired with Morini's ported black barrel compensator, friction-free electronic micro-switch trigger with gold trigger shoe, and an anodized Red Morini Competition 200-bar cylinder stamped '2022/E-0.08L' providing ISSF competition certification through 2032. Finished with a clean, unstickered rich walnut Cesare Morini right-hand anatomical grip and adjustable palm shelf. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI (Electronic)",
      "Manufacture Year / SN": "2022 (Serial No. 36702 — Made in Switzerland)",
      "Finish": "Matte Black Receiver, Ported Compensator & Anodized Red Cylinder",
      "Cylinder Validity": "Red Morini 200 bar Match Cylinder (Stamped 2022/E-0.08L — Valid to 2032 ISSF)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Electronic Match Trigger with Gold Trigger Blade",
      "Grip": "Clean Unstickered Dark Cesare Morini Anatomical Walnut Match Grip",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic Swiss manufacture engraved 'MADE IN SWITZERLAND' and serial number 36702.",
      "Red anodized Morini 200-bar compressed air cylinder stamped '2022/E-0.08L' (ISSF competition valid to 2032).",
      "Clean unstickered dark walnut Cesare Morini grip, receiver, and gold electronic trigger blade in sharp cosmetic shape.",
      "Supplied as pistol with Red 2032 cylinder (hard case not shown; securely packed for transit or NCR handover)."
    ],
    includedItems: [
      "2022 Morini CM 162 EI Electronic 10m Match Air Pistol (SN 36702)",
      "Anodized Red Morini 200-Bar Compressed Air Cylinder (2022/E — Valid to 2032)"
    ],
    badge: "2022 Red Cyl / SN 36702",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lp500-meister-manufaktur-2024-02",
    slug: "2024-walther-lp500-meister-manufaktur-electronic-air-pistol-size-m-kha9119",
    title: "2024 Walther LP500 Meister Manufaktur Electronic 10m Match Air Pistol (Size M Grip / Dual Cylinders — SN KHA9119)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 2024 Model (Size M Grip — SN KHA9119)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/walther-lp500-meister-manufaktur-2024-m-1.webp",
      "/images/products/pistols/walther-lp500-meister-manufaktur-2024-m-2.webp",
      "/images/products/pistols/walther-lp500-meister-manufaktur-2024-m-3.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LP500 Meister Manufaktur electronic 10m match air pistol (SN KHA9119, Art.-No. 2824621_0004). Features Size M right-hand 3D Memory grip, red E-trigger blade, dual black Walther 200-bar cylinders (SN 095686, 2034 valid), Walther hex toolkit & blue-foam hard case.",
    fullDescription: "An elite current-cycle German competition pistol: authentic 2024 Walther LP500 Meister Manufaktur electronic 10m match air pistol manufactured by Carl Walther Ulm, Germany (Serial No. KHA9119, Art.-No. 2824621_0004 — matching receiver engraving and original case label). Built with Walther's frictionless electronic match trigger (E-trigger) and signature red trigger blade for a crisp 500g release, red 'LP 500' engraved barrel shroud, and clean Size M right-hand two-tone black and silver 3D anatomical match grip with adjustable palm shelf. Supplied with TWO matching black factory Walther 200-bar compressed air cylinders (labelled SN 095686 — 2024 cycle valid through 2034 under ISSF 10-year rules), original Walther blue folding hex toolkit, and original molded blue Walther flight case with blue velvet foam insert. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LP500 Meister Manufaktur Electronic (E-Trigger)",
      "Manufacture Year / SN": "2024 (SN KHA9119 — Art.-No. 2824621_0004, Carl Walther Ulm)",
      "Cylinder Validity": "Dual Black Factory Walther 200-Bar Cylinders (SN 095686 — Valid to 2034)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Electronic Match Trigger (E-Trigger) with Signature Red Trigger Blade",
      "Grip": "Size M Right-Hand Two-Tone 3D Anatomical Match Grip with Adjustable Palm Shelf",
      "Sighting System": "Match Rear Sight & Rotatable Front Blade",
      "Included Kit": "Dual Black Cylinders, Walther Folding Hex Tool Set & Original Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Matching factory receiver engraving and original Walther case label (Serial-No. KHA9119 / Art.-No. 2824621_0004).",
      "Supplied with TWO black factory Walther compressed air cylinders (labelled SN 095686 — 2024 issue valid to 2034).",
      "Clean Size M two-tone black and silver 3D anatomical match grip with zero competition control sticker residue.",
      "Red electronic trigger unit, engraved 'LP 500' shroud, blue Walther hex toolkit, and original blue-foam protective flight case intact."
    ],
    includedItems: [
      "2024 Walther LP500 Meister Manufaktur Electronic Air Pistol (SN KHA9119)",
      "2x Factory Black Walther 200-Bar Compressed Air Cylinders (SN 095686 — Valid to 2034)",
      "Original Walther Blue Folding Hex Key Tool Set (1.5–5 mm)",
      "Original Blue Molded Walther Flight Case with Blue Velvet Foam Insert"
    ],
    badge: "2024 E-Trigger / Size M",
    inStock: true,
    featured: true
  },
  {
    id: "pardini-k12-absorber-2025-02",
    slug: "2025-pardini-k12-absorber-mechanical-air-pistol-dual-black-cylinders",
    title: "2025 Pardini K12 Absorber Mechanical 10m Match Air Pistol (Dual Black 2034 Cylinders — Clean Original Kit)",
    brand: "Pardini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 2025 Model (Dual Cylinders to 2034)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/pardini-k12-black-2025-1.webp",
      "/images/products/pistols/pardini-k12-black-2025-2.webp",
      "/images/products/pistols/pardini-k12-black-2025-3.webp"
    ],
    shortDescription: "Verified pre-owned 2025 Pardini K12 Absorber mechanical 10m match air pistol (Made in Italy). All-black finish supplied with TWO matching 2025 black 250-bar cylinders valid until 2034 (val. 2025-34), RH walnut grip, Pardini tool pouch, charging adapters & original hard case.",
    fullDescription: "An impeccably preserved current-cycle Italian Olympic air pistol: authentic 2025 Pardini K12 Absorber 10m match air pistol manufactured in Italy ('PARDINI — MADE IN ITALY — cal. 4.5 F') in sleek all-black anodized finish. Equipped with Pardini's integrated Absorber recoil-damping system, crisp two-stage mechanical match trigger with integrated 'P / F' dry-fire practice selector, and lightweight ventilated black barrel shroud. Supplied with a matching pair of TWO factory black Pardini 250-bar compressed air cylinders — both clearly stamped 'PARDINI AIR / MAX 250 BAR / val. 2025-34' (ISSF competition valid until 2034). Features a clean, unstickered right-hand sculpted anatomical walnut match grip with stippled palm surface and adjustable walnut palm shelf. Complete inside the original black molded Pardini protective flight case with original Pardini tool pouch, brass cylinder charging/filling adapter, and secondary valve fitting. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Pardini K12 Absorber (Mechanical)",
      "Manufacture Year": "2025 (Made in Italy — Engraved cal. 4.5 F)",
      "Finish": "Matte Black Anodized Receiver & Barrel Shroud",
      "Cylinder Validity": "Dual Black Pardini 250 bar Cylinders (Both Stamped val. 2025-34 — Valid to 2034)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Mechanical Match Two-Stage Trigger with Dry-Fire Selector (P/F)",
      "Recoil System": "Integrated Pardini Absorber Recoil-Free System",
      "Grip": "Right-Hand Sculpted Anatomical Walnut Match Grip with Adjustable Palm Shelf",
      "Included Kit": "Dual 2025–2034 Black Cylinders, Tool Pouch, Charging Adapter, Bleed Fitting & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic Italian Pardini manufacture ('PARDINI K12 Absorber — MADE IN ITALY cal. 4.5 F').",
      "Includes TWO matching factory black Pardini 250-bar air cylinders, both clearly stamped 'val. 2025-34' (ISSF valid until 2034).",
      "Mechanical match trigger, Absorber recoil damper, and matte black shroud/receiver in clean, well-preserved condition.",
      "Supplied with clean unstickered RH anatomical walnut grip, Pardini factory tool pouch, cylinder charging adapter, bleed fitting, and original hard flight case."
    ],
    includedItems: [
      "2025 Pardini K12 Absorber 10m Match Air Pistol (All-Black)",
      "2x Factory Black Pardini 250-Bar Compressed Air Cylinders (Valid 2025–2034)",
      "Original Pardini Tool & Spare Seal Pouch",
      "Original Pardini Cylinder Charging / Filling Adapter & Bleed Fitting",
      "Original Black Molded Pardini Protective Hard Flight Case"
    ],
    badge: "2025 Black / Dual 2034 Cyls",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-e-monotec-2024-01",
    slug: "2024-walther-lg400-e-monotec-electronic-air-rifle-kbc4121",
    title: "2024 Walther LG400-E Monotec Electronic 10m Match Air Rifle (Cylinder to 11/33 — SN KBC4121)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / 2024 Model (SN KBC4121)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-e-monotec-2024-1.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-2.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-3.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-4.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-5.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-6.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-7.webp",
      "/images/products/rifles/walther-lg400-e-monotec-2024-8.webp"
    ],
    shortDescription: "Verified 2024 Walther LG400-E Monotec electronic 10m match air rifle (SN KBC4121). Features Monotec decoupled barrel-suspension bridge, electronic trigger with F/T selector, cylinder usable until 11/33, original factory Schussbild test card (4.50mm), spare 3.7V battery & cleaning kit.",
    fullDescription: "An elite German competition flagship: authentic 2024 Walther LG400-E Monotec electronic 10m match air rifle manufactured in Germany (Serial No. KBC4121, engraved 'Made in Germany DE cal. 4.5 F'). Built on Walther's stress-free Monotec suspension bridge chassis engineered to isolate barrel harmonics from stock tension, paired with a carbon-woven barrel jacket and silver Walther muzzle sleeve. Equipped with Walther's electronic match trigger featuring a tactile red selector lever and 'F / T' fire-training switch, silver sight elevation risers mounting Walther match rear diopter and front sight tunnel, dual-pillar adjustable alloy cheekpiece, adjustable forend palm rest, and multi-element articulated match buttplate. Supplied with the original black Walther compressed air cylinder stamped 'Verwendbar bis / usable until 11/33' (ISSF valid until November 2033), original factory Walther 'Schussbild' 5-shot 10m test target card for SN KBC4121 (tested with 4.50mm match pellets), spare sealed KP 3.7V 350mAh Li-ion trigger battery, Walther LG400 E manuals, multi-hex toolkit, and sealed Walther cleaning kit. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Walther LG400-E Monotec (Electronic)",
      "Manufacture Year / SN": "2024 (SN KBC4121 — Made in Germany DE cal. 4.5 F)",
      "Cylinder Validity": "Valid to 11/33 (Walther Black Cylinder — Usable Until Nov 2033)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Walther LG400-E Electronic Match Trigger with F/T Selector & Spare 3.7V 350mAh Battery",
      "Chassis Architecture": "Walther Monotec Decoupled Barrel-Suspension Bridge & Carbon Barrel Jacket",
      "Sighting System": "Walther Match Rear Diopter & Front Tunnel on Silver Twin-Post Elevation Risers",
      "Factory Grouping": "Verified Single-Hole Factory Schussbild Card (SN KBC4121 — 5 Shots @ 10m, 4.50mm)",
      "Included Kit": "Cylinder (11/33), Sights & Risers, Schussbild Card, Manual, Spare 3.7V Battery, Cleaning Kit & Hex Tool",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified German manufacture proofmarks ('Made in Germany DE cal. 4.5 F') and matching receiver/test-card serial number KBC4121.",
      "Walther black compressed air cylinder stamped 'Verwendbar bis / usable until 11/33' — ISSF valid until November 2033.",
      "Electronic trigger unit operational and supplied with an extra sealed 3.7V 350mAh replacement trigger battery.",
      "Includes original factory Walther Schussbild test group target card (KBC4121, 4.50mm), LG400 E manual, sealed Walther cleaning kit, sight risers, and multi-hex key set."
    ],
    includedItems: [
      "2024 Walther LG400-E Monotec Electronic 10m Match Air Rifle (SN KBC4121)",
      "Walther Black Compressed Air Cylinder (Usable Until 11/33)",
      "Walther Match Diopter Rear Sight, Front Tunnel & Silver Twin-Post Elevation Risers",
      "Original Factory Walther Schussbild Test Group Card (SN KBC4121) & LG400 E Manual",
      "Sealed Spare 3.7V 350mAh Electronic Trigger Battery",
      "Sealed Walther Barrel Cleaning Kit & Multi-Hex Key Set"
    ],
    badge: "2024 Monotec E / 11/33",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-titanium-june-2026-01",
    slug: "2026-morini-cm-162ei-titanium-electronic-air-pistol-june-2036",
    title: "June 2026 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Dual Cylinders — SN 2019395)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / June 2026 Model (Valid to 06/2036)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-june-2026-1.webp"
    ],
    shortDescription: "Verified June 2026 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (SN 2019395, Made in Switzerland). Features Titanium anodized frame, dual Titanium cylinders (June 2026 valid to June 2036), gold electronic trigger, Morini walnut grip & hard case.",
    fullDescription: "An essentially brand-new current-cycle Swiss competition pistol: June 2026 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (Serial No. 2019395, engraved 'Cal. 4,5/.177 F — MADE IN SWITZERLAND'). Finished in Morini's signature matte Titanium anodized receiver housing and paired with a ported 'CM MORINI' black barrel compensator, gold anodized electronic match trigger blade, and sculpted Cesare Morini anatomical walnut match grip with stippled palm zone. Supplied inside the original black molded Morini hard protective flight case complete with TWO matching Titanium Morini compressed air cylinders (June 2026 — ISSF competition valid until June 2036), brass charging/filling adapter, spare valve fitting, tool box, and 3V lithium replacement trigger battery pack. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition (Electronic)",
      "Manufacture Period / SN": "June 2026 (Serial No. 2019395 — Made in Switzerland)",
      "Finish": "Titanium Anodized Receiver Frame & Ported Black Compensator",
      "Cylinder Validity": "Dual Titanium Morini 200 bar Match Cylinders (June 2026 — Valid to June 2036)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Friction-Free Electronic Match Trigger with Gold Trigger Blade",
      "Grip": "Cesare Morini Anatomical Walnut Match Grip with Stippled Palm Zone",
      "Included Kit": "Dual Titanium Cylinders, Brass Charging Adapter, Tool Box, Spare 3V Battery & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified Swiss manufacture ('MADE IN SWITZERLAND — Cal. 4,5/.177 F') with engraved serial number 2019395.",
      "June 2026 model with two matching Titanium Morini compressed air cylinders valid until June 2036 under ISSF 10-year rules.",
      "Electronic trigger unit, gold trigger blade, ported compensator, and Morini walnut match grip clean with factory cylinder decal preserved.",
      "Includes original black Morini flight case, brass filling adapter, tool kit box, spare fitting, and 3V lithium cell pack."
    ],
    includedItems: [
      "June 2026 Morini CM 162 EI Titanium Edition Electronic Air Pistol (SN 2019395)",
      "2x Factory Titanium Morini Compressed Air Cylinders (Valid to June 2036)",
      "Brass Cylinder Charging Adapter & Spare Fitting",
      "Morini Tool Box & 3V Lithium Trigger Battery Pack",
      "Original Black Molded Morini Protective Hard Flight Case"
    ],
    badge: "June 2026 / Dual Titanium",
    inStock: true,
    featured: true
  },
  {
    id: "pardini-k12-absorber-2025-01",
    slug: "2025-pardini-k12-absorber-mechanical-air-pistol-violet-cylinder",
    title: "2025 Pardini K12 Absorber Mechanical 10m Match Air Pistol (Violet 2035 & Black Dual Cylinders — 69th NSCC Verified)",
    brand: "Pardini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Near Mint / 2025 Model (Cylinder Valid to 2035)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/pardini-k12-2025-1.webp",
      "/images/products/pistols/pardini-k12-2025-2.webp",
      "/images/products/pistols/pardini-k12-2025-3.webp"
    ],
    shortDescription: "Verified pre-owned 2025 Pardini K12 Absorber mechanical 10m match air pistol (Made in Italy). Fitted 2025 violet 250-bar cylinder valid to 2035 plus spare black cylinder, 69th NSCC Bhopal Equipment Control (#3966), charging adapters & hard case.",
    fullDescription: "A late-model competition-proven Italian Olympic air pistol: authentic 2025 Pardini K12 Absorber 10m match air pistol manufactured in Italy ('PARDINI — MADE IN ITALY — cal. 4.5 F'). Equipped with Pardini's vibration-damping Absorber recoil reduction system, precision two-stage mechanical match trigger with silver trigger shoe and 'P / F' dry-fire practice selector, and lightweight ventilated 'AIR PISTOL' barrel shroud. Paired with TWO factory Pardini 250-bar compressed air cylinders: a fitted 2025 violet anodized cylinder ('MAX 250 bar — MADE IN ITALY — 2025', valid until 2035 under ISSF 10-year rules) plus a spare black Pardini cylinder with manometer. Features a sculpted anatomical walnut match grip with adjustable palm shelf bearing the official Equipment Control seal (#3966) from the 69th National Shooting Championship Competition (NSCC Pistol Events, M.P. State Shooting Academy, Bhopal). Supplied inside the original black molded Pardini protective flight case with cylinder charging adapter and secondary fitting. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Pardini K12 Absorber (Mechanical)",
      "Manufacture Year": "2025 (Made in Italy — Engraved cal. 4.5 F)",
      "Cylinder Validity": "Valid to 2035 (2025 Violet 250 bar Cylinder) + Spare Black Cylinder",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Mechanical Match Two-Stage Trigger with Dry-Fire Practice Selector (P/F)",
      "Recoil System": "Integrated Pardini Absorber Recoil-Free System",
      "Grip": "Sculpted Anatomical Walnut Match Grip with Adjustable Palm Shelf (69th NSCC Bhopal #3966)",
      "Included Kit": "Violet (2025) & Spare Black Pardini Cylinders, Charging Adapters & Original Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic Italian Pardini manufacture ('PARDINI K12 Absorber — MADE IN ITALY cal. 4.5 F').",
      "2025 factory violet anodized 250-bar air cylinder stamped 'MADE IN ITALY 2025' — ISSF competition valid through 2035.",
      "Passed official Equipment Control (#3966) at the 69th National Shooting Championship Competition (NSCC Pistol Events, Bhopal).",
      "Grip includes custom contoured thumb/saddle shaping and stippled walnut palm shelf; supplied with spare black Pardini cylinder, charging adapters, and original hard case."
    ],
    includedItems: [
      "2025 Pardini K12 Absorber 10m Match Air Pistol",
      "1x 2025 Violet Anodized Pardini 250-Bar Compressed Air Cylinder (Valid to 2035)",
      "1x Spare Black Factory Pardini 250-Bar Compressed Air Cylinder",
      "Original Pardini Cylinder Charging / Filling Adapter & Spare Fitting",
      "Original Black Molded Pardini Protective Hard Flight Case"
    ],
    badge: "2025 Violet Cylinder / 2035",
    inStock: true,
    featured: true
  },
  {
    id: "pardini-k12-absorber-2023-01",
    slug: "2023-pardini-k12-absorber-mechanical-air-pistol",
    title: "2023 Pardini K12 Absorber Mechanical 10m Match Air Pistol (Dual Cylinders — 69th NSCC Verified)",
    brand: "Pardini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / 69th NSCC Bhopal Verified",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/pardini-k12-2023-1.webp",
      "/images/products/pistols/pardini-k12-2023-2.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Pardini K12 Absorber mechanical 10m match air pistol (Made in Italy). Passed 69th NSCC Bhopal Equipment Control (#4098) with two black 250-bar cylinders, barrel shroud weights, charging adapter & hard case.",
    fullDescription: "A competition-proven Italian Olympic air pistol: authentic 2023 Pardini K12 Absorber 10m match air pistol manufactured in Italy ('PARDINI — MADE IN ITALY — cal. 4.5 F'). Built with Pardini's vibration-damping Absorber recoil reduction system, precision two-stage mechanical match trigger with integrated 'P / F' dry-fire practice selector, and adjustable perforated barrel shroud equipped with two sliding silver barrel balance weights. Features an ergonomic sculpted anatomical walnut grip bearing the official Equipment Control seal (#4098) from the 69th National Shooting Championship Competition (NSCC Pistol Events, M.P. State Shooting Academy, Bhopal). Supplied as a complete range-ready kit inside the original black molded Pardini flight case with TWO black Pardini 250-bar compressed air cylinders with built-in pressure gauges, Pardini air cylinder charging adapter, and Allen hex key set. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, < 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Model": "Pardini K12 Absorber (Mechanical)",
      "Manufacture Year": "2023 (Made in Italy — Engraved cal. 4.5 F)",
      "Cylinder Validity": "Two Black Pardini 250 bar Air Cylinders with Manometers (Inspected)",
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Trigger System": "Mechanical Match Two-Stage Trigger with Dry-Fire Practice Selector (P/F)",
      "Recoil System": "Integrated Pardini Absorber Recoil-Free System",
      "Barrel & Weights": "Precision Shroud with Two Adjustable Sliding Silver Barrel Weights",
      "Grip": "Sculpted Anatomical Walnut Match Grip (Size S/M — 69th NSCC Bhopal Control #4098)",
      "Included Kit": "2x Black Pardini Cylinders, Charging Adapter, Hex Key Set & Original Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Authentic Italian Pardini manufacture ('PARDINI K12 Absorber — MADE IN ITALY cal. 4.5 F').",
      "Passed official Equipment Control (#4098) at the 69th National Shooting Championship Competition (NSCC Pistol Events, Bhopal).",
      "Mechanical two-stage trigger, 'P/F' dry-fire lever, Absorber unit, and sliding shroud weights clean and functional.",
      "Includes two original black Pardini 250-bar air cylinders with manometers, charging adapter, hex keys, and original hard flight case."
    ],
    includedItems: [
      "2023 Pardini K12 Absorber 10m Match Air Pistol",
      "2x Factory Black Pardini 250-Bar Compressed Air Cylinders with Manometers",
      "Two Installed Silver Sliding Barrel Shroud Balance Weights",
      "Original Pardini Cylinder Charging / Filling Adapter & Hex Key Set",
      "Original Black Molded Pardini Protective Hard Flight Case"
    ],
    badge: "Dual Cylinders / 69th NSCC",
    inStock: true,
    featured: true
  },
  {
    id: "fwb-900-alu-2026-sn16906231",
    slug: "2026-feinwerkbau-900-alu-air-rifle-sn16906231",
    title: "2026 Feinwerkbau 900 Alu Match Air Rifle (Mechanical Trigger — SN 16906231)",
    brand: "Feinwerkbau",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / 2026 Model (SN 16906231)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-2026-1.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-2.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-3.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-4.webp"
    ],
    shortDescription: "Verified pre-owned 2026 Feinwerkbau 900 Alu 10m match air rifle (SN 16906231). Features mechanical match trigger, silver sight elevation risers, FWB precision diopter, and factory 1/26 air cylinder valid to January 2036.",
    fullDescription: "A rare current-year pre-owned listing: the 2026 Feinwerkbau 900 Alu 10m competition air rifle manufactured in Germany (Serial No. 16906231). Built on Feinwerkbau's milled black anodized aluminium chassis with silver receiver housing, integrated recoil absorber, and precision two-stage mechanical match trigger. Paired with a factory-original silver Feinwerkbau compressed air cylinder stamped 'D-Feinwerkbau TARA 0,321 kg 1/26 NETTO 0,048 kg', providing full 10-year ISSF competition validity until January 2036 (manometer verified in the green zone). Equipped with skeletonized silver sight elevation risers beneath the Feinwerkbau match rear diopter and front sight tunnel, adjustable Feinwerkbau cheekpiece, sculpted black anatomical grip, black-and-silver adjustable forend palm rest, and multi-element calibrated Feinwerkbau match buttplate.",
    specifications: {
      "Model": "Feinwerkbau 900 Alu (Mechanical)",
      "Manufacture Year / SN": "2026 (SN 16906231 — Made in Germany)",
      "Cylinder Validity": "Valid to January 2036 (Factory Stamped 1/26 — 200 bar)",
      "Calibre": ".177 (4.5 mm) — ISSF 10m Competition Standard",
      "Trigger System": "Mechanical Match Two-Stage Trigger (Precision Adjustable)",
      "Stock & Chassis": "Black Anodized Aluminium 900 Alu Chassis with Silver Receiver",
      "Sighting System": "Feinwerkbau Match Rear Diopter & Front Sight Tunnel on Silver Elevation Risers",
      "Buttplate & Forend": "Feinwerkbau Calibrated Multi-Element Match Buttplate & Adjustable Alloy Palm Rest",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified German manufacture ('Feinwerkbau Made in Germany') with engraved serial number 16906231.",
      "Factory silver Feinwerkbau cylinder stamped '1/26' ('TARA 0,321 kg', 'NETTO 0,048 kg') valid to January 2036 under ISSF 10-year rules, holding steady pressure in the green zone.",
      "Black anodized chassis, silver barrel sleeve, mechanical trigger, and loading lever in mint condition.",
      "Equipped with skeletonized silver sight risers, Feinwerkbau match diopter, adjustable cheekpiece, and calibrated buttplate."
    ],
    includedItems: [
      "2026 Feinwerkbau 900 Alu 10m Match Air Rifle (SN 16906231)",
      "Factory Original Silver Feinwerkbau Air Cylinder (Stamped 1/26 — Valid to 01/2036)",
      "Feinwerkbau Precision Match Rear Diopter & Front Sight Tunnel on Silver Risers",
      "Feinwerkbau Adjustable Forend Palm Rest & Calibrated Multi-Element Buttplate"
    ],
    badge: "2026 Model / 01/36 Cylinder",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-challenge-purple-2024-01",
    slug: "2024-steyr-challenge-purple-mechanical-air-rifle",
    title: "2024 Steyr Challenge Match Air Rifle — Purple Edition (Mechanical Trigger)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Competition Ready",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/steyr-challenge-purple-2024-1.webp",
      "/images/products/rifles/steyr-challenge-purple-2024-2.webp",
      "/images/products/rifles/steyr-challenge-purple-2024-3.webp",
      "/images/products/rifles/steyr-challenge-purple-2024-4.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Steyr Challenge 10m match air rifle in signature purple anodized chassis. Features mechanical match trigger, Steyr Stabilizer, MEC Contact III buttplate, diopter with blinder, Capapie glove & flight case.",
    fullDescription: "A standout pre-owned competition rifle: the 2024 Steyr Challenge 10m match air rifle finished in Steyr's distinctive purple anodized aluminium chassis. Engineered with Steyr's patented integrated stabilizer system ('STABILIZER' barrel shroud) and crisp mechanical two-stage match trigger for vibration-free shot release. Upgraded with a precision MEC Contact III multi-adjustable silver match buttplate, paired with a Steyr Sport adjustable cheekpiece, stippled black anatomical match grip, adjustable forend handrest, and original silver Steyr compressed air cylinder. Delivered as a complete range-ready package with rear match diopter sight and circular eye blinder, front sight tunnel on elevation riser, Capapie ('CAM FIT') black-and-gold shooting glove, Steyr transparent tool case with T-handle hex key & charging adapter, RWS R10 Match pellets, and egg-foam padded hard flight case.",
    specifications: {
      "Model": "Steyr Challenge — Purple Edition (Mechanical)",
      "Manufacturing Year": "2024 (Made in Austria)",
      "Cylinder Validity": "Original Silver Steyr 200 bar Compressed Air Cylinder (Inspected)",
      "Calibre": ".177 (4.5 mm) — ISSF 10m Competition Standard",
      "Trigger System": "Steyr Mechanical Match Two-Stage Trigger",
      "Stock & Chassis": "Purple Anodized Monolithic Aluminium Chassis with Patented Steyr Stabilizer",
      "Buttplate & Cheekpiece": "MEC Contact III Multi-Adjustable Buttplate & Steyr Sport Adjustable Cheekpiece",
      "Sighting System": "Precision Match Rear Diopter with Eye Blinder & Front Sight Tunnel on Risers",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "2024 model Steyr Challenge in vibrant purple anodized chassis with crisp 'STEYR' and 'CHALLENGE' engravings.",
      "Official competition equipment control inspection sticker intact on the purple receiver housing.",
      "Mechanical match trigger, Steyr Stabilizer action, and original silver Steyr air cylinder inspected operational.",
      "Upgraded with MEC Contact III competition buttplate and Steyr Sport adjustable cheekpiece.",
      "Supplied with match diopter and eye blinder, Capapie shooting glove, Steyr tool box, RWS R10 Match pellets, and hard flight case."
    ],
    includedItems: [
      "2024 Steyr Challenge 10m Match Air Rifle (Purple Anodized Chassis)",
      "Original Silver Steyr 200 bar Compressed Air Cylinder",
      "MEC Contact III Multi-Adjustable Silver Match Buttplate",
      "Match Rear Diopter Sight with Circular Eye Blinder & Front Sight Tunnel",
      "Capapie ('CAM FIT') Black & Gold Shooting Glove",
      "Steyr Transparent Tool Box with T-Handle Hex Key & Filling Adapter",
      "RWS R10 Match .177 Pellet Tin & Egg-Foam Hard Flight Case"
    ],
    badge: "Purple Edition / MEC Contact III",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-anatomic-2017-kba4161",
    slug: "2017-walther-lg400-anatomic-air-rifle-kba4161",
    title: "2017 Walther LG400 Anatomic Match Air Rifle (Full Loaded Accessory Kit — SN KBA4161)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Very Good / Range Proven (SN KBA4161)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-2.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-3.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-4.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-5.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-6.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-7.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-8.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-9.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-10.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-11.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-12.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-13.webp",
      "/images/products/rifles/walther-lg400-anatomic-2017-kba4161-14.webp"
    ],
    shortDescription: "Pre-owned 2017 Walther LG400 Anatomic 10m match air rifle (SN KBA4161) in blue-grey laminated stock with full factory accessory kit and air cylinder valid to August 2027.",
    fullDescription: "Verified pre-owned 2017 Walther LG400 Anatomic 10m competition air rifle bearing serial number KBA4161 ('Made in Germany cal. 4.5 F'). Built on Walther's blue-grey multi-laminate Anatomic wood stock with a mechanical match trigger and integrated dry-fire selector lever ('T'). Comes with the complete range-ready accessory bundle including Walther precision match diopter sight, silver muzzle extension with front sight tunnel on elevation risers, adjustable match buttplate with hook, Walther 300-bar silver compressed air cylinder stamped 'USEABLE TILL: 08/027' (manometer in the green zone), original Walther blue folding hex multi-tool, brass cylinder filling adapter, blue Walther accessory storage case with mounting screws and cleaning cord, circular eye blinder, pellet storage box, safety breech cord, and original black Walther hard flight case. Compliant under Indian Arms Rules 2016 (0.177 / 4.5 mm calibre, under 7.5 Joules match energy — no arms licence required).",
    specifications: {
      "Calibre": "4.5 mm (.177) — ISSF 10m Competition Standard",
      "Model": "Walther LG400 Anatomic (Mechanical)",
      "Manufacture Year / SN": "2017 (SN KBA4161 — Made in Germany)",
      "Cylinder Validity": "Valid to August 2027 (Factory Stamped 08/027 — 300 bar)",
      "Trigger": "Mechanical Match Two-Stage Trigger with Dry-Fire Lever (T)",
      "Stock": "Blue-Grey Multi-Laminate Anatomic Wood Stock",
      "Sighting System": "Walther Precision Match Rear Diopter (bei H T) & Front Sight Tunnel on Elevation Risers",
      "Included Kit": "Full Loaded Bundle: Multi-Tool, Brass Adapter, Blue Case, Blinder, Pellet Box & Hard Case",
      "Velocity / Energy": "Match Spec (< 7.5 Joules, Category III(f) Arms Rules 2016 Compliant)"
    },
    conditionDisclosure: [
      "Verified German proofmark ('Made in Germany cal. 4.5 F') with engraved serial number KBA4161.",
      "Silver 300-bar Walther compressed air cylinder stamped 'USEABLE TILL: 08/027' with gauge holding green pressure.",
      "Blue-grey multi-laminate Anatomic stock showing crisp 'WALTHER' and 'ANATOMIC' branding with range inspection decals.",
      "Supplied as a complete match kit with factory tools, brass charging adapter, eye blinder, spare hardware, and flight case."
    ],
    includedItems: [
      "2017 Walther LG400 Anatomic 10m Match Air Rifle (SN KBA4161)",
      "Walther Silver 300-Bar Compressed Air Cylinder (Valid to 08/2027)",
      "Walther Precision Match Rear Diopter & Front Sight Tunnel on Risers",
      "Original Walther Silver Muzzle Extension & Adjustable Match Buttplate with Hook",
      "Walther Blue Folding Hex Multi-Tool & Brass Cylinder Filling Adapter",
      "Walther Blue Accessory Box with Mounting Screws & Barrel Cleaning Cord",
      "Circular Black Eye Blinder, Safety Breech Cord, Pellet Storage Box & Walther Hard Flight Case"
    ],
    badge: "Full Kit / Valid to 2027",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-anatomic-2025-01",
    slug: "2025-walther-lg400-anatomic-air-rifle",
    title: "2025 Walther LG400 Anatomic Match Air Rifle (Mechanical Trigger — SN KBC4604)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Like-New 2025 Spec",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2025-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2025-2.webp"
    ],
    shortDescription: "Verified pre-owned 2025 Walther LG400 Anatomic 10m match air rifle (SN KBC4604). Features blue-grey multi-laminate anatomic stock, mechanical match trigger with dry-fire mode, hard flight case, and dedicated Walther toolkit.",
    fullDescription: "A virtually new-generation pre-owned find: 2025 Walther LG400 Anatomic 10m competition air rifle manufactured in Germany (Serial No. KBC4604). Built with Walther's precision two-stage mechanical match trigger and integrated F/T dry-fire selector, carbon-woven barrel sleeve with matching Walther muzzle tube, signature blue-grey laminated wood anatomic stock, 3D sculpted anatomic grip, and multi-adjustable match buttplate and cheekpiece. Complete with factory Walther hard protective flight case, Walther accessory kit box, sight elevation risers, match diopter rear sight, front tunnel, and RWS pellet tin.",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical)",
      "Manufacturing Year": "2025 (Serial No. KBC4604, Made in Germany)",
      "Cylinder Validity": "Original Walther Match Air Cylinder (Valid to 2035 ISSF)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air Technology",
      "Trigger System": "Mechanical Two-Stage Match Trigger with Dry-Fire Selector (F/T)",
      "Stock Material": "Blue-Grey Multi-Laminate Anatomic Wood Stock",
      "Grip & Buttplate": "3D Sculpted Anatomic Grip with Adjustable Match Buttplate",
      "Sighting System": "Precision Match Diopter & Front Sight Tunnel with Risers",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "Authentic German manufacture proofmarks with verified serial number KBC4604.",
      "Crisp two-stage mechanical match trigger and dry-fire training toggle verified 100% operational.",
      "Immaculate blue-grey laminated wood stock and clean silver Absorber receiver housing.",
      "Complete with original Walther hard flight case, accessory tool box, and match sights."
    ],
    includedItems: [
      "2025 Walther LG400 Anatomic 10m Match Air Rifle (SN KBC4604)",
      "Original Walther Compressed Air Cylinder",
      "Precision Match Diopter Rear Sight & Front Sight Tunnel with Elevation Risers",
      "Original Walther Hard Protective Flight Case",
      "Walther Dedicated Accessory Box with Hex Tool Set & Filling Adapter"
    ],
    badge: "2025 Model / Mint Condition",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-itec-manual-2024-02",
    slug: "2024-walther-lg500-itec-m-air-rifle-sn090641",
    title: "2024 Walther LG500 itec M Match Air Rifle (Mechanical Trigger — Cylinder to 04/34)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Complete Flagship Kit",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg500-itec-manual-2024-sn090641-1.webp",
      "/images/products/rifles/walther-lg500-itec-manual-2024-sn090641-2.webp",
      "/images/products/rifles/walther-lg500-itec-manual-2024-sn090641-3.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LG500 itec M (Mechanical) 10m match air rifle (Cylinder SN 090641, valid until April 2034). Equipped with silver barrel balance weights, blue muzzle sleeve, 10.9 receiver decal, hard case & padded rifle bag.",
    fullDescription: "A premier current-generation pre-owned Olympic rifle: 2024 Walther LG500 itec M (Mechanical Match Trigger) in immaculate Matte Black & Blue Anodized accent finish. Built around Walther's itec adaptive chassis absorption system, this rifle adds tuned stainless barrel balance rings ahead of the carbon shroud and blue anodized Walther muzzle adapter. Includes factory-original Walther compressed air cylinder stamped SN 090641 and 'useable until: 04/34' (ISSF certified through April 2034). Supplied with original Walther deluxe hard flight case, Walther padded soft rifle slip, match rear diopter in presentation box, brass filling adapter, tools, and safety cord.",
    specifications: {
      "Model": "Walther LG500 itec M (Mechanical Match Trigger)",
      "Manufacturing Year": "2024 (German Manufacture)",
      "Cylinder Validity": "Valid to April 2034 (04/34 Factory Stamped — SN 090641)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air with itec Vibration Absorption",
      "Trigger System": "Mechanical Two-Stage Match Trigger (Micro-Adjustable)",
      "Stock & Chassis": "Matte Black itec Alloy Skeleton with Blue Cheekpiece & Silver Forend Riser",
      "Barrel Setup": "Carbon Tension Shroud with Tuneable Silver Barrel Balance Weights & Blue Muzzle",
      "Sighting System": "Precision Match Diopter (In Storage Box) & Front Sight with Elevation Block",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Olympic Competition Spec)"
    },
    conditionDisclosure: [
      "Original Walther air cylinder stamped SN 090641, certified usable until 04/2034 under ISSF 10-year rules.",
      "Mechanical match trigger, bolt action, and dry-fire training mode inspected 100% functional.",
      "Includes tuned silver barrel balance rings and blue anodized muzzle weight tube.",
      "Complete with Walther hard flight case, padded Walther soft case, accessory box, and fill adapter."
    ],
    includedItems: [
      "2024 Walther LG500 itec M 10m Match Air Rifle",
      "Factory Original Walther Air Cylinder (Valid to 04/2034 — SN 090641)",
      "Tuned Silver Barrel Weights & Blue Walther Muzzle Adapter",
      "Match Diopter Rear Sight & Front Sight Tunnel",
      "Walther Hard Flight Case + Walther Padded Travel Soft Slip",
      "Walther Tool Box, Brass Filling Adapter & Safety Line"
    ],
    badge: "04/34 Cylinder / LG500 itec M",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-anatomic-2021-01",
    slug: "2021-walther-lg400-anatomic-air-rifle",
    title: "2021 Walther LG400 Anatomic Match Air Rifle (Blue Laminate Stock & MEC Contact III)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Excellent / MEC Buttplate Upgrade",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2021-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2021-2.webp",
      "/images/products/rifles/walther-lg400-anatomic-2021-3.webp",
      "/images/products/rifles/walther-lg400-anatomic-2021-4.webp"
    ],
    shortDescription: "Verified pre-owned 2021 Walther LG400 Anatomic 10m match air rifle in blue laminated wood stock. Upgraded with MEC Contact III buttplate, championship equipment control sticker, complete Walther case, weights & target group card.",
    fullDescription: "A richly equipped, competition-tested 2021 Walther LG400 Anatomic 10m match air rifle in classic blue laminated wood finish (Made in Germany). Featuring Walther's Absorber recoil dampening system and crisp mechanical two-stage match trigger, this rifle has been upgraded with an authentic MEC Contact III adjustable match buttplate for superior shoulder pocket stability. Features woven carbon barrel jacket with Walther LG400 silver muzzle extension, match diopter rear sight, laminated anatomic grip, adjustable cheekpiece, and championship equipment control sticker (#3247). Delivered as a complete kit inside its original Walther flight case with factory test target group card, spare blue forend weight/rest module, sight risers, brass filling adapter, tools, and RWS R10 Match pellets.",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical / MEC Upgrade)",
      "Manufacturing Year": "2021 (Made in Germany)",
      "Cylinder Validity": "Original Black Walther 300 bar Cylinder (Valid to 2031 ISSF)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air with Absorber",
      "Trigger System": "Mechanical Match Two-Stage Trigger with Dry-Fire Mode",
      "Stock Material": "Signature Blue Laminated Anatomic Wood Stock",
      "Buttplate Upgrade": "MEC Contact III Multi-Axis Match Buttplate",
      "Sighting System": "Walther Precision Match Diopter, Front Tunnel & Barrel Balance Rings",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "Competition-verified stock bearing official equipment control inspection sticker (#3247).",
      "Upgraded with premium MEC Contact III adjustable match buttplate.",
      "Mechanical trigger, bolt lever, and air regulator tested for steady match velocity.",
      "Includes factory test target card, spare blue riser module, accessory box, and Walther hard case."
    ],
    includedItems: [
      "2021 Walther LG400 Anatomic 10m Match Air Rifle",
      "Original Walther Compressed Air Cylinder (Valid to 2031)",
      "Installed MEC Contact III Match Buttplate",
      "Walther Precision Match Diopter & Front Sight Assembly with Barrel Weights",
      "Original Walther Hard Protective Flight Case",
      "Factory Test Target Card, Tool Box, Filling Adapter & Safety Flag"
    ],
    badge: "MEC Contact III / Complete Kit",
    inStock: true,
    featured: false
  },
  {
    id: "walther-lg400-alutec-silver-2021-01",
    slug: "2021-walther-lg400-alutec-silver-air-rifle",
    title: "2021 Walther LG400 Alutec Match Air Rifle (Silver Anodized Stock — SN KBB7127)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Very Good / Range Proven (SN KBB7127)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-alutec-silver-2021-1.webp",
      "/images/products/rifles/walther-lg400-alutec-silver-2021-2.webp",
      "/images/products/rifles/walther-lg400-alutec-silver-2021-3.webp",
      "/images/products/rifles/walther-lg400-alutec-silver-2021-4.webp"
    ],
    shortDescription: "Verified pre-owned 2021 Walther LG400 Alutec 10m match air rifle in classic silver aluminium finish (Receiver DE 2021, SN KBB7127). Includes match diopter on risers, multi-axis buttplate, Walther tool kit & accessory box.",
    fullDescription: "A precision-built 2021 Walther LG400 Alutec 10m match air rifle in crisp silver anodized aluminium chassis (Receiver clearly stamped 'Made in Germany DE 2021 cal. 4,5 KBB7127'). Features Walther's balanced mechanical match trigger, woven silver-carbon barrel jacket with Walther extension tube, Walther match diopter rear sight & front sight tunnel on elevation risers, articulated match hook buttplate, and multi-post adjustable cheekpiece. Includes Walther blue folding hex multi-tool and dedicated black accessory storage box with weights and adapters.",
    specifications: {
      "Model": "Walther LG400 Alutec Competition (Silver)",
      "Manufacturing Year": "2021 (Receiver DE 2021 / SN KBB7127)",
      "Cylinder Validity": "Original Walther 300 bar Cylinder (Valid to 2031 ISSF)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air Technology",
      "Trigger System": "Mechanical Two-Stage Match Trigger",
      "Stock & Chassis": "Silver Anodized Alutec Aluminium Skeleton Stock",
      "Sighting System": "Walther Precision Match Diopter & Front Tunnel on Risers",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "Verified 2021 German receiver proofmark 'DE 2021' with serial number KBB7127.",
      "Clean matte silver Alutec stock with custom wood contour insert on anatomical grip.",
      "Mechanical trigger break and regulator output thoroughly checked on range firing bench.",
      "Includes Walther folding blue multi-tool and black Walther accessory box with weights/adapters."
    ],
    includedItems: [
      "2021 Walther LG400 Alutec Silver 10m Match Air Rifle (SN KBB7127)",
      "Original Walther Compressed Air Cylinder (Valid to 2031)",
      "Walther Precision Match Diopter & Front Sight Assembly on Risers",
      "Walther Accessory Box with Counterweights & Filling Adapter",
      "Walther Blue Folding Multi-Tool Hex Set"
    ],
    badge: "2021 Build / SN KBB7127",
    inStock: true,
    featured: false
  },
  {
    id: "steyr-evo-10-silver-2025-01",
    slug: "2025-steyr-evo-10-mechanical-air-pistol-silver",
    title: "2025 Steyr evo 10 Mechanical 10m Match Air Pistol (Silver Frame — Dual Cylinders)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / Like-New 2025 Build",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/steyr-evo-10-silver-2025-1.webp"
    ],
    shortDescription: "Verified pre-owned 2025 Steyr evo 10 mechanical 10m match air pistol in silver anodized frame (SN 916543). Features ball-bearing mechanical trigger, dual black Steyr 200 bar cylinders, Steyr walnut grip, and original green-lined hard case.",
    fullDescription: "A near-new Austrian match classic: verified 2025 Steyr evo 10 mechanical 10m competition air pistol in silver anodized finish (Serial No. 916543, Made in Austria). Built with Steyr's patented stabilizer, fluted stainless barrel with 8-duct STEYR compensator, and ultra-crisp ball-bearing mechanical two-stage match trigger. Fitted with a stippled Steyr anatomical walnut match grip with adjustable palm shelf. Outstanding value package featuring TWO black Steyr 200 bar compressed air cylinders (2035 ISSF window), original Steyr Sport green-velvet hard case, brass charging adapter, and factory accessory tray.",
    specifications: {
      "Model": "Steyr evo 10 Mechanical (Silver Frame)",
      "Manufacturing Year": "2025 (Serial No. 916543, Made in Austria)",
      "Cylinder Validity": "Dual Black Steyr 200 bar Match Cylinders (Valid to 2035 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Precision Ball-Bearing Mechanical Two-Stage Match Trigger",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Frame & Barrel": "Silver Anodized Frame with Fluted Barrel & 8-Duct Compensator",
      "Grip": "Stippled Steyr Anatomic Walnut Match Grip with Adjustable Palm Shelf",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Sight Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Austrian proofmarks with serial number 916543.",
      "Like-new 2025 cosmetic condition across silver frame, compensator, and grip.",
      "Mechanical match trigger, stabilizer, and dry-fire mechanism verified 100% operational.",
      "Includes TWO black Steyr compressed air cylinders, brass fill adapter, and Steyr green velvet flight case."
    ],
    includedItems: [
      "2025 Steyr evo 10 Mechanical 10m Match Air Pistol (SN 916543)",
      "2x Original Black Steyr 200 bar Match Cylinders (Valid to 2035)",
      "Steyr Stippled Anatomical Walnut Match Grip",
      "Original Steyr Sport Green-Lined Hard Flight Case",
      "Brass Air Cylinder Charging Adapter & Tool Case"
    ],
    badge: "2025 Build / Dual Cylinders",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-evo-10e-silver-2024-01",
    slug: "2024-steyr-evo-10e-electronic-air-pistol-silver",
    title: "2024 Steyr evo 10 E Electronic 10m Match Air Pistol (Silver Edition — Valid to 2034)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Excellent / Dual 01/34 Cylinders",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/steyr-evo-10e-silver-2024-1.webp",
      "/images/products/pistols/steyr-evo-10e-silver-2024-2.webp",
      "/images/products/pistols/steyr-evo-10e-silver-2024-3.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Steyr evo 10 E electronic 10m match air pistol in silver finish (SN 606941). Features electronic trigger, dual silver Steyr cylinders stamped 2024/01 (valid to Jan 2034 ISSF), walnut grip, and Steyr hard case.",
    fullDescription: "An elite Olympic electronic pistol setup: verified 2024 Steyr evo 10 E (Electronic Trigger) 10m match air pistol in brushed silver anodized finish (Serial No. 606941, Made in Austria). Marked 'evo 10 E — STEYR SPORT AUSTRIA' on the frame, delivering drag-free electronic trigger release powered by an internal rechargeable battery, coupled with Steyr's patented stabilizer and vented barrel shroud. Includes TWO matching silver Steyr 200 bar match compressed air cylinders clearly stamped '2024/01 34' (valid until January 2034 under ISSF 10-year rules). Complete with anatomical walnut match grip with adjustable palm rest, brass charging adapter, and original Steyr green-velvet flight case.",
    specifications: {
      "Model": "Steyr evo 10 E Electronic (Silver Edition)",
      "Manufacturing Year": "2024 (Serial No. 606941, Steyr Sport Austria)",
      "Cylinder Validity": "Dual Silver Steyr 200 bar Cylinders Stamped 2024/01 (Valid to Jan 2034 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Electronic Match Trigger with Rechargeable Battery",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Frame & Barrel": "Silver Anodized Frame with Vented Shroud & Patented Stabilizer",
      "Grip": "Steyr Anatomical Walnut Match Grip with Adjustable Palm Rest",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Sight Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Verified Austrian receiver stamp 'evo 10 E' and serial number 606941.",
      "Cylinder closeup verifies factory stamp '2024/01 34' — certified valid until January 2034 under ISSF rules.",
      "Electronic trigger circuit, switch response, and battery retention verified 100% operational.",
      "Supplied with TWO matching silver cylinders, Steyr green-velvet hard flight case, and brass fill adapter."
    ],
    includedItems: [
      "2024 Steyr evo 10 E Electronic 10m Match Air Pistol (SN 606941)",
      "2x Factory Silver Steyr 200 bar Cylinders (Stamped 2024/01 — Valid to Jan 2034)",
      "Steyr Anatomical Walnut Match Grip",
      "Original Steyr Green-Lined Protective Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter"
    ],
    badge: "Dual 01/34 Cylinders / E-Trigger",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-2018-dual-2024-01",
    slug: "2018-morini-cm-162ei-electronic-air-pistol-2024-cylinders",
    title: "2018 Morini CM 162 EI Electronic 10m Match Air Pistol (Dual 2024 Red Cylinders)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / Upgraded Dual 2024 Cylinders",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-2018-dual-2024-1.webp"
    ],
    shortDescription: "Verified pre-owned 2018 Morini CM 162 EI electronic 10m match air pistol (SN 30648, Made in Switzerland). Upgraded with TWO 2024-stamped Red Morini cylinders (2024/W — valid to 2034 ISSF), walnut match grip & Morini red velvet flight case.",
    fullDescription: "Exceptional competition longevity: authentic 2018 Morini CM 162 EI electronic 10m match air pistol in matte black finish (Serial No. 30648, Made in Switzerland). Powered by Morini's renowned electronic micro-switch trigger with gold trigger blade for instantaneous, zero-creep shot release. Major highlight: both cylinders are upgraded factory-new 2024 Red Morini Competition 200 bar cylinders clearly stamped '2024/W', granting full ISSF tournament certification through 2034. Complete with Cesare Morini anatomical walnut match grip with adjustable palm rest, brass charging adapter, and original black Morini flight case with red velvet pad.",
    specifications: {
      "Model": "Morini CM 162 EI Electronic (Black Frame / Red Cylinders)",
      "Manufacturing Year": "2018 (Serial No. 30648, Made in Switzerland)",
      "Cylinder Validity": "Dual Upgraded 2024 Red Morini Cylinders (Stamped 2024/W, Valid to 2034 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Friction-Free Electronic Match Trigger with Gold Blade",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Grip": "Cesare Morini Anatomical Walnut Match Grip with Adjustable Palm Rest",
      "Sighting System": "Fully Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Swiss serial number 30648 on matte black frame.",
      "Upgraded with TWO brand-new 2024 Red Morini cylinders (stamped 2024/W — valid to 2034 under ISSF rules).",
      "Electronic trigger circuitry, battery compartment, and dry-fire training mode verified 100% operational.",
      "Complete with Morini hard case with red velvet pad, brass fill adapter, and accessory box."
    ],
    includedItems: [
      "2018 Morini CM 162 EI Electronic Air Pistol (SN 30648)",
      "2x Upgraded 2024 Red Morini 200 bar Match Cylinders (Stamped 2024/W — Valid to 2034)",
      "Cesare Morini Anatomical Walnut Match Grip",
      "Original Morini Hard Flight Case with Red Velvet Pad",
      "Brass Air Cylinder Charging / Filling Adapter & Tool Box"
    ],
    badge: "Dual 2034 Cylinders",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-itec-e-2023-01",
    slug: "2023-walther-lg500-itec-e-air-rifle",
    title: "2023 Walther LG500 itec E Match Air Rifle (Electronic Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Valid to 11/33 (E-Trigger)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg500-itec-electronic-2023-1.webp",
      "/images/products/rifles/walther-lg500-itec-electronic-2023-2.webp",
      "/images/products/rifles/walther-lg500-itec-electronic-2023-3.webp",
      "/images/products/rifles/walther-lg500-itec-electronic-2023-4.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Walther LG500 itec E (Electronic) 10m match air rifle (SN KNA0363). Equipped with electronic match trigger and factory Walther cylinder valid until November 2033 (11/33).",
    fullDescription: "A world-class Olympic tier pre-owned rifle: the 2023 Walther LG500 itec E (Electronic Trigger) 10m competition air rifle in exceptional, range-tested condition (Receiver Serial No. KNA0363, Made in Germany). Integrating Walther's cutting-edge itec vibration-dampening chassis and biometric electronic trigger system, this rifle delivers zero-recoil shot release, digital dry-fire capability, and customizable trigger parameters. Fitted with an original Walther match compressed air cylinder stamped 'useable until: 11/33' (certified valid through November 2033 under ISSF 10-year regulations). Features biometric ProTouch anatomical match grip, multi-axis 3D cheekpiece, micro-adjustable buttplate, and carbon barrel shroud. Includes original Walther deluxe hard case, tools, and charging cable.",
    specifications: {
      "Model": "Walther LG500 itec E (Electronic Trigger)",
      "Manufacturing Year": "2023 (Serial No. KNA0363, Germany)",
      "Cylinder Validity": "Valid to November 2033 (11/33 Factory Stamped)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air with itec Absorption",
      "Trigger System": "Electronic Two-Stage Match Trigger (USB-C Rechargeable)",
      "Stock & Chassis": "itec Adaptive Black/Silver Alloy Skeleton with Carbon Tension Shroud",
      "Grip & Buttplate": "Biometric Match Grip, 3D Adjustable Buttplate",
      "Sighting System": "Walther Precision Match Diopter & Front Sight Assembly",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Olympic Competition Spec)"
    },
    conditionDisclosure: [
      "Authentic 2023 German manufacture with verified serial number KNA0363.",
      "Factory-original Walther compressed air cylinder certified usable until 11/2033 under ISSF rules.",
      "Electronic trigger circuit, trigger sensor, and rechargeable battery hold full verified charge.",
      "Pristine condition with factory Walther hard flight case and charging accessories included."
    ],
    includedItems: [
      "2023 Walther LG500 itec E 10m Match Air Rifle (SN KNA0363)",
      "Factory Original Walther Air Cylinder (Certified Valid to 11/2033)",
      "Walther Precision Match Diopter & Front Sight Assembly",
      "Walther Deluxe Hard Flight Case",
      "Charging Cable, Adjustment Tools & Filling Adapter"
    ],
    badge: "2033 Cylinder / E-Trigger",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-silver-2019-02",
    slug: "2019-morini-cm-162ei-silver-electronic-air-pistol-sn2014429",
    title: "2019 Morini CM 162 EI Electronic 10m Match Air Pistol (Silver Edition - SN 2014429)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Excellent / Range Verified (1.55L)",
    priceDisplay: "₹1,55,000",
    priceValue: 155000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-silver-2019-v2-1.webp",
      "/images/products/pistols/morini-cm-162ei-silver-2019-v2-2.webp",
      "/images/products/pistols/morini-cm-162ei-silver-2019-v2-3.webp"
    ],
    shortDescription: "Verified pre-owned 2019 Morini CM 162 EI electronic 10m match air pistol in Silver finish (SN 2014429). Competition verified with 40th North Zone & GV Mavlankar stickers. Valid factory red cylinder and Morini hard case.",
    fullDescription: "A tournament-proven Swiss precision match pistol: 2019 Morini CM 162 EI electronic 10m match air pistol in refined silver anodized finish (Serial No. 2014429, Made in Switzerland). This specimen carries verified competition equipment control stickers from both the 40th North Zone Shooting Championship and the All India GV Mavlankar Shooting Championship, testifying to its active range history and adherence to ISSF standards. Features Morini's renowned electronic micro-switch trigger with gold shoe for instant, drag-free release. Fitted with an original Morini red compressed air cylinder valid to 2029 under ISSF 10-year regulations, Cesare Morini anatomical walnut match grip, and original Morini protective hard flight case.",
    specifications: {
      "Model": "Morini CM 162 EI Electronic (Silver Edition)",
      "Manufacturing Year": "2019 (Serial No. 2014429, Bedano Switzerland)",
      "Cylinder Validity": "Original Morini 200 bar Red Cylinder Valid to 2029 (ISSF Certified)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Electronic Micro-Switch Match Trigger with Gold Shoe",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Equipment Control": "40th North Zone & All India GV Mavlankar Equipment Control Seals",
      "Grip": "Cesare Morini Anatomical Walnut Match Grip (Adjustable Palm Shelf)",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Swiss serial number 2014429 on silver anodized frame.",
      "Verified competition equipment control stickers from 40th North Zone and GV Mavlankar championships.",
      "Electronic trigger circuit and battery compartment fully inspected and functional.",
      "Original red Morini cylinder holding full pressure, valid through 2029.",
      "Supplied with Morini hard protective flight case and filling adapter."
    ],
    includedItems: [
      "2019 Morini CM 162 EI Electronic Air Pistol (SN 2014429)",
      "Factory Red Morini 200 bar Match Air Cylinder (Valid to 2029)",
      "Cesare Morini Anatomical Walnut Match Grip",
      "Original Morini Hard Travel Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter"
    ],
    badge: "Championship Verified / ₹1.55L",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-black-blue-2024-01",
    slug: "2024-morini-cm-162ei-electronic-air-pistol-dual-cylinder",
    title: "2024 Morini CM 162 EI Electronic 10m Match Air Pistol (Dual Cylinders)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 41st North Zone Verified",
    priceDisplay: "₹1,75,000",
    priceValue: 175000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-black-blue-2024-1.webp",
      "/images/products/pistols/morini-cm-162ei-black-blue-2024-2.webp",
      "/images/products/pistols/morini-cm-162ei-black-blue-2024-3.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Morini CM 162 EI electronic 10m match air pistol (SN 34387). Complete with TWO blue match cylinders, 41st North Zone 2024 competition seal, anatomical walnut grip, and Morini hard case.",
    fullDescription: "A top-tier 2024 pre-owned match pistol package: authentic 2024 Morini CM 162 EI electronic 10m air pistol manufactured in Switzerland (Serial No. 34387). Fresh from competition with an official 41st North Zone Shooting Championship 2024 equipment control sticker affixed to the receiver. Features Morini's world-leading electronic trigger mechanism with zero mechanical backlash and crisp break at 500g. Comes equipped with TWO original Morini 200 bar match cylinders (both blue), ensuring seamless competition backups with ISSF certification valid through 2034. Delivered complete with Cesare Morini anatomical walnut grip, original Morini flight case, and charging adapter.",
    specifications: {
      "Model": "Morini CM 162 EI Electronic (Black Frame / Blue Cylinders)",
      "Manufacturing Year": "2024 (Serial No. 34387, Switzerland)",
      "Cylinder Validity": "Dual Morini 200 bar Blue Cylinders (Valid to 2034 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Electronic Micro-Switch Match Trigger with Gold Shoe",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Equipment Control": "41st North Zone Shooting Championship 2024 Inspected",
      "Grip": "Cesare Morini Anatomical Walnut Match Grip (Adjustable Palm Shelf)",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Swiss serial number 34387 with verified 41st North Zone 2024 equipment control seal.",
      "Electronic trigger circuit, micro-switch, and dry-fire selector 100% verified.",
      "Includes TWO authentic Morini match cylinders (both blue) certified valid to 2034 under ISSF regulations.",
      "Flawless matte black anodized receiver and compensator.",
      "Supplied complete with Morini hard flight case, tools, and filling adapter."
    ],
    includedItems: [
      "2024 Morini CM 162 EI Electronic Air Pistol (SN 34387)",
      "2x Factory Original Blue Morini 200 bar Cylinders (Valid to 2034)",
      "Cesare Morini Anatomical Walnut Match Grip",
      "Original Morini Protective Hard Travel Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter"
    ],
    badge: "Dual Cylinders / 2024 NZ Tested",
    inStock: true,
    featured: true
  },
  {
    id: "fwb-900-alu-2024-01",
    slug: "2024-feinwerkbau-900-alu-air-rifle",
    title: "2024 Feinwerkbau 900 Alu Match Air Rifle (Centra Sights & Blue Handrest)",
    brand: "Feinwerkbau",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Range Tested",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-2024-1.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2024-2.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2024-3.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2024-4.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Feinwerkbau 900 Alu 10m match air rifle. Equipped with Feinwerkbau absorber system, custom anodized blue forend palm rest, Centra precision sights, and factory silver match cylinder.",
    fullDescription: "An exceptional modern Olympic air rifle listing: the 2024 Feinwerkbau 900 Alu 10m match air rifle in immaculate, range-verified condition (Made in Oberndorf, Germany). The 900 series represents the pinnacle of German precision engineering, featuring Feinwerkbau's integrated impulse absorber for recoil-free shot release and a match trigger with micro-adjustment capabilities. Fitted with an original Feinwerkbau high-pressure compressed air cylinder holding solid pressure, custom blue anodized forend palm rest with riser blocks, Centra match sight system, and MEC Contact 3D adjustable buttplate. Thoroughly range tested on electronic targets for grouping and velocity consistency.",
    specifications: {
      "Model": "Feinwerkbau 900 Alu Match Air Rifle",
      "Manufacturing Year": "2024 (Oberndorf, Germany)",
      "Cylinder Validity": "Original Feinwerkbau 200 bar Match Cylinder — Valid to 2034",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Precision Mechanical Match Trigger with Dry-Fire Simulator",
      "Trigger Pull Weight": "Calibrated to ISSF Match Standard",
      "Stock & Chassis": "Milled Black Anodized Alloy Skeleton with Custom Blue Forend Riser",
      "Buttplate & Cheekpiece": "MEC Contact 3D Buttplate, Fully Adjustable Cheek Assembly",
      "Sighting System": "Centra Precision Match Diopter & Front Sight Tunnel with Risers",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Manufactured in 2024 — verified German proofmarks with immaculate matte chassis.",
      "Precision mechanical match trigger and dry-fire simulator tested 100% operational.",
      "Original Feinwerkbau compressed air cylinder pressure tested and certified valid to 2034 under ISSF rules.",
      "Fitted with Centra precision match diopter and custom blue forend palm rest.",
      "Complete with cylinder fill adapter and adjustment tools."
    ],
    includedItems: [
      "2024 Feinwerkbau 900 Alu 10m Match Air Rifle",
      "Original Feinwerkbau 200 bar Compressed Air Cylinder (Valid to 2034)",
      "Centra Precision Match Diopter & Front Sight Tunnel",
      "Custom Blue Anodized Forend Palm Rest & Riser Blocks",
      "MEC Contact 3D Adjustable Match Buttplate",
      "Brass Air Cylinder Charging / Filling Adapter & Adjustment Toolkit"
    ],
    badge: "2034 Cylinder / Mint 900",
    inStock: true,
    featured: true
  },
  {
    id: "fwb-900-alu-2026-cylinder-01",
    slug: "feinwerkbau-900-alu-air-rifle-2026-cylinder",
    title: "Feinwerkbau 900 Alu Match Air Rifle (with 2026 Cylinder & Factory Case)",
    brand: "Feinwerkbau",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Excellent / Range Inspected",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned competition air weapon transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-2026-cylinder-1.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-cylinder-2.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-cylinder-3.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-cylinder-4.webp",
      "/images/products/rifles/feinwerkbau-900-alu-2026-cylinder-5.webp"
    ],
    shortDescription: "Verified pre-owned Feinwerkbau 900 Alu 10m match air rifle. Complete with Feinwerkbau hard protective case, operator manual, factory wooden forend raiser, and match cylinder valid to 2036 (stamped 2026/01).",
    fullDescription: "A turnkey championship package: verified pre-owned Feinwerkbau 900 Alu 10m match air rifle in black anodized finish (Made in Germany). This rifle includes a brand-new 2026-stamped factory Feinwerkbau compressed air cylinder (stamped 2026/01), granting a full 10-year ISSF competition validity window up to 2036. Features an ergonomic walnut match forend raiser, multi-element Feinwerkbau match buttplate with balance weights, and factory precision diopter sight. Supplied complete with original Feinwerkbau molded foam hard transit case, factory operator manual, and fill adapter.",
    specifications: {
      "Model": "Feinwerkbau 900 Alu (Black Edition)",
      "Manufacturing Year": "Feinwerkbau Oberndorf (Cylinder Stamped 2026/01)",
      "Cylinder Validity": "Brand-New 2026 Feinwerkbau Cylinder (Stamped 2026/01, Valid to 2036 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Two-Stage Match Mechanical Trigger with Infinite Adjustability",
      "Stock & Chassis": "Milled Black Anodized Aluminum with Walnut Match Forend Raiser",
      "Buttplate & Weights": "Feinwerkbau Multi-Element Precision Buttplate Assembly & Stock Weights",
      "Sighting System": "Feinwerkbau Match Diopter & Front Sight Tunnel",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Olympic Competition Spec)"
    },
    conditionDisclosure: [
      "Range inspected with verified German proofmarks and serial numbering.",
      "Fitted with brand-new 2026 replacement cylinder giving full 10-year ISSF eligibility to 2036.",
      "Vibration absorber, dry-fire simulator, and trigger release tested 100% operational.",
      "Supplied complete with original Feinwerkbau foam-fitted hard transit case and operator manual."
    ],
    includedItems: [
      "Feinwerkbau 900 Alu 10m Match Air Rifle",
      "Feinwerkbau 200 bar Match Compressed Air Cylinder (Valid to 2036)",
      "Original Feinwerkbau Deluxe Fitted Hard Protective Case",
      "Feinwerkbau Factory Operator Manual & Documentation",
      "Walnut Forend Palm Rest & Riser Blocks",
      "Brass Air Cylinder Charging / Filling Adapter"
    ],
    badge: "Cylinder to 2036 / Case Included",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-titanium-2023-01",
    slug: "2023-morini-cm-162ei-titanium-electronic-air-pistol-custom-grip",
    title: "2023 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Custom Match Grip)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / Range Tuned (1.90L)",
    priceDisplay: "₹1,90,000",
    priceValue: 190000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-2023-1.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2023-2.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2023-3.webp",
      "/images/products/pistols/morini-cm-162ei-titanium-2023-4.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (SN 2017101). Features Titanium anodized frame, custom-contoured walnut match grip, and factory Morini cylinder stamped 2023/A valid to 2033.",
    fullDescription: "A championship-proven Swiss competition pistol: authentic 2023 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (Serial No. 2017101, Made in Switzerland). Featuring Morini's elite Titanium gray finish on the action and barrel sleeve, paired with Morini's micro-switch electronic trigger with gold trigger shoe for instant, drag-free release. Fitted with an athlete-customized anatomical match walnut grip with textured stippling and contouring for exceptional hand lock-in. Supplied with an original Morini 200 bar cylinder stamped 2023/A (certified valid until 2033 under ISSF 10-year regulations) and Morini protective hard flight case.",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition",
      "Manufacturing Year": "2023 (Serial No. 2017101, Made in Switzerland)",
      "Finish": "Exclusive Titanium Gray Anodized Action & Barrel Sleeve",
      "Cylinder Validity": "Original Morini 200 bar Match Cylinder Stamped 2023/A (Valid to 2033 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Friction-Free Electronic Match Trigger with Gold Blade",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Grip": "Customized Anatomical Match Grip with Ergonomic Stippling & Palm Rest",
      "Sighting System": "Fully Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Verified Swiss serial number 2017101 on Titanium anodized frame.",
      "Electronic trigger circuitry, LED indicator, and dry-fire training selector verified 100% operational.",
      "Original Morini 2023-stamped cylinder (2023/A) pressure tested and certified valid to 2033 under ISSF rules.",
      "Fitted with athlete-customized anatomical match grip for optimal stability.",
      "Complete with Morini hard flight case and charging adapter."
    ],
    includedItems: [
      "2023 Morini CM 162 EI Titanium Edition Electronic Air Pistol (SN 2017101)",
      "Original Morini 200 bar Match Cylinder Stamped 2023/A (Valid to 2033)",
      "Customized Anatomical Match Grip with Adjustable Palm Shelf",
      "Original Morini Protective Hard Travel Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter"
    ],
    badge: "Valid to 2033 / Titanium",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-challenge-e-2023-01",
    slug: "2023-steyr-challenge-e-electronic-air-rifle",
    title: "2023 Steyr Challenge E Electronic 10m Match Air Rifle (Pre-Owned)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Tested Competition Ready",
    priceDisplay: "₹2,45,000",
    priceValue: 245000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/rifles/steyr-challenge-e-2023-1.webp",
      "/images/products/rifles/steyr-challenge-e-2023-2.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Steyr Challenge E electronic 10m match air rifle. Steyr flagship electronic match rifle with frictionless trigger, MEC Contact III buttplate, match diopter, Steyr barrel weights, hard case, and test card.",
    fullDescription: "A rare and coveted opportunity: authentic verified 2023 Steyr Challenge E (Electronic) 10m match air rifle manufactured in Austria. The Steyr Challenge E is world-renowned for its patented electronic match trigger with micro-switch break and zero lock time, granting shooters unmatched stability and trigger break consistency during 60-shot qualification rounds. Built on Steyr's vibration-free monolithic chassis with integrated stabilizer, featuring an anatomical match laminated wood grip, micro-adjustable cheekpiece, and MEC Contact III competition buttplate. Complete with factory Steyr match diopter rear sight and front sight tunnel, original Steyr compressed air cylinder with manometer, barrel balance weights, Steyr blue hard transit case, factory test target card, manual, and RWS match pellets.",
    specifications: {
      "Model": "Steyr Challenge E (Electronic)",
      "Manufacturing Year": "2023 (Made in Austria)",
      "Cylinder Validity": "Original Steyr 200 bar Match Cylinder (Inspected & Pressure Tested)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Patented Steyr Electronic Match Trigger (E-Trigger) with Rechargeable Battery",
      "Trigger Pull Weight": "Calibrated to ISSF 10m Rifle Standard",
      "Chassis & Bedding": "Monolithic Aluminium Match Chassis with Patented Steyr Stabilizer",
      "Buttplate & Cheekpiece": "MEC Contact III Multi-Adjustable Buttplate & Micro-Adjustable Cheekpiece",
      "Sighting System": "Steyr Precision Match Diopter Rear Sight & Front Sight Tunnel",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Austrian Steyr manufacturing with pristine action and flawless stock finish.",
      "Steyr electronic trigger unit, battery retention, and dry-fire mechanism verified 100% operational.",
      "Original Steyr compressed air cylinder manometer holding healthy operational pressure.",
      "Factory test target group documentation and owner manual included.",
      "Complete with Steyr hard carry case, barrel weights, charging adapter, and tools."
    ],
    includedItems: [
      "2023 Steyr Challenge E Electronic 10m Match Air Rifle",
      "Original Steyr 200 bar Match Compressed Air Cylinder with Pressure Gauge",
      "MEC Contact III Multi-Adjustable Match Buttplate",
      "Steyr Precision Match Diopter Sight & Front Sight Tunnel",
      "Steyr Barrel Balance Weights",
      "Original Steyr Hard Carry Case & Factory Test Target Card",
      "Brass Air Cylinder Charging / Filling Adapter & Hex Key Toolkit",
      "RWS Match Pellets"
    ],
    badge: "E-Trigger / Mint",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-evo-10-silver-2018-01",
    slug: "2018-steyr-evo-10-mechanical-air-pistol-silver",
    title: "2018 Steyr evo 10 Mechanical 10m Match Air Pistol (Silver Frame)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / Range Inspected",
    priceDisplay: "₹95,000",
    priceValue: 95000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/steyr-evo-10-silver-2018-1.webp",
      "/images/products/pistols/steyr-evo-10-silver-2018-2.webp",
      "/images/products/pistols/steyr-evo-10-silver-2018-3.webp",
      "/images/products/pistols/steyr-evo-10-silver-2018-4.webp",
      "/images/products/pistols/steyr-evo-10-silver-2018-5.webp"
    ],
    shortDescription: "Verified pre-owned 2018 Steyr evo 10 mechanical 10m match air pistol (Silver frame, SN 764509). Features precision mechanical ball-bearing trigger, anatomic walnut match grip, dual Steyr match cylinders (valid to September 2028 under ISSF 10-year rule), and Steyr green hard case.",
    fullDescription: "An authentic, high-precision 2018 Steyr evo 10 mechanical 10m match air pistol in silver anodized finish (Serial No. 764509, Made in Austria). The Steyr evo 10 represents the benchmark in Olympic mechanical pistol engineering, featuring Steyr's patented stabilizer with eight-hole barrel compensator and ball-bearing supported match trigger. Fitted with an ergonomic Steyr anatomical walnut match grip with adjustable palm shelf. Supplied complete with two factory-original black Steyr 200 bar air cylinders stamped 2018/09 (certified valid up to September 2028 under ISSF 10-year pneumatic rules and tested for pressure consistency), original Steyr green hard transit case, brass fill adapter, tool set, and factory documentation.",
    specifications: {
      "Model": "Steyr evo 10 Mechanical (Silver)",
      "Manufacturing Year": "2018 (Serial No. 764509, Made in Austria)",
      "Cylinder Validity": "Dual Steyr 200 bar Cylinders — Valid to September 2028 (Factory Stamped 2018/09)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Precision Mechanical Two-Stage Match Trigger (Ball-Bearing Supported)",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Frame & Barrel": "Silver Anodized Frame with 8-Duct Barrel Compensator",
      "Grip": "Ergonomic Steyr Anatomic Walnut Match Grip with Adjustable Palm Shelf",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Sight Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Verified Austrian manufacturing proofmarks with serial number 764509.",
      "Mechanical match trigger, dry-fire training selector, and sear engagement tested 100% operational.",
      "Supplied with two original Steyr 200 bar air cylinders certified valid to September 2028 under ISSF 10-year safety rules.",
      "Authentic Steyr walnut match grip with adjustable palm rest.",
      "Complete with original Steyr green hard case, charging adapter, and factory tools."
    ],
    includedItems: [
      "2018 Steyr evo 10 Mechanical 10m Match Air Pistol (SN 764509)",
      "2x Original Steyr 200 bar Compressed Air Cylinders (Valid to 2028)",
      "Steyr Original Green Hard Protective Carry Case",
      "Brass Air Cylinder Charging / Filling Adapter",
      "Steyr Adjustment Hex Key Tool Kit",
      "Factory Documentation & Test Target Card"
    ],
    badge: "Cylinder to 2028",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-black-red-2019-01",
    slug: "2019-morini-cm-162ei-electronic-air-pistol-black-red",
    title: "2019 Morini CM 162 EI Electronic 10m Match Air Pistol (Red Cylinder Edition)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / Championship Proven",
    priceDisplay: "₹1,15,000",
    priceValue: 115000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-black-red-2019-1.webp",
      "/images/products/pistols/morini-cm-162ei-black-red-2019-2.webp",
      "/images/products/pistols/morini-cm-162ei-black-red-2019-3.webp",
      "/images/products/pistols/morini-cm-162ei-black-red-2019-4.webp",
      "/images/products/pistols/morini-cm-162ei-black-red-2019-5.webp",
      "/images/products/pistols/morini-cm-162ei-black-red-2019-6.webp"
    ],
    shortDescription: "Verified pre-owned 2019 Morini CM 162 EI electronic 10m match air pistol (Black frame). State and national championship tested. Features electronic match trigger, S&P anatomical walnut grip, Red Morini cylinder, and hard flight case.",
    fullDescription: "An authentic, tournament-proven 2019 Morini CM 162 EI electronic 10m match air pistol in classic matte black finish (Made in Switzerland). Equipped with Morini's renowned electronic ball-bearing trigger mechanism featuring a gold trigger shoe, offering unmatched crispness and reliable dry-fire training capability. Features an ergonomic S&P / Cesare Morini anatomical walnut match grip with adjustable palm shelf, bearing official state and national competition equipment control seals. Fitted with an original Red Morini 200 bar compressed air cylinder with integrated pressure manometer. Delivered complete with original Morini hard protective carry case, charging adapter, and tools.",
    specifications: {
      "Model": "Morini CM 162 EI Electronic",
      "Manufacturing Year": "2019 (Made in Bedano, Switzerland)",
      "Cylinder Validity": "Factory Red Morini 200 bar Match Cylinder with Pressure Gauge",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Frictionless Electronic Match Trigger with Gold Blade",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Grip": "S&P / Cesare Morini Anatomical Walnut Match Grip with Adjustable Palm Rest",
      "Sighting System": "Fully Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Swiss manufacturing with verified championship equipment control inspection seals.",
      "Electronic trigger circuitry, micro-switch, and dry-fire mode tested 100% operational.",
      "Original Red Morini air cylinder holding steady pressure on manometer.",
      "Excellent mechanical condition with normal handling marks consistent with competition use.",
      "Supplied in original Morini hard protective case with tools and fill adapter."
    ],
    includedItems: [
      "2019 Morini CM 162 EI Electronic 10m Match Air Pistol",
      "Original Red Morini 200 bar Compressed Air Cylinder",
      "S&P / Cesare Morini Anatomical Walnut Match Grip",
      "Original Morini Hard Protective Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter & Hex Key Set"
    ],
    badge: "Championship Verified",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lp500-electronic-2024-01",
    slug: "2024-walther-lp500-electronic-10m-air-pistol",
    title: "2024 Walther LP500 Electronic 10m Match Air Pistol (E-Trigger / Blue Velvet Case)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / State & All-India Verified",
    priceDisplay: "₹1,48,000",
    priceValue: 148000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/walther-lp500-electronic-2024-1.webp",
      "/images/products/pistols/walther-lp500-electronic-2024-2.webp",
      "/images/products/pistols/walther-lp500-electronic-2024-3.webp",
      "/images/products/pistols/walther-lp500-electronic-2024-4.webp",
      "/images/products/pistols/walther-lp500-electronic-2024-5.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LP500 electronic 10m match air pistol. Verified at 57th West Bengal State & 37th All India Open Championships. Includes 2x Walther match cylinders, red trigger blade, charger, toolkit, and blue velvet case.",
    fullDescription: "An authentic, championship-certified 2024 Walther LP500 electronic 10m match air pistol manufactured in Ulm, Germany. Celebrated for its cutting-edge electronic trigger system (E-trigger) with signature red trigger shoe, delivering an instantaneous, frictionless release and unlimited dry-fire training capability. Features an ergonomic black 3D match grip with adjustable palm shelf, carrying authentic equipment control verification stickers from the 57th West Bengal State Shooting Championship and 37th All India GV Mavalankar Open. Outstanding equipment bundle: includes TWO factory-original Walther compressed air cylinders with working manometers, original electronic battery charger, Walther blue folding hex toolkit, brass filling adapter, and Walther hard flight case with luxurious blue velvet foam insert.",
    specifications: {
      "Model": "Walther LP500 Electronic (E-Trigger)",
      "Manufacturing Year": "2024 (Carl Walther Ulm, Germany)",
      "Cylinder Validity": "Dual Original Walther 200 bar Match Cylinders (Inspected & Pressure Tested)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Frictionless Electronic Match Trigger (E-Trigger) with Red Trigger Shoe",
      "Trigger Pull Weight": "ISSF 500g Standard (Micro-Adjustable First & Second Stage)",
      "Grip": "3D Anatomical Match Grip with Adjustable Palm Shelf & Competition Seals",
      "Equipment Control": "57th WB State & 37th All India Equipment Control Seals Verified",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Carl Walther Ulm German manufacture with verified championship equipment control inspection seals.",
      "Supplied with two original Walther compressed air cylinders holding steady manometer pressure.",
      "Electronic trigger unit, battery retention, USB charger, and dry-fire mode 100% operational.",
      "Pristine cosmetic and mechanical condition throughout.",
      "Complete with Walther hard case featuring blue velvet interior, charger, toolkit, and adapter."
    ],
    includedItems: [
      "2024 Walther LP500 Electronic 10m Match Air Pistol",
      "2x Original Walther Compressed Air Cylinders with Pressure Gauges",
      "Walther Electronic Trigger Charger & USB Cable",
      "Original Walther Blue Folding Hex Key Tool Set",
      "Brass Air Cylinder Charging / Filling Adapter",
      "Original Walther Hard Protective Flight Case with Blue Velvet Foam Insert"
    ],
    badge: "2 Cylinders / E-Trigger",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-silver-2019-01",
    slug: "2019-morini-cm-162ei-electronic-air-pistol-silver",
    title: "2019 Morini CM 162 EI Electronic 10m Match Air Pistol (Silver Edition)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Excellent / Competition Tested",
    priceDisplay: "₹1,50,000",
    priceValue: 150000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-silver-2019-1.webp",
      "/images/products/pistols/morini-cm-162ei-silver-2019-2.webp",
      "/images/products/pistols/morini-cm-162ei-silver-2019-3.webp"
    ],
    shortDescription: "Verified pre-owned 2019 Morini CM 162 EI electronic 10m match air pistol in rare Silver finish (SN 2018206). Features friction-free electronic trigger, S&P anatomical walnut grip, factory Morini cylinder valid to 2029, and hard case.",
    fullDescription: "An authentic 2019 Morini CM 162 EI electronic 10m competition air pistol in distinguished silver anodized receiver finish (Serial No. 2018206, Made in Switzerland). Featuring Morini's renowned micro-switch electronic trigger system with gold trigger shoe, this pistol provides an instantaneous, drag-free release calibrated to the 500g ISSF standard with zero lock-time delay. Equipped with an ergonomic S&P / Cesare Morini anatomical walnut match grip with adjustable palm shelf and bottom battery door. Fitted with an authentic Morini high-pressure cylinder with manometer stamped valid up to 2029 under ISSF 10-year regulations. Complete with red velvet interior Morini hard protective case and charging adapter.",
    specifications: {
      "Model": "Morini CM 162 EI Electronic (Silver Edition)",
      "Manufacturing Year": "2019 (Serial No. 2018206, Bedano Switzerland)",
      "Cylinder Validity": "Original Morini 200 bar Cylinder Valid to 2029 (ISSF Certified)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Electronic Micro-Switch Match Trigger with Gold Shoe",
      "Trigger Pull Weight": "Factory ISSF 500g Standard",
      "Grip": "S&P / Cesare Morini Anatomical Walnut Match Grip",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Swiss manufacture proofmarks with authentic serial number 2018206.",
      "Electronic trigger circuitry, LED indicator, and dry-fire mode verified 100% operational.",
      "Original Morini cylinder manometer tested and holding verified pressure (valid to 2029).",
      "Excellent cosmetic condition on silver receiver and Lothar Walther barrel shroud.",
      "Delivered with original Morini hard protective travel case with red velvet lining."
    ],
    includedItems: [
      "2019 Morini CM 162 EI Electronic 10m Match Air Pistol (SN 2018206)",
      "Original Morini 200 bar Match Compressed Air Cylinder (Valid to 2029)",
      "S&P / Cesare Morini Anatomical Walnut Match Grip",
      "Original Morini Hard Protective Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter"
    ],
    badge: "Cylinder Valid to 2029",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-black-blue-2023-01",
    slug: "2023-morini-cm-162ei-electronic-air-pistol-dual-cylinders",
    title: "2023 Morini CM 162 EI Electronic 10m Match Air Pistol (Dual 2033 Cylinders)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 65th NSCC Inspected",
    priceDisplay: "₹1,70,000",
    priceValue: 170000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-black-blue-2023-1.webp",
      "/images/products/pistols/morini-cm-162ei-black-blue-2023-2.webp",
      "/images/products/pistols/morini-cm-162ei-black-blue-2023-3.webp",
      "/images/products/pistols/morini-cm-162ei-black-blue-2023-4.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Morini CM 162 EI electronic 10m match air pistol (SN 37656). Inspected at 65th National Shooting Championship (NSCC). Includes TWO 2023 Morini cylinders (Blue & Red, valid to 2033) and red velvet Morini case.",
    fullDescription: "A standout competitive package: verified 2023 Morini CM 162 EI electronic 10m match air pistol manufactured in Bedano, Switzerland (Serial No. 37656). Thoroughly tested and carrying official equipment control verification from the 65th National Shooting Championship Competitions (NSCC). Equipped with Morini's world-leading electronic trigger system with gold trigger shoe, providing seamless release and infinite dry-fire training. Features an ergonomic Cesare Morini anatomical walnut grip with adjustable palm shelf. Exceptional value with TWO authentic Morini match cylinders: Blue cylinder (stamped 2023/A) and Red cylinder (stamped 2023/G) — both certified valid until 2033 under ISSF 10-year regulations (giving 7+ full years of active competition eligibility). Supplied complete with original Morini hard flight case with red velvet interior, tools, adapter, and documentation.",
    specifications: {
      "Model": "Morini CM 162 EI Electronic",
      "Manufacturing Year": "2023 (Serial No. 37656, Made in Switzerland)",
      "Cylinder Validity": "Dual Morini 200 bar Cylinders (Blue 2023/A & Red 2023/G, Valid to 2033 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Frictionless Electronic Match Trigger with Gold Blade",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Grip": "Cesare Morini Anatomical Walnut Match Grip with Adjustable Palm Shelf",
      "Equipment Control": "65th NSCC Equipment Control Seal Verified",
      "Sighting System": "Fully Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Swiss serial number 37656 with 65th NSCC equipment control seal.",
      "Electronic trigger circuitry, contacts, and dry-fire mechanism tested 100% operational.",
      "TWO 2023-stamped Morini cylinders (Blue & Red) with working manometers, certified valid to 2033.",
      "Pristine matte black finish on frame and barrel compensator.",
      "Delivered with original Morini red velvet hard case, tools, and fill adapter."
    ],
    includedItems: [
      "2023 Morini CM 162 EI Electronic 10m Match Air Pistol (SN 37656)",
      "Factory Blue Morini Compressed Air Cylinder (2023/A, Valid to 2033)",
      "Factory Red Morini Compressed Air Cylinder (2023/G, Valid to 2033)",
      "Cesare Morini Anatomical Walnut Match Grip",
      "Original Morini Hard Flight Case with Red Velvet Foam Insert",
      "Brass Air Cylinder Charging / Filling Adapter & Hex Key Set"
    ],
    badge: "Dual 2033 Cylinders",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-evo-10e-black-2026-01",
    slug: "2026-steyr-evo-10e-electronic-air-pistol-black-cylinder-2036",
    title: "Steyr evo 10 E Electronic 10m Match Air Pistol (Brand-New 2026 Cylinder Valid to 2036)",
    brand: "Steyr",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / 10 Full Years ISSF Eligibility",
    priceDisplay: "₹2,20,000",
    priceValue: 220000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/steyr-evo-10e-black-2026-1.webp",
      "/images/products/pistols/steyr-evo-10e-black-2026-2.webp",
      "/images/products/pistols/steyr-evo-10e-black-2026-3.webp",
      "/images/products/pistols/steyr-evo-10e-black-2026-4.webp"
    ],
    shortDescription: "Verified pre-owned Steyr evo 10 E electronic 10m match air pistol (Black frame, SN 618021). Upgraded with brand-new 2026 Steyr cylinder stamped 2026/01 (certified valid to 2036 ISSF). Electronic trigger with rechargeable battery.",
    fullDescription: "The pinnacle of Austrian electronic match pistol technology: verified Steyr evo 10 E (Electronic) 10m match air pistol in tactical matte black finish (Serial No. 618021, Made in Austria). The evo 10 E features Steyr's revolutionary electronic match trigger unit with gold trigger blade, integrated rechargeable battery with micro-USB port (up to 10,000 shots per charge), and Steyr's patented compensator and recoil-free stabilizer system. Fitted with an ergonomic Steyr anatomical walnut match grip with multi-directional palm adjustment. Critical highlight: equipped with a brand-new factory-original black Steyr 200 bar compressed air cylinder clearly stamped 2026/01 36 with working manometer — providing a full 10-year ISSF competition eligibility window up to 2036. Complete with Steyr transit case, charging cables, adapter, and tools.",
    specifications: {
      "Model": "Steyr evo 10 E (Electronic)",
      "Manufacturing / Proof": "Serial No. 618021 (Made in Austria)",
      "Cylinder Validity": "Brand-New 2026 Steyr Cylinder (Stamped 2026/01 36, Valid to 2036 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Frictionless Electronic Match Trigger with Rechargeable Battery",
      "Trigger Pull Weight": "Precision Calibrated to ISSF 500g Standard",
      "Stabilizer": "Steyr Patented Stabilizer & 8-Duct Compensator",
      "Grip": "Steyr Ergonomic Anatomical Walnut Match Grip with Adjustable Palm Shelf",
      "Sighting System": "Steyr Precision Micro-Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Austrian Steyr proofmarks with verified serial number 618021.",
      "Electronic trigger unit, battery retention, USB charging port, and dry-fire selector 100% operational.",
      "Brand-new 2026 original Steyr compressed air cylinder (stamped 2026/01 36) certified valid until 2036.",
      "Pristine matte black finish across frame, compensator, and cylinder.",
      "Complete with Steyr hard case, USB charging cable, brass filling adapter, and tools."
    ],
    includedItems: [
      "Steyr evo 10 E Electronic 10m Match Air Pistol (SN 618021)",
      "Brand-New Original Steyr 200 bar Compressed Air Cylinder (Valid to 2036)",
      "Steyr Anatomical Walnut Match Grip",
      "USB Charging Cable & Charging Adapter",
      "Original Steyr Hard Protective Carry Case",
      "Brass Air Cylinder Charging / Filling Adapter & Steyr Tool Kit"
    ],
    badge: "Cylinder Valid to 2036",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-titanium-2025-01",
    slug: "2025-morini-cm-162ei-titanium-electronic-air-pistol-small-grip",
    title: "2025 Morini CM 162 EI Titanium Edition Electronic 10m Match Air Pistol (Small Grip)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Like New / 2025 Titanium Edition",
    priceDisplay: "₹2,30,000",
    priceValue: 230000,
    taxNote: "Pre-owned competition air weapon transfer — verified condition report",
    images: [
      "/images/products/pistols/morini-cm-162ei-titanium-2025-1.webp"
    ],
    shortDescription: "Ultra-rare 2025 Morini CM 162 EI Titanium Edition electronic 10m match air pistol (SN 2018551). Features special Titanium gray finish, Cesare Morini Small grip with yellow signature line, dual Titanium cylinders, and hard case.",
    fullDescription: "An exceptional and ultra-rare offering: authentic 2025 Morini CM 162 EI Titanium Edition electronic 10m match air pistol manufactured in Bedano, Switzerland (Serial No. 2018551). Finished in Morini's elite Titanium gray anodized action and barrel sleeve, this pistol represents the absolute peak of modern Olympic air pistol manufacturing. Features an authentic Cesare Morini anatomical walnut match grip in Size Small (S) accented with the signature yellow inlay stripe, designed for shooters requiring a tailored smaller hand profile without compromise. Powered by Morini's legendary electronic trigger system with gold trigger shoe and instantaneous micro-switch response. Supplied complete with two matching Titanium-finish Morini cylinders with pressure gauges, original Morini flight case, and factory accessories.",
    specifications: {
      "Model": "Morini CM 162 EI Titanium Edition",
      "Manufacturing Year": "2025 (Serial No. 2018551, Made in Switzerland)",
      "Finish": "Exclusive Titanium Gray Anodized Action & Barrel Sleeve",
      "Cylinder Validity": "Dual Titanium Morini 200 bar Match Cylinders (Valid to 2035 ISSF)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Friction-Free Electronic Match Trigger with Gold Blade",
      "Trigger Pull Weight": "Calibrated to ISSF 500g Standard",
      "Grip": "Cesare Morini Anatomical Walnut Match Grip — Size Small (S) with Signature Yellow Inlay",
      "Sighting System": "Fully Adjustable Match Rear Sight & Front Blade",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic 2025 Titanium Edition with verified Swiss serial number 2018551.",
      "Pristine like-new condition throughout action, barrel sleeve, and grip.",
      "Electronic trigger circuitry, micro-switch, and battery system in flawless operational order.",
      "Dual factory Titanium cylinders with verified pressure retention.",
      "Complete with Morini hard flight case, tools, and accessories."
    ],
    includedItems: [
      "2025 Morini CM 162 EI Titanium Edition Electronic Air Pistol (SN 2018551)",
      "2x Original Morini Titanium Compressed Air Cylinders",
      "Cesare Morini Anatomical Walnut Match Grip (Size Small)",
      "Original Morini Hard Protective Flight Case",
      "Brass Air Cylinder Charging / Filling Adapter & Toolkit",
      "QYS Competition Pellets"
    ],
    badge: "2025 Titanium / Size S",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-anatomic-2024-01",
    slug: "2024-walther-lg400-anatomic-air-rifle",
    title: "2024 Walther LG400 Anatomic Match Air Rifle (Mechanical Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Certified Competition Ready",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquiry with verified condition report",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2024-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2024-2.webp",
      "/images/products/rifles/walther-lg400-anatomic-2024-3.webp",
      "/images/products/rifles/walther-lg400-anatomic-2024-4.webp",
      "/images/products/rifles/walther-lg400-anatomic-2024-5.webp",
      "/images/products/rifles/walther-lg400-anatomic-2024-6.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LG400 Anatomic 10m match air rifle. Laminated anatomic stock, mechanical match trigger with dry-fire mode, inspected 300 bar cylinder, Walther toolkit, rear match diopter, and hard flight case.",
    fullDescription: "An exceptional, verified 2024 Walther LG400 Anatomic 10m competition air rifle in mint, range-ready condition. Engineered in Germany with Walther benchmark two-stage mechanical match trigger and smooth dry-fire practice selector, this rifle features an ergonomic sculpted blue-grey laminated wood anatomic stock with 3D adjustable match grip and multi-position aluminium buttplate. The carbon-finish barrel jacket includes an engraved LG400 aluminium muzzle tube. Complete inspection confirms healthy manometer pressure retention (~180 bar in active green zone) and intact equipment control seals. Delivered with original Walther hard protective flight case, Walther dedicated blue accessory box with hex key set and brass charging adapter, precision match rear diopter sight in protective container, and RWS match pellets.",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical)",
      "Manufacturing Year": "2024",
      "Cylinder Validity": "Original Walther 300 bar Cylinder (Inspected & Pressure Tested)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air Technology",
      "Stock Material": "Blue-Grey Multi-Laminate Anatomic Wood Stock",
      "Grip & Buttplate": "3D Sculpted Match Grip with Multi-Adjustable Buttplate",
      "Trigger": "Two-Stage Mechanical Match Trigger with Dry-Fire Selector",
      "Sighting System": "Precision Match Rear Diopter Sight & Front Sight Tunnel",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "2024 production model in immaculate cosmetic and mechanical condition.",
      "Official national equipment control inspection stickers intact (No. 200).",
      "Walther cylinder manometer verified holding steady pressure (~180 bar) in the green zone.",
      "Crisp two-stage mechanical trigger break and dry-fire mechanism tested 100% operational.",
      "Complete with original Walther hard protective travel case and dedicated accessory box."
    ],
    includedItems: [
      "2024 Walther LG400 Anatomic 10m Match Air Rifle",
      "Original Walther 300 bar Compressed Air Cylinder with Pressure Gauge",
      "Precision Match Rear Diopter Sight in Protective Container",
      "Original Walther Hard Protective Flight Case",
      "Dedicated Walther Accessory Box with Hex Key Tool Set",
      "Brass Air Cylinder Charging / Filling Adapter",
      "RWS Match Pellets"
    ],
    badge: "Verified Pre-Owned",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lp500-meister-manufaktur-2024-01",
    slug: "2024-walther-lp500-meister-manufaktur-electronic-air-pistol",
    title: "2024 Walther LP500 Meister Manufaktur Electronic 10m Match Air Pistol",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Mint / Like-New with 2034 Cylinders",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquiry with verified condition report",
    images: [
      "/images/products/pistols/walther-lp500-meister-manufaktur-2024-1.webp",
      "/images/products/pistols/walther-lp500-meister-manufaktur-2024-2.webp",
      "/images/products/pistols/walther-lp500-meister-manufaktur-2024-3.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LP500 Meister Manufaktur (SN KHA0118) electronic 10m match air pistol. Flagship Olympic model featuring electronic match trigger, 3D anatomical grip, power charger, and two factory cylinders certified valid to July 2034.",
    fullDescription: "The absolute pinnacle of German Olympic air pistol technology: authentic 2024 Walther LP500 Meister Manufaktur electronic 10m match air pistol (Serial No. KHA0118). Handcrafted as Walther top-tier Meister Manufaktur competition build, this pistol features the friction-free electronic match trigger (E-trigger) delivering a razor-sharp, zero-creep 500g release with seamless dry-fire training. Highlights include striking red engraved 'LP 500' branding, precision 3D anatomical match grip with adjustable palm shelf, rotatable sight line, and multi-port muzzle compensator. Outstanding package value: includes TWO factory-original Walther compressed air cylinders stamped 095950 with ISSF certification valid until July 2034 (07/34) — granting 8+ years of championship eligibility. Delivered complete with original hard flight case with blue velvet insert, power supply charger, USB cable, Walther hex key set, and brass charging adapter.",
    specifications: {
      "Model": "Walther LP500 Meister Manufaktur Electronic",
      "Manufacturing Year": "2024 (Serial No. KHA0118, Carl Walther Ulm)",
      "Cylinder Validity": "Dual Factory Cylinders valid to July 2034 (07/34 ISSF Certified)",
      "Calibre": ".177 (4.5 mm) Match Pellets",
      "Trigger System": "Electronic Match Trigger (E-Trigger) with Red Trigger Shoe",
      "Trigger Pull Weight": "ISSF 500g Standard (Micro-Adjustable First & Second Stage)",
      "Grip": "3D Anatomic Match Grip with Adjustable Palm Shelf & Silver Accent",
      "Sighting System": "Fully Adjustable Match Rear Sight & Front Blade (Rotatable Radius)",
      "Operating Pressure": "200 bar Compressed Air System",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Authentic Carl Walther Ulm Meister Manufaktur build with verified serial number KHA0118.",
      "Supplied with two original Walther compressed air cylinders certified usable until July 2034 (07/34).",
      "Electronic trigger unit, battery charge retention, charging port, and dry-fire mode 100% operational.",
      "Pristine cosmetic condition with flawless matte black anodizing and vibrant red LP500 lettering.",
      "Complete with original Walther hard protective flight case featuring blue velvet foam cutouts."
    ],
    includedItems: [
      "2024 Walther LP500 Meister Manufaktur 10m Electronic Match Air Pistol (SN KHA0118)",
      "Fitted Original Walther Compressed Air Cylinder (Valid to 07/34)",
      "Secondary Spare Walther Compressed Air Cylinder (Valid to 07/34)",
      "Walther Electronic Trigger Power Supply & USB Charging Cable",
      "Original Walther Blue Folding Hex Key Tool Set",
      "Brass Cylinder Charging / Filling Adapter",
      "Original Walther Hard Flight Case with Blue Velvet Foam Insert"
    ],
    badge: "2034 Cylinders / E-Trigger",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-itec-manual-2024-01",
    slug: "2024-walther-lg500-itec-manual-air-rifle",
    title: "2024 Walther LG500 itec M Match Air Rifle (Mechanical Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Competition Ready (2024 Flagship)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg500-itec-manual-2024-1.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LG500 itec M (Mechanical) 10m match air rifle. Current Olympic flagship model with itec vibration management, precision match diopter, and hard flight case package.",
    fullDescription: "A rare, elite opportunity to acquire Walther's current Olympic flagship platform on the pre-owned market. Manufactured in Germany in 2024, this Walther LG500 itec M represents the pinnacle of 10m match rifle engineering. Fitted with Walther's revolutionary itec adaptive vibration-dampening bedding, high-precision mechanical match trigger with micro-adjustable sear engagement, carbon-fibre barrel jacket with blue muzzle extension, 3D biometric match grip, and multi-axis adjustable match buttplate and cheekpiece. Delivered complete with original Walther deluxe hard flight case, Walther padded travel slip bag, precision match diopter rear sight and front sight tunnel, and dedicated Walther accessory box with tools.",
    specifications: {
      "Model": "Walther LG500 itec M (Mechanical Match Trigger)",
      "Manufacturing Year": "2024 (Current Flagship Generation)",
      "Cylinder System": "Factory 300 bar / 200 bar Match Compressed Air Cylinder",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "Pre-charged pneumatic (PCP) with itec vibration management",
      "Trigger": "Walther Mechanical Match Two-Stage Trigger (Adjustable 50g-120g)",
      "Stock Material": "High-Grade Matte Black itec Anatomic Alloy Chassis",
      "Grip & Buttplate": "3D Sculpted Biometric Protouch Grip, Multi-Axis Match Buttplate",
      "Sighting System": "Walther Precision Match Diopter & Front Sight Tunnel",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules ISSF Olympic Specification)"
    },
    conditionDisclosure: [
      "Manufactured in 2024 — exceptional cosmetic and operational condition with minimal range usage.",
      "itec chassis vibration-damping dynamics and regulator pressure output thoroughly vetted.",
      "Crisp, hair-split mechanical two-stage match trigger release with full dry-fire training capability.",
      "Supplied in original Walther deluxe hard flight case alongside Walther padded travel soft case and factory accessories."
    ],
    includedItems: [
      "2024 Walther LG500 itec M 10m Match Air Rifle",
      "Original Factory Match Compressed Air Cylinder",
      "Walther Precision Match Diopter & Front Sight Tunnel",
      "Original Walther Hard Flight Case",
      "Walther Padded Protective Soft Travel Bag",
      "Walther Dedicated Accessory Box with Tools & Charging Adapter"
    ],
    badge: "2024 Flagship Model",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-itec-e-2024-01",
    slug: "2024-walther-lg500-itec-e-air-rifle",
    title: "2024 Walther LG500 itec E Match Air Rifle (Electronic Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Great Condition (E-Trigger)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg500-itec-electronic-2024-1.webp",
      "/images/products/rifles/walther-lg500-itec-electronic-2024-2.webp",
      "/images/products/rifles/walther-lg500-itec-electronic-2024-3.webp"
    ],
    shortDescription: "Verified pre-owned 2024 Walther LG500 itec E (Electronic) 10m match air rifle. Equipped with frictionless electronic micro-switch trigger, itec vibration dampening bedding, and factory Walther cylinder certified usable until November 2034 (11/34).",
    fullDescription: "An extraordinary flagship pre-owned listing: the 2024 Walther LG500 itec E (Electronic Trigger) 10m match air rifle in immaculate, competition-ready condition. Built on Walther's premier itec platform, this rifle integrates an advanced electronic micro-switch trigger providing zero mechanical trigger play, instant release, and effortless electronic dry-firing without cocking resistance. Fitted with an original Walther match compressed air cylinder stamped 'useable until: 11/34' (valid through November 2034 under ISSF regulations — full 10-year certification window). Featuring carbon-fibre barrel jacket with blue anodized muzzle extension, 3D anatomic match grip, multi-position match cheekpiece, and modular precision buttplate. Complete with original fitted Walther hard flight case, Walther padded travel rifle sleeve, match sights, and accessory box.",
    specifications: {
      "Model": "Walther LG500 itec E (Electronic Match Trigger)",
      "Manufacturing Year": "2024",
      "Cylinder Validity": "Valid to November 2034 (11/34 Factory Stamped — SN 096482)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air with itec Absorption",
      "Trigger System": "Walther Electronic Match Trigger (E-Trigger) with Rechargeable Battery",
      "Stock & Chassis": "itec Adaptive Black Anodized Alloy Skeleton with Carbon Tension Shroud",
      "Grip & Buttplate": "3D Sculpted Biometric Grip, Multi-Adjustable Match Buttplate",
      "Sighting System": "Walther Precision Match Diopter & Front Sight Tunnel with Risers",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Olympic Competition Spec)"
    },
    conditionDisclosure: [
      "Manufactured in 2024 — pristine condition with flawless carbon and alloy surfaces.",
      "Factory-original Walther compressed air cylinder stamped SN 096482, certified usable until 11/2034 under ISSF rules.",
      "Electronic trigger circuit, micro-switch trigger break, and battery charge retention fully tested and certified.",
      "Delivered in original factory Walther hard flight case with Walther soft padded bag and accessory compartment."
    ],
    includedItems: [
      "2024 Walther LG500 itec E 10m Match Air Rifle",
      "Factory Original Walther Air Cylinder (Certified Valid to 11/2034 — SN 096482)",
      "Walther Precision Match Diopter & Front Sight Assembly",
      "Walther Deluxe Hard Flight Case",
      "Walther Padded Black Travel Soft Slip",
      "Walther Dedicated Accessory Box, Charging Cable & Filling Adapter"
    ],
    badge: "2034 Cylinder / E-Trigger",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm-162ei-2022-01",
    slug: "2022-morini-cm-162ei-electronic-air-pistol",
    title: "2022 Morini CM 162EI Electronic 10m Match Air Pistol (Size S Grip)",
    brand: "Morini",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Pre-Owned 10m Air Pistols",
    isPreOwned: true,
    conditionGrade: "Very Good / National Competition Tested",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/pistols/morini-cm-162ei-2022-1.webp",
      "/images/products/pistols/morini-cm-162ei-2022-2.webp",
      "/images/products/pistols/morini-cm-162ei-2022-3.webp",
      "/images/products/pistols/morini-cm-162ei-2022-4.webp",
      "/images/products/pistols/morini-cm-162ei-2022-5.webp",
      "/images/products/pistols/morini-cm-162ei-2022-6.webp"
    ],
    shortDescription: "Verified pre-owned 2022 Morini CM 162EI (SN 36625) electronic 10m match air pistol. Made in Switzerland, featuring Cesare Morini anatomical walnut grip (Size S), gold electronic trigger, verified championship equipment control inspection, and two active Morini air cylinders (Blue & Red).",
    fullDescription: "A proven champion: authentic 2022 Morini CM 162EI electronic 10m competition air pistol manufactured in Bedano, Switzerland (Serial 36625). The Morini CM 162EI is the most decorated 10m air pistol in Olympic history, celebrated for its legendary electronic ball-bearing trigger mechanism that eliminates physical trigger drag and delivers a crisp, consistent 500g release. This verified pistol features an ergonomic Cesare Morini anatomical walnut match grip stamped Size S with adjustable palm shelf and bottom battery compartment. Passed official equipment controls at national-level events including the Jaspal Rana Memorial Cup and 4th North Zone Shooting Championship. Supplied complete with two factory Morini high-pressure compressed air cylinders (Blue cylinder with 2022 factory stamp and Red cylinder, both with functioning manometers) and Mangla Sports & Associates (MSA) travel storage.",
    specifications: {
      "Model": "Morini CM 162EI Electronic",
      "Manufacturing Year": "2022 (Serial No. 36625, Made in Switzerland)",
      "Cylinder Validity": "Dual Morini 200 bar Cylinders (Blue 2022 Stamped + Red Cylinder)",
      "Calibre": ".177 (4.5 mm) Pellets",
      "Trigger System": "Electronic Ball-Bearing Match Trigger with Gold Blade",
      "Trigger Pull Weight": "Factory Calibrated to ISSF 500g Standard",
      "Grip Size & Material": "Cesare Morini Anatomical Walnut Match Grip — Size S (Small)",
      "Sighting System": "Fully Micro-Adjustable Match Rear Sight & Front Blade",
      "Muzzle Compensator": "Lothar Walther Match Barrel with Multi-Port Muzzle Compensator",
      "Velocity / Energy": "Approx. 150-155 m/s (< 7.5 Joules ISSF Competition Standard)"
    },
    conditionDisclosure: [
      "Verified Swiss manufacturing proofmark with serial number 36625.",
      "Tested and certified at official national equipment controls (Jaspal Rana Memorial Cup & North Zone Championship seals intact).",
      "Electronic trigger micro-switch, dry-fire training function, and battery compartment in flawless operational condition.",
      "Supplied with two original Morini high-pressure air cylinders (Blue and Red) holding verified pressure on dual manometers.",
      "Authentic Cesare Morini walnut grip with custom palm texturing for maximum friction and wrist lock."
    ],
    includedItems: [
      "2022 Morini CM 162EI Electronic 10m Match Air Pistol (SN 36625)",
      "Original Blue Morini Match Air Cylinder (2022 Factory Stamped)",
      "Secondary Red Morini Match Air Cylinder with Pressure Gauge",
      "Cesare Morini Anatomical Walnut Match Grip (Size S)",
      "Mangla Sports & Associates (MSA) Accessory & Storage Cases",
      "Brass Air Filling Adapter & Hex Adjustment Tools"
    ],
    badge: "2 Cylinders Included",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-alutec-2026-cylinder-01",
    slug: "walther-lg400-alutec-air-rifle-2026-cylinder",
    title: "Walther LG400 Alutec Match Air Rifle (with Brand-New 2026 Cylinder)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Very Good / Upgraded with 2026 Cylinder",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-alutec-2026-cylinder-1.webp",
      "/images/products/rifles/walther-lg400-alutec-2026-cylinder-2.webp",
      "/images/products/rifles/walther-lg400-alutec-2026-cylinder-3.webp",
      "/images/products/rifles/walther-lg400-alutec-2026-cylinder-4.webp",
      "/images/products/rifles/walther-lg400-alutec-2026-cylinder-5.webp",
      "/images/products/rifles/walther-lg400-alutec-2026-cylinder-6.webp"
    ],
    shortDescription: "Verified pre-owned Walther LG400 Alutec 10m match air rifle in black aluminium chassis. Upgraded with a brand-new factory Walther cylinder valid until May 2036 (05/36 — full 10-year ISSF validity).",
    fullDescription: "An exceptional, competition-ready Walther LG400 Alutec 10m match air rifle in sleek matte-black anodized aluminium finish. Built on Walther's celebrated LG400 platform with internal absorber vibration dampening and precision two-stage mechanical match trigger. This rifle has been upgraded with a brand-new, factory-original Walther compressed air cylinder certified usable until May 2036 (05/36), ensuring a full 10-year ISSF equipment control certification window. Fitted with custom Parishram Sports Equipment fore-end riser block and precision sight elevation risers, factory Walther match diopter, front sight tunnel with barrel extension, multi-axis adjustable blue cheekpiece, and adjustable match buttplate. Delivered complete in protective hard transport flight case.",
    specifications: {
      "Model": "Walther LG400 Alutec Competition",
      "Cylinder Validity": "May 2026 to May 2036 (Brand-New Factory Replacement — 05/36)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air with Absorber",
      "Stock Material": "High-Grade Matte Black Anodized Aluminium Alutec Chassis",
      "Trigger": "Mechanical Match Two-Stage Trigger with Dry-Fire Switch",
      "Sighting System": "Walther Precision Match Diopter with Parishram Elevation Risers",
      "Cheekpiece & Buttplate": "Blue anodized 3D cheekpiece, multi-axis aluminium match buttplate",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules ISSF Competition Spec)"
    },
    conditionDisclosure: [
      "Fitted with brand-new factory-original Walther compressed air cylinder stamped 'useable until: 05/36' (valid through May 2036 under ISSF rules).",
      "Action absorber mechanism and two-stage mechanical match trigger break with crisp, clean release.",
      "Custom Parishram Sports Equipment fore-end bench block and sight elevation risers installed.",
      "Sound structural alignment and pristine rifled match barrel; minor normal handling marks on common contact areas.",
      "Delivered in hard protective flight case with original Walther match diopter rear sight."
    ],
    includedItems: [
      "Walther LG400 Alutec 10m Match Air Rifle",
      "Brand-New Factory Walther Air Cylinder (Certified Valid to 05/2036)",
      "Walther Precision Match Diopter Rear Sight",
      "Parishram Sports Equipment Fore-end Block & Sight Elevation Risers",
      "Front Match Sight Tunnel & Barrel Extension",
      "Protective Hard Flight / Travel Case"
    ],
    badge: "2036 Cylinder Installed",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-alutec-electronic-2023-01",
    slug: "2023-walther-lg400-alutec-electronic-air-rifle",
    title: "2023 Walther LG400 Alutec Electronic Match Air Rifle (E-Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Like-New Condition (E-Trigger)",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & verified documentation",
    images: [
      "/images/products/rifles/walther-lg400-alutec-electronic-2023-1.webp",
      "/images/products/rifles/walther-lg400-alutec-electronic-2023-2.webp",
      "/images/products/rifles/walther-lg400-alutec-electronic-2023-3.webp",
      "/images/products/rifles/walther-lg400-alutec-electronic-2023-4.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Walther LG400 Alutec Electronic 10m match air rifle. Factory E-Trigger system (German DE 2022 proof / SN KB89437), Walther cylinder valid to March 2033, and full flight case package.",
    fullDescription: "A premier, highly sought-after 2023 Walther LG400 Alutec Electronic (LG 400-E) 10m match air rifle in mint, like-new condition. Built with Walther's celebrated electronic match trigger (E-Trigger) providing zero trigger play, frictionless micro-switch release, and integrated electronic dry-fire mode. Features natural silver anodized aluminium Alutec chassis, carbon barrel jacket, receiver proofed in Germany (DE 2022, Serial KB89437), and an original Walther high-pressure cylinder certified valid until March 2033 (03/33, SN 075185). Delivered complete in original Negrini / Walther hard flight case with Walther blue folding multi-tool, charging adapter, safety line, sight risers, and factory documentation packet.",
    specifications: {
      "Model": "Walther LG400 Alutec Electronic (LG 400-E)",
      "Manufacturing / Proof Year": "2022 / 2023 (Receiver DE 2022 / SN KB89437)",
      "Cylinder Validity": "Valid to March 2033 (03/33 ISSF Certified — SN 075185)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air with Absorber",
      "Trigger": "Walther Electronic Match Trigger (E-Trigger) with Rechargeable Battery System",
      "Stock Material": "Natural Silver Anodized Aluminium Alutec Competition Chassis",
      "Grip & Buttplate": "3D Sculpted Protouch Match Grip, Walther Multi-Adjustable Aluminium Buttplate",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "German proofmark DE 2022 with verified serial number KB89437 and LG 400-E electronic receiver marking.",
      "Original factory Walther compressed air cylinder certified valid until March 2033 (03/2033).",
      "Electronic trigger unit thoroughly tested: holds charge, instantaneous micro-switch break, and flawless dry-fire mode.",
      "Immaculate cosmetic condition with zero noticeable wear on silver aluminium stock or carbon shroud.",
      "Delivered in original factory Negrini hard case with Walther blue multi-tool, safety breech line, brass adapter, and paperwork."
    ],
    includedItems: [
      "2023 Walther LG400 Alutec Electronic 10m Air Rifle",
      "Original Walther High-Pressure Cylinder (Certified Valid to 03/2033)",
      "Original Fitted Negrini / Walther Hard Flight Case",
      "Walther Blue Folding Multi-Tool Hex Set",
      "Precision Match Sight Tunnel, Carbon Shroud & Risers",
      "Compressed Air Filling Adapter & Safety Breech Line",
      "Factory Manual & Sealed Target Paper Packet"
    ],
    badge: "Electronic Trigger",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-anatomic-2022-01",
    slug: "2022-walther-lg400-anatomic-air-rifle",
    title: "2022 Walther LG400 Anatomic Match Air Rifle (Mechanical Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Excellent / Certified Range Ready",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquiry with verified condition report",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2022-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2022-2.webp",
      "/images/products/rifles/walther-lg400-anatomic-2022-3.webp",
      "/images/products/rifles/walther-lg400-anatomic-2022-4.webp"
    ],
    shortDescription: "Verified pre-owned 2022 Walther LG400 Anatomic 10m match air rifle. Laminated anatomic stock, receiver DE 2022 (SN KBB8774), and original Walther cylinder valid to June 2032.",
    fullDescription: "A prime opportunity to acquire an authentic, verified 2022 Walther LG400 Anatomic 10m match air rifle. Manufactured in Germany in 2022 (Receiver DE 2022, Serial KBB8774), this competition air rifle features Walther's precision mechanical two-stage match trigger with integrated dry-fire training mode, carbon-finish barrel jacket with muzzle extension tube, and sculpted blue-grey laminated anatomic wood stock with 3D adjustable match grip and buttplate. Includes factory Walther high-pressure cylinder certified usable until June 2032 (06/32) under ISSF 10-year regulations, original hard flight case, and Walther accessory box.",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical)",
      "Manufacturing Year": "2022 (Receiver DE 2022 / SN KBB8774)",
      "Cylinder Validity": "Valid to June 2032 (06/32 ISSF Certified)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air",
      "Stock Material": "Blue-Grey Laminated Anatomic Wood",
      "Grip & Buttplate": "3D Anatomic Match Grip, Multi-Adjustable Buttplate",
      "Trigger": "Mechanical Match Trigger with Dry-Fire Switch",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "German proofmark DE 2022 with verified serial number KBB8774.",
      "Original Walther compressed air cylinder certified usable until 06/2032.",
      "Two-stage mechanical trigger break and dry-fire training switch function smoothly.",
      "Stock laminations and metal barrel shroud in excellent cosmetic and operational condition.",
      "Supplied in Walther hard transport case with original accessory box."
    ],
    includedItems: [
      "2022 Walther LG400 Anatomic 10m Air Rifle",
      "Original Walther Air Cylinder (Certified to 06/2032)",
      "Precision Match Diopter & Front Sight Tunnel",
      "Original Walther Hard Flight Case",
      "Walther Accessory Box with Tools & Adapter"
    ],
    badge: "Verified Pre-Owned",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg400-anatomic-2023-01",
    slug: "2023-walther-lg400-anatomic-air-rifle",
    title: "2023 Walther LG400 Anatomic Match Air Rifle (Mechanical Trigger)",
    brand: "Walther",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Mint / Like-New Condition",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquiry with verified condition report",
    images: [
      "/images/products/rifles/walther-lg400-anatomic-2023-1.webp",
      "/images/products/rifles/walther-lg400-anatomic-2023-2.webp"
    ],
    shortDescription: "Verified pre-owned 2023 Walther LG400 Anatomic 10m match air rifle. Mint condition multi-laminate competition stock, sight risers, manual packet, and original travel case.",
    fullDescription: "A rare, like-new 2023 Walther LG400 Anatomic 10m match air rifle. Built with Walther's celebrated mechanical match trigger, carbon barrel jacket, anatomic multi-laminate competition stock, and 3D adjustable match buttplate. Delivered complete with original factory hard flight case, dedicated Walther accessory case, diopter sight risers, factory test group paperwork, and sealed documentation envelope. Thoroughly vetted and ready for national and international ISSF competition.",
    specifications: {
      "Model": "Walther LG400 Anatomic (Mechanical)",
      "Manufacturing Year": "2023",
      "Cylinder Validity": "Original Walther Match Cylinder (Inspected)",
      "Calibre": ".177 (4.5 mm)",
      "Operating System": "300 bar / 200 bar Compressed Air",
      "Stock Material": "Anatomic Multi-Laminate Match Stock",
      "Grip & Buttplate": "3D Sculpted Grip with Aluminium Match Buttplate",
      "Trigger": "Mechanical Match Two-Stage Trigger",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules Competition Spec)"
    },
    conditionDisclosure: [
      "Manufactured in 2023 — pristine condition with minimal range time.",
      "Original Walther compressed air cylinder with certified pressure retention.",
      "Factory manual and documentation packet sealed in original packaging.",
      "Dual-profile inspection confirms flawless metal finish and immaculate stock.",
      "Complete with Walther protective case and specialized accessory box."
    ],
    includedItems: [
      "2023 Walther LG400 Anatomic 10m Air Rifle",
      "Original Walther High-Pressure Cylinder",
      "Precision Match Diopter with Sight Elevation Risers",
      "Original Walther Hard Protective Flight Case",
      "Walther Dedicated Accessory Box & Filling Adapter",
      "Factory Manual & Sealed Documentation Packet"
    ],
    badge: "Verified Pre-Owned",
    inStock: true,
    featured: true
  },
  {
    id: "fwb-800-2018-01",
    slug: "2018-feinwerkbau-800-alu-air-rifle",
    title: "2018 Feinwerkbau 800 Alu with 2024 Cylinder",
    brand: "Feinwerkbau",
    category: "second-hand-weapons",
    categoryLabel: "Second-Hand Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Pre-Owned 10m Air Rifles",
    isPreOwned: true,
    conditionGrade: "Very Good / Competition Ready",
    priceDisplay: "Enquire on WhatsApp",
    priceValue: 0,
    taxNote: "Pre-owned equipment transfer — enquire for pricing & documentation",
    images: [
      "/images/products/rifles/feinwerkbau-800-alu-2018-cylinder-2024.webp"
    ],
    shortDescription: "Verified pre-owned 2018 Feinwerkbau 800 Alu 10m match air rifle. Equipped with a brand-new 2024 original cylinder (valid to 2034 ISSF).",
    fullDescription: "A rare opportunity to acquire a pristine, competition-ready Feinwerkbau 800 Alu. Originally manufactured in 2018, this rifle has been meticulously maintained by an active shooter and recently upgraded with a factory-original 2024 Feinwerkbau compressed air cylinder, giving it a full 10-year ISSF certification window up to 2034. Features an ergonomic multi-laminate anatomic grip, precision diopter sighting system, fully adjustable cheekpiece and buttplate, and includes the original Feinwerkbau hard travel case.",
    specifications: {
      "Model": "Feinwerkbau 800 Alu",
      "Manufacturing Year": "2018",
      "Cylinder Validity": "2024 to 2034 (Factory New 2024 Replacement)",
      "Calibre": ".177 (4.5 mm)",
      "System": "Single-stroke compressed air 200 bar",
      "Stock Material": "High-grade Silver & Black Anodized Aluminium",
      "Grip": "Multi-angle adjustable laminated wood grip",
      "Trigger": "Mechanical Match Trigger, two-stage adjustable",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules, Competition Spec)"
    },
    conditionDisclosure: [
      "100% functional match trigger and regulator pressure consistency.",
      "Fitted with brand-new 2024 original Feinwerkbau cylinder (certified valid to 2034 under ISSF rules).",
      "Minor normal handling signs on bench-rest contact points, no structural or barrel wear.",
      "Original factory hard protective carry case included."
    ],
    includedItems: [
      "Feinwerkbau 800 Alu 10m Rifle",
      "Factory Original 2024 Match Air Cylinder",
      "Original Feinwerkbau Hard Carry Case",
      "Precision Match Diopter & Front Sight Tunnel",
      "Original tools & filling adapter"
    ],
    badge: "Verified Pre-Owned",
    inStock: true,
    featured: true
  },
  {
    id: "fwb-900-alu-silver-offer",
    slug: "feinwerkbau-900-alu-silver-special-offer",
    title: "Feinwerkbau 900 Alu Match Air Rifle (Silver Edition — Special Offer)",
    brand: "Feinwerkbau",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Olympic Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New Factory Import // Special Discount",
    priceDisplay: "₹3,50,000",
    priceValue: 350000,
    originalPriceDisplay: "₹3,58,000",
    originalPriceValue: 358000,
    discountBadge: "₹8,000 OFF",
    taxNote: "Limited-time special discount — direct factory allocation",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-silver-special-offer-1.webp"
    ],
    shortDescription: "Special discount offer: Brand-new Feinwerkbau 900 Alu in striking silver finish. Earlier ₹3.58 Lakh, now available at ₹3.50 Lakh with fresh 10-year cylinder.",
    fullDescription: "Exclusive limited-time price drop on the pinnacle of 10m Olympic air rifle engineering: the Feinwerkbau 900 Alu in premium Silver Edition. Originally priced at ₹3,58,000, now offered at a special athletic acquisition price of ₹3,50,000 (huge discount of ₹8,000). Features Feinwerkbau's state-of-the-art maintenance-free absorber, revised trigger unit with ultra-crisp release, multi-adjustable 3D anatomic grip, precision match sight set, and fresh 10-year ISSF certified cylinder. Completely compliant with Indian Arms Rules 2016 (Category III(f), < 20 Joules, zero arms licence required).",
    specifications: {
      "Model": "Feinwerkbau 900 Alu (Silver Edition)",
      "Manufacturing Year": "2024 (Brand New Factory Import)",
      "Cylinder Validity": "2024 to 2034 (10-Year ISSF Certified)",
      "Calibre": ".177 (4.5 mm)",
      "System": "Pre-charged pneumatic 200 bar",
      "Trigger System": "Match Mechanical Two-Stage (Adjustable 30g–170g)",
      "Stock Material": "High-Grade CNC Milled Silver Anodized Aluminium",
      "Absorber": "Patented FWB Maintenance-Free Impulse Absorber",
      "Velocity / Energy": "Approx. 170-175 m/s (< 7.5 Joules, ISSF Match Spec)"
    },
    conditionDisclosure: [
      "100% brand new, direct European factory import channel.",
      "Special discounted athletic pricing: ₹3,50,000 (Earlier ₹3,58,000).",
      "Equipped with factory-new compressed air cylinder valid for a full 10-year ISSF cycle (2024 to 2034).",
      "Delivered in original factory case with test target group card, filling adapter, and tool kit."
    ],
    includedItems: [
      "Feinwerkbau 900 Alu Silver Match Air Rifle",
      "Factory Original 10-Year 200 bar Compressed Air Cylinder",
      "Original Feinwerkbau Hard Protective Carry Case",
      "Precision Match Diopter & Front Sight Tunnel",
      "Complete Factory Toolkit & 200 bar Brass Filling Adapter",
      "Factory 10m Test Target Group Certificate"
    ],
    badge: "Special Offer // ₹8,000 OFF",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-anatomic-e",
    slug: "walther-lg500-itec-anatomic-e",
    title: "Walther LG500 itec Anatomic E (Electronic Trigger) .177",
    brand: "Walther",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹4,59,900",
    priceValue: 459900,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/rifles/walther-lg500-itec-anatomic-e-electronic-trigger.webp",
      "/images/products/rifles/walther-lg500-itec-anatomic-e-action.webp"
    ],
    shortDescription: "Walther's pinnacle 10m match air rifle featuring the revolutionary electronic trigger system and itec vibration absorption bedding.",
    fullDescription: "The Walther LG500 itec represents the latest pinnacle of precision sporting engineering. Featuring an ultra-precise electronic trigger with ball-bearing guidance and zero play, an itec balance and vibration management chassis, and an anatomically sculpted custom stock. Designed for Olympic and World Cup contenders seeking absolute shot stability and millimetric consistency.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Electronic Trigger (E-Trigger) with micro-switch",
      "Energy": "Up to 7.5 Joules (Olympic 10m specification)",
      "Bedding": "itec adaptive bedding & carbon barrel jacket",
      "Cylinder": "300 bar / 200 bar high-capacity cylinder with manometer",
      "Stock": "Anatomic precision composite & alloy skeleton"
    },
    includedItems: [
      "Walther LG500 itec Anatomic E Rifle",
      "Walther Match Diopter & Foresight",
      "Charging cable & electronics kit",
      "Deluxe Walther hard travel case",
      "Factory inspection certificate & group test target"
    ],
    badge: "Olympic Flagship",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-anatomic-m",
    slug: "walther-lg500-itec-anatomic-m",
    title: "Walther LG500 itec Anatomic M (Mechanical Trigger) .177",
    brand: "Walther",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹3,87,450",
    priceValue: 387450,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/rifles/walther-lg500-itec-anatomic-m-mechanical-trigger.webp"
    ],
    shortDescription: "Walther LG500 itec mechanical match air rifle with anatomic chassis and advanced carbon barrel shroud.",
    fullDescription: "Engineered for shooters who favor a crisp, mechanical two-stage break combined with Walther's newest itec recoil mitigation and balance dynamics. The Anatomic M delivers flawless ergonomic configurability and precision barrel resonance control.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Mechanical two-stage match trigger (adjustable 50g-120g)",
      "Barrel": "Match precision barrel with carbon tension jacket",
      "Stock": "Alloy Anatomic Chassis with 3D cheek rest",
      "Weight": "Approx. 4.5 kg (adjustable with balance weights)"
    },
    includedItems: [
      "Walther LG500 itec M Rifle",
      "Match sight set & foresight tunnel",
      "High-pressure match cylinder",
      "Hard protective case and toolkit"
    ],
    badge: "Brand New Import",
    inStock: true,
    featured: true
  },
  {
    id: "walther-lg500-expert-m",
    slug: "walther-lg500-expert-m",
    title: "Walther LG500 Expert M with Biometric Protouch Grip",
    brand: "Walther",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹3,11,745",
    priceValue: 311745,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/rifles/walther-lg500-expert-m-biometric-protouch-grip.webp"
    ],
    shortDescription: "Walther LG500 Expert M with warm wooden biometric grip, Protouch finish, available in Right or Left hand.",
    fullDescription: "The Expert M model combines the advanced LG500 platform with a classic biometric wooden grip enhanced with Protouch tactile coating. Provides supreme organic grip comfort, mechanical trigger reliability, and competition-ready modularity.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Mechanical Match Trigger",
      "Grip": "Biometric Wooden Grip with Protouch surface (Right/Left)",
      "Action": "Pre-charged pneumatic, regulated 200 bar",
      "Sight": "Walther precision match diopter included"
    },
    includedItems: [
      "Walther LG500 Expert M Rifle",
      "Walther Match Diopter & Insight Sight Set",
      "Air Cylinder with Pressure Gauge",
      "Walther hard transit case"
    ],
    badge: "Brand New Import",
    inStock: true,
    featured: false
  },
  {
    id: "fwb-900-alu-centra",
    slug: "feinwerkbau-900-alu-air-rifle-centra-sight",
    title: "Feinwerkbau 900 Alu Cal .177 with Centra Sight & MeshPro Grip",
    brand: "Feinwerkbau",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹3,70,000",
    priceValue: 370000,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-centra-sight-meshpro.webp"
    ],
    shortDescription: "Flagship Feinwerkbau 900 Alu with Centra match sight set, innovative breathable 3D MeshPro grip, and full palm rest.",
    fullDescription: "Feinwerkbau's top-tier Model 900 Alu represents the pinnacle of German gunsmithing. Equipped with an advanced absorbing system, optimized loading lever, Centra precision diopter sight set, and the revolutionary 3D-printed MeshPro grip that guarantees sweat-free, slip-proof control in high-pressure finals.",
    specifications: {
      "Calibre": ".177 / 4.5mm",
      "Stock": "Aluminium chassis with extensive multi-axis adjustment",
      "Grip": "High-tech 3D MeshPro breathable structure",
      "Sights": "Centra precision match diopter & front sight",
      "Absorber": "Integrated impulse absorber for dead-still release"
    },
    includedItems: [
      "Feinwerkbau 900 Alu Rifle",
      "Centra Sight System",
      "3D MeshPro Grip, Palm Rest & Cheek Piece",
      "Original 200-bar Air Cylinder",
      "Feinwerkbau Lockable Hard Case & Manual"
    ],
    badge: "Championship Spec",
    inStock: true,
    featured: true
  },
  {
    id: "fwb-900-alu-meshpro",
    slug: "feinwerkbau-900-alu-air-rifle-meshpro",
    title: "Feinwerkbau 900 Alu Cal .177 with MeshPro Grip",
    brand: "Feinwerkbau",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹3,60,000",
    priceValue: 360000,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/rifles/feinwerkbau-900-alu-meshpro-grip.webp"
    ],
    shortDescription: "Feinwerkbau 900 Alu with MeshPro grip, adjustable palm rest, and versatile cheek piece architecture.",
    fullDescription: "The pure competition configuration of the Feinwerkbau 900 Alu. Incorporates FWB's latest pneumatic valve train for reduced air turbulence, MeshPro 3D grip ergonomics, and modular weight rail attachments.",
    specifications: {
      "Calibre": ".177 / 4.5mm",
      "Stock": "Precision milled German aluminium",
      "Grip": "3D MeshPro ergonomic grip",
      "Cylinder": "Feinwerkbau match cylinder with manometer",
      "Trigger": "Match trigger with micro-bearings"
    },
    includedItems: [
      "Feinwerkbau 900 Alu Rifle",
      "FWB Match Diopter",
      "MeshPro Grip & Accessories",
      "Hard protective rifle case"
    ],
    badge: "Brand New Import",
    inStock: true,
    featured: false
  },
  {
    id: "steyr-challenge-e",
    slug: "steyr-challenge-electronic-air-rifle",
    title: "Steyr Challenge Electronic (E) 10m Air Rifle",
    brand: "Steyr",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-rifles",
    subcategoryLabel: "Match Air Rifles",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹3,40,000",
    priceValue: 340000,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/rifles/steyr-challenge-electronic-match-air-rifle.webp"
    ],
    shortDescription: "Austrian precision match rifle with electronic contact trigger, patented stabilizer, and nickel-plated barrel.",
    fullDescription: "The Steyr Challenge E sets the international benchmark for vibration-free shooting. The patented Steyr stabilizer and electronic micro-switch trigger eliminate movement during release. Anodized aluminium stock offers limitless adjustment for three-position and 10m standing disciplines.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Electronic match trigger (adjustable from 15g to 250g)",
      "Stabilizer": "Patented Steyr tungsten impulse compensator",
      "Barrel": "Precision match barrel, nickel-plated finish",
      "Stock": "Steyr multi-position aluminium match stock"
    },
    includedItems: [
      "Steyr Challenge E Rifle",
      "Steyr precision rear diopter and front globe sight",
      "Rechargeable battery and charging module",
      "Steyr factory hard case with tools"
    ],
    badge: "Electronic Match",
    inStock: true,
    featured: true
  },
  {
    id: "morini-cm200ei",
    slug: "morini-cm200ei-ticino-air-pistol",
    title: "Morini CM200EI Ticino Air Pistol (Red/Blue)",
    brand: "Morini",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Match Air Pistols",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹2,85,900",
    priceValue: 285900,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/pistols/morini-cm200ei-ticino-electronic-air-pistol.webp"
    ],
    shortDescription: "The gold standard of Olympic 10m air pistols. Electronic ball-bearing trigger, Lothar Walther polygon barrel, and striking Ticino anodizing.",
    fullDescription: "Morini CM 200EI is the world-renowned choice of Olympic champions. Featuring the revolutionary electronic trigger with CR2 lithium battery delivering over 35,000 shots per battery. Equipped with Lothar Walther polygonal rifling, carbon fibre barrel compensator, and hand-finished Swiss walnut anatomic grips.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Electronic ball-bearing trigger with micro-switch (500g factory set)",
      "Barrel": "Lothar Walther polygon barrel with carbon shroud",
      "Grip": "Selected Swiss Walnut anatomical grip (Morini original)",
      "Colorway": "Ticino Red/Blue anodized frame",
      "Sight Radius": "Adjustable from 310mm to 350mm"
    },
    includedItems: [
      "Morini CM200EI Air Pistol",
      "Two 200-bar Air Cylinders with Digital/Analog Gauges",
      "Morini Deluxe Padded Hard Pistol Case",
      "Factory test group card & tools"
    ],
    badge: "World Champion Choice",
    inStock: true,
    featured: true
  },
  {
    id: "steyr-evo-10e",
    slug: "steyr-evo-10-e-sx-compact-black",
    title: "Steyr EVO 10 E SX Compact Black Air Pistol",
    brand: "Steyr",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Match Air Pistols",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹2,67,500",
    priceValue: 267500,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/pistols/steyr-evo-10-e-sx-compact-black-air-pistol.webp"
    ],
    shortDescription: "Steyr EVO 10 E with gold-plated electronic trigger contacts, 8-duct compensator, and compact black frame.",
    fullDescription: "The Steyr EVO 10 E incorporates electronic trigger contacts coated in gold for consistent resistance and zero tactile drag. The 8-duct compensator system prevents muzzle rise, while the rotating front sight and rear notch adjustment provide unbeatable target picture acuity.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Electronic contact trigger, rechargeable via micro-USB",
      "Compensator": "Patented 8-duct muzzle stabilizer",
      "Sight": "Rotatable front sight & micro-adjustable rear sight",
      "Grip": "Sculpted walnut match grip"
    },
    includedItems: [
      "Steyr EVO 10 E Compact Pistol",
      "Two Steyr 200-bar Air Cylinders",
      "Micro-USB charging adapter & cable",
      "Steyr protective hard case with barrel weights"
    ],
    badge: "Brand New Import",
    inStock: true,
    featured: false
  },
  {
    id: "morini-cm-162ei",
    slug: "morini-cm-162ei-electronic-air-pistol",
    title: "Morini CM 162EI Electronic 10m Air Pistol",
    brand: "Morini",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Match Air Pistols",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹2,35,900",
    priceValue: 235900,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/pistols/morini-cm-162ei-electronic-10m-air-pistol.webp"
    ],
    shortDescription: "Morini's proven electronic match pistol with digital pressure manometer and classic walnut match grip.",
    fullDescription: "A trusted workhorse at international competitions worldwide. The CM 162EI is renowned for its ultra-smooth electronic trigger break, outstanding shot-to-shot velocity consistency, and comfortable anatomical walnut grip.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Electronic trigger with ball-bearing guide",
      "Manometer": "Integrated digital pressure gauge",
      "Grip": "Swiss walnut match anatomical grip",
      "Weight": "Approx. 1,020 g"
    },
    includedItems: [
      "Morini CM 162EI Pistol",
      "Two Morini 200-bar Compressed Air Cylinders",
      "Hard protective carry case",
      "Factory manual & battery"
    ],
    badge: "Proven Champion",
    inStock: true,
    featured: false
  },
  {
    id: "morini-cm-162mi",
    slug: "morini-cm-162mi-mechanical-air-pistol",
    title: "Morini CM 162MI Mechanical 10m Air Pistol",
    brand: "Morini",
    category: "new-weapons",
    categoryLabel: "New Weapons",
    subcategory: "air-pistols",
    subcategoryLabel: "Match Air Pistols",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹2,12,900",
    priceValue: 212900,
    taxNote: "Further 18% GST shall be applicable for non-renowned shooters",
    images: [
      "/images/products/pistols/morini-cm-162mi-mechanical-10m-air-pistol.webp"
    ],
    shortDescription: "Mechanical trigger variant of Morini's 162 platform. Superb tactile feedback, reliable mechanics, and Lothar Walther barrel.",
    fullDescription: "For shooters who demand a purely mechanical trigger mechanism without electronic dependencies. The CM 162MI delivers an exquisitely crisp let-off, full adjustability of first and second stage weights, and Morini's renowned barrel precision.",
    specifications: {
      "Calibre": ".177 (4.5 mm)",
      "Trigger": "Mechanical match trigger (fully adjustable)",
      "Barrel": "Lothar Walther match precision barrel",
      "Grip": "Swiss walnut anatomical grip",
      "Cylinder": "200-bar air cylinder with gauge"
    },
    includedItems: [
      "Morini CM 162MI Pistol",
      "Two Air Cylinders",
      "Original Hard Carry Case",
      "Toolkit & filling adapter"
    ],
    badge: "Mechanical Precision",
    inStock: true,
    featured: false
  },
  {
    id: "mec-spy-long",
    slug: "mec-spy-long-rear-sight",
    title: "MEC Spy Long Rear Match Sight",
    brand: "MEC",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "sights",
    subcategoryLabel: "Match Diopter Sights",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹65,000",
    priceValue: 65000,
    taxNote: "Inclusive of standard import duties",
    images: [
      "/images/products/accessories/mec-spy-long-rear-match-sight.webp"
    ],
    shortDescription: "MEC Spy Long rear match diopter with micro-click windage and elevation adjustments for 10m and 50m rifles.",
    fullDescription: "The MEC Spy Long is one of the most widely used precision rear sights among international target rifle shooters. Engineered with zero backlash, 24-click rotation for ultra-fine sub-millimetric point-of-impact adjustments, and high-grade matte black anti-reflective coating.",
    specifications: {
      "Mounting": "Fits standard 11mm Anschütz, Walther, Feinwerkbau dovetail rails",
      "Clicks": "Ultra-precise 24-click per rotation",
      "Length": "Long version for extended sight radius",
      "Finish": "Anti-glare black anodized"
    },
    badge: "Precision Optics",
    inStock: true,
    featured: false
  },
  {
    id: "mec-spy-short",
    slug: "mec-spy-short-rear-sight",
    title: "MEC Spy Short Rear Match Sight",
    brand: "MEC",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "sights",
    subcategoryLabel: "Match Diopter Sights",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹65,000",
    priceValue: 65000,
    taxNote: "Inclusive of standard import duties",
    images: [
      "/images/products/accessories/mec-spy-short-rear-match-sight.webp"
    ],
    shortDescription: "Compact MEC Spy Short rear match diopter designed for optimal head position and compact sight line balance.",
    fullDescription: "A compact profile variant of the acclaimed MEC Spy diopter. Perfect for shooters who prefer a closer eye-to-sight relief and reduced overall weight on the rear stock rail.",
    specifications: {
      "Mounting": "Universal 11mm match dovetail",
      "Profile": "Short compact chassis",
      "Click Value": "0.2mm per click at 10m",
      "Compatibility": "Feinwerkbau, Walther, Anschütz, Bleiker"
    },
    badge: "Match Sight",
    inStock: true,
    featured: false
  },
  {
    id: "mec-duplex-vario",
    slug: "mec-duplex-vario",
    title: "MEC Duplex Vario (3.4-4.4 / 3.8-4.8)",
    brand: "MEC",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "sights",
    subcategoryLabel: "Optical Accessories",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹44,000",
    priceValue: 44000,
    taxNote: "Available in 3.4-4.4mm and 3.8-4.8mm optical ranges",
    images: [
      "/images/products/accessories/mec-duplex-vario-iris-aperture.webp"
    ],
    shortDescription: "Centering optical iris attachment that sharpens target ring concentricity and eliminates parallax alignment errors.",
    fullDescription: "The MEC Duplex Vario mounts between the rear sight and front sight tunnel, providing a secondary centering ring that guarantees perfect coaxial eye alignment. Highly recommended for 10m air rifle shooters aiming for consistent 10.5+ inner rings.",
    specifications: {
      "Aperture Range": "3.4 - 4.4 mm / 3.8 - 4.8 mm variable",
      "Material": "Precision machined aluminium & glass optics",
      "Benefit": "Eliminates aiming parallax and improves cant consistency"
    },
    badge: "Optics Upgrade",
    inStock: true,
    featured: false
  },
  {
    id: "mec-contact-4",
    slug: "mec-contact-4-buttplate",
    title: "MEC Contact 4 Match Buttplate",
    brand: "MEC",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "accessories",
    subcategoryLabel: "Stock Hardware",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹53,500",
    priceValue: 53500,
    taxNote: "ISSF compliant 3-element adjustable buttplate",
    images: [
      "/images/products/accessories/mec-contact-4-match-buttplate.webp"
    ],
    shortDescription: "The gold standard in anatomical shoulder contact plates with independent three-point contour adjustment.",
    fullDescription: "MEC Contact 4 offers unmatched anatomical shoulder contouring. Three individually articulated contact wings adapt to the shooter's jacket and collarbone, ensuring 100% stable rifle positioning during long competition matches.",
    specifications: {
      "Wings": "3 independently adjustable rubberized contact wings",
      "Compliance": "Meets all ISSF dimensional regulations",
      "Mounting": "Universal fitment for match stock backplates"
    },
    badge: "Ergonomics",
    inStock: true,
    featured: false
  },
  {
    id: "mec-cheek-piece-pro",
    slug: "mec-cheek-piece-pro-aw-fwb",
    title: "MEC Cheek Piece Pro (Anschütz / Walther / Feinwerkbau)",
    brand: "MEC",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "accessories",
    subcategoryLabel: "Stock Hardware",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹43,500",
    priceValue: 43500,
    taxNote: "Compatible with Anschütz, Walther, and Feinwerkbau stocks",
    images: [
      "/images/products/accessories/mec-cheek-piece-pro-aw-fwb.webp"
    ],
    shortDescription: "Multi-axis adjustable match cheek piece providing millimeter-precise height, tilt, and lateral displacement.",
    fullDescription: "Finding repeatable head placement is critical to shooting technique. The MEC Cheek Piece Pro provides smooth, rock-solid fine adjustment across three rotational axes and two lateral planes, fitting standard rifle stocks from FWB, Walther, and Anschütz.",
    specifications: {
      "Adjustment": "Height, tilt, rotation, and lateral offset",
      "Finish": "Hard coat anodized with skin-friendly touch surface",
      "Mounting": "Adapters for FWB, Walther, Anschütz included"
    },
    badge: "Stock Hardware",
    inStock: true,
    featured: false
  },
  {
    id: "sauer-rifle-shoes-perfect-top",
    slug: "sauer-rifle-shoes-perfect-top",
    title: "Sauer Rifle Shoes – Perfect Top (All Sizes & Colours)",
    brand: "Sauer",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "footwear",
    subcategoryLabel: "Competition Footwear",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹35,500",
    priceValue: 35500,
    taxNote: "All sizes and custom color configurations available on enquiry",
    images: [
      "/images/products/accessories/sauer-rifle-shoes-perfect-top.webp"
    ],
    shortDescription: "The most successful rifle shooting boot on the international stage with rigid cast sole and thermo-molding upper.",
    fullDescription: "Sauer Perfect Top boots provide the ultimate stable stance required for 10m and 50m rifle disciplines. Featuring a dual-density flat sole complying strictly with ISSF stiffness standards, high ankle support, and interchangeable color accents.",
    specifications: {
      "Discipline": "10m Air Rifle / 50m 3-Position Rifle",
      "Sole": "ISSF compliant flat cast stability sole",
      "Upper": "High-durability synthetic leather with breathing vents",
      "Sizing": "EU 36 to 48 (All sizes available on enquiry)"
    },
    badge: "Best Seller",
    inStock: true,
    featured: true
  },
  {
    id: "sauer-pistol-shoes-easy-top",
    slug: "sauer-pistol-shoes-easy-top",
    title: "Sauer Pistol Shoes – Easy Top",
    brand: "Sauer",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "footwear",
    subcategoryLabel: "Competition Footwear",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹33,500",
    priceValue: 33500,
    taxNote: "Engineered specifically for 10m & 25m pistol stance stability",
    images: [
      "/images/products/accessories/sauer-pistol-shoes-easy-top.webp"
    ],
    shortDescription: "Specialized shooting shoes designed specifically for air pistol athletes needing grounded balance and reduced foot fatigue.",
    fullDescription: "Unlike bulky rifle boots, the Sauer Easy Top provides a low-cut ankle profile with a wide, planar sole designed to maximize ground sensory contact and stabilize the one-handed pistol stance throughout 60-shot qualification matches.",
    specifications: {
      "Discipline": "10m Air Pistol / 25m Sport Pistol",
      "Cut": "Low-cut ankle freedom with reinforced heel counter",
      "Sole": "Wide planar anti-roll rubber sole"
    },
    badge: "Pistol Footwear",
    inStock: true,
    featured: false
  },
  {
    id: "ahg-shooting-boots-allround",
    slug: "ahg-shooting-boots-allround",
    title: "ahg – Shooting Boots Allround",
    brand: "ahg-Anschütz",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "footwear",
    subcategoryLabel: "Competition Footwear",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹33,500",
    priceValue: 33500,
    taxNote: "ISSF approved all-round competition boots",
    images: [
      "/images/products/accessories/ahg-anschutz-shooting-boots-allround.webp"
    ],
    shortDescription: "Versatile German shooting boots by ahg-Anschütz delivering robust ankle stability and all-day comfort.",
    fullDescription: "Manufactured in Germany by ahg-Anschütz, the Allround boots feature an anatomically curved footbed, four-zone lacing for customized tightness, and an ultra-stiff planar sole that guarantees consistent balance.",
    specifications: {
      "Brand": "ahg-Anschütz Germany",
      "Sole": "Stiff flat match sole meeting ISSF standards",
      "Lacing": "Four-zone speed lace hooks"
    },
    badge: "German Quality",
    inStock: true,
    featured: false
  },
  {
    id: "ahg-shooting-boots-strong",
    slug: "ahg-shooting-boots-strong",
    title: "ahg – Shooting Boots STRONG for Rifle",
    brand: "ahg-Anschütz",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "footwear",
    subcategoryLabel: "Competition Footwear",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹35,500",
    priceValue: 35500,
    taxNote: "Heavy-duty reinforcement for maximum standing rigidity",
    images: [
      "/images/products/accessories/ahg-anschutz-shooting-boots-allround.webp"
    ],
    shortDescription: "Extra-reinforced high-ankle rifle shooting boots designed for athletes seeking maximum lateral foot lock.",
    fullDescription: "The STRONG edition by ahg-Anschütz offers additional medial and lateral TPU stabilizers along the ankle collar, preventing micro-sways in the standing position.",
    specifications: {
      "Brand": "ahg-Anschütz Germany",
      "Reinforcement": "High-rigidity lateral ankle struts",
      "Sole": "Flat competition platform"
    },
    badge: "Max Support",
    inStock: true,
    featured: false
  },
  {
    id: "corami-rifle-shoes",
    slug: "corami-shoes-for-rifle-shooting",
    title: "Corami Shoes for Rifle Shooting",
    brand: "Corami",
    category: "accessories",
    categoryLabel: "Accessories",
    subcategory: "footwear",
    subcategoryLabel: "Competition Footwear",
    isPreOwned: false,
    conditionGrade: "Brand New In Box",
    priceDisplay: "₹30,900",
    priceValue: 30900,
    taxNote: "Italian handcrafted precision shooting footwear",
    images: [
      "/images/products/accessories/corami-shoes-rifle-shooting.webp"
    ],
    shortDescription: "Italian precision shooting shoes offering an exceptional blend of stiffness, foot support, and breathable leather.",
    fullDescription: "Corami footwear is crafted in Italy with top-grain leather and precision vulcanized composite soles. Renowned for supreme durability and natural fit for athletes who spend hours on the firing line.",
    specifications: {
      "Origin": "Handcrafted in Italy",
      "Material": "Top-grain Italian leather upper",
      "Sole": "Vulcanized anti-slip flat match sole"
    },
    badge: "Italian Craft",
    inStock: true,
    featured: false
  },
  {
    id: "rws-r10-match-rifle-449",
    slug: "rws-r10-match-rifle-449mm",
    title: "RWS R10 Match Rifle .177 Cal 4.49mm (500ct)",
    brand: "RWS",
    category: "pellets",
    categoryLabel: "Pellets",
    subcategory: "pellets",
    subcategoryLabel: "Match Pellets",
    isPreOwned: false,
    conditionGrade: "Brand New Factory Sealed",
    priceDisplay: "₹1,020",
    priceValue: 1020,
    taxNote: "Batch-selected 8.2 Grains wadcutter (500 pellets per tin)",
    images: [
      "/images/products/pellets/rws-r10-match-rifle-pellets-449mm.webp"
    ],
    shortDescription: "World-class competition match pellets, 4.49mm head size, 8.2 grains, flat head wadcutter for razor-clean hole cuts.",
    fullDescription: "RWS R10 Match pellets are selected from the finest manufacturing batches and subjected to strict dimensional and weight testing. The 4.49mm head diameter is favored by shooters with tight match barrel tolerances (Feinwerkbau, Walther, Steyr) for tightest 10.9 groupings.",
    specifications: {
      "Calibre": ".177 (4.5mm)",
      "Head Size": "4.49 mm",
      "Weight": "0.53 g / 8.2 Grains",
      "Shape": "Flat head Wadcutter",
      "Tin Quantity": "500 pellets per sealed tin"
    },
    badge: "Batch Selected",
    inStock: true,
    featured: true
  },
  {
    id: "rws-r10-match-pistol-450",
    slug: "rws-r10-match-pistol-450mm",
    title: "RWS R10 Match Pistol .177 Cal 4.50mm (500 Nos)",
    brand: "RWS",
    category: "pellets",
    categoryLabel: "Pellets",
    subcategory: "pellets",
    subcategoryLabel: "Match Pellets",
    isPreOwned: false,
    conditionGrade: "Brand New Factory Sealed",
    priceDisplay: "₹1,020",
    priceValue: 1020,
    taxNote: "Including Courier charges | 7.0 Grains Wadcutter",
    images: [
      "/images/products/pellets/rws-r10-match-pistol-pellets-450mm.webp"
    ],
    shortDescription: "Lighter 7.0 grains wadcutter pellets optimized for 10m air pistol velocities with included courier delivery across India.",
    fullDescription: "Specially weighted at 7.0 grains (0.45g) for the lower velocity and barrel dwell times of competition 10m air pistols (Morini, Steyr, Walther). Price includes courier delivery charges directly to your shooting club or residence.",
    specifications: {
      "Calibre": ".177 (4.5mm)",
      "Head Size": "4.50 mm (also available in 4.49 mm)",
      "Weight": "0.45 g / 7.0 Grains",
      "Shape": "Flat head Wadcutter",
      "Delivery": "Courier charges included"
    },
    badge: "Includes Courier",
    inStock: true,
    featured: true
  },
  {
    id: "rws-r10-match-rifle-450",
    slug: "rws-r10-match-rifle-450mm",
    title: "RWS R10 Match Rifle .177 Cal 4.50mm (500ct)",
    brand: "RWS",
    category: "pellets",
    categoryLabel: "Pellets",
    subcategory: "pellets",
    subcategoryLabel: "Match Pellets",
    isPreOwned: false,
    conditionGrade: "Brand New Factory Sealed",
    priceDisplay: "₹1,020",
    priceValue: 1020,
    taxNote: "Standard match 8.2 Grains wadcutter (500 pellets per tin)",
    images: [
      "/images/products/pellets/rws-r10-match-rifle-pellets-450mm.webp",
      "/images/products/pellets/rws-r10-match-rifle-pellets-450mm-tins.webp"
    ],
    shortDescription: "The universal 4.50mm match rifle pellet trusted for Olympic and national trials worldwide.",
    fullDescription: "The gold-standard 4.50mm RWS R10 Match Rifle pellet. Delivering flawless aerodynamics and clean-cut round holes in paper target scoring and electronic target frames alike.",
    specifications: {
      "Calibre": ".177 (4.5mm)",
      "Head Size": "4.50 mm",
      "Weight": "0.53 g / 8.2 Grains",
      "Shape": "Flat head Wadcutter",
      "Packaging": "500ct precision sealed tin"
    },
    badge: "Match Standard",
    inStock: true,
    featured: false
  }
];

export const CATEGORIES = [
  {
    slug: "second-hand-weapons",
    title: "Second-Hand Weapons",
    subtitle: "Verified pre-owned 10m air rifles & pistols with transparent inspection history",
    count: PRODUCTS.filter(p => p.category === 'second-hand-weapons').length,
    tag: "Priority Focus",
    image: "/images/products/rifles/feinwerkbau-800-alu-2018-cylinder-2024.webp",
    description: "Every pre-owned listing on ArmsXchange goes through strict manual review: cylinder manufacturing dates, pressure integrity, and cosmetic condition disclosures."
  },
  {
    slug: "new-weapons",
    title: "New Weapons",
    subtitle: "Brand-new Olympic air rifles & pistols from Walther, Feinwerkbau, Steyr & Morini",
    count: PRODUCTS.filter(p => p.category === 'new-weapons').length,
    tag: "Olympic Brands",
    image: "/images/products/rifles/walther-lg500-itec-anatomic-e-electronic-trigger.webp",
    description: "Direct access to world-leading competition rifles and match pistols with full manufacturer warranty and clear GST disclosures."
  },
  {
    slug: "accessories",
    title: "Shooting Accessories",
    subtitle: "MEC precision sights, buttplates, Sauer & AHG boots, Corami footwear",
    count: PRODUCTS.filter(p => p.category === 'accessories').length,
    tag: "Competition Gear",
    image: "/images/products/accessories/sauer-rifle-shoes-perfect-top.webp",
    description: "Fine-tune your setup with competition sights, anatomical buttplates, and ISSF-approved match footwear for rifle and pistol disciplines."
  },
  {
    slug: "pellets",
    title: "Match Pellets",
    subtitle: "RWS R10 batch-selected match rifle and pistol .177 flat head wadcutters",
    count: PRODUCTS.filter(p => p.category === 'pellets').length,
    tag: "Precision Ammunition",
    image: "/images/products/pellets/rws-r10-match-rifle-pellets-449mm.webp",
    description: "Competition-tested pellets in calibrated 4.49mm and 4.50mm head sizes for pinpoint 10-ring grouping."
  }
];

export const CONTACT_INFO = {
  // Primary WhatsApp & Orders line
  whatsappPhone: "+91 8922012598",
  whatsappPhoneDisplay: "+91 89220 12598",
  whatsappPhoneRaw: "918922012598",
  whatsappBaseUrl: "https://wa.me/918922012598",
  whatsappGroupUrl: "https://chat.whatsapp.com/LHRWFacaFmD6Szsrd1F9u6",

  // Primary Phone (WhatsApp & Orders)
  phone: "+91 8922012598",
  phoneRaw: "918922012598",
  phoneDisplay: "+91 89220 12598",

  // Direct Consultation & Support Line (Retained Old Number)
  secondaryPhone: "+91 6392421574",
  secondaryPhoneRaw: "916392421574",
  secondaryPhoneDisplay: "+91 63924 21574",

  founder: "Pranatpal Singh",
  founderTitle: "Founder, National-Level Shooter & Coach (1 Year)",
  coFounder: "Zameer Mahfooz Khan",
  coFounderTitle: "Co-Founder & Tech Partner",
  coFounderUrl: "https://zameerkhan.online",
  techPartner: "Zamify",
  techPartnerUrl: "https://zamify.online",
  brandMotto: "Every Shooter Deserves a Fair Start.",
  location: "India",
  armsActDisclaimer: "ArmsXchange operates in strict compliance with the Indian Arms Act & Arms Rules 2016 for 0.177 calibre (4.5mm) air weapons with muzzle energy under 20 Joules. All enquiries undergo manual verification. 18% GST applicable for non-renowned shooters on new weapons as per Indian tax norms."
};

export function getWhatsAppListingUrl(productTitle: string, currentUrl?: string): string {
  const text = encodeURIComponent(`Hi Pranatpal, I am enquiring about ${productTitle} listed on ArmsXchange${currentUrl ? ` (${currentUrl})` : ''}. Could you please share availability and next steps?`);
  return `${CONTACT_INFO.whatsappBaseUrl}?text=${text}`;
}
