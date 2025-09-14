// This file contains breed data definitions for use in different components
const breedDefinitions = {
  Gir: {
    breedName: "Gir",
    scientificName: "Bos indicus (Gir)",
    otherNames: ["Gyr", "Desan", "Kathiawari", "Sorthi", "Gujarati"],
    milkYield: "1800-2500 liters per lactation",
    regions: ["Gujarat", "Maharashtra", "Rajasthan", "Brazil"],
    keyFeatures: [
      "Distinctive curved horns",
      "Convex forehead with prominent eyes",
      "Red to spotted red coat color",
      "Adaptable to harsh climate conditions",
      "Disease resistant",
      "Good milk producer with high fat content (4.5-5%)",
      "Docile temperament",
      "Heat and humidity tolerant",
    ],
    additionalInfo:
      "Gir is one of the principal Zebu breeds and originated from the Gir forests of South Kathiawar. It has been extensively used for crossbreeding in Brazil to develop the Indo-Brazilian breed. The average body weight of bulls is 550-650 kg while cows weigh 400-475 kg.",
    imageUrl: "/gir.webp",
  },
  Sahiwal: {
    breedName: "Sahiwal",
    scientificName: "Bos indicus (Sahiwal)",
    otherNames: ["Lambi Bar", "Montgomery", "Teli"],
    milkYield: "2000-2500 liters per lactation",
    regions: ["Punjab", "Haryana", "Rajasthan", "Pakistan"],
    keyFeatures: [
      "Reddish-brown or pale red coat",
      "White or light patches around the neck and hindquarters",
      "Short and stumpy horns",
      "Pendulous dewlap and sheath",
      "Highly resistant to ticks and other parasites",
      "Excellent milk producer with 4.5% fat content",
      "Heat tolerant",
    ],
    additionalInfo:
      "Sahiwal is one of the best dairy breeds in India and Pakistan. It originated from the Montgomery region (now in Pakistan). Due to their high milk production and disease resistance, they've been exported to many countries including Australia, New Zealand, and several African nations for crossbreeding programs.",
    imageUrl: "/Sahiwala.jpeg",
  },
  "Murrah Buffalo": {
    breedName: "Murrah Buffalo",
    scientificName: "Bubalus bubalis (Murrah)",
    otherNames: ["Black Gold of India", "Delhi Buffalo"],
    milkYield: "2000-2500 liters per lactation (up to 3500 in elite animals)",
    regions: ["Haryana", "Delhi", "Punjab", "Western Uttar Pradesh"],
    keyFeatures: [
      "Jet black color",
      "Tightly curled horns",
      "Broad forehead and deep-set eyes",
      "Massive body with short legs",
      "High milk fat content (7-8%)",
      "Excellent adaptability to varying climates",
      "Efficient feed converter",
    ],
    additionalInfo:
      "The Murrah is considered the most efficient milk-producing buffalo breed in India. It's often called 'Black Gold' due to its economic importance. The breed has significantly contributed to improving milk production in many countries through crossbreeding programs. The male buffaloes weigh 550-600 kg and females weigh 450-500 kg.",
    imageUrl: "/murrah_buffalo.webp",
  },
  "Red Sindhi": {
    breedName: "Red Sindhi",
    scientificName: "Bos indicus (Red Sindhi)",
    otherNames: ["Sindhi", "Malir", "Red Karachi"],
    milkYield: "1700-2200 liters per lactation",
    regions: ["Sindh (Pakistan)", "Gujarat", "Tamil Nadu", "Karnataka"],
    keyFeatures: [
      "Deep red to dark brown coat",
      "White switch of tail",
      "Medium-sized upward curving horns",
      "Compact body with well-developed hump in males",
      "High heat tolerance",
      "Disease resistance",
      "Adaptable to harsh environments",
    ],
    additionalInfo:
      "Red Sindhi cattle originated from the Sindh province (now in Pakistan) and are renowned for their hardiness and heat resistance. They have been extensively used in tropical crossbreeding programs, particularly in the development of the Jamaica Hope breed and Australian Milking Zebu. They thrive in hot, humid environments where European breeds struggle.",
    imageUrl: "/red_sindhi.webp",
  },
};

export default breedDefinitions;
