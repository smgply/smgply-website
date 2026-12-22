/* Films: i = second the muted loop starts at, t = title, d = one line, c = chapters [second, label], s = has speech (sound kept), low = only a small original exists */
const FILMS={
401:{t:'Our panel displays',d:'Filmed on our showroom floor, December 2026.'},
13:{t:'Stone-finish laminates',d:'Laminates in slate, concrete and sandstone looks.'},
80:{t:'PU stone panels',d:'Rock faces and 3D blocks, moulded in light polyurethane.'},
235:{t:'Stone veneer sheets',d:'Full sheets of real stone veneer in our showroom.'},
282:{t:'Clay cladding sheets',d:'Four textures of thin clay cladding.'},
17:{i:8,t:'Backlit highlighters',d:'Leaf, sunburst and lattice cuts, lit from behind.'},
18:{t:'Bamboo and cane ply',d:'Woven bamboo and cane faces, 4 mm thick. Often picked for hotels and resorts.'},
29:{t:'Flexible louvers',d:'Watch the strip roll into a full cylinder. Made for columns and curved walls.'},
44:{t:'Stone and copper mosaic',d:'Long hexagons of grey stone and brushed copper, on 300 x 300 mm sheets.'},
54:{t:'Carved sunburst door',d:'Deep 3D carving on HDF/HDHMR, in copper, gun metal or gold finish.'},
121:{t:'Fan-carved metal finish',d:'Half-circle sunbursts in a champagne metal finish.'},
123:{t:'Mandala and leaf doors',d:'Carved designer doors in a champagne metal finish.'},
198:{t:'Day one on the stall',d:'Silk Lam, Sutton and Mosaic arches with the first day’s visitors.'},
200:{t:'The jury comes by',d:'Shri R.K. Jain, Jyotsna Jaiswal, Shri Manoj Bansal and Shri K.K. Roy.'},
201:{t:'Day three begins',d:'Through the gate and round the stall one last time.'},
202:{t:'Shade cards and samples',d:'Visitors going through charcoal sheets and shade cards.'},
204:{t:'Manoj Bansal, interior designer',d:'On using our collections in his projects.',s:1},
205:{t:'Aditi Goyal, interior designer',d:'Beside the mosaic arch, on choosing for her next projects.',s:1},
212:{i:3,t:'Bamboo charcoal louvers',d:'Deep wood tones for homes, offices and showrooms.'},
213:{i:2,t:'Meridian stripes and checks',d:'Tartan and stripe highlighters for wardrobes, cabinets and statement furniture.'},
214:{t:'Fluted charcoal louvers',d:'For walls, ceilings and furniture accents.'},
215:{t:'Indowud, the rice-husk board',d:'A wood-free board made with rice husk.',s:1,c:[[0,'Is it wood?'],[14,'In the hand'],[16,'Painting it'],[18,'Furniture'],[24,'Bending it']]},
218:{t:'Decorative cork sheets',d:'Herringbone, plain and dark cork, only 1 mm thick.'},
220:{t:'Louver and laminate, matched',d:'One shade across both, so the wall and the wardrobe agree.'},
223:{t:'A finished flat',d:'Living room, kitchen and wardrobes.'},
225:{t:'Solid surface, explained',d:'Seamless tops for kitchens, reception desks, offices, vanities and bars.',s:1,c:[[6,'What it is'],[14,'The shades'],[24,'Kitchens'],[28,'Reception desks'],[30,'Work counters'],[32,'Vanity tops'],[36,'The sample box']]},
226:{t:'Water on veneer',d:'A light spray gives an idea of the grain once it is polished.'},
230:{t:'Matte profiles',d:'Slim fluted strips that cover the joint between two panels.',c:[[4,'The sample case'],[6,'30, 60 and 90 mm'],[12,'Three patterns'],[14,'Over a joint'],[18,'Side by side']]},
233:{t:'Glass and metal mosaics',d:'White-gold hexagons, black mirror and bronze strips.'},
238:{t:'Stainless steel grills',d:'Laser-cut in gold, rose and silver, for doors, partitions and mandirs.'},
241:{t:'Walk in from Sevoke Road',d:'From the street to the panel wall in half a minute.',s:1,c:[[0,'The building'],[4,'Through the door'],[8,'Highlighters'],[10,'Laminates'],[12,'Louvers'],[14,'Designer ply'],[24,'The panel wall']]},
243:{t:'Pastel laminates',d:'Terracotta, navy, green, grey and beige, laid out one by one.'},
259:{t:'Highlighter and louver boards',d:'Printed fans, soft marble and flutes in matching shades.'},
264:{t:'A finished bedroom',d:'Panelled headboard, arched wardrobe shutters, study desk and dresser.'},
270:{t:'The laminate book, opened',d:'Pastels, textures and fluted finishes in one catalogue.'},
273:{i:6,t:'The highlighter wall',d:'Stone-finish and 3D panels, cane inlay and a backlit jaali on our display walls.'},
277:{t:'Cane-look laminates',d:'A cane weave you can see and feel, on an easy-care laminate.'},
278:{t:'Mineral stone sheets',d:'Thin, light, flexible sheets with a stone look.'},
283:{t:'The shop, in Hindi',d:'A walk along Sevoke Road, up to the showroom and in.',s:1,c:[[4,'What we keep'],[8,'Surfaces and wardrobes'],[22,'The building'],[24,'Going in'],[28,'Highlighters'],[30,'Laminates']]},
284:{t:'Thermo laminate and edge band',d:'Flexible sheets with edge band in the same shade, so corners look finished.'},
296:{t:'Metallic veneers',d:'A metallic sheen over real grain, for wall panels, cabinets and furniture.',s:1,c:[[0,'The veneer wall'],[8,'Close up'],[10,'Water spray'],[16,'By touch'],[24,'Where to use it']]},
297:{t:'Why veneer?',d:'What natural wood brings to a wall or a decorative panel.',s:1,c:[[0,'The question'],[6,'The sheets'],[10,'Warmth'],[14,'Walls and panels'],[22,'Every sheet differs'],[26,'Its charm']]},
298:{t:'Peeled from the rock',d:'A thin layer of raw stone lifted off the slab, then the finished sheet.'},
300:{t:'Stone under the flame',d:'The torch, the raw face, and the pale sheet it becomes.'}
};
const ROUTES=[['home','Home'],['laminates','Laminates'],['louvers','Louvers & panels'],['highlighters','Highlighters'],['veneers','Veneers'],['stone','Stone veneer'],['cladding','Stone finish & cladding'],['decor','Cork, mosaic & trims'],['doors','Doors & grills'],['boards','Plywood & boards'],['mdf','MDF, HDHMR & WPC'],['counters','Solid surfaces'],['flooring','Flooring'],['hardware','Hardware & adhesives'],['projects','Finished homes'],['conwoo','CONWOO 2025'],['catalogues','Catalogues'],['gallery','Gallery'],['about','About us'],['visit','Visit us']];
const MATERIALS=['laminates','louvers','highlighters','veneers','stone','cladding','decor','doors','boards','counters'];
/* sharp clip and reel used for each material on the homepage */
const FACE={laminates:['t-laminates-005',284],louvers:['h-louver',212],highlighters:['h-boards',259],veneers:['t-veneers-001',297],stone:['h-stone',298],cladding:['h-cladding',80],decor:['t-cork-003',218],doors:['h-door',121],boards:['t-plywood-005',18],counters:['h-solid',225]};
const CATALOGUES=`bp-rangrez|Rangrez|Brown Paper|L
bp-anantara|Anantara|Brown Paper|L
abhiyan-eminence|Eminence|Abhiyan Lam|L
kiyalam|Kiyalam laminates|Kiyalam|L
kiyalam-8x4|Kiyalam 8 x 4|Kiyalam|L
greenlam-satin|Satin|Greenlam|L
greenlam-textures|Textures|Greenlam|L
greenlam-hd-gloss|HD Gloss|Greenlam|L
greenlam-portfolio|Portfolio|Greenlam|L
abhiyan-seasons-3|Seasons 3|Abhiyan Lam|L
abhiyan-prime-design|Prime Design|Abhiyan Lam|L
abhiyan-classic-designer|Classic Designer|Abhiyan Lam|L
amulya-syncora|Syncora|Amulya Mica|L
amulya-imperial|Imperial|Amulya Mica|L
amulya-smart|Smart|Amulya Mica|L
amulya-c4|C4|Amulya Mica|L
amulya-cyano|Cyano|Amulya Mica|L
amulya-scratch-ex|Scratch-Ex|Amulya Mica|L
amulya-cladmestro|Cladmestro|Amulya Mica|L
amulya-pvc-scarlet|PVC Scarlet|Amulya Mica|L
amulya-new-way-0-8mm|New Way 0.8 mm|Amulya Mica|L
saket-1mm-2026|1 mm laminates 2026|Saket|L
saket-1mm-laminates|1 mm laminates|Saket|L
saket-0-8mm-laminates|0.8 mm laminates|Saket|L
saket-1mm-solid-colour|1 mm solid colours|Saket|L
delta-2026|Laminates 2026|Delta|L
century-liner|Liner|Century|L
euro-ess|ESS|Euro|L
euro-rizz|Rizz|Euro|L
euro-elespe-acrylics|Elespe acrylics|Euro|L
euro-elespe-thermolam|Elespe thermolam|Euro|L
timex-master|Master collection|Timex|V
timex-natural-veneers|Natural veneers|Timex|V
timex-designer-veneers|Designer veneers|Timex|V
timex-hybrid-veneers|Hybrid veneers|Timex|V
timex-embossed-veneers|Embossed veneers|Timex|V
timex-smoke-veneers|Smoke veneers|Timex|V
vanm-ply-brochure|VANM Ply|VANM|P
greenpanel-plywood|Plywood|Greenpanel|P
century-boards-brochure|Boards|Century|P
greenpanel-flooring|Flooring|Greenpanel|F`.split('\n').map(l=>{const[s,t,b,k]=l.split('|');return{s,t,b,k}});

/* one line per material for the homepage list */
const NOTE={laminates:'10,000+ shades and textures',louvers:'Charcoal, wood, fabric, flexible',highlighters:'Backlit, metal, 3D, made to order',veneers:'Natural, recon, dyed, metallic',stone:'Real stone in thin sheets',cladding:'PU stone, clay, exterior',decor:'Cork, mosaic, profiles, corners',doors:'Carved, flush, pine, PVC, hardwood',boards:'MR to Marine, MDF, HDHMR, WPC',counters:'Solid surface, fluted acrylic'};
/* brand logos, as on the live website */
const BR={centuryply:['br-centuryply.png','CenturyPly'],vanm:['br-vanm.png','VANM Ply'],greenpanel:['br-greenpanel.png','Greenpanel'],saburi:['br-saburi.png','Saburi Plywood'],atoot:['br-atoot.png','Atoot Ply'],eltee:['br-eltee.png','Eltee'],starlyn:['br-starlyn.png','Starlyn'],centurylam:['br-centurylam.png','Century Laminates'],greenlam:['br-greenlam.png','Greenlam'],merino:['br-merino.png','Merino Laminates'],aica:['br-aica.png','AICA'],saket:['br-saket.png','Saket'],abhiyan:['br-abhiyan.png','Abhiyan Lam'],euro:['br-euro.png','Euro Shiv Shakti'],delta:['br-delta.png','Delta Laminates'],amulya:['br-amulya.png','Amulya Mica'],kiyalam:['br-kiyalam.jpg','Kiyalam'],timex:['br-timex.jpg','Timex Veneer'],engineer:['br-engineer.png','Engineer Ply'],nocte:['br-nocte.jpg','Nocte Veneer'],indowud:['br-indowud.png','Indowud'],pidilite:['br-pidilite.png','Pidilite'],heritage:['br-heritage.jpg','Heritage Flooring'],tessura:['br-tessura.jpg','Tessura']};
/* lengths, shown on the CONWOO page only */
/* Finished sites by interior firms who tagged @smgply on Instagram (owner's list, 22 Dec 2026).
   To take one down when a firm asks: delete its line here, delete media/v/NNN.mp4 and media/p/NNN.jpg (or img/sites/NNN.jpg), then run gen.js.
   n: film number, p: photo number, by: key in FIRMS, ig: Instagram post, k: home or work, w: 1 for a wide film */
const FIRMS={
dw:['Designwale Interiors','designwale_interiors'],
bsd:['BSDVC and Alankrita Ghosh','bsd_vc'],
tdc:['The Design Castle X Jalark Consultancy','jalark.consultancy'],
tda:['The DesignAge','_thedesignage_'],
sw:['Swastik Interio','swastikinterio_slg'],
inch:['The Inches Story','the_inches_story'],
nest:['Studio Nest','studionest.siliguri'],
pa:['Pooja Alampuria Designs','poojaalampuriadesigns']};
const SITES=[
{n:501,k:'home',by:'dw',ig:'reel/C4D7KTVJJ6V',t:'Dining and living room',d:'A wood-panelled ceiling over the table, and an olive sofa behind a black arched screen.'},
{n:502,k:'home',by:'bsd',ig:'reel/DKbCiDGTR5M',w:1,t:'A family home in carved wood',d:'Solid wood furniture, lit wallpaper panels and a sea-green kitchen under an arch.'},
{n:503,k:'home',by:'dw',ig:'reel/C4S_AGXJHcU',t:'Bedroom in green and white',d:'Green upholstered bed with a matching window seat and white panelled walls.'},
{n:504,k:'home',by:'bsd',ig:'reel/Cxay_2rBaUK',t:'Sage kitchen under an arch',d:'Lit arch, sage shutters, black counters and marble-look floors.'},
{n:505,k:'home',by:'dw',ig:'reel/C4AiHqvpwaO',t:'Guest room with arches',d:'Arched wall moulding repeated on the wardrobe shutters.'},
{n:506,k:'home',by:'tdc',ig:'reel/ClQ5qf0IFoi',t:'Living, dining and mandir',d:'A lit peacock mandir behind a wooden jaali partition.'},
{n:507,k:'home',by:'bsd',ig:'reel/CvRYjt5rU5J',t:'Two-bedroom apartment',d:'Dark wood headboard wall, grey wardrobes and a stone-look TV wall.'},
{n:508,k:'home',by:'tdc',ig:'reel/CvRrlOiuj4V',t:'Bedroom in cherry red',d:'Quilted red headboard on a patterned wall with a lit border.'},
{n:509,k:'home',by:'tda',ig:'reel/ClnYhtkACNu',w:1,t:'A full flat, room by room',d:'Entrance, living room, mandir, kitchen and bedrooms.'},
{n:510,k:'home',by:'tdc',ig:'reel/Cd_P4F5BI93',t:'Wood kitchen under a timber roof',d:'Wood-grain base units with white wall cabinets.'},
{n:511,k:'home',by:'tda',ig:'reel/ClOvd2zoJpb',t:'Living room and wardrobe',d:'Dark green sofa, and a white sliding wardrobe framed in fluted wood.'},
{n:512,k:'home',by:'sw',ig:'reel/Cv97ujogl5p',t:'Living room with arched mirrors',d:'Dark arched mirrors, wood panelling and a lit floral panel.'},
{n:513,k:'home',by:'bsd',ig:'reel/DLEM91lzaQB',w:1,t:'Temple room on the stair landing',d:'A lit marble-look arch, once a storage corner.'},
{n:514,k:'home',by:'tda',ig:'reel/CvOkRmEgsIN',t:'Bedroom in grey and wood',d:'Glossy grey wall panels with fluted wood at the sides.'},
{p:515,k:'home',by:'inch',ig:'reel/ChMXhrngiFo',t:'Entrance door in veneer',d:'A sunburst inlay on dark veneer. Veneers from SMG.'},
{p:601,k:'home',by:'tdc',ig:'p/ClVqm8moHQP',t:'Living and dining hall',d:'Panelled ceiling, wall mouldings and a wooden jaali partition.'},
{p:602,k:'home',by:'tdc',ig:'p/ClVq-gOIx8R',t:'Peacock mandir',d:'Lit peacock back panel between dark wood jaali sides.'},
{p:603,k:'home',by:'tdc',ig:'p/ClVrUNTojLD',t:'TV wall with gold inlay',d:'Stone-look panels cut on the diagonal, with an open wooden shelf unit.'},
{p:604,k:'home',by:'bsd',ig:'p/CfW3-yZvZcP',t:'Bedroom in dark wood',d:'Tall wood headboard with thin gold lines and grey wardrobes.'},
{p:605,k:'home',by:'nest',ig:'p/C4A8YfDPC4b',t:'Arched mirror on a wood wall',d:'Warm wood panelling with small glass shelves.'},
{p:606,k:'home',by:'inch',ig:'p/CeiTIqtAe3P',t:'Bedroom TV wall',d:'Glossy dark strips with hidden light. Laminates from SMG.'},
{n:516,k:'work',by:'dw',ig:'reel/CrF6ScnpDQI',t:'Executive cabin',d:'Lit shelving, a dark ceiling and a long glossy desk.'},
{n:517,k:'work',by:'dw',ig:'reel/Cj0qtlzDidD',t:'Chartered accountant’s office',d:'Marble-look desk with lit shelves in a dark frame.'},
{n:518,k:'work',by:'tdc',ig:'reel/C2hytYiR1B3',t:'Restaurant',d:'Wooden ceiling battens, mirror squares and lit arches.'},
{n:519,k:'work',by:'dw',ig:'reel/CuQ-TWAp1EF',w:1,t:'Siyara fashion studio',d:'A designer’s boutique in blush and gold.'},
{p:607,k:'work',by:'nest',ig:'p/CWitPQlM9Jg',t:'Children’s clothing store',d:'Lit shelves, low racks and a warm wood-look floor.'},
{p:608,k:'work',by:'pa',ig:'p/CGT5R3HBtB3',t:'Office back wall',d:'Faux leather panels divided by lit cut-work strips.'}
];
SITES.forEach(s=>{if(s.n)FILMS[s.n]={t:s.t,d:s.d,by:s.by,ig:s.ig}});
const LEN={401:'0:22',198:'0:34',200:'0:40',201:'0:33',202:'0:33',203:'1:17',204:'0:47',205:'0:50'};
/* what is said, second by second: [second, words, 1 if it is our question] */
const SAID={204:[[0,'The products are very good and there are a lot of designs, new designs. I visited their showroom and I am using their products also.'],[9,'They have displayed a lot of new things. It is a nice display and they have done very well.'],[15,'Is there any particular product that you have liked?',1],[18,'I can’t name any single product, because there are a lot of products.'],[25,'Is there anything specific you want us to include?',1],[29,'The variety is very good. Our field is very vast. Every day there are new designs coming up, so they can add in future. For now, I think it’s a good collection.']],
205:[[0,'I am Aditi Goyal. I stay in Khalpara.'],[4,'How do you like our products and our design?',1],[6,'It’s very nice. I have come across many new designs and I am glad that I am here today.'],[13,'I came to know about so many new panelings and louver designs. I will be using it in my upcoming sites.'],[21,'Are you planning for renovating or designing anything for your home?',1],[27,'No, I am an interior designer. I really like these panels. I can use them directly on walls, which is a great advantage.'],[42,'Is there anything specific you want us to improve or offer?',1],[46,'No, no. I am really satisfied.']]};

/* words, tables, questions and reviews carried over from the live website */
const LIVE={"plywood":{"cards":[],"tables":[[["Grade","What it means","Best for"],["MR","Moisture-resistant interior grade (IS 303)","Wardrobes, beds, shelves and dry-area furniture"],["BWR","Boiling-water resistant (IS 303)","Kitchen cabinets, vanities and humid rooms"],["BWP","Boiling-water proof grade for wet areas (IS 303)","Sink units, bathroom cabinets and wet zones"],["Marine","Marine grade (IS 710), the most water-resistant plywood; edges still need sealing","Exteriors and heavy-duty, water-exposed use"],["Calibrated","Not a water grade: uniform thickness edge to edge, available in the grades above","High-end modular furniture and kitchens"]]],"faq":[["Which plywood is best for a kitchen?","BWR or BWP plywood is the usual choice for kitchen cabinets because they handle moisture and humidity better than MR grade. For sink units and wet zones, BWP is recommended."],["Where can I buy plywood in Siliguri?","SMG Ply & Decor, Sevoke Road, Siliguri stocks CenturyPly, VANM Ply, Greenpanel, Saburi, Atoot Ply, Eltee and Starlyn plywood from 4 to 25 mm. Open Monday to Saturday, 9 am to 9 pm."],["What is the difference between MR and BWP plywood?","MR is moisture-resistant and suited to dry-area furniture like wardrobes and beds. BWP is boiling-water proof and suited to wet areas like sink units and bathroom cabinets."],["What thickness of plywood is used for wardrobes?","Wardrobe carcasses commonly use 18 mm or 16 mm plywood, with thinner sheets for back panels. Our team will confirm for your design."],["Do you deliver plywood?","Share your location and order on WhatsApp (+91 85090 93441) and our team will confirm delivery."]]},"laminates":{"cards":[],"tables":[[["Thickness","Common use"],["0.7 – 0.8 mm","Inner surfaces, budget furniture, back panels"],["0.9 – 1.0 mm","Wardrobe and cabinet shutters, beds, everyday furniture"],["1.2 – 1.5 mm","Kitchen shutters, tables, counters and high-use surfaces"]]],"faq":[["Where can I buy sunmica in Siliguri?","SMG Ply & Decor, Metro Heights Building, 2nd Mile, Sevoke Road, Siliguri, stocks 10,000+ laminate (sunmica) shades and textures from 10 brands. Open Monday to Saturday, 9 am to 9 pm."],["Is sunmica the same as laminate?","Yes. Sunmica is the common name for decorative laminate sheets used on plywood and boards for furniture, kitchens and wall panels."],["What size is a sunmica sheet?","Laminate sheets are commonly 8 x 4 ft. Send us your measurements on WhatsApp and we will work out how many you need, with 10% extra for cutting."],["Which laminate is best for kitchens?","Kitchen shutters usually take thicker laminates (around 1 mm and above) or high-gloss acrylic, PVC or thermo surfaces. Share your kitchen plan on WhatsApp and our team will suggest options for your budget."],["Can I see laminate catalogues online?","Yes. Read our brand catalogues on this site, shortlist designs and send us the codes on WhatsApp."]]},"veneers":{"cards":[["Natural veneer","Real timber sliced thin, so every sheet has its own grain and colour.","vn_natural"],["Recon veneer","Reconstituted veneer made from real wood, re-formed for even, repeatable patterns.","vn_recon"],["Hybrid veneer","Designs that combine different wood looks for a distinctive surface.","vn_hybrid"],["Dyed veneer","Wood veneer coloured through, for shades nature does not offer.","vn_dyed"],["Open-grain veneer","Finishes that keep the deep, textured grain of the wood.","vn_open"],["Stone veneer","Thin, flexible sheets of real stone for walls and furniture.","vn_stone"]],"tables":[[["","Natural veneer","Recon veneer"],["Look","Each sheet is unique; grain and colour vary","Even, repeatable pattern and colour"],["Matching","Choose and book sheets together for one room so the grain matches","Easier to match across large areas"],["Best for","Feature walls, statement furniture, premium doors","Large panelling, wardrobes, commercial interiors"]]],"faq":[["What is the difference between natural and recon veneer?","Natural veneer is a thin slice of real timber, so every sheet is unique. Recon veneer is also made from real wood but is re-formed to give an even, repeatable pattern that is easier to match over large areas."],["Does veneer need polishing?","Yes. Veneer is real wood, so it is polished after it is fixed, usually with PU or melamine polish. Our team can suggest the right finish for your design."],["Where can I see veneers in Siliguri?","At SMG Ply & Decor, Metro Heights Building, 2nd Mile, Sevoke Road, Siliguri. Open Monday to Saturday, 9 am to 9 pm."],["Do you have stone veneer?","Yes. Stone veneer is a thin, flexible sheet of real stone used on walls and furniture. Ask us on WhatsApp for the shades in stock."]]},"mdf":{"cards":[["MDF boards","Smooth, even boards for furniture, cabinetry, mouldings and painted finishes.","bd_mdf"],["HDHMR boards","High-density, moisture-resistant boards for kitchens and wardrobes.","bd_hdhmr"],["WPC boards","Wood-plastic composite boards for wet and moisture-prone areas.","bd_wpc"],["NFC boards","Indowud boards made with rice husk and polymer. No timber in them.","bd_indowud"],["Rubberwood","Natural timber boards for furniture and joinery.","bd_rubberwood"]],"tables":[[["Board","Good at","Typical use"],["MDF","Very smooth surface, routes and paints cleanly","Shutters, CNC designs, mouldings, painted furniture in dry areas"],["Pre-laminated MDF","Ready finished surface, no laminate pressing needed","Quick wardrobes, office furniture, shelving"],["HDHMR","Denser and more moisture-resistant than MDF, holds screws better","Kitchen shutters, wardrobes, modular furniture"],["WPC","Handles water and moisture, does not swell like wood boards","Bathroom vanities, sink units, wet areas"],["Rubberwood","Solid natural timber","Furniture frames, joinery, tabletops"]]],"faq":[["What is the difference between MDF and HDHMR?","HDHMR (high-density high-moisture-resistance) board is denser than MDF, resists moisture better and holds screws more firmly, so it is preferred for kitchen shutters and wardrobes. MDF is smoother and cheaper, and is ideal for routed, CNC and painted work in dry areas."],["Which board is best for a bathroom vanity?","WPC board is the usual choice for bathrooms and sink units because it handles water without swelling."],["Where can I buy MDF and HDHMR in Siliguri?","SMG Ply & Decor, Sevoke Road, Siliguri stocks MDF and HDHMR boards along with WPC, NFC and rubberwood. Open Monday to Saturday, 9 am to 9 pm."],["Do you have pre-laminated MDF?","Yes, pre-laminated MDF is available. Tell us the shade on WhatsApp and we will check what is in stock."]]},"louvers":{"cards":[["Louver panels","Fluted strips that add rhythm and depth to walls.","dc_louvers"],["Louvers on feature walls","Popular behind TVs, beds and in reception areas.","louvers"],["Louvers for ceilings","Soffit and ceiling louvers for a warm, linear look overhead.","pf_louvers"],["Wall claddings","Plank and panel looks for inside and outside.","dc_cladding"]],"tables":[[["Space","What works"],["TV and bed-back walls","Fluted louvers with concealed lighting"],["Ceilings","Soffit and ceiling louvers"],["Reception and office walls","Louvers or claddings in wood tones"],["Facades and balconies","Exterior-rated cladding and exterior laminates only"]]],"faq":[["Where can I buy louvers in Siliguri?","SMG Ply & Decor on Sevoke Road, Siliguri has louvers and claddings on display. Open Monday to Saturday, 9 am to 9 pm."],["Can louvers be used outdoors?","Only exterior-rated products should be used outside. Tell us where the panel will be fixed and we will suggest an exterior-grade option."],["Can louvers go on the ceiling?","Yes. Soffit and ceiling louvers are made for ceilings."]]},"panels":{"cards":[["Charcoal panels","Dark ribbed walls with depth.","dc_charcoal"],["3D wall panels","Sculpted texture with light and shadow.","dc_3dpanel"],["Backlight panels","Glowing stone-look features.","dc_backlit"],["Rattan & cane sheets","Natural cane for shutters and screens.","dc_cane"],["SS partitions","Laser-cut metal screens and dividers.","dc_partition"],["PVC / WPC mouldings","Panel frames and wall trims.","dc_moulding"],["Glass bricks","Light-filled walls and partitions.","dc_glassbrick"]],"tables":[[["You want","Try"],["A bold dark feature wall","Charcoal panels"],["Texture that changes with light","3D wall panels"],["A glowing focal point","Backlight panels"],["Light between rooms without a solid wall","SS partitions or glass bricks"],["A natural, crafted look on shutters","Rattan and cane sheets"],["Classic framed walls","PVC / WPC mouldings"]]],"faq":[["Where can I see decorative wall panels in Siliguri?","At SMG Ply & Decor, Metro Heights Building, 2nd Mile, Sevoke Road, Siliguri. Open Monday to Saturday, 9 am to 9 pm."],["Can I get a custom design?","Many décor products can be customised in size, finish or pattern. Send your photo or drawing on WhatsApp and we will tell you what is possible."],["What is a charcoal panel?","A charcoal panel is a dark, ribbed decorative wall panel used for bold feature walls behind TVs, beds and in commercial spaces."]]},"flooring":{"cards":[["Wooden flooring","Warm wood-look floors for living rooms and bedrooms.","dc_flooring"],["Flooring for every room","Planks in light, mid and dark wood tones.","pf_flooring"]],"tables":[[["","Wooden (laminate) flooring","Luxury vinyl flooring"],["Feel","Firm, warm wood look and feel","Softer and quieter underfoot"],["Water","Keep dry; not for bathrooms","Handles spills and damp better"],["Best for","Bedrooms, living rooms, offices","Busy areas, kitchens, commercial spaces"]]],"faq":[["Where can I buy wooden flooring in Siliguri?","SMG Ply & Decor on Sevoke Road, Siliguri supplies wooden and luxury vinyl flooring. Open Monday to Saturday, 9 am to 9 pm."],["Can wooden flooring go in a bathroom?","Wooden (laminate) flooring should be kept dry and is not meant for bathrooms. Ask us about vinyl options for damp areas."],["Which flooring brands do you have?","Greenpanel, Heritage and Tessura. Ask us on WhatsApp for current stock."]]},"hardware":{"cards":[["Interior hardware","Fittings and components that complete furniture and installations.","hardware"],["Allied products","Fevicol adhesives, Dr. Fixit waterproofing and other materials to finish the job.","pf_allied"]],"tables":[[["Need","From our range"],["Bonding laminates, veneers and boards","Pidilite Fevicol woodworking adhesives"],["Waterproofing","Pidilite Dr. Fixit range"],["Tile and stone fixing","Pidilite Roff range"],["Furniture and door fittings","Interior hardware and accessories"]]],"faq":[["Do you sell Fevicol in Siliguri?","Yes. SMG Ply & Decor on Sevoke Road, Siliguri supplies Pidilite Fevicol woodworking adhesives, along with Dr. Fixit waterproofing and Roff tile fixing products."],["Can I get hardware with my plywood order?","Yes. Send us your full list and we will add hardware and adhesives to the same quotation."],["What are your shop hours?","Monday to Saturday, 9 am to 9 pm, at Metro Heights Building, 2nd Mile, Sevoke Road, Siliguri."]]},"doors":{"cards":[["Flush doors","Everyday room doors, finished in laminate or veneer.","dr_flush"],["Solid hardwood doors","Weight and presence for main entrances.","dr_hardwood"],["Painted panel doors","Classic panel designs in painted finishes.","dr_white"],["Veneer doors","Real wood veneer faces matched to your interior.","dr_oak"]],"tables":[[["Room","Good choices"],["Main entrance","Solid hardwood doors, or heavy veneer-finished doors"],["Bedrooms and living","Flush doors in laminate or veneer, full-pine or side-pine doors"],["Bathrooms and wet areas","WPC doors, which handle moisture without swelling"],["Offices and commercial","Laminate-finished flush doors for easy upkeep"]]],"faq":[["Which door is best for a bathroom?","WPC doors are the usual choice for bathrooms and wet areas because they handle moisture without swelling."],["Do you have solid wood doors in Siliguri?","Yes. SMG Ply & Decor supplies solid hardwood doors for main entrances, along with flush, pine, WPC and veneer-finished doors."],["Can the door match my wardrobe finish?","Yes. Choose a door laminate or veneer that matches your wardrobes and panelling, and we will suggest the right door to finish in it."],["Where is your showroom?","Metro Heights Building, 2nd Mile, Sevoke Road, Siliguri 734001. Open Monday to Saturday, 9 am to 9 pm."]]}};

/* catalogues that are not saved on this site: [brand, name, note, link] */
const MORE_CATALOGUES=[["AICA Sunmica", "AICA Sunmica e-catalogue", "Sakura 1mm, Celsus anti-fingerprint, Sleek 0.8mm", "https://aicasunmica.com/e-catalouge"], ["Amulya Mica", "A'One", "", "https://drive.google.com/file/d/10I4JVvoIDC-GsZJB7st2zsyDWQNICN_J/view?usp=sharing"], ["Amulya Mica", "WPC / PVC boards", "Waterproof WPC", "https://www.amulyamica.com/pages/pvc-board"], ["Brown Paper", "All Brown Paper catalogues", "", "https://acemica.com/index.php/catalogue/brown_paper"], ["CenturyPly", "LookBook", "Premium 1mm designs", "https://www.centuryply.com/flipbook/lookbook/index.html"], ["CenturyPly", "Symphony", "", "https://www.centuryply.com/flipbook/Century-Laminates-Symphony/index.html"], ["CenturyPly", "StarLine", "", "https://www.centuryply.com/flipbook/starline/index.html"], ["Engineer Ply", "Engineer Ply natural veneers", "Natural & processed veneers", "https://engineerply.com/product-category/natural-veneers/"], ["Engineer Ply", "All products", "", "https://engineerply.com/product-category/all-products/"], ["Euro Shiv Shakti", "Colordesk premium plain colours", "", "https://shivshaktilaminates.com/wp-content/uploads/2024/12/Colordesk-Premium-Plain-colour.pdf"], ["Euro Shiv Shakti", "All Shiv Shakti catalogues", "", "https://shivshaktilaminates.com/range-pdf/"], ["Heritage Flooring", "Heritage flooring collections", "Laminate, engineered wood, SPC & vinyl", "https://www.heritageflooring.in/collections"], ["Indowud", "Indowud NFC e-brochure (request form)", "", "https://indowud.com/downloads/"], ["Merino Laminates", "Merino master catalogue", "", "https://www.merinolaminates.com/e-catalogues/master-laminate/"], ["Merino Laminates", "Merino acrylic", "", "https://www.merinolaminates.com/e-catalogues/acrylic-laminate/"], ["Merino Laminates", "Luvih super matt", "", "https://www.merinolaminates.com/e-catalogues/luvih-super-matt-laminate/"], ["Merino Laminates", "Tuff Gloss MR+", "", "https://www.merinolaminates.com/e-catalogues/mr/"], ["Merino Laminates", "All Merino e-catalogues", "", "https://www.merinolaminates.com/en/e-catalogues/"], ["Nocte Veneer", "Nocte metallic & dyed veneers", "Metallic, rose gold, crotch", "https://www.instagram.com/nocte_veneer/"], ["Tessura", "Tessura master catalogue", "Laminate, SPC & vinyl flooring, carpet tiles", "https://www.canva.com/design/DAG78fXAHpE/G0sJGh9_4PMJIM_fN3IWMw/view"]];
/* pages in each saved catalogue */
const READ={"vanm-ply-brochure": 17, "abhiyan-eminence": 68, "abhiyan-seasons-3": 52, "amulya-syncora": 54, "greenlam-satin": 22, "greenpanel-flooring": 22, "kiyalam": 59, "bp-rangrez": 18, "bp-anantara": 28, "timex-master": 25, "amulya-imperial": 43, "euro-ess": 5, "greenpanel-plywood": 36, "abhiyan-prime-design": 9, "century-boards-brochure": 21, "amulya-c4": 95, "saket-1mm-laminates": 66, "greenlam-hd-gloss": 16, "amulya-cladmestro": 20, "saket-0-8mm-laminates": 62, "timex-hybrid-veneers": 12, "timex-natural-veneers": 44, "amulya-pvc-scarlet": 58, "amulya-smart": 19, "timex-designer-veneers": 23, "timex-smoke-veneers": 63, "amulya-cyano": 44, "timex-embossed-veneers": 20, "euro-rizz": 19, "greenlam-portfolio": 36, "kiyalam-8x4": 49, "greenlam-textures": 60, "euro-elespe-acrylics": 22, "euro-elespe-thermolam": 19, "saket-1mm-solid-colour": 22, "amulya-new-way-0-8mm": 68, "saket-1mm-2026": 66, "delta-2026": 66, "century-liner": 14, "amulya-scratch-ex": 17, "abhiyan-classic-designer": 47};

/* every product page has its own address, title and local introduction */
const PATHS={
 "laminates": {
  "u": "/sunmica-laminates-siliguri/",
  "t": "Sunmica & Laminates in Siliguri: 10,000+ Shades | SMG Ply & Decor",
  "d": "Buy sunmica and decorative laminates in Siliguri. 10,000+ shades from Century Laminates, Greenlam, Merino, AICA and more, with acrylic, PVC and stone-finish sheets. Sevoke Road.",
  "h": "Sunmica and laminates <em>in Siliguri.</em>",
  "p": "Sunmica is what most people here call laminate: the thin surface sheet pasted on plywood or boards. They are the same thing. Compare 10,000+ shades from Century Laminates, Greenlam, Merino, AICA, Saket, Abhiyan, Euro Shiv Shakti, Delta and more at our 4,000+ sq ft showroom on Sevoke Road.",
  "w": "laminates (sunmica)"
 },
 "louvers": {
  "u": "/louvers-siliguri/",
  "t": "Louvers in Siliguri: Charcoal, Wood & Flexible Wall Panels | SMG Ply & Decor",
  "d": "Charcoal, fabric-look, wood-look and flexible louvers for walls and ceilings in Siliguri, with matching laminates. See full panels at SMG Ply & Decor, Sevoke Road.",
  "h": "Louvers and wall panels <em>in Siliguri.</em>",
  "p": "Fluted louvers for TV walls, bed backs, receptions and ceilings, standing at full height in our Sevoke Road showroom. For walls that face rain or direct sun, ask us for an exterior-rated option.",
  "w": "louvers"
 },
 "highlighters": {
  "u": "/decorative-panels-siliguri/",
  "t": "Wall Highlighters & Decorative Panels in Siliguri: Backlit, 3D, Charcoal | SMG",
  "d": "Wall highlighters, backlit panels, 3D and charcoal wall panels, cane sheets, SS partitions, mouldings and glass bricks in Siliguri. Made to order at SMG Ply & Decor.",
  "h": "Wall highlighters and panels <em>in Siliguri.</em>",
  "p": "Charcoal, 3D and backlit panels, rattan and cane, metal partitions, mouldings and glass bricks. Many can be made in your size, finish or pattern. Send a photo or drawing and we will tell you what can be made.",
  "w": "wall highlighters and decorative panels"
 },
 "veneers": {
  "u": "/veneers-siliguri/",
  "t": "Veneers in Siliguri: Natural, Recon, Dyed & Metallic | SMG Ply & Decor",
  "d": "Natural, recon, dyed, hybrid, open-grain, metallic and stone veneers in Siliguri. Timex, Engineer Ply and Nocte. Compare full sheets at SMG Ply & Decor, Sevoke Road.",
  "h": "Veneers <em>in Siliguri.</em>",
  "p": "Real wood surfaces for furniture, walls and doors, from Timex, Engineer Ply, Nocte and more. Compare full sheets side by side at our Sevoke Road showroom, and choose the sheets for one room together so the grain matches.",
  "w": "veneers"
 },
 "stone": {
  "u": "/stone-veneer-siliguri/",
  "t": "Stone Veneer in Siliguri: Thin Sheets of Real Stone | SMG Ply & Decor",
  "d": "Real stone veneer sheets in Siliguri: thin, flexible slate, sandstone and marble faces for walls and furniture. See full sheets at SMG Ply & Decor, Sevoke Road.",
  "h": "Stone veneer <em>in Siliguri.</em>",
  "p": "Full sheets of real stone veneer are on display at our Sevoke Road showroom, for feature walls, receptions and furniture. Each sheet is different, so come and choose yours by eye.",
  "w": "stone veneer"
 },
 "cladding": {
  "u": "/wall-cladding-siliguri/",
  "t": "Wall Cladding & Stone Finish Panels in Siliguri: PU Stone, Clay, Exterior | SMG",
  "d": "PU stone panels, clay cladding, stone-finish laminates, mineral stone sheets and Amulya Cladmestro exterior cladding in Siliguri at SMG Ply & Decor, Sevoke Road.",
  "h": "Wall cladding and stone finish <em>in Siliguri.</em>",
  "p": "PU stone, clay cladding, stone-finish laminates and exterior cladding boards for homes, shops and building fronts. Tell us if the wall is inside or outside and we will show you only what suits it.",
  "w": "wall cladding or stone finish panels"
 },
 "decor": {
  "u": "/cork-mosaic-profiles-siliguri/",
  "t": "Cork Sheets, Mosaic Tiles & Wall Profiles in Siliguri | SMG Ply & Decor",
  "d": "Decorative cork sheets, mosaic, matte profiles, mouldings and HDF corners in Siliguri. See samples at SMG Ply & Decor, Metro Heights, Sevoke Road.",
  "h": "Cork, mosaic and profiles <em>in Siliguri.</em>",
  "p": "Decorative cork sheets, mosaic, matte profiles, HDF corners and mouldings. Small pieces that finish a wall, a niche or a joint, with samples at our Sevoke Road showroom.",
  "w": "cork, mosaic or profiles"
 },
 "doors": {
  "u": "/doors-siliguri/",
  "t": "Doors in Siliguri: Flush, Pine, PVC, Hardwood & Carved | SMG Ply & Decor",
  "d": "Flush doors, full pine and side pine doors, PVC and WPC bathroom doors, solid hardwood doors, carved and steel grill doors in Siliguri at SMG Ply & Decor.",
  "h": "Doors <em>in Siliguri.</em>",
  "p": "Room doors, bathroom doors and main entrances, finished to match your wardrobes and panelling. Flush, full pine, side pine, PVC, WPC and solid hardwood, with frames and hardware from the same showroom on Sevoke Road.",
  "w": "doors"
 },
 "boards": {
  "u": "/plywood-siliguri/",
  "t": "Plywood in Siliguri: MR, BWR, BWP & Marine | SMG Ply & Decor",
  "d": "Buy plywood in Siliguri: CenturyPly, Greenpanel, VANM, Saburi, Atoot, Eltee and Starlyn in MR, BWR, BWP and Marine grades, 4 to 25 mm. SMG Ply & Decor, Sevoke Road.",
  "h": "Plywood <em>in Siliguri.</em>",
  "p": "CenturyPly, Greenpanel, VANM, Saburi, Atoot, Eltee and Starlyn plywood in MR, BWR, BWP and Marine grades, from 4 to 25 mm. Come to our Sevoke Road showroom, or send your list on WhatsApp for one clear quotation.",
  "w": "plywood"
 },
 "mdf": {
  "u": "/mdf-hdhmr-siliguri/",
  "t": "MDF, HDHMR, WPC & NFC Boards in Siliguri | SMG Ply & Decor",
  "d": "Buy MDF, pre-laminated MDF, HDHMR, WPC, Indowud NFC and rubberwood boards in Siliguri. CenturyPly, Greenpanel and Amulya at SMG Ply & Decor, Sevoke Road.",
  "h": "MDF, HDHMR and WPC <em>in Siliguri.</em>",
  "p": "Engineered boards for kitchens, wardrobes, CNC work and wet areas, with laminates and veneers in the same showroom on Sevoke Road. Not sure between board and plywood? Send your drawing and we will suggest the right mix.",
  "w": "MDF, HDHMR or WPC boards"
 },
 "counters": {
  "u": "/solid-surface-acrylic-siliguri/",
  "t": "Solid Surface Countertops & Fluted Acrylic Sheets in Siliguri | SMG Ply & Decor",
  "d": "Solid surface counter tops and fluted acrylic sheets in Siliguri. See colours and samples at SMG Ply & Decor, Metro Heights, 2nd Mile, Sevoke Road.",
  "h": "Solid surfaces <em>in Siliguri.</em>",
  "p": "Solid surface for counters and vanities, and fluted acrylic sheets for shutters and partitions. Pick the colour from real samples at our Sevoke Road showroom.",
  "w": "solid surface or acrylic sheets"
 },
 "flooring": {
  "u": "/wooden-flooring-siliguri/",
  "t": "Wooden & Vinyl Flooring in Siliguri | SMG Ply & Decor",
  "d": "Wooden flooring and vinyl flooring in Siliguri from Greenpanel, Heritage and Tessura. Compare samples at SMG Ply & Decor, Sevoke Road.",
  "h": "Wooden and vinyl flooring <em>in Siliguri.</em>",
  "p": "Warm wood-look floors for homes and offices, in light, mid and dark tones from Greenpanel, Heritage and Tessura. Compare samples beside the laminates and veneers for the rest of the room.",
  "w": "flooring"
 },
 "hardware": {
  "u": "/hardware-adhesives-siliguri/",
  "t": "Interior Hardware & Adhesives in Siliguri: Fevicol, Dr. Fixit | SMG Ply & Decor",
  "d": "Interior hardware, Fevicol adhesives, Dr. Fixit waterproofing and Roff tile fixing in Siliguri at SMG Ply & Decor, Sevoke Road. One quotation with your plywood order.",
  "h": "Hardware and adhesives <em>in Siliguri.</em>",
  "p": "Furniture fittings, Fevicol adhesives, Dr. Fixit waterproofing and Roff tile fixing, picked up with your plywood, laminate or board order at our Sevoke Road showroom.",
  "w": "hardware and adhesives"
 }
};
