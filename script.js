/* =========================================================
   GREENVISION - MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   GET HTML ELEMENTS
========================================================= */

const galleryInput = document.getElementById("galleryInput");
const cameraInput = document.getElementById("cameraInput");

const uploadCard = document.getElementById("uploadCard");
const imagePreviewCard = document.getElementById("imagePreviewCard");

const previewImage = document.getElementById("previewImage");
const removeImageButton = document.getElementById("removeImageButton");
const analyzeButton = document.getElementById("analyzeButton");

const loadingSection = document.getElementById("loadingSection");
const resultSection = document.getElementById("resultSection");

const resultPlantImage = document.getElementById("resultPlantImage");

const resultPlantName = document.getElementById("resultPlantName");
const resultScientificName = document.getElementById("resultScientificName");
const resultCategory = document.getElementById("resultCategory");

const confidenceValue = document.getElementById("confidenceValue");
const confidenceProgress = document.getElementById("confidenceProgress");

const soilType = document.getElementById("soilType");
const soilDetails = document.getElementById("soilDetails");

const waterLevel = document.getElementById("waterLevel");
const waterDetails = document.getElementById("waterDetails");

const sunlightLevel = document.getElementById("sunlightLevel");
const sunlightDetails = document.getElementById("sunlightDetails");

const climateType = document.getElementById("climateType");
const climateDetails = document.getElementById("climateDetails");

const organicFertilizer = document.getElementById("organicFertilizer");
const npkFertilizer = document.getElementById("npkFertilizer");
const soilNutrition = document.getElementById("soilNutrition");

const produceDescription = document.getElementById("produceDescription");
const produceTag = document.getElementById("produceTag");

const medicinalStatus = document.getElementById("medicinalStatus");
const medicinalDescription = document.getElementById("medicinalDescription");


/* =========================================================
   MODAL ELEMENTS
========================================================= */

const plantModal = document.getElementById("plantModal");
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");

const modalPlantEmoji = document.getElementById("modalPlantEmoji");
const modalCategory = document.getElementById("modalCategory");

const modalPlantName = document.getElementById("modalPlantName");
const modalScientificName = document.getElementById("modalScientificName");

const modalSoil = document.getElementById("modalSoil");
const modalSunlight = document.getElementById("modalSunlight");
const modalWater = document.getElementById("modalWater");
const modalClimate = document.getElementById("modalClimate");
const modalFertilizer = document.getElementById("modalFertilizer");
const modalMedicinal = document.getElementById("modalMedicinal");

const modalDescription = document.getElementById("modalDescription");

const addToGardenButton =
    document.getElementById("addToGardenButton");


/* =========================================================
   MOBILE MENU
========================================================= */

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const mobileMenu =
    document.getElementById("mobileMenu");


mobileMenuButton.addEventListener("click", function () {

    mobileMenu.classList.toggle("active");

});


/* Close mobile menu when a link is clicked */

const mobileLinks =
    mobileMenu.querySelectorAll("a");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mobileMenu.classList.remove("active");

    });

});


/* =========================================================
   PLANT DATABASE
========================================================= */

const plantDatabase = {

    tomato: {
        name: "Tomato",
        scientific: "Solanum lycopersicum",
        category: "Vegetable Crop",
        emoji: "🍅",
        confidence: 95,

        soil: "Well-drained loamy soil",
        soilDetails: "Rich in organic matter with good drainage.",

        water: "Medium",
        waterDetails: "Regular watering while avoiding waterlogging.",

        sunlight: "Full Sun",
        sunlightDetails: "Around 6–8 hours of sunlight daily.",

        climate: "Warm Climate",
        climateDetails: "Best suited to warm growing conditions.",

        organic: "Compost & well-rotted manure",
        npk: "Balanced NPK fertilizer",
        nutrition: "Add organic matter regularly",

        produce: "This plant produces edible vegetables.",
        produceTag: "🍅 Tomato",

        medicinal: "NO",
        medicinalDescription:
            "Tomato is primarily grown as a food crop.",

        description:
            "Tomato is a popular vegetable crop grown in gardens and farms. It requires good sunlight, fertile soil and regular watering."
    },


    rice: {
        name: "Rice",
        scientific: "Oryza sativa",
        category: "Crop",
        emoji: "🌾",
        confidence: 94,

        soil: "Clayey or loamy soil",
        soilDetails: "Soil should have good water-holding capacity.",

        water: "High",
        waterDetails: "Requires regular water availability during cultivation.",

        sunlight: "Full Sun",
        sunlightDetails: "Around 6–8 hours of sunlight daily.",

        climate: "Warm & Humid",
        climateDetails: "Grows well in warm and humid conditions.",

        organic: "Farmyard manure and compost",
        npk: "Nitrogen-rich fertilizer",
        nutrition: "Soil testing is recommended.",

        produce: "Rice grains are harvested from the mature crop.",
        produceTag: "🌾 Rice Grain",

        medicinal: "NO",
        medicinalDescription:
            "Rice is primarily an important food crop.",

        description:
            "Rice is one of the world's major cereal crops. It grows especially well where sufficient water is available."
    },


    wheat: {
        name: "Wheat",
        scientific: "Triticum aestivum",
        category: "Crop",
        emoji: "🌾",
        confidence: 94,

        soil: "Fertile loamy soil",
        soilDetails: "Well-drained soil with good fertility.",

        water: "Medium",
        waterDetails: "Requires appropriate irrigation during growth.",

        sunlight: "Full Sun",
        sunlightDetails: "Needs good sunlight for healthy growth.",

        climate: "Cool & Dry",
        climateDetails: "Generally grows well during cooler seasons.",

        organic: "Compost and farmyard manure",
        npk: "Balanced NPK fertilizer",
        nutrition: "Use soil testing for accurate nutrient planning.",

        produce: "Wheat produces cereal grains.",
        produceTag: "🌾 Wheat Grain",

        medicinal: "NO",
        medicinalDescription:
            "Wheat is primarily cultivated as a food crop.",

        description:
            "Wheat is an important cereal crop used for flour, bread and many food products."
    },


    maize: {
        name: "Maize",
        scientific: "Zea mays",
        category: "Crop",
        emoji: "🌽",
        confidence: 93,

        soil: "Well-drained fertile soil",
        soilDetails: "Loamy soil with good organic matter is suitable.",

        water: "Medium",
        waterDetails: "Regular moisture is important during crop development.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires plenty of sunlight.",

        climate: "Warm Climate",
        climateDetails: "Performs well in warm growing conditions.",

        organic: "Compost and farmyard manure",
        npk: "Balanced NPK fertilizer",
        nutrition: "Maintain soil fertility with organic matter.",

        produce: "Maize produces edible corn kernels.",
        produceTag: "🌽 Corn",

        medicinal: "NO",
        medicinalDescription:
            "Maize is primarily grown as a food and feed crop.",

        description:
            "Maize is a versatile cereal crop used for food, animal feed and several industrial applications."
    },


    rose: {
        name: "Rose",
        scientific: "Rosa",
        category: "Flower Plant",
        emoji: "🌹",
        confidence: 96,

        soil: "Well-drained fertile loam",
        soilDetails: "Rich soil with good drainage is preferred.",

        water: "Medium",
        waterDetails: "Water regularly while avoiding excessive moisture.",

        sunlight: "Full Sun",
        sunlightDetails: "Around 6 hours or more of sunlight is generally useful.",

        climate: "Mild to Warm",
        climateDetails: "Grows well in suitable temperate and warm conditions.",

        organic: "Compost and well-rotted manure",
        npk: "Balanced flowering fertilizer",
        nutrition: "Organic matter can help maintain soil fertility.",

        produce: "Rose plants produce beautiful fragrant flowers.",
        produceTag: "🌹 Flowers",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Rose has traditional uses in fragrances, food preparations and herbal practices. This information is educational.",

        description:
            "Rose is one of the most widely cultivated flowering plants and is valued for its beauty and fragrance."
    },


    jasmine: {
        name: "Jasmine",
        scientific: "Jasminum",
        category: "Flower Plant",
        emoji: "🌼",
        confidence: 94,

        soil: "Well-drained fertile soil",
        soilDetails: "Organic-rich soil with good drainage is preferred.",

        water: "Medium",
        waterDetails: "Keep soil moderately moist.",

        sunlight: "Full Sun",
        sunlightDetails: "Good sunlight encourages flowering.",

        climate: "Warm Climate",
        climateDetails: "Prefers warm conditions.",

        organic: "Compost",
        npk: "Flowering plant fertilizer",
        nutrition: "Regular organic matter can support growth.",

        produce: "Jasmine produces fragrant white or pale flowers.",
        produceTag: "🌼 Flowers",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Jasmine is traditionally associated with fragrance and some herbal practices.",

        description:
            "Jasmine is a fragrant flowering plant commonly cultivated in gardens and warm climates."
    },


    sunflower: {
        name: "Sunflower",
        scientific: "Helianthus annuus",
        category: "Flower Plant",
        emoji: "🌻",
        confidence: 95,

        soil: "Well-drained loamy soil",
        soilDetails: "Fertile soil with good drainage supports growth.",

        water: "Medium",
        waterDetails: "Water regularly during early growth.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires abundant direct sunlight.",

        climate: "Warm",
        climateDetails: "Grows well in warm sunny conditions.",

        organic: "Compost",
        npk: "Balanced fertilizer",
        nutrition: "Maintain soil fertility.",

        produce: "Sunflower produces flower heads and seeds.",
        produceTag: "🌻 Flowers & Seeds",

        medicinal: "NO",
        medicinalDescription:
            "Sunflower is mainly cultivated for ornamental value and seeds.",

        description:
            "Sunflower is a bright flowering plant that follows sunlight during parts of its growth."
    },


    marigold: {
        name: "Marigold",
        scientific: "Tagetes",
        category: "Flower Plant",
        emoji: "🌼",
        confidence: 93,

        soil: "Well-drained soil",
        soilDetails: "Moderately fertile soil is suitable.",

        water: "Medium",
        waterDetails: "Water when the soil begins to dry.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight for flowering.",

        climate: "Warm",
        climateDetails: "Performs well in warm conditions.",

        organic: "Compost",
        npk: "Flowering fertilizer",
        nutrition: "Organic matter supports growth.",

        produce: "Marigold produces colorful flowers.",
        produceTag: "🌼 Flowers",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Marigold has traditional and ornamental uses.",

        description:
            "Marigold is a colorful flowering plant commonly grown in gardens and farms."
    },


    hibiscus: {
        name: "Hibiscus",
        scientific: "Hibiscus rosa-sinensis",
        category: "Flower Plant",
        emoji: "🌺",
        confidence: 94,

        soil: "Rich well-drained soil",
        soilDetails: "Organic-rich soil is suitable.",

        water: "Medium",
        waterDetails: "Keep soil moderately moist.",

        sunlight: "Full Sun",
        sunlightDetails: "Good sunlight supports flowering.",

        climate: "Tropical",
        climateDetails: "Prefers warm and humid conditions.",

        organic: "Compost and manure",
        npk: "Flowering plant fertilizer",
        nutrition: "Regular feeding can support flowering.",

        produce: "Hibiscus produces large colorful flowers.",
        produceTag: "🌺 Flowers",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Hibiscus has traditional uses in various cultures.",

        description:
            "Hibiscus is a tropical flowering plant known for its large and colorful flowers."
    },


    lotus: {
        name: "Lotus",
        scientific: "Nelumbo nucifera",
        category: "Flower Plant",
        emoji: "🪷",
        confidence: 92,

        soil: "Aquatic muddy soil",
        soilDetails: "Grows in shallow water with nutrient-rich bottom soil.",

        water: "High",
        waterDetails: "Requires an aquatic environment.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight for healthy flowering.",

        climate: "Warm",
        climateDetails: "Grows well in warm aquatic environments.",

        organic: "Organic pond nutrients",
        npk: "Aquatic plant fertilizer",
        nutrition: "Avoid excessive fertilizer entering water.",

        produce: "Lotus produces beautiful flowers and seeds.",
        produceTag: "🪷 Flowers & Seeds",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Different parts of lotus have traditional uses in several cultures.",

        description:
            "Lotus is an aquatic flowering plant commonly found in ponds and shallow water."
    },


    potato: {
        name: "Potato",
        scientific: "Solanum tuberosum",
        category: "Vegetable",
        emoji: "🥔",
        confidence: 94,

        soil: "Loose sandy loam",
        soilDetails: "Loose, well-drained soil supports tuber development.",

        water: "Medium",
        waterDetails: "Maintain consistent moisture without waterlogging.",

        sunlight: "Full Sun",
        sunlightDetails: "Needs good sunlight for healthy growth.",

        climate: "Cool to Mild",
        climateDetails: "Prefers cooler growing conditions.",

        organic: "Compost and manure",
        npk: "Balanced NPK",
        nutrition: "Potassium is important for tuber development.",

        produce: "Potato plants produce underground tubers.",
        produceTag: "🥔 Tubers",

        medicinal: "NO",
        medicinalDescription:
            "Potato is primarily grown as a food crop.",

        description:
            "Potato is an important tuber crop cultivated for its edible underground storage organs."
    },


    brinjal: {
        name: "Brinjal",
        scientific: "Solanum melongena",
        category: "Vegetable",
        emoji: "🍆",
        confidence: 93,

        soil: "Fertile loamy soil",
        soilDetails: "Well-drained soil rich in organic matter.",

        water: "Medium",
        waterDetails: "Regular watering is useful during fruit development.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good direct sunlight.",

        climate: "Warm",
        climateDetails: "Prefers warm growing conditions.",

        organic: "Compost and manure",
        npk: "Balanced vegetable fertilizer",
        nutrition: "Maintain organic matter.",

        produce: "Brinjal produces edible fruits.",
        produceTag: "🍆 Vegetables",

        medicinal: "NO",
        medicinalDescription:
            "Brinjal is mainly grown as a food crop.",

        description:
            "Brinjal, also known as eggplant, is a warm-season vegetable crop."
    },


    carrot: {
        name: "Carrot",
        scientific: "Daucus carota",
        category: "Vegetable",
        emoji: "🥕",
        confidence: 93,

        soil: "Loose sandy loam",
        soilDetails: "Loose soil helps roots develop properly.",

        water: "Medium",
        waterDetails: "Keep soil evenly moist.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Cool to Mild",
        climateDetails: "Grows well in cooler conditions.",

        organic: "Compost",
        npk: "Balanced root-crop fertilizer",
        nutrition: "Avoid excessive fresh manure.",

        produce: "Carrot produces edible roots.",
        produceTag: "🥕 Root Vegetable",

        medicinal: "NO",
        medicinalDescription:
            "Carrot is primarily grown as a food crop.",

        description:
            "Carrot is a root vegetable that grows best in loose soil."
    },


    spinach: {
        name: "Spinach",
        scientific: "Spinacia oleracea",
        category: "Leafy Vegetable",
        emoji: "🥬",
        confidence: 92,

        soil: "Rich loamy soil",
        soilDetails: "Fertile soil with good organic matter.",

        water: "Medium",
        waterDetails: "Keep soil consistently moist.",

        sunlight: "Partial to Full Sun",
        sunlightDetails: "Good sunlight supports leafy growth.",

        climate: "Cool",
        climateDetails: "Prefers cooler growing conditions.",

        organic: "Compost",
        npk: "Leafy vegetable fertilizer",
        nutrition: "Nitrogen supports leafy growth.",

        produce: "Spinach produces edible green leaves.",
        produceTag: "🥬 Leaves",

        medicinal: "NO",
        medicinalDescription:
            "Spinach is primarily a nutritious food crop.",

        description:
            "Spinach is a leafy green vegetable commonly grown in cool seasons."
    },


    cabbage: {
        name: "Cabbage",
        scientific: "Brassica oleracea",
        category: "Vegetable",
        emoji: "🥬",
        confidence: 92,

        soil: "Fertile loamy soil",
        soilDetails: "Moist, fertile and well-drained soil is suitable.",

        water: "Medium",
        waterDetails: "Regular moisture is important.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Cool",
        climateDetails: "Best suited to cool growing conditions.",

        organic: "Compost",
        npk: "Balanced vegetable fertilizer",
        nutrition: "Maintain soil fertility.",

        produce: "Cabbage produces edible leafy heads.",
        produceTag: "🥬 Vegetable",

        medicinal: "NO",
        medicinalDescription:
            "Cabbage is mainly grown as a food crop.",

        description:
            "Cabbage is a cool-season vegetable that forms a compact leafy head."
    },


    okra: {
        name: "Lady Finger",
        scientific: "Abelmoschus esculentus",
        category: "Vegetable",
        emoji: "🌱",
        confidence: 92,

        soil: "Well-drained loamy soil",
        soilDetails: "Fertile soil with good drainage is suitable.",

        water: "Medium",
        waterDetails: "Regular watering helps pod development.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires plenty of sunlight.",

        climate: "Warm",
        climateDetails: "Prefers warm growing conditions.",

        organic: "Compost and manure",
        npk: "Balanced vegetable fertilizer",
        nutrition: "Organic matter supports growth.",

        produce: "Lady finger plants produce edible pods.",
        produceTag: "🌱 Pods",

        medicinal: "NO",
        medicinalDescription:
            "Lady finger is primarily grown as a food crop.",

        description:
            "Lady finger, or okra, is a warm-season vegetable crop grown for its edible pods."
    },


    mango: {
        name: "Mango",
        scientific: "Mangifera indica",
        category: "Fruit Tree",
        emoji: "🥭",
        confidence: 96,

        soil: "Deep well-drained loamy soil",
        soilDetails: "Deep soil with good drainage supports tree growth.",

        water: "Medium",
        waterDetails: "Young plants require regular watering; mature trees need appropriate moisture.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires plenty of direct sunlight.",

        climate: "Tropical & Subtropical",
        climateDetails: "Warm conditions are suitable.",

        organic: "Farmyard manure and compost",
        npk: "Fruit-tree fertilizer",
        nutrition: "Use soil testing for nutrient management.",

        produce: "Mango trees produce sweet edible fruits.",
        produceTag: "🥭 Fruits",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Different parts of mango trees have traditional uses.",

        description:
            "Mango is a tropical fruit tree widely cultivated for its sweet and nutritious fruits."
    },


    banana: {
        name: "Banana",
        scientific: "Musa",
        category: "Fruit Plant",
        emoji: "🍌",
        confidence: 95,

        soil: "Rich well-drained loamy soil",
        soilDetails: "Fertile soil with good moisture retention is useful.",

        water: "High",
        waterDetails: "Requires regular moisture.",

        sunlight: "Full Sun",
        sunlightDetails: "Good sunlight supports growth and fruit production.",

        climate: "Tropical",
        climateDetails: "Prefers warm humid conditions.",

        organic: "Compost and farmyard manure",
        npk: "Potassium-rich fertilizer",
        nutrition: "Good potassium availability supports fruiting.",

        produce: "Banana plants produce edible fruits.",
        produceTag: "🍌 Fruits",

        medicinal: "NO",
        medicinalDescription:
            "Banana is primarily grown as a food crop.",

        description:
            "Banana is a tropical fruit plant requiring warm temperatures, moisture and fertile soil."
    },


    apple: {
        name: "Apple",
        scientific: "Malus domestica",
        category: "Fruit Tree",
        emoji: "🍎",
        confidence: 95,

        soil: "Well-drained loamy soil",
        soilDetails: "Fertile soil with good drainage is preferred.",

        water: "Medium",
        waterDetails: "Regular moisture is important during active growth.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Cool",
        climateDetails: "Many apple varieties require cool winter conditions.",

        organic: "Compost and well-rotted manure",
        npk: "Fruit-tree fertilizer",
        nutrition: "Nutrient needs depend on variety and soil.",

        produce: "Apple trees produce edible apples.",
        produceTag: "🍎 Fruits",

        medicinal: "NO",
        medicinalDescription:
            "Apple is primarily cultivated as a food crop.",

        description:
            "Apple is a temperate fruit tree that generally requires suitable winter chilling."
    },


    orange: {
        name: "Orange",
        scientific: "Citrus sinensis",
        category: "Fruit Tree",
        emoji: "🍊",
        confidence: 94,

        soil: "Well-drained sandy loam",
        soilDetails: "Good drainage is especially important.",

        water: "Medium",
        waterDetails: "Requires regular but controlled watering.",

        sunlight: "Full Sun",
        sunlightDetails: "Needs plenty of sunlight.",

        climate: "Warm",
        climateDetails: "Grows well in warm subtropical conditions.",

        organic: "Compost and manure",
        npk: "Citrus fertilizer",
        nutrition: "Balanced nutrients support fruit development.",

        produce: "Orange trees produce citrus fruits.",
        produceTag: "🍊 Fruits",

        medicinal: "NO",
        medicinalDescription:
            "Orange is primarily grown as a food crop.",

        description:
            "Orange is a citrus fruit tree that grows well in warm climates and well-drained soil."
    },


    guava: {
        name: "Guava",
        scientific: "Psidium guajava",
        category: "Fruit Tree",
        emoji: "🍈",
        confidence: 93,

        soil: "Well-drained loamy soil",
        soilDetails: "Can grow in a range of well-drained soils.",

        water: "Medium",
        waterDetails: "Young trees require regular moisture.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Tropical",
        climateDetails: "Suitable for warm tropical and subtropical conditions.",

        organic: "Compost and manure",
        npk: "Fruit-tree fertilizer",
        nutrition: "Balanced nutrition supports fruit production.",

        produce: "Guava trees produce edible fruits.",
        produceTag: "🍈 Fruits",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Guava leaves and fruits have traditional uses in some cultures.",

        description:
            "Guava is a tropical fruit tree known for its fragrant and nutritious fruits."
    },


    papaya: {
        name: "Papaya",
        scientific: "Carica papaya",
        category: "Fruit Plant",
        emoji: "🥭",
        confidence: 93,

        soil: "Well-drained loamy soil",
        soilDetails: "Good drainage is essential.",

        water: "Medium",
        waterDetails: "Regular moisture is needed without waterlogging.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires strong sunlight.",

        climate: "Tropical",
        climateDetails: "Prefers warm frost-free conditions.",

        organic: "Compost and manure",
        npk: "Fruit fertilizer",
        nutrition: "Balanced nutrition supports fruiting.",

        produce: "Papaya plants produce edible fruits.",
        produceTag: "🥭 Fruits",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Papaya has traditional food and herbal uses.",

        description:
            "Papaya is a fast-growing tropical fruit plant requiring warmth and good drainage."
    },


    pomegranate: {
        name: "Pomegranate",
        scientific: "Punica granatum",
        category: "Fruit Plant",
        emoji: "❤️",
        confidence: 93,

        soil: "Well-drained loamy soil",
        soilDetails: "Good drainage supports healthy root development.",

        water: "Medium",
        waterDetails: "Can tolerate relatively dry conditions once established.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires plenty of sunlight.",

        climate: "Warm & Dry",
        climateDetails: "Performs well in warm relatively dry climates.",

        organic: "Compost and manure",
        npk: "Fruit-tree fertilizer",
        nutrition: "Maintain balanced soil fertility.",

        produce: "Pomegranate plants produce edible fruits.",
        produceTag: "❤️ Fruits",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Pomegranate has traditional food and herbal uses.",

        description:
            "Pomegranate is a fruit plant that can perform well in warm and relatively dry conditions."
    },


    tulsi: {
        name: "Tulsi",
        scientific: "Ocimum tenuiflorum",
        category: "Medicinal Plant",
        emoji: "🌿",
        confidence: 95,

        soil: "Well-drained loamy soil",
        soilDetails: "Fertile soil with good drainage is suitable.",

        water: "Medium",
        waterDetails: "Water when the upper soil begins to dry.",

        sunlight: "Full Sun",
        sunlightDetails: "Needs good sunlight for healthy growth.",

        climate: "Warm",
        climateDetails: "Prefers warm growing conditions.",

        organic: "Compost",
        npk: "Balanced herbal plant fertilizer",
        nutrition: "Organic matter supports growth.",

        produce: "Tulsi produces aromatic leaves and flowers.",
        produceTag: "🌿 Leaves",

        medicinal: "YES",
        medicinalDescription:
            "Tulsi is widely used in traditional herbal practices. Traditional use does not replace medical treatment.",

        description:
            "Tulsi, also known as holy basil, is an aromatic herb widely grown in India and used in traditional practices."
    },


    aloe: {
        name: "Aloe Vera",
        scientific: "Aloe vera",
        category: "Medicinal Plant",
        emoji: "🌵",
        confidence: 95,

        soil: "Sandy well-drained soil",
        soilDetails: "Excellent drainage is important for this succulent.",

        water: "Low",
        waterDetails: "Allow soil to dry between watering.",

        sunlight: "Bright Light",
        sunlightDetails: "Bright sunlight or suitable indirect light is preferred.",

        climate: "Warm & Dry",
        climateDetails: "Prefers warm conditions and does not tolerate frost well.",

        organic: "Compost in small amounts",
        npk: "Light succulent fertilizer",
        nutrition: "Avoid excessive fertilizer.",

        produce: "Aloe vera produces thick succulent leaves.",
        produceTag: "🌿 Leaves",

        medicinal: "YES",
        medicinalDescription:
            "Aloe vera has traditional topical uses. Do not consume or use it medicinally without appropriate guidance.",

        description:
            "Aloe vera is a succulent plant recognized for its thick water-storing leaves."
    },


    neem: {
        name: "Neem",
        scientific: "Azadirachta indica",
        category: "Medicinal Tree",
        emoji: "🌳",
        confidence: 95,

        soil: "Well-drained soil",
        soilDetails: "Can tolerate a range of soils with suitable drainage.",

        water: "Low",
        waterDetails: "Established trees can tolerate relatively dry conditions.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires plenty of sunlight.",

        climate: "Tropical",
        climateDetails: "Well adapted to warm climates.",

        organic: "Compost and organic manure",
        npk: "Tree fertilizer when required",
        nutrition: "Generally adaptable once established.",

        produce: "Neem produces leaves, flowers and fruits.",
        produceTag: "🌿 Leaves & Fruits",

        medicinal: "YES",
        medicinalDescription:
            "Neem has many traditional uses. Medicinal use should be discussed with a qualified professional.",

        description:
            "Neem is a hardy tree widely known for its traditional, ecological and agricultural importance."
    },


    ashwagandha: {
        name: "Ashwagandha",
        scientific: "Withania somnifera",
        category: "Medicinal Plant",
        emoji: "🌿",
        confidence: 91,

        soil: "Well-drained sandy loam",
        soilDetails: "Loose well-drained soil is preferred.",

        water: "Low",
        waterDetails: "Avoid excessive moisture.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Warm & Dry",
        climateDetails: "Prefers warm relatively dry conditions.",

        organic: "Compost",
        npk: "Moderate balanced fertilizer",
        nutrition: "Avoid excessive nitrogen.",

        produce: "The plant develops roots and berries.",
        produceTag: "🌿 Roots",

        medicinal: "YES",
        medicinalDescription:
            "Ashwagandha is used in traditional Ayurvedic practices. Consult a qualified professional before medicinal use.",

        description:
            "Ashwagandha is a traditional herb commonly cultivated in relatively dry conditions."
    },


    mint: {
        name: "Mint",
        scientific: "Mentha",
        category: "Medicinal Herb",
        emoji: "🌱",
        confidence: 93,

        soil: "Moist fertile soil",
        soilDetails: "Rich soil with regular moisture supports growth.",

        water: "Medium",
        waterDetails: "Keep soil moderately moist.",

        sunlight: "Partial to Full Sun",
        sunlightDetails: "Can grow in good light with some protection from intense heat.",

        climate: "Mild",
        climateDetails: "Prefers moderate growing conditions.",

        organic: "Compost",
        npk: "Balanced herb fertilizer",
        nutrition: "Regular organic matter supports leafy growth.",

        produce: "Mint produces aromatic leaves.",
        produceTag: "🌱 Leaves",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Mint is widely used as a food herb and in traditional preparations.",

        description:
            "Mint is an aromatic herb commonly grown for its fresh leaves."
    },


    turmeric: {
        name: "Turmeric",
        scientific: "Curcuma longa",
        category: "Medicinal Crop",
        emoji: "🟡",
        confidence: 93,

        soil: "Rich loamy soil",
        soilDetails: "Loose fertile soil with good drainage is preferred.",

        water: "Medium",
        waterDetails: "Requires regular moisture during active growth.",

        sunlight: "Partial to Full Sun",
        sunlightDetails: "Grows well with suitable sunlight.",

        climate: "Warm & Humid",
        climateDetails: "Prefers warm humid conditions.",

        organic: "Compost and manure",
        npk: "Balanced crop fertilizer",
        nutrition: "Organic matter is beneficial.",

        produce: "Turmeric produces underground rhizomes.",
        produceTag: "🟡 Rhizomes",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Turmeric is widely used as a spice and in traditional practices.",

        description:
            "Turmeric is a rhizomatous plant widely cultivated as a spice and traditional crop."
    },


    ginger: {
        name: "Ginger",
        scientific: "Zingiber officinale",
        category: "Medicinal Crop",
        emoji: "🌿",
        confidence: 92,

        soil: "Loose fertile loam",
        soilDetails: "Well-drained soil rich in organic matter is suitable.",

        water: "Medium",
        waterDetails: "Keep soil moist but avoid waterlogging.",

        sunlight: "Partial Shade",
        sunlightDetails: "Grows well with suitable indirect or filtered light.",

        climate: "Warm & Humid",
        climateDetails: "Prefers warm humid growing conditions.",

        organic: "Compost and farmyard manure",
        npk: "Balanced crop fertilizer",
        nutrition: "Organic matter supports rhizome development.",

        produce: "Ginger produces edible underground rhizomes.",
        produceTag: "🌿 Rhizomes",

        medicinal: "TRADITIONAL USES",
        medicinalDescription:
            "Ginger is widely used as a spice and in traditional practices.",

        description:
            "Ginger is a rhizomatous plant cultivated for its edible aromatic rhizomes."
    },


    coconut: {
        name: "Coconut",
        scientific: "Cocos nucifera",
        category: "Tree",
        emoji: "🥥",
        confidence: 93,

        soil: "Well-drained sandy loam",
        soilDetails: "Deep well-drained soils are suitable.",

        water: "Medium to High",
        waterDetails: "Regular moisture supports productive growth.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires strong sunlight.",

        climate: "Tropical",
        climateDetails: "Prefers warm tropical climates.",

        organic: "Compost and organic manure",
        npk: "Palm/tree fertilizer",
        nutrition: "Potassium and other nutrients support productivity.",

        produce: "Coconut palms produce coconuts.",
        produceTag: "🥥 Fruits",

        medicinal: "NO",
        medicinalDescription:
            "Coconut is primarily cultivated as a food and useful crop.",

        description:
            "Coconut is a tropical palm with many food, agricultural and household uses."
    },


    bamboo: {
        name: "Bamboo",
        scientific: "Bambusoideae",
        category: "Plant",
        emoji: "🎋",
        confidence: 90,

        soil: "Fertile well-drained soil",
        soilDetails: "Organic-rich soil supports vigorous growth.",

        water: "Medium",
        waterDetails: "Regular moisture supports growth.",

        sunlight: "Full to Partial Sun",
        sunlightDetails: "Requirements vary among bamboo species.",

        climate: "Warm",
        climateDetails: "Many species grow well in warm climates.",

        organic: "Compost",
        npk: "Balanced plant fertilizer",
        nutrition: "Organic matter supports growth.",

        produce: "Bamboo produces woody culms and new shoots.",
        produceTag: "🎋 Shoots & Culms",

        medicinal: "NO",
        medicinalDescription:
            "Bamboo is primarily valued for ecological and practical uses.",

        description:
            "Bamboo is a fast-growing group of grasses with many environmental and practical applications."
    },


    teak: {
        name: "Teak",
        scientific: "Tectona grandis",
        category: "Timber Tree",
        emoji: "🌳",
        confidence: 90,

        soil: "Deep well-drained soil",
        soilDetails: "Deep fertile soils support tree development.",

        water: "Medium",
        waterDetails: "Requires suitable rainfall and moisture during establishment.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Tropical",
        climateDetails: "Prefers warm tropical conditions.",

        organic: "Organic manure",
        npk: "Tree fertilizer when needed",
        nutrition: "Soil fertility should be maintained.",

        produce: "Teak produces valuable timber.",
        produceTag: "🌳 Timber",

        medicinal: "NO",
        medicinalDescription:
            "Teak is primarily grown as a timber tree.",

        description:
            "Teak is a valuable tropical timber tree known for durable wood."
    },


    decorative: {
        name: "Decorative Plants",
        scientific: "Various species",
        category: "Decorative Plant",
        emoji: "🪴",
        confidence: 88,

        soil: "Well-drained potting soil",
        soilDetails: "Use a suitable potting mix depending on the species.",

        water: "Low to Medium",
        waterDetails: "Water according to the individual plant species.",

        sunlight: "Varies",
        sunlightDetails: "Light requirements depend on the plant.",

        climate: "Varies",
        climateDetails: "Different decorative plants have different requirements.",

        organic: "Compost",
        npk: "Balanced houseplant fertilizer",
        nutrition: "Use species-specific fertilizer when possible.",

        produce: "Decorative plants are mainly grown for foliage or flowers.",
        produceTag: "🪴 Foliage & Flowers",

        medicinal: "NO",
        medicinalDescription:
            "Decorative plants are primarily grown for ornamental purposes.",

        description:
            "Decorative plants are grown to improve indoor and outdoor spaces through attractive foliage and flowers."
    },


    cotton: {
        name: "Cotton",
        scientific: "Gossypium",
        category: "Fiber Crop",
        emoji: "🌿",
        confidence: 90,

        soil: "Well-drained black or loamy soil",
        soilDetails: "Deep fertile soils can support good growth.",

        water: "Medium",
        waterDetails: "Water requirements depend on rainfall and cultivation system.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires plenty of sunlight.",

        climate: "Warm",
        climateDetails: "Requires a warm growing season.",

        organic: "Farmyard manure",
        npk: "Crop-specific NPK",
        nutrition: "Use soil testing for accurate fertilizer planning.",

        produce: "Cotton plants produce fiber-bearing bolls.",
        produceTag: "🌿 Cotton Fiber",

        medicinal: "NO",
        medicinalDescription:
            "Cotton is primarily grown as a fiber crop.",

        description:
            "Cotton is an important fiber crop used extensively in textile production."
    },


    sugarcane: {
        name: "Sugarcane",
        scientific: "Saccharum officinarum",
        category: "Crop",
        emoji: "🎋",
        confidence: 91,

        soil: "Deep fertile loamy soil",
        soilDetails: "Good fertility and drainage are useful.",

        water: "High",
        waterDetails: "Requires sufficient moisture during its growth cycle.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Warm",
        climateDetails: "Grows well in warm conditions.",

        organic: "Farmyard manure and compost",
        npk: "Balanced crop fertilizer",
        nutrition: "Nutrient requirements depend on soil conditions.",

        produce: "Sugarcane produces stalks used mainly for sugar production.",
        produceTag: "🎋 Cane",

        medicinal: "NO",
        medicinalDescription:
            "Sugarcane is primarily grown as a commercial crop.",

        description:
            "Sugarcane is a tall grass crop cultivated mainly for sugar and related products."
    },


    groundnut: {
        name: "Groundnut",
        scientific: "Arachis hypogaea",
        category: "Oilseed Crop",
        emoji: "🥜",
        confidence: 90,

        soil: "Loose sandy loam",
        soilDetails: "Loose soil allows pods to develop underground.",

        water: "Medium",
        waterDetails: "Avoid excessive moisture, especially near maturity.",

        sunlight: "Full Sun",
        sunlightDetails: "Requires good sunlight.",

        climate: "Warm",
        climateDetails: "Prefers warm growing conditions.",

        organic: "Compost",
        npk: "Balanced oilseed fertilizer",
        nutrition: "Calcium availability can be important for pod development.",

        produce: "Groundnut produces edible pods underground.",
        produceTag: "🥜 Pods",

        medicinal: "NO",
        medicinalDescription:
            "Groundnut is primarily grown as an oilseed and food crop.",

        description:
            "Groundnut is an important oilseed and food crop whose pods develop underground."
    }

};


/* =========================================================
   CURRENT IMAGE
========================================================= */

let selectedImage = null;
let selectedPlant = null;


/* =========================================================
   IMAGE UPLOAD FUNCTION
========================================================= */

function handleImageUpload(file) {

    if (!file) {
        return;
    }


    /* Check image type */

    if (!file.type.startsWith("image/")) {

        alert("Please select an image file.");

        return;
    }


    /* Check file size */

    const maxSize = 10 * 1024 * 1024;

    if (file.size > maxSize) {

        alert("Image size should be less than 10MB.");

        return;
    }


    selectedImage = file;


    const reader = new FileReader();


    reader.onload = function (event) {

        previewImage.src = event.target.result;

        imagePreviewCard.style.display = "block";

        uploadCard.style.display = "none";

        resultSection.style.display = "none";

        loadingSection.style.display = "none";


        /* Scroll to preview */

        setTimeout(function () {

            imagePreviewCard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 100);

    };


    reader.readAsDataURL(file);

}


/* =========================================================
   GALLERY INPUT
========================================================= */

galleryInput.addEventListener("change", function () {

    if (this.files.length > 0) {

        handleImageUpload(this.files[0]);

    }

});


/* =========================================================
   CAMERA INPUT
========================================================= */

cameraInput.addEventListener("change", function () {

    if (this.files.length > 0) {

        handleImageUpload(this.files[0]);

    }

});


/* =========================================================
   DRAG & DROP
========================================================= */

uploadCard.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadCard.style.transform = "scale(1.02)";

});


uploadCard.addEventListener("dragleave", function () {

    uploadCard.style.transform = "";

});


uploadCard.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadCard.style.transform = "";

    const files = event.dataTransfer.files;

    if (files.length > 0) {

        handleImageUpload(files[0]);

    }

});


/* =========================================================
   REMOVE IMAGE
========================================================= */

removeImageButton.addEventListener("click", function () {

    selectedImage = null;

    previewImage.src = "";

    galleryInput.value = "";

    cameraInput.value = "";

    imagePreviewCard.style.display = "none";

    uploadCard.style.display = "block";

    resultSection.style.display = "none";

});


/* =========================================================
   DETECT PLANT FROM FILE NAME
========================================================= */

function detectPlantFromFileName(fileName) {

    const lowerName = fileName.toLowerCase();


    const keywords = {

        tomato: ["tomato"],
        rice: ["rice", "paddy"],
        wheat: ["wheat"],
        maize: ["maize", "corn"],
        rose: ["rose"],
        jasmine: ["jasmine"],
        sunflower: ["sunflower"],
        marigold: ["marigold"],
        hibiscus: ["hibiscus"],
        lotus: ["lotus"],
        potato: ["potato"],
        brinjal: ["brinjal", "eggplant"],
        carrot: ["carrot"],
        spinach: ["spinach"],
        cabbage: ["cabbage"],
        okra: ["okra", "ladyfinger", "lady-finger"],
        mango: ["mango"],
        banana: ["banana"],
        apple: ["apple"],
        orange: ["orange"],
        guava: ["guava"],
        papaya: ["papaya"],
        pomegranate: ["pomegranate"],
        tulsi: ["tulsi", "basil"],
        aloe: ["aloe", "aloe vera"],
        neem: ["neem"],
        ashwagandha: ["ashwagandha"],
        mint: ["mint"],
        turmeric: ["turmeric"],
        ginger: ["ginger"],
        coconut: ["coconut"],
        bamboo: ["bamboo"],
        teak: ["teak"],
        cotton: ["cotton"],
        sugarcane: ["sugarcane"],
        groundnut: ["groundnut", "peanut"]

    };


    for (const plant in keywords) {

        for (const keyword of keywords[plant]) {

            if (lowerName.includes(keyword)) {

                return plant;

            }

        }

    }


    /*
       Demo default.

       Later, this function can be replaced by
       a real AI plant-identification API.
    */

    return "tomato";

}


/* =========================================================
   ANALYZE PLANT
========================================================= */

analyzeButton.addEventListener("click", function () {

    if (!selectedImage) {

        alert("Please upload or capture a plant image first.");

        return;
    }


    /* Hide preview */

    imagePreviewCard.style.display = "none";


    /* Show loading */

    loadingSection.style.display = "block";

    resultSection.style.display = "none";


    loadingSection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    /*
       Demo identification.

       The plant is selected from the filename if possible.
       Otherwise Tomato is shown as the demo result.
    */

    const detectedPlant =
        detectPlantFromFileName(selectedImage.name);


    selectedPlant = detectedPlant;


    setTimeout(function () {

        showPlantResult(
            detectedPlant,
            previewImage.src
        );

    }, 2500);

});


/* =========================================================
   SHOW IDENTIFICATION RESULT
========================================================= */

function showPlantResult(plantKey, imageSource) {

    const plant = plantDatabase[plantKey];


    if (!plant) {

        return;
    }


    /* Hide loading */

    loadingSection.style.display = "none";


    /* Show result */

    resultSection.style.display = "block";


    /* Main information */

    resultPlantName.textContent = plant.name;

    resultScientificName.textContent =
        plant.scientific;

    resultCategory.textContent =
        plant.category;


    confidenceValue.textContent =
        plant.confidence + "%";

    confidenceProgress.style.width =
        plant.confidence + "%";


    /* Image */

    resultPlantImage.src = imageSource;

    resultPlantImage.alt =
        plant.name;


    /* Soil */

    soilType.textContent =
        plant.soil;

    soilDetails.textContent =
        plant.soilDetails;


    /* Water */

    waterLevel.textContent =
        plant.water;

    waterDetails.textContent =
        plant.waterDetails;


    /* Sunlight */

    sunlightLevel.textContent =
        plant.sunlight;

    sunlightDetails.textContent =
        plant.sunlightDetails;


    /* Climate */

    climateType.textContent =
        plant.climate;

    climateDetails.textContent =
        plant.climateDetails;


    /* Fertilizer */

    organicFertilizer.textContent =
        plant.organic;

    npkFertilizer.textContent =
        plant.npk;

    soilNutrition.textContent =
        plant.nutrition;


    /* Produce */

    produceDescription.textContent =
        plant.produce;

    produceTag.textContent =
        plant.produceTag;


    /* Medicinal */

    medicinalStatus.textContent =
        plant.medicinal;

    medicinalDescription.textContent =
        plant.medicinalDescription;


    /*
       Dynamic theme
    */

    applyPlantTheme(plantKey);


    /* Scroll to result */

    setTimeout(function () {

        resultSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 200);

}


/* =========================================================
   DYNAMIC PLANT THEME
========================================================= */

function applyPlantTheme(plantKey) {

    document.body.classList.remove(
        "flower-result-theme",
        "crop-result-theme",
        "fruit-result-theme",
        "vegetable-result-theme",
        "medicinal-result-theme",
        "tree-result-theme"
    );


    const flowerPlants = [
        "rose",
        "jasmine",
        "sunflower",
        "marigold",
        "hibiscus",
        "lotus"
    ];


    const cropPlants = [
        "rice",
        "wheat",
        "maize",
        "cotton",
        "sugarcane",
        "groundnut"
    ];


    const vegetablePlants = [
        "tomato",
        "potato",
        "brinjal",
        "carrot",
        "spinach",
        "cabbage",
        "okra"
    ];


    const fruitPlants = [
        "mango",
        "banana",
        "apple",
        "orange",
        "guava",
        "papaya",
        "pomegranate"
    ];


    const medicinalPlants = [
        "tulsi",
        "aloe",
        "neem",
        "ashwagandha",
        "mint",
        "turmeric",
        "ginger"
    ];


    const treePlants = [
        "coconut",
        "bamboo",
        "teak"
    ];


    if (flowerPlants.includes(plantKey)) {

        document.body.classList.add(
            "flower-result-theme"
        );

    } else if (cropPlants.includes(plantKey)) {

        document.body.classList.add(
            "crop-result-theme"
        );

    } else if (vegetablePlants.includes(plantKey)) {

        document.body.classList.add(
            "vegetable-result-theme"
        );

    } else if (fruitPlants.includes(plantKey)) {

        document.body.classList.add(
            "fruit-result-theme"
        );

    } else if (medicinalPlants.includes(plantKey)) {

        document.body.classList.add(
            "medicinal-result-theme"
        );

    } else if (treePlants.includes(plantKey)) {

        document.body.classList.add(
            "tree-result-theme"
        );

    }

}


/* =========================================================
   EXPLORE BUTTONS
========================================================= */

const exploreButtons =
    document.querySelectorAll(".explore-button");


exploreButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const plantKey =
            this.dataset.plant;


        openPlantModal(plantKey);

    });

});


/* =========================================================
   OPEN PLANT MODAL
========================================================= */

function openPlantModal(plantKey) {

    const plant =
        plantDatabase[plantKey];


    if (!plant) {

        return;
    }


    selectedPlant = plantKey;


    modalPlantEmoji.textContent =
        plant.emoji;

    modalCategory.textContent =
        plant.category;

    modalPlantName.textContent =
        plant.name;

    modalScientificName.textContent =
        plant.scientific;


    modalSoil.textContent =
        plant.soil;

    modalSunlight.textContent =
        plant.sunlight;

    modalWater.textContent =
        plant.water;

    modalClimate.textContent =
        plant.climate;

    modalFertilizer.textContent =
        plant.npk;

    modalMedicinal.textContent =
        plant.medicinal;


    modalDescription.textContent =
        plant.description;


    plantModal.classList.add("active");

    document.body.classList.add("modal-open");

}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closePlantModal() {

    plantModal.classList.remove("active");

    document.body.classList.remove("modal-open");

}


modalClose.addEventListener(
    "click",
    closePlantModal
);


modalOverlay.addEventListener(
    "click",
    closePlantModal
);


/* Close with ESC */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closePlantModal();

    }

});


/* =========================================================
   MY GARDEN
========================================================= */

const gardenContainer =
    document.getElementById("gardenContainer");


function getGarden() {

    try {

        return JSON.parse(
            localStorage.getItem("greenVisionGarden")
        ) || [];

    } catch (error) {

        return [];

    }

}


function saveGarden(garden) {

    localStorage.setItem(
        "greenVisionGarden",
        JSON.stringify(garden)
    );

}


/* =========================================================
   ADD PLANT TO GARDEN
========================================================= */

addToGardenButton.addEventListener("click", function () {

    if (!selectedPlant) {

        return;
    }


    const garden =
        getGarden();


    if (garden.includes(selectedPlant)) {

        alert("This plant is already in your garden.");

        return;
    }


    garden.push(selectedPlant);

    saveGarden(garden);

    renderGarden();


    alert(
        plantDatabase[selectedPlant].name +
        " has been added to My Garden 🌱"
    );

});


/* =========================================================
   RENDER GARDEN
========================================================= */

function renderGarden() {

    const garden =
        getGarden();


    if (garden.length === 0) {

        gardenContainer.innerHTML = `

            <div class="empty-garden">

                <div class="empty-garden-icon">
                    🌱
                </div>

                <h3>
                    Your garden is waiting!
                </h3>

                <p>
                    Explore plants and add your favorites here.
                </p>

                <a href="#explore" class="primary-button">
                    Explore Plants
                </a>

            </div>

        `;

        return;
    }


    let html = `

        <div class="plant-grid garden-grid">

    `;


    garden.forEach(function (plantKey) {

        const plant =
            plantDatabase[plantKey];


        if (!plant) {

            return;
        }


        html += `

            <article class="plant-card">

                <div class="plant-card-image">

                    <span>
                        ${plant.emoji}
                    </span>

                </div>

                <div class="plant-card-content">

                    <span class="plant-type">
                        ${plant.category}
                    </span>

                    <h3>
                        ${plant.name}
                    </h3>

                    <p>
                        ${plant.description}
                    </p>

                    <button
                        class="explore-button garden-explore"
                        data-plant="${plantKey}"
                    >
                        View Details →
                    </button>

                    <button
                        class="remove-garden-button"
                        data-remove="${plantKey}"
                    >
                        Remove
                    </button>

                </div>

            </article>

        `;

    });


    html += `

        </div>

    `;


    gardenContainer.innerHTML =
        html;


    /* Add event listeners */

    const gardenExploreButtons =
        gardenContainer.querySelectorAll(
            ".garden-explore"
        );


    gardenExploreButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            openPlantModal(
                this.dataset.plant
            );

        });

    });


    const removeButtons =
        gardenContainer.querySelectorAll(
            ".remove-garden-button"
        );


    removeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            removeFromGarden(
                this.dataset.remove
            );

        });

    });

}


/* =========================================================
   REMOVE FROM GARDEN
========================================================= */

function removeFromGarden(plantKey) {

    let garden =
        getGarden();


    garden =
        garden.filter(function (item) {

            return item !== plantKey;

        });


    saveGarden(garden);

    renderGarden();

}


/* Load saved garden when page opens */

renderGarden();


/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".plant-category, .info-card, .detail-section, .plant-card"
    );


revealElements.forEach(function (element) {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", function () {

    if (window.scrollY > 30) {

        navbar.style.boxShadow =
            "0 8px 30px rgba(20,70,40,0.08)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

});


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId =
            this.getAttribute("href");


        if (targetId === "#") {

            return;
        }


        const target =
            document.querySelector(targetId);


        if (target) {

            event.preventDefault();


            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================================
   WELCOME MESSAGE
========================================================= */

console.log(
    "🌿 GreenVision loaded successfully!"
);

console.log(
    "🌱 Plant database contains",
    Object.keys(plantDatabase).length,
    "plants."
);


/* =========================================================
   IMPORTANT NOTE
=========================================================

This version uses a DEMO plant-identification system.

Currently:
- If the uploaded filename contains "tomato",
  it shows Tomato.
- If the filename contains "rose",
  it shows Rose.
- If no known plant name exists in the filename,
  it shows Tomato as the demo result.

For real image-based identification, this section
will later be connected to an AI plant-identification
API/model.

========================================================= */