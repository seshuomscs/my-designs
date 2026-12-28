var Lookdown3D=(()=>{var yc=Object.defineProperty;var Hp=Object.getOwnPropertyDescriptor;var kp=Object.getOwnPropertyNames;var Vp=Object.prototype.hasOwnProperty;var Gp=(i,t)=>{for(var e in t)yc(i,e,{get:t[e],enumerable:!0})},Wp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kp(t))!Vp.call(i,s)&&s!==e&&yc(i,s,{get:()=>t[s],enumerable:!(n=Hp(t,s))||n.enumerable});return i};var Xp=i=>Wp(yc({},"__esModule",{value:!0}),i);var yx={};Gp(yx,{mount:()=>vx});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qp=0,Mf=1,Yp=2;var Nd=1,Zp=2,os=3,Rs=0,Rn=1,cn=2,Yi=0,qr=1,tn=2,Sf=3,Ef=4,$p=5,Js=100,Jp=101,Kp=102,jp=103,Qp=104,tm=200,em=201,nm=202,im=203,eh=204,nh=205,sm=206,rm=207,am=208,om=209,lm=210,cm=211,hm=212,um=213,fm=214,dm=0,pm=1,mm=2,pl=3,gm=4,_m=5,vm=6,ym=7,Fd=0,xm=1,Mm=2,ws=0,yu=1,xu=2,Mu=3,Su=4,Sm=5,Eu=6,ja=7;var Od=300,Jr=301,Kr=302,ih=303,sh=304,ql=306,rh=1e3,js=1001,ah=1002,ei=1003,Em=1004;var Co=1005;var Di=1006,xc=1007;var Qs=1008;var us=1009,Bd=1010,zd=1011,Na=1012,bu=1013,er=1014,qi=1015,_i=1016,Tu=1017,wu=1018,jr=1020,Hd=35902,kd=1021,Vd=1022,Ui=1023,Gd=1024,Wd=1025,Yr=1026,Qr=1027,Au=1028,Ru=1029,Xd=1030,Cu=1031;var Pu=1033,cl=33776,hl=33777,ul=33778,fl=33779,oh=35840,lh=35841,ch=35842,hh=35843,uh=36196,fh=37492,dh=37496,ph=37808,mh=37809,gh=37810,_h=37811,vh=37812,yh=37813,xh=37814,Mh=37815,Sh=37816,Eh=37817,bh=37818,Th=37819,wh=37820,Ah=37821,dl=36492,Rh=36494,Ch=36495,qd=36283,Ph=36284,Ih=36285,Lh=36286;var ml=2300,Dh=2301,Mc=2302,bf=2400,Tf=2401,wf=2402;var bm=3200,Tm=3201,Yd=0,wm=1,Ts="",gi="srgb",Ls="srgb-linear",Iu="display-p3",Yl="display-p3-linear",gl="linear",Ze="srgb",_l="rec709",vl="p3";var Sr=7680;var Af=519,Am=512,Rm=513,Cm=514,Zd=515,Pm=516,Im=517,Lm=518,Dm=519,Uh=35044;var Rf="300 es",cs=2e3,yl=2001,Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sc=Math.PI/180,xl=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function An(i,t,e){return Math.max(t,Math.min(e,i))}function Um(i,t){return(i%t+t)%t}function Ec(i,t,e){return(1-e)*i+e*t}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],v=n[8],y=s[0],g=s[3],m=s[6],A=s[1],M=s[4],T=s[7],q=s[2],D=s[5],B=s[8];return r[0]=a*y+o*A+l*q,r[3]=a*g+o*M+l*D,r[6]=a*m+o*T+l*B,r[1]=c*y+u*A+f*q,r[4]=c*g+u*M+f*D,r[7]=c*m+u*T+f*B,r[2]=d*y+p*A+v*q,r[5]=d*g+p*M+v*D,r[8]=d*m+p*T+v*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,p=c*r-a*l,v=e*f+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=f*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bc.makeScale(t,e)),this}rotate(t){return this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new Me;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ml(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=Ml("canvas");return i.style.display="block",i}var Cf={};function Lu(i){i in Cf||(Cf[i]=!0,console.warn(i))}function Fm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pf=new Me().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),If=new Me().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Po={[Ls]:{transfer:gl,primaries:_l,toReference:i=>i,fromReference:i=>i},[gi]:{transfer:Ze,primaries:_l,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Yl]:{transfer:gl,primaries:vl,toReference:i=>i.applyMatrix3(If),fromReference:i=>i.applyMatrix3(Pf)},[Iu]:{transfer:Ze,primaries:vl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(If),fromReference:i=>i.applyMatrix3(Pf).convertLinearToSRGB()}},Om=new Set([Ls,Yl]),Oe={enabled:!0,_workingColorSpace:Ls,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Om.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Po[t].toReference,s=Po[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Po[i].primaries},getTransfer:function(i){return i===Ts?gl:Po[i].transfer}};function Zr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Er===void 0&&(Er=Ml("canvas")),Er.width=t.width,Er.height=t.height;let n=Er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ml("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zr(e[n]/255)*255):e[n]=Zr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bm=0,Sl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zm=0,ii=class i extends Cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=js,s=js,r=Di,a=Qs,o=Ui,l=us,c=i.DEFAULT_ANISOTROPY,u=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=hs(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rh:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rh:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Od;ii.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],v=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,T=(p+1)/2,q=(m+1)/2,D=(u+d)/4,B=(f+y)/4,Z=(v+g)/4;return M>T&&M>q?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=D/n,r=B/n):T>q?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=D/s,r=Z/s):q<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(q),n=B/r,s=Z/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-v)*(g-v)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(g-v)/A,this.y=(f-y)/A,this.z=(d-u)/A,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fh=class extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ii(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Sl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Fh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},El=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oh=class extends ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=y;return}if(f!==y||l!==d||c!==p||u!==v){let g=1-o,m=l*d+c*p+u*v+f*y,A=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let q=Math.sqrt(M),D=Math.atan2(q,m*A);g=Math.sin(g*D)/q,o=Math.sin(o*D)/q}let T=o*A;if(l=l*g+d*T,c=c*g+p*T,u=u*g+v*T,f=f*g+y*T,g===1-o){let q=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=q,c*=q,u*=q,f*=q}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+u*f+l*p-c*d,t[e+1]=l*v+u*d+c*f-o*p,t[e+2]=c*v+u*p+o*d-l*f,t[e+3]=u*v-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"YXZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"ZXY":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"ZYX":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"YZX":this._x=d*u*f+c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f-d*p*v;break;case"XZY":this._x=d*u*f-c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new F,Lf=new Mi,fs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xa),Lo.subVectors(this.max,xa),br.subVectors(t.a,xa),Tr.subVectors(t.b,xa),wr.subVectors(t.c,xa),ys.subVectors(Tr,br),xs.subVectors(wr,Tr),Gs.subVectors(br,wr);let e=[0,-ys.z,ys.y,0,-xs.z,xs.y,0,-Gs.z,Gs.y,ys.z,0,-ys.x,xs.z,0,-xs.x,Gs.z,0,-Gs.x,-ys.y,ys.x,0,-xs.y,xs.x,0,-Gs.y,Gs.x,0];return!Rc(e,br,Tr,wr,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,br,Tr,wr,Lo))?!1:(Do.crossVectors(ys,xs),e=[Do.x,Do.y,Do.z],Rc(e,br,Tr,wr,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ns=[new F,new F,new F,new F,new F,new F,new F,new F],Pi=new F,Io=new fs,br=new F,Tr=new F,wr=new F,ys=new F,xs=new F,Gs=new F,xa=new F,Lo=new F,Do=new F,Ws=new F;function Rc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ws.fromArray(i,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Hm=new fs,Ma=new F,Cc=new F,ds=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Cc)),this.expandByPoint(Ma.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new F,Pc=new F,Uo=new F,Ms=new F,Ic=new F,No=new F,Lc=new F,Fa=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),o=Ms.dot(this.direction),l=-Ms.dot(Uo),c=Ms.lengthSq(),u=Math.abs(1-a*a),f,d,p,v;if(u>0)if(f=a*l-o,d=a*o-l,v=r*u,f>=0)if(d>=-v)if(d<=v){let y=1/u;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Pc).addScaledVector(Uo,d),p}intersectSphere(t,e){is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){Ic.subVectors(e,t),No.subVectors(n,t),Lc.crossVectors(Ic,No);let a=this.direction.dot(Lc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ms.subVectors(this.origin,t);let l=o*this.direction.dot(No.crossVectors(Ms,No));if(l<0)return null;let c=o*this.direction.dot(Ic.cross(Ms));if(c<0||l+c>a)return null;let u=-o*Ms.dot(Lc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class i{constructor(t,e,n,s,r,a,o,l,c,u,f,d,p,v,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,p,v,y,g)}set(t,e,n,s,r,a,o,l,c,u,f,d,p,v,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=v,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,v=o*u,y=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+v*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=v+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,v=c*u,y=c*f;e[0]=d+y*o,e[4]=v*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-v,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,v=c*u,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,v=o*u,y=o*f;e[0]=l*u,e[4]=v*c-p,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=p*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=y-d*f,e[8]=v*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*f+v,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,p=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+y,e[5]=a*u,e[9]=p*f-v,e[2]=v*f-p,e[6]=o*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,Vm)}lookAt(t,e,n){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Ss.crossVectors(n,pi),Ss.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Ss.crossVectors(n,pi)),Ss.normalize(),Fo.crossVectors(pi,Ss),s[0]=Ss.x,s[4]=Fo.x,s[8]=pi.x,s[1]=Ss.y,s[5]=Fo.y,s[9]=pi.y,s[2]=Ss.z,s[6]=Fo.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],v=n[2],y=n[6],g=n[10],m=n[14],A=n[3],M=n[7],T=n[11],q=n[15],D=s[0],B=s[4],Z=s[8],C=s[12],b=s[1],z=s[5],st=s[9],j=s[13],tt=s[2],O=s[6],et=s[10],_t=s[14],ot=s[3],kt=s[7],Nt=s[11],rt=s[15];return r[0]=a*D+o*b+l*tt+c*ot,r[4]=a*B+o*z+l*O+c*kt,r[8]=a*Z+o*st+l*et+c*Nt,r[12]=a*C+o*j+l*_t+c*rt,r[1]=u*D+f*b+d*tt+p*ot,r[5]=u*B+f*z+d*O+p*kt,r[9]=u*Z+f*st+d*et+p*Nt,r[13]=u*C+f*j+d*_t+p*rt,r[2]=v*D+y*b+g*tt+m*ot,r[6]=v*B+y*z+g*O+m*kt,r[10]=v*Z+y*st+g*et+m*Nt,r[14]=v*C+y*j+g*_t+m*rt,r[3]=A*D+M*b+T*tt+q*ot,r[7]=A*B+M*z+T*O+q*kt,r[11]=A*Z+M*st+T*et+q*Nt,r[15]=A*C+M*j+T*_t+q*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],v=t[3],y=t[7],g=t[11],m=t[15];return v*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*p-n*l*p)+y*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+g*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*u-n*c*u)+m*(-s*o*u-e*l*f+e*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],v=t[12],y=t[13],g=t[14],m=t[15],A=f*g*c-y*d*c+y*l*p-o*g*p-f*l*m+o*d*m,M=v*d*c-u*g*c-v*l*p+a*g*p+u*l*m-a*d*m,T=u*y*c-v*f*c+v*o*p-a*y*p-u*o*m+a*f*m,q=v*f*l-u*y*l-v*o*d+a*y*d+u*o*g-a*f*g,D=e*A+n*M+s*T+r*q;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=A*B,t[1]=(y*d*r-f*g*r-y*s*p+n*g*p+f*s*m-n*d*m)*B,t[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*m+n*l*m)*B,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*p-n*l*p)*B,t[4]=M*B,t[5]=(u*g*r-v*d*r+v*s*p-e*g*p-u*s*m+e*d*m)*B,t[6]=(v*l*r-a*g*r-v*s*c+e*g*c+a*s*m-e*l*m)*B,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*p+e*l*p)*B,t[8]=T*B,t[9]=(v*f*r-u*y*r-v*n*p+e*y*p+u*n*m-e*f*m)*B,t[10]=(a*y*r-v*o*r+v*n*c-e*y*c-a*n*m+e*o*m)*B,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*p-e*o*p)*B,t[12]=q*B,t[13]=(u*y*s-v*f*s+v*n*d-e*y*d-u*n*g+e*f*g)*B,t[14]=(v*o*s-a*y*s-v*n*l+e*y*l+a*n*g-e*o*g)*B,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*d+e*o*d)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,p=r*u,v=r*f,y=a*u,g=a*f,m=o*f,A=l*c,M=l*u,T=l*f,q=n.x,D=n.y,B=n.z;return s[0]=(1-(y+m))*q,s[1]=(p+T)*q,s[2]=(v-M)*q,s[3]=0,s[4]=(p-T)*D,s[5]=(1-(d+m))*D,s[6]=(g+A)*D,s[7]=0,s[8]=(v+M)*B,s[9]=(g-A)*B,s[10]=(1-(d+y))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),o=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let c=1/r,u=1/a,f=1/o;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=cs){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(o===cs)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===yl)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=cs){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-r),d=(e+t)*c,p=(n+s)*u,v,y;if(o===cs)v=(a+r)*f,y=-2*f;else if(o===yl)v=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new F,Ii=new Ge,km=new F(0,0,0),Vm=new F(1,1,1),Ss=new F,Fo=new F,pi=new F,Df=new Ge,Uf=new Mi,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var bl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gm=0,Nf=new F,Rr=new Mi,ss=new Ge,Oo=new F,Sa=new F,Wm=new F,Xm=new Mi,Ff=new F(1,0,0),Of=new F(0,1,0),Bf=new F(0,0,1),zf={type:"added"},qm={type:"removed"},Cr={type:"childadded",child:null},Dc={type:"childremoved",child:null},dn=class i extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new kn,n=new Mi,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Me}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Ff,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ff,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Sa,Oo,this.up):ss.lookAt(Oo,Sa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ss),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qm),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,Wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new F(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new F,rs=new F,Uc=new F,as=new F,Pr=new F,Ir=new F,Hf=new F,Nc=new F,Fc=new F,Oc=new F,tr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),rs.subVectors(n,e),Uc.subVectors(t,e);let a=Li.dot(Li),o=Li.dot(rs),l=Li.dot(Uc),c=rs.dot(rs),u=rs.dot(Uc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),rs.subVectors(t,e),Li.cross(rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Li.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,n),Ir.subVectors(r,n),Nc.subVectors(t,n);let l=Pr.dot(Nc),c=Ir.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Fc.subVectors(t,s);let u=Pr.dot(Fc),f=Ir.dot(Fc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Pr,a);Oc.subVectors(t,r);let p=Pr.dot(Oc),v=Ir.dot(Oc);if(v>=0&&p<=v)return e.copy(r);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Ir,o);let g=u*v-p*f;if(g<=0&&f-u>=0&&p-v>=0)return Hf.subVectors(r,s),o=(f-u)/(f-u+(p-v)),e.copy(s).addScaledVector(Hf,o);let m=1/(g+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Um(t,1),e=An(e,0,1),n=An(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bc(a,r,t+1/3),this.g=Bc(a,r,t),this.b=Bc(a,r,t-1/3)}return Oe.toWorkingColorSpace(this,s),this}setStyle(t,e=gi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gi){let n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}copyLinearToSRGB(t){return this.r=Tc(t.r),this.g=Tc(t.g),this.b=Tc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return Oe.fromWorkingColorSpace(Hn.copy(this),t),Math.round(An(Hn.r*255,0,255))*65536+Math.round(An(Hn.g*255,0,255))*256+Math.round(An(Hn.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Hn.copy(this),e);let n=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=gi){Oe.fromWorkingColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,s=Hn.b;return t!==gi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Bo);let n=Ec(Es.h,Bo.h,e),s=Ec(Es.s,Bo.s,e),r=Ec(Es.l,Bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new he;he.NAMES=Jd;var Ym=0,Zi=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=qr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==Rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eh&&(n.blendSrc=this.blendSrc),this.blendDst!==nh&&(n.blendDst=this.blendDst),this.blendEquation!==Js&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}},Fe=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new F,zo=new dt,ni=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Lu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uh&&(t.usage=this.usage),t}};var Tl=class extends ni{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wl=class extends ni{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends ni{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zm=0,xi=new Ge,zc=new dn,Lr=new F,mi=new fs,Ea=new fs,wn=new F,ze=class i extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?wl:Tl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(mi.min,Ea.min),mi.expandByPoint(wn),wn.addVectors(mi.max,Ea.max),mi.expandByPoint(wn)):(mi.expandByPoint(Ea.min),mi.expandByPoint(Ea.max))}mi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wn.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),wn.add(Lr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Z=0;Z<n.count;Z++)o[Z]=new F,l[Z]=new F;let c=new F,u=new F,f=new F,d=new dt,p=new dt,v=new dt,y=new F,g=new F;function m(Z,C,b){c.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,Z),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,b),u.sub(c),f.sub(c),p.sub(d),v.sub(d);let z=1/(p.x*v.y-v.x*p.y);isFinite(z)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(z),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(z),o[Z].add(y),o[C].add(y),o[b].add(y),l[Z].add(g),l[C].add(g),l[b].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let Z=0,C=A.length;Z<C;++Z){let b=A[Z],z=b.start,st=b.count;for(let j=z,tt=z+st;j<tt;j+=3)m(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let M=new F,T=new F,q=new F,D=new F;function B(Z){q.fromBufferAttribute(s,Z),D.copy(q);let C=o[Z];M.copy(C),M.sub(q.multiplyScalar(q.dot(C))).normalize(),T.crossVectors(D,C);let z=T.dot(l[Z])<0?-1:1;a.setXYZW(Z,M.x,M.y,M.z,z)}for(let Z=0,C=A.length;Z<C;++Z){let b=A[Z],z=b.start,st=b.count;for(let j=z,tt=z+st;j<tt;j+=3)B(t.getX(j+0)),B(t.getX(j+1)),B(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let m=0;m<u;m++)d[v++]=c[p++]}return new ni(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new Ge,Xs=new Fa,Ho=new ds,Vf=new F,Dr=new F,Ur=new F,Nr=new F,Hc=new F,ko=new F,Vo=new dt,Go=new dt,Wo=new dt,Gf=new F,Wf=new F,Xf=new F,Xo=new F,qo=new F,an=class extends dn{constructor(t=new ze,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Hc.fromBufferAttribute(f,t),a?ko.addScaledVector(Hc,u):ko.addScaledVector(Hc.sub(e),u))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(Ho.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Ho,Vf)===null||Xs.origin.distanceToSquared(Vf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],m=a[g.materialIndex],A=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,q=M;T<q;T+=3){let D=o.getX(T),B=o.getX(T+1),Z=o.getX(T+2);s=Yo(this,m,t,n,c,u,f,D,B,Z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=v,m=y;g<m;g+=3){let A=o.getX(g),M=o.getX(g+1),T=o.getX(g+2);s=Yo(this,a,t,n,c,u,f,A,M,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],m=a[g.materialIndex],A=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,q=M;T<q;T+=3){let D=T,B=T+1,Z=T+2;s=Yo(this,m,t,n,c,u,f,D,B,Z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,m=y;g<m;g+=3){let A=g,M=g+1,T=g+2;s=Yo(this,a,t,n,c,u,f,A,M,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $m(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Rs,o),l===null)return null;qo.copy(o),qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Nr);let u=$m(i,t,e,n,Dr,Ur,Nr,Xo);if(u){s&&(Vo.fromBufferAttribute(s,o),Go.fromBufferAttribute(s,l),Wo.fromBufferAttribute(s,c),u.uv=tr.getInterpolation(Xo,Dr,Ur,Nr,Vo,Go,Wo,new dt)),r&&(Vo.fromBufferAttribute(r,o),Go.fromBufferAttribute(r,l),Wo.fromBufferAttribute(r,c),u.uv1=tr.getInterpolation(Xo,Dr,Ur,Nr,Vo,Go,Wo,new dt)),a&&(Gf.fromBufferAttribute(a,o),Wf.fromBufferAttribute(a,l),Xf.fromBufferAttribute(a,c),u.normal=tr.getInterpolation(Xo,Dr,Ur,Nr,Gf,Wf,Xf,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};tr.getNormal(Dr,Ur,Nr,f.normal),u.face=f}return u}var gn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function v(y,g,m,A,M,T,q,D,B,Z,C){let b=T/B,z=q/Z,st=T/2,j=q/2,tt=D/2,O=B+1,et=Z+1,_t=0,ot=0,kt=new F;for(let Nt=0;Nt<et;Nt++){let rt=Nt*z-j;for(let de=0;de<O;de++){let me=de*b-st;kt[y]=me*A,kt[g]=rt*M,kt[m]=tt,c.push(kt.x,kt.y,kt.z),kt[y]=0,kt[g]=0,kt[m]=D>0?1:-1,u.push(kt.x,kt.y,kt.z),f.push(de/B),f.push(1-Nt/Z),_t+=1}}for(let Nt=0;Nt<Z;Nt++)for(let rt=0;rt<B;rt++){let de=d+rt+O*Nt,me=d+rt+O*(Nt+1),ht=d+(rt+1)+O*(Nt+1),St=d+(rt+1)+O*Nt;l.push(de,me,St),l.push(me,ht,St),ot+=6}o.addGroup(p,ot,C),p+=ot,d+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ta(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=ta(i[e]);for(let s in n)t[s]=n[s]}return t}function Jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Ds={clone:ta,merge:Jn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ta(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Al=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=cs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new F,qf=new dt,Yf=new dt,Ln=class extends Al{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(Sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Yf),e.subVectors(Yf,qf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,Or=1,Bh=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Fr,Or,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Fr,Or,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Fr,Or,t,e);o.layers=this.layers,this.add(o);let l=new Ln(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Rl=class extends ii{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Jr,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zh=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Yi});r.uniforms.tEquirect.value=e;let a=new an(s,r),o=e.minFilter;return e.minFilter===Qs&&(e.minFilter=Di),new Bh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kc=new F,Qm=new F,tg=new Me,ls=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tg.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new ds,Zo=new F,Oa=class{constructor(t=new ls,e=new ls,n=new ls,s=new ls,r=new ls,a=new ls){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],p=s[8],v=s[9],y=s[10],g=s[11],m=s[12],A=s[13],M=s[14],T=s[15];if(n[0].setComponents(l-r,d-c,g-p,T-m).normalize(),n[1].setComponents(l+r,d+c,g+p,T+m).normalize(),n[2].setComponents(l+a,d+u,g+v,T+A).normalize(),n[3].setComponents(l-a,d-u,g-v,T-A).normalize(),n[4].setComponents(l-o,d-f,g-y,T-M).normalize(),e===cs)n[5].setComponents(l+o,d+f,g+y,T+M).normalize();else if(e===yl)n[5].setComponents(o,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eg(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l._updateRange,d=l.updateRanges;if(i.bindBuffer(c,o),f.count===-1&&d.length===0&&i.bufferSubData(c,0,u),d.length!==0){for(let p=0,v=d.length;p<v;p++){let y=d[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}f.count!==-1&&(i.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,p=[],v=[],y=[],g=[];for(let m=0;m<u;m++){let A=m*d-a;for(let M=0;M<c;M++){let T=M*f-r;v.push(T,-A,0),y.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let M=A+c*m,T=A+c*(m+1),q=A+1+c*(m+1),D=A+1+c*m;p.push(M,T,D),p.push(T,q,D)}this.setIndex(p),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`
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
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,T_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,A_=`#define TOON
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
}`,R_=`#define TOON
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
}`,C_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:ag,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:fg,beginnormal_vertex:dg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:xg,color_fragment:Mg,color_pars_fragment:Sg,color_pars_vertex:Eg,color_vertex:bg,common:Tg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Rg,displacementmap_vertex:Cg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Ig,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ug,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Fg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:Zg,envmap_vertex:Bg,fog_vertex:zg,fog_pars_vertex:Hg,fog_fragment:kg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:$g,lights_toon_pars_fragment:Jg,lights_phong_fragment:Kg,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:d0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:_0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:x0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:E0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:H0,skinbase_vertex:k0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:$0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:j0,uv_vertex:Q0,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:a_,depth_vert:o_,depth_frag:l_,distanceRGBA_vert:c_,distanceRGBA_frag:h_,equirect_vert:u_,equirect_frag:f_,linedashed_vert:d_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:__,meshlambert_frag:v_,meshmatcap_vert:y_,meshmatcap_frag:x_,meshnormal_vert:M_,meshnormal_frag:S_,meshphong_vert:E_,meshphong_frag:b_,meshphysical_vert:T_,meshphysical_frag:w_,meshtoon_vert:A_,meshtoon_frag:R_,points_vert:C_,points_frag:P_,shadow_vert:I_,shadow_frag:L_,sprite_vert:D_,sprite_frag:U_},Ft={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Wi={basic:{uniforms:Jn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Jn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new he(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Jn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Jn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Jn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new he(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Jn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Jn([Ft.points,Ft.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Jn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Jn([Ft.common,Ft.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Jn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Jn([Ft.sprite,Ft.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Jn([Ft.common,Ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Jn([Ft.lights,Ft.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Wi.physical={uniforms:Jn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var $o={r:0,b:0,g:0},Ys=new kn,N_=new Ge;function F_(i,t,e,n,s,r,a){let o=new he(0),l=r===!0?0:1,c,u,f=null,d=0,p=null;function v(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?e:t).get(M)),M}function y(A){let M=!1,T=v(A);T===null?m(o,l):T&&T.isColor&&(m(T,1),M=!0);let q=i.xr.getEnvironmentBlendMode();q==="additive"?n.buffers.color.setClear(0,0,0,1,a):q==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,M){let T=v(M);T&&(T.isCubeTexture||T.mapping===ql)?(u===void 0&&(u=new an(new gn(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ta(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(q,D,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ys.copy(M.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Ys)),u.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Ze,(f!==T||d!==T.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new an(new Cn(2,2),new De({name:"BackgroundMaterial",uniforms:ta(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Ze,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,M){A.getRGB($o,Kd(i)),n.buffers.color.setClear($o.r,$o.g,$o.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(o,l)},render:y,addToRenderList:g}}function O_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,z,st,j,tt){let O=!1,et=f(j,st,z);r!==et&&(r=et,c(r.object)),O=p(b,j,st,tt),O&&v(b,j,st,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,T(b,z,st,j),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,z,st){let j=st.wireframe===!0,tt=n[b.id];tt===void 0&&(tt={},n[b.id]=tt);let O=tt[z.id];O===void 0&&(O={},tt[z.id]=O);let et=O[j];return et===void 0&&(et=d(l()),O[j]=et),et}function d(b){let z=[],st=[],j=[];for(let tt=0;tt<e;tt++)z[tt]=0,st[tt]=0,j[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:st,attributeDivisors:j,object:b,attributes:{},index:null}}function p(b,z,st,j){let tt=r.attributes,O=z.attributes,et=0,_t=st.getAttributes();for(let ot in _t)if(_t[ot].location>=0){let Nt=tt[ot],rt=O[ot];if(rt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),Nt===void 0||Nt.attribute!==rt||rt&&Nt.data!==rt.data)return!0;et++}return r.attributesNum!==et||r.index!==j}function v(b,z,st,j){let tt={},O=z.attributes,et=0,_t=st.getAttributes();for(let ot in _t)if(_t[ot].location>=0){let Nt=O[ot];Nt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Nt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Nt=b.instanceColor));let rt={};rt.attribute=Nt,Nt&&Nt.data&&(rt.data=Nt.data),tt[ot]=rt,et++}r.attributes=tt,r.attributesNum=et,r.index=j}function y(){let b=r.newAttributes;for(let z=0,st=b.length;z<st;z++)b[z]=0}function g(b){m(b,0)}function m(b,z){let st=r.newAttributes,j=r.enabledAttributes,tt=r.attributeDivisors;st[b]=1,j[b]===0&&(i.enableVertexAttribArray(b),j[b]=1),tt[b]!==z&&(i.vertexAttribDivisor(b,z),tt[b]=z)}function A(){let b=r.newAttributes,z=r.enabledAttributes;for(let st=0,j=z.length;st<j;st++)z[st]!==b[st]&&(i.disableVertexAttribArray(st),z[st]=0)}function M(b,z,st,j,tt,O,et){et===!0?i.vertexAttribIPointer(b,z,st,tt,O):i.vertexAttribPointer(b,z,st,j,tt,O)}function T(b,z,st,j){y();let tt=j.attributes,O=st.getAttributes(),et=z.defaultAttributeValues;for(let _t in O){let ot=O[_t];if(ot.location>=0){let kt=tt[_t];if(kt===void 0&&(_t==="instanceMatrix"&&b.instanceMatrix&&(kt=b.instanceMatrix),_t==="instanceColor"&&b.instanceColor&&(kt=b.instanceColor)),kt!==void 0){let Nt=kt.normalized,rt=kt.itemSize,de=t.get(kt);if(de===void 0)continue;let me=de.buffer,ht=de.type,St=de.bytesPerElement,Vt=ht===i.INT||ht===i.UNSIGNED_INT||kt.gpuType===bu;if(kt.isInterleavedBufferAttribute){let It=kt.data,$t=It.stride,pe=kt.offset;if(It.isInstancedInterleavedBuffer){for(let se=0;se<ot.locationSize;se++)m(ot.location+se,It.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let se=0;se<ot.locationSize;se++)g(ot.location+se);i.bindBuffer(i.ARRAY_BUFFER,me);for(let se=0;se<ot.locationSize;se++)M(ot.location+se,rt/ot.locationSize,ht,Nt,$t*St,(pe+rt/ot.locationSize*se)*St,Vt)}else{if(kt.isInstancedBufferAttribute){for(let It=0;It<ot.locationSize;It++)m(ot.location+It,kt.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let It=0;It<ot.locationSize;It++)g(ot.location+It);i.bindBuffer(i.ARRAY_BUFFER,me);for(let It=0;It<ot.locationSize;It++)M(ot.location+It,rt/ot.locationSize,ht,Nt,rt*St,rt/ot.locationSize*It*St,Vt)}}else if(et!==void 0){let Nt=et[_t];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(ot.location,Nt);break;case 3:i.vertexAttrib3fv(ot.location,Nt);break;case 4:i.vertexAttrib4fv(ot.location,Nt);break;default:i.vertexAttrib1fv(ot.location,Nt)}}}}A()}function q(){Z();for(let b in n){let z=n[b];for(let st in z){let j=z[st];for(let tt in j)u(j[tt].object),delete j[tt];delete z[st]}delete n[b]}}function D(b){if(n[b.id]===void 0)return;let z=n[b.id];for(let st in z){let j=z[st];for(let tt in j)u(j[tt].object),delete j[tt];delete z[st]}delete n[b.id]}function B(b){for(let z in n){let st=n[z];if(st[b.id]===void 0)continue;let j=st[b.id];for(let tt in j)u(j[tt].object),delete j[tt];delete st[b.id]}}function Z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Z,resetDefaultState:C,dispose:q,releaseStatesOfGeometry:D,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:g,disableUnusedAttributes:A}}function B_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v];e.update(p,n,1)}function l(c,u,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],u[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let v=0;for(let y=0;y<f;y++)v+=u[y];for(let y=0;y<d.length;y++)e.update(v,n,d[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Ui&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let B=D===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==us&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==qi&&!B)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,q=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:m,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:T,maxSamples:q}}function H_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ls,o=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let v=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let A=r?0:n,M=A*4,T=m.clippingState||null;l.value=T,T=u(v,d,M,p);for(let q=0;q!==M;++q)T[q]=e[q];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,p,v){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let m=p+y*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,T=p;M!==y;++M,T+=4)a.copy(f[M]).applyMatrix4(A,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function k_(i){let t=new WeakMap;function e(a,o){return o===ih?a.mapping=Jr:o===sh&&(a.mapping=Kr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ih||o===sh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ea=class extends Al{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wr=4,Zf=[.125,.215,.35,.446,.526,.582],Ks=20,Vc=new ea,$f=new he,Gc=null,Wc=0,Xc=0,qc=!1,$s=(1+Math.sqrt(5))/2,Br=1/$s,Jf=[new F(-$s,Br,0),new F($s,Br,0),new F(-Br,0,$s),new F(Br,0,$s),new F(0,$s,-Br),new F(0,$s,Br),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Wc,Xc),this._renderer.xr.enabled=qc,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jr||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:_i,format:Ui,colorSpace:Ls,depthBuffer:!1},s=Kf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(r)),this._blurMaterial=G_(r,t,e)}return s}_compileMaterial(t){let e=new an(this._lodPlanes[0],t);this._renderer.compile(e,Vc)}_sceneToCubeUV(t,e,n,s){let o=new Ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor($f),u.toneMapping=ws,u.autoClear=!1;let p=new Fe({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),v=new an(new gn,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy($f),y=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):A===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;Jo(s,A*M,m>2?M:0,M,M),u.setRenderTarget(s),y&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Jr||t.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new an(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Jo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Vc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new an(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ks-1),y=r/v,g=isFinite(r)?1+Math.floor(u*y):Ks;g>Ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ks}`);let m=[],A=0;for(let B=0;B<Ks;++B){let Z=B/y,C=Math.exp(-Z*Z/2);m.push(C),B===0?A+=C:B<g&&(A+=2*C)}for(let B=0;B<m.length;B++)m[B]=m[B]/A;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;let T=this._sizeLods[s],q=3*T*(s>M-Wr?s-M+Wr:0),D=4*(this._cubeSize-T);Jo(e,q,D,3*T,2*T),l.setRenderTarget(e),l.render(f,Vc)}};function V_(i){let t=[],e=[],n=[],s=i,r=i-Wr+1+Zf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Wr?l=Zf[a-i+Wr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,y=3,g=2,m=1,A=new Float32Array(y*v*p),M=new Float32Array(g*v*p),T=new Float32Array(m*v*p);for(let D=0;D<p;D++){let B=D%3*2/3-1,Z=D>2?0:-1,C=[B,Z,0,B+2/3,Z,0,B+2/3,Z+1,0,B,Z,0,B+2/3,Z+1,0,B,Z+1,0];A.set(C,y*v*D),M.set(d,g*v*D);let b=[D,D,D,D,D,D];T.set(b,m*v*D)}let q=new ze;q.setAttribute("position",new ni(A,y)),q.setAttribute("uv",new ni(M,g)),q.setAttribute("faceIndex",new ni(T,m)),t.push(q),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kf(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function G_(i,t,e){let n=new Float32Array(Ks),s=new F(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function jf(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Qf(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function W_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ih||l===sh,u=l===Jr||l===Kr;if(c||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new na(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new na(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function X_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lu("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let y=d.morphAttributes[v];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let v in p){let y=p[v];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,v=f.attributes.position,y=0;if(p!==null){let A=p.array;y=p.version;for(let M=0,T=A.length;M<T;M+=3){let q=A[M+0],D=A[M+1],B=A[M+2];d.push(q,D,D,B,B,q)}}else if(v!==void 0){let A=v.array;y=v.version;for(let M=0,T=A.length/3-1;M<T;M+=3){let q=M+0,D=M+1,B=M+2;d.push(q,D,D,B,B,q)}}else return;let g=new($d(d)?wl:Tl)(d,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Y_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,d*a,v),e.update(p,n,v))}function u(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];e.update(g,n,1)}function f(d,p,v,y){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,p[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,v);let m=0;for(let A=0;A<v;A++)m+=p[A];for(let A=0;A<y.length;A++)e.update(m,n,y[A])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Z_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,t,e){let n=new WeakMap,s=new Qe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],M=0;p===!0&&(M=1),v===!0&&(M=2),y===!0&&(M=3);let T=o.attributes.position.count*M,q=1;T>t.maxTextureSize&&(q=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let D=new Float32Array(T*q*4*f),B=new El(D,T,q,f);B.type=qi,B.needsUpdate=!0;let Z=M*4;for(let b=0;b<f;b++){let z=g[b],st=m[b],j=A[b],tt=T*q*4*b;for(let O=0;O<z.count;O++){let et=O*Z;p===!0&&(s.fromBufferAttribute(z,O),D[tt+et+0]=s.x,D[tt+et+1]=s.y,D[tt+et+2]=s.z,D[tt+et+3]=0),v===!0&&(s.fromBufferAttribute(st,O),D[tt+et+4]=s.x,D[tt+et+5]=s.y,D[tt+et+6]=s.z,D[tt+et+7]=0),y===!0&&(s.fromBufferAttribute(j,O),D[tt+et+8]=s.x,D[tt+et+9]=s.y,D[tt+et+10]=s.z,D[tt+et+11]=j.itemSize===4?s.w:1)}}d={count:f,texture:B,size:new dt(T,q)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function J_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Cl=class extends ii{constructor(t,e,n,s,r,a,o,l,c,u=Yr){if(u!==Yr&&u!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Yr&&(n=er),n===void 0&&u===Qr&&(n=jr),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qd=new ii,td=new Cl(1,1),tp=new El,ep=new Oh,np=new Rl,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function En(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(En(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),bn(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(En(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),bn(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(En(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),bn(e,n)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(td.compareFunction=Zd,r=td):r=Qd,e.setTexture2D(t||r,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ep,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||np,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tp,s)}function gv(i){switch(i){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function _v(i,t){i.uniform1fv(this.addr,t)}function vv(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function yv(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function Mv(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sv(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ev(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bv(i,t){i.uniform1iv(this.addr,t)}function Tv(i,t){i.uniform2iv(this.addr,t)}function wv(i,t){i.uniform3iv(this.addr,t)}function Av(i,t){i.uniform4iv(this.addr,t)}function Rv(i,t){i.uniform1uiv(this.addr,t)}function Cv(i,t){i.uniform2uiv(this.addr,t)}function Pv(i,t){i.uniform3uiv(this.addr,t)}function Iv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Qd,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ep,r[a])}function Uv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||np,r[a])}function Nv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);En(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tp,r[a])}function Fv(i){switch(i){case 5126:return _v;case 35664:return vv;case 35665:return yv;case 35666:return xv;case 35674:return Mv;case 35675:return Sv;case 35676:return Ev;case 5124:case 35670:return bv;case 35667:case 35671:return Tv;case 35668:case 35672:return wv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}var Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function Ov(i,t,e){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(e,c===void 0?new Hh(o,i,t):new kh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Vh(o),ad(e,f)),e=f}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ov(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bv=37297,zv=0;function Hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function kv(i){let t=Oe.getPrimaries(Oe.workingColorSpace),e=Oe.getPrimaries(i),n;switch(t===e?n="":t===vl&&e===_l?n="LinearDisplayP3ToLinearSRGB":t===_l&&e===vl&&(n="LinearSRGBToLinearDisplayP3"),i){case Ls:case Yl:return[n,"LinearTransferOETF"];case gi:case Iu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hv(i.getShaderSource(t),a)}else return s}function Vv(i,t){let e=kv(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Gv(i,t){let e;switch(t){case yu:e="Linear";break;case xu:e="Reinhard";break;case Mu:e="OptimizedCineon";break;case Su:e="ACESFilmic";break;case Eu:e="AgX";break;case ja:e="Neutral";break;case Sm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function Xv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ia(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(Yv,$v)}var Zv=new Map;function $v(i,t){let e=xe[t];if(e===void 0){let n=Zv.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gh(e)}var Jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Jv,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function jv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function Qv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case Kr:t="ENVMAP_TYPE_CUBE";break;case ql:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ty(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Kr&&(t="ENVMAP_MODE_REFRACTION"),t}function ey(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fd:t="ENVMAP_BLENDING_MULTIPLY";break;case xm:t="ENVMAP_BLENDING_MIX";break;case Mm:t="ENVMAP_BLENDING_ADD";break}return t}function ny(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jv(e),c=Qv(e),u=ty(e),f=ey(e),d=ny(e),p=Wv(e),v=Xv(r),y=s.createProgram(),g,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ia).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(g=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?xe.tonemapping_pars_fragment:"",e.toneMapping!==ws?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Vv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Gh(a),a=cd(a,e),a=hd(a,e),o=Gh(o),o=cd(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=A+g+a,T=A+m+o,q=od(s,s.VERTEX_SHADER,M),D=od(s,s.FRAGMENT_SHADER,T);s.attachShader(y,q),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function B(z){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(y).trim(),j=s.getShaderInfoLog(q).trim(),tt=s.getShaderInfoLog(D).trim(),O=!0,et=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,q,D);else{let _t=ld(s,q,"vertex"),ot=ld(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+st+`
`+_t+`
`+ot)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(j===""||tt==="")&&(et=!1);et&&(z.diagnostics={runnable:O,programLog:st,vertexShader:{log:j,prefix:g},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(q),s.deleteShader(D),Z=new $r(s,y),C=qv(s,y)}let Z;this.getUniforms=function(){return Z===void 0&&B(this),Z};let C;this.getAttributes=function(){return C===void 0&&B(this),C};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Bv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=q,this.fragmentShader=D,this}var sy=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}},Xh=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i,t,e,n,s,r,a){let o=new bl,l=new Wh,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(C){return c.add(C),C===0?"uv":`uv${C}`}function g(C,b,z,st,j){let tt=st.fog,O=j.geometry,et=C.isMeshStandardMaterial?st.environment:null,_t=(C.isMeshStandardMaterial?e:t).get(C.envMap||et),ot=_t&&_t.mapping===ql?_t.image.height:null,kt=v[C.type];C.precision!==null&&(p=s.getMaxPrecision(C.precision),p!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",p,"instead."));let Nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=Nt!==void 0?Nt.length:0,de=0;O.morphAttributes.position!==void 0&&(de=1),O.morphAttributes.normal!==void 0&&(de=2),O.morphAttributes.color!==void 0&&(de=3);let me,ht,St,Vt;if(kt){let be=Wi[kt];me=be.vertexShader,ht=be.fragmentShader}else me=C.vertexShader,ht=C.fragmentShader,l.update(C),St=l.getVertexShaderID(C),Vt=l.getFragmentShaderID(C);let It=i.getRenderTarget(),$t=j.isInstancedMesh===!0,pe=j.isBatchedMesh===!0,se=!!C.map,ge=!!C.matcap,w=!!_t,gt=!!C.aoMap,Mt=!!C.lightMap,Lt=!!C.bumpMap,ut=!!C.normalMap,ne=!!C.displacementMap,Pt=!!C.emissiveMap,Gt=!!C.metalnessMap,L=!!C.roughnessMap,x=C.anisotropy>0,Q=C.clearcoat>0,vt=C.dispersion>0,pt=C.iridescence>0,lt=C.sheen>0,te=C.transmission>0,Dt=x&&!!C.anisotropyMap,zt=Q&&!!C.clearcoatMap,re=Q&&!!C.clearcoatNormalMap,Et=Q&&!!C.clearcoatRoughnessMap,Bt=pt&&!!C.iridescenceMap,Se=pt&&!!C.iridescenceThicknessMap,ue=lt&&!!C.sheenColorMap,Wt=lt&&!!C.sheenRoughnessMap,fe=!!C.specularMap,_e=!!C.specularColorMap,Ke=!!C.specularIntensityMap,W=te&&!!C.transmissionMap,bt=te&&!!C.thicknessMap,ct=!!C.gradientMap,ft=!!C.alphaMap,Ct=C.alphaTest>0,oe=!!C.alphaHash,Ee=!!C.extensions,on=ws;C.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(on=i.toneMapping);let fn={shaderID:kt,shaderType:C.type,shaderName:C.name,vertexShader:me,fragmentShader:ht,defines:C.defines,customVertexShaderID:St,customFragmentShaderID:Vt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:p,batching:pe,batchingColor:pe&&j._colorsTexture!==null,instancing:$t,instancingColor:$t&&j.instanceColor!==null,instancingMorph:$t&&j.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Ls,alphaToCoverage:!!C.alphaToCoverage,map:se,matcap:ge,envMap:w,envMapMode:w&&_t.mapping,envMapCubeUVHeight:ot,aoMap:gt,lightMap:Mt,bumpMap:Lt,normalMap:ut,displacementMap:d&&ne,emissiveMap:Pt,normalMapObjectSpace:ut&&C.normalMapType===wm,normalMapTangentSpace:ut&&C.normalMapType===Yd,metalnessMap:Gt,roughnessMap:L,anisotropy:x,anisotropyMap:Dt,clearcoat:Q,clearcoatMap:zt,clearcoatNormalMap:re,clearcoatRoughnessMap:Et,dispersion:vt,iridescence:pt,iridescenceMap:Bt,iridescenceThicknessMap:Se,sheen:lt,sheenColorMap:ue,sheenRoughnessMap:Wt,specularMap:fe,specularColorMap:_e,specularIntensityMap:Ke,transmission:te,transmissionMap:W,thicknessMap:bt,gradientMap:ct,opaque:C.transparent===!1&&C.blending===qr&&C.alphaToCoverage===!1,alphaMap:ft,alphaTest:Ct,alphaHash:oe,combine:C.combine,mapUv:se&&y(C.map.channel),aoMapUv:gt&&y(C.aoMap.channel),lightMapUv:Mt&&y(C.lightMap.channel),bumpMapUv:Lt&&y(C.bumpMap.channel),normalMapUv:ut&&y(C.normalMap.channel),displacementMapUv:ne&&y(C.displacementMap.channel),emissiveMapUv:Pt&&y(C.emissiveMap.channel),metalnessMapUv:Gt&&y(C.metalnessMap.channel),roughnessMapUv:L&&y(C.roughnessMap.channel),anisotropyMapUv:Dt&&y(C.anisotropyMap.channel),clearcoatMapUv:zt&&y(C.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&y(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&y(C.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&y(C.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&y(C.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&y(C.sheenRoughnessMap.channel),specularMapUv:fe&&y(C.specularMap.channel),specularColorMapUv:_e&&y(C.specularColorMap.channel),specularIntensityMapUv:Ke&&y(C.specularIntensityMap.channel),transmissionMapUv:W&&y(C.transmissionMap.channel),thicknessMapUv:bt&&y(C.thicknessMap.channel),alphaMapUv:ft&&y(C.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ut||x),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!O.attributes.uv&&(se||ft),fog:!!tt,useFog:C.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:j.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:de,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:on,decodeVideoTexture:se&&C.map.isVideoTexture===!0&&Oe.getTransfer(C.map.colorSpace)===Ze,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===cn,flipSided:C.side===Rn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ee&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&C.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return fn.vertexUv1s=c.has(1),fn.vertexUv2s=c.has(2),fn.vertexUv3s=c.has(3),c.clear(),fn}function m(C){let b=[];if(C.shaderID?b.push(C.shaderID):(b.push(C.customVertexShaderID),b.push(C.customFragmentShaderID)),C.defines!==void 0)for(let z in C.defines)b.push(z),b.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(A(b,C),M(b,C),b.push(i.outputColorSpace)),b.push(C.customProgramCacheKey),b.join()}function A(C,b){C.push(b.precision),C.push(b.outputColorSpace),C.push(b.envMapMode),C.push(b.envMapCubeUVHeight),C.push(b.mapUv),C.push(b.alphaMapUv),C.push(b.lightMapUv),C.push(b.aoMapUv),C.push(b.bumpMapUv),C.push(b.normalMapUv),C.push(b.displacementMapUv),C.push(b.emissiveMapUv),C.push(b.metalnessMapUv),C.push(b.roughnessMapUv),C.push(b.anisotropyMapUv),C.push(b.clearcoatMapUv),C.push(b.clearcoatNormalMapUv),C.push(b.clearcoatRoughnessMapUv),C.push(b.iridescenceMapUv),C.push(b.iridescenceThicknessMapUv),C.push(b.sheenColorMapUv),C.push(b.sheenRoughnessMapUv),C.push(b.specularMapUv),C.push(b.specularColorMapUv),C.push(b.specularIntensityMapUv),C.push(b.transmissionMapUv),C.push(b.thicknessMapUv),C.push(b.combine),C.push(b.fogExp2),C.push(b.sizeAttenuation),C.push(b.morphTargetsCount),C.push(b.morphAttributeCount),C.push(b.numDirLights),C.push(b.numPointLights),C.push(b.numSpotLights),C.push(b.numSpotLightMaps),C.push(b.numHemiLights),C.push(b.numRectAreaLights),C.push(b.numDirLightShadows),C.push(b.numPointLightShadows),C.push(b.numSpotLightShadows),C.push(b.numSpotLightShadowsWithMaps),C.push(b.numLightProbes),C.push(b.shadowMapType),C.push(b.toneMapping),C.push(b.numClippingPlanes),C.push(b.numClipIntersection),C.push(b.depthPacking)}function M(C,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.doubleSided&&o.enable(10),b.flipSided&&o.enable(11),b.useDepthPacking&&o.enable(12),b.dithering&&o.enable(13),b.transmission&&o.enable(14),b.sheen&&o.enable(15),b.opaque&&o.enable(16),b.pointsUvs&&o.enable(17),b.decodeVideoTexture&&o.enable(18),b.alphaToCoverage&&o.enable(19),C.push(o.mask)}function T(C){let b=v[C.type],z;if(b){let st=Wi[b];z=Ds.clone(st.uniforms)}else z=C.uniforms;return z}function q(C,b){let z;for(let st=0,j=u.length;st<j;st++){let tt=u[st];if(tt.cacheKey===b){z=tt,++z.usedTimes;break}}return z===void 0&&(z=new iy(i,b,C,r),u.push(z)),z}function D(C){if(--C.usedTimes===0){let b=u.indexOf(C);u[b]=u[u.length-1],u.pop(),C.destroy()}}function B(C){l.remove(C)}function Z(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:T,acquireProgram:q,releaseProgram:D,releaseShaderCache:B,programs:u,dispose:Z}}function ay(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function oy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,p,v,y,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:y,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function o(f,d,p,v,y,g){let m=a(f,d,p,v,y,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,d,p,v,y,g){let m=a(f,d,p,v,y,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||oy),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ly(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pd,i.set(n,[a])):s>=r.length?(a=new pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new he};break;case"SpotLight":e={position:new F,direction:new F,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uy=0;function fy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dy(i){let t=new cy,e=hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Ge,a=new Ge;function o(c){let u=0,f=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,v=0,y=0,g=0,m=0,A=0,M=0,T=0,q=0,D=0,B=0;c.sort(fy);for(let C=0,b=c.length;C<b;C++){let z=c[C],st=z.color,j=z.intensity,tt=z.distance,O=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=st.r*j,f+=st.g*j,d+=st.b*j;else if(z.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(z.sh.coefficients[et],j);B++}else if(z.isDirectionalLight){let et=t.get(z);if(et.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let _t=z.shadow,ot=e.get(z);ot.shadowIntensity=_t.intensity,ot.shadowBias=_t.bias,ot.shadowNormalBias=_t.normalBias,ot.shadowRadius=_t.radius,ot.shadowMapSize=_t.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=z.shadow.matrix,A++}n.directional[p]=et,p++}else if(z.isSpotLight){let et=t.get(z);et.position.setFromMatrixPosition(z.matrixWorld),et.color.copy(st).multiplyScalar(j),et.distance=tt,et.coneCos=Math.cos(z.angle),et.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),et.decay=z.decay,n.spot[y]=et;let _t=z.shadow;if(z.map&&(n.spotLightMap[q]=z.map,q++,_t.updateMatrices(z),z.castShadow&&D++),n.spotLightMatrix[y]=_t.matrix,z.castShadow){let ot=e.get(z);ot.shadowIntensity=_t.intensity,ot.shadowBias=_t.bias,ot.shadowNormalBias=_t.normalBias,ot.shadowRadius=_t.radius,ot.shadowMapSize=_t.mapSize,n.spotShadow[y]=ot,n.spotShadowMap[y]=O,T++}y++}else if(z.isRectAreaLight){let et=t.get(z);et.color.copy(st).multiplyScalar(j),et.halfWidth.set(z.width*.5,0,0),et.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=et,g++}else if(z.isPointLight){let et=t.get(z);if(et.color.copy(z.color).multiplyScalar(z.intensity),et.distance=z.distance,et.decay=z.decay,z.castShadow){let _t=z.shadow,ot=e.get(z);ot.shadowIntensity=_t.intensity,ot.shadowBias=_t.bias,ot.shadowNormalBias=_t.normalBias,ot.shadowRadius=_t.radius,ot.shadowMapSize=_t.mapSize,ot.shadowCameraNear=_t.camera.near,ot.shadowCameraFar=_t.camera.far,n.pointShadow[v]=ot,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=z.shadow.matrix,M++}n.point[v]=et,v++}else if(z.isHemisphereLight){let et=t.get(z);et.skyColor.copy(z.color).multiplyScalar(j),et.groundColor.copy(z.groundColor).multiplyScalar(j),n.hemi[m]=et,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let Z=n.hash;(Z.directionalLength!==p||Z.pointLength!==v||Z.spotLength!==y||Z.rectAreaLength!==g||Z.hemiLength!==m||Z.numDirectionalShadows!==A||Z.numPointShadows!==M||Z.numSpotShadows!==T||Z.numSpotMaps!==q||Z.numLightProbes!==B)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=T+q-D,n.spotLightMap.length=q,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=B,Z.directionalLength=p,Z.pointLength=v,Z.spotLength=y,Z.rectAreaLength=g,Z.hemiLength=m,Z.numDirectionalShadows=A,Z.numPointShadows=M,Z.numSpotShadows=T,Z.numSpotMaps=q,Z.numLightProbes=B,n.version=uy++)}function l(c,u){let f=0,d=0,p=0,v=0,y=0,g=u.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){let M=c[m];if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function md(i){let t=new dy(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function py(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new md(i),t.set(s,[o])):r>=a.length?(o=new md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var qh=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yh=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`;function _y(i,t,e){let n=new Oa,s=new dt,r=new dt,a=new Qe,o=new qh({depthPacking:Tm}),l=new Yh,c={},u=e.maxTextureSize,f={[Rs]:Rn,[Rn]:Rs,[cn]:cn},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:my,fragmentShader:gy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ze;v.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new an(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nd;let m=this.type;this.render=function(D,B,Z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let C=i.getRenderTarget(),b=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),st=i.state;st.setBlending(Yi),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);let j=m!==os&&this.type===os,tt=m===os&&this.type!==os;for(let O=0,et=D.length;O<et;O++){let _t=D[O],ot=_t.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let kt=ot.getFrameExtents();if(s.multiply(kt),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/kt.x),s.x=r.x*kt.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/kt.y),s.y=r.y*kt.y,ot.mapSize.y=r.y)),ot.map===null||j===!0||tt===!0){let rt=this.type!==os?{minFilter:ei,magFilter:ei}:{};ot.map!==null&&ot.map.dispose(),ot.map=new Dn(s.x,s.y,rt),ot.map.texture.name=_t.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let Nt=ot.getViewportCount();for(let rt=0;rt<Nt;rt++){let de=ot.getViewport(rt);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),st.viewport(a),ot.updateMatrices(_t,rt),n=ot.getFrustum(),T(B,Z,ot.camera,_t,this.type)}ot.isPointLightShadow!==!0&&this.type===os&&A(ot,Z),ot.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,b,z)};function A(D,B){let Z=t.update(y);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Dn(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(B,null,Z,d,y,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(B,null,Z,p,y,null)}function M(D,B,Z,C){let b=null,z=Z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(z!==void 0)b=z;else if(b=Z.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let st=b.uuid,j=B.uuid,tt=c[st];tt===void 0&&(tt={},c[st]=tt);let O=tt[j];O===void 0&&(O=b.clone(),tt[j]=O,B.addEventListener("dispose",q)),b=O}if(b.visible=B.visible,b.wireframe=B.wireframe,C===os?b.side=B.shadowSide!==null?B.shadowSide:B.side:b.side=B.shadowSide!==null?B.shadowSide:f[B.side],b.alphaMap=B.alphaMap,b.alphaTest=B.alphaTest,b.map=B.map,b.clipShadows=B.clipShadows,b.clippingPlanes=B.clippingPlanes,b.clipIntersection=B.clipIntersection,b.displacementMap=B.displacementMap,b.displacementScale=B.displacementScale,b.displacementBias=B.displacementBias,b.wireframeLinewidth=B.wireframeLinewidth,b.linewidth=B.linewidth,Z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let st=i.properties.get(b);st.light=Z}return b}function T(D,B,Z,C,b){if(D.visible===!1)return;if(D.layers.test(B.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===os)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld);let j=t.update(D),tt=D.material;if(Array.isArray(tt)){let O=j.groups;for(let et=0,_t=O.length;et<_t;et++){let ot=O[et],kt=tt[ot.materialIndex];if(kt&&kt.visible){let Nt=M(D,kt,C,b);D.onBeforeShadow(i,D,B,Z,j,Nt,ot),i.renderBufferDirect(Z,null,j,Nt,D,ot),D.onAfterShadow(i,D,B,Z,j,Nt,ot)}}}else if(tt.visible){let O=M(D,tt,C,b);D.onBeforeShadow(i,D,B,Z,j,O,null),i.renderBufferDirect(Z,null,j,O,D,null),D.onAfterShadow(i,D,B,Z,j,O,null)}}let st=D.children;for(let j=0,tt=st.length;j<tt;j++)T(st[j],B,Z,C,b)}function q(D){D.target.removeEventListener("dispose",q);for(let Z in c){let C=c[Z],b=D.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function vy(i){function t(){let W=!1,bt=new Qe,ct=null,ft=new Qe(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!W&&(i.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){W=Ct},setClear:function(Ct,oe,Ee,on,fn){fn===!0&&(Ct*=on,oe*=on,Ee*=on),bt.set(Ct,oe,Ee,on),ft.equals(bt)===!1&&(i.clearColor(Ct,oe,Ee,on),ft.copy(bt))},reset:function(){W=!1,ct=null,ft.set(-1,0,0,0)}}}function e(){let W=!1,bt=null,ct=null,ft=null;return{setTest:function(Ct){Ct?Vt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Ct){bt!==Ct&&!W&&(i.depthMask(Ct),bt=Ct)},setFunc:function(Ct){if(ct!==Ct){switch(Ct){case dm:i.depthFunc(i.NEVER);break;case pm:i.depthFunc(i.ALWAYS);break;case mm:i.depthFunc(i.LESS);break;case pl:i.depthFunc(i.LEQUAL);break;case gm:i.depthFunc(i.EQUAL);break;case _m:i.depthFunc(i.GEQUAL);break;case vm:i.depthFunc(i.GREATER);break;case ym:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Ct}},setLocked:function(Ct){W=Ct},setClear:function(Ct){ft!==Ct&&(i.clearDepth(Ct),ft=Ct)},reset:function(){W=!1,bt=null,ct=null,ft=null}}}function n(){let W=!1,bt=null,ct=null,ft=null,Ct=null,oe=null,Ee=null,on=null,fn=null;return{setTest:function(be){W||(be?Vt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(be){bt!==be&&!W&&(i.stencilMask(be),bt=be)},setFunc:function(be,oi,Vn){(ct!==be||ft!==oi||Ct!==Vn)&&(i.stencilFunc(be,oi,Vn),ct=be,ft=oi,Ct=Vn)},setOp:function(be,oi,Vn){(oe!==be||Ee!==oi||on!==Vn)&&(i.stencilOp(be,oi,Vn),oe=be,Ee=oi,on=Vn)},setLocked:function(be){W=be},setClear:function(be){fn!==be&&(i.clearStencil(be),fn=be)},reset:function(){W=!1,bt=null,ct=null,ft=null,Ct=null,oe=null,Ee=null,on=null,fn=null}}}let s=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,d=[],p=null,v=!1,y=null,g=null,m=null,A=null,M=null,T=null,q=null,D=new he(0,0,0),B=0,Z=!1,C=null,b=null,z=null,st=null,j=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,et=0,_t=i.getParameter(i.VERSION);_t.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(_t)[1]),O=et>=1):_t.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(_t)[1]),O=et>=2);let ot=null,kt={},Nt=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),de=new Qe().fromArray(Nt),me=new Qe().fromArray(rt);function ht(W,bt,ct,ft){let Ct=new Uint8Array(4),oe=i.createTexture();i.bindTexture(W,oe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<ct;Ee++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(bt+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return oe}let St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Vt(i.DEPTH_TEST),r.setFunc(pl),Lt(!1),ut(Mf),Vt(i.CULL_FACE),gt(Yi);function Vt(W){c[W]!==!0&&(i.enable(W),c[W]=!0)}function It(W){c[W]!==!1&&(i.disable(W),c[W]=!1)}function $t(W,bt){return u[W]!==bt?(i.bindFramebuffer(W,bt),u[W]=bt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function pe(W,bt){let ct=d,ft=!1;if(W){ct=f.get(bt),ct===void 0&&(ct=[],f.set(bt,ct));let Ct=W.textures;if(ct.length!==Ct.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ee=Ct.length;oe<Ee;oe++)ct[oe]=i.COLOR_ATTACHMENT0+oe;ct.length=Ct.length,ft=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ct)}function se(W){return p!==W?(i.useProgram(W),p=W,!0):!1}let ge={[Js]:i.FUNC_ADD,[Jp]:i.FUNC_SUBTRACT,[Kp]:i.FUNC_REVERSE_SUBTRACT};ge[jp]=i.MIN,ge[Qp]=i.MAX;let w={[tm]:i.ZERO,[em]:i.ONE,[nm]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[lm]:i.SRC_ALPHA_SATURATE,[am]:i.DST_COLOR,[sm]:i.DST_ALPHA,[im]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[om]:i.ONE_MINUS_DST_COLOR,[rm]:i.ONE_MINUS_DST_ALPHA,[cm]:i.CONSTANT_COLOR,[hm]:i.ONE_MINUS_CONSTANT_COLOR,[um]:i.CONSTANT_ALPHA,[fm]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(W,bt,ct,ft,Ct,oe,Ee,on,fn,be){if(W===Yi){v===!0&&(It(i.BLEND),v=!1);return}if(v===!1&&(Vt(i.BLEND),v=!0),W!==$p){if(W!==y||be!==Z){if((g!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),g=Js,M=Js),be)switch(W){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ef:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}m=null,A=null,T=null,q=null,D.set(0,0,0),B=0,y=W,Z=be}return}Ct=Ct||bt,oe=oe||ct,Ee=Ee||ft,(bt!==g||Ct!==M)&&(i.blendEquationSeparate(ge[bt],ge[Ct]),g=bt,M=Ct),(ct!==m||ft!==A||oe!==T||Ee!==q)&&(i.blendFuncSeparate(w[ct],w[ft],w[oe],w[Ee]),m=ct,A=ft,T=oe,q=Ee),(on.equals(D)===!1||fn!==B)&&(i.blendColor(on.r,on.g,on.b,fn),D.copy(on),B=fn),y=W,Z=!1}function Mt(W,bt){W.side===cn?It(i.CULL_FACE):Vt(i.CULL_FACE);let ct=W.side===Rn;bt&&(ct=!ct),Lt(ct),W.blending===qr&&W.transparent===!1?gt(Yi):gt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),s.setMask(W.colorWrite);let ft=W.stencilWrite;a.setTest(ft),ft&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Pt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Vt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(W){C!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),C=W)}function ut(W){W!==qp?(Vt(i.CULL_FACE),W!==b&&(W===Mf?i.cullFace(i.BACK):W===Yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),b=W}function ne(W){W!==z&&(O&&i.lineWidth(W),z=W)}function Pt(W,bt,ct){W?(Vt(i.POLYGON_OFFSET_FILL),(st!==bt||j!==ct)&&(i.polygonOffset(bt,ct),st=bt,j=ct)):It(i.POLYGON_OFFSET_FILL)}function Gt(W){W?Vt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function L(W){W===void 0&&(W=i.TEXTURE0+tt-1),ot!==W&&(i.activeTexture(W),ot=W)}function x(W,bt,ct){ct===void 0&&(ot===null?ct=i.TEXTURE0+tt-1:ct=ot);let ft=kt[ct];ft===void 0&&(ft={type:void 0,texture:void 0},kt[ct]=ft),(ft.type!==W||ft.texture!==bt)&&(ot!==ct&&(i.activeTexture(ct),ot=ct),i.bindTexture(W,bt||St[W]),ft.type=W,ft.texture=bt)}function Q(){let W=kt[ot];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function vt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function zt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(W){de.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),de.copy(W))}function Wt(W){me.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),me.copy(W))}function fe(W,bt){let ct=l.get(bt);ct===void 0&&(ct=new WeakMap,l.set(bt,ct));let ft=ct.get(W);ft===void 0&&(ft=i.getUniformBlockIndex(bt,W.name),ct.set(W,ft))}function _e(W,bt){let ft=l.get(bt).get(W);o.get(bt)!==ft&&(i.uniformBlockBinding(bt,ft,W.__bindingPointIndex),o.set(bt,ft))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ot=null,kt={},u={},f=new WeakMap,d=[],p=null,v=!1,y=null,g=null,m=null,A=null,M=null,T=null,q=null,D=new he(0,0,0),B=0,Z=!1,C=null,b=null,z=null,st=null,j=null,de.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Vt,disable:It,bindFramebuffer:$t,drawBuffers:pe,useProgram:se,setBlending:gt,setMaterial:Mt,setFlipSided:Lt,setCullFace:ut,setLineWidth:ne,setPolygonOffset:Pt,setScissorTest:Gt,activeTexture:L,bindTexture:x,unbindTexture:Q,compressedTexImage2D:vt,compressedTexImage3D:pt,texImage2D:Bt,texImage3D:Se,updateUBOMapping:fe,uniformBlockBinding:_e,texStorage2D:re,texStorage3D:Et,texSubImage2D:lt,texSubImage3D:te,compressedTexSubImage2D:Dt,compressedTexSubImage3D:zt,scissor:ue,viewport:Wt,reset:Ke}}function gd(i,t,e,n){let s=yy(n);switch(e){case kd:return i*t;case Gd:return i*t;case Wd:return i*t*2;case Au:return i*t/s.components*s.byteLength;case Ru:return i*t/s.components*s.byteLength;case Xd:return i*t*2/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case Vd:return i*t*3/s.components*s.byteLength;case Ui:return i*t*4/s.components*s.byteLength;case Pu:return i*t*4/s.components*s.byteLength;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:case hh:return Math.max(i,16)*Math.max(t,8)/4;case oh:case ch:return Math.max(i,8)*Math.max(t,8)/2;case uh:case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qd:case Ph:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ih:case Lh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yy(i){switch(i){case us:case Bd:return{byteLength:1,components:1};case Na:case zd:case _i:return{byteLength:2,components:1};case Tu:case wu:return{byteLength:2,components:4};case er:case bu:case qi:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,x){return p?new OffscreenCanvas(L,x):Ml("canvas")}function y(L,x,Q){let vt=1,pt=Gt(L);if((pt.width>Q||pt.height>Q)&&(vt=Q/Math.max(pt.width,pt.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let lt=Math.floor(vt*pt.width),te=Math.floor(vt*pt.height);f===void 0&&(f=v(lt,te));let Dt=x?v(lt,te):f;return Dt.width=lt,Dt.height=te,Dt.getContext("2d").drawImage(L,0,0,lt,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+lt+"x"+te+")."),Dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),L;return L}function g(L){return L.generateMipmaps&&L.minFilter!==ei&&L.minFilter!==Di}function m(L){i.generateMipmap(L)}function A(L,x,Q,vt,pt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let lt=x;if(x===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8)),x===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),x===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8)),x===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),x===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),x===i.RGBA){let te=pt?gl:Oe.getTransfer(vt);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=te===Ze?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(L,x){let Q;return L?x===null||x===er||x===jr?Q=i.DEPTH24_STENCIL8:x===qi?Q=i.DEPTH32F_STENCIL8:x===Na&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===er||x===jr?Q=i.DEPTH_COMPONENT24:x===qi?Q=i.DEPTH_COMPONENT32F:x===Na&&(Q=i.DEPTH_COMPONENT16),Q}function T(L,x){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ei&&L.minFilter!==Di?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function q(L){let x=L.target;x.removeEventListener("dispose",q),B(x),x.isVideoTexture&&u.delete(x)}function D(L){let x=L.target;x.removeEventListener("dispose",D),C(x)}function B(L){let x=n.get(L);if(x.__webglInit===void 0)return;let Q=L.source,vt=d.get(Q);if(vt){let pt=vt[x.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&Z(L),Object.keys(vt).length===0&&d.delete(Q)}n.remove(L)}function Z(L){let x=n.get(L);i.deleteTexture(x.__webglTexture);let Q=L.source,vt=d.get(Q);delete vt[x.__cacheKey],a.memory.textures--}function C(L){let x=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(x.__webglFramebuffer[vt]))for(let pt=0;pt<x.__webglFramebuffer[vt].length;pt++)i.deleteFramebuffer(x.__webglFramebuffer[vt][pt]);else i.deleteFramebuffer(x.__webglFramebuffer[vt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[vt])}else{if(Array.isArray(x.__webglFramebuffer))for(let vt=0;vt<x.__webglFramebuffer.length;vt++)i.deleteFramebuffer(x.__webglFramebuffer[vt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let vt=0;vt<x.__webglColorRenderbuffer.length;vt++)x.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[vt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Q=L.textures;for(let vt=0,pt=Q.length;vt<pt;vt++){let lt=n.get(Q[vt]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(Q[vt])}n.remove(L)}let b=0;function z(){b=0}function st(){let L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function j(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function tt(L,x){let Q=n.get(L);if(L.isVideoTexture&&ne(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){let vt=L.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(Q,L,x);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+x)}function O(L,x){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){me(Q,L,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+x)}function et(L,x){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){me(Q,L,x);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+x)}function _t(L,x){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){ht(Q,L,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+x)}let ot={[rh]:i.REPEAT,[js]:i.CLAMP_TO_EDGE,[ah]:i.MIRRORED_REPEAT},kt={[ei]:i.NEAREST,[Em]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[Di]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},Nt={[Am]:i.NEVER,[Dm]:i.ALWAYS,[Rm]:i.LESS,[Zd]:i.LEQUAL,[Cm]:i.EQUAL,[Lm]:i.GEQUAL,[Pm]:i.GREATER,[Im]:i.NOTEQUAL};function rt(L,x){if(x.type===qi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Di||x.magFilter===xc||x.magFilter===Co||x.magFilter===Qs||x.minFilter===Di||x.minFilter===xc||x.minFilter===Co||x.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ot[x.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ot[x.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ot[x.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,kt[x.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,kt[x.minFilter]),x.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ei||x.minFilter!==Co&&x.minFilter!==Qs||x.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function de(L,x){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",q));let vt=x.source,pt=d.get(vt);pt===void 0&&(pt={},d.set(vt,pt));let lt=j(x);if(lt!==L.__cacheKey){pt[lt]===void 0&&(pt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),pt[lt].usedTimes++;let te=pt[L.__cacheKey];te!==void 0&&(pt[L.__cacheKey].usedTimes--,te.usedTimes===0&&Z(x)),L.__cacheKey=lt,L.__webglTexture=pt[lt].texture}return Q}function me(L,x,Q){let vt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(vt=i.TEXTURE_3D);let pt=de(L,x),lt=x.source;e.bindTexture(vt,L.__webglTexture,i.TEXTURE0+Q);let te=n.get(lt);if(lt.version!==te.__version||pt===!0){e.activeTexture(i.TEXTURE0+Q);let Dt=Oe.getPrimaries(Oe.workingColorSpace),zt=x.colorSpace===Ts?null:Oe.getPrimaries(x.colorSpace),re=x.colorSpace===Ts||Dt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Et=y(x.image,!1,s.maxTextureSize);Et=Pt(x,Et);let Bt=r.convert(x.format,x.colorSpace),Se=r.convert(x.type),ue=A(x.internalFormat,Bt,Se,x.colorSpace,x.isVideoTexture);rt(vt,x);let Wt,fe=x.mipmaps,_e=x.isVideoTexture!==!0,Ke=te.__version===void 0||pt===!0,W=lt.dataReady,bt=T(x,Et);if(x.isDepthTexture)ue=M(x.format===Qr,x.type),Ke&&(_e?e.texStorage2D(i.TEXTURE_2D,1,ue,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,ue,Et.width,Et.height,0,Bt,Se,null));else if(x.isDataTexture)if(fe.length>0){_e&&Ke&&e.texStorage2D(i.TEXTURE_2D,bt,ue,fe[0].width,fe[0].height);for(let ct=0,ft=fe.length;ct<ft;ct++)Wt=fe[ct],_e?W&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Wt.width,Wt.height,Bt,Se,Wt.data):e.texImage2D(i.TEXTURE_2D,ct,ue,Wt.width,Wt.height,0,Bt,Se,Wt.data);x.generateMipmaps=!1}else _e?(Ke&&e.texStorage2D(i.TEXTURE_2D,bt,ue,Et.width,Et.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,Bt,Se,Et.data)):e.texImage2D(i.TEXTURE_2D,0,ue,Et.width,Et.height,0,Bt,Se,Et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){_e&&Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,ue,fe[0].width,fe[0].height,Et.depth);for(let ct=0,ft=fe.length;ct<ft;ct++)if(Wt=fe[ct],x.format!==Ui)if(Bt!==null)if(_e){if(W)if(x.layerUpdates.size>0){let Ct=gd(Wt.width,Wt.height,x.format,x.type);for(let oe of x.layerUpdates){let Ee=Wt.data.subarray(oe*Ct/Wt.data.BYTES_PER_ELEMENT,(oe+1)*Ct/Wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,oe,Wt.width,Wt.height,1,Bt,Ee,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Wt.width,Wt.height,Et.depth,Bt,Wt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,ue,Wt.width,Wt.height,Et.depth,0,Wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Wt.width,Wt.height,Et.depth,Bt,Se,Wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,ue,Wt.width,Wt.height,Et.depth,0,Bt,Se,Wt.data)}else{_e&&Ke&&e.texStorage2D(i.TEXTURE_2D,bt,ue,fe[0].width,fe[0].height);for(let ct=0,ft=fe.length;ct<ft;ct++)Wt=fe[ct],x.format!==Ui?Bt!==null?_e?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Wt.width,Wt.height,Bt,Wt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,ue,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?W&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Wt.width,Wt.height,Bt,Se,Wt.data):e.texImage2D(i.TEXTURE_2D,ct,ue,Wt.width,Wt.height,0,Bt,Se,Wt.data)}else if(x.isDataArrayTexture)if(_e){if(Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,ue,Et.width,Et.height,Et.depth),W)if(x.layerUpdates.size>0){let ct=gd(Et.width,Et.height,x.format,x.type);for(let ft of x.layerUpdates){let Ct=Et.data.subarray(ft*ct/Et.data.BYTES_PER_ELEMENT,(ft+1)*ct/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,Et.width,Et.height,1,Bt,Se,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Bt,Se,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,Et.width,Et.height,Et.depth,0,Bt,Se,Et.data);else if(x.isData3DTexture)_e?(Ke&&e.texStorage3D(i.TEXTURE_3D,bt,ue,Et.width,Et.height,Et.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Bt,Se,Et.data)):e.texImage3D(i.TEXTURE_3D,0,ue,Et.width,Et.height,Et.depth,0,Bt,Se,Et.data);else if(x.isFramebufferTexture){if(Ke)if(_e)e.texStorage2D(i.TEXTURE_2D,bt,ue,Et.width,Et.height);else{let ct=Et.width,ft=Et.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,ue,ct,ft,0,Bt,Se,null),ct>>=1,ft>>=1}}else if(fe.length>0){if(_e&&Ke){let ct=Gt(fe[0]);e.texStorage2D(i.TEXTURE_2D,bt,ue,ct.width,ct.height)}for(let ct=0,ft=fe.length;ct<ft;ct++)Wt=fe[ct],_e?W&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Bt,Se,Wt):e.texImage2D(i.TEXTURE_2D,ct,ue,Bt,Se,Wt);x.generateMipmaps=!1}else if(_e){if(Ke){let ct=Gt(Et);e.texStorage2D(i.TEXTURE_2D,bt,ue,ct.width,ct.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,Se,Et)}else e.texImage2D(i.TEXTURE_2D,0,ue,Bt,Se,Et);g(x)&&m(vt),te.__version=lt.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function ht(L,x,Q){if(x.image.length!==6)return;let vt=de(L,x),pt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let lt=n.get(pt);if(pt.version!==lt.__version||vt===!0){e.activeTexture(i.TEXTURE0+Q);let te=Oe.getPrimaries(Oe.workingColorSpace),Dt=x.colorSpace===Ts?null:Oe.getPrimaries(x.colorSpace),zt=x.colorSpace===Ts||te===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let re=x.isCompressedTexture||x.image[0].isCompressedTexture,Et=x.image[0]&&x.image[0].isDataTexture,Bt=[];for(let ft=0;ft<6;ft++)!re&&!Et?Bt[ft]=y(x.image[ft],!0,s.maxCubemapSize):Bt[ft]=Et?x.image[ft].image:x.image[ft],Bt[ft]=Pt(x,Bt[ft]);let Se=Bt[0],ue=r.convert(x.format,x.colorSpace),Wt=r.convert(x.type),fe=A(x.internalFormat,ue,Wt,x.colorSpace),_e=x.isVideoTexture!==!0,Ke=lt.__version===void 0||vt===!0,W=pt.dataReady,bt=T(x,Se);rt(i.TEXTURE_CUBE_MAP,x);let ct;if(re){_e&&Ke&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,fe,Se.width,Se.height);for(let ft=0;ft<6;ft++){ct=Bt[ft].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){let oe=ct[Ct];x.format!==Ui?ue!==null?_e?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,oe.width,oe.height,ue,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,fe,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,0,0,oe.width,oe.height,ue,Wt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct,fe,oe.width,oe.height,0,ue,Wt,oe.data)}}}else{if(ct=x.mipmaps,_e&&Ke){ct.length>0&&bt++;let ft=Gt(Bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,fe,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Et){_e?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Bt[ft].width,Bt[ft].height,ue,Wt,Bt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,fe,Bt[ft].width,Bt[ft].height,0,ue,Wt,Bt[ft].data);for(let Ct=0;Ct<ct.length;Ct++){let Ee=ct[Ct].image[ft].image;_e?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,Ee.width,Ee.height,ue,Wt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,fe,Ee.width,Ee.height,0,ue,Wt,Ee.data)}}else{_e?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,ue,Wt,Bt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,fe,ue,Wt,Bt[ft]);for(let Ct=0;Ct<ct.length;Ct++){let oe=ct[Ct];_e?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,0,0,ue,Wt,oe.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ct+1,fe,ue,Wt,oe.image[ft])}}}g(x)&&m(i.TEXTURE_CUBE_MAP),lt.__version=pt.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function St(L,x,Q,vt,pt,lt){let te=r.convert(Q.format,Q.colorSpace),Dt=r.convert(Q.type),zt=A(Q.internalFormat,te,Dt,Q.colorSpace);if(!n.get(x).__hasExternalTextures){let Et=Math.max(1,x.width>>lt),Bt=Math.max(1,x.height>>lt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,lt,zt,Et,Bt,x.depth,0,te,Dt,null):e.texImage2D(pt,lt,zt,Et,Bt,0,te,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,pt,n.get(Q).__webglTexture,0,Lt(x)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,pt,n.get(Q).__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(L,x,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),x.depthBuffer){let vt=x.depthTexture,pt=vt&&vt.isDepthTexture?vt.type:null,lt=M(x.stencilBuffer,pt),te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=Lt(x);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,lt,x.width,x.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,lt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,lt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,L)}else{let vt=x.textures;for(let pt=0;pt<vt.length;pt++){let lt=vt[pt],te=r.convert(lt.format,lt.colorSpace),Dt=r.convert(lt.type),zt=A(lt.internalFormat,te,Dt,lt.colorSpace),re=Lt(x);Q&&ut(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,zt,x.width,x.height):ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,zt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,zt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(L,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),tt(x.depthTexture,0);let vt=n.get(x.depthTexture).__webglTexture,pt=Lt(x);if(x.depthTexture.format===Yr)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(x.depthTexture.format===Qr)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function $t(L){let x=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!x.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");It(x.__webglFramebuffer,L)}else if(Q){x.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[vt]),x.__webglDepthbuffer[vt]=i.createRenderbuffer(),Vt(x.__webglDepthbuffer[vt],L,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),Vt(x.__webglDepthbuffer,L,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(L,x,Q){let vt=n.get(L);x!==void 0&&St(vt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&$t(L)}function se(L){let x=L.texture,Q=n.get(L),vt=n.get(x);L.addEventListener("dispose",D);let pt=L.textures,lt=L.isWebGLCubeRenderTarget===!0,te=pt.length>1;if(te||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=x.version,a.memory.textures++),lt){Q.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(x.mipmaps&&x.mipmaps.length>0){Q.__webglFramebuffer[Dt]=[];for(let zt=0;zt<x.mipmaps.length;zt++)Q.__webglFramebuffer[Dt][zt]=i.createFramebuffer()}else Q.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Dt=0;Dt<x.mipmaps.length;Dt++)Q.__webglFramebuffer[Dt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(te)for(let Dt=0,zt=pt.length;Dt<zt;Dt++){let re=n.get(pt[Dt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ut(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Dt=0;Dt<pt.length;Dt++){let zt=pt[Dt];Q.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Dt]);let re=r.convert(zt.format,zt.colorSpace),Et=r.convert(zt.type),Bt=A(zt.internalFormat,re,Et,zt.colorSpace,L.isXRRenderTarget===!0),Se=Lt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Bt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),rt(i.TEXTURE_CUBE_MAP,x);for(let Dt=0;Dt<6;Dt++)if(x.mipmaps&&x.mipmaps.length>0)for(let zt=0;zt<x.mipmaps.length;zt++)St(Q.__webglFramebuffer[Dt][zt],L,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,zt);else St(Q.__webglFramebuffer[Dt],L,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);g(x)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(te){for(let Dt=0,zt=pt.length;Dt<zt;Dt++){let re=pt[Dt],Et=n.get(re);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),rt(i.TEXTURE_2D,re),St(Q.__webglFramebuffer,L,re,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),g(re)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,vt.__webglTexture),rt(Dt,x),x.mipmaps&&x.mipmaps.length>0)for(let zt=0;zt<x.mipmaps.length;zt++)St(Q.__webglFramebuffer[zt],L,x,i.COLOR_ATTACHMENT0,Dt,zt);else St(Q.__webglFramebuffer,L,x,i.COLOR_ATTACHMENT0,Dt,0);g(x)&&m(Dt),e.unbindTexture()}L.depthBuffer&&$t(L)}function ge(L){let x=L.textures;for(let Q=0,vt=x.length;Q<vt;Q++){let pt=x[Q];if(g(pt)){let lt=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,te=n.get(pt).__webglTexture;e.bindTexture(lt,te),m(lt),e.unbindTexture()}}}let w=[],gt=[];function Mt(L){if(L.samples>0){if(ut(L)===!1){let x=L.textures,Q=L.width,vt=L.height,pt=i.COLOR_BUFFER_BIT,lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(L),Dt=x.length>1;if(Dt)for(let zt=0;zt<x.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let zt=0;zt<x.length;zt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[zt]);let re=n.get(x[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,Q,vt,0,0,Q,vt,pt,i.NEAREST),l===!0&&(w.length=0,gt.length=0,w.push(i.COLOR_ATTACHMENT0+zt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(w.push(lt),gt.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,w))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let zt=0;zt<x.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,te.__webglColorRenderbuffer[zt]);let re=n.get(x[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let x=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Lt(L){return Math.min(s.maxSamples,L.samples)}function ut(L){let x=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ne(L){let x=a.render.frame;u.get(L)!==x&&(u.set(L,x),L.update())}function Pt(L,x){let Q=L.colorSpace,vt=L.format,pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Ls&&Q!==Ts&&(Oe.getTransfer(Q)===Ze?(vt!==Ui||pt!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),x}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=z,this.setTexture2D=tt,this.setTexture2DArray=O,this.setTexture3D=et,this.setTextureCube=_t,this.rebindTextures=pe,this.setupRenderTarget=se,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ut}function My(i,t){function e(n,s=Ts){let r,a=Oe.getTransfer(s);if(n===us)return i.UNSIGNED_BYTE;if(n===Tu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bd)return i.BYTE;if(n===zd)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===bu)return i.INT;if(n===er)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===kd)return i.ALPHA;if(n===Vd)return i.RGB;if(n===Ui)return i.RGBA;if(n===Gd)return i.LUMINANCE;if(n===Wd)return i.LUMINANCE_ALPHA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===Au)return i.RED;if(n===Ru)return i.RED_INTEGER;if(n===Xd)return i.RG;if(n===Cu)return i.RG_INTEGER;if(n===Pu)return i.RGBA_INTEGER;if(n===cl||n===hl||n===ul||n===fl)if(a===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===lh||n===ch||n===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uh||n===fh||n===dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uh||n===fh)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ph||n===mh||n===gh||n===_h||n===vh||n===yh||n===xh||n===Mh||n===Sh||n===Eh||n===bh||n===Th||n===wh||n===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ph)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_h)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ah)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===Rh||n===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qd||n===Ph||n===Ih||n===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zh=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ae=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sy={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ii,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:Ey,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Cs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,v=null,y=new $h,g=e.getContextAttributes(),m=null,A=null,M=[],T=[],q=new dt,D=null,B=new Ln;B.layers.enable(1),B.viewport=new Qe;let Z=new Ln;Z.layers.enable(2),Z.viewport=new Qe;let C=[B,Z],b=new Zh;b.layers.enable(1),b.layers.enable(2);let z=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let St=M[ht];return St===void 0&&(St=new La,M[ht]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ht){let St=M[ht];return St===void 0&&(St=new La,M[ht]=St),St.getGripSpace()},this.getHand=function(ht){let St=M[ht];return St===void 0&&(St=new La,M[ht]=St),St.getHandSpace()};function j(ht){let St=T.indexOf(ht.inputSource);if(St===-1)return;let Vt=M[St];Vt!==void 0&&(Vt.update(ht.inputSource,ht.frame,c||a),Vt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function tt(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",O);for(let ht=0;ht<M.length;ht++){let St=T[ht];St!==null&&(T[ht]=null,M[ht].disconnect(St))}z=null,st=null,y.reset(),t.setRenderTarget(m),p=null,d=null,f=null,s=null,A=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(q),s.renderState.layers===void 0){let St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Dn(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:us,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let St=null,Vt=null,It=null;g.depth&&(It=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=g.stencil?Qr:Yr,Vt=g.stencil?jr:er);let $t={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer($t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Dn(d.textureWidth,d.textureHeight,{format:Ui,type:us,depthTexture:new Cl(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(ht){for(let St=0;St<ht.removed.length;St++){let Vt=ht.removed[St],It=T.indexOf(Vt);It>=0&&(T[It]=null,M[It].disconnect(Vt))}for(let St=0;St<ht.added.length;St++){let Vt=ht.added[St],It=T.indexOf(Vt);if(It===-1){for(let pe=0;pe<M.length;pe++)if(pe>=T.length){T.push(Vt),It=pe;break}else if(T[pe]===null){T[pe]=Vt,It=pe;break}if(It===-1)break}let $t=M[It];$t&&$t.connect(Vt)}}let et=new F,_t=new F;function ot(ht,St,Vt){et.setFromMatrixPosition(St.matrixWorld),_t.setFromMatrixPosition(Vt.matrixWorld);let It=et.distanceTo(_t),$t=St.projectionMatrix.elements,pe=Vt.projectionMatrix.elements,se=$t[14]/($t[10]-1),ge=$t[14]/($t[10]+1),w=($t[9]+1)/$t[5],gt=($t[9]-1)/$t[5],Mt=($t[8]-1)/$t[0],Lt=(pe[8]+1)/pe[0],ut=se*Mt,ne=se*Lt,Pt=It/(-Mt+Lt),Gt=Pt*-Mt;St.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(Gt),ht.translateZ(Pt),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert();let L=se+Pt,x=ge+Pt,Q=ut-Gt,vt=ne+(It-Gt),pt=w*ge/x*L,lt=gt*ge/x*L;ht.projectionMatrix.makePerspective(Q,vt,pt,lt,L,x),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}function kt(ht,St){St===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(St.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;y.texture!==null&&(ht.near=y.depthNear,ht.far=y.depthFar),b.near=Z.near=B.near=ht.near,b.far=Z.far=B.far=ht.far,(z!==b.near||st!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,st=b.far,B.near=z,B.far=st,Z.near=z,Z.far=st,B.updateProjectionMatrix(),Z.updateProjectionMatrix(),ht.updateProjectionMatrix());let St=ht.parent,Vt=b.cameras;kt(b,St);for(let It=0;It<Vt.length;It++)kt(Vt[It],St);Vt.length===2?ot(b,B,Z):b.projectionMatrix.copy(B.projectionMatrix),Nt(ht,b,St)};function Nt(ht,St,Vt){Vt===null?ht.matrix.copy(St.matrixWorld):(ht.matrix.copy(Vt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(St.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=xl*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ht){l=ht,d!==null&&(d.fixedFoveation=ht),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ht)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let rt=null;function de(ht,St){if(u=St.getViewerPose(c||a),v=St,u!==null){let Vt=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let It=!1;Vt.length!==b.cameras.length&&(b.cameras.length=0,It=!0);for(let pe=0;pe<Vt.length;pe++){let se=Vt[pe],ge=null;if(p!==null)ge=p.getViewport(se);else{let gt=f.getViewSubImage(d,se);ge=gt.viewport,pe===0&&(t.setRenderTargetTextures(A,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(A))}let w=C[pe];w===void 0&&(w=new Ln,w.layers.enable(pe),w.viewport=new Qe,C[pe]=w),w.matrix.fromArray(se.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(se.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(ge.x,ge.y,ge.width,ge.height),pe===0&&(b.matrix.copy(w.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),It===!0&&b.cameras.push(w)}let $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")){let pe=f.getDepthInformation(Vt[0]);pe&&pe.isValid&&pe.texture&&y.init(t,pe,s.renderState)}}for(let Vt=0;Vt<M.length;Vt++){let It=T[Vt],$t=M[Vt];It!==null&&$t!==void 0&&$t.update(It,St,c||a)}rt&&rt(ht,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),v=null}let me=new jd;me.setAnimationLoop(de),this.setAnimationLoop=function(ht){rt=ht},this.dispose=function(){}}},Zs=new kn,Ty=new Ge;function wy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Kd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,M,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,A,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let A=t.get(m),M=A.envMap,T=A.envMapRotation;M&&(g.envMap.value=M,Zs.copy(T),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),g.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(Zs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,A,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,A){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let A=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ay(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,M){let T=M.program;n.uniformBlockBinding(A,T)}function c(A,M){let T=s[A.id];T===void 0&&(v(A),T=u(A),s[A.id]=T,A.addEventListener("dispose",g));let q=M.program;n.updateUBOMapping(A,q);let D=t.render.frame;r[A.id]!==D&&(d(A),r[A.id]=D)}function u(A){let M=f();A.__bindingPointIndex=M;let T=i.createBuffer(),q=A.__size,D=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,q,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function f(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let M=s[A.id],T=A.uniforms,q=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let D=0,B=T.length;D<B;D++){let Z=Array.isArray(T[D])?T[D]:[T[D]];for(let C=0,b=Z.length;C<b;C++){let z=Z[C];if(p(z,D,C,q)===!0){let st=z.__offset,j=Array.isArray(z.value)?z.value:[z.value],tt=0;for(let O=0;O<j.length;O++){let et=j[O],_t=y(et);typeof et=="number"||typeof et=="boolean"?(z.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,st+tt,z.__data)):et.isMatrix3?(z.__data[0]=et.elements[0],z.__data[1]=et.elements[1],z.__data[2]=et.elements[2],z.__data[3]=0,z.__data[4]=et.elements[3],z.__data[5]=et.elements[4],z.__data[6]=et.elements[5],z.__data[7]=0,z.__data[8]=et.elements[6],z.__data[9]=et.elements[7],z.__data[10]=et.elements[8],z.__data[11]=0):(et.toArray(z.__data,tt),tt+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,st,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,M,T,q){let D=A.value,B=M+"_"+T;if(q[B]===void 0)return typeof D=="number"||typeof D=="boolean"?q[B]=D:q[B]=D.clone(),!0;{let Z=q[B];if(typeof D=="number"||typeof D=="boolean"){if(Z!==D)return q[B]=D,!0}else if(Z.equals(D)===!1)return Z.copy(D),!0}return!1}function v(A){let M=A.uniforms,T=0,q=16;for(let B=0,Z=M.length;B<Z;B++){let C=Array.isArray(M[B])?M[B]:[M[B]];for(let b=0,z=C.length;b<z;b++){let st=C[b],j=Array.isArray(st.value)?st.value:[st.value];for(let tt=0,O=j.length;tt<O;tt++){let et=j[tt],_t=y(et),ot=T%q;ot!==0&&q-ot<_t.boundary&&(T+=q-ot),st.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=T,T+=_t.storage}}}let D=T%q;return D>0&&(T+=q-D),A.__size=T,A.__cache={},this}function y(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function g(A){let M=A.target;M.removeEventListener("dispose",g);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Pl=class{constructor(t={}){let{canvas:e=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,m=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=ws,this.toneMappingExposure=1;let M=this,T=!1,q=0,D=0,B=null,Z=-1,C=null,b=new Qe,z=new Qe,st=null,j=new he(0),tt=0,O=e.width,et=e.height,_t=1,ot=null,kt=null,Nt=new Qe(0,0,O,et),rt=new Qe(0,0,O,et),de=!1,me=new Oa,ht=!1,St=!1,Vt=new Ge,It=new F,$t=new Qe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ge(){return B===null?_t:1}let w=n;function gt(S,G){return e.getContext(S,G)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r166"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),w===null){let G="webgl2";if(w=gt(G,S),w===null)throw gt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Mt,Lt,ut,ne,Pt,Gt,L,x,Q,vt,pt,lt,te,Dt,zt,re,Et,Bt,Se,ue,Wt,fe,_e,Ke;function W(){Mt=new X_(w),Mt.init(),fe=new My(w,Mt),Lt=new z_(w,Mt,t,fe),ut=new vy(w),ne=new Z_(w),Pt=new ay,Gt=new xy(w,Mt,ut,Pt,Lt,fe,ne),L=new k_(M),x=new W_(M),Q=new eg(w),_e=new O_(w,Q),vt=new q_(w,Q,ne,_e),pt=new J_(w,vt,Q,ne),Se=new $_(w,Lt,Gt),re=new H_(Pt),lt=new ry(M,L,x,Mt,Lt,_e,re),te=new wy(M,Pt),Dt=new ly,zt=new py(Mt),Bt=new F_(M,L,x,ut,pt,d,l),Et=new _y(M,pt,Lt),Ke=new Ay(w,ne,Lt,ut),ue=new B_(w,Mt,ne),Wt=new Y_(w,Mt,ne),ne.programs=lt.programs,M.capabilities=Lt,M.extensions=Mt,M.properties=Pt,M.renderLists=Dt,M.shadowMap=Et,M.state=ut,M.info=ne}W();let bt=new Jh(M,w);this.xr=bt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let S=Mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(S){S!==void 0&&(_t=S,this.setSize(O,et,!1))},this.getSize=function(S){return S.set(O,et)},this.setSize=function(S,G,K=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,et=G,e.width=Math.floor(S*_t),e.height=Math.floor(G*_t),K===!0&&(e.style.width=S+"px",e.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(O*_t,et*_t).floor()},this.setDrawingBufferSize=function(S,G,K){O=S,et=G,_t=K,e.width=Math.floor(S*K),e.height=Math.floor(G*K),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(Nt)},this.setViewport=function(S,G,K,Y){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,G,K,Y),ut.viewport(b.copy(Nt).multiplyScalar(_t).round())},this.getScissor=function(S){return S.copy(rt)},this.setScissor=function(S,G,K,Y){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,G,K,Y),ut.scissor(z.copy(rt).multiplyScalar(_t).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){ut.setScissorTest(de=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){kt=S},this.getClearColor=function(S){return S.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(S=!0,G=!0,K=!0){let Y=0;if(S){let $=!1;if(B!==null){let wt=B.texture.format;$=wt===Pu||wt===Cu||wt===Ru}if($){let wt=B.texture.type,Ot=wt===us||wt===er||wt===Na||wt===jr||wt===Tu||wt===wu,Xt=Bt.getClearColor(),qt=Bt.getClearAlpha(),le=Xt.r,ie=Xt.g,ee=Xt.b;Ot?(p[0]=le,p[1]=ie,p[2]=ee,p[3]=qt,w.clearBufferuiv(w.COLOR,0,p)):(v[0]=le,v[1]=ie,v[2]=ee,v[3]=qt,w.clearBufferiv(w.COLOR,0,v))}else Y|=w.COLOR_BUFFER_BIT}G&&(Y|=w.DEPTH_BUFFER_BIT),K&&(Y|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Dt.dispose(),zt.dispose(),Pt.dispose(),L.dispose(),x.dispose(),pt.dispose(),_e.dispose(),Ke.dispose(),lt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Vn),bt.removeEventListener("sessionend",Ji),ms.stop()};function ct(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=ne.autoReset,G=Et.enabled,K=Et.autoUpdate,Y=Et.needsUpdate,$=Et.type;W(),ne.autoReset=S,Et.enabled=G,Et.autoUpdate=K,Et.needsUpdate=Y,Et.type=$}function Ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function oe(S){let G=S.target;G.removeEventListener("dispose",oe),Ee(G)}function Ee(S){on(S),Pt.remove(S)}function on(S){let G=Pt.get(S).programs;G!==void 0&&(G.forEach(function(K){lt.releaseProgram(K)}),S.isShaderMaterial&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,K,Y,$,wt){G===null&&(G=pe);let Ot=$.isMesh&&$.matrixWorld.determinant()<0,Xt=He(S,G,K,Y,$);ut.setMaterial(Y,Ot);let qt=K.index,le=1;if(Y.wireframe===!0){if(qt=vt.getWireframeAttribute(K),qt===void 0)return;le=2}let ie=K.drawRange,ee=K.attributes.position,Re=ie.start*le,We=(ie.start+ie.count)*le;wt!==null&&(Re=Math.max(Re,wt.start*le),We=Math.min(We,(wt.start+wt.count)*le)),qt!==null?(Re=Math.max(Re,0),We=Math.min(We,qt.count)):ee!=null&&(Re=Math.max(Re,0),We=Math.min(We,ee.count));let Xe=We-Re;if(Xe<0||Xe===1/0)return;_e.setup($,Y,Xt,K,qt);let Gn,Ie=ue;if(qt!==null&&(Gn=Q.get(qt),Ie=Wt,Ie.setIndex(Gn)),$.isMesh)Y.wireframe===!0?(ut.setLineWidth(Y.wireframeLinewidth*ge()),Ie.setMode(w.LINES)):Ie.setMode(w.TRIANGLES);else if($.isLine){let Yt=Y.linewidth;Yt===void 0&&(Yt=1),ut.setLineWidth(Yt*ge()),$.isLineSegments?Ie.setMode(w.LINES):$.isLineLoop?Ie.setMode(w.LINE_LOOP):Ie.setMode(w.LINE_STRIP)}else $.isPoints?Ie.setMode(w.POINTS):$.isSprite&&Ie.setMode(w.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Yt=$._multiDrawStarts,Mn=$._multiDrawCounts,Ue=$._multiDrawCount,_n=qt?Q.get(qt).bytesPerElement:1,gs=Pt.get(Y).currentProgram.getUniforms();for(let Pn=0;Pn<Ue;Pn++)gs.setValue(w,"_gl_DrawID",Pn),Ie.render(Yt[Pn]/_n,Mn[Pn])}else if($.isInstancedMesh)Ie.renderInstances(Re,Xe,$.count);else if(K.isInstancedBufferGeometry){let Yt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Mn=Math.min(K.instanceCount,Yt);Ie.renderInstances(Re,Xe,Mn)}else Ie.render(Re,Xe)};function fn(S,G,K){S.transparent===!0&&S.side===cn&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,cr(S,G,K),S.side=Rs,S.needsUpdate=!0,cr(S,G,K),S.side=cn):cr(S,G,K)}this.compile=function(S,G,K=null){K===null&&(K=S),g=zt.get(K),g.init(G),A.push(g),K.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),S!==K&&S.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let Y=new Set;return S.traverse(function($){let wt=$.material;if(wt)if(Array.isArray(wt))for(let Ot=0;Ot<wt.length;Ot++){let Xt=wt[Ot];fn(Xt,K,$),Y.add(Xt)}else fn(wt,K,$),Y.add(wt)}),A.pop(),g=null,Y},this.compileAsync=function(S,G,K=null){let Y=this.compile(S,G,K);return new Promise($=>{function wt(){if(Y.forEach(function(Ot){Pt.get(Ot).currentProgram.isReady()&&Y.delete(Ot)}),Y.size===0){$(S);return}setTimeout(wt,10)}Mt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let be=null;function oi(S){be&&be(S)}function Vn(){ms.stop()}function Ji(){ms.start()}let ms=new jd;ms.setAnimationLoop(oi),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(S){be=S,bt.setAnimationLoop(S),S===null?ms.stop():ms.start()},bt.addEventListener("sessionstart",Vn),bt.addEventListener("sessionend",Ji),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(G),G=bt.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,G,B),g=zt.get(S,A.length),g.init(G),A.push(g),Vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),me.setFromProjectionMatrix(Vt),St=this.localClippingEnabled,ht=re.init(this.clippingPlanes,St),y=Dt.get(S,m.length),y.init(),m.push(y),bt.enabled===!0&&bt.isPresenting===!0){let wt=M.xr.getDepthSensingMesh();wt!==null&&lr(wt,G,-1/0,M.sortObjects)}lr(S,G,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(ot,kt),se=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,se&&Bt.addToRenderList(y,S),this.info.render.frame++,ht===!0&&re.beginShadows();let K=g.state.shadowsArray;Et.render(K,S,G),ht===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=y.opaque,$=y.transmissive;if(g.setupLights(),G.isArrayCamera){let wt=G.cameras;if($.length>0)for(let Ot=0,Xt=wt.length;Ot<Xt;Ot++){let qt=wt[Ot];io(Y,$,S,qt)}se&&Bt.render(S);for(let Ot=0,Xt=wt.length;Ot<Xt;Ot++){let qt=wt[Ot];no(y,S,qt,qt.viewport)}}else $.length>0&&io(Y,$,S,G),se&&Bt.render(S),no(y,S,G);B!==null&&(Gt.updateMultisampleRenderTarget(B),Gt.updateRenderTargetMipmap(B)),S.isScene===!0&&S.onAfterRender(M,S,G),_e.resetDefaultState(),Z=-1,C=null,A.pop(),A.length>0?(g=A[A.length-1],ht===!0&&re.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function lr(S,G,K,Y){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||me.intersectsSprite(S)){Y&&$t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Vt);let Ot=pt.update(S),Xt=S.material;Xt.visible&&y.push(S,Ot,Xt,K,$t.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||me.intersectsObject(S))){let Ot=pt.update(S),Xt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$t.copy(S.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),$t.copy(Ot.boundingSphere.center)),$t.applyMatrix4(S.matrixWorld).applyMatrix4(Vt)),Array.isArray(Xt)){let qt=Ot.groups;for(let le=0,ie=qt.length;le<ie;le++){let ee=qt[le],Re=Xt[ee.materialIndex];Re&&Re.visible&&y.push(S,Ot,Re,K,$t.z,ee)}}else Xt.visible&&y.push(S,Ot,Xt,K,$t.z,null)}}let wt=S.children;for(let Ot=0,Xt=wt.length;Ot<Xt;Ot++)lr(wt[Ot],G,K,Y)}function no(S,G,K,Y){let $=S.opaque,wt=S.transmissive,Ot=S.transparent;g.setupLightsView(K),ht===!0&&re.setGlobalState(M.clippingPlanes,K),Y&&ut.viewport(b.copy(Y)),$.length>0&&Ns($,G,K),wt.length>0&&Ns(wt,G,K),Ot.length>0&&Ns(Ot,G,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function io(S,G,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Y.id]===void 0&&(g.state.transmissionRenderTarget[Y.id]=new Dn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?_i:us,minFilter:Qs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));let wt=g.state.transmissionRenderTarget[Y.id],Ot=Y.viewport||b;wt.setSize(Ot.z,Ot.w);let Xt=M.getRenderTarget();M.setRenderTarget(wt),M.getClearColor(j),tt=M.getClearAlpha(),tt<1&&M.setClearColor(16777215,.5),se?Bt.render(K):M.clear();let qt=M.toneMapping;M.toneMapping=ws;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),ht===!0&&re.setGlobalState(M.clippingPlanes,Y),Ns(S,K,Y),Gt.updateMultisampleRenderTarget(wt),Gt.updateRenderTargetMipmap(wt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ee=0,Re=G.length;ee<Re;ee++){let We=G[ee],Xe=We.object,Gn=We.geometry,Ie=We.material,Yt=We.group;if(Ie.side===cn&&Xe.layers.test(Y.layers)){let Mn=Ie.side;Ie.side=Rn,Ie.needsUpdate=!0,so(Xe,K,Y,Gn,Ie,Yt),Ie.side=Mn,Ie.needsUpdate=!0,ie=!0}}ie===!0&&(Gt.updateMultisampleRenderTarget(wt),Gt.updateRenderTargetMipmap(wt))}M.setRenderTarget(Xt),M.setClearColor(j,tt),le!==void 0&&(Y.viewport=le),M.toneMapping=qt}function Ns(S,G,K){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,wt=S.length;$<wt;$++){let Ot=S[$],Xt=Ot.object,qt=Ot.geometry,le=Y===null?Ot.material:Y,ie=Ot.group;Xt.layers.test(K.layers)&&so(Xt,G,K,qt,le,ie)}}function so(S,G,K,Y,$,wt){S.onBeforeRender(M,G,K,Y,$,wt),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.transparent===!0&&$.side===cn&&$.forceSinglePass===!1?($.side=Rn,$.needsUpdate=!0,M.renderBufferDirect(K,G,Y,$,S,wt),$.side=Rs,$.needsUpdate=!0,M.renderBufferDirect(K,G,Y,$,S,wt),$.side=cn):M.renderBufferDirect(K,G,Y,$,S,wt),S.onAfterRender(M,G,K,Y,$,wt)}function cr(S,G,K){G.isScene!==!0&&(G=pe);let Y=Pt.get(S),$=g.state.lights,wt=g.state.shadowsArray,Ot=$.state.version,Xt=lt.getParameters(S,$.state,wt,G,K),qt=lt.getProgramCacheKey(Xt),le=Y.programs;Y.environment=S.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(S.isMeshStandardMaterial?x:L).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,le===void 0&&(S.addEventListener("dispose",oe),le=new Map,Y.programs=le);let ie=le.get(qt);if(ie!==void 0){if(Y.currentProgram===ie&&Y.lightsStateVersion===Ot)return ca(S,Xt),ie}else Xt.uniforms=lt.getUniforms(S),S.onBeforeCompile(Xt,M),ie=lt.acquireProgram(Xt,qt),le.set(qt,ie),Y.uniforms=Xt.uniforms;let ee=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ee.clippingPlanes=re.uniform),ca(S,Xt),Y.needsLights=Ki(S),Y.lightsStateVersion=Ot,Y.needsLights&&(ee.ambientLightColor.value=$.state.ambient,ee.lightProbe.value=$.state.probe,ee.directionalLights.value=$.state.directional,ee.directionalLightShadows.value=$.state.directionalShadow,ee.spotLights.value=$.state.spot,ee.spotLightShadows.value=$.state.spotShadow,ee.rectAreaLights.value=$.state.rectArea,ee.ltc_1.value=$.state.rectAreaLTC1,ee.ltc_2.value=$.state.rectAreaLTC2,ee.pointLights.value=$.state.point,ee.pointLightShadows.value=$.state.pointShadow,ee.hemisphereLights.value=$.state.hemi,ee.directionalShadowMap.value=$.state.directionalShadowMap,ee.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ee.spotShadowMap.value=$.state.spotShadowMap,ee.spotLightMatrix.value=$.state.spotLightMatrix,ee.spotLightMap.value=$.state.spotLightMap,ee.pointShadowMap.value=$.state.pointShadowMap,ee.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.currentProgram=ie,Y.uniformsList=null,ie}function ro(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=$r.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function ca(S,G){let K=Pt.get(S);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function He(S,G,K,Y,$){G.isScene!==!0&&(G=pe),Gt.resetTextureUnits();let wt=G.fog,Ot=Y.isMeshStandardMaterial?G.environment:null,Xt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ls,qt=(Y.isMeshStandardMaterial?x:L).get(Y.envMap||Ot),le=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ie=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ee=!!K.morphAttributes.position,Re=!!K.morphAttributes.normal,We=!!K.morphAttributes.color,Xe=ws;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Xe=M.toneMapping);let Gn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ie=Gn!==void 0?Gn.length:0,Yt=Pt.get(Y),Mn=g.state.lights;if(ht===!0&&(St===!0||S!==C)){let Fn=S===C&&Y.id===Z;re.setState(Y,S,Fn)}let Ue=!1;Y.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Mn.state.version||Yt.outputColorSpace!==Xt||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==qt||Y.fog===!0&&Yt.fog!==wt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==re.numPlanes||Yt.numIntersection!==re.numIntersection)||Yt.vertexAlphas!==le||Yt.vertexTangents!==ie||Yt.morphTargets!==ee||Yt.morphNormals!==Re||Yt.morphColors!==We||Yt.toneMapping!==Xe||Yt.morphTargetsCount!==Ie)&&(Ue=!0):(Ue=!0,Yt.__version=Y.version);let _n=Yt.currentProgram;Ue===!0&&(_n=cr(Y,G,$));let gs=!1,Pn=!1,ha=!1,ke=_n.getUniforms(),li=Yt.uniforms;if(ut.useProgram(_n.program)&&(gs=!0,Pn=!0,ha=!0),Y.id!==Z&&(Z=Y.id,Pn=!0),gs||C!==S){ke.setValue(w,"projectionMatrix",S.projectionMatrix),ke.setValue(w,"viewMatrix",S.matrixWorldInverse);let Fn=ke.map.cameraPosition;Fn!==void 0&&Fn.setValue(w,It.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&ke.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ke.setValue(w,"isOrthographic",S.isOrthographicCamera===!0),C!==S&&(C=S,Pn=!0,ha=!0)}if($.isSkinnedMesh){ke.setOptional(w,$,"bindMatrix"),ke.setOptional(w,$,"bindMatrixInverse");let Fn=$.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),ke.setValue(w,"boneTexture",Fn.boneTexture,Gt))}$.isBatchedMesh&&(ke.setOptional(w,$,"batchingTexture"),ke.setValue(w,"batchingTexture",$._matricesTexture,Gt),ke.setOptional(w,$,"batchingIdTexture"),ke.setValue(w,"batchingIdTexture",$._indirectTexture,Gt),ke.setOptional(w,$,"batchingColorTexture"),$._colorsTexture!==null&&ke.setValue(w,"batchingColorTexture",$._colorsTexture,Gt));let _s=K.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Se.update($,K,_n),(Pn||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,ke.setValue(w,"receiveShadow",$.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(li.envMap.value=qt,li.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(li.envMapIntensity.value=G.environmentIntensity),Pn&&(ke.setValue(w,"toneMappingExposure",M.toneMappingExposure),Yt.needsLights&&pn(li,ha),wt&&Y.fog===!0&&te.refreshFogUniforms(li,wt),te.refreshMaterialUniforms(li,Y,_t,et,g.state.transmissionRenderTarget[S.id]),$r.upload(w,ro(Yt),li,Gt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&($r.upload(w,ro(Yt),li,Gt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ke.setValue(w,"center",$.center),ke.setValue(w,"modelViewMatrix",$.modelViewMatrix),ke.setValue(w,"normalMatrix",$.normalMatrix),ke.setValue(w,"modelMatrix",$.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Fn=Y.uniformsGroups;for(let vs=0,hr=Fn.length;vs<hr;vs++){let ur=Fn[vs];Ke.update(ur,_n),Ke.bind(ur,_n)}}return _n}function pn(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Ki(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,G,K){Pt.get(S.texture).__webglTexture=G,Pt.get(S.depthTexture).__webglTexture=K;let Y=Pt.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=K===void 0,Y.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,G){let K=Pt.get(S);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,K=0){B=S,q=G,D=K;let Y=!0,$=null,wt=!1,Ot=!1;if(S){let qt=Pt.get(S);qt.__useDefaultFramebuffer!==void 0?(ut.bindFramebuffer(w.FRAMEBUFFER,null),Y=!1):qt.__webglFramebuffer===void 0?Gt.setupRenderTarget(S):qt.__hasExternalTextures&&Gt.rebindTextures(S,Pt.get(S.texture).__webglTexture,Pt.get(S.depthTexture).__webglTexture);let le=S.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Ot=!0);let ie=Pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ie[G])?$=ie[G][K]:$=ie[G],wt=!0):S.samples>0&&Gt.useMultisampledRTT(S)===!1?$=Pt.get(S).__webglMultisampledFramebuffer:Array.isArray(ie)?$=ie[K]:$=ie,b.copy(S.viewport),z.copy(S.scissor),st=S.scissorTest}else b.copy(Nt).multiplyScalar(_t).floor(),z.copy(rt).multiplyScalar(_t).floor(),st=de;if(ut.bindFramebuffer(w.FRAMEBUFFER,$)&&Y&&ut.drawBuffers(S,$),ut.viewport(b),ut.scissor(z),ut.setScissorTest(st),wt){let qt=Pt.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+G,qt.__webglTexture,K)}else if(Ot){let qt=Pt.get(S.texture),le=G||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,qt.__webglTexture,K||0,le)}Z=-1},this.readRenderTargetPixels=function(S,G,K,Y,$,wt,Ot){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){ut.bindFramebuffer(w.FRAMEBUFFER,Xt);try{let qt=S.texture,le=qt.format,ie=qt.type;if(!Lt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-Y&&K>=0&&K<=S.height-$&&w.readPixels(G,K,Y,$,fe.convert(le),fe.convert(ie),wt)}finally{let qt=B!==null?Pt.get(B).__webglFramebuffer:null;ut.bindFramebuffer(w.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(S,G,K,Y,$,wt,Ot){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){ut.bindFramebuffer(w.FRAMEBUFFER,Xt);try{let qt=S.texture,le=qt.format,ie=qt.type;if(!Lt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=S.width-Y&&K>=0&&K<=S.height-$){let ee=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ee),w.bufferData(w.PIXEL_PACK_BUFFER,wt.byteLength,w.STREAM_READ),w.readPixels(G,K,Y,$,fe.convert(le),fe.convert(ie),0),w.flush();let Re=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);await Fm(w,Re,4);try{w.bindBuffer(w.PIXEL_PACK_BUFFER,ee),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,wt)}finally{w.deleteBuffer(ee),w.deleteSync(Re)}return wt}}finally{let qt=B!==null?Pt.get(B).__webglFramebuffer:null;ut.bindFramebuffer(w.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(S,G=null,K=0){S.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-K),$=Math.floor(S.image.width*Y),wt=Math.floor(S.image.height*Y),Ot=G!==null?G.x:0,Xt=G!==null?G.y:0;Gt.setTexture2D(S,0),w.copyTexSubImage2D(w.TEXTURE_2D,K,0,0,Ot,Xt,$,wt),ut.unbindTexture()},this.copyTextureToTexture=function(S,G,K=null,Y=null,$=0){S.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],G=arguments[2],$=arguments[3]||0,K=null);let wt,Ot,Xt,qt,le,ie;K!==null?(wt=K.max.x-K.min.x,Ot=K.max.y-K.min.y,Xt=K.min.x,qt=K.min.y):(wt=S.image.width,Ot=S.image.height,Xt=0,qt=0),Y!==null?(le=Y.x,ie=Y.y):(le=0,ie=0);let ee=fe.convert(G.format),Re=fe.convert(G.type);Gt.setTexture2D(G,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);let We=w.getParameter(w.UNPACK_ROW_LENGTH),Xe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Gn=w.getParameter(w.UNPACK_SKIP_PIXELS),Ie=w.getParameter(w.UNPACK_SKIP_ROWS),Yt=w.getParameter(w.UNPACK_SKIP_IMAGES),Mn=S.isCompressedTexture?S.mipmaps[$]:S.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,Mn.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Mn.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Xt),w.pixelStorei(w.UNPACK_SKIP_ROWS,qt),S.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,$,le,ie,wt,Ot,ee,Re,Mn.data):S.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,$,le,ie,Mn.width,Mn.height,ee,Mn.data):w.texSubImage2D(w.TEXTURE_2D,$,le,ie,wt,Ot,ee,Re,Mn),w.pixelStorei(w.UNPACK_ROW_LENGTH,We),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Xe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Gn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ie),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Yt),$===0&&G.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(S,G,K=null,Y=null,$=0){S.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],G=arguments[3],$=arguments[4]||0);let wt,Ot,Xt,qt,le,ie,ee,Re,We,Xe=S.isCompressedTexture?S.mipmaps[$]:S.image;K!==null?(wt=K.max.x-K.min.x,Ot=K.max.y-K.min.y,Xt=K.max.z-K.min.z,qt=K.min.x,le=K.min.y,ie=K.min.z):(wt=Xe.width,Ot=Xe.height,Xt=Xe.depth,qt=0,le=0,ie=0),Y!==null?(ee=Y.x,Re=Y.y,We=Y.z):(ee=0,Re=0,We=0);let Gn=fe.convert(G.format),Ie=fe.convert(G.type),Yt;if(G.isData3DTexture)Gt.setTexture3D(G,0),Yt=w.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)Gt.setTexture2DArray(G,0),Yt=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);let Mn=w.getParameter(w.UNPACK_ROW_LENGTH),Ue=w.getParameter(w.UNPACK_IMAGE_HEIGHT),_n=w.getParameter(w.UNPACK_SKIP_PIXELS),gs=w.getParameter(w.UNPACK_SKIP_ROWS),Pn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Xe.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Xe.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,qt),w.pixelStorei(w.UNPACK_SKIP_ROWS,le),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ie),S.isDataTexture||S.isData3DTexture?w.texSubImage3D(Yt,$,ee,Re,We,wt,Ot,Xt,Gn,Ie,Xe.data):G.isCompressedArrayTexture?w.compressedTexSubImage3D(Yt,$,ee,Re,We,wt,Ot,Xt,Gn,Xe.data):w.texSubImage3D(Yt,$,ee,Re,We,wt,Ot,Xt,Gn,Ie,Xe),w.pixelStorei(w.UNPACK_ROW_LENGTH,Mn),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ue),w.pixelStorei(w.UNPACK_SKIP_PIXELS,_n),w.pixelStorei(w.UNPACK_SKIP_ROWS,gs),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Pn),$===0&&G.generateMipmaps&&w.generateMipmap(Yt),ut.unbindTexture()},this.initRenderTarget=function(S){Pt.get(S).__webglFramebuffer===void 0&&Gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){q=0,D=0,B=null,ut.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Iu?"display-p3":"srgb",e.unpackColorSpace=Oe.workingColorSpace===Yl?"display-p3":"srgb"}};var Ba=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Lu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$n=new F,Il=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ni(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Si=class extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,ba=new F,Hr=new F,kr=new F,Vr=new dt,Ta=new dt,ip=new Ge,Ko=new F,wa=new F,jo=new F,_d=new dt,Zc=new dt,vd=new dt,Ni=class extends dn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kh(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new Il(n,3,0,!1)),zr.setAttribute("uv",new Il(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qo(Ko.set(-.5,-.5,0),kr,a,Hr,s,r),Qo(wa.set(.5,-.5,0),kr,a,Hr,s,r),Qo(jo.set(.5,.5,0),kr,a,Hr,s,r),_d.set(0,0),Zc.set(1,0),vd.set(1,1);let o=t.ray.intersectTriangle(Ko,wa,jo,!1,ba);if(o===null&&(Qo(wa.set(-.5,.5,0),kr,a,Hr,s,r),Zc.set(0,1),o=t.ray.intersectTriangle(Ko,jo,wa,!1,ba),o===null))return;let l=t.ray.origin.distanceTo(ba);l<t.near||l>t.far||e.push({distance:l,point:ba.clone(),uv:tr.getInterpolation(ba,Ko,wa,jo,_d,Zc,vd,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Qo(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*Vr.x-s*Vr.y,Ta.y=s*Vr.x+r*Vr.y):Ta.copy(Vr),i.copy(t),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(ip)}var jh=class extends ii{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ei,u=ei,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ll=class extends ni{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new Ge,yd=new Ge,tl=[],xd=new fs,Ry=new Ge,Aa=new an,Ra=new ds,za=class extends an{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ry)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),xd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Ra.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),yd.multiplyMatrices(n,Gr),Aa.matrixWorld=yd,Aa.raycast(t,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jh(new Float32Array(s*this.count),s,this.count,Au,qi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ha=class extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new F,Ul=new F,Md=new Ge,Ca=new Fa,el=new ds,$c=new F,Sd=new F,Qh=class extends dn{constructor(t=new ze,e=new Ha){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Ul);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Md.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=p,g=v-1;y<g;y+=c){let m=u.getX(y),A=u.getX(y+1),M=nl(this,t,Ca,l,m,A);M&&e.push(M)}if(this.isLineLoop){let y=u.getX(v-1),g=u.getX(p),m=nl(this,t,Ca,l,y,g);m&&e.push(m)}}else{let p=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let y=p,g=v-1;y<g;y+=c){let m=nl(this,t,Ca,l,y,y+1);m&&e.push(m)}if(this.isLineLoop){let y=nl(this,t,Ca,l,v-1,p);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Ul,$c,Sd)>n)return;$c.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($c);if(!(l<t.near||l>t.far))return{distance:l,point:Sd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,object:i}}var Ed=new F,bd=new F,Nl=class extends Qh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ed.fromBufferAttribute(e,s),bd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ed.distanceTo(bd);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tu=class extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Td=new Ge,eu=new Fa,il=new ds,sl=new F,nr=class extends dn{constructor(t=new ze,e=new tu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;Td.copy(s).invert(),eu.copy(t.ray).applyMatrix4(Td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=d,y=p;v<y;v++){let g=c.getX(v);sl.fromBufferAttribute(f,g),wd(sl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,y=p;v<y;v++)sl.fromBufferAttribute(f,v),wd(sl,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wd(i,t,e,n,s,r,a){let o=eu.distanceSqToPoint(i);if(o<e){let l=new F;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var ka=class extends ii{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],a=[],o=new F,l=new Ge;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(An(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(An(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Va=class extends Ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nu=class extends Va{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var rl=new F,Jc=new Uu,Kc=new Uu,jc=new Uu,Un=class extends Ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(rl.subVectors(s[0],s[1]).add(s[0]),c=rl);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Jc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,y,g),Kc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,y,g),jc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,y,g)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Kc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),jc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ad(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cy(i,t){let e=1-i;return e*e*t}function Py(i,t){return 2*(1-i)*i*t}function Iy(i,t){return i*i*t}function Da(i,t,e,n){return Cy(i,t)+Py(i,e)+Iy(i,n)}function Ly(i,t){let e=1-i;return e*e*e*t}function Dy(i,t){let e=1-i;return 3*e*e*i*t}function Uy(i,t){return 3*(1-i)*i*i*t}function Ny(i,t){return i*i*i*t}function Ua(i,t,e,n,s){return Ly(i,t)+Dy(i,e)+Uy(i,n)+Ny(i,s)}var Fl=class extends Ei{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Ei{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y),Ua(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends Ei{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ps=class extends Ei{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends Ei{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Ei{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y),Da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ad(o,l.x,c.x,u.x,f.x),Ad(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:nu,CatmullRomCurve3:Un,CubicBezierCurve:Fl,CubicBezierCurve3:Ga,EllipseCurve:Va,LineCurve:Ol,LineCurve3:ps,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:zl,SplineCurve:ir}),iu=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}},Ps=class extends iu{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ol(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Bl(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Fl(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ir(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Va(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sr=class i extends ze{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=An(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new F,d=new dt,p=new F,v=new F,y=new F,g=0,m=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,m=t[A+1].y-t[A].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[A+1].x-t[A].x,m=t[A+1].y-t[A].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let A=0;A<=e;A++){let M=n+A*u*s,T=Math.sin(M),q=Math.cos(M);for(let D=0;D<=t.length-1;D++){f.x=t[D].x*T,f.y=t[D].y,f.z=t[D].x*q,a.push(f.x,f.y,f.z),d.x=A/e,d.y=D/(t.length-1),o.push(d.x,d.y);let B=l[3*D+0]*T,Z=l[3*D+1],C=l[3*D+0]*q;c.push(B,Z,C)}}for(let A=0;A<e;A++)for(let M=0;M<t.length-1;M++){let T=M+A*t.length,q=T,D=T+t.length,B=T+t.length+1,Z=T+1;r.push(q,D,Z),r.push(B,Z,D)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},kl=class i extends sr{constructor(t=1,e=1,n=4,s=8){let r=new Ps;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Is=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,u=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],v=0,y=[],g=n/2,m=0;A(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function A(){let T=new F,q=new F,D=0,B=(e-t)/n;for(let Z=0;Z<=r;Z++){let C=[],b=Z/r,z=b*(e-t)+t;for(let st=0;st<=s;st++){let j=st/s,tt=j*l+o,O=Math.sin(tt),et=Math.cos(tt);q.x=z*O,q.y=-b*n+g,q.z=z*et,f.push(q.x,q.y,q.z),T.set(O,B,et).normalize(),d.push(T.x,T.y,T.z),p.push(j,1-b),C.push(v++)}y.push(C)}for(let Z=0;Z<s;Z++)for(let C=0;C<r;C++){let b=y[C][Z],z=y[C+1][Z],st=y[C+1][Z+1],j=y[C][Z+1];u.push(b,z,j),u.push(z,st,j),D+=6}c.addGroup(m,D,0),m+=D}function M(T){let q=v,D=new dt,B=new F,Z=0,C=T===!0?t:e,b=T===!0?1:-1;for(let st=1;st<=s;st++)f.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),v++;let z=v;for(let st=0;st<=s;st++){let tt=st/s*l+o,O=Math.cos(tt),et=Math.sin(tt);B.x=C*et,B.y=g*b,B.z=C*O,f.push(B.x,B.y,B.z),d.push(0,b,0),D.x=O*.5+.5,D.y=et*.5*b+.5,p.push(D.x,D.y),v++}for(let st=0;st<s;st++){let j=q+st,tt=z+st;T===!0?u.push(tt,tt+1,j):u.push(tt+1,tt,j),Z+=3}c.addGroup(m,Z,T===!0?1:2),m+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class i extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var si=class extends Ps{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ps().fromJSON(s))}return this}},Fy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,d,p;if(n&&(r=ky(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let v=e;v<s;v+=e)f=i[v],d=i[v+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return Xa(r,a,e,o,l,p,0),a}};function sp(i,t,e,n,s){let r,a;if(s===jy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Rd(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Rd(r,i[r],i[r+1],a);return a&&$l(a,a.next)&&(Ya(a),a=a.next),a}function rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($l(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?By(i,n,s,r):Oy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zy(rr(i),t,e),Xa(i,t,e,n,s,r,2)):a===2&&Hy(i,t,e,n,s,r):Xa(rr(i),t,e,n,s,r,1);break}}}function Oy(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=p&&Xr(s,o,r,l,a,c,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function By(i,t,e,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,v=u<f?u<d?u:d:f<d?f:d,y=o>l?o>c?o:c:l>c?l:c,g=u>f?u>d?u:d:f>d?f:d,m=su(p,v,t,e,n),A=su(y,g,t,e,n),M=i.prevZ,T=i.nextZ;for(;M&&M.z>=m&&T&&T.z<=A;){if(M.x>=p&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&Xr(o,u,l,f,c,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,T.x>=p&&T.x<=y&&T.y>=v&&T.y<=g&&T!==s&&T!==a&&Xr(o,u,l,f,c,d,T.x,T.y)&&hn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&Xr(o,u,l,f,c,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;T&&T.z<=A;){if(T.x>=p&&T.x<=y&&T.y>=v&&T.y<=g&&T!==s&&T!==a&&Xr(o,u,l,f,c,d,T.x,T.y)&&hn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function zy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!$l(s,r)&&rp(s,n,n.next,r)&&qa(s,r)&&qa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ya(n),Ya(n.next),n=i=r),n=n.next}while(n!==i);return rr(n)}function Hy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$y(a,o)){let l=ap(a,o);a=rr(a,a.next),l=rr(l,l.next),Xa(a,t,e,n,s,r,0),Xa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ky(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=sp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Zy(c));for(s.sort(Vy),r=0;r<s.length;r++)e=Gy(s[r],e);return e}function Vy(i,t){return i.x-t.x}function Gy(i,t){let e=Wy(i,t);if(!e)return t;let n=ap(e,i);return rr(n,n.next),rr(e,e.next)}function Wy(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),qa(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&Xy(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function Xy(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function qy(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yy(s)}function Yy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $y(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jy(i,t)&&(qa(i,t)&&qa(t,i)&&Ky(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||$l(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $l(i,t){return i.x===t.x&&i.y===t.y}function rp(i,t,e,n){let s=ol(hn(i,t,e)),r=ol(hn(i,t,n)),a=ol(hn(e,n,i)),o=ol(hn(e,n,t));return!!(s!==r&&a!==o||s===0&&al(i,e,t)||r===0&&al(i,n,t)||a===0&&al(e,i,n)||o===0&&al(e,t,n))}function al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ol(i){return i>0?1:i<0?-1:0}function Jy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function Ky(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ap(i,t){let e=new ru(i.i,i.x,i.y),n=new ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rd(i,t,e,n){let s=new ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cd(t),Pd(n,t);let a=t.length;e.forEach(Cd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pd(n,e[l]);let o=Fy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var bi=class i extends ze{constructor(t=new si([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Qy,M,T=!1,q,D,B,Z;m&&(M=m.getSpacedPoints(u),T=!0,d=!1,q=m.computeFrenetFrames(u,!1),D=new F,B=new F,Z=new F),d||(g=0,p=0,v=0,y=0);let C=o.extractPoints(c),b=C.shape,z=C.holes;if(!As.isClockWise(b)){b=b.reverse();for(let w=0,gt=z.length;w<gt;w++){let Mt=z[w];As.isClockWise(Mt)&&(z[w]=Mt.reverse())}}let j=As.triangulateShape(b,z),tt=b;for(let w=0,gt=z.length;w<gt;w++){let Mt=z[w];b=b.concat(Mt)}function O(w,gt,Mt){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(gt,Mt)}let et=b.length,_t=j.length;function ot(w,gt,Mt){let Lt,ut,ne,Pt=w.x-gt.x,Gt=w.y-gt.y,L=Mt.x-w.x,x=Mt.y-w.y,Q=Pt*Pt+Gt*Gt,vt=Pt*x-Gt*L;if(Math.abs(vt)>Number.EPSILON){let pt=Math.sqrt(Q),lt=Math.sqrt(L*L+x*x),te=gt.x-Gt/pt,Dt=gt.y+Pt/pt,zt=Mt.x-x/lt,re=Mt.y+L/lt,Et=((zt-te)*x-(re-Dt)*L)/(Pt*x-Gt*L);Lt=te+Pt*Et-w.x,ut=Dt+Gt*Et-w.y;let Bt=Lt*Lt+ut*ut;if(Bt<=2)return new dt(Lt,ut);ne=Math.sqrt(Bt/2)}else{let pt=!1;Pt>Number.EPSILON?L>Number.EPSILON&&(pt=!0):Pt<-Number.EPSILON?L<-Number.EPSILON&&(pt=!0):Math.sign(Gt)===Math.sign(x)&&(pt=!0),pt?(Lt=-Gt,ut=Pt,ne=Math.sqrt(Q)):(Lt=Pt,ut=Gt,ne=Math.sqrt(Q/2))}return new dt(Lt/ne,ut/ne)}let kt=[];for(let w=0,gt=tt.length,Mt=gt-1,Lt=w+1;w<gt;w++,Mt++,Lt++)Mt===gt&&(Mt=0),Lt===gt&&(Lt=0),kt[w]=ot(tt[w],tt[Mt],tt[Lt]);let Nt=[],rt,de=kt.concat();for(let w=0,gt=z.length;w<gt;w++){let Mt=z[w];rt=[];for(let Lt=0,ut=Mt.length,ne=ut-1,Pt=Lt+1;Lt<ut;Lt++,ne++,Pt++)ne===ut&&(ne=0),Pt===ut&&(Pt=0),rt[Lt]=ot(Mt[Lt],Mt[ne],Mt[Pt]);Nt.push(rt),de=de.concat(rt)}for(let w=0;w<g;w++){let gt=w/g,Mt=p*Math.cos(gt*Math.PI/2),Lt=v*Math.sin(gt*Math.PI/2)+y;for(let ut=0,ne=tt.length;ut<ne;ut++){let Pt=O(tt[ut],kt[ut],Lt);It(Pt.x,Pt.y,-Mt)}for(let ut=0,ne=z.length;ut<ne;ut++){let Pt=z[ut];rt=Nt[ut];for(let Gt=0,L=Pt.length;Gt<L;Gt++){let x=O(Pt[Gt],rt[Gt],Lt);It(x.x,x.y,-Mt)}}}let me=v+y;for(let w=0;w<et;w++){let gt=d?O(b[w],de[w],me):b[w];T?(B.copy(q.normals[0]).multiplyScalar(gt.x),D.copy(q.binormals[0]).multiplyScalar(gt.y),Z.copy(M[0]).add(B).add(D),It(Z.x,Z.y,Z.z)):It(gt.x,gt.y,0)}for(let w=1;w<=u;w++)for(let gt=0;gt<et;gt++){let Mt=d?O(b[gt],de[gt],me):b[gt];T?(B.copy(q.normals[w]).multiplyScalar(Mt.x),D.copy(q.binormals[w]).multiplyScalar(Mt.y),Z.copy(M[w]).add(B).add(D),It(Z.x,Z.y,Z.z)):It(Mt.x,Mt.y,f/u*w)}for(let w=g-1;w>=0;w--){let gt=w/g,Mt=p*Math.cos(gt*Math.PI/2),Lt=v*Math.sin(gt*Math.PI/2)+y;for(let ut=0,ne=tt.length;ut<ne;ut++){let Pt=O(tt[ut],kt[ut],Lt);It(Pt.x,Pt.y,f+Mt)}for(let ut=0,ne=z.length;ut<ne;ut++){let Pt=z[ut];rt=Nt[ut];for(let Gt=0,L=Pt.length;Gt<L;Gt++){let x=O(Pt[Gt],rt[Gt],Lt);T?It(x.x,x.y+M[u-1].y,M[u-1].x+Mt):It(x.x,x.y,f+Mt)}}}ht(),St();function ht(){let w=s.length/3;if(d){let gt=0,Mt=et*gt;for(let Lt=0;Lt<_t;Lt++){let ut=j[Lt];$t(ut[2]+Mt,ut[1]+Mt,ut[0]+Mt)}gt=u+g*2,Mt=et*gt;for(let Lt=0;Lt<_t;Lt++){let ut=j[Lt];$t(ut[0]+Mt,ut[1]+Mt,ut[2]+Mt)}}else{for(let gt=0;gt<_t;gt++){let Mt=j[gt];$t(Mt[2],Mt[1],Mt[0])}for(let gt=0;gt<_t;gt++){let Mt=j[gt];$t(Mt[0]+et*u,Mt[1]+et*u,Mt[2]+et*u)}}n.addGroup(w,s.length/3-w,0)}function St(){let w=s.length/3,gt=0;Vt(tt,gt),gt+=tt.length;for(let Mt=0,Lt=z.length;Mt<Lt;Mt++){let ut=z[Mt];Vt(ut,gt),gt+=ut.length}n.addGroup(w,s.length/3-w,1)}function Vt(w,gt){let Mt=w.length;for(;--Mt>=0;){let Lt=Mt,ut=Mt-1;ut<0&&(ut=w.length-1);for(let ne=0,Pt=u+g*2;ne<Pt;ne++){let Gt=et*ne,L=et*(ne+1),x=gt+Lt+Gt,Q=gt+ut+Gt,vt=gt+ut+L,pt=gt+Lt+L;pe(x,Q,vt,pt)}}}function It(w,gt,Mt){l.push(w),l.push(gt),l.push(Mt)}function $t(w,gt,Mt){se(w),se(gt),se(Mt);let Lt=s.length/3,ut=A.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);ge(ut[0]),ge(ut[1]),ge(ut[2])}function pe(w,gt,Mt,Lt){se(w),se(gt),se(Lt),se(gt),se(Mt),se(Lt);let ut=s.length/3,ne=A.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);ge(ne[0]),ge(ne[1]),ge(ne[3]),ge(ne[1]),ge(ne[2]),ge(ne[3])}function se(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function ge(w){r.push(w.x),r.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,t.options)}},Qy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],v=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(d,1-v),new dt(y,1-m)]:[new dt(o,1-l),new dt(u,1-f),new dt(p,1-v),new dt(g,1-m)]}};function tx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vl=class i extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,p=new F,v=new dt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,u.push(v.x,v.y)}f+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let A=m+g,M=A,T=A+n+1,q=A+n+2,D=A+1;o.push(M,T,D),o.push(T,q,D)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Za=class i extends ze{constructor(t=new si([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(u){let f=s.length/3,d=u.extractPoints(e),p=d.shape,v=d.holes;As.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=v.length;g<m;g++){let A=v[g];As.isClockWise(A)===!0&&(v[g]=A.reverse())}let y=As.triangulateShape(p,v);for(let g=0,m=v.length;g<m;g++){let A=v[g];p=p.concat(A)}for(let g=0,m=p.length;g<m;g++){let A=p[g];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let g=0,m=y.length;g<m;g++){let A=y[g],M=A[0]+f,T=A[1]+f,q=A[2]+f;n.push(M,T,q),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ex(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function ex(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ri=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new F,d=new F,p=[],v=[],y=[],g=[];for(let m=0;m<=n;m++){let A=[],M=m/n,T=0;m===0&&a===0?T=.5/e:m===n&&l===Math.PI&&(T=-.5/e);for(let q=0;q<=e;q++){let D=q/e;f.x=-t*Math.cos(s+D*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+D*r)*Math.sin(a+M*o),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(D+T,1-M),A.push(c++)}u.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){let M=u[m][A+1],T=u[m][A],q=u[m+1][A],D=u[m+1][A+1];(m!==0||a>0)&&p.push(M,T,D),(m!==n-1||l<Math.PI)&&p.push(T,q,D)}this.setIndex(p),this.setAttribute("position",new Qt(v,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new F,f=new F,d=new F;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){let y=v/s*r,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){let y=(s+1)*p+v-1,g=(s+1)*(p-1)+v-1,m=(s+1)*(p-1)+v,A=(s+1)*p+v;a.push(y,g,A),a.push(g,m,A)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var en=class i extends ze{constructor(t=new zl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new dt,u=new F,f=[],d=[],p=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function y(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),A(),m()}function g(M){u=t.getPointAt(M/e,u);let T=a.normals[M],q=a.binormals[M];for(let D=0;D<=s;D++){let B=D/s*Math.PI*2,Z=Math.sin(B),C=-Math.cos(B);l.x=C*T.x+Z*q.x,l.y=C*T.y+Z*q.y,l.z=C*T.z+Z*q.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let T=1;T<=s;T++){let q=(s+1)*(M-1)+(T-1),D=(s+1)*M+(T-1),B=(s+1)*M+T,Z=(s+1)*(M-1)+T;v.push(q,D,Z),v.push(D,B,Z)}}function A(){for(let M=0;M<=e;M++)for(let T=0;T<=s;T++)c.x=M/e,c.y=T/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Gl=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},un=class extends Kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return An(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ll(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ia=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},au=class extends ia{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,o=2*e-n;break;case wf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tf:a=t,l=2*n-e;break;case wf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),y=v*v,g=y*v,m=-d*g+2*d*y-d*v,A=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*v+1,M=(-1-p)*g+(1.5+p)*y+.5*v,T=p*g-p*y;for(let q=0;q!==o;++q)r[q]=m*a[u+q]+A*a[c+q]+M*a[l+q]+T*a[f+q];return r}},ou=class extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},lu=class extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ll(e,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ll(t.times,Array),values:ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new au(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ml:e=this.InterpolantFactoryMethodDiscrete;break;case Dh:e=this.InterpolantFactoryMethodLinear;break;case Mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return Dh;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let v=0;v!==n;++v){let y=e[f+v];if(y!==e[d+v]||y!==e[p+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Dh;var ar=class extends Fi{constructor(t,e,n){super(t,e,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=ml;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends Fi{};cu.prototype.ValueTypeName="color";var hu=class extends Fi{};hu.prototype.ValueTypeName="number";var uu=class extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wl=class extends Fi{InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}};Wl.prototype.ValueTypeName="quaternion";Wl.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Fi{constructor(t,e,n){super(t,e,n)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ml;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var fu=class extends Fi{};fu.prototype.ValueTypeName="vector";var du=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}},ix=new du,pu=class{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pu.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Qc=new Ge,Id=new F,Ld=new F,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ld),e.updateMatrixWorld(),Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mu=class extends Ja{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=xl*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},sa=class extends $a{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Dd=new Ge,Pa=new F,th=new F,gu=class extends Ja{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pa),th.copy(n.position),th.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(th),n.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dd)}},ra=class extends $a{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_u=class extends Ja{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ud(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ud();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ud(){return(typeof performance>"u"?Date:performance).now()}var Nu="\\[\\]\\.:\\/",sx=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",rx="[^"+Nu.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Fu),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],vu=class{constructor(t,e,n){let s=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=vu;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ex=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"166"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="166");var Qa=new F;function Ti(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qa.copy(t),Qa[n]=0,Qa.normalize();let c=.5*a/(a+o),u=1-Qa.angleTo(i)/l;return Math.sign(Qa[e])===1?u*c:o/(a+o)+c+c*(1-u)}var $i=class extends gn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,l=new F,c=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new F,y=.5/s;for(let g=0,m=0;g<u.length;g+=3,m+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[g+0]=c.x*Math.sign(o.x)+l.x*r,u[g+1]=c.y*Math.sign(o.y)+l.y*r,u[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[m+0]=Ti(v,l,"z","y",r,n),d[m+1]=1-Ti(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[m+0]=1-Ti(v,l,"z","y",r,n),d[m+1]=1-Ti(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[m+0]=1-Ti(v,l,"x","z",r,t),d[m+1]=Ti(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[m+0]=1-Ti(v,l,"x","z",r,t),d[m+1]=1-Ti(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[m+0]=1-Ti(v,l,"x","y",r,t),d[m+1]=1-Ti(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[m+0]=Ti(v,l,"x","y",r,t),d[m+1]=1-Ti(v,l,"y","x",r,e);break}}};var Jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},dx=new ea(-1,1,1,-1,0,1),Ou=class extends ze{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},px=new Ou,Us=class{constructor(t){this._mesh=new an(px,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Kl=class extends vi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ds.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var to=class extends vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ql=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_i}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kl(Jl),this.copyPass.material.blending=Yi,this.clock=new Xl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(a instanceof to?n=!0:a instanceof jl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tc=class extends vi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new he}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var op={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new he(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oa=class i extends vi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new he(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,a,{type:_i}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Dn(r,a,{type:_i});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Dn(r,a,{type:_i});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=op;this.highPassUniforms=Ds.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new dt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Jl;this.copyUniforms=Ds.clone(u.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new he,this.oldClearAlpha=1,this.basic=new Fe,this.fsQuad=new Us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};oa.BlurDirectionX=new dt(1,0);oa.BlurDirectionY=new dt(0,1);var lp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ec=class extends vi{constructor(){super();let t=lp;this.uniforms=Ds.clone(t.uniforms),this.material=new Gl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===Ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ja&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ai=i=>new he(i),xt=(i,t,e)=>new F(i,t,e),mx="#a5673c",cp="#0a5cc0",gx="#b0d6f0",_x="#0a2348";var Pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Jt=(i,t,e)=>i+(t-i)*e,yt=(i,t,e)=>{let n=Pe((e-i)/(t-i));return n*n*(3-2*n)},aM=[["#04070f","#0b1a35","#050b1a",0],["#050d1f","#12356e","#07152f",0],["#081b40","#184f9e","#0a2a62",0],["#0a2a63","#1d66c8","#0c387f",0],["#18224d","#6d5f8c","#184a9c",.3],["#f3cfa6","#ffe6c6","#8fbde6",1],["#dcecf8","#eef6fc","#a9d0ee",.35],["#eef4f8","#f8fbfd","#d3e6f4",.1],["#faf8f5","#fcfbf9","#f6f4f0",0]].map(i=>[ai(i[0]),ai(i[1]),ai(i[2]),i[3]]);function vx(i,t){let e=matchMedia("(prefers-reduced-motion: reduce)"),n=new Pl({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.toneMapping=ja;let s=new Ba;s.fog=null;let r=new Ln(34,1,.1,1600),a=new na(n),o=(h,_)=>{let E=new Ba;return E.add(new an(new ri(30,32,16),new Fe({color:h,side:Rn}))),_.forEach(([R,U,H,N,V])=>{let J=new an(new Cn(R,U),new Fe({color:ai(N).multiplyScalar(V),side:cn}));J.position.set(...H),J.lookAt(0,0,0),E.add(J)}),a.fromScene(E,.02).texture},l=o("#0a0d16",[[16,5,[0,12,3],"#eef6ff",4.5],[2,14,[-12,2,5],"#9cc9ff",6],[1.2,12,[-9,1,-9],"#ffffff",5],[3,9,[12,3,2],"#ffb98a",4.5],[9,1,[5,-4,11],"#ffd8ba",2],[10,.8,[-3,6,-12],"#cfe6ff",5],[10,7,[-4,5,14],"#ffe9d6",1.5]]),c=o("#e9edf0",[[18,9,[0,13,2],"#ffffff",3.4],[3,15,[-13,1,3],"#2a1a10",1],[2.4,15,[13,1,1],"#3a2417",1],[7,14,[-7,3,12],"#ffffff",2.6],[16,2,[0,-9,9],"#caa27f",1],[12,1.4,[2,3,-13],"#1b2b45",1]]);s.environment=l;let u=new Ka("#ffffff",2);s.add(u,u.target);let f="vec3 skyc(vec3 n){float y=n.y;vec3 c=y>0.?mix(mi,hi,smoothstep(0.,.42,y)):mix(mi,lo,smoothstep(0.,.3,-y));float a=max(0.,dot(n,sd));return c+sun*(vec3(1.,.72,.42)*pow(a,14.)*.35+vec3(1.,.9,.72)*pow(a,260.)*1.2);}",d="vec3 inv(vec3 c){c=clamp(c,0.,.984);float p=max(c.r,max(c.g,c.b));if(p<.72){float m=min(c.r,min(c.g,c.b));return c+(m<.04?sqrt(m/6.25)-m:.04);}float q=.0576/(1.-p)+.52;return c*(q/p)+.04;}",p={lo:{value:ai("#000")},mi:{value:ai("#000")},hi:{value:ai("#000")},sun:{value:0},sd:{value:xt(.5,.02,-1).normalize()},warm:{value:0}},v=new an(new ri(200,48,32),new De({side:Rn,depthWrite:!1,fog:!1,uniforms:p,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${d}varying vec3 d;uniform vec3 lo,mi,hi,sd;uniform float sun,warm;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=y>0.?mix(mi,hi,smoothstep(0.,.42,y)):mix(mi,lo,smoothstep(0.,.3,-y));float a=max(0.,dot(n,sd));c+=sun*(vec3(1.,.72,.42)*pow(a,14.)*.35+vec3(1.,.9,.72)*pow(a,260.)*1.2);c+=warm*vec3(.040,.020,.011)*pow(max(0.,dot(n,normalize(vec3(.16,.04,-1.)))),26.);float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(inv(c+(r-.5)*.003),1.);}`})),y=(h,_=.5,E={})=>{let R=new un({color:"#000000",roughness:.04,ior:1.6,clearcoat:1,clearcoatRoughness:.03,transparent:!0,...E});return R.onBeforeCompile=U=>{Object.assign(U.uniforms,p,{tint:{value:ai(h)},deep:{value:_}}),U.fragmentShader=U.fragmentShader.replace("void main() {",`uniform vec3 lo,mi,hi,sd,tint;uniform float sun,deep;${d}${f}
void main() {`).replace("#include <opaque_fragment>",`vec3 gv=normalize(vViewPosition);vec3 gn=normalize(normal);float gf=pow(1.-abs(dot(gv,gn)),2.6);vec3 gr=refract(-gv,gn,.72);gr=normalize((vec4(gr,0.)*viewMatrix).xyz);vec3 gs=skyc(normalize(gr+vec3(0.,.12,0.)));float body=deep*(.55+.6*gf);vec3 gt=mix(vec3(1.),tint,clamp(body*1.35,0.,1.));outgoingLight=outgoingLight/(1.+outgoingLight*1.4);outgoingLight+=inv(min(gs*gt+tint*.055,vec3(.97)));diffuseColor.a=mix(.62,1.,clamp(gf*1.6,0.,1.))*opacity;
#include <opaque_fragment>`)},R},g=(h,_=.2)=>new un({color:h,metalness:1,roughness:_,clearcoat:.6,clearcoatRoughness:.1}),m=(h,_=.62)=>new un({color:h,transparent:!0,opacity:_,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.05,side:cn,depthWrite:!1}),A=(h,_=1)=>new Fe({color:h,transparent:!0,opacity:_,depthWrite:!1}),M=[],T=(h,_,E)=>{let R=document.createElement("canvas");R.width=h,R.height=_,E(R.getContext("2d"),h,_);let U=new ka(R);return U.colorSpace=gi,U.anisotropy=8,M.push([U,E]),U},q='"Instrument Sans", "Helvetica Neue", Arial, sans-serif',D="Newsreader, Georgia, serif",B=h=>new Fe({color:h,transparent:!0,blending:tn,depthWrite:!1}),Z=new Ni(new Si({map:T(128,128,(h,_)=>{let E=h.createRadialGradient(64,64,0,64,64,64);E.addColorStop(0,"rgba(210,235,255,1)"),E.addColorStop(.25,"rgba(110,180,255,.35)"),E.addColorStop(1,"rgba(60,140,255,0)"),h.fillStyle=E,h.fillRect(0,0,_,_)}),blending:tn,depthWrite:!1,transparent:!0})),C=new ae,b=(h,_)=>{let E=h.geometry,R=E.index?E.index.count:E.attributes.position.count;E.setDrawRange(0,Math.floor(R*Pe(_)/6)*6)},z=xt(0,0,0),st=xt(0,0,0),j={},tt=h=>{let _=new ae,E={g:_};return j[h]=E,C.add(_),E},O=(h,_,E)=>{let R=new an(h,_);return E.add(R),R};{let h=tt("rec"),_=1.35,E=-1.95,R=.5,U=g("#b87447",.16),H=[];for(let at=E;at<R;at+=.1)H.push(xt(-_,at,0));for(let at=0;at<=40;at++){let nt=Math.PI*(1-at/40);H.push(xt(_*Math.cos(nt),R+_*Math.sin(nt),0))}for(let at=R-.05;at>=E;at-=.1)H.push(xt(_,at,0));O(new en(new Un(H),260,.15,20),U,h.g);let N=O(new $i(3.3,.16,.8,4,.06),U,h.g);N.position.y=E-.04;let V=at=>{let nt=new si,mt=_-.13;nt.moveTo(0,E+.06),nt.lineTo(at*mt,E+.06),nt.lineTo(at*mt,R+mt),nt.absarc(at*mt,R,mt,Math.PI/2,at>0?Math.PI:0,at>0),nt.lineTo(0,E+.06);let Zt=new bi(nt,{depth:.07,bevelEnabled:!1,curveSegments:28}),Ht=new ae;return O(Zt,y("#2f86e6",1),Ht),O(new ri(.075,20,14),U,Ht).position.set(at*(mt-.16),-.62,.12),Ht.position.x=-at*mt,h.g.add(Ht),Ht},J=V(1),P=V(-1),X=B("#7db8ff"),k=O(new Is(1,48),X,h.g);k.scale.set(1.15,1.75,1),k.position.set(0,-.2,-.5),X.map=Z.material.map,h.move=(at,nt,mt)=>{let Zt=yt(.05,.85,nt)*1.5*(1-.78*mt);J.rotation.y=Zt,P.rotation.y=-Zt,X.opacity=(.35+.65*yt(0,.8,nt))*(1-mt)*(1-yt(1,1.0001,nt)*.3),k.visible=mt<.02}}{let h=tt("id"),_=new ae;h.g.add(_);let E=[cp,gx,mx,"#f4efe7",_x,"#5f9fdf","#d9a27a"],R=zu(1.5,.95,.1,.05);h.cards=[];let U=h.face={a:"#1767d2",b:"#063f8c",n:"4111 11",l:"\u2022\u2022 1111"},H=T(900,570,(V,J,P)=>{let X=V.createLinearGradient(0,0,J,P);X.addColorStop(0,U.a),X.addColorStop(1,U.b),V.fillStyle=X,V.fillRect(0,0,J,P),V.fillStyle="#e9d3b4",V.beginPath(),V.roundRect(60,78,118,92,14),V.fill(),V.fillStyle="#d6ecfb",V.beginPath(),V.roundRect(44,262,398,122,18),V.fill(),V.font=`600 88px ${q}`,V.fillStyle="#0a2348",V.fillText(U.n,66,354),V.fillStyle="rgba(255,255,255,.8)",V.fillText(U.l,470,354),V.font=`500 46px ${q}`,V.fillStyle="#ffffff",V.fillText("First digits",60,468)});E.forEach((V,J)=>{let P=new ae;P.rotation.z=J/7*6.283;let X=O(R,new un({color:V,roughness:.22,metalness:J===2||J===6?.7:.05,clearcoat:1,clearcoatRoughness:.08}),P);X.position.y=1.55,X.rotation.y=.72;let k=O(Bu(.24,.18,.04),new un({color:J===3||J===1?"#b98a5e":"#f0dcc0",metalness:.6,roughness:.3,side:cn}),X);if(k.position.set(-.46,.08,.056),J===0){k.visible=!1;let at=O(Bu(1.5,.95,.1),new un({map:H,roughness:.3,clearcoat:1,clearcoatRoughness:.1,emissive:"#ffffff",emissiveMap:H,emissiveIntensity:.25}),X);at.position.z=.055}_.add(P),h.cards.push(X)});let N=xt(0,0,0);h.move=(V,J,P,X)=>{let k=yt(.35,1,J)*(1-P),at=Jt(.62+(1-yt(0,1,J))*2.6+Math.max(0,X)*.06,V*.2,P);_.rotation.z=at,h.cards[0].rotation.z=-Math.atan2(Math.sin(at),Math.cos(at))*k,h.cards.forEach((nt,mt)=>{nt.scale.setScalar(mt===0?1+.62*k:1-.16*k),nt.position.set(0,1.55+(mt===0?-.35:.1)*k,mt===0?.5*k:-.25*k),nt.rotation.y=mt===0?.72*(1-.9*k):.72})}}{let h=tt("pay"),_=new ae,E=new Tn(.92,.92,.19,96,1),R=new Nn(.92,.035,12,96);_.position.set(.55,-1.25,0),_.rotation.z=-.06,h.g.add(_);let U=T(512,512,(P,X)=>{P.fillStyle="#c98d62",P.fillRect(0,0,X,X),P.strokeStyle="#8a4f2c",P.lineWidth=10,P.beginPath(),P.arc(256,256,205,0,7),P.stroke(),P.fillStyle="#7a4324",P.font=`500 330px ${D}`,P.textAlign="center",P.fillText("$",256,366)}),H=P=>{let X=new ae;O(E,P,X);let k=O(new Is(.89,72),new un({map:U,metalness:.35,roughness:.35,clearcoat:.6}),X);return k.rotation.x=-Math.PI/2,k.position.y=.1,P.transparent&&(k.visible=!1),[.095,-.095].forEach(at=>{let nt=O(R,P,X);nt.rotation.x=Math.PI/2,nt.position.y=at}),_.add(X),X},N=[g("#b87447",.24),g("#caa07c",.24)],V=[];for(let P=0;P<6;P++){let X=H(N[P%2]);X.position.set(.05*Math.sin(P*2.1),P*.265,.05*Math.cos(P*1.7)),V.push(X)}let J=H(N[1]);{let P=O(new Is(.89,72),J.children[J.children.length-1].material,J);P.rotation.x=Math.PI/2,P.position.y=-.1}h.move=(P,X,k,at)=>{V.forEach((Zt,Ht)=>{let we=Pe((at+1-Ht*.3)/.55),Ae=1-we*we;Zt.visible=we>0,Zt.position.y=Ht*.265+Ae*3.2,Zt.rotation.x=Ae*.5});let nt=yt(1.3,2.1,at);J.visible=nt>0,J.scale.setScalar(Math.max(.001,nt));let mt=(h.net||0)*(1-k);J.position.set(-2.05*mt,Jt(2.42,.92,mt)+.07*Math.sin(P*1.4),.5*mt),J.rotation.set(Math.PI/2,0,-.5*Math.sin(P*.7))}}{let h=tt("prep"),_=new ae;h.g.add(_);let E=(J,P,X,k,at)=>T(1e3,630,(nt,mt,Zt)=>{let Ht=nt.createLinearGradient(0,0,mt,Zt);Ht.addColorStop(0,J),Ht.addColorStop(1,P),nt.fillStyle=Ht,nt.fillRect(0,0,mt,Zt),nt.fillStyle=at,nt.font=`600 88px ${q}`,nt.fillText(X,66,150),nt.font=`500 74px ${q}`,nt.fillText(typeof k=="string"?k:k(),66,540)}),R=(J,P)=>{let X=new ae,k=new un({map:J,roughness:.3,clearcoat:1,clearcoatRoughness:.1,emissive:"#ffffff",emissiveMap:J,emissiveIntensity:.3});return O(zu(2.5,1.575,.16,.07),new un({color:P,roughness:.3,clearcoat:1}),X),O(Bu(2.5,1.575,.16),k,X).position.z=.074,_.add(X),X.userData=k,X},U=R(E("#3a4a72","#1a2746","Card number",()=>h.num||"4111 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 1111","#e7edf8"),"#1a2746"),H=R(E("#d9eefc","#8fc6f2","Network token",()=>h.tnum||"4895 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 7720","#0a2348"),"#8fc6f2"),N=eo(2.74,1.81,.24).getSpacedPoints(160).map(J=>xt(J.x,J.y,0)),V=O(new en(new Un(N.slice(0,-1),!0),260,.06,14,!0),g("#c9885a",.15),_);h.tok=1,h.move=(J,P)=>{let X=yt(.3,.95,P)*h.tok;_.rotation.set(-.06,.26+.08*Math.sin(J*.5),0),U.position.set(.5,-.98-.06*X,-.35-.3*X),H.position.set(-.42,.92,.1+.3*X),H.scale.setScalar(1+.05*X),U.userData.emissiveIntensity=.34-.2*X,V.position.lerpVectors(z.set(.5,-.98,-.1),st.set(-.42,.92,.47),X),V.scale.setScalar(1+.05*X)}}{let h=tt("risk"),_=(k,at)=>{let nt=new si;return nt.moveTo(0,1.55*k),nt.bezierCurveTo(.5*k,1.28*k,.95*k,1.14*k,1.4*k,1.1*k),nt.lineTo(1.4*k,.1*k),nt.bezierCurveTo(1.4*k,-.85*k,.75*k,-1.45*k,0,-1.8*k),nt.bezierCurveTo(-.75*k,-1.45*k,-1.4*k,-.85*k,-1.4*k,.1*k),nt.lineTo(-1.4*k,1.1*k),nt.bezierCurveTo(-.95*k,1.14*k,-.5*k,1.28*k,0,1.55*k),nt},E=new ae;h.g.add(E);let R=_(1).getSpacedPoints(120).map(k=>xt(k.x,k.y,0));O(new en(new Un(R.slice(0,-1),!0),240,.1,16,!0),g("#b87447",.16),E);let U=new bi(_(.93),{depth:.16,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:4,curveSegments:24});U.translate(0,0,-.08),O(U,y("#2b83ea",.9),E);let H=new Un([xt(-.58,-.08,.2),xt(-.16,-.5,.2),xt(-.14,-.5,.2),xt(.66,.42,.2)],!1,"catmullrom",0),N=O(new en(H,90,.085,14),new un({color:"#ffffff",roughness:.25,clearcoat:1,emissive:"#9ccfff",emissiveIntensity:.35}),E),V=[xt(-.58,-.08,.2),xt(.66,.42,.2)].map(k=>{let at=O(new ri(.085,16,12),N.material,E);return at.position.copy(k),at}),J=new ae,P=new un({color:"#c23b22",roughness:.3,clearcoat:1});[[-.5,.42,.5,-.58],[.5,.42,-.5,-.58]].forEach(k=>O(new en(new ps(xt(k[0],k[1],.2),xt(k[2],k[3],.2)),1,.09,14),P,J)),[[-.5,.42],[.5,-.58],[.5,.42],[-.5,-.58]].forEach(k=>O(new ri(.09,16,12),P,J).position.set(k[0],k[1],.2)),J.visible=!1,E.add(J);let X=O(new Nn(1.75,.02,8,160),A("#cfe8ff"),h.g);X.rotation.x=Math.PI/2,h.scan=X,h.tick=N.material,h.move=(k,at)=>{E.rotation.y=.3*Math.sin(k*.6);let nt=yt(.62,1,at);b(N,nt),N.visible=V[0].visible=nt>.01,V[1].visible=nt>.985,J.visible=!!h.bad&&nt>.01,J.scale.setScalar(Math.max(.01,nt)),h.bad&&(N.visible=V[0].visible=V[1].visible=!1);let mt=1-2*yt(0,.66,at);X.material.opacity=1-yt(.7,1,at),X.position.y=mt*1.45,X.scale.set(1-.18*mt*mt,1-.18*mt*mt,1)}}{let h=tt("plan"),_=new ae;h.g.add(_);let E=O(new $i(3.7,2.5,.07,5,.035),new un({color:"#0b4fae",roughness:.55,clearcoat:.25,clearcoatRoughness:.5,transparent:!0,opacity:.96}),_);E.position.z=-.1,h.sheet=E;let R=[];for(let ce=-8;ce<=8;ce++)R.push(ce*.21,-1.16,0,ce*.21,1.16,0);for(let ce=-5;ce<=5;ce++)R.push(-1.76,ce*.21,0,1.76,ce*.21,0);let U=new ze;U.setAttribute("position",new Qt(R,3));let H=new Nl(U,new Ha({color:"#8fc4ff",transparent:!0,opacity:.28,depthWrite:!1}));H.position.z=-.055,_.add(H);let N=null,V=[-1.42,-.47,.47,1.42],J=[.76,0,-.76],P=(ce,Le,$e,je)=>new Ga(xt(ce,Le,0),xt((ce+$e)/2,Le,0),xt((ce+$e)/2,je,0),xt($e,je,0)),X=(ce,Le)=>[[V[0],0,V[1],J[ce]],[V[1],J[ce],V[2],J[Le]],[V[2],J[Le],V[3],0]],k=A("#a9d0fb",.75);J.forEach(ce=>{O(new en(P(V[0],0,V[1],ce),30,.014,6),k,_),O(new en(P(V[2],ce,V[3],0),30,.014,6),k,_),J.forEach(Le=>O(new en(P(V[1],ce,V[2],Le),30,.014,6),k,_))});let at=new un({color:"#f1b98c",metalness:.5,roughness:.25,emissive:"#e08a50",emissiveIntensity:.75});N=X(0,2);let nt=N.map(ce=>{let Le=O(new en(P(...ce),40,.045,12),at,_);return Le.position.z=.05,Le}),mt=[],Zt=[[0,0],[2,1],[1,0]].map(([ce,Le])=>{let $e=new ae,je=A("#ffffff",0);return[[V[0],0,V[1],J[ce]],[V[1],J[ce],V[2],J[Le]],[V[2],J[Le],V[3],0]].forEach(ln=>O(new en(P(...ln),30,.024,8),je,$e)),$e.position.z=.03,_.add($e),$e.userData=je,$e}),Ht=new un({color:"#dcecfb",roughness:.25,clearcoat:1}),we=(ce,Le,$e)=>{let je=O(new ri($e?.17:.115,32,20),$e?at:Ht,_);return je.position.set(ce,Le,.05),je},Ae=[we(V[0],0,1),we(V[3],0,1)],Ce=[1,2].map(ce=>J.map(Le=>[we(V[ce],Le,1),we(V[ce],Le,0)]));h.route=(ce,Le)=>{N=X(ce,Le),nt.forEach(($e,je)=>{$e.geometry.dispose(),$e.geometry=new en(P(...N[je]),40,.045,12)}),Ce.forEach(($e,je)=>$e.forEach((ln,sn)=>{let ve=sn===(je?Le:ce);ln[0].visible=ve,ln[1].visible=!ve})),mt.splice(0,9,Ae[0],Ce[0][ce][0],Ce[1][Le][0],Ae[1])},h.route(0,2);let On=O(new ri(.09,20,14),new Fe({color:"#ffffff"}),_);h.move=(ce,Le)=>{_.rotation.set(-.08,.34+.1*Math.sin(ce*.5),0),Zt.forEach((sn,ve)=>{let fi=(Le-ve*.17)/.17;sn.userData.opacity=fi>0&&fi<1?.9*Math.sin(fi*Math.PI):0,sn.visible=sn.userData.opacity>0});let $e=yt(.5,1,Le)*3;nt.forEach((sn,ve)=>{b(sn,$e-ve),sn.visible=$e-ve>.01}),mt.forEach((sn,ve)=>{sn.scale.setScalar(.62+.38*Pe(($e-ve+.25)*4))}),On.visible=Le>=1;let je=ce*.45%1*3,ln=Math.min(2,Math.floor(je));On.position.copy(P(...N[ln]).getPoint(je-ln)),On.position.z=.14}}{let h=tt("net"),_=new ae,E=A("#9cc4ee",.7);h.g.add(_);for(let P=0;P<12;P++){let X=O(new Nn(2.7,.014,6,160),E,_);X.rotation.y=P/12*Math.PI}for(let P=1;P<9;P++){let X=P/9*Math.PI,k=O(new Nn(2.7*Math.sin(X),.014,6,160),E,_);k.rotation.x=Math.PI/2,k.position.y=2.7*Math.cos(X)}h.wire=E;let R=new ae;h.g.add(R),h.core=R;let U=new ae,H=new ae;R.add(U,H);let N=new un({color:"#0d8a49",roughness:.28,clearcoat:1,clearcoatRoughness:.08}),V=new un({color:"#ffffff",roughness:.3,clearcoat:1,emissive:"#ffffff",emissiveIntensity:.25}),J=new si;for(let P=0;P<=144;P++){let X=P/144*6.28319,k=1+.055*Math.cos(X*18);P?J.lineTo(k*Math.cos(X),k*Math.sin(X)):J.moveTo(k,0)}O(new bi(J,{depth:.14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),N,R),O(new Nn(.8,.025,10,90),V,R).position.z=.18,O(new en(new Un([xt(-.4,-.02,.22),xt(-.12,-.31,.22),xt(-.1,-.31,.22),xt(.44,.3,.22)],!1,"catmullrom",0),80,.075,14),V,U),[xt(-.4,-.02,.22),xt(.44,.3,.22)].forEach(P=>{O(new ri(.075,16,12),V,U).position.copy(P)}),[[-.36,.36,.36,-.36],[.36,.36,-.36,-.36]].forEach(P=>{O(new en(new ps(xt(P[0],P[1],.22),xt(P[2],P[3],.22)),1,.075,14),V,H),[0,2].forEach(X=>O(new ri(.075,16,12),V,H).position.set(P[X],P[X+1],.22))}),h.say=P=>{U.visible=P,H.visible=!P,N.color.set(P?"#0d8a49":"#b3341f")},h.say(!0),h.burst=[0,1,2].map(()=>{let P=O(new Vl(.965,1,128),A("#ffffff"),h.g);return P.material.side=cn,P}),h.move=P=>{_.rotation.set(0,P*.18,.35)}}{let h=tt("note"),_=new ae,E=g("#c08050",.16);h.g.add(_),E.side=cn;let R=[[0,.98],[.2,.97],[.42,.88],[.56,.7],[.63,.42],[.69,.05],[.8,-.32],[1,-.6],[1.16,-.74],[1.17,-.84],[1.06,-.86]].map(J=>new dt(J[0],J[1])),U=new ir(R).getPoints(70);O(new sr(U,96),E,_);let H=O(new Nn(.17,.055,14,40),E,_);H.position.y=1.14;let N=O(new ri(.24,32,20),y("#2f86e6",1),_);N.position.y=-.98;let V=O(new Nn(.98,.03,10,90),g("#e8c3a2",.12),_);V.rotation.x=Math.PI/2,V.position.y=-.58,_.position.y=1,_.children.forEach(J=>{J.position.y-=1}),h.rings=[0,1,2,3].map(()=>{let J=O(new Nn(1,.016,8,160),A(cp),h.g);return J.position.y=-.1,J}),h.far=2.3,h.move=(J,P,X,k)=>{let at=Math.max(0,k+.35),nt=at>0?Math.exp(-at*.75)*Math.sin(at*11)*.42:0;_.rotation.z=nt*(1-X)+.05*Math.sin(J*1.3)*Math.max(X,.25),N.position.x=-_.rotation.z*.7,h.rings.forEach((mt,Zt)=>{let Ht=(J*.3+Zt/4)%1;mt.scale.setScalar(1.15+Ht*h.far),mt.material.opacity=(1-Ht)*Math.min(1,Ht*6)*.6*yt(.7,1,P)})}}let et=(h,_,E)=>h<_?Math.min(_,h+E):Math.max(_,h-E),_t=t.systems,ot=t.flows,kt=["rec","id","risk","plan","prep","net","note","pay"],Nt=xt(0,0,0),rt=xt(0,0,0),de=xt(0,0,0),me=xt(0,0,0),ht=ai("#fff");u.intensity=2.2,u.position.set(-8,14,16);let St=new Ka("#ffb27a",1.5);St.position.set(6,3,-14),s.add(St,St.target),s.environmentIntensity=.75;let Vt="float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*8.7)*.08;}",It="uniform float dawn,night;vec3 band(){return mix(mix(vec3(.80,.40,.24),vec3(.075,.150,.33),night),vec3(.99,.88,.76),dawn);}vec3 haze(){return mix(mix(vec3(.17,.25,.42),vec3(.050,.115,.27),night),vec3(.80,.88,.94),dawn);}vec3 airc(vec3 dir){float s=pow(max(0.,dot(normalize(vec3(dir.x,0.,dir.z)),normalize(vec3(.22,0.,-1.)))),5.);return mix(haze(),band(),s*.85);}",$t={dawn:{value:.1},t:{value:0},dip:{value:.02},night:{value:1},far:{value:260},px:{value:800}},pe=new an(new ri(900,48,32),new De({side:Rn,depthWrite:!1,uniforms:$t,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Vt}${It}varying vec3 d;uniform float dip,t;void main(){vec3 n=normalize(d);float y=n.y+dip;vec3 top=mix(vec3(.010,.026,.085),vec3(.27,.53,.80),dawn),mid=mix(vec3(.030,.105,.27),vec3(.55,.76,.92),dawn);vec3 a=airc(n);vec3 c=mix(a,mix(mix(vec3(.10,.24,.42),vec3(.80,.89,.95),dawn),mid,smoothstep(.06,.26,y)),smoothstep(.0,.11,y));c=mix(c,top,smoothstep(.18,.62,y));float s=max(0.,dot(n,normalize(vec3(.22,-dip+.012,-1.))));c+=vec3(1.,.55,.24)*(pow(s,60.)*.30+pow(s,420.)*.5)*mix(.8,.55,dawn)*(1.-night*.94)*smoothstep(-.02,.02,y);vec2 g=n.xz/(n.y+.35)*70.;float st=hs(floor(g));vec2 fp=fract(g)-.5;c+=vec3(.8,.9,1.)*step(mix(.985,.972,night),st)*smoothstep(.16,.0,length(fp))*(.4+.6*sin(t*1.3+st*900.)*.5+.3)*smoothstep(mix(.16,.02,night),mix(.5,.22,night),y)*(1.-dawn)*(1.+night*.8);float r=hs(gl_FragCoord.xy*.013+t);gl_FragColor=vec4(pow(max(c+(r-.5)*.006,0.),vec3(2.2)),1.);}`}));pe.renderOrder=-10,s.add(pe);let se=new an(new Cn(2600,2600),new De({uniforms:$t,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Vt}${It}varying vec3 w;uniform float far,dip;void main(){vec3 v=w-cameraPosition;float d=length(v);vec2 q=w.xz;float n=fb(q*.012+4.);float n2=fb(q*.07);float wa=smoothstep(.47,.44,fb(q*.0062+vec2(11.3,2.6)));vec3 la=mix(mix(vec3(.018,.046,.105),vec3(.036,.080,.160),n2),mix(vec3(.60,.69,.70),vec3(.80,.81,.76),n2),dawn);vec3 wt=mix(vec3(.030,.080,.17),vec3(.62,.78,.88),dawn);vec3 c=mix(la,wt,wa*.9);c*=.86+.3*n;float f=1.-exp(-pow(d/far,2.2));vec3 air=mix(mix(vec3(.055,.125,.26),vec3(.78,.87,.93),dawn),airc(normalize(v)),smoothstep(.50,.96,f));{float s2=max(0.,dot(normalize(v),normalize(vec3(.22,-dip+.012,-1.))));air+=vec3(1.,.55,.24)*(pow(s2,60.)*.30+pow(s2,420.)*.5)*mix(.8,.55,dawn)*(1.-night*.94)*.55*smoothstep(.86,1.,f);}gl_FragColor=vec4(pow(mix(c,air,f),vec3(2.2)),1.);}`}));se.rotation.x=-Math.PI/2,se.renderOrder=-9,s.add(se);let ge=t.functions,w=ge.map(()=>xt(0,0,0)),gt={},Mt={};_t.forEach(h=>{gt[h.id]=xt(0,0,0),Mt[h.id]=xt(0,0,0)});let Lt=!1,ut=[5,-1.5,3.2,-4.6,1.8,-3.8,2.6,-2.4],ne=[-51,-38.6,-26.2,-13.8,-1.4,11,23.4,42.4],Pt={};ge.forEach((h,_)=>h.sys.forEach(E=>{Pt[E]=_}));let Gt=()=>ge.forEach((h,_)=>{Lt?w[_].set(-9+ut[_]*.8,0,(_-3.5)*11.5):w[_].set(ne[_],0,-15+ut[_]),h.sys.forEach((E,R)=>{Lt?gt[E].set(w[_].x+4+(R%2?3.6:-.6),0,w[_].z+(h.sys.length>2?7.5+R*7:9+R*10)):h.sys.length>2?gt[E].set(ne[_]+(R===0||R===3?-6.6:6.6),0,R<2?1.5+R*1.4:24-(R-2)*1.2):gt[E].set(ne[_]+(h.sys.length<2?0:R?1:-.8),0,h.sys.length<2?10.5:.8+R*22+_%2*1.2),Mt[E].copy(gt[E])})}),L=new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{...$t,hot:{value:-1},dim:{value:0}},vertexShader:"attribute vec4 a;attribute float own;varying vec3 c;varying float o;uniform float t,px,far,dawn,hot,dim;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);float d=-m.z;gl_Position=projectionMatrix*m;float s=a.w*px/d;gl_PointSize=clamp(s,1.15,14.);o=min(1.,s/1.15)*exp(-pow(d/far,2.)*.9)*(1.-dawn*.93)*(.78+.22*sin(t*(1.+a.x)+a.y*60.));o*=mix(1.,own==hot?1.35:.42,dim);c=mix(vec3(1.,.55,.20),vec3(.45,.72,1.),a.z)*(1.25+a.x*1.4);}",fragmentShader:"varying vec3 c;varying float o;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.05,r)*o,1.);}"}),x=null,Q=(h,_=1)=>new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{...$t,c:{value:ai(h)},on:{value:1},h:{value:2},k:{value:_},sp:{value:.05},rp:{value:5}},vertexShader:"varying float u,d;uniform float k,px;void main(){u=uv.x;vec3 p=position-normal*.1;d=length((modelViewMatrix*vec4(p,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+normal*max(.012,d*1.25*k/px),1.);}",fragmentShader:"varying float u,d;uniform vec3 c;uniform float on,h,t,sp,rp,dawn;void main(){float f=fract(u*rp-t*sp*rp);float a=.42+1.5*pow(f,9.);float lead=smoothstep(h-.06,h,u)*step(u,h);a=(a+lead*1.6)*step(u,h);gl_FragColor=vec4(c*a*on*mix(1.,.55,dawn),1.);}"}),vt=(h,_,E,R=0)=>{let U=h.distanceTo(_),H=Nt.set(-(_.z-h.z),0,_.x-h.x).normalize().multiplyScalar(R).clone();return new Un([0,.16,.34,.5,.66,.84,1].map(N=>xt(Jt(h.x,_.x,N)+H.x*Math.sin(N*Math.PI),.16+Math.sin(N*Math.PI)*U*E,Jt(h.z,_.z,N)+H.z*Math.sin(N*Math.PI))))},pt=T(256,256,(h,_)=>{let E=h.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.18,"rgba(255,255,255,.45)"),E.addColorStop(.5,"rgba(255,255,255,.1)"),E.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=E,h.fillRect(0,0,_,_)}),lt=(h,_,E)=>{let R=new Ni(new Si({map:pt,color:h,blending:tn,transparent:!0,depthWrite:!1,depthTest:!1}));return R.scale.setScalar(_),E.add(R),R},te=T(32,256,(h,_,E)=>{let R=h.createLinearGradient(0,0,0,E);R.addColorStop(0,"rgba(255,255,255,0)"),R.addColorStop(1,"rgba(255,255,255,.9)"),h.fillStyle=R;let U=h.createLinearGradient(0,0,_,0);h.fillRect(0,0,_,E),U.addColorStop(0,"rgba(0,0,0,1)"),U.addColorStop(.5,"rgba(0,0,0,0)"),U.addColorStop(1,"rgba(0,0,0,1)"),h.globalCompositeOperation="destination-out",h.fillStyle=U,h.fillRect(0,0,_,E),h.globalCompositeOperation="source-over"}),Dt=null,zt=null,re=null,Et=[],Bt=[],Se=[],ue=()=>{Gt(),x&&(s.remove(x),x.geometry.dispose());let h=la(7),_=[],E=[],R=[],U=(P,X,k,at,nt)=>{_.push(P,.04,X),E.push(h(),h(),at,k),R.push(nt)};_t.forEach((P,X)=>{let k=gt[P.id],at=h()*.5-.25,nt=Math.cos(at),mt=Math.sin(at);for(let Zt=0;Zt<430;Zt++){let Ht=h()<.74,we=h()*6.283,Ae=Math.pow(h(),.75)*5.6,Ce=Math.cos(we)*Ae*1.1,On=Math.sin(we)*Ae;Ht&&(h()<.5?Ce=Math.round(Ce/.72)*.72:On=Math.round(On/.72)*.72),U(k.x+Ce*nt-On*mt,k.z+Ce*mt+On*nt,.09+h()*h()*.26,h()<.32?1:0,X)}}),w.forEach(P=>{for(let X=0;X<300;X++){let k=h()*6.283,at=1+Math.pow(h(),.8)*7;U(P.x+Math.cos(k)*at*1.2,P.z+Math.sin(k)*at*.8,.07+h()*h()*.2,h()<.5?1:0,-2)}});for(let P=0;P<5200;P++){let X=h(),k=(Math.floor(h()*26)-12.5)*17,at=(Math.floor(h()*44)-14)*17,nt=X<.7?5:22,mt=(h()+h()+h()-1.5)*nt,Zt=(h()+h()+h()-1.5)*nt,Ht=k+mt+Math.sin(at)*6,we=at+Zt+Math.cos(k)*6;h()<.5?Ht=Math.round(Ht/.9)*.9:we=Math.round(we/.9)*.9,!(_t.some(Ae=>Math.hypot(Ht-gt[Ae.id].x,we-gt[Ae.id].z)<6)||Math.abs(Ht-1.6)<(we>505?60:13)&&we>300)&&U(Ht,we,.1+h()*h()*.3,h()<.22?1:0,-2)}for(let P=0;P<3e3;P++){let X=Math.floor(h()*30),k=Math.sin(X*71.3+4)*43758.5,at=Math.sin(X*23.9+2)*24634.6,nt=(k-Math.floor(k)-.46)*200,mt=330+(at-Math.floor(at))*175,Zt=Math.pow(h(),1.4)*11,Ht=h()*6.283,we=nt+Math.cos(Ht)*Zt*1.3,Ae=mt+Math.sin(Ht)*Zt;h()<.5?we=Math.round(we/.9)*.9:Ae=Math.round(Ae/.9)*.9,!(Math.abs(we-1.6)<14||Ae>512)&&U(we,Ae,.1+h()*h()*.3,h()<.25?1:0,-2)}for(let P=0;P<7;P++){let X=-120+P*40,k=h()*.5-.25;for(let at=0;at<210;at++){let nt=60-at*.8;U(X+Math.sin(nt*.05+P*1.7)*12+k*nt+(h()-.5)*.5,nt,.13+h()*.08,.12,-2)}}for(let P=0;P<2600;P++){let X=Math.floor(h()*34),k=Math.sin(X*91.7)*43758.5,at=Math.sin(X*37.3)*24634.6,nt=(k-Math.floor(k)-.5)*190,mt=(at-Math.floor(at))*130-82,Zt=Math.pow(h(),1.5)*8,Ht=h()*6.283,we=nt+Math.cos(Ht)*Zt*1.3,Ae=mt+Math.sin(Ht)*Zt;h()<.5?we=Math.round(we/.8)*.8:Ae=Math.round(Ae/.8)*.8,U(we,Ae,.08+h()*h()*.26,h()<.25?1:0,-2)}for(let P=0;P<9;P++){let X=(h()-.5)*240,k=h()*1.2-.6;if(!(Math.abs(X)<34))for(let at=0;at<150;at++){let nt=470-at*4.4+h();U(X+Math.sin(nt*.012+P)*26+k*nt*.2,nt,.16,.1,-2)}}let H=new ze;H.setAttribute("position",new Qt(_,3)),H.setAttribute("a",new Qt(E,4)),H.setAttribute("own",new Qt(R,1)),x=new nr(H,L),x.frustumCulled=!1,s.add(x),[re,...Et.map(P=>P.m),...Bt.map(P=>P.m),...Se.map(P=>P.m)].forEach(P=>{P&&(s.remove(P),P.geometry.dispose(),P.material.dispose())});let N=Dt=[];w.forEach((P,X)=>{if(N.push(xt(P.x,.25,P.z)),X<7){let k=w[X+1];N.push(xt((P.x+k.x)/2,2.2,(P.z+k.z)/2))}}),zt=new Un(N,!1,"catmullrom",.5),re=O(new en(zt,420,.1,8),Q("#7fc0ff",2.6),s),re.frustumCulled=!1,re.material.uniforms.rp.value=0,re.material.uniforms.sp.value=0;let V=(P,X,k,at,nt,mt)=>{let Zt=vt(gt[P],gt[X],k,at),Ht=O(new en(Zt,60,.1,6),Q(nt,mt),s);return Ht.material.uniforms.rp.value=Math.max(1,Math.round(Zt.getLength()/9)),Ht.material.uniforms.sp.value=5/Zt.getLength(),Ht.frustumCulled=!1,{a:P,b:X,m:Ht,on:0}},J=t.route;Et=J.slice(1).map((P,X)=>V(J[X],P,.12,0,"#6fb8ff",1.2)),Bt=t.links.map(([P,X])=>{let k=V(P,X,.08,.8,"#7ea3cf",.7);return k.m.material.uniforms.sp.value=0,k}),Se=_t.map(P=>{let X=O(new en(new ps(xt(w[Pt[P.id]].x,.1,w[Pt[P.id]].z),xt(gt[P.id].x,.1,gt[P.id].z)),20,.1,5),Q("#ffd0a0",.6),s);return X.material.uniforms.sp.value=0,X.frustumCulled=!1,{id:P.id,m:X}})},Wt=(h,_)=>{let E=new ae;s.add(E);let R={g:E,grow:0,seen:1,big:_};return R.halo=lt(h,13,E),R.halo.position.y=.6,R.core=lt("#ffffff",3.6,E),R.core.position.y=.5,R.rings=[1.5,2.1].map((U,H)=>{let N=O(new Nn(U,.035-.012*H,6,90),new Fe({color:h,transparent:!0,blending:tn,depthWrite:!1}),E);return N.rotation.x=Math.PI/2,N.position.y=.05,N}),R.beam=new Ni(new Si({map:te,color:h,blending:tn,transparent:!0,depthWrite:!1})),R.beam.center.set(.5,0),R.beam.scale.set(.7,7,1),E.add(R.beam),R},fe={};_t.forEach(h=>{fe[h.id]=Wt("#a9d4ff",0)});let _e=ge.map(()=>Wt("#ffd2a0",1)),Ke=T(64,256,(h,_,E)=>{let R=h.createLinearGradient(0,0,0,E);R.addColorStop(0,"rgba(255,255,255,0)"),R.addColorStop(.12,"rgba(255,255,255,.9)"),R.addColorStop(.6,"rgba(255,255,255,.5)"),R.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=R,h.fillRect(0,0,_,E);let U=h.createLinearGradient(0,0,_,0);U.addColorStop(0,"rgba(0,0,0,1)"),U.addColorStop(.1,"rgba(0,0,0,.15)"),U.addColorStop(.5,"rgba(0,0,0,.35)"),U.addColorStop(.9,"rgba(0,0,0,.15)"),U.addColorStop(1,"rgba(0,0,0,1)"),h.globalCompositeOperation="destination-out",h.fillStyle=U,h.fillRect(0,0,_,E),h.globalCompositeOperation="source-over"}),W=ge.map(()=>{let h=O(new Cn(1,1),new Fe({map:Ke,color:"#3f7fc8",transparent:!0,blending:tn,depthWrite:!1,opacity:0}),s);return h.rotation.x=-Math.PI/2,h.position.y=.02,h.renderOrder=-5,h}),bt=new ae;s.add(bt);let ct=1.6,ft=556,Ct=(h,_,E)=>{let R=document.createElement("canvas");R.width=h,R.height=_,E(R.getContext("2d"),h,_);let U=new ka(R);return U.colorSpace=gi,U.anisotropy=8,U},oe=(h,_,E)=>{let R=[],U=[],H=[];for(let J=0;J<=h;J++){let P=J/h,X=E(P);for(let k=0;k<=_;k++){let at=k/_*6.28318;R.push(Math.sin(at)*X.rx,X.y+Math.cos(at)*X.ry,X.z),U.push(P,k/_)}}for(let J=0;J<h;J++)for(let P=0;P<_;P++){let X=J*(_+1)+P,k=X+_+1;H.push(X,X+1,k,X+1,k+1,k)}let N=new ze;N.setAttribute("position",new Qt(R,3)),N.setAttribute("uv",new Qt(U,2)),N.setIndex(H),N.computeVertexNormals();let V=N.attributes.normal;for(let J=0;J<=h;J++){let P=J*(_+1),X=P+_,k=V.getX(P)+V.getX(X),at=V.getY(P)+V.getY(X),nt=V.getZ(P)+V.getZ(X),mt=Math.hypot(k,at,nt)||1;[P,X].forEach(Zt=>V.setXYZ(Zt,k/mt,at/mt,nt/mt))}return N},Ee="#e9eef5",on="#0b2550",fn="#c98d62",be=(h={})=>new un({color:Ee,metalness:.15,roughness:.28,clearcoat:1,clearcoatRoughness:.08,side:cn,...h}),oi=new un({color:"#12356f",metalness:0,roughness:.34,clearcoat:.7,clearcoatRoughness:.12,envMapIntensity:.22,side:cn}),Vn=g(fn,.22),Ji=new Kn({color:"#0a1020",roughness:.5,metalness:.4}),ms={jet:{v:.35},rocket:{v:.35}},lr=h=>Ct(2048,1024,(_,E,R)=>{_.fillStyle=h?"#000":Ee,_.fillRect(0,0,E,R);let U=N=>{N(1),N(-1)},H=(N,V)=>(V>0?N:360-N)/360*R;h||U(N=>{_.fillStyle=on,_.beginPath(),_.moveTo(0,H(122,N)),_.bezierCurveTo(E*.18,H(122,N),E*.3,H(118,N),E*.55,H(112,N)),_.bezierCurveTo(E*.75,H(106,N),E*.85,H(70,N),E,H(28,N)),_.lineTo(E,R/2),_.lineTo(0,R/2),_.fill(),_.strokeStyle=fn,_.lineWidth=9,_.beginPath(),_.moveTo(0,H(116,N)),_.bezierCurveTo(E*.18,H(116,N),E*.3,H(112,N),E*.55,H(106,N)),_.bezierCurveTo(E*.75,H(100,N),E*.85,H(64,N),E,H(20,N)),_.stroke()}),U(N=>{for(let V=0;V<8;V++){let J=E*(.235+V*.047),P=H(82,N);_.fillStyle=h?"#ffd9a6":"#141c2c",_.beginPath(),_.ellipse(J,P,25,26,0,0,7),_.fill(),h||(_.strokeStyle="#b9c4d2",_.lineWidth=4,_.stroke())}_.fillStyle=h?"#274a72":"#0c1424",_.beginPath(),_.moveTo(E*.078,H(4,N)),_.lineTo(E*.078,H(38,N)),_.quadraticCurveTo(E*.083,H(62,N),E*.106,H(66,N)),_.lineTo(E*.15,H(67,N)),_.quadraticCurveTo(E*.157,H(58,N),E*.146,H(50,N)),_.lineTo(E*.121,H(30,N)),_.lineTo(E*.114,H(4,N)),_.fill(),h||(_.strokeStyle=Ee,_.lineWidth=7,_.beginPath(),_.moveTo(E*.112,H(36,N)),_.lineTo(E*.097,H(66,N)),_.stroke())})}),no=h=>{let E=Math.pow(Math.sin(Pe(h/.3)*Math.PI/2),.72),R=1-.93*Math.pow(yt(.56,1.02,h),1.1),U=.74*E*R+.004;return{rx:U*.96,ry:U,y:-.2*Math.pow(1-Pe(h/.3),2)+.5*Math.pow(yt(.5,1,h),1.3),z:(h-.45)*10}},io=()=>{let h=new ae,_=10,E=k=>{let at=Math.pow(Math.sin(Pe(k/.3)*Math.PI/2),.72),nt=1-.93*Math.pow(yt(.56,1.02,k),1.1),mt=.74*at*nt+.004;return{rx:mt*.96,ry:mt,y:-.2*Math.pow(1-Pe(k/.3),2)+.5*Math.pow(yt(.5,1,k),1.3),z:(k-.45)*_}},R=lr(!0),U=O(oe(110,64,E),be({color:"#ffffff",map:lr(!1),emissive:"#ffffff",emissiveMap:R,emissiveIntensity:1.1}),h);h.userData.body=U.material;let H=(k,at,nt,mt=.035)=>{let Zt=new si;return k.forEach((Ht,we)=>we?Zt.lineTo(Ht[0],Ht[1]):Zt.moveTo(Ht[0],Ht[1])),Zt.closePath(),O(new bi(Zt,{depth:at,bevelEnabled:!0,bevelThickness:mt,bevelSize:mt*1.6,bevelSegments:4}),nt,h)};[1,-1].forEach(k=>{let at=H([[k*.3,-.5],[k*5.1,2.35],[k*5.35,2.7],[k*5.35,3.15],[k*1.6,2.05],[k*.3,2.2]],.05,be());at.rotation.x=Math.PI/2,at.position.y=-.34,at.rotation.y=k*.075;let nt=O(new en(new ps(xt(k*.5,-.36,-.42),xt(k*5.14,.02,2.36)),2,.035,8),Vn,h),mt=new si;mt.moveTo(0,0),mt.lineTo(.62,0),mt.lineTo(1.02,1.05),mt.lineTo(.72,1.05),mt.closePath();let Zt=O(new bi(mt,{depth:.035,bevelEnabled:!0,bevelThickness:.02,bevelSize:.03,bevelSegments:3}),oi,h);Zt.rotation.y=-Math.PI/2,Zt.position.set(k*5.36,.03,2.6),Zt.rotation.order="ZYX",Zt.rotation.z=-k*.22;let Ht=new ae;Ht.position.set(k*1.17,.36,2.35),h.add(Ht);let we=[[.3,-1.02],[.37,-1.08],[.42,-1],[.47,-.6],[.47,0],[.41,.6],[.3,1.06],[.27,1.06],[.27,.8]].map(sn=>new dt(sn[0],sn[1])),Ae=O(new sr(new ir(we).getPoints(50),48),be(),Ht);Ae.rotation.x=Math.PI/2;let Ce=O(new Nn(.375,.045,12,60),Vn,Ht);Ce.position.z=-1.05;let On=O(new Is(.33,40),Ji,Ht);On.position.z=-.8,On.rotation.y=Math.PI;let ce=new ae;ce.position.z=-.84,Ht.add(ce);{let sn=new za(new gn(.05,.29,.012),g("#8f9bb0",.3),14),ve=new dn;for(let fi=0;fi<14;fi++){let yr=fi/14*6.283;ve.position.set(Math.sin(yr)*.17,Math.cos(yr)*.17,0),ve.rotation.set(0,.5,-yr,"ZYX"),ve.updateMatrix(),sn.setMatrixAt(fi,ve.matrix)}sn.frustumCulled=!1,ce.add(sn)}let Le=O(new Wa(.09,.2,20),Vn,Ht);Le.rotation.x=-Math.PI/2,Le.position.z=-.92;let $e=O(new gn(.55,.1,1.1),be(),Ht);$e.position.x=-k*.5;let je=O(new Is(.27,36),new Fe({color:"#8fc4ff",transparent:!0,blending:tn,depthWrite:!1,side:cn}),Ht);je.position.z=1;let ln=lt("#6fb4ff",1.9,Ht);ln.position.z=1.15,ln.material.depthTest=!0,(h.userData.hot||=[]).push([je,ln]),(h.userData.fans||=[]).push(ce)});let N=new si;N.moveTo(2.5,.5),N.lineTo(4.25,2.55),N.lineTo(5.15,2.55),N.lineTo(4.85,.55),N.closePath();let V=O(new bi(N,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:4}),oi,h);V.rotation.y=-Math.PI/2,V.position.x=.03,[1,-1].forEach(k=>{let at=H([[0,4.15],[k*1.9,4.95],[k*1.95,5.35],[0,5.2]],.03,be(),.025);at.rotation.x=Math.PI/2,at.position.y=2.6});let J=new ae;h.add(J),[[0,-3,.17],[.95,1,.23],[-.95,1,.23]].forEach(([k,at,nt])=>{O(new Tn(.045,.045,1,12),g("#c3cbd8",.25),J).position.set(k,-.95,at),[-.09,.09].forEach(Zt=>{let Ht=O(new Nn(nt-.06,.07,12,28),Ji,J);Ht.rotation.y=Math.PI/2,Ht.position.set(k+Zt,-1.42+nt*.85,at)})}),h.userData.gear=J;let P=[["#ff5a4a",-5.4,.1,2.8],["#4dffa8",5.4,.1,2.8],["#ffffff",0,2.75,5.2],["#ff5a4a",0,.82,.2]].map(([k,at,nt,mt])=>{let Zt=lt(k,.9,h);return Zt.position.set(at,nt,mt),Zt.material.depthTest=!0,Zt});h.userData.nav=P;let X=lt("#fff3dc",1.6,h);return X.position.set(0,-.75,-3.3),X.material.depthTest=!0,h.userData.lamp=X,h},Ns=h=>Ct(1024,2048,(_,E,R)=>{_.fillStyle=h?"#000":Ee,_.fillRect(0,0,E,R),h||(_.fillStyle=on,_.fillRect(E*.8,0,E*.2,R),_.fillRect(0,0,E*.035,R),_.fillStyle=fn,_.fillRect(E*.785,0,E*.012,R),_.fillRect(E*.36,0,E*.007,R),_.fillStyle="#c4cedb",_.fillRect(E*.56,0,E*.003,R),_.save(),_.strokeStyle="#0a5cc0",_.lineWidth=16,[0,1].forEach(U=>{_.beginPath();for(let H=0;H<=60;H++){let N=.42+H/60*.32,V=.25+U*.5+Math.sin(H/60*5.4)*.035;H?_.lineTo(N*E,V*R):_.moveTo(N*E,V*R)}_.stroke()}),_.restore()),[.25,.75,.1,.9].forEach((U,H)=>{let N=E*.285,V=H<2?1:.8;_.fillStyle=h?H<2?"#ffd9a6":"#7fb8ff":"#0c1424",_.beginPath(),_.ellipse(N,U*R,22*V,74*V,0,0,7),_.fill(),h||(_.strokeStyle=fn,_.lineWidth=7,_.stroke())})}),so=T(128,512,(h,_,E)=>{for(let R=0;R<E;R++){let U=R/E,H=_*(.1+.34*Math.pow(U,.6)),N=Math.pow(1-U,1.5),V=h.createLinearGradient(_/2-H,0,_/2+H,0),J=(X,k,at)=>X.map((nt,mt)=>Math.round(nt+(k[mt]-nt)*at)).join(","),P=U<.3?J([255,246,230],[255,208,145],U/.3):J([255,208,145],[226,120,78],(U-.3)/.7);V.addColorStop(0,`rgba(${P},0)`),V.addColorStop(.5,`rgba(${P},${N.toFixed(3)})`),V.addColorStop(1,`rgba(${P},0)`),h.fillStyle=V,h.fillRect(_/2-H,R,H*2,1.2)}}),cr=()=>{let h=new ae,_=13,R=O(oe(100,72,H=>{let N=1.12*Math.pow(Math.sin(Pe(H/.36)*Math.PI/2),.66)+.004;return{rx:N,ry:N,y:0,z:-(H-1)*_}}),be({color:"#ffffff",map:Ns(!1),emissive:"#ffffff",emissiveMap:Ns(!0),emissiveIntensity:1.1}),h);R.rotation.x=-Math.PI/2,R.position.y=1.5,h.userData.body=R.material,[0,1,2,3].forEach(H=>{let N=new si;N.moveTo(1,5.4),N.quadraticCurveTo(1.5,3.6,2.5,2.4),N.lineTo(2.55,.5),N.lineTo(2.3,.5),N.quadraticCurveTo(1.8,1.6,1,1.7),N.closePath();let V=O(new bi(N,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:4}),oi,h);V.rotation.y=H*Math.PI/2+Math.PI/4,O(new Tn(.13,.2,.22,20),Vn,h).position.set(Math.cos(-(H*Math.PI/2+Math.PI/4))*2.42,.42,Math.sin(-(H*Math.PI/2+Math.PI/4))*2.42)}),[[0,0,1],[.55,0,.62],[-.55,0,.62],[0,.55,.62],[0,-.55,.62]].forEach(([H,N,V])=>{O(new sr([[.16,.75],[.2,.5],[.34,.16],[.44,0]].map(X=>new dt(X[0]*V*1.15,X[1])),36),new un({color:"#9a7355",metalness:1,roughness:.3,side:cn}),h).position.set(H,.72,N);let P=lt("#ffb066",1.6*V,h);P.position.set(H,.72,N),P.material.depthTest=!0,(h.userData.hot||=[]).push(P)});let U=new Ni(new Si({map:so,color:"#ffffff",blending:tn,transparent:!0,depthWrite:!1}));return U.center.set(.5,1),U.scale.set(3.4,0,1),U.position.y=1.2,U.material.rotation=0,h.add(U),h.userData.plume=U,h},ro=()=>{let h=new ae,_=[],E=(P,X,k)=>_.push([P,X,k]),R=17,U=1.05;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([P,X],k,at)=>{E(xt(P*U,0,X*U),xt(P*U,R,X*U),.075);let nt=at[(k+1)%4];for(let mt=0;mt<9;mt++){let Zt=mt*R/9,Ht=(mt+1)*R/9;E(xt(P*U,Ht,X*U),xt(nt[0]*U,Ht,nt[1]*U),.045),E(xt((mt%2?nt[0]:P)*U,Zt,(mt%2?nt[1]:X)*U),xt((mt%2?P:nt[0])*U,Ht,(mt%2?X:nt[1])*U),.035)}}),[9.6,13.1].forEach(P=>{E(xt(-1,P,.3),xt(-3.1,P,.3),.06),E(xt(-1,P,-.3),xt(-3.1,P,-.3),.06),E(xt(-1,P+.6,0),xt(-3.1,P+.1,0),.05)});let H=new za(new Tn(1,1,1,6),new Kn({color:"#51607a",metalness:.7,roughness:.45}),_.length),N=new dn,V=xt(0,1,0);_.forEach(([P,X,k],at)=>{let nt=X.clone().sub(P),mt=nt.length();N.position.copy(P).addScaledVector(nt,.5),N.quaternion.setFromUnitVectors(V,nt.normalize()),N.scale.set(k,mt,k),N.updateMatrix(),H.setMatrixAt(at,N.matrix)}),H.frustumCulled=!1,h.add(H);let J=O(new Tn(.03,.05,2.6,8),Ji,h);return J.position.y=R+1.3,h.userData.red=[lt("#ff5040",1.5,h)],h.userData.red[0].position.y=R+2.6,h.userData.red[0].material.depthTest=!0,[4,8,12,16].forEach((P,X)=>{let k=lt("#ffe2b8",.8,h);k.position.set(-1.05,P,1.05),k.material.depthTest=!0}),h},ca=[];for(let h=0;h<16;h++){let _=new Ni(new Si({map:pt,color:h%3?"#8d9dbb":"#d9a27c",transparent:!0,depthWrite:!1,opacity:0}));s.add(_),_.visible=!1,ca.push(_)}let He=io(),pn=cr(),Ki=ro(),S=new ae,G=new ae;s.add(S,G),G.add(He);let K=xt(-4.7,1.42,578),Y=xt(33,0,468);pn.scale.setScalar(1.12),pn.position.copy(Y),pn.position.y=.5,s.add(pn),Ki.position.set(Y.x+5,0,Y.z-.4),S.add(Ki);let $=O(new Tn(10.4,11,.9,72),new Kn({color:"#1a2438",roughness:.55,metalness:.3}),S);$.position.set(Y.x,.45,Y.z);let wt=O(new Nn(10.4,.12,8,120),B("#ffc27f"),S);wt.rotation.x=Math.PI/2,wt.position.set(Y.x,.95,Y.z);let Ot=new ae;s.add(Ot),Ot.scale.y=-1;let Xt=He.clone(!0),qt=pn.clone(!0),le=Ki.clone(!0);Ot.add(Xt),se.material.depthWrite=!1;let ie=O(new Cn(300,230),new De({transparent:!0,depthWrite:!1,uniforms:{...$t,on:{value:1},l1:{value:0},l2:{value:0},l3:{value:0}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Vt}varying vec3 w;uniform float on,l1,l2,l3;void main(){vec2 q=w.xz;float n=fb(q*.35),n2=fb(q*2.2);vec2 a=(q-vec2(${K.x.toFixed(1)},${K.z.toFixed(1)}))/vec2(9.,7.),b=(q-vec2(${Y.x.toFixed(1)},${Y.z.toFixed(1)}))/vec2(24.,16.);float g1=exp(-dot(a,a)*1.5)*l1,g2=exp(-dot(b,b)*1.5)*l2;vec3 c=vec3(.014,.028,.066)*(.7+.6*n)+vec3(.22,.27,.36)*g1*(.55+.5*n2)+vec3(.33,.25,.19)*g2*(.55+.5*n2);vec2 t=abs(fract(q/vec2(9.,9.))-.5);float jn=smoothstep(.496,.5,max(t.x,t.y));c*=1.-.3*jn;vec2 h=(q-vec2(-2.6,583.))/vec2(3.4,2.6);c+=vec3(.52,.30,.13)*exp(-dot(h,h)*1.4)*l3*(.6+.4*n2);float al=mix(.975,.86,smoothstep(.46,.66,n))*on;float ed=smoothstep(105.,60.,length((q-vec2(4.,560.))*vec2(.7,1.)));gl_FragColor=vec4(pow(c,vec3(1.35)),al*ed);}`}),S);ie.rotation.x=-Math.PI/2,ie.position.set(4,.015,560),ie.renderOrder=-4;let ee=new sa("#dfeaff",0,60,.5,.8,0),Re=new sa("#ffdcb0",0,400,.42,.8,0),We=new sa("#8fbcff",0,80,.7,.9,0);ee.position.set(-6,13,594),ee.target.position.copy(K),Re.position.set(Y.x-46,34,Y.z+62),Re.target.position.set(Y.x,16,Y.z),We.position.set(10,12,556),We.target.position.copy(K),[ee,Re,We].forEach(h=>s.add(h,h.target));let Xe=(h,_,E,R,U,H,N,V)=>{let J=xt(h,_,E),P=xt(R,U,H),X=P.clone().sub(J),k=X.length(),at=O(new Tn(.12,V,k,40,1,!0),new De({transparent:!0,depthWrite:!1,side:cn,blending:tn,uniforms:{c:{value:ai(N)},o:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float f;uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c*o*pow(clamp(f,0.,1.),1.8)*pow(clamp(u.y,0.,1.),1.6),1.);}"}),S);return at.position.copy(J).addScaledVector(X,.5),at.quaternion.setFromUnitVectors(xt(0,-1,0),X.normalize()),at},Gn=[Xe(-17,15,556,K.x-1,0,K.z,"#9fc4ff",4.2),Xe(Y.x-7,.2,Y.z-5,Y.x+5,34,Y.z-14,"#ffd2a0",3.4),Xe(Y.x+8,.2,Y.z-5,Y.x-5,34,Y.z-14,"#a9ccff",3.4),Xe(K.x-12,.2,K.z-14,K.x-2,34,K.z-30,"#8fbcff",3.6)],Ie=[];for(let h=0;h<14;h++){let _=new Ni(new Si({map:pt,color:"#b9c9e2",transparent:!0,depthWrite:!1,opacity:0}));S.add(_),Ie.push({s:_,u:h/14,a:h*2.4})}let Yt=xt(13.8,0,540),Mn=2.5,Ue=(h,_,E=1)=>{let R=no(h);return xt(Math.sin(_)*R.rx*E,R.y+Math.cos(_)*R.ry*E,R.z)},_n=new ae;He.add(_n);let gs=new Fe({color:"#ffd9a0"}),Pn=g("#d9e1ea",.25),ha=new Kn({color:"#2a3752",roughness:.7,metalness:.2});{let h=[],_=[],E=[];for(let V=0;V<=12;V++)for(let J=0;J<=16;J++){let P=Ue(.158+.058*V/12,(244+56*J/16)*Math.PI/180,1.012);h.push(P.x,P.y,P.z),_.push(V/12,J/16)}for(let V=0;V<12;V++)for(let J=0;J<16;J++){let P=V*17+J,X=P+16+1;E.push(P,X,P+1,P+1,X,X+1)}let H=new ze;H.setAttribute("position",new Qt(h,3)),H.setAttribute("uv",new Qt(_,2)),H.setIndex(E);let N=Ct(256,512,(V,J,P)=>{let X=V.createLinearGradient(0,0,J,P);X.addColorStop(0,"#ffe9c6"),X.addColorStop(.55,"#ffc887"),X.addColorStop(1,"#c9824a"),V.fillStyle=X,V.fillRect(0,0,J,P),V.fillStyle="rgba(120,64,26,.55)",V.fillRect(J*.62,P*.12,J*.3,P*.88),V.fillStyle="rgba(255,246,226,.9)",V.fillRect(J*.1,P*.07,J*.8,P*.035),V.strokeStyle="#8a5a34",V.lineWidth=12,V.strokeRect(4,4,J-8,P-8)});_n.add(new an(H,new Fe({map:N,side:cn})))}let ke=-2.62,li=xt(-.62,-.42,ke),_s=xt(-2.02,-1.4,ke);{for(let h=0;h<6;h++){let _=(h+.3)/6,E=O(new gn(.3,.045,.56),ha,_n);E.position.lerpVectors(li,_s,_),O(new gn(.012,.014,.52),gs,_n).position.copy(E.position).add(xt(-.152,.012,0))}[-1,1].forEach(h=>{let _=xt(0,0,h*.31),E=O(new en(new ps(li.clone().add(_).add(xt(0,-.05,0)),_s.clone().add(_).add(xt(0,-0,0))),2,.03,8),Pn,_n),R=xt(0,.62,0),U=new Un([li.clone().add(_).add(xt(-.08,.1,0)),li.clone().add(_).add(xt(-.1,.66,0)),_s.clone().add(_).add(xt(.12,.7,0)),_s.clone().add(_).add(xt(-.05,.02,0))],!1,"catmullrom",.08);O(new en(U,40,.017,8),Pn,_n)})}let Fn=lt("#ffc27f",3.4,_n);Fn.position.set(-.95,.05,ke),Fn.material.depthTest=!0;let vs=new ra("#ffc48a",0,11,1.2);He.add(vs),vs.position.set(-2.3,.3,ke),He.userData.stair=_n;let hr=new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{...$t,on:{value:1},go:{value:0},sw:{value:9}},vertexShader:"attribute vec4 a;attribute vec3 col;varying vec3 c;uniform float t,px,on,go,sw;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.x*2.*px/-m.z,2.4,30.);float run=pow(fract(a.y*1.6-t*(.25+go*.55)),8.);c=col*on*smoothstep(a.y,a.y+.05,sw)*(a.z+run*(.35+go*1.6));}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.34,.08,r)*1.5+pow(max(0.,1.-r),2.6)*.5),1.);}"}),ur=(h,_,E,R=1,U=.035)=>{let H=new Un(h.map(k=>xt(k[0],U,k[1])),!1,"catmullrom",.5),N=[],V=[],J=80;for(let k=0;k<=J;k++){let at=H.getPointAt(k/J),nt=H.getTangentAt(k/J),mt=-nt.z*_/2,Zt=nt.x*_/2;if(N.push(at.x+mt,U,at.z+Zt,at.x-mt,U,at.z-Zt),k<J){let Ht=k*2;V.push(Ht,Ht+1,Ht+2,Ht+1,Ht+3,Ht+2)}}let P=new ze;P.setAttribute("position",new Qt(N,3)),P.setIndex(V);let X=O(P,new Fe({color:E,transparent:!0,opacity:R,depthWrite:!1,side:cn}),S);return X.renderOrder=-3,H};ur([[2.2,604],[2.2,594],[2.2,578],[1.7,556],[1.6,470]],.16,"#c99a3a",.55),ur([[2.2,586],[1,576],[-3.4,571.5]],.13,"#c99a3a",.4);let nc=ur([[7.4,593],[12,576],[22,548],[27,520],[Y.x-1,Y.z+12]],3.4,"#1a2944",.75,.025);{let h=[],_=[],E=[];for(let H=0;H<44;H++){let N=nc.getPointAt(H/43),V=nc.getTangentAt(H/43);[-1,1].forEach(J=>{h.push(N.x-V.z*J*1.9,.12,N.z+V.x*J*1.9),_.push(.17,H/43*.8,.55,1);let P=ai("#ffcf96");E.push(P.r,P.g,P.b)})}let R=new ze;R.setAttribute("position",new Qt(h,3)),R.setAttribute("a",new Qt(_,4)),R.setAttribute("col",new Qt(E,3));let U=new nr(R,hr);U.frustumCulled=!1,S.add(U)}let Hu=new Kn({color:"#e0672c",roughness:.6}),ku=new Kn({color:"#e8edf3",roughness:.6});[[-.4,575.2],[.9,572.6],[-8.9,583.6],[-10.6,580.8]].forEach(([h,_])=>{let E=new ae;E.position.set(h,0,_),S.add(E),O(new Wa(.13,.56,20),Hu,E).position.y=.3,O(new Tn(.062,.087,.12,20),ku,E).position.y=.34,O(new gn(.36,.04,.36),Hu,E).position.y=.02});let ci=new ae;ci.position.set(15.5,0,571),ci.rotation.y=-.75,ci.scale.setScalar(.8),S.add(ci);{let h=new Kn({color:"#2b5ea8",roughness:.45,metalness:.2}),_=O(new kl(.95,3.3,8,28),ku,ci);_.rotation.x=Math.PI/2,_.position.set(0,1.75,.9),O(new $i(2.1,1.7,1.7,4,.18),h,ci).position.set(0,1.45,-2.4),O(new gn(1.95,.25,6.2),Ji,ci).position.set(0,.62,0),O(new gn(1.8,.62,.04),new Fe({color:"#22436f"}),ci).position.set(0,1.75,-3.26),[[-1,-2.3],[1,-2.3],[-1,1.2],[1,1.2],[-1,2.3],[1,2.3]].forEach(([E,R])=>{let U=O(new Tn(.46,.46,.3,24),Ji,ci);U.rotation.z=Math.PI/2,U.position.set(E*.95,.46,R)}),[-.7,.7].forEach(E=>{let R=lt("#ff4a3a",.55,ci);R.position.set(E,.95,3),R.material.depthTest=!0})}let ic=lt("#ffae4a",1.2,ci);ic.position.set(0,2.5,-2.4),ic.material.depthTest=!0;let hp=Ct(1024,128,(h,_,E)=>{h.fillStyle="#0a1730",h.fillRect(0,0,_,E);let R=la(12);for(let U=0;U<74;U++)for(let H=0;H<3;H++)R()<.32||(h.fillStyle=R()<.7?`rgba(255,206,142,${.35+R()*.6})`:`rgba(160,205,255,${.3+R()*.4})`,h.fillRect(12+U*13.6,20+H*34,9,20))}),Vu=O(new Cn(78,7),new Fe({map:hp}),S);Vu.position.set(-62,3.5,478),Vu.rotation.y=.3;let Fs=new ae;Fs.position.set(-22,0,470),S.add(Fs);let ao=new Kn({color:"#33435f",roughness:.8});O(new Tn(1.5,2.1,19,24),ao,Fs).position.y=9.5,O(new Tn(4.1,2.9,1.4,12),ao,Fs).position.y=19.4,O(new Tn(4.3,3.8,2.5,12),new Fe({color:"#7fa9d6"}),Fs).position.y=21.3,O(new Tn(3.2,4.5,.7,12),ao,Fs).position.y=22.9;let sc=lt("#ff5040",3.2,Fs);sc.position.y=26,sc.material.depthTest=!0,[[-31,566],[-30,520],[16,512]].forEach(([h,_],E)=>{O(new Tn(.09,.16,13,10),ao,S).position.set(h,6.5,_);let U=lt("#e6f0ff",E?5:6,S);U.position.set(h,13,_),U.material.depthTest=!0,U.material.opacity=.85});let ua=lt("#ffb97a",60,S);ua.position.set(Y.x,14,Y.z-8),ua.material.depthTest=!0;let Os=new ae;s.add(Os);let fa=new Kn({color:"#141f36",roughness:.85,metalness:.2}),oo=607;[[-15.5,5.5,621,.5,12,28],[20.5,5.5,621,.5,12,28],[2.5,11.3,621,37,.5,28],[2.5,10.7,oo,37,1.6,.7]].forEach(h=>{O(new gn(h[3],h[4],h[5]),fa,Os).position.set(h[0],h[1],h[2])});for(let h=0;h<5;h++)O(new gn(36,.35,.3),fa,Os).position.set(2.5,10.7,609+h*4);let Gu=[-1,1].map(h=>{let _=new ae;Os.add(_),_.position.set(2.5,0,oo),O(new gn(18,10,.24),fa,_).position.set(h*9,5,0);for(let E=0;E<12;E++)O(new gn(.12,10,.16),fa,_).position.set(h*(.12+E*1.6),5,.18);return[2.6,7.4].forEach(E=>{O(new gn(18,.2,.18),fa,_).position.set(h*9,E,.18)}),_}),up=T(64,256,(h,_,E)=>{let R=h.createLinearGradient(0,0,_,0);R.addColorStop(0,"rgba(255,255,255,0)"),R.addColorStop(.5,"rgba(255,255,255,1)"),R.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=R,h.fillRect(0,0,_,E)}),rc=O(new Cn(1,10),new Fe({map:up,color:"#bcdcff",transparent:!0,blending:tn,depthWrite:!1}),Os);rc.position.set(2.5,5,oo+.32);let lo=O(new Cn(1,12),new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{o:{value:0},g:{value:0}},vertexShader:"varying vec2 u;uniform float g;void main(){u=uv;vec3 p=position;p.x*=g*(1.+(1.-uv.y)*1.5)+.25*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;uniform float o;void main(){float e=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);gl_FragColor=vec4(vec3(.16,.26,.42)*o*e*pow(u.y,1.7),1.);}"}),Os);lo.rotation.x=-Math.PI/2,lo.position.set(2.5,.05,oo+6);let Wu=h=>Ct(1024,560,(_,E,R)=>{let U=h==="jet";_.fillStyle="#081d42",_.fillRect(0,0,E,R),_.fillStyle=U?"#ffb35c":"#8cc6ff",_.fillRect(0,0,22,R),_.save(),_.translate(E-150,150),_.strokeStyle=U?"#ffb35c":"#8cc6ff",_.fillStyle=_.strokeStyle,_.lineWidth=15,_.lineCap=_.lineJoin="round",U?(_.rotate(-.5),_.beginPath(),_.moveTo(-84,0),_.lineTo(84,0),_.moveTo(20,0),_.lineTo(-32,-72),_.moveTo(20,0),_.lineTo(-32,72),_.moveTo(-68,0),_.lineTo(-92,-32),_.moveTo(-68,0),_.lineTo(-92,32),_.stroke()):(_.beginPath(),_.moveTo(0,-92),_.quadraticCurveTo(46,-30,34,46),_.lineTo(-34,46),_.quadraticCurveTo(-46,-30,0,-92),_.closePath(),_.stroke(),_.beginPath(),_.moveTo(-34,16),_.lineTo(-66,62),_.moveTo(34,16),_.lineTo(66,62),_.moveTo(0,74),_.lineTo(0,100),_.stroke()),_.restore(),_.textAlign="left",_.fillStyle="#ffffff",_.font=`500 168px ${D}`,_.fillText(U?"Take off":"Lift off",74,230),_.fillStyle="#d5e5fa",_.font=`500 62px ${q}`,(U?["See a payment happen,","step by step"]:["Go straight","to the top"]).forEach((H,N)=>_.fillText(H,78,372+N*80))}),fr={};[["jet",-.35,591.8,.2],["rocket",5.5,592,-.3]].forEach(([h,_,E,R])=>{let U=new ae;U.position.set(_,0,E),U.rotation.y=R,S.add(U);let H=O(new $i(1.86,1.05,.12,4,.04),Ji,U);H.position.y=.72;let N=document.createElement("canvas"),V=Wu(h),J=O(new Cn(1.78,.973),new Fe({map:V}),U);J.position.set(0,.72,.066),[-.7,.7].forEach(X=>{O(new Tn(.03,.03,.3,10),Pn,U).position.set(X,.12,0)});let P=lt(h==="jet"?"#ffb35c":"#8cc6ff",2.7,U);P.position.set(0,.7,-.2),P.material.depthTest=!0,fr[h]={g:U,f:J,gl:P,id:h,t:V}});let fp=()=>Object.values(fr).forEach(h=>{let _=Wu(h.id);h.f.material.map.dispose(),h.f.material.map=_,h.f.material.needsUpdate=!0}),co=new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{...$t,on:{value:1},go:{value:0},sw:{value:9}},vertexShader:"attribute vec4 a;attribute vec3 col;varying vec3 c;uniform float t,px,on,go,sw;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.x*1.5*px/-m.z,2.2,64.);float run=pow(fract(a.y*1.2-t*(.42+go*1.2)),10.);float lit=smoothstep(a.y,a.y+.03,sw);float pop=exp(-pow((sw-a.y-.03)*9.,2.));c=col*on*lit*(a.z+run*a.w*(1.6+go*2.)+pop*2.5);}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.34,.08,r)*1.5+pow(max(0.,1.-r),2.6)*.55),1.);}"});{let h=[],_=[],E=[],R=(N,V,J,P,X,k)=>{h.push(N,.06,V),_.push(J,(560-V)/150,X*1.5,k);let at=ai(P);E.push(at.r,at.g,at.b)};for(let N=0;N<60;N++){let V=552-N*4.6;[-1,1].forEach(J=>R(ct+J*9,V,.5,N>50?"#ff9a5c":"#ffe2b8",.9,.5)),N%1===0&&R(ct,V-2,.36,"#e8f3ff",.35,2.4)}for(let N=0;N<17;N++)R(ct-9+N*18/16,551.5,.42,"#59f0b4",.85,0);for(let N=0;N<34;N++)[-1,1].forEach(V=>R(ct+V*13.5,551-N*7,.3,"#4f8dff",.8,0));let U=new ze;U.setAttribute("position",new Qt(h,3)),U.setAttribute("a",new Qt(_,4)),U.setAttribute("col",new Qt(E,3));let H=new nr(U,co);H.frustumCulled=!1,bt.add(H)}let ac=O(new Cn(19,300),new De({transparent:!0,depthWrite:!1,uniforms:{on:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float on;void main(){float e=smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x);float g=exp(-pow((u.x-.5)*3.2,2.))*.5+exp(-pow(u.x*9.,2.))+exp(-pow((1.-u.x)*9.,2.));vec3 c=vec3(.010,.022,.055)+vec3(.05,.045,.05)*g*.5;gl_FragColor=vec4(c,e*.86*on*smoothstep(1.,.75,u.y));}"}),bt);ac.rotation.x=-Math.PI/2,ac.position.set(ct,.03,402);let dp=[3.2,4.5,6.2].map((h,_)=>{let E=O(new Nn(h,[.05,.03,.02][_],6,140),new Fe({color:["#dff0ff","#7fc0ff","#4f8dff"][_],transparent:!0,blending:tn,depthWrite:!1}),bt);return E.rotation.x=Math.PI/2,E}),pp=lt("#5fa8ff",11,bt),mp=new Cn(1,1),dr=new ae;s.add(dr);{let h=la(9);for(let _=0;_<130;_++){let E=h()*6.283,R=2.5+h()*14,U=new an(mp,new Fe({map:te,color:h()<.25?"#ffd2a0":"#a9d4ff",blending:tn,transparent:!0,depthWrite:!1,side:cn}));U.position.set(Math.cos(E)*R,0,Math.sin(E)*R),U.rotation.y=-E+Math.PI/2,U.scale.set(.05+h()*.05,12+h()*20,1),U.userData={u:h(),v:.7+h()},dr.add(U)}}let Xu=[0,1,2].map(h=>T(512,320,(_,E,R)=>{let U=la(31+h*7);for(let H=0;H<46;H++){let N=U()*6.283,V=Math.sqrt(U()),J=E/2+Math.cos(N)*V*E*.33,P=R*.56+Math.sin(N)*V*R*.2-(1-V)*R*.1,X=34+U()*62*(1.15-V),k=_.createRadialGradient(J,P,0,J,P,X),at=Pe((R*.62-P)/(R*.3)),nt=Math.round(Jt(96,255,at)),mt=Math.round(Jt(120,206,at)),Zt=Math.round(Jt(166,176,at));k.addColorStop(0,`rgba(${nt},${mt},${Zt},.36)`),k.addColorStop(1,`rgba(${nt},${mt},${Zt},0)`),_.fillStyle=k,_.fillRect(0,0,E,R)}})),qu=[],Oi=la(5),oc=(h,_,E,R,U,H)=>{let N=new Ni(new Si({map:Xu[Math.floor(Oi()*3)],transparent:!0,depthWrite:!1,opacity:0}));N.position.set(h,_,E),N.scale.set(R,R*.56,1),N.renderOrder=5,s.add(N),qu.push({m:N,o:U,kind:H,x:h,d:.4+Oi()})};for(let h=0;h<64;h++)oc((Oi()-.5)*230,44+Oi()*9,60+Oi()*230,34+Oi()*40,.8,"sea");for(let h=0;h<26;h++)oc((Oi()-.5)*240,40+Oi()*8,-160+Oi()*220,50+Oi()*50,.85,"sea");[[-62,38,62,46],[66,36,56,44],[-84,26,6,40],[90,24,-8,42],[-30,52,84,26],[44,54,88,24]].forEach(h=>oc(h[0],h[1],h[2],h[3],.5,"wisp")),s.add(C);let ji=[10,15,22,30,38.5,61,67,71].map((h,_)=>xt(0,h,[430,390,350,310,270,204,170,140][_])),Kt=[5.4,8.4,11.4,14.4,17.4,21.6,24.8,27.8],Bs=32.8,gp=xt(0,6.4,478),xx=2.2;j.risk.scan.visible=!1,j.risk.tick.color.set("#ffffff"),j.note.far=.9,j.net.burst.forEach(h=>{h.visible=!1});let _p={rec:.92,id:.9,risk:.98,plan:.95,prep:.92,net:.5,note:1.02,pay:1},vp=[0,1,2,3,4,5,6,7].map(h=>{let _=new ae;return s.add(_),_.position.copy(ji[h]),O(new Nn(7.4,.028,8,200),new Fe({color:h>4?"#ffd0a0":"#8fc8ff",transparent:!0,blending:tn,depthWrite:!1}),_)}),yp=new Un([gp,...ji.map(h=>xt(-.6,h.y+.3,h.z+12))],!1,"catmullrom",.5),lc=new Un([xt(.9,6.4,472.6),xt(.6,7,455),...ji.map((h,_)=>xt(.2,h.y-.4,h.z)),xt(0,60,90),xt(-30,20,30),xt(w[0].x,1,w[0].z)],!1,"catmullrom",.5),Yu=O(new en(lc,500,.1,8),new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{...$t,h:{value:0}},vertexShader:"varying float u;uniform float px;void main(){u=uv.x;vec3 p=position-normal*.1;float d=length((modelViewMatrix*vec4(p,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+normal*max(.03,d*2./px),1.);}",fragmentShader:"varying float u;uniform float h;void main(){float a=step(u,h)*pow(smoothstep(h-.13,h,u),2.2);gl_FragColor=vec4(mix(vec3(.25,.55,1.),vec3(1.),a)*a*1.5,1.);}"}),s);Yu.frustumCulled=!1;let ho=new ae;s.add(ho),lt("#8cc4ff",5.5,ho),lt("#ffffff",1.5,ho);let xp=(()=>{let h=lc.getLengths(600),_=h[600];return E=>{let R=0,U=1e9;for(let H=0;H<=600;H++){lc.getPointAt(H/600,rt);let N=rt.distanceToSquared(xt(.2,ji[E].y-.4,ji[E].z));N<U&&(U=N,R=H/600)}return R}})(),Mx=ji.map((h,_)=>xp(_)),Mp=1200,cc=T(Mp,756,(h,_,E)=>{let R=h.createLinearGradient(0,0,_,E);R.addColorStop(0,"#1466d0"),R.addColorStop(.6,"#0b479f"),R.addColorStop(1,"#0a2f6e"),h.fillStyle=R,h.fillRect(0,0,_,E),h.strokeStyle="rgba(190,222,255,.35)",h.lineWidth=5,h.setLineDash([2,22]),h.lineCap="round",h.beginPath(),h.moveTo(90,520),h.bezierCurveTo(360,160,700,120,1110,250),h.stroke(),h.setLineDash([]),h.fillStyle="#ffd9ae",h.beginPath(),h.arc(1110,250,15,0,7),h.fill(),h.fillStyle="#ffffff",h.font=`500 58px ${D}`,h.fillText("Platform Studio",84,128),h.fillStyle="#e2b68c",h.beginPath(),h.roundRect(86,216,150,112,18),h.fill(),h.strokeStyle="rgba(80,42,14,.5)",h.lineWidth=4,[[86,272,236,272],[136,216,136,328],[186,216,186,328]].forEach(N=>{h.beginPath(),h.moveTo(N[0],N[1]),h.lineTo(N[2],N[3]),h.stroke()});let U=String(t.name||"Your name");h.fillStyle="#ffffff";let H=92;for(h.font=`400 ${H}px ${D}`;h.measureText(U).width>700&&H>44;)H-=4,h.font=`400 ${H}px ${D}`;h.fillText(U,84,620),h.fillStyle="#cfe3fb",h.font=`500 40px ${q}`,h.fillText(t.item||"Coffee",84,684),h.textAlign="right",h.fillStyle="#ffffff",h.font=`500 72px ${q}`,h.fillText(t.amount||"$4.50",_-84,676),h.textAlign="left"}),Bi=new ae;s.add(Bi);{let h=new un({map:cc,roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.45,emissive:"#ffffff",emissiveMap:cc,emissiveIntensity:.32});O(zu(2.9,1.827,.16,.06),g("#c98d62",.2),Bi);let _=O(new Za(eo(2.86,1.79,.15),12),h,Bi),E=_.geometry.attributes.uv,R=_.geometry.attributes.position;for(let U=0;U<E.count;U++)E.setXY(U,R.getX(U)/2.86+.5,R.getY(U)/1.79+.5);_.position.z=.125}let jn=new ae;s.add(jn),lt("#ffb870",1,jn),lt("#ffffff",1,jn),jn.visible=!1;let Sp=[[-7.5,3.4],[8.2,-1.6],[-9,-2.4],[6.6,4.2],[-6.2,.4],[9.4,1.4],[-10.5,2],[7.2,-3.4],[-8,-4]].map(([h,_],E)=>{let R=new Ni(new Si({map:Xu[E%3],transparent:!0,depthWrite:!1,opacity:0}));return R.scale.set(11+E%3*3,2.6+E%2*1.1,1),R.renderOrder=6,R.visible=!1,R.userData={x:h,y:_,d:E*.37%1},s.add(R),R}),zs=new Ql(n,new Dn(4,4,{type:_i,samples:4}));zs.addPass(new tc(s,r));let Zu=new oa(new dt(4,4),.42,.75,.72);zs.addPass(Zu),zs.addPass(new ec);let Be=0,qe=0,pr=Math.min(devicePixelRatio||1,t.maxRatio||1.6),Wn=null,$u=()=>{n.setPixelRatio(pr),zs.setPixelRatio(pr),n.setSize(Be,qe,!1),zs.setSize(Be,qe),r.aspect=Be/qe,$t.px.value=qe*pr;let h=Be/qe<.82;h!==Wn&&(Wn=Lt=h,ue(),Ri=!0),Pp()},Ep=()=>{let h=i.clientWidth,_=i.clientHeight;!h||!_||h===Be&&_===qe||(Be=h,qe=_,$u())},yi=new ae;s.add(yi);let uo=1.25,hc=new Kn({color:"#0a1530",roughness:.78,metalness:.1,envMapIntensity:.4}),bp=new Kn({color:"#0b1732",roughness:.86,metalness:.05,envMapIntensity:.25}),uc=new ra("#7fb8ff",0,4,1.4),fc=new ra("#ffc48a",0,4,1.4);yi.add(uc,fc);let Hs={jet:null,rocket:null,s:{}},Tp=T(768,384,(h,_,E)=>{h.fillStyle="#04102a",h.fillRect(0,0,_,E),h.strokeStyle="rgba(110,170,240,.16)",h.lineWidth=2;for(let U=1;U<8;U++)h.beginPath(),h.moveTo(U*96,0),h.lineTo(U*96,E),h.stroke();for(let U=1;U<4;U++)h.beginPath(),h.moveTo(0,U*96),h.lineTo(_,U*96),h.stroke();let R=U=>[70+U*90,300-Math.pow(U/7,.8)*210];h.strokeStyle="#6fb8ff",h.lineWidth=7,h.lineCap="round",h.beginPath(),h.moveTo(20,335);for(let U=0;U<8;U++)h.lineTo(...R(U));h.stroke();for(let U=0;U<8;U++)h.fillStyle=U?"#cfe6ff":"#ffb870",h.beginPath(),h.arc(...R(U),U?11:17,0,7),h.fill()}),wp=T(768,384,(h,_,E)=>{h.fillStyle="#04102a",h.fillRect(0,0,_,E);let R=_*.3,U=E/2;h.lineCap="round",[130,96,62].forEach((H,N)=>{h.strokeStyle=["#2f68ad","#4f8dd8","#8cc6ff"][N],h.lineWidth=9,h.beginPath(),h.arc(R,U,H,-2.4+N*.5,1.6+N*.9),h.stroke()}),h.fillStyle="#ffb870",h.beginPath(),h.arc(R,U,16,0,7),h.fill();for(let H=0;H<5;H++)h.fillStyle="#17335f",h.beginPath(),h.roundRect(_*.56,70+H*54,270,22,11),h.fill(),h.fillStyle=H===2?"#ffb870":"#6fb8ff",h.beginPath(),h.roundRect(_*.56,70+H*54,[210,150,236,120,186][H],22,11),h.fill()}),Ap=T(512,512,(h,_)=>{h.fillStyle="#081a3c",h.fillRect(0,0,_,_),h.strokeStyle="#ffffff",h.lineWidth=20,h.lineCap="round",[60,108,156].forEach(E=>{h.beginPath(),h.arc(_*.3,_/2,E,-.72,.72),h.stroke()}),h.fillStyle="#ffffff",h.beginPath(),h.arc(_*.3,_/2,17,0,7),h.fill()}),Rp=T(512,512,(h,_)=>{h.fillStyle="#0c7a48",h.fillRect(0,0,_,_),h.strokeStyle="#ffffff",h.lineWidth=40,h.lineCap=h.lineJoin="round",h.beginPath(),h.moveTo(150,266),h.lineTo(228,342),h.lineTo(368,184),h.stroke()}),Cp=(h,_)=>{let E=new ae,R=uo*Math.tan(23*Math.PI/180),U=R*_,H=_<.82,N=h==="jet";yi.add(E);let V=-R*(H?.34:.4),J=R*(N?1.06:1),P=U*(N?1.09:H?1:.86),X=U*(N?H?.98:.95:P/U),k=R*(N?.24:.5),at=yn=>{let Ci=(J+V)/2,Vi=(J-V)/2,Gi=N?6:3.4;for(let I=0;I<=160;I++){let it=I/160*6.28318,At=Math.cos(it),jt=Math.sin(it),ye=Math.sign(jt)*Math.pow(Math.abs(jt),2/Gi),Ne=Jt(P,X,(ye+1)/2),Ye=Math.sign(At)*Math.pow(Math.abs(At),2/Gi)*Ne;I?yn.lineTo(Ye,Ci+ye*Vi):yn.moveTo(Ye,Ci+ye*Vi)}return yn},nt=new si,mt=U+1.2,Zt=R+1;nt.moveTo(-mt,-Zt),nt.lineTo(mt,-Zt),nt.lineTo(mt,Zt),nt.lineTo(-mt,Zt),nt.closePath(),nt.holes.push(at(new Ps));let Ht=O(new bi(nt,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.028,bevelSegments:6}),hc,E);Ht.position.z=-uo-.06;let we=at(new Ps).getSpacedPoints(200).map(yn=>xt(yn.x*.972,yn.y*.966,-uo-.02)),Ae=O(new en(new Un(we,!0),240,.0042,8,!0),new Fe({color:N?"#7fb8ff":"#ffb870"}),E);E.userData.rim=Ae.material;let Ce=new ae;Ce.position.set(0,V-.012,-uo+.06),Ce.rotation.x=-.5,E.add(Ce);let On=Math.max(U*2.6,1.4),ce=R*1.15;O(new $i(On,ce,.1,6,.04),bp,Ce).position.set(0,-ce/2,-.05),O(new gn(On,.004,.004),new Fe({color:"#24579c"}),Ce).position.set(0,-.03,.004);let je=Math.min(U*.58,.46),ln=je*.5,sn=U*.56;[[Tp,-sn],[wp,sn]].forEach(([yn,Ci])=>{let Vi=O(new $i(je+.03,ln+.03,.02,4,.012),hc,Ce);Vi.position.set(Ci,-ln/2-.075,.004);let Gi=O(new Cn(je,ln),new Fe({map:yn,color:"#9fb4d0"}),Ce);Gi.position.set(Ci,-ln/2-.075,.0155),H&&(Vi.visible=Gi.visible=!1)});let ve=H?.17:.16;O(new $i(ve+.05,ve+.05,.05,6,.03),hc,Ce).position.set(0,-ve/2-.07,0),O(new Cn(ve,ve),new Fe({map:Ap}),Ce).position.set(0,-ve/2-.07,.0265);let ki=O(new Cn(ve,ve),new Fe({map:Rp,transparent:!0,opacity:0}),Ce);ki.position.set(0,-ve/2-.07,.028);let To=eo(ve+.035,ve+.035,.03).getSpacedPoints(90).map(yn=>xt(yn.x,yn.y-ve/2-.07,.03)),Yn=O(new en(new Un(To,!0),180,.0042,8,!0),new Fe({color:"#8cc6ff",transparent:!0}),Ce),Bn=lt("#5fa8ff",.62,Ce);Bn.position.set(0,-ve/2-.07,.03);let Qn=H?14:34,di=[],wo=[],es=la(N?4:8);for(let yn=0;yn<Qn;yn++){let Ci=yn%2?1:-1,Vi=ve/2+.06,Gi=Ci*(Vi+.02+es()*Math.max(.02,sn-je/2-Vi-.05));di.push(H?Ci*(ve/2+.07+(yn>>1)*.024):Gi,H?-.09:-.085-es()*ln,.006);let I=ai(["#6fb8ff","#6fb8ff","#ffb870","#59f0b4"][Math.floor(es()*4)]);wo.push(I.r,I.g,I.b)}let xr=new ze;xr.setAttribute("position",new Qt(di,3)),xr.setAttribute("col",new Qt(wo,3));let Ao=new nr(xr,new De({transparent:!0,depthWrite:!1,blending:tn,uniforms:{...$t,on:{value:1}},vertexShader:"attribute vec3 col;varying vec3 c;uniform float t,px,on;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(2.,.0105*px/-m.z);c=col*on*(.35+.65*step(.25,fract(sin(position.x*91.7+position.y*37.)*43.+t*(.15+.2*fract(position.x*17.)))));}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.62,.3,r)+pow(max(0.,1.-r),2.)*.3),1.);}"}),Ce);return Ao.frustumCulled=!1,Object.assign(E.userData,{dash:Ce,face2:ki,ring:Yn,halo2:Bn,reader:xt(0,-ve/2-.07,.05),hh:R,hw:U,tall:H}),E},Pp=()=>{["jet","rocket"].forEach(h=>{Hs[h]&&(yi.remove(Hs[h]),Hs[h].traverse(_=>{_.geometry&&_.geometry.dispose()})),Hs[h]=Cp(h,Be/qe)})},mn={lvl:0,fn:null,sys:null},Ut=t.start==="home"?"home":"dark",hi="jet",vn=0,Sn=0,zi=0,dc=9,wi=0,Ai=0,Qi=null,Tt=0,Ri=!0,ks=0,fo=0,po=0,Ju=!0,mo=!1,In=!0,go=0,_o=0,ts=null,mr=null,gr=.1,Ku=1,da=-9,ju=0,pa=-1,vo="",Qu=-1,tf=0,ef=0,yo=!1,Hi=0,xo=!1,ui=3.2,Xn=2.3,Ip=6.6,nf=2.9,sf=1.5,Mo=5,rf={v:0},nn={x:0,y:0,a:0,b:0},Rt={p:xt(0,0,0),l:xt(0,0,0),f:46,x:0,y:0},qn={p:xt(0,0,0),l:xt(0,0,0),f:{v:0},x:{v:0},y:{v:0}},Te={p:xt(0,0,0),l:xt(0,0,0),f:46,x:0,y:0},ma=(h,_,E,R,U)=>{let H=2/R,N=H*U,V=1/(1+N+.48*N*N+.235*N*N*N),J=h-_,P=(E.v+H*J)*U;return E.v=(E.v-H*P)*V,_+(J+P)*V},af=(h,_,E,R,U)=>["x","y","z"].forEach(H=>{let N={v:E[H]};h[H]=ma(h[H],_[H],N,R,U),E[H]=N.v}),ga=(h,_,E,R)=>{Te.l.copy(h),Te.p.set(h.x+Math.sin(_)*Math.cos(E)*R,h.y+Math.sin(E)*R,h.z+Math.cos(_)*Math.cos(E)*R)},So=(h,_,E,R)=>{let U=Math.tan(Te.f*Math.PI/360);return Math.max(h/(U*Be/qe*E),_/(U*R))},Eo=()=>yt(1.65,1.95,Be/qe),bo=(h,_)=>{let E=Wn;Te.f=E?50:42,E?(me.set(0,0,0),ga(me,h*.05,1.02-_*.02,So(24,47,1,.74)),Te.x=0,Te.y=-.045):(me.set(-3,0,-13),ga(me,h*.06,.6-_*.03,So(56,20,.87,.8)),Te.x=.05,Te.y=-.06)},Lp=(h,_)=>{let E=Wn;if(Te.f=E?46:40,E){let R=mn.fn==null?0:mn.fn,U=ge[R].sys.length,H=w[R];me.set(H.x+8.5,0,H.z+8+(U>2?9:(U-1)*4)),ga(me,h*.05,.98-_*.02,So(12.5,8+(U>2?14:U*4.5),1,.6)),Te.x=0,Te.y=-.02}else me.set(0,0,Jt(7.5,7,Eo())),ga(me,h*.045,Jt(.98,.84,Eo())-_*.025,So(58.5,25,.865,Jt(.8,.74,Eo()))),Te.x=.056,Te.y=Jt(-.05,-.1,Eo())},Dp=()=>{let h=nn.a,_=nn.b;mn.sys?(Te.f=40,me.copy(gt[mn.sys]),me.y=.4,ga(me,0,.98,11),Te.x=0,Te.y=-.06):mn.lvl?Lp(h,_):bo(h,_)},_a=0,of=(h,_)=>{let E=Wn,R=vr()?1:yt(1.5,5.2,vn),U=vr()?0:Math.sin(vn*5.2)*.025*yt(1.5,2.2,vn)*(1-yt(4.2,5.2,vn));Rt.f=E?Jt(62,66,R):Jt(44,40,R),E?(Rt.p.set(Jt(2.5,-.6,R)+h*.4,2.1+U-_*.2,Jt(618,603,R)),Rt.l.set(Jt(2.5,-1.2,R),1.6,545)):(Rt.p.set(Jt(2.5,2,R)+h*.5+_a*.8,1.95+U-_*.2,Jt(618,600.4,R)),Rt.l.set(Jt(2.5,3,R)+h*1.2+_a*3.2,Jt(3.6,5.4,R),545)),Rt.x=0,Rt.y=0},lf=xt(0,0,0),pc=xt(0,0,0),_r=xt(0,0,0),va=xt(0,0,0),mc=(h,_)=>{hi==="jet"?(_r.set(ct+h*.03,2.15-_*.015,ft-2),va.set(ct+h*.6,2.55-_*.3,ft-60)):(_r.set(Yt.x-4+h*.03,13-_*.015,Yt.z),va.set(Yt.x-7+h*.6,10.2-_*.4,Yt.z-38))},Up=()=>{let h=nn.a,_=nn.b;if(Ut==="dark"||Ut==="apron"){of(h,_);return}if(Ut==="board"){if(of(h,_),hi==="jet"){let X=yt(0,1.15,Sn),k=yt(.95,2.1,Sn);rt.set(-3.7,.35,ke-.15),He.localToWorld(rt),Rt.p.lerp(rt,X),rt.set(-.25,.28,ke),He.localToWorld(rt),Rt.p.lerp(rt,k),Rt.p.y+=vr()?0:Math.abs(Math.sin(Sn*7))*.03*X*(1-k),rt.set(.6,.12,ke),He.localToWorld(rt),Rt.l.lerp(rt,yt(0,.8,Sn)),Rt.f=Jt(Rt.f,46,X);return}let V=Pe(Sn/1.75),J=V*V*(3-2*V),P=yt(1.45,2.75,Sn);nc.getPointAt(Pe(J),pc),pc.y=2.1,rt.copy(Rt.p),Rt.p.lerp(pc,yt(0,.7,Sn)),lf.set(Y.x+7.2,27,Y.z+9),Rt.p.lerp(lf,P),rt.set(Y.x,Jt(15,27,P),Y.z),Rt.l.lerp(rt,yt(0,.8,Sn)),Rt.f=Jt(Rt.f,50,yt(.2,.9,Sn)*(1-P*.5));return}if(Ut==="seat"||Tt<.9&&(Ut==="fly"||Ut==="rocket")){mc(h,_),Rt.p.copy(_r),Rt.l.copy(va),Rt.f=46,Rt.x=Rt.y=0;let N=vr()?0:.004*Math.sin(ks*37);Rt.p.y+=N;return}if(Ut==="rocket"){bo(h,_);let N=Tt-Xn,V=N/ui;if(V<.47){mc(h,_);let J=Pe(V/.47),P=yt(1.1,2.3,Tt),X=vr()?0:.018*P*(1+J);Rt.p.copy(_r).add(Nt.set(Math.sin(Tt*71)*X,Math.pow(J,2.2)*150+Math.sin(Tt*93)*X,0)),Rt.l.set(va.x,Rt.p.y-Jt(2.8,30,yt(.05,1,J)),Yt.z-38),Rt.f=Jt(46,58,J*J),Rt.x=Rt.y=0}else{let J=Tt-Xn-ui*.47,P=yt(.35,2.5,J),X=1-Math.pow(1-Pe(J/1.5),3);Rt.p.copy(Te.p).add(Nt.set(0,-16*(1-X),10*(1-P))),Rt.l.set(Rt.p.x,Rt.p.y-5,Rt.p.z-60).lerp(Te.l,P),Rt.f=Jt(58,Te.f,P),Rt.x=Te.x*P,Rt.y=Te.y*P}return}let E=ji.length;if(Tt<Kt[0]){let N=Pe((Tt-.9)/(Kt[0]-.9)),V=ft-2-442,J=(3*N*N-2*N*N*N)*V+(N*N*N-N*N)*58,P=yt(.42,1,N);mc(h,_),Rt.p.set(Jt(_r.x,-.6+h*.4,yt(.5,1,N)),Jt(_r.y,ji[0].y+.3,Math.pow(P,1.15)),ft-2-J);let X=vr()?0:(1-yt(.42,.55,N))*yt(0,.2,N)*.012;Rt.p.y+=Math.sin(Tt*47)*X,Rt.l.set(Jt(va.x,h*.3,P),Rt.p.y+Jt(.4,1.6,P)+2.6*Math.sin(Pe((N-.4)/.5)*Math.PI),Rt.p.z-38),Rt.f=46+5*Math.sin(Pe(N/.8)*Math.PI),Rt.x=Rt.y=0;return}let R=0;{let N=0;for(;N<E-1&&Tt>=Kt[N+1];)N++;let V=Pe((Tt-Kt[N])/((Kt[N+1]||Bs)-Kt[N]));R=1+N+(N<E-1?Jt(V,yt(0,1,V),.55):0)}yp.getPoint(Math.min(1,R/E),Rt.p),Rt.p.x+=h*.4+.25*Math.sin((Tt-Kt[0])*.5),Rt.p.y+=-_*.3+.12*Math.sin((Tt-Kt[0])*.8);let U=Pe(R/E);Rt.l.set(h*.3,Rt.p.y+Jt(1.6,-3.2,yt(.45,.95,U)),Rt.p.z-38),Rt.f=46,Rt.x=Rt.y=0;let H=yt(Kt[7]+1.4,Kt[7]+3.5,Tt);H>0&&(bo(h,_),Rt.p.lerp(Te.p,H),Rt.l.lerp(Te.l,yt(0,1,H)),Rt.f=Jt(46,Te.f,H),Rt.x=Te.x*H,Rt.y=Te.y*H)},vr=()=>e.matches,gc=()=>hi==="jet"?2.15:2.85,ya=h=>{if(Ep(),!Be)return;let _=ks,E=e.matches;E?nn.a=nn.b=0:(nn.a+=(nn.x-nn.a)*Math.min(1,h*3),nn.b+=(nn.y-nn.b)*Math.min(1,h*3)),Ut==="board"&&Sn>gc()&&(Ut="seat",zi=0,t.onSeat&&t.onSeat());let R=Ut==="fly",U=Ut==="rocket",H=["dark","apron","board","seat"].includes(Ut),N=U;if((R&&Tt>=Bs||N&&Tt>=Ip)&&(vo=Ut,pa=-1,Ut="home",In=!0,bo(nn.a,nn.b),qn.p.set(0,0,0),qn.l.set(0,0,0),qn.f.v=qn.x.v=qn.y.v=0),Ut!=="home")Up();else if(Dp(),Ri||E)Rt.p.copy(Te.p),Rt.l.copy(Te.l),Rt.f=Te.f,Rt.x=Te.x,Rt.y=Te.y,qn.p.set(0,0,0),qn.l.set(0,0,0),qn.f.v=qn.x.v=qn.y.v=0;else{let I=mn.sys?.3:.42;af(Rt.p,Te.p,qn.p,I,h),af(Rt.l,Te.l,qn.l,I,h),Rt.f=ma(Rt.f,Te.f,qn.f,I,h),Rt.x=ma(Rt.x,Te.x,qn.x,I,h),Rt.y=ma(Rt.y,Te.y,qn.y,I,h)}let V=Ri||E;Ri=!1;let J=H||N&&Tt<Xn+ui*.47?0:R?Jt(0,.3,yt(Kt[0]-2,Kt[5],Tt))-.1*yt(Kt[7],Bs,Tt):.16;gr=V||N?J:et(gr,J,h*.25),Ku=H||N&&Tt<Xn+ui*.47?1:R?1-yt(Kt[0]-1,Kt[4],Tt):0,$t.night.value=Ku,$t.dawn.value=gr,$t.t.value=_,r.fov=Rt.f,r.position.copy(Rt.p),r.up.set(0,1,0),r.lookAt(Rt.l);let P=0,X=0;R&&!E&&(Kt.forEach((I,it)=>{if(it>6)return;let At=(Tt-I-1.25)/(Kt[it+1]-I-(it===4?2.6:1.95));At>0&&At<1&&(P=At,X=it)}),Tt>2.6&&Tt<Kt[0]-.75&&(P=(Tt-2.6)/(Kt[0]-3.35),X=7),P&&r.rotateZ((X%2?1:-1)*(X===7?.028:X>4?.034:.052)*Math.pow(Math.sin(P*Math.PI),2))),r.setViewOffset(Be,qe,Rt.x*Be,Rt.y*qe,Be,qe),r.updateMatrixWorld(),pe.position.copy(r.position);let k=r.position.y;$t.far.value=Ut==="home"?Jt(95,250,yt(4,60,k)):Jt(170,300,yt(0,80,k)),$t.dip.value=k/1290,p.lo.value.set("#1a2c55"),p.mi.value.set("#5a8cc8"),p.hi.value.set("#22427e");let at=Wn,nt=Ut==="dark"||Ut==="apron"||Ut==="board",mt=N&&Tt<Xn+ui*.47,Zt=nt||Ut==="seat"||mt||R&&Tt<Kt[0]+3,Ht=E?9:Ut==="dark"?-1:Ut==="apron"?(vn-1.7)*1.1:9,we=Qi==="jet"?-1:Qi==="rocket"?1:0;if(_a=V?Ut==="apron"?we:0:_a+((Ut==="apron"?we:0)-_a)*Math.min(1,h*2.6),co.uniforms.sw.value=Ht,bt.visible=Zt,Zt){let I=R?1-yt(Kt[0],Kt[0]+3,Tt):1;co.uniforms.on.value=I,co.uniforms.go.value=R?1:0,ac.material.uniforms.on.value=I}dp.forEach(I=>{I.visible=!1}),pp.visible=!1;let Ae=Ut==="dark"?0:Ut==="apron"&&!E?yt(.5,.9,vn):1,Ce=Ae,On=I=>Ut==="apron"&&!E?yt(3+I*.45,3.12+I*.45,vn)*(vn<3.4+I*.45&&Math.sin(vn*70)>.2?.45:1):Ut==="dark"?0:1,ce=Qi==="jet"||hi==="jet"&&Ut==="board"?1:.3,Le=Qi==="rocket"||hi==="rocket"&&Ut==="board"?1:.3;if(wi=V?ce:et(wi,ce,h*2),Ai=V?Le:et(Ai,Le,h*2),S.visible=nt||mt,Ot.visible=nt,nt){let I=E?1:Ut==="dark"?0:Ut==="apron"?yt(.85,3.7,vn):1,it=.03+I*17;Gu[0].position.x=2.5-it,Gu[1].position.x=2.5+it;let At=E?1:yt(.1,.8,vn);rc.scale.x=.5+I*2,rc.material.opacity=At*(1-yt(0,.14,I)),lo.material.uniforms.o.value=At*(1-yt(.08,.5,I)),lo.material.uniforms.g.value=it*2,["jet","rocket"].forEach((ye,Ne)=>{let Ye=fr[ye],Je=ye==="jet"?wi:Ai,ti=On(Ne);Ye.g.visible=!at,Ye.f.material.color.setScalar(ti*(.6+.4*Je)),Ye.gl.material.opacity=ti*(.07+.13*Je)}),ci.visible=ua.visible=!0,ua.material.opacity=Ce*(.16+.2*Ai)*(Ut==="board"&&hi==="rocket"?1-yt(.7,1.7,Sn):1),ic.material.opacity=Math.pow(Math.max(0,Math.sin(_*3.1)),6),sc.material.opacity=.3+.7*Math.pow(.5+.5*Math.sin(_*1.7),4);let jt=Ut==="board"&&hi==="jet"?1-.72*yt(.2,1.1,Sn):1;Fn.material.opacity=Ae*(.28+.4*wi)*jt*jt,vs.intensity=Ae*(2.4+2.2*wi)*jt,ee.intensity*=Jt(.45,1,jt),He.userData.nav[3].material.opacity*=jt*jt,ie.material.uniforms.l3.value=Ae*(.8+.7*wi),hr.uniforms.on.value=Ce,hr.uniforms.go.value=Ai,hr.uniforms.sw.value=E?9:Ut==="apron"?(vn-2.6)*1.2:9}else vs.intensity=0;He.userData.stair.visible=nt,Ki.scale.setScalar(mt?1:2.35),Ki.position.set(mt?Yt.x+1.6:Y.x+11.4,0,mt?Yt.z-13:Y.z-.8),Os.visible=nt&&(Ut!=="board"||Sn<.8),nt||(fr.jet.g.visible=fr.rocket.g.visible=ci.visible=ua.visible=!1),$.visible=wt.visible=nt,ca.forEach((I,it)=>{if(I.visible=mt&&Tt>1.5,!I.visible)return;let At=(Tt-1.5-it%5*.12)/1.9,jt=it*2.39;I.position.set(Rt.p.x-3+Math.cos(jt)*(4+it*.9),3+Math.sin(jt)*1.4+(1-Math.pow(1-Pe(At),2))*(8.5+it%4*1.2),Yt.z-13-it%6*2.4),I.scale.setScalar(5+Pe(At)*11),I.material.opacity=.62*yt(0,.2,At)*(1-yt(.65,1,At))}),pn.visible=nt,[ee,Re,We].forEach((I,it)=>{I.intensity=nt?[2.1,2.3,1.2][it]*(it===1?Ce:Ae):mt&&it===1?1.4:0}),ie.material.uniforms.l1.value=Ae,ie.material.uniforms.l2.value=Ce,Gn.forEach((I,it)=>{I.visible=!1});let $e=I=>.5+.5*Math.sin(_*2.4+I);He.userData.body.emissiveIntensity=nt?1*Ae*(.7+.5*wi):.55,pn.userData.body.emissiveIntensity=Ce*(.7+.5*Ai),nt&&(G.visible=!0,He.scale.setScalar(1),G.position.copy(K),G.rotation.set(0,0,0),G.quaternion.setFromEuler(new kn(0,Mn,0)),He.rotation.set(0,0,0),He.position.set(0,.008*Math.sin(_*1.4),0),He.userData.gear.visible=!0,Xt.position.copy(G.position),Xt.quaternion.copy(G.quaternion),pn.position.set(Y.x,.9,Y.z),pn.rotation.set(0,.5,0),pn.scale.setScalar(2.5),qt.position.copy(pn.position),qt.rotation.copy(pn.rotation),le.position.copy(Ki.position),pn.userData.plume.visible=!1,He.userData.lamp.visible=!0,He.userData.lamp.material.opacity=Ae*(.35+.65*wi),He.userData.lamp.scale.setScalar(1.2+1.8*wi)),He.userData.fans&&He.userData.fans.forEach(I=>{I.rotation.z=Ut==="board"?_*14:_*(1+9*wi)}),He.userData.hot.forEach(([I,it])=>{let At=nt?Ae*(.12+.7*wi):1;I.material.opacity=At,it.material.opacity=At*.75,it.scale.setScalar(nt?1.5:2.1+.12*Math.sin(_*31))}),He.userData.nav.forEach((I,it)=>{let At=it>1?Math.pow(Math.max(0,Math.sin(_*2.6+it*2.1)),16):.8;I.material.opacity=(nt?Ae:1)*At,I.scale.setScalar(it>1?.4+At*.75:.6)}),Ki.userData.red[0].material.opacity=Ce*(.25+.75*Math.pow($e(0),3)),wt.material.opacity=Ce*(.35+.55*Ai),pn.userData.hot.forEach((I,it)=>{I.material.opacity=nt?Ce*(.1+.75*Ai*(.85+.15*Math.sin(_*19+it))):1,I.scale.setScalar((nt?1:2.4)*(it?.9:1.5)*(1+.6*Ai))}),Ie.forEach(I=>{let it=(I.u+_*.045*(1+Ai))%1,At=3+it*16;I.s.position.set(Y.x+Math.cos(I.a)*At,1.4+it*3.4,Y.z+Math.sin(I.a)*At*.8+2),I.s.scale.setScalar(4+it*12),I.s.material.opacity=Ce*.16*Math.sin(it*Math.PI)*(.5+Ai)});let je=Ut==="seat"||mt||R&&Tt<Kt[4]+2.15,ln=Hs[hi];if(yi.visible=je&&!!ln,["jet","rocket"].forEach(I=>{Hs[I]&&(Hs[I].visible=I===hi)}),Bi.visible=yi.visible&&(Ut==="seat"||Tt<1.7),yi.visible){let I=ln.userData,it=Ut==="seat"?-1:Tt,At=R?yt(1.6,Kt[0],Tt):0,jt=E?0:R?.0016*(1-yt(2.6,4.6,Tt)):mt?.0045*yt(1.1,2.3,Tt):0;yi.position.copy(r.position),yi.quaternion.copy(r.quaternion),ln.position.set(Math.sin(_*61)*jt+nn.a*-.012,Math.sin(_*47)*jt+nn.b*.008-At*I.hh*(I.tall?.26:.3),0),ln.scale.setScalar(1+At*(I.tall?.1:.085));let ye=Ut==="seat"?yt(.2,1.5,zi):1;uc.position.set(-.5,.1,-.55),fc.position.set(.55,.3,-.5),uc.intensity=.55*ye,fc.intensity=(.3+(mt?1.1*yt(1.6,2.6,Tt)*(.8+.2*Math.sin(_*43)):0))*ye;let Ne=it>=.62?yt(.62,.78,it):0,Ye=.5+.5*Math.sin(_*3);if(I.face2.material.opacity=Ne,I.ring.material.color.set(Ne>.5?"#6ff0b4":"#a9d6ff"),I.ring.material.opacity=ye*(Ne>.5?1:.45+.55*Ye),I.halo2.material.color.set(Ne>.5?"#3fe08e":"#5fa8ff"),I.halo2.material.opacity=ye*(Ne?.75*(1-yt(1.2,2.2,it))+.12:.25+.35*Ye),I.halo2.scale.setScalar(Ne?.62+Ne*.3:.6),Bi.visible){ln.updateMatrixWorld(!0);let Je=it<0?0:yt(0,.5,it),ti=yt(.95,1.6,it),Zn=Ut==="seat"?yt(.7,1.9,zi):1,Vs=E?0:Math.sin(_*1.3)*.006;rt.set(I.tall?.02:I.hw*.33,I.tall?-I.hh*.06+Vs:-I.hh*.16+Vs,-.86),rt.y-=(1-Zn)*.55,rt.x+=nn.a*.02,de.copy(I.reader),I.dash.localToWorld(de),yi.worldToLocal(de),de.z+=.06,de.y+=.035,rt.lerp(de,Je),rt.y+=Math.sin(Je*Math.PI)*.05-ti*.5,rt.z+=ti*.1,Bi.position.copy(rt),yi.localToWorld(Bi.position);let Mr=new kn(Jt(-.16,-.62,Je),Jt(-.34+.25*nn.a,0,Je)+(E?0:.04*Math.sin(_*.7)),Jt(.07,0,Je));Bi.quaternion.copy(yi.quaternion).multiply(new Mi().setFromEuler(Mr)),Bi.scale.setScalar(Jt(I.tall?.1:.118,.072,Je))}}let sn=R&&Tt>Kt[4]+2;if(nt||(G.visible=sn,He.userData.gear.visible=!1,He.userData.lamp.visible=!1),pn.visible&&N){let I=(Tt-Xn-ui*.5)/(ui*.5);rt.set(w[6].x+9+I*5,-26+96*Math.pow(I,1.25),w[6].z-12-I*16),pn.position.copy(rt),pn.rotation.set(-.15*I,I,-.22*I);let it=pn.userData.plume;it.visible=!0,pn.scale.setScalar(1.12),it.scale.set(7.5,40+2.5*Math.sin(_*40),1),it.material.rotation=.16}if(Yu.visible=ho.visible=!1,sn){let I=Tt-Kt[4]-2,it=Wn,At=yt(0,1.7,I),jt=Math.sin(Tt*.7)*.35;if(rt.set(jt*.4,Jt(-4.6,it?-.9:-1.72,At)+Math.sin(Tt*.9)*.1,Jt(1.5,it?-12:-10.5,At)),r.localToWorld(rt),G.position.copy(rt),G.quaternion.setFromEuler(new kn(.05+.1*(1-At),-.1+jt*.12,-jt*.3+.22*(1-At))),He.position.set(0,0,0),He.scale.setScalar(it?.3:.29),Tt>Kt[7]+1.2){let ye=yt(Kt[7]+1.3,Kt[7]+3.2,Tt),Ne=Math.pow(yt(Kt[7]+3.7,Kt[7]+5,Tt),1.4),Ye=6.4*Math.tan(Rt.f*Math.PI/360)*Be/qe,Je=it?.36:.52;Nt.set(-Ye*.6-5.3*Je-Ne*5,.9+.06*Math.sin(_*1.3)+Ne*.8,-6.4),r.localToWorld(Nt),G.position.lerp(Nt,ye);let ti=new Mi().setFromEuler(new kn(.02,.05,.035*Math.sin(_*.8),"YXZ"));G.quaternion.slerp(ti,ye),He.scale.setScalar(Jt(it?.3:.29,Je,ye)),G.visible=Ne<.99}}if(dr.visible=mt&&Tt>Xn+.75&&!E,dr.visible){let I=(Tt-Xn)/(ui*.47);dr.position.copy(r.position),dr.children.forEach(it=>{let At=(it.userData.u+(Tt-Xn)*2.4*it.userData.v)%1;it.position.y=70-At*120,it.material.opacity=yt(.18,.5,I)*.75})}kt.forEach((I,it)=>{let At=j[I],jt=Kt[it],ye=Tt-jt,Ne=I==="net"?2:1.75,Ye=I==="net"?1.9:1.75,Je=R&&ye>-Ye&&ye<Ne&&Tt<Kt[7]+1.6,ti=Rt.p.z-ji[it].z;if(At.g.visible=Je,vp[it].visible=!1,!Je)return;let Zn=Wn,Vs=I==="net"?1.35:1.15,Mr=Math.max(0,ye-Vs),Fp=12-.12*Pe(ye,-2,2),xf=1-Math.pow(1-Pe((ye+Ye)/1),3),Ro=1-xf,vc=[[0,0,-26],[7,-5,0],[0,9,0],[11,0,-4],[2,-9,0],[0,0,-30],[6,7,0],[0,8,-4]][it],Op=[0,-1.6,.5,-1.5,.9,0,.8,0][it],Bp=Math.max(.6,Fp);rt.set(vc[0]*Ro*(Zn?.5:1),(Zn?1.9+(I==="net"?.9:0):I==="net"?2.55:it>5?2.4:2.1)+vc[1]*Ro,-Bp+vc[2]*Ro),r.localToWorld(rt),At.g.position.copy(rt),At.g.quaternion.copy(r.quaternion).multiply(new Mi().setFromEuler(new kn(0,-.08+Op*Ro,0)));let zp=Math.pow(Pe(Mr/.6),2);At.g.position.addScaledVector(Nt.set(0,1,.25).applyQuaternion(r.quaternion),zp*8),At.g.scale.setScalar(_p[I]*(Zn?I==="net"?.42:.7:I==="net"?.86:I==="pay"?.72:I==="prep"||I==="id"?.7:.74)*Jt(.25,1,xf)),At.move(E?2:_,Pe((ye+(I==="net"?.85:1.15))/1),0,I==="pay"?ye+.5:ye)});let ve=j.net;if(ve.g.visible){let I=Tt-Kt[5],it=I>0?1+.22*Math.exp(-I*5)*Math.cos(I*14):0;ve.wire.color.set("#bfdcff"),ve.wire.opacity=.8,ve.core.visible=I>0,ve.core.scale.setScalar(1.9*Pe(I*6)*it+.001),ve.core.position.set(0,0,.4),ve.core.quaternion.copy(ve.g.quaternion).invert().multiply(r.quaternion)}u.intensity=nt?.16:Ut==="seat"||mt?.28:R?Jt(.28,2.2,yt(Kt[0]-2,Kt[0]+1,Tt)):1.2,R&&(u.intensity*=1-.62*yt(Kt[7]+1.4,Kt[7]+2.6,Tt)),s.environmentIntensity=nt?.3+.25*Ae:Ut==="seat"||mt?.3:.75,St.intensity=R?1.5*yt(Kt[0],Kt[1],Tt):0,u.position.copy(Rt.p).add(Nt.set(-8,10,8)),u.target.position.copy(Rt.p).add(Nt.set(2,0,-10)),St.position.copy(Rt.p).add(Nt.set(9,6,-30)),St.target.position.copy(Rt.p).add(Nt.set(2,0,-8));let fi=R?yt(Kt[7]+.6,Kt[7]+3.6,Tt):1,yr=R?yt(Kt[4]+.2,Kt[4]+1.6,Tt):0;if(qu.forEach(I=>{let it=I.kind==="wisp"?(R?fi:Ut==="home"||N&&Tt>Xn+ui*.47?1:0)*(1-yt(60,28,k))*.7*(1-Hi):yr*(1-fi);if(I.m.visible=it>.01,!I.m.visible)return;I.m.position.x=I.x+(E?0:Math.sin(_*.03*I.d+I.x)*5)+(I.kind==="sea"?fi*Math.sign(I.x||1)*70:0);let At=r.position.distanceTo(I.m.position);I.m.material.opacity=it*I.o*yt(3,26,At),I.m.material.color.setScalar(Jt(.62,1,gr*2))}),t.mist){let I=R?yt(39.5,47,k)*(1-yt(51,58.5,k))*(Tt<Kt[6]?1:0):N?yt(.3,.45,(Tt-Xn)/ui)*(1-yt(.49,.78,(Tt-Xn)/ui)):0,it=Ut==="board"?yt(gc()-.6,gc()-.05,Sn):Ut==="seat"?1-yt(.05,.8,zi):0;t.mist(it||I,it?"dark":N?"day":"cloud")}{let I=-1,it=1;if(R)I=(Tt-Kt[7]-4.05)/1.9;else if(N)I=-1;else if(Ut==="home"){pa<0&&(pa=ks);let jt=ks-pa;vo==="fly"&&jt<1.2?I=(Bs-Kt[7]-4.05+jt)/1.9:(I=(jt+(vo==="fly"?1.5:5.6))%8/3,it=.55)}let At=I>0&&I<1&&zt&&!E?it*(1-yt(0,.3,Hi))*Math.min(1,I*14,(1-I)*14):0;if(jn.visible=At>.02,Qu=At>.02?I:-1,jn.visible){zt.getPointAt(yt(0,1,I)*.35+I*.65,jn.position),tf=jn.position.x,ef=jn.position.z;let jt=r.position.distanceTo(jn.position)/100;jn.children[0].scale.setScalar(15*jt),jn.children[1].scale.setScalar(6.2*jt),jn.children[0].material.opacity=At*.9,jn.children[1].material.opacity=At}R&&Tt>Kt[7]+3.4&&!yo&&(yo=!0,rt.copy(w[0]).project(r),t.onDrop&&t.onDrop((rt.x*.5+.5)*Be,(-rt.y*.5+.5)*qe,Be,qe))}Sp.forEach((I,it)=>{let At=P>0&&X!==4&&it<(X===7?5:9);if(I.visible=At,!At)return;let jt=Pe((P*1.7-I.userData.d)/.7),ye=Jt(-46,-2.2,Math.pow(jt,1.5));I.visible=jt>0&&jt<1,rt.set(I.userData.x*(Wn?.55:1),I.userData.y,ye),r.localToWorld(rt),I.position.copy(rt),I.material.opacity=(X===7?.16:.34)*yt(0,.25,jt)*(1-yt(.82,1,jt)),I.material.color.setScalar(Jt(.5,1,gr*2.6))});let ki=R?yt(Kt[7]+2.4,Kt[7]+3.4,Tt):N?yt(Mo-.5,Mo+.3,Tt):H?0:1,To=Ut==="home"&&(mn.lvl||mn.sys)?1:0;V?(Hi=To,rf.v=0):Hi=Pe(ma(Hi,To,rf,.55,h));let Yn=yt(0,1,Hi),Bn=Wn,Qn=mn.fn;re.visible=ki>.01,re.material.uniforms.on.value=ki*Jt(1.25,.34,Yn)*(Bn&&Yn>.5?.4:1),re.material.uniforms.h.value=R?Pe((Tt-Kt[7]-nf)/sf)*1.06:N?Pe((Tt-Mo)/1.2)*1.06:2;let di=ts&&!mn.sys?ts:null,wo=I=>!di||I===di||Et.some(it=>it.a===di&&it.b===I||it.b===di&&it.a===I)||Bt.some(it=>it.a===di&&it.b===I||it.b===di&&it.a===I),es=I=>Qn==null||Qn===I?1:Bn?0:.34;_t.forEach((I,it)=>{let At=fe[I.id],jt=Pt[I.id],ye=ts===I.id?1:0,Ne=es(jt)*(wo(I.id)?1:.4);At.grow=V?ye:et(At.grow,ye,h*6),At.seen=V?Ne:et(At.seen,Ne,h*4);let Ye=yt(.08+.1*ge[jt].sys.indexOf(I.id),.7+.1*ge[jt].sys.indexOf(I.id),Hi);At.g.position.lerpVectors(w[jt],gt[I.id],Ye);let Je=ki*At.seen*Ye,ti=.92+.08*Math.sin(_*1.6+it*2),Zn=yt(0,1,At.grow);At.g.visible=Je>.01,At.halo.material.opacity=Je*ti*(.5+.4*Zn),At.halo.scale.setScalar(9.5*(1+.4*Zn)),At.core.material.opacity=Je,At.core.scale.setScalar(2.9*(1+.5*Zn)),At.rings.forEach((Vs,Mr)=>{Vs.material.opacity=Je*(.85-.35*Mr),Vs.scale.setScalar(1+.22*Zn+(Mr?.06*Math.sin(_*1.4+it):0))}),At.beam.material.opacity=Je*(.4+.5*Zn),At.beam.scale.y=3.4+4*Zn}),_e.forEach((I,it)=>{let At=mr===it?1:0,jt=Jt(1,es(it),Yn);I.grow=V?At:et(I.grow,At,h*6),I.seen=V?jt:et(I.seen,jt,h*4),I.g.position.copy(w[it]);let ye=R?yt(0,.25,Pe((Tt-Kt[7]-nf)/sf)-it/8.5):N?yt(0,.25,Pe((Tt-Mo)/1.2)-it/8.5):1,Ne=Math.min(ki*1.6,1)*ye*I.seen,Ye=Math.min(1,yt(0,1,I.grow)+(Qu>0?.8*Math.exp(-(Math.pow(tf-w[it].x,2)+Math.pow(ef-w[it].z,2))*.05):0)),Je=.92+.08*Math.sin(_*1.5+it*1.7);I.g.visible=Ne>.01,I.halo.material.opacity=Ne*Je*Jt(.72+.28*Ye,.42,Yn),I.halo.scale.setScalar(Jt(19,8.5,Yn)*(1+.3*Ye)),I.core.material.opacity=Ne,I.core.scale.setScalar(Jt(5.2,2.6,Yn)*(1+.4*Ye)),I.rings.forEach((ti,Zn)=>{ti.material.opacity=Ne*(.9-.35*Zn),ti.scale.setScalar(Jt(1.7,.8,Yn)*(1+.18*Ye+(Zn?.05*Math.sin(_*1.4+it):0)))}),I.beam.material.opacity=Ne*Jt(.7+.3*Ye,.25,Yn),I.beam.scale.set(1.1,Jt(12,4,Yn)+6*Ye,1)}),W.forEach((I,it)=>{let At=ge[it].sys.length,jt=w[it].z-3,ye=Bn?w[it].z+8:37;I.position.set(w[it].x+(Bn?9:.3),.02,(jt+ye)/2),I.scale.set(Bn?.01:At>2?24.6:11.7,ye-jt,1),I.userData.o=V?es(it):et(I.userData.o==null?1:I.userData.o,es(it),h*4);let Ne=Yn*ki*(Bn?0:Qn===it?.52:.2+.32*Math.max(0,I.userData.o-.5)*(it%2?.55:1));I.visible=Ne>.01,I.material.opacity=Ne,I.material.color.set(Qn===it?"#5b93d6":"#2f68ad")});let xr=(I,it)=>{let At=di&&(I.a===di||I.b===di),jt=di?At?2:.25:Qn!=null?Pt[I.a]===Qn||Pt[I.b]===Qn?1.2:.22:1;I.on=V?jt:et(I.on,jt,h*4);let ye=ki*yt(.55,1,Hi)*I.on*it*(Bn&&Qn!=null&&!(Pt[I.a]===Qn&&Pt[I.b]===Qn)?0:1);I.m.visible=ye>.01,I.m.material.uniforms.on.value=ye,I.m.material.uniforms.h.value=2};Et.forEach(I=>xr(I,1.05)),Bt.forEach(I=>xr(I,.42)),Se.forEach(I=>{let it=ki*Yn*.5*es(Pt[I.id]);I.m.visible=it>.01,I.m.material.uniforms.on.value=it,I.m.material.uniforms.h.value=Yn*1.02});let Ao=ts?_t.findIndex(I=>I.id===ts):-1;L.uniforms.hot.value=Ao,L.uniforms.dim.value=Ao>=0?.4:0,Zu.strength=.42;let yn=(I,it,At,jt=0,ye=0)=>{if(!I)return;if(At<=.02){I.style.visibility="hidden",I.style.opacity=0;return}rt.copy(it).project(r);let Ne=I.offsetWidth/2+4;I.style.visibility="visible",I.style.opacity=At.toFixed(2);let Ye=(rt.x*.5+.5)*Be,Je=(-rt.y*.5+.5)*qe+jt;I.style.transform=ye?`translate(${(Ye+24).toFixed(1)}px,${Je.toFixed(1)}px) translate(0,-50%)`:`translate(${Pe(Ye,Ne,Be-Ne).toFixed(1)}px,${Je.toFixed(1)}px) translate(-50%,0)`},Ci=Ut==="home"&&!mn.sys?1-yt(3,30,Rt.p.distanceTo(Te.p)):0,Vi=Ci*(1-yt(.1,.5,Hi)),Gi=Ci*yt(.55,.95,Hi);if((t.vehLabels||[]).forEach(I=>{if(!I.el)return;let it=Ut==="apron"&&!Bn&&vn>3;if(I.el.style.visibility=it?"visible":"hidden",it){let At=df(I.id);I.el.style.width=(At[2]-At[0]+8).toFixed(0)+"px",I.el.style.height=(At[3]-At[1]+8).toFixed(0)+"px",I.el.style.transform=`translate(${(At[0]-4).toFixed(1)}px,${(At[1]-4).toFixed(1)}px)`}}),(t.fnLabels||[]).forEach((I,it)=>yn(I.el,w[it],Vi*(mr==null||mr===it?1:.55),Bn?0:26,Bn?1:0)),(t.fnTags||[]).forEach((I,it)=>yn(I.el,w[it],Bn?0:Gi*(Qn==null||Qn===it?1:.55),-58)),(t.sysLabels||[]).forEach(I=>yn(I.el,gt[I.id],Gi*fe[I.id].seen,Bn?0:17,Bn?1:0)),t.alt){let I=Ut==="home"?mn.sys?1e4:Jt(3e4,2e4,Yn):N?Jt(0,3e4,yt(0,1,(Tt-Xn)/ui)):R?Tt>Kt[7]?3e4:Jt(0,3e4,Pe((k-2.3)/68.9)):0;t.alt(I)}if(R||N||Ut==="home"){let I=Ut==="home"?8:-1;if(Ut==="fly"){Kt.forEach((At,jt)=>{Tt>=At-(jt===5?.02:.62)&&(I=Tt>At+(jt===5?1.55:jt===7?9:1.35)?-5:jt)}),I===-1&&Tt>1.25&&(I=Tt>Kt[0]-1.75?-5:-4),Tt>=Kt[4]+1.6&&Tt<Kt[5]-.02&&(I=-2),Tt>=Kt[7]+1.7&&(I=-3);let it=0;Kt.forEach((At,jt)=>{Tt>=At+(jt===5?-.05:.4)&&(it=jt+1)}),it!==ju&&(ju=it,t.onMark&&t.onMark(it))}I!==da&&(da=I,t.onStep&&t.onStep(I))}zs.render()},cf=h=>{if(mo)return;if(po=requestAnimationFrame(cf),!Ju||document.hidden||xo){fo=0;return}let _=fo?(h-fo)/1e3:.016,E=Math.min(.05,_);if(fo=h,!(e.matches&&!In)){if(In=!1,ks+=E,Ut==="fly"||Ut==="rocket"?Tt+=E:Ut==="apron"?vn+=E:Ut==="board"?Sn+=E:Ut==="seat"&&(zi+=E),Ut==="rocket"){let R=Tt<.95?0:Tt<Xn?3-Math.floor((Tt-.95)/.45):-1;R!==dc&&(dc=R,t.onCount&&t.onCount(R))}go++,ya(E),go>20&&_<.5&&(_o=_o*.95+_*.05,go>80&&_o>.026&&pr>.8&&(pr=Math.max(.75,pr*.78),$u(),go=21,_o=.016))}},hf=new IntersectionObserver(h=>{Ju=h[0].isIntersecting});hf.observe(i);let uf=new ResizeObserver(()=>{In=!0});uf.observe(i);let ff=h=>{if(Ut!=="home"||mn.sys)return null;let _=i.getBoundingClientRect(),E=h.clientX-_.left,R=h.clientY-_.top,U=null,H=1e9,N=(V,J)=>{rt.copy(V).project(r);let P=Math.hypot((rt.x*.5+.5)*Be-E,(-rt.y*.5+.5)*qe-R);P<H&&(H=P,U=J)};return mn.lvl&&_t.forEach(V=>(mn.fn==null||!Wn||Pt[V.id]===mn.fn)&&N(gt[V.id],{s:V.id})),w.forEach((V,J)=>(!mn.lvl||!Wn)&&N(V,{f:J})),H<(Wn?40:Be*.042)?U:null},df=h=>{let _=fr[h].g,E=1e9,R=-1e9,U=1e9,H=-1e9;return[[-.93,.19],[.93,.19],[-.93,1.25],[.93,1.25]].forEach(N=>{rt.set(N[0],N[1],.07),_.localToWorld(rt),rt.project(r);let V=(rt.x*.5+.5)*Be,J=(-rt.y*.5+.5)*qe;E=Math.min(E,V),R=Math.max(R,V),U=Math.min(U,J),H=Math.max(H,J)}),[E,U,R,H]},pf=h=>{if(Ut!=="apron"||vn<1.8)return null;let _=i.getBoundingClientRect(),E=h.clientX-_.left,R=h.clientY-_.top;if(!Wn)for(let U of["jet","rocket"]){let H=df(U);if(E>H[0]-8&&E<H[2]+8&&R>H[1]-8&&R<H[3]+14)return U}return rt.set(Y.x+3,18,Y.z).project(r),Math.abs((rt.x*.5+.5)*Be-E)<Be*.09&&Math.abs((-rt.y*.5+.5)*qe-R)<qe*.24?"rocket":(rt.set(K.x-.5,1.7,K.z).project(r),Math.abs((rt.x*.5+.5)*Be-E)<Be*.27&&Math.abs((-rt.y*.5+.5)*qe-R)<qe*.17?"jet":null)},mf=h=>{if(Ut!=="seat"||zi<.9)return!1;let _=i.getBoundingClientRect();return rt.copy(Bi.position).project(r),Math.abs((rt.x*.5+.5)*Be-h.clientX+_.left)<(Wn?Be*.45:Be*.24)&&Math.abs((-rt.y*.5+.5)*qe-h.clientY+_.top)<qe*.3},gf=h=>{let _=i.getBoundingClientRect();if(nn.x=(h.clientX-_.left)/_.width*2-1,nn.y=(h.clientY-_.top)/_.height*2-1,h.target!==i)return;let E=ff(h),R=pf(h);Qi=R,t.onHoverV&&t.onHoverV(R),i.style.cursor=E||R||mf(h)?"pointer":"default",ts=E&&E.s||null,mr=E&&E.f!=null?E.f:null},_f=h=>{let _=pf(h);if(_){t.onVeh&&t.onVeh(_);return}if(mf(h)){t.onTap&&t.onTap();return}let E=ff(h);E&&t.onPick&&t.onPick(E)},vf=i.parentElement;vf.addEventListener("pointermove",gf),i.addEventListener("click",_f);let _c=()=>{fp(),M.forEach(([h,_])=>{let E=h.image.getContext("2d");E.clearRect(0,0,h.image.width,h.image.height),E.textAlign="left",_(E,h.image.width,h.image.height),h.needsUpdate=!0}),In=!0};document.fonts&&Promise.all([document.fonts.load('500 40px "Instrument Sans"'),document.fonts.load("400 40px Newsreader")]).then(()=>!mo&&_c()).catch(()=>{});let yf=()=>{mo||_c()};document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",yf);let Np={card(h){Object.assign(t,h);let _=cc,E=_.image.getContext("2d"),R=M.find(U=>U[0]===_)[1];E.textAlign="left",R(E,_.image.width,_.image.height),_.needsUpdate=!0,In=!0},enter(h){Ut="apron",vn=h||e.matches?1.7:0,Ri=!0,In=!0,e.matches&&(vn=9)},dark(){Ut="dark",vn=Sn=zi=Tt=0,xo=!1,da=-9,Object.assign(mn,{lvl:0,fn:null,sys:null}),Ri=!0,In=!0},apron(){Ut="apron",vn=9,Sn=zi=Tt=0,Qi=null,xo=!1,da=-9,Object.assign(mn,{lvl:0,fn:null,sys:null}),Ri=!0,In=!0},board(h){hi=h,Sn=0,Qi=null,Ut="board",In=!0,e.matches&&(Ut="seat",zi=9,t.onSeat&&t.onSeat())},tap(){Ut==="seat"&&(Ut=hi==="jet"?"fly":"rocket",Tt=e.matches?hi==="jet"?Bs:Xn+ui:0,da=-9,dc=9,yo=!1,In=!0)},skip(){Ut==="fly"&&(Tt=Math.max(Tt,Bs-2.6)),In=!0},wake(h){Qi=h,In=!0},go(h){ts=mr=null,Ut!=="home"&&(Ut="home",Ri=!0),Object.assign(mn,{lvl:h.lvl||0,fn:h.fn==null?null:h.fn,sys:h.sys||null}),h.snap&&(Ri=!0),In=!0},hover(h){ts=h,In=!0},hoverFn(h){mr=h,In=!0},sleep(h){xo=h,In=!0},whereFn(h){return rt.copy(w[h]).project(r),[(rt.x*.5+.5)*Be,(-rt.y*.5+.5)*qe]},where(h){return rt.copy(gt[h]).project(r),[(rt.x*.5+.5)*Be,(-rt.y*.5+.5)*qe]},info(){return{...n.info.render}},still(h){cancelAnimationFrame(po),Object.assign(mn,{lvl:0,fn:null,sys:null},h.at),Ut=h.mode||"home",Tt=h.T||0,vn=h.A==null?9:h.A,Sn=h.B||0,zi=h.S==null?9:h.S,hi=h.veh||"jet",Qi=h.hv||null,ks=h.c||3,pa=h.e==null?-1:ks-h.e,vo=h.by||"",yo=!!h.nd,nn.x=nn.y=nn.a=nn.b=0,ts=h.hover||null,Ri=!0,_c(),ya(0),Ri=!0,ya(0),Ut==="fly"&&(gr=Jt(0,.3,yt(0,Kt[5],Tt))-.1*yt(Kt[7],Bs,Tt),ya(0))},dispose(){mo=!0,document.fonts&&document.fonts.removeEventListener&&document.fonts.removeEventListener("loadingdone",yf),cancelAnimationFrame(po),hf.disconnect(),uf.disconnect(),vf.removeEventListener("pointermove",gf),i.removeEventListener("click",_f),zs.dispose(),a.dispose(),n.dispose()}};return ya(0),po=requestAnimationFrame(cf),Np}function la(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function eo(i,t,e){let n=new si,s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.quadraticCurveTo(s+i,r,s+i,r+e),n.lineTo(s+i,r+t-e),n.quadraticCurveTo(s+i,r+t,s+i-e,r+t),n.lineTo(s+e,r+t),n.quadraticCurveTo(s,r+t,s,r+t-e),n.lineTo(s,r+e),n.quadraticCurveTo(s,r,s+e,r),n}function Bu(i,t,e){let n=new Za(eo(i,t,e),10),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/t+.5);return n}function zu(i,t,e,n){return new bi(eo(i,t,e),{depth:n,bevelEnabled:!1,curveSegments:10})}return Xp(yx);})();
