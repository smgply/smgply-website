/* SMG Ply & Decor: reads what a customer types and turns it into order lines.
   Rules only: no server and no AI service, so it costs nothing, and nothing typed here
   leaves the phone until the customer presses send in WhatsApp.
     read(text)    what was asked for: items, delivery place, name, questions
     line(item)    one order line in English
     message(slip) the WhatsApp text
   Used by order/index.html. Tests: project files website/live-build-tools/order/. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.SMGBrain = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var NUMBER = '917864081456';

  /* ---------- 1. Make every way of typing look the same ---------- */

  /* Hindi and Bengali words, matched from the start of the word, so endings do not matter */
  var INDIC = [
    ['प्लाईवुड', 'plywood'], ['प्लाई', 'ply'], ['प्लाय', 'ply'], ['প্লাইউড', 'plywood'], ['প্লাই', 'ply'],
    ['सनमाइका', 'sunmica'], ['माइका', 'mica'], ['लैमिनेट', 'laminate'], ['লেমিনেট', 'laminate'], ['ল্যামিনেট', 'laminate'], ['সানমাইকা', 'sunmica'], ['মাইকা', 'mica'],
    ['विनियर', 'veneer'], ['वीनियर', 'veneer'], ['ভিনিয়ার', 'veneer'], ['ভেনিয়ার', 'veneer'],
    ['दरवाज', 'door'], ['दरवाज़', 'door'], ['डोर', 'door'], ['দরজা', 'door'], ['ডোর', 'door'],
    ['लूवर', 'louver'], ['লুভার', 'louver'], ['फ्लोरिंग', 'flooring'], ['ফ্লোরিং', 'flooring'], ['एमडीएफ', 'mdf'], ['এমডিএফ', 'mdf'],
    ['कब्ज', 'hinges'], ['হ্যান্ডেল', 'handle'], ['हैंडल', 'handle'], ['ताला', 'lock'], ['তালা', 'lock'], ['फेविकोल', 'fevicol'], ['ফেভিকল', 'fevicol'],
    ['शीट', 'sheet'], ['শিট', 'sheet'], ['শীট', 'sheet'], ['पीस', 'pcs'], ['পিস', 'pcs'], ['খানা', 'pcs'], ['টা', 'pcs'], ['টি', 'pcs'],
    ['एमएम', 'mm'], ['मिमी', 'mm'], ['এমএম', 'mm'], ['মিমি', 'mm'], ['फुट', 'ft'], ['फीट', 'ft'], ['ফুট', 'ft'], ['इंच', 'inch'], ['ইঞ্চি', 'inch'],
    ['किचन', 'kitchen'], ['रसोई', 'kitchen'], ['রান্না', 'kitchen'], ['কিচেন', 'kitchen'], ['बाथरूम', 'bathroom'], ['বাথরুম', 'bathroom'],
    ['अलमारी', 'wardrobe'], ['আলমারি', 'wardrobe'], ['ওয়ারড্রোব', 'wardrobe'], ['बेडरूम', 'bedroom'], ['বেডরুম', 'bedroom'], ['बेड', 'bed'], ['पलंग', 'bed'], ['খাট', 'bed'],
    ['दीवार', 'wall'], ['দেওয়াল', 'wall'], ['দেয়াল', 'wall'], ['मंदिर', 'mandir'], ['पूजा', 'pooja'], ['পূজা', 'pooja'], ['ঠাকুর', 'pooja'], ['बाहर', 'outside'], ['বাইরে', 'outside'],
    ['টাকা', 'rupees'], ['पैसे', 'rupees'], ['पैसा', 'rupees'], ['रुपये', 'rupees'], ['रुपए', 'rupees'], ['पेमेंट', 'payment'], ['পেমেন্ট', 'payment'], ['दाम', 'price'], ['कीमत', 'price'], ['रेट', 'rate'], ['দাম', 'price'], ['রেট', 'rate'], ['कितन', 'howmuch'], ['কত', 'howmuch'],
    ['कब', 'kab'], ['কখন', 'kab'], ['कहाँ', 'kahan'], ['कहां', 'kahan'], ['কোথায়', 'kahan'], ['ঠিকানা', 'address'], ['पता', 'address'], ['खुल', 'khula'], ['খোল', 'khula'], ['बंद', 'closed'], ['বন্ধ', 'closed'],
    ['दुकान', 'shop'], ['দোকান', 'shop'], ['डिलीवरी', 'delivery'], ['ডেলিভারি', 'delivery'], ['कौन', 'which'], ['কোন', 'which'], ['कैसे', 'how'], ['কীভাবে', 'how'], ['কিভাবে', 'how'],
    ['मिले', 'milega'], ['আছে', 'available'], ['পাওয়া', 'available'], ['নেই', ''], ['নেবে', ''], ['क्या', 'kya'], ['কি', 'kya'], ['কী', 'kya'], ['হবে', ''],
    ['एक', 'ek'], ['दो', 'do'], ['तीन', 'teen'], ['चार', 'char'], ['पांच', 'panch'], ['पाँच', 'panch'], ['दस', 'das'], ['बीस', 'bees'], ['একটা', 'ek'], ['একটি', 'ek'], ['দুটো', 'dui'], ['দুটি', 'dui'], ['দুই', 'dui'], ['তিন', 'tin'], ['চার', 'char'], ['পাঁচ', 'panch'], ['দশ', 'dosh'], ['কুড়ি', 'kuri'],
    ['नमस्ते', 'namaste'], ['নমস্কার', 'namaste'], ['धन्यवाद', 'thanks'], ['ধন্যবাদ', 'thanks'], ['और', 'and'], ['আর', 'and'], ['এবং', 'and'], ['ও', 'and'], ['लिए', 'ke-liye'], ['জন্য', 'ke-liye'],
    ['मुझे', ''], ['हमें', ''], ['चाहिए', ''], ['चाहिये', ''], ['চাই', ''], ['লাগবে', ''], ['দরকার', ''], ['আমার', ''], ['আমি', ''], ['के', ''], ['का', ''], ['की', ''], ['है', ''], ['हैं', ''], ['में', ''], ['मेरे', ''], ['एवं', 'and']
  ];
  /* Hinglish, Bengali in English letters, and common typing slips */
  var SAME = words({
    kitchen: 'rasoi rannaghar rannaghor kichen kitchn kithcen kitchan', wardrobe: 'almari almaari almirah almira cupboard cupboards wardrop wardrob closet almirahs wardrobes', bathroom: 'toilet washroom bath baathroom bathrooms toilets washrooms',
    door: 'darwaza darwaja darwaze darwaje dorja dorjar darwazza dror', plywood: 'playwood plyood plywod palywood plyboard plywoods', sunmica: 'sunmika sanmica sunmaica', mica: 'mika maica', laminate: 'laminet leminate laminat lamination laminates laminats lamenate', veneer: 'vineer vineers venner vinear venier veneers vinier',
    louver: 'louvre luver louvar lover luber', louvers: 'louvres luvers louvars lovers', sheet: 'sheat sheats shit shits seet sit sheets sheeet', pcs: 'peice piece pieces peices pis pc nos ta khana pec pes pce pices', ft: 'feet foot fit fut', inch: 'inches inchi', 'sq ft': 'sqft sft',
    howmuch: 'kitna kitne kitni koto kto', price: 'daam dam bhav keemat kimat cost prices costing', rate: 'rates ret', kahan: 'kaha kahaa kidhar kothay kothai', khula: 'khulta khulti khulega khola khulbe', closed: 'band bondho bandh', shop: 'dukan dukaan dokan store', showroom: 'showrooms',
    which: 'konsa kaunsa kaunsi konsi kon kaun konta', how: 'kaise kivabe kaisa kemon', and: 'aur ar ebong plus evam', 'ke-liye': 'jonno jonyo liye',
    fevicol: 'fevicole fevikol fevical', hdhmr: 'hdmr hdhmer hmdhr hdhrm hdhmar', you: 'u', your: 'ur', new: 'naya naye nayi notun', house: 'ghar bari makan', hinges: 'kabza kabja kabze hinge', handle: 'handel hendle', lock: 'tala', catalogue: 'catalog catalogs catalogues cataloge catlog brochure brochures', mandir: 'mandeer temple', pooja: 'puja', outside: 'bahar baire outdoor exterior balcony terrace outdoors elevation facade', wall: 'deewar diwar walls', bed: 'khat palang',
    grey: 'gray', white: 'safed', black: 'kala kaala', matt: 'matte mat', gloss: 'glossy glosy', texture: 'textured', suede: 'sued suade', thanks: 'dhanyavaad dhanyawad shukriya dhonnobad thank thanku thankyou thnx thx ty', namaste: 'namaskar nomoskar namaskaram', hello: 'hey helo hii hiii hi hlo hlw hy hai-hello', photo: 'photos pic pics picture pictures image images screenshot foto',
    '': 'chahiye chaiye chahie chaye lagbe mujhe mujhko hume hamein amar ami er ka ki ke hai hain h ko'
  });
  var COUNTS = { ek: 1, one: 1, two: 2, dui: 2, three: 3, teen: 3, tin: 3, four: 4, char: 4, chaar: 4, five: 5, panch: 5, paanch: 5, pach: 5, six: 6, chhe: 6, chhah: 6, seven: 7, saat: 7, eight: 8, aath: 8, nine: 9, ten: 10, das: 10, dus: 10, dosh: 10, twelve: 12, barah: 12, dozen: 12, fifteen: 15, pandrah: 15, twenty: 20, bees: 20, kuri: 20, pachees: 25, thirty: 30, tees: 30, fifty: 50, pachas: 50, hundred: 100, sau: 100 };
  var UNIT = 'sheets?|pcs|box(?:es)?|packets?|pkts?|rolls?|kgs?|kilos?|litres?|liters?|ltrs?|sets?|pairs?|bags?|sq ft|sq mtr|rft';
  /* everyday words that carry no order detail; any other word left over is passed on in the customer's own words */
  var PLAIN = set('a about aapke aap apne apna apni aapke aapki ache actually all am an any apka apke are as asap at available batao bataiye batana be bhai bhaiya bhej bhejo bhijwa bolo budget but buy by can chahta chahte chai could dada dekh dekhna dena dete deliver delivered delivery details dete di didi dijiye dikhao dijiyega do doing done each for from flat full get ghar give gharer go good got great had has have help hello him ho hoga hogi home house how howmuch hu hum hun i if in inside is it its just karna karna kar kariye karke kab kahan ke-liye keep khula kindly know kuch kya ke lagega lagenge lena lene let like list looking lunga lungi ma madam main make many material materials may me mein mera mere meri milega milegi milenge much my nahi namaste near need needed nd new nice of ok okay on one only open or order our out paas per piece please pls plz possible price purchase quality quote quotation rate req require required requirement same se sell send share sheet shop should showroom sir size so some stock such supply thanks that the their them then there these they thik thickness this those to total type types up use used us very want wanted wants wala wali we what when where which will with woh would ya yaar ye yeh yes you your colour color shade code design designs finish number no nos qty quantity approx around about under within wise wood wooden work year lagana lagani lagwana banana banwana karwana saman saaman sab bhejna bhejiye jaldi piche looking required urgently today');

  function words(map) { var o = Object.create(null); Object.keys(map).forEach(function (k) { map[k].split(' ').forEach(function (w) { o[w] = k; }); }); return o; }
  function set(list) { var o = Object.create(null); list.split(' ').forEach(function (w) { o[w] = 1; }); return o; }
  /* a word or phrase standing on its own */
  function rx(s, f) { return new RegExp('(?:^| )(?:' + s + ')(?= |$)', f || ''); }
  function has(s, w) { return rx(w).test(s); }

  function indic(word) {
    for (var i = 0; i < INDIC.length; i++) if (word === INDIC[i][0]) return INDIC[i][1];
    for (i = 0; i < INDIC.length; i++) if (INDIC[i][0].length > 2 && word.indexOf(INDIC[i][0]) === 0) return INDIC[i][1];
    return word;
  }

  /* lower case, one space between words, digits apart from letters, "|" between sentences, "," between parts */
  function flat(text) {
    var s = ' ' + String(text).normalize('NFC').toLowerCase() + ' ';
    s = s.replace(/[०-९]/g, function (d) { return d.charCodeAt(0) - 0x966; }).replace(/[০-৯]/g, function (d) { return d.charCodeAt(0) - 0x9e6; });
    s = s.replace(/(^ *|\n *)\(?\d{1,2}[.)]\s+/g, '$1 ');                                   /* list numbers: "1. ..." */
    s = s.replace(/₹|\/-/g, ' rs ').replace(/(\d)(?:st|nd|rd|th)\b/g, ' ').replace(/edge[\s-]*band\w*/g, 'edgeband').replace(/\b(pin|notice|switch|display|name)[\s-]*board/g, '$1board').replace(/\bply[\s-]*board/g, 'ply');
    s = s.replace(/[“”″]/g, '"').replace(/[‘’′]/g, "'").replace(/(\d)\s*(?:"|'')/g, '$1 inch ').replace(/(\d)\s*'/g, '$1 ft ').replace(/['"]/g, '');
    s = s.replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/(\d)\s*[×✕*]\s*(?=\d)/g, '$1 x ').replace(/sq\s*\.?\s*(?:ft|feet|foot)\b\.?|square\s*(?:ft|feet|foot)/g, ' sqft ');
    s = s.replace(/(\d)\s*[-–]\s*(\d)/g, '$1 to $2').replace(/½/g, ' 1/2').replace(/¾/g, ' 3/4').replace(/\+|&/g, ' and ').replace(/m\.m\.?/g, 'mm');
    s = s.replace(/(\d)([^\d\s.,/])/g, '$1 $2').replace(/([^\d\s.,/])(\d)/g, '$1 $2');
    s = s.replace(/[\n;!?।]|\.(?!\d)/g, ' | ').replace(/,/g, ' , ').replace(/[^\p{L}\p{M}\p{N}|,./ -]/gu, ' ').replace(/ -+|-+ /g, ' ');
    s = ' ' + s.split(/\s+/).filter(Boolean).map(function (t) { return /[^\x00-\x7f]/.test(t) ? indic(t) : t in SAME ? SAME[t] : t; }).filter(Boolean).join(' ') + ' ';
    s = s.replace(/ (\d[\d.]*(?: (?:ft|inch|mm|cm))?) (?:by|into) (?=\d)/g, ' $1 x ');
    /* number words, only where they clearly count something; "do" is two only in front of one thing ("do door") */
    s = s.replace(new RegExp(' do(?= (?:' + UNIT + '|door|ply|plywood|laminate|veneer|louver) )', 'g'), ' 2');
    return s.replace(new RegExp(' (' + Object.keys(COUNTS).join('|') + ')(?= (?:' + UNIT + '|(?:[a-z]+ )?(?:doors?|ply|plywood|laminate|sunmica|veneer|louvers?|mdf|hdhmr|handles?|locks?)) )', 'g'), function (m, n) { return ' ' + COUNTS[n]; });
  }

  /* numbers that count something else: money, days, phone numbers, "no 1 quality" */
  function sweep(s) {
    return s.replace(/ (?:rs|inr|budget|under|within|below|upto|around)(?: (?:of|is|rs))? \d[\d.]*(?: (?:to) \d+)?(?: (?:rs|rupees|inr|lakhs?|k))?(?= )/g, ' money ').replace(/ \d[\d.]* (?:rs|rupees|inr|lakhs?|k)(?= )/g, ' money ')
      .replace(/ \d+(?: to \d+)? (?:days?|hours?|weeks?|months?|years?|din|am|pm|baje|star|percent)(?= )/g, ' ').replace(/ (?:no|number) 1(?= )/g, ' ').replace(/ \d* ?bhk(?= )/g, ' bhk').replace(/ (?:91 )?\d{5}(?: to)? \d{5}(?= )/g, ' ').replace(/ \d{6,}(?= )/g, ' ');
  }

  /* ---------- 2. What the shop sells ---------- */

  var GRADEWORD = 'marine|bwr|bwp|mr|commercial|waterproof|water proof|water resistant|is 710|710|is 303';
  var MAKER = 'century|greenpanel|green panel|vanm|saburi|atoot|eltee|starlyn';
  /* most specific first: once a phrase is read, its words are not read again */
  var KINDS = [
    ['lam', 'doors? (?:laminate|sun ?mica|mica|skins?)(?! finish)'], ['ven', 'doors? veneer(?! finish)'],
    ['hard', '(?:(?:door|wardrobe|drawer|cabinet|window|kitchen|glass|ss|brass|steel|concealed|hydraulic|soft close|auto|digital|mortise|magnetic|telescopic) )*(?:handles?|knobs?|locks?|hinges|closers?|stoppers?|tower bolts?|channels?|slides?|screws?|nails?|castors?|brackets?)'],
    ['hard', 'fevicol(?: (?:marine|sh|sr|speed x|probond|hiper|heat x))?|adhesives?|glue|(?:dr|doctor)\\.? fixit|roff|edgeband|silicone|waterproofing|hardware|fittings'],
    ['floor', '(?:(?:laminate|laminated|wooden|wood|engineered|luxury|vinyl|pvc|spc|lvt) )+(?:floor(?:ing|s)?(?: tiles?| planks?)?|planks?)|flooring|floor tiles?'],
    ['clad', 'stone veneer|pu stones?(?: panels?)?|pu panels?|(?:(?:stone|wall|outside|clay|front|elevation) )*claddings?|cladmestro|stone (?:panels?|sheets?)|mineral stone(?: sheets?)?|elize'],
    ['louv', '(?:(?:charcoal|pvc|wpc|wood|wooden|mdf|fabric|flexible|ceiling|soffit|fluted|outside) )*(?:louvers?|fluted panels?)(?: panels?)?'],
    ['door', '(?:(?:flush|laminate|laminated|veneer|full|side|pine|pvc|wpc|hardwood|solid|wood|wooden|teak|panel|main|front|entrance|bathroom|bedroom|room|kitchen|safety|steel|iron|metal|ss|carved|designer|cnc|grill|mandir|pooja|office|readymade) )*doors?(?: frames?)?(?: (?:with |in )?(?:laminate|veneer) finish(?:ed)?)?|chaukhat|choukhat|(?:ss|steel|iron|metal) grills?'],
    ['wall', '(?:wall )?highlighters?|(?:(?:charcoal|3 d|backlit|decorative|designer|pvc|wall|metal|cnc) )+(?:panels?|jaali|jali)|jaali|jali|glass bricks?|rattan(?: sheets?)?|cane sheets?|(?:ss|metal|steel) partitions?|mouldings?|moldings?|wall ?papers?'],
    ['board', '(?:pre ?lam(?:inated?)?|prelaminated?|pre laminate) ?(?:mdf|boards?|particle boards?)?|mdf(?: boards?| sheets?)?|hdhmr(?: boards?| sheets?)?|hdf|wpc(?: boards?| sheets?)?|nfc(?: boards?)?|indowud(?: nfc)?(?: boards?)?|rubber ?wood(?: boards?)?|particle boards?|block ?boards?|pvc boards?|boards?'],
    ['ply', '(?:(?:' + GRADEWORD + '|calibrated|flexible|flexi|bamboo|cane|' + MAKER + ') (?:grade )?)*(?:ply ?wood|plys?|plies|ply sheets?|centuryply)(?: boards?)?(?: (?:' + GRADEWORD + ')(?: grade)?)?'],
    ['solid', 'corian|(?:acrylic )?solid surfaces?|korean tops?|hi ?macs|vivanta|(?:kitchen|counter|table|vanity|reception) ?tops?|counters?'],
    ['ven', '(?:(?:natural|recon|dyed|hybrid|metallic|embossed|smoked?|open grain|wood|wooden) )*veneer'],
    ['lam', '(?:(?:acrylic|pvc|thermo|liner|cane|stone finish|high gloss) )*(?:laminate|sun ?mica|mica|formica)|acrylic(?: sheets?)?|thermolam|liners?'],
    ['cork', 'cork(?: sheets?)?|mosaics?(?: tiles?)?|(?:matt )?profiles?|trims?|hdf corners?|beadings?']
  ];
  /* the exact type, from the words around the product; the first that fits */
  var TYPES = {
    ply: [['bamboo|cane', 'Bamboo or cane'], ['flexible|flexi', 'Flexible'], ['calibrated', 'Calibrated']],
    board: [['pre ?lam\\S*|prelaminated?|pre laminate', 'Pre-laminated MDF'], ['hdhmr', 'HDHMR'], ['mdf', 'MDF'], ['hdf', 'HDF'], ['wpc', 'WPC'], ['nfc|indowud', 'NFC'], ['rubber ?wood', 'Rubberwood'], ['particle', 'Particle'], ['block ?boards?', 'Block'], ['pvc', 'PVC']],
    lam: [['acrylic', 'Acrylic'], ['pvc', 'PVC'], ['thermo|thermolam', 'Thermo'], ['liners?', 'Liner']],
    ven: [['natural', 'Natural'], ['recon', 'Recon'], ['dyed', 'Dyed'], ['hybrid', 'Hybrid'], ['metallic', 'Metallic'], ['embossed', 'Embossed'], ['smoked?', 'Smoked'], ['open grain', 'Open grain']],
    door: [['frames?|chaukhat|choukhat', 'Door frames'], ['(?:steel|iron|metal|ss) grills?|(?:steel|iron|metal|ss)|grills?', 'Steel grill'], ['carved|designer|cnc', 'Carved'], ['flush', 'Flush'], ['laminated?', 'Laminate'], ['veneer', 'Veneer'], ['pine', 'Pine'], ['pvc', 'PVC'], ['wpc', 'WPC'], ['hardwood|solid|teak|wood|wooden', 'Solid hardwood']],
    louv: [['charcoal', 'Charcoal'], ['flexible', 'Flexible'], ['fabric', 'Fabric-look'], ['wood|wooden', 'Wood-look'], ['ceiling|soffit', 'Ceiling'], ['wpc', 'WPC'], ['pvc', 'PVC']],
    wall: [['charcoal', 'Charcoal panels'], ['3 d', '3D panels'], ['backlit', 'Backlit panels'], ['rattan|cane', 'Rattan and cane'], ['partitions?', 'Metal partition'], ['mouldings?|moldings?', 'Mouldings'], ['glass bricks?', 'Glass bricks'], ['jaali|jali', 'Jaali'], ['wall ?papers?', 'Wallpaper']],
    clad: [['stone veneer', 'Stone veneer'], ['pu', 'PU stone'], ['clay', 'Clay'], ['outside|front|elevation|cladmestro', 'Exterior'], ['mineral|elize', 'Mineral stone sheets']],
    floor: [['engineered', 'Engineered wood'], ['vinyl|luxury|lvt|spc|pvc', 'Vinyl'], ['laminated?|wooden|wood', 'Wooden (laminate)']],
    cork: [['cork', 'Cork'], ['mosaics?', 'Mosaic'], ['profiles?|trims?', 'Profiles'], ['corners?|beadings?', 'Corners and mouldings']],
    hard: [['fevicol', 'Fevicol'], ['fixit', 'Dr. Fixit'], ['waterproofing', 'Waterproofing'], ['roff', 'Roff'], ['adhesives?|glue', 'Adhesive'], ['edgeband', 'Edge band'], ['silicone', 'Silicone'], ['door handles?', 'Door handles'], ['handles?', 'Handles'], ['knobs?', 'Knobs'], ['door locks?', 'Door locks'], ['locks?', 'Locks'], ['hinges', 'Hinges'], ['closers?', 'Door closers'], ['stoppers?', 'Door stoppers'], ['tower bolts?', 'Tower bolts'], ['channels?|slides?', 'Channels'], ['screws?', 'Screws'], ['nails?', 'Nails'], ['castors?', 'Castors'], ['brackets?', 'Brackets']]
  };
  /* words that only name the product; everything else said about it stays on the line */
  var NAMING = {
    ply: 'ply plywood plies sheet grade wood board', board: 'board sheet pre lam prelam prelaminated laminate laminated', lam: 'laminate sunmica sun mica formica sheet thermolam finish door skin',
    ven: 'veneer wood wooden door', door: 'door main front entrance room wood wooden with in finish finished chaukhat choukhat', louv: 'louver fluted panel soffit ceiling outside wood wooden',
    wall: 'highlighter wall panel decorative designer jaali jali sheet molding moulding paper', clad: 'cladding wall panel sheet front elevation outside', floor: 'flooring floor tile plank wooden wood laminate laminated luxury',
    solid: 'solid surface top counter korean table acrylic', cork: 'cork sheet mosaic tile profile trim corner', hard: 'hardware fitting adhesive glue dr doctor fixit slide'
  };
  Object.keys(NAMING).forEach(function (k) { NAMING[k] = set(NAMING[k]); });
  function said(phrase, it) {
    var have = line(it).toLowerCase().replace(/[^a-z0-9]/g, '');
    return phrase.replace(/[^a-z ]/g, ' ').split(' ').filter(function (w) {
      var one = w.replace(/s$/, '');
      return w.length > 1 && !(w in NAMING[it.cat]) && !(one in NAMING[it.cat]) && have.indexOf(one.length > 1 ? one : w) < 0;
    }).map(function (w) { return /^(ss|sh|sr|spc|lvt|cnc|mdf|pvc|wpc|hdf)$/.test(w) ? w.toUpperCase() : w; }).join(' ');
  }
  var NAMES = { ply: 'Plywood', board: 'Boards', lam: 'Laminates', ven: 'Veneers', door: 'Doors', louv: 'Louvers', wall: 'Wall highlighters', clad: 'Wall cladding', floor: 'Flooring', solid: 'Solid surface', cork: 'Cork, mosaic and trims', hard: 'Hardware' };
  var SHEETS = { ply: 1, board: 1, lam: 1, ven: 1 }, CODED = { lam: 1, ven: 1, louv: 1, floor: 1, wall: 1, '': 1 };

  var BRANDS = [['century(?: ?ply)?|centuryply', 'CenturyPly'], ['green ?panel', 'Greenpanel'], ['vanm', 'VANM'], ['saburi', 'Saburi'], ['atoot', 'Atoot'], ['eltee', 'Eltee'], ['starlyn', 'Starlyn'], ['indowud', 'Indowud'], ['greenlam', 'Greenlam'], ['merino', 'Merino'], ['aica', 'AICA'], ['saket', 'Saket'], ['abhiyan', 'Abhiyan'], ['delta', 'Delta'], ['kiyalam', 'Kiyalam'], ['amulya', 'Amulya'], ['timex', 'Timex'], ['nocte', 'Nocte'], ['heritage', 'Heritage'], ['tessura', 'Tessura'], ['vivanta', 'Vivanta'], ['hettich', 'Hettich'], ['hafele', 'Hafele'], ['ebco', 'Ebco'], ['godrej', 'Godrej'], ['dorset', 'Dorset']];
  var GRADES = [['marine|710|is 710', 'Marine'], ['bwp', 'BWP'], ['bwr', 'BWR'], ['mr', 'MR'], ['waterproof|water proof|water resistant', 'Waterproof'], ['commercial', 'Commercial']];
  var FINISHES = [['high gloss|hi gloss', 'high gloss'], ['gloss', 'gloss'], ['matt', 'matt'], ['suede', 'suede'], ['satin', 'satin'], ['texture', 'textured'], ['wood grain|wooden finish|wood finish|wooden look', 'wood grain'], ['stone finish|stone look|concrete', 'stone look'], ['marble', 'marble look'], ['leather', 'leather look'], ['cane', 'cane look'], ['plain|solid colou?r', 'plain colour']];
  var COLOURS = 'off white|white|black|dark grey|light grey|grey|beige|cream|ivory|dark brown|light brown|brown|navy|blue|green|maroon|red|pink|peach|yellow|orange|purple|rose gold|golden|gold|silver|copper|walnut|teak|oak|wenge|maple';
  var ROOMS = [['main door|main gate|entrance', 'main entrance'], ['(?:modular )?kitchen shutters?', 'kitchen shutters'], ['wardrobe shutters?', 'wardrobe shutters'], ['(?:modular )?kitchens?(?: cabinets?)?', 'kitchen'], ['sink(?: unit)?', 'sink unit'], ['(?:bathroom )?vanity', 'bathroom vanity'], ['bathroom', 'bathroom'], ['wardrobe', 'wardrobe'], ['bed ?back(?: ?side)?|bed (?:piche|pichhe|peeche)|(?:behind|back ?side) (?:of )?(?:the )?bed|headboard', 'bed back wall'], ['bed ?rooms?', 'bedroom'], ['beds?', 'bed'], ['(?:living|drawing) ?(?:room)?|hall', 'living room'], ['dining(?: room)?', 'dining room'], ['kids?(?: room)?', 'kids room'], ['pooja(?: room)?|mandir', 'pooja room'], ['behind (?:the )?tv(?: unit)?|tv(?: unit)? (?:piche|pichhe|peeche|back ?side|back|wall)', 'TV wall'], ['tv(?: unit)?', 'TV unit'], ['false ceiling|ceiling', 'ceiling'], ['offices?', 'office'], ['reception', 'reception'], ['(?:for|my|our|new) (?:(?:my|our|the|new|a) )*shop|shop ke-liye', 'shop'], ['hotel', 'hotel'], ['restaurant|cafe', 'restaurant'], ['stairs?|staircase', 'stairs'], ['tables?|desk', 'table'], ['shoe rack', 'shoe rack'], ['partition', 'partition'], ['shutters?', 'shutters'], ['cabinets?', 'cabinets'], ['outside', 'outside'], ['furniture', 'furniture'], ['wall', 'wall']];
  var TOWNS = 'Matigara|Bagdogra|Pradhan Nagar|Hakimpara|Champasari|Salugara|Sukna|Shivmandir|Shiv Mandir|Bhaktinagar|Deshbandhu Para|Deshbandhupara|Subhash Pally|Punjabi Para|Dagapur|Khaprail|Naxalbari|Phansidewa|Fulbari|Eastern Bypass|Jalpaiguri|Darjeeling|Kurseong|Kalimpong|Mirik|Gangtok|Sikkim|Namchi|Rangpo|Singtam|Cooch Behar|Coochbehar|Alipurduar|Malbazar|Mal Bazar|Mainaguri|Maynaguri|Dhupguri|Falakata|Islampur|Raiganj|Kishanganj|Malda|Balurghat|Assam|Bhutan|Phuentsholing';

  function pick(list, s) { for (var i = 0; i < list.length; i++) if (has(s, list[i][0])) return list[i][1]; return ''; }

  /* ---------- 3. Details of one item ---------- */

  var N = '(\\d+(?:\\.\\d+)?)', U = '(?: (ft|inch|mm|cm))?(?: (\\d+) inch)?';
  var SIZE = N + U + ' x ' + N + U + '(?: x ' + N + '(?: (ft|inch|mm|cm))?)?';
  var PLY_MM = { 3: 1, 4: 1, 6: 1, 8: 1, 9: 1, 12: 1, 15: 1, 16: 1, 18: 1, 19: 1, 25: 1 };
  var NOTCODE = 'for|and|the|of|to|in|no|is|x|with|from|need|want|only|approx|total|ke-liye|sheet|pcs|mm|ft|box|set|kg|sq';

  function sizeText(a, b, ua, ub, ia, ib, cat) {
    if (ia || ib) return a + ' ft' + (ia ? ' ' + ia + ' in' : '') + ' x ' + b + ' ' + (ub || 'ft') + (ib ? ' ' + ib + ' in' : '');
    var hi = Math.max(+a, +b), unit = ub || ua || (hi > 300 ? 'mm' : hi <= 12 ? 'ft' : cat === 'door' ? 'inch' : hi <= 60 ? 'ft' : 'inch');
    return a + ' x ' + b + ' ' + unit;
  }

  /* reads the details out of a piece of text into o; gives back the words it did not use */
  function details(s, cat, o) {
    function take(pattern, fn) { var h = s.match(rx(pattern)); if (h && fn(h) !== false) { s = s.replace(h[0], ' #'); return true; } return false; }

    take('(?:design |shade )?(?:code|design|shade)(?: no| number| is)* ((?:(?!(?:' + NOTCODE + ') )[a-z]{1,5} )?\\d{2,6}(?: (?!(?:' + NOTCODE + ')(?: |$))[a-z]{1,2}(?= |$))?)', function (h) { o.code = h[1].toUpperCase(); });
    take(SIZE, function (h) {
      var a = h[1], ua = h[2], ia = h[3], b = h[4], ub = h[5], ib = h[6], c = h[7], uc = h[8];
      if (ua === 'mm' && +a <= 50 && !ub) {                       /* "18 mm x 10", "18 mm x 8 x 4" */
        o.thick = a + ' mm';
        if (c) o.size = sizeText(b, c, uc, uc, '', '', cat); else o.qty = b;
        return;
      }
      o.size = sizeText(a, b, ua, ub, ia, ib, cat);
      if (!c) return;
      if (uc === 'mm' || (!uc && (cat === 'ply' || cat === 'board') && PLY_MM[c])) o.thick = c + ' mm';
      else if (!uc && SHEETS[cat]) o.qty = c;
      else o.size = a + ' x ' + b + ' x ' + c + (uc || ub || ua ? ' ' + (uc || ub || ua) : '');
    });
    take(N + ' mm', function (h) { o.thick = o.thick || h[1] + ' mm'; });
    take('(1/4|1/2|3/4|5/8|3/8) inch', function (h) { o.thick = o.thick || h[1] + ' inch'; });
    take('(\\d+) to (\\d+)(?: (' + UNIT + '))?', function (h) { o.qty = o.qty || h[1] + ' to ' + h[2]; o.unit = h[3] || ''; });
    take(N + ' (' + UNIT + ')', function (h) { if (o.qty) return false; o.qty = h[1]; o.unit = h[2]; });
    take('(?:qty|quantity|total) (\\d+)', function (h) { o.qty = o.qty || h[1]; });
    take(N + ' inch', function (h) { if (cat === 'ply' || cat === 'board') o.thick = o.thick || h[1] + ' inch'; else o.size = o.size || h[1] + ' inch'; });
    take(N + ' ft', function (h) { o.size = o.size || h[1] + ' ft'; });
    if (cat === 'ply' || !cat) take('(?:' + GRADEWORD + ')(?: grade)?', function (h) { o.grade = o.grade || pick(GRADES, h[0]); });
    BRANDS.forEach(function (b) { take(b[0], function () { o.brand = o.brand || b[1]; }); });
    FINISHES.forEach(function (f) { take('(?:' + f[0] + ')(?: finish)?', function () { o.finish = o.finish || f[1]; }); });
    take('(?:(?:colou?r|shade)(?: is)? )?(' + COLOURS + ')(?: colou?r| shade)?', function (h) { o.colour = o.colour || h[1]; });

    /* bare numbers: a long one is a design code, a short one a quantity */
    var bare = s.match(/ (?:[a-z]{1,4} )?\d+(?= |$)/g) || [];
    bare.forEach(function (b, k) {
      var n = b.match(/\d+/)[0], lead = b.trim().split(' ').length > 1 ? b.trim().split(' ')[0] : '';
      if (rx(NOTCODE).test(lead)) lead = '';
      var code = cat in CODED && !o.code && (n.length >= 4 || (n.length === 3 && cat && (o.qty || (lead && lead.length < 3))));
      if (code) { o.code = (lead && lead.length < 5 && !(lead in PLAIN) ? lead.toUpperCase() + ' ' : '') + n; s = s.replace(b, ' #'); return; }
      if (n.length > 3) return;
      if ((cat === 'ply' || cat === 'board') && !o.thick && PLY_MM[n] && (o.qty || bare.length > k + 1)) o.thick = n + ' mm';
      else if (!o.qty) o.qty = n;
      else return;
      s = s.replace(new RegExp(b + '(?= |$)'), b.replace(/\d+$/, '#'));
    });
    return s.replace(/ (\d+)(?= |$)/g, ' =$1');
  }

  /* which room or piece of furniture it is for */
  function rooms(s) {
    var out = [];
    ROOMS.forEach(function (p) {
      var h;
      while ((h = s.match(rx('(?:(\\d+) )?(?:' + p[0] + ')')))) {
        var ofSize = h[1] && / x$/.test(s.slice(0, h.index));                 /* "12 x 14 bedroom" is one room */
        var name = +h[1] > 1 && !ofSize ? h[1] + ' ' + p[1].replace(/([^s])$/, '$1s') : p[1];
        if (out.indexOf(name) < 0) out.push(name);
        s = s.replace(h[0], (ofSize ? ' ' + h[1] : '') + ' #');
      }
    });
    if (out.length > 1) out = out.filter(function (w) { return !/^(wall|furniture|shutters|cabinets)$/.test(w); });
    return { list: out, rest: s };
  }

  function blank(cat) { return { cat: cat, type: '', said: '', grade: '', brand: '', thick: '', size: '', qty: '', unit: '', code: '', finish: '', colour: '', where: '', note: '' }; }
  function merge(a, b) { for (var k in b) if (k !== 'cat' && b[k] && !a[k]) a[k] = b[k]; return a; }
  function clash(a, b) { return ['thick', 'size', 'qty', 'grade', 'code'].some(function (k) { return a[k] && b[k] && a[k] !== b[k]; }) || !!(a.qty && b.qty && (a.thick || b.thick || a.code || b.code)); }
  function filled(o) { return Object.keys(o).some(function (k) { return k !== 'cat' && o[k]; }); }
  /* the same product with other details: "ply 18 mm 10, 12 mm 5" */
  function twin(of, extra, list) {
    var t = blank(of.cat), mixed = (list || []).some(function (i) { return i.cat === of.cat && i.grade !== of.grade; });
    ['type', 'grade', 'brand', 'where'].forEach(function (k) { t[k] = of[k]; }); if (extra.grade || mixed) t.grade = '';
    return merge(t, extra);
  }

  function unitFor(cat, qty, unit) {
    var one = String(qty) === '1';
    unit = String(unit || '').replace(/^kgs?$|^kilos?$/, 'kg').replace(/^(litres?|liters?|ltrs?)$/, 'litre').replace(/^pkts?$/, 'packet').replace(/^boxes$/, 'box').replace(/^(sheet|packet|roll|set|pair|bag|litre|door)s$/, '$1');
    if (!unit) unit = SHEETS[cat] ? 'sheet' : cat === 'door' ? 'door' : 'pcs';
    if (cat === 'door' && (unit === 'pcs' || unit === 'pc')) unit = 'door';
    if (/^(kg|sq ft|sq mtr|rft)$/.test(unit)) return unit;
    if (unit === 'pcs' || unit === 'pc') return one ? 'pc' : 'pcs';
    return one ? unit : unit === 'box' ? 'boxes' : unit + 's';
  }

  /* ---------- 4. Questions ---------- */

  var ASKING = 'what|whats|which|how|howmuch|when|where|who|why|kab|kahan|kya|do you|can you|can i|could you|is there|are there|is it|are you|will you|does|available|milega|milegi|milenge|pabo|ache|possible';
  /* questions the website already answers; the answers are in order/index.html */
  var FAQ = [
    ['mdf-hdhmr', function (s) { return has(s, 'mdf') && has(s, 'hdhmr'); }],
    ['ply-board', function (s) { return has(s, 'ply|plywood') && has(s, 'mdf|hdhmr|boards?'); }],
    ['pu-stone', function (s) { return has(s, 'pu') && has(s, 'stone'); }],
    ['stone-real', function (s) { return has(s, 'stone veneer') && has(s, 'real|print|original'); }],
    ['recon', function (s) { return has(s, 'recon') && has(s, 'natural|what|whats|meaning'); }],
    ['polish', function (s) { return has(s, 'veneer') && has(s, 'polish|polishing'); }],
    ['sunmica', function (s) { return has(s, 'sun ?mica') && has(s, 'laminate'); }],
    ['lam-size', function (s) { return has(s, 'laminate|sun ?mica|mica') && has(s, 'size'); }],
    ['floor-bath', function (s) { return has(s, 'floor(?:ing)?') && has(s, 'bathroom|water|waterproof'); }],
    ['korean', function (s) { return has(s, 'korean') || (has(s, 'corian|solid surfaces?') && has(s, 'clean|scratch|scratches|same')); }],
    ['cork-sound', function (s) { return has(s, 'cork') && has(s, 'sound|soundproof|noise'); }],
    ['louver-out', function (s) { return has(s, 'louvers?') && has(s, 'outside|rain|sun'); }],
    ['isi', function (s) { return has(s, 'isi|is mark|original|duplicate|fake') && has(s, 'ply|plywood|mark'); }],
    ['wardrobe-mm', function (s) { return has(s, 'thickness|mm|thick') && has(s, 'wardrobe') && has(s, 'which|what|best|howmuch|how'); }]
  ];

  /* f: items found, place, any (something was understood), left (words not understood) */
  function questions(s, raw, f) {
    var asks = [], q = /\?/.test(raw) || has(s, ASKING) || /^ (?:is|are|can|does|should) /.test(s), kind = f.items[0], detailed = f.items.some(function (i) { return i.qty || i.code || i.size; }), m;
    function add(k) { if (asks.indexOf(k) < 0) asks.push(k); }

    if (has(s, 'robot|bot|chatbot|real person') || (q && has(s, 'ai|automatic|human'))) return ['bot'];
    if (has(s, 'talk to|speak to|speak with|talk with|call me|call back|phone number|contact number|mobile number|your number|(?:owner|malik|manager) (?:number|contact|phone)|(?:number|contact) of (?:the )?owner|baat karni|baat karna|baat karo|customer care|complaint')) return ['human'];
    if (has(s, 'photo') && has(s, "(?:i|we|i'll|main|ill|will|can i|let me|am|raha|rahi) (?:\\w+ ){0,2}(?:send|sending|share|sharing|bhej)|photo bhej (?:raha|rahi|dunga|dungi|du|deta|deti)|(?:send|sending|share) you")) return ['photo'];
    if (has(s, 'catalogue|shade cards?|designs? dikhao|pdf|show (?:me )?(?:the |some )?designs?') || (has(s, 'photo') && has(s, 'bhejo|bhej do|bhejiye|dikhao|dikhaiye|show|see|share some|send(?: me)?(?: \\w+)? photo'))) return ['books'];
    if (has(s, 'photo')) return ['photo'];

    if (has(s, 'minimum order|min order|moq|my site|site visit|visit my|measurements?|measure')) return ['team'];
    if (has(s, 'samples?') && has(s, 'send|bhej\\S*|courier|deliver')) return ['team'];
    if (has(s, 'pay|payment|cash') && has(s, 'after|later|baad|on delivery|delivery (?:pe|par|time)')) return ['pay'];
    if ((q || has(s, 'difference|vs|better|best|suggest|recommend')) && !detailed && !has(s, 'price|rate|quotation|quote')) {
      for (var i = 0; i < FAQ.length; i++) if (FAQ[i][1](s)) return ['faq:' + FAQ[i][0]];
      m = ['mr', 'bwr', 'bwp', 'marine'].filter(function (g) { return has(s, g); });
      if (m.length > 1 || (m.length && has(s, 'what|whats|meaning|matlab'))) return ['ply:grades'];
    }
    if (has(s, 'brands?|company|companies') && (q || has(s, 'best'))) return ['brands'];
    if (kind && !detailed && !has(s, 'price|rate') && has(s, 'which|best|suggest|recommend|better|sahi|what (?:kind|type) of|what ply|what door') && /^(ply|door|floor|lam|board)$/.test(kind.cat)) return [kind.cat + ':' + (kind.where || 'any')];
    if (has(s, 'howmuch|how many') && has(s, 'sheets?|pcs|lagega|lagenge|required|need') && kind && / x .* ft$/.test(kind.size)) return [/^(lam|ven)$/.test(kind.cat) && !/wardrobe|kitchen|bed$|bed |table|furniture|door|cabinet|shutter|unit|rack|desk/.test(kind.where) ? 'count' : 'team'];

    if (has(s, 'bulk|wholesale|dealer|dealers|dealership|distributor|trade price')) return ['bulk'];
    if (has(s, 'price|rate|quotation|quote|estimate|how much') || / howmuch(?! (?:ft|mm|inch|din|sheets?|pcs|time|baje) )/.test(s)) add('price');
    if (has(s.replace(/ soft close(?= )/g, ''), 'opens?|closes?|closed|timings?|hours|khula|holiday|sunday') && !has(s, 'open grain')) add('hours');
    if (!f.place && ((has(s, 'kahan|where') && has(s, 'shop|showroom|you|office|located|situated|address')) || has(s, 'your (?:address|location)|shop (?:address|location)|address of|directions?|google map|map|how to reach|landmark|kahan') || /^ (?:address|location)(?: \|)? $/.test(s))) add('find');
    if (has(s, 'deliver|delivery|delivered|transport|courier|shipping') && (q || (!f.place && !kind))) add('deliver');
    if (has(s, 'pay|payment|payments|upi|gpay|google pay|phonepe|phone pay|paytm|card|cash|emi|credit|udhaar|udhar|advance|qr|cod') || (has(s, 'rupees|paisa|paise|taka') && has(s, 'how'))) add('pay');
    if (asks.length) return asks;
    if (has(s, 'visit|samples?|come to|dekhne|appointment|aana|aa sakta|aa sakte')) return ['visit'];
    if (has(s, 'gst|invoice|bill')) return ['bill'];
    if (has(s, 'custom|customi[sz]ed?|made to order|own design|my design')) return ['custom'];
    if (has(s, 'how') && has(s, 'order|buy|work|works|use')) return ['order'];
    if (!kind && !q && has(s, 'bhk|full (?:home|house|interior|flat)|whole (?:house|home)|new (?:house|home|flat|office|shop|hotel)|interiors?|project|renovation')) return ['project'];
    if (q && kind && !detailed) return [f.left ? 'team' : 'stock'];
    if (q && !kind && !f.any) return ['team'];
    if (!kind && !f.any) {
      if (has(s, 'hello|namaste|good (?:morning|afternoon|evening)')) return ['hi'];
      if (has(s, 'thanks|ok|okay|great|nice')) return ['thanks'];
    }
    return asks;
  }

  /* ---------- 5. The whole message ---------- */

  function findItems(seg) {
    var hits = [], s = seg;
    KINDS.forEach(function (k) {
      var re = rx(k[1]), h;
      while ((h = s.match(re))) {
        hits.push({ cat: k[0], at: h.index, end: h.index + h[0].length, words: h[0] });
        s = s.slice(0, h.index) + ' ' + new Array(h[0].length).join('~') + s.slice(h.index + h[0].length);
      }
    });
    return { hits: hits.sort(function (a, b) { return a.at - b.at; }), rest: s };
  }

  function sized(f) { var o = blank(''); details(sweep(f), '', o); return !!(o.thick || o.size); }
  function caps(t) { return t.replace(/(^|\s)([a-z])/g, function (x, a, b) { return a + b.toUpperCase(); }); }

  function placeFrom(raw) {
    var m = raw.match(/\b(?:deliver(?:y|ed)?|send|site|bhej\w*|address)\b(?:\s+(?:it|them|this|is|address))*\s*(?:to|at|in|near|:|-)\s+(?!me\b|my\b|us\b|our\b|the shop\b|your\b|this\b|what|which|when|how|home\b|night|morning|evening|sunday|\d+\s*(?:day|hour|week|month|din))([^.;\n?!]{2,70})/i);
    var town = raw.match(new RegExp('(?:^|[^a-z])(' + TOWNS + (m ? '|Siliguri' : '') + ')(?![a-z])', 'i')), p = '';
    if (m) {
      m[1].replace(/\s+(?:and|aur)\s+(?:my|name|i)\b.*$|\s*\b(?:please|pls|plz|today|tomorrow|urgent(?:ly)?|asap|possible|available|by \w+day)\b.*$/i, '').split(',').some(function (part) {
        var f = flat(part);
        if (findItems(f).hits.length || sized(f)) return true;
        if (part.trim()) p += (p ? ', ' : '') + part.trim();
        return false;
      });
    }
    return caps((p || (town ? town[1] : '')).trim());
  }

  var NAME = /\b(?:my name is|name is|name\s*[:=-]|mera naam|mera nam|amar naam|amar nam)\s+([\p{L}][\p{L}.' ]{1,40}?)(?=\s+(?:hai|h|here|and|from)\b|[,;\n!?]|\.(?:\s|$)|$)|(?:मेरा नाम|আমার নাম)\s+([\p{L}\p{M} ]{2,40}?)(?=\s+है|[,.;\n!?।]|$)/iu;
  var WHEN = '(day after tomorrow|urgent|asap|today|aaj|tomorrow|kal|parso|this week|next week|this month|next month|(?:by|on|before) (?:monday|tuesday|wednesday|thursday|friday|saturday))';

  function read(text) {
    var raw = String(text || '').trim();
    var out = { items: [], place: '', pickup: false, name: '', when: '', asks: [], question: '', words: '', patch: null, offer: null, unknown: false };
    if (!raw) return out;
    var nm = raw.match(NAME), rawBody = nm ? raw.replace(nm[0], ' ') : raw;
    if (nm) out.name = caps((nm[1] || nm[2]).trim());
    out.place = placeFrom(rawBody);
    var s = flat(rawBody), left = '', waiting = [], items = out.items;
    if (has(s, 'pick ?up|collect|khud (?:le|aa|aake)\\S*')) out.pickup = true;
    var when = s.match(rx(WHEN));
    if (when) out.when = { aaj: 'today', kal: 'tomorrow', parso: 'day after tomorrow', asap: 'urgent' }[when[1]] || when[1].replace(/ (\w)(\w+day)$/, function (x, a, b) { return ' ' + a.toUpperCase() + b; });

    var body = s;
    if (out.place) { var fp = flat(out.place); body = body.replace(fp, ' ').replace(fp.replace(/ , /g, ' '), ' '); }
    body = sweep(' ' + body + ' ').replace(rx(WHEN, 'g'), ' ').replace(/ {2,}/g, ' ');

    function unread(t) { t.split(' ').forEach(function (w) { if (/^=/.test(w)) { left += ' ' + w.slice(1); return; } if (w === 'money' || w === 'bhk' || ((w.length > 2 || /^(sh|sr|ss|pu)$/.test(w)) && !/^[#*~\d.,/|-]+$/.test(w) && !(w in PLAIN))) left += ' ' + w; }); }

    body.split(' | ').forEach(function (sentence) {
      (' ' + sentence + ' ').split(/ , | and /).forEach(function (seg) {
        seg = ' ' + seg.trim() + ' ';
        if (seg === '  ') return;
        var f = findItems(seg), hits = f.hits, last = items[items.length - 1];

        if (!hits.length) {                                     /* only details: "18 mm", "for the kitchen" */
          var extra = blank(''), r = rooms(seg);
          unread(details(r.rest, last ? last.cat : '', extra));
          extra.where = r.list.join(' and ');
          var g = seg.match(rx('(?:' + GRADEWORD + ')')), grade = g ? pick(GRADES, g[0]) : '';
          if (grade && (!last || last.cat !== 'ply') && !waiting.length && (grade !== 'MR' || extra.thick || extra.qty || / grade /.test(seg))) { extra.grade = grade; items.push(merge(blank('ply'), extra)); return; }
          if (extra.grade === 'MR' && !extra.thick && !extra.qty) extra.grade = '';
          if (!filled(extra)) return;
          if (last && !waiting.length) {
            if (clash(last, extra)) items.push(twin(last, extra, items));
            else { ['where', 'colour', 'finish'].forEach(function (k) { if (extra[k] && last[k] && last[k] !== extra[k]) last[k] += ' and ' + extra[k]; }); merge(last, extra); }
            return;
          }
          var w = waiting[waiting.length - 1];
          if (w && !clash(w, extra)) merge(w, extra); else waiting.push(extra);
          return;
        }

        /* "door with veneer", "HDHMR both side laminate": a face on it, not a line of its own */
        hits = hits.filter(function (h, i) {
          var p = hits[i - 1], sides = / (both|two|2|one|1) sides?(?= )/;
          if (!p || !/^(door|board|ply)$/.test(p.cat) || !/^(ven|lam)$/.test(h.cat)) return true;
          var gap = f.rest.slice(p.end, h.at) + ' ', near = gap.match(sides) || f.rest.slice(h.end).split(/\d/)[0].match(sides);
          if (!near && !/ with \D*$/.test(gap)) return true;
          p.face = 'with ' + (h.cat === 'ven' ? 'veneer' : 'laminate') + (near ? /one|1/.test(near[1]) ? ' one side' : ' both sides' : '');
          if (near) f.rest = f.rest.replace(near[0], ' ' + new Array(near[0].length).join('~'));
          return false;
        });
        var before = /\d/.test(f.rest.slice(0, hits[0].at)), rest = f.rest;
        hits.forEach(function (h, i) {
          var it = blank(h.cat), next = hits[i + 1], from = 0, to = seg.length;
          if (hits.length > 1 && before) { from = i ? hits[i - 1].end : 0; to = next ? h.at : seg.length; }
          else if (hits.length > 1) { from = i ? h.at : 0; to = next ? next.at : seg.length; }
          var span = rest.slice(from, to).replace(/~+/g, ' * ').replace(/ +/g, ' ');
          if (before && next && (h.cat === 'ply' || h.cat === 'board') && !/ mm /.test(span)) {
            var gap = rest.slice(h.end, next.at).match(/^ (\d+(?:\.\d+)?) mm(?= )/);         /* "10 sheet ply 18mm 5 sheet laminate": the 18 mm is the ply's */
            if (gap) { it.thick = gap[1] + ' mm'; rest = rest.slice(0, h.end) + ' ' + new Array(gap[0].length).join('~') + rest.slice(h.end + gap[0].length); }
          }
          it.type = pick(TYPES[h.cat] || [], h.words);
          var own = blank(h.cat);
          details(h.words.replace(/\d+/g, function (n) { return n === '710' ? n : ''; }) + ' ', h.cat, own);
          if (h.cat === 'ply') it.grade = own.grade;
          it.brand = own.brand;
          if (h.cat === 'lam') it.finish = own.finish;

          var r = rooms(' ' + span.trim() + ' '), inside = { list: [] };
          if (h.cat === 'door') inside = rooms(h.words.replace(/ (?:main|front)(?= )/, ' entrance') + ' ');
          else if (h.cat === 'solid') inside = rooms(h.words + ' ');
          else if ((h.cat === 'lam' || h.cat === 'ven') && /^ doors? /.test(h.words)) inside = { list: ['doors'] };
          it.where = (inside.list.length ? inside : r).list.join(' and ');
          if (h.cat === 'louv' && !it.where) it.where = / ceiling /.test(h.words) ? 'ceiling' : / outside /.test(h.words) ? 'outside' : '';
          it.said = [said(h.words, it), h.face].filter(Boolean).join(' ');
          var unused = details(r.rest, h.cat, it);
          if (!it.type && !/^(hard|cork|solid|board)$/.test(h.cat)) {
            (TYPES[h.cat] || []).some(function (t) { if (!has(unused, t[0])) return false; it.type = t[1]; unused = unused.replace(rx(t[0]), ' #'); return true; });
          }
          unread(unused);
          waiting.forEach(function (w) { if (h.cat !== 'ply') w.grade = ''; if (clash(it, w)) items.push(twin(it, w)); else merge(it, w); });
          waiting = [];
          items.push(it);
        });
      });
    });

    /* the same thing said twice is one line, unless the details differ */
    items = out.items = items.reduce(function (list, it) {
      var p = list[list.length - 1];
      if (p && p.cat === it.cat && p.cat !== 'hard' && !['type', 'thick', 'size', 'qty', 'grade', 'code', 'colour', 'finish'].some(function (k) { return p[k] && it[k]; }) && !(it.type && filled(p) && !it.qty && p.type)) merge(p, it); else list.push(it);
      return list;
    }, []);
    if (has(s, 'each')) items.forEach(function (i) { if (!i.qty) { var o = items.filter(function (x) { return x.cat === i.cat && x.qty; })[0]; if (o) { i.qty = o.qty; i.unit = o.unit; } } });
    /* a room named before or after the whole list is meant for everything in it */
    var rs = items.map(function (i) { return i.where; }).filter(Boolean), same = rs.every(function (r) { return r === rs[0]; });
    if (items.length > 1 && rs.length && rs.length < items.length && same && !items.some(function (i) { return i.where && /^(door|solid)$/.test(i.cat); })) {
      var all = findItems(body), at = ROOMS.reduce(function (m, p) { var h = all.rest.match(rx(p[0])); return h && (m < 0 || h.index < m) ? h.index : m; }, -1);
      if (at < all.hits[0].at || at > all.hits[all.hits.length - 1].at) items.forEach(function (i) { if (i.cat !== 'door' || !/wardrobe|bed$|table|unit|rack|shutter|cabinet|furniture|wall|ceiling|stairs|partition/.test(rs[0])) i.where = i.where || rs[0]; });
    }
    items.forEach(function (i) { i.unit = i.qty ? unitFor(i.cat, i.qty, i.unit) : ''; });

    left = left.trim();
    var numbers = waiting.some(function (w) { return w.thick || w.size || w.qty || w.code || w.grade || w.colour || w.finish; });
    var any = !!(items.length || out.place || out.pickup || out.name || out.when || numbers);
    out.asks = questions(s, raw, { items: items, place: out.place, any: any, left: left });
    var a = out.asks[0] || '';
    /* "which ply is best?" is a question, not an order */
    if (items.length && /:|^(books|hours|find|human|bot|visit|brands|team|order)$/.test(a) && !items.some(function (i) { return i.qty || i.code || i.size; })) { out.offer = items[0]; items = out.items = []; }
    if (a === 'team' || (a === 'pay' && has(s, 'card|cash|emi|credit|udhaar|udhar|advance|cod|after|later|baad|on delivery'))) out.question = raw;
    if (/^(hours|find|visit)$/.test(a)) out.when = '';
    if (!items.length && waiting.length && !out.asks.length) {
      out.patch = waiting.reduce(merge, blank(''));
      if (left) out.patch = null; else out.asks = ['which'];
    }
    out.unknown = !out.asks.length && !(items.length || out.place || out.pickup || out.name || out.when);
    if (!out.question && (out.unknown || a === 'project' || (left && items.length))) {
      var odd = left.split(' '), rows = raw.split(/\n+/).filter(function (l) { var f = flat(l); return odd.some(function (w) { return w && has(f, w); }); });
      out.words = items.length && rows.length && /\n/.test(raw) ? rows.map(function (l) { return l.replace(/^\s*(?:\(?\d{1,2}[.)]|[-*•])\s*/, '').trim(); }).join('; ') : raw;
    }
    return out;
  }

  /* ---------- 6. Writing it out ---------- */

  function title(i) {
    var t = i.type;
    switch (i.cat) {
      case 'other': return i.note;
      case 'door': return t === 'Door frames' ? t : t ? t + ' doors' : 'Doors';
      case 'board': return !t ? 'Boards' : /MDF$|^HDF$/.test(t) ? t : t + ' board';
      case 'lam': return t ? t + ' laminates' : 'Laminates';
      case 'ven': return t ? t + ' veneers' : 'Veneers';
      case 'ply': return t ? t + ' plywood' : 'Plywood';
      case 'louv': return t ? t + ' louvers' : 'Louvers';
      case 'floor': return t ? t + ' flooring' : 'Flooring';
      case 'clad': return !t ? 'Wall cladding' : /^(Clay|Exterior)$/.test(t) ? t + ' cladding' : t;
      case 'wall': case 'cork': case 'hard': return t || NAMES[i.cat];
      default: return NAMES[i.cat] || '';
    }
  }

  function line(i) {
    var unit = i.unit || (i.qty ? unitFor(i.cat, i.qty, '') : '');
    return [title(i), i.said, i.brand, i.code && 'code ' + i.code, i.grade, i.thick, i.finish, i.colour, i.size,
      i.qty && i.qty + ' ' + (unit === 'doors' ? 'pcs' : unit === 'door' ? 'pc' : unit),
      i.where && 'for ' + i.where + (/^(in|out)side$/.test(i.where) ? ' use' : ''), i.cat !== 'other' && i.note].filter(Boolean).join(', ');
  }

  /* a size typed in its own box */
  function size(text, cat) {
    var o = blank(cat);
    details(flat(text), cat, o);
    return o.size || (o.qty && /^sq /.test(o.unit) ? o.qty + ' ' + o.unit : '');
  }

  /* the ready answer for a question like "ply:kitchen" or "faq:polish", from the page's own texts */
  var LIKE = { 'sink unit': 'bathroom', 'bathroom vanity': 'bathroom', 'kitchen shutters': 'kitchen', 'wardrobe shutters': 'wardrobe', bed: 'wardrobe', bedroom: 'wardrobe', furniture: 'wardrobe' };
  function guide(texts, ask) {
    var p = String(ask).split(':'), g = texts.guide, room = p[1];
    if (p[0] === 'faq') return texts.faq[room] || '';
    if (room === 'grades') return g['ply:any'];
    return g[p[0] + ':' + room] || (LIKE[room] && g[p[0] + ':' + LIKE[room]]) || g[p[0] + ':any'] || '';
  }

  /* sheets of 8 x 4 ft for a wall, with 10% extra for cutting (the shop's own rule) */
  function count(size) {
    var m = String(size || '').match(/^(\d+(?:\.\d+)?) x (\d+(?:\.\d+)?) ft$/);
    if (!m) return null;
    var area = Math.round(m[1] * m[2] * 10) / 10;
    return { area: area, sheets: Math.ceil(area * 1.1 / 32 - 1e-9) };
  }

  /* Monday to Saturday, 9 am to 9 pm in India, whatever the phone's own clock zone */
  function openNow(d) {
    var t = new Date(d.getTime() + 330 * 60000), h = t.getUTCHours();
    return t.getUTCDay() !== 0 && h >= 9 && h < 21;
  }

  function cut(t, n) { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).trim() + '…' : t; }

  function message(slip) {
    var out = (slip.items || []).slice(0, 25).map(function (i, n) { return (n + 1) + '. ' + cut(line(i), 220); }), tail = [];
    if (slip.pickup) tail.push("I'll collect it from the shop."); else if (slip.place) tail.push('Deliver to: ' + cut(slip.place, 90));
    if (slip.when) tail.push('Needed: ' + cut(slip.when, 40));
    if (slip.name) tail.push('Name: ' + cut(slip.name, 50));
    (slip.questions || []).slice(0, 5).forEach(function (q) { tail.push('My question: ' + cut(q, 200)); });
    (slip.words || []).slice(0, 5).forEach(function (w) { tail.push('In my words: ' + cut(w, 200)); });
    if (slip.photo) tail.push("I'll send a photo in this chat.");
    if (!out.length && !tail.length) return 'Hello SMG Ply & Decor 🙏 I need some help choosing materials.';
    var all = ['Hello SMG Ply & Decor 🙏' + (out.length ? ' Here is my order slip:' : ''), ''];
    if (out.length) all = all.concat(out, '');
    if (tail.length) all = all.concat(tail, '');
    if (out.length) all.push('Please tell me the price.'); else all.pop();
    return all.join('\n');
  }

  function link(t) { return 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(t); }

  return { read: read, line: line, title: title, blank: blank, merge: merge, unitFor: unitFor, size: size, guide: guide, count: count, openNow: openNow, message: message, link: link, NAMES: NAMES };
});
