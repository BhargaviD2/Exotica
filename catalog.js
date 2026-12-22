// ═══════════════════════════════════════
// EXOTICA PRODUCT CATALOGUE — shared by the shop page (exotica.html) and admin page (admin.html)
// To add a product: add a row below (and its photo as images/products/<code>.jpg),
// then open the admin page once so the Google Sheet's Products tab picks it up.
// ═══════════════════════════════════════
// ═══════════════════════════════════════
// CATEGORIES (same order as the printed booklet)
// cover = product code whose photo is used on the category card
// ═══════════════════════════════════════
const CATEGORIES=[
  {key:'essentials',label:'Daily Essentials, Sprouts & Flowers',short:'Essentials & Flowers',cover:'2'},
  {key:'fruits',label:'Fresh & Seasonal Fruits',short:'Fruits',cover:'101'},
  {key:'vegetables',label:'Fresh Regular Vegetables',short:'Vegetables',cover:'201'},
  {key:'exotic',label:'Exotic Vegetables & Herbs',short:'Exotic & Herbs',cover:'301'},
  {key:'leafy',label:'Leafy Vegetables & Fresh Greens',short:'Leafy Greens',cover:'401'},
];
const CAT_LABELS=Object.fromEntries(CATEGORIES.map(c=>[c.key,c.label]));

// ═══════════════════════════════════════
// PRODUCT DATA — names and codes from the Exotica product booklet
// Row: [key, category, English, Marathi, unit, shown code?]
//   key  : unique number — photo name (images/products/<key>.jpg) and the Google Sheet row
//   shown code : printed on the card / order (several products can share one, e.g. all flowers = 26).
//                Leave it out when it is the same as the key.
//   unit : 'gm' (100g), 'pav' (250g) and 'kg' get size choices, 'dozen' gets ½ / 1 / 2 dozen;
//          anything else is sold by count
// Photos: images/products/<code>.jpg (taken from the EXOTICA menu card)
// ═══════════════════════════════════════
const PRODUCT_ROWS=[
  // 1. DAILY ESSENTIALS, SPROUTS & FLOWERS
  [1,'essentials','Potato','बटाटा','kg'],
  [2,'essentials','Onion','कांदा','kg'],
  [3,'essentials','Small Onion','छोटा कांदा','kg'],
  [4,'essentials','Garlic','लसूण','pav'],
  [5,'essentials','Ginger','आले','pav'],
  [6,'essentials','Lemon','लिंबू','piece'],
  [7,'essentials','Corn (Bhutta)','मका (कणीस)','piece'],
  [10,'essentials','Dry Coconut (Peeled)','सुके खोबरे (सोललेले)','piece'],
  [11,'essentials','Sweet Potato','रताळे','pav'],
  [12,'essentials','Taro Root','अळूचे कंद (अरबी)','pav'],
  [13,'essentials','Groundnuts','भुईमूग शेंग','pav'],
  [14,'essentials','Small Garlic','छोटा लसूण','pav'],
  [15,'essentials','White Onion','पांढरा कांदा','kg'],
  [16,'essentials','Elephant Foot Yam','सुरण','pav'],
  [17,'essentials','Garlic (Red)','लाल लसूण','pav'],
  [18,'essentials','Grated Coconut / Shredded Coconut','खवलेले नारळ','packet'],
  [19,'essentials','Indian Gooseberry / Amla','आवळा','pav'],
  [20,'essentials','Fresh Turmeric','ओली हळद','pav'],
  [21,'essentials','Idli Batter / Idli Flour','इडली पीठ','kg'],
  [22,'essentials','White Chrysanthemum','पांढरी शेवंती','gm',26],
  [23,'essentials','Yellow Chrysanthemum','पिवळी शेवंती','gm',26],
  [24,'essentials','Gladiolus','बिजली','gm',26],
  [25,'essentials','Tuberose','निशिगंध','gm',26],
  [26,'essentials','Aster','अस्टर','gm',26],
  [27,'essentials','Mixed Flowers','मिक्स फ्लॉवर','gm',26],
  [28,'essentials','Rose','गुलाब','gm',26],
  [43,'essentials','Multicoloured Marigold','कापरी','gm',26],
  [44,'essentials','Yellow Small Marigold','पिवळा गोंडा झेंडू','gm',26],
  [45,'essentials','Red Small Marigold','लाल गोंडा झेंडू','gm',26],
  [46,'essentials','Yellow Marigold','पिवळा झेंडू','gm',26],
  [47,'essentials','Red Marigold','लाल झेंडू','gm',26],
  [29,'essentials','White Ginger','पांढरे आले','pav'],
  [30,'essentials','Kand (Purple Yam)','कंद','kg'],
  [31,'essentials','Lotus Stem','कमळ काकडी','pav'],
  [32,'essentials','Turnip','शलगम','kg'],
  [34,'essentials','Bermuda Grass','दूर्वा','bunch'],
  [35,'essentials','Bael Leaf','बेलपत्र','bunch'],
  [36,'essentials','Holy Basil','तुळस','piece'],
  [37,'essentials','Betel Leaf','विड्याची पाने','piece'],
  [38,'essentials','Sprouts - Moth Bean','मोड आलेली कडधान्ये - मटकी (बॉक्स)','box',8],
  [39,'essentials','Sprouts - Chickpeas','मोड आलेली कडधान्ये - काबुली चना (बॉक्स)','box',8],
  [40,'essentials','Sprouts - Bengal Gram','मोड आलेली कडधान्ये - हरभरा (बॉक्स)','box',8],
  [41,'essentials','Sprouts - Green Gram','मोड आलेली कडधान्ये - मूग (बॉक्स)','box',8],
  [42,'essentials','Sprouts - Mix','मोड आलेली कडधान्ये - मिक्स (बॉक्स)','box',8],
  // 2. FRESH & SEASONAL FRUITS
  [101,'fruits','Apple Royal Gala','अ‍ॅपल रॉयल गाला','kg'],
  [102,'fruits','Green Apple','हिरवे सफरचंद','kg'],
  [103,'fruits','Red Apple','लाल सफरचंद','kg'],
  [104,'fruits','Apple NZ Queen','अ‍ॅपल एनझेड (NZ) क्वीन','kg'],
  [105,'fruits','Orange Mandarin','संत्रे (मँडरीन)','kg'],
  [106,'fruits','Sweet Lime','मोसंबी','kg'],
  [107,'fruits','Papaya','पपई','kg'],
  [108,'fruits','Yelakki Banana','वेलची केळी','dozen'],
  [109,'fruits','Dragon Fruit Red','ड्रॅगनफ्रूट लाल','piece'],
  [110,'fruits','Kiwi','कीवी','box'],
  [111,'fruits','Guava Pink','पेरू (गुलाबी)','kg'],
  [112,'fruits','Watermelon','कलिंगड','kg'],
  [113,'fruits','Muskmelon','खरबूज','kg'],
  [114,'fruits','Muskmelon Yellow','खरबूज (पिवळे)','kg'],
  [115,'fruits','Dates','खजूर','packet'],
  [116,'fruits','Avocado','अ‍ॅव्होकॅडो','piece'],
  [117,'fruits','Cherry','चेरी','box'],
  [118,'fruits','Red Plum','लाल प्लम','pav'],
  [119,'fruits','Pomegranate','डाळिंब','kg'],
  [120,'fruits','Java Plum / Black Plum','जांभूळ','pav'],
  [121,'fruits','Pineapple','अननस','piece'],
  [122,'fruits','Beauty Pear','नाशपाती','kg'],
  [123,'fruits','Muskmelon Bobby','खरबूज (बॉबी)','piece'],
  [125,'fruits','Orange Malta','माल्टा संत्रे','kg'],
  [127,'fruits','Banana','केळी','dozen'],
  [128,'fruits','Green Muscat Grapes','हिरवी मस्कट द्राक्षे','pav'],
  [129,'fruits','Red Grapes with Seeds','लाल द्राक्षे','pav'],
  [132,'fruits','Black Grapes','काळी द्राक्षे','pav'],
  [133,'fruits','Dragon Fruit (White)','ड्रॅगनफ्रूट (पांढरे)','piece'],
  [134,'fruits','Pomegranate Premium','डाळिंब','kg'],
  [135,'fruits','Fiji Apple','फिजी अ‍ॅपल','kg'],
  [136,'fruits','Figs','अंजीर','box'],
  [137,'fruits','Grapefruit','चकोतरा','piece'],
  [138,'fruits','Blueberry','ब्लूबेरी','box'],
  [139,'fruits','Peach','पीच (आडू)','pav'],
  [140,'fruits','Green Pear','ग्रीन पेअर','kg'],
  [141,'fruits','Chausa Mango','चौसा आंबा','kg'],
  [142,'fruits','Indian Apple','एप्पल इंडियन','kg'],
  [143,'fruits','Apricot','एप्रिकॉट','pav'],
  [144,'fruits','Red Seedless Grapes','रेड ग्रेप्स सीडलेस','pav'],
  [145,'fruits','Sapodilla','चिकू','kg'],
  [146,'fruits','Custard Apple','सिताफळ','kg'],
  [147,'fruits','Custard Apple Premium','सिताफळ Premium','kg'],
  [148,'fruits','Nagpur Orange','नागपुरी संत्री','kg'],
  [149,'fruits','American Apple','अमेरिकन एप्पल','kg'],
  [150,'fruits','Kinnaur Apple','किंनौर एप्पल','kg'],
  [151,'fruits','Persimmon','परसोमन','piece'],
  [152,'fruits','Indian Jujube','बोर','pav'],
  [153,'fruits','Watermelon Guava','कलिंगड पेरू','kg'],
  [154,'fruits','Golden Custard Apple','गोल्डन सिताफळ','kg'],
  [155,'fruits','Apple Jujube','एप्पल बोर','pav'],
  [156,'fruits','Strawberry','स्ट्रॉबेरी','box'],
  [157,'fruits','Mulberry','तुती','box'],
  [158,'fruits','Gooseberry (Rasbhari)','रासभरी','box'],
  // 3. FRESH REGULAR VEGETABLES
  [201,'vegetables','Lady Finger','भेंडी','pav'],
  [202,'vegetables','Green Cucumber','हिरवी काकडी','pav'],
  [203,'vegetables','Ivy Gourd','तोंडली','pav'],
  [204,'vegetables','Field Beans (Wal)','वाल','pav'],
  [205,'vegetables','Spiny Brinjal','काटेरी वांगी','pav'],
  [206,'vegetables','Green Tomato','हिरवा टोमॅटो','pav'],
  [207,'vegetables','Capsicum','सिमला मिरची','pav'],
  [208,'vegetables','Bitter Gourd','हिरवी कारले','pav'],
  [209,'vegetables','Jalgaon Brinjal','जळगाव वांगी','pav'],
  [210,'vegetables','Bottle Gourd','दुधी भोपळा','pav'],
  [211,'vegetables','Chameli Brinjal','चमेली वांगी','pav'],
  [212,'vegetables','Bharta Brinjal','भरताची वांगी','pav'],
  [213,'vegetables','Beans','घेवडा बीन्स','pav'],
  [214,'vegetables','Ridge Gourd','दोडका','pav'],
  [215,'vegetables','Flat Beans (Papdi)','पापडी (फ्लॅट बीन्स)','pav'],
  [216,'vegetables','Tomato','टोमॅटो','kg'],
  [217,'vegetables','Drumstick','शेवगा','pav'],
  [218,'vegetables','Cauliflower','फ्लॉवर','pav'],
  [219,'vegetables','Cabbage','कोबी','pav'],
  [220,'vegetables','Carrot','गाजर','pav'],
  [221,'vegetables','Cowpeas','चवळी','pav'],
  [222,'vegetables','White Cucumber','पांढरी काकडी','pav'],
  [223,'vegetables','Pumpkin (Round)','भोपळा (गोल)','pav'],
  [224,'vegetables','Beetroot','बीट','piece'],
  [225,'vegetables','Totapuri Raw Mango','तोतापुरी कैरी','pav'],
  [226,'vegetables','Lima Beans','पावटा','pav'],
  [227,'vegetables','Dark Green Chili','मिरची','pav'],
  [228,'vegetables','Green Peas','हिरवे वाटाणे','pav'],
  [229,'vegetables','Sambar Cucumber','सांबार काकडी','pav'],
  [230,'vegetables','Cluster Beans','गवार','pav'],
  [232,'vegetables','Tinda (Apple Gourd)','ढेमसे (टिंडा)','pav'],
  [233,'vegetables','Pointed Gourd','परवर','pav'],
  [234,'vegetables','Raw Banana','कच्ची केळी','pav'],
  [235,'vegetables','Sponge Gourd','घोसावळे / गिलके','pav'],
  [236,'vegetables','Ash Gourd / Winter Melon','कोहळा','kg'],
  [237,'vegetables','Chow Chow / Chayote','चाव चव','pav'],
  [238,'vegetables','Spiny Gourd / Kantola','कर्टुली','pav'],
  [239,'vegetables','Raw Papaya / Green Papaya','कच्ची पपई','pav'],
  [240,'vegetables','Raw Mango','कच्ची कैरी','pav'],
  [241,'vegetables','Radish Pods','डिंगरी','pav'],
  [242,'vegetables','White Chili','पांढरी मिरची','pav'],
  [243,'vegetables','Bhavnagari Chili','भावनगरी मिरची','pav'],
  [244,'vegetables','Omega Chili','ओमेगा मिरची','pav'],
  [245,'vegetables','White Kidney Beans / White Rajma','राजमा पांढरा','pav'],
  [246,'vegetables','Black-eyed Peas / Black Cowpeas','घेवडा काळा','pav'],
  [247,'vegetables','Pigeon Pea Pods / Tuvar Pods','तुर शेंग','pav'],
  [249,'vegetables','Harbhara','हरभरा भाजी','pav'],
  [248,'vegetables','Purslane','घोळ','bunch'],
  [250,'vegetables','Red Carrot','लाल गाजर','pav'],
  [251,'vegetables','Hurda (Tender Jowar)','हुरडा','pav'],
  [252,'vegetables','Mixed Vegetables','मिक्स व्हेज','packet'],
  [253,'vegetables','Surti Papdi','सुरती पापडी','pav'],
  // 4. EXOTIC VEGETABLES & HERBS
  [301,'exotic','Broccoli','ब्रोकोली','pav'],
  [302,'exotic','Baby Potato','लहान बटाटे (बेबी पोटॅटो)','pav'],
  [303,'exotic','Baby Corn','बेबी कॉर्न','200g pkt'],
  [304,'exotic','Zucchini','झुकिनी','pav'],
  [305,'exotic','Red Cabbage','लाल कोबी','pav'],
  [306,'exotic','Garlic Peeled','सोललेला लसूण','200g pkt'],
  [307,'exotic','Mushroom','मशरूम','packet'],
  [308,'exotic','Iceberg Lettuce','आइसबर्ग लेट्यूस','pav'],
  [309,'exotic','Red/Yellow Pepper','लाल/पिवळी ढोबळी मिरची (बेल पेपर)','pav'],
  [310,'exotic','Simpson Lettuce','सिम्पसन लेट्यूस','pav'],
  [311,'exotic','Cherry Tomato','चेरी टोमॅटो','box'],
  [312,'exotic','Basil Leaves','बेसिलची पाने','gm'],
  [314,'exotic','Baby Corn Small','बेबी कॉर्न (लहान)','200g pkt'],
  [315,'exotic','Celery','सेलेरी','bunch'],
  [316,'exotic','Jalapeno Chili','आलापिनो मिरची','pav'],
  [317,'exotic','Rocket Leaves / Arugula Leaves','रुकोला लिव्हज','bunch'],
  // 5. LEAFY VEGETABLES & FRESH GREENS
  [401,'leafy','Coriander','कोथिंबीर','bunch'],
  [402,'leafy','Fenugreek','मेथी','bunch'],
  [403,'leafy','Spinach','पालक','bunch'],
  [404,'leafy','Spring Onion','कांदा पात','bunch'],
  [405,'leafy','Dill Leaves','शेपू','bunch'],
  [406,'leafy','Amaranth Leaves','हिरवा माठ (चवळी)','bunch'],
  [407,'leafy','Mint','पुदिना','bunch'],
  [408,'leafy','Radish','मुळा','piece'],
  [409,'leafy','Red Amaranth','लाल माठ','bunch'],
  [410,'leafy','Taro Leaves','अळूची पाने','bunch'],
  [411,'leafy','Lemongrass','गवती चहा','bunch'],
  [412,'leafy','Sorrel Leaves','चुका','bunch'],
  [413,'leafy','Roselle Leaves','आंबाडी','bunch'],
  [414,'leafy','Rajgira Leaves','राजगिरा','bunch'],
  [415,'leafy','Sweet Tamarind','गोड चिंच','pav'],
  [416,'leafy','Safflower Leaves','करडई','bunch'],
  [417,'leafy',"Lamb's Quarters",'चाकवत','bunch'],
  [418,'leafy','Kohlrabi','नवलकोल','pav'],
  [419,'leafy','Garlic Leaves / Garlic Greens','लसूण पात','bunch'],
  [420,'leafy','Mustard Greens','सरसो','bunch'],
  [421,'leafy','Chandan Batwa Greens','चंदन बटवा','bunch'],
  [422,'leafy','Curry Leaves','कडीपत्ता','bunch'],
];

// Codes that have a photo in images/products/
// Every product's photo is images/products/<code>.jpg.
// Add a code here if a new product has no photo yet (it then shows a leaf placeholder).
const NO_PHOTO=new Set([]);

const PRODUCTS=PRODUCT_ROWS.map(([code,cat,en,mr,unit,show])=>({
  id:String(code),code,show:show==null?code:show,cat,en,mr,unit,
  img:NO_PHOTO.has(code)?null:'images/products/'+code+'.jpg',
}));
// List order inside each category: by shown code, then key (so sprouts '8' sit after 7, flowers '26' together)
function sortProducts(){PRODUCTS.sort((x,y)=>(Number(x.show)-Number(y.show))||(x.code-y.code));}
sortProducts();

// ── Products added from the admin page ──
// They live in the Google Sheet (keys from 1001 up) with their photo in Google Drive.
// defs = {key: {en, mr, cat, unit, show, img}}; both pages merge them into PRODUCTS.
const ADMIN_UNITS=[['gm','Grams — 100g / 250g / 500g / 1kg'],['pav','Pav — 250g / 500g / 1kg'],['kg','Kg — 500g / 1kg / 2kg'],
  ['dozen','Dozen — ½ / 1 / 2 dozen'],['piece','Per piece'],['bunch','Per bunch'],['packet','Per packet'],['box','Per box']];
function drivePhotoUrl(id){return id?'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w600':'';}
function mergeAdminProducts(defs){
  defs=defs||{};
  for(let i=PRODUCTS.length-1;i>=0;i--)if(PRODUCTS[i].admin&&!defs[PRODUCTS[i].id])PRODUCTS.splice(i,1);
  Object.keys(defs).forEach(key=>{
    const d=defs[key];if(!d||!CAT_LABELS[d.cat]||!/^\d+$/.test(key))return;
    const p={id:String(key),code:Number(key),show:/^\d+$/.test(String(d.show))?Number(d.show):Number(key),
      cat:d.cat,en:String(d.en||''),mr:String(d.mr||''),unit:String(d.unit||'piece'),img:d.img||null,admin:true};
    const i=PRODUCTS.findIndex(x=>x.id===p.id);
    if(i<0)PRODUCTS.push(p);else if(PRODUCTS[i].admin)Object.assign(PRODUCTS[i],p);
  });
  sortProducts();
}

// ═══════════════════════════════════════
// SEARCH ALIASES — other names customers may type, by product code
// (Marathi/Hindi in English letters, other menu names, synonyms).
// Search also always matches the English name, Marathi name and code.
// ═══════════════════════════════════════
const ALIASES={
  1:['batata','aloo','aaloo','alu'],2:['kanda','kaanda','pyaz','pyaaz'],3:['chota kanda','kanda','shallot','sambar onion'],
  4:['lasun','lasoon','lehsun','lahsun'],5:['adrak','ale','aale'],6:['limbu','nimbu','lime'],
  7:['maka kanis','makka','maka','bhutta','sweet corn'],
  10:['sukhe khobre','khobra','khobre','copra','naral'],11:['ratale','ratala','shakarkand'],12:['arvi','arbi','colocasia'],
  13:['shengdane','shenga','bhuimug','peanuts','moongphali'],14:['chota lasun','lasun'],15:['pandhra kanda','safed kanda','kanda'],
  16:['suran','jimikand'],17:['lal lasun','lasun'],18:['khavlele naral','naral','coconut'],
  19:['awla','aawla','avla','amla','aamla'],20:['oli halad','halad','haldi','turmeric'],21:['idli pith','dosa batter'],
  22:['shevanti'],23:['shevanti'],24:['bijli'],25:['nishigandh','rajnigandha'],26:['aster','phule','flower'],27:['mix flower','phule'],
  28:['gulab'],43:['kapri','zendu','genda','marigold'],44:['zendu','genda','gonda'],45:['zendu','genda','gonda'],
  46:['zendu','genda'],47:['zendu','genda'],
  29:['pandhara adrak','pandhre ale','adrak','ale','white ginger'],30:['kand','kanda mul','yam','ratalu'],31:['kamal kakdi','lotus','bhen','kamal'],32:['shalgam','salgam','turnip'],34:['durva','doob'],35:['belpatra','bel'],36:['tulas','tulsi'],
  37:['vida','vidyachi pane','paan','pan'],38:['mod matki','matki','moth'],39:['kabuli chana','chana'],
  40:['harbhara','chana'],41:['mod moong','moong','mung'],42:['mix mod','mixed sprouts'],
  101:['safarchand','seb','sev','red gala'],102:['safarchand','seb','sev'],103:['safarchand','seb','sev'],104:['safarchand','seb','sev'],
  105:['santra','santre','santri'],106:['mosambi','musambi'],107:['papai','papita'],
  108:['velchi keli','elaichi banana','yallaki','keli','kele','kela'],109:['dragonfruit'],111:['peru','amrud'],
  112:['kalingad','tarbuj','tarbooj'],113:['kharbuj','kharbooj','kharbuja','cantaloupe'],114:['kharbuj','kharbooj'],
  115:['khajur','khajoor'],116:['butter fruit'],118:['plum','aloo bukhara'],119:['dalimb','dalimba','anar'],
  120:['jamun','jambhul'],121:['ananas'],122:['nashpati','pear'],123:['kharbuj','kharbooj'],
  127:['keli','kele','kela'],128:['draksh','draksha','angoor','grapes'],
  129:['draksh','draksha','angoor','grapes'],
  132:['kali draksh','draksha','angoor','grapes'],133:['dragonfruit'],134:['dalimb','anar'],135:['safarchand','seb'],
  136:['anjeer','anjir'],137:['chakotra'],138:['blueberries'],139:['aadu','aadoo'],140:['nashpati'],
  141:['amba','aamba','mango'],142:['safarchand','seb'],143:['jardalu','khubani'],144:['draksh','draksha','angoor'],
  145:['chiku','chikoo','sapota'],146:['sitaphal','sitafal'],147:['sitaphal','sitafal'],148:['santra','santri'],
  149:['safarchand','seb'],150:['safarchand','seb'],152:['bor','ber'],153:['kalingad peru','peru'],
  154:['sitaphal','sitafal'],155:['bor','ber','apple ber'],
  125:['malta','santra','orange'],157:['tuti','shahtoot','mulberry'],158:['rasbhari','gooseberry','cape gooseberry','physalis'],
  201:['bhendi','bhindi','okra'],202:['kakdi','kheera','cucumber'],203:['tondli','tendli','kundru'],204:['val','wal'],
  205:['kateri vangi','vangi','vanga','baingan','brinjal'],206:['tamatar'],207:['shimla mirch','shimla','bell pepper'],
  208:['karela','karle','karla'],209:['jalgaon vangi','vangi','baingan'],210:['dudhi','doodhi','lauki'],
  211:['chameli vangi','vangi','baingan'],212:['bharit','bhartacha vanga','bharit vanga','vangi','baingan','eggplant'],
  213:['ghevda','farasbi','french beans'],214:['dodka','turai','tori'],215:['papdi','val papdi','sem'],216:['tamatar','tometo'],
  217:['shevga','moringa'],218:['flower','phool gobi','gobi','phulkobi'],219:['kobi','patta gobi'],220:['gajar'],
  221:['chavli','chawli','barbati','long beans'],222:['kakdi','safed kakdi'],223:['bhopla','kaddu','lal bhopla'],
  224:['beet','chukandar'],225:['kairi','totapuri'],226:['pavta','pawta'],227:['mirchi','hari mirch','green chilli','chilli'],
  228:['matar','mutter','vatana','watana','peas'],229:['kakdi','sambar kakdi'],230:['gavar','gawar','guar'],
  232:['dhemse','dhemsa','tinda'],233:['parwar','parval','potol','parwal'],
  234:['kachi keli','kele','plantain'],235:['ghosavale','ghosale','gilke','gilki','luffa'],236:['kohla','kohala','petha'],
  237:['chayote','chow chow','chau chau'],238:['kartoli','kantola','kakroda'],239:['kachi papai','papai'],
  240:['kairi','kachi kairi'],241:['dingri','mulyachya shenga','mogri','radish pods'],242:['mirchi','pandhri mirchi'],243:['mirchi','bhavnagri'],244:['mirchi'],
  245:['rajma'],246:['ghevda','lobia','chavli'],247:['tur','tuvar','toor'],249:['harbhara','chana'],
  250:['gajar','lal gajar','laal gaajar'],251:['hurda','hurda jowar','jowar'],252:['mix veg','mix bhaji'],248:['ghol','kulfa','luni'],253:['surti papdi','papdi','surti'],
  301:['brokoli'],302:['dum aloo','baby potato','batate'],303:['baby corn','makka'],304:['zukini','zuchini'],
  305:['lal kobi'],306:['lasun','peeled garlic'],307:['khumb','mushrum'],308:['lettuce','letus','salad'],
  309:['bell pepper','shimla mirch','capsicum','dhobli mirchi'],310:['simpson','lettuce','salad'],314:['baby corn','small baby corn','makka'],311:['tomato'],312:['basil','tulsi'],
  315:['celery'],316:['jalapeno','mirchi'],317:['rocket','arugula','rucola'],
  401:['kothimbir','dhania','dhaniya','cilantro'],402:['methi'],403:['palak'],404:['kanda pat','kanda paat','kandyachi pat','hara pyaz'],
  405:['shepu','shepa','suva','sowa'],406:['chavli','chawli','math','cholai'],407:['pudina','phudina'],408:['mula','mooli','raddish'],
  409:['lal math','lal maath'],410:['aluchi pane','alu vadi','aluvadi','colocasia leaves'],411:['gavti chaha','gawati chaha','gavati chaha','lemon grass'],
  412:['chuka','chukka'],413:['ambadi','ambaadi','gongura'],414:['rajgira','rajgira bhaji','amaranth'],
  415:['chinch','god chinch','imli','sweet imli','tamarind'],416:['kardai','kardi','kurdai'],417:['chakvat','chakwat','bathua'],
  418:['navalkol','knol khol','ganth gobi'],420:['sarso','sarson','mohri'],422:['kadipatta','kadhipatta','curry patta'],
  419:['lasun pat','hara lehsun'],421:['chandan batwa','batwa','bathua'],
};
PRODUCTS.forEach(p=>{p.aliases=[...(p.aliases||[]),...(ALIASES[p.code]||[])];});
