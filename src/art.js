// ---- Çizimler. c() ile verilen her renk gece/gündüz tonuna göre otomatik karışır ----
const REG=new Set();
const c=h=>{REG.add(h);return `var(--c${h.slice(1)})`};
const W=c('#ffffff'),W2=c('#dfe8f2'),W3=c('#b9c8da'),INK=c('#14263f'),WIN='var(--win)',WIN2='var(--win2)';
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const flag=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 24V-1" stroke="${c('#8a97a8')}" stroke-width="1.6" stroke-linecap="round"/><g class="flag"><path d="M0 0Q5-3 10 0T21 0V13Q16 16 10.500 13T0 13Z" fill="${c('#e30a17')}"/><circle cx="8" cy="6.500" r="3.400" fill="#fff"/><circle cx="9" cy="6.500" r="2.700" fill="${c('#e30a17')}"/><path d="M13.600 4.600l.6 1.300 1.400.1-1 1 .3 1.400-1.300-.7-1.200.7.2-1.400-1-1 1.400-.1z" fill="#fff"/></g></g>`;
const heads=(x,y,n,g,cols=['#f4b183','#8d5a3b','#ffd2a8'])=>rep(n,i=>`<g transform="translate(${x+i*g+(i%3)} ${y})"><path d="M-3 8Q-3 2.500 0 2.500T3 8Z" fill="${c(['#ff6b5e','#2f7de1','#ffc531','#35b58a','#7a5cd6'][(i*3)%5])}"/><circle r="2.300" fill="${c(cols[i%3])}"/><path d="M-2.300-.3A2.300 2.300 0 0 1 2.300-.3Q0-1.400-2.300-.3Z" fill="${c('#3a2418')}"/></g>`);
const life=(x,y,r=3.400)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${W}" stroke-width="2.200"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c('#ff5a3c')}" stroke-width="2.200" stroke-dasharray="${r*.785} ${r*.785}"/>`;
const rail=(x1,x2,y,h=6)=>`<path d="M${x1} ${y}H${x2}M${x1} ${y+h/2}H${x2}${rep(Math.floor((x2-x1)/7)+1,i=>`M${x1+i*7} ${y}v${h}`)}" stroke="${W3}" stroke-width=".8" fill="none"/>`;

const SHIPS={
 sh:`<svg viewBox="0 0 240 110">
  ${flag(9,38,.95)}
  <path d="M168 24V2M168 7h9M168 7L150 24" stroke="${c('#6d7d92')}" stroke-width="1.300" fill="none"/>
  <circle cx="168" cy="2" r="1.800" fill="var(--lamp)"/>
  <g><path d="M92 31L95 5H116L115 31Z" fill="${c('#ffc21c')}"/><path d="M108 5H116L115 31H107Z" fill="${c('#e39a06')}"/><path d="M94.300 11L95 3.500Q105.500 1 116.200 3.500L116 11Z" fill="${c('#1b1f2b')}"/>
   <g stroke="${c('#d71f2b')}" stroke-width="1.700" stroke-linecap="round" fill="none"><path d="M100 15l9 11M109 15l-9 11"/><path d="M98.500 22.500q.3 4 4 3.800M110.500 22.500q-.3 4-4 3.800"/></g></g>
  <path d="M139 30V17Q139 14 142 14H168Q172 14 174 18L178 30Z" fill="${W}"/><path d="M143 18H166.500Q168.500 18 169.500 20L171.500 25H143Z" fill="${WIN}"/><path d="M150 18v7M157 18v7M164 18v7" stroke="${W}" stroke-width="1.200"/><path d="M137 14Q155 10 173 13.500L175 16H137Z" fill="${c('#17375e')}"/>
  <path d="M30 50V32H188Q193 40 196 50Z" fill="${W}"/><path d="M30 33H188.500L190 36.500H30Z" fill="${W3}"/>
  <path d="M24 28.500H186Q191 29 192 33H24Z" fill="${W2}"/><path d="M24 28.500H186Q188 28.600 189 29.500H24Z" fill="${W}"/>
  ${rep(10,i=>`<rect x="${66+i*11.800}" y="38" width="8.600" height="8" rx="1.600" fill="${i%4==1?WIN2:WIN}"/>`)}
  <path d="M30 37H60V50H30Z" fill="${c('#5c7390')}"/>${heads(35,41,4,7)}${rail(26,61,44,6)}<path d="M29 33v17M44 33v17M60 33v17" stroke="${W}" stroke-width="1.600"/>
  <g transform="translate(68 24)"><path d="M0 0H17Q16 6 12 6H4Q1 6 0 0Z" fill="${c('#ff7a2e')}"/><path d="M0 0H17L16.600 1.600H.4Z" fill="${W}"/></g>
  <path d="M12 50H204Q212 58 216 68Q150 77 96 76Q48 75 11 69Z" fill="${W}"/><path d="M12 50H204L207 54H12Z" fill="${W3}"/>
  <path d="M8 47.500H200Q206 48 208 51.500H8Z" fill="${W2}"/>
  ${rep(14,i=>`<rect x="${20+i*12.700}" y="57" width="9.400" height="9" rx="2" fill="${i%5==2?WIN2:WIN}"/>`)}
  <path d="M5 66Q60 76 110 75.500Q180 75 238 57Q232 84 212 104H26Q8 98 5 66Z" fill="${c('#15233d')}"/>
  <path d="M5 66Q60 76 110 75.500Q180 75 238 57L237 61Q180 79.500 110 80Q58 80.500 5.500 71Z" fill="${W}"/>
  <path d="M5.700 74Q60 84 112 83.500Q184 83 236 64L235.500 66Q184 85.500 112 86Q58 86.500 6 76.500Z" fill="${c('#ffc21c')}"/>
  <path d="M13 92H222Q217 99 212 104H26Q17 101 13 92Z" fill="${c('#b3262f')}"/>
  <path d="M212 78q3 1 3 5M215.500 84l-5-1" stroke="${W}" stroke-width="1.500" fill="none"/>${life(40,70,2.800)}${life(188,69.500,2.800)}
 </svg>`,
 mm:`<svg viewBox="0 0 240 110">
  ${flag(16,30,1.05)}
  <path d="M150 17V-2M143 3H157M145.500 8H154.500M150 -2l-4 5M150-2l4 5" stroke="${c('#eef3f8')}" stroke-width="1.700" fill="none"/><circle cx="150" cy="-3" r="1.800" fill="var(--lamp)"/><circle cx="138" cy="13" r="3.600" fill="${W}"/><circle cx="163" cy="14" r="2.800" fill="${W}"/>
  <path d="M34 28H128V44H34Z" fill="${c('#9fc4dc')}"/>${heads(42,34,10,8.300)}<path d="M36 24V44M59 24V44M82 24V44M105 24V44" stroke="${W}" stroke-width="2"/>${rail(28,128,38,7)}
  <path d="M28 25Q29 21 34 21H132V26H28Z" fill="${W}"/><path d="M28 25L28.400 23.600H132V26H28Z" fill="${c('#19b5c4')}"/>
  <path d="M120 45V24Q120 20 125 20H160Q167 21 172 29L181 45Z" fill="${W}"/><path d="M126 25H159Q164 26 168 33L170 37H126Z" fill="${c('#12385f')}"/><path d="M127 26H158.500Q162 27 164.500 31H127Z" fill="${WIN}"/><path d="M139 25v12M152 25v12" stroke="${W}" stroke-width="1.600"/>
  <path d="M116 21Q118 15.500 126 15.500H160Q169 16.500 173 21.500Z" fill="${c('#ff7d2a')}"/><path d="M118 18.300Q121 15.500 126 15.500H160Q165 16 168.500 18.300Z" fill="${c('#ffab5e')}"/>
  <path d="M18 66V48Q18 44 23 44H178Q194 50 200 66Z" fill="${W}"/><path d="M18 47.500Q18 44 23 44H178Q182 45.300 185 47.500Z" fill="${W3}"/>
  <path d="M30 50H146V61H30Z" fill="${c('#12385f')}"/><path d="M31 51H146V57H31Z" fill="${WIN}"/>${rep(8,i=>`<path d="M${44+i*13.500} 50v11" stroke="${W}" stroke-width="2.200"/>`)}
  <path d="M136 66L152 46H160L147 66Z" fill="${W}"/><path d="M158 49H181Q190 53 194 62H152Z" fill="${c('#e2202c')}"/><circle cx="170" cy="56" r="4.200" fill="#fff"/><circle cx="171.300" cy="56" r="3.300" fill="${c('#e2202c')}"/><path d="M177 53.500l.8 1.700 1.900.2-1.400 1.300.4 1.900-1.700-1-1.700 1 .4-1.900-1.400-1.300 1.900-.2z" fill="#fff"/>
  <path d="M7 64Q100 71 196 65Q220 62 238 51Q231 82 210 104H26Q11 96 7 64Z" fill="${c('#1149c4')}"/>
  <path d="M7 64Q100 71 196 65Q220 62 238 51L236.800 56Q220 66 196 69Q100 75 7.500 68Z" fill="${c('#3f7df0')}"/>
  <path d="M12 88Q100 93 206 88Q216 87 223.500 84Q217 96 210 104H26Q16 99 12 88Z" fill="${c('#0a2c86')}"/>
  ${rep(9,i=>`<circle cx="${28+i*18.500}" cy="${72.500+Math.sin(i/2.600)*1}" r="4" fill="${c('#1a1d28')}"/><circle cx="${28+i*18.500}" cy="${72.500+Math.sin(i/2.600)*1}" r="1.600" fill="${c('#1149c4')}"/>`)}
  <text x="66" y="86.500" font-size="8" font-weight="700" fill="${W}" letter-spacing=".8">MAVİ MARMARA</text>
  <path d="M196 64V57M205 62.500V56M214 60V54M196 57.500L214 54M196 60.500L214 57" stroke="${W}" stroke-width="1.200"/>${life(96,37,3)}${life(48,37,3)}
 </svg>`,
 pt:`<svg viewBox="0 0 240 110">
  <path d="M152 20V-3M146 2H158M148 7H156" stroke="${c('#8a97a8')}" stroke-width="1.700" fill="none"/><circle cx="152" cy="-4" r="1.800" fill="var(--lamp)"/>
  <path d="M152-2Q180 12 206 52" stroke="${c('#8a97a8')}" stroke-width=".7" fill="none"/>${rep(5,i=>{const t=(i+.6)/5.600,x=152*(1-t)**2+2*t*(1-t)*180+t*t*206,y=-2*(1-t)**2+24*t*(1-t)+52*t*t;return `<path class="flag" d="M${x.toFixed(1)} ${y.toFixed(1)}l8 5.500-7 3.500z" fill="${c('#e30a17')}"/>`})}
  <path d="M34 30H126V46H34Z" fill="${c('#a9d9de')}"/>${heads(42,36,10,8.300,['#8d5a3b','#ffd2a8','#f4b183'])}${rail(24,128,40,7)}
  <path d="M26 27Q27 24 31 24H140V28H26Z" fill="${W}"/><path d="M26 27V28H140V26.500H26.200Z" fill="${W3}"/><path d="M34 28V46M56 28V46M78 28V46M100 28V46" stroke="${W}" stroke-width="1.800"/>
  <path d="M120 47V27Q120 22 125 22H160Q170 23 176 33L186 47Z" fill="${W}"/><path d="M128 27H161Q168 28.500 172 36L174 39H128Z" fill="${c('#1d2b3c')}"/><path d="M129 28H160.500Q165 29 168 33H129Z" fill="${WIN}"/><path d="M142 27v12M156 27v12" stroke="${W}" stroke-width="1.700"/>
  <path d="M116 23Q134 17.500 162 19Q171 20 176 25Z" fill="${W}"/><path d="M116 23Q146 21.500 176 25L175 26.500H118Z" fill="${W3}"/>
  <path d="M16 68V50Q16 46 21 46H184Q202 53 210 68Z" fill="${W}"/><path d="M16 49.500Q16 46 21 46H184Q188.500 47.600 192 49.500Z" fill="${W3}"/>
  <path d="M26 53H180Q188 57 193 64H26Z" fill="${c('#1d2b3c')}"/><path d="M27 54H179.500Q184 56.500 187.500 60H27Z" fill="${WIN}"/>${rep(10,i=>`<path d="M${40+i*14.500} 53v11" stroke="${c('#1d2b3c')}" stroke-width="1.600"/>`)}
  <path d="M92 68L110 46H120L104 68Z" fill="${W}"/>
  <path d="M8 66Q100 72 200 66.500Q222 64 237 54Q231 83 210 104H28Q12 97 8 66Z" fill="${W}"/>
  <path d="M8 66Q100 72 200 66.500Q222 64 237 54L236 58Q222 67.500 200 70Q100 75.500 8.500 69.500Z" fill="${c('#1fb0d4')}"/>
  <path d="M12 86Q100 91 206 86.500Q217 85 225 81L223 84.500Q216 88 206 89.500Q100 94 12.600 89Z" fill="${c('#dfe8f2')}"/>
  <path d="M12.800 90Q100 95 206 90.500Q214 89.500 221 87Q216 97 210 104H28Q17 100 12.800 90Z" fill="${c('#d3222f')}"/>
  ${rep(11,i=>`<circle cx="${24+i*16.600}" cy="${77+Math.sin(i/3.200)*1}" r="4.300" fill="${c('#1a1d28')}"/><circle cx="${24+i*16.600}" cy="${77+Math.sin(i/3.200)*1}" r="1.700" fill="${W}"/>`)}
  <path d="M204 65V57M213 63V56M222 60V53M204 57.500L222 53.500M204 61L222 57" stroke="${W}" stroke-width="1.200"/>${life(67,39,3)}${life(89,39,3)}${flag(12,32,1)}
 </svg>`
};
const quay=(dir,col='#b9b1a6',x0=0,x1=130)=>`<path d="M${x0} 84H${x1}V122H${x0}Z" fill="${c(col)}"/><path d="M${x0} 84H${x1}V88H${x0}Z" fill="${c('#efe7da')}"/><path d="M${x0} 96H${x1}V122H${x0}Z" fill="${c('#4d5a5e')}" opacity=".55"/>${rep(4,i=>{const x=(dir>0?x1-12:x0+12)-dir*i*26;return `<g><circle cx="${x}" cy="94" r="4.200" fill="${c('#23262e')}"/><circle cx="${x}" cy="94" r="1.700" fill="${c('#6b6f78')}"/></g>`})}<path d="M${dir>0?x1-5:x0+5} 84v-4.500M${dir>0?x1-7.500:x0+2.500} 79.500h5" stroke="${c('#23262e')}" stroke-width="2.400" stroke-linecap="round"/>`;
const lampP=(x,y=84)=>`<path d="M${x} ${y}V${y-26}q0-4 4-4" stroke="${c('#22354d')}" stroke-width="1.500" fill="none"/><circle class="glow" cx="${x+5}" cy="${y-28}" r="8" fill="#ffe08a"/><circle cx="${x+5}" cy="${y-28.500}" r="2.200" fill="var(--lamp)"/>`;
const sign=(x,y,w,t,bg,fg,fs=6.400)=>`<rect x="${x}" y="${y}" width="${w}" height="${fs+4}" rx="2" fill="${c(bg)}"/><text x="${x+w/2}" y="${y+fs+.9}" text-anchor="middle" font-size="${fs}" font-weight="700" letter-spacing=".5" fill="${c(fg)}">${t}</text>`;
const parch=(x,y,w,h,f)=>`<path d="M${x} ${y+h}V${y+w*.55}Q${x+w*.06} ${y+w*.15} ${x+w/2} ${y}Q${x+w*.94} ${y+w*.15} ${x+w} ${y+w*.55}V${y+h}Z" fill="${f}"/>`;
const pine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-1.500 0Q0-10-1-22H1.500Q1-10 2 0Z" fill="${c('#7a4d33')}"/><path d="M-15-19Q-17-27-9-28Q-6-37 3-34Q13-36 13-27Q19-24 14-19Q0-15-15-19Z" fill="${c('#2f8a5b')}"/><path d="M-15-19Q0-15 14-19Q17-21.500 15-24.500Q2-20-15.500-23Q-16-21-15-19Z" fill="${c('#1f6a4b')}"/></g>`;
const cat=(x,y,col='#f2a24a')=>`<g transform="translate(${x} ${y})" fill="${c(col)}"><path d="M-4 0Q-5-7 0-8Q4-7 4 0Z"/><circle cx="0" cy="-10" r="3.200"/><path d="M-3-11l-.3-4 2.600 1.800zM3-11l.3-4-2.600 1.800z"/><path class="tail" d="M4-1Q9-1 8-7" stroke="${c(col)}" stroke-width="1.700" fill="none" stroke-linecap="round"/></g>`;
