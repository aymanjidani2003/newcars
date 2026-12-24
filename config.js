/* Newcars : configuration du site
   Modifiez ce fichier pour changer les marques, modèles, prix, photos et logos. */
var CONFIG = {
  // Logo du site (en-tête et accueil)
  logo: "images/logo-newcars.png",

  // Photo de l'accueil. Laissez "" pour afficher une silhouette.
  heroPhoto: "images/cars/toyota-rav4.jpg",

  // Photos des modèles : clé "marque-modele" => fichier. Sans entrée, une silhouette est affichée.
  photos: {
    "dacia-duster": "images/cars/dacia-duster.jpg",
    "dacia-logan": "images/cars/dacia-logan.jpg",
    "volkswagen-golf": "images/cars/volkswagen-golf.jpg",
    "hyundai-ioniq-5": "images/cars/hyundai-ioniq-5.jpg",
    "hyundai-i10": "images/cars/hyundai-i10.jpg",
    "renault-megane-etech": "images/cars/renault-megane-etech.jpg",
    "peugeot-208": "images/cars/peugeot-208.jpg",
    "peugeot-2008": "images/cars/peugeot-2008.jpg",
    "toyota-rav4": "images/cars/toyota-rav4.jpg",
    "renault-captur": "images/cars/renault-captur.jpg",
    "renault-clio": "images/cars/renault-clio.jpg",
    "dacia-sandero-stepway": "images/cars/dacia-sandero-stepway.jpg",
    "volkswagen-tiguan": "images/cars/volkswagen-tiguan.jpg",
    "hyundai-tucson": "images/cars/hyundai-tucson.jpg",
    "volkswagen-polo": "images/cars/volkswagen-polo.jpg",
    "toyota-yaris": "images/cars/toyota-yaris.jpg",
    "peugeot-3008": "images/cars/peugeot-3008.jpg",
    "toyota-corolla": "images/cars/toyota-corolla.jpg"
},

  // Logos des marques : clé "marque" => fichier
  logos: {
    "dacia": "images/brands/dacia.png",
    "hyundai": "images/brands/hyundai.png",
    "peugeot": "images/brands/peugeot.png",
    "renault": "images/brands/renault.png",
    "toyota": "images/brands/toyota.png",
    "volkswagen": "images/brands/volkswagen.png"
},

  // Modèles mis en avant sur l'accueil : [marque, modèle]
  picks: [["dacia", "duster"], ["toyota", "yaris"], ["hyundai", "ioniq-5"]],

  // Marques et modèles. Chaque modèle suit cet ordre de colonnes :
  // [id, nom, carrosserie (city|compact|suv), énergie, prix en MAD, couleur de la silhouette,
  //  moteur, puissance, couple, boîte, consommation, CO2, 0-100 km/h, vitesse max,
  //  longueur, coffre, places, libellé réservoir, réservoir, garantie]
  data: [
    { id: "dacia", name: "Dacia", origin: "Roumanie", models: [
      ["logan", "Logan", "compact", "Essence", 148000, "#8a93a6", "1.0 TCe 90", "91 ch", "142 Nm", "Manuelle 6 rapports", "5,8 L/100 km", "131 g/km", "12,2 s", "180 km/h", "4 396 mm", "528 L", 5, "Réservoir", "50 L", "3 ans"],
      ["sandero-stepway", "Sandero Stepway", "city", "Essence", 162000, "#c2701f", "1.0 TCe 90", "91 ch", "160 Nm", "Manuelle 6 rapports", "5,9 L/100 km", "133 g/km", "12,2 s", "180 km/h", "4 099 mm", "328 L", 5, "Réservoir", "50 L", "3 ans"],
      ["duster", "Duster", "suv", "Essence", 238000, "#3f6b4f", "1.2 TCe 130", "131 ch", "230 Nm", "Manuelle 6 rapports", "6,3 L/100 km", "143 g/km", "10,2 s", "190 km/h", "4 343 mm", "472 L", 5, "Réservoir", "50 L", "3 ans"]
    ]},
    { id: "renault", name: "Renault", origin: "France", models: [
      ["clio", "Clio", "city", "Essence", 189000, "#b8352f", "1.0 TCe 90", "91 ch", "160 Nm", "Manuelle 6 rapports", "5,2 L/100 km", "118 g/km", "12,2 s", "183 km/h", "4 053 mm", "391 L", 5, "Réservoir", "42 L", "3 ans"],
      ["captur", "Captur", "suv", "Essence", 265000, "#d9a21b", "1.3 TCe 140", "140 ch", "240 Nm", "Automatique EDC 7", "6,1 L/100 km", "138 g/km", "9,6 s", "200 km/h", "4 227 mm", "422 L", 5, "Réservoir", "48 L", "3 ans"],
      ["megane-etech", "Mégane E-Tech", "compact", "Électrique", 489000, "#2f6fa8", "Électrique", "220 ch", "300 Nm", "Automatique (réducteur)", "16,5 kWh/100 km", "0 g/km", "7,4 s", "160 km/h", "4 200 mm", "440 L", 5, "Batterie", "60 kWh (≈ 450 km)", "5 ans, batterie 8 ans"]
    ]},
    { id: "peugeot", name: "Peugeot", origin: "France", models: [
      ["208", "208", "city", "Essence", 199000, "#2a2f45", "1.2 PureTech 100", "101 ch", "205 Nm", "Manuelle 6 rapports", "5,3 L/100 km", "120 g/km", "10,2 s", "188 km/h", "4 055 mm", "309 L", 5, "Réservoir", "44 L", "3 ans"],
      ["2008", "2008", "suv", "Essence", 289000, "#6c7a89", "1.2 PureTech 130", "130 ch", "230 Nm", "Automatique EAT8", "6,0 L/100 km", "136 g/km", "9,3 s", "196 km/h", "4 300 mm", "434 L", 5, "Réservoir", "44 L", "3 ans"],
      ["3008", "3008", "suv", "Hybride", 399000, "#1f6f68", "1.2 Hybrid 136", "136 ch", "230 Nm", "Automatique e-DCS6", "5,4 L/100 km", "123 g/km", "9,6 s", "190 km/h", "4 542 mm", "520 L", 5, "Réservoir", "55 L", "3 ans"]
    ]},
    { id: "toyota", name: "Toyota", origin: "Japon", models: [
      ["yaris", "Yaris Hybride", "city", "Hybride", 249000, "#c9ced8", "1.5 Hybrid 116", "116 ch", "120 Nm", "Automatique e-CVT", "4,0 L/100 km", "91 g/km", "9,7 s", "175 km/h", "3 940 mm", "286 L", 5, "Réservoir", "36 L", "3 ans"],
      ["corolla", "Corolla Hybride", "compact", "Hybride", 335000, "#8c2f39", "1.8 Hybrid 140", "140 ch", "142 Nm", "Automatique e-CVT", "4,5 L/100 km", "102 g/km", "9,1 s", "180 km/h", "4 370 mm", "361 L", 5, "Réservoir", "43 L", "3 ans"],
      ["rav4", "RAV4 Hybride", "suv", "Hybride", 529000, "#4a5a3a", "2.5 Hybrid 222", "222 ch", "221 Nm", "Automatique e-CVT", "5,5 L/100 km", "124 g/km", "8,1 s", "180 km/h", "4 600 mm", "580 L", 5, "Réservoir", "55 L", "3 ans"]
    ]},
    { id: "hyundai", name: "Hyundai", origin: "Corée du Sud", models: [
      ["i10", "i10", "city", "Essence", 135000, "#e0b13a", "1.0 MPi 67", "67 ch", "96 Nm", "Manuelle 5 rapports", "5,1 L/100 km", "116 g/km", "15,6 s", "156 km/h", "3 670 mm", "252 L", 5, "Réservoir", "36 L", "5 ans"],
      ["tucson", "Tucson", "suv", "Hybride", 369000, "#2c3e5c", "1.6 T-GDi mild hybrid", "150 ch", "253 Nm", "Manuelle 6 rapports", "6,3 L/100 km", "142 g/km", "9,7 s", "195 km/h", "4 500 mm", "546 L", 5, "Réservoir", "54 L", "5 ans"],
      ["ioniq-5", "Ioniq 5", "suv", "Électrique", 649000, "#7d8ea3", "Électrique", "229 ch", "350 Nm", "Automatique (réducteur)", "17,5 kWh/100 km", "0 g/km", "7,4 s", "185 km/h", "4 635 mm", "527 L", 5, "Batterie", "77,4 kWh (≈ 480 km)", "5 ans"]
    ]},
    { id: "volkswagen", name: "Volkswagen", origin: "Allemagne", models: [
      ["polo", "Polo", "city", "Essence", 229000, "#a8b2c1", "1.0 TSI 95", "95 ch", "175 Nm", "Manuelle 5 rapports", "5,3 L/100 km", "120 g/km", "10,8 s", "187 km/h", "4 074 mm", "351 L", 5, "Réservoir", "40 L", "2 ans"],
      ["golf", "Golf 8", "compact", "Essence", 329000, "#22304f", "1.5 TSI 130", "130 ch", "200 Nm", "Manuelle 6 rapports", "5,5 L/100 km", "126 g/km", "9,1 s", "216 km/h", "4 284 mm", "380 L", 5, "Réservoir", "50 L", "2 ans"],
      ["tiguan", "Tiguan", "suv", "Essence", 459000, "#5b2b6b", "1.5 eTSI 150", "150 ch", "250 Nm", "Automatique DSG 7", "6,2 L/100 km", "141 g/km", "9,2 s", "205 km/h", "4 509 mm", "652 L", 5, "Réservoir", "58 L", "2 ans"]
    ]}
  ]
};
