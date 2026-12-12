// Real in-sim screenshots from each track's own iRacing page, hotlinked (public files, every one HEAD-checked 11 Dec 2026). Format: name|photo|photo|photo
// A photo is a path under https://s100.iracing.com/wp-content/uploads/ (the 1024x576 copy where iRacing has one),
// or m<track id>/<n>: https://members-assets.iracing.com/public/track-maps-screenshots/<track id>_screenshots/<n>.jpg (iRacing's own public host; full-size files only).
// The first photo is the grid tile. A leading ~ means that file is over 300 KB, so the grid keeps the store tile and only the dialog shows the photos.
// A 1024x576 tile also has WordPress's 350x197 copy (picSmall, 9 to 28 KB; all 79 HEAD-checked 13 Dec 2026) for the srcset; other files have no such copy.
// Coronado, Limaland and Charlotte Dirt Track have no gallery on iRacing's site: they keep the store tile.
const photoUrl=u=>u[0]==='m'?'https://members-assets.iracing.com/public/track-maps-screenshots/'+u.slice(1).replace('/','_screenshots/')+'.jpg':'https://s100.iracing.com/wp-content/uploads/'+u;
`~Adelaide|m538/01|m538/03|m538/05
~Algarve|m468/05
~Mexico City|m533/01|m533/03|m533/05
Mugello|2023/12/mugello-circuit-1-1024x576.jpg|2023/12/mugello-circuit-6-1024x576.jpg|2023/12/mugello-circuit-10-1024x576.jpg
Imola|2020/08/06-1-1024x576.jpg|2020/08/10-1024x576.jpg|2020/08/07-1-1024x576.jpg
Interlagos|2020/08/04-2-1024x576.jpg|2020/08/11-1024x576.jpg|2020/08/06-2-1024x576.jpg
Monza|2020/08/01-3-1024x576.jpg|2020/08/08-3-1024x576.jpg|2020/08/13-1024x576.jpg
~Barber|m33/03|m33/01|m33/05
~Brands Hatch|m91/03|m91/01|m91/05
~Bristol|m43/03|m43/01|m43/05
Cadwell Park|2024/09/cadwell-park-screenshot-05-1024x576.jpg|2024/09/cadwell-park-screenshot-02-1024x576.jpg|2024/09/cadwell-park-screenshot-04-1024x576.jpg
CTMP (Mosport)|2022/05/canadiantiremotorsportspark-gallery-13.jpg|2022/05/canadiantiremotorsportspark-gallery-10.jpg|2022/05/canadiantiremotorsportspark-gallery-15.jpg
~Charlotte|m268/05|m268/01|m268/03
~Chicago Street|m365/04|m365/02|m365/05
Barcelona|2020/10/01-16-1024x576.jpg|2020/10/05-15-1024x576.jpg|2020/10/09-5-1024x576.jpg
Lédenon|2023/09/ledenon-screen-01-1-1024x576.jpg|2023/09/ledenon-screen-04-1024x576.jpg|2023/09/ledenon-screen-09-1024x576.jpg
~Magny-Cours|m420/03|m420/01|m420/05
Spa|2024/09/spa-francorchamps-2024-screenshot-01-1024x576.jpg|2024/09/spa-francorchamps-2024-screenshot-04-1024x576.jpg|2024/09/spa-francorchamps-2024-screenshot-05-1024x576.jpg
~Le Mans|m204/01|m204/03|m204/05
Montréal|2020/08/02-9-1024x576.jpg|2020/08/07-8-1024x576.jpg|2020/08/12-2-1024x576.jpg
~COTA|m154/01|m154/03|m154/05
Zandvoort|2023/09/zandvoort-screens-01-1024x576.jpg|2023/09/zandvoort-screens-07-1024x576.jpg|2023/09/zandvoort-screens-12-1024x576.jpg
Zolder|2024/09/circuit-zolder-2024-screenshot-01-1024x576.jpg|2024/09/circuit-zolder-2024-screenshot-03-1024x576.jpg|2024/09/circuit-zolder-2024-screenshot-05-1024x576.jpg
Jerez|2023/03/circuit-jerez-01-1024x576.jpg|2023/03/circuit-jerez-08-1024x576.jpg|2023/03/circuit-jerez-14-1024x576.jpg
Navarra|2024/06/circuito-de-nevarra-10.jpg|2024/06/circuito-de-nevarra-05-1024x576.jpg|2024/06/circuito-de-nevarra-09.jpg
~Daytona|m120/01|m120/03|m120/05
Belle Isle|2020/08/02-14-1024x576.jpg|2020/08/08-10-1024x576.jpg|2020/08/13-2-1024x576.jpg
Donington|2020/08/donington-1-1024x576.jpg|2020/08/donington-3-1024x576.jpg|2020/08/donington-5-1024x576.jpg
~Dover|m100/01|m100/03|m100/05
Atlanta (EchoPark)|2020/08/07-1024x576.jpg|2020/08/08-1024x576.jpg
Fuji|2022/06/02-1-1024x576.jpg|2022/06/06-1-1024x576.jpg|2022/06/09-1024x576.jpg
Hockenheim|2021/03/03-1024x576.jpg|2021/12/hockenheimring-08-1024x576.jpg|2021/12/hockenheimring-14-1024x576.jpg
~Homestead|m5/03|m5/01|m5/05
Hungaroring|2021/09/01-1-1024x576.jpg|2021/09/05-1-1024x576.jpg|2021/09/10-1024x576.jpg
~Indianapolis|m73/01|m73/03|m73/05
~Iowa|2020/08/iowa-rx-3-scaled.jpg|2020/08/iowa-rx-1-scaled.jpg|2020/08/iowa-rx-5-scaled.jpg
Knockhill|2021/12/knockhill-01-1024x576.jpg|2021/12/knockhill-05-1024x576.jpg|2021/12/knockhill-08-1024x576.jpg
Phoenix (legacy)|2020/08/04-33-1024x576.jpg|2020/08/06-29-1024x576.jpg|2020/08/05-32-1024x576.jpg
~Lime Rock|m304/01|m304/03|m304/05
Long Beach|2020/12/05-1-1024x576.jpg|2020/12/11-1-1024x576.jpg|2020/12/04-1-1024x576.jpg
~Miami|m505/01|m505/03|m505/05
~Mid-Ohio|m96/01|m96/03|m96/05
Misano|2024/03/misano-world-circuit-01-1024x576.jpg|2024/03/misano-world-circuit-05-1024x576.jpg|2024/03/misano-world-circuit-08-1024x576.jpg
Motegi|2020/10/01-8-1024x576.jpg|2020/10/06-6-1024x576.jpg|2020/10/11-2-1024x576.jpg
Aragón|2023/06/08-1024x576.jpg|2023/06/09-1024x576.jpg|2023/06/01-1024x576.jpg
~Oschersleben|m410/01|m410/03|m410/05
Bathurst|2020/08/mount-panorama-2-1024x576.jpg|2020/08/mount-panorama-6-1024x576.jpg|2020/08/mount-panorama-4-1024x576.jpg
New Hampshire|2024/12/nhms-24-screenshot-02-1024x576.jpg|2024/12/nhms-24-screenshot-07-1024x576.jpg|2024/12/nhms-24-screenshot-06-1024x576.jpg
Nürburgring Combined|2016/08/nurb3-small.jpg|2015/12/shot_02.jpg|2015/12/shot_12.jpg
Nürburgring GP|2016/08/nurb3-small.jpg|2015/12/shot_02.jpg|2015/12/shot_12.jpg
Nordschleife|2016/08/nurb3-small.jpg|2015/12/shot_02.jpg|2015/12/shot_12.jpg
Okayama|2023/12/okayama-international-circuit-2-1024x576.jpg|2023/12/okayama-international-circuit-4-1024x576.jpg|2023/12/okayama-international-circuit-10-1024x576.jpg
~Oran Park|m126/05|m126/01|m126/03
~Oulton Park|m117/05|m117/01|m117/03
Oxford Plains|2020/08/01-31-1024x576.jpg|2020/08/04-30-1024x576.jpg|2020/08/06-26-1024x576.jpg
Phillip Island|2020/08/08-16-1024x576.jpg|2020/08/04-31-1024x576.jpg|2020/08/07-19-1024x576.jpg
~Pocono|m225/01|m225/03|m225/05
~Portland|m506/01|m506/03|m506/05
Red Bull Ring|2021/06/05-1-1024x576.jpg|2021/06/02-1-1024x576.jpg|2021/06/11-1024x576.jpg
~Road America|m11/05|m11/01|m11/03
~Road Atlanta|m67/05|m67/01|m67/03
~Rockingham|m129/01|m129/03|m129/05
Rudskogen|2022/09/07-3-1024x576.jpg|2022/09/03-3-1024x576.jpg|2022/09/06-3-1024x576.jpg
Sachsenring|2024/06/sachsenring-09.jpg|2024/06/sachsenring-06.jpg|2024/06/sachsenring-07.jpg
Sandown|2022/05/02-1024x576.jpg|2022/05/07-1024x576.jpg|2022/05/10-1024x576.jpg
Sebring|2022/12/sebring6-1024x576.jpg|2022/12/sebring3-1024x576.jpg|2022/12/sebring8-1024x576.jpg
~The Bend|m519/03|m519/01|m519/05
~Silverstone|2020/07/2019-05-30-12-13-18_0.png
Snetterton|2017/09/snett-11.jpg|2017/09/snett-41.jpg|2017/09/snett-7.jpg
Sonoma|2020/08/sonomaRX-2-1024x576.jpg|2020/08/sonomaRX-3-1024x576.jpg|2020/08/sonomaRX-4-1024x576.jpg
~St. Petersburg|m539/05|m539/01|m539/03
~Summit Point|m13/03|m13/01|m13/05
Suzuka|2020/10/04-2-1024x576.jpg|2020/10/01-2-1024x576.jpg|2020/10/02-3-1024x576.jpg
~Texas|m310/05|m310/01|m310/03
Thompson|2020/10/01-7-1024x576.jpg|2020/10/04-7-1024x576.jpg|2020/10/06-5-1024x576.jpg
~Thruxton|m504/01|m504/03|m504/05
~Tsukuba|2018/12/iRacing-Motorsport-Simulator-Screenshot-2018.11.28-11.04.14.85.png
VIR|2022/12/01-1-1024x576.jpg|2022/12/07-1-1024x576.jpg|2022/12/13-1024x576.jpg
~Watkins Glen|m56/03|m56/01|m56/05
Laguna Seca|2020/10/05-10-1024x576.jpg
Willow Springs|2023/06/07-1-1024x576.jpg|2023/06/01-1-1024x576.jpg|2023/06/06-1-1024x576.jpg
Winton|m397/01|m397/06|m397/10
~Paul Ricard|m560/01|m560/03|m560/05
Auto Club|2020/08/auto-club-web-1-1024x576.jpg|2020/08/auto-club-web-4-1024x576.jpg|2020/08/auto-club-web-2-1024x576.jpg
Kentucky|2020/08/04-20-1024x576.jpg|2020/08/02-21-1024x576.jpg|2020/08/06-17-1024x576.jpg
~Milwaukee Mile|m41/05|m41/01|m41/03
~Gateway|m169/01|m169/03|m169/05
~Phoenix|m380/05|m380/01|m380/03
iRacing Superspeedway|2020/12/01-4-1024x576.jpg|2020/12/07-2-1024x576.jpg|2020/12/13-1-1024x576.jpg
Silverstone 2008 (legacy)|2020/09/01-8-1024x576.jpg|2020/09/05-10-1024x576.jpg|2020/09/08-8-1024x576.jpg
~Winchester|m561/01|m561/03|m561/05
~Huset's|m503/05|m503/01|m503/03
Oswego|2024/06/oswego-speedway-02-1024x576.jpg|2024/06/oswego-speedway-07.jpg|2024/09/oswego-speedway-dirt-04-1024x576.jpg
~Millbridge|m469/05
Slinger|2023/12/slinger-speedway-1-1024x576.jpg|2023/12/slinger-speedway-5-1024x576.jpg|2023/12/slinger-speedway-10-1024x576.jpg
Kern|2023/09/kern-county-screen-01-1024x576.jpg|2023/09/kern-county-screen-05-1024x576.jpg|2023/09/kern-county-screen-09-1024x576.jpg
Lincoln Speedway|2022/12/lincoln1-1024x576.jpg|2022/12/lincoln3-1024x576.jpg|2022/12/lincoln4-1024x576.jpg
~Lucas Oil Speedway|m412/01|m412/04|m412/07
Port Royal|2022/06/01-1024x576.jpg|2022/06/05-1024x576.jpg|2022/06/07-1024x576.jpg
I-55|2022/03/05-2-1024x576.jpg|2022/03/04-2-1024x576.jpg|2022/03/01-2-1024x576.jpg
LA Coliseum|2022/01/02-1024x576.jpg|2022/01/07-1024x576.jpg|2022/01/01-1024x576.jpg
~Bark River|2021/03/3.jpg|2021/03/6.jpg|2021/03/4.jpg
Cedar Lake|2020/12/cedar-01-1024x576.jpg|2020/12/cedar-05-1024x576.jpg|2020/12/cedar-03-1024x576.jpg
Crandon|2020/09/01-2-1024x576.jpg|2020/09/05-3-1024x576.jpg|2020/09/08-2-1024x576.jpg
Fairbury|2020/08/03-16-1024x576.jpg|2020/08/01-16-1024x576.jpg|2020/08/04-16-1024x576.jpg
Hickory|2021/09/01-1024x576.jpg|2021/09/05-1024x576.jpg|2021/09/08-1024x576.jpg
Lånkebanen (Hell RX)|2020/10/01-14-1024x576.jpg|2020/10/05-13-1024x576.jpg|2020/10/09-4-1024x576.jpg
Mount Washington|2021/08/05-1024x576.jpg|2021/08/01-1024x576.jpg|2021/08/04-1024x576.jpg
Nashville Fairgrounds|2020/09/09-1024x576.jpg|2020/09/04-1-1024x576.jpg|2020/09/08-1024x576.jpg
~Nashville Superspeedway|m353/01|m353/03|m353/05
~North Wilkesboro|2020/08/NWB_track2.png
Texas 2009 (legacy)|2020/10/01-5-1024x576.jpg|2020/10/04-5-1024x576.jpg|2020/10/06-3-1024x576.jpg
Weedsport|2020/09/01-1024x576.jpg|2020/09/04-1024x576.jpg|2020/09/07-1024x576.jpg
~Lernerville|2019/12/2019-11-25-11-58-21_0.png
Firebird|2020/10/01-12-1024x576.jpg|2020/10/03-12-1024x576.jpg|2020/10/05-11-1024x576.jpg
Wild West|2020/10/01-15-1024x576.jpg|2020/10/04-15-1024x576.jpg|2020/10/07-6-1024x576.jpg
~Chili Bowl|2019/01/20181217140654_1.jpg
~Kokomo|2018/08/iRacing-Motorsport-Simulator-Screenshot-2018.08.24-12.02.28.50.png
Eldora|2017/03/10-1024x576.jpg|2017/03/13-1024x576.jpg|2017/03/12-1024x576.jpg
Knoxville|2017/12/knoxville-1-1024x576.jpg|2017/12/knoxville-3-1024x576.jpg|2017/12/knoxville-5-1024x576.jpg
Myrtle Beach|2020/07/2-1.jpg|2020/07/5-1.jpg|2020/07/9.jpg
~Southern National|2015/12/shot_071.jpg|2015/12/shot_011.jpg|2015/12/shot_051.jpg
~Williams Grove|2020/07/WG-1-scaled.jpg|2020/07/WG-4-scaled.jpg|2020/07/WG-6-scaled.jpg
~Talladega|m60/05|m60/01|m60/03
The Bullring|2017/03/iracing_bullring_11-1024x576.jpg|2017/03/iracing_bullring_3-1024x576.jpg|2017/03/shot_05.jpg
Volusia|2017/03/valusia.jpg|2017/03/shot_04.jpg|2017/03/shot_02.jpg
~Michigan|m224/01|m224/03|m224/05
Lanier (dirt)|2020/08/lanier-dirt-1-1024x576.jpg|2020/08/lanier-dirt-3-1024x576.jpg|2020/08/lanier-dirt-4-1024x576.jpg
South Boston|2016/06/1-1024x576.jpg|2016/06/7-1024x576.jpg|2016/06/12-1024x576.jpg
~Kansas|m142/01|m142/03|m142/05
~Indianapolis Raceway Park|2020/07/lucasoil_rallycross20171204114502_1-scaled.jpg|2020/07/lucasoil_rallycross20171204114531_1-scaled.jpg|2020/07/lucasoil_rallycross20171204114552_1-scaled.jpg
~Darlington|m59/04|m59/02|m59/05
New Smyrna|2020/08/01-27-1024x576.jpg|2020/08/04-26-1024x576.jpg|2020/08/06-22-1024x576.jpg
~Richmond|m23/05|m23/01|m23/03
~Las Vegas|m54/03|m54/01|m54/05
~Martinsville|m26/05|m26/01|m26/03
Concord|2020/08/02-12-1024x576.jpg|2020/08/04-12-1024x576.jpg|2020/08/06-10-1024x576.jpg
~Chicagoland|m65/03
Stafford|2020/10/02-1-1024x576.jpg|2020/10/04-1024x576.jpg|2020/10/01-1024x576.jpg
Lanier|2020/08/lanier-asphalt-1-1024x576.jpg|2020/08/lanier-asphalt-3-1024x576.jpg|2020/08/lanier-asphalt-7-1024x576.jpg
~USA International|2020/07/USA-3-scaled.jpg|2020/07/USA-1-scaled.jpg|2020/07/USA-5-scaled.jpg
Irwindale|2020/08/04-18-1024x576.jpg|2020/08/02-19-1024x576.jpg|2020/08/05-17-1024x576.jpg
Langley|2020/08/langley-2-1024x576.jpg|2020/08/langley-4-1024x576.jpg|2020/08/langley-1-1024x576.jpg
Five Flags|2020/08/five-flags-1-1024x576.jpg|2020/08/five-flags-4-1024x576.jpg|2020/08/five-flags-6-1024x576.jpg
USA International (dirt)|2017/03/iRacingSim64DX11-2017-03-24-14-44-05-12-1024x576.jpg|2017/03/iRacingSim64DX11-2017-03-24-14-45-04-57-1024x576.jpg|2017/03/iRacingSim64DX11-2017-03-24-14-45-34-71-1024x576.jpg
~Daytona Rallycross|m120/01|m120/03|m120/05
Centripetal Circuit|2020/08/04-6-1024x576.jpg|2020/08/03-6-1024x576.jpg|2020/08/05-6-1024x576.jpg
Pocono 2009 (legacy)|2020/09/08-4-1024x576.jpg|2020/09/05-5-1024x576.jpg|2020/09/03-5-1024x576.jpg
Michigan 2009 (legacy)|2020/08/01-24-1024x576.jpg|2020/08/05-22-1024x576.jpg|2020/08/02-24-1024x576.jpg
New Jersey Motorsports Park|2020/08/05-24-1024x576.jpg|2020/08/01-26-1024x576.jpg|2020/08/07-16-1024x576.jpg
Kentucky 2011 (legacy)|2020/08/04-20-1024x576.jpg|2020/08/02-21-1024x576.jpg|2020/08/06-17-1024x576.jpg`.split('\n').forEach(l=>{
  const [n,...u]=l.split('|'),light=n[0]!=='~',t=TRACKS.find(x=>x.name===(light?n:n.slice(1)));
  if(t){t.pics=u.map(photoUrl);if(light){t.pic=t.pics[0];if(u[0].includes('-1024x576'))t.picSmall=t.pic.replace('-1024x576','-350x197')}}
});
