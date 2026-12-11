// Car specs and track facts for the cars and tracks pages. Sources: iRacing's car pages and the community iRacing wiki (iracing.fandom.com), read 10 Dec 2026.
// A value with no source is left empty and not shown. Power and weight change with Balance of Performance.
// car id|hp|kg|drivetrain|class
const SPECS=Object.fromEntries(`amg3|550|1285|RWD front-engine|GT3
bmw3|590||RWD front-engine|GT3
mus3|||RWD front-engine|GT3
fer3|600|1350|RWD mid-engine|GT3
por3|565|1250|RWD rear-engine|GT3
mcl3|710|1283|RWD mid-engine|GT3
cor3|||RWD mid-engine|GT3
ast3|600|1330|RWD front-engine|GT3
aud3|585|1235|RWD mid-engine|GT3
acu3|520|1320|RWD mid-engine|GT3
lam3|525||RWD mid-engine|GT3
mus4|500|1470|RWD front-engine|GT4
amg4|544|1390|RWD front-engine|GT4
bmw4|530|1532|RWD front-engine|GT4
ast4|||RWD front-engine|GT4
por4|425|1320|RWD mid-engine|GT4
mcl4|||RWD mid-engine|GT4
p963|670|1030|RWD hybrid|GTP (LMDh)
bmwh|640|1030|RWD hybrid|GTP (LMDh)
f499|671|1120|RWD + front-axle hybrid (AWD above 190 km/h)|GTP (LMH)
valk|670|1016|RWD|GTP (LMH)
cadg|670|1030|RWD hybrid|GTP (LMDh)
acug|670|1030|RWD hybrid|GTP (LMDh)
lmp2|||RWD mid-engine|LMP2
lmp3|460|950|RWD mid-engine|LMP3
sr10|431|725|RWD mid-engine|Prototype (Radical)
hpd|480|825|RWD rear-engine|LMP2 (legacy)
pcup|512|1300|RWD rear-engine|Cup (one-make)
fchl|700|1330|RWD mid-engine|Cup (one-make)
misr|1088|1500|AWD|Electric GT
elan|350||FWD front-engine|TCR
velo|||FWD front-engine|TCR
audt|340|1300|FWD front-engine|TCR
civt|340||FWD front-engine|TCR
clio|200|1030|FWD front-engine|Cup (one-make)
c420|210|635|RWD front-engine|Club sports car
caca|130|635|RWD front-engine|Club sports car
scam|600|1340|RWD front-engine|Supercars Gen3
smus|600|1340|RWD front-engine|Supercars Gen3
sccr|550||RWD front-engine|Stock Car Pro
scco|550||RWD front-engine|Stock Car Pro
euro|400|1330|RWD front-engine|Euro NASCAR
old1|510|1260|RWD rear-engine|Cup (one-make)
fgte|530|1245|RWD mid-engine|GTE
f488|490|1260|RWD mid-engine|GTE
m8|500|1197|RWD front-engine|GTE
c8r|500||RWD mid-engine|GTE
rsr|510|1235|RWD mid-engine|GTE
dbr9|608|1170|RWD front-engine|GT1
c6r|590|1100|RWD front-engine|GT1
fgt2||1237|RWD mid-engine|GT2/GT3 (classic)
nzxt|806|953|RWD mid-engine|IMSA GTP (1980s)
a90|710|1206|AWD front-engine|IMSA GTO (1980s)
fr5|325|1633|RWD front-engine|Club sports car
ruf|500|1202|RWD rear-engine|Club sports car
m2|313|1575|RWD front-engine|Cup (one-make)
mx5|155|892|RWD front-engine|Cup (one-make)
gr86|||RWD front-engine|Cup (one-make)
srf|105|758|RWD mid-engine|Spec racer
sr8|380|650|RWD mid-engine|Prototype (Radical)
cts|460|1452|RWD front-engine|Club sports car
kia|380|1361|FWD front-engine|Touring car
lgd|122|500|RWD front-engine|Legends
m10c|172|1179|RWD front-engine|Cup (one-make)
m10r|172|1179|RWD front-engine|Cup (one-make)
sstk|375|1542|RWD front-engine|Street stock
sf23|550|670|RWD mid-engine|Super Formula
sfl|275|584|RWD mid-engine|Super Formula Lights
f3|||RWD mid-engine|F3
nxt|450|644|RWD mid-engine|Indy NXT
ir18|700|735|RWD mid-engine|IndyCar
ir01|900|600|RWD mid-engine|F1-style (fictional)
w13|1070|795|RWD mid-engine|F1
f4|||RWD mid-engine|F4
usf|175||RWD mid-engine|USF 2000
skip|150|567|RWD mid-engine|Formula 2000
l49|406|530|RWD mid-engine|Classic F1
l79|475|575|RWD mid-engine|Classic F1
veex|85|374|RWD rear-engine|Formula Vee
ff16|116|504|RWD mid-engine|Formula Ford
vee|||RWD rear-engine|Formula Vee`.split('\n').map(l=>{const [id,hp,kg,drive,cls]=l.split('|');return[id,{hp:hp&&+hp,kg:kg&&+kg,drive,cls}]}));
// track name|km of the longest layout|corners (range across layouts)|type|layouts
const TRACK_FACTS=Object.fromEntries(`Adelaide|3.24|14|street|1
Algarve|4.68|15-16|road|4
Mexico City|4.3|4-19|road|7
Mugello|5.25|7-15|road|2
Imola|4.94|17-22|road|2
Interlagos|4.31|15-16|road|2
Monza|10|4-15|road|9
Barber|3.83|16|road|1
Brands Hatch|3.91|6-9|road|2
Bristol|0.86|4|short oval|2
Cadwell Park|3.51|8-18|road|4
CTMP (Mosport)|3.96|10|road|1
Charlotte|3.89|4-17|oval|8
Chicago Street|3.44|12|street|2
Barcelona|4.73|7-16|road|5
Lédenon|3.15|15|road|1
Magny-Cours|4.41|17|road|1
Spa|7|19-21|road|7
Le Mans|13.63|14-33|road|3
Montréal|4.36|14|road|1
COTA|5.51|6-20|road|4
Zandvoort|4.32|6-14|road|9
Zolder|4.01|10|road|2
Jerez|4.43|13-15|road|2
Navarra|3.93|5-15|road|3
Daytona|5.74|4-14|superspeedway|9
Belle Isle|3.8|14|street|1
Donington|4.02|10-12|road|2
Dover|1.61|4|oval|1
Atlanta (EchoPark)|4.1|4-12|superspeedway|4
Fuji|4.55|14-16|road|2
Hockenheim|4.57|7-21|road|10
Homestead|3.7|4-14|oval|4
Hungaroring|4.38|14|road|1
Indianapolis|4.22|4-16|superspeedway|7
Iowa|2.09|4-8|short oval|5
Knockhill|2.09|3-10|road|5
Phoenix (legacy)|2.43|4-13|oval|2
Lime Rock|2.48|7-11|road|5
Long Beach|3.17|11|street|1
Miami|5.41|13-19|street|5
Mid-Ohio|3.86|2-15|road|5
Misano|4.2|16|road|5
Motegi|4.8|4-14|road|4
Aragón|5.34|12-18|road|7
Oschersleben|3.7|8-14|road|4
Bathurst|6.21|23|street|1
New Hampshire|2.56|4-14|oval|5
Nürburgring Combined|25.94|164-170|road|4
Nürburgring GP|5.15|7-16|road|6
Nordschleife|20.82|154|road|2
Okayama|3.72|7-11|road|2
Oran Park|2.61|6-12|road|6
Oulton Park|4.33|10-17|road|8
Oxford Plains|0.6|4|short oval|1
Phillip Island|4.44|12|road|1
Pocono|4.02|3|superspeedway|1
Portland|3.16|9-12|road|2
Coronado|5.47|16|street|1
Red Bull Ring|4.32|5-10|road|3
Road America|6.51|6-14|road|4
Road Atlanta|4.09|10-14|road|3
Rockingham|2.57|4-10|oval|5
Rudskogen|3.25|14|road|1
Sachsenring|3.67|13|road|1
Sandown|3.11|13|road|1
Sebring|5.95|9-17|road|3
The Bend|7.77|7-35|road|7
Silverstone||6-19|road|3
Snetterton|4.78|6-13|road|3
Sonoma|4.07|12|road|9
St. Petersburg|2.9|14|street|1
Summit Point|3.19|7-10|road|6
Suzuka|5.82|9-17|road|5
Texas|2.41|4|oval|2
Thompson|1.01|4|short oval|1
Thruxton|3.79|13|road|1
Tsukuba||4-11|road|7
VIR|6.55|10-23|road|5
Watkins Glen|5.55|7-11|road|4
Laguna Seca|3.6|11|road|1
Willow Springs|4.02|9|road|1
Winton|3|10-12|road|2
Paul Ricard|5.84|7-15|road|10
Auto Club|4.51|4-21|oval|4
Kentucky|2.41|4|oval|1
Milwaukee Mile|1.63|4-10|oval|2
Gateway|2.57|4-10|oval|2
Phoenix|1.64|4|oval|2
iRacing Superspeedway|4.83|4|superspeedway|1
Silverstone 2008 (legacy)|5.14|6-17|road|5
Winchester|0.8|4|short oval|1
Huset's|0.61|4|dirt oval|1
Oswego|1.01|4|short oval|2
Millbridge|0.27|4|dirt oval|1
Slinger|0.45|4|short oval|2
Kern|0.8|4|short oval|2
Lincoln Speedway|0.6|4|dirt oval|1
Lucas Oil Speedway|1.83|4-10|dirt oval|2
Port Royal|0.87|4|dirt oval|1
I-55|0.54|4|dirt oval|1
LA Coliseum|0.4|4|short oval|1
Bark River|2.41|12|dirt road|1
Cedar Lake|0.6|4|dirt oval|1
Crandon|2.49|4-8|dirt road|2
Fairbury|0.45|4|dirt oval|1
Hickory|0.58|4|short oval|1
Lånkebanen (Hell RX)|1.08|7-8|rallycross|5
Mount Washington|12.23|138|hillclimb|2
Nashville Fairgrounds|0.96|4|short oval|2
Nashville Superspeedway|2.14|4|oval|1
North Wilkesboro|1.01|4|short oval|2
Texas 2009 (legacy)|5.51|4-10|oval|6
Weedsport|0.6|4|dirt oval|1
Lernerville|0.64|4|dirt oval|1
Firebird|1.13|5|dirt road|1
Wild West|1.45|4|dirt road|1
Chili Bowl|0.64|4|dirt oval|1
Kokomo|0.47|4|dirt oval|2
Eldora|0.8|4|dirt oval|1
Knoxville|0.9|4|dirt oval|1
Myrtle Beach|0.9|4|short oval|1
Southern National|0.64|4|short oval|1
Williams Grove|0.8|4|dirt oval|1
Talladega|4.28|4|superspeedway|1
The Bullring|0.61|4|short oval|1
Volusia|0.8|4|dirt oval|1
Limaland|0.48|4|dirt oval|1
Michigan|3.22|4|superspeedway|1
Lanier (dirt)|0.6|4|dirt oval|1
South Boston|0.64|4|short oval|1
Charlotte Dirt Track|0.71|4|dirt oval|1
Kansas|3.81|4-6|oval|3
Indianapolis Raceway Park|1.1|4|short oval|1
Darlington|2.2|4|oval|1
New Smyrna|0.77|4|short oval|1
Richmond|1.21|4|short oval|1
Las Vegas|3.54|4-12|oval|6
Martinsville|0.85|4|short oval|1
Concord|0.72|3|short oval|1
Chicagoland|2.45|4|oval|1
Stafford|0.8|4|short oval|2
Lanier|0.6|4|short oval|1
USA International|1.21|4|short oval|1
Irwindale|0.8|4|short oval|5
Langley|0.64|4|short oval|1
Five Flags|0.8|4|short oval|1
USA International (dirt)|1.21|4|dirt oval|1
Daytona Rallycross|1.38|8-9|rallycross|4
Centripetal Circuit|0.2|1|short oval|1
Pocono 2009 (legacy)|4.02|3-13|superspeedway|5
Michigan 2009 (legacy)|3.22|4|superspeedway|1
New Jersey Motorsports Park|3.62|14-18|road|4
Kentucky 2011 (legacy)|2.41|4|oval|2`.split('\n').map(l=>{const [n,km,corners,type,layouts]=l.split('|');return[n,{km:km&&+km,corners,type,layouts:+layouts}]}));
