// boss2.js — シーズン2のスペル定義（ここにスペルを追加していく）
// ・functions は functions.js の共有配列に push する
// ・シーズン2はボスに体力があり、プレイヤーはショットを撃てる。spell の hp: で体力を指定(未指定は1500)
import { stat,functions } from "./engine.js"
import { bullet } from "./bc.js"
import {
dtr,intern,nextTaskId,wait,random,fr,ondebug,sp,sd,fs,itraw,it,gi,normal,circle,reverse,pf,square,triangle,spiral,gspiral
,keep,ccolor,ns,seed,arc,smooth,smoothSet,getArea,pfneo,VSpawn,way,select,corner,smoothFn,Seed,SeedKey,formula,time,setup,look,pc,wayEx,wr,snake,end,endd,star,flower,spawn,clamp,braid,swirl,wai,pr} from "./bullet.js"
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

// HEX（カラーコード）
const rainbowHex = [
  "#FF0000", // 赤
  "#FF7F00", // 橙
  "#FFFF00", // 黄
  "#00FF00", // 緑
  "#0000FF", // 青
  "#4B0082", // 藍
  "#8B00FF"  // 紫
];

// boss.js と同じグローバル(pfr / entity / gameId)。スペル内で pfr や entity を直接使えるようにする
Object.defineProperties(globalThis, {
    pfr: { get() { return stat.pfr; }, set(v) { stat.pfr = v; } },
    entity: { get() { return stat.entity; }, set(v) { stat.entity = v; } },
    gameId: { get() { return stat.gameId; }, set(v) { stat.gameId = v; } }
});

export { functions }

const spell1 = {
    dif: "n",
    hp: 1000,
    seeds: [],
    prop: { s: 0, a: 1, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
    init() { setup(this) },
    time: 30,
    run() {
        if (time(30)) {
            this.prop.a += 7
            const a = this.prop.a
            arc((ev) => {
                bullet({
                    angle: dtr(ev.deg + a),
                    x: ev.x, y: ev.y,
                    size: 16, type: "normal", color: "red",
                    speed: 1.5, rd: 0.65,
                })
            }, { x: Half.x, y: Half.y - 80, count: 24 })
        }
    },
    img: "./noise.png",
    mask: "./",
    maskAlpha: 0,
    maskSpeed: 0.15,
    imgSpeed: 1,
    imgAlpha: 1,
}
functions.push(spell1)

const spell2 = {
  dif: "h",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
hp:3750,
run() {
if(time())this.prop.a=18;
const seeds = this.seeds
if (time(135)) {
this.prop.a += 7
this.prop.s++
const c = rainbow[normal(this.prop.s,0,rainbow.length)]
for(let i = 0;i<3;i++) arc((ev) => {
bullet({
    angle:dtr(ev.deg),
x:ev.x,
y:ev.y,
size:32,
type:"light",
color:c,
speed:0,
glow:1.25,
gglow:0.85,
rd:0.65,
fnlist:[{f:120+i*30,fn:function() {
this.angle+=dtr(seeds[731].random(-25,25))
smooth(this,dtr(360),60)
this.speed=7.5}},{f:181+i*30,fn:function() {smooth(this,-6.5,60,"speed")
    smooth(this,-0.35,60,"glow")
    smooth(this,-0.5,60,"gglow")
}}]
})
},{x:Half.x,y:Half.y - 100,count:this.prop.a,length:0})
    
}},
//y:448*2,
//x:384*2,
img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell2)
const spell3 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
hp:1750,
run() {
const seeds = this.seeds
if (entitys.some(e=>e.name==="enemy")) entity.hp=this.prop.s
entitys.filter(e=>e.name==="enemy").forEach((e) => {
if (e.timer===120)e.mov(player.x,canvas.h+300)
if (time(99999, e.timer, 120,30)) {
const rand = random(-45,45)
console.log(e.id ?? e.x, rand)
 arc((ev) => {
bullet({
    angle:dtr(ev.deg+rand),
x:ev.x,
y:ev.y,
size:32,
type:"big",
color:"aqua",
speed:3,
rd:0.65,
fnlist:[{f:0,fn:function() {
smooth(this,-2,30,"speed")
}}]
})
},{x:e.x,y:e.y,count:8,length:16})
}
})
if (time(120)) {
this.prop.a += 72;
const k = this.prop.a
arc((ev) => {
bullet({
    angle:dtr(ev.deg+k),
x:ev.x,
y:ev.y,
size:32,
type:"scale",
color:"red",
speed:7.5,
rd:0.65,
fnlist:[{f:0,fn:function() {
smooth(this,-6,30,"speed")
}}]
})
},{x:entity.x,y:entity.y,count:72,length:0})
}
if (time(600)) {
this.prop.s = entity.hp
for (let i = 0;i<100;i++) {
const pos = {
  x: entity.x + seeds[7943].random(-100, 100),
  y: entity.y + seeds[1321].random(-50, 50)
}
wait(() => {spawn({x:pos.x,y:pos.y,hp:20,radius:32,color:"blue",speed:1.2})
},i)
}}},
//y:448*2,
//x:384*2,
img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell3)
//あやのしょっとはないけど定期的にまあまあな範囲の玉消し


//にいろれんかちょう。赤と青
const spell4 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
hp:4500,
run() {
const seeds = this.seeds
const x = Half.x;
const y = 120
if (time(60)) {
this.prop.a += 72;
this.bool = !this.bool;
const color = this.bool ? "red" : "white"
const wayArg = this.bool ? {x:0,y:0,sx:15,sy:15,a:0,} : {x:canvas.w,y:canvas.h,sx:-15,sy:-15,a:-180}
const k = this.prop.a
way((ev) => {
bullet({
    angle:dtr(ev.deg),
x:x,
y:y,
size:32,
type:"fly",
color,
speed:7.5,
vsize:64,
noAuto:true,
rd:0.65,
custom:2,
fnlist:[{f:0,fn:function() {
smooth(this,-6.5,45,"speed")
}},{f:60,fn:function() {
    smooth(this,dtr(180),30)
smooth(this,3.5,45,"speed")
}},
{f:180,fn:function() {
    smooth(this,dtr(180+90+seeds[6312].random(-45,45)),30)
smooth(this,-3.5,45,"speed")
}},
{f:181,loop:true,fn:function() {
if (this.custom > 0&&this.y<canvas.h-16){
const a = reverse(this)
if (a)this.custom-=1
}
}},
]
})
},{count:36,x:wayArg.x,y:wayArg.y,sx:wayArg.sx,sy:wayArg.sy,angle:dtr(wayArg.a)})
}},
//y:448*2,
//x:384*2,
img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell4)
//wayのワインダーにしたらいいかも
//守屋の鉄の輪(クソデカEditで内側はいるのメイン、noAuto、arcで角度固定)

//二色蓮花蝶 ～Red and White(覚醒)
//全方位青弾追加、カウント増殖、耐久アップ
const spell5 = {
  dif: "l",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
hp:2500,
run() {
const seeds = this.seeds
const x = Half.x;
const y = 120
if (time(90)) {
this.prop.s+=72;
const o = this.prop.s
    arc((ev) => {
bullet({
    angle:dtr(ev.deg+o),
x:x,
y:y,
size:32,
type:"amulet",
color:"aqua",
speed:0.5,
rd:0.65,
})
bullet({
    angle:dtr(ev.deg),
x:x,
y:y,
size:32,
type:"amulet",
color:"aqua",
speed:2.5,
rd:0.65,
})
},{count:27,x:entity.x,y:entity.y,length:30})
}
if (time(60)) {
this.prop.a += 72;
this.bool = !this.bool;
const color = this.bool ? "red" : "white"
const wayArg = this.bool ? {x:0,y:0,sx:15,sy:15,a:0,} : {x:canvas.w,y:canvas.h,sx:-15,sy:-15,a:-180}
const k = this.prop.a
way((ev) => {
bullet({
    angle:dtr(ev.deg),
x:x,
y:y,
size:32,
type:"fly",
color,
speed:7.5,
vsize:64,
noAuto:true,
rd:0.65,
custom:2,
fnlist:[{f:0,fn:function() {
smooth(this,-6.5,45,"speed")
}},{f:60,fn:function() {
    smooth(this,dtr(180),30)
smooth(this,3.5,45,"speed")
}},
{f:180,fn:function() {
    smooth(this,dtr(180+90+seeds[6312].random(-45,45)),30)
smooth(this,-3.5,45,"speed")
}},
{f:181,loop:true,fn:function() {
if (this.custom > 0&&this.y<canvas.h-16){
const a = reverse(this)
if (a)this.custom-=1
}
}},
]
})
},{count:45,x:wayArg.x,y:wayArg.y,sx:wayArg.sx,sy:wayArg.sy,angle:dtr(wayArg.a)}) 
}},
//y:448*2,
//x:384*2,
img: "./cloud.png",
  mask: "./dark.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 6,
  imgAlpha: 0.95,
}
functions.push(spell5)
const spell6 = {
  dif: "l",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
hp:3500,
run() {
const seeds = this.seeds
const x = Half.x;
const y = 120 
if (time(1200)) {
for (let i = 0;i<10;i++) {
wait(() => {
this.prop.s+=72;
const o = this.prop.s
    arc((ev) => {
bullet({
    angle:dtr(ev.deg+o),
x:x,
y:y,
size:32,
type:"gummy",
color:"red",
speed:7.5,
noAuto:true,
fnlist:[{f:0,loop:true,fn:function() {
if (this.timer===0)smooth(this,-3.5,30,"speed")
if (time(60,this.timer)) {
for( let i = -180;i<360;i+=180)bullet({
    angle:dtr(i),
x:this.x,
y:this.y,
size:32,
type:"gummy",
color:"red",
rd:0.45,
speed:0.5,
custom:true,
fnlist:[{f:0,loop:true,fn:function() {
if (this.custom) {
const a =reverse(this)
if(a) {
    this.custom=false;
this.angle=dtr(seeds[7319].random(-180,180))
smooth(this,0.5,120,"speed")
}
}
}}]
})
}}
}],
})
},{count:27,x:entity.x,y:entity.y,length:30})
},i*18)
}}},
//y:448*2,
//x:384*2,
img: "./cloud.png",
  mask: "./dark.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 6,
  imgAlpha: 0.95,
}
functions.push(spell6)
const spell7 = {
  dif: "h",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
hp:1500,
run() {
const seeds = this.seeds
const x = Half.x;
const y = 120 
if (time(30,pfr,60)) {
this.prop.s+=72;
const o = this.prop.s
    arc((ev) => {
bullet({
    angle:dtr(ev.deg),
x:ev.x,
y:ev.y,
size:32,
type:"gummy",
color:"red",
rd:0.65,
speed:7.5,
custom:true,
fnlist:[{f:0,loop:true,fn:function() {
if (this.timer===0) smooth(this,-5,60,"speed")
if (this.custom) {
const a =reverse(this)
if(a) {
    this.custom=false;
}
}
}}]
})
},{count:8,x:player.x,y:player.y,length:16})
}},
//y:448*2,
//x:384*2,
img: "./cloud.png",
  mask: "./dark.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 6,
  imgAlpha: 0.95,
}
functions.push(spell7)
//遠近法で距離に応じてサイズ変更
//MoF再現？
//フェルマー凱旋からの停止でどうじはっしゃ
const spell8 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
    if (time(120)) {
      this.prop.a += 24
      const rot = this.prop.a
      const cx = Half.x
      const cy = 160
      star((ev) => {
const k = Math.sin((ev.edge+ev.i))*90
const angle = seeds[9134].random(-180,180)
const xl = [{s:1.2,c:"cobalt",t:"big"},{s:1.5,c:"red",t:"amulet"}]
    for (const d of xl)bullet({
          angle: dtr(ev.strokeDeg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: d.t,
          color: "yellow",
          speed: 0,
          rd: 0,
custom:d,
          fnlist: [{
            f: 60+ev.i * 0.15, fn: function () {
              this.rd = 0.65
              this.scolor(d.c)
              smooth(this,d.s, 40, "speed")
smooth(this, normal(dtr(ev.strokeDeg+k) - pf(this.x, this.y), -Math.PI, Math.PI)+dtr(180), 30)
            }
          }],
        })
      }, { points: 5, skip: 2, count: 36, startDeg: -90 + rot, length: 150, x: cx, y: cy })
    }
  },
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell8)
//プレイヤーの座標起点にlengthひろめぜんほういでかめれーざー、1秒後にそこに少しづつでかくなる動かないたま、(レーサーを抜けて)全方位やWayをレーザーの隙間に入ったまま避ける
//ランダムないちで止まって発射されるレーザー
//発射地点から進行方向にたま飛ばしてそこからめっちゃたまだす
//ぐれいそーおんばしら
//星をばらまく>時間経過でバラけるか反射でバラける
//落下レーザー>(sinかcosをdtr90で計算して下方向移動考える。)
//いや落下じゃないのもありだな
//色んな方向の動くレーザーはあり。動く方向と速度も計算そのままつかったらかえれるし

//Mof : アングル一致していちだけずらして出す
const spell9 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 3500,
  run() {
    const seeds = this.seeds
const percent = (entity.hp / this.hp)
const t = Math.max(30,Math.floor(percent*240))
console.log(t)
this.prop.s=t
const ls = this.prop.a
const is = ls  > this.prop.s
if (time())this.prop.a = 999
this.prop.a+=1
    if (is) {
this.prop.a = 0
      const cx = Half.x+seeds[731].random(-50,50)
      const cy = 160+seeds[4312].random(-90,90)
const v = random(-180,180)
      arc((ev) => {
bullet({
          angle: dtr(ev.deg+v),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "diamond",
          color: "blue",
          speed: 1.75,
          rd: 0.65,
custom:2,
          fnlist: [{
            f: 0,loop:true,fn: function () {
                if (this.custom>0&&this.y < 300) if(this.x > canvas.w-3 || this.x <= 3 || this.y<= 3) {
const a = reverse(this)
if (a) this.custom-=1
}
            }
          }],
        })
      }, { count:72,length: 10, x: cx, y: cy })
    }
  },
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell9)
const spell10 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
    if (time(120)) {
      this.prop.a += 24
      const rot = this.prop.a
      const cx = Half.x
      const cy = 150
      star((ev) => {
const k = Math.sin((ev.edge+ev.i))*45
const angle = seeds[9134].random(-180,180)
const xl = [{s:1.2,c:"red",t:"amulet"}]
    for (const d of xl)bullet({
          angle: dtr(ev.strokeDeg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: d.t,
          color: "yellow",
          speed: 0,
          rd: 0,
custom:d,
          fnlist: [{
            f: 60+ev.i * 0.15, fn: function () {
              this.rd = 0.65
              this.scolor(select(["red","blue"]))
              smooth(this,d.s, 40, "speed")
smooth(this, dtr(ev.strokeDeg+k), 30)
            }
          }],
        })
      }, { points: 5, skip: 2, count: 36, startDeg: -90 + rot, length: 150, x: cx, y: cy })
    }
  },
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell10)
const spell11 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
    if (time(120)) {
      this.prop.a += 24
      const rot = this.prop.a
      const cx = Half.x
      const cy = 150
      star((ev) => {
const k = Math.cos((ev.edge+ev.i))*45
const angle = seeds[9134].random(-180,180)
const xl = [{s:1.2,c:"red",t:"amulet"}]
    for (const d of xl)bullet({
          angle: dtr(ev.strokeDeg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: d.t,
          color: "yellow",
          speed: 0,
          rd: 0,
custom:d,
          fnlist: [{
            f: 60+ev.i * 0.15, fn: function () {
              this.rd = 0.65
              this.scolor(select(["red","blue"]))
              smooth(this,d.s*2, 40, "speed")
smooth(this, dtr(k), 30)
            }
          }],
        })
      }, { points: 5, skip: 2, count: 36*2, startDeg: -90 + rot, length: 150, x: cx, y: cy })
    }
  },
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell11)
const spell12 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
    if (time(240)) {
      this.prop.a += 24
      const rot = this.prop.a
      const cx = Half.x
      const cy = 150
arc((k) => {
star((ev) => {
wait(() => {bullet({
          angle: dtr(k.deg),
          x: ev.x,
          y: ev.y,
          size: 16,
          type: "small",
          color: "blue",
          speed: 3,
          rd: 0.65,
fnlist: [{
            f: 0, fn: function () {
smooth(this,-3,60,"speed")
            }
          },{f:120,fn:function() {
smooth(this,1.5,60,"speed")
smoothSet(this,dtr(ev.deg+180),60)
          }}],
        })
      },ev.i)
},{ points: 5, skip: 2, count: 13, startDeg: -90 + rot, length:60, x: k.x, y: k.y })
    },{x:Half.x,y:160,count:6,length:0})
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
const spell13 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
if (time(120)) arc((k) => {
const b = k.i % 2 === 0
const color = b ? "blue" : "purple"
bullet({
          angle: dtr(k.deg),
          x: k.x,
          y: k.y,
          size: 24,
          type: "fly",
          color,
          speed: 3,
          rd: 0.65,
vsize:48,
fnlist: [{
            f: 0, fn: function () {
smooth(this,-1.5,120,"speed")
            }
          }],
        })
    
},{x:Half.x,y:160,count:72,length:100})
    if (time(300)) {
      this.prop.a += 24
      const rot = this.prop.a
      const cx = Half.x
      const cy = 150
arc((k) => {
const b = k.i % 2 === 0
const color = b ? "pink" : "green"
const count = b ? 90 : 50
wait(() => {
flower((ev) => {
const s = b ? seeds[1399].random(0.5,0.75) : seeds[2000].random(1.25,1.5)
wait(() => {bullet({
          angle: dtr(k.deg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "scale",
          color,
          speed: 3,
          rd: 0.65,
fnlist: [{
            f: 0, fn: function () {
smooth(this,-3,60,"speed")
            }
          },{f:120,fn:function() {
smooth(this,s,60,"speed")
smoothSet(this,pf(this.x,this.y)+dtr(seeds[1312].random(-90,90)),30)
          }}],
        })
      },ev.i*0.15)
},{ petals: 5, skip: 2, count, startDeg: -90 + rot, length:60, x: k.x, y: k.y })
    },k.i*60)
    
},{x:Half.x,y:160,count:4,length:0})
  }
},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell13)
const spell14 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
    if (time(25)) {
      this.prop.a += 24
      const rot = this.prop.a
      const cx = Half.x
      const cy = 150
flower((ev) => {
wait(() => {bullet({
          angle: dtr(ev.deg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "scale",
          color:"orange",
          speed: 3,
          rd: 0.65,
fnlist: [{
            f: 0, fn: function () {
smooth(this,-3,60,"speed")
            }
          },{f:120,fn:function() {
smooth(this,1.5,60,"speed")
smoothSet(this,dtr(seeds[1312].random(-180,180)),30)
          }}],
        })
      },ev.i*3)
},{ petals: 16, inner:0.3, count:36, startDeg: -90 + rot, length:170, x: Half.x, y: Half.y })
  }
},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell14)
const spell15 = {
name: "桜霊「スワローテイルアミュレット」",
dif:"h",
desc:"",
hint:"シード式です",
ct:"どう？！スペカ27に匹敵する自信作！！個人的にはかなりいい！難易度と楽しさの両立に成功！難易度も6フレーム御札弾に遅延つけて下げました。偉い。この弾幕の隠し自機狙いは、御札Y軸、大弾ベースアングルです。気付けたかな？",
nm:"気に入ってる作品。27と対抗可能！かなり自信作です。よくやった！今回のアプデで最高傑作かも",
prop:{s:0,a:1,rng:{s:999},bool:false,x:0,y:0},
init() {
setup(this)
},
time:30,
hp:3000,
run() {
const basic = {
tempo:60,
    rd:0.65,
s:1.5,
type:"star",
color:"red",
size:16,

}
const s = seed(0,1,{s:pfr*4373+464},{ns:true})>0.5
const x = s ? canvas.w : 0
const angle = s ? -180 : 0
const Dy = player.y
const y = seed(Dy-32,Dy+32,{s:pfr*205+3651},{ns:true})
if (pfr % 51 === 0)bullet({
    angle:dtr(angle),
x:x,
y:y,
size:24,
type:"amulet",
color:"purple",
speed:3,
fnlist:[{f:0,fn:function() {
this.speed -= 0.0115
if (this.speed <= 0) this.speed -= 0.005
},loop:true}]
})

if (pfr % 35 === 0) {
this.prop.bool += 1
if (this.prop.bool > 1) this.prop.bool = -1;
const b = this.prop.bool
way((ev) => {
const xO = ev.x + b*30
const aO = b*10
bullet({
    angle:dtr(ev.deg+aO),
x:xO,
y:ev.y,
size:64,
type:"big2",
color:"red",
speed:3,
fnlist:[{f:0,fn:function() {
if (this.timer < 180) this.speed -= 0.01111
},loop:true}]
})
},{count:10,x:Half.x,y:0,angle:pf(Half.x,0),spreadDeg:90})
}

},
    img:"./japan2.png",
mask:"./pale.png",
maskAlpha:0.35,
maskSpeed:0.15,
imgSpeed:1.75,
imgAlpha:0.25,
}
functions.push(spell15)
//時間発狂滝
//3Wayのギリ抜けれる青のBigをxランダム、y200くらいに出す
//どんどんhpが減るにつれて頻度が高くなる
//↑way(3)したらあとはHalf.x、y好きなところに出す、pf()で座標指定、特定フレームに到達したら停止してdtr(90)に変更もありだね
//ちぇんつうにみたいなジグザグdiamond>速度差つける
//横で±45付けて反射して途中で角度を90に変える
//ランダムなフレームで90に変わる0,canvas.wからでる玉もありだな
const spell16 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 45,
  hp: 2800,
  run() {
    const seeds = this.seeds
const k = 35
const sx = seeds[1329].random(0,canvas.w)
const bure = seeds[7913].random(-45,45)
if (time(60)) bullet({
          angle: pf(sx,0)+dtr(seeds[9312].random(-45,45)),
          x: sx,
          y: 0,
          size: 64,
          type: "star2",
          color:"green",
          speed: 0,
          rd: 0.65,
custom:{x:player.x+bure,y:100},
fnlist: [{
            f: 0, loop:true,fn: function () {
if (this.timer < 60) {
const dx = this.custom.x - this.x
    const dy = this.custom.y - this.y
    const distance = Math.hypot(dx, dy)

    if (distance < 2) {
      this.speed = 0
      return
    }

    this.angle = Math.atan2(dy, dx)
    this.speed = Math.min(distance * 0.05, 15)
    if (distance < 2) {
      this.speed = 0
      return
    }
}
if (this.timer===120) {
    for (let i = 0;i<18;i++) wait(() => {
bullet({
          angle: dtr(seeds[9992].random(0,180)),
          x: this.x,
          y: this.y,
          size: 24,
          type: "star",
          color:"green",
          speed: 3.5,
          rd: 0.65,
vsize:32,
fnlist:[{f:0,fn:function() {smooth(this,-2,30,"speed");smooth(this,-8,30,"vsize")}}]
            })
if (i===17) this.deleteFrame=0
          },i*3)
}}}],
        })
    if (time(k)) {
this.prop.s++
const is = (this.prop.s % 6 === 0)
const xa = seeds[3261].random(0,canvas.w)
const xl = [xa]
if(is)xl.push(player.x)
for (const x of xl)for (let i = 0;i<3;i++)way((ev) => {
for (const t of ["big"])bullet({
          angle: dtr(ev.deg),
          x: Half.x,
          y: 100,
          size: 48,
          type: t,
          color:"aqua",
          speed: 0,
          rd: 0.65,
custom:{x:ev.x,y:ev.y},
fnlist: [{
            f: 0, loop:true,fn: function () {
if (this.timer < 30) {
const dx = this.custom.x - this.x
    const dy = this.custom.y - this.y
    const distance = Math.hypot(dx, dy)

    if (distance < 2) {
      this.speed = 0
      return
    }

    this.angle = Math.atan2(dy, dx)
    this.speed = Math.min(distance * 0.25, 15)
}
if (this.timer===31+i*12) {
    smooth(this,2.5,60,"speed")
    smoothSet(this,dtr(90),30)
}
            }
          }],
        })
},{x,y:240,count:3,sx:30,sy:0})
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell16)
//ちぇんつうにみたいなジグザグdiamond>速度差つける
//横で±45付けて反射して途中で角度を90に変える
//ランダムなフレームで90に変わる0,canvas.wからでる玉もありだな
//プレイヤーの座標起点にlengthひろめぜんほういでかめれーざー、1秒後にそこに少しづつでかくなる動かないたま、(レーサーを抜けて)全方位やWayをレーザーの隙間に入ったまま避ける
//ランダムないちで止まって発射されるレーザー
//発射地点から進行方向にたま飛ばしてそこからめっちゃたまだす
//⬆黄色のデカめの光弾ならいいかも
//⬆スムーズ付けて減速、初期速度4.5、その後30F0.8
//ぐれいそーおんばしら
//星をばらまく>時間経過でバラけるか反射でバラける
//落下レーザー>(sinかcosをdtr90で計算して下方向移動考える。)
//いや落下じゃないのもありだな
//色んな方向の動くレーザーはあり。動く方向と速度も計算そのままつかったらかえれるし

const spell17 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 120,
  hp: 4000,
  run() {
    const seeds = this.seeds
if (time(360))  {
for (const is of [true,false])  {const x = is ? 0 : canvas.w;
const a = is ? dtr(0) : dtr(-180)
bullet({
        angle: a,
        x: x,
        y: 0,
        type: "laser",
        color: "red",
        speed: 1,
        rd: 0.65,
        w: 64,
        custom: {b:true,f:random(180,300)},
        fnlist: [{
            f: 0,
            loop: true,
fn: function() {
if (this.timer<this.custom.f) {
    const cyc = this.timer % 120
    const s = 2
    if (cyc === 61) {           // 60を超えた最初のフレームだけ発火
        this.speed = this.timer + 12   // ここから12フレームかけて広がる
    } else if (cyc <= 60) {
        this.speed = Infinity
    }
    if (this.y <= 0) this.custom.b = s
    if (this.y >= canvas.h) this.custom.b = -s
    this.y += this.custom.b
} else {
if (this.timer>this.custom.f+60)this.deleteFrame=0
    this.speed=0
const x = this.x === 0 ? canvas.w : 0
for (let i= 0;i<1;i++)bullet({
          angle: this.angle,
          x: x,
          y: this.y,
          size: 24,
          type: "light",
          color:"yellow",
as:true,
gglow:0.65,
          speed: random(4.5,5.5),
          rd: 0.65,
fnlist:[{f:0,loop:true,fn:function() {
    if (this.timer===0)smooth(this,-4,30,"speed")
if (this.timer<30){
const a = reverse(this)
if(a)this.angle=dtr(random(-180,180))
}
    
}}]
})}
        }}]
    }) 
}}}
,
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell17)
const spell18 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 120,
  hp: 4000,
  run() {
    const seeds = this.seeds
if (time(6)&&pfr%480<240) {
const color = select(rainbow)
const sx = seeds[1329].random(0,canvas.w)
const bure = seeds[7913].random(-45,45)
bullet({
          angle: pf(sx,0)+dtr(seeds[9312].random(-45,45)),
          x: sx,
          y: 0,
          size: 64,
          type: "star2",
          color,
          speed: 0,
          rd: 0.65,
custom:{x:random(0,canvas.w),y:100},
fnlist: [{
            f: 0, loop:true,fn: function () {
if (this.timer < 60) {
const dx = this.custom.x - this.x
    const dy = this.custom.y - this.y
    const distance = Math.hypot(dx, dy)

    if (distance < 2) {
      this.speed = 0
      return
    }

    this.angle = Math.atan2(dy, dx)
    this.speed = Math.min(distance * 0.05, 15)
    if (distance < 2) {
      this.speed = 0
      return
    }
}
if (this.timer===120) {
    for (let i = 0;i<18;i++) wait(() => {
bullet({
          angle: dtr(seeds[9992].random(0,180)),
          x: this.x,
          y: this.y,
          size: 24,
          type: "star",
          color:this.color,
          speed: 3.5+random(-1,0.5),
          rd: 0.65,
vsize:32,
fnlist:[{f:0,fn:function() {smooth(this,-2,30,"speed");smooth(this,-8,30,"vsize")}}]
            })
if (i===17) {
    this.speed=3.5
this.angle=dtr(-90)
smooth(this,+32,30,"w")
smooth(this,+32,30,"h")
}
          },i*3)
}}}],
        })
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell18)
//アングルをpf+dtr(-90〜90)にするとべーすじきねらいにできる
//普通のScaleバラマキ ＞ 速度のおそい全方位停止scale ＞ 発射60フレーム前に角度を±45ブレさせてから発射
//72から360までだんだんWay数が増えていく全方位 ＞ スピード0 ＞ +180してスピード3 ＞ 途中でpf+(±90)かける
//定期的にプレイヤーの位置から36Way(1反射付き)が召喚 発動フレーム+召喚時フレーム経過で発射、

//Xを5か3分割して、分割時の何番目にプレイヤーがいるかで出る弾幕が変わる
const spell19 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 120,
  hp: 4000,
  run() {
if (time())this.prop.s=72;
    const seeds = this.seeds
if (time(240)) {
this.prop.s += 18;
arc((ev) => {
bullet({
          angle: dtr(ev.deg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "scale",
          color:"red",
          speed: 0,
          rd: 0.65,
fnlist: [{f:0,loop:true,fn:function() {
if (this.timer===120) {
this.angle+=dtr(180)
this.speed=3
}
if (this.timer<300&&this.y<300)reverse(this)
if (this.timer===210) {
smooth(this,-1.5,20,"speed")
smoothSet(this,pf(this.x,this.y)+dtr(seeds[1329].random(-90,90)),30)
}}}],
        })
},{x:Half.x,y:120,count:this.prop.s,length:100})
    
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell19)
//ダメージ受ける度に弾をランダム角度で出す
const spell20 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 120,
  hp: 2500,
  run() {
    const seeds = this.seeds
const x = Half.x;
const y = 120
if (time(30)) for (const dat of [{x:0,a:0},{x:canvas.w,a:180}]) for(let i =0;i<1;i++)bullet({
          angle: dtr(dat.a),
          x:dat.x,
          y:seeds[2913].random(100,200),
          size: 64,
          type: "knife",
          color:"red",
          speed: 0.5+seeds[3333].random(0,1.2),
          rd: 0.65,
fnlist: [{f:0,loop:true,fn:function() {
    if (this.timer===120) {
smoothSet(this,dtr(90),120)
smoothSet(this,5,120,"speed")
}}}]
})
if (time(120)) for (const dat of [{x:0,a:0},{x:canvas.w,a:180}]) for(let i =0;i<1;i++)bullet({
          angle: dtr(dat.a),
          x:dat.x,
          y:seeds[2913].random(100,200),
          size: 64,
          type: "star2",
          color:"green",
          speed: 0.5+seeds[3333].random(0,1.2),
          rd: 0.65,
fnlist: [{f:0,loop:true,fn:function() {
    if (Math.abs(this.x-player.x)<5) {
smoothSet(this,dtr(90),12)
smoothSet(this,7.5,120,"speed")
}}}]
})
if (time(1)) {
bullet({
          angle: pf(x,y)+dtr(seeds[7932].random(-90,90)),
          x,
          y,
          size: 32,
          type: "big",
          color:"blue",
          speed: 0.5,
          rd: 0.65,
fnlist: [{f:0,loop:true,fn:function() {
    if (this.timer===1)smooth(this,2.5,60,"speed")
}}],
        })
    
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell20)
//常時じき狙いのアングル上書きする蝶弾が定期的に止まって全方位出す
 //斜めや下など角度が数種類に固定されるが発射位置がランダム
const spell21 = {
  dif: "n",
  seeds: [],
  prop: { s: 0, a: 0, rng: { s: 999 }, bool: false, x: 0, y: 0, step: 0, shrink: 0, speed: 0 },
  arr: [],
  init() { setup(this) },
  time: 60,
  hp: 5000,
  run() {
    const seeds = this.seeds
const x = Half.x;
if(time()){
}
const y = this.prop.a
if (time(1))this.prop.a+= 0.3;
const p = pfr % 600 <300
if (time(1)&&y<canvas.h-150) {
bullet({
          angle: pr(x,y),
          x,
          y,
          size: 24,
          type: "scale",
          color:"yellow",
          speed: 5,
          rd: 0.65,
        })
    
}
if (y>canvas.h-150) {
const cx = Half.x;
const cy = 120
if (time(240)&&this.prop.s<3){
this.prop.s++
star((ev) => {
bullet({
          angle: pr(ev.x,ev.y),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "laser",
          color: "red",
          speed: 120+ev.i,
deleteFrame:240+ev.i,
rd:0.5,
        })
      }, { points: 5, skip: 2, count: 18, startDeg: -90, length: 100, x: cx, y: cy })
} 
if (time(300)&&this.prop.s>=3&&this.cs.b<3){
wait(()=>{this.cs.b++
const x = Half.x;
const y = Half.y-100
const k = [{a:-72, t:0, i:9}, {a:72, t:0, i:-9}];
this.bool = !this.bool;
const t = this.bool ? k[0] : k[1];

for (let n = t.a; t.i > 0 ? n < t.t : n > t.t; n += t.i) arc((ev) => {
if (n === t.a)bullet({
          angle: dtr(ev.deg),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "diamond",
          color: "red",
          speed: 6,
rd:0.65,
fnlist:[{f:0,loop:true,fn:function() {
if (this.timer===1) {
    smooth(this,-this.speed,29,"speed")
this.stype("eye")
}
if (this.timer===Math.floor(90)) {
    smooth(this,3,15,"speed")
    smooth(this,-0.5,60,"speed")
}
}}]
        })
wait(() => {
bullet({
          angle: dtr(ev.deg+n),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "diamond",
          color: "red",
          speed: 6,
rd:0.65,
fnlist:[{f:0,loop:true,fn:function() {
if (this.timer===1) {
    smooth(this,-this.speed,29,"speed")
this.stype("eye")
}
if (this.timer===Math.floor(90)) {
    smooth(this,3,15,"speed")
    smooth(this,-0.5,60,"speed")
}
}}]
        })
      },ev.i*3) 
},{count: 36, length: 10, x,y})
for (let i =2;i<15;i++) {
wait(() => {
const step = 360 / 72;           // 弾の間隔 = 5°
    const ak = (i % 2) * step / 2;   // 偶
 arc((ev) => {
bullet({
          angle: dtr(ev.deg+ak),
          x: ev.x,
          y: ev.y,
          size: 24,
          type: "kunai2",
          color: "aqua",
          speed: 1.5,
rd:0.65,
fnlist:[{f:0,loop:true,fn:function() {
if (this.timer===1) {
}
}}]
        })
},{count: 72, length: 0, x,y})
},i*15)
}
},60)}
    if (time(1)&&this.cs.b>=3){
this.cs.c+=1
this.cs.b++
const x = entity.x;
const y = entity.y+10
if (this.cs.c>180)bullet({
          angle: pr(x,y,-90,90)+dtr(180),
          x,
          y,
          size: 24,
          type: "big",
          color: "yellow",
          speed: 2,
rd:0.65,
fnlist:[{f:0,loop:true,fn:function() {
if (this.timer===60) {
    smooth(this,-1,60,"speed")
 smoothSet(this,dtr(90+seeds[976].random(-45,45)),1)
}
if (this.timer===90) {
    smooth(this,1,15,"speed")
}
}}]
        })
}
}},
  img: "./cloud.png",
  mask: "./water.png",
  maskAlpha: 0.6,
  maskSpeed: 4.15,
  imgSpeed: 1,
  imgAlpha: 0.95,
}
functions.push(spell21)