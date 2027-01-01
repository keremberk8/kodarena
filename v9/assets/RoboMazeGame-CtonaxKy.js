import{c as fe,r as f,s as g,z as Ne,j as e,h as Ce,y as Pe,Y as me,C as Le,S as xe,m as Se,U as ze,P as Ee,o as $e}from"./index-B_2Z3u6F.js";import{r as Ke}from"./codeRunner-CabDUwxp.js";import{a as Be,C as Re}from"./CodeEditor-DBnfUnTX.js";import{L as De}from"./LevelTierFilterBar-DqqcwuG1.js";import{G as Te}from"./GameHowToPlayBar-Cs-WdRSi.js";import{S as te}from"./star-C8OGS9pz.js";import{L as Me}from"./lock-Dg56aS7A.js";import{F as Ae}from"./fast-forward-DsvC1lxh.js";import{S as Ge}from"./square-CGJJzyF5.js";import{R as ue}from"./rotate-ccw-B5uQ7f0N.js";import{Z as Je}from"./zap-vkGf3haE.js";import{C as Oe}from"./circle-help-BKwdHEeH.js";import"./chevron-up-BV_SXQvC.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Ie=fe("Compass",Fe);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"M6 3h12l4 6-10 13L2 9Z",key:"1pcd5k"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6",key:"1fcu3u"}],["path",{d:"M2 9h20",key:"16fsjt"}]],pe=fe("Gem",He),be=300,ne={0:0,1:1,2:0,3:-1},le={0:-1,1:0,2:1,3:0},N=[{id:1,title:"İlk Adımlar",concept:"Sıralı Komutlar",briefing:"Mars keşif robotunu ileri sür, yol üzerindeki enerji kristalini topla ve yeşil üs ışığına ulaş!",grid:["#######","#######","#S.C.E#","#######","#######"],startDir:1,parLines:5,starterPy:`# Robotu ileri sür ve kristali al!
ileri()
ileri()
kristal_al()
`,starterJs:`// Robotu ileri sür ve kristali al!
ileri();
ileri();
kristal_al();
`,hint:"Kristali aldıktan sonra 2 kez daha ileri() çağırarak çıkış ışığına ulaşabilirsin.",solutionPy:`ileri()
ileri()
kristal_al()
ileri()
ileri()`,solutionJs:`ileri();
ileri();
kristal_al();
ileri();
ileri();`,suggestedChips:["ileri()","kristal_al()"]},{id:2,title:"Köşe Dönüşü",concept:"Yön Değiştirme",briefing:"Krater duvarlarının etrafından dolaş! saga_don() ve sola_don() komutlarıyla yönünü ayarla.",grid:["######","#S.C##","###.##","###.E#","######"],startDir:1,parLines:8,starterPy:`# Kristale ulaş, sağa dön, sonra sola dön!
ileri()
ileri()
kristal_al()
`,starterJs:`// Kristale ulaş, sağa dön, sonra sola dön!
ileri();
ileri();
kristal_al();
`,hint:"Kristalden sonra saga_don(), 2 kez ileri(), sonra sola_don() ve 1 kez ileri() yap!",solutionPy:`ileri()
ileri()
kristal_al()
saga_don()
ileri()
ileri()
sola_don()
ileri()`,solutionJs:`ileri();
ileri();
kristal_al();
saga_don();
ileri();
ileri();
sola_don();
ileri();`,suggestedChips:["ileri()","saga_don()","sola_don()","kristal_al()"]},{id:3,title:"Döngü Gücü",concept:"for Döngüsü",briefing:"Önünde 5 enerji kristali dizili! Tek tek yazmak yerine bir for döngüsüyle 4 satırda 3 yıldız kap!",grid:["#########","#########","#SCCCCCE#","#########","#########"],startDir:1,parLines:4,starterPy:`# Par hedefi: en fazla 4 satır!
for i in range(5):
    
`,starterJs:`// Par hedefi: en fazla 4 satır!
for (let i = 0; i < 5; i++) {
    
}
`,hint:"Döngünün içinde ileri() ve kristal_al() çağır; döngü bittikten sonra 1 kez daha ileri() yap!",solutionPy:`for i in range(5):
    ileri()
    kristal_al()
ileri()`,solutionJs:`for (let i = 0; i < 5; i++) {
    ileri();
    kristal_al();
}
ileri();`,suggestedChips:["for i in range(5):","ileri()","kristal_al()"]},{id:4,title:"Merdiven Çıkışı",concept:"Tekrarlanan Desen",briefing:"Kanyon basamaklarını 4 kez tekrar eden bir merdiven deseniyle tırman ve her basamaktaki kristali topla!",grid:["########","#####CE#","####C.##","###C.###","##C.####","#S.#####","########"],startDir:1,parLines:7,starterPy:`# 1 basamak: ileri, sola_don, ileri, kristal_al, saga_don
for i in range(4):
    
`,starterJs:`// 1 basamak: ileri, sola_don, ileri, kristal_al, saga_don
for (let i = 0; i < 4; i++) {
    
}
`,hint:"Her basamakta ileri(), sola_don(), ileri(), kristal_al(), saga_don() yap. 4 basamaktan sonra bir ileri() daha!",solutionPy:`for i in range(4):
    ileri()
    sola_don()
    ileri()
    kristal_al()
    saga_don()
ileri()`,solutionJs:`for (let i = 0; i < 4; i++) {
    ileri();
    sola_don();
    ileri();
    kristal_al();
    saga_don();
}
ileri();`,suggestedChips:["for i in range(4):","ileri()","sola_don()","saga_don()","kristal_al()"]},{id:5,title:"Lazer Kapı & Düğme",concept:"Sıralama & Görev Planı",briefing:"Çıkış yolunu kırmızı lazer bariyeri kapatıyor! Önce güneydeki sarı basınç düğmesine (B) basarak lazeri kapat, sonra kristali alıp çık.",grid:["########","#S..GCE#","#.#.####","#.B.####","########"],startDir:1,parLines:14,starterPy:`# Güneye dönüp B düğmesine bas, sonra lazer kapıdan geç!
saga_don()
`,starterJs:`// Güneye dönüp B düğmesine bas, sonra lazer kapıdan geç!
saga_don();
`,hint:"Sağa dön, 2 ileri, sola dön, 2 ileri (düğmeye basar!), sola dön, 2 ileri, sağa dön, 2 ileri (açılan kapıdan geçer!), kristal_al(), ileri()!",solutionPy:`saga_don()
for i in range(2):
    ileri()
sola_don()
for i in range(2):
    ileri()
sola_don()
for i in range(2):
    ileri()
saga_don()
ileri()
ileri()
kristal_al()
ileri()`,solutionJs:`saga_don();
ileri(); ileri();
sola_don();
ileri(); ileri();
sola_don();
ileri(); ileri();
saga_don();
ileri(); ileri();
kristal_al();
ileri();`,suggestedChips:["ileri()","saga_don()","sola_don()","kristal_al()","for i in range(2):"]},{id:6,title:"Sensörlü Pilot",concept:"while onum_bos():",briefing:"Koridorlar uzun — adım saymak yerine robotun ön sensörünü kullan! Önü boş olduğu sürece ilerle.",grid:["#########","#S......#","#######.#","#######.#","#######.#","#E.....C#","#########"],startDir:1,parLines:9,starterPy:`# Adım sayma! while onum_bos(): kullan
while onum_bos():
    ileri()
`,starterJs:`// Adım sayma! while (onum_bos()) kullan
while (onum_bos()) {
    ileri();
}
`,hint:"Üç kez duvar görene kadar while onum_bos(): ileri() yap. İkinci koridorun sonunda kristal_al() çağırıp sağa dön!",solutionPy:`while onum_bos():
    ileri()
saga_don()
while onum_bos():
    ileri()
kristal_al()
saga_don()
while onum_bos():
    ileri()`,solutionJs:`while (onum_bos()) {
    ileri();
}
saga_don();
while (onum_bos()) {
    ileri();
}
kristal_al();
saga_don();
while (onum_bos()) {
    ileri();
}`,suggestedChips:["while onum_bos():","ileri()","saga_don()","kristal_al()"]},{id:7,title:"Kristal Avcısı",concept:"Sensör if Koşulu",briefing:"Kristaller koridorlara düzensiz dağılmış! Her adımda if kristal_var(): kontrolü yaparak hepsini otomatik topla.",grid:["#########","#S.C..C.#","#######.#","#E.C.C..#","#########"],startDir:1,parLines:7,starterPy:`# 3 koridoru tek döngüde tara!
for tur in range(3):
    while onum_bos():
        ileri()
        
`,starterJs:`// 3 koridoru tek döngüde tara!
for (let tur = 0; tur < 3; tur++) {
    while (onum_bos()) {
        ileri();
        
    }
}
`,hint:"while döngüsünün içine if kristal_var(): kristal_al() ekle, while bittiğinde saga_don() çağır!",solutionPy:`for tur in range(3):
    while onum_bos():
        ileri()
        if kristal_var():
            kristal_al()
    saga_don()`,solutionJs:`for (let tur = 0; tur < 3; tur++) {
    while (onum_bos()) {
        ileri();
        if (kristal_var()) {
            kristal_al();
        }
    }
    saga_don();
}`,suggestedChips:["for tur in range(3):","while onum_bos():","if kristal_var():","kristal_al()","saga_don()"]},{id:8,title:"Teleport Tüneli",concept:"Portal + Lazer Kapı",briefing:"Kanyon iki odayı ayırıyor! Mor Portal P1'e girince P2'ye ışınlanacaksın. Düğmeye (B) bas, lazer kapıdan geç ve çık!",grid:["#########","#S.C.P###","#########","#Q..B.###","#####GCE#","#########"],startDir:1,parLines:10,starterPy:`# Portal P1 -> P2 ışınlar, yönün korunur!
while onum_bos():
    ileri()
    if kristal_var():
        kristal_al()
`,starterJs:`// Portal P1 -> P2 ışınlar, yönün korunur!
while (onum_bos()) {
    ileri();
    if (kristal_var()) kristal_al();
}
`,hint:"İlk while döngüsü seni portaldan geçirip düğmeye bastırarak duvar önüne kadar götürür! Sonra saga_don(), ileri(), sola_don(), ileri(), kristal_al(), ileri()!",solutionPy:`while onum_bos():
    ileri()
    if kristal_var():
        kristal_al()
saga_don()
ileri()
sola_don()
ileri()
kristal_al()
ileri()`,solutionJs:`while (onum_bos()) {
    ileri();
    if (kristal_var()) kristal_al();
}
saga_don();
ileri();
sola_don();
ileri();
kristal_al();
ileri();`,suggestedChips:["while onum_bos():","if kristal_var():","ileri()","saga_don()","sola_don()","kristal_al()"]},{id:9,title:"Kendi Fonksiyonunu Yaz",concept:"Fonksiyon Tanımlama (def)",briefing:"Mars reaktörünün etrafında 4 kenarlık kare rota var! Bir kare_tur() fonksiyonu tanımlayıp 4 kez çağırarak Par bonusu kap!",grid:["#######","#S.C.C#","#####.#","#E###C#","#C###.#","#C.C.C#","#######"],startDir:1,parLines:10,starterPy:`# Bir kenarı temizleyip dönen fonksiyon yaz!
def kare_tur():
    while onum_bos():
        

for i in range(4):
    kare_tur()
`,starterJs:`// Bir kenarı temizleyip dönen fonksiyon yaz!
function kare_tur() {
    while (onum_bos()) {
        
    }
}
for (let i = 0; i < 4; i++) {
    kare_tur();
}
`,hint:"kare_tur() içinde while onum_bos(): ileri() + if kristal_var(): kristal_al() yaz, döngü sonrası saga_don() ekle. Sonra 4 kez çağır!",solutionPy:`def kare_tur():
    while onum_bos():
        ileri()
        if kristal_var():
            kristal_al()
    saga_don()

for i in range(4):
    kare_tur()`,solutionJs:`function kare_tur() {
    while (onum_bos()) {
        ileri();
        if (kristal_var()) kristal_al();
    }
    saga_don();
}
for (let i = 0; i < 4; i++) {
    kare_tur();
}`,suggestedChips:["def kare_tur():","while onum_bos():","if kristal_var():","kristal_al()","saga_don()"]},{id:10,title:"Mars Kaptanı Finali",concept:"Tüm Beceriler Birleşiyor",briefing:"Son sınav! Düğmeye (B) bas, kristalleri topla, portaldan (P1→P2) ışınlan, yönünü çevir ve açılan lazer kapıdan geçerek Mars Kaptanı ol!",grid:["##########","#S.C..C.B#","########.#","#P.C....C#","##########","#Q..G.C.E#","##########"],startDir:1,parLines:12,starterPy:`# Tüm güçlerini birleştir: fonksiyon + while + if!
def duz_topla():
    while onum_bos():
        ileri()
        if kristal_var():
            kristal_al()

`,starterJs:`// Tüm güçlerini birleştir: fonksiyon + while + if!
function duz_topla() {
    while (onum_bos()) {
        ileri();
        if (kristal_var()) kristal_al();
    }
}

`,hint:"for i in range(3): duz_topla() ve saga_don() yaptığında P2 portalında kuzeye bakarsın. Bir kez daha saga_don() yapıp duz_topla() çağırırsan finale ulaşırsın!",solutionPy:`def duz_topla():
    while onum_bos():
        ileri()
        if kristal_var():
            kristal_al()

for i in range(3):
    duz_topla()
    saga_don()
saga_don()
duz_topla()`,solutionJs:`function duz_topla() {
    while (onum_bos()) {
        ileri();
        if (kristal_var()) kristal_al();
    }
}
for (let i = 0; i < 3; i++) {
    duz_topla();
    saga_don();
}
saga_don();
duz_topla();`,suggestedChips:["def duz_topla():","while onum_bos():","if kristal_var():","saga_don()","duz_topla()"]}];function ge(l){let y=1,x=1,a=1,$=1,o=null,d=null;const c=[];for(let _=0;_<l.grid.length;_++)for(let n=0;n<l.grid[_].length;n++){const L=l.grid[_][n];L==="S"?(y=n,x=_):L==="E"?(a=n,$=_):L==="C"?c.push(`${n},${_}`):L==="P"?o={x:n,y:_}:L==="Q"&&(d={x:n,y:_})}return{rows:l.grid.length,cols:l.grid[0].length,startX:y,startY:x,exitX:a,exitY:$,portalP:o,portalQ:d,crystals:c}}function he(l,y){return l.split(`
`).map(x=>x.trim()).filter(x=>!(!x||y==="python"&&x.startsWith("#")||y!=="python"&&x.startsWith("//")||y!=="python"&&(x==="}"||x==="{"))).length}function I(l,y,x){return x==="python"?l:x==="javascript"||x==="typescript"?y:x==="csharp"||x==="java"?y.replace(/\bfor\s*\(\s*let\s+(\w+)\s*=/g,"for (int $1 =").replace(/\bfunction\s+(\w+)\s*\(/g,"static void $1("):y.replace(/\bfor\s*\(\s*let\s+(\w+)\s*=/g,"for (int $1 =").replace(/\bfunction\s+(\w+)\s*\(/g,"void $1(")}const Q="__ROVER_HALT__:";function We(l,y,x){const a=ge(l),$=he(y,x);let o=a.startX,d=a.startY,c=l.startDir,_=l.startDir*90,n=!1,L=null,G=0,C=!1,S=!1;const z=new Set,M=new Set([`${o},${d}`]),p=[{x:o,y:d,dir:c,visualAngle:_,crystalsLeft:a.crystals.length,collectedKeys:[],visitedKeys:[`${o},${d}`],gateOpen:!1,line:null,status:"running",msg:"🚀 Rover göreve hazır! Komutlar yürütülüyor..."}],h=(m,v,b,A=!1)=>{p.push({x:o,y:d,dir:c,visualAngle:_,crystalsLeft:a.crystals.length-z.size,collectedKeys:Array.from(z),visitedKeys:Array.from(M),gateOpen:n,line:L,status:m,msg:v,sfx:b,teleportFlash:A})},E=()=>{if(G++,G>be)throw C=!0,h("crashed",`⚠️ Maksimum ${be} hareket sınırına ulaşıldı! Döngü koşulunu kontrol et.`,"crash"),new Error(`${Q}limit`)},R=(m,v)=>{if(v<0||v>=a.rows||m<0||m>=a.cols)return!1;const b=l.grid[v][m];return!(b==="#"||b==="G"&&!n)},P=Ke({language:x,code:y,extraGlobals:{__line:m=>{L=m},ileri:()=>{E();const m=o+ne[c],v=d+le[c];if(!R(m,v)){const A=v>=0&&v<a.rows&&m>=0&&m<a.cols&&l.grid[v][m]==="G";throw C=!0,h("crashed",A?"⚡ Kapalı lazer kapısına çarptın! Önce sarı düğmeye (B) basmalısın.":"💥 Mars kayasına çarptın! Yönünü veya adım sayını kontrol et.","crash"),new Error(`${Q}crash`)}o=m,d=v,M.add(`${o},${d}`);const b=l.grid[d][o];if(b==="B"&&!n){n=!0,h("running","🔓 Basınç düğmesine basıldı! Lazer kapıları açıldı!","power");return}if(b==="P"&&a.portalQ){h("running","🌀 Portal P1 algılandı — ışınlanma başlıyor...","power",!0),o=a.portalQ.x,d=a.portalQ.y,M.add(`${o},${d}`),h("running","✨ Portal P2 çıkışına ışınlandın!","power",!0);return}if(b==="Q"&&a.portalP){h("running","🌀 Portal P2 algılandı — ışınlanma başlıyor...","power",!0),o=a.portalP.x,d=a.portalP.y,M.add(`${o},${d}`),h("running","✨ Portal P1 çıkışına ışınlandın!","power",!0);return}if(b==="E"&&z.size===a.crystals.length)throw S=!0,h("won","🏆 Üs çıkış ışığına tüm kristallerle ulaştın!","win"),new Error(`${Q}win`);if(b==="E"){h("running",`⚠️ Çıkışa ulaştın ama hâlâ ${a.crystals.length-z.size} kristal kaldı!`,"warn");return}h("running",`🤖 İleri adım → (${String.fromCharCode(65+o)}${d+1})`,"step")},saga_don:()=>{E(),c=(c+1)%4,_+=90,h("running","↪️ 90° sağa dönüldü.","step")},sola_don:()=>{E(),c=(c+3)%4,_-=90,h("running","↩️ 90° sola dönüldü.","step")},kristal_al:()=>{E();const m=`${o},${d}`;l.grid[d][o]==="C"&&!z.has(m)?(z.add(m),h("running",`💎 Enerji kristali toplandı! (${z.size}/${a.crystals.length})`,"crystal")):h("running","⚠️ Bu karede toplanacak kristal yok.","warn")},onum_bos:()=>R(o+ne[c],d+le[c]),duvar_var:()=>!R(o+ne[c],d+le[c]),kristal_var:()=>l.grid[d][o]==="C"&&!z.has(`${o},${d}`),hedefte_mi:()=>l.grid[d][o]==="E"},maxSteps:8e3});if(!P.success&&P.error&&!P.error.includes(Q))return{frames:p,error:P.error,errorLine:P.errorLine&&P.errorLine>1?P.errorLine:L??P.errorLine,reachedExit:!1,allCrystals:!1,crashed:!0,usedLines:$,starsEarned:0};const O=S||!C&&o===a.exitX&&d===a.exitY,D=z.size===a.crystals.length,X=$>0&&$<=l.parLines;let T=0;return O?(a.crystals.length===0?T=X?3:2:T=1+(D?1:0)+(X?1:0),S||(p[p.length-1]={...p[p.length-1],status:"won",msg:D?"🏆 Görev tamamlandı! Üs çıkışına ulaşıldı!":"🏁 Çıkışa ulaştın! Tüm kristalleri toplayıp 3 yıldız alabilirsin!",sfx:"win"})):C||(p[p.length-1]={...p[p.length-1],status:"stopped",msg:"🛑 Komutlar bitti ama rover henüz çıkış ışığına (E) ulaşmadı.",sfx:"warn"}),{frames:p,reachedExit:O,allCrystals:D,crashed:C,usedLines:$,starsEarned:T}}const lr=({profile:l,onUpdateProfile:y,onBack:x})=>{const a=l.gameStars.robo||{},$=f.useMemo(()=>{let r=-1;for(let s=0;s<N.length;s++)(a[s]||0)>0&&(r=s);return r},[a]),[o,d]=f.useState("all"),[c,_]=f.useState(()=>{const r=l.skillLevel??"baslangic",s=r==="orta"?4:r==="ileri"?7:0;if(l.unlockAllMode)return s;let t=0;for(let u=0;u<N.length&&(u===0||(a[u-1]||0)>0||(a[u]||0)>0);u++)t=u;return Math.min(s,t)}),[n,L]=f.useState(l.preferredLanguage||"python"),[G,C]=f.useState(()=>{const r=l.skillLevel??"baslangic",s=r==="orta"?4:r==="ileri"?7:0;let t=s;if(!l.unlockAllMode){let u=0;for(let w=0;w<N.length&&(w===0||(a[w-1]||0)>0||(a[w]||0)>0);w++)u=w;t=Math.min(s,u)}return I(N[t].starterPy,N[t].starterJs,l.preferredLanguage||"python")}),[S,z]=f.useState(1),[M,U]=f.useState(!1),[p,h]=f.useState([]),[E,R]=f.useState(0),[J,P]=f.useState(!1),[O,D]=f.useState(null),[X,T]=f.useState(null),[m,v]=f.useState(null),b=f.useRef(null),A=f.useRef(null),i=N[c],j=f.useMemo(()=>ge(i),[i]),V=r=>l.unlockAllMode||r===0||r<=$+1,Z=()=>{b.current!==null&&(window.clearTimeout(b.current),b.current=null),P(!1)},F=()=>{Z(),h([]),R(0),D(null),T(null),v(null),A.current=null},q=r=>{if(!V(r)){g.wrong();return}g.click(),F(),_(r),U(!1),C(I(N[r].starterPy,N[r].starterJs,n))},ke=r=>{g.click(),F(),L(r),C(I(i.starterPy,i.starterJs,r))};f.useEffect(()=>()=>{b.current!==null&&window.clearTimeout(b.current)},[]),f.useEffect(()=>{if(!J||p.length===0)return;const r=p[E];if((r==null?void 0:r.sfx)==="step"?g.step():(r==null?void 0:r.sfx)==="crystal"?g.correct():(r==null?void 0:r.sfx)==="power"?g.powerup():(r==null?void 0:r.sfx)==="crash"?g.explode():(r==null?void 0:r.sfx)==="warn"?g.wrong():(r==null?void 0:r.sfx)==="win"&&g.levelUp(),E>=p.length-1){P(!1);const t=A.current;if(t&&t.reachedExit){const u=a[c]||0,w=Math.max(u,t.starsEarned),K=u===0?45+t.starsEarned*15:Math.max(0,(w-u)*15)+10,re={...a,[c]:w},ae=Object.values(re).filter(B=>B>0).length>=5&&!l.badges.includes("mars_pilot");v({stars:t.starsEarned,allCrystals:t.allCrystals,withinPar:t.usedLines<=i.parLines,usedLines:t.usedLines,xpGain:K,unlockedMarsBadge:ae}),y(B=>{const W=B.gameStars.robo||{},Y={...W,[c]:Math.max(W[c]||0,t.starsEarned)},se=Object.values(Y).filter(we=>we>0).length>=5?"mars_pilot":void 0,ce=Ne(B,K,se);return{...ce,gameStars:{...ce.gameStars,robo:Y}}})}return}const s=S===4?85:S===2?175:340;return b.current=window.setTimeout(()=>{R(t=>t+1)},s),()=>{b.current!==null&&window.clearTimeout(b.current)}},[J,E,p,S,c,i.parLines,y,l.badges,a]);const ee=()=>{Z(),D(null),T(null),v(null);const r=We(i,G,n);if(r.error){g.wrong(),D(r.error),T(r.errorLine??null),h(r.frames),R(r.frames.length-1);return}A.current={reachedExit:r.reachedExit,allCrystals:r.allCrystals,usedLines:r.usedLines,starsEarned:r.starsEarned},h(r.frames),R(0),P(!0)},k=p[E]||{x:j.startX,y:j.startY,dir:i.startDir,visualAngle:i.startDir*90,crystalsLeft:j.crystals.length,collectedKeys:[],visitedKeys:[`${j.startX},${j.startY}`],gateOpen:!1,line:null,status:"running",msg:'🛰️ Komutlarını yaz ve "Robotu Çalıştır" butonuna bas!'},ie=he(G,n),ye=f.useMemo(()=>{if(n==="python")return[{label:"ileri()",insert:"ileri()"},{label:"saga_don()",insert:"saga_don()"},{label:"sola_don()",insert:"sola_don()"},{label:"kristal_al()",insert:"kristal_al()"},{label:"for i in range(4):",insert:`for i in range(4):
    ileri()`},{label:"while onum_bos():",insert:`while onum_bos():
    ileri()`},{label:"if kristal_var():",insert:`if kristal_var():
    kristal_al()`},{label:"def tur():",insert:`def tur():
    ileri()`}];const r=n==="javascript"||n==="typescript"?"for (let i = 0; i < 4; i++)":"for (int i = 0; i < 4; i++)",s=n==="javascript"||n==="typescript"?"function tur()":n==="cpp"?"void tur()":"static void tur()";return[{label:"ileri();",insert:"ileri();"},{label:"saga_don();",insert:"saga_don();"},{label:"sola_don();",insert:"sola_don();"},{label:"kristal_al();",insert:"kristal_al();"},{label:"for (4x)",insert:`${r} {
    ileri();
}`},{label:"while (onum_bos())",insert:`while (onum_bos()) {
    ileri();
}`},{label:"if (kristal_var())",insert:`if (kristal_var()) {
    kristal_al();
}`},{label:s,insert:`${s} {
    ileri();
}`}]},[n]),H=r=>{g.click(),C(s=>{const t=s.trimEnd();return t?t+`
`+r+`
`:r+`
`})},_e=Object.values(a).reduce((r,s)=>r+s,0),je=Object.values(a).filter(r=>r>0).length,ve=Array.from({length:j.cols},(r,s)=>String.fromCharCode(65+s));return e.jsx("div",{className:"min-h-[calc(100vh-4rem)] mars-grid text-slate-100",children:e.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/35 bg-[#1a100b]/90 backdrop-blur px-4 py-3 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("button",{type:"button",onClick:()=>{g.click(),x()},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-100 bg-amber-950/60 hover:bg-amber-900/70 border border-amber-500/30 transition cursor-pointer",children:[e.jsx(Ce,{className:"w-4 h-4"}),"Oyunlar"]}),e.jsx("div",{children:e.jsxs("h1",{className:"text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2",children:[e.jsx("span",{children:"🤖"}),e.jsx("span",{children:"ROBO-ROTA: Mars Labirenti"}),e.jsxs("span",{className:"hidden md:inline text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30",children:["Bölüm ",i.id," / 10"]})]})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 text-xs",children:[e.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-amber-500/30 font-bold text-amber-300",children:[e.jsx(te,{className:"w-3.5 h-3.5 fill-amber-400 text-amber-400"}),e.jsxs("span",{children:[_e," / 30"]})]}),e.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 font-bold text-emerald-300",children:[e.jsx(Pe,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsxs("span",{children:[je,"/10 Geçildi"]})]})]})]}),e.jsx(Te,{title:"Robo-Mars — Nasıl Oynanır?",steps:["Haritada robotun (S), kristallerin (C) ve yeşil çıkışın (E) yerini incele.","Sağda ileri(), saga_don(), sola_don(), kristal_al() veya for döngüsü yaz.",'"Çalıştır"a bas; tüm kristalleri toplayıp çıkış ışığına ulaş!'],exampleCode:i.suggestedChips.slice(0,3).join(" · "),exampleLabel:"Başlangıç Kodunu Sıfırla",onInsertExample:()=>C(I(i.starterPy,i.starterJs,n))}),e.jsx(De,{value:o,onChange:d,totalCount:N.length,currentIndex:c,accent:"amber",onJumpToTier:r=>{const s=N.findIndex((t,u)=>me(u,N.length)===r&&V(u));s>=0&&q(s)}}),e.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1",children:N.map((r,s)=>{if(o!=="all"&&me(s,N.length)!==o)return null;const t=a[s]||0,u=V(s),w=s===c;return e.jsxs("button",{type:"button",onClick:()=>q(s),className:`shrink-0 flex flex-col items-center px-3 py-2 rounded-2xl border transition min-w-[78px] ${w?"bg-gradient-to-b from-amber-500/30 to-orange-950/80 border-amber-400 text-white shadow-lg shadow-amber-500/20 cursor-pointer":u?"bg-[#1b110c]/85 border-amber-800/60 text-amber-100/80 hover:border-amber-500/70 cursor-pointer":"bg-slate-950/60 border-slate-800 text-slate-500 cursor-not-allowed opacity-65"}`,children:[e.jsx("div",{className:"text-[11px] font-black flex items-center gap-1",children:u?`L${r.id}`:e.jsx(Me,{className:"w-3 h-3"})}),e.jsx("div",{className:"flex items-center gap-0.5 mt-1",children:[1,2,3].map(K=>e.jsx(te,{className:`w-2.5 h-2.5 ${K<=t?"fill-amber-400 text-amber-400":"text-slate-700"}`},K))})]},r.id)})}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5 items-start",children:[e.jsxs("div",{className:"lg:col-span-7 space-y-4",children:[e.jsxs("div",{className:"rounded-2xl border border-amber-500/35 bg-[#1d120c]/90 p-4 space-y-2 shadow-xl",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("span",{className:"px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black",children:["GÖREV ",i.id]}),e.jsx("h2",{className:"text-lg font-black text-white",children:i.title})]}),e.jsx("span",{className:"text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-950 text-orange-300 border border-orange-500/30",children:i.concept})]}),e.jsx("p",{className:"text-xs sm:text-sm text-amber-100/85 leading-relaxed",children:i.briefing}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1 text-xs",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cyan-950/70 border border-cyan-500/35 text-cyan-200 font-bold",children:[e.jsx(pe,{className:"w-3.5 h-3.5 text-cyan-300"}),"Kristal: ",j.crystals.length-k.crystalsLeft," / ",j.crystals.length]}),e.jsxs("span",{className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border font-bold ${ie<=i.parLines?"bg-emerald-950/70 border-emerald-500/40 text-emerald-300":"bg-amber-950/70 border-amber-500/40 text-amber-300"}`,children:[e.jsx(Ie,{className:"w-3.5 h-3.5"}),"Par Hedefi: ≤ ",i.parLines," satır (Şu an: ",ie,")"]}),j.portalP&&e.jsx("span",{className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-fuchsia-950/70 border border-fuchsia-500/40 text-fuchsia-200 font-bold",children:"🌀 Portal P1 ↔ P2"})]})]}),e.jsxs("div",{className:"rounded-3xl border border-amber-500/40 bg-[#140c08]/95 p-4 sm:p-5 shadow-[0_0_45px_rgba(234,88,12,0.14)] space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-mono text-amber-200/80",children:[e.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"}),e.jsxs("span",{children:["MARS SEKTÖRÜ ",i.id]}),p.length>1&&e.jsxs("span",{className:"text-slate-400 ml-1",children:["· Adım ",E,"/",p.length-1]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx(Ae,{className:"w-3.5 h-3.5 text-amber-400"}),e.jsx("span",{className:"text-[11px] font-bold text-slate-400 mr-0.5",children:"Hız:"}),[1,2,4].map(r=>e.jsxs("button",{type:"button",onClick:()=>{g.click(),z(r)},className:`px-2 py-0.5 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer ${S===r?"bg-amber-500 text-slate-950 border-amber-300":"bg-slate-900 text-slate-400 border-slate-700 hover:text-white"}`,children:[r,"x"]},r)),J?e.jsxs("button",{type:"button",onClick:()=>{g.click(),Z()},className:"ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-500/20 border border-rose-400/50 text-rose-200 hover:bg-rose-500/30 cursor-pointer",children:[e.jsx(Ge,{className:"w-3 h-3 fill-current"}),"Durdur"]}):p.length>0&&e.jsxs("button",{type:"button",onClick:()=>{g.click(),F()},className:"ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 cursor-pointer",children:[e.jsx(ue,{className:"w-3 h-3"}),"Başa Al"]})]})]}),e.jsxs("div",{className:"flex flex-col items-center justify-center overflow-x-auto py-1",children:[e.jsx("div",{className:"grid gap-1 mb-1 pl-6",style:{gridTemplateColumns:`repeat(${j.cols}, minmax(0, 1fr))`,width:`min(100%, ${j.cols*58+24}px)`},children:ve.map(r=>e.jsx("div",{className:"text-center text-[10px] font-mono font-bold text-amber-500/60",children:r},r))}),e.jsxs("div",{className:"flex items-stretch",style:{width:`min(100%, ${j.cols*58+24}px)`},children:[e.jsx("div",{className:"grid gap-1 pr-1.5 w-6 shrink-0",style:{gridTemplateRows:`repeat(${j.rows}, minmax(0, 1fr))`},children:i.grid.map((r,s)=>e.jsx("div",{className:"flex items-center justify-end text-[10px] font-mono font-bold text-amber-500/60",children:s+1},s))}),e.jsxs("div",{className:"relative flex-1",children:[e.jsx("div",{className:"grid gap-1",style:{gridTemplateColumns:`repeat(${j.cols}, minmax(0, 1fr))`},children:i.grid.map((r,s)=>r.split("").map((t,u)=>{const w=`${u},${s}`,K=t==="#",re=t==="C"&&!k.collectedKeys.includes(w),oe=t==="B",ae=t==="G",B=t==="P",W=t==="Q",Y=t==="E",de=t==="S",se=k.visitedKeys.includes(w);return e.jsxs("div",{className:`relative aspect-square rounded-xl flex items-center justify-center overflow-hidden transition-all duration-300 ${K?"bg-gradient-to-br from-[#522715] via-[#3a1a0e] to-[#241008] border border-orange-900/80 shadow-[inset_0_2px_4px_rgba(251,146,60,0.2),inset_0_-3px_6px_rgba(0,0,0,0.65)]":"bg-[#1f1612] border border-amber-500/20 shadow-[inset_0_0_12px_rgba(0,0,0,0.55)]"}`,children:[K&&e.jsxs("svg",{viewBox:"0 0 40 40",className:"w-full h-full opacity-50 pointer-events-none",children:[e.jsx("circle",{cx:"14",cy:"14",r:"5",fill:"#1f0d06"}),e.jsx("circle",{cx:"28",cy:"25",r:"7",fill:"#1f0d06"}),e.jsx("path",{d:"M4 34 L12 24 L20 30 L34 12",stroke:"#9a3412",strokeWidth:"1.5",fill:"none",opacity:"0.5"})]}),!K&&se&&!Y&&!B&&!W&&e.jsx("span",{className:"absolute w-1.5 h-1.5 rounded-full bg-cyan-400/45"}),de&&e.jsx("span",{className:"absolute bottom-0.5 right-1 text-[8px] font-mono font-black text-amber-400/50",children:"START"}),re&&e.jsxs("div",{className:"relative flex items-center justify-center animate-float",children:[e.jsx("div",{className:"absolute w-7 h-7 rounded-full bg-cyan-400/30 blur-md"}),e.jsxs("svg",{viewBox:"0 0 36 36",className:"w-7 h-7 relative drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]",children:[e.jsx("polygon",{points:"18,3 30,15 18,33 6,15",fill:"#22d3ee",stroke:"#cffafe",strokeWidth:"2"}),e.jsx("polygon",{points:"18,3 24,15 18,33 12,15",fill:"#67e8f9",opacity:"0.7"})]})]}),oe&&e.jsx("div",{className:"flex flex-col items-center justify-center",children:e.jsx("div",{className:`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${k.gateOpen?"bg-emerald-500/35 border-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.75)]":"bg-amber-500/30 border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] animate-pulse"}`,children:e.jsx("span",{className:"text-[10px] font-black text-white",children:"B"})})}),ae&&e.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:k.gateOpen?e.jsxs("div",{className:"w-full h-full flex items-center justify-between px-1 opacity-55",children:[e.jsx("span",{className:"w-1.5 h-5 rounded-full bg-emerald-400"}),e.jsx("span",{className:"text-[8px] font-mono font-bold text-emerald-300",children:"AÇIK"}),e.jsx("span",{className:"w-1.5 h-5 rounded-full bg-emerald-400"})]}):e.jsxs("div",{className:"w-full h-full flex flex-col justify-evenly items-center px-1 bg-rose-950/55",children:[e.jsx("div",{className:"w-full h-1 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e] animate-pulse"}),e.jsx("div",{className:"w-full h-1 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]"}),e.jsx("div",{className:"w-full h-1 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e] animate-pulse"})]})}),(B||W)&&e.jsxs("div",{className:"relative flex items-center justify-center w-full h-full",children:[e.jsx("div",{className:`w-8 h-8 rounded-full border-2 border-dashed animate-spin ${B?"border-indigo-400 bg-indigo-500/25":"border-sky-400 bg-sky-500/25"}`,style:{animationDuration:"5s"}}),e.jsx("span",{className:"absolute text-[9px] font-mono font-black text-white",children:B?"P1":"P2"})]}),Y&&e.jsxs("div",{className:"relative flex items-center justify-center w-full h-full bg-emerald-500/15",children:[e.jsx("div",{className:"absolute w-9 h-9 rounded-full border-2 border-emerald-400/70 animate-ping opacity-35"}),e.jsx("div",{className:"w-7 h-7 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 border border-emerald-200 flex items-center justify-center shadow-[0_0_16px_rgba(16,185,129,0.85)]",children:e.jsx("span",{className:"text-[11px] font-black text-slate-950",children:"E"})})]})]},w)}))}),e.jsx("div",{className:"pointer-events-none absolute top-0 left-0 flex items-center justify-center transition-all ease-out",style:{width:`${100/j.cols}%`,height:`${100/j.rows}%`,transform:`translate(${k.x*100}%, ${k.y*100}%)`,transitionDuration:k.teleportFlash?"60ms":S===4?"75ms":S===2?"150ms":"260ms"},children:e.jsx("div",{className:`relative w-[86%] h-[86%] flex items-center justify-center transition-transform ease-out ${k.status==="crashed"?"animate-shake":""}`,style:{transform:`rotate(${k.visualAngle}deg)`,transitionDuration:S===4?"75ms":"200ms"},children:e.jsxs("svg",{viewBox:"0 0 64 64",className:"w-full h-full overflow-visible",children:[e.jsx("polygon",{points:"24,12 40,12 52,-14 12,-14",fill:"url(#roverHeadlight)",opacity:"0.72"}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"roverHeadlight",x1:"0",y1:"1",x2:"0",y2:"0",children:[e.jsx("stop",{offset:"0%",stopColor:"#38bdf8",stopOpacity:"0.85"}),e.jsx("stop",{offset:"100%",stopColor:"#38bdf8",stopOpacity:"0"})]})}),e.jsx("rect",{x:"8",y:"12",width:"8",height:"16",rx:"3",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"1.5"}),e.jsx("rect",{x:"48",y:"12",width:"8",height:"16",rx:"3",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"1.5"}),e.jsx("rect",{x:"8",y:"36",width:"8",height:"16",rx:"3",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"1.5"}),e.jsx("rect",{x:"48",y:"36",width:"8",height:"16",rx:"3",fill:"#0f172a",stroke:"#94a3b8",strokeWidth:"1.5"}),e.jsx("rect",{x:"16",y:"12",width:"32",height:"40",rx:"9",fill:k.status==="crashed"?"#ef4444":"#f59e0b",stroke:"#fef3c7",strokeWidth:"2"}),e.jsx("rect",{x:"21",y:"28",width:"22",height:"16",rx:"4",fill:"#1e293b",stroke:"#38bdf8",strokeWidth:"1.2"}),e.jsx("line",{x1:"32",y1:"28",x2:"32",y2:"44",stroke:"#38bdf8",strokeWidth:"1",opacity:"0.6"}),e.jsx("line",{x1:"21",y1:"36",x2:"43",y2:"36",stroke:"#38bdf8",strokeWidth:"1",opacity:"0.6"}),e.jsx("rect",{x:"22",y:"15",width:"20",height:"8",rx:"4",fill:"#22d3ee"}),e.jsx("circle",{cx:"27",cy:"19",r:"2",fill:"#ffffff"}),e.jsx("circle",{cx:"37",cy:"19",r:"2",fill:"#ffffff"})]})})})]})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:`rounded-xl border px-3.5 py-2.5 text-xs font-bold flex items-center justify-between gap-2 ${k.status==="won"?"bg-emerald-500/15 border-emerald-400/50 text-emerald-200":k.status==="crashed"?"bg-rose-500/15 border-rose-400/50 text-rose-200":"bg-slate-950/85 border-amber-500/25 text-amber-100"}`,children:[e.jsx("span",{children:k.msg}),k.line&&e.jsxs("span",{className:"shrink-0 font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300",children:["Satır ",k.line]})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 text-[11px] text-amber-200/70 px-1",children:[e.jsx("span",{className:"inline-flex items-center gap-1",children:"💎 Kristal"}),e.jsx("span",{className:"inline-flex items-center gap-1",children:"🟩 E: Çıkış Üssü"}),e.jsx("span",{className:"inline-flex items-center gap-1",children:"🟨 B: Kapı Düğmesi"}),e.jsx("span",{className:"inline-flex items-center gap-1",children:"🟥 Lazer Bariyer"}),e.jsx("span",{className:"inline-flex items-center gap-1",children:"🌀 P1↔P2 Portal"})]}),e.jsxs("div",{className:"pt-2 border-t border-amber-500/20 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between text-[11px] font-bold text-amber-300/90",children:[e.jsx("span",{children:"📱 Dokunmatik Hızlı Komut Tuşları (Koda Ekler)"}),e.jsx("span",{className:"text-slate-400 font-normal",children:"Dokun & Çalıştır"})]}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:[e.jsx("button",{type:"button",onClick:()=>H(n==="python"?"ileri()":"ileri();"),className:"px-2.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-xs font-extrabold text-amber-100 active:scale-95 transition cursor-pointer",children:"⬆ İleri"}),e.jsx("button",{type:"button",onClick:()=>H(n==="python"?"sola_don()":"sola_don();"),className:"px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-extrabold text-slate-200 active:scale-95 transition cursor-pointer",children:"↩ Sola Dön"}),e.jsx("button",{type:"button",onClick:()=>H(n==="python"?"saga_don()":"saga_don();"),className:"px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-extrabold text-slate-200 active:scale-95 transition cursor-pointer",children:"↪ Sağa Dön"}),e.jsx("button",{type:"button",onClick:()=>H(n==="python"?"kristal_al()":"kristal_al();"),className:"px-2.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-xs font-extrabold text-cyan-100 active:scale-95 transition cursor-pointer",children:"💎 Kristal Al"}),e.jsx("button",{type:"button",onClick:ee,className:"col-span-2 sm:col-span-1 px-2.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-black text-slate-950 active:scale-95 transition cursor-pointer",children:"▶ Çalıştır"})]})]})]})]}),m&&e.jsxs("div",{className:"rounded-3xl border border-emerald-400/50 bg-gradient-to-r from-emerald-950/90 via-slate-900/95 to-amber-950/70 p-5 space-y-4 shadow-2xl animate-pop",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-2xl",children:"🏆"}),e.jsxs("div",{children:[e.jsxs("h3",{className:"text-lg font-black text-white",children:["Bölüm ",i.id," Tamamlandı!"]}),e.jsxs("p",{className:"text-xs text-emerald-300 font-bold",children:["+",m.xpGain," XP kazanıldı!"]})]})]}),e.jsx("div",{className:"flex items-center gap-1.5",children:[1,2,3].map(r=>e.jsx(te,{className:`w-7 h-7 transition-all ${r<=m.stars?"fill-amber-400 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]":"text-slate-700"}`},r))})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs",children:[e.jsxs("div",{className:"rounded-xl bg-slate-950/70 border border-emerald-500/35 px-3 py-2 flex items-center gap-2 text-emerald-200 font-semibold",children:[e.jsx(Le,{className:"w-4 h-4 text-emerald-400 shrink-0"}),"Çıkışa Ulaşıldı"]}),e.jsxs("div",{className:`rounded-xl bg-slate-950/70 border px-3 py-2 flex items-center gap-2 font-semibold ${m.allCrystals?"border-emerald-500/35 text-emerald-200":"border-slate-700 text-slate-400"}`,children:[e.jsx(pe,{className:"w-4 h-4 text-cyan-400 shrink-0"}),m.allCrystals?"Tüm Kristaller Tamam":"Bazı Kristaller Kaldı"]}),e.jsxs("div",{className:`rounded-xl bg-slate-950/70 border px-3 py-2 flex items-center gap-2 font-semibold ${m.withinPar?"border-emerald-500/35 text-emerald-200":"border-amber-500/30 text-amber-200"}`,children:[e.jsx(Je,{className:"w-4 h-4 text-amber-400 shrink-0"}),m.usedLines,"/",i.parLines," Satır (Par)"]})]}),m.unlockedMarsBadge&&e.jsxs("div",{className:"rounded-xl bg-amber-500/15 border border-amber-400/50 px-3.5 py-2 text-xs font-bold text-amber-200 flex items-center gap-2",children:[e.jsx(xe,{className:"w-4 h-4 text-amber-300"}),"Yeni Rozet Açıldı: 🤖 Mars Kaptanı (5+ bölüm tamamlandı)!"]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[c<N.length-1&&e.jsxs("button",{type:"button",onClick:()=>q(c+1),className:"inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition shadow-lg cursor-pointer",children:["Sonraki Bölüme Geç (L",i.id+1,")",e.jsx(Se,{className:"w-4 h-4"})]}),e.jsxs("button",{type:"button",onClick:()=>{g.click(),F()},className:"inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition cursor-pointer",children:[e.jsx(ue,{className:"w-3.5 h-3.5"}),"Optimize Et / Tekrar Dene"]})]})]})]}),e.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[e.jsx(Be,{value:G,onChange:r=>{C(r),O&&(D(null),T(null))},language:n,allowedLanguages:ze,onLanguageChange:ke,onRun:ee,onReset:()=>{g.click(),F(),C(I(i.starterPy,i.starterJs,n))},runLabel:J?"Çalışıyor...":"Robotu Çalıştır",activeLine:J?k.line:null,errorLine:X,minHeight:"250px",accentClass:"from-amber-500 via-orange-500 to-rose-500"}),e.jsxs("div",{className:"rounded-2xl border border-amber-500/25 bg-[#1b110c]/90 p-3.5 space-y-3",children:[e.jsx(Re,{chips:ye,onInsert:H}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-500/15",children:[e.jsxs("button",{type:"button",onClick:()=>{g.click(),U(r=>!r)},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/30 transition cursor-pointer",children:[e.jsx(Oe,{className:"w-3.5 h-3.5"}),M?"İpucunu Gizle":"Görev İpucu"]}),e.jsxs("button",{type:"button",onClick:ee,className:"inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-black text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 transition cursor-pointer",children:[e.jsx(Ee,{className:"w-3.5 h-3.5 fill-current"}),"Kodu Test Et"]})]}),M&&e.jsxs("div",{className:"rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 space-y-2 text-xs text-amber-100 animate-pop",children:[e.jsxs("p",{className:"leading-relaxed",children:["💡 ",i.hint]}),e.jsxs("button",{type:"button",onClick:()=>{g.click(),F(),C(I(i.solutionPy,i.solutionJs,n))},className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-bold text-[11px] cursor-pointer",children:[e.jsx(xe,{className:"w-3 h-3"}),"Örnek 3★ Çözümü Yükle"]})]}),O&&e.jsxs("div",{className:"rounded-xl bg-rose-500/15 border border-rose-400/40 px-3.5 py-2.5 text-xs font-bold text-rose-200 animate-pop",children:["⚠️ ",O]})]}),e.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-slate-950/90 p-4 space-y-2.5",children:[e.jsxs("div",{className:"text-xs font-black text-amber-300 flex items-center gap-1.5 uppercase tracking-wider",children:[e.jsx($e,{className:"w-3.5 h-3.5"}),"Mars Rover Komut Kataloğu"]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[e.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5",children:[e.jsx("span",{className:"text-cyan-300 font-bold",children:"ileri()"}),e.jsx("div",{className:"text-slate-400 font-sans text-[10px]",children:"1 kare ileri gider"})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5",children:[e.jsx("span",{className:"text-cyan-300 font-bold",children:"saga_don() / sola_don()"}),e.jsx("div",{className:"text-slate-400 font-sans text-[10px]",children:"90° yön değiştirir"})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5",children:[e.jsx("span",{className:"text-cyan-300 font-bold",children:"kristal_al()"}),e.jsx("div",{className:"text-slate-400 font-sans text-[10px]",children:"Bulunduğu kristali alır"})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"onum_bos() / duvar_var()"}),e.jsx("div",{className:"text-slate-400 font-sans text-[10px]",children:"Ön sensör (True/False)"})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"kristal_var()"}),e.jsx("div",{className:"text-slate-400 font-sans text-[10px]",children:"Karede kristal var mı?"})]}),e.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5",children:[e.jsx("span",{className:"text-amber-300 font-bold",children:"hedefte_mi()"}),e.jsx("div",{className:"text-slate-400 font-sans text-[10px]",children:"Çıkış karesinde mi?"})]})]})]})]})]})]})})};export{lr as RoboMazeGame};
