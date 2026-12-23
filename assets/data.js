const IMG='https://s100.iracing.com/wp-content/uploads/';
const pic=path=>IMG+path; // hotlinked from iracing.com; the pages fall back to a plain tile if a photo is missing

// name|free|photo|price  (line number = track id; price defaults to 14.95)
// source: track prices $11.95 / $14.95 / legacy $4.95 from iracing.com/?p=19029 and optimal-lap.gg (community)
const TRACKS=`Adelaide|0|2025/12/adelaide-street-circuit-feature-350x197.jpg
Algarve|0|2024/03/algarve-feature-350x197.jpg
Mexico City|0|2025/09/mexicocity-feature-350x197.jpg
Mugello|0|2023/11/Mugello-feature-350x197.jpg
Imola|0|2024/04/imola-feature-350x197.jpg
Interlagos|0|2024/04/autodromojosecarlospace-feature-350x197.jpg
Monza|0|2026/09/monza-feature-350x197.jpg
Barber|0|2012/10/barbermotorsportspark-feature-350x197.jpg
Brands Hatch|0|2012/10/brandshatchcircuit-sm-350x197.jpg
Bristol|0|2012/10/bristolmotorspeedway-sm-350x197.jpg
Cadwell Park|0|2024/09/cadwell-feature-350x197.jpg
CTMP (Mosport)|0|2012/10/canadiantiremotorsportspark-sm-350x197.jpg
Charlotte|1|2018/12/charlottemotorspeedway-feature-350x197.jpg
Chicago Street|0|2025/09/chicagostreetcourse-feature-350x197.jpg
Barcelona|0|2020/08/update_CircuitDeBarcelona-350x197.jpg
Lédenon|1|2024/03/circuitdeledenon-feature-included-350x197.jpg
Magny-Cours|0|2022/12/magnycours-feature-350x197.jpg
Spa|0|2024/09/circuitdespa-francorchamps-feature-350x197.jpg
Le Mans|0|2015/07/24hLeMans-350x197.jpg
Montréal|0|2026/09/circuit-gilles-villeneuve-feature-350x197.jpg
COTA|0|2025/09/circuitoftheamericas-feature-350x197.jpg
Zandvoort|0|2012/10/Circuit-Zandvoort-feature-350x197.jpg
Zolder|0|2024/09/circuit-zolder-feature-350x197.jpg
Jerez|0|2023/03/circuitodejerez-feature-350x197.jpg
Navarra|1|2024/06/navarra-included-feature-350x197.jpg
Daytona|0|2025/09/daytona-feature-350x197.jpg
Belle Isle|0|2018/05/Belle-Isle-tile.jpg
Donington|0|2014/07/update_doningtonpark-350x197.jpg
Dover|0|2012/10/dover-ms-350x197.jpg
Atlanta (EchoPark)|0|2025/06/echoparkspeedway-feature-350x197.jpg
Fuji|0|2022/05/Fuji-International-Speedway-350x197.jpg
Hockenheim|0|2021/03/hock-feature-350x197.jpg
Homestead|0|2012/10/homestead-miami-speedway-feature-350x197.jpg
Hungaroring|0|2025/09/hungaroring-feature-350x197.jpg
Indianapolis|0|2025/06/indianapolis-feature-350x197.jpg
Iowa|0|2025/06/iowa-feature-350x197.jpg
Knockhill|0|2021/11/Knockhill-Racing-Circuit-350x197.png
Phoenix (legacy)|1|2020/05/included_PhoenixInternationalRaceway-350x197.jpg
Lime Rock|1|2025/06/limerock2019-feature-350x197.jpg
Long Beach|0|2013/08/LongBeach-350x197.jpg
Miami|0|2025/12/miami-international-autodrome-feature-350x197.jpg
Mid-Ohio|0|2026/09/midohio-feature-350x197.jpg
Misano|0|2024/03/Misano-feature-350x197.jpg
Motegi|0|2023/11/mobilityresortmotegi-feature-350x197.jpg
Aragón|0|2023/06/aragon-feature-350x197.jpg
Oschersleben|1|2024/03/motorsportarenaoschersleben-feature-included-350x197.jpg
Bathurst|0|2013/01/update_MountPanoramaCircuit-350x197.jpg
New Hampshire|0|2012/10/newhampshiremotorspeedway-sm-350x197.jpg
Nürburgring Combined|0|2014/09/Ring-Tile-NEW1.jpg
Nürburgring GP|0|2015/12/GP-Tile-NEW1.jpg
Nordschleife|0|2014/09/Ring-Tile-NEW1.jpg
Okayama|1|2012/10/included_OkayamaInternationalCircuit-350x197.jpg
Oran Park|1|2012/10/included_OranParkRaceway-350x197.jpg
Oulton Park|1|2018/12/oultonpark-feature-350x197.jpg
Oxford Plains|1|2020/05/included_oxfordPlainsSpeedway-350x197.jpg
Phillip Island|0|2012/10/phillipisland-sm-350x197.jpg
Pocono|0|2025/09/pocono-feature-350x197.jpg
Portland|0|2025/03/portland-feature-350x197.jpg
Coronado|0|2026/06/qualcomm-circuit-coronado-feature-350x197.jpg
Red Bull Ring|0|2021/06/rbr-feature-350x197.jpg
Road America|0|2026/09/roadamerica-feature-350x197.jpg
Road Atlanta|0|2026/09/roadatlanta-feature-350x197.jpg
Rockingham|0|2025/09/rockingham-feature-350x197.jpg
Rudskogen|1|2022/08/rudskogenmotorsenter-feature-350x197.jpg
Sachsenring|0|2024/05/sachsenring-feature-350x197.jpg
Sandown|0|2022/05/Sandown-Motor-Raceway-350x197.jpg
Sebring|0|2012/10/Sebring-350x197.jpg
The Bend|0|2025/06/the-bend-feature-350x197.jpg
Silverstone|0|2019/06/Silverstone-350x197.jpg
Snetterton|1|2024/03/snetterton-image-included.jpg
Sonoma|0|2025/09/sonoma-feature-350x197.jpg
St. Petersburg|0|2026/03/st-petersburg-feature-350x197.jpg
Summit Point|1|2012/10/summitpointraceway-feature-350x197.jpg
Suzuka|0|2024/04/suzukainternationracingcourse-feature-350x197.jpg
Texas|0|2025/09/texasmotorspeedway-feature-350x197.jpg
Thompson|1|2020/05/included_ThompsonMotorsportsPark-350x197.jpg
Thruxton|0|2024/12/thruxton-feature-350x197.jpg
Tsukuba|1|2020/05/included_TsukubaCircuit-350x197.jpg
VIR|1|2022/12/virginiainternationalraceway-featured-350x197.jpg
Watkins Glen|0|2025/09/watkinsglen-feature-350x197.jpg
Laguna Seca|0|2025/09/lagunaseca-feature-350x197.jpg
Willow Springs|0|2023/05/willow-springs-raceway-feature-350x197.jpg
Winton|1|2024/03/Winton-Motor-Raceway-included-350x197.jpg
Paul Ricard|0|2026/12/circuit-paul-ricard-feature-350x197.jpg
Auto Club|0|2013/01/autoclubspeedway-sm1-350x197.jpg
Kentucky|0|2012/10/kentuckyspeedway-sm-350x197.jpg
Milwaukee Mile|0|2026/09/milwaukeemile-feature-350x197.jpg
Gateway|0|2020/08/worldwidetechnologyraceway-feature-350x197.jpg|11.95
Phoenix|0|2025/09/phoenix-feature-350x197.jpg
iRacing Superspeedway|0|2020/12/track-feature-350x197.png
Silverstone 2008 (legacy)|0|2020/05/legacy_SilverstoneCircuit_2008-350x197.jpg|4.95
Winchester|0|2026/12/winchester-feature-350x197.jpg|11.95
Huset's|0|2024/12/husets-feature-350x197.jpg|11.95
Oswego|0|2024/05/oswego-feature-350x197.jpg|11.95
Millbridge|0|2024/03/millbridgespeedway-feature-350x197.jpg|11.95
Slinger|0|2023/11/SlingerSpeedway-feature-350x197.jpg|11.95
Kern|0|2024/07/Kern-feature-350x197.jpg|11.95
Lincoln Speedway|0|2022/12/lincolnspeedway-feature-350x197.jpg|11.95
Lucas Oil Speedway|0|2022/08/lucasoilspeedway-feature-350x197.jpg|11.95
Port Royal|0|2022/05/Port-Royal-Speedway-350x197.jpg|11.95
I-55|0|2022/03/federated-auto-parts-raceway-at-i-55-feature-350x197.jpg|11.95
LA Coliseum|0|2022/01/LA-Coliseum-350x197.jpg|14.95
Bark River|0|2021/03/Bark-River-328x197.jpg|14.95
Cedar Lake|0|2020/12/CedarLakeSpeedway-350x197.jpg|11.95
Crandon|0|2020/09/CrandonInternationalRaceway-feature-350x197.jpg|14.95
Fairbury|0|2020/08/update_FairburySpeedway-350x197.jpg|11.95
Hickory|0|2021/09/Hickory-Motor-Speedwa-350x197.jpg|14.95
Lånkebanen (Hell RX)|0|2020/08/update_HellRXLaankebanen-350x197.jpg|11.95
Mount Washington|0|2021/08/Mount-Washington-Auto-Road-1-350x197.png|14.95
Nashville Fairgrounds|0|2020/08/NashvilleFairgroundsSpeedway-350x197.jpg|14.95
Nashville Superspeedway|0|2025/06/nashvilless-feature-350x197.jpg|14.95
North Wilkesboro|0|2025/09/northwilkesborospeedway-feature-350x197.jpg|14.95
Texas 2009 (legacy)|0|2020/08/legacy_TexasMotorSpeedway-350x197.jpg|4.95
Weedsport|0|2020/08/Weedsport_speedway-350x197.jpg|11.95
Lernerville|0|2019/12/Lerner-main-1-350x197.png|11.95
Firebird|0|2024/04/firebird-motorsports-park-feature-350x197.jpg|11.95
Wild West|1|2019/06/wild-west-motorsports-park-featured-350x197.jpg|0
Chili Bowl|0|2024/04/chilibowl-feature-350x197.jpg|14.95
Kokomo|0|2018/08/Kokomo-Tile.jpg|11.95
Eldora|0|2016/04/Eldora-Tile1-350x197.jpg|11.95
Knoxville|0|2017/04/Knoxville-tile.jpg|11.95
Myrtle Beach|0|2017/05/Mrytle-beach-tile.jpg|11.95
Southern National|1|2015/12/included_SouthernNationalMotorsportsPark-350x197.jpg|0
Williams Grove|0|2016/04/Williams-Grove-Tile6.jpg|11.95
Talladega|0|2025/09/talladega-feature-350x197.jpg|14.95
The Bullring|0|2017/03/Bullring-tile-350x197.jpg|11.95
Volusia|0|2017/03/Volusia-tile-350x197.jpg|11.95
Limaland|1|2018/03/included_LimalandMotorsportsPark-350x197.jpg|0
Michigan|0|2025/06/michigan-feature-350x197.jpg|14.95
Lanier (dirt)|1|2020/05/included_LanierNationalSpeedway_dirtconfig-350x197.jpg|0
South Boston|1|2012/10/southbostonspeedway-included-feature-350x197.jpg|0
Charlotte Dirt Track|0|2018/03/update_theDirtTrackatCharlotte-350x197.jpg|11.95
Kansas|0|2024/03/kansasspeedway-feature-1-350x197.jpg|14.95
Indianapolis Raceway Park|0|2025/06/irp-feature-350x197.jpg|11.95
Darlington|0|2012/10/update_DarlingtonRaceway-350x197.jpg|14.95
New Smyrna|0|2012/10/newsmyrnaspeedway-sm-350x197.jpg|11.95
Richmond|0|2025/09/richmond-feature-350x197.jpg|14.95
Las Vegas|0|2012/10/lasvegasmotorspeedway-sm-350x197.jpg|14.95
Martinsville|0|2025/06/martinsville-feature-350x197.jpg|14.95
Concord|1|2020/05/included_concordSpeedway-350x197.jpg|0
Chicagoland|0|2012/10/update_ChicagolandSpeedway-350x197.jpg|14.95
Stafford|0|2012/10/staffordmotorspeedway-sm-350x197.jpg|11.95
Lanier|1|2020/05/included_LanierNationalSpeedway-350x197.jpg|0
USA International|1|2017/03/included_USAinternationalSpeedway_dirtconfig-350x197.jpg|0
Irwindale|0|2012/10/irwindalespeedway-sm-350x197.jpg|11.95
Langley|1|2012/10/included_LangleySpeedway-350x197.jpg|0
Five Flags|0|2015/03/Five-Flags.jpg|11.95
USA International (dirt)|1|2012/10/included_USAinternationalSpeedway-350x197.jpg|0
Daytona Rallycross|1|2015/11/DaytonaInternationalSpeedway-RX-350x197.jpg|0
Centripetal Circuit|1|2020/05/included_CentripetalCircuit-350x197.jpg|0
Pocono 2009 (legacy)|0|2020/05/legacy_PoconoRaceway_2009-350x197.jpg|4.95
Michigan 2009 (legacy)|0|2020/05/legacy_MichiganInternationalSpeedway_2009-350x197.jpg|4.95
New Jersey Motorsports Park|0|2013/10/newjerseymotorsportspark-sm-350x197.jpg|14.95
Kentucky 2011 (legacy)|0|2012/10/kentuckyspeedway-sm-350x197.jpg|4.95`.split('\n').map((l,id)=>{const [name,free,img,p]=l.split('|');return{id,name,price:free==='1'?0:(+p||14.95),img:pic(img),big:pic(img.replace('-350x197',''))}});
// where each track is, by name: region|country
const WHERE=Object.fromEntries(`Adelaide|Oceania|Australia
Algarve|Europe|Portugal
Mexico City|North America|Mexico
Mugello|Europe|Italy
Imola|Europe|Italy
Interlagos|South America|Brazil
Monza|Europe|Italy
Barber|North America|United States
Brands Hatch|Europe|United Kingdom
Bristol|North America|United States
Cadwell Park|Europe|United Kingdom
CTMP (Mosport)|North America|Canada
Charlotte|North America|United States
Chicago Street|North America|United States
Barcelona|Europe|Spain
Lédenon|Europe|France
Magny-Cours|Europe|France
Spa|Europe|Belgium
Le Mans|Europe|France
Montréal|North America|Canada
COTA|North America|United States
Zandvoort|Europe|Netherlands
Zolder|Europe|Belgium
Jerez|Europe|Spain
Navarra|Europe|Spain
Daytona|North America|United States
Belle Isle|North America|United States
Donington|Europe|United Kingdom
Dover|North America|United States
Atlanta (EchoPark)|North America|United States
Fuji|Asia|Japan
Hockenheim|Europe|Germany
Homestead|North America|United States
Hungaroring|Europe|Hungary
Indianapolis|North America|United States
Iowa|North America|United States
Knockhill|Europe|United Kingdom
Phoenix (legacy)|North America|United States
Lime Rock|North America|United States
Long Beach|North America|United States
Miami|North America|United States
Mid-Ohio|North America|United States
Misano|Europe|Italy
Motegi|Asia|Japan
Aragón|Europe|Spain
Oschersleben|Europe|Germany
Bathurst|Oceania|Australia
New Hampshire|North America|United States
Nürburgring Combined|Europe|Germany
Nürburgring GP|Europe|Germany
Nordschleife|Europe|Germany
Okayama|Asia|Japan
Oran Park|Oceania|Australia
Oulton Park|Europe|United Kingdom
Oxford Plains|North America|United States
Phillip Island|Oceania|Australia
Pocono|North America|United States
Portland|North America|United States
Coronado|North America|United States
Red Bull Ring|Europe|Austria
Road America|North America|United States
Road Atlanta|North America|United States
Rockingham|North America|United States
Rudskogen|Europe|Norway
Sachsenring|Europe|Germany
Sandown|Oceania|Australia
Sebring|North America|United States
The Bend|Oceania|Australia
Silverstone|Europe|United Kingdom
Snetterton|Europe|United Kingdom
Sonoma|North America|United States
St. Petersburg|North America|United States
Summit Point|North America|United States
Suzuka|Asia|Japan
Texas|North America|United States
Thompson|North America|United States
Thruxton|Europe|United Kingdom
Tsukuba|Asia|Japan
VIR|North America|United States
Watkins Glen|North America|United States
Laguna Seca|North America|United States
Willow Springs|North America|United States
Winton|Oceania|Australia
Paul Ricard|Europe|France
Auto Club|North America|United States
Kentucky|North America|United States
Milwaukee Mile|North America|United States
Gateway|North America|United States
Phoenix|North America|United States
iRacing Superspeedway|North America|United States
Silverstone 2008 (legacy)|Europe|United Kingdom
Winchester|North America|United States
Huset's|North America|United States
Oswego|North America|United States
Millbridge|North America|United States
Slinger|North America|United States
Kern|North America|United States
Lincoln Speedway|North America|United States
Lucas Oil Speedway|North America|United States
Port Royal|North America|United States
I-55|North America|United States
LA Coliseum|North America|United States
Bark River|North America|United States
Cedar Lake|North America|United States
Crandon|North America|United States
Fairbury|North America|United States
Hickory|North America|United States
Lånkebanen (Hell RX)|Europe|Norway
Mount Washington|North America|United States
Nashville Fairgrounds|North America|United States
Nashville Superspeedway|North America|United States
North Wilkesboro|North America|United States
Texas 2009 (legacy)|North America|United States
Weedsport|North America|United States
Lernerville|North America|United States
Firebird|North America|United States
Wild West|North America|United States
Chili Bowl|North America|United States
Kokomo|North America|United States
Eldora|North America|United States
Knoxville|North America|United States
Myrtle Beach|North America|United States
Southern National|North America|United States
Williams Grove|North America|United States
Talladega|North America|United States
The Bullring|North America|United States
Volusia|North America|United States
Limaland|North America|United States
Michigan|North America|United States
Lanier (dirt)|North America|United States
South Boston|North America|United States
Charlotte Dirt Track|North America|United States
Kansas|North America|United States
Indianapolis Raceway Park|North America|United States
Darlington|North America|United States
New Smyrna|North America|United States
Richmond|North America|United States
Las Vegas|North America|United States
Martinsville|North America|United States
Concord|North America|United States
Chicagoland|North America|United States
Stafford|North America|United States
Lanier|North America|United States
USA International|North America|United States
Irwindale|North America|United States
Langley|North America|United States
Five Flags|North America|United States
USA International (dirt)|North America|United States
Daytona Rallycross|North America|United States
Centripetal Circuit|North America|United States
Pocono 2009 (legacy)|North America|United States
Michigan 2009 (legacy)|North America|United States
New Jersey Motorsports Park|North America|United States
Kentucky 2011 (legacy)|North America|United States`.split('\n').map(l=>{const [n,r,c]=l.split('|');return[n,{region:r,country:c}]}));
TRACKS.forEach(t=>Object.assign(t,WHERE[t.name]));
// the kind of track, from the iRacing wiki (community): the main layout of the venue. Anything not listed is a road course (road, street, hillclimb).
const KIND={};[['oval',`Bristol|Charlotte|Daytona|Dover|Atlanta (EchoPark)|Homestead|Indianapolis|Iowa|Phoenix (legacy)|New Hampshire|Oxford Plains|Pocono|Rockingham|Texas|Thompson|Auto Club|Kentucky|Milwaukee Mile|Gateway|Phoenix|iRacing Superspeedway|Winchester|Oswego|Slinger|Kern|LA Coliseum|Hickory|Nashville Fairgrounds|Nashville Superspeedway|North Wilkesboro|Texas 2009 (legacy)|Myrtle Beach|Southern National|Talladega|The Bullring|Michigan|South Boston|Kansas|Indianapolis Raceway Park|Darlington|New Smyrna|Richmond|Las Vegas|Martinsville|Concord|Chicagoland|Stafford|Lanier|USA International|Irwindale|Langley|Five Flags|Centripetal Circuit|Pocono 2009 (legacy)|Michigan 2009 (legacy)|Kentucky 2011 (legacy)`],['dirt oval',`Huset's|Millbridge|Lincoln Speedway|Lucas Oil Speedway|Port Royal|I-55|Cedar Lake|Fairbury|Weedsport|Lernerville|Chili Bowl|Kokomo|Eldora|Knoxville|Williams Grove|Volusia|Limaland|Lanier (dirt)|Charlotte Dirt Track|USA International (dirt)`],['dirt road',`Bark River|Crandon|Lånkebanen (Hell RX)|Firebird|Wild West|Daytona Rallycross`]].forEach(([k,l])=>l.split('|').forEach(n=>KIND[n]=k));
TRACKS.forEach(t=>t.kind=KIND[t.name]||'road');
const NCOMBINED=48,NGP=49,NORD=50; // Combined is free once you own both

// group, then id|name|price|photo  (1024x576 suffix added unless the photo has its own extension)
const CARS={};
`#GT3
amg3|Mercedes-AMG GT3 2020|11.95|2022/05/Mercedes-AMG-GT3-2020
bmw3|BMW M4 GT3 EVO|11.95|2020/12/BMW-M4-GT3-Evo-feature
mus3|Ford Mustang GT3|11.95|2026/03/ford-mustang-gt3-feature
fer3|Ferrari 296 GT3|11.95|2023/09/Ferrari296GT3-feature-1
por3|Porsche 911 GT3 R (992)|11.95|2023/06/porsche992rgt3-feature-1
mcl3|McLaren 720S GT3 EVO|11.95|2026/09/mclaren-720s-gt3-feature
cor3|Corvette Z06 GT3.R|11.95|2024/06/corvette-z06-gt3.r-feature
ast3|Aston Martin Vantage GT3 EVO|11.95|2026/09/aston-martin-vantageevogt3-feature
aud3|Audi R8 LMS EVO II GT3|11.95|2023/12/Audi-R8-LMS-EVO-II-GT3_feature
acu3|Acura NSX GT3 EVO 22|11.95|2024/12/acura-nsx-gt3-evo22-feature
lam3|Lamborghini Temerario GT3|11.95|2026/12/lamborghini-temerario-gt3-feature
#GT4
mus4|Ford Mustang GT4|11.95|2026/03/ford-mustang-gt4-feature
amg4|Mercedes-AMG GT4|11.95|2022/05/Mercedes-AMG-GT4
bmw4|BMW M4 G82 GT4 Evo|11.95|2024/09/bmw-m4-g82-gt4-feature
ast4|Aston Martin Vantage GT4|11.95|2026/09/aston-martin-vantagegt4-feature
por4|Porsche 718 Cayman GT4 Clubsport|11.95|2020/04/Porsche-718-Cayman-GT4-Clubsport-feature
mcl4|McLaren 570S GT4|11.95|2026/09/mclaren-570s-gt4-feature
#Prototypes
p963|Porsche 963 GTP|11.95|2025/12/porsche-963-gtp-feature
bmwh|BMW M Hybrid V8 Evo|11.95|2026/06/bmw-m-hybrid-v8-evo-feature
f499|Ferrari 499P|11.95|2024/12/ferrari-499p-feature
valk|Aston Martin Valkyrie|11.95|2026/09/aston-martin-valkyrie-feature
cadg|Cadillac V-Series.R|11.95|2026/03/cadillacvgtp-feature
acug|Acura ARX-06 GTP|11.95|2025/12/acura-arx-06-feature
lmp2|Dallara P217 LMP2|11.95|2020/08/Dallara_P217_LMP2-1
lmp3|Ligier JS P320 LMP3|11.95|2023/06/Ligier-JS-P320-Feature
sr10|Radical SR10|11.95|2022/05/Radical-SR10
hpd|HPD ARX-01c|2.95|2012/11/HRC-ARX01c-feature
#Cup and TCR
pcup|Porsche 911 Cup (992.2)|11.95|2025/12/porsche-cup992-2-feature
fchl|Ferrari 296 Challenge|11.95|2025/06/Ferrari296Challenge-feature
misr|Porsche Mission R|11.95|2022/09/Porsche-Mission-R
elan|Hyundai Elantra N TCR|11.95|2021/12/hyundai-tile
velo|Hyundai Veloster N TCR|11.95|2022/03/Hyundai-Elantra-N
audt|Audi RS 3 LMS TCR Gen2|11.95|2026/03/audi-rs3-lms-feature
civt|Honda Civic Type R TCR|11.95|2021/12/honda-tile
clio|Renault Clio R.S. V|11.95|2023/03/renaultclio-feature
c420|Caterham 420R|11.95|2026/09/caterham-420r-feature
caca|Caterham Academy|11.95|2026/09/caterham-academy-feature
scam|Supercars Camaro Gen 3|11.95|2026/03/supercars-camaro-gen3-feature
smus|Supercars Mustang Gen 3|11.95|2026/03/supercars-mustang-gen3-feature
sccr|Stock Car Brasil Cruze|11.95|2022/03/Stock-Car-Brasil-Chevrolet-Cruze-1
scco|Stock Car Brasil Corolla|11.95|2022/03/Stock-Car-Brasil-Toyota-Corolla-1
euro|Euro NASCAR V8GP|11.95|2026/06/euro-nascar-v8gp-feature
old1|Porsche 911 Cup 992.1 (legacy)|2.95|2021/08/porsche992Cup-feature
#GTE, classic and other
fgte|Ford GT GTE|11.95|2017/06/Ford-GT-2017
f488|Ferrari 488 GTE|11.95|2017/06/Ferrari-488-GTE-2
m8|BMW M8 GTE|11.95|2019/02/BMW-M8-GT3
c8r|Corvette C8.R GTE|11.95|2020/09/Chevrolet_Corvette_C8R
rsr|Porsche 911 RSR|11.95|2018/06/Porsche-991-RSR-GTE-feature
dbr9|Aston Martin DBR9 GT1|11.95|2026/09/aston-martin-dbr9-feature
c6r|Corvette C6.R GT1|11.95|2012/11/Corvette-C6R
fgt2|Ford GT-R|11.95|2026/09/ford-gt2-feature
nzxt|Nissan GTP ZX-T|11.95|2016/09/Nissan-GTP
a90|Audi 90 GTO|11.95|2016/09/Audi-90-GTO
fr5|Ford Mustang FR500S|11.95|2012/11/Ford-FR500
ruf|RUF RT 12R|11.95|2013/01/Ruf-RT12
#Free road cars
m2|BMW M2 Racing (G87)|0|2026/06/bmw-m2-racing-g87-feature
mx5|Global Mazda MX-5 Cup|0|2026/09/global-mazda-mx-5-feature-1
gr86|Toyota GR86|0|2022/12/Toyota-GR86
srf|SCCA Spec Racer Ford|0|2020/05/included_SCCASpecRacerFord
sr8|Radical SR8|0|2020/05/included_RadicalSR8V8
cts|Cadillac CTS-V|0|2020/05/included_CadillacCTS-V
kia|Kia Optima|0|2013/04/included_Kia_Optima
lgd|Legends '34 Coupe|0|2012/10/legends-asphalt-feature
m10c|Mazda MX-5 Cup 2010|0|2026/09/mazda-mx-5-cup-2010-feature
m10r|Mazda MX-5 Roadster 2010|0|2025/07/mazda-mx-5-roadster-2010-feature
sstk|Street Stock Panther|0|2020/05/included_StreetStock
m2cs|BMW M2 CS Racing|0|2024/12/bmw-m2-csr-feature
jetta|Volkswagen Jetta TDI|0|2012/11/included_VWJettaTDI
sol|Pontiac Solstice Club Sport|0|2012/10/PontiacSolstice-feature
solr|Pontiac Solstice Club Sport Rookie|0|2012/10/PontiacSolstice_Rookie-feature
#Formula
sf23|Super Formula SF23 (Honda + Toyota)|11.95|2023/09/SuperformulaSF23-feature
sfl|Super Formula Lights|11.95|2024/03/SuperFormulaLight_feature
f3|Dallara F3|11.95|2018/11/Dallara-F3-1
nxt|Dallara IL-15 (Indy NXT)|11.95|2025/09/Dallarail15-feature
ir18|Dallara IR18 (IndyCar)|11.95|2018/03/Dallara-IR18-3
ir01|Dallara iR-01|11.95|2020/12/Dallara_iR_01
w13|Mercedes W13 F1|11.95|2022/12/Mercedes-AMG-F1-W13-E-Performance-Store-Tile-v3
f4|FIA F4|11.95|2022/03/Formula-iR-04
usf|USF 2000|11.95|2020/06/USF_2000_PM_17
skip|Skip Barber F2000|11.95|2021/01/Skip-Barber-F2000
l49|Lotus 49|11.95|2012/11/Lotus-49-1
l79|Lotus 79|11.95|2012/11/Lotus-79
veex|Formula Vee Sabre + Conqueror|11.95|2026/06/formulavee2-feature
ff16|Ray FF1600|0|2023/02/ray-ff-1600-feature
vee|Formula Vee Classic|0|2021/05/Formula-Vee
ip2k|Indy Pro 2000|11.95|2020/06/Indy_Pro_PM_18
dw12|Dallara DW12 (legacy)|0|2020/05/included_DallaraDW12
#Oval
ngc|NASCAR Next Gen Cup Chevrolet Camaro ZL1|11.95|2026/09/nascar-nextgen-camaro2026-feature
ngf|NASCAR Next Gen Cup Ford Mustang|11.95|2026/09/nascar-nextgen-fordmustangdarkhorse-feature
ngt|NASCAR Next Gen Cup Toyota Camry|11.95|2026/09/nascar-nextgen-toyotacamry-feature
orc|NASCAR O'Reilly Chevrolet Camaro|11.95|2026/09/nascar-oreilly-chevroletcamaro-feature
orf|NASCAR O'Reilly Ford Mustang|11.95|2026/09/nascar-oreilly-fordmustang-feature
ors|NASCAR O'Reilly Toyota Supra|11.95|2026/09/nascar-oreilly-toyotasupra-feature
trr|NASCAR Truck RAM|11.95|2026/09/nascar-truck-ram-feature
trc|NASCAR Truck Chevrolet Silverado|11.95|2026/09/nascar-truck-silverado-feature
trf|NASCAR Truck Ford F-150|11.95|2026/09/nascar-truck-f150-feature
trt|NASCAR Truck Toyota Tundra TRD Pro|11.95|2026/09/nascar-truck-toyotatundratrd-feature
arc|ARCA Chevrolet SS|11.95|2026/03/arca-chevy-ss-feature
arf|ARCA Ford Mustang|11.95|2026/03/arca-ford-mustang-feature
art|ARCA Toyota Camry|11.95|2025/03/arca-toyota-camry-feature
wmod|NASCAR Whelen Tour Modified|11.95|2019/05/Whelen-Mod-tile
skm|SK Modified|11.95|2012/11/SK-Mod-tile
g4c|Gen 4 Chevrolet Monte Carlo (2003)|11.95|2026/03/nascargen4chevy-feature
g4f|Gen 4 Ford Taurus (2003)|11.95|2026/03/nascargen4ford-feature
g4gn|NASCAR Gen 4 Grand National|11.95|2026/09/nascar-gen-4-grand-national-feature
g4cup|NASCAR Gen 4 Cup|11.95|2026/09/nascar-gen-4-cup-feature
n87b|NASCAR Legends Buick LeSabre (1987)|11.95|2022/03/NASCAR_Buick_LeSabre_1987
n87f|NASCAR Legends Ford Thunderbird (1987)|11.95|2020/06/Ford_Thunderbird_1987
n87p|NASCAR Legends Pontiac Grand Prix (1987)|11.95|2023/09/87PontiacGrandPrix-feature
n87c|NASCAR Legends Chevrolet Monte Carlo (1987)|11.95|2020/06/Chevrolet_MonteCarlo_1987
lms|Late Model Stock|11.95|2023/03/latemodelstock-feature
slm|Super Late Model|11.95|2013/08/Super-Late-Model-3
srx|SRX|11.95|2024/03/SRX_feature
sse|Street Stock Eagle|11.95|2024/05/street-stock-eagle-feature
ssc|Street Stock Casino|11.95|2024/05/street-stock-casino-feature
mini|Mini Stock|0|2024/09/mini-stock-asphalt-feature
slvc|Silver Crown|11.95|2012/11/Silver-Crown
spc|Sprint Car|11.95|2026/09/sprint-car-feature
tr08|NASCAR Truck Silverado 2008 (legacy)|0|2020/05/included_ChevroletSilverado2008_legacy
cot|NASCAR Chevrolet Impala SS COT (legacy)|11.95|2012/11/NASCAR-Chevrolet-Impala-SS-COT_Feature-
#Dirt oval
dmini|Dirt Mini Stock|0|2024/09/mini-stock-dirt-feature
d358|DIRTcar 358 Modified|11.95|2020/12/358-modified-1
dbbm|Super DIRTcar Big Block Modified|11.95|2020/12/big-block-modified-1
s410|World of Outlaws 410 Sprint Car|11.95|2017/03/Dirt-Sprint-410-Winged
s360|DIRTcar 360 Sprint Car|11.95|2017/03/Dirt-Sprint-360-Winged
s305|DIRTcar 305 Sprint Car|11.95|2017/03/Dirt-Sprint-305-Winged
mic|Dirt Micro Sprint (winged)|0|2025/07/micro-sprint-feature
omic|Dirt Outlaw Micro Sprint (winged)|0|2025/07/dirt-outlaw-micro-sprint-feature
micn|Dirt Micro Sprint (non-winged)|0|2025/07/micro-sprint-non-winged-feature
omicn|Dirt Outlaw Micro Sprint (non-winged)|0|2025/07/dirt-outlaw-micro-sprint-non-winged-feature
dmid|Dirt Midget|11.95|2017/11/Dirt-Midget
dslm|World of Outlaws Super Late Model|11.95|2017/03/Dirt-SLM
dplm|DIRTcar Pro Late Model|11.95|2017/03/D%E2%80%8Firt-Pro-Late-Model
dllm|DIRTcar Limited Late Model|11.95|2017/03/D%E2%80%8Firt-Late-Model-Limited
u410|USAC 410 Sprint Car (non-winged)|11.95|2017/04/USAC-410-SC
u360|USAC 360 Sprint Car (non-winged)|11.95|2017/04/USAC-360-SC
ump|DIRTcar UMP Modified|0|2017/08/included_UMPModified
dtrc|NASCAR Truck Dirt Chevrolet Silverado|11.95|2017/03/chevroletsilverado-feature-1024x576-1.jpg
dtrt|NASCAR Truck Dirt Toyota Tundra TRD|11.95|2017/03/NASCARToyotaTundraTRD
dtrf|NASCAR Truck Dirt Ford F-150|11.95|2020/06/NASCAR-Craftsman-Ford-F150-2022-1
dlgd|Dirt Legends '34 Coupe|0|2012/10/legends-dirt-feature
dss|Dirt Street Stock|0|2020/05/included_DirtStreetStock
#Dirt road and rallycross
xcar|FIA Cross Car|0|2025/12/fia-cross-car-feature
wrx|Subaru WRX STI|11.95|2018/06/Subaru-WRX
fies|Ford Fiesta RS WRC|11.95|2016/04/Ford-Fiesta
beet|VW Beetle|0|2025/07/vwbeetle-feature
beel|VW Beetle Lite|0|2025/07/vwbeetlelite-feature
pro2|Lucas Oil Pro 2 Truck|11.95|2025/07/pro2-feature
pro4|Lucas Oil Pro 4 Truck|11.95|2019/05/Pro-4-Truck-Tile-1
p2l|Lucas Oil Pro 2 Lite Truck|0|2025/07/pro2lite-feature
#GTE, classic and other
hur3|Lamborghini Huracán GT3 EVO (not in the 2027 S1 GT3 class)|11.95|2026/12/lamborghini-huracan-gt3-evo-feature`.split('\n').reduce((group,l)=>{
  if(l[0]==='#')return l.slice(1);
  const [id,name,price,img]=l.split('|'),own=/\.jpg$/.test(img); // own: a full file name with no size copies (the dirt Silverado)
  CARS[id]={id,name,price:+price,group,img:pic(own?img:img+'-1024x576.jpg'),big:pic(own?img:img+'.jpg'),small:pic(own?img:img+'-350x197.jpg')}; // small: 17 KB, all 81 checked
  return group;
},'');

const G3='amg3 bmw3 mus3 fer3 por3 mcl3 cor3 ast3 aud3 acu3 lam3',G4='mus4 amg4 bmw4 ast4 por4 mcl4',TCR='elan audt civt velo',GTP='p963 bmwh f499 valk cadg acug';
const SETS=[
'm2',
'mx5',
'caca',
'clio',
'mus4',
'kia cts',
'lgd',
'misr',
'euro',
'gr86 mx5 m2 clio',
'm2 clio gr86 mx5',
'bmw3 amg3 por3 fer3 aud3 cor3 mus3 mcl3 acu3 ast3 lam3',
'srf',
'elan civt velo audt',
'gr86',
'gr86 c420 clio elan civt velo audt vee veex skip mx5 m2 fr5',
'c420',
'fchl',
'por4 mcl4 ast4 amg4 bmw4 mus4',
'por4 mcl4 ast4 amg4 bmw4 mus4 elan civt velo audt',
'por4 mcl4 ast4 amg4 bmw4 mus4 lmp3',
'nzxt a90',
'pcup',
'lmp3',
'fgt2 hpd c6r dbr9',
'sr10',
'sr10 sstk bmw3 amg3 por3 fer3 aud3 cor3 mus3 mcl3 acu3 ast3 lam3 elan civt velo audt a90 caca f3 mx5 ff16 cts por4 mcl4 ast4 amg4 bmw4 mus4 lmp3',
'lmp3 por4 mcl4 ast4 amg4 bmw4 mus4',
'sccr scco',
'smus scam',
'bmwh cadg acug p963 f499 valk bmw3 amg3 por3 fer3 cor3 mus3 mcl3 acu3 ast3 lam3 lmp2',
'fgte f488 rsr m8 c8r',
'bmwh cadg acug p963 f499 valk lmp2 bmw3 amg3 por3 fer3 cor3 mus3 mcl3 acu3 ast3 lam3',
'lmp2',
'bmwh cadg acug p963 f499 valk',
'ff16',
'vee veex',
'f4',
'skip',
'usf',
'ir01',
'f3',
'sfl',
'nxt',
'l79',
'l49',
'sf23',
'ir18',
'mini',
'lgd',
'sstk ssc sse',
'arc arf art',
'lms',
'ngc ngf ngt cot sstk ssc sse trc trf trt trr g4c g4f n87c n87f n87b n87p',
'ip2k',
'skm',
'srx',
'nxt',
'trc trf trt trr',
'g4c g4f',
'g4gn',
'wmod',
'slm',
'n87c n87f n87b n87p',
'ir18',
'orc orf ors',
'slvc',
'spc',
'ngc ngf ngt',
'bmwh cadg acug p963 f499 valk lmp2 bmw3 amg3 por3 fer3 cor3 mus3 mcl3 acu3 ast3 lam3',
'w13',
'dmini',
'dss',
'micn',
'mic',
'dlgd',
's305',
'd358',
'dllm',
'dbbm',
'dmid',
's360',
'dplm',
'ump',
'omic omicn',
'u360',
'u410',
'dslm',
's410',
'xcar',
'p2l',
'beel',
'pro4',
'pro2',
'fies beet wrx',
'dw12',
'tr08'].map(s=>s.split(' '));

// category (s sports car, f formula, o oval, do dirt oval, dr dirt road, u unranked)|license|name|car set|track id per week|F=fixed setup O=open
// source: official 2027 S1 schedule PDF marks fixed series only in the title ("- Fixed"); every F and OF here matches those titles.
// The PDF has no setup field, so single-version series not titled Fixed take their flag from optimal-lap.gg (community); rookie series fixed per iRacing support "Graduating from Rookie Class".
// UNCONFIRMED: optimal-lap says the three GT3 Regional Tours are fixed; the PDF does not say, so they stay O.
const RAW=`s|R|BMW M2 Cup by Vero Motion|0|38.24.78.72.51.15.82.51.53.12.45.77|F
s|R|Global Mazda MX-5 Cup by Fanatec|1|38.24.78.72.51.15.82.51.53.12.45.77|F
s|D|BMW M Power Challenge|0|18.8.43.72.22.65.10.44.53.51.83.63|O
s|D|Caterham Academy Challenge|2|72.51.82.24.77.15.45.38.63.78.53.52|F
s|D|Clio Cup|3|51.8.66.78.53.27.72.33.63.46.52.68|F
s|D|Ford Mustang Challenge by Skip Barber|4|72.73.24.68.37.25.63.0.14.5.2.79|F
s|D|Global Sports Car Challenge by Fanatec|5|15.80.19.50.77.41.17.25.60.27.45.49|F
s|D|Legends Road Cup|6|60.77.24.78.72.38.12.8.37.63.53.13|F
s|D|Mission R Challenge|7|38.79.60.78.49.1.51.18.46.53.66.5|F
s|D|NASCAR Euro Series|8|36.60.15.69.41.27.51.48.63.19.0.22|F
s|D|Production Car Challenge by Sim-Lab|9|77.83.78.2.3.37.47.51.14.60.12.66|O
s|D|Production Endurance Challenge|10|77.83.78.2.3.37.47.51.14.60.12.66|O
s|D|Rain Master Challenge by Podium 1 (rain very likely)|11|18.8.43.72.22.65.10.44.53.51.83.63|F
s|D|Spec Racer Ford Challenge|12|24.25.53.60.52.1.12.8.65.46.31.69|O
s|D|TCR Virtual Challenge|13|53.51.25.46.77.5.21.27.78.59.0.49|OF
s|D|Toyota GR86 Cup by SIMAGIC|14|78.59.66.12.79.46.51.25.8.53.61.17|F
s|D|Track Day|15|83.53.40.8.39.36.17.31.47.6.18.51|O
s|C|Advanced Mazda MX-5 Cup by Heusinkveld|1|77.18.66.71.5.83.79.15.1.13.63.60|O
s|C|Caterham 420R Cup|16|27.53.83.8.21.31.36.68.22.45.18.17|O
s|C|Ferrari 296 Challenge|17|3.11.24.25.51.59.46.63.12.2.15.66|F
s|C|GT Endurance Series by Simucube|11|6.60.83.79.49.25.68.17.71.59.46.18|O
s|C|GT4 Falken Tyre Challenge|18|31.51.40.46.25.5.83.27.53.59.66.49|F
s|C|IMSA Michelin Pilot Challenge|19|.51..46..5..27..59..49|O
s|C|IMSA Sportscar Endurance Challenge|20|31..40..25..83..53..66.|O
s|C|IMSA Vintage Series|21|78.8.29.61.76.64.84.1.32.48.24.2|O
s|C|iRacing Porsche Cup by CONSPIT|22|48.5.73.79.22.16.27.80.14.19.53.67|OF
s|C|LMP3 Trophy|23|31.51.40.46.25.5.83.27.53.59.66.49|F
s|C|Proto-GT Challenge|24|60.12.66.48.25.61.17.46.79.18.1.78|O
s|C|Radical Esports Cup|25|19.78.34.39.70.50.3.24.1.76.30.46|F
s|C|Ring Meister by LVRY|26|50.50.50.50.50.50.50.50.50.50.50.50|F
s|C|Sports Car Challenge by Falken Tyre|27|31.51.40.46.25.5.83.27.53.59.66.49|O
s|C|Stock Car Brasil|28|5.83.22.10.65.38.53.18.2.23.61.12|F
s|C|Supercars Series|29|55.79.82.67.60.65.39.71.0.26.52.46|O
s|C|Supercars Series - Australian Servers|29|55.79.82.67.60.65.39.71.0.26.52.46|O
s|B|Global Endurance Tour|30|.83..11..44..4..5..17|O
s|B|GT Sprint Series by Simucube|11|6.60.83.79.49.25.68.17.71.59.46.18|O
s|B|GT3 Challenge Fixed by Fanatec|11|6.60.38.79.49.25.68.17.71.59.46.18|F
s|B|GT3 Regional Tour by SensitHaptics - Americas|11|78.60.39.41.71.25.60.79.70.80.20.11|O
s|B|GT3 Regional Tour by SensitHaptics - Europe|11|8.6.31.17.4.83.59.49.22.53.42.68|O
s|B|GT3 Regional Tour by SensitHaptics - Asia Pacific|11|51.73.30.52.43.0.77.55.82.65.46.67|O
s|B|GTE Sprint Series|31|18.25.5.46.66.60.59.68.79.22.4.80|O
s|B|IMSA Endurance Series|32|79..43..25..31..3..60.|O
s|B|LMP2 Challenge - Fixed|33|79.83.43.11.44.25.31.4.3.5.60.17|F
s|B|Prototype Challenge - Fixed|34|79.83.43.11.44.25.31.4.3.5.60.17|F
f|R|Formula 1600 Rookie Series by Asetek Racing|35|53.45.63.72.82.24.78.38.51.77.15.52|F
f|R|Formula Vee Series|36|53.45.63.72.82.24.78.38.51.77.15.52|F
f|D|FIA F4 Esports Regional Tour - America|37|38.66.11.72.79.41.60.78.71.7.38.19|F
f|D|FIA F4 Esports Regional Tour - Asia Pacific|37|82.73.65.77.55.43.46.51.0.67.52.30|F
f|D|FIA F4 Esports Regional Tour - Europe|37|53.59.27.24.68.18.31.45.64.44.69.83|F
f|D|FIA Formula 4 Challenge - Fixed|37|72.83.18.69.60.8.73.63.39.42.77.14|F
f|D|Motorsport UK FF 1600 Trophy|35|12.6.24.5.78.46.68.69.49.73.52.17|O
f|D|Skip Barber Race Series|38|72.48.46.53.78.61.24.79.51.17.15.26|O
f|D|US Open Wheel D - USF 2000 Series - Fixed|39|79.12.34.38.78.12.51.24.60.34.77.71|F
f|C|Dallara Formula iR|40|29.49.24.89.3.60.68.85.52.1.26.35|F
f|C|Formula C - Dallara F3 Series - by Thrustmaster|41|68.6.83.33.71.17.21.49.59.31.52.78|OF
f|C|Formula C - Super Formula Lights|42|14.1.18.6.66.78.60.21.45.68.80.17|OF
f|C|Indy NXT Road Series - Fixed|43|46.72.86.17.60.52.57.80.63.31.41.71|F
f|C|iRacing Lotus 79 Grand Prix Series|44|19.90.49.31.14.73.33.60.78.6.66.17|O
f|C|Lotus 49 Grand Prix Legends|45|50.4.38.42.44.25.41.58.30.66.52.68|O
f|B|Formula B - Super Formula Series|46|68.83.51.6.49.5.20.14.3.60.21.17|OF
f|B|INDYCAR Series|47|79.87.17.84.14.56.61.85.60.41.88.71|OF
o|R|Mini Stock Rookie Series|48|12.145.143.122.130.139.54.142.75.12.145.143|F
o|R|Rookie Legends Cup by Simshop|49|12.143.54.139.130.142.12.75.145.142.54.143|F
o|R|Rookie Street Stock Series by Fanatec - Fixed|50|12.145.143.122.130.139.54.142.75.12.145.143|F
o|D|ARCA Menards Series - Fixed|51|28.128.9.61.134.95.62.135.25.46.93.47|F
o|D|CARS Tour Late Model Stocks - Fixed|52|109.143.125.111.144.106.146.130.121.138.122.142|F
o|D|Draft Master Challenge by Simagic|53|124.124.124.124.124.124.25.25.25.25.25.25|F
o|D|Jr Open Wheel Oval Challenge|54|12.47.91.134.54.136.37.87.139.130.143.12|F
o|D|SK Modified Series - Fixed|55|142.91.54.144.75.141.130.106.122.135.12.121|F
o|D|SK Modified Weekly Series|55|142.91.54.144.75.141.130.106.122.135.12.121|O
o|D|SRX Series - Fixed|56|143.147.106.45.138.37.119.111.86.86.121.139|F
o|C|CARS Tour Late Model Stocks|52|109.143.125.111.144.106.146.130.121.138.122.142|O
o|C|Indy NXT Oval Series - Fixed|57|43.133.86.121.111.37.35.2.87.145.136.138|F
o|C|Legends Cup|49|54.53.142.35.130.9.145.6.93.12.122.133|O
o|C|NASCAR Class C Series - Fixed|58|110.124.62.11.128.140.146.85.29.25.29.71|F
o|C|NASCAR Gen 4 Cup Series - Fixed|59|74.128.87.140.60.35.32.25.62.137.29.134|F
o|C|NASCAR Gen 4 Grand National Series - Fixed|60|74.128.87.140.60.35.32.25.62.137.29.134|F
o|C|NASCAR Tour Modified Series|61|145.91.95.130.125.138.109.146.135.2.141.75|O
o|C|NASCAR Tour Modified Series - Fixed|61|145.91.95.130.125.138.109.146.135.2.141.75|F
o|C|Street Stock Series by Next Level Racing|50|91.142.96.12.93.130.12.86.95.133.139.111|F
o|C|Super Late Model Series|62|130.135.88.133.109.145.54.91.125.122.86.106|O
o|C|Super Late Model Series - Fixed|62|130.135.88.133.109.145.54.91.125.122.86.106|F
o|C|Winter iRacing NASCAR 87 Series|63|150.62.12.138.29.9.32.111....|F
o|C|Winter iRacing NASCAR Gen 4 Cup Series|59|140.112.12.138.29.9.32.84.25...|F
o|B|INDYCAR Series - Oval - Fixed|64|112.150.132.143.32.136.85.34.87.110.84.88|F
o|B|NASCAR 1987 Legends Cup - Fixed|63|151.9.140.28.25.137.25.132.138.62.124.12|F
o|B|NASCAR O'Reilly Auto Parts Series - Fixed|65|112.60.86.37.121.84.153.150.62.25.29.20|F
o|B|Silver Crown Cup|66|43.128.145.91.56.34.143.86.74.87.121.133|O
o|B|Sprint Car Cup|67|35.130.144.91.145.86.95.146.135.93.139.133|O
o|A|NASCAR Class A Series|68|35.112.62.13.86.128.43.84.29.25.29.20|O
o|A|NASCAR Class A Series - Fixed|68|35.112.62.13.86.128.43.84.29.25.29.20|F
s|A|IMSA iRacing Series - Fixed by GO Fast|69|79.83.43.11.44.25.31.4.3.5.60.17|F
s|A|IMSA iRacing Series by GO Fast|69|79.83.43.11.44.25.31.4.3.5.60.17|O
f|A|Formula A - Cosworth Cup Grand Prix|70|14.6.83.68.73.4.19.5.59.21.20.17|O
f|A|Formula A - Cosworth Cup Grand Prix - Fixed|70|14.6.83.68.73.4.19.5.59.21.20.17|F
do|R|Dirt Mini Stock Rookie Series|71|147.129.127.147.129.127.147.129.127.147.129.127|F
do|R|DIRTcar Street Stock Rookie by IMB Racewear|72|147.129.127.147.129.127.147.129.127.147.129.127|F
do|R|Micro Non Wing Sprint Car Rookie Series|73|127.129.127.129.127.129.127.129.127.129.127.129|F
do|R|Micro Winged Sprint Car Rookie|74|127.129.127.129.127.129.127.129.127.129.127.129|F
do|D|Dirt Legends Cup|75|119.127.117.147.103.129.131.127.100.147.114.129|O
do|D|DIRTcar 305 Sprint Car Series by Fanatec - Fixed|76|120.100.119.113.131.147.126.98.129.105.114.127|F
do|D|DIRTcar 358 Modified Series|77|114.147.123.103.129.131.99.127.126.113.119.98|F
do|D|DIRTcar Limited Late Model Series - Fixed|78|129.118.131.127.123.114.119.126.103.147.92.120|F
do|C|Big Block Modified Series|79|126.131.129.127.119.120.114.103.93.98.100.147|O
do|C|Big Block Modified Series - Fixed|79|126.131.129.127.119.120.114.103.93.98.100.147|F
do|C|Dirt Midget Cup|80|105.129.119.103.117.127.98.113.92.118.100.114|O
do|C|Dirt Midget Cup - Fixed|80|105.129.119.103.117.127.98.113.92.118.100.114|F
do|C|DIRTcar 360 Sprint Car Series|81|127.147.96.119.120.113.103.126.98.97.131.129|O
do|C|DIRTcar 360 Sprint Car Series - Fixed|81|127.147.96.119.120.113.103.126.98.97.131.129|F
do|C|DIRTcar Class C Dirt Street Stock Series - Fixed|72|98.123.100.103.119.105.131.126.114.120.129.9|F
do|C|DIRTcar Pro Late Model Series|82|119.129.99.127.147.126.120.114.92.131.118.98|O
do|C|DIRTcar Pro Late Model Series - Fixed|82|119.129.99.127.147.126.120.114.92.131.118.98|F
do|C|DIRTcar UMP Modified Series - Fixed|83|147.119.100.127.103.120.98.93.114.126.131.129|F
do|C|Outlaw Micro Showdown|84|94.94.117.117.127.127.96.96.117.117.129.129|O
do|C|USAC 360 Sprint Car Series|85|127.114.123.98.105.100.96.119.131.126.118.129|O
do|B|AMSOIL USAC Sprint Car|86|127.114.123.98.105.100.96.119.131.126.118.129|F
do|B|DIRTcar UMP Modified Series|83|147.119.100.127.103.120.98.93.114.126.131.129|O
do|B|World of Outlaws Late Model Series|87|98.123.100.103.119.105.131.126.114.120.129.9|O
do|B|World of Outlaws Late Model Series - Fixed|87|98.123.100.103.119.105.131.126.114.120.129.9|F
do|B|World of Outlaws Sprint Car Series|88|120.129.99.131.127.123.114.100.126.147.93.119|O
do|B|World of Outlaws Sprint Car Series - Fixed|88|120.129.99.131.127.123.114.100.126.147.93.119|F
dr|R|FIA Cross Car Championship|89|148.12.82.148.37.82.148.12.37.82.148.37|F
dr|R|Pro 2 Lite Off-Road Rookie Series|90|116.147.148.116.12.116.37.116.129.116.148.116|F
dr|R|VW Lite iRX Rookie Series|91|148.12.82.148.37.82.148.12.37.82.148.37|F
dr|D|Advanced Pro2 Lite Off Road Series|90|104.116.98.102.115.104.116.102.98.115.116.104|F
dr|D|iRX Volkswagen Beetle Lite Series|91|29.148.133.82.8.37.35.107.12.70.36.148|O
dr|D|Pro 4 Off-Road Series - Fixed|92|98.104.116.115.147.102.104.115.116.104.98.102|F
dr|C|Pro 2 Off-Road Series - Fixed|93|98.104.116.115.147.102.104.115.116.104.98.102|F
dr|C|Rallycross Series - Fixed|94|14.35.12.70.148.29.8.148.36.37.82.133|F
dr|B|Rallycross Series|94|133.14.35.12.70.148.29.8.148.107.37.82|O
u|R|Dallara DW12 Dash|95|12.74.25.56.128.47.88.124.84.85.87.89|F
u|R|NASCAR Carburetor Cup|68|124.12.29.128.25.84.124.12.29.128.89.25|F
u|R|NASCAR Pickup Cup|96|25.12.37.25.150.37.25.12.37.150.12.37|F`.split('\n').map(l=>{
  const [cat,lic,name,set,weeks,setup]=l.split('|');
  const w=weeks.split('.').map(x=>x===''?null:+x);
  return{cat,lic,name,cars:SETS[+set],weeks:w,setup};
});
// Ring Meister: a different car each week
const RING=['sr10','sstk ssc sse','bmw3 amg3 por3 fer3 aud3 cor3 mus3 mcl3 acu3 ast3 lam3','elan civt velo audt','a90','caca','f3','mx5','ff16','cts','por4 mcl4 ast4 amg4 bmw4 mus4','lmp3'].map(s=>s.split(' '));
RAW.filter(s=>s.name.startsWith('Ring Meister')).forEach(s=>s.byWeek=RING);
// Draft Master and Outlaw Micro Showdown change car every week too (official 2027 S1 PDF)
const DRAFT=['ngc ngf ngt','cot','sstk ssc sse','trc trf trt trr','g4c g4f','n87c n87f n87b n87p'].map(s=>s.split(' '));
RAW.filter(s=>s.name.startsWith('Draft Master')).forEach(s=>s.byWeek=DRAFT.concat(DRAFT));
RAW.filter(s=>s.name==='Outlaw Micro Showdown').forEach(s=>s.byWeek=Array.from({length:12},(_,w)=>[w%2?'omicn':'omic']));
// week 13 (9 Mar, after the 12 weeks counted here) of the three 13-week unranked series
const WEEK13={'Dallara DW12 Dash':32,'NASCAR Carburetor Cup':6,'NASCAR Pickup Cup':25};
const SERIES=RAW.filter(s=>s.weeks.filter(x=>x!==null).length>=4);
const LIC='RDCBA'; // licence classes, lowest first



// ---- helpers shared by every page ----
const SEASON={label:'2027 Season 1',start:Date.UTC(2026,11,15),weeks:12,end:'8 March 2027'};
// new-member offer. The last one (40% off, source: https://www.iracing.com/holiday-sale/) ended 21 Dec 2026 and its text is gone from the pages.
// For a new offer: set pct and ends (the day after it ends), and mark its text in the pages data-offer; site.js hides that text from ends on.
const OFFER={pct:40,ends:Date.UTC(2026,11,22)};
const money=n=>'$'+(Math.round(n*100+1e-6)/100).toFixed(2);
// a price tag: amber price or green "Free"
const tag=p=>p?`<span class="price">${money(p)}</span>`:'<span class="free">Free</span>';
// photo tile image: hotlinked, lazy, falls back to a plain tile (assets/site.js listens for errors)
// deco=true gives alt="" for a photo that sits next to its own caption, so a screen reader says the name once
const photo=(o,cls='',big=false,deco=false)=>`<img class="ph${cls?' '+cls:''}" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${big?o.big:o.img}" ${big?`data-fallback="${o.img}" `:o.small?`srcset="${o.small} 350w, ${o.img} 1024w" sizes="${cls==='mini'?'112px':'(max-width: 35rem) calc(100vw - 32px), 280px'}" `:''}alt="${deco?'':esc(o.name)}">`;
// Car packs: one purchase unlocks every car in `ids`, and `price` is paid once. Only the two packs iRacing states in words.
// source: https://www.iracing.com/iracing-101-new-street-stocks/ ("receive both cars in the purchase as a 2-for-1 deal") and
// https://support.iracing.com/support/solutions/articles/31000179517-2026-season-4-initial-release-notes-2026-09-09-01- ("BOTH cars ship in the same package").
// source: the price is iRacing's standard new-car price, $11.95 (https://support.iracing.com/support/solutions/articles/31000140123-how-much-does-it-cost-to-use-iracing):
// derived, not read from the store (login only), UNCONFIRMED. Packs the report lists as UNCONFIRMED (Ford GT, SK/Tour Modified, Gen 4, Xfinity, Pro trucks) are not here.
const PACKS=[
  {ids:['ssc','sse'],price:11.95,name:'Street Stock Casino + Eagle'},
  {ids:['c420','caca'],price:11.95,name:'Caterham 420R + Academy'},
];
const packOf=c=>PACKS.find(p=>p.ids.includes(c));
// a car plus the cars that come in the same purchase
const withPacks=ids=>[...new Set([...ids].flatMap(c=>packOf(c)?.ids||[c]))];
function cost(carIds,trackIds){
  const packs=new Set(),cars=[...carIds].filter(c=>{const k=packOf(c);if(!k)return true;if(packs.has(k))return false;packs.add(k);return true});
  const prices=cars.map(c=>packOf(c)?.price??CARS[c].price).concat([...trackIds].map(t=>TRACKS[t].price)).filter(p=>p>0);
  const big=prices.filter(p=>p>5),sum=a=>a.reduce((x,y)=>x+y,0);
  const rate=big.length>=6?.15:big.length>=3?.10:0;
  return{items:prices.length,full:sum(prices),rate,total:sum(prices)-sum(big)*rate};
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const PLANS=[
  {name:'Free start: no purchase',why:'Race the free cars until you reach D.',cars:['m2','mx5','gr86'],tracks:[],cat:'s'},
  {name:'Recommended: GT3, a race every week',why:'At least one B-class GT3 race in all 12 weeks. 6 weeks of the GT3 Challenge Fixed.',cars:['amg3'],tracks:[25,60,68,49,46],cat:'s'},
  {name:'Cheapest full GT3 season: Asia Pacific tour',why:'8 weeks of one B series (all that counts) using 4 free tracks. Runs every hour; check the grid size at your time of day.',cars:['amg3'],tracks:[46,73,43,65],cat:'s'},
  {name:'GT3, 8 weeks of the main B series',why:'8 weeks of GT3 Challenge Fixed and 7 of GT Sprint.',cars:['amg3'],tracks:[25,60,68,49,46,6,17],cat:'s'},
  {name:'Formula free start: no purchase',why:'Raise your formula Safety Rating in the free cars first.',cars:['ff16','vee'],tracks:[],cat:'f'},
  {name:'Formula, B ready: Super Formula SF23',why:'6 weeks of Super Formula on tracks GT3 also uses.',cars:['sf23'],tracks:[68,83,6,17,60],cat:'f'},
  {name:'SF23, 8 weeks (full championship)',why:'The championship counts your best 8 weeks.',cars:['sf23'],tracks:[68,83,6,17,60,49,5],cat:'f'},
  {name:'SF23: every track of the season',why:'Series: Formula B - Super Formula (Open and Fixed), class B. All 12 weeks: these 11 tracks plus free Okayama (week 3), listed in week order.',cars:['sf23'],tracks:[68,83,6,49,5,20,14,3,60,21,17],cat:'f'},
  {name:'Formula C bridge: Super Formula Lights',why:'A C-class car, 7 weeks with its 2 free tracks.',cars:['sfl'],tracks:[6,60,68,17,18],cat:'f'},
  {name:'Sports + Formula, B ready',why:'GT3 and Super Formula SF23 sharing five tracks.',cars:['amg3','sf23'],tracks:[6,17,68,60,49],cat:''}, // shown under both
  // new plans go last: the home page links planner/#plan=<index>
  {name:'Oval free start: no purchase',why:'The free oval cars: Mini Stock, Legends and Street Stock.',cars:['mini','lgd','sstk'],tracks:[],cat:'o'},
  {name:'Dirt oval free start: no purchase',why:'The free dirt cars: Mini Stock, Street Stock, Legends and the Micro sprint cars.',cars:['dmini','dss','dlgd','mic','micn'],tracks:[],cat:'do'},
  {name:'Dirt road free start: no purchase',why:'The free off-road cars: Pro 2 Lite, VW Beetle Lite and the FIA Cross Car.',cars:['p2l','beel','xcar'],tracks:[],cat:'dr'},
  {name:'Unranked free start: no purchase',why:'The two free cars of the unranked series, the Dallara DW12 and the 2008 NASCAR Truck. The Carburetor Cup needs a Next Gen Cup car.',cars:['dw12','tr08'],tracks:[],cat:'u'},
];
// the cars a series takes, with whole classes shortened to "any GT3"
function carParts(s){
  let rest=s.cars;const parts=[];
  for(const [label,ids] of [['GT3',G3],['GT4',G4],['TCR',TCR],['GTP',GTP]]){
    const all=ids.split(' '),out=all.filter(c=>!rest.includes(c));
    if(out.length>1)continue;
    parts.push(out.length?`${label} (not ${CARS[out[0]].name})`:'any '+label);
    rest=rest.filter(c=>!all.includes(c));
  }
  return parts.concat(rest.map(c=>CARS[c].name));
}
const needs=s=>{const p=carParts(s);return p.length>3?`${p.slice(0,3).join(', ')} +${p.length-3} more`:p.join(' or ')};
// cheapest way to reach `need` race weeks: free tracks first, then the paid track that fills most weeks
function plan(s,need){
  const count=new Map();
  s.weeks.forEach(t=>t!==null&&count.set(t,(count.get(t)||0)+1));
  const total=s.weeks.filter(t=>t!==null).length;
  need=Math.min(need,total);
  const popular=t=>SERIES.filter(x=>x.weeks.includes(t)).length;
  let covered=0;
  for(const [t,n] of count)if(TRACKS[t].price===0)covered+=n;
  const free=covered,buy=new Set();
  const paid=[...count.keys()].filter(t=>TRACKS[t].price>0).sort((a,b)=>count.get(b)-count.get(a)||popular(b)-popular(a));
  for(const t of paid){
    if(covered>=need)break;
    (t===NCOMBINED?[NGP,NORD]:[t]).forEach(x=>buy.add(x));
    covered+=count.get(t);
  }
  const car=s.cars.find(c=>CARS[c].price===0)||s.cars[0];
  return{car,buy,free,need,total,price:cost([car],buy).total};
}
const weekDate=w=>new Date(Date.UTC(2026,11,15+7*w)).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
