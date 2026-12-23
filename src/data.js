// Tarifeler 23 Aralık 2026'da işletmelerin yayınlarından alındı.
// Her sefer: [saat, günler (h hafta içi, c cumartesi, p pazar ve resmî tatil), uğrak, dakika]
const CHECKED='2026-12-23',VALID_TO='2027-06-27';
const HOLIDAYS=Object.fromEntries('2027-01-01 2027-03-09 2027-03-10 2027-03-11 2027-04-23 2027-05-01 2027-05-16 2027-05-17 2027-05-18 2027-05-19 2027-07-15 2027-08-30 2027-10-29'.split(' ').map(d=>[d,1]));
const T=(s,d,via,min)=>s.split(' ').map(t=>[t,d,via,min]);
const line=(...a)=>a.flat().sort((x,y)=>x[0]<y[0]?-1:1);
const LINES=[
 {id:'bostanci-mavi-marmara',op:'mm',pier:'Bostancı',from:'bostanciMM',to:'buyukadaMM',dur:35,approx:1,
  trips:line(T('07:10','hc','Heybeli',45),T('08:05 11:35 15:30 17:30 21:05 23:00','hcp','Heybeli',45),T('09:00 10:30 12:30 13:30 14:45 16:20 18:20 19:30 22:00','hcp')),
  note:'Doğrudan seferler yaklaşık 35, Heybeliada’ya uğrayanlar yaklaşık 45 dakika sürer. 07.10 seferi pazar ve resmî tatillerde yapılmaz.',src:'https://mavimarmara.net/tarifeler/bostanci-buyukada',srcName:'Mavi Marmara, 2026 kış tarifesi'},
 {id:'bostanci-sehir-hatlari',op:'sh',pier:'Bostancı',from:'bostanciSH',to:'buyukadaSH',dur:35,approx:1,
  trips:line(T('07:05 09:25','hc'),T('07:00 10:05','p'),T('00:00 07:45 11:00 12:55 17:55 18:35 20:00','hcp'),T('02:00 04:45 15:10 21:45','hcp','3 ada',70)),
  note:'Doğrudan seferler yaklaşık 35 dakika sürer. “3 ada” yazanlar önce Kınalıada, Burgazada ve Heybeliada’ya uğrar, Büyükada’ya yaklaşık 70 dakikada varır. 07.05 (pazar 07.00), 12.55, 17.55 ve 20.00 seferlerini Kabataş hattının gemileri yapar. Ring hattının 08.20 seferi Büyükada’ya uğramadığı için burada yok. 00.30 ile 05.30 arasında ücret iki katıdır.',src:'https://sehirhatlari.istanbul/tr/seferler/ic-hatlar/adalar-hatlari',srcName:'Şehir Hatları kış tarifesi kitapçığı, sayfa 12, 13 ve 16'},
 {id:'maltepe-sehir-hatlari',op:'sh',pier:'Maltepe',from:'maltepeSH',to:'buyukadaSH',dur:20,approx:1,
  trips:line(T('06:45 08:10','hc'),T('09:15 10:05 11:20 12:00 13:45 15:35 16:50 17:50 18:35 19:05 20:05 20:40 21:45','hcp')),
  note:'Yolculuk yaklaşık 20 dakika sürer. 06.45 ve 08.10 seferleri pazar ve resmî tatillerde yapılmaz.',src:'https://sehirhatlari.istanbul/tr/seferler/ic-hatlar/adalar-hatlari',srcName:'Şehir Hatları kış tarifesi kitapçığı, sayfa 15'},
 {id:'kartal-prenstur',op:'pt',pier:'Kartal',from:'kartalPT',to:'buyukadaPT',dur:25,
  trips:line(T('06:20 08:00 09:00','h'),T('07:15 08:30 09:30 10:30 11:30 12:30 13:30 14:30 15:30 16:00 16:30 17:00 17:30 18:30 19:30 20:30','hcp')),
  note:'Yolculuk 25 dakika sürer. 06.20, 08.00 ve 09.00 seferleri hafta sonu ve tatillerde yapılmaz.',src:'https://prenstur.net/',srcName:'Prenstur, 2026-2027 kış tarifesi'}];

// Büyükada'dan dönüş. Anakaraya varmayan seferler bilerek yok:
// Mavi Marmara 22:35 (yalnız Heybeliada), Şehir Hatları 08:20, 08:50, 11:35 ve Kabataş hattının Bostancı'ya uğramayanları.
const BACK={
 'bostanci-mavi-marmara':{dur:35,approx:1,
  trips:line(T('07:25','hc'),T('08:00 08:50 12:20 16:15 17:25 18:15 19:20 20:35 21:50','hcp'),T('06:20 09:35 11:05 13:05 14:05 15:20','hcp','Heybeli',45)),
  note:'Doğrudan seferler yaklaşık 35, Heybeliada’ya uğrayanlar yaklaşık 45 dakika sürer. 07.25 seferi pazar ve resmî tatillerde yapılmaz. 22.35 seferi yalnızca Heybeliada’ya gittiği için burada yok.',src:'https://mavimarmara.net/tarifeler/buyukada-bostanci/'},
 'bostanci-sehir-hatlari':{dur:35,
  trips:line(T('06:45','hc','Heybeli',45),T('07:05','p','Heybeli',40),T('08:30','hc'),T('09:15','p'),T('10:00','hc','3 ada',70),T('10:40','p','3 ada',70),T('03:10 05:55 12:50 16:20 17:45 18:15 22:55 23:30','hcp'),T('00:35 19:10','hcp','3 ada',70)),
  note:'Doğrudan seferler 35 dakika sürer. “3 ada” yazanlar Heybeliada, Burgazada ve Kınalıada’ya uğrar, Bostancı’ya 70 dakikada varır. 08.30 (pazar 09.15), 12.50, 18.15 ve 23.30 seferlerini Kabataş hattının gemileri yapar. 00.30 ile 05.30 arasında ücret iki katıdır.'},
 'maltepe-sehir-hatlari':{dur:20,
  trips:line(T('07:40 08:45','hc'),T('09:30 10:55 11:15 13:00 14:45 16:25 17:20 17:55 18:40 19:30 20:00 21:00 21:35','hcp')),
  note:'Yolculuk 20 dakika sürer. 07.40 ve 08.45 seferleri pazar ve resmî tatillerde yapılmaz.'},
 'kartal-prenstur':{dur:30,
  trips:line(T('07:15 08:55 09:55','h','',25),T('08:15','hcp','',25),T('09:25 10:25 11:25 12:25 13:25 14:25 15:25 16:25 17:00 17:30 18:00 18:25 19:25 20:25 21:25','hcp')),
  note:'Yolculuk 25 ile 30 dakika arasında sürer. 07.15, 08.55 ve 09.55 seferleri hafta sonu ve tatillerde yapılmaz.'}};
const FROM_TO={'Bostancı':['Bostancı’dan','Bostancı’ya'],'Maltepe':['Maltepe’den','Maltepe’ye'],'Kartal':['Kartal’dan','Kartal’a']};
// Hattın seçili yöndeki hâli
const view=(L,back)=>back?{...L,approx:0,...BACK[L.id],from:L.to,to:L.from,back:1,title:FROM_TO[L.pier][1],full:'Büyükada → '+L.pier}:{...L,title:FROM_TO[L.pier][0],full:L.pier+' → Büyükada'};
