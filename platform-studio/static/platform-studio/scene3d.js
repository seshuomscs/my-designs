var Lookdown3D=(()=>{var Dc=Object.defineProperty;var em=Object.getOwnPropertyDescriptor;var nm=Object.getOwnPropertyNames;var im=Object.prototype.hasOwnProperty;var sm=(i,t)=>{for(var e in t)Dc(i,e,{get:t[e],enumerable:!0})},rm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of nm(t))!im.call(i,s)&&s!==e&&Dc(i,s,{get:()=>t[s],enumerable:!(n=em(t,s))||n.enumerable});return i};var am=i=>rm(Dc({},"__esModule",{value:!0}),i);var Ux={};sm(Ux,{mount:()=>Dx});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var om=0,Ff=1,lm=2;var Jd=1,cm=2,hs=3,Ls=0,Un=1,fn=2,Ji=0,Qr=1,je=2,Of=3,Bf=4,hm=5,rr=100,um=101,fm=102,dm=103,pm=104,mm=200,gm=201,_m=202,vm=203,mh=204,gh=205,ym=206,xm=207,Mm=208,Sm=209,Em=210,bm=211,Tm=212,wm=213,Am=214,Rm=0,Cm=1,Pm=2,yl=3,Im=4,Lm=5,Dm=6,Um=7,Kd=0,Nm=1,Fm=2,Ps=0,Du=1,Uu=2,Nu=3,Fu=4,Om=5,Ou=6,oo=7;var jd=300,ia=301,sa=302,_h=303,vh=304,Kl=306,yh=1e3,or=1001,xh=1002,ti=1003,Bm=1004;var Uo=1005;var Bi=1006,Uc=1007;var lr=1008;var ps=1009,Qd=1010,tp=1011,Wa=1012,Bu=1013,hr=1014,$i=1015,mi=1016,zu=1017,Hu=1018,ra=1020,ep=35902,np=1021,ip=1022,zi=1023,sp=1024,rp=1025,ta=1026,aa=1027,ku=1028,Vu=1029,ap=1030,Gu=1031;var Wu=1033,pl=33776,ml=33777,gl=33778,_l=33779,Mh=35840,Sh=35841,Eh=35842,bh=35843,Th=36196,wh=37492,Ah=37496,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Uh=37814,Nh=37815,Fh=37816,Oh=37817,Bh=37818,zh=37819,Hh=37820,kh=37821,vl=36492,Vh=36494,Gh=36495,op=36283,Wh=36284,Xh=36285,qh=36286;var xl=2300,Yh=2301,Nc=2302,zf=2400,Hf=2401,kf=2402;var zm=3200,Hm=3201,lp=0,km=1,Cs="",di="srgb",Fs="srgb-linear",Xu="display-p3",jl="display-p3-linear",Ml="linear",Je="srgb",Sl="rec709",El="p3";var Cr=7680;var Vf=519,Vm=512,Gm=513,Wm=514,cp=515,Xm=516,qm=517,Ym=518,Zm=519,Zh=35044;var Gf="300 es",fs=2e3,bl=2001,Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Tl=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Dn(i,t,e){return Math.max(t,Math.min(e,i))}function $m(i,t){return(i%t+t)%t}function Oc(i,t,e){return(1-e)*i+e*t}function Zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],v=n[8],y=s[0],g=s[3],p=s[6],C=s[1],M=s[4],w=s[7],W=s[2],N=s[5],O=s[8];return r[0]=a*y+o*C+l*W,r[3]=a*g+o*M+l*N,r[6]=a*p+o*w+l*O,r[1]=c*y+u*C+f*W,r[4]=c*g+u*M+f*N,r[7]=c*p+u*w+f*O,r[2]=d*y+m*C+v*W,r[5]=d*g+m*M+v*N,r[8]=d*p+m*w+v*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,m=c*r-a*l,v=e*f+n*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=f*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new we;function hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jm(){let i=wl("canvas");return i.style.display="block",i}var Wf={};function qu(i){i in Wf||(Wf[i]=!0,console.warn(i))}function Km(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xf=new we().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qf=new we().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),No={[Fs]:{transfer:Ml,primaries:Sl,toReference:i=>i,fromReference:i=>i},[di]:{transfer:Je,primaries:Sl,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[jl]:{transfer:Ml,primaries:El,toReference:i=>i.applyMatrix3(qf),fromReference:i=>i.applyMatrix3(Xf)},[Xu]:{transfer:Je,primaries:El,toReference:i=>i.convertSRGBToLinear().applyMatrix3(qf),fromReference:i=>i.applyMatrix3(Xf).convertLinearToSRGB()}},jm=new Set([Fs,jl]),Ge={enabled:!0,_workingColorSpace:Fs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!jm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=No[t].toReference,s=No[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return No[i].primaries},getTransfer:function(i){return i===Cs?Ml:No[i].transfer}};function ea(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,$h=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pr===void 0&&(Pr=wl("canvas")),Pr.width=t.width,Pr.height=t.height;let n=Pr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ea(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ea(e[n]/255)*255):e[n]=ea(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qm=0,Al=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$h.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tg=0,ni=class i extends Ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=or,s=or,r=Bi,a=lr,o=zi,l=ps,c=i.DEFAULT_ANISOTROPY,u=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ds(),this.name="",this.source=new Al(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yh:t.x=t.x-Math.floor(t.x);break;case or:t.x=t.x<0?0:1;break;case xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yh:t.y=t.y-Math.floor(t.y);break;case or:t.y=t.y<0?0:1;break;case xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=jd;ni.DEFAULT_ANISOTROPY=1;var Xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],v=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,w=(m+1)/2,W=(p+1)/2,N=(u+d)/4,O=(f+y)/4,Z=(v+g)/4;return M>w&&M>W?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=N/n,r=O/n):w>W?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=N/s,r=Z/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=O/r,s=Z/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-v)*(g-v)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(g-v)/C,this.y=(f-y)/C,this.z=(d-u)/C,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jh=class extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ni(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Al(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rl=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=v,t[e+3]=y;return}if(f!==y||l!==d||c!==m||u!==v){let g=1-o,p=l*d+c*m+u*v+f*y,C=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let W=Math.sqrt(M),N=Math.atan2(W,p*C);g=Math.sin(g*N)/W,o=Math.sin(o*N)/W}let w=o*C;if(l=l*g+d*w,c=c*g+m*w,u=u*g+v*w,f=f*g+y*w,g===1-o){let W=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=W,c*=W,u*=W,f*=W}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+u*f+l*m-c*d,t[e+1]=l*v+u*d+c*f-o*m,t[e+2]=c*v+u*m+o*d-l*f,t[e+3]=u*v-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f-d*m*v;break;case"YXZ":this._x=d*u*f+c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f+d*m*v;break;case"ZXY":this._x=d*u*f-c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f-d*m*v;break;case"ZYX":this._x=d*u*f-c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f+d*m*v;break;case"YZX":this._x=d*u*f+c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f-d*m*v;break;case"XZY":this._x=d*u*f-c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new F,Yf=new Si,ms=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ca),Oo.subVectors(this.max,Ca),Ir.subVectors(t.a,Ca),Lr.subVectors(t.b,Ca),Dr.subVectors(t.c,Ca),Es.subVectors(Lr,Ir),bs.subVectors(Dr,Lr),js.subVectors(Ir,Dr);let e=[0,-Es.z,Es.y,0,-bs.z,bs.y,0,-js.z,js.y,Es.z,0,-Es.x,bs.z,0,-bs.x,js.z,0,-js.x,-Es.y,Es.x,0,-bs.y,bs.x,0,-js.y,js.x,0];return!Vc(e,Ir,Lr,Dr,Oo)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,Ir,Lr,Dr,Oo))?!1:(Bo.crossVectors(Es,bs),e=[Bo.x,Bo.y,Bo.z],Vc(e,Ir,Lr,Dr,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},rs=[new F,new F,new F,new F,new F,new F,new F,new F],Ni=new F,Fo=new ms,Ir=new F,Lr=new F,Dr=new F,Es=new F,bs=new F,js=new F,Ca=new F,Oo=new F,Bo=new F,Qs=new F;function Vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),u=n.dot(Qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var eg=new ms,Pa=new F,Gc=new F,gs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):eg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Gc)),this.expandByPoint(Pa.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},as=new F,Wc=new F,zo=new F,Ts=new F,Xc=new F,Ho=new F,qc=new F,Xa=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zo),o=Ts.dot(this.direction),l=-Ts.dot(zo),c=Ts.lengthSq(),u=Math.abs(1-a*a),f,d,m,v;if(u>0)if(f=a*l-o,d=a*o-l,v=r*u,f>=0)if(d>=-v)if(d<=v){let y=1/u;f*=y,d*=y,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wc).addScaledVector(zo,d),m}intersectSphere(t,e){as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){Xc.subVectors(e,t),Ho.subVectors(n,t),qc.crossVectors(Xc,Ho);let a=this.direction.dot(qc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ts.subVectors(this.origin,t);let l=o*this.direction.dot(Ho.crossVectors(Ts,Ho));if(l<0)return null;let c=o*this.direction.dot(Xc.cross(Ts));if(c<0||l+c>a)return null;let u=-o*Ts.dot(qc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(t,e,n,s,r,a,o,l,c,u,f,d,m,v,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,m,v,y,g)}set(t,e,n,s,r,a,o,l,c,u,f,d,m,v,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=v,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,v=o*u,y=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,m=l*f,v=c*u,y=c*f;e[0]=d+y*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,m=l*f,v=c*u,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,m=a*f,v=o*u,y=o*f;e[0]=l*u,e[4]=v*c-m,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=y-d*f,e[8]=v*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+v,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,m=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+y,e[5]=a*u,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,ig)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ws.crossVectors(n,ui),ws.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ws.crossVectors(n,ui)),ws.normalize(),ko.crossVectors(ui,ws),s[0]=ws.x,s[4]=ko.x,s[8]=ui.x,s[1]=ws.y,s[5]=ko.y,s[9]=ui.y,s[2]=ws.z,s[6]=ko.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],v=n[2],y=n[6],g=n[10],p=n[14],C=n[3],M=n[7],w=n[11],W=n[15],N=s[0],O=s[4],Z=s[8],A=s[12],E=s[1],B=s[5],st=s[9],j=s[13],nt=s[2],lt=s[6],et=s[10],St=s[14],at=s[3],Xt=s[7],Kt=s[11],$t=s[15];return r[0]=a*N+o*E+l*nt+c*at,r[4]=a*O+o*B+l*lt+c*Xt,r[8]=a*Z+o*st+l*et+c*Kt,r[12]=a*A+o*j+l*St+c*$t,r[1]=u*N+f*E+d*nt+m*at,r[5]=u*O+f*B+d*lt+m*Xt,r[9]=u*Z+f*st+d*et+m*Kt,r[13]=u*A+f*j+d*St+m*$t,r[2]=v*N+y*E+g*nt+p*at,r[6]=v*O+y*B+g*lt+p*Xt,r[10]=v*Z+y*st+g*et+p*Kt,r[14]=v*A+y*j+g*St+p*$t,r[3]=C*N+M*E+w*nt+W*at,r[7]=C*O+M*B+w*lt+W*Xt,r[11]=C*Z+M*st+w*et+W*Kt,r[15]=C*A+M*j+w*St+W*$t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],m=t[14],v=t[3],y=t[7],g=t[11],p=t[15];return v*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*m-n*l*m)+y*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*u-r*l*u)+g*(+e*c*f-e*o*m-r*a*f+n*a*m+r*o*u-n*c*u)+p*(-s*o*u-e*l*f+e*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],m=t[11],v=t[12],y=t[13],g=t[14],p=t[15],C=f*g*c-y*d*c+y*l*m-o*g*m-f*l*p+o*d*p,M=v*d*c-u*g*c-v*l*m+a*g*m+u*l*p-a*d*p,w=u*y*c-v*f*c+v*o*m-a*y*m-u*o*p+a*f*p,W=v*f*l-u*y*l-v*o*d+a*y*d+u*o*g-a*f*g,N=e*C+n*M+s*w+r*W;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=C*O,t[1]=(y*d*r-f*g*r-y*s*m+n*g*m+f*s*p-n*d*p)*O,t[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*p+n*l*p)*O,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*m-n*l*m)*O,t[4]=M*O,t[5]=(u*g*r-v*d*r+v*s*m-e*g*m-u*s*p+e*d*p)*O,t[6]=(v*l*r-a*g*r-v*s*c+e*g*c+a*s*p-e*l*p)*O,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*m+e*l*m)*O,t[8]=w*O,t[9]=(v*f*r-u*y*r-v*n*m+e*y*m+u*n*p-e*f*p)*O,t[10]=(a*y*r-v*o*r+v*n*c-e*y*c-a*n*p+e*o*p)*O,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*m-e*o*m)*O,t[12]=W*O,t[13]=(u*y*s-v*f*s+v*n*d-e*y*d-u*n*g+e*f*g)*O,t[14]=(v*o*s-a*y*s-v*n*l+e*y*l+a*n*g-e*o*g)*O,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*d+e*o*d)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,m=r*u,v=r*f,y=a*u,g=a*f,p=o*f,C=l*c,M=l*u,w=l*f,W=n.x,N=n.y,O=n.z;return s[0]=(1-(y+p))*W,s[1]=(m+w)*W,s[2]=(v-M)*W,s[3]=0,s[4]=(m-w)*N,s[5]=(1-(d+p))*N,s[6]=(g+C)*N,s[7]=0,s[8]=(v+M)*O,s[9]=(g-C)*O,s[10]=(1-(d+y))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ur.set(s[0],s[1],s[2]).length(),a=Ur.set(s[4],s[5],s[6]).length(),o=Ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fi.copy(this);let c=1/r,u=1/a,f=1/o;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,e.setFromRotationMatrix(Fi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fs){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(o===fs)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===bl)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fs){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-r),d=(e+t)*c,m=(n+s)*u,v,y;if(o===fs)v=(a+r)*f,y=-2*f;else if(o===bl)v=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new F,Fi=new Ye,ng=new F(0,0,0),ig=new F(1,1,1),ws=new F,ko=new F,ui=new F,Zf=new Ye,$f=new Si,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Cl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sg=0,Jf=new F,Nr=new Si,os=new Ye,Vo=new F,Ia=new F,rg=new F,ag=new Si,Kf=new F(1,0,0),jf=new F(0,1,0),Qf=new F(0,0,1),td={type:"added"},og={type:"removed"},Fr={type:"childadded",child:null},Yc={type:"childremoved",child:null},gn=class i extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Wn,n=new Si,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new we}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Ia,Vo,this.up):os.lookAt(Vo,Ia,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(os),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(og),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new F(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new F,ls=new F,Zc=new F,cs=new F,Or=new F,Br=new F,ed=new F,$c=new F,Jc=new F,Kc=new F,cr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Oi.subVectors(s,e),ls.subVectors(n,e),Zc.subVectors(t,e);let a=Oi.dot(Oi),o=Oi.dot(ls),l=Oi.dot(Zc),c=ls.dot(ls),u=ls.dot(Zc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static isFrontFacing(t,e,n,s){return Oi.subVectors(n,e),ls.subVectors(t,e),Oi.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Oi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,n),Br.subVectors(r,n),$c.subVectors(t,n);let l=Or.dot($c),c=Br.dot($c);if(l<=0&&c<=0)return e.copy(n);Jc.subVectors(t,s);let u=Or.dot(Jc),f=Br.dot(Jc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Or,a);Kc.subVectors(t,r);let m=Or.dot(Kc),v=Br.dot(Kc);if(v>=0&&m<=v)return e.copy(r);let y=m*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Br,o);let g=u*v-m*f;if(g<=0&&f-u>=0&&m-v>=0)return ed.subVectors(r,s),o=(f-u)/(f-u+(m-v)),e.copy(s).addScaledVector(ed,o);let p=1/(g+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector(Or,a).addScaledVector(Br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Go={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=$m(t,1),e=Dn(e,0,1),n=Dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(t,e=di){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let n=up[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}copyLinearToSRGB(t){return this.r=zc(t.r),this.g=zc(t.g),this.b=zc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return Ge.fromWorkingColorSpace(Gn.copy(this),t),Math.round(Dn(Gn.r*255,0,255))*65536+Math.round(Dn(Gn.g*255,0,255))*256+Math.round(Dn(Gn.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.fromWorkingColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=di){Ge.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==di?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Go);let n=Oc(As.h,Go.h,e),s=Oc(As.s,Go.s,e),r=Oc(As.l,Go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new pe;pe.NAMES=up;var lg=0,Ki=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Qr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(n.blending=this.blending),this.side!==Ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mh&&(n.blendSrc=this.blendSrc),this.blendDst!==gh&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}},He=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var En=new F,Wo=new pt,ei=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return qu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zh&&(t.usage=this.usage),t}};var Pl=class extends ei{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Il=class extends ei{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends ei{constructor(t,e,n){super(new Float32Array(t),e,n)}},cg=0,Mi=new Ye,Qc=new gn,zr=new F,fi=new ms,La=new ms,Ln=new F,We=class i extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hp(t)?Il:Pl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(Ln.addVectors(fi.min,La.min),fi.expandByPoint(Ln),Ln.addVectors(fi.max,La.max),fi.expandByPoint(Ln)):(fi.expandByPoint(La.min),fi.expandByPoint(La.max))}fi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ln.fromBufferAttribute(o,c),l&&(zr.fromBufferAttribute(t,c),Ln.add(zr)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Z=0;Z<n.count;Z++)o[Z]=new F,l[Z]=new F;let c=new F,u=new F,f=new F,d=new pt,m=new pt,v=new pt,y=new F,g=new F;function p(Z,A,E){c.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,Z),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,E),u.sub(c),f.sub(c),m.sub(d),v.sub(d);let B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(B),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),o[Z].add(y),o[A].add(y),o[E].add(y),l[Z].add(g),l[A].add(g),l[E].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let Z=0,A=C.length;Z<A;++Z){let E=C[Z],B=E.start,st=E.count;for(let j=B,nt=B+st;j<nt;j+=3)p(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let M=new F,w=new F,W=new F,N=new F;function O(Z){W.fromBufferAttribute(s,Z),N.copy(W);let A=o[Z];M.copy(A),M.sub(W.multiplyScalar(W.dot(A))).normalize(),w.crossVectors(N,A);let B=w.dot(l[Z])<0?-1:1;a.setXYZW(Z,M.x,M.y,M.z,B)}for(let Z=0,A=C.length;Z<A;++Z){let E=C[Z],B=E.start,st=E.count;for(let j=B,nt=B+st;j<nt;j+=3)O(t.getX(j+0)),O(t.getX(j+1)),O(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){let v=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),m=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let p=0;p<u;p++)d[v++]=c[m++]}return new ei(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new Ye,tr=new Xa,Xo=new gs,id=new F,Hr=new F,kr=new F,Vr=new F,th=new F,qo=new F,Yo=new pt,Zo=new pt,$o=new pt,sd=new F,rd=new F,ad=new F,Jo=new F,Ko=new F,ln=class extends gn{constructor(t=new We,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(th.fromBufferAttribute(f,t),a?qo.addScaledVector(th,u):qo.addScaledVector(th.sub(e),u))}e.add(qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(Xo.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Xo,id)===null||tr.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),tr.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],p=a[g.materialIndex],C=Math.max(g.start,m.start),M=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let w=C,W=M;w<W;w+=3){let N=o.getX(w),O=o.getX(w+1),Z=o.getX(w+2);s=jo(this,p,t,n,c,u,f,N,O,Z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=v,p=y;g<p;g+=3){let C=o.getX(g),M=o.getX(g+1),w=o.getX(g+2);s=jo(this,a,t,n,c,u,f,C,M,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],p=a[g.materialIndex],C=Math.max(g.start,m.start),M=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let w=C,W=M;w<W;w+=3){let N=w,O=w+1,Z=w+2;s=jo(this,p,t,n,c,u,f,N,O,Z),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=v,p=y;g<p;g+=3){let C=g,M=g+1,w=g+2;s=jo(this,a,t,n,c,u,f,C,M,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hg(i,t,e,n,s,r,a,o){let l;if(t.side===Un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ls,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ko);return c<e.near||c>e.far?null:{distance:c,point:Ko.clone(),object:i}}function jo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Hr),i.getVertexPosition(l,kr),i.getVertexPosition(c,Vr);let u=hg(i,t,e,n,Hr,kr,Vr,Jo);if(u){s&&(Yo.fromBufferAttribute(s,o),Zo.fromBufferAttribute(s,l),$o.fromBufferAttribute(s,c),u.uv=cr.getInterpolation(Jo,Hr,kr,Vr,Yo,Zo,$o,new pt)),r&&(Yo.fromBufferAttribute(r,o),Zo.fromBufferAttribute(r,l),$o.fromBufferAttribute(r,c),u.uv1=cr.getInterpolation(Jo,Hr,kr,Vr,Yo,Zo,$o,new pt)),a&&(sd.fromBufferAttribute(a,o),rd.fromBufferAttribute(a,l),ad.fromBufferAttribute(a,c),u.normal=cr.getInterpolation(Jo,Hr,kr,Vr,sd,rd,ad,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};cr.getNormal(Hr,kr,Vr,f.normal),u.face=f}return u}var xn=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function v(y,g,p,C,M,w,W,N,O,Z,A){let E=w/O,B=W/Z,st=w/2,j=W/2,nt=N/2,lt=O+1,et=Z+1,St=0,at=0,Xt=new F;for(let Kt=0;Kt<et;Kt++){let $t=Kt*B-j;for(let Se=0;Se<lt;Se++){let Ae=Se*E-st;Xt[y]=Ae*C,Xt[g]=$t*M,Xt[p]=nt,c.push(Xt.x,Xt.y,Xt.z),Xt[y]=0,Xt[g]=0,Xt[p]=N>0?1:-1,u.push(Xt.x,Xt.y,Xt.z),f.push(Se/O),f.push(1-Kt/Z),St+=1}}for(let Kt=0;Kt<Z;Kt++)for(let $t=0;$t<O;$t++){let Se=d+$t+lt*Kt,Ae=d+$t+lt*(Kt+1),ot=d+($t+1)+lt*(Kt+1),k=d+($t+1)+lt*Kt;l.push(Se,Ae,k),l.push(Ae,ot,k),at+=6}o.addGroup(m,at,A),m+=at,d+=St}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function oa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=oa(i[e]);for(let s in n)t[s]=n[s]}return t}function ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var Os={clone:oa,merge:Jn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oa(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ll=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new F,od=new pt,ld=new pt,zn=class extends Ll{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,od,ld),e.subVectors(ld,od)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Wr=1,jh=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(Gr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new zn(Gr,Wr,t,e);r.layers=this.layers,this.add(r);let a=new zn(Gr,Wr,t,e);a.layers=this.layers,this.add(a);let o=new zn(Gr,Wr,t,e);o.layers=this.layers,this.add(o);let l=new zn(Gr,Wr,t,e);l.layers=this.layers,this.add(l);let c=new zn(Gr,Wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Dl=class extends ni{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ia,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qh=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xn(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:oa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Ji});r.uniforms.tEquirect.value=e;let a=new ln(s,r),o=e.minFilter;return e.minFilter===lr&&(e.minFilter=Bi),new jh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},eh=new F,pg=new F,mg=new we,us=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(eh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mg.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new gs,Qo=new F,qa=class{constructor(t=new us,e=new us,n=new us,s=new us,r=new us,a=new us){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],m=s[8],v=s[9],y=s[10],g=s[11],p=s[12],C=s[13],M=s[14],w=s[15];if(n[0].setComponents(l-r,d-c,g-m,w-p).normalize(),n[1].setComponents(l+r,d+c,g+m,w+p).normalize(),n[2].setComponents(l+a,d+u,g+v,w+C).normalize(),n[3].setComponents(l-a,d-u,g-v,w-C).normalize(),n[4].setComponents(l-o,d-f,g-y,w-M).normalize(),e===fs)n[5].setComponents(l+o,d+f,g+y,w+M).normalize();else if(e===bl)n[5].setComponents(o,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gg(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l._updateRange,d=l.updateRanges;if(i.bindBuffer(c,o),f.count===-1&&d.length===0&&i.bufferSubData(c,0,u),d.length!==0){for(let m=0,v=d.length;m<v;m++){let y=d[m];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}f.count!==-1&&(i.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nn=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,m=[],v=[],y=[],g=[];for(let p=0;p<u;p++){let C=p*d-a;for(let M=0;M<c;M++){let w=M*f-r;v.push(w,-C,0),y.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<o;C++){let M=C+c*p,w=C+c*(p+1),W=C+1+c*(p+1),N=C+1+c*p;m.push(M,w,N),m.push(w,W,N)}this.setIndex(m),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,c0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,m0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,g0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,E_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,b_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,T_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,N_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,O_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,k_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Z_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Te={alphahash_fragment:_g,alphahash_pars_fragment:vg,alphamap_fragment:yg,alphamap_pars_fragment:xg,alphatest_fragment:Mg,alphatest_pars_fragment:Sg,aomap_fragment:Eg,aomap_pars_fragment:bg,batching_pars_vertex:Tg,batching_vertex:wg,begin_vertex:Ag,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Pg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Ng,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:zg,common:Hg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:$g,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:c0,envmap_vertex:Qg,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:o0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:f0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:_0,lights_fragment_end:v0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:E0,map_pars_fragment:b0,map_particle_fragment:T0,map_particle_pars_fragment:w0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:L0,morphtarget_vertex:D0,normal_fragment_begin:U0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:G0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:$0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:a_,specularmap_pars_fragment:o_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:__,backgroundCube_vert:v_,backgroundCube_frag:y_,cube_vert:x_,cube_frag:M_,depth_vert:S_,depth_frag:E_,distanceRGBA_vert:b_,distanceRGBA_frag:T_,equirect_vert:w_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:U_,meshmatcap_frag:N_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:z_,meshphysical_vert:H_,meshphysical_frag:k_,meshtoon_vert:V_,meshtoon_frag:G_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:Z_,sprite_frag:$_},kt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Yi={basic:{uniforms:Jn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Jn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Jn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Jn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Jn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Jn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Jn([kt.points,kt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Jn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Jn([kt.common,kt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Jn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Jn([kt.sprite,kt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Jn([kt.common,kt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Jn([kt.lights,kt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Yi.physical={uniforms:Jn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var tl={r:0,b:0,g:0},nr=new Wn,J_=new Ye;function K_(i,t,e,n,s,r,a){let o=new pe(0),l=r===!0?0:1,c,u,f=null,d=0,m=null;function v(C){let M=C.isScene===!0?C.background:null;return M&&M.isTexture&&(M=(C.backgroundBlurriness>0?e:t).get(M)),M}function y(C){let M=!1,w=v(C);w===null?p(o,l):w&&w.isColor&&(p(w,1),M=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(C,M){let w=v(M);w&&(w.isCubeTexture||w.mapping===Kl)?(u===void 0&&(u=new ln(new xn(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:oa(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(W,N,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),nr.copy(M.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(nr)),u.material.toneMapped=Ge.getTransfer(w.colorSpace)!==Je,(f!==w||d!==w.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,d=w.version,m=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ln(new Nn(2,2),new Be({name:"BackgroundMaterial",uniforms:oa(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(w.colorSpace)!==Je,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,m=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function p(C,M){C.getRGB(tl,fp(i)),n.buffers.color.setClear(tl.r,tl.g,tl.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(C,M=1){o.set(C),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,p(o,l)},render:y,addToRenderList:g}}function j_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(E,B,st,j,nt){let lt=!1,et=f(j,st,B);r!==et&&(r=et,c(r.object)),lt=m(E,j,st,nt),lt&&v(E,j,st,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,w(E,B,st,j),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,B,st){let j=st.wireframe===!0,nt=n[E.id];nt===void 0&&(nt={},n[E.id]=nt);let lt=nt[B.id];lt===void 0&&(lt={},nt[B.id]=lt);let et=lt[j];return et===void 0&&(et=d(l()),lt[j]=et),et}function d(E){let B=[],st=[],j=[];for(let nt=0;nt<e;nt++)B[nt]=0,st[nt]=0,j[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:st,attributeDivisors:j,object:E,attributes:{},index:null}}function m(E,B,st,j){let nt=r.attributes,lt=B.attributes,et=0,St=st.getAttributes();for(let at in St)if(St[at].location>=0){let Kt=nt[at],$t=lt[at];if($t===void 0&&(at==="instanceMatrix"&&E.instanceMatrix&&($t=E.instanceMatrix),at==="instanceColor"&&E.instanceColor&&($t=E.instanceColor)),Kt===void 0||Kt.attribute!==$t||$t&&Kt.data!==$t.data)return!0;et++}return r.attributesNum!==et||r.index!==j}function v(E,B,st,j){let nt={},lt=B.attributes,et=0,St=st.getAttributes();for(let at in St)if(St[at].location>=0){let Kt=lt[at];Kt===void 0&&(at==="instanceMatrix"&&E.instanceMatrix&&(Kt=E.instanceMatrix),at==="instanceColor"&&E.instanceColor&&(Kt=E.instanceColor));let $t={};$t.attribute=Kt,Kt&&Kt.data&&($t.data=Kt.data),nt[at]=$t,et++}r.attributes=nt,r.attributesNum=et,r.index=j}function y(){let E=r.newAttributes;for(let B=0,st=E.length;B<st;B++)E[B]=0}function g(E){p(E,0)}function p(E,B){let st=r.newAttributes,j=r.enabledAttributes,nt=r.attributeDivisors;st[E]=1,j[E]===0&&(i.enableVertexAttribArray(E),j[E]=1),nt[E]!==B&&(i.vertexAttribDivisor(E,B),nt[E]=B)}function C(){let E=r.newAttributes,B=r.enabledAttributes;for(let st=0,j=B.length;st<j;st++)B[st]!==E[st]&&(i.disableVertexAttribArray(st),B[st]=0)}function M(E,B,st,j,nt,lt,et){et===!0?i.vertexAttribIPointer(E,B,st,nt,lt):i.vertexAttribPointer(E,B,st,j,nt,lt)}function w(E,B,st,j){y();let nt=j.attributes,lt=st.getAttributes(),et=B.defaultAttributeValues;for(let St in lt){let at=lt[St];if(at.location>=0){let Xt=nt[St];if(Xt===void 0&&(St==="instanceMatrix"&&E.instanceMatrix&&(Xt=E.instanceMatrix),St==="instanceColor"&&E.instanceColor&&(Xt=E.instanceColor)),Xt!==void 0){let Kt=Xt.normalized,$t=Xt.itemSize,Se=t.get(Xt);if(Se===void 0)continue;let Ae=Se.buffer,ot=Se.type,k=Se.bytesPerElement,Vt=ot===i.INT||ot===i.UNSIGNED_INT||Xt.gpuType===Bu;if(Xt.isInterleavedBufferAttribute){let Lt=Xt.data,me=Lt.stride,xe=Xt.offset;if(Lt.isInstancedInterleavedBuffer){for(let se=0;se<at.locationSize;se++)p(at.location+se,Lt.meshPerAttribute);E.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let se=0;se<at.locationSize;se++)g(at.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let se=0;se<at.locationSize;se++)M(at.location+se,$t/at.locationSize,ot,Kt,me*k,(xe+$t/at.locationSize*se)*k,Vt)}else{if(Xt.isInstancedBufferAttribute){for(let Lt=0;Lt<at.locationSize;Lt++)p(at.location+Lt,Xt.meshPerAttribute);E.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let Lt=0;Lt<at.locationSize;Lt++)g(at.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Lt=0;Lt<at.locationSize;Lt++)M(at.location+Lt,$t/at.locationSize,ot,Kt,$t*k,$t/at.locationSize*Lt*k,Vt)}}else if(et!==void 0){let Kt=et[St];if(Kt!==void 0)switch(Kt.length){case 2:i.vertexAttrib2fv(at.location,Kt);break;case 3:i.vertexAttrib3fv(at.location,Kt);break;case 4:i.vertexAttrib4fv(at.location,Kt);break;default:i.vertexAttrib1fv(at.location,Kt)}}}}C()}function W(){Z();for(let E in n){let B=n[E];for(let st in B){let j=B[st];for(let nt in j)u(j[nt].object),delete j[nt];delete B[st]}delete n[E]}}function N(E){if(n[E.id]===void 0)return;let B=n[E.id];for(let st in B){let j=B[st];for(let nt in j)u(j[nt].object),delete j[nt];delete B[st]}delete n[E.id]}function O(E){for(let B in n){let st=n[B];if(st[E.id]===void 0)continue;let j=st[E.id];for(let nt in j)u(j[nt].object),delete j[nt];delete st[E.id]}}function Z(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Z,resetDefaultState:A,dispose:W,releaseStatesOfGeometry:N,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:g,disableUnusedAttributes:C}}function Q_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];e.update(m,n,1)}function l(c,u,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],u[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let v=0;for(let y=0;y<f;y++)v+=u[y];for(let y=0;y<d.length;y++)e.update(v,n,d[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==zi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let O=N===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ps&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==$i&&!O)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,W=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:p,maxVaryings:C,maxFragmentUniforms:M,vertexTextures:w,maxSamples:W}}function ev(i){let t=this,e=null,n=0,s=!1,r=!1,a=new us,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let v=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let C=r?0:n,M=C*4,w=p.clippingState||null;l.value=w,w=u(v,d,M,m);for(let W=0;W!==M;++W)w[W]=e[W];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,v){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let p=m+y*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,w=m;M!==y;++M,w+=4)a.copy(f[M]).applyMatrix4(C,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function nv(i){let t=new WeakMap;function e(a,o){return o===_h?a.mapping=ia:o===vh&&(a.mapping=sa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_h||o===vh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var la=class extends Ll{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kr=4,cd=[.125,.215,.35,.446,.526,.582],ar=20,nh=new la,hd=new pe,ih=null,sh=0,rh=0,ah=!1,sr=(1+Math.sqrt(5))/2,Xr=1/sr,ud=[new F(-sr,Xr,0),new F(sr,Xr,0),new F(-Xr,0,sr),new F(Xr,0,sr),new F(0,sr,-Xr),new F(0,sr,Xr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ih,sh,rh),this._renderer.xr.enabled=ah,t.scissorTest=!1,el(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ia||t.mapping===sa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:mi,format:zi,colorSpace:Fs,depthBuffer:!1},s=fd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,t,e)}return s}_compileMaterial(t){let e=new ln(this._lodPlanes[0],t);this._renderer.compile(e,nh)}_sceneToCubeUV(t,e,n,s){let o=new zn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hd),u.toneMapping=Ps,u.autoClear=!1;let m=new He({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),v=new ln(new xn,m),y=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,y=!0):(m.color.copy(hd),y=!0);for(let p=0;p<6;p++){let C=p%3;C===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):C===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;el(s,C*M,p>2?M:0,M,M),u.setRenderTarget(s),y&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ia||t.mapping===sa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ln(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;el(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,nh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ud[(s-r-1)%ud.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ln(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ar-1),y=r/v,g=isFinite(r)?1+Math.floor(u*y):ar;g>ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ar}`);let p=[],C=0;for(let O=0;O<ar;++O){let Z=O/y,A=Math.exp(-Z*Z/2);p.push(A),O===0?C+=A:O<g&&(C+=2*A)}for(let O=0;O<p.length;O++)p[O]=p[O]/C;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;let w=this._sizeLods[s],W=3*w*(s>M-Kr?s-M+Kr:0),N=4*(this._cubeSize-w);el(e,W,N,3*w,2*w),l.setRenderTarget(e),l.render(f,nh)}};function iv(i){let t=[],e=[],n=[],s=i,r=i-Kr+1+cd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Kr?l=cd[a-i+Kr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,v=6,y=3,g=2,p=1,C=new Float32Array(y*v*m),M=new Float32Array(g*v*m),w=new Float32Array(p*v*m);for(let N=0;N<m;N++){let O=N%3*2/3-1,Z=N>2?0:-1,A=[O,Z,0,O+2/3,Z,0,O+2/3,Z+1,0,O,Z,0,O+2/3,Z+1,0,O,Z+1,0];C.set(A,y*v*N),M.set(d,g*v*N);let E=[N,N,N,N,N,N];w.set(E,p*v*N)}let W=new We;W.setAttribute("position",new ei(C,y)),W.setAttribute("uv",new ei(M,g)),W.setAttribute("faceIndex",new ei(w,p)),t.push(W),s>Kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fd(i,t,e){let n=new Hn(i,t,e);return n.texture.mapping=Kl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sv(i,t,e){let n=new Float32Array(ar),s=new F(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function dd(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function pd(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Yu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function rv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===_h||l===vh,u=l===ia||l===sa;if(c||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ca(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new ca(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function av(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qu("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let y=d.morphAttributes[v];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let v in m){let y=m[v];for(let g=0,p=y.length;g<p;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(f){let d=[],m=f.index,v=f.attributes.position,y=0;if(m!==null){let C=m.array;y=m.version;for(let M=0,w=C.length;M<w;M+=3){let W=C[M+0],N=C[M+1],O=C[M+2];d.push(W,N,N,O,O,W)}}else if(v!==void 0){let C=v.array;y=v.version;for(let M=0,w=C.length/3-1;M<w;M+=3){let W=M+0,N=M+1,O=M+2;d.push(W,N,N,O,O,W)}}else return;let g=new(hp(d)?Il:Pl)(d,1);g.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function lv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,d*a,v),e.update(m,n,v))}function u(d,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,v);let g=0;for(let p=0;p<v;p++)g+=m[p];e.update(g,n,1)}function f(d,m,v,y){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,m[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,v);let p=0;for(let C=0;C<v;C++)p+=m[C];for(let C=0;C<y.length;C++)e.update(p,n,y[C])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function cv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hv(i,t,e){let n=new WeakMap,s=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let A=function(){O.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],M=0;m===!0&&(M=1),v===!0&&(M=2),y===!0&&(M=3);let w=o.attributes.position.count*M,W=1;w>t.maxTextureSize&&(W=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let N=new Float32Array(w*W*4*f),O=new Rl(N,w,W,f);O.type=$i,O.needsUpdate=!0;let Z=M*4;for(let E=0;E<f;E++){let B=g[E],st=p[E],j=C[E],nt=w*W*4*E;for(let lt=0;lt<B.count;lt++){let et=lt*Z;m===!0&&(s.fromBufferAttribute(B,lt),N[nt+et+0]=s.x,N[nt+et+1]=s.y,N[nt+et+2]=s.z,N[nt+et+3]=0),v===!0&&(s.fromBufferAttribute(st,lt),N[nt+et+4]=s.x,N[nt+et+5]=s.y,N[nt+et+6]=s.z,N[nt+et+7]=0),y===!0&&(s.fromBufferAttribute(j,lt),N[nt+et+8]=s.x,N[nt+et+9]=s.y,N[nt+et+10]=s.z,N[nt+et+11]=j.itemSize===4?s.w:1)}}d={count:f,texture:O,size:new pt(w,W)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function uv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ul=class extends ni{constructor(t,e,n,s,r,a,o,l,c,u=ta){if(u!==ta&&u!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ta&&(n=hr),n===void 0&&u===aa&&(n=ra),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pp=new ni,md=new Ul(1,1),mp=new Rl,gp=new Kh,_p=new Dl,gd=[],_d=[],vd=new Float32Array(16),yd=new Float32Array(9),xd=new Float32Array(4);function da(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=_d[t];e===void 0&&(e=new Int32Array(t),_d[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),wn(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),wn(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Tn(e,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),wn(e,n)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(md.compareFunction=cp,r=md):r=pp,e.setTexture2D(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gp,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_p,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mp,s)}function Iv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return xv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return Ev;case 36294:return bv;case 36295:return Tv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(i,t){i.uniform1fv(this.addr,t)}function Dv(i,t){let e=da(t,this.size,2);i.uniform2fv(this.addr,e)}function Uv(i,t){let e=da(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=da(t,this.size,4);i.uniform4fv(this.addr,e)}function Fv(i,t){let e=da(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ov(i,t){let e=da(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bv(i,t){let e=da(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zv(i,t){i.uniform1iv(this.addr,t)}function Hv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Wv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function qv(i,t){i.uniform4uiv(this.addr,t)}function Yv(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pp,r[a])}function Zv(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gp,r[a])}function $v(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_p,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mp,r[a])}function Kv(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return Hv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Jv}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Md(i,t){i.seq.push(t),i.map[t.id]=t}function jv(i,t,e){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(e,c===void 0?new tu(o,i,t):new eu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new nu(o),Md(e,f)),e=f}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);jv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qv=37297,ty=0;function ey(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ny(i){let t=Ge.getPrimaries(Ge.workingColorSpace),e=Ge.getPrimaries(i),n;switch(t===e?n="":t===El&&e===Sl?n="LinearDisplayP3ToLinearSRGB":t===Sl&&e===El&&(n="LinearSRGBToLinearDisplayP3"),i){case Fs:case jl:return[n,"LinearTransferOETF"];case di:case Xu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ey(i.getShaderSource(t),a)}else return s}function iy(i,t){let e=ny(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sy(i,t){let e;switch(t){case Du:e="Linear";break;case Uu:e="Reinhard";break;case Nu:e="OptimizedCineon";break;case Fu:e="ACESFilmic";break;case Ou:e="AgX";break;case oo:e="Neutral";break;case Om:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function oy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ha(i){return i!==""}function bd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(ly,hy)}var cy=new Map;function hy(i,t){let e=Te[t];if(e===void 0){let n=cy.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace(uy,fy)}function fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ad(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hs&&(t="SHADOWMAP_TYPE_VSM"),t}function py(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ia:case sa:t="ENVMAP_TYPE_CUBE";break;case Kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function my(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sa&&(t="ENVMAP_MODE_REFRACTION"),t}function gy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kd:t="ENVMAP_BLENDING_MULTIPLY";break;case Nm:t="ENVMAP_BLENDING_MIX";break;case Fm:t="ENVMAP_BLENDING_ADD";break}return t}function _y(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dy(e),c=py(e),u=my(e),f=gy(e),d=_y(e),m=ry(e),v=ay(r),y=s.createProgram(),g,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ha).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ha).join(`
`),p.length>0&&(p+=`
`)):(g=[Ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),p=[Ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ps?"#define TONE_MAPPING":"",e.toneMapping!==Ps?Te.tonemapping_pars_fragment:"",e.toneMapping!==Ps?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=iu(a),a=bd(a,e),a=Td(a,e),o=iu(o),o=bd(o,e),o=Td(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=C+g+a,w=C+p+o,W=Sd(s,s.VERTEX_SHADER,M),N=Sd(s,s.FRAGMENT_SHADER,w);s.attachShader(y,W),s.attachShader(y,N),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function O(B){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(y).trim(),j=s.getShaderInfoLog(W).trim(),nt=s.getShaderInfoLog(N).trim(),lt=!0,et=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,W,N);else{let St=Ed(s,W,"vertex"),at=Ed(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+st+`
`+St+`
`+at)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(j===""||nt==="")&&(et=!1);et&&(B.diagnostics={runnable:lt,programLog:st,vertexShader:{log:j,prefix:g},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(W),s.deleteShader(N),Z=new na(s,y),A=oy(s,y)}let Z;this.getUniforms=function(){return Z===void 0&&O(this),Z};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,Qv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=W,this.fragmentShader=N,this}var yy=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ru(t),e.set(t,n)),n}},ru=class{constructor(t){this.id=yy++,this.code=t,this.usedTimes=0}};function xy(i,t,e,n,s,r,a){let o=new Cl,l=new su,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,E,B,st,j){let nt=st.fog,lt=j.geometry,et=A.isMeshStandardMaterial?st.environment:null,St=(A.isMeshStandardMaterial?e:t).get(A.envMap||et),at=St&&St.mapping===Kl?St.image.height:null,Xt=v[A.type];A.precision!==null&&(m=s.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));let Kt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,$t=Kt!==void 0?Kt.length:0,Se=0;lt.morphAttributes.position!==void 0&&(Se=1),lt.morphAttributes.normal!==void 0&&(Se=2),lt.morphAttributes.color!==void 0&&(Se=3);let Ae,ot,k,Vt;if(Xt){let ze=Yi[Xt];Ae=ze.vertexShader,ot=ze.fragmentShader}else Ae=A.vertexShader,ot=A.fragmentShader,l.update(A),k=l.getVertexShaderID(A),Vt=l.getFragmentShaderID(A);let Lt=i.getRenderTarget(),me=j.isInstancedMesh===!0,xe=j.isBatchedMesh===!0,se=!!A.map,vt=!!A.matcap,R=!!St,xt=!!A.aoMap,Et=!!A.lightMap,Ut=!!A.bumpMap,ht=!!A.normalMap,le=!!A.displacementMap,At=!!A.emissiveMap,Yt=!!A.metalnessMap,D=!!A.roughnessMap,x=A.anisotropy>0,$=A.clearcoat>0,ct=A.dispersion>0,_t=A.iridescence>0,mt=A.sheen>0,ae=A.transmission>0,Ft=x&&!!A.anisotropyMap,Ot=$&&!!A.clearcoatMap,ve=$&&!!A.clearcoatNormalMap,wt=$&&!!A.clearcoatRoughnessMap,zt=_t&&!!A.iridescenceMap,Re=_t&&!!A.iridescenceThicknessMap,ge=mt&&!!A.sheenColorMap,Jt=mt&&!!A.sheenRoughnessMap,jt=!!A.specularMap,Me=!!A.specularColorMap,Qe=!!A.specularIntensityMap,X=ae&&!!A.transmissionMap,bt=ae&&!!A.thicknessMap,ut=!!A.gradientMap,ft=!!A.alphaMap,Dt=A.alphaTest>0,ue=!!A.alphaHash,Le=!!A.extensions,sn=Ps;A.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(sn=i.toneMapping);let bn={shaderID:Xt,shaderType:A.type,shaderName:A.name,vertexShader:Ae,fragmentShader:ot,defines:A.defines,customVertexShaderID:k,customFragmentShaderID:Vt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:xe,batchingColor:xe&&j._colorsTexture!==null,instancing:me,instancingColor:me&&j.instanceColor!==null,instancingMorph:me&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Fs,alphaToCoverage:!!A.alphaToCoverage,map:se,matcap:vt,envMap:R,envMapMode:R&&St.mapping,envMapCubeUVHeight:at,aoMap:xt,lightMap:Et,bumpMap:Ut,normalMap:ht,displacementMap:d&&le,emissiveMap:At,normalMapObjectSpace:ht&&A.normalMapType===km,normalMapTangentSpace:ht&&A.normalMapType===lp,metalnessMap:Yt,roughnessMap:D,anisotropy:x,anisotropyMap:Ft,clearcoat:$,clearcoatMap:Ot,clearcoatNormalMap:ve,clearcoatRoughnessMap:wt,dispersion:ct,iridescence:_t,iridescenceMap:zt,iridescenceThicknessMap:Re,sheen:mt,sheenColorMap:ge,sheenRoughnessMap:Jt,specularMap:jt,specularColorMap:Me,specularIntensityMap:Qe,transmission:ae,transmissionMap:X,thicknessMap:bt,gradientMap:ut,opaque:A.transparent===!1&&A.blending===Qr&&A.alphaToCoverage===!1,alphaMap:ft,alphaTest:Dt,alphaHash:ue,combine:A.combine,mapUv:se&&y(A.map.channel),aoMapUv:xt&&y(A.aoMap.channel),lightMapUv:Et&&y(A.lightMap.channel),bumpMapUv:Ut&&y(A.bumpMap.channel),normalMapUv:ht&&y(A.normalMap.channel),displacementMapUv:le&&y(A.displacementMap.channel),emissiveMapUv:At&&y(A.emissiveMap.channel),metalnessMapUv:Yt&&y(A.metalnessMap.channel),roughnessMapUv:D&&y(A.roughnessMap.channel),anisotropyMapUv:Ft&&y(A.anisotropyMap.channel),clearcoatMapUv:Ot&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:ve&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&y(A.sheenRoughnessMap.channel),specularMapUv:jt&&y(A.specularMap.channel),specularColorMapUv:Me&&y(A.specularColorMap.channel),specularIntensityMapUv:Qe&&y(A.specularIntensityMap.channel),transmissionMapUv:X&&y(A.transmissionMap.channel),thicknessMapUv:bt&&y(A.thicknessMap.channel),alphaMapUv:ft&&y(A.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(ht||x),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!lt.attributes.uv&&(se||ft),fog:!!nt,useFog:A.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:j.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:$t,morphTextureStride:Se,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:sn,decodeVideoTexture:se&&A.map.isVideoTexture===!0&&Ge.getTransfer(A.map.colorSpace)===Je,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===fn,flipSided:A.side===Un,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Le&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&A.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return bn.vertexUv1s=c.has(1),bn.vertexUv2s=c.has(2),bn.vertexUv3s=c.has(3),c.clear(),bn}function p(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let B in A.defines)E.push(B),E.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(C(E,A),M(E,A),E.push(i.outputColorSpace)),E.push(A.customProgramCacheKey),E.join()}function C(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapCubeUVHeight),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.morphAttributeCount),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbes),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function M(A,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.doubleSided&&o.enable(10),E.flipSided&&o.enable(11),E.useDepthPacking&&o.enable(12),E.dithering&&o.enable(13),E.transmission&&o.enable(14),E.sheen&&o.enable(15),E.opaque&&o.enable(16),E.pointsUvs&&o.enable(17),E.decodeVideoTexture&&o.enable(18),E.alphaToCoverage&&o.enable(19),A.push(o.mask)}function w(A){let E=v[A.type],B;if(E){let st=Yi[E];B=Os.clone(st.uniforms)}else B=A.uniforms;return B}function W(A,E){let B;for(let st=0,j=u.length;st<j;st++){let nt=u[st];if(nt.cacheKey===E){B=nt,++B.usedTimes;break}}return B===void 0&&(B=new vy(i,E,A,r),u.push(B)),B}function N(A){if(--A.usedTimes===0){let E=u.indexOf(A);u[E]=u[u.length-1],u.pop(),A.destroy()}}function O(A){l.remove(A)}function Z(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:w,acquireProgram:W,releaseProgram:N,releaseShaderCache:O,programs:u,dispose:Z}}function My(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,v,y,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:v,renderOrder:f.renderOrder,z:y,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=y,p.group=g),t++,p}function o(f,d,m,v,y,g){let p=a(f,d,m,v,y,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(f,d,m,v,y,g){let p=a(f,d,m,v,y,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Sy),n.length>1&&n.sort(d||Rd),s.length>1&&s.sort(d||Rd)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cd,i.set(n,[a])):s>=r.length?(a=new Cd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function by(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new pe};break;case"SpotLight":e={position:new F,direction:new F,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wy=0;function Ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ry(i){let t=new by,e=Ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ye,a=new Ye;function o(c){let u=0,f=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,v=0,y=0,g=0,p=0,C=0,M=0,w=0,W=0,N=0,O=0;c.sort(Ay);for(let A=0,E=c.length;A<E;A++){let B=c[A],st=B.color,j=B.intensity,nt=B.distance,lt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=st.r*j,f+=st.g*j,d+=st.b*j;else if(B.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(B.sh.coefficients[et],j);O++}else if(B.isDirectionalLight){let et=t.get(B);if(et.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let St=B.shadow,at=e.get(B);at.shadowIntensity=St.intensity,at.shadowBias=St.bias,at.shadowNormalBias=St.normalBias,at.shadowRadius=St.radius,at.shadowMapSize=St.mapSize,n.directionalShadow[m]=at,n.directionalShadowMap[m]=lt,n.directionalShadowMatrix[m]=B.shadow.matrix,C++}n.directional[m]=et,m++}else if(B.isSpotLight){let et=t.get(B);et.position.setFromMatrixPosition(B.matrixWorld),et.color.copy(st).multiplyScalar(j),et.distance=nt,et.coneCos=Math.cos(B.angle),et.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),et.decay=B.decay,n.spot[y]=et;let St=B.shadow;if(B.map&&(n.spotLightMap[W]=B.map,W++,St.updateMatrices(B),B.castShadow&&N++),n.spotLightMatrix[y]=St.matrix,B.castShadow){let at=e.get(B);at.shadowIntensity=St.intensity,at.shadowBias=St.bias,at.shadowNormalBias=St.normalBias,at.shadowRadius=St.radius,at.shadowMapSize=St.mapSize,n.spotShadow[y]=at,n.spotShadowMap[y]=lt,w++}y++}else if(B.isRectAreaLight){let et=t.get(B);et.color.copy(st).multiplyScalar(j),et.halfWidth.set(B.width*.5,0,0),et.halfHeight.set(0,B.height*.5,0),n.rectArea[g]=et,g++}else if(B.isPointLight){let et=t.get(B);if(et.color.copy(B.color).multiplyScalar(B.intensity),et.distance=B.distance,et.decay=B.decay,B.castShadow){let St=B.shadow,at=e.get(B);at.shadowIntensity=St.intensity,at.shadowBias=St.bias,at.shadowNormalBias=St.normalBias,at.shadowRadius=St.radius,at.shadowMapSize=St.mapSize,at.shadowCameraNear=St.camera.near,at.shadowCameraFar=St.camera.far,n.pointShadow[v]=at,n.pointShadowMap[v]=lt,n.pointShadowMatrix[v]=B.shadow.matrix,M++}n.point[v]=et,v++}else if(B.isHemisphereLight){let et=t.get(B);et.skyColor.copy(B.color).multiplyScalar(j),et.groundColor.copy(B.groundColor).multiplyScalar(j),n.hemi[p]=et,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let Z=n.hash;(Z.directionalLength!==m||Z.pointLength!==v||Z.spotLength!==y||Z.rectAreaLength!==g||Z.hemiLength!==p||Z.numDirectionalShadows!==C||Z.numPointShadows!==M||Z.numSpotShadows!==w||Z.numSpotMaps!==W||Z.numLightProbes!==O)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=w+W-N,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=O,Z.directionalLength=m,Z.pointLength=v,Z.spotLength=y,Z.rectAreaLength=g,Z.hemiLength=p,Z.numDirectionalShadows=C,Z.numPointShadows=M,Z.numSpotShadows=w,Z.numSpotMaps=W,Z.numLightProbes=O,n.version=wy++)}function l(c,u){let f=0,d=0,m=0,v=0,y=0,g=u.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){let M=c[p];if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function Pd(i){let t=new Ry(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Cy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pd(i),t.set(s,[o])):r>=a.length?(o=new Pd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var au=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ou=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ly(i,t,e){let n=new qa,s=new pt,r=new pt,a=new Xe,o=new au({depthPacking:Hm}),l=new ou,c={},u=e.maxTextureSize,f={[Ls]:Un,[Un]:Ls,[fn]:fn},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Py,fragmentShader:Iy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new We;v.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ln(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jd;let p=this.type;this.render=function(N,O,Z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;let A=i.getRenderTarget(),E=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),st=i.state;st.setBlending(Ji),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);let j=p!==hs&&this.type===hs,nt=p===hs&&this.type!==hs;for(let lt=0,et=N.length;lt<et;lt++){let St=N[lt],at=St.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",St,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let Xt=at.getFrameExtents();if(s.multiply(Xt),r.copy(at.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Xt.x),s.x=r.x*Xt.x,at.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Xt.y),s.y=r.y*Xt.y,at.mapSize.y=r.y)),at.map===null||j===!0||nt===!0){let $t=this.type!==hs?{minFilter:ti,magFilter:ti}:{};at.map!==null&&at.map.dispose(),at.map=new Hn(s.x,s.y,$t),at.map.texture.name=St.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();let Kt=at.getViewportCount();for(let $t=0;$t<Kt;$t++){let Se=at.getViewport($t);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),st.viewport(a),at.updateMatrices(St,$t),n=at.getFrustum(),w(O,Z,at.camera,St,this.type)}at.isPointLightShadow!==!0&&this.type===hs&&C(at,Z),at.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,E,B)};function C(N,O){let Z=t.update(y);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,m.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Hn(s.x,s.y)),d.uniforms.shadow_pass.value=N.map.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(O,null,Z,d,y,null),m.uniforms.shadow_pass.value=N.mapPass.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(O,null,Z,m,y,null)}function M(N,O,Z,A){let E=null,B=Z.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(B!==void 0)E=B;else if(E=Z.isPointLight===!0?l:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let st=E.uuid,j=O.uuid,nt=c[st];nt===void 0&&(nt={},c[st]=nt);let lt=nt[j];lt===void 0&&(lt=E.clone(),nt[j]=lt,O.addEventListener("dispose",W)),E=lt}if(E.visible=O.visible,E.wireframe=O.wireframe,A===hs?E.side=O.shadowSide!==null?O.shadowSide:O.side:E.side=O.shadowSide!==null?O.shadowSide:f[O.side],E.alphaMap=O.alphaMap,E.alphaTest=O.alphaTest,E.map=O.map,E.clipShadows=O.clipShadows,E.clippingPlanes=O.clippingPlanes,E.clipIntersection=O.clipIntersection,E.displacementMap=O.displacementMap,E.displacementScale=O.displacementScale,E.displacementBias=O.displacementBias,E.wireframeLinewidth=O.wireframeLinewidth,E.linewidth=O.linewidth,Z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let st=i.properties.get(E);st.light=Z}return E}function w(N,O,Z,A,E){if(N.visible===!1)return;if(N.layers.test(O.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&E===hs)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,N.matrixWorld);let j=t.update(N),nt=N.material;if(Array.isArray(nt)){let lt=j.groups;for(let et=0,St=lt.length;et<St;et++){let at=lt[et],Xt=nt[at.materialIndex];if(Xt&&Xt.visible){let Kt=M(N,Xt,A,E);N.onBeforeShadow(i,N,O,Z,j,Kt,at),i.renderBufferDirect(Z,null,j,Kt,N,at),N.onAfterShadow(i,N,O,Z,j,Kt,at)}}}else if(nt.visible){let lt=M(N,nt,A,E);N.onBeforeShadow(i,N,O,Z,j,lt,null),i.renderBufferDirect(Z,null,j,lt,N,null),N.onAfterShadow(i,N,O,Z,j,lt,null)}}let st=N.children;for(let j=0,nt=st.length;j<nt;j++)w(st[j],O,Z,A,E)}function W(N){N.target.removeEventListener("dispose",W);for(let Z in c){let A=c[Z],E=N.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Dy(i){function t(){let X=!1,bt=new Xe,ut=null,ft=new Xe(0,0,0,0);return{setMask:function(Dt){ut!==Dt&&!X&&(i.colorMask(Dt,Dt,Dt,Dt),ut=Dt)},setLocked:function(Dt){X=Dt},setClear:function(Dt,ue,Le,sn,bn){bn===!0&&(Dt*=sn,ue*=sn,Le*=sn),bt.set(Dt,ue,Le,sn),ft.equals(bt)===!1&&(i.clearColor(Dt,ue,Le,sn),ft.copy(bt))},reset:function(){X=!1,ut=null,ft.set(-1,0,0,0)}}}function e(){let X=!1,bt=null,ut=null,ft=null;return{setTest:function(Dt){Dt?Vt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Dt){bt!==Dt&&!X&&(i.depthMask(Dt),bt=Dt)},setFunc:function(Dt){if(ut!==Dt){switch(Dt){case Rm:i.depthFunc(i.NEVER);break;case Cm:i.depthFunc(i.ALWAYS);break;case Pm:i.depthFunc(i.LESS);break;case yl:i.depthFunc(i.LEQUAL);break;case Im:i.depthFunc(i.EQUAL);break;case Lm:i.depthFunc(i.GEQUAL);break;case Dm:i.depthFunc(i.GREATER);break;case Um:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Dt}},setLocked:function(Dt){X=Dt},setClear:function(Dt){ft!==Dt&&(i.clearDepth(Dt),ft=Dt)},reset:function(){X=!1,bt=null,ut=null,ft=null}}}function n(){let X=!1,bt=null,ut=null,ft=null,Dt=null,ue=null,Le=null,sn=null,bn=null;return{setTest:function(ze){X||(ze?Vt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ze){bt!==ze&&!X&&(i.stencilMask(ze),bt=ze)},setFunc:function(ze,Ai,Fn){(ut!==ze||ft!==Ai||Dt!==Fn)&&(i.stencilFunc(ze,Ai,Fn),ut=ze,ft=Ai,Dt=Fn)},setOp:function(ze,Ai,Fn){(ue!==ze||Le!==Ai||sn!==Fn)&&(i.stencilOp(ze,Ai,Fn),ue=ze,Le=Ai,sn=Fn)},setLocked:function(ze){X=ze},setClear:function(ze){bn!==ze&&(i.clearStencil(ze),bn=ze)},reset:function(){X=!1,bt=null,ut=null,ft=null,Dt=null,ue=null,Le=null,sn=null,bn=null}}}let s=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,d=[],m=null,v=!1,y=null,g=null,p=null,C=null,M=null,w=null,W=null,N=new pe(0,0,0),O=0,Z=!1,A=null,E=null,B=null,st=null,j=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),lt=!1,et=0,St=i.getParameter(i.VERSION);St.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(St)[1]),lt=et>=1):St.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(St)[1]),lt=et>=2);let at=null,Xt={},Kt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),Se=new Xe().fromArray(Kt),Ae=new Xe().fromArray($t);function ot(X,bt,ut,ft){let Dt=new Uint8Array(4),ue=i.createTexture();i.bindTexture(X,ue),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ut;Le++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(bt+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return ue}let k={};k[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Vt(i.DEPTH_TEST),r.setFunc(yl),Ut(!1),ht(Ff),Vt(i.CULL_FACE),xt(Ji);function Vt(X){c[X]!==!0&&(i.enable(X),c[X]=!0)}function Lt(X){c[X]!==!1&&(i.disable(X),c[X]=!1)}function me(X,bt){return u[X]!==bt?(i.bindFramebuffer(X,bt),u[X]=bt,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function xe(X,bt){let ut=d,ft=!1;if(X){ut=f.get(bt),ut===void 0&&(ut=[],f.set(bt,ut));let Dt=X.textures;if(ut.length!==Dt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Le=Dt.length;ue<Le;ue++)ut[ue]=i.COLOR_ATTACHMENT0+ue;ut.length=Dt.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function se(X){return m!==X?(i.useProgram(X),m=X,!0):!1}let vt={[rr]:i.FUNC_ADD,[um]:i.FUNC_SUBTRACT,[fm]:i.FUNC_REVERSE_SUBTRACT};vt[dm]=i.MIN,vt[pm]=i.MAX;let R={[mm]:i.ZERO,[gm]:i.ONE,[_m]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[Em]:i.SRC_ALPHA_SATURATE,[Mm]:i.DST_COLOR,[ym]:i.DST_ALPHA,[vm]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Sm]:i.ONE_MINUS_DST_COLOR,[xm]:i.ONE_MINUS_DST_ALPHA,[bm]:i.CONSTANT_COLOR,[Tm]:i.ONE_MINUS_CONSTANT_COLOR,[wm]:i.CONSTANT_ALPHA,[Am]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(X,bt,ut,ft,Dt,ue,Le,sn,bn,ze){if(X===Ji){v===!0&&(Lt(i.BLEND),v=!1);return}if(v===!1&&(Vt(i.BLEND),v=!0),X!==hm){if(X!==y||ze!==Z){if((g!==rr||M!==rr)&&(i.blendEquation(i.FUNC_ADD),g=rr,M=rr),ze)switch(X){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.ONE,i.ONE);break;case Of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}p=null,C=null,w=null,W=null,N.set(0,0,0),O=0,y=X,Z=ze}return}Dt=Dt||bt,ue=ue||ut,Le=Le||ft,(bt!==g||Dt!==M)&&(i.blendEquationSeparate(vt[bt],vt[Dt]),g=bt,M=Dt),(ut!==p||ft!==C||ue!==w||Le!==W)&&(i.blendFuncSeparate(R[ut],R[ft],R[ue],R[Le]),p=ut,C=ft,w=ue,W=Le),(sn.equals(N)===!1||bn!==O)&&(i.blendColor(sn.r,sn.g,sn.b,bn),N.copy(sn),O=bn),y=X,Z=!1}function Et(X,bt){X.side===fn?Lt(i.CULL_FACE):Vt(i.CULL_FACE);let ut=X.side===Un;bt&&(ut=!ut),Ut(ut),X.blending===Qr&&X.transparent===!1?xt(Ji):xt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),s.setMask(X.colorWrite);let ft=X.stencilWrite;a.setTest(ft),ft&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),At(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Vt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(X){A!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),A=X)}function ht(X){X!==om?(Vt(i.CULL_FACE),X!==E&&(X===Ff?i.cullFace(i.BACK):X===lm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),E=X}function le(X){X!==B&&(lt&&i.lineWidth(X),B=X)}function At(X,bt,ut){X?(Vt(i.POLYGON_OFFSET_FILL),(st!==bt||j!==ut)&&(i.polygonOffset(bt,ut),st=bt,j=ut)):Lt(i.POLYGON_OFFSET_FILL)}function Yt(X){X?Vt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function D(X){X===void 0&&(X=i.TEXTURE0+nt-1),at!==X&&(i.activeTexture(X),at=X)}function x(X,bt,ut){ut===void 0&&(at===null?ut=i.TEXTURE0+nt-1:ut=at);let ft=Xt[ut];ft===void 0&&(ft={type:void 0,texture:void 0},Xt[ut]=ft),(ft.type!==X||ft.texture!==bt)&&(at!==ut&&(i.activeTexture(ut),at=ut),i.bindTexture(X,bt||k[X]),ft.type=X,ft.texture=bt)}function $(){let X=Xt[at];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(X){Se.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Se.copy(X))}function Jt(X){Ae.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Ae.copy(X))}function jt(X,bt){let ut=l.get(bt);ut===void 0&&(ut=new WeakMap,l.set(bt,ut));let ft=ut.get(X);ft===void 0&&(ft=i.getUniformBlockIndex(bt,X.name),ut.set(X,ft))}function Me(X,bt){let ft=l.get(bt).get(X);o.get(bt)!==ft&&(i.uniformBlockBinding(bt,ft,X.__bindingPointIndex),o.set(bt,ft))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},at=null,Xt={},u={},f=new WeakMap,d=[],m=null,v=!1,y=null,g=null,p=null,C=null,M=null,w=null,W=null,N=new pe(0,0,0),O=0,Z=!1,A=null,E=null,B=null,st=null,j=null,Se.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Vt,disable:Lt,bindFramebuffer:me,drawBuffers:xe,useProgram:se,setBlending:xt,setMaterial:Et,setFlipSided:Ut,setCullFace:ht,setLineWidth:le,setPolygonOffset:At,setScissorTest:Yt,activeTexture:D,bindTexture:x,unbindTexture:$,compressedTexImage2D:ct,compressedTexImage3D:_t,texImage2D:zt,texImage3D:Re,updateUBOMapping:jt,uniformBlockBinding:Me,texStorage2D:ve,texStorage3D:wt,texSubImage2D:mt,texSubImage3D:ae,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ot,scissor:ge,viewport:Jt,reset:Qe}}function Id(i,t,e,n){let s=Uy(n);switch(e){case np:return i*t;case sp:return i*t;case rp:return i*t*2;case ku:return i*t/s.components*s.byteLength;case Vu:return i*t/s.components*s.byteLength;case ap:return i*t*2/s.components*s.byteLength;case Gu:return i*t*2/s.components*s.byteLength;case ip:return i*t*3/s.components*s.byteLength;case zi:return i*t*4/s.components*s.byteLength;case Wu:return i*t*4/s.components*s.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:case bh:return Math.max(i,16)*Math.max(t,8)/4;case Mh:case Eh:return Math.max(i,8)*Math.max(t,8)/2;case Th:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case op:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uy(i){switch(i){case ps:case Qd:return{byteLength:1,components:1};case Wa:case tp:case mi:return{byteLength:2,components:1};case zu:case Hu:return{byteLength:2,components:4};case hr:case Bu:case $i:return{byteLength:4,components:1};case ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ny(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,x){return m?new OffscreenCanvas(D,x):wl("canvas")}function y(D,x,$){let ct=1,_t=Yt(D);if((_t.width>$||_t.height>$)&&(ct=$/Math.max(_t.width,_t.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let mt=Math.floor(ct*_t.width),ae=Math.floor(ct*_t.height);f===void 0&&(f=v(mt,ae));let Ft=x?v(mt,ae):f;return Ft.width=mt,Ft.height=ae,Ft.getContext("2d").drawImage(D,0,0,mt,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+mt+"x"+ae+")."),Ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),D;return D}function g(D){return D.generateMipmaps&&D.minFilter!==ti&&D.minFilter!==Bi}function p(D){i.generateMipmap(D)}function C(D,x,$,ct,_t=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let mt=x;if(x===i.RED&&($===i.FLOAT&&(mt=i.R32F),$===i.HALF_FLOAT&&(mt=i.R16F),$===i.UNSIGNED_BYTE&&(mt=i.R8)),x===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(mt=i.R8UI),$===i.UNSIGNED_SHORT&&(mt=i.R16UI),$===i.UNSIGNED_INT&&(mt=i.R32UI),$===i.BYTE&&(mt=i.R8I),$===i.SHORT&&(mt=i.R16I),$===i.INT&&(mt=i.R32I)),x===i.RG&&($===i.FLOAT&&(mt=i.RG32F),$===i.HALF_FLOAT&&(mt=i.RG16F),$===i.UNSIGNED_BYTE&&(mt=i.RG8)),x===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(mt=i.RG8UI),$===i.UNSIGNED_SHORT&&(mt=i.RG16UI),$===i.UNSIGNED_INT&&(mt=i.RG32UI),$===i.BYTE&&(mt=i.RG8I),$===i.SHORT&&(mt=i.RG16I),$===i.INT&&(mt=i.RG32I)),x===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),x===i.RGBA){let ae=_t?Ml:Ge.getTransfer(ct);$===i.FLOAT&&(mt=i.RGBA32F),$===i.HALF_FLOAT&&(mt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(mt=ae===Je?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(D,x){let $;return D?x===null||x===hr||x===ra?$=i.DEPTH24_STENCIL8:x===$i?$=i.DEPTH32F_STENCIL8:x===Wa&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hr||x===ra?$=i.DEPTH_COMPONENT24:x===$i?$=i.DEPTH_COMPONENT32F:x===Wa&&($=i.DEPTH_COMPONENT16),$}function w(D,x){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==ti&&D.minFilter!==Bi?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function W(D){let x=D.target;x.removeEventListener("dispose",W),O(x),x.isVideoTexture&&u.delete(x)}function N(D){let x=D.target;x.removeEventListener("dispose",N),A(x)}function O(D){let x=n.get(D);if(x.__webglInit===void 0)return;let $=D.source,ct=d.get($);if(ct){let _t=ct[x.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&Z(D),Object.keys(ct).length===0&&d.delete($)}n.remove(D)}function Z(D){let x=n.get(D);i.deleteTexture(x.__webglTexture);let $=D.source,ct=d.get($);delete ct[x.__cacheKey],a.memory.textures--}function A(D){let x=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(x.__webglFramebuffer[ct]))for(let _t=0;_t<x.__webglFramebuffer[ct].length;_t++)i.deleteFramebuffer(x.__webglFramebuffer[ct][_t]);else i.deleteFramebuffer(x.__webglFramebuffer[ct]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ct])}else{if(Array.isArray(x.__webglFramebuffer))for(let ct=0;ct<x.__webglFramebuffer.length;ct++)i.deleteFramebuffer(x.__webglFramebuffer[ct]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ct=0;ct<x.__webglColorRenderbuffer.length;ct++)x.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ct]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let $=D.textures;for(let ct=0,_t=$.length;ct<_t;ct++){let mt=n.get($[ct]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove($[ct])}n.remove(D)}let E=0;function B(){E=0}function st(){let D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function j(D){let x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function nt(D,x){let $=n.get(D);if(D.isVideoTexture&&le(D),D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){let ct=D.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ae($,D,x);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+x)}function lt(D,x){let $=n.get(D);if(D.version>0&&$.__version!==D.version){Ae($,D,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+x)}function et(D,x){let $=n.get(D);if(D.version>0&&$.__version!==D.version){Ae($,D,x);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+x)}function St(D,x){let $=n.get(D);if(D.version>0&&$.__version!==D.version){ot($,D,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+x)}let at={[yh]:i.REPEAT,[or]:i.CLAMP_TO_EDGE,[xh]:i.MIRRORED_REPEAT},Xt={[ti]:i.NEAREST,[Bm]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},Kt={[Vm]:i.NEVER,[Zm]:i.ALWAYS,[Gm]:i.LESS,[cp]:i.LEQUAL,[Wm]:i.EQUAL,[Ym]:i.GEQUAL,[Xm]:i.GREATER,[qm]:i.NOTEQUAL};function $t(D,x){if(x.type===$i&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Bi||x.magFilter===Uc||x.magFilter===Uo||x.magFilter===lr||x.minFilter===Bi||x.minFilter===Uc||x.minFilter===Uo||x.minFilter===lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,at[x.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,at[x.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,at[x.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Xt[x.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Xt[x.minFilter]),x.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ti||x.minFilter!==Uo&&x.minFilter!==lr||x.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Se(D,x){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",W));let ct=x.source,_t=d.get(ct);_t===void 0&&(_t={},d.set(ct,_t));let mt=j(x);if(mt!==D.__cacheKey){_t[mt]===void 0&&(_t[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),_t[mt].usedTimes++;let ae=_t[D.__cacheKey];ae!==void 0&&(_t[D.__cacheKey].usedTimes--,ae.usedTimes===0&&Z(x)),D.__cacheKey=mt,D.__webglTexture=_t[mt].texture}return $}function Ae(D,x,$){let ct=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ct=i.TEXTURE_3D);let _t=Se(D,x),mt=x.source;e.bindTexture(ct,D.__webglTexture,i.TEXTURE0+$);let ae=n.get(mt);if(mt.version!==ae.__version||_t===!0){e.activeTexture(i.TEXTURE0+$);let Ft=Ge.getPrimaries(Ge.workingColorSpace),Ot=x.colorSpace===Cs?null:Ge.getPrimaries(x.colorSpace),ve=x.colorSpace===Cs||Ft===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let wt=y(x.image,!1,s.maxTextureSize);wt=At(x,wt);let zt=r.convert(x.format,x.colorSpace),Re=r.convert(x.type),ge=C(x.internalFormat,zt,Re,x.colorSpace,x.isVideoTexture);$t(ct,x);let Jt,jt=x.mipmaps,Me=x.isVideoTexture!==!0,Qe=ae.__version===void 0||_t===!0,X=mt.dataReady,bt=w(x,wt);if(x.isDepthTexture)ge=M(x.format===aa,x.type),Qe&&(Me?e.texStorage2D(i.TEXTURE_2D,1,ge,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,ge,wt.width,wt.height,0,zt,Re,null));else if(x.isDataTexture)if(jt.length>0){Me&&Qe&&e.texStorage2D(i.TEXTURE_2D,bt,ge,jt[0].width,jt[0].height);for(let ut=0,ft=jt.length;ut<ft;ut++)Jt=jt[ut],Me?X&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Jt.width,Jt.height,zt,Re,Jt.data):e.texImage2D(i.TEXTURE_2D,ut,ge,Jt.width,Jt.height,0,zt,Re,Jt.data);x.generateMipmaps=!1}else Me?(Qe&&e.texStorage2D(i.TEXTURE_2D,bt,ge,wt.width,wt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,zt,Re,wt.data)):e.texImage2D(i.TEXTURE_2D,0,ge,wt.width,wt.height,0,zt,Re,wt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Me&&Qe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,ge,jt[0].width,jt[0].height,wt.depth);for(let ut=0,ft=jt.length;ut<ft;ut++)if(Jt=jt[ut],x.format!==zi)if(zt!==null)if(Me){if(X)if(x.layerUpdates.size>0){let Dt=Id(Jt.width,Jt.height,x.format,x.type);for(let ue of x.layerUpdates){let Le=Jt.data.subarray(ue*Dt/Jt.data.BYTES_PER_ELEMENT,(ue+1)*Dt/Jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,ue,Jt.width,Jt.height,1,zt,Le,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Jt.width,Jt.height,wt.depth,zt,Jt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,ge,Jt.width,Jt.height,wt.depth,0,Jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Jt.width,Jt.height,wt.depth,zt,Re,Jt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,ge,Jt.width,Jt.height,wt.depth,0,zt,Re,Jt.data)}else{Me&&Qe&&e.texStorage2D(i.TEXTURE_2D,bt,ge,jt[0].width,jt[0].height);for(let ut=0,ft=jt.length;ut<ft;ut++)Jt=jt[ut],x.format!==zi?zt!==null?Me?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Jt.width,Jt.height,zt,Jt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,ge,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?X&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Jt.width,Jt.height,zt,Re,Jt.data):e.texImage2D(i.TEXTURE_2D,ut,ge,Jt.width,Jt.height,0,zt,Re,Jt.data)}else if(x.isDataArrayTexture)if(Me){if(Qe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,ge,wt.width,wt.height,wt.depth),X)if(x.layerUpdates.size>0){let ut=Id(wt.width,wt.height,x.format,x.type);for(let ft of x.layerUpdates){let Dt=wt.data.subarray(ft*ut/wt.data.BYTES_PER_ELEMENT,(ft+1)*ut/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,wt.width,wt.height,1,zt,Re,Dt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,zt,Re,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,wt.width,wt.height,wt.depth,0,zt,Re,wt.data);else if(x.isData3DTexture)Me?(Qe&&e.texStorage3D(i.TEXTURE_3D,bt,ge,wt.width,wt.height,wt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,zt,Re,wt.data)):e.texImage3D(i.TEXTURE_3D,0,ge,wt.width,wt.height,wt.depth,0,zt,Re,wt.data);else if(x.isFramebufferTexture){if(Qe)if(Me)e.texStorage2D(i.TEXTURE_2D,bt,ge,wt.width,wt.height);else{let ut=wt.width,ft=wt.height;for(let Dt=0;Dt<bt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,ge,ut,ft,0,zt,Re,null),ut>>=1,ft>>=1}}else if(jt.length>0){if(Me&&Qe){let ut=Yt(jt[0]);e.texStorage2D(i.TEXTURE_2D,bt,ge,ut.width,ut.height)}for(let ut=0,ft=jt.length;ut<ft;ut++)Jt=jt[ut],Me?X&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,zt,Re,Jt):e.texImage2D(i.TEXTURE_2D,ut,ge,zt,Re,Jt);x.generateMipmaps=!1}else if(Me){if(Qe){let ut=Yt(wt);e.texStorage2D(i.TEXTURE_2D,bt,ge,ut.width,ut.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Re,wt)}else e.texImage2D(i.TEXTURE_2D,0,ge,zt,Re,wt);g(x)&&p(ct),ae.__version=mt.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function ot(D,x,$){if(x.image.length!==6)return;let ct=Se(D,x),_t=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let mt=n.get(_t);if(_t.version!==mt.__version||ct===!0){e.activeTexture(i.TEXTURE0+$);let ae=Ge.getPrimaries(Ge.workingColorSpace),Ft=x.colorSpace===Cs?null:Ge.getPrimaries(x.colorSpace),Ot=x.colorSpace===Cs||ae===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ve=x.isCompressedTexture||x.image[0].isCompressedTexture,wt=x.image[0]&&x.image[0].isDataTexture,zt=[];for(let ft=0;ft<6;ft++)!ve&&!wt?zt[ft]=y(x.image[ft],!0,s.maxCubemapSize):zt[ft]=wt?x.image[ft].image:x.image[ft],zt[ft]=At(x,zt[ft]);let Re=zt[0],ge=r.convert(x.format,x.colorSpace),Jt=r.convert(x.type),jt=C(x.internalFormat,ge,Jt,x.colorSpace),Me=x.isVideoTexture!==!0,Qe=mt.__version===void 0||ct===!0,X=_t.dataReady,bt=w(x,Re);$t(i.TEXTURE_CUBE_MAP,x);let ut;if(ve){Me&&Qe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,Re.width,Re.height);for(let ft=0;ft<6;ft++){ut=zt[ft].mipmaps;for(let Dt=0;Dt<ut.length;Dt++){let ue=ut[Dt];x.format!==zi?ge!==null?Me?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,0,0,ue.width,ue.height,ge,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,jt,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,0,0,ue.width,ue.height,ge,Jt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,jt,ue.width,ue.height,0,ge,Jt,ue.data)}}}else{if(ut=x.mipmaps,Me&&Qe){ut.length>0&&bt++;let ft=Yt(zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(wt){Me?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,zt[ft].width,zt[ft].height,ge,Jt,zt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,jt,zt[ft].width,zt[ft].height,0,ge,Jt,zt[ft].data);for(let Dt=0;Dt<ut.length;Dt++){let Le=ut[Dt].image[ft].image;Me?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,0,0,Le.width,Le.height,ge,Jt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,jt,Le.width,Le.height,0,ge,Jt,Le.data)}}else{Me?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,ge,Jt,zt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,jt,ge,Jt,zt[ft]);for(let Dt=0;Dt<ut.length;Dt++){let ue=ut[Dt];Me?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,0,0,ge,Jt,ue.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,jt,ge,Jt,ue.image[ft])}}}g(x)&&p(i.TEXTURE_CUBE_MAP),mt.__version=_t.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function k(D,x,$,ct,_t,mt){let ae=r.convert($.format,$.colorSpace),Ft=r.convert($.type),Ot=C($.internalFormat,ae,Ft,$.colorSpace);if(!n.get(x).__hasExternalTextures){let wt=Math.max(1,x.width>>mt),zt=Math.max(1,x.height>>mt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,mt,Ot,wt,zt,x.depth,0,ae,Ft,null):e.texImage2D(_t,mt,Ot,wt,zt,0,ae,Ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,_t,n.get($).__webglTexture,0,Ut(x)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,_t,n.get($).__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(D,x,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),x.depthBuffer){let ct=x.depthTexture,_t=ct&&ct.isDepthTexture?ct.type:null,mt=M(x.stencilBuffer,_t),ae=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=Ut(x);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,mt,x.width,x.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,mt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,D)}else{let ct=x.textures;for(let _t=0;_t<ct.length;_t++){let mt=ct[_t],ae=r.convert(mt.format,mt.colorSpace),Ft=r.convert(mt.type),Ot=C(mt.internalFormat,ae,Ft,mt.colorSpace),ve=Ut(x);$&&ht(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Ot,x.width,x.height):ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(D,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),nt(x.depthTexture,0);let ct=n.get(x.depthTexture).__webglTexture,_t=Ut(x);if(x.depthTexture.format===ta)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(x.depthTexture.format===aa)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function me(D){let x=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!x.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Lt(x.__webglFramebuffer,D)}else if($){x.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ct]),x.__webglDepthbuffer[ct]=i.createRenderbuffer(),Vt(x.__webglDepthbuffer[ct],D,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),Vt(x.__webglDepthbuffer,D,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(D,x,$){let ct=n.get(D);x!==void 0&&k(ct.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&me(D)}function se(D){let x=D.texture,$=n.get(D),ct=n.get(x);D.addEventListener("dispose",N);let _t=D.textures,mt=D.isWebGLCubeRenderTarget===!0,ae=_t.length>1;if(ae||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=x.version,a.memory.textures++),mt){$.__webglFramebuffer=[];for(let Ft=0;Ft<6;Ft++)if(x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer[Ft]=[];for(let Ot=0;Ot<x.mipmaps.length;Ot++)$.__webglFramebuffer[Ft][Ot]=i.createFramebuffer()}else $.__webglFramebuffer[Ft]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ft=0;Ft<x.mipmaps.length;Ft++)$.__webglFramebuffer[Ft]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ae)for(let Ft=0,Ot=_t.length;Ft<Ot;Ft++){let ve=n.get(_t[Ft]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ht(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ft=0;Ft<_t.length;Ft++){let Ot=_t[Ft];$.__webglColorRenderbuffer[Ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ft]);let ve=r.convert(Ot.format,Ot.colorSpace),wt=r.convert(Ot.type),zt=C(Ot.internalFormat,ve,wt,Ot.colorSpace,D.isXRRenderTarget===!0),Re=Ut(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,zt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),$t(i.TEXTURE_CUBE_MAP,x);for(let Ft=0;Ft<6;Ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ot=0;Ot<x.mipmaps.length;Ot++)k($.__webglFramebuffer[Ft][Ot],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Ot);else k($.__webglFramebuffer[Ft],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0);g(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ae){for(let Ft=0,Ot=_t.length;Ft<Ot;Ft++){let ve=_t[Ft],wt=n.get(ve);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),$t(i.TEXTURE_2D,ve),k($.__webglFramebuffer,D,ve,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,0),g(ve)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ft=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ft=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ft,ct.__webglTexture),$t(Ft,x),x.mipmaps&&x.mipmaps.length>0)for(let Ot=0;Ot<x.mipmaps.length;Ot++)k($.__webglFramebuffer[Ot],D,x,i.COLOR_ATTACHMENT0,Ft,Ot);else k($.__webglFramebuffer,D,x,i.COLOR_ATTACHMENT0,Ft,0);g(x)&&p(Ft),e.unbindTexture()}D.depthBuffer&&me(D)}function vt(D){let x=D.textures;for(let $=0,ct=x.length;$<ct;$++){let _t=x[$];if(g(_t)){let mt=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ae=n.get(_t).__webglTexture;e.bindTexture(mt,ae),p(mt),e.unbindTexture()}}}let R=[],xt=[];function Et(D){if(D.samples>0){if(ht(D)===!1){let x=D.textures,$=D.width,ct=D.height,_t=i.COLOR_BUFFER_BIT,mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(D),Ft=x.length>1;if(Ft)for(let Ot=0;Ot<x.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Ot=0;Ot<x.length;Ot++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),Ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Ot]);let ve=n.get(x[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,$,ct,0,0,$,ct,_t,i.NEAREST),l===!0&&(R.length=0,xt.length=0,R.push(i.COLOR_ATTACHMENT0+Ot),D.depthBuffer&&D.resolveDepthBuffer===!1&&(R.push(mt),xt.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ft)for(let Ot=0;Ot<x.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,ae.__webglColorRenderbuffer[Ot]);let ve=n.get(x[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,ve,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let x=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ut(D){return Math.min(s.maxSamples,D.samples)}function ht(D){let x=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function le(D){let x=a.render.frame;u.get(D)!==x&&(u.set(D,x),D.update())}function At(D,x){let $=D.colorSpace,ct=D.format,_t=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Fs&&$!==Cs&&(Ge.getTransfer($)===Je?(ct!==zi||_t!==ps)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),x}function Yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=B,this.setTexture2D=nt,this.setTexture2DArray=lt,this.setTexture3D=et,this.setTextureCube=St,this.rebindTextures=xe,this.setupRenderTarget=se,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=k,this.useMultisampledRTT=ht}function Fy(i,t){function e(n,s=Cs){let r,a=Ge.getTransfer(s);if(n===ps)return i.UNSIGNED_BYTE;if(n===zu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ep)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qd)return i.BYTE;if(n===tp)return i.SHORT;if(n===Wa)return i.UNSIGNED_SHORT;if(n===Bu)return i.INT;if(n===hr)return i.UNSIGNED_INT;if(n===$i)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===np)return i.ALPHA;if(n===ip)return i.RGB;if(n===zi)return i.RGBA;if(n===sp)return i.LUMINANCE;if(n===rp)return i.LUMINANCE_ALPHA;if(n===ta)return i.DEPTH_COMPONENT;if(n===aa)return i.DEPTH_STENCIL;if(n===ku)return i.RED;if(n===Vu)return i.RED_INTEGER;if(n===ap)return i.RG;if(n===Gu)return i.RG_INTEGER;if(n===Wu)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===_l)if(a===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mh||n===Sh||n===Eh||n===bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===wh||n===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===wh)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ah)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Uh||n===Nh||n===Fh||n===Oh||n===Bh||n===zh||n===Hh||n===kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Vh||n===Gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===op||n===Wh||n===Xh||n===qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lu=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oy={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ni,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:By,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Ds{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,v=null,y=new cu,g=e.getContextAttributes(),p=null,C=null,M=[],w=[],W=new pt,N=null,O=new zn;O.layers.enable(1),O.viewport=new Xe;let Z=new zn;Z.layers.enable(2),Z.viewport=new Xe;let A=[O,Z],E=new lu;E.layers.enable(1),E.layers.enable(2);let B=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let k=M[ot];return k===void 0&&(k=new ka,M[ot]=k),k.getTargetRaySpace()},this.getControllerGrip=function(ot){let k=M[ot];return k===void 0&&(k=new ka,M[ot]=k),k.getGripSpace()},this.getHand=function(ot){let k=M[ot];return k===void 0&&(k=new ka,M[ot]=k),k.getHandSpace()};function j(ot){let k=w.indexOf(ot.inputSource);if(k===-1)return;let Vt=M[k];Vt!==void 0&&(Vt.update(ot.inputSource,ot.frame,c||a),Vt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function nt(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",lt);for(let ot=0;ot<M.length;ot++){let k=w[ot];k!==null&&(w[ot]=null,M[ot].disconnect(k))}B=null,st=null,y.reset(),t.setRenderTarget(p),m=null,d=null,f=null,s=null,C=null,Ae.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",lt),g.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(W),s.renderState.layers===void 0){let k={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Hn(m.framebufferWidth,m.framebufferHeight,{format:zi,type:ps,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let k=null,Vt=null,Lt=null;g.depth&&(Lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=g.stencil?aa:ta,Vt=g.stencil?ra:hr);let me={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(me),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new Hn(d.textureWidth,d.textureHeight,{format:zi,type:ps,depthTexture:new Ul(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function lt(ot){for(let k=0;k<ot.removed.length;k++){let Vt=ot.removed[k],Lt=w.indexOf(Vt);Lt>=0&&(w[Lt]=null,M[Lt].disconnect(Vt))}for(let k=0;k<ot.added.length;k++){let Vt=ot.added[k],Lt=w.indexOf(Vt);if(Lt===-1){for(let xe=0;xe<M.length;xe++)if(xe>=w.length){w.push(Vt),Lt=xe;break}else if(w[xe]===null){w[xe]=Vt,Lt=xe;break}if(Lt===-1)break}let me=M[Lt];me&&me.connect(Vt)}}let et=new F,St=new F;function at(ot,k,Vt){et.setFromMatrixPosition(k.matrixWorld),St.setFromMatrixPosition(Vt.matrixWorld);let Lt=et.distanceTo(St),me=k.projectionMatrix.elements,xe=Vt.projectionMatrix.elements,se=me[14]/(me[10]-1),vt=me[14]/(me[10]+1),R=(me[9]+1)/me[5],xt=(me[9]-1)/me[5],Et=(me[8]-1)/me[0],Ut=(xe[8]+1)/xe[0],ht=se*Et,le=se*Ut,At=Lt/(-Et+Ut),Yt=At*-Et;k.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Yt),ot.translateZ(At),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert();let D=se+At,x=vt+At,$=ht-Yt,ct=le+(Lt-Yt),_t=R*vt/x*D,mt=xt*vt/x*D;ot.projectionMatrix.makePerspective($,ct,_t,mt,D,x),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}function Xt(ot,k){k===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(k.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;y.texture!==null&&(ot.near=y.depthNear,ot.far=y.depthFar),E.near=Z.near=O.near=ot.near,E.far=Z.far=O.far=ot.far,(B!==E.near||st!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),B=E.near,st=E.far,O.near=B,O.far=st,Z.near=B,Z.far=st,O.updateProjectionMatrix(),Z.updateProjectionMatrix(),ot.updateProjectionMatrix());let k=ot.parent,Vt=E.cameras;Xt(E,k);for(let Lt=0;Lt<Vt.length;Lt++)Xt(Vt[Lt],k);Vt.length===2?at(E,O,Z):E.projectionMatrix.copy(O.projectionMatrix),Kt(ot,E,k)};function Kt(ot,k,Vt){Vt===null?ot.matrix.copy(k.matrixWorld):(ot.matrix.copy(Vt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(k.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(k.projectionMatrix),ot.projectionMatrixInverse.copy(k.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Tl*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ot){l=ot,d!==null&&(d.fixedFoveation=ot),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ot)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let $t=null;function Se(ot,k){if(u=k.getViewerPose(c||a),v=k,u!==null){let Vt=u.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Lt=!1;Vt.length!==E.cameras.length&&(E.cameras.length=0,Lt=!0);for(let xe=0;xe<Vt.length;xe++){let se=Vt[xe],vt=null;if(m!==null)vt=m.getViewport(se);else{let xt=f.getViewSubImage(d,se);vt=xt.viewport,xe===0&&(t.setRenderTargetTextures(C,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(C))}let R=A[xe];R===void 0&&(R=new zn,R.layers.enable(xe),R.viewport=new Xe,A[xe]=R),R.matrix.fromArray(se.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(se.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(vt.x,vt.y,vt.width,vt.height),xe===0&&(E.matrix.copy(R.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Lt===!0&&E.cameras.push(R)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")){let xe=f.getDepthInformation(Vt[0]);xe&&xe.isValid&&xe.texture&&y.init(t,xe,s.renderState)}}for(let Vt=0;Vt<M.length;Vt++){let Lt=w[Vt],me=M[Vt];Lt!==null&&me!==void 0&&me.update(Lt,k,c||a)}$t&&$t(ot,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),v=null}let Ae=new dp;Ae.setAnimationLoop(Se),this.setAnimationLoop=function(ot){$t=ot},this.dispose=function(){}}},ir=new Wn,Hy=new Ye;function ky(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,M,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,C,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=t.get(p),M=C.envMap,w=C.envMapRotation;M&&(g.envMap.value=M,ir.copy(w),ir.x*=-1,ir.y*=-1,ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(ir)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,C,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,M){let w=M.program;n.uniformBlockBinding(C,w)}function c(C,M){let w=s[C.id];w===void 0&&(v(C),w=u(C),s[C.id]=w,C.addEventListener("dispose",g));let W=M.program;n.updateUBOMapping(C,W);let N=t.render.frame;r[C.id]!==N&&(d(C),r[C.id]=N)}function u(C){let M=f();C.__bindingPointIndex=M;let w=i.createBuffer(),W=C.__size,N=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,W,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function f(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let M=s[C.id],w=C.uniforms,W=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let N=0,O=w.length;N<O;N++){let Z=Array.isArray(w[N])?w[N]:[w[N]];for(let A=0,E=Z.length;A<E;A++){let B=Z[A];if(m(B,N,A,W)===!0){let st=B.__offset,j=Array.isArray(B.value)?B.value:[B.value],nt=0;for(let lt=0;lt<j.length;lt++){let et=j[lt],St=y(et);typeof et=="number"||typeof et=="boolean"?(B.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,st+nt,B.__data)):et.isMatrix3?(B.__data[0]=et.elements[0],B.__data[1]=et.elements[1],B.__data[2]=et.elements[2],B.__data[3]=0,B.__data[4]=et.elements[3],B.__data[5]=et.elements[4],B.__data[6]=et.elements[5],B.__data[7]=0,B.__data[8]=et.elements[6],B.__data[9]=et.elements[7],B.__data[10]=et.elements[8],B.__data[11]=0):(et.toArray(B.__data,nt),nt+=St.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,st,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,M,w,W){let N=C.value,O=M+"_"+w;if(W[O]===void 0)return typeof N=="number"||typeof N=="boolean"?W[O]=N:W[O]=N.clone(),!0;{let Z=W[O];if(typeof N=="number"||typeof N=="boolean"){if(Z!==N)return W[O]=N,!0}else if(Z.equals(N)===!1)return Z.copy(N),!0}return!1}function v(C){let M=C.uniforms,w=0,W=16;for(let O=0,Z=M.length;O<Z;O++){let A=Array.isArray(M[O])?M[O]:[M[O]];for(let E=0,B=A.length;E<B;E++){let st=A[E],j=Array.isArray(st.value)?st.value:[st.value];for(let nt=0,lt=j.length;nt<lt;nt++){let et=j[nt],St=y(et),at=w%W;at!==0&&W-at<St.boundary&&(w+=W-at),st.__data=new Float32Array(St.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=w,w+=St.storage}}}let N=w%W;return N>0&&(w+=W-N),C.__size=w,C.__cache={},this}function y(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function g(C){let M=C.target;M.removeEventListener("dispose",g);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Nl=class{constructor(t={}){let{canvas:e=Jm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=Ps,this.toneMappingExposure=1;let M=this,w=!1,W=0,N=0,O=null,Z=-1,A=null,E=new Xe,B=new Xe,st=null,j=new pe(0),nt=0,lt=e.width,et=e.height,St=1,at=null,Xt=null,Kt=new Xe(0,0,lt,et),$t=new Xe(0,0,lt,et),Se=!1,Ae=new qa,ot=!1,k=!1,Vt=new Ye,Lt=new F,me=new Xe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function vt(){return O===null?St:1}let R=n;function xt(b,Y){return e.getContext(b,Y)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r166"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),R===null){let Y="webgl2";if(R=xt(Y,b),R===null)throw xt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Et,Ut,ht,le,At,Yt,D,x,$,ct,_t,mt,ae,Ft,Ot,ve,wt,zt,Re,ge,Jt,jt,Me,Qe;function X(){Et=new av(R),Et.init(),jt=new Fy(R,Et),Ut=new tv(R,Et,t,jt),ht=new Dy(R),le=new cv(R),At=new My,Yt=new Ny(R,Et,ht,At,Ut,jt,le),D=new nv(M),x=new rv(M),$=new gg(R),Me=new j_(R,$),ct=new ov(R,$,le,Me),_t=new uv(R,ct,$,le),Re=new hv(R,Ut,Yt),ve=new ev(At),mt=new xy(M,D,x,Et,Ut,Me,ve),ae=new ky(M,At),Ft=new Ey,Ot=new Cy(Et),zt=new K_(M,D,x,ht,_t,d,l),wt=new Ly(M,_t,Ut),Qe=new Vy(R,le,Ut,ht),ge=new Q_(R,Et,le),Jt=new lv(R,Et,le),le.programs=mt.programs,M.capabilities=Ut,M.extensions=Et,M.properties=At,M.renderLists=Ft,M.shadowMap=wt,M.state=ht,M.info=le}X();let bt=new hu(M,R);this.xr=bt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=Et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(b){b!==void 0&&(St=b,this.setSize(lt,et,!1))},this.getSize=function(b){return b.set(lt,et)},this.setSize=function(b,Y,Q=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}lt=b,et=Y,e.width=Math.floor(b*St),e.height=Math.floor(Y*St),Q===!0&&(e.style.width=b+"px",e.style.height=Y+"px"),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(lt*St,et*St).floor()},this.setDrawingBufferSize=function(b,Y,Q){lt=b,et=Y,St=Q,e.width=Math.floor(b*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,b,Y)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(Kt)},this.setViewport=function(b,Y,Q,tt){b.isVector4?Kt.set(b.x,b.y,b.z,b.w):Kt.set(b,Y,Q,tt),ht.viewport(E.copy(Kt).multiplyScalar(St).round())},this.getScissor=function(b){return b.copy($t)},this.setScissor=function(b,Y,Q,tt){b.isVector4?$t.set(b.x,b.y,b.z,b.w):$t.set(b,Y,Q,tt),ht.scissor(B.copy($t).multiplyScalar(St).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(b){ht.setScissorTest(Se=b)},this.setOpaqueSort=function(b){at=b},this.setTransparentSort=function(b){Xt=b},this.getClearColor=function(b){return b.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(b=!0,Y=!0,Q=!0){let tt=0;if(b){let J=!1;if(O!==null){let It=O.texture.format;J=It===Wu||It===Gu||It===Vu}if(J){let It=O.texture.type,Gt=It===ps||It===hr||It===Wa||It===ra||It===zu||It===Hu,Rt=zt.getClearColor(),Nt=zt.getClearAlpha(),oe=Rt.r,Qt=Rt.g,te=Rt.b;Gt?(m[0]=oe,m[1]=Qt,m[2]=te,m[3]=Nt,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=oe,v[1]=Qt,v[2]=te,v[3]=Nt,R.clearBufferiv(R.COLOR,0,v))}else tt|=R.COLOR_BUFFER_BIT}Y&&(tt|=R.DEPTH_BUFFER_BIT),Q&&(tt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Ft.dispose(),Ot.dispose(),At.dispose(),D.dispose(),x.dispose(),_t.dispose(),Me.dispose(),Qe.dispose(),mt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Fn),bt.removeEventListener("sessionend",ki),_i.stop()};function ut(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=le.autoReset,Y=wt.enabled,Q=wt.autoUpdate,tt=wt.needsUpdate,J=wt.type;X(),le.autoReset=b,wt.enabled=Y,wt.autoUpdate=Q,wt.needsUpdate=tt,wt.type=J}function Dt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ue(b){let Y=b.target;Y.removeEventListener("dispose",ue),Le(Y)}function Le(b){sn(b),At.remove(b)}function sn(b){let Y=At.get(b).programs;Y!==void 0&&(Y.forEach(function(Q){mt.releaseProgram(Q)}),b.isShaderMaterial&&mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,Q,tt,J,It){Y===null&&(Y=xe);let Gt=J.isMesh&&J.matrixWorld.determinant()<0,Rt=vs(b,Y,Q,tt,J);ht.setMaterial(tt,Gt);let Nt=Q.index,oe=1;if(tt.wireframe===!0){if(Nt=ct.getWireframeAttribute(Q),Nt===void 0)return;oe=2}let Qt=Q.drawRange,te=Q.attributes.position,ye=Qt.start*oe,ne=(Qt.start+Qt.count)*oe;It!==null&&(ye=Math.max(ye,It.start*oe),ne=Math.min(ne,(It.start+It.count)*oe)),Nt!==null?(ye=Math.max(ye,0),ne=Math.min(ne,Nt.count)):te!=null&&(ye=Math.max(ye,0),ne=Math.min(ne,te.count));let tn=ne-ye;if(tn<0||tn===1/0)return;Me.setup(J,tt,Rt,Q,Nt);let Rn,Ue=ge;if(Nt!==null&&(Rn=$.get(Nt),Ue=Jt,Ue.setIndex(Rn)),J.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*vt()),Ue.setMode(R.LINES)):Ue.setMode(R.TRIANGLES);else if(J.isLine){let ie=tt.linewidth;ie===void 0&&(ie=1),ht.setLineWidth(ie*vt()),J.isLineSegments?Ue.setMode(R.LINES):J.isLineLoop?Ue.setMode(R.LINE_LOOP):Ue.setMode(R.LINE_STRIP)}else J.isPoints?Ue.setMode(R.POINTS):J.isSprite&&Ue.setMode(R.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ue.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))Ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ie=J._multiDrawStarts,vn=J._multiDrawCounts,Fe=J._multiDrawCount,Cn=Nt?$.get(Nt).bytesPerElement:1,vi=At.get(tt).currentProgram.getUniforms();for(let Pn=0;Pn<Fe;Pn++)vi.setValue(R,"_gl_DrawID",Pn),Ue.render(ie[Pn]/Cn,vn[Pn])}else if(J.isInstancedMesh)Ue.renderInstances(ye,tn,J.count);else if(Q.isInstancedBufferGeometry){let ie=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,vn=Math.min(Q.instanceCount,ie);Ue.renderInstances(ye,tn,vn)}else Ue.render(ye,tn)};function bn(b,Y,Q){b.transparent===!0&&b.side===fn&&b.forceSinglePass===!1?(b.side=Un,b.needsUpdate=!0,Ri(b,Y,Q),b.side=Ls,b.needsUpdate=!0,Ri(b,Y,Q),b.side=fn):Ri(b,Y,Q)}this.compile=function(b,Y,Q=null){Q===null&&(Q=b),g=Ot.get(Q),g.init(Y),C.push(g),Q.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),b!==Q&&b.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();let tt=new Set;return b.traverse(function(J){let It=J.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Rt=It[Gt];bn(Rt,Q,J),tt.add(Rt)}else bn(It,Q,J),tt.add(It)}),C.pop(),g=null,tt},this.compileAsync=function(b,Y,Q=null){let tt=this.compile(b,Y,Q);return new Promise(J=>{function It(){if(tt.forEach(function(Gt){At.get(Gt).currentProgram.isReady()&&tt.delete(Gt)}),tt.size===0){J(b);return}setTimeout(It,10)}Et.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ze=null;function Ai(b){ze&&ze(b)}function Fn(){_i.stop()}function ki(){_i.start()}let _i=new dp;_i.setAnimationLoop(Ai),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(b){ze=b,bt.setAnimationLoop(b),b===null?_i.stop():_i.start()},bt.addEventListener("sessionstart",Fn),bt.addEventListener("sessionend",ki),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(Y),Y=bt.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,Y,O),g=Ot.get(b,C.length),g.init(Y),C.push(g),Vt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ae.setFromProjectionMatrix(Vt),k=this.localClippingEnabled,ot=ve.init(this.clippingPlanes,k),y=Ft.get(b,p.length),y.init(),p.push(y),bt.enabled===!0&&bt.isPresenting===!0){let It=M.xr.getDepthSensingMesh();It!==null&&Qi(It,Y,-1/0,M.sortObjects)}Qi(b,Y,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(at,Xt),se=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,se&&zt.addToRenderList(y,b),this.info.render.frame++,ot===!0&&ve.beginShadows();let Q=g.state.shadowsArray;wt.render(Q,b,Y),ot===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=y.opaque,J=y.transmissive;if(g.setupLights(),Y.isArrayCamera){let It=Y.cameras;if(J.length>0)for(let Gt=0,Rt=It.length;Gt<Rt;Gt++){let Nt=It[Gt];zs(tt,J,b,Nt)}se&&zt.render(b);for(let Gt=0,Rt=It.length;Gt<Rt;Gt++){let Nt=It[Gt];ga(y,b,Nt,Nt.viewport)}}else J.length>0&&zs(tt,J,b,Y),se&&zt.render(b),ga(y,b,Y);O!==null&&(Yt.updateMultisampleRenderTarget(O),Yt.updateRenderTargetMipmap(O)),b.isScene===!0&&b.onAfterRender(M,b,Y),Me.resetDefaultState(),Z=-1,A=null,C.pop(),C.length>0?(g=C[C.length-1],ot===!0&&ve.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Qi(b,Y,Q,tt){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ae.intersectsSprite(b)){tt&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Vt);let Gt=_t.update(b),Rt=b.material;Rt.visible&&y.push(b,Gt,Rt,Q,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ae.intersectsObject(b))){let Gt=_t.update(b),Rt=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),me.copy(Gt.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4(Vt)),Array.isArray(Rt)){let Nt=Gt.groups;for(let oe=0,Qt=Nt.length;oe<Qt;oe++){let te=Nt[oe],ye=Rt[te.materialIndex];ye&&ye.visible&&y.push(b,Gt,ye,Q,me.z,te)}}else Rt.visible&&y.push(b,Gt,Rt,Q,me.z,null)}}let It=b.children;for(let Gt=0,Rt=It.length;Gt<Rt;Gt++)Qi(It[Gt],Y,Q,tt)}function ga(b,Y,Q,tt){let J=b.opaque,It=b.transmissive,Gt=b.transparent;g.setupLightsView(Q),ot===!0&&ve.setGlobalState(M.clippingPlanes,Q),tt&&ht.viewport(E.copy(tt)),J.length>0&&Hs(J,Y,Q),It.length>0&&Hs(It,Y,Q),Gt.length>0&&Hs(Gt,Y,Q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function zs(b,Y,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[tt.id]===void 0&&(g.state.transmissionRenderTarget[tt.id]=new Hn(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?mi:ps,minFilter:lr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let It=g.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||E;It.setSize(Gt.z,Gt.w);let Rt=M.getRenderTarget();M.setRenderTarget(It),M.getClearColor(j),nt=M.getClearAlpha(),nt<1&&M.setClearColor(16777215,.5),se?zt.render(Q):M.clear();let Nt=M.toneMapping;M.toneMapping=Ps;let oe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),g.setupLightsView(tt),ot===!0&&ve.setGlobalState(M.clippingPlanes,tt),Hs(b,Q,tt),Yt.updateMultisampleRenderTarget(It),Yt.updateRenderTargetMipmap(It),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let te=0,ye=Y.length;te<ye;te++){let ne=Y[te],tn=ne.object,Rn=ne.geometry,Ue=ne.material,ie=ne.group;if(Ue.side===fn&&tn.layers.test(tt.layers)){let vn=Ue.side;Ue.side=Un,Ue.needsUpdate=!0,ks(tn,Q,tt,Rn,Ue,ie),Ue.side=vn,Ue.needsUpdate=!0,Qt=!0}}Qt===!0&&(Yt.updateMultisampleRenderTarget(It),Yt.updateRenderTargetMipmap(It))}M.setRenderTarget(Rt),M.setClearColor(j,nt),oe!==void 0&&(tt.viewport=oe),M.toneMapping=Nt}function Hs(b,Y,Q){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,It=b.length;J<It;J++){let Gt=b[J],Rt=Gt.object,Nt=Gt.geometry,oe=tt===null?Gt.material:tt,Qt=Gt.group;Rt.layers.test(Q.layers)&&ks(Rt,Y,Q,Nt,oe,Qt)}}function ks(b,Y,Q,tt,J,It){b.onBeforeRender(M,Y,Q,tt,J,It),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.transparent===!0&&J.side===fn&&J.forceSinglePass===!1?(J.side=Un,J.needsUpdate=!0,M.renderBufferDirect(Q,Y,tt,J,b,It),J.side=Ls,J.needsUpdate=!0,M.renderBufferDirect(Q,Y,tt,J,b,It),J.side=fn):M.renderBufferDirect(Q,Y,tt,J,b,It),b.onAfterRender(M,Y,Q,tt,J,It)}function Ri(b,Y,Q){Y.isScene!==!0&&(Y=xe);let tt=At.get(b),J=g.state.lights,It=g.state.shadowsArray,Gt=J.state.version,Rt=mt.getParameters(b,J.state,It,Y,Q),Nt=mt.getProgramCacheKey(Rt),oe=tt.programs;tt.environment=b.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(b.isMeshStandardMaterial?x:D).get(b.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&b.envMap===null?Y.environmentRotation:b.envMapRotation,oe===void 0&&(b.addEventListener("dispose",ue),oe=new Map,tt.programs=oe);let Qt=oe.get(Nt);if(Qt!==void 0){if(tt.currentProgram===Qt&&tt.lightsStateVersion===Gt)return Vs(b,Rt),Qt}else Rt.uniforms=mt.getUniforms(b),b.onBeforeCompile(Rt,M),Qt=mt.acquireProgram(Rt,Nt),oe.set(Nt,Qt),tt.uniforms=Rt.uniforms;let te=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(te.clippingPlanes=ve.uniform),Vs(b,Rt),tt.needsLights=ho(b),tt.lightsStateVersion=Gt,tt.needsLights&&(te.ambientLightColor.value=J.state.ambient,te.lightProbe.value=J.state.probe,te.directionalLights.value=J.state.directional,te.directionalLightShadows.value=J.state.directionalShadow,te.spotLights.value=J.state.spot,te.spotLightShadows.value=J.state.spotShadow,te.rectAreaLights.value=J.state.rectArea,te.ltc_1.value=J.state.rectAreaLTC1,te.ltc_2.value=J.state.rectAreaLTC2,te.pointLights.value=J.state.point,te.pointLightShadows.value=J.state.pointShadow,te.hemisphereLights.value=J.state.hemi,te.directionalShadowMap.value=J.state.directionalShadowMap,te.directionalShadowMatrix.value=J.state.directionalShadowMatrix,te.spotShadowMap.value=J.state.spotShadowMap,te.spotLightMatrix.value=J.state.spotLightMatrix,te.spotLightMap.value=J.state.spotLightMap,te.pointShadowMap.value=J.state.pointShadowMap,te.pointShadowMatrix.value=J.state.pointShadowMatrix),tt.currentProgram=Qt,tt.uniformsList=null,Qt}function _r(b){if(b.uniformsList===null){let Y=b.currentProgram.getUniforms();b.uniformsList=na.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function Vs(b,Y){let Q=At.get(b);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function vs(b,Y,Q,tt,J){Y.isScene!==!0&&(Y=xe),Yt.resetTextureUnits();let It=Y.fog,Gt=tt.isMeshStandardMaterial?Y.environment:null,Rt=O===null?M.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Fs,Nt=(tt.isMeshStandardMaterial?x:D).get(tt.envMap||Gt),oe=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),te=!!Q.morphAttributes.position,ye=!!Q.morphAttributes.normal,ne=!!Q.morphAttributes.color,tn=Ps;tt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(tn=M.toneMapping);let Rn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ue=Rn!==void 0?Rn.length:0,ie=At.get(tt),vn=g.state.lights;if(ot===!0&&(k===!0||b!==A)){let yn=b===A&&tt.id===Z;ve.setState(tt,b,yn)}let Fe=!1;tt.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==vn.state.version||ie.outputColorSpace!==Rt||J.isBatchedMesh&&ie.batching===!1||!J.isBatchedMesh&&ie.batching===!0||J.isBatchedMesh&&ie.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ie.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ie.instancing===!1||!J.isInstancedMesh&&ie.instancing===!0||J.isSkinnedMesh&&ie.skinning===!1||!J.isSkinnedMesh&&ie.skinning===!0||J.isInstancedMesh&&ie.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ie.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ie.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ie.instancingMorph===!1&&J.morphTexture!==null||ie.envMap!==Nt||tt.fog===!0&&ie.fog!==It||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==ve.numPlanes||ie.numIntersection!==ve.numIntersection)||ie.vertexAlphas!==oe||ie.vertexTangents!==Qt||ie.morphTargets!==te||ie.morphNormals!==ye||ie.morphColors!==ne||ie.toneMapping!==tn||ie.morphTargetsCount!==Ue)&&(Fe=!0):(Fe=!0,ie.__version=tt.version);let Cn=ie.currentProgram;Fe===!0&&(Cn=Ri(tt,Y,J));let vi=!1,Pn=!1,ys=!1,en=Cn.getUniforms(),Vi=ie.uniforms;if(ht.useProgram(Cn.program)&&(vi=!0,Pn=!0,ys=!0),tt.id!==Z&&(Z=tt.id,Pn=!0),vi||A!==b){en.setValue(R,"projectionMatrix",b.projectionMatrix),en.setValue(R,"viewMatrix",b.matrixWorldInverse);let yn=en.map.cameraPosition;yn!==void 0&&yn.setValue(R,Lt.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&en.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&en.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),A!==b&&(A=b,Pn=!0,ys=!0)}if(J.isSkinnedMesh){en.setOptional(R,J,"bindMatrix"),en.setOptional(R,J,"bindMatrixInverse");let yn=J.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),en.setValue(R,"boneTexture",yn.boneTexture,Yt))}J.isBatchedMesh&&(en.setOptional(R,J,"batchingTexture"),en.setValue(R,"batchingTexture",J._matricesTexture,Yt),en.setOptional(R,J,"batchingIdTexture"),en.setValue(R,"batchingIdTexture",J._indirectTexture,Yt),en.setOptional(R,J,"batchingColorTexture"),J._colorsTexture!==null&&en.setValue(R,"batchingColorTexture",J._colorsTexture,Yt));let vr=Q.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&Re.update(J,Q,Cn),(Pn||ie.receiveShadow!==J.receiveShadow)&&(ie.receiveShadow=J.receiveShadow,en.setValue(R,"receiveShadow",J.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Vi.envMap.value=Nt,Vi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Y.environment!==null&&(Vi.envMapIntensity.value=Y.environmentIntensity),Pn&&(en.setValue(R,"toneMappingExposure",M.toneMappingExposure),ie.needsLights&&tf(Vi,ys),It&&tt.fog===!0&&ae.refreshFogUniforms(Vi,It),ae.refreshMaterialUniforms(Vi,tt,St,et,g.state.transmissionRenderTarget[b.id]),na.upload(R,_r(ie),Vi,Yt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(na.upload(R,_r(ie),Vi,Yt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&en.setValue(R,"center",J.center),en.setValue(R,"modelViewMatrix",J.modelViewMatrix),en.setValue(R,"normalMatrix",J.normalMatrix),en.setValue(R,"modelMatrix",J.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let yn=tt.uniformsGroups;for(let _a=0,lc=yn.length;_a<lc;_a++){let Ci=yn[_a];Qe.update(Ci,Cn),Qe.bind(Ci,Cn)}}return Cn}function tf(b,Y){b.ambientLightColor.needsUpdate=Y,b.lightProbe.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function ho(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,Y,Q){At.get(b.texture).__webglTexture=Y,At.get(b.depthTexture).__webglTexture=Q;let tt=At.get(b);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Y){let Q=At.get(b);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,Q=0){O=b,W=Y,N=Q;let tt=!0,J=null,It=!1,Gt=!1;if(b){let Nt=At.get(b);Nt.__useDefaultFramebuffer!==void 0?(ht.bindFramebuffer(R.FRAMEBUFFER,null),tt=!1):Nt.__webglFramebuffer===void 0?Yt.setupRenderTarget(b):Nt.__hasExternalTextures&&Yt.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);let oe=b.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Gt=!0);let Qt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Qt[Y])?J=Qt[Y][Q]:J=Qt[Y],It=!0):b.samples>0&&Yt.useMultisampledRTT(b)===!1?J=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[Q]:J=Qt,E.copy(b.viewport),B.copy(b.scissor),st=b.scissorTest}else E.copy(Kt).multiplyScalar(St).floor(),B.copy($t).multiplyScalar(St).floor(),st=Se;if(ht.bindFramebuffer(R.FRAMEBUFFER,J)&&tt&&ht.drawBuffers(b,J),ht.viewport(E),ht.scissor(B),ht.setScissorTest(st),It){let Nt=At.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,Q)}else if(Gt){let Nt=At.get(b.texture),oe=Y||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Nt.__webglTexture,Q||0,oe)}Z=-1},this.readRenderTargetPixels=function(b,Y,Q,tt,J,It,Gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Gt!==void 0&&(Rt=Rt[Gt]),Rt){ht.bindFramebuffer(R.FRAMEBUFFER,Rt);try{let Nt=b.texture,oe=Nt.format,Qt=Nt.type;if(!Ut.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-tt&&Q>=0&&Q<=b.height-J&&R.readPixels(Y,Q,tt,J,jt.convert(oe),jt.convert(Qt),It)}finally{let Nt=O!==null?At.get(O).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,Y,Q,tt,J,It,Gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Gt!==void 0&&(Rt=Rt[Gt]),Rt){ht.bindFramebuffer(R.FRAMEBUFFER,Rt);try{let Nt=b.texture,oe=Nt.format,Qt=Nt.type;if(!Ut.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=b.width-tt&&Q>=0&&Q<=b.height-J){let te=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.bufferData(R.PIXEL_PACK_BUFFER,It.byteLength,R.STREAM_READ),R.readPixels(Y,Q,tt,J,jt.convert(oe),jt.convert(Qt),0),R.flush();let ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);await Km(R,ye,4);try{R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,It)}finally{R.deleteBuffer(te),R.deleteSync(ye)}return It}}finally{let Nt=O!==null?At.get(O).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(b,Y=null,Q=0){b.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1]);let tt=Math.pow(2,-Q),J=Math.floor(b.image.width*tt),It=Math.floor(b.image.height*tt),Gt=Y!==null?Y.x:0,Rt=Y!==null?Y.y:0;Yt.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,Gt,Rt,J,It),ht.unbindTexture()},this.copyTextureToTexture=function(b,Y,Q=null,tt=null,J=0){b.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,b=arguments[1],Y=arguments[2],J=arguments[3]||0,Q=null);let It,Gt,Rt,Nt,oe,Qt;Q!==null?(It=Q.max.x-Q.min.x,Gt=Q.max.y-Q.min.y,Rt=Q.min.x,Nt=Q.min.y):(It=b.image.width,Gt=b.image.height,Rt=0,Nt=0),tt!==null?(oe=tt.x,Qt=tt.y):(oe=0,Qt=0);let te=jt.convert(Y.format),ye=jt.convert(Y.type);Yt.setTexture2D(Y,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let ne=R.getParameter(R.UNPACK_ROW_LENGTH),tn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Rn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ue=R.getParameter(R.UNPACK_SKIP_ROWS),ie=R.getParameter(R.UNPACK_SKIP_IMAGES),vn=b.isCompressedTexture?b.mipmaps[J]:b.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,vn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Rt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Nt),b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,J,oe,Qt,It,Gt,te,ye,vn.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,J,oe,Qt,vn.width,vn.height,te,vn.data):R.texSubImage2D(R.TEXTURE_2D,J,oe,Qt,It,Gt,te,ye,vn),R.pixelStorei(R.UNPACK_ROW_LENGTH,ne),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,tn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Rn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ue),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ie),J===0&&Y.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(b,Y,Q=null,tt=null,J=0){b.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,b=arguments[2],Y=arguments[3],J=arguments[4]||0);let It,Gt,Rt,Nt,oe,Qt,te,ye,ne,tn=b.isCompressedTexture?b.mipmaps[J]:b.image;Q!==null?(It=Q.max.x-Q.min.x,Gt=Q.max.y-Q.min.y,Rt=Q.max.z-Q.min.z,Nt=Q.min.x,oe=Q.min.y,Qt=Q.min.z):(It=tn.width,Gt=tn.height,Rt=tn.depth,Nt=0,oe=0,Qt=0),tt!==null?(te=tt.x,ye=tt.y,ne=tt.z):(te=0,ye=0,ne=0);let Rn=jt.convert(Y.format),Ue=jt.convert(Y.type),ie;if(Y.isData3DTexture)Yt.setTexture3D(Y,0),ie=R.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)Yt.setTexture2DArray(Y,0),ie=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let vn=R.getParameter(R.UNPACK_ROW_LENGTH),Fe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Cn=R.getParameter(R.UNPACK_SKIP_PIXELS),vi=R.getParameter(R.UNPACK_SKIP_ROWS),Pn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,tn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,tn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Nt),R.pixelStorei(R.UNPACK_SKIP_ROWS,oe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qt),b.isDataTexture||b.isData3DTexture?R.texSubImage3D(ie,J,te,ye,ne,It,Gt,Rt,Rn,Ue,tn.data):Y.isCompressedArrayTexture?R.compressedTexSubImage3D(ie,J,te,ye,ne,It,Gt,Rt,Rn,tn.data):R.texSubImage3D(ie,J,te,ye,ne,It,Gt,Rt,Rn,Ue,tn),R.pixelStorei(R.UNPACK_ROW_LENGTH,vn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Cn),R.pixelStorei(R.UNPACK_SKIP_ROWS,vi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Pn),J===0&&Y.generateMipmaps&&R.generateMipmap(ie),ht.unbindTexture()},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&Yt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Yt.setTextureCube(b,0):b.isData3DTexture?Yt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Yt.setTexture2DArray(b,0):Yt.setTexture2D(b,0),ht.unbindTexture()},this.resetState=function(){W=0,N=0,O=null,ht.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Xu?"display-p3":"srgb",e.unpackColorSpace=Ge.workingColorSpace===jl?"display-p3":"srgb"}};var Ya=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},uu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return qu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$n=new F,Fl=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pi=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,Da=new F,Yr=new F,Zr=new F,$r=new pt,Ua=new pt,vp=new Ye,nl=new F,Na=new F,il=new F,Ld=new pt,lh=new pt,Dd=new pt,Ei=class extends gn{constructor(t=new pi){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uu(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Fl(n,3,0,!1)),qr.setAttribute("uv",new Fl(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sl(nl.set(-.5,-.5,0),Zr,a,Yr,s,r),sl(Na.set(.5,-.5,0),Zr,a,Yr,s,r),sl(il.set(.5,.5,0),Zr,a,Yr,s,r),Ld.set(0,0),lh.set(1,0),Dd.set(1,1);let o=t.ray.intersectTriangle(nl,Na,il,!1,Da);if(o===null&&(sl(Na.set(-.5,.5,0),Zr,a,Yr,s,r),lh.set(0,1),o=t.ray.intersectTriangle(nl,il,Na,!1,Da),o===null))return;let l=t.ray.origin.distanceTo(Da);l<t.near||l>t.far||e.push({distance:l,point:Da.clone(),uv:cr.getInterpolation(Da,nl,Na,il,Ld,lh,Dd,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function sl(i,t,e,n,s,r){$r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*$r.x-s*$r.y,Ua.y=s*$r.x+r*$r.y):Ua.copy($r),i.copy(t),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(vp)}var fu=class extends ni{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ti,u=ti,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class extends ei{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new Ye,Ud=new Ye,rl=[],Nd=new ms,Gy=new Ye,Fa=new ln,Oa=new gs,Za=class extends ln{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),Nd.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),Oa.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Ud.multiplyMatrices(n,Jr),Fa.matrixWorld=Ud,Fa.raycast(t,rl);for(let a=0,o=rl.length;a<o;a++){let l=rl[a];l.instanceId=r,l.object=this,e.push(l)}rl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fu(new Float32Array(s*this.count),s,this.count,ku,$i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $a=class extends Ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new F,zl=new F,Fd=new Ye,Ba=new Xa,al=new gs,ch=new F,Od=new F,du=class extends gn{constructor(t=new We,e=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(zl);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Fd.copy(s).invert(),Ba.copy(t.ray).applyMatrix4(Fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=m,g=v-1;y<g;y+=c){let p=u.getX(y),C=u.getX(y+1),M=ol(this,t,Ba,l,p,C);M&&e.push(M)}if(this.isLineLoop){let y=u.getX(v-1),g=u.getX(m),p=ol(this,t,Ba,l,y,g);p&&e.push(p)}}else{let m=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let y=m,g=v-1;y<g;y+=c){let p=ol(this,t,Ba,l,y,y+1);p&&e.push(p)}if(this.isLineLoop){let y=ol(this,t,Ba,l,v-1,m);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ol(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Bl.fromBufferAttribute(a,s),zl.fromBufferAttribute(a,r),e.distanceSqToSegment(Bl,zl,ch,Od)>n)return;ch.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ch);if(!(l<t.near||l>t.far))return{distance:l,point:Od.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,object:i}}var Bd=new F,zd=new F,Hl=class extends du{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bd.distanceTo(zd);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pu=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new Ye,mu=new Xa,ll=new gs,cl=new F,ur=class extends gn{constructor(t=new We,e=new pu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;Hd.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Hd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=d,y=m;v<y;v++){let g=c.getX(v);cl.fromBufferAttribute(f,g),kd(cl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,y=m;v<y;v++)cl.fromBufferAttribute(f,v),kd(cl,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,t,e,n,s,r,a){let o=mu.distanceSqToPoint(i);if(o<e){let l=new F;mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Ja=class extends ni{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],a=[],o=new F,l=new Ye;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Dn(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Dn(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ka=class extends bi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gu=class extends Ka{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var hl=new F,hh=new Zu,uh=new Zu,fh=new Zu,Xn=class extends bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(hl.subVectors(s[0],s[1]).add(s[0]),c=hl);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=hl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),hh.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,y,g),uh.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,y,g),fh.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,y,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),uh.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),fh.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(hh.calc(l),uh.calc(l),fh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wy(i,t){let e=1-i;return e*e*t}function Xy(i,t){return 2*(1-i)*i*t}function qy(i,t){return i*i*t}function Va(i,t,e,n){return Wy(i,t)+Xy(i,e)+qy(i,n)}function Yy(i,t){let e=1-i;return e*e*e*t}function Zy(i,t){let e=1-i;return 3*e*e*i*t}function $y(i,t){return 3*(1-i)*i*i*t}function Jy(i,t){return i*i*i*t}function Ga(i,t,e,n,s){return Yy(i,t)+Zy(i,e)+$y(i,n)+Jy(i,s)}var kl=class extends bi{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ga(t,s.x,r.x,a.x,o.x),Ga(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends bi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ga(t,s.x,r.x,a.x,o.x),Ga(t,s.y,r.y,a.y,o.y),Ga(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends bi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_s=class extends bi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends bi{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends bi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Va(t,s.x,r.x,a.x),Va(t,s.y,r.y,a.y),Va(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Vd(o,l.x,c.x,u.x,f.x),Vd(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:Xn,CubicBezierCurve:kl,CubicBezierCurve3:ja,EllipseCurve:Ka,LineCurve:Vl,LineCurve3:_s,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:Wl,SplineCurve:fr}),_u=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xl[s.type]().fromJSON(s))}return this}},Us=class extends _u{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vl(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Gl(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new kl(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ka(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dr=class i extends We{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Dn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new F,d=new pt,m=new F,v=new F,y=new F,g=0,p=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:g=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,m.x=p*1,m.y=-g,m.z=p*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(v)}for(let C=0;C<=e;C++){let M=n+C*u*s,w=Math.sin(M),W=Math.cos(M);for(let N=0;N<=t.length-1;N++){f.x=t[N].x*w,f.y=t[N].y,f.z=t[N].x*W,a.push(f.x,f.y,f.z),d.x=C/e,d.y=N/(t.length-1),o.push(d.x,d.y);let O=l[3*N+0]*w,Z=l[3*N+1],A=l[3*N+0]*W;c.push(O,Z,A)}}for(let C=0;C<e;C++)for(let M=0;M<t.length-1;M++){let w=M+C*t.length,W=w,N=w+t.length,O=w+t.length+1,Z=w+1;r.push(W,N,Z),r.push(O,Z,N)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ql=class i extends dr{constructor(t=1,e=1,n=4,s=8){let r=new Us;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ns=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,u=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},An=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],v=0,y=[],g=n/2,p=0;C(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(m,2));function C(){let w=new F,W=new F,N=0,O=(e-t)/n;for(let Z=0;Z<=r;Z++){let A=[],E=Z/r,B=E*(e-t)+t;for(let st=0;st<=s;st++){let j=st/s,nt=j*l+o,lt=Math.sin(nt),et=Math.cos(nt);W.x=B*lt,W.y=-E*n+g,W.z=B*et,f.push(W.x,W.y,W.z),w.set(lt,O,et).normalize(),d.push(w.x,w.y,w.z),m.push(j,1-E),A.push(v++)}y.push(A)}for(let Z=0;Z<s;Z++)for(let A=0;A<r;A++){let E=y[A][Z],B=y[A+1][Z],st=y[A+1][Z+1],j=y[A][Z+1];u.push(E,B,j),u.push(B,st,j),N+=6}c.addGroup(p,N,0),p+=N}function M(w){let W=v,N=new pt,O=new F,Z=0,A=w===!0?t:e,E=w===!0?1:-1;for(let st=1;st<=s;st++)f.push(0,g*E,0),d.push(0,E,0),m.push(.5,.5),v++;let B=v;for(let st=0;st<=s;st++){let nt=st/s*l+o,lt=Math.cos(nt),et=Math.sin(nt);O.x=A*et,O.y=g*E,O.z=A*lt,f.push(O.x,O.y,O.z),d.push(0,E,0),N.x=lt*.5+.5,N.y=et*.5*E+.5,m.push(N.x,N.y),v++}for(let st=0;st<s;st++){let j=W+st,nt=B+st;w===!0?u.push(nt,nt+1,j):u.push(nt+1,nt,j),Z+=3}c.addGroup(p,Z,w===!0?1:2),p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class i extends An{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ii=class extends Us{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Us().fromJSON(s))}return this}},Ky={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,d,m;if(n&&(r=nx(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let v=e;v<s;v+=e)f=i[v],d=i[v+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return to(r,a,e,o,l,m,0),a}};function yp(i,t,e,n,s){let r,a;if(s===dx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Gd(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Gd(r,i[r],i[r+1],a);return a&&tc(a,a.next)&&(no(a),a=a.next),a}function pr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tc(e,e.next)||dn(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ox(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Qy(i,n,s,r):jy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),no(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tx(pr(i),t,e),to(i,t,e,n,s,r,2)):a===2&&ex(i,t,e,n,s,r):to(pr(i),t,e,n,s,r,1);break}}}function jy(i){let t=i.prev,e=i,n=i.next;if(dn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=m&&jr(s,o,r,l,a,c,v.x,v.y)&&dn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Qy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,m=o<l?o<c?o:c:l<c?l:c,v=u<f?u<d?u:d:f<d?f:d,y=o>l?o>c?o:c:l>c?l:c,g=u>f?u>d?u:d:f>d?f:d,p=vu(m,v,t,e,n),C=vu(y,g,t,e,n),M=i.prevZ,w=i.nextZ;for(;M&&M.z>=p&&w&&w.z<=C;){if(M.x>=m&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&jr(o,u,l,f,c,d,M.x,M.y)&&dn(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=m&&w.x<=y&&w.y>=v&&w.y<=g&&w!==s&&w!==a&&jr(o,u,l,f,c,d,w.x,w.y)&&dn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=p;){if(M.x>=m&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&jr(o,u,l,f,c,d,M.x,M.y)&&dn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=C;){if(w.x>=m&&w.x<=y&&w.y>=v&&w.y<=g&&w!==s&&w!==a&&jr(o,u,l,f,c,d,w.x,w.y)&&dn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function tx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!tc(s,r)&&xp(s,n,n.next,r)&&eo(s,r)&&eo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),no(n),no(n.next),n=i=r),n=n.next}while(n!==i);return pr(n)}function ex(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let l=Mp(a,o);a=pr(a,a.next),l=pr(l,l.next),to(a,t,e,n,s,r,0),to(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nx(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(cx(c));for(s.sort(ix),r=0;r<s.length;r++)e=sx(s[r],e);return e}function ix(i,t){return i.x-t.x}function sx(i,t){let e=rx(i,t);if(!e)return t;let n=Mp(e,i);return pr(n,n.next),pr(e,e.next)}function rx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&jr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),eo(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&ax(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function ax(i,t){return dn(i.prev,i,t.prev)<0&&dn(t.next,i,i.next)<0}function ox(i,t,e,n){let s=i;do s.z===0&&(s.z=vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function hx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ux(i,t)&&(eo(i,t)&&eo(t,i)&&fx(i,t)&&(dn(i.prev,i,t.prev)||dn(i,t.prev,t))||tc(i,t)&&dn(i.prev,i,i.next)>0&&dn(t.prev,t,t.next)>0)}function dn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tc(i,t){return i.x===t.x&&i.y===t.y}function xp(i,t,e,n){let s=fl(dn(i,t,e)),r=fl(dn(i,t,n)),a=fl(dn(e,n,i)),o=fl(dn(e,n,t));return!!(s!==r&&a!==o||s===0&&ul(i,e,t)||r===0&&ul(i,n,t)||a===0&&ul(e,i,n)||o===0&&ul(e,t,n))}function ul(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fl(i){return i>0?1:i<0?-1:0}function ux(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function eo(i,t){return dn(i.prev,i,i.next)<0?dn(i,t,i.next)>=0&&dn(i,i.prev,t)>=0:dn(i,t,i.prev)<0||dn(i,i.next,t)<0}function fx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mp(i,t){let e=new yu(i.i,i.x,i.y),n=new yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=new yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wd(t),Xd(n,t);let a=t.length;e.forEach(Wd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xd(n,e[l]);let o=Ky.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ti=class i extends We{constructor(t=new ii([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:px,M,w=!1,W,N,O,Z;p&&(M=p.getSpacedPoints(u),w=!0,d=!1,W=p.computeFrenetFrames(u,!1),N=new F,O=new F,Z=new F),d||(g=0,m=0,v=0,y=0);let A=o.extractPoints(c),E=A.shape,B=A.holes;if(!Is.isClockWise(E)){E=E.reverse();for(let R=0,xt=B.length;R<xt;R++){let Et=B[R];Is.isClockWise(Et)&&(B[R]=Et.reverse())}}let j=Is.triangulateShape(E,B),nt=E;for(let R=0,xt=B.length;R<xt;R++){let Et=B[R];E=E.concat(Et)}function lt(R,xt,Et){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(xt,Et)}let et=E.length,St=j.length;function at(R,xt,Et){let Ut,ht,le,At=R.x-xt.x,Yt=R.y-xt.y,D=Et.x-R.x,x=Et.y-R.y,$=At*At+Yt*Yt,ct=At*x-Yt*D;if(Math.abs(ct)>Number.EPSILON){let _t=Math.sqrt($),mt=Math.sqrt(D*D+x*x),ae=xt.x-Yt/_t,Ft=xt.y+At/_t,Ot=Et.x-x/mt,ve=Et.y+D/mt,wt=((Ot-ae)*x-(ve-Ft)*D)/(At*x-Yt*D);Ut=ae+At*wt-R.x,ht=Ft+Yt*wt-R.y;let zt=Ut*Ut+ht*ht;if(zt<=2)return new pt(Ut,ht);le=Math.sqrt(zt/2)}else{let _t=!1;At>Number.EPSILON?D>Number.EPSILON&&(_t=!0):At<-Number.EPSILON?D<-Number.EPSILON&&(_t=!0):Math.sign(Yt)===Math.sign(x)&&(_t=!0),_t?(Ut=-Yt,ht=At,le=Math.sqrt($)):(Ut=At,ht=Yt,le=Math.sqrt($/2))}return new pt(Ut/le,ht/le)}let Xt=[];for(let R=0,xt=nt.length,Et=xt-1,Ut=R+1;R<xt;R++,Et++,Ut++)Et===xt&&(Et=0),Ut===xt&&(Ut=0),Xt[R]=at(nt[R],nt[Et],nt[Ut]);let Kt=[],$t,Se=Xt.concat();for(let R=0,xt=B.length;R<xt;R++){let Et=B[R];$t=[];for(let Ut=0,ht=Et.length,le=ht-1,At=Ut+1;Ut<ht;Ut++,le++,At++)le===ht&&(le=0),At===ht&&(At=0),$t[Ut]=at(Et[Ut],Et[le],Et[At]);Kt.push($t),Se=Se.concat($t)}for(let R=0;R<g;R++){let xt=R/g,Et=m*Math.cos(xt*Math.PI/2),Ut=v*Math.sin(xt*Math.PI/2)+y;for(let ht=0,le=nt.length;ht<le;ht++){let At=lt(nt[ht],Xt[ht],Ut);Lt(At.x,At.y,-Et)}for(let ht=0,le=B.length;ht<le;ht++){let At=B[ht];$t=Kt[ht];for(let Yt=0,D=At.length;Yt<D;Yt++){let x=lt(At[Yt],$t[Yt],Ut);Lt(x.x,x.y,-Et)}}}let Ae=v+y;for(let R=0;R<et;R++){let xt=d?lt(E[R],Se[R],Ae):E[R];w?(O.copy(W.normals[0]).multiplyScalar(xt.x),N.copy(W.binormals[0]).multiplyScalar(xt.y),Z.copy(M[0]).add(O).add(N),Lt(Z.x,Z.y,Z.z)):Lt(xt.x,xt.y,0)}for(let R=1;R<=u;R++)for(let xt=0;xt<et;xt++){let Et=d?lt(E[xt],Se[xt],Ae):E[xt];w?(O.copy(W.normals[R]).multiplyScalar(Et.x),N.copy(W.binormals[R]).multiplyScalar(Et.y),Z.copy(M[R]).add(O).add(N),Lt(Z.x,Z.y,Z.z)):Lt(Et.x,Et.y,f/u*R)}for(let R=g-1;R>=0;R--){let xt=R/g,Et=m*Math.cos(xt*Math.PI/2),Ut=v*Math.sin(xt*Math.PI/2)+y;for(let ht=0,le=nt.length;ht<le;ht++){let At=lt(nt[ht],Xt[ht],Ut);Lt(At.x,At.y,f+Et)}for(let ht=0,le=B.length;ht<le;ht++){let At=B[ht];$t=Kt[ht];for(let Yt=0,D=At.length;Yt<D;Yt++){let x=lt(At[Yt],$t[Yt],Ut);w?Lt(x.x,x.y+M[u-1].y,M[u-1].x+Et):Lt(x.x,x.y,f+Et)}}}ot(),k();function ot(){let R=s.length/3;if(d){let xt=0,Et=et*xt;for(let Ut=0;Ut<St;Ut++){let ht=j[Ut];me(ht[2]+Et,ht[1]+Et,ht[0]+Et)}xt=u+g*2,Et=et*xt;for(let Ut=0;Ut<St;Ut++){let ht=j[Ut];me(ht[0]+Et,ht[1]+Et,ht[2]+Et)}}else{for(let xt=0;xt<St;xt++){let Et=j[xt];me(Et[2],Et[1],Et[0])}for(let xt=0;xt<St;xt++){let Et=j[xt];me(Et[0]+et*u,Et[1]+et*u,Et[2]+et*u)}}n.addGroup(R,s.length/3-R,0)}function k(){let R=s.length/3,xt=0;Vt(nt,xt),xt+=nt.length;for(let Et=0,Ut=B.length;Et<Ut;Et++){let ht=B[Et];Vt(ht,xt),xt+=ht.length}n.addGroup(R,s.length/3-R,1)}function Vt(R,xt){let Et=R.length;for(;--Et>=0;){let Ut=Et,ht=Et-1;ht<0&&(ht=R.length-1);for(let le=0,At=u+g*2;le<At;le++){let Yt=et*le,D=et*(le+1),x=xt+Ut+Yt,$=xt+ht+Yt,ct=xt+ht+D,_t=xt+Ut+D;xe(x,$,ct,_t)}}}function Lt(R,xt,Et){l.push(R),l.push(xt),l.push(Et)}function me(R,xt,Et){se(R),se(xt),se(Et);let Ut=s.length/3,ht=C.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);vt(ht[0]),vt(ht[1]),vt(ht[2])}function xe(R,xt,Et,Ut){se(R),se(xt),se(Ut),se(xt),se(Et),se(Ut);let ht=s.length/3,le=C.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);vt(le[0]),vt(le[1]),vt(le[3]),vt(le[1]),vt(le[2]),vt(le[3])}function se(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function vt(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xl[s.type]().fromJSON(s)),new i(n,t.options)}},px={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],v=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-f),new pt(d,1-v),new pt(y,1-p)]:[new pt(o,1-l),new pt(u,1-f),new pt(m,1-v),new pt(g,1-p)]}};function mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yl=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,m=new F,v=new pt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,u.push(v.x,v.y)}f+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let C=p+g,M=C,w=C+n+1,W=C+n+2,N=C+1;o.push(M,w,N),o.push(w,W,N)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},io=class i extends We{constructor(t=new ii([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(a,2));function c(u){let f=s.length/3,d=u.extractPoints(e),m=d.shape,v=d.holes;Is.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=v.length;g<p;g++){let C=v[g];Is.isClockWise(C)===!0&&(v[g]=C.reverse())}let y=Is.triangulateShape(m,v);for(let g=0,p=v.length;g<p;g++){let C=v[g];m=m.concat(C)}for(let g=0,p=m.length;g<p;g++){let C=m[g];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let g=0,p=y.length;g<p;g++){let C=y[g],M=C[0]+f,w=C[1]+f,W=C[2]+f;n.push(M,w,W),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function gx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var si=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,d=new F,m=[],v=[],y=[],g=[];for(let p=0;p<=n;p++){let C=[],M=p/n,w=0;p===0&&a===0?w=.5/e:p===n&&l===Math.PI&&(w=-.5/e);for(let W=0;W<=e;W++){let N=W/e;f.x=-t*Math.cos(s+N*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+N*r)*Math.sin(a+M*o),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(N+w,1-M),C.push(c++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<e;C++){let M=u[p][C+1],w=u[p][C],W=u[p+1][C],N=u[p+1][C+1];(p!==0||a>0)&&m.push(M,w,N),(p!==n-1||l<Math.PI)&&m.push(w,W,N)}this.setIndex(m),this.setAttribute("position",new re(v,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new F,f=new F,d=new F;for(let m=0;m<=n;m++)for(let v=0;v<=s;v++){let y=v/s*r,g=m/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=s;v++){let y=(s+1)*m+v-1,g=(s+1)*(m-1)+v-1,p=(s+1)*(m-1)+v,C=(s+1)*m+v;a.push(y,g,C),a.push(g,p,C)}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var cn=class i extends We{constructor(t=new Wl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new pt,u=new F,f=[],d=[],m=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(m,2));function y(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),C(),p()}function g(M){u=t.getPointAt(M/e,u);let w=a.normals[M],W=a.binormals[M];for(let N=0;N<=s;N++){let O=N/s*Math.PI*2,Z=Math.sin(O),A=-Math.cos(O);l.x=A*w.x+Z*W.x,l.y=A*w.y+Z*W.y,l.z=A*w.z+Z*W.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let w=1;w<=s;w++){let W=(s+1)*(M-1)+(w-1),N=(s+1)*M+(w-1),O=(s+1)*M+w,Z=(s+1)*(M-1)+w;v.push(W,N,Z),v.push(N,O,Z)}}function C(){for(let M=0;M<=e;M++)for(let w=0;w<=s;w++)c.x=M/e,c.y=w/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zl=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lp,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_n=class extends Kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function dl(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ha=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xu=class extends ha{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hf:r=t,o=2*e-n;break;case kf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hf:a=t,l=2*n-e;break;case kf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),y=v*v,g=y*v,p=-d*g+2*d*y-d*v,C=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*v+1,M=(-1-m)*g+(1.5+m)*y+.5*v,w=m*g-m*y;for(let W=0;W!==o;++W)r[W]=p*a[u+W]+C*a[c+W]+M*a[l+W]+w*a[f+W];return r}},Mu=class extends ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Su=class extends ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dl(e,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dl(t.times,Array),values:dl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xl:e=this.InterpolantFactoryMethodDiscrete;break;case Yh:e=this.InterpolantFactoryMethodLinear;break;case Nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xl;case this.InterpolantFactoryMethodLinear:return Yh;case this.InterpolantFactoryMethodSmooth:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_x(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,m=f+n;for(let v=0;v!==n;++v){let y=e[f+v];if(y!==e[d+v]||y!==e[m+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Yh;var mr=class extends Hi{constructor(t,e,n){super(t,e,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=xl;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends Hi{};Eu.prototype.ValueTypeName="color";var bu=class extends Hi{};bu.prototype.ValueTypeName="number";var Tu=class extends ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},$l=class extends Hi{InterpolantFactoryMethodLinear(t){return new Tu(this.times,this.values,this.getValueSize(),t)}};$l.prototype.ValueTypeName="quaternion";$l.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Hi{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=xl;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends Hi{};wu.prototype.ValueTypeName="vector";var Au=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}},vx=new Au,Ru=class{constructor(t){this.manager=t!==void 0?t:vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var dh=new Ye,qd=new F,Yd=new F,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(qd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cu=class extends ro{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Tl*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ua=class extends so{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Zd=new Ye,za=new F,ph=new F,Pu=class extends ro{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),za.setFromMatrixPosition(t.matrixWorld),n.position.copy(za),ph.copy(n.position),ph.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ph),n.updateMatrixWorld(),s.makeTranslation(-za.x,-za.y,-za.z),Zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd)}},fa=class extends so{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Iu=class extends ro{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=$d();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function $d(){return(typeof performance>"u"?Date:performance).now()}var $u="\\[\\]\\.:\\/",yx=new RegExp("["+$u+"]","g"),Ju="[^"+$u+"]",xx="[^"+$u.replace("\\.","")+"]",Mx=/((?:WC+[\/:])*)/.source.replace("WC",Ju),Sx=/(WCOD+)?/.source.replace("WCOD",xx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),Tx=new RegExp("^"+Mx+Sx+Ex+bx+"$"),wx=["material","materials","bones","map"],Lu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(t){let e=Tx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Lu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"166"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="166");var lo=new F;function wi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(t),lo[n]=0,lo.normalize();let c=.5*a/(a+o),u=1-lo.angleTo(i)/l;return Math.sign(lo[e])===1?u*c:o/(a+o)+c+c*(1-u)}var ji=class extends xn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,l=new F,c=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new F,y=.5/s;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[g+0]=c.x*Math.sign(o.x)+l.x*r,u[g+1]=c.y*Math.sign(o.y)+l.y*r,u[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),d[p+0]=wi(v,l,"z","y",r,n),d[p+1]=1-wi(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[p+0]=1-wi(v,l,"z","y",r,n),d[p+1]=1-wi(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[p+0]=1-wi(v,l,"x","z",r,t),d[p+1]=wi(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[p+0]=1-wi(v,l,"x","z",r,t),d[p+1]=1-wi(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[p+0]=1-wi(v,l,"x","y",r,t),d[p+1]=1-wi(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[p+0]=wi(v,l,"x","y",r,t),d[p+1]=1-wi(v,l,"y","x",r,e);break}}};var ec={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rx=new la(-1,1,1,-1,0,1),Ku=class extends We{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},Cx=new Ku,Bs=class{constructor(t){this._mesh=new ln(Cx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Rx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nc=class extends gi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Os.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Bs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var co=class extends gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ic=class extends gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new pt);this._width=n.width,this._height=n.height,e=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nc(ec),this.copyPass.material.blending=Ji,this.clock=new Jl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}co!==void 0&&(a instanceof co?n=!0:a instanceof ic&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rc=class extends gi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Sp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var pa=class i extends gi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(r,a,{type:mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Hn(r,a,{type:mi});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new Hn(r,a,{type:mi});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=Sp;this.highPassUniforms=Os.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new pt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=ec;this.copyUniforms=Os.clone(u.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new He,this.fsQuad=new Bs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};pa.BlurDirectionX=new pt(1,0);pa.BlurDirectionY=new pt(0,1);var Ep={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ac=class extends gi{constructor(){super();let t=Ep;this.uniforms=Os.clone(t.uniforms),this.material=new Zl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ge.getTransfer(this._outputColorSpace)===Je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Du?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ri=i=>new pe(i),Mt=(i,t,e)=>new F(i,t,e),Px="#a5673c",bp="#0a5cc0",Ix="#b0d6f0",Lx="#0a2348";var De=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ee=(i,t,e)=>i+(t-i)*e,gt=(i,t,e)=>{let n=De((e-i)/(t-i));return n*n*(3-2*n)},M1=[["#04070f","#0b1a35","#050b1a",0],["#050d1f","#12356e","#07152f",0],["#081b40","#184f9e","#0a2a62",0],["#0a2a63","#1d66c8","#0c387f",0],["#18224d","#6d5f8c","#184a9c",.3],["#f3cfa6","#ffe6c6","#8fbde6",1],["#dcecf8","#eef6fc","#a9d0ee",.35],["#eef4f8","#f8fbfd","#d3e6f4",.1],["#faf8f5","#fcfbf9","#f6f4f0",0]].map(i=>[ri(i[0]),ri(i[1]),ri(i[2]),i[3]]);function Dx(i,t){let e=matchMedia("(prefers-reduced-motion: reduce)"),n={get matches(){return t.calm?t.calm():e.matches}},s=new Nl({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});s.toneMapping=oo;let r=new Ya;r.fog=null;let a=new zn(34,1,.1,1600),o=new ca(s),l=(h,_)=>{let S=new Ya;return S.add(new ln(new si(30,32,16),new He({color:h,side:Un}))),_.forEach(([T,I,z,U,G])=>{let H=new ln(new Nn(T,I),new He({color:ri(U).multiplyScalar(G),side:fn}));H.position.set(...z),H.lookAt(0,0,0),S.add(H)}),o.fromScene(S,.02).texture},c=l("#0a0d16",[[16,5,[0,12,3],"#eef6ff",4.5],[2,14,[-12,2,5],"#9cc9ff",6],[1.2,12,[-9,1,-9],"#ffffff",5],[3,9,[12,3,2],"#ffb98a",4.5],[9,1,[5,-4,11],"#ffd8ba",2],[10,.8,[-3,6,-12],"#cfe6ff",5],[10,7,[-4,5,14],"#ffe9d6",1.5]]),u=l("#e9edf0",[[18,9,[0,13,2],"#ffffff",3.4],[3,15,[-13,1,3],"#2a1a10",1],[2.4,15,[13,1,1],"#3a2417",1],[7,14,[-7,3,12],"#ffffff",2.6],[16,2,[0,-9,9],"#caa27f",1],[12,1.4,[2,3,-13],"#1b2b45",1]]);r.environment=c;let f=new ao("#ffffff",2);r.add(f,f.target);let d="vec3 skyc(vec3 n){float y=n.y;vec3 c=y>0.?mix(mi,hi,smoothstep(0.,.42,y)):mix(mi,lo,smoothstep(0.,.3,-y));float a=max(0.,dot(n,sd));return c+sun*(vec3(1.,.72,.42)*pow(a,14.)*.35+vec3(1.,.9,.72)*pow(a,260.)*1.2);}",m="vec3 inv(vec3 c){c=clamp(c,0.,.984);float p=max(c.r,max(c.g,c.b));if(p<.72){float m=min(c.r,min(c.g,c.b));return c+(m<.04?sqrt(m/6.25)-m:.04);}float q=.0576/(1.-p)+.52;return c*(q/p)+.04;}",v={lo:{value:ri("#000")},mi:{value:ri("#000")},hi:{value:ri("#000")},sun:{value:0},sd:{value:Mt(.5,.02,-1).normalize()},warm:{value:0}},y=new ln(new si(200,48,32),new Be({side:Un,depthWrite:!1,fog:!1,uniforms:v,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${m}varying vec3 d;uniform vec3 lo,mi,hi,sd;uniform float sun,warm;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=y>0.?mix(mi,hi,smoothstep(0.,.42,y)):mix(mi,lo,smoothstep(0.,.3,-y));float a=max(0.,dot(n,sd));c+=sun*(vec3(1.,.72,.42)*pow(a,14.)*.35+vec3(1.,.9,.72)*pow(a,260.)*1.2);c+=warm*vec3(.040,.020,.011)*pow(max(0.,dot(n,normalize(vec3(.16,.04,-1.)))),26.);float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(inv(c+(r-.5)*.003),1.);}`})),g=(h,_=.5,S={})=>{let T=new _n({color:"#000000",roughness:.04,ior:1.6,clearcoat:1,clearcoatRoughness:.03,transparent:!0,...S});return T.onBeforeCompile=I=>{Object.assign(I.uniforms,v,{tint:{value:ri(h)},deep:{value:_}}),I.fragmentShader=I.fragmentShader.replace("void main() {",`uniform vec3 lo,mi,hi,sd,tint;uniform float sun,deep;${m}${d}
void main() {`).replace("#include <opaque_fragment>",`vec3 gv=normalize(vViewPosition);vec3 gn=normalize(normal);float gf=pow(1.-abs(dot(gv,gn)),2.6);vec3 gr=refract(-gv,gn,.72);gr=normalize((vec4(gr,0.)*viewMatrix).xyz);vec3 gs=skyc(normalize(gr+vec3(0.,.12,0.)));float body=deep*(.55+.6*gf);vec3 gt=mix(vec3(1.),tint,clamp(body*1.35,0.,1.));outgoingLight=outgoingLight/(1.+outgoingLight*1.4);outgoingLight+=inv(min(gs*gt+tint*.055,vec3(.97)));diffuseColor.a=mix(.62,1.,clamp(gf*1.6,0.,1.))*opacity;
#include <opaque_fragment>`)},T},p=(h,_=.2)=>new _n({color:h,metalness:1,roughness:_,clearcoat:.6,clearcoatRoughness:.1}),C=(h,_=.62)=>new _n({color:h,transparent:!0,opacity:_,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.05,side:fn,depthWrite:!1}),M=(h,_=1)=>new He({color:h,transparent:!0,opacity:_,depthWrite:!1}),w=[],W=(h,_,S)=>{let T=document.createElement("canvas");T.width=h,T.height=_,S(T.getContext("2d"),h,_);let I=new Ja(T);return I.colorSpace=di,I.anisotropy=8,w.push([I,S]),I},N=t.ink||null,O=N&&N.getContext("2d"),Z=[],A=new Xe,E=new Xe,B=new Xe,st=!1,j=(h,_,S,T,I,z,U,G)=>{Z.push({o:h,w:_,h:S,tw:T,th:I,z,items:U,alpha:G})},nt=()=>{if(!O)return;let h=Math.min(3,devicePixelRatio||1),_=Math.round(Ce*h),S=Math.round(ke*h);N.width!==_||N.height!==S?(N.width=_,N.height=S):st&&(O.setTransform(1,0,0,1,0,0),O.clearRect(0,0,_,S)),st=!1,Z.forEach(T=>{let I=T.o;for(;I&&I.visible;)I=I.parent;if(I)return;let z=T.alpha();if(z<.01)return;let U=T.o.matrixWorld,G=(H,P,q)=>(H.set((P/T.tw-.5)*T.w,(.5-q/T.th)*T.h,T.z,1).applyMatrix4(U).applyMatrix4(a.matrixWorldInverse).applyMatrix4(a.projectionMatrix),H.w<=.02?!1:(H.x=(H.x/H.w*.5+.5)*_,H.y=(-H.y/H.w*.5+.5)*S,!0));(typeof T.items=="function"?T.items(O):T.items).forEach(([H,P,q,V,rt,it])=>{O.setTransform(1,0,0,1,0,0),O.font=V;let dt=O.measureText(H).width,Ht=it?P-dt/2:P+dt/2;if(!G(A,Ht,q)||!G(E,Ht+10,q)||!G(B,Ht,q+10))return;let Bt=(E.x-A.x)/10,fe=(E.y-A.y)/10,_e=(B.x-A.x)/10,Wt=(B.y-A.y)/10;Bt*Wt-fe*_e<=2e-4||(O.setTransform(Bt,fe,_e,Wt,A.x,A.y),O.globalAlpha=Math.min(1,z),O.fillStyle=rt,O.textAlign="center",O.fillText(H,0,0),st=!0)})})},lt='"Instrument Sans", "Helvetica Neue", Arial, sans-serif',et="Newsreader, Georgia, serif",St=h=>new He({color:h,transparent:!0,blending:je,depthWrite:!1}),at=new Ei(new pi({map:W(128,128,(h,_)=>{let S=h.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"rgba(210,235,255,1)"),S.addColorStop(.25,"rgba(110,180,255,.35)"),S.addColorStop(1,"rgba(60,140,255,0)"),h.fillStyle=S,h.fillRect(0,0,_,_)}),blending:je,depthWrite:!1,transparent:!0})),Xt=new he,Kt=(h,_)=>{let S=h.geometry,T=S.index?S.index.count:S.attributes.position.count;S.setDrawRange(0,Math.floor(T*De(_)/6)*6)},$t=Mt(0,0,0),Se=Mt(0,0,0),Ae={},ot=h=>{let _=new he,S={g:_};return Ae[h]=S,Xt.add(_),S},k=(h,_,S)=>{let T=new ln(h,_);return S.add(T),T};{let h=ot("rec"),_=1.35,S=-1.95,T=.5,I=p("#b87447",.16),z=[];for(let rt=S;rt<T;rt+=.1)z.push(Mt(-_,rt,0));for(let rt=0;rt<=40;rt++){let it=Math.PI*(1-rt/40);z.push(Mt(_*Math.cos(it),T+_*Math.sin(it),0))}for(let rt=T-.05;rt>=S;rt-=.1)z.push(Mt(_,rt,0));k(new cn(new Xn(z),260,.15,20),I,h.g);let U=k(new ji(3.3,.16,.8,4,.06),I,h.g);U.position.y=S-.04;let G=rt=>{let it=new ii,dt=_-.13;it.moveTo(0,S+.06),it.lineTo(rt*dt,S+.06),it.lineTo(rt*dt,T+dt),it.absarc(rt*dt,T,dt,Math.PI/2,rt>0?Math.PI:0,rt>0),it.lineTo(0,S+.06);let Ht=new Ti(it,{depth:.07,bevelEnabled:!1,curveSegments:28}),Bt=new he;return k(Ht,g("#2f86e6",1),Bt),k(new si(.075,20,14),I,Bt).position.set(rt*(dt-.16),-.62,.12),Bt.position.x=-rt*dt,h.g.add(Bt),Bt},H=G(1),P=G(-1),q=St("#7db8ff"),V=k(new Ns(1,48),q,h.g);V.scale.set(1.15,1.75,1),V.position.set(0,-.2,-.5),q.map=at.material.map,h.move=(rt,it,dt)=>{let Ht=gt(.05,.85,it)*1.5*(1-.78*dt);H.rotation.y=Ht,P.rotation.y=-Ht,q.opacity=(.35+.65*gt(0,.8,it))*(1-dt)*(1-gt(1,1.0001,it)*.3),V.visible=dt<.02}}{let h=ot("id"),_=new he;h.g.add(_);let S=[bp,Ix,Px,"#f4efe7",Lx,"#5f9fdf","#d9a27a"],T=Qu(1.5,.95,.1,.05);h.cards=[];let I=h.face={a:"#1767d2",b:"#063f8c",n:"4111 11",l:"\u2022\u2022 1111"},z=W(900,570,(G,H,P)=>{let q=G.createLinearGradient(0,0,H,P);q.addColorStop(0,I.a),q.addColorStop(1,I.b),G.fillStyle=q,G.fillRect(0,0,H,P),G.fillStyle="#e9d3b4",G.beginPath(),G.roundRect(60,78,118,92,14),G.fill(),G.fillStyle="#d6ecfb",G.beginPath(),G.roundRect(44,262,398,122,18),G.fill()});S.forEach((G,H)=>{let P=new he;P.rotation.z=H/7*6.283;let q=k(T,new _n({color:G,roughness:.22,metalness:H===2||H===6?.7:.05,clearcoat:1,clearcoatRoughness:.08}),P);q.position.y=1.55,q.rotation.y=.72;let V=k(ju(.24,.18,.04),new _n({color:H===3||H===1?"#b98a5e":"#f0dcc0",metalness:.6,roughness:.3,side:fn}),q);if(V.position.set(-.46,.08,.056),H===0){V.visible=!1;let rt=k(ju(1.5,.95,.1),new _n({map:z,roughness:.3,clearcoat:1,clearcoatRoughness:.1,emissive:"#ffffff",emissiveMap:z,emissiveIntensity:.25}),q);rt.position.z=.055,j(rt,1.5,.95,900,570,0,[[I.n,66,354,`600 88px ${lt}`,"#0a2348"],[I.l,470,354,`600 88px ${lt}`,"#dcebff"],["First digits",60,468,`500 46px ${lt}`,"#ffffff"]],()=>h.f||0)}_.add(P),h.cards.push(q)});let U=Mt(0,0,0);h.move=(G,H,P,q)=>{let V=h.f=gt(.35,1,H)*(1-P),rt=ee(.62+(1-gt(0,1,H))*2.6+Math.max(0,q)*.06,G*.2,P);_.rotation.z=rt,h.cards[0].rotation.z=-Math.atan2(Math.sin(rt),Math.cos(rt))*V,h.cards.forEach((it,dt)=>{it.scale.setScalar(dt===0?1+(pn?1.5:2.7)*V:1+(pn?0:.1)*V),it.position.set(0,dt===0?1.55*(1-V):1.55+(pn?.1:.42)*V,dt===0?1.1*V:-.4*V),it.rotation.y=dt===0?.72*(1-.9*V):.72})}}{let h=ot("pay"),_=new he,S=new An(.92,.92,.19,96,1),T=new kn(.92,.035,12,96);_.position.set(.55,-1.25,0),_.rotation.z=-.06,h.g.add(_);let I=W(512,512,(P,q)=>{P.fillStyle="#c98d62",P.fillRect(0,0,q,q),P.strokeStyle="#8a4f2c",P.lineWidth=10,P.beginPath(),P.arc(256,256,205,0,7),P.stroke(),P.fillStyle="#7a4324",P.font=`500 330px ${et}`,P.textAlign="center",P.fillText("$",256,366)}),z=P=>{let q=new he;k(S,P,q);let V=k(new Ns(.89,72),new _n({map:I,metalness:.35,roughness:.35,clearcoat:.6}),q);return V.rotation.x=-Math.PI/2,V.position.y=.1,P.transparent&&(V.visible=!1),[.095,-.095].forEach(rt=>{let it=k(T,P,q);it.rotation.x=Math.PI/2,it.position.y=rt}),_.add(q),q},U=[p("#b87447",.24),p("#caa07c",.24)],G=[];for(let P=0;P<6;P++){let q=z(U[P%2]);q.position.set(.05*Math.sin(P*2.1),P*.265,.05*Math.cos(P*1.7)),G.push(q)}let H=z(U[1]);{let P=k(new Ns(.89,72),H.children[H.children.length-1].material,H);P.rotation.x=Math.PI/2,P.position.y=-.1}h.move=(P,q,V,rt)=>{G.forEach((Ht,Bt)=>{let fe=De((rt+1-Bt*.3)/.55),_e=1-fe*fe;Ht.visible=fe>0,Ht.position.y=Bt*.265+_e*3.2,Ht.rotation.x=_e*.5});let it=gt(1.3,2.1,rt);H.visible=it>0,H.scale.setScalar(Math.max(.001,it));let dt=(h.net||0)*(1-V);H.position.set(-2.05*dt,ee(2.42,.92,dt)+.07*Math.sin(P*1.4),.5*dt),H.rotation.set(Math.PI/2,0,-.5*Math.sin(P*.7))}}{let h=ot("prep"),_=new he;h.g.add(_);let S=1200,T=756,I=3.3,z=2.08,U=(Ht,Bt,fe,_e)=>W(S,T,(Wt,Ze,ce)=>{let Ie=Wt.createLinearGradient(0,0,Ze,ce);Ie.addColorStop(0,Ht),Ie.addColorStop(1,Bt),Wt.fillStyle=Ie,Wt.fillRect(0,0,Ze,ce),Wt.strokeStyle=fe,Wt.fillStyle=fe,Wt.lineWidth=13,Wt.lineCap=Wt.lineJoin="round",_e?(Wt.beginPath(),Wt.roundRect(1e3,118,108,86,16),Wt.fill(),Wt.beginPath(),Wt.moveTo(1022,116),Wt.lineTo(1022,90),Wt.arc(1054,90,32,Math.PI,0),Wt.lineTo(1086,116),Wt.stroke()):(Wt.fillStyle="#e2b68c",Wt.beginPath(),Wt.roundRect(966,74,150,112,18),Wt.fill(),Wt.strokeStyle="rgba(80,42,14,.5)",Wt.lineWidth=4,[[966,130,1116,130],[1016,74,1016,186],[1066,74,1066,186]].forEach(Ve=>{Wt.beginPath(),Wt.moveTo(Ve[0],Ve[1]),Wt.lineTo(Ve[2],Ve[3]),Wt.stroke()}))});k(Qu(I+.06,z+.06,.2,.1),p("#c98d62",.2),_).position.z=-.05;let G=(Ht,Bt)=>{let fe=new he,_e=k(ju(I,z,.18),new _n({map:Ht,roughness:.42,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.5,emissive:"#ffffff",emissiveMap:Ht,emissiveIntensity:.34}),fe);return _e.position.z=.058,Bt&&(fe.rotation.y=Math.PI),_.add(fe),_e},H=G(U("#1466d0","#0a2f6e","#ffffff",0),0),P=G(U("#eaf5fe","#a9d3f7","#0a5cc0",1),1),q=`600 102px ${lt}`,V=`500 98px ${et}`,rt=`500 60px ${lt}`,it=()=>h.a2||0;j(H,I,z,S,T,0,[["Card number",84,172,V,"#ffffff"],["4111 1111 1111 1111",82,460,q,"#ffffff"],["The real number. It stays here.",84,656,rt,"#cfe3fb"]],it),j(P,I,z,S,T,0,[["Network token",84,172,V,"#0a2348"],["4895 3702 6618 7720",82,460,q,"#0a2348"],["Travels in its place.",84,656,rt,"#1c4a8e"]],it);let dt=new Ei(new pi({map:at.material.map,color:"#a9d4ff",blending:je,transparent:!0,depthWrite:!1}));dt.position.z=-.9,h.g.add(dt),h.move=(Ht,Bt,fe,_e)=>{let Wt=gt(.05,.95,_e),Ze=Math.sin(Wt*Math.PI);h.a2=gt(.2,.75,Bt)*(1-gt(1.98,2.3,_e)),_.rotation.set(-.05-.1*Ze,.13*Math.cos(Wt*Math.PI)+Math.PI*Wt+.025*Math.sin(Ht*.9),.03*Ze),_.position.set(0,(pn?0:-.55)+.16*Ze,.7*Ze),_.scale.setScalar((pn?1.25:1.85)*(1+.03*Wt)),dt.scale.set((pn?.7:1)*(12+4*Ze),(pn?.7:1)*(8+3*Ze),1),dt.material.opacity=.22+.62*Ze+.3*gt(.7,1,Wt)}}{let h=ot("risk"),_=(V,rt)=>{let it=new ii;return it.moveTo(0,1.55*V),it.bezierCurveTo(.5*V,1.28*V,.95*V,1.14*V,1.4*V,1.1*V),it.lineTo(1.4*V,.1*V),it.bezierCurveTo(1.4*V,-.85*V,.75*V,-1.45*V,0,-1.8*V),it.bezierCurveTo(-.75*V,-1.45*V,-1.4*V,-.85*V,-1.4*V,.1*V),it.lineTo(-1.4*V,1.1*V),it.bezierCurveTo(-.95*V,1.14*V,-.5*V,1.28*V,0,1.55*V),it},S=new he;h.g.add(S);let T=_(1).getSpacedPoints(120).map(V=>Mt(V.x,V.y,0));k(new cn(new Xn(T.slice(0,-1),!0),240,.1,16,!0),p("#b87447",.16),S);let I=new Ti(_(.93),{depth:.16,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:4,curveSegments:24});I.translate(0,0,-.08),k(I,g("#2b83ea",.9),S);let z=new Xn([Mt(-.58,-.08,.2),Mt(-.16,-.5,.2),Mt(-.14,-.5,.2),Mt(.66,.42,.2)],!1,"catmullrom",0),U=k(new cn(z,90,.085,14),new _n({color:"#ffffff",roughness:.25,clearcoat:1,emissive:"#9ccfff",emissiveIntensity:.35}),S),G=[Mt(-.58,-.08,.2),Mt(.66,.42,.2)].map(V=>{let rt=k(new si(.085,16,12),U.material,S);return rt.position.copy(V),rt}),H=new he,P=new _n({color:"#c23b22",roughness:.3,clearcoat:1});[[-.5,.42,.5,-.58],[.5,.42,-.5,-.58]].forEach(V=>k(new cn(new _s(Mt(V[0],V[1],.2),Mt(V[2],V[3],.2)),1,.09,14),P,H)),[[-.5,.42],[.5,-.58],[.5,.42],[-.5,-.58]].forEach(V=>k(new si(.09,16,12),P,H).position.set(V[0],V[1],.2)),H.visible=!1,S.add(H);let q=k(new kn(1.75,.02,8,160),M("#cfe8ff"),h.g);q.rotation.x=Math.PI/2,h.scan=q,h.tick=U.material,h.move=(V,rt)=>{S.rotation.y=.3*Math.sin(V*.6);let it=gt(.62,1,rt);Kt(U,it),U.visible=G[0].visible=it>.01,G[1].visible=it>.985,H.visible=!!h.bad&&it>.01,H.scale.setScalar(Math.max(.01,it)),h.bad&&(U.visible=G[0].visible=G[1].visible=!1);let dt=1-2*gt(0,.66,rt);q.material.opacity=1-gt(.7,1,rt),q.position.y=dt*1.45,q.scale.set(1-.18*dt*dt,1-.18*dt*dt,1)}}{let h=ot("plan"),_=new he;h.g.add(_);let S=k(new ji(3.7,2.5,.07,5,.035),new _n({color:"#0b4fae",roughness:.55,clearcoat:.25,clearcoatRoughness:.5,transparent:!0,opacity:.96}),_);S.position.z=-.1,h.sheet=S;let T=[];for(let ce=-8;ce<=8;ce++)T.push(ce*.21,-1.16,0,ce*.21,1.16,0);for(let ce=-5;ce<=5;ce++)T.push(-1.76,ce*.21,0,1.76,ce*.21,0);let I=new We;I.setAttribute("position",new re(T,3));let z=new Hl(I,new $a({color:"#8fc4ff",transparent:!0,opacity:.28,depthWrite:!1}));z.position.z=-.055,_.add(z);let U=null,G=[-1.42,-.47,.47,1.42],H=[.76,0,-.76],P=(ce,Ie,Ve,nn)=>new ja(Mt(ce,Ie,0),Mt((ce+Ve)/2,Ie,0),Mt((ce+Ve)/2,nn,0),Mt(Ve,nn,0)),q=(ce,Ie)=>[[G[0],0,G[1],H[ce]],[G[1],H[ce],G[2],H[Ie]],[G[2],H[Ie],G[3],0]],V=M("#a9d0fb",.75);H.forEach(ce=>{k(new cn(P(G[0],0,G[1],ce),30,.014,6),V,_),k(new cn(P(G[2],ce,G[3],0),30,.014,6),V,_),H.forEach(Ie=>k(new cn(P(G[1],ce,G[2],Ie),30,.014,6),V,_))});let rt=new _n({color:"#f1b98c",metalness:.5,roughness:.25,emissive:"#e08a50",emissiveIntensity:.75});U=q(0,2);let it=U.map(ce=>{let Ie=k(new cn(P(...ce),40,.045,12),rt,_);return Ie.position.z=.05,Ie}),dt=[],Ht=[[0,0],[2,1],[1,0]].map(([ce,Ie])=>{let Ve=new he,nn=M("#ffffff",0);return[[G[0],0,G[1],H[ce]],[G[1],H[ce],G[2],H[Ie]],[G[2],H[Ie],G[3],0]].forEach(un=>k(new cn(P(...un),30,.024,8),nn,Ve)),Ve.position.z=.03,_.add(Ve),Ve.userData=nn,Ve}),Bt=new _n({color:"#dcecfb",roughness:.25,clearcoat:1}),fe=(ce,Ie,Ve)=>{let nn=k(new si(Ve?.17:.115,32,20),Ve?rt:Bt,_);return nn.position.set(ce,Ie,.05),nn},_e=[fe(G[0],0,1),fe(G[3],0,1)],Wt=[1,2].map(ce=>H.map(Ie=>[fe(G[ce],Ie,1),fe(G[ce],Ie,0)]));h.route=(ce,Ie)=>{U=q(ce,Ie),it.forEach((Ve,nn)=>{Ve.geometry.dispose(),Ve.geometry=new cn(P(...U[nn]),40,.045,12)}),Wt.forEach((Ve,nn)=>Ve.forEach((un,an)=>{let Ee=an===(nn?Ie:ce);un[0].visible=Ee,un[1].visible=!Ee})),dt.splice(0,9,_e[0],Wt[0][ce][0],Wt[1][Ie][0],_e[1])},h.route(0,2);let Ze=k(new si(.09,20,14),new He({color:"#ffffff"}),_);h.move=(ce,Ie)=>{_.rotation.set(-.08,.34+.1*Math.sin(ce*.5),0),Ht.forEach((an,Ee)=>{let ci=(Ie-Ee*.17)/.17;an.userData.opacity=ci>0&&ci<1?.9*Math.sin(ci*Math.PI):0,an.visible=an.userData.opacity>0});let Ve=gt(.5,1,Ie)*3;it.forEach((an,Ee)=>{Kt(an,Ve-Ee),an.visible=Ve-Ee>.01}),dt.forEach((an,Ee)=>{an.scale.setScalar(.62+.38*De((Ve-Ee+.25)*4))}),Ze.visible=Ie>=1;let nn=ce*.45%1*3,un=Math.min(2,Math.floor(nn));Ze.position.copy(P(...U[un]).getPoint(nn-un)),Ze.position.z=.14}}{let h=ot("net"),_=new he,S=M("#9cc4ee",.7);h.g.add(_);for(let P=0;P<12;P++){let q=k(new kn(2.7,.014,6,160),S,_);q.rotation.y=P/12*Math.PI}for(let P=1;P<9;P++){let q=P/9*Math.PI,V=k(new kn(2.7*Math.sin(q),.014,6,160),S,_);V.rotation.x=Math.PI/2,V.position.y=2.7*Math.cos(q)}h.wire=S;let T=new he;h.g.add(T),h.core=T;let I=new he,z=new he;T.add(I,z);let U=new _n({color:"#0d8a49",roughness:.28,clearcoat:1,clearcoatRoughness:.08}),G=new _n({color:"#ffffff",roughness:.3,clearcoat:1,emissive:"#ffffff",emissiveIntensity:.25}),H=new ii;for(let P=0;P<=144;P++){let q=P/144*6.28319,V=1+.055*Math.cos(q*18);P?H.lineTo(V*Math.cos(q),V*Math.sin(q)):H.moveTo(V,0)}k(new Ti(H,{depth:.14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),U,T),k(new kn(.8,.025,10,90),G,T).position.z=.18,k(new cn(new Xn([Mt(-.4,-.02,.22),Mt(-.12,-.31,.22),Mt(-.1,-.31,.22),Mt(.44,.3,.22)],!1,"catmullrom",0),80,.075,14),G,I),[Mt(-.4,-.02,.22),Mt(.44,.3,.22)].forEach(P=>{k(new si(.075,16,12),G,I).position.copy(P)}),[[-.36,.36,.36,-.36],[.36,.36,-.36,-.36]].forEach(P=>{k(new cn(new _s(Mt(P[0],P[1],.22),Mt(P[2],P[3],.22)),1,.075,14),G,z),[0,2].forEach(q=>k(new si(.075,16,12),G,z).position.set(P[q],P[q+1],.22))}),h.say=P=>{I.visible=P,z.visible=!P,U.color.set(P?"#0d8a49":"#b3341f")},h.say(!0),h.burst=[0,1,2].map(()=>{let P=k(new Yl(.965,1,128),M("#ffffff"),h.g);return P.material.side=fn,P}),h.move=P=>{_.rotation.set(0,P*.18,.35)}}{let h=ot("note"),_=new he,S=p("#c08050",.16);h.g.add(_),S.side=fn;let T=[[0,.98],[.2,.97],[.42,.88],[.56,.7],[.63,.42],[.69,.05],[.8,-.32],[1,-.6],[1.16,-.74],[1.17,-.84],[1.06,-.86]].map(H=>new pt(H[0],H[1])),I=new fr(T).getPoints(70);k(new dr(I,96),S,_);let z=k(new kn(.17,.055,14,40),S,_);z.position.y=1.14;let U=k(new si(.24,32,20),g("#2f86e6",1),_);U.position.y=-.98;let G=k(new kn(.98,.03,10,90),p("#e8c3a2",.12),_);G.rotation.x=Math.PI/2,G.position.y=-.58,_.position.y=1,_.children.forEach(H=>{H.position.y-=1}),h.rings=[0,1,2,3].map(()=>{let H=k(new kn(1,.016,8,160),M(bp),h.g);return H.position.y=-.1,H}),h.far=2.3,h.move=(H,P,q,V)=>{let rt=Math.max(0,V+.35),it=rt>0?Math.exp(-rt*.75)*Math.sin(rt*11)*.42:0;_.rotation.z=it*(1-q)+.05*Math.sin(H*1.3)*Math.max(q,.25),U.position.x=-_.rotation.z*.7,h.rings.forEach((dt,Ht)=>{let Bt=(H*.3+Ht/4)%1;dt.scale.setScalar(1.15+Bt*h.far),dt.material.opacity=(1-Bt)*Math.min(1,Bt*6)*.6*gt(.7,1,P)})}}let Vt=(h,_,S)=>h<_?Math.min(_,h+S):Math.max(_,h-S),Lt=t.systems,me=t.flows,xe=["rec","id","risk","plan","prep","net","note","pay"],se=Mt(0,0,0),vt=Mt(0,0,0),R=Mt(0,0,0),xt=Mt(0,0,0),Et=ri("#fff");f.intensity=2.2,f.position.set(-8,14,16);let Ut=new ao("#ffb27a",1.5);Ut.position.set(6,3,-14),r.add(Ut,Ut.target),r.environmentIntensity=.75;let ht="float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*8.7)*.08;}",le="uniform float dawn,night;vec3 band(){return mix(mix(vec3(.80,.40,.24),vec3(.075,.150,.33),night),vec3(.99,.88,.76),dawn);}vec3 haze(){return mix(mix(vec3(.17,.25,.42),vec3(.050,.115,.27),night),vec3(.80,.88,.94),dawn);}vec3 airc(vec3 dir){float s=pow(max(0.,dot(normalize(vec3(dir.x,0.,dir.z)),normalize(vec3(.22,0.,-1.)))),5.);return mix(haze(),band(),s*.85);}",At={dawn:{value:.1},t:{value:0},dip:{value:.02},night:{value:1},far:{value:260},px:{value:800}},Yt=new ln(new si(900,48,32),new Be({side:Un,depthWrite:!1,uniforms:At,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${ht}${le}varying vec3 d;uniform float dip,t;void main(){vec3 n=normalize(d);float y=n.y+dip;vec3 top=mix(vec3(.010,.026,.085),vec3(.27,.53,.80),dawn),mid=mix(vec3(.030,.105,.27),vec3(.55,.76,.92),dawn);vec3 a=airc(n);vec3 c=mix(a,mix(mix(vec3(.10,.24,.42),vec3(.80,.89,.95),dawn),mid,smoothstep(.06,.26,y)),smoothstep(.0,.11,y));c=mix(c,top,smoothstep(.18,.62,y));float s=max(0.,dot(n,normalize(vec3(.22,-dip+.012,-1.))));c+=vec3(1.,.55,.24)*(pow(s,60.)*.30+pow(s,420.)*.5)*mix(.8,.55,dawn)*(1.-night*.94)*smoothstep(-.02,.02,y);vec2 g=n.xz/(n.y+.35)*70.;float st=hs(floor(g));vec2 fp=fract(g)-.5;c+=vec3(.8,.9,1.)*step(mix(.985,.972,night),st)*smoothstep(.16,.0,length(fp))*(.4+.6*sin(t*1.3+st*900.)*.5+.3)*smoothstep(mix(.16,.02,night),mix(.5,.22,night),y)*(1.-dawn)*(1.+night*.8);float r=hs(gl_FragCoord.xy*.013+t);gl_FragColor=vec4(pow(max(c+(r-.5)*.006,0.),vec3(2.2)),1.);}`}));Yt.renderOrder=-10,r.add(Yt);let D=new ln(new Nn(2600,2600),new Be({uniforms:At,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${ht}${le}varying vec3 w;uniform float far,dip;void main(){vec3 v=w-cameraPosition;float d=length(v);vec2 q=w.xz;float n=fb(q*.012+4.);float n2=fb(q*.07);float wa=smoothstep(.47,.44,fb(q*.0062+vec2(11.3,2.6)));vec3 la=mix(mix(vec3(.018,.046,.105),vec3(.036,.080,.160),n2),mix(vec3(.60,.69,.70),vec3(.80,.81,.76),n2),dawn);vec3 wt=mix(vec3(.030,.080,.17),vec3(.62,.78,.88),dawn);vec3 c=mix(la,wt,wa*.9);c*=.86+.3*n;float f=1.-exp(-pow(d/far,2.2));vec3 air=mix(mix(vec3(.055,.125,.26),vec3(.78,.87,.93),dawn),airc(normalize(v)),smoothstep(.50,.96,f));{float s2=max(0.,dot(normalize(v),normalize(vec3(.22,-dip+.012,-1.))));air+=vec3(1.,.55,.24)*(pow(s2,60.)*.30+pow(s2,420.)*.5)*mix(.8,.55,dawn)*(1.-night*.94)*.55*smoothstep(.86,1.,f);}gl_FragColor=vec4(pow(mix(c,air,f),vec3(2.2)),1.);}`}));D.rotation.x=-Math.PI/2,D.renderOrder=-9,r.add(D);let x=t.functions,$=x.map(()=>Mt(0,0,0)),ct={},_t={};Lt.forEach(h=>{ct[h.id]=Mt(0,0,0),_t[h.id]=Mt(0,0,0)});let mt=!1,ae=[5,-1.5,3.2,-4.6,1.8,-3.8,2.6,-2.4],Ft=[-51,-38.6,-26.2,-13.8,-1.4,11,23.4,42.4],Ot={};x.forEach((h,_)=>h.sys.forEach(S=>{Ot[S]=_}));let ve=()=>x.forEach((h,_)=>{mt?$[_].set(-9+ae[_]*.8,0,(_-3.5)*11.5):$[_].set(Ft[_],0,-15+ae[_]),h.sys.forEach((S,T)=>{mt?ct[S].set($[_].x+4+(T%2?3.6:-.6),0,$[_].z+(h.sys.length>2?7.5+T*7:9+T*10)):h.sys.length>2?ct[S].set(Ft[_]+(T===0||T===3?-6.6:6.6),0,T<2?1.5+T*1.4:24-(T-2)*1.2):ct[S].set(Ft[_]+(h.sys.length<2?0:T?1:-.8),0,h.sys.length<2?10.5:.8+T*22+_%2*1.2),_t[S].copy(ct[S])})}),wt=new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{...At,hot:{value:-1},dim:{value:0}},vertexShader:"attribute vec4 a;attribute float own;varying vec3 c;varying float o;uniform float t,px,far,dawn,hot,dim;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);float d=-m.z;gl_Position=projectionMatrix*m;float s=a.w*px/d;gl_PointSize=clamp(s,1.15,14.);o=min(1.,s/1.15)*exp(-pow(d/far,2.)*.9)*(1.-dawn*.93)*(.78+.22*sin(t*(1.+a.x)+a.y*60.));o*=mix(1.,own==hot?1.35:.42,dim);c=mix(vec3(1.,.55,.20),vec3(.45,.72,1.),a.z)*(1.25+a.x*1.4);}",fragmentShader:"varying vec3 c;varying float o;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.05,r)*o,1.);}"}),zt=null,Re=(h,_=1)=>new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{...At,c:{value:ri(h)},on:{value:1},h:{value:2},k:{value:_},sp:{value:.05},rp:{value:5}},vertexShader:"varying float u,d;uniform float k,px;void main(){u=uv.x;vec3 p=position-normal*.1;d=length((modelViewMatrix*vec4(p,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+normal*max(.012,d*1.25*k/px),1.);}",fragmentShader:"varying float u,d;uniform vec3 c;uniform float on,h,t,sp,rp,dawn;void main(){float f=fract(u*rp-t*sp*rp);float a=.42+1.5*pow(f,9.);float lead=smoothstep(h-.06,h,u)*step(u,h);a=(a+lead*1.6)*step(u,h);gl_FragColor=vec4(c*a*on*mix(1.,.55,dawn),1.);}"}),ge=(h,_,S,T=0)=>{let I=h.distanceTo(_),z=se.set(-(_.z-h.z),0,_.x-h.x).normalize().multiplyScalar(T).clone();return new Xn([0,.16,.34,.5,.66,.84,1].map(U=>Mt(ee(h.x,_.x,U)+z.x*Math.sin(U*Math.PI),.16+Math.sin(U*Math.PI)*I*S,ee(h.z,_.z,U)+z.z*Math.sin(U*Math.PI))))},Jt=W(256,256,(h,_)=>{let S=h.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(.18,"rgba(255,255,255,.45)"),S.addColorStop(.5,"rgba(255,255,255,.1)"),S.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=S,h.fillRect(0,0,_,_)}),jt=(h,_,S)=>{let T=new Ei(new pi({map:Jt,color:h,blending:je,transparent:!0,depthWrite:!1,depthTest:!1}));return T.scale.setScalar(_),S.add(T),T},Me=W(32,256,(h,_,S)=>{let T=h.createLinearGradient(0,0,0,S);T.addColorStop(0,"rgba(255,255,255,0)"),T.addColorStop(1,"rgba(255,255,255,.9)"),h.fillStyle=T;let I=h.createLinearGradient(0,0,_,0);h.fillRect(0,0,_,S),I.addColorStop(0,"rgba(0,0,0,1)"),I.addColorStop(.5,"rgba(0,0,0,0)"),I.addColorStop(1,"rgba(0,0,0,1)"),h.globalCompositeOperation="destination-out",h.fillStyle=I,h.fillRect(0,0,_,S),h.globalCompositeOperation="source-over"}),Qe=null,X=null,bt=null,ut=[],ft=[],Dt=[],ue=()=>{ve(),zt&&(r.remove(zt),zt.geometry.dispose());let h=ma(7),_=[],S=[],T=[],I=(P,q,V,rt,it)=>{_.push(P,.04,q),S.push(h(),h(),rt,V),T.push(it)};Lt.forEach((P,q)=>{let V=ct[P.id],rt=h()*.5-.25,it=Math.cos(rt),dt=Math.sin(rt);for(let Ht=0;Ht<430;Ht++){let Bt=h()<.74,fe=h()*6.283,_e=Math.pow(h(),.75)*5.6,Wt=Math.cos(fe)*_e*1.1,Ze=Math.sin(fe)*_e;Bt&&(h()<.5?Wt=Math.round(Wt/.72)*.72:Ze=Math.round(Ze/.72)*.72),I(V.x+Wt*it-Ze*dt,V.z+Wt*dt+Ze*it,.09+h()*h()*.26,h()<.32?1:0,q)}}),$.forEach(P=>{for(let q=0;q<300;q++){let V=h()*6.283,rt=1+Math.pow(h(),.8)*7;I(P.x+Math.cos(V)*rt*1.2,P.z+Math.sin(V)*rt*.8,.07+h()*h()*.2,h()<.5?1:0,-2)}});for(let P=0;P<5200;P++){let q=h(),V=(Math.floor(h()*26)-12.5)*17,rt=(Math.floor(h()*44)-14)*17,it=q<.7?5:22,dt=(h()+h()+h()-1.5)*it,Ht=(h()+h()+h()-1.5)*it,Bt=V+dt+Math.sin(rt)*6,fe=rt+Ht+Math.cos(V)*6;h()<.5?Bt=Math.round(Bt/.9)*.9:fe=Math.round(fe/.9)*.9,!(Lt.some(_e=>Math.hypot(Bt-ct[_e.id].x,fe-ct[_e.id].z)<6)||Math.abs(Bt-1.6)<(fe>505?60:13)&&fe>300)&&I(Bt,fe,.1+h()*h()*.3,h()<.22?1:0,-2)}for(let P=0;P<3e3;P++){let q=Math.floor(h()*30),V=Math.sin(q*71.3+4)*43758.5,rt=Math.sin(q*23.9+2)*24634.6,it=(V-Math.floor(V)-.46)*200,dt=330+(rt-Math.floor(rt))*175,Ht=Math.pow(h(),1.4)*11,Bt=h()*6.283,fe=it+Math.cos(Bt)*Ht*1.3,_e=dt+Math.sin(Bt)*Ht;h()<.5?fe=Math.round(fe/.9)*.9:_e=Math.round(_e/.9)*.9,!(Math.abs(fe-1.6)<14||_e>512)&&I(fe,_e,.1+h()*h()*.3,h()<.25?1:0,-2)}for(let P=0;P<7;P++){let q=-120+P*40,V=h()*.5-.25;for(let rt=0;rt<210;rt++){let it=60-rt*.8;I(q+Math.sin(it*.05+P*1.7)*12+V*it+(h()-.5)*.5,it,.13+h()*.08,.12,-2)}}for(let P=0;P<2600;P++){let q=Math.floor(h()*34),V=Math.sin(q*91.7)*43758.5,rt=Math.sin(q*37.3)*24634.6,it=(V-Math.floor(V)-.5)*190,dt=(rt-Math.floor(rt))*130-82,Ht=Math.pow(h(),1.5)*8,Bt=h()*6.283,fe=it+Math.cos(Bt)*Ht*1.3,_e=dt+Math.sin(Bt)*Ht;h()<.5?fe=Math.round(fe/.8)*.8:_e=Math.round(_e/.8)*.8,I(fe,_e,.08+h()*h()*.26,h()<.25?1:0,-2)}for(let P=0;P<9;P++){let q=(h()-.5)*240,V=h()*1.2-.6;if(!(Math.abs(q)<34))for(let rt=0;rt<150;rt++){let it=470-rt*4.4+h();I(q+Math.sin(it*.012+P)*26+V*it*.2,it,.16,.1,-2)}}let z=new We;z.setAttribute("position",new re(_,3)),z.setAttribute("a",new re(S,4)),z.setAttribute("own",new re(T,1)),zt=new ur(z,wt),zt.frustumCulled=!1,r.add(zt),[bt,...ut.map(P=>P.m),...ft.map(P=>P.m),...Dt.map(P=>P.m)].forEach(P=>{P&&(r.remove(P),P.geometry.dispose(),P.material.dispose())});let U=Qe=[];$.forEach((P,q)=>{if(U.push(Mt(P.x,.25,P.z)),q<7){let V=$[q+1];U.push(Mt((P.x+V.x)/2,2.2,(P.z+V.z)/2))}}),X=new Xn(U,!1,"catmullrom",.5),bt=k(new cn(X,420,.1,8),Re("#7fc0ff",2.6),r),bt.frustumCulled=!1,bt.material.uniforms.rp.value=0,bt.material.uniforms.sp.value=0;let G=(P,q,V,rt,it,dt)=>{let Ht=ge(ct[P],ct[q],V,rt),Bt=k(new cn(Ht,60,.1,6),Re(it,dt),r);return Bt.material.uniforms.rp.value=Math.max(1,Math.round(Ht.getLength()/9)),Bt.material.uniforms.sp.value=5/Ht.getLength(),Bt.frustumCulled=!1,{a:P,b:q,m:Bt,on:0}},H=t.route;ut=H.slice(1).map((P,q)=>G(H[q],P,.12,0,"#6fb8ff",1.2)),ft=t.links.map(([P,q])=>{let V=G(P,q,.08,.8,"#7ea3cf",.7);return V.m.material.uniforms.sp.value=0,V}),Dt=Lt.map(P=>{let q=k(new cn(new _s(Mt($[Ot[P.id]].x,.1,$[Ot[P.id]].z),Mt(ct[P.id].x,.1,ct[P.id].z)),20,.1,5),Re("#ffd0a0",.6),r);return q.material.uniforms.sp.value=0,q.frustumCulled=!1,{id:P.id,m:q}})},Le=(h,_)=>{let S=new he;r.add(S);let T={g:S,grow:0,seen:1,big:_};return T.halo=jt(h,13,S),T.halo.position.y=.6,T.core=jt("#ffffff",3.6,S),T.core.position.y=.5,T.rings=[1.5,2.1].map((I,z)=>{let U=k(new kn(I,.035-.012*z,6,90),new He({color:h,transparent:!0,blending:je,depthWrite:!1}),S);return U.rotation.x=Math.PI/2,U.position.y=.05,U}),T.beam=new Ei(new pi({map:Me,color:h,blending:je,transparent:!0,depthWrite:!1})),T.beam.center.set(.5,0),T.beam.scale.set(.7,7,1),S.add(T.beam),T},sn={};Lt.forEach(h=>{sn[h.id]=Le("#a9d4ff",0)});let bn=x.map(()=>Le("#ffd2a0",1)),ze=W(64,256,(h,_,S)=>{let T=h.createLinearGradient(0,0,0,S);T.addColorStop(0,"rgba(255,255,255,0)"),T.addColorStop(.12,"rgba(255,255,255,.9)"),T.addColorStop(.6,"rgba(255,255,255,.5)"),T.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=T,h.fillRect(0,0,_,S);let I=h.createLinearGradient(0,0,_,0);I.addColorStop(0,"rgba(0,0,0,1)"),I.addColorStop(.1,"rgba(0,0,0,.15)"),I.addColorStop(.5,"rgba(0,0,0,.35)"),I.addColorStop(.9,"rgba(0,0,0,.15)"),I.addColorStop(1,"rgba(0,0,0,1)"),h.globalCompositeOperation="destination-out",h.fillStyle=I,h.fillRect(0,0,_,S),h.globalCompositeOperation="source-over"}),Ai=x.map(()=>{let h=k(new Nn(1,1),new He({map:ze,color:"#3f7fc8",transparent:!0,blending:je,depthWrite:!1,opacity:0}),r);return h.rotation.x=-Math.PI/2,h.position.y=.02,h.renderOrder=-5,h}),Fn=new he;r.add(Fn);let ki=1.6,_i=556,Qi=(h,_,S)=>{let T=document.createElement("canvas");T.width=h,T.height=_,S(T.getContext("2d"),h,_);let I=new Ja(T);return I.colorSpace=di,I.anisotropy=8,I},ga=(h,_,S)=>{let T=[],I=[],z=[];for(let H=0;H<=h;H++){let P=H/h,q=S(P);for(let V=0;V<=_;V++){let rt=V/_*6.28318;T.push(Math.sin(rt)*q.rx,q.y+Math.cos(rt)*q.ry,q.z),I.push(P,V/_)}}for(let H=0;H<h;H++)for(let P=0;P<_;P++){let q=H*(_+1)+P,V=q+_+1;z.push(q,q+1,V,q+1,V+1,V)}let U=new We;U.setAttribute("position",new re(T,3)),U.setAttribute("uv",new re(I,2)),U.setIndex(z),U.computeVertexNormals();let G=U.attributes.normal;for(let H=0;H<=h;H++){let P=H*(_+1),q=P+_,V=G.getX(P)+G.getX(q),rt=G.getY(P)+G.getY(q),it=G.getZ(P)+G.getZ(q),dt=Math.hypot(V,rt,it)||1;[P,q].forEach(Ht=>G.setXYZ(Ht,V/dt,rt/dt,it/dt))}return U},zs="#e9eef5",Hs="#0b2550",ks="#c98d62",Ri=(h={})=>new _n({color:zs,metalness:.15,roughness:.28,clearcoat:1,clearcoatRoughness:.08,side:fn,...h}),_r=new _n({color:"#12356f",metalness:0,roughness:.34,clearcoat:.7,clearcoatRoughness:.12,envMapIntensity:.22,side:fn}),Vs=p(ks,.22),vs=new Kn({color:"#0a1020",roughness:.5,metalness:.4}),tf={jet:{v:.35},rocket:{v:.35}},ho=h=>Qi(2048,1024,(_,S,T)=>{_.fillStyle=h?"#000":zs,_.fillRect(0,0,S,T);let I=U=>{U(1),U(-1)},z=(U,G)=>(G>0?U:360-U)/360*T;h||I(U=>{_.fillStyle=Hs,_.beginPath(),_.moveTo(0,z(122,U)),_.bezierCurveTo(S*.18,z(122,U),S*.3,z(118,U),S*.55,z(112,U)),_.bezierCurveTo(S*.75,z(106,U),S*.85,z(70,U),S,z(28,U)),_.lineTo(S,T/2),_.lineTo(0,T/2),_.fill(),_.strokeStyle=ks,_.lineWidth=9,_.beginPath(),_.moveTo(0,z(116,U)),_.bezierCurveTo(S*.18,z(116,U),S*.3,z(112,U),S*.55,z(106,U)),_.bezierCurveTo(S*.75,z(100,U),S*.85,z(64,U),S,z(20,U)),_.stroke()}),I(U=>{for(let G=0;G<8;G++){let H=S*(.235+G*.047),P=z(82,U);_.fillStyle=h?"#ffd9a6":"#141c2c",_.beginPath(),_.ellipse(H,P,25,26,0,0,7),_.fill(),h||(_.strokeStyle="#b9c4d2",_.lineWidth=4,_.stroke())}_.fillStyle=h?"#274a72":"#0c1424",_.beginPath(),_.moveTo(S*.078,z(4,U)),_.lineTo(S*.078,z(38,U)),_.quadraticCurveTo(S*.083,z(62,U),S*.106,z(66,U)),_.lineTo(S*.15,z(67,U)),_.quadraticCurveTo(S*.157,z(58,U),S*.146,z(50,U)),_.lineTo(S*.121,z(30,U)),_.lineTo(S*.114,z(4,U)),_.fill(),h||(_.strokeStyle=zs,_.lineWidth=7,_.beginPath(),_.moveTo(S*.112,z(36,U)),_.lineTo(S*.097,z(66,U)),_.stroke())})}),b=h=>{let S=Math.pow(Math.sin(De(h/.3)*Math.PI/2),.72),T=1-.93*Math.pow(gt(.56,1.02,h),1.1),I=.74*S*T+.004;return{rx:I*.96,ry:I,y:-.2*Math.pow(1-De(h/.3),2)+.5*Math.pow(gt(.5,1,h),1.3),z:(h-.45)*10}},Y=()=>{let h=new he,_=10,S=V=>{let rt=Math.pow(Math.sin(De(V/.3)*Math.PI/2),.72),it=1-.93*Math.pow(gt(.56,1.02,V),1.1),dt=.74*rt*it+.004;return{rx:dt*.96,ry:dt,y:-.2*Math.pow(1-De(V/.3),2)+.5*Math.pow(gt(.5,1,V),1.3),z:(V-.45)*_}},T=ho(!0),I=k(ga(110,64,S),Ri({color:"#ffffff",map:ho(!1),emissive:"#ffffff",emissiveMap:T,emissiveIntensity:1.1}),h);h.userData.body=I.material;let z=(V,rt,it,dt=.035)=>{let Ht=new ii;return V.forEach((Bt,fe)=>fe?Ht.lineTo(Bt[0],Bt[1]):Ht.moveTo(Bt[0],Bt[1])),Ht.closePath(),k(new Ti(Ht,{depth:rt,bevelEnabled:!0,bevelThickness:dt,bevelSize:dt*1.6,bevelSegments:4}),it,h)};[1,-1].forEach(V=>{let rt=z([[V*.3,-.5],[V*5.1,2.35],[V*5.35,2.7],[V*5.35,3.15],[V*1.6,2.05],[V*.3,2.2]],.05,Ri());rt.rotation.x=Math.PI/2,rt.position.y=-.34,rt.rotation.y=V*.075;let it=k(new cn(new _s(Mt(V*.5,-.36,-.42),Mt(V*5.14,.02,2.36)),2,.035,8),Vs,h),dt=new ii;dt.moveTo(0,0),dt.lineTo(.62,0),dt.lineTo(1.02,1.05),dt.lineTo(.72,1.05),dt.closePath();let Ht=k(new Ti(dt,{depth:.035,bevelEnabled:!0,bevelThickness:.02,bevelSize:.03,bevelSegments:3}),_r,h);Ht.rotation.y=-Math.PI/2,Ht.position.set(V*5.36,.03,2.6),Ht.rotation.order="ZYX",Ht.rotation.z=-V*.22;let Bt=new he;Bt.position.set(V*1.17,.36,2.35),h.add(Bt);let fe=[[.3,-1.02],[.37,-1.08],[.42,-1],[.47,-.6],[.47,0],[.41,.6],[.3,1.06],[.27,1.06],[.27,.8]].map(an=>new pt(an[0],an[1])),_e=k(new dr(new fr(fe).getPoints(50),48),Ri(),Bt);_e.rotation.x=Math.PI/2;let Wt=k(new kn(.375,.045,12,60),Vs,Bt);Wt.position.z=-1.05;let Ze=k(new Ns(.33,40),vs,Bt);Ze.position.z=-.8,Ze.rotation.y=Math.PI;let ce=new he;ce.position.z=-.84,Bt.add(ce);{let an=new Za(new xn(.05,.29,.012),p("#8f9bb0",.3),14),Ee=new gn;for(let ci=0;ci<14;ci++){let wr=ci/14*6.283;Ee.position.set(Math.sin(wr)*.17,Math.cos(wr)*.17,0),Ee.rotation.set(0,.5,-wr,"ZYX"),Ee.updateMatrix(),an.setMatrixAt(ci,Ee.matrix)}an.frustumCulled=!1,ce.add(an)}let Ie=k(new Qa(.09,.2,20),Vs,Bt);Ie.rotation.x=-Math.PI/2,Ie.position.z=-.92;let Ve=k(new xn(.55,.1,1.1),Ri(),Bt);Ve.position.x=-V*.5;let nn=k(new Ns(.27,36),new He({color:"#8fc4ff",transparent:!0,blending:je,depthWrite:!1,side:fn}),Bt);nn.position.z=1;let un=jt("#6fb4ff",1.9,Bt);un.position.z=1.15,un.material.depthTest=!0,(h.userData.hot||=[]).push([nn,un]),(h.userData.fans||=[]).push(ce)});let U=new ii;U.moveTo(2.5,.5),U.lineTo(4.25,2.55),U.lineTo(5.15,2.55),U.lineTo(4.85,.55),U.closePath();let G=k(new Ti(U,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:4}),_r,h);G.rotation.y=-Math.PI/2,G.position.x=.03,[1,-1].forEach(V=>{let rt=z([[0,4.15],[V*1.9,4.95],[V*1.95,5.35],[0,5.2]],.03,Ri(),.025);rt.rotation.x=Math.PI/2,rt.position.y=2.6});let H=new he;h.add(H),[[0,-3,.17],[.95,1,.23],[-.95,1,.23]].forEach(([V,rt,it])=>{k(new An(.045,.045,1,12),p("#c3cbd8",.25),H).position.set(V,-.95,rt),[-.09,.09].forEach(Ht=>{let Bt=k(new kn(it-.06,.07,12,28),vs,H);Bt.rotation.y=Math.PI/2,Bt.position.set(V+Ht,-1.42+it*.85,rt)})}),h.userData.gear=H;let P=[["#ff5a4a",-5.4,.1,2.8],["#4dffa8",5.4,.1,2.8],["#ffffff",0,2.75,5.2],["#ff5a4a",0,.82,.2]].map(([V,rt,it,dt])=>{let Ht=jt(V,.9,h);return Ht.position.set(rt,it,dt),Ht.material.depthTest=!0,Ht});h.userData.nav=P;let q=jt("#fff3dc",1.6,h);return q.position.set(0,-.75,-3.3),q.material.depthTest=!0,h.userData.lamp=q,h},Q=h=>Qi(1024,2048,(_,S,T)=>{_.fillStyle=h?"#000":zs,_.fillRect(0,0,S,T),h||(_.fillStyle=Hs,_.fillRect(S*.8,0,S*.2,T),_.fillRect(0,0,S*.035,T),_.fillStyle=ks,_.fillRect(S*.785,0,S*.012,T),_.fillRect(S*.36,0,S*.007,T),_.fillStyle="#c4cedb",_.fillRect(S*.56,0,S*.003,T),_.save(),_.strokeStyle="#0a5cc0",_.lineWidth=16,[0,1].forEach(I=>{_.beginPath();for(let z=0;z<=60;z++){let U=.42+z/60*.32,G=.25+I*.5+Math.sin(z/60*5.4)*.035;z?_.lineTo(U*S,G*T):_.moveTo(U*S,G*T)}_.stroke()}),_.restore()),[.25,.75,.1,.9].forEach((I,z)=>{let U=S*.285,G=z<2?1:.8;_.fillStyle=h?z<2?"#ffd9a6":"#7fb8ff":"#0c1424",_.beginPath(),_.ellipse(U,I*T,22*G,74*G,0,0,7),_.fill(),h||(_.strokeStyle=ks,_.lineWidth=7,_.stroke())})}),tt=W(128,512,(h,_,S)=>{for(let T=0;T<S;T++){let I=T/S,z=_*(.1+.34*Math.pow(I,.6)),U=Math.pow(1-I,1.5),G=h.createLinearGradient(_/2-z,0,_/2+z,0),H=(q,V,rt)=>q.map((it,dt)=>Math.round(it+(V[dt]-it)*rt)).join(","),P=I<.3?H([255,246,230],[255,208,145],I/.3):H([255,208,145],[226,120,78],(I-.3)/.7);G.addColorStop(0,`rgba(${P},0)`),G.addColorStop(.5,`rgba(${P},${U.toFixed(3)})`),G.addColorStop(1,`rgba(${P},0)`),h.fillStyle=G,h.fillRect(_/2-z,T,z*2,1.2)}}),J=()=>{let h=new he,_=13,T=k(ga(100,72,z=>{let U=1.12*Math.pow(Math.sin(De(z/.36)*Math.PI/2),.66)+.004;return{rx:U,ry:U,y:0,z:-(z-1)*_}}),Ri({color:"#ffffff",map:Q(!1),emissive:"#ffffff",emissiveMap:Q(!0),emissiveIntensity:1.1}),h);T.rotation.x=-Math.PI/2,T.position.y=1.5,h.userData.body=T.material,[0,1,2,3].forEach(z=>{let U=new ii;U.moveTo(1,5.4),U.quadraticCurveTo(1.5,3.6,2.5,2.4),U.lineTo(2.55,.5),U.lineTo(2.3,.5),U.quadraticCurveTo(1.8,1.6,1,1.7),U.closePath();let G=k(new Ti(U,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:4}),_r,h);G.rotation.y=z*Math.PI/2+Math.PI/4,k(new An(.13,.2,.22,20),Vs,h).position.set(Math.cos(-(z*Math.PI/2+Math.PI/4))*2.42,.42,Math.sin(-(z*Math.PI/2+Math.PI/4))*2.42)}),[[0,0,1],[.55,0,.62],[-.55,0,.62],[0,.55,.62],[0,-.55,.62]].forEach(([z,U,G])=>{k(new dr([[.16,.75],[.2,.5],[.34,.16],[.44,0]].map(q=>new pt(q[0]*G*1.15,q[1])),36),new _n({color:"#9a7355",metalness:1,roughness:.3,side:fn}),h).position.set(z,.72,U);let P=jt("#ffb066",1.6*G,h);P.position.set(z,.72,U),P.material.depthTest=!0,(h.userData.hot||=[]).push(P)});let I=new Ei(new pi({map:tt,color:"#ffffff",blending:je,transparent:!0,depthWrite:!1}));return I.center.set(.5,1),I.scale.set(3.4,0,1),I.position.y=1.2,I.material.rotation=0,h.add(I),h.userData.plume=I,h},It=()=>{let h=new he,_=[],S=(P,q,V)=>_.push([P,q,V]),T=17,I=1.05;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([P,q],V,rt)=>{S(Mt(P*I,0,q*I),Mt(P*I,T,q*I),.075);let it=rt[(V+1)%4];for(let dt=0;dt<9;dt++){let Ht=dt*T/9,Bt=(dt+1)*T/9;S(Mt(P*I,Bt,q*I),Mt(it[0]*I,Bt,it[1]*I),.045),S(Mt((dt%2?it[0]:P)*I,Ht,(dt%2?it[1]:q)*I),Mt((dt%2?P:it[0])*I,Bt,(dt%2?q:it[1])*I),.035)}}),[9.6,13.1].forEach(P=>{S(Mt(-1,P,.3),Mt(-3.1,P,.3),.06),S(Mt(-1,P,-.3),Mt(-3.1,P,-.3),.06),S(Mt(-1,P+.6,0),Mt(-3.1,P+.1,0),.05)});let z=new Za(new An(1,1,1,6),new Kn({color:"#51607a",metalness:.7,roughness:.45}),_.length),U=new gn,G=Mt(0,1,0);_.forEach(([P,q,V],rt)=>{let it=q.clone().sub(P),dt=it.length();U.position.copy(P).addScaledVector(it,.5),U.quaternion.setFromUnitVectors(G,it.normalize()),U.scale.set(V,dt,V),U.updateMatrix(),z.setMatrixAt(rt,U.matrix)}),z.frustumCulled=!1,h.add(z);let H=k(new An(.03,.05,2.6,8),vs,h);return H.position.y=T+1.3,h.userData.red=[jt("#ff5040",1.5,h)],h.userData.red[0].position.y=T+2.6,h.userData.red[0].material.depthTest=!0,[4,8,12,16].forEach((P,q)=>{let V=jt("#ffe2b8",.8,h);V.position.set(-1.05,P,1.05),V.material.depthTest=!0}),h},Gt=[];for(let h=0;h<16;h++){let _=new Ei(new pi({map:Jt,color:h%3?"#8d9dbb":"#d9a27c",transparent:!0,depthWrite:!1,opacity:0}));r.add(_),_.visible=!1,Gt.push(_)}let Rt=Y(),Nt=J(),oe=It(),Qt=new he,te=new he;r.add(Qt,te),te.add(Rt);let ye=Mt(-4.7,1.42,578),ne=Mt(33,0,468);Nt.scale.setScalar(1.12),Nt.position.copy(ne),Nt.position.y=.5,r.add(Nt),oe.position.set(ne.x+5,0,ne.z-.4),Qt.add(oe);let tn=k(new An(10.4,11,.9,72),new Kn({color:"#1a2438",roughness:.55,metalness:.3}),Qt);tn.position.set(ne.x,.45,ne.z);let Rn=k(new kn(10.4,.12,8,120),St("#ffc27f"),Qt);Rn.rotation.x=Math.PI/2,Rn.position.set(ne.x,.95,ne.z);let Ue=new he;r.add(Ue),Ue.scale.y=-1;let ie=Rt.clone(!0),vn=Nt.clone(!0),Fe=oe.clone(!0);Ue.add(ie),D.material.depthWrite=!1;let Cn=k(new Nn(300,230),new Be({transparent:!0,depthWrite:!1,uniforms:{...At,on:{value:1},l1:{value:0},l2:{value:0},l3:{value:0}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${ht}varying vec3 w;uniform float on,l1,l2,l3;void main(){vec2 q=w.xz;float n=fb(q*.35),n2=fb(q*2.2);vec2 a=(q-vec2(${ye.x.toFixed(1)},${ye.z.toFixed(1)}))/vec2(9.,7.),b=(q-vec2(${ne.x.toFixed(1)},${ne.z.toFixed(1)}))/vec2(24.,16.);float g1=exp(-dot(a,a)*1.5)*l1,g2=exp(-dot(b,b)*1.5)*l2;vec3 c=vec3(.014,.028,.066)*(.7+.6*n)+vec3(.22,.27,.36)*g1*(.55+.5*n2)+vec3(.33,.25,.19)*g2*(.55+.5*n2);vec2 t=abs(fract(q/vec2(9.,9.))-.5);float jn=smoothstep(.496,.5,max(t.x,t.y));c*=1.-.3*jn;vec2 h=(q-vec2(-2.6,583.))/vec2(3.4,2.6);c+=vec3(.52,.30,.13)*exp(-dot(h,h)*1.4)*l3*(.6+.4*n2);float al=mix(.975,.86,smoothstep(.46,.66,n))*on;float ed=smoothstep(105.,60.,length((q-vec2(4.,560.))*vec2(.7,1.)));gl_FragColor=vec4(pow(c,vec3(1.35)),al*ed);}`}),Qt);Cn.rotation.x=-Math.PI/2,Cn.position.set(4,.015,560),Cn.renderOrder=-4;let vi=new ua("#dfeaff",0,60,.5,.8,0),Pn=new ua("#ffdcb0",0,400,.42,.8,0),ys=new ua("#8fbcff",0,80,.7,.9,0);vi.position.set(-6,13,594),vi.target.position.copy(ye),Pn.position.set(ne.x-46,34,ne.z+62),Pn.target.position.set(ne.x,16,ne.z),ys.position.set(10,12,556),ys.target.position.copy(ye),[vi,Pn,ys].forEach(h=>r.add(h,h.target));let en=(h,_,S,T,I,z,U,G)=>{let H=Mt(h,_,S),P=Mt(T,I,z),q=P.clone().sub(H),V=q.length(),rt=k(new An(.12,G,V,40,1,!0),new Be({transparent:!0,depthWrite:!1,side:fn,blending:je,uniforms:{c:{value:ri(U)},o:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float f;uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c*o*pow(clamp(f,0.,1.),1.8)*pow(clamp(u.y,0.,1.),1.6),1.);}"}),Qt);return rt.position.copy(H).addScaledVector(q,.5),rt.quaternion.setFromUnitVectors(Mt(0,-1,0),q.normalize()),rt},Vi=[en(-17,15,556,ye.x-1,0,ye.z,"#9fc4ff",4.2),en(ne.x-7,.2,ne.z-5,ne.x+5,34,ne.z-14,"#ffd2a0",3.4),en(ne.x+8,.2,ne.z-5,ne.x-5,34,ne.z-14,"#a9ccff",3.4),en(ye.x-12,.2,ye.z-14,ye.x-2,34,ye.z-30,"#8fbcff",3.6)],vr=[];for(let h=0;h<14;h++){let _=new Ei(new pi({map:Jt,color:"#b9c9e2",transparent:!0,depthWrite:!1,opacity:0}));Qt.add(_),vr.push({s:_,u:h/14,a:h*2.4})}let yn=Mt(13.8,0,540),_a=2.5,lc=(h,_,S=1)=>{let T=b(h);return Mt(Math.sin(_)*T.rx*S,T.y+Math.cos(_)*T.ry*S,T.z)},Ci=new he;Rt.add(Ci);let Tp=new He({color:"#ffd9a0"}),cc=p("#d9e1ea",.25),wp=new Kn({color:"#2a3752",roughness:.7,metalness:.2});{let h=[],_=[],S=[];for(let G=0;G<=12;G++)for(let H=0;H<=16;H++){let P=lc(.158+.058*G/12,(244+56*H/16)*Math.PI/180,1.012);h.push(P.x,P.y,P.z),_.push(G/12,H/16)}for(let G=0;G<12;G++)for(let H=0;H<16;H++){let P=G*17+H,q=P+16+1;S.push(P,q,P+1,P+1,q,q+1)}let z=new We;z.setAttribute("position",new re(h,3)),z.setAttribute("uv",new re(_,2)),z.setIndex(S);let U=Qi(256,512,(G,H,P)=>{let q=G.createLinearGradient(0,0,H,P);q.addColorStop(0,"#ffe9c6"),q.addColorStop(.55,"#ffc887"),q.addColorStop(1,"#c9824a"),G.fillStyle=q,G.fillRect(0,0,H,P),G.fillStyle="rgba(120,64,26,.55)",G.fillRect(H*.62,P*.12,H*.3,P*.88),G.fillStyle="rgba(255,246,226,.9)",G.fillRect(H*.1,P*.07,H*.8,P*.035),G.strokeStyle="#8a5a34",G.lineWidth=12,G.strokeRect(4,4,H-8,P-8)});Ci.add(new ln(z,new He({map:U,side:fn})))}let Gs=-2.62,uo=Mt(-.62,-.42,Gs),fo=Mt(-2.02,-1.4,Gs);{for(let h=0;h<6;h++){let _=(h+.3)/6,S=k(new xn(.3,.045,.56),wp,Ci);S.position.lerpVectors(uo,fo,_),k(new xn(.012,.014,.52),Tp,Ci).position.copy(S.position).add(Mt(-.152,.012,0))}[-1,1].forEach(h=>{let _=Mt(0,0,h*.31),S=k(new cn(new _s(uo.clone().add(_).add(Mt(0,-.05,0)),fo.clone().add(_).add(Mt(0,-0,0))),2,.03,8),cc,Ci),T=Mt(0,.62,0),I=new Xn([uo.clone().add(_).add(Mt(-.08,.1,0)),uo.clone().add(_).add(Mt(-.1,.66,0)),fo.clone().add(_).add(Mt(.12,.7,0)),fo.clone().add(_).add(Mt(-.05,.02,0))],!1,"catmullrom",.08);k(new cn(I,40,.017,8),cc,Ci)})}let hc=jt("#ffc27f",3.4,Ci);hc.position.set(-.95,.05,Gs),hc.material.depthTest=!0;let po=new fa("#ffc48a",0,11,1.2);Rt.add(po),po.position.set(-2.3,.3,Gs),Rt.userData.stair=Ci;let mo=new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{...At,on:{value:1},go:{value:0},sw:{value:9}},vertexShader:"attribute vec4 a;attribute vec3 col;varying vec3 c;uniform float t,px,on,go,sw;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.x*2.*px/-m.z,2.4,30.);float run=pow(fract(a.y*1.6-t*(.25+go*.55)),8.);c=col*on*smoothstep(a.y,a.y+.05,sw)*(a.z+run*(.35+go*1.6));}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.34,.08,r)*1.5+pow(max(0.,1.-r),2.6)*.5),1.);}"}),uc=(h,_,S,T=1,I=.035)=>{let z=new Xn(h.map(V=>Mt(V[0],I,V[1])),!1,"catmullrom",.5),U=[],G=[],H=80;for(let V=0;V<=H;V++){let rt=z.getPointAt(V/H),it=z.getTangentAt(V/H),dt=-it.z*_/2,Ht=it.x*_/2;if(U.push(rt.x+dt,I,rt.z+Ht,rt.x-dt,I,rt.z-Ht),V<H){let Bt=V*2;G.push(Bt,Bt+1,Bt+2,Bt+1,Bt+3,Bt+2)}}let P=new We;P.setAttribute("position",new re(U,3)),P.setIndex(G);let q=k(P,new He({color:S,transparent:!0,opacity:T,depthWrite:!1,side:fn}),Qt);return q.renderOrder=-3,z};uc([[2.2,604],[2.2,594],[2.2,578],[1.7,556],[1.6,470]],.16,"#c99a3a",.55),uc([[2.2,586],[1,576],[-3.4,571.5]],.13,"#c99a3a",.4);let fc=uc([[7.4,593],[12,576],[22,548],[27,520],[ne.x-1,ne.z+12]],3.4,"#1a2944",.75,.025);{let h=[],_=[],S=[];for(let z=0;z<44;z++){let U=fc.getPointAt(z/43),G=fc.getTangentAt(z/43);[-1,1].forEach(H=>{h.push(U.x-G.z*H*1.9,.12,U.z+G.x*H*1.9),_.push(.17,z/43*.8,.55,1);let P=ri("#ffcf96");S.push(P.r,P.g,P.b)})}let T=new We;T.setAttribute("position",new re(h,3)),T.setAttribute("a",new re(_,4)),T.setAttribute("col",new re(S,3));let I=new ur(T,mo);I.frustumCulled=!1,Qt.add(I)}let ef=new Kn({color:"#e0672c",roughness:.6}),nf=new Kn({color:"#e8edf3",roughness:.6});[[-.4,575.2],[.9,572.6],[-8.9,583.6],[-10.6,580.8]].forEach(([h,_])=>{let S=new he;S.position.set(h,0,_),Qt.add(S),k(new Qa(.13,.56,20),ef,S).position.y=.3,k(new An(.062,.087,.12,20),nf,S).position.y=.34,k(new xn(.36,.04,.36),ef,S).position.y=.02});let ai=new he;ai.position.set(15.5,0,571),ai.rotation.y=-.75,ai.scale.setScalar(.8),Qt.add(ai);{let h=new Kn({color:"#2b5ea8",roughness:.45,metalness:.2}),_=k(new ql(.95,3.3,8,28),nf,ai);_.rotation.x=Math.PI/2,_.position.set(0,1.75,.9),k(new ji(2.1,1.7,1.7,4,.18),h,ai).position.set(0,1.45,-2.4),k(new xn(1.95,.25,6.2),vs,ai).position.set(0,.62,0),k(new xn(1.8,.62,.04),new He({color:"#22436f"}),ai).position.set(0,1.75,-3.26),[[-1,-2.3],[1,-2.3],[-1,1.2],[1,1.2],[-1,2.3],[1,2.3]].forEach(([S,T])=>{let I=k(new An(.46,.46,.3,24),vs,ai);I.rotation.z=Math.PI/2,I.position.set(S*.95,.46,T)}),[-.7,.7].forEach(S=>{let T=jt("#ff4a3a",.55,ai);T.position.set(S,.95,3),T.material.depthTest=!0})}let dc=jt("#ffae4a",1.2,ai);dc.position.set(0,2.5,-2.4),dc.material.depthTest=!0;let Ap=Qi(1024,128,(h,_,S)=>{h.fillStyle="#0a1730",h.fillRect(0,0,_,S);let T=ma(12);for(let I=0;I<74;I++)for(let z=0;z<3;z++)T()<.32||(h.fillStyle=T()<.7?`rgba(255,206,142,${.35+T()*.6})`:`rgba(160,205,255,${.3+T()*.4})`,h.fillRect(12+I*13.6,20+z*34,9,20))}),sf=k(new Nn(78,7),new He({map:Ap}),Qt);sf.position.set(-62,3.5,478),sf.rotation.y=.3;let Ws=new he;Ws.position.set(-22,0,470),Qt.add(Ws);let go=new Kn({color:"#33435f",roughness:.8});k(new An(1.5,2.1,19,24),go,Ws).position.y=9.5,k(new An(4.1,2.9,1.4,12),go,Ws).position.y=19.4,k(new An(4.3,3.8,2.5,12),new He({color:"#7fa9d6"}),Ws).position.y=21.3,k(new An(3.2,4.5,.7,12),go,Ws).position.y=22.9;let pc=jt("#ff5040",3.2,Ws);pc.position.y=26,pc.material.depthTest=!0,[[-31,566],[-30,520],[16,512]].forEach(([h,_],S)=>{k(new An(.09,.16,13,10),go,Qt).position.set(h,6.5,_);let I=jt("#e6f0ff",S?5:6,Qt);I.position.set(h,13,_),I.material.depthTest=!0,I.material.opacity=.85});let va=jt("#ffb97a",60,Qt);va.position.set(ne.x,14,ne.z-8),va.material.depthTest=!0;let Xs=new he;r.add(Xs);let ya=new Kn({color:"#141f36",roughness:.85,metalness:.2}),_o=607;[[-15.5,5.5,621,.5,12,28],[20.5,5.5,621,.5,12,28],[2.5,11.3,621,37,.5,28],[2.5,10.7,_o,37,1.6,.7]].forEach(h=>{k(new xn(h[3],h[4],h[5]),ya,Xs).position.set(h[0],h[1],h[2])});for(let h=0;h<5;h++)k(new xn(36,.35,.3),ya,Xs).position.set(2.5,10.7,609+h*4);let rf=[-1,1].map(h=>{let _=new he;Xs.add(_),_.position.set(2.5,0,_o),k(new xn(18,10,.24),ya,_).position.set(h*9,5,0);for(let S=0;S<12;S++)k(new xn(.12,10,.16),ya,_).position.set(h*(.12+S*1.6),5,.18);return[2.6,7.4].forEach(S=>{k(new xn(18,.2,.18),ya,_).position.set(h*9,S,.18)}),_}),Rp=W(64,256,(h,_,S)=>{let T=h.createLinearGradient(0,0,_,0);T.addColorStop(0,"rgba(255,255,255,0)"),T.addColorStop(.5,"rgba(255,255,255,1)"),T.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=T,h.fillRect(0,0,_,S)}),mc=k(new Nn(1,10),new He({map:Rp,color:"#bcdcff",transparent:!0,blending:je,depthWrite:!1}),Xs);mc.position.set(2.5,5,_o+.32);let vo=k(new Nn(1,12),new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{o:{value:0},g:{value:0}},vertexShader:"varying vec2 u;uniform float g;void main(){u=uv;vec3 p=position;p.x*=g*(1.+(1.-uv.y)*1.5)+.25*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;uniform float o;void main(){float e=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);gl_FragColor=vec4(vec3(.16,.26,.42)*o*e*pow(u.y,1.7),1.);}"}),Xs);vo.rotation.x=-Math.PI/2,vo.position.set(2.5,.05,_o+6);let af=h=>Qi(1024,560,(_,S,T)=>{let I=h==="jet";_.fillStyle="#081d42",_.fillRect(0,0,S,T),_.fillStyle=I?"#ffb35c":"#8cc6ff",_.fillRect(0,0,22,T),_.save(),_.translate(S-150,150),_.strokeStyle=I?"#ffb35c":"#8cc6ff",_.fillStyle=_.strokeStyle,_.lineWidth=15,_.lineCap=_.lineJoin="round",I?(_.rotate(-.5),_.beginPath(),_.moveTo(-84,0),_.lineTo(84,0),_.moveTo(20,0),_.lineTo(-32,-72),_.moveTo(20,0),_.lineTo(-32,72),_.moveTo(-68,0),_.lineTo(-92,-32),_.moveTo(-68,0),_.lineTo(-92,32),_.stroke()):(_.beginPath(),_.moveTo(0,-92),_.quadraticCurveTo(46,-30,34,46),_.lineTo(-34,46),_.quadraticCurveTo(-46,-30,0,-92),_.closePath(),_.stroke(),_.beginPath(),_.moveTo(-34,16),_.lineTo(-66,62),_.moveTo(34,16),_.lineTo(66,62),_.moveTo(0,74),_.lineTo(0,100),_.stroke()),_.restore()}),yr={};[["jet",-.35,591.8,.2],["rocket",5.5,592,-.3]].forEach(([h,_,S,T])=>{let I=new he;I.position.set(_,0,S),I.rotation.y=T,Qt.add(I);let z=k(new ji(1.86,1.05,.12,4,.04),vs,I);z.position.y=.72;let U=document.createElement("canvas"),G=af(h),H=k(new Nn(1.78,.973),new He({map:G}),I);H.position.set(0,.72,.066),[-.7,.7].forEach(q=>{k(new An(.03,.03,.3,10),cc,I).position.set(q,.12,0)});let P=jt(h==="jet"?"#ffb35c":"#8cc6ff",2.7,I);P.position.set(0,.7,-.2),P.material.depthTest=!0,j(H,1.78,.973,1024,560,0,[[h==="jet"?"Take off":"Lift off",74,230,`500 168px ${et}`,"#ffffff"],...(h==="jet"?["See a payment happen,","step by step"]:["Go straight","to the top"]).map((q,V)=>[q,78,372+V*80,`500 62px ${lt}`,"#d5e5fa"])],()=>H.material.color.r*(Ct==="board"?1-gt(.1,.55,mn):1)),yr[h]={g:I,f:H,gl:P,id:h,t:G}});let Cp=()=>Object.values(yr).forEach(h=>{let _=af(h.id);h.f.material.map.dispose(),h.f.material.map=_,h.f.material.needsUpdate=!0}),yo=new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{...At,on:{value:1},go:{value:0},sw:{value:9}},vertexShader:"attribute vec4 a;attribute vec3 col;varying vec3 c;uniform float t,px,on,go,sw;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.x*1.5*px/-m.z,2.2,64.);float run=pow(fract(a.y*1.2-t*(.42+go*1.2)),10.);float lit=smoothstep(a.y,a.y+.03,sw);float pop=exp(-pow((sw-a.y-.03)*9.,2.));c=col*on*lit*(a.z+run*a.w*(1.6+go*2.)+pop*2.5);}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.34,.08,r)*1.5+pow(max(0.,1.-r),2.6)*.55),1.);}"});{let h=[],_=[],S=[],T=(U,G,H,P,q,V)=>{h.push(U,.06,G),_.push(H,(560-G)/150,q*1.5,V);let rt=ri(P);S.push(rt.r,rt.g,rt.b)};for(let U=0;U<60;U++){let G=552-U*4.6;[-1,1].forEach(H=>T(ki+H*9,G,.5,U>50?"#ff9a5c":"#ffe2b8",.9,.5)),U%1===0&&T(ki,G-2,.36,"#e8f3ff",.35,2.4)}for(let U=0;U<17;U++)T(ki-9+U*18/16,551.5,.42,"#59f0b4",.85,0);for(let U=0;U<34;U++)[-1,1].forEach(G=>T(ki+G*13.5,551-U*7,.3,"#4f8dff",.8,0));let I=new We;I.setAttribute("position",new re(h,3)),I.setAttribute("a",new re(_,4)),I.setAttribute("col",new re(S,3));let z=new ur(I,yo);z.frustumCulled=!1,Fn.add(z)}let gc=k(new Nn(19,300),new Be({transparent:!0,depthWrite:!1,uniforms:{on:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float on;void main(){float e=smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x);float g=exp(-pow((u.x-.5)*3.2,2.))*.5+exp(-pow(u.x*9.,2.))+exp(-pow((1.-u.x)*9.,2.));vec3 c=vec3(.010,.022,.055)+vec3(.05,.045,.05)*g*.5;gl_FragColor=vec4(c,e*.86*on*smoothstep(1.,.75,u.y));}"}),Fn);gc.rotation.x=-Math.PI/2,gc.position.set(ki,.03,402);let Pp=[3.2,4.5,6.2].map((h,_)=>{let S=k(new kn(h,[.05,.03,.02][_],6,140),new He({color:["#dff0ff","#7fc0ff","#4f8dff"][_],transparent:!0,blending:je,depthWrite:!1}),Fn);return S.rotation.x=Math.PI/2,S}),Ip=jt("#5fa8ff",11,Fn),Lp=new Nn(1,1),xr=new he;r.add(xr);{let h=ma(9);for(let _=0;_<130;_++){let S=h()*6.283,T=2.5+h()*14,I=new ln(Lp,new He({map:Me,color:h()<.25?"#ffd2a0":"#a9d4ff",blending:je,transparent:!0,depthWrite:!1,side:fn}));I.position.set(Math.cos(S)*T,0,Math.sin(S)*T),I.rotation.y=-S+Math.PI/2,I.scale.set(.05+h()*.05,12+h()*20,1),I.userData={u:h(),v:.7+h()},xr.add(I)}}let of=[0,1,2].map(h=>W(512,320,(_,S,T)=>{let I=ma(31+h*7);for(let z=0;z<46;z++){let U=I()*6.283,G=Math.sqrt(I()),H=S/2+Math.cos(U)*G*S*.33,P=T*.56+Math.sin(U)*G*T*.2-(1-G)*T*.1,q=34+I()*62*(1.15-G),V=_.createRadialGradient(H,P,0,H,P,q),rt=De((T*.62-P)/(T*.3)),it=Math.round(ee(96,255,rt)),dt=Math.round(ee(120,206,rt)),Ht=Math.round(ee(166,176,rt));V.addColorStop(0,`rgba(${it},${dt},${Ht},.36)`),V.addColorStop(1,`rgba(${it},${dt},${Ht},0)`),_.fillStyle=V,_.fillRect(0,0,S,T)}})),lf=[],Gi=ma(5),_c=(h,_,S,T,I,z)=>{let U=new Ei(new pi({map:of[Math.floor(Gi()*3)],transparent:!0,depthWrite:!1,opacity:0}));U.position.set(h,_,S),U.scale.set(T,T*.56,1),U.renderOrder=5,r.add(U),lf.push({m:U,o:I,kind:z,x:h,d:.4+Gi()})};for(let h=0;h<64;h++)_c((Gi()-.5)*230,44+Gi()*9,60+Gi()*230,34+Gi()*40,.8,"sea");for(let h=0;h<26;h++)_c((Gi()-.5)*240,40+Gi()*8,-160+Gi()*220,50+Gi()*50,.85,"sea");[[-62,38,62,46],[66,36,56,44],[-84,26,6,40],[90,24,-8,42],[-30,52,84,26],[44,54,88,24]].forEach(h=>_c(h[0],h[1],h[2],h[3],.5,"wisp")),r.add(Xt);let ts=[10,15,22,30,38.5,61,67,71].map((h,_)=>Mt(0,h,[430,390,350,310,270,204,170,140][_])),Zt=[5.4,8.4,11.4,14.4,17.4,22.4,25.6,28.6],qs=33.6,Dp=Mt(0,6.4,478),Nx=2.2;Ae.risk.scan.visible=!1,Ae.risk.tick.color.set("#ffffff"),Ae.note.far=.9,Ae.net.burst.forEach(h=>{h.visible=!1});let Up={rec:.92,id:.9,risk:.98,plan:1.22,prep:.92,net:.5,note:1.02,pay:1},Np=[0,1,2,3,4,5,6,7].map(h=>{let _=new he;return r.add(_),_.position.copy(ts[h]),k(new kn(7.4,.028,8,200),new He({color:h>4?"#ffd0a0":"#8fc8ff",transparent:!0,blending:je,depthWrite:!1}),_)}),Fp=new Xn([Dp,...ts.map(h=>Mt(-.6,h.y+.3,h.z+12))],!1,"catmullrom",.5),vc=new Xn([Mt(.9,6.4,472.6),Mt(.6,7,455),...ts.map((h,_)=>Mt(.2,h.y-.4,h.z)),Mt(0,60,90),Mt(-30,20,30),Mt($[0].x,1,$[0].z)],!1,"catmullrom",.5),cf=k(new cn(vc,500,.1,8),new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{...At,h:{value:0}},vertexShader:"varying float u;uniform float px;void main(){u=uv.x;vec3 p=position-normal*.1;float d=length((modelViewMatrix*vec4(p,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+normal*max(.03,d*2./px),1.);}",fragmentShader:"varying float u;uniform float h;void main(){float a=step(u,h)*pow(smoothstep(h-.13,h,u),2.2);gl_FragColor=vec4(mix(vec3(.25,.55,1.),vec3(1.),a)*a*1.5,1.);}"}),r);cf.frustumCulled=!1;let xo=new he;r.add(xo),jt("#8cc4ff",5.5,xo),jt("#ffffff",1.5,xo);let Op=(()=>{let h=vc.getLengths(600),_=h[600];return S=>{let T=0,I=1e9;for(let z=0;z<=600;z++){vc.getPointAt(z/600,vt);let U=vt.distanceToSquared(Mt(.2,ts[S].y-.4,ts[S].z));U<I&&(I=U,T=z/600)}return T}})(),Fx=ts.map((h,_)=>Op(_)),yc=1200,xc=W(yc,756,(h,_,S)=>{let T=h.createLinearGradient(0,0,_,S);T.addColorStop(0,"#1466d0"),T.addColorStop(.6,"#0b479f"),T.addColorStop(1,"#0a2f6e"),h.fillStyle=T,h.fillRect(0,0,_,S),h.strokeStyle="rgba(190,222,255,.35)",h.lineWidth=5,h.setLineDash([2,22]),h.lineCap="round",h.beginPath(),h.moveTo(90,520),h.bezierCurveTo(360,160,700,120,1110,250),h.stroke(),h.setLineDash([]),h.fillStyle="#ffd9ae",h.beginPath(),h.arc(1110,250,15,0,7),h.fill(),h.fillStyle="#e2b68c",h.beginPath(),h.roundRect(86,216,150,112,18),h.fill(),h.strokeStyle="rgba(80,42,14,.5)",h.lineWidth=4,[[86,272,236,272],[136,216,136,328],[186,216,186,328]].forEach(I=>{h.beginPath(),h.moveTo(I[0],I[1]),h.lineTo(I[2],I[3]),h.stroke()}),h.textAlign="left"}),Wi=new he;r.add(Wi);{let h=new _n({map:xc,roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.45,emissive:"#ffffff",emissiveMap:xc,emissiveIntensity:.32});k(Qu(2.9,1.827,.16,.06),p("#c98d62",.2),Wi);let _=k(new io(oc(2.86,1.79,.15),12),h,Wi),S=_.geometry.attributes.uv,T=_.geometry.attributes.position;for(let I=0;I<S.count;I++)S.setXY(I,T.getX(I)/2.86+.5,T.getY(I)/1.79+.5);_.position.z=.125,j(_,2.86,1.79,yc,756,0,I=>{let z=String(t.name||"Your name"),U=92;do I.font=`400 ${U}px ${et}`,U-=4;while(I.measureText(z).width>700&&U>40);return[["Platform Studio",84,128,`500 58px ${et}`,"#ffffff"],[z,84,620,I.font,"#ffffff"],[t.item||"Coffee",84,684,`500 40px ${lt}`,"#cfe3fb"],[t.amount||"$4.50",yc-84,676,`500 72px ${lt}`,"#ffffff",1]]},()=>Ct==="seat"?Js()?1:gt(.35,1.1,oi):1-gt(1.2,1.55,Tt))}let jn=new he;r.add(jn),jt("#ffb870",1,jn),jt("#ffffff",1,jn),jn.visible=!1;let Bp=[[-7.5,3.4],[8.2,-1.6],[-9,-2.4],[6.6,4.2],[-6.2,.4],[9.4,1.4],[-10.5,2],[7.2,-3.4],[-8,-4]].map(([h,_],S)=>{let T=new Ei(new pi({map:of[S%3],transparent:!0,depthWrite:!1,opacity:0}));return T.scale.set(11+S%3*3,2.6+S%2*1.1,1),T.renderOrder=6,T.visible=!1,T.userData={x:h,y:_,d:S*.37%1},r.add(T),T}),Ys=new sc(s,new Hn(4,4,{type:mi,samples:4}));Ys.addPass(new rc(r,a));let Mc=new pa(new pt(4,4),.42,.75,.72);Ys.addPass(Mc),Ys.addPass(new ac);let Ce=0,ke=0,xs=Math.min(devicePixelRatio||1,t.maxRatio||1.6),pn=null,Mr=0,Sc=!1,hf=!1,Mo=xs,Zs=[],uf=h=>{Mr=h,xs=h===0?Mo:h===1?Math.min(Mo,Math.max(1,Mo*.8)):Math.min(Mo,.8),Ce&&ff()},ff=()=>{s.setPixelRatio(xs),Ys.setPixelRatio(xs),s.setSize(Ce,ke,!1),Ys.setSize(Ce,ke),Mr>1&&Mc.setSize(Ce*xs*.5,ke*xs*.5),a.aspect=Ce/ke,At.px.value=ke*xs;let h=Ce/ke<.82;h!==pn&&(pn=mt=h,ue(),xi=!0),Xp()},df=()=>{let h=i.clientWidth,_=i.clientHeight;!h||!_||h===Ce&&_===ke||(Ce=h,ke=_,ff())},yi=new he;r.add(yi);let So=1.25,Ec=new Kn({color:"#0a1530",roughness:.78,metalness:.1,envMapIntensity:.4}),zp=new Kn({color:"#0b1732",roughness:.86,metalness:.05,envMapIntensity:.25}),bc=new fa("#7fb8ff",0,4,1.4),Tc=new fa("#ffc48a",0,4,1.4);yi.add(bc,Tc);let $s={jet:null,rocket:null,s:{}},Hp=W(768,384,(h,_,S)=>{h.fillStyle="#04102a",h.fillRect(0,0,_,S),h.strokeStyle="rgba(110,170,240,.16)",h.lineWidth=2;for(let I=1;I<8;I++)h.beginPath(),h.moveTo(I*96,0),h.lineTo(I*96,S),h.stroke();for(let I=1;I<4;I++)h.beginPath(),h.moveTo(0,I*96),h.lineTo(_,I*96),h.stroke();let T=I=>[70+I*90,300-Math.pow(I/7,.8)*210];h.strokeStyle="#6fb8ff",h.lineWidth=7,h.lineCap="round",h.beginPath(),h.moveTo(20,335);for(let I=0;I<8;I++)h.lineTo(...T(I));h.stroke();for(let I=0;I<8;I++)h.fillStyle=I?"#cfe6ff":"#ffb870",h.beginPath(),h.arc(...T(I),I?11:17,0,7),h.fill()}),kp=W(768,384,(h,_,S)=>{h.fillStyle="#04102a",h.fillRect(0,0,_,S);let T=_*.3,I=S/2;h.lineCap="round",[130,96,62].forEach((z,U)=>{h.strokeStyle=["#2f68ad","#4f8dd8","#8cc6ff"][U],h.lineWidth=9,h.beginPath(),h.arc(T,I,z,-2.4+U*.5,1.6+U*.9),h.stroke()}),h.fillStyle="#ffb870",h.beginPath(),h.arc(T,I,16,0,7),h.fill();for(let z=0;z<5;z++)h.fillStyle="#17335f",h.beginPath(),h.roundRect(_*.56,70+z*54,270,22,11),h.fill(),h.fillStyle=z===2?"#ffb870":"#6fb8ff",h.beginPath(),h.roundRect(_*.56,70+z*54,[210,150,236,120,186][z],22,11),h.fill()}),Vp=W(512,512,(h,_)=>{h.fillStyle="#081a3c",h.fillRect(0,0,_,_),h.strokeStyle="#ffffff",h.lineWidth=20,h.lineCap="round",[60,108,156].forEach(S=>{h.beginPath(),h.arc(_*.3,_/2,S,-.72,.72),h.stroke()}),h.fillStyle="#ffffff",h.beginPath(),h.arc(_*.3,_/2,17,0,7),h.fill()}),Gp=W(512,512,(h,_)=>{h.fillStyle="#0c7a48",h.fillRect(0,0,_,_),h.strokeStyle="#ffffff",h.lineWidth=40,h.lineCap=h.lineJoin="round",h.beginPath(),h.moveTo(150,266),h.lineTo(228,342),h.lineTo(368,184),h.stroke()}),Wp=(h,_)=>{let S=new he,T=So*Math.tan(23*Math.PI/180),I=T*_,z=_<.82,U=h==="jet";yi.add(S);let G=-T*(z?.34:.4),H=T*(U?1.06:1),P=I*(U?1.09:z?1:.86),q=I*(U?z?.98:.95:P/I),V=T*(U?.24:.5),rt=Mn=>{let Li=(H+G)/2,Di=(H-G)/2,Ui=U?6:3.4;for(let L=0;L<=160;L++){let K=L/160*6.28318,yt=Math.cos(K),qt=Math.sin(K),de=Math.sign(qt)*Math.pow(Math.abs(qt),2/Ui),be=ee(P,q,(de+1)/2),Oe=Math.sign(yt)*Math.pow(Math.abs(yt),2/Ui)*be;L?Mn.lineTo(Oe,Li+de*Di):Mn.moveTo(Oe,Li+de*Di)}return Mn},it=new ii,dt=I+1.2,Ht=T+1;it.moveTo(-dt,-Ht),it.lineTo(dt,-Ht),it.lineTo(dt,Ht),it.lineTo(-dt,Ht),it.closePath(),it.holes.push(rt(new Us));let Bt=k(new Ti(it,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.028,bevelSegments:6}),Ec,S);Bt.position.z=-So-.06;let fe=rt(new Us).getSpacedPoints(200).map(Mn=>Mt(Mn.x*.972,Mn.y*.966,-So-.02)),_e=k(new cn(new Xn(fe,!0),240,.0042,8,!0),new He({color:U?"#7fb8ff":"#ffb870"}),S);S.userData.rim=_e.material;let Wt=new he;Wt.position.set(0,G-.012,-So+.06),Wt.rotation.x=-.5,S.add(Wt);let Ze=Math.max(I*2.6,1.4),ce=T*1.15;k(new ji(Ze,ce,.1,6,.04),zp,Wt).position.set(0,-ce/2,-.05),k(new xn(Ze,.004,.004),new He({color:"#24579c"}),Wt).position.set(0,-.03,.004);let nn=Math.min(I*.58,.46),un=nn*.5,an=I*.56;[[Hp,-an],[kp,an]].forEach(([Mn,Li])=>{let Di=k(new ji(nn+.03,un+.03,.02,4,.012),Ec,Wt);Di.position.set(Li,-un/2-.075,.004);let Ui=k(new Nn(nn,un),new He({map:Mn,color:"#9fb4d0"}),Wt);Ui.position.set(Li,-un/2-.075,.0155),z&&(Di.visible=Ui.visible=!1)});let Ee=z?.17:.16;k(new ji(Ee+.05,Ee+.05,.05,6,.03),Ec,Wt).position.set(0,-Ee/2-.07,0),k(new Nn(Ee,Ee),new He({map:Vp}),Wt).position.set(0,-Ee/2-.07,.0265);let qi=k(new Nn(Ee,Ee),new He({map:Gp,transparent:!0,opacity:0}),Wt);qi.position.set(0,-Ee/2-.07,.028);let Po=oc(Ee+.035,Ee+.035,.03).getSpacedPoints(90).map(Mn=>Mt(Mn.x,Mn.y-Ee/2-.07,.03)),Zn=k(new cn(new Xn(Po,!0),180,.0042,8,!0),new He({color:"#8cc6ff",transparent:!0}),Wt),In=jt("#5fa8ff",.62,Wt);In.position.set(0,-Ee/2-.07,.03);let Qn=z?14:34,hi=[],Io=[],ss=ma(U?4:8);for(let Mn=0;Mn<Qn;Mn++){let Li=Mn%2?1:-1,Di=Ee/2+.06,Ui=Li*(Di+.02+ss()*Math.max(.02,an-nn/2-Di-.05));hi.push(z?Li*(Ee/2+.07+(Mn>>1)*.024):Ui,z?-.09:-.085-ss()*un,.006);let L=ri(["#6fb8ff","#6fb8ff","#ffb870","#59f0b4"][Math.floor(ss()*4)]);Io.push(L.r,L.g,L.b)}let Ar=new We;Ar.setAttribute("position",new re(hi,3)),Ar.setAttribute("col",new re(Io,3));let Lo=new ur(Ar,new Be({transparent:!0,depthWrite:!1,blending:je,uniforms:{...At,on:{value:1}},vertexShader:"attribute vec3 col;varying vec3 c;uniform float t,px,on;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(2.,.0105*px/-m.z);c=col*on*(.35+.65*step(.25,fract(sin(position.x*91.7+position.y*37.)*43.+t*(.15+.2*fract(position.x*17.)))));}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.62,.3,r)+pow(max(0.,1.-r),2.)*.3),1.);}"}),Wt);return Lo.frustumCulled=!1,Object.assign(S.userData,{dash:Wt,face2:qi,ring:Zn,halo2:In,reader:Mt(0,-Ee/2-.07,.05),hh:T,hw:I,tall:z}),S},Xp=()=>{["jet","rocket"].forEach(h=>{$s[h]&&(yi.remove($s[h]),$s[h].traverse(_=>{_.geometry&&_.geometry.dispose()})),$s[h]=Wp(h,Ce/ke)})},rn={lvl:0,fn:null,sys:null},Ct=t.start==="home"?"home":"dark",qn="jet",hn=0,mn=0,oi=0,Eo=9,Pi=0,Ii=0,es=null,Tt=0,xi=!0,ns=0,xa=0,bo=0,pf=!0,Ms=!1,On=!0,qp=0,is=null,Sr=null,Er=.1,mf=1,Ma=-9,wc=0,br=-1,Sa="",Ac=-1,gf=0,_f=0,Ea=!1,Xi=0,To=!1,li=3.2,Bn=2.3,Yp=6.6,vf=2.9,yf=1.5,ba=5,xf={v:0},Ke={x:0,y:0,a:0,b:0},Pt={p:Mt(0,0,0),l:Mt(0,0,0),f:46,x:0,y:0},Yn={p:Mt(0,0,0),l:Mt(0,0,0),f:{v:0},x:{v:0},y:{v:0}},Pe={p:Mt(0,0,0),l:Mt(0,0,0),f:46,x:0,y:0},Ta=(h,_,S,T,I)=>{let z=2/T,U=z*I,G=1/(1+U+.48*U*U+.235*U*U*U),H=h-_,P=(S.v+z*H)*I;return S.v=(S.v-z*P)*G,_+(H+P)*G},Mf=(h,_,S,T,I)=>["x","y","z"].forEach(z=>{let U={v:S[z]};h[z]=Ta(h[z],_[z],U,T,I),S[z]=U.v}),wa=(h,_,S,T)=>{Pe.l.copy(h),Pe.p.set(h.x+Math.sin(_)*Math.cos(S)*T,h.y+Math.sin(S)*T,h.z+Math.cos(_)*Math.cos(S)*T)},wo=(h,_,S,T)=>{let I=Math.tan(Pe.f*Math.PI/360);return Math.max(h/(I*Ce/ke*S),_/(I*T))},Rc=()=>gt(1.65,1.95,Ce/ke),Ao=(h,_)=>{let S=pn;Pe.f=S?50:42,S?(xt.set(0,0,0),wa(xt,h*.05,1.02-_*.02,wo(24,47,1,.74)),Pe.x=0,Pe.y=-.045):(xt.set(-3,0,-13),wa(xt,h*.06,.6-_*.03,wo(56,20,.87,.8)),Pe.x=.05,Pe.y=-.06)},Zp=(h,_)=>{let S=pn;if(Pe.f=S?46:40,S){let T=rn.fn==null?0:rn.fn,I=x[T].sys.length,z=$[T];xt.set(z.x+8.5,0,z.z+8+(I>2?9:(I-1)*4)),wa(xt,h*.05,.98-_*.02,wo(12.5,8+(I>2?14:I*4.5),1,.6)),Pe.x=0,Pe.y=-.02}else xt.set(0,0,ee(7.5,7,Rc())),wa(xt,h*.045,ee(.98,.84,Rc())-_*.025,wo(58.5,25,.865,ee(.8,.74,Rc()))),Pe.x=.056,Pe.y=-.1},$p=()=>{let h=Ke.a,_=Ke.b;rn.sys?(Pe.f=40,xt.copy(ct[rn.sys]),xt.y=.4,wa(xt,0,.98,11),Pe.x=0,Pe.y=-.06):rn.lvl?Zp(h,_):Ao(h,_)},Aa=0,Sf=(h,_)=>{let S=pn,T=Js()?1:gt(1.5,5.2,hn),I=Js()?0:Math.sin(hn*5.2)*.025*gt(1.5,2.2,hn)*(1-gt(4.2,5.2,hn));Pt.f=S?ee(62,66,T):ee(44,40,T),S?(Pt.p.set(ee(2.5,-.6,T)+h*.4,2.1+I-_*.2,ee(618,603,T)),Pt.l.set(ee(2.5,-1.2,T),1.6,545)):(Pt.p.set(ee(2.5,2,T)+h*.5+Aa*.8,1.95+I-_*.2,ee(618,600.4,T)),Pt.l.set(ee(2.5,3,T)+h*1.2+Aa*3.2,ee(3.6,5.4,T),545)),Pt.x=0,Pt.y=0},Ef=Mt(0,0,0),Cc=Mt(0,0,0),Tr=Mt(0,0,0),Ra=Mt(0,0,0),Pc=(h,_)=>{qn==="jet"?(Tr.set(ki+h*.03,2.15-_*.015,_i-2),Ra.set(ki+h*.6,2.55-_*.3,_i-60)):(Tr.set(yn.x-4+h*.03,13-_*.015,yn.z),Ra.set(yn.x-7+h*.6,10.2-_*.4,yn.z-38))},Jp=()=>{let h=Ke.a,_=Ke.b;if(Ct==="dark"||Ct==="apron"){Sf(h,_);return}if(Ct==="board"){if(Sf(h,_),qn==="jet"){let q=gt(0,1.15,mn),V=gt(.95,2.1,mn);vt.set(-3.7,.35,Gs-.15),Rt.localToWorld(vt),Pt.p.lerp(vt,q),vt.set(-.25,.28,Gs),Rt.localToWorld(vt),Pt.p.lerp(vt,V),Pt.p.y+=Js()?0:Math.abs(Math.sin(mn*7))*.03*q*(1-V),vt.set(.6,.12,Gs),Rt.localToWorld(vt),Pt.l.lerp(vt,gt(0,.8,mn)),Pt.f=ee(Pt.f,46,q);return}let G=De(mn/1.75),H=G*G*(3-2*G),P=gt(1.45,2.75,mn);fc.getPointAt(De(H),Cc),Cc.y=2.1,vt.copy(Pt.p),Pt.p.lerp(Cc,gt(0,.7,mn)),Ef.set(ne.x+7.2,27,ne.z+9),Pt.p.lerp(Ef,P),vt.set(ne.x,ee(15,27,P),ne.z),Pt.l.lerp(vt,gt(0,.8,mn)),Pt.f=ee(Pt.f,50,gt(.2,.9,mn)*(1-P*.5));return}if(Ct==="seat"||Tt<.9&&(Ct==="fly"||Ct==="rocket")){Pc(h,_),Pt.p.copy(Tr),Pt.l.copy(Ra),Pt.f=46,Pt.x=Pt.y=0;let U=Js()?0:.004*Math.sin(ns*37);Pt.p.y+=U;return}if(Ct==="rocket"){Ao(h,_);let U=Tt-Bn,G=U/li;if(G<.47){Pc(h,_);let H=De(G/.47),P=gt(1.1,2.3,Tt),q=Js()?0:.018*P*(1+H);Pt.p.copy(Tr).add(se.set(Math.sin(Tt*71)*q,Math.pow(H,2.2)*150+Math.sin(Tt*93)*q,0)),Pt.l.set(Ra.x,Pt.p.y-ee(2.8,30,gt(.05,1,H)),yn.z-38),Pt.f=ee(46,58,H*H),Pt.x=Pt.y=0}else{let H=Tt-Bn-li*.47,P=gt(.35,2.5,H),q=1-Math.pow(1-De(H/1.5),3);Pt.p.copy(Pe.p).add(se.set(0,-16*(1-q),10*(1-P))),Pt.l.set(Pt.p.x,Pt.p.y-5,Pt.p.z-60).lerp(Pe.l,P),Pt.f=ee(58,Pe.f,P),Pt.x=Pe.x*P,Pt.y=Pe.y*P}return}let S=ts.length;if(Tt<Zt[0]){let U=De((Tt-.9)/(Zt[0]-.9)),G=_i-2-442,H=(3*U*U-2*U*U*U)*G+(U*U*U-U*U)*58,P=gt(.42,1,U);Pc(h,_),Pt.p.set(ee(Tr.x,-.6+h*.4,gt(.5,1,U)),ee(Tr.y,ts[0].y+.3,Math.pow(P,1.15)),_i-2-H);let q=Js()?0:(1-gt(.42,.55,U))*gt(0,.2,U)*.012;Pt.p.y+=Math.sin(Tt*47)*q,Pt.l.set(ee(Ra.x,h*.3,P),Pt.p.y+ee(.4,1.6,P)+2.6*Math.sin(De((U-.4)/.5)*Math.PI),Pt.p.z-38),Pt.f=46+5*Math.sin(De(U/.8)*Math.PI),Pt.x=Pt.y=0;return}let T=0;{let U=0;for(;U<S-1&&Tt>=Zt[U+1];)U++;let G=De((Tt-Zt[U])/((Zt[U+1]||qs)-Zt[U]));U===4&&(G=ee(Math.pow(G,2.4),G,.2)),T=1+U+(U<S-1?ee(G,gt(0,1,G),.55):0)}Fp.getPoint(Math.min(1,T/S),Pt.p),Pt.p.x+=h*.4+.25*Math.sin((Tt-Zt[0])*.5),Pt.p.y+=-_*.3+.12*Math.sin((Tt-Zt[0])*.8);let I=De(T/S);Pt.l.set(h*.3,Pt.p.y+ee(1.6,-3.2,gt(.45,.95,I)),Pt.p.z-38),Pt.f=46,Pt.x=Pt.y=0;let z=gt(Zt[7]+1.4,Zt[7]+3.5,Tt);z>0&&(Ao(h,_),Pt.p.lerp(Pe.p,z),Pt.l.lerp(Pe.l,gt(0,1,z)),Pt.f=ee(46,Pe.f,z),Pt.x=Pe.x*z,Pt.y=Pe.y*z)},Js=()=>n.matches,Ic=()=>qn==="jet"?2.15:2.85,Ss=h=>{if(df(),!Ce)return;let _=ns,S=n.matches;S?Ke.a=Ke.b=0:(Ke.a+=(Ke.x-Ke.a)*Math.min(1,h*3),Ke.b+=(Ke.y-Ke.b)*Math.min(1,h*3)),Ct==="board"&&mn>Ic()&&(Ct="seat",oi=0,t.onSeat&&t.onSeat());let T=Ct==="fly",I=Ct==="rocket",z=["dark","apron","board","seat"].includes(Ct),U=I;if((T&&Tt>=qs||U&&Tt>=Yp)&&(Sa=Ct,br=-1,Ct="home",On=!0,Ao(Ke.a,Ke.b),Yn.p.set(0,0,0),Yn.l.set(0,0,0),Yn.f.v=Yn.x.v=Yn.y.v=0),Ct!=="home")Jp();else if($p(),xi||S)Pt.p.copy(Pe.p),Pt.l.copy(Pe.l),Pt.f=Pe.f,Pt.x=Pe.x,Pt.y=Pe.y,Yn.p.set(0,0,0),Yn.l.set(0,0,0),Yn.f.v=Yn.x.v=Yn.y.v=0;else{let L=rn.sys?.3:.42;Mf(Pt.p,Pe.p,Yn.p,L,h),Mf(Pt.l,Pe.l,Yn.l,L,h),Pt.f=Ta(Pt.f,Pe.f,Yn.f,L,h),Pt.x=Ta(Pt.x,Pe.x,Yn.x,L,h),Pt.y=Ta(Pt.y,Pe.y,Yn.y,L,h)}let G=xi||S;xi=!1;let H=z||U&&Tt<Bn+li*.47?0:T?ee(0,.3,gt(Zt[0]-2,Zt[5],Tt))-.1*gt(Zt[7],qs,Tt):.16;Er=G||U?H:Vt(Er,H,h*.25),mf=z||U&&Tt<Bn+li*.47?1:T?1-gt(Zt[0]-1,Zt[4],Tt):0,At.night.value=mf,At.dawn.value=Er,At.t.value=_,a.fov=Pt.f,a.position.copy(Pt.p),a.up.set(0,1,0),a.lookAt(Pt.l);let P=0,q=0;T&&!S&&(Zt.forEach((L,K)=>{if(K>6)return;let yt=(Tt-L-(K===4?2.05:1.25))/(Zt[K+1]-L-(K===4?3.4:1.95));yt>0&&yt<1&&(P=yt,q=K)}),Tt>2.6&&Tt<Zt[0]-.75&&(P=(Tt-2.6)/(Zt[0]-3.35),q=7),P&&a.rotateZ((q%2?1:-1)*(q===7?.028:q>4?.034:.052)*Math.pow(Math.sin(P*Math.PI),2))),hf=P>.35&&P<.5,a.setViewOffset(Ce,ke,Pt.x*Ce,Pt.y*ke,Ce,ke),a.updateMatrixWorld(),Yt.position.copy(a.position);let V=a.position.y;At.far.value=Ct==="home"?ee(95,250,gt(4,60,V)):ee(170,300,gt(0,80,V)),At.dip.value=V/1290,v.lo.value.set("#1a2c55"),v.mi.value.set("#5a8cc8"),v.hi.value.set("#22427e");let rt=pn,it=Ct==="dark"||Ct==="apron"||Ct==="board",dt=U&&Tt<Bn+li*.47,Ht=it||Ct==="seat"||dt||T&&Tt<Zt[0]+3,Bt=S?9:Ct==="dark"?-1:Ct==="apron"?(hn-1.7)*1.1:9,fe=es==="jet"?-1:es==="rocket"?1:0;if(Aa=G?Ct==="apron"?fe:0:Aa+((Ct==="apron"?fe:0)-Aa)*Math.min(1,h*2.6),yo.uniforms.sw.value=Bt,Fn.visible=Ht,Ht){let L=T?1-gt(Zt[0],Zt[0]+3,Tt):1;yo.uniforms.on.value=L,yo.uniforms.go.value=T?1:0,gc.material.uniforms.on.value=L}Pp.forEach(L=>{L.visible=!1}),Ip.visible=!1;let _e=Ct==="dark"?0:Ct==="apron"&&!S?gt(.5,.9,hn):1,Wt=_e,Ze=L=>Ct==="apron"&&!S?gt(3+L*.45,3.12+L*.45,hn)*(hn<3.4+L*.45&&Math.sin(hn*70)>.2?.45:1):Ct==="dark"?0:1,ce=es==="jet"||qn==="jet"&&Ct==="board"?1:.3,Ie=es==="rocket"||qn==="rocket"&&Ct==="board"?1:.3;if(Pi=G?ce:Vt(Pi,ce,h*2),Ii=G?Ie:Vt(Ii,Ie,h*2),Qt.visible=it||dt,Ue.visible=it,it){let L=S?1:Ct==="dark"?0:Ct==="apron"?gt(.85,3.7,hn):1,K=.03+L*17;rf[0].position.x=2.5-K,rf[1].position.x=2.5+K;let yt=S?1:gt(.1,.8,hn);mc.scale.x=.5+L*2,mc.material.opacity=yt*(1-gt(0,.14,L)),vo.material.uniforms.o.value=yt*(1-gt(.08,.5,L)),vo.material.uniforms.g.value=K*2,["jet","rocket"].forEach((de,be)=>{let Oe=yr[de],Ne=de==="jet"?Pi:Ii,Sn=Ze(be);Oe.g.visible=!rt,Oe.f.material.color.setScalar(Sn*(.6+.4*Ne)),Oe.gl.material.opacity=Sn*(.07+.13*Ne)}),ai.visible=va.visible=!0,va.material.opacity=Wt*(.16+.2*Ii)*(Ct==="board"&&qn==="rocket"?1-gt(.7,1.7,mn):1),dc.material.opacity=Math.pow(Math.max(0,Math.sin(_*3.1)),6),pc.material.opacity=.3+.7*Math.pow(.5+.5*Math.sin(_*1.7),4);let qt=Ct==="board"&&qn==="jet"?1-.72*gt(.2,1.1,mn):1;hc.material.opacity=_e*(.28+.4*Pi)*qt*qt,po.intensity=_e*(2.4+2.2*Pi)*qt,vi.intensity*=ee(.45,1,qt),Rt.userData.nav[3].material.opacity*=qt*qt,Cn.material.uniforms.l3.value=_e*(.8+.7*Pi),mo.uniforms.on.value=Wt,mo.uniforms.go.value=Ii,mo.uniforms.sw.value=S?9:Ct==="apron"?(hn-2.6)*1.2:9}else po.intensity=0;Rt.userData.stair.visible=it,oe.scale.setScalar(dt?1:2.35),oe.position.set(dt?yn.x+1.6:ne.x+11.4,0,dt?yn.z-13:ne.z-.8),Xs.visible=it&&(Ct!=="board"||mn<.8),it||(yr.jet.g.visible=yr.rocket.g.visible=ai.visible=va.visible=!1),tn.visible=Rn.visible=it,Gt.forEach((L,K)=>{if(L.visible=dt&&Tt>1.5,!L.visible)return;let yt=(Tt-1.5-K%5*.12)/1.9,qt=K*2.39;L.position.set(Pt.p.x-3+Math.cos(qt)*(4+K*.9),3+Math.sin(qt)*1.4+(1-Math.pow(1-De(yt),2))*(8.5+K%4*1.2),yn.z-13-K%6*2.4),L.scale.setScalar(5+De(yt)*11),L.material.opacity=.62*gt(0,.2,yt)*(1-gt(.65,1,yt))}),Nt.visible=it,[vi,Pn,ys].forEach((L,K)=>{L.intensity=it?[2.1,2.3,1.2][K]*(K===1?Wt:_e):dt&&K===1?1.4:0}),Cn.material.uniforms.l1.value=_e,Cn.material.uniforms.l2.value=Wt,Vi.forEach((L,K)=>{L.visible=!1});let Ve=L=>.5+.5*Math.sin(_*2.4+L);Rt.userData.body.emissiveIntensity=it?1*_e*(.7+.5*Pi):.55,Nt.userData.body.emissiveIntensity=Wt*(.7+.5*Ii),it&&(te.visible=!0,Rt.scale.setScalar(1),te.position.copy(ye),te.rotation.set(0,0,0),te.quaternion.setFromEuler(new Wn(0,_a,0)),Rt.rotation.set(0,0,0),Rt.position.set(0,.008*Math.sin(_*1.4),0),Rt.userData.gear.visible=!0,ie.position.copy(te.position),ie.quaternion.copy(te.quaternion),Nt.position.set(ne.x,.9,ne.z),Nt.rotation.set(0,.5,0),Nt.scale.setScalar(2.5),vn.position.copy(Nt.position),vn.rotation.copy(Nt.rotation),Fe.position.copy(oe.position),Nt.userData.plume.visible=!1,Rt.userData.lamp.visible=!0,Rt.userData.lamp.material.opacity=_e*(.35+.65*Pi),Rt.userData.lamp.scale.setScalar(1.2+1.8*Pi)),Rt.userData.fans&&Rt.userData.fans.forEach(L=>{L.rotation.z=Ct==="board"?_*14:_*(1+9*Pi)}),Rt.userData.hot.forEach(([L,K])=>{let yt=it?_e*(.12+.7*Pi):1;L.material.opacity=yt,K.material.opacity=yt*.75,K.scale.setScalar(it?1.5:2.1+.12*Math.sin(_*31))}),Rt.userData.nav.forEach((L,K)=>{let yt=K>1?Math.pow(Math.max(0,Math.sin(_*2.6+K*2.1)),16):.8;L.material.opacity=(it?_e:1)*yt,L.scale.setScalar(K>1?.4+yt*.75:.6)}),oe.userData.red[0].material.opacity=Wt*(.25+.75*Math.pow(Ve(0),3)),Rn.material.opacity=Wt*(.35+.55*Ii),Nt.userData.hot.forEach((L,K)=>{L.material.opacity=it?Wt*(.1+.75*Ii*(.85+.15*Math.sin(_*19+K))):1,L.scale.setScalar((it?1:2.4)*(K?.9:1.5)*(1+.6*Ii))}),vr.forEach(L=>{let K=(L.u+_*.045*(1+Ii))%1,yt=3+K*16;L.s.position.set(ne.x+Math.cos(L.a)*yt,1.4+K*3.4,ne.z+Math.sin(L.a)*yt*.8+2),L.s.scale.setScalar(4+K*12),L.s.material.opacity=Wt*.16*Math.sin(K*Math.PI)*(.5+Ii)});let nn=Ct==="seat"||dt||T&&Tt<Zt[4]+2.95,un=$s[qn];if(yi.visible=nn&&!!un,["jet","rocket"].forEach(L=>{$s[L]&&($s[L].visible=L===qn)}),Wi.visible=yi.visible&&(Ct==="seat"||Tt<1.7),yi.visible){let L=un.userData,K=Ct==="seat"?-1:Tt,yt=T?gt(1.6,Zt[0],Tt):0,qt=S?0:T?.0016*(1-gt(2.6,4.6,Tt)):dt?.0045*gt(1.1,2.3,Tt):0;yi.position.copy(a.position),yi.quaternion.copy(a.quaternion),un.position.set(Math.sin(_*61)*qt+Ke.a*-.012,Math.sin(_*47)*qt+Ke.b*.008-yt*L.hh*(L.tall?.26:.3),0),un.scale.setScalar(1+yt*(L.tall?.1:.085));let de=Ct==="seat"?gt(.2,1.5,oi):1;bc.position.set(-.5,.1,-.55),Tc.position.set(.55,.3,-.5),bc.intensity=.55*de,Tc.intensity=(.3+(dt?1.1*gt(1.6,2.6,Tt)*(.8+.2*Math.sin(_*43)):0))*de;let be=K>=.62?gt(.62,.78,K):0,Oe=.5+.5*Math.sin(_*3);if(L.face2.material.opacity=be,L.ring.material.color.set(be>.5?"#6ff0b4":"#a9d6ff"),L.ring.material.opacity=de*(be>.5?1:.45+.55*Oe),L.halo2.material.color.set(be>.5?"#3fe08e":"#5fa8ff"),L.halo2.material.opacity=de*(be?.75*(1-gt(1.2,2.2,K))+.12:.25+.35*Oe),L.halo2.scale.setScalar(be?.62+be*.3:.6),Wi.visible){un.updateMatrixWorld(!0);let Ne=K<0?0:gt(0,.5,K),Sn=gt(.95,1.6,K),$e=Ct==="seat"?gt(.7,1.9,oi):1,Ks=S?0:Math.sin(_*1.3)*.006;vt.set(L.tall?.02:L.hw*.33,L.tall?-L.hh*.06+Ks:-L.hh*.16+Ks,-.86),vt.y-=(1-$e)*.55,vt.x+=Ke.a*.02,R.copy(L.reader),L.dash.localToWorld(R),yi.worldToLocal(R),R.z+=.06,R.y+=.035,vt.lerp(R,Ne),vt.y+=Math.sin(Ne*Math.PI)*.05-Sn*.5,vt.z+=Sn*.1,Wi.position.copy(vt),yi.localToWorld(Wi.position);let Rr=new Wn(ee(-.16,-.62,Ne),ee(-.34+.25*Ke.a,0,Ne)+(S?0:.04*Math.sin(_*.7)),ee(.07,0,Ne));Wi.quaternion.copy(yi.quaternion).multiply(new Si().setFromEuler(Rr)),Wi.scale.setScalar(ee(L.tall?.1:.118,.072,Ne))}}let an=T&&Tt>Zt[4]+2.8;if(it||(te.visible=an,Rt.userData.gear.visible=!1,Rt.userData.lamp.visible=!1),Nt.visible&&U){let L=(Tt-Bn-li*.5)/(li*.5);vt.set($[6].x+9+L*5,-26+96*Math.pow(L,1.25),$[6].z-12-L*16),Nt.position.copy(vt),Nt.rotation.set(-.15*L,L,-.22*L);let K=Nt.userData.plume;K.visible=!0,Nt.scale.setScalar(1.12),K.scale.set(7.5,40+2.5*Math.sin(_*40),1),K.material.rotation=.16}if(cf.visible=xo.visible=!1,an){let L=Tt-Zt[4]-2.8,K=pn,yt=gt(0,1.7,L),qt=Math.sin(Tt*.7)*.35;if(vt.set(qt*.4,ee(-4.6,K?-.9:-1.72,yt)+Math.sin(Tt*.9)*.1,ee(1.5,K?-12:-10.5,yt)),a.localToWorld(vt),te.position.copy(vt),te.quaternion.setFromEuler(new Wn(.05+.1*(1-yt),-.1+qt*.12,-qt*.3+.22*(1-yt))),Rt.position.set(0,0,0),Rt.scale.setScalar(K?.3:.29),Tt>Zt[7]+1.2){let de=gt(Zt[7]+1.3,Zt[7]+3.2,Tt),be=Math.pow(gt(Zt[7]+3.7,Zt[7]+5,Tt),1.4),Oe=6.4*Math.tan(Pt.f*Math.PI/360)*Ce/ke,Ne=K?.36:.52;se.set(-Oe*.6-5.3*Ne-be*5,.9+.06*Math.sin(_*1.3)+be*.8,-6.4),a.localToWorld(se),te.position.lerp(se,de);let Sn=new Si().setFromEuler(new Wn(.02,.05,.035*Math.sin(_*.8),"YXZ"));te.quaternion.slerp(Sn,de),Rt.scale.setScalar(ee(K?.3:.29,Ne,de)),te.visible=be<.99}}if(xr.visible=dt&&Tt>Bn+.75&&!S,xr.visible){let L=(Tt-Bn)/(li*.47);xr.position.copy(a.position),xr.children.forEach(K=>{let yt=(K.userData.u+(Tt-Bn)*2.4*K.userData.v)%1;K.position.y=70-yt*120,K.material.opacity=gt(.18,.5,L)*.75})}xe.forEach((L,K)=>{let yt=Ae[L],qt=Zt[K],de=Tt-qt,be=L==="net"?2:L==="prep"?2.55:1.75,Oe=L==="net"?1.9:1.75,Ne=T&&de>-Oe&&de<be&&Tt<Zt[7]+1.6,Sn=Pt.p.z-ts[K].z;if(yt.g.visible=Ne,Np[K].visible=!1,!Ne)return;let $e=pn,Ks=L==="net"?1.35:L==="prep"?1.95:1.15,Rr=Math.max(0,de-Ks),Kp=12-.12*De(de,-2,2),Nf=1-Math.pow(1-De((de+Oe)/1),3),Do=1-Nf,Lc=[[0,0,-26],[7,-5,0],[0,9,0],[11,0,-4],[2,-9,0],[0,0,-30],[6,7,0],[0,8,-4]][K],jp=[0,-1.6,.5,-1.5,.9,0,.8,0][K],Qp=Math.max(.6,Kp);vt.set(Lc[0]*Do*($e?.5:1),($e?1.9+(L==="net"?.9:0):L==="net"?2.55:K>5?2.4:2.1)+Lc[1]*Do,-Qp+Lc[2]*Do),a.localToWorld(vt),yt.g.position.copy(vt),yt.g.quaternion.copy(a.quaternion).multiply(new Si().setFromEuler(new Wn(0,-.08+jp*Do,0)));let tm=Math.pow(De(Rr/.6),2);yt.g.position.addScaledVector(se.set(0,1,.25).applyQuaternion(a.quaternion),tm*8),yt.g.scale.setScalar(Up[L]*($e?L==="net"?.42:.7:L==="net"?.86:L==="pay"?.72:L==="prep"||L==="id"?.7:.74)*ee(.25,1,Nf)),yt.move(S?2:_,De((de+(L==="net"?.85:1.15))/1),0,L==="pay"?de+.5:de)});let Ee=Ae.net;if(Ee.g.visible){let L=Tt-Zt[5],K=L>0?1+.22*Math.exp(-L*5)*Math.cos(L*14):0;Ee.wire.color.set("#bfdcff"),Ee.wire.opacity=.8,Ee.core.visible=L>0,Ee.core.scale.setScalar(1.9*De(L*6)*K+.001),Ee.core.position.set(0,0,.4),Ee.core.quaternion.copy(Ee.g.quaternion).invert().multiply(a.quaternion)}f.intensity=it?.16:Ct==="seat"||dt?.28:T?ee(.28,2.2,gt(Zt[0]-2,Zt[0]+1,Tt)):1.2,T&&(f.intensity*=1-.62*gt(Zt[7]+1.4,Zt[7]+2.6,Tt)),r.environmentIntensity=it?.3+.25*_e:Ct==="seat"||dt?.3:.75,Ut.intensity=T?1.5*gt(Zt[0],Zt[1],Tt):0,f.position.copy(Pt.p).add(se.set(-8,10,8)),f.target.position.copy(Pt.p).add(se.set(2,0,-10)),Ut.position.copy(Pt.p).add(se.set(9,6,-30)),Ut.target.position.copy(Pt.p).add(se.set(2,0,-8));let ci=T?gt(Zt[7]+.6,Zt[7]+3.6,Tt):1,wr=T?gt(Zt[4]+1,Zt[4]+2.4,Tt):0;if(lf.forEach(L=>{let K=L.kind==="wisp"?(T?ci:Ct==="home"||U&&Tt>Bn+li*.47?1:0)*(1-gt(60,28,V))*.7*(1-Xi):wr*(1-ci);if(L.m.visible=K>.01,!L.m.visible)return;L.m.position.x=L.x+(S?0:Math.sin(_*.03*L.d+L.x)*5)+(L.kind==="sea"?ci*Math.sign(L.x||1)*70:0);let yt=a.position.distanceTo(L.m.position);L.m.material.opacity=K*L.o*gt(3,26,yt),L.m.material.color.setScalar(ee(.62,1,Er*2))}),t.mist){let L=T?gt(39.5,47,V)*(1-gt(51,58.5,V))*(Tt<Zt[6]?1:0):U?gt(.3,.45,(Tt-Bn)/li)*(1-gt(.49,.78,(Tt-Bn)/li)):0,K=Ct==="board"?gt(Ic()-.6,Ic()-.05,mn):Ct==="seat"?1-gt(.05,.8,oi):0;t.mist(K||L,K?"dark":U?"day":"cloud")}{let L=-1,K=1;if(T)L=(Tt-Zt[7]-4.05)/1.9;else if(U)L=-1;else if(Ct==="home"){br<0&&(br=ns);let qt=ns-br;Sa==="fly"&&qt<1.2?L=(qs-Zt[7]-4.05+qt)/1.9:(L=(qt+(Sa==="fly"?1.5:5.6))%8/3,K=.55)}let yt=L>0&&L<1&&X&&!S?K*(1-gt(0,.3,Xi))*Math.min(1,L*14,(1-L)*14):0;if(jn.visible=yt>.02,Ac=yt>.02?L:-1,jn.visible){X.getPointAt(gt(0,1,L)*.35+L*.65,jn.position),gf=jn.position.x,_f=jn.position.z;let qt=a.position.distanceTo(jn.position)/100;jn.children[0].scale.setScalar(15*qt),jn.children[1].scale.setScalar(6.2*qt),jn.children[0].material.opacity=yt*.9,jn.children[1].material.opacity=yt}T&&Tt>Zt[7]+3.4&&!Ea&&(Ea=!0,vt.copy($[0]).project(a),t.onDrop&&t.onDrop((vt.x*.5+.5)*Ce,(-vt.y*.5+.5)*ke,Ce,ke))}Bp.forEach((L,K)=>{let yt=P>0&&q!==4&&K<(q===7?5:9);if(L.visible=yt,!yt)return;let qt=De((P*1.7-L.userData.d)/.7),de=ee(-46,-2.2,Math.pow(qt,1.5));L.visible=qt>0&&qt<1,vt.set(L.userData.x*(pn?.55:1),L.userData.y,de),a.localToWorld(vt),L.position.copy(vt),L.material.opacity=(q===7?.16:.34)*gt(0,.25,qt)*(1-gt(.82,1,qt)),L.material.color.setScalar(ee(.5,1,Er*2.6))});let qi=T?gt(Zt[7]+2.4,Zt[7]+3.4,Tt):U?gt(ba-.5,ba+.3,Tt):z?0:1,Po=Ct==="home"&&(rn.lvl||rn.sys)?1:0;G?(Xi=Po,xf.v=0):Xi=De(Ta(Xi,Po,xf,.55,h));let Zn=gt(0,1,Xi),In=pn,Qn=rn.fn;bt.visible=qi>.01,bt.material.uniforms.on.value=qi*ee(1.25,.34,Zn)*(In&&Zn>.5?.4:1),bt.material.uniforms.h.value=T?De((Tt-Zt[7]-vf)/yf)*1.06:U?De((Tt-ba)/1.2)*1.06:2;let hi=is&&!rn.sys?is:null,Io=L=>!hi||L===hi||ut.some(K=>K.a===hi&&K.b===L||K.b===hi&&K.a===L)||ft.some(K=>K.a===hi&&K.b===L||K.b===hi&&K.a===L),ss=L=>Qn==null||Qn===L?1:In?0:.34;Lt.forEach((L,K)=>{let yt=sn[L.id],qt=Ot[L.id],de=is===L.id?1:0,be=ss(qt)*(Io(L.id)?1:.4);yt.grow=G?de:Vt(yt.grow,de,h*6),yt.seen=G?be:Vt(yt.seen,be,h*4);let Oe=gt(.08+.1*x[qt].sys.indexOf(L.id),.7+.1*x[qt].sys.indexOf(L.id),Xi);yt.g.position.lerpVectors($[qt],ct[L.id],Oe);let Ne=qi*yt.seen*Oe,Sn=.92+.08*Math.sin(_*1.6+K*2),$e=gt(0,1,yt.grow);yt.g.visible=Ne>.01,yt.halo.material.opacity=Ne*Sn*(.5+.4*$e),yt.halo.scale.setScalar(9.5*(1+.4*$e)),yt.core.material.opacity=Ne,yt.core.scale.setScalar(2.9*(1+.5*$e)),yt.rings.forEach((Ks,Rr)=>{Ks.material.opacity=Ne*(.85-.35*Rr),Ks.scale.setScalar(1+.22*$e+(Rr?.06*Math.sin(_*1.4+K):0))}),yt.beam.material.opacity=Ne*(.4+.5*$e),yt.beam.scale.y=3.4+4*$e}),bn.forEach((L,K)=>{let yt=Sr===K?1:0,qt=ee(1,ss(K),Zn);L.grow=G?yt:Vt(L.grow,yt,h*6),L.seen=G?qt:Vt(L.seen,qt,h*4),L.g.position.copy($[K]);let de=T?gt(0,.25,De((Tt-Zt[7]-vf)/yf)-K/8.5):U?gt(0,.25,De((Tt-ba)/1.2)-K/8.5):1,be=Math.min(qi*1.6,1)*de*L.seen,Oe=Math.min(1,gt(0,1,L.grow)+(Ac>0?.8*Math.exp(-(Math.pow(gf-$[K].x,2)+Math.pow(_f-$[K].z,2))*.05):0)),Ne=.92+.08*Math.sin(_*1.5+K*1.7);L.g.visible=be>.01,L.halo.material.opacity=be*Ne*ee(.72+.28*Oe,.42,Zn),L.halo.scale.setScalar(ee(19,8.5,Zn)*(1+.3*Oe)),L.core.material.opacity=be,L.core.scale.setScalar(ee(5.2,2.6,Zn)*(1+.4*Oe)),L.rings.forEach((Sn,$e)=>{Sn.material.opacity=be*(.9-.35*$e),Sn.scale.setScalar(ee(1.7,.8,Zn)*(1+.18*Oe+($e?.05*Math.sin(_*1.4+K):0)))}),L.beam.material.opacity=be*ee(.7+.3*Oe,.25,Zn),L.beam.scale.set(1.1,ee(12,4,Zn)+6*Oe,1)}),Ai.forEach((L,K)=>{let yt=x[K].sys.length,qt=$[K].z-3,de=In?$[K].z+8:37;L.position.set($[K].x+(In?9:.3),.02,(qt+de)/2),L.scale.set(In?.01:yt>2?24.6:11.7,de-qt,1),L.userData.o=G?ss(K):Vt(L.userData.o==null?1:L.userData.o,ss(K),h*4);let be=Zn*qi*(In?0:Qn===K?.52:.2+.32*Math.max(0,L.userData.o-.5)*(K%2?.55:1));L.visible=be>.01,L.material.opacity=be,L.material.color.set(Qn===K?"#5b93d6":"#2f68ad")});let Ar=(L,K)=>{let yt=hi&&(L.a===hi||L.b===hi),qt=hi?yt?2:.25:Qn!=null?Ot[L.a]===Qn||Ot[L.b]===Qn?1.2:.22:1;L.on=G?qt:Vt(L.on,qt,h*4);let de=qi*gt(.55,1,Xi)*L.on*K*(In&&Qn!=null&&!(Ot[L.a]===Qn&&Ot[L.b]===Qn)?0:1);L.m.visible=de>.01,L.m.material.uniforms.on.value=de,L.m.material.uniforms.h.value=2};ut.forEach(L=>Ar(L,1.05)),ft.forEach(L=>Ar(L,.42)),Dt.forEach(L=>{let K=qi*Zn*.5*ss(Ot[L.id]);L.m.visible=K>.01,L.m.material.uniforms.on.value=K,L.m.material.uniforms.h.value=Zn*1.02});let Lo=is?Lt.findIndex(L=>L.id===is):-1;wt.uniforms.hot.value=Lo,wt.uniforms.dim.value=Lo>=0?.4:0,Mc.strength=.42;let Mn=(L,K,yt,qt=0,de=0)=>{if(!L)return;if(yt<=.02){L.style.visibility="hidden",L.style.opacity=0;return}vt.copy(K).project(a);let be=L.offsetWidth/2+4;L.style.visibility="visible",L.style.opacity=yt.toFixed(2);let Oe=(vt.x*.5+.5)*Ce,Ne=(-vt.y*.5+.5)*ke+qt;L.style.transform=de?`translate(${(Oe+24).toFixed(1)}px,${Ne.toFixed(1)}px) translate(0,-50%)`:`translate(${De(Oe,be,Ce-be).toFixed(1)}px,${Ne.toFixed(1)}px) translate(-50%,0)`},Li=Ct==="home"&&!rn.sys?1-gt(3,30,Pt.p.distanceTo(Pe.p)):0,Di=Li*(1-gt(.1,.5,Xi)),Ui=Li*gt(.55,.95,Xi);(t.vehLabels||[]).forEach(L=>{if(!L.el)return;let K=Ct==="apron"&&!In&&hn>3;if(L.el.style.visibility=K?"visible":"hidden",K){let yt=Rf(L.id);L.el.style.width=(yt[2]-yt[0]+8).toFixed(0)+"px",L.el.style.height=(yt[3]-yt[1]+8).toFixed(0)+"px",L.el.style.transform=`translate(${(yt[0]-4).toFixed(1)}px,${(yt[1]-4).toFixed(1)}px)`}});{let L=[];(t.fnLabels||[]).map((K,yt)=>(vt.copy($[yt]).project(a),[K,yt,-vt.y])).sort((K,yt)=>K[2]-yt[2]).forEach(([K,yt])=>{let qt=26;if(!In&&K.el&&Di>.02){vt.copy($[yt]).project(a);let de=K.el.offsetWidth/2,be=K.el.offsetHeight,Oe=De((vt.x*.5+.5)*Ce,de+4,Ce-de-4),Ne=(-vt.y*.5+.5)*ke+qt;for(let Sn=0;Sn<12&&L.some($e=>Math.abs($e[0]-Oe)<$e[2]+de-8&&Ne<$e[1]+$e[3]-6&&Ne+be-6>$e[1]);Sn++)Ne+=4,qt+=4;L.push([Oe,Ne,de,be])}Mn(K.el,$[yt],Di*(Sr==null||Sr===yt?1:.55),In?0:qt,In?1:0)})}(t.fnTags||[]).forEach((L,K)=>Mn(L.el,$[K],In?0:Ui*(Qn==null||Qn===K?1:.55),-58));{let L=[];(t.sysLabels||[]).filter(K=>K.el).map(K=>(vt.copy(ct[K.id]).project(a),[K,(vt.x*.5+.5)*Ce,(-vt.y*.5+.5)*ke+17])).sort((K,yt)=>K[2]-yt[2]||K[1]-yt[1]).forEach(([K,yt,qt])=>{let de=17;if(!In&&Ui>.02){let be=K.el.offsetWidth/2,Oe=K.el.offsetHeight,Ne=De(yt,be+4,Ce-be-4);for(let Sn=0;Sn<24&&L.some($e=>Math.abs($e[0]-Ne)<$e[2]+be-6&&qt<$e[1]+$e[3]-4&&qt+Oe-4>$e[1]);Sn++)qt+=4,de+=4;L.push([Ne,qt,be,Oe])}Mn(K.el,ct[K.id],Ui*sn[K.id].seen,In?0:de,In?1:0)})}if(t.alt){let L=Ct==="home"?rn.sys?1e4:ee(3e4,2e4,Zn):U?ee(0,3e4,gt(0,1,(Tt-Bn)/li)):T?Tt>Zt[7]?3e4:ee(0,3e4,De((V-2.3)/68.9)):0;t.alt(L)}if(T||U||Ct==="home"){let L=Ct==="home"?8:-1;if(Ct==="fly"){Zt.forEach((yt,qt)=>{Tt>=yt-(qt===5?.02:.62)&&(L=Tt>yt+(qt===5?1.55:qt===7?9:qt===4?2.15:1.35)?-5:qt)}),L===-1&&Tt>1.25&&(L=Tt>Zt[0]-1.75?-5:-4),Tt>=Zt[4]+2.4&&Tt<Zt[5]-.02&&(L=-2),Tt>=Zt[7]+1.7&&(L=-3);let K=0;Zt.forEach((yt,qt)=>{Tt>=yt+(qt===5?-.05:qt===4?.7:.4)&&(K=qt+1)}),K!==wc&&(wc=K,t.onMark&&t.onMark(K))}L!==Ma&&(Ma=L,t.onStep&&t.onStep(L))}Ys.render(),nt()},bf=h=>{if(Ms)return;if(bo=requestAnimationFrame(bf),!pf||document.hidden||To||Sc){xa=0;return}let _=xa?(h-xa)/1e3:.016,S=Math.min(.1,_);if(xa=h,!(n.matches&&!On)){if(On=!1,ns+=S,Ct==="fly"||Ct==="rocket"?Tt+=S:Ct==="apron"?hn+=S:Ct==="board"?mn+=S:Ct==="seat"&&(oi+=S),Ct==="rocket"){let T=Tt<.95?0:Tt<Bn?3-Math.floor((Tt-.95)/.45):-1;T!==Eo&&(Eo=T,t.onCount&&t.onCount(T))}if(qp++,Ss(S),_<1&&(Zs.push(_),Zs.length>60&&Zs.shift()),Zs.length===60&&Mr<2&&(Ct==="home"||Ct==="apron"&&hn>5||Ct==="seat"&&oi>2.2||hf)){let T=Zs.slice().sort((I,z)=>I-z)[30];Zs.length=0,T>.03&&uf(Mr+1)}}},Tf=new IntersectionObserver(h=>{pf=h[0].isIntersecting});Tf.observe(i);let wf=new ResizeObserver(()=>{On=!0});wf.observe(i);let Af=h=>{if(Ct!=="home"||rn.sys)return null;let _=i.getBoundingClientRect(),S=h.clientX-_.left,T=h.clientY-_.top,I=null,z=1e9,U=(G,H)=>{vt.copy(G).project(a);let P=Math.hypot((vt.x*.5+.5)*Ce-S,(-vt.y*.5+.5)*ke-T);P<z&&(z=P,I=H)};return rn.lvl&&Lt.forEach(G=>(rn.fn==null||!pn||Ot[G.id]===rn.fn)&&U(ct[G.id],{s:G.id})),$.forEach((G,H)=>(!rn.lvl||!pn)&&U(G,{f:H})),z<(pn?40:Ce*.042)?I:null},Rf=h=>{let _=yr[h].g,S=1e9,T=-1e9,I=1e9,z=-1e9;return[[-.93,.19],[.93,.19],[-.93,1.25],[.93,1.25]].forEach(U=>{vt.set(U[0],U[1],.07),_.localToWorld(vt),vt.project(a);let G=(vt.x*.5+.5)*Ce,H=(-vt.y*.5+.5)*ke;S=Math.min(S,G),T=Math.max(T,G),I=Math.min(I,H),z=Math.max(z,H)}),[S,I,T,z]},Cf=h=>{if(Ct!=="apron"||hn<1.8)return null;let _=i.getBoundingClientRect(),S=h.clientX-_.left,T=h.clientY-_.top;if(!pn)for(let I of["jet","rocket"]){let z=Rf(I);if(S>z[0]-8&&S<z[2]+8&&T>z[1]-8&&T<z[3]+14)return I}return vt.set(ne.x+3,18,ne.z).project(a),Math.abs((vt.x*.5+.5)*Ce-S)<Ce*.09&&Math.abs((-vt.y*.5+.5)*ke-T)<ke*.24?"rocket":(vt.set(ye.x-.5,1.7,ye.z).project(a),Math.abs((vt.x*.5+.5)*Ce-S)<Ce*.27&&Math.abs((-vt.y*.5+.5)*ke-T)<ke*.17?"jet":null)},Pf=h=>{if(Ct!=="seat"||oi<.9)return!1;let _=i.getBoundingClientRect();return vt.copy(Wi.position).project(a),Math.abs((vt.x*.5+.5)*Ce-h.clientX+_.left)<(pn?Ce*.45:Ce*.24)&&Math.abs((-vt.y*.5+.5)*ke-h.clientY+_.top)<ke*.3},If=h=>{let _=i.getBoundingClientRect();if(Ke.x=(h.clientX-_.left)/_.width*2-1,Ke.y=(h.clientY-_.top)/_.height*2-1,h.target!==i)return;let S=Af(h),T=Cf(h);es=T,t.onHoverV&&t.onHoverV(T),i.style.cursor=S||T||Pf(h)?"pointer":"default",is=S&&S.s||null,Sr=S&&S.f!=null?S.f:null},Lf=h=>{let _=Cf(h);if(_){t.onVeh&&t.onVeh(_);return}if(Pf(h)){t.onTap&&t.onTap();return}let S=Af(h);S&&t.onPick&&t.onPick(S)},Df=i.parentElement;Df.addEventListener("pointermove",If),i.addEventListener("click",Lf);let Ro=()=>{Cp(),w.forEach(([h,_])=>{let S=h.image.getContext("2d");S.clearRect(0,0,h.image.width,h.image.height),S.textAlign="left",_(S,h.image.width,h.image.height),h.needsUpdate=!0}),On=!0};document.fonts&&Promise.all([document.fonts.load('500 40px "Instrument Sans"'),document.fonts.load("400 40px Newsreader")]).then(()=>!Ms&&Ro()).catch(()=>{});let Uf=()=>{Ms||Ro()};document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",Uf);let Co={card(h){Object.assign(t,h);let _=xc,S=_.image.getContext("2d"),T=w.find(I=>I[0]===_)[1];S.textAlign="left",T(S,_.image.width,_.image.height),_.needsUpdate=!0,On=!0},enter(h){Ct="apron",hn=h||n.matches?1.7:0,xi=!0,On=!0,n.matches&&(hn=9)},dark(){Ct="dark",hn=mn=oi=Tt=0,To=!1,Ma=-9,Object.assign(rn,{lvl:0,fn:null,sys:null}),xi=!0,On=!0},apron(){Ct="apron",hn=9,mn=oi=Tt=0,es=null,To=!1,Ma=-9,Object.assign(rn,{lvl:0,fn:null,sys:null}),xi=!0,On=!0},board(h){qn=h,mn=0,es=null,Ct="board",On=!0,n.matches&&(Ct="seat",oi=9,t.onSeat&&t.onSeat())},tap(){Ct==="seat"&&(Ct=qn==="jet"?"fly":"rocket",Tt=n.matches?qn==="jet"?qs:Bn+li:0,Ma=-9,Eo=9,Ea=!1,On=!0)},skip(){Ct==="fly"&&(Tt=Math.max(Tt,qs-2.6)),On=!0},wake(h){es=h,On=!0},go(h){is=Sr=null,Ct!=="home"&&(Ct="home",xi=!0),Object.assign(rn,{lvl:h.lvl||0,fn:h.fn==null?null:h.fn,sys:h.sys||null}),h.snap&&(xi=!0),On=!0},hover(h){is=h,On=!0},hoverFn(h){Sr=h,On=!0},sleep(h){To=h,On=!0},whereFn(h){return vt.copy($[h]).project(a),[(vt.x*.5+.5)*Ce,(-vt.y*.5+.5)*ke]},where(h){return vt.copy(ct[h]).project(a),[(vt.x*.5+.5)*Ce,(-vt.y*.5+.5)*ke]},info(){return{...s.info.render}},still(h){cancelAnimationFrame(bo),Object.assign(rn,{lvl:0,fn:null,sys:null},h.at),Ct=h.mode||"home",Tt=h.T||0,hn=h.A==null?9:h.A,mn=h.B||0,oi=h.S==null?9:h.S,qn=h.veh||"jet",es=h.hv||null,ns=h.c||3,br=h.e==null?-1:ns-h.e,Sa=h.by||"",Ea=!!h.nd,Ke.x=Ke.y=Ke.a=Ke.b=0,is=h.hover||null,xi=!0,Ro(),Ss(0),xi=!0,Ss(0),Ct==="fly"&&(Er=ee(0,.3,gt(0,Zt[5],Tt))-.1*gt(Zt[7],qs,Tt),Ss(0))},async warm(h){Sc=!0;let _=["alt","mist","onCount","onDrop","onMark","onSeat","onStep"],S={};_.forEach(H=>{S[H]=t[H],t[H]=null});let T=()=>new Promise(H=>setTimeout(H,0)),I=(H,P)=>Promise.race([H,new Promise(q=>setTimeout(q,P))]),z=performance.now(),U=[["apron",1.2],["apron",2.6],["apron",9],["board",.6],["board",1.7],["seat",9],["fly",.7],["fly",1.4],["fly",3.6],...Zt.map(H=>["fly",H]),["fly",Zt[4]+1.6],["fly",Zt[4]+3.4],["fly",Zt[5]-.5],["fly",Zt[7]+3],["fly",Zt[7]+4.4],["board",.8,"rocket"],["board",2.4,"rocket"],["seat",9,"rocket"],["rocket",1.9,"rocket"],["rocket",Bn+1,"rocket"],["rocket",Bn+2,"rocket"],["rocket",ba+1,"rocket"],["home",0],["home",1]],G=H=>{Ct=H[0],qn=H[2]||"jet",hn=9,mn=0,oi=9,Tt=0,Ct==="apron"?hn=H[1]:Ct==="board"?mn=H[1]:Ct!=="seat"&&Ct!=="home"&&(Tt=H[1]),rn.lvl=Ct==="home"?H[1]:0,rn.fn=rn.sys=null,xi=!0,ns=3,Ss(0)};try{if(document.fonts&&await I(Promise.all([document.fonts.load(`500 40px ${lt}`),document.fonts.load(`600 40px ${lt}`),document.fonts.load("400 40px Newsreader"),document.fonts.load("500 40px Newsreader")]),4e3),Ms)return;Ro(),h(.12),await T(),df(),s.compileAsync&&await I(s.compileAsync(r,a),5e3),h(.3),await T();for(let H=0;H<U.length&&!Ms&&(G(U[H]),h(.3+.62*(H+1)/U.length),await T(),!(performance.now()-z>14e3));H++);if(!Ms){let H=s.getContext(),P=new Uint8Array(4),q=()=>H.readPixels(0,0,1,1,H.RGBA,H.UNSIGNED_BYTE,P),V=it=>{G(it),q();let dt=performance.now();for(let Ht=0;Ht<3;Ht++)Ss(0),q();return(performance.now()-dt)/3},rt=Math.max(V(["apron",9]),V(["fly",Zt[5]]));uf(rt<14?0:rt<26?1:2),Co.ms=rt,Mr&&G(["apron",9])}}catch(H){console.warn("Not everything was prepared:",H&&H.message)}_.forEach(H=>{t[H]=S[H]}),!Ms&&(qn="jet",wc=0,Eo=9,Ea=!1,br=-1,Sa="",Ac=-1,ns=0,xa=0,Zs.length=0,Ke.a=Ke.b=0,Co.dark(),Sc=!1,Ss(0),h(1))},level(){return[Mr,xs,Co.ms]},dispose(){Ms=!0,document.fonts&&document.fonts.removeEventListener&&document.fonts.removeEventListener("loadingdone",Uf),cancelAnimationFrame(bo),Tf.disconnect(),wf.disconnect(),Df.removeEventListener("pointermove",If),i.removeEventListener("click",Lf),Ys.dispose(),o.dispose(),s.dispose()}};return Ss(0),bo=requestAnimationFrame(bf),Co}function ma(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function oc(i,t,e){let n=new ii,s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.quadraticCurveTo(s+i,r,s+i,r+e),n.lineTo(s+i,r+t-e),n.quadraticCurveTo(s+i,r+t,s+i-e,r+t),n.lineTo(s+e,r+t),n.quadraticCurveTo(s,r+t,s,r+t-e),n.lineTo(s,r+e),n.quadraticCurveTo(s,r,s+e,r),n}function ju(i,t,e){let n=new io(oc(i,t,e),10),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/t+.5);return n}function Qu(i,t,e,n){return new Ti(oc(i,t,e),{depth:n,bevelEnabled:!1,curveSegments:10})}return am(Ux);})();
