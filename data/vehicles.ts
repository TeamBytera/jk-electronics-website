// Vehicle brands and models offered on the booking form. DRAFT: the shop should
// check it. Anything missing is covered by "Other", where the customer types the
// name, so this list only needs the vehicles the shop sees often.
// The API stores the chosen names as text, so editing this never affects old
// bookings. Limits there: brand 40 characters, model 60.
export const VEHICLES: Readonly<Record<string, readonly string[]>> = {
  Audi: ['A1', 'A3', 'A4', 'A5', 'A6', 'e-tron', 'Q2', 'Q3', 'Q5', 'Q7'],
  Bajaj: ['Qute', 'RE (three-wheeler)'],
  BAW: ['E7'],
  BMW: ['1 Series', '2 Series', '3 Series', '5 Series', '7 Series', 'i3', 'iX', 'X1', 'X3', 'X5'],
  BYD: ['Atto 1', 'Atto 2', 'Atto 3', 'Dolphin', 'Seal', 'Sealion 5', 'Sealion 6', 'Sealion 7', 'Shark 6'],
  Chery: ['QQ', 'Tiggo'],
  Daihatsu: ['Boon', 'Cast', 'Copen', 'Hijet', 'Mira', 'Mira e:S', 'Move', 'Rocky', 'Taft', 'Tanto', 'Terios', 'Thor', 'Wake'],
  DFSK: ['C35', 'Glory 580', 'V27'],
  Ford: ['Everest', 'Fiesta', 'Focus', 'Laser', 'Ranger'],
  Honda: ['Accord', 'Airwave', 'City', 'Civic', 'CR-V', 'CR-Z', 'Fit', 'Fit Shuttle', 'Freed', 'Grace', 'HR-V', 'Insight', 'Jazz', 'N-BOX', 'N-ONE', 'N-WGN', 'Stepwgn', 'Vezel', 'WR-V'],
  Hyundai: ['Accent', 'Creta', 'Elantra', 'Eon', 'Grand i10', 'i10', 'i20', 'Ioniq', 'Kona', 'Santa Fe', 'Sonata', 'Tucson', 'Venue'],
  Isuzu: ['D-Max', 'Elf', 'Fargo', 'MU-X'],
  Jeep: ['Cherokee', 'Compass', 'Grand Cherokee', 'Renegade', 'Wrangler'],
  Jetour: ['Dashing', 'T2', 'X70'],
  Kia: ['Carens', 'Carnival', 'Cerato', 'Picanto', 'Rio', 'Seltos', 'Sonet', 'Sorento', 'Sportage', 'Stonic'],
  'Land Rover': ['Defender', 'Discovery', 'Freelander', 'Range Rover', 'Range Rover Evoque', 'Range Rover Sport', 'Range Rover Velar'],
  Lexus: ['CT', 'ES', 'IS', 'LBX', 'LX', 'NX', 'RX', 'UX'],
  Mahindra: ['Bolero', 'KUV100', 'Maxximo', 'Scorpio', 'Thar', 'XUV300', 'XUV500', 'XUV700'],
  'Maruti Suzuki': ['800', 'A-Star', 'Alto', 'Baleno', 'Celerio', 'Dzire', 'Eeco', 'Ertiga', 'Gypsy', 'S-Presso', 'Swift', 'Wagon R', 'Zen'],
  Mazda: ['2', '3', '6', 'Axela', 'Bongo', 'BT-50', 'CX-3', 'CX-5', 'Demio', 'Familia', 'Flair', 'RX-8'],
  'Mercedes-Benz': ['A-Class', 'B-Class', 'C-Class', 'CLA', 'E-Class', 'EQA', 'EQB', 'GLA', 'GLB', 'GLC', 'GLE', 'S-Class', 'Sprinter', 'Vito'],
  MG: ['3', '4 EV', '5', '6', 'Hector', 'HS', 'ZS', 'ZS EV'],
  Micro: ['Geely GX2', 'Kyron', 'Panda', 'Panda Cross', 'Privilege', 'Rexton', 'Trend'],
  MINI: ['Cooper', 'Countryman', 'Clubman', 'One'],
  Mitsubishi: ['ASX', 'Attrage', 'Canter', 'Delica', 'Eclipse Cross', 'eK Wagon', 'Galant', 'L200', 'L300', 'Lancer', 'Minicab', 'Mirage', 'Montero', 'Outlander', 'Pajero', 'Triton', 'Xpander'],
  Nissan: ['AD Wagon', 'Almera', 'Bluebird', 'Caravan', 'Clipper', 'Dayz', 'Juke', 'Kicks', 'Leaf', 'Magnite', 'March', 'Navara', 'Note', 'NV200', 'NV350', 'Patrol', 'Presea', 'Pulsar', 'Qashqai', 'Roox', 'Sakura', 'Serena', 'Skyline', 'Sunny', 'Sylphy', 'Teana', 'Tiida', 'Vanette', 'Wingroad', 'X-Trail'],
  Perodua: ['Axia', 'Bezza', 'Kelisa', 'Kenari', 'Myvi', 'Viva', 'Viva Elite'],
  Peugeot: ['206', '207', '208', '2008', '3008', '307', '308', '406', '407', '408', '5008', '508'],
  Porsche: ['911', 'Cayenne', 'Macan', 'Panamera', 'Taycan'],
  Proton: ['Exora', 'Saga', 'Wira', 'X50', 'X70'],
  Renault: ['Duster', 'Kiger', 'Kwid', 'Triber'],
  Ssangyong: ['Actyon', 'Korando', 'Kyron', 'Rexton', 'Tivoli'],
  Subaru: ['BRZ', 'Forester', 'Impreza', 'Legacy', 'Levorg', 'Outback', 'WRX', 'XV'],
  Suzuki: ['Alto', 'Baleno', 'Carry', 'Celerio', 'Ciaz', 'Cultus', 'Every', 'Fronx', 'Grand Vitara', 'Hustler', 'Ignis', 'Jimny', 'Lapin', 'Solio', 'Spacia', 'Swift', 'SX4', 'Vitara', 'Wagon R', 'Xbee'],
  Tata: ['Ace', 'Dimo Batta', 'Indica', 'Indigo', 'Nano', 'Nexon', 'Punch', 'Sumo', 'Tiago', 'Xenon'],
  Tesla: ['Model 3', 'Model S', 'Model X', 'Model Y'],
  Toyota: ['Allion', 'Alphard', 'Aqua', 'Aurion', 'Avanza', 'Axio', 'Belta', 'C-HR', 'Camry', 'Carina', 'Corolla', 'Corolla Cross', 'Corona', 'Dyna', 'Esquire', 'Fortuner', 'Harrier', 'Hiace', 'Hilux', 'iQ', 'Land Cruiser', 'Land Cruiser Prado', 'LiteAce', 'Noah', 'Passo', 'Pixis', 'Premio', 'Prius', 'Prius Alpha', 'Prius C', 'Raize', 'RAV4', 'Roomy', 'Rush', 'Sienta', 'Sprinter', 'Starlet', 'Tank', 'Tercel', 'TownAce', 'Urban Cruiser', 'Vellfire', 'Vios', 'Vitz', 'Voxy', 'Wigo', 'Yaris', 'Yaris Cross'],
  TVS: ['King (three-wheeler)'],
  Volkswagen: ['Beetle', 'Golf', 'Jetta', 'Passat', 'Polo', 'T-Cross', 'T-Roc', 'Tiguan'],
  Volvo: ['EX30', 'S40', 'S60', 'V40', 'XC40', 'XC60', 'XC90'],
  Wuling: ['Air EV', 'Binguo', 'Cloud EV'],
}

export const MAKES = Object.keys(VEHICLES).sort((a, b) => a.localeCompare(b))

/** Oldest year in the list, the same as the API's limit. */
export const FIRST_VEHICLE_YEAR = 1950
