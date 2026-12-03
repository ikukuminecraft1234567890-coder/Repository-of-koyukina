import { stat,functions } from "./engine.js"
import { bullet } from "./bc.js"
import {
dtr,intern,nextTaskId,wait,random,fr,ondebug,sp,sd,fs,itraw,it,gi,normal,circle,reverse,pf,square,triangle,spiral,gspiral
,keep,ccolor,ns,seed,arc,smooth,smoothSet,getArea,pfneo,VSpawn,way,select,corner,smoothFn,Seed,SeedKey,formula,time,setup,look,pc,wayEx,wr,snake,end,endd,star,flower,spawn,clamp,braid,swirl,wai,pr,memory,shuffle} from "./bullet.js"
import { Half,entitys,canvas} from "./sys.js"
const rainbow = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "cobalt",
  "purple"
];

const rainbowHex = [
  "#FF0000", // 赤
  "#FF7F00", // 橙
  "#FFFF00", // 黄
  "#00FF00", // 緑
  "#0000FF", // 青
  "#4B0082", // 藍
  "#8B00FF"  // 紫
];

Object.defineProperties(globalThis, {
    pfr: { get() { return stat.pfr; }, set(v) { stat.pfr = v; } },
    entity: { get() { return stat.entity; }, set(v) { stat.entity = v; } },
    gameId: { get() { return stat.gameId; }, set(v) { stat.gameId = v; } }
});

export { functions }
const spell1 = {
name:"シュート・ザ・ドール",
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 50,
  hp: 2000,
  run() {
const seeds = this.seeds
if (time(120)) {
const base =20
for (let i = 0;i<6;i++) {wait(() =>{
for (let an = -base;an<base*2;an+=base) bullet({
          angle:pf(Half.x,120)+dtr(an) ,
          x:Half.x,
          y:120,
          size: 32,
          type: "star2",
          color:"yellow",
          speed: 3,
          rd: 0.65,
fnlist:[{f:0,fn:function(){smooth(this,-1.5,30,"speed")}}]
        })
},i*15)
}}
if (time(240)) {
for (let i = 0;i<3;i++) {
const length = 25+i*25
const color = ["white","red","green"][i]
wait(()=>{
const frame = pfr + 120
const angle = [-90,90,0][i]
const speed = [2.5,2,1.5][i]
const count = 18 +i*3
star((ev) => {
wait(() => {bullet({
          angle: dtr(ev.deg),
          x:ev.x,
          y:ev.y,
          size: 24,
          type: "scale",
          color,
          speed: 0,
          rd: 0.65,
fnlist:[{f:0,loop:true,fn:function() {
if (pfr===frame){
smooth(this,dtr(angle+random(-25,-25)),60)
this.speed=2.25;
   smooth(this,-1+random(-0.5,0.5),30,"speed")
    
}
}}]
        })
},ev.i/10)
},{ points: 5, skip: 2, count, startDeg: -90, length, x: Half.x, y: entity.y })
},0)
    
}}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell1)
/*
レティ&リグル
文妖夢または幽々子
ふとひな
プリズムリバー三姉妹ミスティア
美鈴 橙
早苗 & ウバメ
ありや & えいりん
*/
const spell2 = {
name:"極彩鳳凰",
  dif: "l",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 50,
  hp:2000,
  run() {
    const seeds = this.seeds
    if (time(90+60)) {
        const ps = entity.move([
            // 横はランダム、y は 120±20
            { x: random(100, canvas.w - 100), y: 120, steps: { x: 50, y: 20 }, sleep: 6 },
            // x,y なし → 今の位置から x±120、y±40
      { steps: { x: 120, y: 40 }, sleep: 6 },
            { steps: { x: 120, y: 40 }, sleep: 6 },
            // 中央へ
            { x: Half.x, y: 120, sleep: 0 },
        ])
                const frame = pfr + 90
let bool = this.bool
        ps.forEach((p, i) => {
bool=!bool
const color = bool? "red" : "blue"
            p.then(() => {
        const spreadList = shuffle([-65, 65, 0,pf(entity.x,entity.y)])
                const spread = spreadList[i]
const speed = shuffle([2.25,2,1.85,1.75])[i]
                arc((ev) => {
                    bullet({
                        angle: dtr(ev.deg),
                        x: ev.x,
                        y: ev.y,
                        size: 24,
                        type: "scale",
                        color,
                        speed: 4,
                        rd: 0.65,
                        custom: spread,
                        fnlist: [{ f: 0, loop: true, fn: function () {
                            if (this.timer === 0) smooth(this, -4, 30, "speed")
                            if (pfr === frame) {
                                smooth(this, dtr(this.custom), 60)
                                this.speed = speed
                                smooth(this, -1 + random(-0.5, 0.5), 30, "speed")
                            }
                        } }]
                    })
                }, { x: entity.x, y: entity.y, count: 36, length: 30 })
            }).catch(() => {})
        })
    }
if (time(6)) {
for (let i = 0;i<2;i++ )bullet({
angle: dtr(random(-180,180)),
x: entity.x, 
y: entity.y,
size: 32,
type: "big",
color:"yellow",
speed: 4,
rd: 0.65,
fnlist: [{ f: 0, loop: true, fn: function () {
if (this.timer === 0) smooth(this, -3, 60, "speed")
if (this.timer===60) {
for (let f = -45;f<90;f+=45)bullet({
angle: this.angle+=dtr(f),
x:this.x, 
y: this.y,
size: 24,
type: "diamond",
color:"yellow",
speed: 2,
rd: 0.65,
fnlist: [{ f: 0, loop: false, fn: function () {
smooth(this,dtr(random(-90,90)),60)
}}]})
this.deleteFrame=0
}}}]
})
}
},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell2)
//げんせ墨染ざん - ちょうだんをいっぱいx,y上側でランダムに出す、斬撃で下側にランダムに行く、加速。鱗弾に変わる
const spell3 = {
name:"コールドバタフライ",
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 50,
  hp:2000,
  run() {
    const seeds = this.seeds
if (time(120)) {
for (let i = 0;i<4;i++) wait(() => {
bullet({
angle: pr(entity.x,entity.y),
x: entity.x, 
y: entity.y-50,
size: 64,
type: "pre",
color:"#2729B0",
speed: 2,
rd: 0.65,
fnlist: [{ f: 0, loop: true, fn: function () {
if (this.timer === 0) smooth(this, -2, 120, "speed")
if (this.timer===120) {
for (let i = 0;i<15;i++){
wait(() => {
const x = random(-30,30)
const y = random(-30,30)
const color = select(["blue"])
bullet({
angle: pr(this.x+x,this.y+y),
x:this.x+x, 
y: this.y+y,
size: 24,
type: "normal",
color,
speed: 5,
rd: 0.65,
fnlist: [{ f: 0, loop: false, fn: function () {
smooth(this,-2.5,30,"speed")
smooth(this,dtr(random(-45,45)),60)
}}]})
if (i===14) {
this.deleteFrame=0}
},i)
    
}}}}]
})
},i*15)}
if (time(30)) {
const x = entity.x
const y = entity.y
const angle = pr(x,y)
for (let i = 0;i<8;i++) bullet({
    angle,
    x: x,
    y: y,
    size: 48,
    type: "fly",
    color: "pink",
    speed: 0,
    rd: 0.65,
fnlist:[{f:i*6,fn:function(){smooth(this,3.5,30,"speed")}}]
})
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell3)
//レティ&妖夢か幽々子
//神奈子& あや
const spell4 = {
name:"天の八坂",
  dif: "h",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 50,
  hp:3000,
  run() {
    const seeds = this.seeds
if (time(120)) {
for (let i = 0;i<6;i++) wait(() => {
bullet({
angle: 0,
x: entity.x+seeds[7974].random(-150,150), 
y: entity.y+seeds[713].random(-30,30),
size: 64,
type: "あああ",
color:"#2729B0",
speed: 0,
rd: 0.65,
fnlist: [{ f: 0, loop: true, fn: function () {
if (time(30,this.timer)) {const p = seeds[36].random(-180,180)
                arc((ev) => {
bullet({
    angle: dtr(ev.deg+p),
    x: ev.x,
    y: ev.y,
    size: 24,
    type: "amulet",
    color: "purple",
    speed: 7,
    rd: 0.65,
    fnlist: [{
        f: 0,
loop:true,
        fn: function () {
            if (this.timer === 0) smooth(this, -5, 30, "speed");
const cyc = pfr % 360 ===0
if (cyc) {
    this.stype("normal")
this.scolor("white")
this.angle=dtr(90)
this.speed=1
}
        }
    }]
});
                }, { x: this.x, y: this.y, count: 8, length: 30 })}
if (this.timer===120)this.deleteFrame=0
}}]
})
},i*15)}
},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell4)
const spell5 = {
name:"ライジング女神",
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 50,
  hp:3000,
  run() {
    const seeds = this.seeds
if (time(240)) {
this.bool = !this.bool
for (let i = 0;i<30;i++) {
const angle = this.bool ? random(90,135) : random(45,90)
bullet({
    angle: dtr(angle),
    x: random(0,canvas.w),
    y: entity.y+100+random(-150,50),
    size: 64,
    type: "big2",
    color: "green",
    speed: 0,
    rd: 0.65,
fnlist:[{f:60+i*3,fn:function(){smooth(this,2,120,"speed")}}]
});
}}
if (time(12)) {
bullet({
    angle: dtr(90),
    x: player.x+random(-100,100),
    y: 0,
    size: 48,
    type: "polygon",
    color: "yellow",
    speed: 3,
    rd: 0.65,
});
}
  },
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell5)
const spell6 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 50,
  hp: 2500,
  run() {
    const seeds = this.seeds
const y = 120
const t = 72*3
if (time(240)) {
const gap = 30
this.bool = !this.bool
const shift = this.bool ? 0 : gap / 2     // 2列目は半間隔ずらす
const count = this.bool ? 16 : 15         // ずらした分、

way((ev) => {
bullet({
    angle:dtr(90+180),
x:ev.x,
y:30,
size:32,
type:"arrow",
color:"red",
speed:0,
vsize:64,
noAuto:true,
rd:0.65,
custom:2,
fnlist:[{f:0,loop:true,fn:function() {
if(this.timer===0)smooth(this,dtr(180),30)
if(this.timer===60)smooth(this,3.5,120,"speed")
}}]
})
}, { x: Half.x - gap * 7.5 + shift, y: 60, sx: gap, count })}
if (time(38)) {
this.prop.bool = !this.prop.bool
const r = random(-180,180)
const k = this.prop.bool
arc((ev) => {
wait(() => {for(const a of [0,45,90,135,180,225,270,315])bullet({
          angle: dtr(ev.deg+a+r),
          x:ev.x,
          y:ev.y,
          size: 24,
          type: "big",
          color:select(rainbowHex),
          speed: 5,
          rd: 0.65,
custom:k,
fnlist:[{f:0,loop:true,fn:function() {
    if (this.timer===1) smooth(this,-5,30,"speed")
if(this.timer===ev.i+60){smooth(this,2,60,"speed")
if (this.custom)smooth(this,dtr(random(-45,45)),60)
}
}}]
})
},ev.i*1)},{x:entity.x+random(-100,100),y:entity.y+random(-45,45)+-50,length:0,count:k?18:18})
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
const spell7 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 50,
  hp: 2500,
  run() {
    const seeds = this.seeds
const y = 120
if (time(600-90)) {
arc((ev) => {
bullet({
          angle: dtr(ev.deg),
          x:player.x,
          y:player.y,
          size: 16,
          type: "small",
          color:"blue",
          speed: 3,
          rd: 0,
noAuto:true,
custom:{a:ev.deg,x:ev.x,y:ev.y},
fnlist: [{f:0,loop:true,fn:function() {
if (this.timer===60)this.rd=1
if (this.timer<180)memory(this,this.custom.x,this.custom.y,0.5)
if (this.timer===ev.i*2+180) {
wait(()=>{this.deleteFrame=0},240)
//this.speed=1.5
bullet({
          angle: dtr(this.custom.a+180),
          x:this.x,
          y:this.y,
          size: 16,
          type: "small",
          color:"blue",
          speed: 1.5,
          rd: 0.65,
noAuto:true,
deleteFrame:300

})}
if (this.timer===ev.i*2+180) for (let i = 0;i<60;i+=30)wait(()=>{bullet({
          angle: pr(this.x,this.y),
          x:this.x,
          y:this.y,
          size: 16,
          type: "small",
          color:"red",
          speed: 1.5,
          rd: 0.65,
noAuto:true,
deleteFrame:300
})},i)
if (this.timer>180&&time(6,this.timer))for (let i = 0;i<3;i++)bullet({
          angle: dtr(this.custom.a+random(-45,45)),
          x:this.x,
          y:this.y,
          size: 16,
          type: "small",
          color:"green",
          speed: 5,
          rd: 0.65,
})
}}]})
},{x:player.x,y:player.y-100,length:150,count:72})
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
const spell8 = {
  dif: "h",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 50,
  hp: 3000,
  run() {
    const seeds = this.seeds
const y = 120
const cyc = pfr % 360+120 < 360
if (time(60)&&cyc) {
for (let i = 0;i<8;i++) {
const angle = random(-180,180)
const k = Math.abs(angle - 90) <= 45
    ? angle >= 90 ? 135 : 45
    : angle
bullet({
          angle: dtr(k),
          x:Half.x,
          y:entity.y,
          size: 64,
          type: "big2",
          color:"red",
          speed: 5,
          rd: 0.65,
fnlist: [{f:0,loop:true,fn:function() {
const a = reverse(this)
if (a) {
    this.deleteFrame=0
for(let i = 0;i<10;i++)bullet({
          angle: dtr(random(-180,180)),
          x:this.x,
          y:this.y,
          size: 24,
          type: "normal",
          color:"red",
          speed: 1.5+random(-0.5,0.25),
          rd: 0.65,
custom:2,
fnlist: [{f:0,loop:true,fn:function() {
    if (this.custom>0&&this.y < 300) if(this.x > canvas.w-3 || this.x <= 3 || this.y<= 3) {
const a = reverse(this)
if (a) this.custom-=1
}
}
}],
        })
}
}}]
})
}}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell6)
functions.push(spell7)
functions.push(spell8)
const spell9 = {
name:"赤眼時計(マインドクロッカー)",
  dif: "l",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 50,
  hp:3000,
  run() {
    const seeds = this.seeds
if (time(180)) {
this.bool = !this.bool
arc((k) => {
wait(() => {
arc((ev) => {
bullet({
    angle: dtr(k.deg),
    x: ev.x,
    y: ev.y,
    size: 24,
    type: "gun",
    color: "green",
    speed: 3,
    rd: 0.65,
custom:{m:true,t:random(0,1)>0.5,a:random(0.15,0.25)},
fnlist:[{f:0,loop:true,fn:function(){
const cyc = pfr % 240
if (cyc<120) {
this.vsize=this.size
if (this.custom.m)this.speed=1.5;
if (!this.custom.m)this.speed=1.75
this.scolor("purple")
}
if (cyc>120){
this.vsize=(cyc)*0.2
this.x+=this.custom.t ? this.custom.a : -this.custom.a
if (cyc===160){
this.custom.m=false
this.angle=dtr(random(-180,180))
}
this.speed=0;
this.scolor("white")
}
}}]
});
},{x:k.x,y:k.y,count:8,length:30})
},k.i*2)
},{x:entity.x,y:entity.y-100,count:18})
  }},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell9)
const spell10 = {
name:"翡翠の紙人形",
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 60,
  hp:3000,
  run() {
    const seeds = this.seeds
if(time())this.prop.a=32
if (time(960)) {
this.prop.a+=1
const size = this.prop.a
for (let i = 0;i<200;i++)wait(() => {bullet({
    angle: dtr(-90+random(-45,45)),
    x: random(0,canvas.w),
    y: canvas.h,
    size:24,
    type: "scale",
    color: "green",
    speed: 1.5,
    rd: 0.65,
fnlist:[{f:0,loop:true,fn:function() {
    if (this.y<=12){
        const s = reverse(this)
if(s)this.angle=dtr(90)
if (s)this.speed=2
    }
 }}]
});
},i*1.4)
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell10)
//マトリョシカ > 64 〜16まで下がっていくが数が増える
const spell11 = {
name:"時符｢スカーレット鉄の輪｣",
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 60,
  hp:3000,
  run() {
    const seeds = this.seeds
if(time())this.prop.a=32
const amount=30
const mul = 60;
const b = 240**2;
if (time(amount*mul+b)) {
this.prop.a+=1
const size = this.prop.a
for (let i = 0; i < amount*300; i++) wait(()=>{bullet({
  angle: dtr(90),
  x: entity.x,
  y: entity.y,
  size: 96,
  type: "big2", // 玉の type 名に合わせて変更
  color: "red",
  speed: 2,
rd:0.75,
  fnlist: [{
    f: 0,
    loop: true,
    fn: function () {
      let tp = false
      if (this.x > canvas.w) { this.x = 0; tp = true }
      else if (this.x < 0) { this.x = canvas.w; tp = true }
      if (this.y > canvas.h) { this.y = 0; tp = true }
      else if (this.y < 0) { this.y = canvas.h; tp = true }
      if (tp) smoothSet(this,this.angle+dtr(random(-45, 45)),60)
    }
  }],
deleteFrame:amount*mul,
})
},i*mul)}
    
},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell11)
//三角から弾源big＞±45のdiamond
//ロイフレみたいにlength広がりながら出る三角、星、4角、全方位が切り替わるやつ
//全方位＞特定のレーザーかなんかに触れたやつは角度が-180〜0に変わる
//玉 > みぎにいったらひだり、ひたりにいったらみぎ、上に行ったら下、下に行ったら上に行く。全方位。テレポートの度に角度が変わる

//x:0,canvas.wから-45〜45のブレ着いたやつが出る。スムーズ使う。スムーズSet(pr)初期90のがいいかも
const spell12 = {
name:"河童｢胡瓜祭｣",
  dif: "h",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 60,
  hp:3000,
  run() {
    const seeds = this.seeds
const targetF = 360;
const amount = targetF/2;
const tempo=2;
const b = 120
if (time(targetF+b)) {
for (let i = 0;i<amount;i++) wait(() => {
for (const x of [10,canvas.w-10]){
bullet({
  angle: dtr(90),
  x: x,
  y: entity.y,
  size: 32,
  type: "big", // 玉の type 名に合わせて変更
  color: "green",
  speed: 2,
rd:0.75,
  fnlist: [{
    f: 30,
    fn: function () {
        smoothSet(this,pr(this.x,this.y),60)
//smooth(this,random(-0.25,0.25),90,"speed")
smooth(this,random(-0.5,0.5),90)
    }
  }],
})
bullet({
  angle: dtr(90+180),
  x: x,
  y: entity.y,
  size: 48,
  type: "kunai", // 玉の type 名に合わせて変更
  color: "green",
  speed: 0.7,
rd:0.75,
  fnlist: [{
    f: 30,
    fn: function () {
        smoothSet(this,pr(this.x,this.y)+dtr(180),60)
//smooth(this,random(-0.25,0.25),90,"speed")
smooth(this,random(-0.5,0.5),90)
    }
  }],
})
}
},i*tempo)
    
}
      if (time(240)){
          const count = 36
const step = 360 / count
this.bool = !this.bool
const shift = this.bool ? 0 : step / 2   // 2発目は半ステップずらして隙間を埋める

arc((ev) => {
    bullet({
        angle: dtr(ev.deg),   // 内向きで出現 → 180°回って外向きに
        x: ev.x,
        y: ev.y,
        size: 24,
        type: "normal",
        color: "blue",
        speed: 0,
        rd: 0.65,
fnlist:[{f:0,fn:function(){smooth(this,2,120,"speed")}},{f:180,fn:function(){smooth(this,-1,60,"speed")}}]
    })

}, { x: entity.x, y: entity.y-30, count, length: 0, startDeg: shift })
      }
  },
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell12)
//3回全方位をだす、lengthを少しづつあげる。 > もしかしたら速度差をつけなくても自然に高さのある気合いになるのでは
const spell13 = {
name:"闇符｢ナイトワールド｣",
  dif: "l",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this,1) },
  time: 60,
  hp:3000,
  run() {
    const seeds = this.seeds
const targetF = 240;
const amount = 9
const tempo=30;
const b = 120
if (time(targetF+b)) {
for (let i = 0;i<amount;i++) wait(() => {
if (i===amount-1) wait(()=>{for (let i = 0;i<6;i++) {
    this.prop.bool=!this.prop.bool
const xp = this.prop.bool?30:-30
    bullet({
        angle:pf(entity.x+xp,entity.y+30),
        x: entity.x+xp,
        y: entity.y+30,
        size: 40,
        type: "knife",
        color:"blue",
        speed:0,
        rd: 0.65,
        fnlist: [
            {
                f: 120+i*30,
                loop: true,
                fn: function() {
this.speed=3
if(this.timer===120+i*30+1)this.angle=pf(this.x,this.y)
const a = reverse(this)
if (a) {
arc((ev) => {
bullet({
    angle: dtr(ev.deg),
    x: ev.x,
    y: ev.y,
    size: 16,
    type: "normal",
    color: "green",
    speed: 0.25,
    rd: 0.65,
});
},{x:this.x,y:this.y,count:8,length:0})
this.deleteFrame=0
                }
            }}
        ]
    });
}},240)
 if (time(30)&&i<=amount-2){
const base = dtr(90);
const target = pf(entity.x, entity.y);

// 真下から自機方向へ80%寄せる
const diff = Math.atan2(
    Math.sin(target - base),
    Math.cos(target - base)
);

const aim = base + diff * 0.8;
this.bool=!this.bool
const color = this.bool? "yellow": "aqua"
const buret =  this.bool
for (let i= 0;i<4;i++)way((ev) => {
const bure =  buret?dtr(ev.i*3):dtr(-ev.i*3)
const speed = i===3?3:4+i*0.5
    bullet({
        angle:dtr(ev.deg),
        x: ev.x,
        y: ev.y,
        size: 24,
        type: "big",
        color,
        speed,
        rd: 0.65,
        fnlist: [
            {
                f: 0,
                loop: false,
                fn: function() {
smooth(this, -2, 60, "speed");
smooth(this,bure,60)
                }
            }
        ]
    });
}, {
    x: entity.x,
    y: entity.y - 30,
    count: 7,
    ex: true,
    spreadDeg: 90,
    length: 30,
    angle: aim,
s:true
});
  }},i*tempo)}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell13)
//しょうかんx=player.xにして角度のズレ使えばよくね？
//ルビどれみたいにbig2のredをprでバラマキ>停止中に全方位4つ出す>を抜けさせるやつありじゃね？