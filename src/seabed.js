// ---- En alttaki deniz dibi ----
const fishy=(x,y,s,a,b,cls)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="fish ${cls}"><path class="ftail" d="M-9 0L-18-7Q-15 0-18 7Z" fill="${c(b)}"/><path d="M-3-6Q2-12 7-6Z" fill="${c(b)}"/><path d="M-11 0Q-2-10 9-5Q14-2 14 0Q14 2 9 5Q-2 10-11 0Z" fill="${c(a)}"/><path d="M1-7Q-2 0 1 7L4 6.500Q1 0 4-6.500Z" fill="${c('#ffffff')}" opacity=".85"/><circle cx="9" cy="-1.500" r="1.700" fill="#fff"/><circle cx="9.500" cy="-1.500" r=".9" fill="#14263f"/></g></g>`;
const weed=(x,h,d)=>`<g transform="translate(${x} 74)"><path class="weed" style="animation-delay:${d}s" d="M0 0Q-7 ${-h*.3} 0 ${-h*.5}T0 ${-h}Q6 ${-h*.7} 4 ${-h*.5}T5 0Z" fill="${c('#1f9d7a')}"/></g>`;
const seabed=`<svg viewBox="0 0 390 84" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
${weed(22,44,0)}${weed(32,30,-1.2)}${weed(346,34,-.6)}${weed(357,50,-2)}${weed(367,28,-1.6)}
${fishy(150,22,1,'#ff9d1f','#e0631b','a')}${fishy(250,40,.8,'#ffc21c','#d99400','b')}${fishy(90,46,.7,'#ff6b6b','#c4212f','d')}
<path d="M0 84V70Q48 58 104 67T214 66T318 68T390 63V84Z" fill="${c('#d9b876')}"/><path d="M0 84V77Q70 70 150 76T300 76T390 73V84Z" fill="${c('#c49f5c')}"/>
<path transform="translate(122 70) rotate(12)" d="M0-7L2-2.200L7-2L3 1.300L4.500 6.500L0 3.500L-4.500 6.500L-3 1.300L-7-2L-2-2.200Z" fill="${c('#ff7a59')}" stroke="${c('#ff7a59')}" stroke-width="2" stroke-linejoin="round"/>
<g transform="translate(276 69)"><path d="M-8 3Q-8-7 0-7T8 3Z" fill="${c('#f6d7e0')}"/><path d="M-4 3L-2.500-6M0 3V-7M4 3L2.500-6" stroke="${c('#d99bb0')}" stroke-width="1.200"/></g>
${rep(4,i=>`<circle class="bub" style="animation-delay:${-i*1.7}s" cx="${[44,200,330,206][i]}" cy="62" r="${[2,2.6,1.8,1.5][i]}" fill="none" stroke="#cfeaff" stroke-width="1"/>`)}</svg>`;
