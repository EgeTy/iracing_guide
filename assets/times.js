// How often each series races and how long a race is, from the official 2027 S1 schedule PDF (checked 11 Dec 2026).
// name|how often|usual length|length per week (; between weeks, only when it changes). Winter series start at site week 1 = PDF week 6.
const RACE_TIMES=Object.fromEntries(`BMW M2 Cup by Vero Motion|Races every 30 minutes at :15 & :45|12 mins|
Global Mazda MX-5 Cup by Fanatec|Races every 30 minutes at :00 & :30|12 mins|
BMW M Power Challenge|Races every hour at :15 past|15 mins|
Caterham Academy Challenge|Races every hour at :00|15 mins|
Clio Cup|Races every hour at :00|15 mins|
Ford Mustang Challenge by Skip Barber|Races every hour at :45 past|15 mins|
Global Sports Car Challenge by Fanatec|Races every hour at :30 past|25 mins|25 mins;25 mins;25 mins;4 laps;25 mins;25 mins;35 mins;25 mins;25 mins;25 mins;25 mins;25 mins
Legends Road Cup|Races every hour at :30 past|15 mins|
Mission R Challenge|Races every 2 hours on the hour|20 mins|
NASCAR Euro Series|Races every hour at :15 after|20 mins|20 mins;20 mins;20 mins;20 mins;20 mins;20 mins;20 mins;3 laps;20 mins;20 mins;20 mins;20 mins
Production Car Challenge by Sim-Lab|Races every hour at :30 past|25 mins|
Production Endurance Challenge|Races Friday at 19 GMT, Saturday at 7 GMT, Sunday at 18 GMT|120 mins|
Rain Master Challenge by Podium 1 (rain very likely)|Races every hour at :15|15 mins|
Spec Racer Ford Challenge|Races every hour at :45 past|13 laps|13 laps;12 laps;13 laps;10 laps;20 laps;13 laps;19 laps;29 laps;19 laps;10 laps;22 laps;12 laps
TCR Virtual Challenge|Races every 2 hours at :45|20 mins|
Toyota GR86 Cup by SIMAGIC|Races every 30 minutes at :15 and :45 past|15 mins|
Track Day|Open Qualifier every hour at :15 after - Race every hour at :45 after|25 mins|
Advanced Mazda MX-5 Cup by Heusinkveld|Races every hour at :15 past|30 mins|
Caterham 420R Cup|Races every hour at :30|20 mins|
Ferrari 296 Challenge|Races every hour at :15 after|20 mins|
GT Endurance Series by Simucube|Races Saturdays 9 and 19 GMT and Sundays 17 GMT|180 mins|
GT4 Falken Tyre Challenge|Races every 2 hours at :30 past|20 mins|
IMSA Michelin Pilot Challenge|Races every other Saturday at 4 & 15 GMT and Sunday at 0 GMT, 20 GMT|120 mins|
IMSA Sportscar Endurance Challenge|Races every other Saturday at 4 & 15 GMT and Sunday at 0 GMT, 20 GMT|120 mins|
IMSA Vintage Series|Races every 2 hours on the hour|40 mins|40 mins;40 mins;40 mins;60 mins;40 mins;40 mins;40 mins;40 mins;40 mins;60 mins;40 mins;40 mins
iRacing Porsche Cup by CONSPIT|Races every 2 hours at :45 past|16 laps|3 laps;16 laps;13 laps;14 laps;17 laps;16 laps;16 laps;19 laps;15 laps;16 laps;16 laps;9 laps
LMP3 Trophy|Races every 2 hours at :30 past|20 mins|
Proto-GT Challenge|Races every 2 hours at :45 past|30 mins|30 mins;30 mins;30 mins;4 laps;50 mins;30 mins;30 mins;30 mins;30 mins;50 mins;30 mins;30 mins
Radical Esports Cup|Races every 2 hours on the hour|15 laps|17 laps;15 laps;19 laps;20 laps;18 laps;4 laps;15 laps;16 laps;15 laps;23 laps;16 laps;13 laps
Ring Meister by LVRY|Races on every hour on the hour / Qualifying every hour at :30|3 laps|
Sports Car Challenge by Falken Tyre|Races every 2 hours at :30 past|30 mins|
Stock Car Brasil|Races every 2 hours at :45|20 mins|
Supercars Series|Races every 2 hours at :15 past|26 laps|26 laps;32 laps;26 laps;21 laps;19 laps;35 laps;30 laps;31 laps;29 laps;27 laps;36 laps;17 laps
Supercars Series - Australian Servers|Races every 2 hours at :15 past|26 laps|26 laps;32 laps;26 laps;21 laps;19 laps;35 laps;30 laps;31 laps;29 laps;27 laps;36 laps;17 laps
Global Endurance Tour|Races every other Saturday at 7, 18 GMT and Sunday at 14 GMT|360 mins|
GT Sprint Series by Simucube|Races every 2 hours on the hour|40 mins|
GT3 Challenge Fixed by Fanatec|Races every 2 hours at :15 past|20 mins|
GT3 Regional Tour by SensitHaptics - Americas|Races every hour at :45 past|20 mins|
GT3 Regional Tour by SensitHaptics - Europe|Races every hour at :45 past|20 mins|
GT3 Regional Tour by SensitHaptics - Asia Pacific|Races every hour at :45 past|20 mins|
GTE Sprint Series|Races every 2 hours on the hour|45 mins|45 mins;60 mins;45 mins;45 mins;45 mins;45 mins;45 mins;60 mins;45 mins;45 mins;45 mins;45 mins
IMSA Endurance Series|Races every other Saturday at 2, 7, 18 GMT and Sunday at 14 GMT|160 mins|
LMP2 Challenge - Fixed|Races every 2 hours at :00|20 mins|
Prototype Challenge - Fixed|Races every 2 hours at :00|20 mins|
Formula 1600 Rookie Series by Asetek Racing|Races every 30 minutes at :15 & :45|12 mins|
Formula Vee Series|Races every 30 minutes at :00 & 30|12 mins|
FIA F4 Esports Regional Tour - America|Races every hour at :15|15 mins|
FIA F4 Esports Regional Tour - Asia Pacific|Races every hour at :30|15 mins|
FIA F4 Esports Regional Tour - Europe|Races every hour at :45|15 mins|
FIA Formula 4 Challenge - Fixed|Races every hour at :00|15 mins|
Motorsport UK FF 1600 Trophy|Races every hour at :45|20 mins|
Skip Barber Race Series|Races at every hour at :15|15 laps|23 laps;3 laps;10 laps;16 laps;15 laps;22 laps;12 laps;12 laps;14 laps;8 laps;15 laps;14 laps
US Open Wheel D - USF 2000 Series - Fixed|Races every hour at :30|13 laps|13 laps;60 laps;9 laps;18 laps;11 laps;13 laps;10 laps;14 laps;13 laps;10 laps;45 laps;12 laps
Dallara Formula iR|Races every 2 hours on the hour|30 mins|80 laps;30 mins;30 mins;50 laps;30 mins;30 mins;30 mins;80 laps;30 mins;30 mins;30 mins;100 laps
Formula C - Dallara F3 Series - by Thrustmaster|Races every 2 hours at :15 past|25 mins|
Formula C - Super Formula Lights|Races every 2 hours at :45 past|30 mins|
Indy NXT Road Series - Fixed|Races every hour at :00|11 laps|11 laps;20 laps;21 laps;10 laps;11 laps;21 laps;20 laps;17 laps;18 laps;14 laps;18 laps;19 laps
iRacing Lotus 79 Grand Prix Series|Races every 2 hours at :30 past|25 laps|25 laps;22 laps;20 laps;25 laps;25 laps;21 laps;23 laps;21 laps;23 laps;23 laps;21 laps;18 laps
Lotus 49 Grand Prix Legends|Races every 2 hours at :30 past|21 laps|7 laps;20 laps;41 laps;21 laps;21 laps;47 laps;24 laps;16 laps;21 laps;17 laps;32 laps;35 laps
Formula B - Super Formula Series|Races every 2 hours at :30 past|21 laps|22 laps;21 laps;28 laps;24 laps;22 laps;28 laps;21 laps;26 laps;25 laps;21 laps;27 laps;19 laps
INDYCAR Series|Races every 2 hours on the hour|37 laps|37 laps;125 laps;21 laps;100 laps;31 laps;80 laps;35 laps;133 laps;32 laps;41 laps;150 laps;46 laps
Mini Stock Rookie Series|Races every 30 minutes at :15 and :45|35 laps|15 laps;35 laps;35 laps;35 laps;35 laps;35 laps;35 laps;35 laps;35 laps;15 laps;35 laps;35 laps
Rookie Legends Cup by Simshop|Races every 30 minutes|40 laps|40 laps;30 laps;40 laps;30 laps;30 laps;40 laps;40 laps;30 laps;40 laps;40 laps;40 laps;30 laps
Rookie Street Stock Series by Fanatec - Fixed|Races every 30 minutes|40 laps|20 laps;40 laps;40 laps;40 laps;40 laps;40 laps;40 laps;40 laps;40 laps;20 laps;40 laps;40 laps
ARCA Menards Series - Fixed|Races hourly at :45 past|40 laps|40 laps;25 laps;50 laps;15 laps;35 laps;55 laps;40 laps;40 laps;20 laps;10 laps;40 laps;35 laps
CARS Tour Late Model Stocks - Fixed|Races at 15 past every 2 hours|60 laps|60 laps;55 laps;65 laps;60 laps;60 laps;65 laps;60 laps;65 laps;55 laps;60 laps;65 laps;65 laps
Draft Master Challenge by Simagic|Races every hour on the hour|16 laps|16 laps;16 laps;16 laps;16 laps;16 laps;16 laps;18 laps;18 laps;18 laps;18 laps;18 laps;18 laps
Jr Open Wheel Oval Challenge|Races every hour at :45|65 laps|60 laps;30 laps;65 laps;25 laps;65 laps;40 laps;30 laps;25 laps;65 laps;65 laps;40 laps;30 laps
SK Modified Series - Fixed|Races every 2 hours on the hour|40 laps|
SK Modified Weekly Series|Races every 2 hours on the hour|40 laps|
SRX Series - Fixed|Every hour on the :30|30 laps|45 laps;30 laps;60 laps;10 laps;50 laps;30 laps;40 laps;50 laps;12 laps;30 laps;50 laps;55 laps
CARS Tour Late Model Stocks|Races at 15 past every 2 hours|95 laps|95 laps;90 laps;100 laps;95 laps;95 laps;100 laps;95 laps;100 laps;95 laps;95 laps;105 laps;100 laps
Indy NXT Oval Series - Fixed|Races every hour at :30|55 laps|40 laps;75 laps;55 laps;100 laps;80 laps;55 laps;65 laps;55 laps;45 laps;100 laps;70 laps;100 laps
Legends Cup|Races hourly at the top of the hour|40 laps|25 laps;10 laps;40 laps;40 laps;40 laps;30 laps;35 laps;15 laps;35 laps;40 laps;40 laps;30 laps
NASCAR Class C Series - Fixed|Races every hour at :15 past|40 laps|42 laps;25 laps;50 laps;15 laps;30 laps;40 laps;55 laps;40 laps;40 laps;25 laps;40 laps;17 laps
NASCAR Gen 4 Cup Series - Fixed|Races every 2 hours at :30|80 laps|80 laps;60 laps;75 laps;80 laps;22 laps;100 laps;80 laps;50 laps;100 laps;80 laps;80 laps;85 laps
NASCAR Gen 4 Grand National Series - Fixed|Races every 2 hours at :30|50 laps|50 laps;35 laps;45 laps;50 laps;13 laps;75 laps;50 laps;35 laps;60 laps;50 laps;50 laps;55 laps
NASCAR Tour Modified Series|Races every 2 hours on the hour|80 laps|85 laps;70 laps;100 laps;80 laps;85 laps;80 laps;75 laps;75 laps;80 laps;50 laps;80 laps;75 laps
NASCAR Tour Modified Series - Fixed|Races every 2 hours on the hour|80 laps|85 laps;70 laps;100 laps;80 laps;85 laps;80 laps;75 laps;75 laps;80 laps;50 laps;80 laps;75 laps
Street Stock Series by Next Level Racing|Races on the hour every hour|50 laps|50 laps;50 laps;50 laps;25 laps;50 laps;50 laps;15 laps;30 laps;50 laps;50 laps;50 laps;50 laps
Super Late Model Series|Races every 2 hours at :15 past|85 laps|85 laps;85 laps;65 laps;85 laps;85 laps;85 laps;85 laps;85 laps;85 laps;85 laps;65 laps;85 laps
Super Late Model Series - Fixed|Races every 2 hours at :15 past|65 laps|65 laps;65 laps;45 laps;65 laps;65 laps;65 laps;65 laps;65 laps;65 laps;65 laps;45 laps;65 laps
Winter iRacing NASCAR 87 Series|Thursday 2 and 19 GMT, Sat 2 GMT, and Sun 15 GMT|200 laps|100 laps;246 laps;200 laps;250 laps;167 laps;250 laps;134 laps;200 laps;200 laps
Winter iRacing NASCAR Gen 4 Cup Series|21 GMT Wed, 2 GMT Fri, 10 and 17 GMT Sat, 2 GMT Mon|134 laps|134 laps;167 laps;200 laps;250 laps;167 laps;250 laps;134 laps;125 laps;200 laps
INDYCAR Series - Oval - Fixed|Races every hour at :15 past|75 laps|75 laps;45 laps;75 laps;130 laps;75 laps;115 laps;75 laps;50 laps;80 laps;85 laps;60 laps;100 laps
NASCAR 1987 Legends Cup - Fixed|Races every 2 hours at the :30|90 laps|90 laps;125 laps;90 laps;90 laps;50 laps;90 laps;20 laps;90 laps;100 laps;50 laps;90 laps;90 laps
NASCAR O'Reilly Auto Parts Series - Fixed|Races every odd 2 hours on the hour|90 laps|90 laps;25 laps;80 laps;100 laps;150 laps;65 laps;90 laps;55 laps;100 laps;60 laps;90 laps;29 laps
Silver Crown Cup|Races every 2 hours at :45|80 laps|67 laps;40 laps;90 laps;90 laps;40 laps;40 laps;80 laps;80 laps;67 laps;70 laps;80 laps;80 laps
Sprint Car Cup|Races every 2 hours on the hour|40 laps|40 laps;60 laps;50 laps;40 laps;65 laps;30 laps;55 laps;40 laps;40 laps;50 laps;40 laps;50 laps
NASCAR Class A Series|Races every even 2 hours at :30 past|100 laps|120 laps;100 laps;120 laps;28 laps;100 laps;70 laps;100 laps;70 laps;100 laps;70 laps;100 laps;34 laps
NASCAR Class A Series - Fixed|Races every even 2 hours on the hour|50 laps|60 laps;50 laps;60 laps;14 laps;50 laps;35 laps;50 laps;35 laps;50 laps;35 laps;50 laps;17 laps
IMSA iRacing Series - Fixed by GO Fast|Races every 2 hours at :45 past|35 mins|
IMSA iRacing Series by GO Fast|Races every 2 hours at :45 past|45 mins|
Formula A - Cosworth Cup Grand Prix|Races every 2 hours on the hour|27 laps|33 laps;27 laps;27 laps;26 laps;27 laps;32 laps;35 laps;36 laps;36 laps;36 laps;28 laps;22 laps
Formula A - Cosworth Cup Grand Prix - Fixed|Races every 2 hours on the hour|14 laps|17 laps;14 laps;14 laps;13 laps;14 laps;16 laps;18 laps;18 laps;18 laps;18 laps;14 laps;11 laps
Dirt Mini Stock Rookie Series|Races every hour on the hour|20 laps|
DIRTcar Street Stock Rookie by IMB Racewear|Races every hour at :30 past|20 laps|
Micro Non Wing Sprint Car Rookie Series|Races every hour at half past|25 laps|
Micro Winged Sprint Car Rookie|Races every hour on the hour|25 laps|
Dirt Legends Cup|Races every hour at :45 past|25 laps|
DIRTcar 305 Sprint Car Series by Fanatec - Fixed|Races every hour on the hour|30 laps|25 laps;30 laps;30 laps;30 laps;30 laps;25 laps;25 laps;30 laps;30 laps;30 laps;25 laps;30 laps
DIRTcar 358 Modified Series|Races every hour at :30 past|30 laps|
DIRTcar Limited Late Model Series - Fixed|Races every hour on the hour|30 laps|
Big Block Modified Series|Races hourly at :30|Heat 8 laps, consolation 10, feature 50|
Big Block Modified Series - Fixed|Races hourly at :00|50 laps|
Dirt Midget Cup|Races hourly at :15|Heat 8 laps, consolation 10, feature 25|
Dirt Midget Cup - Fixed|Races hourly at :45|30 laps|
DIRTcar 360 Sprint Car Series|Races hourly at :30|Heat 8 laps, consolation 10, feature 30|
DIRTcar 360 Sprint Car Series - Fixed|Races hourly at :00|30 laps|
DIRTcar Class C Dirt Street Stock Series - Fixed|Races hourly on the 00|Heat 8 laps, consolation 10, feature 25|
DIRTcar Pro Late Model Series|Races hourly at :00|Heat 8 laps, consolation 10, feature 30|
DIRTcar Pro Late Model Series - Fixed|Races hourly at :30|30 laps|
DIRTcar UMP Modified Series - Fixed|Races hourly at :45|30 laps|
Outlaw Micro Showdown|Races every hour at :45 past|Heat 6 laps, feature 30|
USAC 360 Sprint Car Series|Races hourly at :15|Heat 8 laps, consolation 10, feature 30|
AMSOIL USAC Sprint Car|Races hourly at :45|Heat 8 laps, consolation 10, feature 30|
DIRTcar UMP Modified Series|Races hourly at :15|Heat 8 laps, consolation 10, feature 30|
World of Outlaws Late Model Series|Races hourly at :45|Heat 8 laps, consolation 10, feature 50|
World of Outlaws Late Model Series - Fixed|Races hourly at :15|40 laps|
World of Outlaws Sprint Car Series|Races hourly at :15|Heat 8 laps, consolation 10, feature 30|
World of Outlaws Sprint Car Series - Fixed|Races hourly at :45|30 laps|
FIA Cross Car Championship|Races at :15 and :45|6 laps|
Pro 2 Lite Off-Road Rookie Series|Races every thirty minutes on the hour and :30 past|6 laps|6 laps;12 laps;6 laps;6 laps;6 laps;16 laps;6 laps;6 laps;16 laps;6 laps;6 laps;6 laps
VW Lite iRX Rookie Series|Races every hour at :15 past|6 laps|
Advanced Pro2 Lite Off Road Series|Races hourly at the top of the hour|8 laps|8 laps;10 laps;8 laps;8 laps;12 laps;12 laps;10 laps;8 laps;8 laps;12 laps;10 laps;8 laps
iRX Volkswagen Beetle Lite Series|Races every hour at :45 past|8 laps|
Pro 4 Off-Road Series - Fixed|Races hourly at :45 past|8 laps|8 laps;8 laps;10 laps;12 laps;16 laps;8 laps;8 laps;12 laps;10 laps;12 laps;8 laps;8 laps
Pro 2 Off-Road Series - Fixed|Races hourly at :15|8 laps|8 laps;8 laps;10 laps;12 laps;16 laps;8 laps;8 laps;12 laps;10 laps;12 laps;8 laps;8 laps
Rallycross Series - Fixed|Races every hour at :30 past|8 laps|
Rallycross Series|Race every hour at the top of the hour|Heat 5 laps, consolation 6, feature 10|
Dallara DW12 Dash|Races every hour on the hour|25 laps|25 laps;25 laps;15 laps;20 laps;20 laps;30 laps;30 laps;15 laps;20 laps;25 laps;30 laps;15 laps
NASCAR Carburetor Cup|Races every hour at :45 past|15 laps|15 laps;25 laps;25 laps;20 laps;15 laps;20 laps;15 laps;25 laps;25 laps;20 laps;15 laps;15 laps
NASCAR Pickup Cup|Races every hour at :30 past|25 laps|10 laps;25 laps;25 laps;10 laps;10 laps;25 laps;10 laps;25 laps;25 laps;10 laps;25 laps;25 laps
TCR Virtual Challenge - Fixed|Races every 2 hours at :45|20 mins|
iRacing Porsche Cup by CONSPIT - Fixed|Races every 2 hours at :45 past|16 laps|3 laps;16 laps;13 laps;14 laps;17 laps;16 laps;16 laps;19 laps;15 laps;16 laps;16 laps;9 laps
Formula C - Dallara F3 Series - by Thrustmaster - Fixed|Races every 2 hours at :15 past|25 mins|
Formula C - Super Formula Lights - Fixed|Races every 2 hours at :45 past|20 mins|
Formula B - Super Formula Series - Fixed|Races every 2 hours at :30 past|12 laps|13 laps;12 laps;17 laps;14 laps;13 laps;16 laps;12 laps;15 laps;14 laps;12 laps;16 laps;11 laps
INDYCAR Series - Fixed|Races every 2 hours at :15 past|14 laps|10 laps;35 laps;8 laps;27 laps;11 laps;22 laps;14 laps;36 laps;9 laps;13 laps;42 laps;14 laps`.split('\n').map(l=>{const [n,every,len,wk]=l.split('|');return[n,{every,len,wk:wk?wk.split(';'):null}]}));

// Race rules per series, from the same PDF: minimum entries for an official race, "Split at", "Drops", and the incident rule (an index into RULE_TEXT).
// name|min entries|split at|drops|incident rule. Where the PDF prints nothing for a field, leave it empty and the page shows nothing for it.
const RULE_TEXT=[ "No drive-through penalty for incidents. Disqualified at 17 incidents.", "A penalty every 17 incidents. Disqualified at 25 incidents.", "A penalty at 20 incidents, and every 10 after. No disqualification for incidents.", "A penalty at 25 incidents, and every 10 after. No disqualification for incidents.", "A penalty every 25 incidents. Disqualified at 32 incidents.", "A penalty at 17 incidents, and every 8 after. No disqualification for incidents.", "A penalty at 35 incidents, and every 10 after. Disqualified at 255 incidents.", "No drive-through penalty for incidents. Disqualified at 14 incidents.", "No drive-through penalty for incidents. Disqualified at 12 incidents.", "No drive-through penalty for incidents. No disqualification for incidents." ];
const RACE_RULES=Object.fromEntries(`Mini Stock Rookie Series|6|14|4|0
Rookie Legends Cup by Simshop|6|14|4|0
Rookie Street Stock Series by Fanatec - Fixed|6|14|4|0
ARCA Menards Series - Fixed|8|24|4|0
CARS Tour Late Model Stocks - Fixed|6|16|4|0
Draft Master Challenge by Simagic|6|26|4|1
Jr Open Wheel Oval Challenge|6|16|4|0
SK Modified Series - Fixed|6|16|4|0
SK Modified Weekly Series|6|16|4|0
SRX Series - Fixed|6|16|4|0
CARS Tour Late Model Stocks|6|18|4|0
Indy NXT Oval Series - Fixed|6|24|4|0
Legends Cup|6|18|4|0
NASCAR Class C Series - Fixed|8|24|4|1
NASCAR Gen 4 Cup Series - Fixed|6|30|4|1
NASCAR Gen 4 Grand National Series - Fixed|6|24|4|1
NASCAR Tour Modified Series|6|20|4|2
NASCAR Tour Modified Series - Fixed|6|20|4|2
Street Stock Series by Next Level Racing|6|22|4|1
Super Late Model Series|6|20|4|1
Super Late Model Series - Fixed|6|20|4|1
Winter iRacing NASCAR 87 Series|8|40|4|1
Winter iRacing NASCAR Gen 4 Cup Series|8|40|4|1
INDYCAR Series - Oval - Fixed|8|26|4|1
NASCAR 1987 Legends Cup - Fixed|6|26|4|1
NASCAR O'Reilly Auto Parts Series - Fixed|8|26|4|1
Silver Crown Cup|6|24|4|1
Sprint Car Cup|6|28|4|1
NASCAR Class A Series|6|30|4|1
NASCAR Class A Series - Fixed|8|30|4|1
BMW M2 Cup by Vero Motion|6|12|4|0
Global Mazda MX-5 Cup by Fanatec|6|12|4|0
BMW M Power Challenge|6|20|4|0
Caterham Academy Challenge|6|24|4|0
Clio Cup|6|20|4|0
Ford Mustang Challenge by Skip Barber|6|20|4|0
Global Sports Car Challenge by Fanatec|6|25|4|0
Legends Road Cup|6|16|4|0
Mission R Challenge|6|25|4|0
NASCAR Euro Series|6|30|4|0
Production Car Challenge by Sim-Lab|6|44|4|0
Production Endurance Challenge|6|60|4|3
Rain Master Challenge by Podium 1 (rain very likely)|6|20|4|0
Spec Racer Ford Challenge|6|20|4|0
TCR Virtual Challenge|6|20|4|1
TCR Virtual Challenge - Fixed|6|20|4|0
Toyota GR86 Cup by SIMAGIC|6|20|4|0
Track Day|6|60|4|0
Advanced Mazda MX-5 Cup by Heusinkveld|6|26|4|1
Caterham 420R Cup|6|32|4|0
Ferrari 296 Challenge|6|30|4|0
GT Endurance Series by Simucube|6|60|4|4
GT4 Falken Tyre Challenge|6|30|4|0
IMSA Michelin Pilot Challenge|6|40|2|1
IMSA Sportscar Endurance Challenge|6|40|2|1
IMSA Vintage Series|6|55|4|1
iRacing Porsche Cup by CONSPIT - Fixed|6|25|4|1
iRacing Porsche Cup by CONSPIT|6|25|4|1
LMP3 Trophy|6|20|4|1
Proto-GT Challenge|6|40|4|1
Radical Esports Cup|6|28|4|1
Ring Meister by LVRY|6|30|4|1
Sports Car Challenge by Falken Tyre|6|40|4|1
Stock Car Brasil|6|28|4|5
Supercars Series|6|32|4|1
Supercars Series - Australian Servers|6|32|4|1
Global Endurance Tour|10|50|2|6
GT Sprint Series by Simucube|6|30|4|1
GT3 Challenge Fixed by Fanatec|6|20|4|1
GT3 Regional Tour by SensitHaptics - Americas|6|20|4|1
GT3 Regional Tour by SensitHaptics - Europe|6|20|4|1
GT3 Regional Tour by SensitHaptics - Asia Pacific|6|20|4|1
GTE Sprint Series|6|30|4|1
IMSA Endurance Series|10|50|2|3
LMP2 Challenge - Fixed|6|20|4|0
Prototype Challenge - Fixed|6|20|4|0
IMSA iRacing Series - Fixed by GO Fast|10|50|4|1
IMSA iRacing Series by GO Fast|10|50|4|1
Formula 1600 Rookie Series by Asetek Racing|6|12|4|0
Formula Vee Series|6|12|4|0
FIA F4 Esports Regional Tour - America|6|26|4|0
FIA F4 Esports Regional Tour - Asia Pacific|6|26|4|0
FIA F4 Esports Regional Tour - Europe|6|26|4|0
FIA Formula 4 Challenge - Fixed|6|24|4|0
Motorsport UK FF 1600 Trophy|6|20|4|0
Skip Barber Race Series|6|23|4|0
US Open Wheel D - USF 2000 Series - Fixed|6|18|4|0
Dallara Formula iR|6|30|4|1
Formula C - Dallara F3 Series - by Thrustmaster|6|30|4|1
Formula C - Super Formula Lights|6|28|4|1
Formula C - Super Formula Lights - Fixed|6|28|4|1
Formula C - Dallara F3 Series - by Thrustmaster - Fixed|6|30|4|1
Indy NXT Road Series - Fixed|6|24|4|1
iRacing Lotus 79 Grand Prix Series|6|38|4|1
Lotus 49 Grand Prix Legends|6|50|4|1
Formula B - Super Formula Series - Fixed|6|25|4|1
Formula B - Super Formula Series|6|25|4|1
INDYCAR Series|6|26|4|1
INDYCAR Series - Fixed|8|26|4|1
Formula A - Cosworth Cup Grand Prix|6|24|4|1
Formula A - Cosworth Cup Grand Prix - Fixed|6|24|4|1
Dirt Mini Stock Rookie Series|6|14|4|7
DIRTcar Street Stock Rookie by IMB Racewear|6|12|4|7
Micro Non Wing Sprint Car Rookie Series|4|12|4|7
Micro Winged Sprint Car Rookie|4|12|4|7
Dirt Legends Cup|6|12|4|8
DIRTcar 305 Sprint Car Series by Fanatec - Fixed|6|14|4|8
DIRTcar 358 Modified Series|6|14|4|8
DIRTcar Limited Late Model Series - Fixed|6|14|4|8
Big Block Modified Series|6|20|4|8
Big Block Modified Series - Fixed|6|20|4|8
Dirt Midget Cup|6|20|4|8
Dirt Midget Cup - Fixed|6|16|4|8
DIRTcar 360 Sprint Car Series|6|20|4|8
DIRTcar 360 Sprint Car Series - Fixed|6|16|4|8
DIRTcar Class C Dirt Street Stock Series - Fixed|6|20|4|8
DIRTcar Pro Late Model Series|6|20|4|8
DIRTcar Pro Late Model Series - Fixed|6|16|4|8
DIRTcar UMP Modified Series - Fixed|6|16|4|8
Outlaw Micro Showdown|4|14|4|8
USAC 360 Sprint Car Series|6|20|4|8
AMSOIL USAC Sprint Car|6|20|4|8
DIRTcar UMP Modified Series|6|20|4|8
World of Outlaws Late Model Series|6|26|4|8
World of Outlaws Late Model Series - Fixed|6|18|4|8
World of Outlaws Sprint Car Series|6|26|4|8
World of Outlaws Sprint Car Series - Fixed|6|18|4|8
FIA Cross Car Championship|4|8|4|0
Pro 2 Lite Off-Road Rookie Series|4|8|4|0
VW Lite iRX Rookie Series|4|8|4|0
Advanced Pro2 Lite Off Road Series|4|10|4|8
iRX Volkswagen Beetle Lite Series|4|10|4|0
Pro 4 Off-Road Series - Fixed|4|12|4|8
Pro 2 Off-Road Series - Fixed|4|12|4|8
Rallycross Series - Fixed|4|10|4|0
Rallycross Series|4|14|4|0
Dallara DW12 Dash|6|26|0|9
NASCAR Carburetor Cup|6|24|0|9
NASCAR Pickup Cup|6|30|0|9`.split('\n').map(l=>{const [n,min,split,drops,rule]=l.split('|');return[n,{min:min===''?null:+min,split:split===''?null:+split,drops:drops===''?null:+drops,rule:rule===''?null:RULE_TEXT[rule]}]}));
