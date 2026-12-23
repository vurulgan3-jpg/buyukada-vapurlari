const ST=c('#e9d3a6'),ST2=c('#cdb07c'),TILE=c('#c8553a'),TILE2=c('#9c3b2b'),CR=c('#fbeed3'),CR2=c('#dcc7a0'),NAVY='#12305a';
const PIERS={
 // Bostancı, Şehir Hatları: 1912 taş iskele, kiremit kırma çatı, revak ve kubbe
 bostanciSH:`<svg viewBox="0 0 130 110">${quay(1)}${pine(14,60,.8)}
  <path d="M10 84V50H112V84Z" fill="${ST}"/><path d="M10 50H112V55H10Z" fill="${ST2}"/>
  ${rep(4,r=>rep(8,i=>`<path d="M${12+i*12+(r%2)*6} ${59+r*7}h7" stroke="${ST2}" stroke-width=".9"/>`))}
  <path d="M3 50Q12 46 23 33H99Q110 46 119 50Z" fill="${TILE}"/><path d="M3 50Q61 47 119 50L118 52H4Z" fill="${TILE2}"/>${rep(12,i=>`<path d="M${26+i*6.400} 34L${14+i*8.600} 48.500" stroke="${TILE2}" stroke-width=".9"/>`)}
  <path d="M46 32Q46 15 61 12Q76 15 76 32Z" fill="${c('#8fb0bd')}"/><path d="M61 12Q76 15 76 32H66Q69 20 61 12Z" fill="${c('#64889b')}"/><path d="M61 12V6" stroke="${c('#e6a800')}" stroke-width="1.500"/><circle cx="61" cy="5" r="1.600" fill="${c('#ffc21c')}"/>
  <path d="M39 84V34H83V84Z" fill="${CR}"/><path d="M77 34H83V84H77Z" fill="${CR2}"/><path d="M37 31H85V36H37Z" fill="${ST2}"/><path d="M37 31H85V33H37Z" fill="${CR}"/>
  ${sign(43,38,36,'BOSTANCI',NAVY,'#ffd95a',5.600)}${rep(3,i=>parch(42+i*13.500,53,11,31,WIN2))}${rep(3,i=>`<path d="M${47.500+i*13.500} 56V84M${42+i*13.500} 67h11" stroke="${CR}" stroke-width="1"/>`)}
  ${parch(16,61,9,16,WIN)}${parch(28,61,8,16,WIN)}${parch(87,61,8,16,WIN)}${parch(98,61,9,16,WIN)}
  ${rep(2,i=>`<path d="M${17+i*70} 58h19" stroke="${c('#1f9db0')}" stroke-width="1.800"/>`)}${lampP(121)}</svg>`,
 // Bostancı, Mavi Marmara (Demokan Özkaynak İskelesi): alçak bej yapı, kemerli mavi tabela
 bostanciMM:`<svg viewBox="0 0 130 110">${quay(1)}${pine(12,58,.9)}${pine(102,56,1)}
  <path d="M4 84V55H112V84Z" fill="${c('#d8cdb8')}"/><path d="M4 55H112V59H4Z" fill="${c('#a99c84')}"/><path d="M0 50H116V56H0Z" fill="${c('#8b8070')}"/><path d="M0 50H116V52H0Z" fill="${c('#c4b8a2')}"/>
  ${rep(3,i=>`<rect x="${9+i*11}" y="62" width="8.500" height="15" rx="1" fill="${WIN}"/>`)}${rep(3,i=>`<rect x="${78+i*11}" y="62" width="8.500" height="15" rx="1" fill="${WIN}"/>`)}
  <path d="M43 84V56H75V84Z" fill="${c('#efe7d6')}"/><path d="M48 84V61H70V84Z" fill="${c('#24507f')}"/><path d="M49.500 84V62.500H58.300V84ZM59.700 84V62.500H68.500V84Z" fill="${WIN2}"/>
  <path d="M33 58V46Q59 27 85 46V58Z" fill="${c('#1756b8')}"/><path d="M33 58V55H85V58Z" fill="${c('#0c3a86')}"/><path d="M33 46Q59 27 85 46V48.500Q59 30 33 48.500Z" fill="${c('#bcd9ff')}"/>
  <text x="59" y="47" text-anchor="middle" font-size="4.600" font-weight="700" fill="#fff">MAVİ MARMARA</text><text x="59" y="53" text-anchor="middle" font-size="5" font-weight="600" fill="#fff" letter-spacing=".6">BOSTANCI</text>
  ${flag(93,26,.9)}<path d="M93.500 26V52" stroke="${c('#8a97a8')}" stroke-width="1.300"/>${lampP(121)}${cat(99,84)}</svg>`,
 // Maltepe, Şehir Hatları: çağdaş, camlı, geniş saçaklı sahil iskelesi (temsili)
 maltepeSH:`<svg viewBox="0 0 130 110">${quay(1,'#aab4bd')}
  <path d="M12 84V44H104V84Z" fill="${W}"/><path d="M16 84V50H100V84Z" fill="${WIN}"/><path d="M16 50H100V57H16Z" fill="${WIN2}"/>${rep(8,i=>`<path d="M${16+i*12} 50V84" stroke="${W}" stroke-width="1.800"/>`)}<path d="M16 68H100" stroke="${W}" stroke-width="1.200"/>
  <path d="M2 43Q30 24 62 34T122 30L120 37Q92 43 62 42T4 49Z" fill="${c('#ffc21c')}"/><path d="M3 47Q32 34 62 40T121 34L120 37Q92 43 62 42T4 49Z" fill="${c('#d99400')}"/>
  <path d="M108 38V84M20 44V84" stroke="${c('#22354d')}" stroke-width="2.200"/>${sign(34,58,48,'MALTEPE','#12305a','#ffd95a',6.200)}
  <path d="M46 84V71H70V84Z" fill="${c('#12305a')}"/><path d="M48 84V73H57.300V84ZM58.700 84V73H68V84Z" fill="${WIN2}"/>
  <path d="M110 84Q108 78 112 76Q117 73 118 79Q121 81 119 84Z" fill="${c('#2f8a5b')}"/><path d="M4 84Q2 76 7 74Q12 73 12 79V84Z" fill="${c('#2f8a5b')}"/>${lampP(121)}</svg>`,
 // Kartal, Prenstur: turkuaz çatılı yolcu iskelesi (temsili)
 kartalPT:`<svg viewBox="0 0 130 110">${quay(1,'#b3b0a6')}
  <path d="M8 84V50H78V84Z" fill="${W}"/><path d="M8 78H78V84H8Z" fill="${c('#1fb0d4')}"/>
  <path d="M1 50L14 32H72L85 50Z" fill="${c('#1795b8')}"/><path d="M1 50H85L83.500 53H2.500Z" fill="${c('#0b6c88')}"/><path d="M14 32H72L73.500 34H12.500Z" fill="${c('#8fe3f0')}"/>${rep(9,i=>`<path d="M${19+i*6} 33L${10+i*8.300} 50" stroke="${c('#0b6c88')}" stroke-width=".9"/>`)}
  <path d="M33 84V60H53V84Z" fill="${c('#0b6c88')}"/><path d="M34.500 84V61.500H42.300V84ZM43.700 84V61.500H51.500V84Z" fill="${WIN2}"/><rect x="13" y="61" width="15" height="12" rx="1.500" fill="${WIN}"/><rect x="58" y="61" width="15" height="12" rx="1.500" fill="${WIN}"/><path d="M20.500 61v12M65.500 61v12" stroke="${W}" stroke-width="1.300"/>
  <path d="M12 60h17l1.500 3.500h-20zM57 60h17l1.500 3.500h-20z" fill="${c('#e2323f')}"/>
  <path d="M84 84V56M98 84V56M112 84V56" stroke="${W}" stroke-width="2"/><path d="M78 51H118L121 57H78Z" fill="${c('#1fb0d4')}"/><path d="M78 51H118L118.800 52.600H78Z" fill="${c('#8fe3f0')}"/><path d="M84 78H112" stroke="${c('#9a6b45')}" stroke-width="2.600"/>${heads(90,72,3,8)}
  <g transform="translate(43 26)"><circle r="8.500" fill="${W}"/><circle r="5.600" fill="none" stroke="${c('#1795b8')}" stroke-width="1.700"/><path d="M0-7.800V7.800M-7.800 0H7.800M-5.500-5.500L5.500 5.500M5.500-5.500L-5.500 5.500" stroke="${c('#1795b8')}" stroke-width="1.300"/><circle r="1.900" fill="${W}"/></g>
  ${sign(20,43,46,'KARTAL','#e2323f','#ffffff',5.600)}${flag(5,18,.85)}<path d="M5.500 18V46" stroke="${c('#8a97a8')}" stroke-width="1.300"/></svg>`,
 // Büyükada tarihî iskele (1915): kurşun kubbeli sekizgen salon, sivri kemerler, Kütahya çinileri
 buyukadaSH:`<svg viewBox="0 0 130 110">${quay(-1)}${pine(118,52,1.050)}${pine(14,60,.75)}
  <path d="M14 84V54H122V84Z" fill="${CR}"/><path d="M14 50H122V54.500H14Z" fill="${CR2}"/><path d="M11 47H125V51H11Z" fill="${c('#a8683f')}"/><path d="M11 47H125V48.500H11Z" fill="${c('#d08c58')}"/>
  ${rep(3,i=>parch(18+i*8.800,59,6.800,18,WIN))}${rep(3,i=>parch(92.500+i*8.800,59,6.800,18,WIN))}
  <path d="M46 84V32L54 28H82L90 32V84Z" fill="${CR}"/><path d="M82 28L90 32V84H82Z" fill="${CR2}"/><path d="M46 32L54 28V84H46Z" fill="${c('#f3e2c0')}"/>
  <path d="M40 33L52 24H84L96 33Z" fill="${c('#a8683f')}"/><path d="M40 33H96L94 35.500H42Z" fill="${c('#7b4629')}"/><path d="M52 24H84L86.500 26H49.500Z" fill="${c('#d08c58')}"/>
  <path d="M50 25Q51 7 68 4Q85 7 86 25Z" fill="${c('#8aa4b2')}"/><path d="M68 4Q85 7 86 25H75Q77 12 68 4Z" fill="${c('#61808f')}"/><path d="M68 4Q59 12 59.500 25M68 4V25" stroke="${c('#61808f')}" stroke-width=".9" fill="none"/><path d="M68 4V-3" stroke="${c('#e6a800')}" stroke-width="1.500"/><circle cx="68" cy="-3" r="1.700" fill="${c('#ffc21c')}"/>
  <path d="M48 37H88V44H48Z" fill="${c('#139fb0')}"/>${rep(7,i=>`<path d="M${51+i*5.700} 37.500l2.300 3-2.300 3-2.300-3z" fill="${c('#e6f7f5')}"/><circle cx="${51+i*5.700}" cy="40.500" r=".9" fill="${c('#d8412f')}"/>`)}
  ${sign(49,46,38,'BÜYÜKADA','#12305a','#ffd95a',5.400)}${rep(3,i=>parch(49.500+i*12.800,58,10.500,26,WIN2))}${rep(3,i=>`<path d="M${54.700+i*12.800} 60V84M${49.500+i*12.800} 70.500h10.500" stroke="${CR}" stroke-width="1"/>`)}
  <path d="M16 57H44M92 57H120" stroke="${c('#139fb0')}" stroke-width="1.800"/>${lampP(7)}${cat(38,84,'#5d6472')}</svg>`,
 // Büyükada, Mavi Marmara (Şehit Murat Yüksel İskelesi): beyaz sıva, geniş kahve saçak, basık büyük kemer
 buyukadaMM:`<svg viewBox="0 0 130 110">${quay(-1)}
  <path d="M96 48L112 20L128 48Z" fill="none"/><path d="M92 84V30H128V84Z" fill="${c('#f6dfc6')}"/><path d="M92 30Q93 20 101 19Q109 20 110 30Z" fill="${c('#9fb4c2')}"/><path d="M114 30Q115 20 122 19Q129 20 130 30Z" fill="${c('#9fb4c2')}"/>${rep(3,r=>rep(3,i=>`<rect x="${96+i*11}" y="${35+r*11}" width="5.500" height="7" rx="1" fill="${WIN}"/>`))}
  <path d="M8 60H124V65H8Z" fill="${c('#8f4a34')}"/><path d="M14 65V84M116 65V84" stroke="${c('#5d4a40')}" stroke-width="1.800"/>
  <path d="M24 84V42H106V84Z" fill="${c('#fbf6ea')}"/><path d="M100 42H106V84H100Z" fill="${c('#ddd0ba')}"/><path d="M24 77H106V84H24Z" fill="${c('#d99f82')}"/>
  <path d="M13 42L18 33H112L117 42Z" fill="${c('#a5553d')}"/><path d="M13 42H117L115 45H15Z" fill="${c('#6e3527')}"/><path d="M18 33H112L113 35H17Z" fill="${c('#d08468')}"/>
  <text x="65" y="51.500" text-anchor="middle" font-size="4.300" font-weight="600" fill="${c('#3a2a22')}">MAVİ MARMARA</text><text x="65" y="58" text-anchor="middle" font-size="6" font-weight="700" fill="${c('#3a2a22')}" letter-spacing=".4">BÜYÜKADA</text>
  <path d="M46 84V70Q48 61 65 60.500Q82 61 84 70V84Z" fill="${c('#a5553d')}"/><path d="M49 84V71Q51 65 65 64.500Q79 65 81 71V84Z" fill="${WIN2}"/><path d="M57 65.500V84M65 65V84M73 65.500V84" stroke="${c('#5d4a40')}" stroke-width="1.300"/>
  <path d="M29 77V66Q30 61.500 34.500 61.500T40 66V77ZM90 77V66Q91 61.500 95.500 61.500T101 66V77Z" fill="${WIN}" stroke="${c('#a5553d')}" stroke-width="1.500"/>${lampP(5)}</svg>`,
 // Büyükada, Prenstur iskelesi (temsili), arkada ada köşkleri ve çamlar
 buyukadaPT:`<svg viewBox="0 0 130 110">${quay(-1,'#b3b0a6')}${pine(120,84,2)}
  <path d="M74 84V38H108V84Z" fill="${c('#ffe3ea')}"/><path d="M70 38L91 20L112 38Z" fill="${c('#c8553a')}"/><path d="M70 38H112L110 41H72Z" fill="${c('#8e3827')}"/>${rep(3,i=>`<rect x="${78+i*10}" y="46" width="6" height="9" rx="1" fill="${WIN}"/><path d="M${76.500+i*10} 46v9M${85.500+i*10} 46v9" stroke="${c('#5aa08a')}" stroke-width="2"/>`)}
  <path d="M20 84V56H92V84Z" fill="${W}"/><path d="M20 78H92V84H20Z" fill="${c('#1fb0d4')}"/><path d="M12 56L22 42H90L100 56Z" fill="${c('#1795b8')}"/><path d="M12 56H100L98 59H14Z" fill="${c('#0b6c88')}"/><path d="M22 42H90L91.500 44H20.500Z" fill="${c('#8fe3f0')}"/>${rep(9,i=>`<path d="M${28+i*7} 43L${21+i*8.800} 56" stroke="${c('#0b6c88')}" stroke-width=".9"/>`)}
  ${sign(30,48,52,'BÜYÜKADA','#e2323f','#ffffff',5.600)}<path d="M44 84V65H68V84Z" fill="${c('#0b6c88')}"/><path d="M45.500 84V66.500H55.300V84ZM56.700 84V66.500H66.500V84Z" fill="${WIN2}"/><rect x="25" y="65" width="14" height="10" rx="1.500" fill="${WIN}"/><rect x="73" y="65" width="14" height="10" rx="1.500" fill="${WIN}"/>${lampP(6)}${cat(108,84,'#ffffff')}</svg>`
};
