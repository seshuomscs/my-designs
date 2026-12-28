var Lookdown3D=(()=>{var xc=Object.defineProperty;var kp=Object.getOwnPropertyDescriptor;var Vp=Object.getOwnPropertyNames;var Gp=Object.prototype.hasOwnProperty;var Wp=(i,t)=>{for(var e in t)xc(i,e,{get:t[e],enumerable:!0})},Xp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vp(t))!Gp.call(i,s)&&s!==e&&xc(i,s,{get:()=>t[s],enumerable:!(n=kp(t,s))||n.enumerable});return i};var qp=i=>Xp(xc({},"__esModule",{value:!0}),i);var xx={};Wp(xx,{mount:()=>yx});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yp=0,Sf=1,Zp=2;var Fd=1,$p=2,os=3,Ts=0,Rn=1,cn=2,$i=0,qr=1,en=2,Ef=3,bf=4,Jp=5,Ks=100,Kp=101,jp=102,Qp=103,tm=104,em=200,nm=201,im=202,sm=203,nh=204,ih=205,rm=206,am=207,om=208,lm=209,cm=210,hm=211,um=212,fm=213,dm=214,pm=0,mm=1,gm=2,pl=3,_m=4,vm=5,ym=6,xm=7,Od=0,Mm=1,Sm=2,Es=0,xu=1,Mu=2,Su=3,Eu=4,Em=5,bu=6,ja=7;var Bd=300,Jr=301,Kr=302,sh=303,rh=304,ql=306,ah=1e3,Qs=1001,oh=1002,si=1003,bm=1004;var Co=1005;var Ni=1006,Mc=1007;var tr=1008;var us=1009,zd=1010,Hd=1011,Na=1012,Tu=1013,nr=1014,Zi=1015,yi=1016,wu=1017,Au=1018,jr=1020,kd=35902,Vd=1021,Gd=1022,Fi=1023,Wd=1024,Xd=1025,Yr=1026,Qr=1027,Ru=1028,Cu=1029,qd=1030,Pu=1031;var Iu=1033,cl=33776,hl=33777,ul=33778,fl=33779,lh=35840,ch=35841,hh=35842,uh=35843,fh=36196,dh=37492,ph=37496,mh=37808,gh=37809,_h=37810,vh=37811,yh=37812,xh=37813,Mh=37814,Sh=37815,Eh=37816,bh=37817,Th=37818,wh=37819,Ah=37820,Rh=37821,dl=36492,Ch=36494,Ph=36495,Yd=36283,Ih=36284,Lh=36285,Dh=36286;var ml=2300,Uh=2301,Sc=2302,Tf=2400,wf=2401,Af=2402;var Tm=3200,wm=3201,Zd=0,Am=1,Ss="",vi="srgb",Cs="srgb-linear",Lu="display-p3",Yl="display-p3-linear",gl="linear",Ye="srgb",_l="rec709",vl="p3";var Sr=7680;var Rf=519,Rm=512,Cm=513,Pm=514,$d=515,Im=516,Lm=517,Dm=518,Um=519,Nh=35044;var Cf="300 es",cs=2e3,yl=2001,ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,xl=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function An(i,t,e){return Math.max(t,Math.min(e,i))}function Nm(i,t){return(i%t+t)%t}function bc(i,t,e){return(1-e)*i+e*t}function Yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],v=n[8],y=s[0],g=s[3],p=s[6],R=s[1],M=s[4],T=s[7],X=s[2],U=s[5],B=s[8];return r[0]=a*y+o*R+l*X,r[3]=a*g+o*M+l*U,r[6]=a*p+o*T+l*B,r[1]=c*y+u*R+f*X,r[4]=c*g+u*M+f*U,r[7]=c*p+u*T+f*B,r[2]=d*y+m*R+v*X,r[5]=d*g+m*M+v*U,r[8]=d*p+m*T+v*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,m=c*r-a*l,v=e*f+n*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=f*y,t[1]=(s*c-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new ye;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ml(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fm(){let i=Ml("canvas");return i.style.display="block",i}var Pf={};function Du(i){i in Pf||(Pf[i]=!0,console.warn(i))}function Om(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lf=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Po={[Cs]:{transfer:gl,primaries:_l,toReference:i=>i,fromReference:i=>i},[vi]:{transfer:Ye,primaries:_l,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Yl]:{transfer:gl,primaries:vl,toReference:i=>i.applyMatrix3(Lf),fromReference:i=>i.applyMatrix3(If)},[Lu]:{transfer:Ye,primaries:vl,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Lf),fromReference:i=>i.applyMatrix3(If).convertLinearToSRGB()}},Bm=new Set([Cs,Yl]),Oe={enabled:!0,_workingColorSpace:Cs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Po[t].toReference,s=Po[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Po[i].primaries},getTransfer:function(i){return i===Ss?gl:Po[i].transfer}};function Zr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Fh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Er===void 0&&(Er=Ml("canvas")),Er.width=t.width,Er.height=t.height;let n=Er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ml("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zr(e[n]/255)*255):e[n]=Zr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zm=0,Sl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,ai=class i extends ws{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qs,s=Qs,r=Ni,a=tr,o=Fi,l=us,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=hs(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ah:t.x=t.x-Math.floor(t.x);break;case Qs:t.x=t.x<0?0:1;break;case oh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ah:t.y=t.y-Math.floor(t.y);break;case Qs:t.y=t.y<0?0:1;break;case oh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Bd;ai.DEFAULT_ANISOTROPY=1;var tn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],v=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,T=(m+1)/2,X=(p+1)/2,U=(u+d)/4,B=(f+y)/4,Z=(v+g)/4;return M>T&&M>X?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=U/n,r=B/n):T>X?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=U/s,r=Z/s):X<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(X),n=B/r,s=Z/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-v)*(g-v)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(g-v)/R,this.y=(f-y)/R,this.z=(d-u)/R,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oh=class extends ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ai(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Sl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Oh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},El=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bh=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=v,t[e+3]=y;return}if(f!==y||l!==d||c!==m||u!==v){let g=1-o,p=l*d+c*m+u*v+f*y,R=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let X=Math.sqrt(M),U=Math.atan2(X,p*R);g=Math.sin(g*U)/X,o=Math.sin(o*U)/X}let T=o*R;if(l=l*g+d*T,c=c*g+m*T,u=u*g+v*T,f=f*g+y*T,g===1-o){let X=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=X,c*=X,u*=X,f*=X}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+u*f+l*m-c*d,t[e+1]=l*v+u*d+c*f-o*m,t[e+2]=c*v+u*m+o*d-l*f,t[e+3]=u*v-o*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f-d*m*v;break;case"YXZ":this._x=d*u*f+c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f+d*m*v;break;case"ZXY":this._x=d*u*f-c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f-d*m*v;break;case"ZYX":this._x=d*u*f-c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f+d*m*v;break;case"YZX":this._x=d*u*f+c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f-d*m*v;break;case"XZY":this._x=d*u*f-c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(An(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new O,Df=new Ei,fs=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xa),Lo.subVectors(this.max,xa),br.subVectors(t.a,xa),Tr.subVectors(t.b,xa),wr.subVectors(t.c,xa),gs.subVectors(Tr,br),_s.subVectors(wr,Tr),Ws.subVectors(br,wr);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Ws.z,Ws.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Ws.z,0,-Ws.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Ws.y,Ws.x,0];return!Cc(e,br,Tr,wr,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Cc(e,br,Tr,wr,Lo))?!1:(Do.crossVectors(gs,_s),e=[Do.x,Do.y,Do.z],Cc(e,br,Tr,wr,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ns=[new O,new O,new O,new O,new O,new O,new O,new O],Li=new O,Io=new fs,br=new O,Tr=new O,wr=new O,gs=new O,_s=new O,Ws=new O,xa=new O,Lo=new O,Do=new O,Xs=new O;function Cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=t.dot(Xs),c=e.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var km=new fs,Ma=new O,Pc=new O,ds=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Pc)),this.expandByPoint(Ma.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new O,Ic=new O,Uo=new O,vs=new O,Lc=new O,No=new O,Dc=new O,Fa=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ic.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),vs.copy(this.origin).sub(Ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),o=vs.dot(this.direction),l=-vs.dot(Uo),c=vs.lengthSq(),u=Math.abs(1-a*a),f,d,m,v;if(u>0)if(f=a*l-o,d=a*o-l,v=r*u,f>=0)if(d>=-v)if(d<=v){let y=1/u;f*=y,d*=y,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ic).addScaledVector(Uo,d),m}intersectSphere(t,e){is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){Lc.subVectors(e,t),No.subVectors(n,t),Dc.crossVectors(Lc,No);let a=this.direction.dot(Dc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vs.subVectors(this.origin,t);let l=o*this.direction.dot(No.crossVectors(vs,No));if(l<0)return null;let c=o*this.direction.dot(Lc.cross(vs));if(c<0||l+c>a)return null;let u=-o*vs.dot(Dc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(t,e,n,s,r,a,o,l,c,u,f,d,m,v,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,d,m,v,y,g)}set(t,e,n,s,r,a,o,l,c,u,f,d,m,v,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=v,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,v=o*u,y=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+v*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,m=l*f,v=c*u,y=c*f;e[0]=d+y*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,m=l*f,v=c*u,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,m=a*f,v=o*u,y=o*f;e[0]=l*u,e[4]=v*c-m,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=y-d*f,e[8]=v*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+v,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,m=a*c,v=o*l,y=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+y,e[5]=a*u,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Gm)}lookAt(t,e,n){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),ys.crossVectors(n,gi),ys.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),ys.crossVectors(n,gi)),ys.normalize(),Fo.crossVectors(gi,ys),s[0]=ys.x,s[4]=Fo.x,s[8]=gi.x,s[1]=ys.y,s[5]=Fo.y,s[9]=gi.y,s[2]=ys.z,s[6]=Fo.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],v=n[2],y=n[6],g=n[10],p=n[14],R=n[3],M=n[7],T=n[11],X=n[15],U=s[0],B=s[4],Z=s[8],C=s[12],E=s[1],z=s[5],it=s[9],Q=s[13],tt=s[2],ot=s[6],L=s[10],_t=s[14],st=s[3],Gt=s[7],qt=s[11],Pt=s[15];return r[0]=a*U+o*E+l*tt+c*st,r[4]=a*B+o*z+l*ot+c*Gt,r[8]=a*Z+o*it+l*L+c*qt,r[12]=a*C+o*Q+l*_t+c*Pt,r[1]=u*U+f*E+d*tt+m*st,r[5]=u*B+f*z+d*ot+m*Gt,r[9]=u*Z+f*it+d*L+m*qt,r[13]=u*C+f*Q+d*_t+m*Pt,r[2]=v*U+y*E+g*tt+p*st,r[6]=v*B+y*z+g*ot+p*Gt,r[10]=v*Z+y*it+g*L+p*qt,r[14]=v*C+y*Q+g*_t+p*Pt,r[3]=R*U+M*E+T*tt+X*st,r[7]=R*B+M*z+T*ot+X*Gt,r[11]=R*Z+M*it+T*L+X*qt,r[15]=R*C+M*Q+T*_t+X*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],m=t[14],v=t[3],y=t[7],g=t[11],p=t[15];return v*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*m-n*l*m)+y*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*u-r*l*u)+g*(+e*c*f-e*o*m-r*a*f+n*a*m+r*o*u-n*c*u)+p*(-s*o*u-e*l*f+e*o*d+s*a*f-n*a*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],m=t[11],v=t[12],y=t[13],g=t[14],p=t[15],R=f*g*c-y*d*c+y*l*m-o*g*m-f*l*p+o*d*p,M=v*d*c-u*g*c-v*l*m+a*g*m+u*l*p-a*d*p,T=u*y*c-v*f*c+v*o*m-a*y*m-u*o*p+a*f*p,X=v*f*l-u*y*l-v*o*d+a*y*d+u*o*g-a*f*g,U=e*R+n*M+s*T+r*X;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=R*B,t[1]=(y*d*r-f*g*r-y*s*m+n*g*m+f*s*p-n*d*p)*B,t[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*p+n*l*p)*B,t[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*m-n*l*m)*B,t[4]=M*B,t[5]=(u*g*r-v*d*r+v*s*m-e*g*m-u*s*p+e*d*p)*B,t[6]=(v*l*r-a*g*r-v*s*c+e*g*c+a*s*p-e*l*p)*B,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*m+e*l*m)*B,t[8]=T*B,t[9]=(v*f*r-u*y*r-v*n*m+e*y*m+u*n*p-e*f*p)*B,t[10]=(a*y*r-v*o*r+v*n*c-e*y*c-a*n*p+e*o*p)*B,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*m-e*o*m)*B,t[12]=X*B,t[13]=(u*y*s-v*f*s+v*n*d-e*y*d-u*n*g+e*f*g)*B,t[14]=(v*o*s-a*y*s-v*n*l+e*y*l+a*n*g-e*o*g)*B,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*d+e*o*d)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,m=r*u,v=r*f,y=a*u,g=a*f,p=o*f,R=l*c,M=l*u,T=l*f,X=n.x,U=n.y,B=n.z;return s[0]=(1-(y+p))*X,s[1]=(m+T)*X,s[2]=(v-M)*X,s[3]=0,s[4]=(m-T)*U,s[5]=(1-(d+p))*U,s[6]=(g+R)*U,s[7]=0,s[8]=(v+M)*B,s[9]=(g-R)*B,s[10]=(1-(d+y))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),a=Ar.set(s[4],s[5],s[6]).length(),o=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);let c=1/r,u=1/a,f=1/o;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,e.setFromRotationMatrix(Di),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=cs){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(o===cs)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===yl)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=cs){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-r),d=(e+t)*c,m=(n+s)*u,v,y;if(o===cs)v=(a+r)*f,y=-2*f;else if(o===yl)v=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new O,Di=new Ve,Vm=new O(0,0,0),Gm=new O(1,1,1),ys=new O,Fo=new O,gi=new O,Uf=new Ve,Nf=new Ei,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var bl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wm=0,Ff=new O,Rr=new Ei,ss=new Ve,Oo=new O,Sa=new O,Xm=new O,qm=new Ei,Of=new O(1,0,0),Bf=new O(0,1,0),zf=new O(0,0,1),Hf={type:"added"},Ym={type:"removed"},Cr={type:"childadded",child:null},Uc={type:"childremoved",child:null},dn=class i extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Vn,n=new Ei,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ye}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Sa,Oo,this.up):ss.lookAt(Oo,Sa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ss),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,Xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new O(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new O,rs=new O,Nc=new O,as=new O,Pr=new O,Ir=new O,kf=new O,Fc=new O,Oc=new O,Bc=new O,er=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ui.subVectors(s,e),rs.subVectors(n,e),Nc.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(rs),l=Ui.dot(Nc),c=rs.dot(rs),u=rs.dot(Nc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static isFrontFacing(t,e,n,s){return Ui.subVectors(n,e),rs.subVectors(t,e),Ui.cross(rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ui.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,n),Ir.subVectors(r,n),Fc.subVectors(t,n);let l=Pr.dot(Fc),c=Ir.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,s);let u=Pr.dot(Oc),f=Ir.dot(Oc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Pr,a);Bc.subVectors(t,r);let m=Pr.dot(Bc),v=Ir.dot(Bc);if(v>=0&&m<=v)return e.copy(r);let y=m*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Ir,o);let g=u*v-m*f;if(g<=0&&f-u>=0&&m-v>=0)return kf.subVectors(r,s),o=(f-u)/(f-u+(m-v)),e.copy(s).addScaledVector(kf,o);let p=1/(g+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Nm(t,1),e=An(e,0,1),n=An(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return Oe.toWorkingColorSpace(this,s),this}setStyle(t,e=vi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vi){let n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}copyLinearToSRGB(t){return this.r=wc(t.r),this.g=wc(t.g),this.b=wc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return Oe.fromWorkingColorSpace(kn.copy(this),t),Math.round(An(kn.r*255,0,255))*65536+Math.round(An(kn.g*255,0,255))*256+Math.round(An(kn.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(kn.copy(this),e);let n=kn.r,s=kn.g,r=kn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=vi){Oe.fromWorkingColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,s=kn.b;return t!==vi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(Bo);let n=bc(xs.h,Bo.h,e),s=bc(xs.s,Bo.s,e),r=bc(xs.l,Bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new fe;fe.NAMES=Kd;var Zm=0,Ji=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=qr,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(n.blending=this.blending),this.side!==Ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nh&&(n.blendSrc=this.blendSrc),this.blendDst!==ih&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}},Fe=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new O,zo=new dt,ri=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Du("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nh&&(t.usage=this.usage),t}};var Tl=class extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wl=class extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}},$m=0,Si=new Ve,Hc=new dn,Lr=new O,_i=new fs,Ea=new fs,wn=new O,ze=class i extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?wl:Tl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(_i.min,Ea.min),_i.expandByPoint(wn),wn.addVectors(_i.max,Ea.max),_i.expandByPoint(wn)):(_i.expandByPoint(Ea.min),_i.expandByPoint(Ea.max))}_i.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wn.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),wn.add(Lr)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Z=0;Z<n.count;Z++)o[Z]=new O,l[Z]=new O;let c=new O,u=new O,f=new O,d=new dt,m=new dt,v=new dt,y=new O,g=new O;function p(Z,C,E){c.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,Z),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,E),u.sub(c),f.sub(c),m.sub(d),v.sub(d);let z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(z),o[Z].add(y),o[C].add(y),o[E].add(y),l[Z].add(g),l[C].add(g),l[E].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let Z=0,C=R.length;Z<C;++Z){let E=R[Z],z=E.start,it=E.count;for(let Q=z,tt=z+it;Q<tt;Q+=3)p(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let M=new O,T=new O,X=new O,U=new O;function B(Z){X.fromBufferAttribute(s,Z),U.copy(X);let C=o[Z];M.copy(C),M.sub(X.multiplyScalar(X.dot(C))).normalize(),T.crossVectors(U,C);let z=T.dot(l[Z])<0?-1:1;a.setXYZW(Z,M.x,M.y,M.z,z)}for(let Z=0,C=R.length;Z<C;++Z){let E=R[Z],z=E.start,it=E.count;for(let Q=z,tt=z+it;Q<tt;Q+=3)B(t.getX(Q+0)),B(t.getX(Q+1)),B(t.getX(Q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let d=0,m=t.count;d<m;d+=3){let v=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),m=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let p=0;p<u;p++)d[v++]=c[m++]}return new ri(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new Ve,qs=new Fa,Ho=new ds,Gf=new O,Dr=new O,Ur=new O,Nr=new O,kc=new O,ko=new O,Vo=new dt,Go=new dt,Wo=new dt,Wf=new O,Xf=new O,qf=new O,Xo=new O,qo=new O,on=class extends dn{constructor(t=new ze,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(kc.fromBufferAttribute(f,t),a?ko.addScaledVector(kc,u):ko.addScaledVector(kc.sub(e),u))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(Ho.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Ho,Gf)===null||qs.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),qs.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],p=a[g.materialIndex],R=Math.max(g.start,m.start),M=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let T=R,X=M;T<X;T+=3){let U=o.getX(T),B=o.getX(T+1),Z=o.getX(T+2);s=Yo(this,p,t,n,c,u,f,U,B,Z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let g=v,p=y;g<p;g+=3){let R=o.getX(g),M=o.getX(g+1),T=o.getX(g+2);s=Yo(this,a,t,n,c,u,f,R,M,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],p=a[g.materialIndex],R=Math.max(g.start,m.start),M=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let T=R,X=M;T<X;T+=3){let U=T,B=T+1,Z=T+2;s=Yo(this,p,t,n,c,u,f,U,B,Z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=v,p=y;g<p;g+=3){let R=g,M=g+1,T=g+2;s=Yo(this,a,t,n,c,u,f,R,M,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jm(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ts,o),l===null)return null;qo.copy(o),qo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Dr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Nr);let u=Jm(i,t,e,n,Dr,Ur,Nr,Xo);if(u){s&&(Vo.fromBufferAttribute(s,o),Go.fromBufferAttribute(s,l),Wo.fromBufferAttribute(s,c),u.uv=er.getInterpolation(Xo,Dr,Ur,Nr,Vo,Go,Wo,new dt)),r&&(Vo.fromBufferAttribute(r,o),Go.fromBufferAttribute(r,l),Wo.fromBufferAttribute(r,c),u.uv1=er.getInterpolation(Xo,Dr,Ur,Nr,Vo,Go,Wo,new dt)),a&&(Wf.fromBufferAttribute(a,o),Xf.fromBufferAttribute(a,l),qf.fromBufferAttribute(a,c),u.normal=er.getInterpolation(Xo,Dr,Ur,Nr,Wf,Xf,qf,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};er.getNormal(Dr,Ur,Nr,f.normal),u.face=f}return u}var gn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function v(y,g,p,R,M,T,X,U,B,Z,C){let E=T/B,z=X/Z,it=T/2,Q=X/2,tt=U/2,ot=B+1,L=Z+1,_t=0,st=0,Gt=new O;for(let qt=0;qt<L;qt++){let Pt=qt*z-Q;for(let yt=0;yt<ot;yt++){let Me=yt*E-it;Gt[y]=Me*R,Gt[g]=Pt*M,Gt[p]=tt,c.push(Gt.x,Gt.y,Gt.z),Gt[y]=0,Gt[g]=0,Gt[p]=U>0?1:-1,u.push(Gt.x,Gt.y,Gt.z),f.push(yt/B),f.push(1-qt/Z),_t+=1}}for(let qt=0;qt<Z;qt++)for(let Pt=0;Pt<B;Pt++){let yt=d+Pt+ot*qt,Me=d+Pt+ot*(qt+1),rt=d+(Pt+1)+ot*(qt+1),bt=d+(Pt+1)+ot*qt;l.push(yt,Me,bt),l.push(Me,rt,bt),st+=6}o.addGroup(m,st,C),m+=st,d+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ta(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=ta(i[e]);for(let s in n)t[s]=n[s]}return t}function Km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Ps={clone:ta,merge:Kn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ta(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Al=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=cs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new O,Yf=new dt,Zf=new dt,Ln=class extends Al{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,Zf),e.subVectors(Zf,Yf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fr=-90,Or=1,zh=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Fr,Or,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Fr,Or,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Fr,Or,t,e);o.layers=this.layers,this.add(o);let l=new Ln(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Rl=class extends ai{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Jr,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hh=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:$i});r.uniforms.tEquirect.value=e;let a=new on(s,r),o=e.minFilter;return e.minFilter===tr&&(e.minFilter=Ni),new zh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vc=new O,tg=new O,eg=new ye,ls=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new ds,Zo=new O,Oa=class{constructor(t=new ls,e=new ls,n=new ls,s=new ls,r=new ls,a=new ls){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],m=s[8],v=s[9],y=s[10],g=s[11],p=s[12],R=s[13],M=s[14],T=s[15];if(n[0].setComponents(l-r,d-c,g-m,T-p).normalize(),n[1].setComponents(l+r,d+c,g+m,T+p).normalize(),n[2].setComponents(l+a,d+u,g+v,T+R).normalize(),n[3].setComponents(l-a,d-u,g-v,T-R).normalize(),n[4].setComponents(l-o,d-f,g-y,T-M).normalize(),e===cs)n[5].setComponents(l+o,d+f,g+y,T+M).normalize();else if(e===yl)n[5].setComponents(o,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ng(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l._updateRange,d=l.updateRanges;if(i.bindBuffer(c,o),f.count===-1&&d.length===0&&i.bufferSubData(c,0,u),d.length!==0){for(let m=0,v=d.length;m<v;m++){let y=d[m];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}f.count!==-1&&(i.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,m=[],v=[],y=[],g=[];for(let p=0;p<u;p++){let R=p*d-a;for(let M=0;M<c;M++){let T=M*f-r;v.push(T,-R,0),y.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<o;R++){let M=R+c*p,T=R+c*(p+1),X=R+1+c*(p+1),U=R+1+c*p;m.push(M,T,U),m.push(T,X,U)}this.setIndex(m),this.setAttribute("position",new te(v,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wg=`#define PI 3.141592653589793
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
} // validated`,Ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`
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
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
}`,R_=`#define TOON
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
}`,C_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:ag,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:hg,batching_pars_vertex:ug,batching_vertex:fg,begin_vertex:dg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:_g,clipping_planes_fragment:vg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:Mg,color_fragment:Sg,color_pars_fragment:Eg,color_pars_vertex:bg,color_vertex:Tg,common:wg,cube_uv_reflection_fragment:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Pg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ug,envmap_fragment:Ng,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:$g,envmap_vertex:zg,fog_vertex:Hg,fog_pars_vertex:kg,fog_fragment:Vg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Kg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:x0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:E0,normal_vertex:b0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:H0,shadowmask_pars_fragment:k0,skinbase_vertex:V0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:$0,transmission_fragment:J0,transmission_pars_fragment:K0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:t_,worldpos_vertex:e_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:a_,cube_frag:o_,depth_vert:l_,depth_frag:c_,distanceRGBA_vert:h_,distanceRGBA_frag:u_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:x_,meshmatcap_frag:M_,meshnormal_vert:S_,meshnormal_frag:E_,meshphong_vert:b_,meshphong_frag:T_,meshphysical_vert:w_,meshphysical_frag:A_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:P_,points_frag:I_,shadow_vert:L_,shadow_frag:D_,sprite_vert:U_,sprite_frag:N_},Bt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},qi={basic:{uniforms:Kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Kn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Kn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Kn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Kn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Kn([Bt.points,Bt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Kn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Kn([Bt.common,Bt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Kn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Kn([Bt.sprite,Bt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Kn([Bt.common,Bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Kn([Bt.lights,Bt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};qi.physical={uniforms:Kn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var $o={r:0,b:0,g:0},Zs=new Vn,F_=new Ve;function O_(i,t,e,n,s,r,a){let o=new fe(0),l=r===!0?0:1,c,u,f=null,d=0,m=null;function v(R){let M=R.isScene===!0?R.background:null;return M&&M.isTexture&&(M=(R.backgroundBlurriness>0?e:t).get(M)),M}function y(R){let M=!1,T=v(R);T===null?p(o,l):T&&T.isColor&&(p(T,1),M=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?n.buffers.color.setClear(0,0,0,1,a):X==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,M){let T=v(M);T&&(T.isCubeTexture||T.mapping===ql)?(u===void 0&&(u=new on(new gn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:ta(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(X,U,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Zs.copy(M.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(Zs)),u.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Ye,(f!==T||d!==T.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,m=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new on(new Cn(2,2),new Le({name:"BackgroundMaterial",uniforms:ta(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,m=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function p(R,M){R.getRGB($o,jd(i)),n.buffers.color.setClear($o.r,$o.g,$o.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(R,M=1){o.set(R),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,p(o,l)},render:y,addToRenderList:g}}function B_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(E,z,it,Q,tt){let ot=!1,L=f(Q,it,z);r!==L&&(r=L,c(r.object)),ot=m(E,Q,it,tt),ot&&v(E,Q,it,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,T(E,z,it,Q),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,z,it){let Q=it.wireframe===!0,tt=n[E.id];tt===void 0&&(tt={},n[E.id]=tt);let ot=tt[z.id];ot===void 0&&(ot={},tt[z.id]=ot);let L=ot[Q];return L===void 0&&(L=d(l()),ot[Q]=L),L}function d(E){let z=[],it=[],Q=[];for(let tt=0;tt<e;tt++)z[tt]=0,it[tt]=0,Q[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:it,attributeDivisors:Q,object:E,attributes:{},index:null}}function m(E,z,it,Q){let tt=r.attributes,ot=z.attributes,L=0,_t=it.getAttributes();for(let st in _t)if(_t[st].location>=0){let qt=tt[st],Pt=ot[st];if(Pt===void 0&&(st==="instanceMatrix"&&E.instanceMatrix&&(Pt=E.instanceMatrix),st==="instanceColor"&&E.instanceColor&&(Pt=E.instanceColor)),qt===void 0||qt.attribute!==Pt||Pt&&qt.data!==Pt.data)return!0;L++}return r.attributesNum!==L||r.index!==Q}function v(E,z,it,Q){let tt={},ot=z.attributes,L=0,_t=it.getAttributes();for(let st in _t)if(_t[st].location>=0){let qt=ot[st];qt===void 0&&(st==="instanceMatrix"&&E.instanceMatrix&&(qt=E.instanceMatrix),st==="instanceColor"&&E.instanceColor&&(qt=E.instanceColor));let Pt={};Pt.attribute=qt,qt&&qt.data&&(Pt.data=qt.data),tt[st]=Pt,L++}r.attributes=tt,r.attributesNum=L,r.index=Q}function y(){let E=r.newAttributes;for(let z=0,it=E.length;z<it;z++)E[z]=0}function g(E){p(E,0)}function p(E,z){let it=r.newAttributes,Q=r.enabledAttributes,tt=r.attributeDivisors;it[E]=1,Q[E]===0&&(i.enableVertexAttribArray(E),Q[E]=1),tt[E]!==z&&(i.vertexAttribDivisor(E,z),tt[E]=z)}function R(){let E=r.newAttributes,z=r.enabledAttributes;for(let it=0,Q=z.length;it<Q;it++)z[it]!==E[it]&&(i.disableVertexAttribArray(it),z[it]=0)}function M(E,z,it,Q,tt,ot,L){L===!0?i.vertexAttribIPointer(E,z,it,tt,ot):i.vertexAttribPointer(E,z,it,Q,tt,ot)}function T(E,z,it,Q){y();let tt=Q.attributes,ot=it.getAttributes(),L=z.defaultAttributeValues;for(let _t in ot){let st=ot[_t];if(st.location>=0){let Gt=tt[_t];if(Gt===void 0&&(_t==="instanceMatrix"&&E.instanceMatrix&&(Gt=E.instanceMatrix),_t==="instanceColor"&&E.instanceColor&&(Gt=E.instanceColor)),Gt!==void 0){let qt=Gt.normalized,Pt=Gt.itemSize,yt=t.get(Gt);if(yt===void 0)continue;let Me=yt.buffer,rt=yt.type,bt=yt.bytesPerElement,kt=rt===i.INT||rt===i.UNSIGNED_INT||Gt.gpuType===Tu;if(Gt.isInterleavedBufferAttribute){let It=Gt.data,le=It.stride,ne=Gt.offset;if(It.isInstancedInterleavedBuffer){for(let oe=0;oe<st.locationSize;oe++)p(st.location+oe,It.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let oe=0;oe<st.locationSize;oe++)g(st.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let oe=0;oe<st.locationSize;oe++)M(st.location+oe,Pt/st.locationSize,rt,qt,le*bt,(ne+Pt/st.locationSize*oe)*bt,kt)}else{if(Gt.isInstancedBufferAttribute){for(let It=0;It<st.locationSize;It++)p(st.location+It,Gt.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Gt.meshPerAttribute*Gt.count)}else for(let It=0;It<st.locationSize;It++)g(st.location+It);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let It=0;It<st.locationSize;It++)M(st.location+It,Pt/st.locationSize,rt,qt,Pt*bt,Pt/st.locationSize*It*bt,kt)}}else if(L!==void 0){let qt=L[_t];if(qt!==void 0)switch(qt.length){case 2:i.vertexAttrib2fv(st.location,qt);break;case 3:i.vertexAttrib3fv(st.location,qt);break;case 4:i.vertexAttrib4fv(st.location,qt);break;default:i.vertexAttrib1fv(st.location,qt)}}}}R()}function X(){Z();for(let E in n){let z=n[E];for(let it in z){let Q=z[it];for(let tt in Q)u(Q[tt].object),delete Q[tt];delete z[it]}delete n[E]}}function U(E){if(n[E.id]===void 0)return;let z=n[E.id];for(let it in z){let Q=z[it];for(let tt in Q)u(Q[tt].object),delete Q[tt];delete z[it]}delete n[E.id]}function B(E){for(let z in n){let it=n[z];if(it[E.id]===void 0)continue;let Q=it[E.id];for(let tt in Q)u(Q[tt].object),delete Q[tt];delete it[E.id]}}function Z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Z,resetDefaultState:C,dispose:X,releaseStatesOfGeometry:U,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:g,disableUnusedAttributes:R}}function z_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];e.update(m,n,1)}function l(c,u,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],u[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let v=0;for(let y=0;y<f;y++)v+=u[y];for(let y=0;y<d.length;y++)e.update(v,n,d[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function H_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Fi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let B=U===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==us&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Zi&&!B)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,X=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:p,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:T,maxSamples:X}}function k_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ls,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let v=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let R=r?0:n,M=R*4,T=p.clippingState||null;l.value=T,T=u(v,d,M,m);for(let X=0;X!==M;++X)T[X]=e[X];p.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,v){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let p=m+y*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,T=m;M!==y;++M,T+=4)a.copy(f[M]).applyMatrix4(R,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function V_(i){let t=new WeakMap;function e(a,o){return o===sh?a.mapping=Jr:o===rh&&(a.mapping=Kr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===sh||o===rh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Hh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ea=class extends Al{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wr=4,$f=[.125,.215,.35,.446,.526,.582],js=20,Gc=new ea,Jf=new fe,Wc=null,Xc=0,qc=0,Yc=!1,Js=(1+Math.sqrt(5))/2,Br=1/Js,Kf=[new O(-Js,Br,0),new O(Js,Br,0),new O(-Br,0,Js),new O(Br,0,Js),new O(0,Js,-Br),new O(0,Js,Br),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=Yc,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jr||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:yi,format:Fi,colorSpace:Cs,depthBuffer:!1},s=jf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G_(r)),this._blurMaterial=W_(r,t,e)}return s}_compileMaterial(t){let e=new on(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,n,s){let o=new Ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Jf),u.toneMapping=Es,u.autoClear=!1;let m=new Fe({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),v=new on(new gn,m),y=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,y=!0):(m.color.copy(Jf),y=!0);for(let p=0;p<6;p++){let R=p%3;R===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):R===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Jo(s,R*M,p>2?M:0,M,M),u.setRenderTarget(s),y&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Jr||t.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new on(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Jo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kf[(s-r-1)%Kf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new on(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*js-1),y=r/v,g=isFinite(r)?1+Math.floor(u*y):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);let p=[],R=0;for(let B=0;B<js;++B){let Z=B/y,C=Math.exp(-Z*Z/2);p.push(C),B===0?R+=C:B<g&&(R+=2*C)}for(let B=0;B<p.length;B++)p[B]=p[B]/R;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;let T=this._sizeLods[s],X=3*T*(s>M-Wr?s-M+Wr:0),U=4*(this._cubeSize-T);Jo(e,X,U,3*T,2*T),l.setRenderTarget(e),l.render(f,Gc)}};function G_(i){let t=[],e=[],n=[],s=i,r=i-Wr+1+$f.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Wr?l=$f[a-i+Wr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,v=6,y=3,g=2,p=1,R=new Float32Array(y*v*m),M=new Float32Array(g*v*m),T=new Float32Array(p*v*m);for(let U=0;U<m;U++){let B=U%3*2/3-1,Z=U>2?0:-1,C=[B,Z,0,B+2/3,Z,0,B+2/3,Z+1,0,B,Z,0,B+2/3,Z+1,0,B,Z+1,0];R.set(C,y*v*U),M.set(d,g*v*U);let E=[U,U,U,U,U,U];T.set(E,p*v*U)}let X=new ze;X.setAttribute("position",new ri(R,y)),X.setAttribute("uv",new ri(M,g)),X.setAttribute("faceIndex",new ri(T,p)),t.push(X),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jf(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function W_(i,t,e){let n=new Float32Array(js),s=new O(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Qf(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function td(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function X_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===sh||l===rh,u=l===Jr||l===Kr;if(c||u){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new na(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new na(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Du("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y_(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let y=d.morphAttributes[v];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)t.update(d[v],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let v in m){let y=m[v];for(let g=0,p=y.length;g<p;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(f){let d=[],m=f.index,v=f.attributes.position,y=0;if(m!==null){let R=m.array;y=m.version;for(let M=0,T=R.length;M<T;M+=3){let X=R[M+0],U=R[M+1],B=R[M+2];d.push(X,U,U,B,B,X)}}else if(v!==void 0){let R=v.array;y=v.version;for(let M=0,T=R.length/3-1;M<T;M+=3){let X=M+0,U=M+1,B=M+2;d.push(X,U,U,B,B,X)}}else return;let g=new(Jd(d)?wl:Tl)(d,1);g.version=y;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Z_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,d*a,v),e.update(m,n,v))}function u(d,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,v);let g=0;for(let p=0;p<v;p++)g+=m[p];e.update(g,n,1)}function f(d,m,v,y){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,m[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,y,0,v);let p=0;for(let R=0;R<v;R++)p+=m[R];for(let R=0;R<y.length;R++)e.update(p,n,y[R])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function $_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J_(i,t,e){let n=new WeakMap,s=new tn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],M=0;m===!0&&(M=1),v===!0&&(M=2),y===!0&&(M=3);let T=o.attributes.position.count*M,X=1;T>t.maxTextureSize&&(X=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let U=new Float32Array(T*X*4*f),B=new El(U,T,X,f);B.type=Zi,B.needsUpdate=!0;let Z=M*4;for(let E=0;E<f;E++){let z=g[E],it=p[E],Q=R[E],tt=T*X*4*E;for(let ot=0;ot<z.count;ot++){let L=ot*Z;m===!0&&(s.fromBufferAttribute(z,ot),U[tt+L+0]=s.x,U[tt+L+1]=s.y,U[tt+L+2]=s.z,U[tt+L+3]=0),v===!0&&(s.fromBufferAttribute(it,ot),U[tt+L+4]=s.x,U[tt+L+5]=s.y,U[tt+L+6]=s.z,U[tt+L+7]=0),y===!0&&(s.fromBufferAttribute(Q,ot),U[tt+L+8]=s.x,U[tt+L+9]=s.y,U[tt+L+10]=s.z,U[tt+L+11]=Q.itemSize===4?s.w:1)}}d={count:f,texture:B,size:new dt(T,X)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Cl=class extends ai{constructor(t,e,n,s,r,a,o,l,c,u=Yr){if(u!==Yr&&u!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Yr&&(n=nr),n===void 0&&u===Qr&&(n=jr),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tp=new ai,ed=new Cl(1,1),ep=new El,np=new Bh,ip=new Rl,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),En(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),En(e,n)}}function sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),En(e,n)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=$d,r=ed):r=tp,e.setTexture2D(t||r,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||np,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ip,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ep,s)}function _v(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function vv(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function xv(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function Mv(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ev(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bv(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tv(i,t){i.uniform1iv(this.addr,t)}function wv(i,t){i.uniform2iv(this.addr,t)}function Av(i,t){i.uniform3iv(this.addr,t)}function Rv(i,t){i.uniform4iv(this.addr,t)}function Cv(i,t){i.uniform1uiv(this.addr,t)}function Pv(i,t){i.uniform2uiv(this.addr,t)}function Iv(i,t){i.uniform3uiv(this.addr,t)}function Lv(i,t){i.uniform4uiv(this.addr,t)}function Dv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||tp,r[a])}function Uv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||np,r[a])}function Nv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ip,r[a])}function Fv(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ep,r[a])}function Ov(i){switch(i){case 5126:return vv;case 35664:return yv;case 35665:return xv;case 35666:return Mv;case 35674:return Sv;case 35675:return Ev;case 35676:return bv;case 5124:case 35670:return Tv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Fv}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_v(e.type)}},Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ov(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function Bv(i,t,e){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new kh(o,i,t):new Vh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gh(o),od(e,f)),e=f}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Bv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zv=37297,Hv=0;function kv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Vv(i){let t=Oe.getPrimaries(Oe.workingColorSpace),e=Oe.getPrimaries(i),n;switch(t===e?n="":t===vl&&e===_l?n="LinearDisplayP3ToLinearSRGB":t===_l&&e===vl&&(n="LinearSRGBToLinearDisplayP3"),i){case Cs:case Yl:return[n,"LinearTransferOETF"];case vi:case Lu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kv(i.getShaderSource(t),a)}else return s}function Gv(i,t){let e=Vv(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Wv(i,t){let e;switch(t){case xu:e="Linear";break;case Mu:e="Reinhard";break;case Su:e="OptimizedCineon";break;case Eu:e="ACESFilmic";break;case bu:e="AgX";break;case ja:e="Neutral";break;case Em:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function qv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ia(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(Zv,Jv)}var $v=new Map;function Jv(i,t){let e=ve[t];if(e===void 0){let n=$v.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wh(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Kv,jv)}function jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Qv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$p?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function ty(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case Kr:t="ENVMAP_TYPE_CUBE";break;case ql:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ey(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Kr&&(t="ENVMAP_MODE_REFRACTION"),t}function ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Od:t="ENVMAP_BLENDING_MULTIPLY";break;case Mm:t="ENVMAP_BLENDING_MIX";break;case Sm:t="ENVMAP_BLENDING_ADD";break}return t}function iy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qv(e),c=ty(e),u=ey(e),f=ny(e),d=iy(e),m=Xv(e),v=qv(r),y=s.createProgram(),g,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ia).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(g=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?ve.tonemapping_pars_fragment:"",e.toneMapping!==Es?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Wh(a),a=hd(a,e),a=ud(a,e),o=Wh(o),o=hd(o,e),o=ud(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=R+g+a,T=R+p+o,X=ld(s,s.VERTEX_SHADER,M),U=ld(s,s.FRAGMENT_SHADER,T);s.attachShader(y,X),s.attachShader(y,U),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function B(z){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(y).trim(),Q=s.getShaderInfoLog(X).trim(),tt=s.getShaderInfoLog(U).trim(),ot=!0,L=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,X,U);else{let _t=cd(s,X,"vertex"),st=cd(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+it+`
`+_t+`
`+st)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(Q===""||tt==="")&&(L=!1);L&&(z.diagnostics={runnable:ot,programLog:it,vertexShader:{log:Q,prefix:g},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(X),s.deleteShader(U),Z=new $r(s,y),C=Yv(s,y)}let Z;this.getUniforms=function(){return Z===void 0&&B(this),Z};let C;this.getAttributes=function(){return C===void 0&&B(this),C};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,zv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=X,this.fragmentShader=U,this}var ry=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qh(t),e.set(t,n)),n}},qh=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};function ay(i,t,e,n,s,r,a){let o=new bl,l=new Xh,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(C){return c.add(C),C===0?"uv":`uv${C}`}function g(C,E,z,it,Q){let tt=it.fog,ot=Q.geometry,L=C.isMeshStandardMaterial?it.environment:null,_t=(C.isMeshStandardMaterial?e:t).get(C.envMap||L),st=_t&&_t.mapping===ql?_t.image.height:null,Gt=v[C.type];C.precision!==null&&(m=s.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));let qt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Pt=qt!==void 0?qt.length:0,yt=0;ot.morphAttributes.position!==void 0&&(yt=1),ot.morphAttributes.normal!==void 0&&(yt=2),ot.morphAttributes.color!==void 0&&(yt=3);let Me,rt,bt,kt;if(Gt){let Re=qi[Gt];Me=Re.vertexShader,rt=Re.fragmentShader}else Me=C.vertexShader,rt=C.fragmentShader,l.update(C),bt=l.getVertexShaderID(C),kt=l.getFragmentShaderID(C);let It=i.getRenderTarget(),le=Q.isInstancedMesh===!0,ne=Q.isBatchedMesh===!0,oe=!!C.map,Se=!!C.matcap,w=!!_t,ut=!!C.aoMap,ft=!!C.lightMap,Ut=!!C.bumpMap,ct=!!C.normalMap,ie=!!C.displacementMap,Dt=!!C.emissiveMap,Ft=!!C.metalnessMap,D=!!C.roughnessMap,x=C.anisotropy>0,j=C.clearcoat>0,gt=C.dispersion>0,vt=C.iridescence>0,pt=C.sheen>0,Ot=C.transmission>0,Lt=x&&!!C.anisotropyMap,Wt=j&&!!C.clearcoatMap,de=j&&!!C.clearcoatNormalMap,St=j&&!!C.clearcoatRoughnessMap,Ht=vt&&!!C.iridescenceMap,xe=vt&&!!C.iridescenceThicknessMap,ce=pt&&!!C.sheenColorMap,Yt=pt&&!!C.sheenRoughnessMap,pe=!!C.specularMap,me=!!C.specularColorMap,Ke=!!C.specularIntensityMap,q=Ot&&!!C.transmissionMap,At=Ot&&!!C.thicknessMap,lt=!!C.gradientMap,ht=!!C.alphaMap,Ct=C.alphaTest>0,se=!!C.alphaHash,Te=!!C.extensions,je=Es;C.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(je=i.toneMapping);let _n={shaderID:Gt,shaderType:C.type,shaderName:C.name,vertexShader:Me,fragmentShader:rt,defines:C.defines,customVertexShaderID:bt,customFragmentShaderID:kt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:ne,batchingColor:ne&&Q._colorsTexture!==null,instancing:le,instancingColor:le&&Q.instanceColor!==null,instancingMorph:le&&Q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Cs,alphaToCoverage:!!C.alphaToCoverage,map:oe,matcap:Se,envMap:w,envMapMode:w&&_t.mapping,envMapCubeUVHeight:st,aoMap:ut,lightMap:ft,bumpMap:Ut,normalMap:ct,displacementMap:d&&ie,emissiveMap:Dt,normalMapObjectSpace:ct&&C.normalMapType===Am,normalMapTangentSpace:ct&&C.normalMapType===Zd,metalnessMap:Ft,roughnessMap:D,anisotropy:x,anisotropyMap:Lt,clearcoat:j,clearcoatMap:Wt,clearcoatNormalMap:de,clearcoatRoughnessMap:St,dispersion:gt,iridescence:vt,iridescenceMap:Ht,iridescenceThicknessMap:xe,sheen:pt,sheenColorMap:ce,sheenRoughnessMap:Yt,specularMap:pe,specularColorMap:me,specularIntensityMap:Ke,transmission:Ot,transmissionMap:q,thicknessMap:At,gradientMap:lt,opaque:C.transparent===!1&&C.blending===qr&&C.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ct,alphaHash:se,combine:C.combine,mapUv:oe&&y(C.map.channel),aoMapUv:ut&&y(C.aoMap.channel),lightMapUv:ft&&y(C.lightMap.channel),bumpMapUv:Ut&&y(C.bumpMap.channel),normalMapUv:ct&&y(C.normalMap.channel),displacementMapUv:ie&&y(C.displacementMap.channel),emissiveMapUv:Dt&&y(C.emissiveMap.channel),metalnessMapUv:Ft&&y(C.metalnessMap.channel),roughnessMapUv:D&&y(C.roughnessMap.channel),anisotropyMapUv:Lt&&y(C.anisotropyMap.channel),clearcoatMapUv:Wt&&y(C.clearcoatMap.channel),clearcoatNormalMapUv:de&&y(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&y(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&y(C.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&y(C.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&y(C.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&y(C.sheenRoughnessMap.channel),specularMapUv:pe&&y(C.specularMap.channel),specularColorMapUv:me&&y(C.specularColorMap.channel),specularIntensityMapUv:Ke&&y(C.specularIntensityMap.channel),transmissionMapUv:q&&y(C.transmissionMap.channel),thicknessMapUv:At&&y(C.thicknessMap.channel),alphaMapUv:ht&&y(C.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(ct||x),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!ot.attributes.uv&&(oe||ht),fog:!!tt,useFog:C.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Q.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:yt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:oe&&C.map.isVideoTexture===!0&&Oe.getTransfer(C.map.colorSpace)===Ye,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===cn,flipSided:C.side===Rn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Te&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&C.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function p(C){let E=[];if(C.shaderID?E.push(C.shaderID):(E.push(C.customVertexShaderID),E.push(C.customFragmentShaderID)),C.defines!==void 0)for(let z in C.defines)E.push(z),E.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(R(E,C),M(E,C),E.push(i.outputColorSpace)),E.push(C.customProgramCacheKey),E.join()}function R(C,E){C.push(E.precision),C.push(E.outputColorSpace),C.push(E.envMapMode),C.push(E.envMapCubeUVHeight),C.push(E.mapUv),C.push(E.alphaMapUv),C.push(E.lightMapUv),C.push(E.aoMapUv),C.push(E.bumpMapUv),C.push(E.normalMapUv),C.push(E.displacementMapUv),C.push(E.emissiveMapUv),C.push(E.metalnessMapUv),C.push(E.roughnessMapUv),C.push(E.anisotropyMapUv),C.push(E.clearcoatMapUv),C.push(E.clearcoatNormalMapUv),C.push(E.clearcoatRoughnessMapUv),C.push(E.iridescenceMapUv),C.push(E.iridescenceThicknessMapUv),C.push(E.sheenColorMapUv),C.push(E.sheenRoughnessMapUv),C.push(E.specularMapUv),C.push(E.specularColorMapUv),C.push(E.specularIntensityMapUv),C.push(E.transmissionMapUv),C.push(E.thicknessMapUv),C.push(E.combine),C.push(E.fogExp2),C.push(E.sizeAttenuation),C.push(E.morphTargetsCount),C.push(E.morphAttributeCount),C.push(E.numDirLights),C.push(E.numPointLights),C.push(E.numSpotLights),C.push(E.numSpotLightMaps),C.push(E.numHemiLights),C.push(E.numRectAreaLights),C.push(E.numDirLightShadows),C.push(E.numPointLightShadows),C.push(E.numSpotLightShadows),C.push(E.numSpotLightShadowsWithMaps),C.push(E.numLightProbes),C.push(E.shadowMapType),C.push(E.toneMapping),C.push(E.numClippingPlanes),C.push(E.numClipIntersection),C.push(E.depthPacking)}function M(C,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.doubleSided&&o.enable(10),E.flipSided&&o.enable(11),E.useDepthPacking&&o.enable(12),E.dithering&&o.enable(13),E.transmission&&o.enable(14),E.sheen&&o.enable(15),E.opaque&&o.enable(16),E.pointsUvs&&o.enable(17),E.decodeVideoTexture&&o.enable(18),E.alphaToCoverage&&o.enable(19),C.push(o.mask)}function T(C){let E=v[C.type],z;if(E){let it=qi[E];z=Ps.clone(it.uniforms)}else z=C.uniforms;return z}function X(C,E){let z;for(let it=0,Q=u.length;it<Q;it++){let tt=u[it];if(tt.cacheKey===E){z=tt,++z.usedTimes;break}}return z===void 0&&(z=new sy(i,E,C,r),u.push(z)),z}function U(C){if(--C.usedTimes===0){let E=u.indexOf(C);u[E]=u[u.length-1],u.pop(),C.destroy()}}function B(C){l.remove(C)}function Z(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:X,releaseProgram:U,releaseShaderCache:B,programs:u,dispose:Z}}function oy(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function ly(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,v,y,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:v,renderOrder:f.renderOrder,z:y,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=y,p.group=g),t++,p}function o(f,d,m,v,y,g){let p=a(f,d,m,v,y,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(f,d,m,v,y,g){let p=a(f,d,m,v,y,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||ly),n.length>1&&n.sort(d||pd),s.length>1&&s.sort(d||pd)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function cy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new md,i.set(n,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new fe};break;case"SpotLight":e={position:new O,direction:new O,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fy=0;function dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new hy,e=uy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Ve,a=new Ve;function o(c){let u=0,f=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,v=0,y=0,g=0,p=0,R=0,M=0,T=0,X=0,U=0,B=0;c.sort(dy);for(let C=0,E=c.length;C<E;C++){let z=c[C],it=z.color,Q=z.intensity,tt=z.distance,ot=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=it.r*Q,f+=it.g*Q,d+=it.b*Q;else if(z.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(z.sh.coefficients[L],Q);B++}else if(z.isDirectionalLight){let L=t.get(z);if(L.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let _t=z.shadow,st=e.get(z);st.shadowIntensity=_t.intensity,st.shadowBias=_t.bias,st.shadowNormalBias=_t.normalBias,st.shadowRadius=_t.radius,st.shadowMapSize=_t.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=z.shadow.matrix,R++}n.directional[m]=L,m++}else if(z.isSpotLight){let L=t.get(z);L.position.setFromMatrixPosition(z.matrixWorld),L.color.copy(it).multiplyScalar(Q),L.distance=tt,L.coneCos=Math.cos(z.angle),L.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),L.decay=z.decay,n.spot[y]=L;let _t=z.shadow;if(z.map&&(n.spotLightMap[X]=z.map,X++,_t.updateMatrices(z),z.castShadow&&U++),n.spotLightMatrix[y]=_t.matrix,z.castShadow){let st=e.get(z);st.shadowIntensity=_t.intensity,st.shadowBias=_t.bias,st.shadowNormalBias=_t.normalBias,st.shadowRadius=_t.radius,st.shadowMapSize=_t.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=ot,T++}y++}else if(z.isRectAreaLight){let L=t.get(z);L.color.copy(it).multiplyScalar(Q),L.halfWidth.set(z.width*.5,0,0),L.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=L,g++}else if(z.isPointLight){let L=t.get(z);if(L.color.copy(z.color).multiplyScalar(z.intensity),L.distance=z.distance,L.decay=z.decay,z.castShadow){let _t=z.shadow,st=e.get(z);st.shadowIntensity=_t.intensity,st.shadowBias=_t.bias,st.shadowNormalBias=_t.normalBias,st.shadowRadius=_t.radius,st.shadowMapSize=_t.mapSize,st.shadowCameraNear=_t.camera.near,st.shadowCameraFar=_t.camera.far,n.pointShadow[v]=st,n.pointShadowMap[v]=ot,n.pointShadowMatrix[v]=z.shadow.matrix,M++}n.point[v]=L,v++}else if(z.isHemisphereLight){let L=t.get(z);L.skyColor.copy(z.color).multiplyScalar(Q),L.groundColor.copy(z.groundColor).multiplyScalar(Q),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let Z=n.hash;(Z.directionalLength!==m||Z.pointLength!==v||Z.spotLength!==y||Z.rectAreaLength!==g||Z.hemiLength!==p||Z.numDirectionalShadows!==R||Z.numPointShadows!==M||Z.numSpotShadows!==T||Z.numSpotMaps!==X||Z.numLightProbes!==B)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=T+X-U,n.spotLightMap.length=X,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=B,Z.directionalLength=m,Z.pointLength=v,Z.spotLength=y,Z.rectAreaLength=g,Z.hemiLength=p,Z.numDirectionalShadows=R,Z.numPointShadows=M,Z.numSpotShadows=T,Z.numSpotMaps=X,Z.numLightProbes=B,n.version=fy++)}function l(c,u){let f=0,d=0,m=0,v=0,y=0,g=u.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){let M=c[p];if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function gd(i){let t=new py(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function my(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gd(i),t.set(s,[o])):r>=a.length?(o=new gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yh=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zh=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`;function vy(i,t,e){let n=new Oa,s=new dt,r=new dt,a=new tn,o=new Yh({depthPacking:wm}),l=new Zh,c={},u=e.maxTextureSize,f={[Ts]:Rn,[Rn]:Ts,[cn]:cn},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:gy,fragmentShader:_y}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new ze;v.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new on(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fd;let p=this.type;this.render=function(U,B,Z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;let C=i.getRenderTarget(),E=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),it=i.state;it.setBlending($i),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let Q=p!==os&&this.type===os,tt=p===os&&this.type!==os;for(let ot=0,L=U.length;ot<L;ot++){let _t=U[ot],st=_t.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let Gt=st.getFrameExtents();if(s.multiply(Gt),r.copy(st.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Gt.x),s.x=r.x*Gt.x,st.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Gt.y),s.y=r.y*Gt.y,st.mapSize.y=r.y)),st.map===null||Q===!0||tt===!0){let Pt=this.type!==os?{minFilter:si,magFilter:si}:{};st.map!==null&&st.map.dispose(),st.map=new Dn(s.x,s.y,Pt),st.map.texture.name=_t.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();let qt=st.getViewportCount();for(let Pt=0;Pt<qt;Pt++){let yt=st.getViewport(Pt);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),it.viewport(a),st.updateMatrices(_t,Pt),n=st.getFrustum(),T(B,Z,st.camera,_t,this.type)}st.isPointLightShadow!==!0&&this.type===os&&R(st,Z),st.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,z)};function R(U,B){let Z=t.update(y);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Dn(s.x,s.y)),d.uniforms.shadow_pass.value=U.map.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(B,null,Z,d,y,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(B,null,Z,m,y,null)}function M(U,B,Z,C){let E=null,z=Z.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(z!==void 0)E=z;else if(E=Z.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let it=E.uuid,Q=B.uuid,tt=c[it];tt===void 0&&(tt={},c[it]=tt);let ot=tt[Q];ot===void 0&&(ot=E.clone(),tt[Q]=ot,B.addEventListener("dispose",X)),E=ot}if(E.visible=B.visible,E.wireframe=B.wireframe,C===os?E.side=B.shadowSide!==null?B.shadowSide:B.side:E.side=B.shadowSide!==null?B.shadowSide:f[B.side],E.alphaMap=B.alphaMap,E.alphaTest=B.alphaTest,E.map=B.map,E.clipShadows=B.clipShadows,E.clippingPlanes=B.clippingPlanes,E.clipIntersection=B.clipIntersection,E.displacementMap=B.displacementMap,E.displacementScale=B.displacementScale,E.displacementBias=B.displacementBias,E.wireframeLinewidth=B.wireframeLinewidth,E.linewidth=B.linewidth,Z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let it=i.properties.get(E);it.light=Z}return E}function T(U,B,Z,C,E){if(U.visible===!1)return;if(U.layers.test(B.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&E===os)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,U.matrixWorld);let Q=t.update(U),tt=U.material;if(Array.isArray(tt)){let ot=Q.groups;for(let L=0,_t=ot.length;L<_t;L++){let st=ot[L],Gt=tt[st.materialIndex];if(Gt&&Gt.visible){let qt=M(U,Gt,C,E);U.onBeforeShadow(i,U,B,Z,Q,qt,st),i.renderBufferDirect(Z,null,Q,qt,U,st),U.onAfterShadow(i,U,B,Z,Q,qt,st)}}}else if(tt.visible){let ot=M(U,tt,C,E);U.onBeforeShadow(i,U,B,Z,Q,ot,null),i.renderBufferDirect(Z,null,Q,ot,U,null),U.onAfterShadow(i,U,B,Z,Q,ot,null)}}let it=U.children;for(let Q=0,tt=it.length;Q<tt;Q++)T(it[Q],B,Z,C,E)}function X(U){U.target.removeEventListener("dispose",X);for(let Z in c){let C=c[Z],E=U.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function yy(i){function t(){let q=!1,At=new tn,lt=null,ht=new tn(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!q&&(i.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){q=Ct},setClear:function(Ct,se,Te,je,_n){_n===!0&&(Ct*=je,se*=je,Te*=je),At.set(Ct,se,Te,je),ht.equals(At)===!1&&(i.clearColor(Ct,se,Te,je),ht.copy(At))},reset:function(){q=!1,lt=null,ht.set(-1,0,0,0)}}}function e(){let q=!1,At=null,lt=null,ht=null;return{setTest:function(Ct){Ct?kt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Ct){At!==Ct&&!q&&(i.depthMask(Ct),At=Ct)},setFunc:function(Ct){if(lt!==Ct){switch(Ct){case pm:i.depthFunc(i.NEVER);break;case mm:i.depthFunc(i.ALWAYS);break;case gm:i.depthFunc(i.LESS);break;case pl:i.depthFunc(i.LEQUAL);break;case _m:i.depthFunc(i.EQUAL);break;case vm:i.depthFunc(i.GEQUAL);break;case ym:i.depthFunc(i.GREATER);break;case xm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Ct}},setLocked:function(Ct){q=Ct},setClear:function(Ct){ht!==Ct&&(i.clearDepth(Ct),ht=Ct)},reset:function(){q=!1,At=null,lt=null,ht=null}}}function n(){let q=!1,At=null,lt=null,ht=null,Ct=null,se=null,Te=null,je=null,_n=null;return{setTest:function(Re){q||(Re?kt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Re){At!==Re&&!q&&(i.stencilMask(Re),At=Re)},setFunc:function(Re,Fn,Qn){(lt!==Re||ht!==Fn||Ct!==Qn)&&(i.stencilFunc(Re,Fn,Qn),lt=Re,ht=Fn,Ct=Qn)},setOp:function(Re,Fn,Qn){(se!==Re||Te!==Fn||je!==Qn)&&(i.stencilOp(Re,Fn,Qn),se=Re,Te=Fn,je=Qn)},setLocked:function(Re){q=Re},setClear:function(Re){_n!==Re&&(i.clearStencil(Re),_n=Re)},reset:function(){q=!1,At=null,lt=null,ht=null,Ct=null,se=null,Te=null,je=null,_n=null}}}let s=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,d=[],m=null,v=!1,y=null,g=null,p=null,R=null,M=null,T=null,X=null,U=new fe(0,0,0),B=0,Z=!1,C=null,E=null,z=null,it=null,Q=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,L=0,_t=i.getParameter(i.VERSION);_t.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(_t)[1]),ot=L>=1):_t.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(_t)[1]),ot=L>=2);let st=null,Gt={},qt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),yt=new tn().fromArray(qt),Me=new tn().fromArray(Pt);function rt(q,At,lt,ht){let Ct=new Uint8Array(4),se=i.createTexture();i.bindTexture(q,se),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<lt;Te++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(At+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return se}let bt={};bt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),kt(i.DEPTH_TEST),r.setFunc(pl),Ut(!1),ct(Sf),kt(i.CULL_FACE),ut($i);function kt(q){c[q]!==!0&&(i.enable(q),c[q]=!0)}function It(q){c[q]!==!1&&(i.disable(q),c[q]=!1)}function le(q,At){return u[q]!==At?(i.bindFramebuffer(q,At),u[q]=At,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function ne(q,At){let lt=d,ht=!1;if(q){lt=f.get(At),lt===void 0&&(lt=[],f.set(At,lt));let Ct=q.textures;if(lt.length!==Ct.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Te=Ct.length;se<Te;se++)lt[se]=i.COLOR_ATTACHMENT0+se;lt.length=Ct.length,ht=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(lt)}function oe(q){return m!==q?(i.useProgram(q),m=q,!0):!1}let Se={[Ks]:i.FUNC_ADD,[Kp]:i.FUNC_SUBTRACT,[jp]:i.FUNC_REVERSE_SUBTRACT};Se[Qp]=i.MIN,Se[tm]=i.MAX;let w={[em]:i.ZERO,[nm]:i.ONE,[im]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[cm]:i.SRC_ALPHA_SATURATE,[om]:i.DST_COLOR,[rm]:i.DST_ALPHA,[sm]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[lm]:i.ONE_MINUS_DST_COLOR,[am]:i.ONE_MINUS_DST_ALPHA,[hm]:i.CONSTANT_COLOR,[um]:i.ONE_MINUS_CONSTANT_COLOR,[fm]:i.CONSTANT_ALPHA,[dm]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(q,At,lt,ht,Ct,se,Te,je,_n,Re){if(q===$i){v===!0&&(It(i.BLEND),v=!1);return}if(v===!1&&(kt(i.BLEND),v=!0),q!==Jp){if(q!==y||Re!==Z){if((g!==Ks||M!==Ks)&&(i.blendEquation(i.FUNC_ADD),g=Ks,M=Ks),Re)switch(q){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case en:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}p=null,R=null,T=null,X=null,U.set(0,0,0),B=0,y=q,Z=Re}return}Ct=Ct||At,se=se||lt,Te=Te||ht,(At!==g||Ct!==M)&&(i.blendEquationSeparate(Se[At],Se[Ct]),g=At,M=Ct),(lt!==p||ht!==R||se!==T||Te!==X)&&(i.blendFuncSeparate(w[lt],w[ht],w[se],w[Te]),p=lt,R=ht,T=se,X=Te),(je.equals(U)===!1||_n!==B)&&(i.blendColor(je.r,je.g,je.b,_n),U.copy(je),B=_n),y=q,Z=!1}function ft(q,At){q.side===cn?It(i.CULL_FACE):kt(i.CULL_FACE);let lt=q.side===Rn;At&&(lt=!lt),Ut(lt),q.blending===qr&&q.transparent===!1?ut($i):ut(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),s.setMask(q.colorWrite);let ht=q.stencilWrite;a.setTest(ht),ht&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Dt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?kt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(q){C!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),C=q)}function ct(q){q!==Yp?(kt(i.CULL_FACE),q!==E&&(q===Sf?i.cullFace(i.BACK):q===Zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),E=q}function ie(q){q!==z&&(ot&&i.lineWidth(q),z=q)}function Dt(q,At,lt){q?(kt(i.POLYGON_OFFSET_FILL),(it!==At||Q!==lt)&&(i.polygonOffset(At,lt),it=At,Q=lt)):It(i.POLYGON_OFFSET_FILL)}function Ft(q){q?kt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function D(q){q===void 0&&(q=i.TEXTURE0+tt-1),st!==q&&(i.activeTexture(q),st=q)}function x(q,At,lt){lt===void 0&&(st===null?lt=i.TEXTURE0+tt-1:lt=st);let ht=Gt[lt];ht===void 0&&(ht={type:void 0,texture:void 0},Gt[lt]=ht),(ht.type!==q||ht.texture!==At)&&(st!==lt&&(i.activeTexture(lt),st=lt),i.bindTexture(q,At||bt[q]),ht.type=q,ht.texture=At)}function j(){let q=Gt[st];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ce(q){yt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),yt.copy(q))}function Yt(q){Me.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),Me.copy(q))}function pe(q,At){let lt=l.get(At);lt===void 0&&(lt=new WeakMap,l.set(At,lt));let ht=lt.get(q);ht===void 0&&(ht=i.getUniformBlockIndex(At,q.name),lt.set(q,ht))}function me(q,At){let ht=l.get(At).get(q);o.get(At)!==ht&&(i.uniformBlockBinding(At,ht,q.__bindingPointIndex),o.set(At,ht))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},st=null,Gt={},u={},f=new WeakMap,d=[],m=null,v=!1,y=null,g=null,p=null,R=null,M=null,T=null,X=null,U=new fe(0,0,0),B=0,Z=!1,C=null,E=null,z=null,it=null,Q=null,yt.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:kt,disable:It,bindFramebuffer:le,drawBuffers:ne,useProgram:oe,setBlending:ut,setMaterial:ft,setFlipSided:Ut,setCullFace:ct,setLineWidth:ie,setPolygonOffset:Dt,setScissorTest:Ft,activeTexture:D,bindTexture:x,unbindTexture:j,compressedTexImage2D:gt,compressedTexImage3D:vt,texImage2D:Ht,texImage3D:xe,updateUBOMapping:pe,uniformBlockBinding:me,texStorage2D:de,texStorage3D:St,texSubImage2D:pt,texSubImage3D:Ot,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Wt,scissor:ce,viewport:Yt,reset:Ke}}function _d(i,t,e,n){let s=xy(n);switch(e){case Vd:return i*t;case Wd:return i*t;case Xd:return i*t*2;case Ru:return i*t/s.components*s.byteLength;case Cu:return i*t/s.components*s.byteLength;case qd:return i*t*2/s.components*s.byteLength;case Pu:return i*t*2/s.components*s.byteLength;case Gd:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case Iu:return i*t*4/s.components*s.byteLength;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:case uh:return Math.max(i,16)*Math.max(t,8)/4;case lh:case hh:return Math.max(i,8)*Math.max(t,8)/2;case fh:case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yd:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xy(i){switch(i){case us:case zd:return{byteLength:1,components:1};case Na:case Hd:case yi:return{byteLength:2,components:1};case wu:case Au:return{byteLength:2,components:4};case nr:case Tu:case Zi:return{byteLength:4,components:1};case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function My(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,x){return m?new OffscreenCanvas(D,x):Ml("canvas")}function y(D,x,j){let gt=1,vt=Ft(D);if((vt.width>j||vt.height>j)&&(gt=j/Math.max(vt.width,vt.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pt=Math.floor(gt*vt.width),Ot=Math.floor(gt*vt.height);f===void 0&&(f=v(pt,Ot));let Lt=x?v(pt,Ot):f;return Lt.width=pt,Lt.height=Ot,Lt.getContext("2d").drawImage(D,0,0,pt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+pt+"x"+Ot+")."),Lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),D;return D}function g(D){return D.generateMipmaps&&D.minFilter!==si&&D.minFilter!==Ni}function p(D){i.generateMipmap(D)}function R(D,x,j,gt,vt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pt=x;if(x===i.RED&&(j===i.FLOAT&&(pt=i.R32F),j===i.HALF_FLOAT&&(pt=i.R16F),j===i.UNSIGNED_BYTE&&(pt=i.R8)),x===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(pt=i.R8UI),j===i.UNSIGNED_SHORT&&(pt=i.R16UI),j===i.UNSIGNED_INT&&(pt=i.R32UI),j===i.BYTE&&(pt=i.R8I),j===i.SHORT&&(pt=i.R16I),j===i.INT&&(pt=i.R32I)),x===i.RG&&(j===i.FLOAT&&(pt=i.RG32F),j===i.HALF_FLOAT&&(pt=i.RG16F),j===i.UNSIGNED_BYTE&&(pt=i.RG8)),x===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(pt=i.RG8UI),j===i.UNSIGNED_SHORT&&(pt=i.RG16UI),j===i.UNSIGNED_INT&&(pt=i.RG32UI),j===i.BYTE&&(pt=i.RG8I),j===i.SHORT&&(pt=i.RG16I),j===i.INT&&(pt=i.RG32I)),x===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),x===i.RGBA){let Ot=vt?gl:Oe.getTransfer(gt);j===i.FLOAT&&(pt=i.RGBA32F),j===i.HALF_FLOAT&&(pt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(pt=Ot===Ye?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function M(D,x){let j;return D?x===null||x===nr||x===jr?j=i.DEPTH24_STENCIL8:x===Zi?j=i.DEPTH32F_STENCIL8:x===Na&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===nr||x===jr?j=i.DEPTH_COMPONENT24:x===Zi?j=i.DEPTH_COMPONENT32F:x===Na&&(j=i.DEPTH_COMPONENT16),j}function T(D,x){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==Ni?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function X(D){let x=D.target;x.removeEventListener("dispose",X),B(x),x.isVideoTexture&&u.delete(x)}function U(D){let x=D.target;x.removeEventListener("dispose",U),C(x)}function B(D){let x=n.get(D);if(x.__webglInit===void 0)return;let j=D.source,gt=d.get(j);if(gt){let vt=gt[x.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&Z(D),Object.keys(gt).length===0&&d.delete(j)}n.remove(D)}function Z(D){let x=n.get(D);i.deleteTexture(x.__webglTexture);let j=D.source,gt=d.get(j);delete gt[x.__cacheKey],a.memory.textures--}function C(D){let x=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(x.__webglFramebuffer[gt]))for(let vt=0;vt<x.__webglFramebuffer[gt].length;vt++)i.deleteFramebuffer(x.__webglFramebuffer[gt][vt]);else i.deleteFramebuffer(x.__webglFramebuffer[gt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[gt])}else{if(Array.isArray(x.__webglFramebuffer))for(let gt=0;gt<x.__webglFramebuffer.length;gt++)i.deleteFramebuffer(x.__webglFramebuffer[gt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let gt=0;gt<x.__webglColorRenderbuffer.length;gt++)x.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[gt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=D.textures;for(let gt=0,vt=j.length;gt<vt;gt++){let pt=n.get(j[gt]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(j[gt])}n.remove(D)}let E=0;function z(){E=0}function it(){let D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function Q(D){let x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function tt(D,x){let j=n.get(D);if(D.isVideoTexture&&ie(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){let gt=D.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(j,D,x);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+x)}function ot(D,x){let j=n.get(D);if(D.version>0&&j.__version!==D.version){Me(j,D,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+x)}function L(D,x){let j=n.get(D);if(D.version>0&&j.__version!==D.version){Me(j,D,x);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+x)}function _t(D,x){let j=n.get(D);if(D.version>0&&j.__version!==D.version){rt(j,D,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+x)}let st={[ah]:i.REPEAT,[Qs]:i.CLAMP_TO_EDGE,[oh]:i.MIRRORED_REPEAT},Gt={[si]:i.NEAREST,[bm]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[Ni]:i.LINEAR,[Mc]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},qt={[Rm]:i.NEVER,[Um]:i.ALWAYS,[Cm]:i.LESS,[$d]:i.LEQUAL,[Pm]:i.EQUAL,[Dm]:i.GEQUAL,[Im]:i.GREATER,[Lm]:i.NOTEQUAL};function Pt(D,x){if(x.type===Zi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ni||x.magFilter===Mc||x.magFilter===Co||x.magFilter===tr||x.minFilter===Ni||x.minFilter===Mc||x.minFilter===Co||x.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,st[x.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[x.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[x.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Gt[x.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Gt[x.minFilter]),x.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,qt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===si||x.minFilter!==Co&&x.minFilter!==tr||x.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function yt(D,x){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",X));let gt=x.source,vt=d.get(gt);vt===void 0&&(vt={},d.set(gt,vt));let pt=Q(x);if(pt!==D.__cacheKey){vt[pt]===void 0&&(vt[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),vt[pt].usedTimes++;let Ot=vt[D.__cacheKey];Ot!==void 0&&(vt[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&Z(x)),D.__cacheKey=pt,D.__webglTexture=vt[pt].texture}return j}function Me(D,x,j){let gt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(gt=i.TEXTURE_3D);let vt=yt(D,x),pt=x.source;e.bindTexture(gt,D.__webglTexture,i.TEXTURE0+j);let Ot=n.get(pt);if(pt.version!==Ot.__version||vt===!0){e.activeTexture(i.TEXTURE0+j);let Lt=Oe.getPrimaries(Oe.workingColorSpace),Wt=x.colorSpace===Ss?null:Oe.getPrimaries(x.colorSpace),de=x.colorSpace===Ss||Lt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let St=y(x.image,!1,s.maxTextureSize);St=Dt(x,St);let Ht=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),ce=R(x.internalFormat,Ht,xe,x.colorSpace,x.isVideoTexture);Pt(gt,x);let Yt,pe=x.mipmaps,me=x.isVideoTexture!==!0,Ke=Ot.__version===void 0||vt===!0,q=pt.dataReady,At=T(x,St);if(x.isDepthTexture)ce=M(x.format===Qr,x.type),Ke&&(me?e.texStorage2D(i.TEXTURE_2D,1,ce,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,ce,St.width,St.height,0,Ht,xe,null));else if(x.isDataTexture)if(pe.length>0){me&&Ke&&e.texStorage2D(i.TEXTURE_2D,At,ce,pe[0].width,pe[0].height);for(let lt=0,ht=pe.length;lt<ht;lt++)Yt=pe[lt],me?q&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Yt.width,Yt.height,Ht,xe,Yt.data):e.texImage2D(i.TEXTURE_2D,lt,ce,Yt.width,Yt.height,0,Ht,xe,Yt.data);x.generateMipmaps=!1}else me?(Ke&&e.texStorage2D(i.TEXTURE_2D,At,ce,St.width,St.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Ht,xe,St.data)):e.texImage2D(i.TEXTURE_2D,0,ce,St.width,St.height,0,Ht,xe,St.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){me&&Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ce,pe[0].width,pe[0].height,St.depth);for(let lt=0,ht=pe.length;lt<ht;lt++)if(Yt=pe[lt],x.format!==Fi)if(Ht!==null)if(me){if(q)if(x.layerUpdates.size>0){let Ct=_d(Yt.width,Yt.height,x.format,x.type);for(let se of x.layerUpdates){let Te=Yt.data.subarray(se*Ct/Yt.data.BYTES_PER_ELEMENT,(se+1)*Ct/Yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,se,Yt.width,Yt.height,1,Ht,Te,0,0)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Yt.width,Yt.height,St.depth,Ht,Yt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,ce,Yt.width,Yt.height,St.depth,0,Yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,Yt.width,Yt.height,St.depth,Ht,xe,Yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,ce,Yt.width,Yt.height,St.depth,0,Ht,xe,Yt.data)}else{me&&Ke&&e.texStorage2D(i.TEXTURE_2D,At,ce,pe[0].width,pe[0].height);for(let lt=0,ht=pe.length;lt<ht;lt++)Yt=pe[lt],x.format!==Fi?Ht!==null?me?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,Yt.width,Yt.height,Ht,Yt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,ce,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?q&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Yt.width,Yt.height,Ht,xe,Yt.data):e.texImage2D(i.TEXTURE_2D,lt,ce,Yt.width,Yt.height,0,Ht,xe,Yt.data)}else if(x.isDataArrayTexture)if(me){if(Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ce,St.width,St.height,St.depth),q)if(x.layerUpdates.size>0){let lt=_d(St.width,St.height,x.format,x.type);for(let ht of x.layerUpdates){let Ct=St.data.subarray(ht*lt/St.data.BYTES_PER_ELEMENT,(ht+1)*lt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,St.width,St.height,1,Ht,xe,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ht,xe,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,St.width,St.height,St.depth,0,Ht,xe,St.data);else if(x.isData3DTexture)me?(Ke&&e.texStorage3D(i.TEXTURE_3D,At,ce,St.width,St.height,St.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ht,xe,St.data)):e.texImage3D(i.TEXTURE_3D,0,ce,St.width,St.height,St.depth,0,Ht,xe,St.data);else if(x.isFramebufferTexture){if(Ke)if(me)e.texStorage2D(i.TEXTURE_2D,At,ce,St.width,St.height);else{let lt=St.width,ht=St.height;for(let Ct=0;Ct<At;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,ce,lt,ht,0,Ht,xe,null),lt>>=1,ht>>=1}}else if(pe.length>0){if(me&&Ke){let lt=Ft(pe[0]);e.texStorage2D(i.TEXTURE_2D,At,ce,lt.width,lt.height)}for(let lt=0,ht=pe.length;lt<ht;lt++)Yt=pe[lt],me?q&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ht,xe,Yt):e.texImage2D(i.TEXTURE_2D,lt,ce,Ht,xe,Yt);x.generateMipmaps=!1}else if(me){if(Ke){let lt=Ft(St);e.texStorage2D(i.TEXTURE_2D,At,ce,lt.width,lt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,xe,St)}else e.texImage2D(i.TEXTURE_2D,0,ce,Ht,xe,St);g(x)&&p(gt),Ot.__version=pt.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function rt(D,x,j){if(x.image.length!==6)return;let gt=yt(D,x),vt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);let pt=n.get(vt);if(vt.version!==pt.__version||gt===!0){e.activeTexture(i.TEXTURE0+j);let Ot=Oe.getPrimaries(Oe.workingColorSpace),Lt=x.colorSpace===Ss?null:Oe.getPrimaries(x.colorSpace),Wt=x.colorSpace===Ss||Ot===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let de=x.isCompressedTexture||x.image[0].isCompressedTexture,St=x.image[0]&&x.image[0].isDataTexture,Ht=[];for(let ht=0;ht<6;ht++)!de&&!St?Ht[ht]=y(x.image[ht],!0,s.maxCubemapSize):Ht[ht]=St?x.image[ht].image:x.image[ht],Ht[ht]=Dt(x,Ht[ht]);let xe=Ht[0],ce=r.convert(x.format,x.colorSpace),Yt=r.convert(x.type),pe=R(x.internalFormat,ce,Yt,x.colorSpace),me=x.isVideoTexture!==!0,Ke=pt.__version===void 0||gt===!0,q=vt.dataReady,At=T(x,xe);Pt(i.TEXTURE_CUBE_MAP,x);let lt;if(de){me&&Ke&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,pe,xe.width,xe.height);for(let ht=0;ht<6;ht++){lt=Ht[ht].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){let se=lt[Ct];x.format!==Fi?ce!==null?me?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,se.width,se.height,ce,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,pe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,se.width,se.height,ce,Yt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,pe,se.width,se.height,0,ce,Yt,se.data)}}}else{if(lt=x.mipmaps,me&&Ke){lt.length>0&&At++;let ht=Ft(Ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,pe,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(St){me?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ht[ht].width,Ht[ht].height,ce,Yt,Ht[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,pe,Ht[ht].width,Ht[ht].height,0,ce,Yt,Ht[ht].data);for(let Ct=0;Ct<lt.length;Ct++){let Te=lt[Ct].image[ht].image;me?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,Te.width,Te.height,ce,Yt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,pe,Te.width,Te.height,0,ce,Yt,Te.data)}}else{me?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ce,Yt,Ht[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,pe,ce,Yt,Ht[ht]);for(let Ct=0;Ct<lt.length;Ct++){let se=lt[Ct];me?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,ce,Yt,se.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,pe,ce,Yt,se.image[ht])}}}g(x)&&p(i.TEXTURE_CUBE_MAP),pt.__version=vt.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function bt(D,x,j,gt,vt,pt){let Ot=r.convert(j.format,j.colorSpace),Lt=r.convert(j.type),Wt=R(j.internalFormat,Ot,Lt,j.colorSpace);if(!n.get(x).__hasExternalTextures){let St=Math.max(1,x.width>>pt),Ht=Math.max(1,x.height>>pt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,pt,Wt,St,Ht,x.depth,0,Ot,Lt,null):e.texImage2D(vt,pt,Wt,St,Ht,0,Ot,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,vt,n.get(j).__webglTexture,0,Ut(x)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,vt,n.get(j).__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(D,x,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),x.depthBuffer){let gt=x.depthTexture,vt=gt&&gt.isDepthTexture?gt.type:null,pt=M(x.stencilBuffer,vt),Ot=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=Ut(x);ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,pt,x.width,x.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,D)}else{let gt=x.textures;for(let vt=0;vt<gt.length;vt++){let pt=gt[vt],Ot=r.convert(pt.format,pt.colorSpace),Lt=r.convert(pt.type),Wt=R(pt.internalFormat,Ot,Lt,pt.colorSpace),de=Ut(x);j&&ct(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Wt,x.width,x.height):ct(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Wt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(D,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),tt(x.depthTexture,0);let gt=n.get(x.depthTexture).__webglTexture,vt=Ut(x);if(x.depthTexture.format===Yr)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(x.depthTexture.format===Qr)ct(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function le(D){let x=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!x.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");It(x.__webglFramebuffer,D)}else if(j){x.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[gt]),x.__webglDepthbuffer[gt]=i.createRenderbuffer(),kt(x.__webglDepthbuffer[gt],D,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),kt(x.__webglDepthbuffer,D,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(D,x,j){let gt=n.get(D);x!==void 0&&bt(gt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&le(D)}function oe(D){let x=D.texture,j=n.get(D),gt=n.get(x);D.addEventListener("dispose",U);let vt=D.textures,pt=D.isWebGLCubeRenderTarget===!0,Ot=vt.length>1;if(Ot||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=x.version,a.memory.textures++),pt){j.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(x.mipmaps&&x.mipmaps.length>0){j.__webglFramebuffer[Lt]=[];for(let Wt=0;Wt<x.mipmaps.length;Wt++)j.__webglFramebuffer[Lt][Wt]=i.createFramebuffer()}else j.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){j.__webglFramebuffer=[];for(let Lt=0;Lt<x.mipmaps.length;Lt++)j.__webglFramebuffer[Lt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Lt=0,Wt=vt.length;Lt<Wt;Lt++){let de=n.get(vt[Lt]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ct(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Lt=0;Lt<vt.length;Lt++){let Wt=vt[Lt];j.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Lt]);let de=r.convert(Wt.format,Wt.colorSpace),St=r.convert(Wt.type),Ht=R(Wt.internalFormat,de,St,Wt.colorSpace,D.isXRRenderTarget===!0),xe=Ut(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Ht,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,x);for(let Lt=0;Lt<6;Lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Wt=0;Wt<x.mipmaps.length;Wt++)bt(j.__webglFramebuffer[Lt][Wt],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Wt);else bt(j.__webglFramebuffer[Lt],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);g(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Lt=0,Wt=vt.length;Lt<Wt;Lt++){let de=vt[Lt],St=n.get(de);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),Pt(i.TEXTURE_2D,de),bt(j.__webglFramebuffer,D,de,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),g(de)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,gt.__webglTexture),Pt(Lt,x),x.mipmaps&&x.mipmaps.length>0)for(let Wt=0;Wt<x.mipmaps.length;Wt++)bt(j.__webglFramebuffer[Wt],D,x,i.COLOR_ATTACHMENT0,Lt,Wt);else bt(j.__webglFramebuffer,D,x,i.COLOR_ATTACHMENT0,Lt,0);g(x)&&p(Lt),e.unbindTexture()}D.depthBuffer&&le(D)}function Se(D){let x=D.textures;for(let j=0,gt=x.length;j<gt;j++){let vt=x[j];if(g(vt)){let pt=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ot=n.get(vt).__webglTexture;e.bindTexture(pt,Ot),p(pt),e.unbindTexture()}}}let w=[],ut=[];function ft(D){if(D.samples>0){if(ct(D)===!1){let x=D.textures,j=D.width,gt=D.height,vt=i.COLOR_BUFFER_BIT,pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(D),Lt=x.length>1;if(Lt)for(let Wt=0;Wt<x.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Wt=0;Wt<x.length;Wt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Wt]);let de=n.get(x[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,j,gt,0,0,j,gt,vt,i.NEAREST),l===!0&&(w.length=0,ut.length=0,w.push(i.COLOR_ATTACHMENT0+Wt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(w.push(pt),ut.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,w))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let Wt=0;Wt<x.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Wt]);let de=n.get(x[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let x=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ut(D){return Math.min(s.maxSamples,D.samples)}function ct(D){let x=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ie(D){let x=a.render.frame;u.get(D)!==x&&(u.set(D,x),D.update())}function Dt(D,x){let j=D.colorSpace,gt=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Cs&&j!==Ss&&(Oe.getTransfer(j)===Ye?(gt!==Fi||vt!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),x}function Ft(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=z,this.setTexture2D=tt,this.setTexture2DArray=ot,this.setTexture3D=L,this.setTextureCube=_t,this.rebindTextures=ne,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ct}function Sy(i,t){function e(n,s=Ss){let r,a=Oe.getTransfer(s);if(n===us)return i.UNSIGNED_BYTE;if(n===wu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zd)return i.BYTE;if(n===Hd)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===Tu)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===Zi)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Vd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===Fi)return i.RGBA;if(n===Wd)return i.LUMINANCE;if(n===Xd)return i.LUMINANCE_ALPHA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===Qr)return i.DEPTH_STENCIL;if(n===Ru)return i.RED;if(n===Cu)return i.RED_INTEGER;if(n===qd)return i.RG;if(n===Pu)return i.RG_INTEGER;if(n===Iu)return i.RGBA_INTEGER;if(n===cl||n===hl||n===ul||n===fl)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lh||n===ch||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fh||n===dh||n===ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fh||n===dh)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ph)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mh||n===gh||n===_h||n===vh||n===yh||n===xh||n===Mh||n===Sh||n===Eh||n===bh||n===Th||n===wh||n===Ah||n===Rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_h)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Th)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===Ch||n===Ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yd||n===Ih||n===Lh||n===Dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $h=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ae=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ey={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ey)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ai,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:by,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new on(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends ws{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,v=null,y=new Jh,g=e.getContextAttributes(),p=null,R=null,M=[],T=[],X=new dt,U=null,B=new Ln;B.layers.enable(1),B.viewport=new tn;let Z=new Ln;Z.layers.enable(2),Z.viewport=new tn;let C=[B,Z],E=new $h;E.layers.enable(1),E.layers.enable(2);let z=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let bt=M[rt];return bt===void 0&&(bt=new La,M[rt]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(rt){let bt=M[rt];return bt===void 0&&(bt=new La,M[rt]=bt),bt.getGripSpace()},this.getHand=function(rt){let bt=M[rt];return bt===void 0&&(bt=new La,M[rt]=bt),bt.getHandSpace()};function Q(rt){let bt=T.indexOf(rt.inputSource);if(bt===-1)return;let kt=M[bt];kt!==void 0&&(kt.update(rt.inputSource,rt.frame,c||a),kt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function tt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ot);for(let rt=0;rt<M.length;rt++){let bt=T[rt];bt!==null&&(T[rt]=null,M[rt].disconnect(bt))}z=null,it=null,y.reset(),t.setRenderTarget(p),m=null,d=null,f=null,s=null,R=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(X.width,X.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ot),g.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(X),s.renderState.layers===void 0){let bt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new Dn(m.framebufferWidth,m.framebufferHeight,{format:Fi,type:us,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let bt=null,kt=null,It=null;g.depth&&(It=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=g.stencil?Qr:Yr,kt=g.stencil?jr:nr);let le={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(le),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),R=new Dn(d.textureWidth,d.textureHeight,{format:Fi,type:us,depthTexture:new Cl(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(rt){for(let bt=0;bt<rt.removed.length;bt++){let kt=rt.removed[bt],It=T.indexOf(kt);It>=0&&(T[It]=null,M[It].disconnect(kt))}for(let bt=0;bt<rt.added.length;bt++){let kt=rt.added[bt],It=T.indexOf(kt);if(It===-1){for(let ne=0;ne<M.length;ne++)if(ne>=T.length){T.push(kt),It=ne;break}else if(T[ne]===null){T[ne]=kt,It=ne;break}if(It===-1)break}let le=M[It];le&&le.connect(kt)}}let L=new O,_t=new O;function st(rt,bt,kt){L.setFromMatrixPosition(bt.matrixWorld),_t.setFromMatrixPosition(kt.matrixWorld);let It=L.distanceTo(_t),le=bt.projectionMatrix.elements,ne=kt.projectionMatrix.elements,oe=le[14]/(le[10]-1),Se=le[14]/(le[10]+1),w=(le[9]+1)/le[5],ut=(le[9]-1)/le[5],ft=(le[8]-1)/le[0],Ut=(ne[8]+1)/ne[0],ct=oe*ft,ie=oe*Ut,Dt=It/(-ft+Ut),Ft=Dt*-ft;bt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Ft),rt.translateZ(Dt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert();let D=oe+Dt,x=Se+Dt,j=ct-Ft,gt=ie+(It-Ft),vt=w*Se/x*D,pt=ut*Se/x*D;rt.projectionMatrix.makePerspective(j,gt,vt,pt,D,x),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}function Gt(rt,bt){bt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(bt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;y.texture!==null&&(rt.near=y.depthNear,rt.far=y.depthFar),E.near=Z.near=B.near=rt.near,E.far=Z.far=B.far=rt.far,(z!==E.near||it!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),z=E.near,it=E.far,B.near=z,B.far=it,Z.near=z,Z.far=it,B.updateProjectionMatrix(),Z.updateProjectionMatrix(),rt.updateProjectionMatrix());let bt=rt.parent,kt=E.cameras;Gt(E,bt);for(let It=0;It<kt.length;It++)Gt(kt[It],bt);kt.length===2?st(E,B,Z):E.projectionMatrix.copy(B.projectionMatrix),qt(rt,E,bt)};function qt(rt,bt,kt){kt===null?rt.matrix.copy(bt.matrixWorld):(rt.matrix.copy(kt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(bt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(bt.projectionMatrix),rt.projectionMatrixInverse.copy(bt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=xl*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(rt){l=rt,d!==null&&(d.fixedFoveation=rt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=rt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let Pt=null;function yt(rt,bt){if(u=bt.getViewerPose(c||a),v=bt,u!==null){let kt=u.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let It=!1;kt.length!==E.cameras.length&&(E.cameras.length=0,It=!0);for(let ne=0;ne<kt.length;ne++){let oe=kt[ne],Se=null;if(m!==null)Se=m.getViewport(oe);else{let ut=f.getViewSubImage(d,oe);Se=ut.viewport,ne===0&&(t.setRenderTargetTextures(R,ut.colorTexture,d.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(R))}let w=C[ne];w===void 0&&(w=new Ln,w.layers.enable(ne),w.viewport=new tn,C[ne]=w),w.matrix.fromArray(oe.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(oe.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(Se.x,Se.y,Se.width,Se.height),ne===0&&(E.matrix.copy(w.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),It===!0&&E.cameras.push(w)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")){let ne=f.getDepthInformation(kt[0]);ne&&ne.isValid&&ne.texture&&y.init(t,ne,s.renderState)}}for(let kt=0;kt<M.length;kt++){let It=T[kt],le=M[kt];It!==null&&le!==void 0&&le.update(It,bt,c||a)}Pt&&Pt(rt,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),v=null}let Me=new Qd;Me.setAnimationLoop(yt),this.setAnimationLoop=function(rt){Pt=rt},this.dispose=function(){}}},$s=new Vn,wy=new Ve;function Ay(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,R,M,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,R,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let R=t.get(p),M=R.envMap,T=R.envMapRotation;M&&(g.envMap.value=M,$s.copy(T),$s.x*=-1,$s.y*=-1,$s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),g.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler($s)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,R,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*R,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,R){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let R=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,M){let T=M.program;n.uniformBlockBinding(R,T)}function c(R,M){let T=s[R.id];T===void 0&&(v(R),T=u(R),s[R.id]=T,R.addEventListener("dispose",g));let X=M.program;n.updateUBOMapping(R,X);let U=t.render.frame;r[R.id]!==U&&(d(R),r[R.id]=U)}function u(R){let M=f();R.__bindingPointIndex=M;let T=i.createBuffer(),X=R.__size,U=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,X,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function f(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let M=s[R.id],T=R.uniforms,X=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let U=0,B=T.length;U<B;U++){let Z=Array.isArray(T[U])?T[U]:[T[U]];for(let C=0,E=Z.length;C<E;C++){let z=Z[C];if(m(z,U,C,X)===!0){let it=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value],tt=0;for(let ot=0;ot<Q.length;ot++){let L=Q[ot],_t=y(L);typeof L=="number"||typeof L=="boolean"?(z.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,it+tt,z.__data)):L.isMatrix3?(z.__data[0]=L.elements[0],z.__data[1]=L.elements[1],z.__data[2]=L.elements[2],z.__data[3]=0,z.__data[4]=L.elements[3],z.__data[5]=L.elements[4],z.__data[6]=L.elements[5],z.__data[7]=0,z.__data[8]=L.elements[6],z.__data[9]=L.elements[7],z.__data[10]=L.elements[8],z.__data[11]=0):(L.toArray(z.__data,tt),tt+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,M,T,X){let U=R.value,B=M+"_"+T;if(X[B]===void 0)return typeof U=="number"||typeof U=="boolean"?X[B]=U:X[B]=U.clone(),!0;{let Z=X[B];if(typeof U=="number"||typeof U=="boolean"){if(Z!==U)return X[B]=U,!0}else if(Z.equals(U)===!1)return Z.copy(U),!0}return!1}function v(R){let M=R.uniforms,T=0,X=16;for(let B=0,Z=M.length;B<Z;B++){let C=Array.isArray(M[B])?M[B]:[M[B]];for(let E=0,z=C.length;E<z;E++){let it=C[E],Q=Array.isArray(it.value)?it.value:[it.value];for(let tt=0,ot=Q.length;tt<ot;tt++){let L=Q[tt],_t=y(L),st=T%X;st!==0&&X-st<_t.boundary&&(T+=X-st),it.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=T,T+=_t.storage}}}let U=T%X;return U>0&&(T+=X-U),R.__size=T,R.__cache={},this}function y(R){let M={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(M.boundary=4,M.storage=4):R.isVector2?(M.boundary=8,M.storage=8):R.isVector3||R.isColor?(M.boundary=16,M.storage=12):R.isVector4?(M.boundary=16,M.storage=16):R.isMatrix3?(M.boundary=48,M.storage=48):R.isMatrix4?(M.boundary=64,M.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),M}function g(R){let M=R.target;M.removeEventListener("dispose",g);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Pl=class{constructor(t={}){let{canvas:e=Fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,p=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vi,this.toneMapping=Es,this.toneMappingExposure=1;let M=this,T=!1,X=0,U=0,B=null,Z=-1,C=null,E=new tn,z=new tn,it=null,Q=new fe(0),tt=0,ot=e.width,L=e.height,_t=1,st=null,Gt=null,qt=new tn(0,0,ot,L),Pt=new tn(0,0,ot,L),yt=!1,Me=new Oa,rt=!1,bt=!1,kt=new Ve,It=new O,le=new tn,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Se(){return B===null?_t:1}let w=n;function ut(b,G){return e.getContext(b,G)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r166"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),w===null){let G="webgl2";if(w=ut(G,b),w===null)throw ut(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ft,Ut,ct,ie,Dt,Ft,D,x,j,gt,vt,pt,Ot,Lt,Wt,de,St,Ht,xe,ce,Yt,pe,me,Ke;function q(){ft=new q_(w),ft.init(),pe=new Sy(w,ft),Ut=new H_(w,ft,t,pe),ct=new yy(w),ie=new $_(w),Dt=new oy,Ft=new My(w,ft,ct,Dt,Ut,pe,ie),D=new V_(M),x=new X_(M),j=new ng(w),me=new B_(w,j),gt=new Y_(w,j,ie,me),vt=new K_(w,gt,j,ie),xe=new J_(w,Ut,Ft),de=new k_(Dt),pt=new ay(M,D,x,ft,Ut,me,de),Ot=new Ay(M,Dt),Lt=new cy,Wt=new my(ft),Ht=new O_(M,D,x,ct,vt,d,l),St=new vy(M,vt,Ut),Ke=new Ry(w,ie,Ut,ct),ce=new z_(w,ft,ie),Yt=new Z_(w,ft,ie),ie.programs=pt.programs,M.capabilities=Ut,M.extensions=ft,M.properties=Dt,M.renderLists=Lt,M.shadowMap=St,M.state=ct,M.info=ie}q();let At=new Kh(M,w);this.xr=At,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(b){b!==void 0&&(_t=b,this.setSize(ot,L,!1))},this.getSize=function(b){return b.set(ot,L)},this.setSize=function(b,G,J=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=b,L=G,e.width=Math.floor(b*_t),e.height=Math.floor(G*_t),J===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(ot*_t,L*_t).floor()},this.setDrawingBufferSize=function(b,G,J){ot=b,L=G,_t=J,e.width=Math.floor(b*J),e.height=Math.floor(G*J),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(qt)},this.setViewport=function(b,G,J,K){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,G,J,K),ct.viewport(E.copy(qt).multiplyScalar(_t).round())},this.getScissor=function(b){return b.copy(Pt)},this.setScissor=function(b,G,J,K){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,G,J,K),ct.scissor(z.copy(Pt).multiplyScalar(_t).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(b){ct.setScissorTest(yt=b)},this.setOpaqueSort=function(b){st=b},this.setTransparentSort=function(b){Gt=b},this.getClearColor=function(b){return b.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(b=!0,G=!0,J=!0){let K=0;if(b){let H=!1;if(B!==null){let Rt=B.texture.format;H=Rt===Iu||Rt===Pu||Rt===Cu}if(H){let Rt=B.texture.type,zt=Rt===us||Rt===nr||Rt===Na||Rt===jr||Rt===wu||Rt===Au,Xt=Ht.getClearColor(),Zt=Ht.getClearAlpha(),re=Xt.r,he=Xt.g,ee=Xt.b;zt?(m[0]=re,m[1]=he,m[2]=ee,m[3]=Zt,w.clearBufferuiv(w.COLOR,0,m)):(v[0]=re,v[1]=he,v[2]=ee,v[3]=Zt,w.clearBufferiv(w.COLOR,0,v))}else K|=w.COLOR_BUFFER_BIT}G&&(K|=w.DEPTH_BUFFER_BIT),J&&(K|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Lt.dispose(),Wt.dispose(),Dt.dispose(),D.dispose(),x.dispose(),vt.dispose(),me.dispose(),Ke.dispose(),pt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Qn),At.removeEventListener("sessionend",Ls),ti.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=ie.autoReset,G=St.enabled,J=St.autoUpdate,K=St.needsUpdate,H=St.type;q(),ie.autoReset=b,St.enabled=G,St.autoUpdate=J,St.needsUpdate=K,St.type=H}function Ct(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let G=b.target;G.removeEventListener("dispose",se),Te(G)}function Te(b){je(b),Dt.remove(b)}function je(b){let G=Dt.get(b).programs;G!==void 0&&(G.forEach(function(J){pt.releaseProgram(J)}),b.isShaderMaterial&&pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,J,K,H,Rt){G===null&&(G=ne);let zt=H.isMesh&&H.matrixWorld.determinant()<0,Xt=ao(b,G,J,K,H);ct.setMaterial(K,zt);let Zt=J.index,re=1;if(K.wireframe===!0){if(Zt=gt.getWireframeAttribute(J),Zt===void 0)return;re=2}let he=J.drawRange,ee=J.attributes.position,we=he.start*re,Ge=(he.start+he.count)*re;Rt!==null&&(we=Math.max(we,Rt.start*re),Ge=Math.min(Ge,(Rt.start+Rt.count)*re)),Zt!==null?(we=Math.max(we,0),Ge=Math.min(Ge,Zt.count)):ee!=null&&(we=Math.max(we,0),Ge=Math.min(Ge,ee.count));let We=Ge-we;if(We<0||We===1/0)return;me.setup(H,K,Xt,J,Zt);let Tn,De=ce;if(Zt!==null&&(Tn=j.get(Zt),De=Yt,De.setIndex(Tn)),H.isMesh)K.wireframe===!0?(ct.setLineWidth(K.wireframeLinewidth*Se()),De.setMode(w.LINES)):De.setMode(w.TRIANGLES);else if(H.isLine){let jt=K.linewidth;jt===void 0&&(jt=1),ct.setLineWidth(jt*Se()),H.isLineSegments?De.setMode(w.LINES):H.isLineLoop?De.setMode(w.LINE_LOOP):De.setMode(w.LINE_STRIP)}else H.isPoints?De.setMode(w.POINTS):H.isSprite&&De.setMode(w.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)De.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))De.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let jt=H._multiDrawStarts,Ze=H._multiDrawCounts,Ue=H._multiDrawCount,hi=Zt?j.get(Zt).bytesPerElement:1,Gn=Dt.get(K).currentProgram.getUniforms();for(let Wn=0;Wn<Ue;Wn++)Gn.setValue(w,"_gl_DrawID",Wn),De.render(jt[Wn]/hi,Ze[Wn])}else if(H.isInstancedMesh)De.renderInstances(we,We,H.count);else if(J.isInstancedBufferGeometry){let jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ze=Math.min(J.instanceCount,jt);De.renderInstances(we,We,Ze)}else De.render(we,We)};function _n(b,G,J){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=Rn,b.needsUpdate=!0,hr(b,G,J),b.side=Ts,b.needsUpdate=!0,hr(b,G,J),b.side=cn):hr(b,G,J)}this.compile=function(b,G,J=null){J===null&&(J=b),g=Wt.get(J),g.init(G),R.push(g),J.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),b!==J&&b.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();let K=new Set;return b.traverse(function(H){let Rt=H.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let Xt=Rt[zt];_n(Xt,J,H),K.add(Xt)}else _n(Rt,J,H),K.add(Rt)}),R.pop(),g=null,K},this.compileAsync=function(b,G,J=null){let K=this.compile(b,G,J);return new Promise(H=>{function Rt(){if(K.forEach(function(zt){Dt.get(zt).currentProgram.isReady()&&K.delete(zt)}),K.size===0){H(b);return}setTimeout(Rt,10)}ft.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Re=null;function Fn(b){Re&&Re(b)}function Qn(){ti.stop()}function Ls(){ti.start()}let ti=new Qd;ti.setAnimationLoop(Fn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(b){Re=b,At.setAnimationLoop(b),b===null?ti.stop():ti.start()},At.addEventListener("sessionstart",Qn),At.addEventListener("sessionend",Ls),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(G),G=At.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,G,B),g=Wt.get(b,R.length),g.init(G),R.push(g),kt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Me.setFromProjectionMatrix(kt),bt=this.localClippingEnabled,rt=de.init(this.clippingPlanes,bt),y=Lt.get(b,p.length),y.init(),p.push(y),At.enabled===!0&&At.isPresenting===!0){let Rt=M.xr.getDepthSensingMesh();Rt!==null&&no(Rt,G,-1/0,M.sortObjects)}no(b,G,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(st,Gt),oe=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,oe&&Ht.addToRenderList(y,b),this.info.render.frame++,rt===!0&&de.beginShadows();let J=g.state.shadowsArray;St.render(J,b,G),rt===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=y.opaque,H=y.transmissive;if(g.setupLights(),G.isArrayCamera){let Rt=G.cameras;if(H.length>0)for(let zt=0,Xt=Rt.length;zt<Xt;zt++){let Zt=Rt[zt];io(K,H,b,Zt)}oe&&Ht.render(b);for(let zt=0,Xt=Rt.length;zt<Xt;zt++){let Zt=Rt[zt];ca(y,b,Zt,Zt.viewport)}}else H.length>0&&io(K,H,b,G),oe&&Ht.render(b),ca(y,b,G);B!==null&&(Ft.updateMultisampleRenderTarget(B),Ft.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(M,b,G),me.resetDefaultState(),Z=-1,C=null,R.pop(),R.length>0?(g=R[R.length-1],rt===!0&&de.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function no(b,G,J,K){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Me.intersectsSprite(b)){K&&le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(kt);let zt=vt.update(b),Xt=b.material;Xt.visible&&y.push(b,zt,Xt,J,le.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Me.intersectsObject(b))){let zt=vt.update(b),Xt=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),le.copy(b.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),le.copy(zt.boundingSphere.center)),le.applyMatrix4(b.matrixWorld).applyMatrix4(kt)),Array.isArray(Xt)){let Zt=zt.groups;for(let re=0,he=Zt.length;re<he;re++){let ee=Zt[re],we=Xt[ee.materialIndex];we&&we.visible&&y.push(b,zt,we,J,le.z,ee)}}else Xt.visible&&y.push(b,zt,Xt,J,le.z,null)}}let Rt=b.children;for(let zt=0,Xt=Rt.length;zt<Xt;zt++)no(Rt[zt],G,J,K)}function ca(b,G,J,K){let H=b.opaque,Rt=b.transmissive,zt=b.transparent;g.setupLightsView(J),rt===!0&&de.setGlobalState(M.clippingPlanes,J),K&&ct.viewport(E.copy(K)),H.length>0&&cr(H,G,J),Rt.length>0&&cr(Rt,G,J),zt.length>0&&cr(zt,G,J),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function io(b,G,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[K.id]===void 0&&(g.state.transmissionRenderTarget[K.id]=new Dn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?yi:us,minFilter:tr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));let Rt=g.state.transmissionRenderTarget[K.id],zt=K.viewport||E;Rt.setSize(zt.z,zt.w);let Xt=M.getRenderTarget();M.setRenderTarget(Rt),M.getClearColor(Q),tt=M.getClearAlpha(),tt<1&&M.setClearColor(16777215,.5),oe?Ht.render(J):M.clear();let Zt=M.toneMapping;M.toneMapping=Es;let re=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),g.setupLightsView(K),rt===!0&&de.setGlobalState(M.clippingPlanes,K),cr(b,J,K),Ft.updateMultisampleRenderTarget(Rt),Ft.updateRenderTargetMipmap(Rt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ee=0,we=G.length;ee<we;ee++){let Ge=G[ee],We=Ge.object,Tn=Ge.geometry,De=Ge.material,jt=Ge.group;if(De.side===cn&&We.layers.test(K.layers)){let Ze=De.side;De.side=Rn,De.needsUpdate=!0,ha(We,J,K,Tn,De,jt),De.side=Ze,De.needsUpdate=!0,he=!0}}he===!0&&(Ft.updateMultisampleRenderTarget(Rt),Ft.updateRenderTargetMipmap(Rt))}M.setRenderTarget(Xt),M.setClearColor(Q,tt),re!==void 0&&(K.viewport=re),M.toneMapping=Zt}function cr(b,G,J){let K=G.isScene===!0?G.overrideMaterial:null;for(let H=0,Rt=b.length;H<Rt;H++){let zt=b[H],Xt=zt.object,Zt=zt.geometry,re=K===null?zt.material:K,he=zt.group;Xt.layers.test(J.layers)&&ha(Xt,G,J,Zt,re,he)}}function ha(b,G,J,K,H,Rt){b.onBeforeRender(M,G,J,K,H,Rt),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.transparent===!0&&H.side===cn&&H.forceSinglePass===!1?(H.side=Rn,H.needsUpdate=!0,M.renderBufferDirect(J,G,K,H,b,Rt),H.side=Ts,H.needsUpdate=!0,M.renderBufferDirect(J,G,K,H,b,Rt),H.side=cn):M.renderBufferDirect(J,G,K,H,b,Rt),b.onAfterRender(M,G,J,K,H,Rt)}function hr(b,G,J){G.isScene!==!0&&(G=ne);let K=Dt.get(b),H=g.state.lights,Rt=g.state.shadowsArray,zt=H.state.version,Xt=pt.getParameters(b,H.state,Rt,G,J),Zt=pt.getProgramCacheKey(Xt),re=K.programs;K.environment=b.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(b.isMeshStandardMaterial?x:D).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,re===void 0&&(b.addEventListener("dispose",se),re=new Map,K.programs=re);let he=re.get(Zt);if(he!==void 0){if(K.currentProgram===he&&K.lightsStateVersion===zt)return ro(b,Xt),he}else Xt.uniforms=pt.getUniforms(b),b.onBeforeCompile(Xt,M),he=pt.acquireProgram(Xt,Zt),re.set(Zt,he),K.uniforms=Xt.uniforms;let ee=K.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ee.clippingPlanes=de.uniform),ro(b,Xt),K.needsLights=pn(b),K.lightsStateVersion=zt,K.needsLights&&(ee.ambientLightColor.value=H.state.ambient,ee.lightProbe.value=H.state.probe,ee.directionalLights.value=H.state.directional,ee.directionalLightShadows.value=H.state.directionalShadow,ee.spotLights.value=H.state.spot,ee.spotLightShadows.value=H.state.spotShadow,ee.rectAreaLights.value=H.state.rectArea,ee.ltc_1.value=H.state.rectAreaLTC1,ee.ltc_2.value=H.state.rectAreaLTC2,ee.pointLights.value=H.state.point,ee.pointLightShadows.value=H.state.pointShadow,ee.hemisphereLights.value=H.state.hemi,ee.directionalShadowMap.value=H.state.directionalShadowMap,ee.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ee.spotShadowMap.value=H.state.spotShadowMap,ee.spotLightMatrix.value=H.state.spotLightMatrix,ee.spotLightMap.value=H.state.spotLightMap,ee.pointShadowMap.value=H.state.pointShadowMap,ee.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=he,K.uniformsList=null,he}function so(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=$r.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function ro(b,G){let J=Dt.get(b);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function ao(b,G,J,K,H){G.isScene!==!0&&(G=ne),Ft.resetTextureUnits();let Rt=G.fog,zt=K.isMeshStandardMaterial?G.environment:null,Xt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Cs,Zt=(K.isMeshStandardMaterial?x:D).get(K.envMap||zt),re=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,he=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ee=!!J.morphAttributes.position,we=!!J.morphAttributes.normal,Ge=!!J.morphAttributes.color,We=Es;K.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(We=M.toneMapping);let Tn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,De=Tn!==void 0?Tn.length:0,jt=Dt.get(K),Ze=g.state.lights;if(rt===!0&&(bt===!0||b!==C)){let Pn=b===C&&K.id===Z;de.setState(K,b,Pn)}let Ue=!1;K.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Ze.state.version||jt.outputColorSpace!==Xt||H.isBatchedMesh&&jt.batching===!1||!H.isBatchedMesh&&jt.batching===!0||H.isBatchedMesh&&jt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&jt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&jt.instancing===!1||!H.isInstancedMesh&&jt.instancing===!0||H.isSkinnedMesh&&jt.skinning===!1||!H.isSkinnedMesh&&jt.skinning===!0||H.isInstancedMesh&&jt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&jt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&jt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&jt.instancingMorph===!1&&H.morphTexture!==null||jt.envMap!==Zt||K.fog===!0&&jt.fog!==Rt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==de.numPlanes||jt.numIntersection!==de.numIntersection)||jt.vertexAlphas!==re||jt.vertexTangents!==he||jt.morphTargets!==ee||jt.morphNormals!==we||jt.morphColors!==Ge||jt.toneMapping!==We||jt.morphTargetsCount!==De)&&(Ue=!0):(Ue=!0,jt.__version=K.version);let hi=jt.currentProgram;Ue===!0&&(hi=hr(K,G,H));let Gn=!1,Wn=!1,Ds=!1,fn=hi.getUniforms(),On=jt.uniforms;if(ct.useProgram(hi.program)&&(Gn=!0,Wn=!0,Ds=!0),K.id!==Z&&(Z=K.id,Wn=!0),Gn||C!==b){fn.setValue(w,"projectionMatrix",b.projectionMatrix),fn.setValue(w,"viewMatrix",b.matrixWorldInverse);let Pn=fn.map.cameraPosition;Pn!==void 0&&Pn.setValue(w,It.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&fn.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&fn.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,Wn=!0,Ds=!0)}if(H.isSkinnedMesh){fn.setOptional(w,H,"bindMatrix"),fn.setOptional(w,H,"bindMatrixInverse");let Pn=H.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),fn.setValue(w,"boneTexture",Pn.boneTexture,Ft))}H.isBatchedMesh&&(fn.setOptional(w,H,"batchingTexture"),fn.setValue(w,"batchingTexture",H._matricesTexture,Ft),fn.setOptional(w,H,"batchingIdTexture"),fn.setValue(w,"batchingIdTexture",H._indirectTexture,Ft),fn.setOptional(w,H,"batchingColorTexture"),H._colorsTexture!==null&&fn.setValue(w,"batchingColorTexture",H._colorsTexture,Ft));let ms=J.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0)&&xe.update(H,J,hi),(Wn||jt.receiveShadow!==H.receiveShadow)&&(jt.receiveShadow=H.receiveShadow,fn.setValue(w,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(On.envMap.value=Zt,On.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(On.envMapIntensity.value=G.environmentIntensity),Wn&&(fn.setValue(w,"toneMappingExposure",M.toneMappingExposure),jt.needsLights&&He(On,Ds),Rt&&K.fog===!0&&Ot.refreshFogUniforms(On,Rt),Ot.refreshMaterialUniforms(On,K,_t,L,g.state.transmissionRenderTarget[b.id]),$r.upload(w,so(jt),On,Ft)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&($r.upload(w,so(jt),On,Ft),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&fn.setValue(w,"center",H.center),fn.setValue(w,"modelViewMatrix",H.modelViewMatrix),fn.setValue(w,"normalMatrix",H.normalMatrix),fn.setValue(w,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Pn=K.uniformsGroups;for(let Us=0,ur=Pn.length;Us<ur;Us++){let Ns=Pn[Us];Ke.update(Ns,hi),Ke.bind(Ns,hi)}}return hi}function He(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function pn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,G,J){Dt.get(b.texture).__webglTexture=G,Dt.get(b.depthTexture).__webglTexture=J;let K=Dt.get(b);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){let J=Dt.get(b);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,J=0){B=b,X=G,U=J;let K=!0,H=null,Rt=!1,zt=!1;if(b){let Zt=Dt.get(b);Zt.__useDefaultFramebuffer!==void 0?(ct.bindFramebuffer(w.FRAMEBUFFER,null),K=!1):Zt.__webglFramebuffer===void 0?Ft.setupRenderTarget(b):Zt.__hasExternalTextures&&Ft.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);let re=b.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(zt=!0);let he=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(he[G])?H=he[G][J]:H=he[G],Rt=!0):b.samples>0&&Ft.useMultisampledRTT(b)===!1?H=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(he)?H=he[J]:H=he,E.copy(b.viewport),z.copy(b.scissor),it=b.scissorTest}else E.copy(qt).multiplyScalar(_t).floor(),z.copy(Pt).multiplyScalar(_t).floor(),it=yt;if(ct.bindFramebuffer(w.FRAMEBUFFER,H)&&K&&ct.drawBuffers(b,H),ct.viewport(E),ct.scissor(z),ct.setScissorTest(it),Rt){let Zt=Dt.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+G,Zt.__webglTexture,J)}else if(zt){let Zt=Dt.get(b.texture),re=G||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Zt.__webglTexture,J||0,re)}Z=-1},this.readRenderTargetPixels=function(b,G,J,K,H,Rt,zt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt){ct.bindFramebuffer(w.FRAMEBUFFER,Xt);try{let Zt=b.texture,re=Zt.format,he=Zt.type;if(!Ut.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-K&&J>=0&&J<=b.height-H&&w.readPixels(G,J,K,H,pe.convert(re),pe.convert(he),Rt)}finally{let Zt=B!==null?Dt.get(B).__webglFramebuffer:null;ct.bindFramebuffer(w.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(b,G,J,K,H,Rt,zt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt){ct.bindFramebuffer(w.FRAMEBUFFER,Xt);try{let Zt=b.texture,re=Zt.format,he=Zt.type;if(!Ut.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-K&&J>=0&&J<=b.height-H){let ee=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ee),w.bufferData(w.PIXEL_PACK_BUFFER,Rt.byteLength,w.STREAM_READ),w.readPixels(G,J,K,H,pe.convert(re),pe.convert(he),0),w.flush();let we=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);await Om(w,we,4);try{w.bindBuffer(w.PIXEL_PACK_BUFFER,ee),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Rt)}finally{w.deleteBuffer(ee),w.deleteSync(we)}return Rt}}finally{let Zt=B!==null?Dt.get(B).__webglFramebuffer:null;ct.bindFramebuffer(w.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(b,G=null,J=0){b.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);let K=Math.pow(2,-J),H=Math.floor(b.image.width*K),Rt=Math.floor(b.image.height*K),zt=G!==null?G.x:0,Xt=G!==null?G.y:0;Ft.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,J,0,0,zt,Xt,H,Rt),ct.unbindTexture()},this.copyTextureToTexture=function(b,G,J=null,K=null,H=0){b.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,b=arguments[1],G=arguments[2],H=arguments[3]||0,J=null);let Rt,zt,Xt,Zt,re,he;J!==null?(Rt=J.max.x-J.min.x,zt=J.max.y-J.min.y,Xt=J.min.x,Zt=J.min.y):(Rt=b.image.width,zt=b.image.height,Xt=0,Zt=0),K!==null?(re=K.x,he=K.y):(re=0,he=0);let ee=pe.convert(G.format),we=pe.convert(G.type);Ft.setTexture2D(G,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);let Ge=w.getParameter(w.UNPACK_ROW_LENGTH),We=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Tn=w.getParameter(w.UNPACK_SKIP_PIXELS),De=w.getParameter(w.UNPACK_SKIP_ROWS),jt=w.getParameter(w.UNPACK_SKIP_IMAGES),Ze=b.isCompressedTexture?b.mipmaps[H]:b.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,Ze.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ze.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Xt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Zt),b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,H,re,he,Rt,zt,ee,we,Ze.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,H,re,he,Ze.width,Ze.height,ee,Ze.data):w.texSubImage2D(w.TEXTURE_2D,H,re,he,Rt,zt,ee,we,Ze),w.pixelStorei(w.UNPACK_ROW_LENGTH,Ge),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,We),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Tn),w.pixelStorei(w.UNPACK_SKIP_ROWS,De),w.pixelStorei(w.UNPACK_SKIP_IMAGES,jt),H===0&&G.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),ct.unbindTexture()},this.copyTextureToTexture3D=function(b,G,J=null,K=null,H=0){b.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,b=arguments[2],G=arguments[3],H=arguments[4]||0);let Rt,zt,Xt,Zt,re,he,ee,we,Ge,We=b.isCompressedTexture?b.mipmaps[H]:b.image;J!==null?(Rt=J.max.x-J.min.x,zt=J.max.y-J.min.y,Xt=J.max.z-J.min.z,Zt=J.min.x,re=J.min.y,he=J.min.z):(Rt=We.width,zt=We.height,Xt=We.depth,Zt=0,re=0,he=0),K!==null?(ee=K.x,we=K.y,Ge=K.z):(ee=0,we=0,Ge=0);let Tn=pe.convert(G.format),De=pe.convert(G.type),jt;if(G.isData3DTexture)Ft.setTexture3D(G,0),jt=w.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)Ft.setTexture2DArray(G,0),jt=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,G.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,G.unpackAlignment);let Ze=w.getParameter(w.UNPACK_ROW_LENGTH),Ue=w.getParameter(w.UNPACK_IMAGE_HEIGHT),hi=w.getParameter(w.UNPACK_SKIP_PIXELS),Gn=w.getParameter(w.UNPACK_SKIP_ROWS),Wn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,We.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,We.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Zt),w.pixelStorei(w.UNPACK_SKIP_ROWS,re),w.pixelStorei(w.UNPACK_SKIP_IMAGES,he),b.isDataTexture||b.isData3DTexture?w.texSubImage3D(jt,H,ee,we,Ge,Rt,zt,Xt,Tn,De,We.data):G.isCompressedArrayTexture?w.compressedTexSubImage3D(jt,H,ee,we,Ge,Rt,zt,Xt,Tn,We.data):w.texSubImage3D(jt,H,ee,we,Ge,Rt,zt,Xt,Tn,De,We),w.pixelStorei(w.UNPACK_ROW_LENGTH,Ze),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ue),w.pixelStorei(w.UNPACK_SKIP_PIXELS,hi),w.pixelStorei(w.UNPACK_SKIP_ROWS,Gn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Wn),H===0&&G.generateMipmaps&&w.generateMipmap(jt),ct.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&Ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ft.setTextureCube(b,0):b.isData3DTexture?Ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ft.setTexture2DArray(b,0):Ft.setTexture2D(b,0),ct.unbindTexture()},this.resetState=function(){X=0,U=0,B=null,ct.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Lu?"display-p3":"srgb",e.unpackColorSpace=Oe.workingColorSpace===Yl?"display-p3":"srgb"}};var Ba=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Du("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jn=new O,Il=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),s=ke(s,this.array),r=ke(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bi=class extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,ba=new O,Hr=new O,kr=new O,Vr=new dt,Ta=new dt,sp=new Ve,Ko=new O,wa=new O,jo=new O,vd=new dt,$c=new dt,yd=new dt,Oi=class extends dn{constructor(t=new bi){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jh(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new Il(n,3,0,!1)),zr.setAttribute("uv",new Il(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),sp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qo(Ko.set(-.5,-.5,0),kr,a,Hr,s,r),Qo(wa.set(.5,-.5,0),kr,a,Hr,s,r),Qo(jo.set(.5,.5,0),kr,a,Hr,s,r),vd.set(0,0),$c.set(1,0),yd.set(1,1);let o=t.ray.intersectTriangle(Ko,wa,jo,!1,ba);if(o===null&&(Qo(wa.set(-.5,.5,0),kr,a,Hr,s,r),$c.set(0,1),o=t.ray.intersectTriangle(Ko,jo,wa,!1,ba),o===null))return;let l=t.ray.origin.distanceTo(ba);l<t.near||l>t.far||e.push({distance:l,point:ba.clone(),uv:er.getInterpolation(ba,Ko,wa,jo,vd,$c,yd,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Qo(i,t,e,n,s,r){Vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ta.x=r*Vr.x-s*Vr.y,Ta.y=s*Vr.x+r*Vr.y):Ta.copy(Vr),i.copy(t),i.x+=Ta.x,i.y+=Ta.y,i.applyMatrix4(sp)}var Qh=class extends ai{constructor(t=null,e=1,n=1,s,r,a,o,l,c=si,u=si,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ll=class extends ri{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new Ve,xd=new Ve,tl=[],Md=new fs,Cy=new Ve,Aa=new on,Ra=new ds,za=class extends on{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ll(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Md.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Ra.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),xd.multiplyMatrices(n,Gr),Aa.matrixWorld=xd,Aa.raycast(t,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ll(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qh(new Float32Array(s*this.count),s,this.count,Ru,Zi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ha=class extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Dl=new O,Ul=new O,Sd=new Ve,Ca=new Fa,el=new ds,Jc=new O,Ed=new O,tu=class extends dn{constructor(t=new ze,e=new Ha){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Ul);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Sd.copy(s).invert(),Ca.copy(t.ray).applyMatrix4(Sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=m,g=v-1;y<g;y+=c){let p=u.getX(y),R=u.getX(y+1),M=nl(this,t,Ca,l,p,R);M&&e.push(M)}if(this.isLineLoop){let y=u.getX(v-1),g=u.getX(m),p=nl(this,t,Ca,l,y,g);p&&e.push(p)}}else{let m=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let y=m,g=v-1;y<g;y+=c){let p=nl(this,t,Ca,l,y,y+1);p&&e.push(p)}if(this.isLineLoop){let y=nl(this,t,Ca,l,v-1,m);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Ul,Jc,Ed)>n)return;Jc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jc);if(!(l<t.near||l>t.far))return{distance:l,point:Ed.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,object:i}}var bd=new O,Td=new O,Nl=class extends tu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bd.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Td);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var eu=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new Ve,nu=new Fa,il=new ds,sl=new O,ir=class extends dn{constructor(t=new ze,e=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;wd.copy(s).invert(),nu.copy(t.ray).applyMatrix4(wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=d,y=m;v<y;v++){let g=c.getX(v);sl.fromBufferAttribute(f,g),Ad(sl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,y=m;v<y;v++)sl.fromBufferAttribute(f,v),Ad(sl,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ad(i,t,e,n,s,r,a){let o=nu.distanceSqToPoint(i);if(o<e){let l=new O;nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var ka=class extends ai{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],a=[],o=new O,l=new Ve;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(An(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(An(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Va=class extends Ti{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},iu=class extends Va{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var rl=new O,Kc=new Nu,jc=new Nu,Qc=new Nu,Un=class extends Ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(rl.subVectors(s[0],s[1]).add(s[0]),c=rl);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Kc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,y,g),jc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,y,g),Qc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,y,g)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),jc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Qc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Kc.calc(l),jc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Py(i,t){let e=1-i;return e*e*t}function Iy(i,t){return 2*(1-i)*i*t}function Ly(i,t){return i*i*t}function Da(i,t,e,n){return Py(i,t)+Iy(i,e)+Ly(i,n)}function Dy(i,t){let e=1-i;return e*e*e*t}function Uy(i,t){let e=1-i;return 3*e*e*i*t}function Ny(i,t){return 3*(1-i)*i*i*t}function Fy(i,t){return i*i*i*t}function Ua(i,t,e,n,s){return Dy(i,t)+Uy(i,e)+Ny(i,n)+Fy(i,s)}var Fl=class extends Ti{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Ti{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ua(t,s.x,r.x,a.x,o.x),Ua(t,s.y,r.y,a.y,o.y),Ua(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends Ti{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ps=class extends Ti{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends Ti{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Ti{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y),Da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Rd(o,l.x,c.x,u.x,f.x),Rd(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:iu,CatmullRomCurve3:Un,CubicBezierCurve:Fl,CubicBezierCurve3:Ga,EllipseCurve:Va,LineCurve:Ol,LineCurve3:ps,QuadraticBezierCurve:Bl,QuadraticBezierCurve3:zl,SplineCurve:sr}),su=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}},As=class extends su{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ol(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Bl(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Fl(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Va(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rr=class i extends ze{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=An(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,f=new O,d=new dt,m=new O,v=new O,y=new O,g=0,p=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:g=t[R+1].x-t[R].x,p=t[R+1].y-t[R].y,m.x=p*1,m.y=-g,m.z=p*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[R+1].x-t[R].x,p=t[R+1].y-t[R].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(v)}for(let R=0;R<=e;R++){let M=n+R*u*s,T=Math.sin(M),X=Math.cos(M);for(let U=0;U<=t.length-1;U++){f.x=t[U].x*T,f.y=t[U].y,f.z=t[U].x*X,a.push(f.x,f.y,f.z),d.x=R/e,d.y=U/(t.length-1),o.push(d.x,d.y);let B=l[3*U+0]*T,Z=l[3*U+1],C=l[3*U+0]*X;c.push(B,Z,C)}}for(let R=0;R<e;R++)for(let M=0;M<t.length-1;M++){let T=M+R*t.length,X=T,U=T+t.length,B=T+t.length+1,Z=T+1;r.push(X,U,Z),r.push(B,Z,U)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},kl=class i extends rr{constructor(t=1,e=1,n=4,s=8){let r=new As;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Rs=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,u=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],v=0,y=[],g=n/2,p=0;R(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(m,2));function R(){let T=new O,X=new O,U=0,B=(e-t)/n;for(let Z=0;Z<=r;Z++){let C=[],E=Z/r,z=E*(e-t)+t;for(let it=0;it<=s;it++){let Q=it/s,tt=Q*l+o,ot=Math.sin(tt),L=Math.cos(tt);X.x=z*ot,X.y=-E*n+g,X.z=z*L,f.push(X.x,X.y,X.z),T.set(ot,B,L).normalize(),d.push(T.x,T.y,T.z),m.push(Q,1-E),C.push(v++)}y.push(C)}for(let Z=0;Z<s;Z++)for(let C=0;C<r;C++){let E=y[C][Z],z=y[C+1][Z],it=y[C+1][Z+1],Q=y[C][Z+1];u.push(E,z,Q),u.push(z,it,Q),U+=6}c.addGroup(p,U,0),p+=U}function M(T){let X=v,U=new dt,B=new O,Z=0,C=T===!0?t:e,E=T===!0?1:-1;for(let it=1;it<=s;it++)f.push(0,g*E,0),d.push(0,E,0),m.push(.5,.5),v++;let z=v;for(let it=0;it<=s;it++){let tt=it/s*l+o,ot=Math.cos(tt),L=Math.sin(tt);B.x=C*L,B.y=g*E,B.z=C*ot,f.push(B.x,B.y,B.z),d.push(0,E,0),U.x=ot*.5+.5,U.y=L*.5*E+.5,m.push(U.x,U.y),v++}for(let it=0;it<s;it++){let Q=X+it,tt=z+it;T===!0?u.push(tt,tt+1,Q):u.push(tt+1,tt,Q),Z+=3}c.addGroup(p,Z,T===!0?1:2),p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class i extends bn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oi=class extends As{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new As().fromJSON(s))}return this}},Oy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,f,d,m;if(n&&(r=Vy(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let v=e;v<s;v+=e)f=i[v],d=i[v+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return Xa(r,a,e,o,l,m,0),a}};function rp(i,t,e,n,s){let r,a;if(s===Qy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Cd(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Cd(r,i[r],i[r+1],a);return a&&$l(a,a.next)&&(Ya(a),a=a.next),a}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($l(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Yy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zy(i,n,s,r):By(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hy(ar(i),t,e),Xa(i,t,e,n,s,r,2)):a===2&&ky(i,t,e,n,s,r):Xa(ar(i),t,e,n,s,r,1);break}}}function By(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=m&&Xr(s,o,r,l,a,c,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function zy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,m=o<l?o<c?o:c:l<c?l:c,v=u<f?u<d?u:d:f<d?f:d,y=o>l?o>c?o:c:l>c?l:c,g=u>f?u>d?u:d:f>d?f:d,p=ru(m,v,t,e,n),R=ru(y,g,t,e,n),M=i.prevZ,T=i.nextZ;for(;M&&M.z>=p&&T&&T.z<=R;){if(M.x>=m&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&Xr(o,u,l,f,c,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,T.x>=m&&T.x<=y&&T.y>=v&&T.y<=g&&T!==s&&T!==a&&Xr(o,u,l,f,c,d,T.x,T.y)&&hn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;M&&M.z>=p;){if(M.x>=m&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&Xr(o,u,l,f,c,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;T&&T.z<=R;){if(T.x>=m&&T.x<=y&&T.y>=v&&T.y<=g&&T!==s&&T!==a&&Xr(o,u,l,f,c,d,T.x,T.y)&&hn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Hy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!$l(s,r)&&ap(s,n,n.next,r)&&qa(s,r)&&qa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ya(n),Ya(n.next),n=i=r),n=n.next}while(n!==i);return ar(n)}function ky(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jy(a,o)){let l=op(a,o);a=ar(a,a.next),l=ar(l,l.next),Xa(a,t,e,n,s,r,0),Xa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vy(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=rp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push($y(c));for(s.sort(Gy),r=0;r<s.length;r++)e=Wy(s[r],e);return e}function Gy(i,t){return i.x-t.x}function Wy(i,t){let e=Xy(i,t);if(!e)return t;let n=op(e,i);return ar(n,n.next),ar(e,e.next)}function Xy(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),qa(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&qy(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function qy(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function Yy(i,t,e,n){let s=i;do s.z===0&&(s.z=ru(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zy(s)}function Zy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function ru(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $y(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Jy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ky(i,t)&&(qa(i,t)&&qa(t,i)&&jy(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||$l(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $l(i,t){return i.x===t.x&&i.y===t.y}function ap(i,t,e,n){let s=ol(hn(i,t,e)),r=ol(hn(i,t,n)),a=ol(hn(e,n,i)),o=ol(hn(e,n,t));return!!(s!==r&&a!==o||s===0&&al(i,e,t)||r===0&&al(i,n,t)||a===0&&al(e,i,n)||o===0&&al(e,t,n))}function al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ol(i){return i>0?1:i<0?-1:0}function Ky(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function jy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function op(i,t){let e=new au(i.i,i.x,i.y),n=new au(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cd(i,t,e,n){let s=new au(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function au(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pd(t),Id(n,t);let a=t.length;e.forEach(Pd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Id(n,e[l]);let o=Oy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wi=class i extends ze{constructor(t=new oi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:tx,M,T=!1,X,U,B,Z;p&&(M=p.getSpacedPoints(u),T=!0,d=!1,X=p.computeFrenetFrames(u,!1),U=new O,B=new O,Z=new O),d||(g=0,m=0,v=0,y=0);let C=o.extractPoints(c),E=C.shape,z=C.holes;if(!bs.isClockWise(E)){E=E.reverse();for(let w=0,ut=z.length;w<ut;w++){let ft=z[w];bs.isClockWise(ft)&&(z[w]=ft.reverse())}}let Q=bs.triangulateShape(E,z),tt=E;for(let w=0,ut=z.length;w<ut;w++){let ft=z[w];E=E.concat(ft)}function ot(w,ut,ft){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(ut,ft)}let L=E.length,_t=Q.length;function st(w,ut,ft){let Ut,ct,ie,Dt=w.x-ut.x,Ft=w.y-ut.y,D=ft.x-w.x,x=ft.y-w.y,j=Dt*Dt+Ft*Ft,gt=Dt*x-Ft*D;if(Math.abs(gt)>Number.EPSILON){let vt=Math.sqrt(j),pt=Math.sqrt(D*D+x*x),Ot=ut.x-Ft/vt,Lt=ut.y+Dt/vt,Wt=ft.x-x/pt,de=ft.y+D/pt,St=((Wt-Ot)*x-(de-Lt)*D)/(Dt*x-Ft*D);Ut=Ot+Dt*St-w.x,ct=Lt+Ft*St-w.y;let Ht=Ut*Ut+ct*ct;if(Ht<=2)return new dt(Ut,ct);ie=Math.sqrt(Ht/2)}else{let vt=!1;Dt>Number.EPSILON?D>Number.EPSILON&&(vt=!0):Dt<-Number.EPSILON?D<-Number.EPSILON&&(vt=!0):Math.sign(Ft)===Math.sign(x)&&(vt=!0),vt?(Ut=-Ft,ct=Dt,ie=Math.sqrt(j)):(Ut=Dt,ct=Ft,ie=Math.sqrt(j/2))}return new dt(Ut/ie,ct/ie)}let Gt=[];for(let w=0,ut=tt.length,ft=ut-1,Ut=w+1;w<ut;w++,ft++,Ut++)ft===ut&&(ft=0),Ut===ut&&(Ut=0),Gt[w]=st(tt[w],tt[ft],tt[Ut]);let qt=[],Pt,yt=Gt.concat();for(let w=0,ut=z.length;w<ut;w++){let ft=z[w];Pt=[];for(let Ut=0,ct=ft.length,ie=ct-1,Dt=Ut+1;Ut<ct;Ut++,ie++,Dt++)ie===ct&&(ie=0),Dt===ct&&(Dt=0),Pt[Ut]=st(ft[Ut],ft[ie],ft[Dt]);qt.push(Pt),yt=yt.concat(Pt)}for(let w=0;w<g;w++){let ut=w/g,ft=m*Math.cos(ut*Math.PI/2),Ut=v*Math.sin(ut*Math.PI/2)+y;for(let ct=0,ie=tt.length;ct<ie;ct++){let Dt=ot(tt[ct],Gt[ct],Ut);It(Dt.x,Dt.y,-ft)}for(let ct=0,ie=z.length;ct<ie;ct++){let Dt=z[ct];Pt=qt[ct];for(let Ft=0,D=Dt.length;Ft<D;Ft++){let x=ot(Dt[Ft],Pt[Ft],Ut);It(x.x,x.y,-ft)}}}let Me=v+y;for(let w=0;w<L;w++){let ut=d?ot(E[w],yt[w],Me):E[w];T?(B.copy(X.normals[0]).multiplyScalar(ut.x),U.copy(X.binormals[0]).multiplyScalar(ut.y),Z.copy(M[0]).add(B).add(U),It(Z.x,Z.y,Z.z)):It(ut.x,ut.y,0)}for(let w=1;w<=u;w++)for(let ut=0;ut<L;ut++){let ft=d?ot(E[ut],yt[ut],Me):E[ut];T?(B.copy(X.normals[w]).multiplyScalar(ft.x),U.copy(X.binormals[w]).multiplyScalar(ft.y),Z.copy(M[w]).add(B).add(U),It(Z.x,Z.y,Z.z)):It(ft.x,ft.y,f/u*w)}for(let w=g-1;w>=0;w--){let ut=w/g,ft=m*Math.cos(ut*Math.PI/2),Ut=v*Math.sin(ut*Math.PI/2)+y;for(let ct=0,ie=tt.length;ct<ie;ct++){let Dt=ot(tt[ct],Gt[ct],Ut);It(Dt.x,Dt.y,f+ft)}for(let ct=0,ie=z.length;ct<ie;ct++){let Dt=z[ct];Pt=qt[ct];for(let Ft=0,D=Dt.length;Ft<D;Ft++){let x=ot(Dt[Ft],Pt[Ft],Ut);T?It(x.x,x.y+M[u-1].y,M[u-1].x+ft):It(x.x,x.y,f+ft)}}}rt(),bt();function rt(){let w=s.length/3;if(d){let ut=0,ft=L*ut;for(let Ut=0;Ut<_t;Ut++){let ct=Q[Ut];le(ct[2]+ft,ct[1]+ft,ct[0]+ft)}ut=u+g*2,ft=L*ut;for(let Ut=0;Ut<_t;Ut++){let ct=Q[Ut];le(ct[0]+ft,ct[1]+ft,ct[2]+ft)}}else{for(let ut=0;ut<_t;ut++){let ft=Q[ut];le(ft[2],ft[1],ft[0])}for(let ut=0;ut<_t;ut++){let ft=Q[ut];le(ft[0]+L*u,ft[1]+L*u,ft[2]+L*u)}}n.addGroup(w,s.length/3-w,0)}function bt(){let w=s.length/3,ut=0;kt(tt,ut),ut+=tt.length;for(let ft=0,Ut=z.length;ft<Ut;ft++){let ct=z[ft];kt(ct,ut),ut+=ct.length}n.addGroup(w,s.length/3-w,1)}function kt(w,ut){let ft=w.length;for(;--ft>=0;){let Ut=ft,ct=ft-1;ct<0&&(ct=w.length-1);for(let ie=0,Dt=u+g*2;ie<Dt;ie++){let Ft=L*ie,D=L*(ie+1),x=ut+Ut+Ft,j=ut+ct+Ft,gt=ut+ct+D,vt=ut+Ut+D;ne(x,j,gt,vt)}}}function It(w,ut,ft){l.push(w),l.push(ut),l.push(ft)}function le(w,ut,ft){oe(w),oe(ut),oe(ft);let Ut=s.length/3,ct=R.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Se(ct[0]),Se(ct[1]),Se(ct[2])}function ne(w,ut,ft,Ut){oe(w),oe(ut),oe(Ut),oe(ut),oe(ft),oe(Ut);let ct=s.length/3,ie=R.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);Se(ie[0]),Se(ie[1]),Se(ie[3]),Se(ie[1]),Se(ie[2]),Se(ie[3])}function oe(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function Se(w){r.push(w.x),r.push(w.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ex(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,t.options)}},tx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],v=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(d,1-v),new dt(y,1-p)]:[new dt(o,1-l),new dt(u,1-f),new dt(m,1-v),new dt(g,1-p)]}};function ex(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vl=class i extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,d=(e-t)/s,m=new O,v=new dt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,u.push(v.x,v.y)}f+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let R=p+g,M=R,T=R+n+1,X=R+n+2,U=R+1;o.push(M,T,U),o.push(T,X,U)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Za=class i extends ze{constructor(t=new oi([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function c(u){let f=s.length/3,d=u.extractPoints(e),m=d.shape,v=d.holes;bs.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=v.length;g<p;g++){let R=v[g];bs.isClockWise(R)===!0&&(v[g]=R.reverse())}let y=bs.triangulateShape(m,v);for(let g=0,p=v.length;g<p;g++){let R=v[g];m=m.concat(R)}for(let g=0,p=m.length;g<p;g++){let R=m[g];s.push(R.x,R.y,0),r.push(0,0,1),a.push(R.x,R.y)}for(let g=0,p=y.length;g<p;g++){let R=y[g],M=R[0]+f,T=R[1]+f,X=R[2]+f;n.push(M,T,X),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return nx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function nx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var li=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new O,d=new O,m=[],v=[],y=[],g=[];for(let p=0;p<=n;p++){let R=[],M=p/n,T=0;p===0&&a===0?T=.5/e:p===n&&l===Math.PI&&(T=-.5/e);for(let X=0;X<=e;X++){let U=X/e;f.x=-t*Math.cos(s+U*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+U*r)*Math.sin(a+M*o),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(U+T,1-M),R.push(c++)}u.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){let M=u[p][R+1],T=u[p][R],X=u[p+1][R],U=u[p+1][R+1];(p!==0||a>0)&&m.push(M,T,U),(p!==n-1||l<Math.PI)&&m.push(T,X,U)}this.setIndex(m),this.setAttribute("position",new te(v,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new O,f=new O,d=new O;for(let m=0;m<=n;m++)for(let v=0;v<=s;v++){let y=v/s*r,g=m/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=s;v++){let y=(s+1)*m+v-1,g=(s+1)*(m-1)+v-1,p=(s+1)*(m-1)+v,R=(s+1)*m+v;a.push(y,g,R),a.push(g,p,R)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var nn=class i extends ze{constructor(t=new zl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new dt,u=new O,f=[],d=[],m=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(m,2));function y(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),R(),p()}function g(M){u=t.getPointAt(M/e,u);let T=a.normals[M],X=a.binormals[M];for(let U=0;U<=s;U++){let B=U/s*Math.PI*2,Z=Math.sin(B),C=-Math.cos(B);l.x=C*T.x+Z*X.x,l.y=C*T.y+Z*X.y,l.z=C*T.z+Z*X.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let T=1;T<=s;T++){let X=(s+1)*(M-1)+(T-1),U=(s+1)*M+(T-1),B=(s+1)*M+T,Z=(s+1)*(M-1)+T;v.push(X,U,Z),v.push(U,B,Z)}}function R(){for(let M=0;M<=e;M++)for(let T=0;T<=s;T++)c.x=M/e,c.y=T/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Gl=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jn=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},un=class extends jn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return An(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ll(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ia=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ou=class extends ia{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wf:r=t,o=2*e-n;break;case Af:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wf:a=t,l=2*n-e;break;case Af:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),y=v*v,g=y*v,p=-d*g+2*d*y-d*v,R=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*v+1,M=(-1-m)*g+(1.5+m)*y+.5*v,T=m*g-m*y;for(let X=0;X!==o;++X)r[X]=p*a[u+X]+R*a[c+X]+M*a[l+X]+T*a[f+X];return r}},lu=class extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},cu=class extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ll(e,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ll(t.times,Array),values:ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ou(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ml:e=this.InterpolantFactoryMethodDiscrete;break;case Uh:e=this.InterpolantFactoryMethodLinear;break;case Sc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return Uh;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ix(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,m=f+n;for(let v=0;v!==n;++v){let y=e[f+v];if(y!==e[d+v]||y!==e[m+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Uh;var or=class extends Bi{constructor(t,e,n){super(t,e,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ml;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends Bi{};hu.prototype.ValueTypeName="color";var uu=class extends Bi{};uu.prototype.ValueTypeName="number";var fu=class extends ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wl=class extends Bi{InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}};Wl.prototype.ValueTypeName="quaternion";Wl.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Bi{constructor(t,e,n){super(t,e,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=ml;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends Bi{};du.prototype.ValueTypeName="vector";var pu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}},sx=new pu,mu=class{constructor(t){this.manager=t!==void 0?t:sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mu.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var th=new Ve,Ld=new O,Dd=new O,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ld),Dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dd),e.updateMatrixWorld(),th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gu=class extends Ja{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=xl*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},sa=class extends $a{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ud=new Ve,Pa=new O,eh=new O,_u=class extends Ja{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new tn(2,1,1,1),new tn(0,1,1,1),new tn(3,1,1,1),new tn(1,1,1,1),new tn(3,0,1,1),new tn(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pa),eh.copy(n.position),eh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(eh),n.updateMatrixWorld(),s.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}},ra=class extends $a{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vu=class extends Ja{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Nd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Nd(){return(typeof performance>"u"?Date:performance).now()}var Fu="\\[\\]\\.:\\/",rx=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",ax="[^"+Fu.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",Ou),lx=/(WCOD+)?/.source.replace("WCOD",ax),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),ux=new RegExp("^"+ox+lx+cx+hx+"$"),fx=["material","materials","bones","map"],yu=class{constructor(t,e,n){let s=n||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},an=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let e=ux.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=yu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"166"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="166");var Qa=new O;function Ai(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qa.copy(t),Qa[n]=0,Qa.normalize();let c=.5*a/(a+o),u=1-Qa.angleTo(i)/l;return Math.sign(Qa[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Ki=class extends gn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new O,l=new O,c=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new O,y=.5/s;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[g+0]=c.x*Math.sign(o.x)+l.x*r,u[g+1]=c.y*Math.sign(o.y)+l.y*r,u[g+2]=c.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),d[p+0]=Ai(v,l,"z","y",r,n),d[p+1]=1-Ai(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),d[p+0]=1-Ai(v,l,"z","y",r,n),d[p+1]=1-Ai(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),d[p+0]=1-Ai(v,l,"x","z",r,t),d[p+1]=Ai(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[p+0]=1-Ai(v,l,"x","z",r,t),d[p+1]=1-Ai(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[p+0]=1-Ai(v,l,"x","y",r,t),d[p+1]=1-Ai(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),d[p+0]=Ai(v,l,"x","y",r,t),d[p+1]=1-Ai(v,l,"y","x",r,e);break}}};var Jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},px=new ea(-1,1,1,-1,0,1),Bu=class extends ze{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},mx=new Bu,Is=class{constructor(t){this._mesh=new on(mx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,px)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Kl=class extends xi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ps.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Is(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var to=class extends xi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends xi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ql=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kl(Jl),this.copyPass.material.blending=$i,this.clock=new Xl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(a instanceof to?n=!0:a instanceof jl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tc=class extends xi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new fe}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var lp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oa=class i extends xi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,a,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Dn(r,a,{type:yi});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new Dn(r,a,{type:yi});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=lp;this.highPassUniforms=Ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new dt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Jl;this.copyUniforms=Ps.clone(u.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:en,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new fe,this.oldClearAlpha=1,this.basic=new Fe,this.fsQuad=new Is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};oa.BlurDirectionX=new dt(1,0);oa.BlurDirectionY=new dt(0,1);var cp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ec=class extends xi{constructor(){super();let t=cp;this.uniforms=Ps.clone(t.uniforms),this.material=new Gl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Oe.getTransfer(this._outputColorSpace)===Ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ja&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ci=i=>new fe(i),Mt=(i,t,e)=>new O(i,t,e),gx="#a5673c",hp="#0a5cc0",_x="#b0d6f0",vx="#0a2348";var Pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Jt=(i,t,e)=>i+(t-i)*e,xt=(i,t,e)=>{let n=Pe((e-i)/(t-i));return n*n*(3-2*n)},oM=[["#04070f","#0b1a35","#050b1a",0],["#050d1f","#12356e","#07152f",0],["#081b40","#184f9e","#0a2a62",0],["#0a2a63","#1d66c8","#0c387f",0],["#18224d","#6d5f8c","#184a9c",.3],["#f3cfa6","#ffe6c6","#8fbde6",1],["#dcecf8","#eef6fc","#a9d0ee",.35],["#eef4f8","#f8fbfd","#d3e6f4",.1],["#faf8f5","#fcfbf9","#f6f4f0",0]].map(i=>[ci(i[0]),ci(i[1]),ci(i[2]),i[3]]);function yx(i,t){let e=matchMedia("(prefers-reduced-motion: reduce)"),n={get matches(){return t.calm?t.calm():e.matches}},s=new Pl({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});s.toneMapping=ja;let r=new Ba;r.fog=null;let a=new Ln(34,1,.1,1600),o=new na(s),l=(h,_)=>{let S=new Ba;return S.add(new on(new li(30,32,16),new Fe({color:h,side:Rn}))),_.forEach(([A,N,k,F,W])=>{let $=new on(new Cn(A,N),new Fe({color:ci(F).multiplyScalar(W),side:cn}));$.position.set(...k),$.lookAt(0,0,0),S.add($)}),o.fromScene(S,.02).texture},c=l("#0a0d16",[[16,5,[0,12,3],"#eef6ff",4.5],[2,14,[-12,2,5],"#9cc9ff",6],[1.2,12,[-9,1,-9],"#ffffff",5],[3,9,[12,3,2],"#ffb98a",4.5],[9,1,[5,-4,11],"#ffd8ba",2],[10,.8,[-3,6,-12],"#cfe6ff",5],[10,7,[-4,5,14],"#ffe9d6",1.5]]),u=l("#e9edf0",[[18,9,[0,13,2],"#ffffff",3.4],[3,15,[-13,1,3],"#2a1a10",1],[2.4,15,[13,1,1],"#3a2417",1],[7,14,[-7,3,12],"#ffffff",2.6],[16,2,[0,-9,9],"#caa27f",1],[12,1.4,[2,3,-13],"#1b2b45",1]]);r.environment=c;let f=new Ka("#ffffff",2);r.add(f,f.target);let d="vec3 skyc(vec3 n){float y=n.y;vec3 c=y>0.?mix(mi,hi,smoothstep(0.,.42,y)):mix(mi,lo,smoothstep(0.,.3,-y));float a=max(0.,dot(n,sd));return c+sun*(vec3(1.,.72,.42)*pow(a,14.)*.35+vec3(1.,.9,.72)*pow(a,260.)*1.2);}",m="vec3 inv(vec3 c){c=clamp(c,0.,.984);float p=max(c.r,max(c.g,c.b));if(p<.72){float m=min(c.r,min(c.g,c.b));return c+(m<.04?sqrt(m/6.25)-m:.04);}float q=.0576/(1.-p)+.52;return c*(q/p)+.04;}",v={lo:{value:ci("#000")},mi:{value:ci("#000")},hi:{value:ci("#000")},sun:{value:0},sd:{value:Mt(.5,.02,-1).normalize()},warm:{value:0}},y=new on(new li(200,48,32),new Le({side:Rn,depthWrite:!1,fog:!1,uniforms:v,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${m}varying vec3 d;uniform vec3 lo,mi,hi,sd;uniform float sun,warm;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=y>0.?mix(mi,hi,smoothstep(0.,.42,y)):mix(mi,lo,smoothstep(0.,.3,-y));float a=max(0.,dot(n,sd));c+=sun*(vec3(1.,.72,.42)*pow(a,14.)*.35+vec3(1.,.9,.72)*pow(a,260.)*1.2);c+=warm*vec3(.040,.020,.011)*pow(max(0.,dot(n,normalize(vec3(.16,.04,-1.)))),26.);float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(inv(c+(r-.5)*.003),1.);}`})),g=(h,_=.5,S={})=>{let A=new un({color:"#000000",roughness:.04,ior:1.6,clearcoat:1,clearcoatRoughness:.03,transparent:!0,...S});return A.onBeforeCompile=N=>{Object.assign(N.uniforms,v,{tint:{value:ci(h)},deep:{value:_}}),N.fragmentShader=N.fragmentShader.replace("void main() {",`uniform vec3 lo,mi,hi,sd,tint;uniform float sun,deep;${m}${d}
void main() {`).replace("#include <opaque_fragment>",`vec3 gv=normalize(vViewPosition);vec3 gn=normalize(normal);float gf=pow(1.-abs(dot(gv,gn)),2.6);vec3 gr=refract(-gv,gn,.72);gr=normalize((vec4(gr,0.)*viewMatrix).xyz);vec3 gs=skyc(normalize(gr+vec3(0.,.12,0.)));float body=deep*(.55+.6*gf);vec3 gt=mix(vec3(1.),tint,clamp(body*1.35,0.,1.));outgoingLight=outgoingLight/(1.+outgoingLight*1.4);outgoingLight+=inv(min(gs*gt+tint*.055,vec3(.97)));diffuseColor.a=mix(.62,1.,clamp(gf*1.6,0.,1.))*opacity;
#include <opaque_fragment>`)},A},p=(h,_=.2)=>new un({color:h,metalness:1,roughness:_,clearcoat:.6,clearcoatRoughness:.1}),R=(h,_=.62)=>new un({color:h,transparent:!0,opacity:_,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.05,side:cn,depthWrite:!1}),M=(h,_=1)=>new Fe({color:h,transparent:!0,opacity:_,depthWrite:!1}),T=[],X=(h,_,S)=>{let A=document.createElement("canvas");A.width=h,A.height=_,S(A.getContext("2d"),h,_);let N=new ka(A);return N.colorSpace=vi,N.anisotropy=8,T.push([N,S]),N},U='"Instrument Sans", "Helvetica Neue", Arial, sans-serif',B="Newsreader, Georgia, serif",Z=h=>new Fe({color:h,transparent:!0,blending:en,depthWrite:!1}),C=new Oi(new bi({map:X(128,128,(h,_)=>{let S=h.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"rgba(210,235,255,1)"),S.addColorStop(.25,"rgba(110,180,255,.35)"),S.addColorStop(1,"rgba(60,140,255,0)"),h.fillStyle=S,h.fillRect(0,0,_,_)}),blending:en,depthWrite:!1,transparent:!0})),E=new ae,z=(h,_)=>{let S=h.geometry,A=S.index?S.index.count:S.attributes.position.count;S.setDrawRange(0,Math.floor(A*Pe(_)/6)*6)},it=Mt(0,0,0),Q=Mt(0,0,0),tt={},ot=h=>{let _=new ae,S={g:_};return tt[h]=S,E.add(_),S},L=(h,_,S)=>{let A=new on(h,_);return S.add(A),A};{let h=ot("rec"),_=1.35,S=-1.95,A=.5,N=p("#b87447",.16),k=[];for(let at=S;at<A;at+=.1)k.push(Mt(-_,at,0));for(let at=0;at<=40;at++){let et=Math.PI*(1-at/40);k.push(Mt(_*Math.cos(et),A+_*Math.sin(et),0))}for(let at=A-.05;at>=S;at-=.1)k.push(Mt(_,at,0));L(new nn(new Un(k),260,.15,20),N,h.g);let F=L(new Ki(3.3,.16,.8,4,.06),N,h.g);F.position.y=S-.04;let W=at=>{let et=new oi,mt=_-.13;et.moveTo(0,S+.06),et.lineTo(at*mt,S+.06),et.lineTo(at*mt,A+mt),et.absarc(at*mt,A,mt,Math.PI/2,at>0?Math.PI:0,at>0),et.lineTo(0,S+.06);let $t=new wi(et,{depth:.07,bevelEnabled:!1,curveSegments:28}),Vt=new ae;return L($t,g("#2f86e6",1),Vt),L(new li(.075,20,14),N,Vt).position.set(at*(mt-.16),-.62,.12),Vt.position.x=-at*mt,h.g.add(Vt),Vt},$=W(1),P=W(-1),Y=Z("#7db8ff"),V=L(new Rs(1,48),Y,h.g);V.scale.set(1.15,1.75,1),V.position.set(0,-.2,-.5),Y.map=C.material.map,h.move=(at,et,mt)=>{let $t=xt(.05,.85,et)*1.5*(1-.78*mt);$.rotation.y=$t,P.rotation.y=-$t,Y.opacity=(.35+.65*xt(0,.8,et))*(1-mt)*(1-xt(1,1.0001,et)*.3),V.visible=mt<.02}}{let h=ot("id"),_=new ae;h.g.add(_);let S=[hp,_x,gx,"#f4efe7",vx,"#5f9fdf","#d9a27a"],A=Hu(1.5,.95,.1,.05);h.cards=[];let N=h.face={a:"#1767d2",b:"#063f8c",n:"4111 11",l:"\u2022\u2022 1111"},k=X(900,570,(W,$,P)=>{let Y=W.createLinearGradient(0,0,$,P);Y.addColorStop(0,N.a),Y.addColorStop(1,N.b),W.fillStyle=Y,W.fillRect(0,0,$,P),W.fillStyle="#e9d3b4",W.beginPath(),W.roundRect(60,78,118,92,14),W.fill(),W.fillStyle="#d6ecfb",W.beginPath(),W.roundRect(44,262,398,122,18),W.fill(),W.font=`600 88px ${U}`,W.fillStyle="#0a2348",W.fillText(N.n,66,354),W.fillStyle="rgba(255,255,255,.8)",W.fillText(N.l,470,354),W.font=`500 46px ${U}`,W.fillStyle="#ffffff",W.fillText("First digits",60,468)});S.forEach((W,$)=>{let P=new ae;P.rotation.z=$/7*6.283;let Y=L(A,new un({color:W,roughness:.22,metalness:$===2||$===6?.7:.05,clearcoat:1,clearcoatRoughness:.08}),P);Y.position.y=1.55,Y.rotation.y=.72;let V=L(zu(.24,.18,.04),new un({color:$===3||$===1?"#b98a5e":"#f0dcc0",metalness:.6,roughness:.3,side:cn}),Y);if(V.position.set(-.46,.08,.056),$===0){V.visible=!1;let at=L(zu(1.5,.95,.1),new un({map:k,roughness:.3,clearcoat:1,clearcoatRoughness:.1,emissive:"#ffffff",emissiveMap:k,emissiveIntensity:.25}),Y);at.position.z=.055}_.add(P),h.cards.push(Y)});let F=Mt(0,0,0);h.move=(W,$,P,Y)=>{let V=xt(.35,1,$)*(1-P),at=Jt(.62+(1-xt(0,1,$))*2.6+Math.max(0,Y)*.06,W*.2,P);_.rotation.z=at,h.cards[0].rotation.z=-Math.atan2(Math.sin(at),Math.cos(at))*V,h.cards.forEach((et,mt)=>{et.scale.setScalar(mt===0?1+.62*V:1-.16*V),et.position.set(0,1.55+(mt===0?-.35:.1)*V,mt===0?.5*V:-.25*V),et.rotation.y=mt===0?.72*(1-.9*V):.72})}}{let h=ot("pay"),_=new ae,S=new bn(.92,.92,.19,96,1),A=new Nn(.92,.035,12,96);_.position.set(.55,-1.25,0),_.rotation.z=-.06,h.g.add(_);let N=X(512,512,(P,Y)=>{P.fillStyle="#c98d62",P.fillRect(0,0,Y,Y),P.strokeStyle="#8a4f2c",P.lineWidth=10,P.beginPath(),P.arc(256,256,205,0,7),P.stroke(),P.fillStyle="#7a4324",P.font=`500 330px ${B}`,P.textAlign="center",P.fillText("$",256,366)}),k=P=>{let Y=new ae;L(S,P,Y);let V=L(new Rs(.89,72),new un({map:N,metalness:.35,roughness:.35,clearcoat:.6}),Y);return V.rotation.x=-Math.PI/2,V.position.y=.1,P.transparent&&(V.visible=!1),[.095,-.095].forEach(at=>{let et=L(A,P,Y);et.rotation.x=Math.PI/2,et.position.y=at}),_.add(Y),Y},F=[p("#b87447",.24),p("#caa07c",.24)],W=[];for(let P=0;P<6;P++){let Y=k(F[P%2]);Y.position.set(.05*Math.sin(P*2.1),P*.265,.05*Math.cos(P*1.7)),W.push(Y)}let $=k(F[1]);{let P=L(new Rs(.89,72),$.children[$.children.length-1].material,$);P.rotation.x=Math.PI/2,P.position.y=-.1}h.move=(P,Y,V,at)=>{W.forEach(($t,Vt)=>{let be=Pe((at+1-Vt*.3)/.55),Ae=1-be*be;$t.visible=be>0,$t.position.y=Vt*.265+Ae*3.2,$t.rotation.x=Ae*.5});let et=xt(1.3,2.1,at);$.visible=et>0,$.scale.setScalar(Math.max(.001,et));let mt=(h.net||0)*(1-V);$.position.set(-2.05*mt,Jt(2.42,.92,mt)+.07*Math.sin(P*1.4),.5*mt),$.rotation.set(Math.PI/2,0,-.5*Math.sin(P*.7))}}{let h=ot("prep"),_=new ae;h.g.add(_);let S=($,P,Y,V,at)=>X(1e3,630,(et,mt,$t)=>{let Vt=et.createLinearGradient(0,0,mt,$t);Vt.addColorStop(0,$),Vt.addColorStop(1,P),et.fillStyle=Vt,et.fillRect(0,0,mt,$t),et.fillStyle=at,et.font=`600 88px ${U}`,et.fillText(Y,66,150),et.font=`500 74px ${U}`,et.fillText(typeof V=="string"?V:V(),66,540)}),A=($,P)=>{let Y=new ae,V=new un({map:$,roughness:.3,clearcoat:1,clearcoatRoughness:.1,emissive:"#ffffff",emissiveMap:$,emissiveIntensity:.3});return L(Hu(2.5,1.575,.16,.07),new un({color:P,roughness:.3,clearcoat:1}),Y),L(zu(2.5,1.575,.16),V,Y).position.z=.074,_.add(Y),Y.userData=V,Y},N=A(S("#3a4a72","#1a2746","Card number",()=>h.num||"4111 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 1111","#e7edf8"),"#1a2746"),k=A(S("#d9eefc","#8fc6f2","Network token",()=>h.tnum||"4895 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 7720","#0a2348"),"#8fc6f2"),F=eo(2.74,1.81,.24).getSpacedPoints(160).map($=>Mt($.x,$.y,0)),W=L(new nn(new Un(F.slice(0,-1),!0),260,.06,14,!0),p("#c9885a",.15),_);h.tok=1,h.move=($,P)=>{let Y=xt(.3,.95,P)*h.tok;_.rotation.set(-.06,.26+.08*Math.sin($*.5),0),N.position.set(.5,-.98-.06*Y,-.35-.3*Y),k.position.set(-.42,.92,.1+.3*Y),k.scale.setScalar(1+.05*Y),N.userData.emissiveIntensity=.34-.2*Y,W.position.lerpVectors(it.set(.5,-.98,-.1),Q.set(-.42,.92,.47),Y),W.scale.setScalar(1+.05*Y)}}{let h=ot("risk"),_=(V,at)=>{let et=new oi;return et.moveTo(0,1.55*V),et.bezierCurveTo(.5*V,1.28*V,.95*V,1.14*V,1.4*V,1.1*V),et.lineTo(1.4*V,.1*V),et.bezierCurveTo(1.4*V,-.85*V,.75*V,-1.45*V,0,-1.8*V),et.bezierCurveTo(-.75*V,-1.45*V,-1.4*V,-.85*V,-1.4*V,.1*V),et.lineTo(-1.4*V,1.1*V),et.bezierCurveTo(-.95*V,1.14*V,-.5*V,1.28*V,0,1.55*V),et},S=new ae;h.g.add(S);let A=_(1).getSpacedPoints(120).map(V=>Mt(V.x,V.y,0));L(new nn(new Un(A.slice(0,-1),!0),240,.1,16,!0),p("#b87447",.16),S);let N=new wi(_(.93),{depth:.16,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05,bevelSegments:4,curveSegments:24});N.translate(0,0,-.08),L(N,g("#2b83ea",.9),S);let k=new Un([Mt(-.58,-.08,.2),Mt(-.16,-.5,.2),Mt(-.14,-.5,.2),Mt(.66,.42,.2)],!1,"catmullrom",0),F=L(new nn(k,90,.085,14),new un({color:"#ffffff",roughness:.25,clearcoat:1,emissive:"#9ccfff",emissiveIntensity:.35}),S),W=[Mt(-.58,-.08,.2),Mt(.66,.42,.2)].map(V=>{let at=L(new li(.085,16,12),F.material,S);return at.position.copy(V),at}),$=new ae,P=new un({color:"#c23b22",roughness:.3,clearcoat:1});[[-.5,.42,.5,-.58],[.5,.42,-.5,-.58]].forEach(V=>L(new nn(new ps(Mt(V[0],V[1],.2),Mt(V[2],V[3],.2)),1,.09,14),P,$)),[[-.5,.42],[.5,-.58],[.5,.42],[-.5,-.58]].forEach(V=>L(new li(.09,16,12),P,$).position.set(V[0],V[1],.2)),$.visible=!1,S.add($);let Y=L(new Nn(1.75,.02,8,160),M("#cfe8ff"),h.g);Y.rotation.x=Math.PI/2,h.scan=Y,h.tick=F.material,h.move=(V,at)=>{S.rotation.y=.3*Math.sin(V*.6);let et=xt(.62,1,at);z(F,et),F.visible=W[0].visible=et>.01,W[1].visible=et>.985,$.visible=!!h.bad&&et>.01,$.scale.setScalar(Math.max(.01,et)),h.bad&&(F.visible=W[0].visible=W[1].visible=!1);let mt=1-2*xt(0,.66,at);Y.material.opacity=1-xt(.7,1,at),Y.position.y=mt*1.45,Y.scale.set(1-.18*mt*mt,1-.18*mt*mt,1)}}{let h=ot("plan"),_=new ae;h.g.add(_);let S=L(new Ki(3.7,2.5,.07,5,.035),new un({color:"#0b4fae",roughness:.55,clearcoat:.25,clearcoatRoughness:.5,transparent:!0,opacity:.96}),_);S.position.z=-.1,h.sheet=S;let A=[];for(let ue=-8;ue<=8;ue++)A.push(ue*.21,-1.16,0,ue*.21,1.16,0);for(let ue=-5;ue<=5;ue++)A.push(-1.76,ue*.21,0,1.76,ue*.21,0);let N=new ze;N.setAttribute("position",new te(A,3));let k=new Nl(N,new Ha({color:"#8fc4ff",transparent:!0,opacity:.28,depthWrite:!1}));k.position.z=-.055,_.add(k);let F=null,W=[-1.42,-.47,.47,1.42],$=[.76,0,-.76],P=(ue,Ie,$e,Qe)=>new Ga(Mt(ue,Ie,0),Mt((ue+$e)/2,Ie,0),Mt((ue+$e)/2,Qe,0),Mt($e,Qe,0)),Y=(ue,Ie)=>[[W[0],0,W[1],$[ue]],[W[1],$[ue],W[2],$[Ie]],[W[2],$[Ie],W[3],0]],V=M("#a9d0fb",.75);$.forEach(ue=>{L(new nn(P(W[0],0,W[1],ue),30,.014,6),V,_),L(new nn(P(W[2],ue,W[3],0),30,.014,6),V,_),$.forEach(Ie=>L(new nn(P(W[1],ue,W[2],Ie),30,.014,6),V,_))});let at=new un({color:"#f1b98c",metalness:.5,roughness:.25,emissive:"#e08a50",emissiveIntensity:.75});F=Y(0,2);let et=F.map(ue=>{let Ie=L(new nn(P(...ue),40,.045,12),at,_);return Ie.position.z=.05,Ie}),mt=[],$t=[[0,0],[2,1],[1,0]].map(([ue,Ie])=>{let $e=new ae,Qe=M("#ffffff",0);return[[W[0],0,W[1],$[ue]],[W[1],$[ue],W[2],$[Ie]],[W[2],$[Ie],W[3],0]].forEach(ln=>L(new nn(P(...ln),30,.024,8),Qe,$e)),$e.position.z=.03,_.add($e),$e.userData=Qe,$e}),Vt=new un({color:"#dcecfb",roughness:.25,clearcoat:1}),be=(ue,Ie,$e)=>{let Qe=L(new li($e?.17:.115,32,20),$e?at:Vt,_);return Qe.position.set(ue,Ie,.05),Qe},Ae=[be(W[0],0,1),be(W[3],0,1)],Ce=[1,2].map(ue=>$.map(Ie=>[be(W[ue],Ie,1),be(W[ue],Ie,0)]));h.route=(ue,Ie)=>{F=Y(ue,Ie),et.forEach(($e,Qe)=>{$e.geometry.dispose(),$e.geometry=new nn(P(...F[Qe]),40,.045,12)}),Ce.forEach(($e,Qe)=>$e.forEach((ln,rn)=>{let ge=rn===(Qe?Ie:ue);ln[0].visible=ge,ln[1].visible=!ge})),mt.splice(0,9,Ae[0],Ce[0][ue][0],Ce[1][Ie][0],Ae[1])},h.route(0,2);let Bn=L(new li(.09,20,14),new Fe({color:"#ffffff"}),_);h.move=(ue,Ie)=>{_.rotation.set(-.08,.34+.1*Math.sin(ue*.5),0),$t.forEach((rn,ge)=>{let pi=(Ie-ge*.17)/.17;rn.userData.opacity=pi>0&&pi<1?.9*Math.sin(pi*Math.PI):0,rn.visible=rn.userData.opacity>0});let $e=xt(.5,1,Ie)*3;et.forEach((rn,ge)=>{z(rn,$e-ge),rn.visible=$e-ge>.01}),mt.forEach((rn,ge)=>{rn.scale.setScalar(.62+.38*Pe(($e-ge+.25)*4))}),Bn.visible=Ie>=1;let Qe=ue*.45%1*3,ln=Math.min(2,Math.floor(Qe));Bn.position.copy(P(...F[ln]).getPoint(Qe-ln)),Bn.position.z=.14}}{let h=ot("net"),_=new ae,S=M("#9cc4ee",.7);h.g.add(_);for(let P=0;P<12;P++){let Y=L(new Nn(2.7,.014,6,160),S,_);Y.rotation.y=P/12*Math.PI}for(let P=1;P<9;P++){let Y=P/9*Math.PI,V=L(new Nn(2.7*Math.sin(Y),.014,6,160),S,_);V.rotation.x=Math.PI/2,V.position.y=2.7*Math.cos(Y)}h.wire=S;let A=new ae;h.g.add(A),h.core=A;let N=new ae,k=new ae;A.add(N,k);let F=new un({color:"#0d8a49",roughness:.28,clearcoat:1,clearcoatRoughness:.08}),W=new un({color:"#ffffff",roughness:.3,clearcoat:1,emissive:"#ffffff",emissiveIntensity:.25}),$=new oi;for(let P=0;P<=144;P++){let Y=P/144*6.28319,V=1+.055*Math.cos(Y*18);P?$.lineTo(V*Math.cos(Y),V*Math.sin(Y)):$.moveTo(V,0)}L(new wi($,{depth:.14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),F,A),L(new Nn(.8,.025,10,90),W,A).position.z=.18,L(new nn(new Un([Mt(-.4,-.02,.22),Mt(-.12,-.31,.22),Mt(-.1,-.31,.22),Mt(.44,.3,.22)],!1,"catmullrom",0),80,.075,14),W,N),[Mt(-.4,-.02,.22),Mt(.44,.3,.22)].forEach(P=>{L(new li(.075,16,12),W,N).position.copy(P)}),[[-.36,.36,.36,-.36],[.36,.36,-.36,-.36]].forEach(P=>{L(new nn(new ps(Mt(P[0],P[1],.22),Mt(P[2],P[3],.22)),1,.075,14),W,k),[0,2].forEach(Y=>L(new li(.075,16,12),W,k).position.set(P[Y],P[Y+1],.22))}),h.say=P=>{N.visible=P,k.visible=!P,F.color.set(P?"#0d8a49":"#b3341f")},h.say(!0),h.burst=[0,1,2].map(()=>{let P=L(new Vl(.965,1,128),M("#ffffff"),h.g);return P.material.side=cn,P}),h.move=P=>{_.rotation.set(0,P*.18,.35)}}{let h=ot("note"),_=new ae,S=p("#c08050",.16);h.g.add(_),S.side=cn;let A=[[0,.98],[.2,.97],[.42,.88],[.56,.7],[.63,.42],[.69,.05],[.8,-.32],[1,-.6],[1.16,-.74],[1.17,-.84],[1.06,-.86]].map($=>new dt($[0],$[1])),N=new sr(A).getPoints(70);L(new rr(N,96),S,_);let k=L(new Nn(.17,.055,14,40),S,_);k.position.y=1.14;let F=L(new li(.24,32,20),g("#2f86e6",1),_);F.position.y=-.98;let W=L(new Nn(.98,.03,10,90),p("#e8c3a2",.12),_);W.rotation.x=Math.PI/2,W.position.y=-.58,_.position.y=1,_.children.forEach($=>{$.position.y-=1}),h.rings=[0,1,2,3].map(()=>{let $=L(new Nn(1,.016,8,160),M(hp),h.g);return $.position.y=-.1,$}),h.far=2.3,h.move=($,P,Y,V)=>{let at=Math.max(0,V+.35),et=at>0?Math.exp(-at*.75)*Math.sin(at*11)*.42:0;_.rotation.z=et*(1-Y)+.05*Math.sin($*1.3)*Math.max(Y,.25),F.position.x=-_.rotation.z*.7,h.rings.forEach((mt,$t)=>{let Vt=($*.3+$t/4)%1;mt.scale.setScalar(1.15+Vt*h.far),mt.material.opacity=(1-Vt)*Math.min(1,Vt*6)*.6*xt(.7,1,P)})}}let _t=(h,_,S)=>h<_?Math.min(_,h+S):Math.max(_,h-S),st=t.systems,Gt=t.flows,qt=["rec","id","risk","plan","prep","net","note","pay"],Pt=Mt(0,0,0),yt=Mt(0,0,0),Me=Mt(0,0,0),rt=Mt(0,0,0),bt=ci("#fff");f.intensity=2.2,f.position.set(-8,14,16);let kt=new Ka("#ffb27a",1.5);kt.position.set(6,3,-14),r.add(kt,kt.target),r.environmentIntensity=.75;let It="float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*8.7)*.08;}",le="uniform float dawn,night;vec3 band(){return mix(mix(vec3(.80,.40,.24),vec3(.075,.150,.33),night),vec3(.99,.88,.76),dawn);}vec3 haze(){return mix(mix(vec3(.17,.25,.42),vec3(.050,.115,.27),night),vec3(.80,.88,.94),dawn);}vec3 airc(vec3 dir){float s=pow(max(0.,dot(normalize(vec3(dir.x,0.,dir.z)),normalize(vec3(.22,0.,-1.)))),5.);return mix(haze(),band(),s*.85);}",ne={dawn:{value:.1},t:{value:0},dip:{value:.02},night:{value:1},far:{value:260},px:{value:800}},oe=new on(new li(900,48,32),new Le({side:Rn,depthWrite:!1,uniforms:ne,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${It}${le}varying vec3 d;uniform float dip,t;void main(){vec3 n=normalize(d);float y=n.y+dip;vec3 top=mix(vec3(.010,.026,.085),vec3(.27,.53,.80),dawn),mid=mix(vec3(.030,.105,.27),vec3(.55,.76,.92),dawn);vec3 a=airc(n);vec3 c=mix(a,mix(mix(vec3(.10,.24,.42),vec3(.80,.89,.95),dawn),mid,smoothstep(.06,.26,y)),smoothstep(.0,.11,y));c=mix(c,top,smoothstep(.18,.62,y));float s=max(0.,dot(n,normalize(vec3(.22,-dip+.012,-1.))));c+=vec3(1.,.55,.24)*(pow(s,60.)*.30+pow(s,420.)*.5)*mix(.8,.55,dawn)*(1.-night*.94)*smoothstep(-.02,.02,y);vec2 g=n.xz/(n.y+.35)*70.;float st=hs(floor(g));vec2 fp=fract(g)-.5;c+=vec3(.8,.9,1.)*step(mix(.985,.972,night),st)*smoothstep(.16,.0,length(fp))*(.4+.6*sin(t*1.3+st*900.)*.5+.3)*smoothstep(mix(.16,.02,night),mix(.5,.22,night),y)*(1.-dawn)*(1.+night*.8);float r=hs(gl_FragCoord.xy*.013+t);gl_FragColor=vec4(pow(max(c+(r-.5)*.006,0.),vec3(2.2)),1.);}`}));oe.renderOrder=-10,r.add(oe);let Se=new on(new Cn(2600,2600),new Le({uniforms:ne,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${It}${le}varying vec3 w;uniform float far,dip;void main(){vec3 v=w-cameraPosition;float d=length(v);vec2 q=w.xz;float n=fb(q*.012+4.);float n2=fb(q*.07);float wa=smoothstep(.47,.44,fb(q*.0062+vec2(11.3,2.6)));vec3 la=mix(mix(vec3(.018,.046,.105),vec3(.036,.080,.160),n2),mix(vec3(.60,.69,.70),vec3(.80,.81,.76),n2),dawn);vec3 wt=mix(vec3(.030,.080,.17),vec3(.62,.78,.88),dawn);vec3 c=mix(la,wt,wa*.9);c*=.86+.3*n;float f=1.-exp(-pow(d/far,2.2));vec3 air=mix(mix(vec3(.055,.125,.26),vec3(.78,.87,.93),dawn),airc(normalize(v)),smoothstep(.50,.96,f));{float s2=max(0.,dot(normalize(v),normalize(vec3(.22,-dip+.012,-1.))));air+=vec3(1.,.55,.24)*(pow(s2,60.)*.30+pow(s2,420.)*.5)*mix(.8,.55,dawn)*(1.-night*.94)*.55*smoothstep(.86,1.,f);}gl_FragColor=vec4(pow(mix(c,air,f),vec3(2.2)),1.);}`}));Se.rotation.x=-Math.PI/2,Se.renderOrder=-9,r.add(Se);let w=t.functions,ut=w.map(()=>Mt(0,0,0)),ft={},Ut={};st.forEach(h=>{ft[h.id]=Mt(0,0,0),Ut[h.id]=Mt(0,0,0)});let ct=!1,ie=[5,-1.5,3.2,-4.6,1.8,-3.8,2.6,-2.4],Dt=[-51,-38.6,-26.2,-13.8,-1.4,11,23.4,42.4],Ft={};w.forEach((h,_)=>h.sys.forEach(S=>{Ft[S]=_}));let D=()=>w.forEach((h,_)=>{ct?ut[_].set(-9+ie[_]*.8,0,(_-3.5)*11.5):ut[_].set(Dt[_],0,-15+ie[_]),h.sys.forEach((S,A)=>{ct?ft[S].set(ut[_].x+4+(A%2?3.6:-.6),0,ut[_].z+(h.sys.length>2?7.5+A*7:9+A*10)):h.sys.length>2?ft[S].set(Dt[_]+(A===0||A===3?-6.6:6.6),0,A<2?1.5+A*1.4:24-(A-2)*1.2):ft[S].set(Dt[_]+(h.sys.length<2?0:A?1:-.8),0,h.sys.length<2?10.5:.8+A*22+_%2*1.2),Ut[S].copy(ft[S])})}),x=new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{...ne,hot:{value:-1},dim:{value:0}},vertexShader:"attribute vec4 a;attribute float own;varying vec3 c;varying float o;uniform float t,px,far,dawn,hot,dim;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);float d=-m.z;gl_Position=projectionMatrix*m;float s=a.w*px/d;gl_PointSize=clamp(s,1.15,14.);o=min(1.,s/1.15)*exp(-pow(d/far,2.)*.9)*(1.-dawn*.93)*(.78+.22*sin(t*(1.+a.x)+a.y*60.));o*=mix(1.,own==hot?1.35:.42,dim);c=mix(vec3(1.,.55,.20),vec3(.45,.72,1.),a.z)*(1.25+a.x*1.4);}",fragmentShader:"varying vec3 c;varying float o;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.05,r)*o,1.);}"}),j=null,gt=(h,_=1)=>new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{...ne,c:{value:ci(h)},on:{value:1},h:{value:2},k:{value:_},sp:{value:.05},rp:{value:5}},vertexShader:"varying float u,d;uniform float k,px;void main(){u=uv.x;vec3 p=position-normal*.1;d=length((modelViewMatrix*vec4(p,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+normal*max(.012,d*1.25*k/px),1.);}",fragmentShader:"varying float u,d;uniform vec3 c;uniform float on,h,t,sp,rp,dawn;void main(){float f=fract(u*rp-t*sp*rp);float a=.42+1.5*pow(f,9.);float lead=smoothstep(h-.06,h,u)*step(u,h);a=(a+lead*1.6)*step(u,h);gl_FragColor=vec4(c*a*on*mix(1.,.55,dawn),1.);}"}),vt=(h,_,S,A=0)=>{let N=h.distanceTo(_),k=Pt.set(-(_.z-h.z),0,_.x-h.x).normalize().multiplyScalar(A).clone();return new Un([0,.16,.34,.5,.66,.84,1].map(F=>Mt(Jt(h.x,_.x,F)+k.x*Math.sin(F*Math.PI),.16+Math.sin(F*Math.PI)*N*S,Jt(h.z,_.z,F)+k.z*Math.sin(F*Math.PI))))},pt=X(256,256,(h,_)=>{let S=h.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(.18,"rgba(255,255,255,.45)"),S.addColorStop(.5,"rgba(255,255,255,.1)"),S.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=S,h.fillRect(0,0,_,_)}),Ot=(h,_,S)=>{let A=new Oi(new bi({map:pt,color:h,blending:en,transparent:!0,depthWrite:!1,depthTest:!1}));return A.scale.setScalar(_),S.add(A),A},Lt=X(32,256,(h,_,S)=>{let A=h.createLinearGradient(0,0,0,S);A.addColorStop(0,"rgba(255,255,255,0)"),A.addColorStop(1,"rgba(255,255,255,.9)"),h.fillStyle=A;let N=h.createLinearGradient(0,0,_,0);h.fillRect(0,0,_,S),N.addColorStop(0,"rgba(0,0,0,1)"),N.addColorStop(.5,"rgba(0,0,0,0)"),N.addColorStop(1,"rgba(0,0,0,1)"),h.globalCompositeOperation="destination-out",h.fillStyle=N,h.fillRect(0,0,_,S),h.globalCompositeOperation="source-over"}),Wt=null,de=null,St=null,Ht=[],xe=[],ce=[],Yt=()=>{D(),j&&(r.remove(j),j.geometry.dispose());let h=la(7),_=[],S=[],A=[],N=(P,Y,V,at,et)=>{_.push(P,.04,Y),S.push(h(),h(),at,V),A.push(et)};st.forEach((P,Y)=>{let V=ft[P.id],at=h()*.5-.25,et=Math.cos(at),mt=Math.sin(at);for(let $t=0;$t<430;$t++){let Vt=h()<.74,be=h()*6.283,Ae=Math.pow(h(),.75)*5.6,Ce=Math.cos(be)*Ae*1.1,Bn=Math.sin(be)*Ae;Vt&&(h()<.5?Ce=Math.round(Ce/.72)*.72:Bn=Math.round(Bn/.72)*.72),N(V.x+Ce*et-Bn*mt,V.z+Ce*mt+Bn*et,.09+h()*h()*.26,h()<.32?1:0,Y)}}),ut.forEach(P=>{for(let Y=0;Y<300;Y++){let V=h()*6.283,at=1+Math.pow(h(),.8)*7;N(P.x+Math.cos(V)*at*1.2,P.z+Math.sin(V)*at*.8,.07+h()*h()*.2,h()<.5?1:0,-2)}});for(let P=0;P<5200;P++){let Y=h(),V=(Math.floor(h()*26)-12.5)*17,at=(Math.floor(h()*44)-14)*17,et=Y<.7?5:22,mt=(h()+h()+h()-1.5)*et,$t=(h()+h()+h()-1.5)*et,Vt=V+mt+Math.sin(at)*6,be=at+$t+Math.cos(V)*6;h()<.5?Vt=Math.round(Vt/.9)*.9:be=Math.round(be/.9)*.9,!(st.some(Ae=>Math.hypot(Vt-ft[Ae.id].x,be-ft[Ae.id].z)<6)||Math.abs(Vt-1.6)<(be>505?60:13)&&be>300)&&N(Vt,be,.1+h()*h()*.3,h()<.22?1:0,-2)}for(let P=0;P<3e3;P++){let Y=Math.floor(h()*30),V=Math.sin(Y*71.3+4)*43758.5,at=Math.sin(Y*23.9+2)*24634.6,et=(V-Math.floor(V)-.46)*200,mt=330+(at-Math.floor(at))*175,$t=Math.pow(h(),1.4)*11,Vt=h()*6.283,be=et+Math.cos(Vt)*$t*1.3,Ae=mt+Math.sin(Vt)*$t;h()<.5?be=Math.round(be/.9)*.9:Ae=Math.round(Ae/.9)*.9,!(Math.abs(be-1.6)<14||Ae>512)&&N(be,Ae,.1+h()*h()*.3,h()<.25?1:0,-2)}for(let P=0;P<7;P++){let Y=-120+P*40,V=h()*.5-.25;for(let at=0;at<210;at++){let et=60-at*.8;N(Y+Math.sin(et*.05+P*1.7)*12+V*et+(h()-.5)*.5,et,.13+h()*.08,.12,-2)}}for(let P=0;P<2600;P++){let Y=Math.floor(h()*34),V=Math.sin(Y*91.7)*43758.5,at=Math.sin(Y*37.3)*24634.6,et=(V-Math.floor(V)-.5)*190,mt=(at-Math.floor(at))*130-82,$t=Math.pow(h(),1.5)*8,Vt=h()*6.283,be=et+Math.cos(Vt)*$t*1.3,Ae=mt+Math.sin(Vt)*$t;h()<.5?be=Math.round(be/.8)*.8:Ae=Math.round(Ae/.8)*.8,N(be,Ae,.08+h()*h()*.26,h()<.25?1:0,-2)}for(let P=0;P<9;P++){let Y=(h()-.5)*240,V=h()*1.2-.6;if(!(Math.abs(Y)<34))for(let at=0;at<150;at++){let et=470-at*4.4+h();N(Y+Math.sin(et*.012+P)*26+V*et*.2,et,.16,.1,-2)}}let k=new ze;k.setAttribute("position",new te(_,3)),k.setAttribute("a",new te(S,4)),k.setAttribute("own",new te(A,1)),j=new ir(k,x),j.frustumCulled=!1,r.add(j),[St,...Ht.map(P=>P.m),...xe.map(P=>P.m),...ce.map(P=>P.m)].forEach(P=>{P&&(r.remove(P),P.geometry.dispose(),P.material.dispose())});let F=Wt=[];ut.forEach((P,Y)=>{if(F.push(Mt(P.x,.25,P.z)),Y<7){let V=ut[Y+1];F.push(Mt((P.x+V.x)/2,2.2,(P.z+V.z)/2))}}),de=new Un(F,!1,"catmullrom",.5),St=L(new nn(de,420,.1,8),gt("#7fc0ff",2.6),r),St.frustumCulled=!1,St.material.uniforms.rp.value=0,St.material.uniforms.sp.value=0;let W=(P,Y,V,at,et,mt)=>{let $t=vt(ft[P],ft[Y],V,at),Vt=L(new nn($t,60,.1,6),gt(et,mt),r);return Vt.material.uniforms.rp.value=Math.max(1,Math.round($t.getLength()/9)),Vt.material.uniforms.sp.value=5/$t.getLength(),Vt.frustumCulled=!1,{a:P,b:Y,m:Vt,on:0}},$=t.route;Ht=$.slice(1).map((P,Y)=>W($[Y],P,.12,0,"#6fb8ff",1.2)),xe=t.links.map(([P,Y])=>{let V=W(P,Y,.08,.8,"#7ea3cf",.7);return V.m.material.uniforms.sp.value=0,V}),ce=st.map(P=>{let Y=L(new nn(new ps(Mt(ut[Ft[P.id]].x,.1,ut[Ft[P.id]].z),Mt(ft[P.id].x,.1,ft[P.id].z)),20,.1,5),gt("#ffd0a0",.6),r);return Y.material.uniforms.sp.value=0,Y.frustumCulled=!1,{id:P.id,m:Y}})},pe=(h,_)=>{let S=new ae;r.add(S);let A={g:S,grow:0,seen:1,big:_};return A.halo=Ot(h,13,S),A.halo.position.y=.6,A.core=Ot("#ffffff",3.6,S),A.core.position.y=.5,A.rings=[1.5,2.1].map((N,k)=>{let F=L(new Nn(N,.035-.012*k,6,90),new Fe({color:h,transparent:!0,blending:en,depthWrite:!1}),S);return F.rotation.x=Math.PI/2,F.position.y=.05,F}),A.beam=new Oi(new bi({map:Lt,color:h,blending:en,transparent:!0,depthWrite:!1})),A.beam.center.set(.5,0),A.beam.scale.set(.7,7,1),S.add(A.beam),A},me={};st.forEach(h=>{me[h.id]=pe("#a9d4ff",0)});let Ke=w.map(()=>pe("#ffd2a0",1)),q=X(64,256,(h,_,S)=>{let A=h.createLinearGradient(0,0,0,S);A.addColorStop(0,"rgba(255,255,255,0)"),A.addColorStop(.12,"rgba(255,255,255,.9)"),A.addColorStop(.6,"rgba(255,255,255,.5)"),A.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=A,h.fillRect(0,0,_,S);let N=h.createLinearGradient(0,0,_,0);N.addColorStop(0,"rgba(0,0,0,1)"),N.addColorStop(.1,"rgba(0,0,0,.15)"),N.addColorStop(.5,"rgba(0,0,0,.35)"),N.addColorStop(.9,"rgba(0,0,0,.15)"),N.addColorStop(1,"rgba(0,0,0,1)"),h.globalCompositeOperation="destination-out",h.fillStyle=N,h.fillRect(0,0,_,S),h.globalCompositeOperation="source-over"}),At=w.map(()=>{let h=L(new Cn(1,1),new Fe({map:q,color:"#3f7fc8",transparent:!0,blending:en,depthWrite:!1,opacity:0}),r);return h.rotation.x=-Math.PI/2,h.position.y=.02,h.renderOrder=-5,h}),lt=new ae;r.add(lt);let ht=1.6,Ct=556,se=(h,_,S)=>{let A=document.createElement("canvas");A.width=h,A.height=_,S(A.getContext("2d"),h,_);let N=new ka(A);return N.colorSpace=vi,N.anisotropy=8,N},Te=(h,_,S)=>{let A=[],N=[],k=[];for(let $=0;$<=h;$++){let P=$/h,Y=S(P);for(let V=0;V<=_;V++){let at=V/_*6.28318;A.push(Math.sin(at)*Y.rx,Y.y+Math.cos(at)*Y.ry,Y.z),N.push(P,V/_)}}for(let $=0;$<h;$++)for(let P=0;P<_;P++){let Y=$*(_+1)+P,V=Y+_+1;k.push(Y,Y+1,V,Y+1,V+1,V)}let F=new ze;F.setAttribute("position",new te(A,3)),F.setAttribute("uv",new te(N,2)),F.setIndex(k),F.computeVertexNormals();let W=F.attributes.normal;for(let $=0;$<=h;$++){let P=$*(_+1),Y=P+_,V=W.getX(P)+W.getX(Y),at=W.getY(P)+W.getY(Y),et=W.getZ(P)+W.getZ(Y),mt=Math.hypot(V,at,et)||1;[P,Y].forEach($t=>W.setXYZ($t,V/mt,at/mt,et/mt))}return F},je="#e9eef5",_n="#0b2550",Re="#c98d62",Fn=(h={})=>new un({color:je,metalness:.15,roughness:.28,clearcoat:1,clearcoatRoughness:.08,side:cn,...h}),Qn=new un({color:"#12356f",metalness:0,roughness:.34,clearcoat:.7,clearcoatRoughness:.12,envMapIntensity:.22,side:cn}),Ls=p(Re,.22),ti=new jn({color:"#0a1020",roughness:.5,metalness:.4}),no={jet:{v:.35},rocket:{v:.35}},ca=h=>se(2048,1024,(_,S,A)=>{_.fillStyle=h?"#000":je,_.fillRect(0,0,S,A);let N=F=>{F(1),F(-1)},k=(F,W)=>(W>0?F:360-F)/360*A;h||N(F=>{_.fillStyle=_n,_.beginPath(),_.moveTo(0,k(122,F)),_.bezierCurveTo(S*.18,k(122,F),S*.3,k(118,F),S*.55,k(112,F)),_.bezierCurveTo(S*.75,k(106,F),S*.85,k(70,F),S,k(28,F)),_.lineTo(S,A/2),_.lineTo(0,A/2),_.fill(),_.strokeStyle=Re,_.lineWidth=9,_.beginPath(),_.moveTo(0,k(116,F)),_.bezierCurveTo(S*.18,k(116,F),S*.3,k(112,F),S*.55,k(106,F)),_.bezierCurveTo(S*.75,k(100,F),S*.85,k(64,F),S,k(20,F)),_.stroke()}),N(F=>{for(let W=0;W<8;W++){let $=S*(.235+W*.047),P=k(82,F);_.fillStyle=h?"#ffd9a6":"#141c2c",_.beginPath(),_.ellipse($,P,25,26,0,0,7),_.fill(),h||(_.strokeStyle="#b9c4d2",_.lineWidth=4,_.stroke())}_.fillStyle=h?"#274a72":"#0c1424",_.beginPath(),_.moveTo(S*.078,k(4,F)),_.lineTo(S*.078,k(38,F)),_.quadraticCurveTo(S*.083,k(62,F),S*.106,k(66,F)),_.lineTo(S*.15,k(67,F)),_.quadraticCurveTo(S*.157,k(58,F),S*.146,k(50,F)),_.lineTo(S*.121,k(30,F)),_.lineTo(S*.114,k(4,F)),_.fill(),h||(_.strokeStyle=je,_.lineWidth=7,_.beginPath(),_.moveTo(S*.112,k(36,F)),_.lineTo(S*.097,k(66,F)),_.stroke())})}),io=h=>{let S=Math.pow(Math.sin(Pe(h/.3)*Math.PI/2),.72),A=1-.93*Math.pow(xt(.56,1.02,h),1.1),N=.74*S*A+.004;return{rx:N*.96,ry:N,y:-.2*Math.pow(1-Pe(h/.3),2)+.5*Math.pow(xt(.5,1,h),1.3),z:(h-.45)*10}},cr=()=>{let h=new ae,_=10,S=V=>{let at=Math.pow(Math.sin(Pe(V/.3)*Math.PI/2),.72),et=1-.93*Math.pow(xt(.56,1.02,V),1.1),mt=.74*at*et+.004;return{rx:mt*.96,ry:mt,y:-.2*Math.pow(1-Pe(V/.3),2)+.5*Math.pow(xt(.5,1,V),1.3),z:(V-.45)*_}},A=ca(!0),N=L(Te(110,64,S),Fn({color:"#ffffff",map:ca(!1),emissive:"#ffffff",emissiveMap:A,emissiveIntensity:1.1}),h);h.userData.body=N.material;let k=(V,at,et,mt=.035)=>{let $t=new oi;return V.forEach((Vt,be)=>be?$t.lineTo(Vt[0],Vt[1]):$t.moveTo(Vt[0],Vt[1])),$t.closePath(),L(new wi($t,{depth:at,bevelEnabled:!0,bevelThickness:mt,bevelSize:mt*1.6,bevelSegments:4}),et,h)};[1,-1].forEach(V=>{let at=k([[V*.3,-.5],[V*5.1,2.35],[V*5.35,2.7],[V*5.35,3.15],[V*1.6,2.05],[V*.3,2.2]],.05,Fn());at.rotation.x=Math.PI/2,at.position.y=-.34,at.rotation.y=V*.075;let et=L(new nn(new ps(Mt(V*.5,-.36,-.42),Mt(V*5.14,.02,2.36)),2,.035,8),Ls,h),mt=new oi;mt.moveTo(0,0),mt.lineTo(.62,0),mt.lineTo(1.02,1.05),mt.lineTo(.72,1.05),mt.closePath();let $t=L(new wi(mt,{depth:.035,bevelEnabled:!0,bevelThickness:.02,bevelSize:.03,bevelSegments:3}),Qn,h);$t.rotation.y=-Math.PI/2,$t.position.set(V*5.36,.03,2.6),$t.rotation.order="ZYX",$t.rotation.z=-V*.22;let Vt=new ae;Vt.position.set(V*1.17,.36,2.35),h.add(Vt);let be=[[.3,-1.02],[.37,-1.08],[.42,-1],[.47,-.6],[.47,0],[.41,.6],[.3,1.06],[.27,1.06],[.27,.8]].map(rn=>new dt(rn[0],rn[1])),Ae=L(new rr(new sr(be).getPoints(50),48),Fn(),Vt);Ae.rotation.x=Math.PI/2;let Ce=L(new Nn(.375,.045,12,60),Ls,Vt);Ce.position.z=-1.05;let Bn=L(new Rs(.33,40),ti,Vt);Bn.position.z=-.8,Bn.rotation.y=Math.PI;let ue=new ae;ue.position.z=-.84,Vt.add(ue);{let rn=new za(new gn(.05,.29,.012),p("#8f9bb0",.3),14),ge=new dn;for(let pi=0;pi<14;pi++){let yr=pi/14*6.283;ge.position.set(Math.sin(yr)*.17,Math.cos(yr)*.17,0),ge.rotation.set(0,.5,-yr,"ZYX"),ge.updateMatrix(),rn.setMatrixAt(pi,ge.matrix)}rn.frustumCulled=!1,ue.add(rn)}let Ie=L(new Wa(.09,.2,20),Ls,Vt);Ie.rotation.x=-Math.PI/2,Ie.position.z=-.92;let $e=L(new gn(.55,.1,1.1),Fn(),Vt);$e.position.x=-V*.5;let Qe=L(new Rs(.27,36),new Fe({color:"#8fc4ff",transparent:!0,blending:en,depthWrite:!1,side:cn}),Vt);Qe.position.z=1;let ln=Ot("#6fb4ff",1.9,Vt);ln.position.z=1.15,ln.material.depthTest=!0,(h.userData.hot||=[]).push([Qe,ln]),(h.userData.fans||=[]).push(ue)});let F=new oi;F.moveTo(2.5,.5),F.lineTo(4.25,2.55),F.lineTo(5.15,2.55),F.lineTo(4.85,.55),F.closePath();let W=L(new wi(F,{depth:.06,bevelEnabled:!0,bevelThickness:.035,bevelSize:.05,bevelSegments:4}),Qn,h);W.rotation.y=-Math.PI/2,W.position.x=.03,[1,-1].forEach(V=>{let at=k([[0,4.15],[V*1.9,4.95],[V*1.95,5.35],[0,5.2]],.03,Fn(),.025);at.rotation.x=Math.PI/2,at.position.y=2.6});let $=new ae;h.add($),[[0,-3,.17],[.95,1,.23],[-.95,1,.23]].forEach(([V,at,et])=>{L(new bn(.045,.045,1,12),p("#c3cbd8",.25),$).position.set(V,-.95,at),[-.09,.09].forEach($t=>{let Vt=L(new Nn(et-.06,.07,12,28),ti,$);Vt.rotation.y=Math.PI/2,Vt.position.set(V+$t,-1.42+et*.85,at)})}),h.userData.gear=$;let P=[["#ff5a4a",-5.4,.1,2.8],["#4dffa8",5.4,.1,2.8],["#ffffff",0,2.75,5.2],["#ff5a4a",0,.82,.2]].map(([V,at,et,mt])=>{let $t=Ot(V,.9,h);return $t.position.set(at,et,mt),$t.material.depthTest=!0,$t});h.userData.nav=P;let Y=Ot("#fff3dc",1.6,h);return Y.position.set(0,-.75,-3.3),Y.material.depthTest=!0,h.userData.lamp=Y,h},ha=h=>se(1024,2048,(_,S,A)=>{_.fillStyle=h?"#000":je,_.fillRect(0,0,S,A),h||(_.fillStyle=_n,_.fillRect(S*.8,0,S*.2,A),_.fillRect(0,0,S*.035,A),_.fillStyle=Re,_.fillRect(S*.785,0,S*.012,A),_.fillRect(S*.36,0,S*.007,A),_.fillStyle="#c4cedb",_.fillRect(S*.56,0,S*.003,A),_.save(),_.strokeStyle="#0a5cc0",_.lineWidth=16,[0,1].forEach(N=>{_.beginPath();for(let k=0;k<=60;k++){let F=.42+k/60*.32,W=.25+N*.5+Math.sin(k/60*5.4)*.035;k?_.lineTo(F*S,W*A):_.moveTo(F*S,W*A)}_.stroke()}),_.restore()),[.25,.75,.1,.9].forEach((N,k)=>{let F=S*.285,W=k<2?1:.8;_.fillStyle=h?k<2?"#ffd9a6":"#7fb8ff":"#0c1424",_.beginPath(),_.ellipse(F,N*A,22*W,74*W,0,0,7),_.fill(),h||(_.strokeStyle=Re,_.lineWidth=7,_.stroke())})}),hr=X(128,512,(h,_,S)=>{for(let A=0;A<S;A++){let N=A/S,k=_*(.1+.34*Math.pow(N,.6)),F=Math.pow(1-N,1.5),W=h.createLinearGradient(_/2-k,0,_/2+k,0),$=(Y,V,at)=>Y.map((et,mt)=>Math.round(et+(V[mt]-et)*at)).join(","),P=N<.3?$([255,246,230],[255,208,145],N/.3):$([255,208,145],[226,120,78],(N-.3)/.7);W.addColorStop(0,`rgba(${P},0)`),W.addColorStop(.5,`rgba(${P},${F.toFixed(3)})`),W.addColorStop(1,`rgba(${P},0)`),h.fillStyle=W,h.fillRect(_/2-k,A,k*2,1.2)}}),so=()=>{let h=new ae,_=13,A=L(Te(100,72,k=>{let F=1.12*Math.pow(Math.sin(Pe(k/.36)*Math.PI/2),.66)+.004;return{rx:F,ry:F,y:0,z:-(k-1)*_}}),Fn({color:"#ffffff",map:ha(!1),emissive:"#ffffff",emissiveMap:ha(!0),emissiveIntensity:1.1}),h);A.rotation.x=-Math.PI/2,A.position.y=1.5,h.userData.body=A.material,[0,1,2,3].forEach(k=>{let F=new oi;F.moveTo(1,5.4),F.quadraticCurveTo(1.5,3.6,2.5,2.4),F.lineTo(2.55,.5),F.lineTo(2.3,.5),F.quadraticCurveTo(1.8,1.6,1,1.7),F.closePath();let W=L(new wi(F,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:4}),Qn,h);W.rotation.y=k*Math.PI/2+Math.PI/4,L(new bn(.13,.2,.22,20),Ls,h).position.set(Math.cos(-(k*Math.PI/2+Math.PI/4))*2.42,.42,Math.sin(-(k*Math.PI/2+Math.PI/4))*2.42)}),[[0,0,1],[.55,0,.62],[-.55,0,.62],[0,.55,.62],[0,-.55,.62]].forEach(([k,F,W])=>{L(new rr([[.16,.75],[.2,.5],[.34,.16],[.44,0]].map(Y=>new dt(Y[0]*W*1.15,Y[1])),36),new un({color:"#9a7355",metalness:1,roughness:.3,side:cn}),h).position.set(k,.72,F);let P=Ot("#ffb066",1.6*W,h);P.position.set(k,.72,F),P.material.depthTest=!0,(h.userData.hot||=[]).push(P)});let N=new Oi(new bi({map:hr,color:"#ffffff",blending:en,transparent:!0,depthWrite:!1}));return N.center.set(.5,1),N.scale.set(3.4,0,1),N.position.y=1.2,N.material.rotation=0,h.add(N),h.userData.plume=N,h},ro=()=>{let h=new ae,_=[],S=(P,Y,V)=>_.push([P,Y,V]),A=17,N=1.05;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([P,Y],V,at)=>{S(Mt(P*N,0,Y*N),Mt(P*N,A,Y*N),.075);let et=at[(V+1)%4];for(let mt=0;mt<9;mt++){let $t=mt*A/9,Vt=(mt+1)*A/9;S(Mt(P*N,Vt,Y*N),Mt(et[0]*N,Vt,et[1]*N),.045),S(Mt((mt%2?et[0]:P)*N,$t,(mt%2?et[1]:Y)*N),Mt((mt%2?P:et[0])*N,Vt,(mt%2?Y:et[1])*N),.035)}}),[9.6,13.1].forEach(P=>{S(Mt(-1,P,.3),Mt(-3.1,P,.3),.06),S(Mt(-1,P,-.3),Mt(-3.1,P,-.3),.06),S(Mt(-1,P+.6,0),Mt(-3.1,P+.1,0),.05)});let k=new za(new bn(1,1,1,6),new jn({color:"#51607a",metalness:.7,roughness:.45}),_.length),F=new dn,W=Mt(0,1,0);_.forEach(([P,Y,V],at)=>{let et=Y.clone().sub(P),mt=et.length();F.position.copy(P).addScaledVector(et,.5),F.quaternion.setFromUnitVectors(W,et.normalize()),F.scale.set(V,mt,V),F.updateMatrix(),k.setMatrixAt(at,F.matrix)}),k.frustumCulled=!1,h.add(k);let $=L(new bn(.03,.05,2.6,8),ti,h);return $.position.y=A+1.3,h.userData.red=[Ot("#ff5040",1.5,h)],h.userData.red[0].position.y=A+2.6,h.userData.red[0].material.depthTest=!0,[4,8,12,16].forEach((P,Y)=>{let V=Ot("#ffe2b8",.8,h);V.position.set(-1.05,P,1.05),V.material.depthTest=!0}),h},ao=[];for(let h=0;h<16;h++){let _=new Oi(new bi({map:pt,color:h%3?"#8d9dbb":"#d9a27c",transparent:!0,depthWrite:!1,opacity:0}));r.add(_),_.visible=!1,ao.push(_)}let He=cr(),pn=so(),b=ro(),G=new ae,J=new ae;r.add(G,J),J.add(He);let K=Mt(-4.7,1.42,578),H=Mt(33,0,468);pn.scale.setScalar(1.12),pn.position.copy(H),pn.position.y=.5,r.add(pn),b.position.set(H.x+5,0,H.z-.4),G.add(b);let Rt=L(new bn(10.4,11,.9,72),new jn({color:"#1a2438",roughness:.55,metalness:.3}),G);Rt.position.set(H.x,.45,H.z);let zt=L(new Nn(10.4,.12,8,120),Z("#ffc27f"),G);zt.rotation.x=Math.PI/2,zt.position.set(H.x,.95,H.z);let Xt=new ae;r.add(Xt),Xt.scale.y=-1;let Zt=He.clone(!0),re=pn.clone(!0),he=b.clone(!0);Xt.add(Zt),Se.material.depthWrite=!1;let ee=L(new Cn(300,230),new Le({transparent:!0,depthWrite:!1,uniforms:{...ne,on:{value:1},l1:{value:0},l2:{value:0},l3:{value:0}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${It}varying vec3 w;uniform float on,l1,l2,l3;void main(){vec2 q=w.xz;float n=fb(q*.35),n2=fb(q*2.2);vec2 a=(q-vec2(${K.x.toFixed(1)},${K.z.toFixed(1)}))/vec2(9.,7.),b=(q-vec2(${H.x.toFixed(1)},${H.z.toFixed(1)}))/vec2(24.,16.);float g1=exp(-dot(a,a)*1.5)*l1,g2=exp(-dot(b,b)*1.5)*l2;vec3 c=vec3(.014,.028,.066)*(.7+.6*n)+vec3(.22,.27,.36)*g1*(.55+.5*n2)+vec3(.33,.25,.19)*g2*(.55+.5*n2);vec2 t=abs(fract(q/vec2(9.,9.))-.5);float jn=smoothstep(.496,.5,max(t.x,t.y));c*=1.-.3*jn;vec2 h=(q-vec2(-2.6,583.))/vec2(3.4,2.6);c+=vec3(.52,.30,.13)*exp(-dot(h,h)*1.4)*l3*(.6+.4*n2);float al=mix(.975,.86,smoothstep(.46,.66,n))*on;float ed=smoothstep(105.,60.,length((q-vec2(4.,560.))*vec2(.7,1.)));gl_FragColor=vec4(pow(c,vec3(1.35)),al*ed);}`}),G);ee.rotation.x=-Math.PI/2,ee.position.set(4,.015,560),ee.renderOrder=-4;let we=new sa("#dfeaff",0,60,.5,.8,0),Ge=new sa("#ffdcb0",0,400,.42,.8,0),We=new sa("#8fbcff",0,80,.7,.9,0);we.position.set(-6,13,594),we.target.position.copy(K),Ge.position.set(H.x-46,34,H.z+62),Ge.target.position.set(H.x,16,H.z),We.position.set(10,12,556),We.target.position.copy(K),[we,Ge,We].forEach(h=>r.add(h,h.target));let Tn=(h,_,S,A,N,k,F,W)=>{let $=Mt(h,_,S),P=Mt(A,N,k),Y=P.clone().sub($),V=Y.length(),at=L(new bn(.12,W,V,40,1,!0),new Le({transparent:!0,depthWrite:!1,side:cn,blending:en,uniforms:{c:{value:ci(F)},o:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying float f;uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c*o*pow(clamp(f,0.,1.),1.8)*pow(clamp(u.y,0.,1.),1.6),1.);}"}),G);return at.position.copy($).addScaledVector(Y,.5),at.quaternion.setFromUnitVectors(Mt(0,-1,0),Y.normalize()),at},De=[Tn(-17,15,556,K.x-1,0,K.z,"#9fc4ff",4.2),Tn(H.x-7,.2,H.z-5,H.x+5,34,H.z-14,"#ffd2a0",3.4),Tn(H.x+8,.2,H.z-5,H.x-5,34,H.z-14,"#a9ccff",3.4),Tn(K.x-12,.2,K.z-14,K.x-2,34,K.z-30,"#8fbcff",3.6)],jt=[];for(let h=0;h<14;h++){let _=new Oi(new bi({map:pt,color:"#b9c9e2",transparent:!0,depthWrite:!1,opacity:0}));G.add(_),jt.push({s:_,u:h/14,a:h*2.4})}let Ze=Mt(13.8,0,540),Ue=2.5,hi=(h,_,S=1)=>{let A=io(h);return Mt(Math.sin(_)*A.rx*S,A.y+Math.cos(_)*A.ry*S,A.z)},Gn=new ae;He.add(Gn);let Wn=new Fe({color:"#ffd9a0"}),Ds=p("#d9e1ea",.25),fn=new jn({color:"#2a3752",roughness:.7,metalness:.2});{let h=[],_=[],S=[];for(let W=0;W<=12;W++)for(let $=0;$<=16;$++){let P=hi(.158+.058*W/12,(244+56*$/16)*Math.PI/180,1.012);h.push(P.x,P.y,P.z),_.push(W/12,$/16)}for(let W=0;W<12;W++)for(let $=0;$<16;$++){let P=W*17+$,Y=P+16+1;S.push(P,Y,P+1,P+1,Y,Y+1)}let k=new ze;k.setAttribute("position",new te(h,3)),k.setAttribute("uv",new te(_,2)),k.setIndex(S);let F=se(256,512,(W,$,P)=>{let Y=W.createLinearGradient(0,0,$,P);Y.addColorStop(0,"#ffe9c6"),Y.addColorStop(.55,"#ffc887"),Y.addColorStop(1,"#c9824a"),W.fillStyle=Y,W.fillRect(0,0,$,P),W.fillStyle="rgba(120,64,26,.55)",W.fillRect($*.62,P*.12,$*.3,P*.88),W.fillStyle="rgba(255,246,226,.9)",W.fillRect($*.1,P*.07,$*.8,P*.035),W.strokeStyle="#8a5a34",W.lineWidth=12,W.strokeRect(4,4,$-8,P-8)});Gn.add(new on(k,new Fe({map:F,side:cn})))}let On=-2.62,ms=Mt(-.62,-.42,On),Pn=Mt(-2.02,-1.4,On);{for(let h=0;h<6;h++){let _=(h+.3)/6,S=L(new gn(.3,.045,.56),fn,Gn);S.position.lerpVectors(ms,Pn,_),L(new gn(.012,.014,.52),Wn,Gn).position.copy(S.position).add(Mt(-.152,.012,0))}[-1,1].forEach(h=>{let _=Mt(0,0,h*.31),S=L(new nn(new ps(ms.clone().add(_).add(Mt(0,-.05,0)),Pn.clone().add(_).add(Mt(0,-0,0))),2,.03,8),Ds,Gn),A=Mt(0,.62,0),N=new Un([ms.clone().add(_).add(Mt(-.08,.1,0)),ms.clone().add(_).add(Mt(-.1,.66,0)),Pn.clone().add(_).add(Mt(.12,.7,0)),Pn.clone().add(_).add(Mt(-.05,.02,0))],!1,"catmullrom",.08);L(new nn(N,40,.017,8),Ds,Gn)})}let Us=Ot("#ffc27f",3.4,Gn);Us.position.set(-.95,.05,On),Us.material.depthTest=!0;let ur=new ra("#ffc48a",0,11,1.2);He.add(ur),ur.position.set(-2.3,.3,On),He.userData.stair=Gn;let Ns=new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{...ne,on:{value:1},go:{value:0},sw:{value:9}},vertexShader:"attribute vec4 a;attribute vec3 col;varying vec3 c;uniform float t,px,on,go,sw;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.x*2.*px/-m.z,2.4,30.);float run=pow(fract(a.y*1.6-t*(.25+go*.55)),8.);c=col*on*smoothstep(a.y,a.y+.05,sw)*(a.z+run*(.35+go*1.6));}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.34,.08,r)*1.5+pow(max(0.,1.-r),2.6)*.5),1.);}"}),nc=(h,_,S,A=1,N=.035)=>{let k=new Un(h.map(V=>Mt(V[0],N,V[1])),!1,"catmullrom",.5),F=[],W=[],$=80;for(let V=0;V<=$;V++){let at=k.getPointAt(V/$),et=k.getTangentAt(V/$),mt=-et.z*_/2,$t=et.x*_/2;if(F.push(at.x+mt,N,at.z+$t,at.x-mt,N,at.z-$t),V<$){let Vt=V*2;W.push(Vt,Vt+1,Vt+2,Vt+1,Vt+3,Vt+2)}}let P=new ze;P.setAttribute("position",new te(F,3)),P.setIndex(W);let Y=L(P,new Fe({color:S,transparent:!0,opacity:A,depthWrite:!1,side:cn}),G);return Y.renderOrder=-3,k};nc([[2.2,604],[2.2,594],[2.2,578],[1.7,556],[1.6,470]],.16,"#c99a3a",.55),nc([[2.2,586],[1,576],[-3.4,571.5]],.13,"#c99a3a",.4);let ic=nc([[7.4,593],[12,576],[22,548],[27,520],[H.x-1,H.z+12]],3.4,"#1a2944",.75,.025);{let h=[],_=[],S=[];for(let k=0;k<44;k++){let F=ic.getPointAt(k/43),W=ic.getTangentAt(k/43);[-1,1].forEach($=>{h.push(F.x-W.z*$*1.9,.12,F.z+W.x*$*1.9),_.push(.17,k/43*.8,.55,1);let P=ci("#ffcf96");S.push(P.r,P.g,P.b)})}let A=new ze;A.setAttribute("position",new te(h,3)),A.setAttribute("a",new te(_,4)),A.setAttribute("col",new te(S,3));let N=new ir(A,Ns);N.frustumCulled=!1,G.add(N)}let ku=new jn({color:"#e0672c",roughness:.6}),Vu=new jn({color:"#e8edf3",roughness:.6});[[-.4,575.2],[.9,572.6],[-8.9,583.6],[-10.6,580.8]].forEach(([h,_])=>{let S=new ae;S.position.set(h,0,_),G.add(S),L(new Wa(.13,.56,20),ku,S).position.y=.3,L(new bn(.062,.087,.12,20),Vu,S).position.y=.34,L(new gn(.36,.04,.36),ku,S).position.y=.02});let ui=new ae;ui.position.set(15.5,0,571),ui.rotation.y=-.75,ui.scale.setScalar(.8),G.add(ui);{let h=new jn({color:"#2b5ea8",roughness:.45,metalness:.2}),_=L(new kl(.95,3.3,8,28),Vu,ui);_.rotation.x=Math.PI/2,_.position.set(0,1.75,.9),L(new Ki(2.1,1.7,1.7,4,.18),h,ui).position.set(0,1.45,-2.4),L(new gn(1.95,.25,6.2),ti,ui).position.set(0,.62,0),L(new gn(1.8,.62,.04),new Fe({color:"#22436f"}),ui).position.set(0,1.75,-3.26),[[-1,-2.3],[1,-2.3],[-1,1.2],[1,1.2],[-1,2.3],[1,2.3]].forEach(([S,A])=>{let N=L(new bn(.46,.46,.3,24),ti,ui);N.rotation.z=Math.PI/2,N.position.set(S*.95,.46,A)}),[-.7,.7].forEach(S=>{let A=Ot("#ff4a3a",.55,ui);A.position.set(S,.95,3),A.material.depthTest=!0})}let sc=Ot("#ffae4a",1.2,ui);sc.position.set(0,2.5,-2.4),sc.material.depthTest=!0;let up=se(1024,128,(h,_,S)=>{h.fillStyle="#0a1730",h.fillRect(0,0,_,S);let A=la(12);for(let N=0;N<74;N++)for(let k=0;k<3;k++)A()<.32||(h.fillStyle=A()<.7?`rgba(255,206,142,${.35+A()*.6})`:`rgba(160,205,255,${.3+A()*.4})`,h.fillRect(12+N*13.6,20+k*34,9,20))}),Gu=L(new Cn(78,7),new Fe({map:up}),G);Gu.position.set(-62,3.5,478),Gu.rotation.y=.3;let Fs=new ae;Fs.position.set(-22,0,470),G.add(Fs);let oo=new jn({color:"#33435f",roughness:.8});L(new bn(1.5,2.1,19,24),oo,Fs).position.y=9.5,L(new bn(4.1,2.9,1.4,12),oo,Fs).position.y=19.4,L(new bn(4.3,3.8,2.5,12),new Fe({color:"#7fa9d6"}),Fs).position.y=21.3,L(new bn(3.2,4.5,.7,12),oo,Fs).position.y=22.9;let rc=Ot("#ff5040",3.2,Fs);rc.position.y=26,rc.material.depthTest=!0,[[-31,566],[-30,520],[16,512]].forEach(([h,_],S)=>{L(new bn(.09,.16,13,10),oo,G).position.set(h,6.5,_);let N=Ot("#e6f0ff",S?5:6,G);N.position.set(h,13,_),N.material.depthTest=!0,N.material.opacity=.85});let ua=Ot("#ffb97a",60,G);ua.position.set(H.x,14,H.z-8),ua.material.depthTest=!0;let Os=new ae;r.add(Os);let fa=new jn({color:"#141f36",roughness:.85,metalness:.2}),lo=607;[[-15.5,5.5,621,.5,12,28],[20.5,5.5,621,.5,12,28],[2.5,11.3,621,37,.5,28],[2.5,10.7,lo,37,1.6,.7]].forEach(h=>{L(new gn(h[3],h[4],h[5]),fa,Os).position.set(h[0],h[1],h[2])});for(let h=0;h<5;h++)L(new gn(36,.35,.3),fa,Os).position.set(2.5,10.7,609+h*4);let Wu=[-1,1].map(h=>{let _=new ae;Os.add(_),_.position.set(2.5,0,lo),L(new gn(18,10,.24),fa,_).position.set(h*9,5,0);for(let S=0;S<12;S++)L(new gn(.12,10,.16),fa,_).position.set(h*(.12+S*1.6),5,.18);return[2.6,7.4].forEach(S=>{L(new gn(18,.2,.18),fa,_).position.set(h*9,S,.18)}),_}),fp=X(64,256,(h,_,S)=>{let A=h.createLinearGradient(0,0,_,0);A.addColorStop(0,"rgba(255,255,255,0)"),A.addColorStop(.5,"rgba(255,255,255,1)"),A.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=A,h.fillRect(0,0,_,S)}),ac=L(new Cn(1,10),new Fe({map:fp,color:"#bcdcff",transparent:!0,blending:en,depthWrite:!1}),Os);ac.position.set(2.5,5,lo+.32);let co=L(new Cn(1,12),new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{o:{value:0},g:{value:0}},vertexShader:"varying vec2 u;uniform float g;void main(){u=uv;vec3 p=position;p.x*=g*(1.+(1.-uv.y)*1.5)+.25*(1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 u;uniform float o;void main(){float e=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);gl_FragColor=vec4(vec3(.16,.26,.42)*o*e*pow(u.y,1.7),1.);}"}),Os);co.rotation.x=-Math.PI/2,co.position.set(2.5,.05,lo+6);let Xu=h=>se(1024,560,(_,S,A)=>{let N=h==="jet";_.fillStyle="#081d42",_.fillRect(0,0,S,A),_.fillStyle=N?"#ffb35c":"#8cc6ff",_.fillRect(0,0,22,A),_.save(),_.translate(S-150,150),_.strokeStyle=N?"#ffb35c":"#8cc6ff",_.fillStyle=_.strokeStyle,_.lineWidth=15,_.lineCap=_.lineJoin="round",N?(_.rotate(-.5),_.beginPath(),_.moveTo(-84,0),_.lineTo(84,0),_.moveTo(20,0),_.lineTo(-32,-72),_.moveTo(20,0),_.lineTo(-32,72),_.moveTo(-68,0),_.lineTo(-92,-32),_.moveTo(-68,0),_.lineTo(-92,32),_.stroke()):(_.beginPath(),_.moveTo(0,-92),_.quadraticCurveTo(46,-30,34,46),_.lineTo(-34,46),_.quadraticCurveTo(-46,-30,0,-92),_.closePath(),_.stroke(),_.beginPath(),_.moveTo(-34,16),_.lineTo(-66,62),_.moveTo(34,16),_.lineTo(66,62),_.moveTo(0,74),_.lineTo(0,100),_.stroke()),_.restore(),_.textAlign="left",_.fillStyle="#ffffff",_.font=`500 168px ${B}`,_.fillText(N?"Take off":"Lift off",74,230),_.fillStyle="#d5e5fa",_.font=`500 62px ${U}`,(N?["See a payment happen,","step by step"]:["Go straight","to the top"]).forEach((k,F)=>_.fillText(k,78,372+F*80))}),fr={};[["jet",-.35,591.8,.2],["rocket",5.5,592,-.3]].forEach(([h,_,S,A])=>{let N=new ae;N.position.set(_,0,S),N.rotation.y=A,G.add(N);let k=L(new Ki(1.86,1.05,.12,4,.04),ti,N);k.position.y=.72;let F=document.createElement("canvas"),W=Xu(h),$=L(new Cn(1.78,.973),new Fe({map:W}),N);$.position.set(0,.72,.066),[-.7,.7].forEach(Y=>{L(new bn(.03,.03,.3,10),Ds,N).position.set(Y,.12,0)});let P=Ot(h==="jet"?"#ffb35c":"#8cc6ff",2.7,N);P.position.set(0,.7,-.2),P.material.depthTest=!0,fr[h]={g:N,f:$,gl:P,id:h,t:W}});let dp=()=>Object.values(fr).forEach(h=>{let _=Xu(h.id);h.f.material.map.dispose(),h.f.material.map=_,h.f.material.needsUpdate=!0}),ho=new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{...ne,on:{value:1},go:{value:0},sw:{value:9}},vertexShader:"attribute vec4 a;attribute vec3 col;varying vec3 c;uniform float t,px,on,go,sw;void main(){vec4 m=viewMatrix*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(a.x*1.5*px/-m.z,2.2,64.);float run=pow(fract(a.y*1.2-t*(.42+go*1.2)),10.);float lit=smoothstep(a.y,a.y+.03,sw);float pop=exp(-pow((sw-a.y-.03)*9.,2.));c=col*on*lit*(a.z+run*a.w*(1.6+go*2.)+pop*2.5);}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.34,.08,r)*1.5+pow(max(0.,1.-r),2.6)*.55),1.);}"});{let h=[],_=[],S=[],A=(F,W,$,P,Y,V)=>{h.push(F,.06,W),_.push($,(560-W)/150,Y*1.5,V);let at=ci(P);S.push(at.r,at.g,at.b)};for(let F=0;F<60;F++){let W=552-F*4.6;[-1,1].forEach($=>A(ht+$*9,W,.5,F>50?"#ff9a5c":"#ffe2b8",.9,.5)),F%1===0&&A(ht,W-2,.36,"#e8f3ff",.35,2.4)}for(let F=0;F<17;F++)A(ht-9+F*18/16,551.5,.42,"#59f0b4",.85,0);for(let F=0;F<34;F++)[-1,1].forEach(W=>A(ht+W*13.5,551-F*7,.3,"#4f8dff",.8,0));let N=new ze;N.setAttribute("position",new te(h,3)),N.setAttribute("a",new te(_,4)),N.setAttribute("col",new te(S,3));let k=new ir(N,ho);k.frustumCulled=!1,lt.add(k)}let oc=L(new Cn(19,300),new Le({transparent:!0,depthWrite:!1,uniforms:{on:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float on;void main(){float e=smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x);float g=exp(-pow((u.x-.5)*3.2,2.))*.5+exp(-pow(u.x*9.,2.))+exp(-pow((1.-u.x)*9.,2.));vec3 c=vec3(.010,.022,.055)+vec3(.05,.045,.05)*g*.5;gl_FragColor=vec4(c,e*.86*on*smoothstep(1.,.75,u.y));}"}),lt);oc.rotation.x=-Math.PI/2,oc.position.set(ht,.03,402);let pp=[3.2,4.5,6.2].map((h,_)=>{let S=L(new Nn(h,[.05,.03,.02][_],6,140),new Fe({color:["#dff0ff","#7fc0ff","#4f8dff"][_],transparent:!0,blending:en,depthWrite:!1}),lt);return S.rotation.x=Math.PI/2,S}),mp=Ot("#5fa8ff",11,lt),gp=new Cn(1,1),dr=new ae;r.add(dr);{let h=la(9);for(let _=0;_<130;_++){let S=h()*6.283,A=2.5+h()*14,N=new on(gp,new Fe({map:Lt,color:h()<.25?"#ffd2a0":"#a9d4ff",blending:en,transparent:!0,depthWrite:!1,side:cn}));N.position.set(Math.cos(S)*A,0,Math.sin(S)*A),N.rotation.y=-S+Math.PI/2,N.scale.set(.05+h()*.05,12+h()*20,1),N.userData={u:h(),v:.7+h()},dr.add(N)}}let qu=[0,1,2].map(h=>X(512,320,(_,S,A)=>{let N=la(31+h*7);for(let k=0;k<46;k++){let F=N()*6.283,W=Math.sqrt(N()),$=S/2+Math.cos(F)*W*S*.33,P=A*.56+Math.sin(F)*W*A*.2-(1-W)*A*.1,Y=34+N()*62*(1.15-W),V=_.createRadialGradient($,P,0,$,P,Y),at=Pe((A*.62-P)/(A*.3)),et=Math.round(Jt(96,255,at)),mt=Math.round(Jt(120,206,at)),$t=Math.round(Jt(166,176,at));V.addColorStop(0,`rgba(${et},${mt},${$t},.36)`),V.addColorStop(1,`rgba(${et},${mt},${$t},0)`),_.fillStyle=V,_.fillRect(0,0,S,A)}})),Yu=[],zi=la(5),lc=(h,_,S,A,N,k)=>{let F=new Oi(new bi({map:qu[Math.floor(zi()*3)],transparent:!0,depthWrite:!1,opacity:0}));F.position.set(h,_,S),F.scale.set(A,A*.56,1),F.renderOrder=5,r.add(F),Yu.push({m:F,o:N,kind:k,x:h,d:.4+zi()})};for(let h=0;h<64;h++)lc((zi()-.5)*230,44+zi()*9,60+zi()*230,34+zi()*40,.8,"sea");for(let h=0;h<26;h++)lc((zi()-.5)*240,40+zi()*8,-160+zi()*220,50+zi()*50,.85,"sea");[[-62,38,62,46],[66,36,56,44],[-84,26,6,40],[90,24,-8,42],[-30,52,84,26],[44,54,88,24]].forEach(h=>lc(h[0],h[1],h[2],h[3],.5,"wisp")),r.add(E);let ji=[10,15,22,30,38.5,61,67,71].map((h,_)=>Mt(0,h,[430,390,350,310,270,204,170,140][_])),Kt=[5.4,8.4,11.4,14.4,17.4,21.6,24.8,27.8],Bs=32.8,_p=Mt(0,6.4,478),Mx=2.2;tt.risk.scan.visible=!1,tt.risk.tick.color.set("#ffffff"),tt.note.far=.9,tt.net.burst.forEach(h=>{h.visible=!1});let vp={rec:.92,id:.9,risk:.98,plan:.95,prep:.92,net:.5,note:1.02,pay:1},yp=[0,1,2,3,4,5,6,7].map(h=>{let _=new ae;return r.add(_),_.position.copy(ji[h]),L(new Nn(7.4,.028,8,200),new Fe({color:h>4?"#ffd0a0":"#8fc8ff",transparent:!0,blending:en,depthWrite:!1}),_)}),xp=new Un([_p,...ji.map(h=>Mt(-.6,h.y+.3,h.z+12))],!1,"catmullrom",.5),cc=new Un([Mt(.9,6.4,472.6),Mt(.6,7,455),...ji.map((h,_)=>Mt(.2,h.y-.4,h.z)),Mt(0,60,90),Mt(-30,20,30),Mt(ut[0].x,1,ut[0].z)],!1,"catmullrom",.5),Zu=L(new nn(cc,500,.1,8),new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{...ne,h:{value:0}},vertexShader:"varying float u;uniform float px;void main(){u=uv.x;vec3 p=position-normal*.1;float d=length((modelViewMatrix*vec4(p,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+normal*max(.03,d*2./px),1.);}",fragmentShader:"varying float u;uniform float h;void main(){float a=step(u,h)*pow(smoothstep(h-.13,h,u),2.2);gl_FragColor=vec4(mix(vec3(.25,.55,1.),vec3(1.),a)*a*1.5,1.);}"}),r);Zu.frustumCulled=!1;let uo=new ae;r.add(uo),Ot("#8cc4ff",5.5,uo),Ot("#ffffff",1.5,uo);let Mp=(()=>{let h=cc.getLengths(600),_=h[600];return S=>{let A=0,N=1e9;for(let k=0;k<=600;k++){cc.getPointAt(k/600,yt);let F=yt.distanceToSquared(Mt(.2,ji[S].y-.4,ji[S].z));F<N&&(N=F,A=k/600)}return A}})(),Sx=ji.map((h,_)=>Mp(_)),Sp=1200,hc=X(Sp,756,(h,_,S)=>{let A=h.createLinearGradient(0,0,_,S);A.addColorStop(0,"#1466d0"),A.addColorStop(.6,"#0b479f"),A.addColorStop(1,"#0a2f6e"),h.fillStyle=A,h.fillRect(0,0,_,S),h.strokeStyle="rgba(190,222,255,.35)",h.lineWidth=5,h.setLineDash([2,22]),h.lineCap="round",h.beginPath(),h.moveTo(90,520),h.bezierCurveTo(360,160,700,120,1110,250),h.stroke(),h.setLineDash([]),h.fillStyle="#ffd9ae",h.beginPath(),h.arc(1110,250,15,0,7),h.fill(),h.fillStyle="#ffffff",h.font=`500 58px ${B}`,h.fillText("Platform Studio",84,128),h.fillStyle="#e2b68c",h.beginPath(),h.roundRect(86,216,150,112,18),h.fill(),h.strokeStyle="rgba(80,42,14,.5)",h.lineWidth=4,[[86,272,236,272],[136,216,136,328],[186,216,186,328]].forEach(F=>{h.beginPath(),h.moveTo(F[0],F[1]),h.lineTo(F[2],F[3]),h.stroke()});let N=String(t.name||"Your name");h.fillStyle="#ffffff";let k=92;for(h.font=`400 ${k}px ${B}`;h.measureText(N).width>700&&k>44;)k-=4,h.font=`400 ${k}px ${B}`;h.fillText(N,84,620),h.fillStyle="#cfe3fb",h.font=`500 40px ${U}`,h.fillText(t.item||"Coffee",84,684),h.textAlign="right",h.fillStyle="#ffffff",h.font=`500 72px ${U}`,h.fillText(t.amount||"$4.50",_-84,676),h.textAlign="left"}),Hi=new ae;r.add(Hi);{let h=new un({map:hc,roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.45,emissive:"#ffffff",emissiveMap:hc,emissiveIntensity:.32});L(Hu(2.9,1.827,.16,.06),p("#c98d62",.2),Hi);let _=L(new Za(eo(2.86,1.79,.15),12),h,Hi),S=_.geometry.attributes.uv,A=_.geometry.attributes.position;for(let N=0;N<S.count;N++)S.setXY(N,A.getX(N)/2.86+.5,A.getY(N)/1.79+.5);_.position.z=.125}let ei=new ae;r.add(ei),Ot("#ffb870",1,ei),Ot("#ffffff",1,ei),ei.visible=!1;let Ep=[[-7.5,3.4],[8.2,-1.6],[-9,-2.4],[6.6,4.2],[-6.2,.4],[9.4,1.4],[-10.5,2],[7.2,-3.4],[-8,-4]].map(([h,_],S)=>{let A=new Oi(new bi({map:qu[S%3],transparent:!0,depthWrite:!1,opacity:0}));return A.scale.set(11+S%3*3,2.6+S%2*1.1,1),A.renderOrder=6,A.visible=!1,A.userData={x:h,y:_,d:S*.37%1},r.add(A),A}),zs=new Ql(s,new Dn(4,4,{type:yi,samples:4}));zs.addPass(new tc(r,a));let $u=new oa(new dt(4,4),.42,.75,.72);zs.addPass($u),zs.addPass(new ec);let Be=0,Xe=0,pr=Math.min(devicePixelRatio||1,t.maxRatio||1.6),Xn=null,Ju=()=>{s.setPixelRatio(pr),zs.setPixelRatio(pr),s.setSize(Be,Xe,!1),zs.setSize(Be,Xe),a.aspect=Be/Xe,ne.px.value=Xe*pr;let h=Be/Xe<.82;h!==Xn&&(Xn=ct=h,Yt(),Pi=!0),Ip()},bp=()=>{let h=i.clientWidth,_=i.clientHeight;!h||!_||h===Be&&_===Xe||(Be=h,Xe=_,Ju())},Mi=new ae;r.add(Mi);let fo=1.25,uc=new jn({color:"#0a1530",roughness:.78,metalness:.1,envMapIntensity:.4}),Tp=new jn({color:"#0b1732",roughness:.86,metalness:.05,envMapIntensity:.25}),fc=new ra("#7fb8ff",0,4,1.4),dc=new ra("#ffc48a",0,4,1.4);Mi.add(fc,dc);let Hs={jet:null,rocket:null,s:{}},wp=X(768,384,(h,_,S)=>{h.fillStyle="#04102a",h.fillRect(0,0,_,S),h.strokeStyle="rgba(110,170,240,.16)",h.lineWidth=2;for(let N=1;N<8;N++)h.beginPath(),h.moveTo(N*96,0),h.lineTo(N*96,S),h.stroke();for(let N=1;N<4;N++)h.beginPath(),h.moveTo(0,N*96),h.lineTo(_,N*96),h.stroke();let A=N=>[70+N*90,300-Math.pow(N/7,.8)*210];h.strokeStyle="#6fb8ff",h.lineWidth=7,h.lineCap="round",h.beginPath(),h.moveTo(20,335);for(let N=0;N<8;N++)h.lineTo(...A(N));h.stroke();for(let N=0;N<8;N++)h.fillStyle=N?"#cfe6ff":"#ffb870",h.beginPath(),h.arc(...A(N),N?11:17,0,7),h.fill()}),Ap=X(768,384,(h,_,S)=>{h.fillStyle="#04102a",h.fillRect(0,0,_,S);let A=_*.3,N=S/2;h.lineCap="round",[130,96,62].forEach((k,F)=>{h.strokeStyle=["#2f68ad","#4f8dd8","#8cc6ff"][F],h.lineWidth=9,h.beginPath(),h.arc(A,N,k,-2.4+F*.5,1.6+F*.9),h.stroke()}),h.fillStyle="#ffb870",h.beginPath(),h.arc(A,N,16,0,7),h.fill();for(let k=0;k<5;k++)h.fillStyle="#17335f",h.beginPath(),h.roundRect(_*.56,70+k*54,270,22,11),h.fill(),h.fillStyle=k===2?"#ffb870":"#6fb8ff",h.beginPath(),h.roundRect(_*.56,70+k*54,[210,150,236,120,186][k],22,11),h.fill()}),Rp=X(512,512,(h,_)=>{h.fillStyle="#081a3c",h.fillRect(0,0,_,_),h.strokeStyle="#ffffff",h.lineWidth=20,h.lineCap="round",[60,108,156].forEach(S=>{h.beginPath(),h.arc(_*.3,_/2,S,-.72,.72),h.stroke()}),h.fillStyle="#ffffff",h.beginPath(),h.arc(_*.3,_/2,17,0,7),h.fill()}),Cp=X(512,512,(h,_)=>{h.fillStyle="#0c7a48",h.fillRect(0,0,_,_),h.strokeStyle="#ffffff",h.lineWidth=40,h.lineCap=h.lineJoin="round",h.beginPath(),h.moveTo(150,266),h.lineTo(228,342),h.lineTo(368,184),h.stroke()}),Pp=(h,_)=>{let S=new ae,A=fo*Math.tan(23*Math.PI/180),N=A*_,k=_<.82,F=h==="jet";Mi.add(S);let W=-A*(k?.34:.4),$=A*(F?1.06:1),P=N*(F?1.09:k?1:.86),Y=N*(F?k?.98:.95:P/N),V=A*(F?.24:.5),at=yn=>{let Ii=($+W)/2,Wi=($-W)/2,Xi=F?6:3.4;for(let I=0;I<=160;I++){let nt=I/160*6.28318,Tt=Math.cos(nt),Qt=Math.sin(nt),_e=Math.sign(Qt)*Math.pow(Math.abs(Qt),2/Xi),Ne=Jt(P,Y,(_e+1)/2),qe=Math.sign(Tt)*Math.pow(Math.abs(Tt),2/Xi)*Ne;I?yn.lineTo(qe,Ii+_e*Wi):yn.moveTo(qe,Ii+_e*Wi)}return yn},et=new oi,mt=N+1.2,$t=A+1;et.moveTo(-mt,-$t),et.lineTo(mt,-$t),et.lineTo(mt,$t),et.lineTo(-mt,$t),et.closePath(),et.holes.push(at(new As));let Vt=L(new wi(et,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.028,bevelSegments:6}),uc,S);Vt.position.z=-fo-.06;let be=at(new As).getSpacedPoints(200).map(yn=>Mt(yn.x*.972,yn.y*.966,-fo-.02)),Ae=L(new nn(new Un(be,!0),240,.0042,8,!0),new Fe({color:F?"#7fb8ff":"#ffb870"}),S);S.userData.rim=Ae.material;let Ce=new ae;Ce.position.set(0,W-.012,-fo+.06),Ce.rotation.x=-.5,S.add(Ce);let Bn=Math.max(N*2.6,1.4),ue=A*1.15;L(new Ki(Bn,ue,.1,6,.04),Tp,Ce).position.set(0,-ue/2,-.05),L(new gn(Bn,.004,.004),new Fe({color:"#24579c"}),Ce).position.set(0,-.03,.004);let Qe=Math.min(N*.58,.46),ln=Qe*.5,rn=N*.56;[[wp,-rn],[Ap,rn]].forEach(([yn,Ii])=>{let Wi=L(new Ki(Qe+.03,ln+.03,.02,4,.012),uc,Ce);Wi.position.set(Ii,-ln/2-.075,.004);let Xi=L(new Cn(Qe,ln),new Fe({map:yn,color:"#9fb4d0"}),Ce);Xi.position.set(Ii,-ln/2-.075,.0155),k&&(Wi.visible=Xi.visible=!1)});let ge=k?.17:.16;L(new Ki(ge+.05,ge+.05,.05,6,.03),uc,Ce).position.set(0,-ge/2-.07,0),L(new Cn(ge,ge),new Fe({map:Rp}),Ce).position.set(0,-ge/2-.07,.0265);let Gi=L(new Cn(ge,ge),new Fe({map:Cp,transparent:!0,opacity:0}),Ce);Gi.position.set(0,-ge/2-.07,.028);let To=eo(ge+.035,ge+.035,.03).getSpacedPoints(90).map(yn=>Mt(yn.x,yn.y-ge/2-.07,.03)),Zn=L(new nn(new Un(To,!0),180,.0042,8,!0),new Fe({color:"#8cc6ff",transparent:!0}),Ce),zn=Ot("#5fa8ff",.62,Ce);zn.position.set(0,-ge/2-.07,.03);let ni=k?14:34,mi=[],wo=[],es=la(F?4:8);for(let yn=0;yn<ni;yn++){let Ii=yn%2?1:-1,Wi=ge/2+.06,Xi=Ii*(Wi+.02+es()*Math.max(.02,rn-Qe/2-Wi-.05));mi.push(k?Ii*(ge/2+.07+(yn>>1)*.024):Xi,k?-.09:-.085-es()*ln,.006);let I=ci(["#6fb8ff","#6fb8ff","#ffb870","#59f0b4"][Math.floor(es()*4)]);wo.push(I.r,I.g,I.b)}let xr=new ze;xr.setAttribute("position",new te(mi,3)),xr.setAttribute("col",new te(wo,3));let Ao=new ir(xr,new Le({transparent:!0,depthWrite:!1,blending:en,uniforms:{...ne,on:{value:1}},vertexShader:"attribute vec3 col;varying vec3 c;uniform float t,px,on;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=max(2.,.0105*px/-m.z);c=col*on*(.35+.65*step(.25,fract(sin(position.x*91.7+position.y*37.)*43.+t*(.15+.2*fract(position.x*17.)))));}",fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(.62,.3,r)+pow(max(0.,1.-r),2.)*.3),1.);}"}),Ce);return Ao.frustumCulled=!1,Object.assign(S.userData,{dash:Ce,face2:Gi,ring:Zn,halo2:zn,reader:Mt(0,-ge/2-.07,.05),hh:A,hw:N,tall:k}),S},Ip=()=>{["jet","rocket"].forEach(h=>{Hs[h]&&(Mi.remove(Hs[h]),Hs[h].traverse(_=>{_.geometry&&_.geometry.dispose()})),Hs[h]=Pp(h,Be/Xe)})},mn={lvl:0,fn:null,sys:null},Nt=t.start==="home"?"home":"dark",fi="jet",vn=0,Mn=0,ki=0,pc=9,Ri=0,Ci=0,Qi=null,Et=0,Pi=!0,ks=0,po=0,mo=0,Ku=!0,go=!1,In=!0,_o=0,Vs=0,ts=null,mr=null,gr=.1,ju=1,da=-9,Qu=0,pa=-1,vo="",tf=-1,ef=0,nf=0,yo=!1,Vi=0,xo=!1,di=3.2,qn=2.3,Lp=6.6,sf=2.9,rf=1.5,Mo=5,af={v:0},sn={x:0,y:0,a:0,b:0},wt={p:Mt(0,0,0),l:Mt(0,0,0),f:46,x:0,y:0},Yn={p:Mt(0,0,0),l:Mt(0,0,0),f:{v:0},x:{v:0},y:{v:0}},Ee={p:Mt(0,0,0),l:Mt(0,0,0),f:46,x:0,y:0},ma=(h,_,S,A,N)=>{let k=2/A,F=k*N,W=1/(1+F+.48*F*F+.235*F*F*F),$=h-_,P=(S.v+k*$)*N;return S.v=(S.v-k*P)*W,_+($+P)*W},of=(h,_,S,A,N)=>["x","y","z"].forEach(k=>{let F={v:S[k]};h[k]=ma(h[k],_[k],F,A,N),S[k]=F.v}),ga=(h,_,S,A)=>{Ee.l.copy(h),Ee.p.set(h.x+Math.sin(_)*Math.cos(S)*A,h.y+Math.sin(S)*A,h.z+Math.cos(_)*Math.cos(S)*A)},So=(h,_,S,A)=>{let N=Math.tan(Ee.f*Math.PI/360);return Math.max(h/(N*Be/Xe*S),_/(N*A))},Eo=()=>xt(1.65,1.95,Be/Xe),bo=(h,_)=>{let S=Xn;Ee.f=S?50:42,S?(rt.set(0,0,0),ga(rt,h*.05,1.02-_*.02,So(24,47,1,.74)),Ee.x=0,Ee.y=-.045):(rt.set(-3,0,-13),ga(rt,h*.06,.6-_*.03,So(56,20,.87,.8)),Ee.x=.05,Ee.y=-.06)},Dp=(h,_)=>{let S=Xn;if(Ee.f=S?46:40,S){let A=mn.fn==null?0:mn.fn,N=w[A].sys.length,k=ut[A];rt.set(k.x+8.5,0,k.z+8+(N>2?9:(N-1)*4)),ga(rt,h*.05,.98-_*.02,So(12.5,8+(N>2?14:N*4.5),1,.6)),Ee.x=0,Ee.y=-.02}else rt.set(0,0,Jt(7.5,7,Eo())),ga(rt,h*.045,Jt(.98,.84,Eo())-_*.025,So(58.5,25,.865,Jt(.8,.74,Eo()))),Ee.x=.056,Ee.y=Jt(-.05,-.1,Eo())},Up=()=>{let h=sn.a,_=sn.b;mn.sys?(Ee.f=40,rt.copy(ft[mn.sys]),rt.y=.4,ga(rt,0,.98,11),Ee.x=0,Ee.y=-.06):mn.lvl?Dp(h,_):bo(h,_)},_a=0,lf=(h,_)=>{let S=Xn,A=vr()?1:xt(1.5,5.2,vn),N=vr()?0:Math.sin(vn*5.2)*.025*xt(1.5,2.2,vn)*(1-xt(4.2,5.2,vn));wt.f=S?Jt(62,66,A):Jt(44,40,A),S?(wt.p.set(Jt(2.5,-.6,A)+h*.4,2.1+N-_*.2,Jt(618,603,A)),wt.l.set(Jt(2.5,-1.2,A),1.6,545)):(wt.p.set(Jt(2.5,2,A)+h*.5+_a*.8,1.95+N-_*.2,Jt(618,600.4,A)),wt.l.set(Jt(2.5,3,A)+h*1.2+_a*3.2,Jt(3.6,5.4,A),545)),wt.x=0,wt.y=0},cf=Mt(0,0,0),mc=Mt(0,0,0),_r=Mt(0,0,0),va=Mt(0,0,0),gc=(h,_)=>{fi==="jet"?(_r.set(ht+h*.03,2.15-_*.015,Ct-2),va.set(ht+h*.6,2.55-_*.3,Ct-60)):(_r.set(Ze.x-4+h*.03,13-_*.015,Ze.z),va.set(Ze.x-7+h*.6,10.2-_*.4,Ze.z-38))},Np=()=>{let h=sn.a,_=sn.b;if(Nt==="dark"||Nt==="apron"){lf(h,_);return}if(Nt==="board"){if(lf(h,_),fi==="jet"){let Y=xt(0,1.15,Mn),V=xt(.95,2.1,Mn);yt.set(-3.7,.35,On-.15),He.localToWorld(yt),wt.p.lerp(yt,Y),yt.set(-.25,.28,On),He.localToWorld(yt),wt.p.lerp(yt,V),wt.p.y+=vr()?0:Math.abs(Math.sin(Mn*7))*.03*Y*(1-V),yt.set(.6,.12,On),He.localToWorld(yt),wt.l.lerp(yt,xt(0,.8,Mn)),wt.f=Jt(wt.f,46,Y);return}let W=Pe(Mn/1.75),$=W*W*(3-2*W),P=xt(1.45,2.75,Mn);ic.getPointAt(Pe($),mc),mc.y=2.1,yt.copy(wt.p),wt.p.lerp(mc,xt(0,.7,Mn)),cf.set(H.x+7.2,27,H.z+9),wt.p.lerp(cf,P),yt.set(H.x,Jt(15,27,P),H.z),wt.l.lerp(yt,xt(0,.8,Mn)),wt.f=Jt(wt.f,50,xt(.2,.9,Mn)*(1-P*.5));return}if(Nt==="seat"||Et<.9&&(Nt==="fly"||Nt==="rocket")){gc(h,_),wt.p.copy(_r),wt.l.copy(va),wt.f=46,wt.x=wt.y=0;let F=vr()?0:.004*Math.sin(ks*37);wt.p.y+=F;return}if(Nt==="rocket"){bo(h,_);let F=Et-qn,W=F/di;if(W<.47){gc(h,_);let $=Pe(W/.47),P=xt(1.1,2.3,Et),Y=vr()?0:.018*P*(1+$);wt.p.copy(_r).add(Pt.set(Math.sin(Et*71)*Y,Math.pow($,2.2)*150+Math.sin(Et*93)*Y,0)),wt.l.set(va.x,wt.p.y-Jt(2.8,30,xt(.05,1,$)),Ze.z-38),wt.f=Jt(46,58,$*$),wt.x=wt.y=0}else{let $=Et-qn-di*.47,P=xt(.35,2.5,$),Y=1-Math.pow(1-Pe($/1.5),3);wt.p.copy(Ee.p).add(Pt.set(0,-16*(1-Y),10*(1-P))),wt.l.set(wt.p.x,wt.p.y-5,wt.p.z-60).lerp(Ee.l,P),wt.f=Jt(58,Ee.f,P),wt.x=Ee.x*P,wt.y=Ee.y*P}return}let S=ji.length;if(Et<Kt[0]){let F=Pe((Et-.9)/(Kt[0]-.9)),W=Ct-2-442,$=(3*F*F-2*F*F*F)*W+(F*F*F-F*F)*58,P=xt(.42,1,F);gc(h,_),wt.p.set(Jt(_r.x,-.6+h*.4,xt(.5,1,F)),Jt(_r.y,ji[0].y+.3,Math.pow(P,1.15)),Ct-2-$);let Y=vr()?0:(1-xt(.42,.55,F))*xt(0,.2,F)*.012;wt.p.y+=Math.sin(Et*47)*Y,wt.l.set(Jt(va.x,h*.3,P),wt.p.y+Jt(.4,1.6,P)+2.6*Math.sin(Pe((F-.4)/.5)*Math.PI),wt.p.z-38),wt.f=46+5*Math.sin(Pe(F/.8)*Math.PI),wt.x=wt.y=0;return}let A=0;{let F=0;for(;F<S-1&&Et>=Kt[F+1];)F++;let W=Pe((Et-Kt[F])/((Kt[F+1]||Bs)-Kt[F]));A=1+F+(F<S-1?Jt(W,xt(0,1,W),.55):0)}xp.getPoint(Math.min(1,A/S),wt.p),wt.p.x+=h*.4+.25*Math.sin((Et-Kt[0])*.5),wt.p.y+=-_*.3+.12*Math.sin((Et-Kt[0])*.8);let N=Pe(A/S);wt.l.set(h*.3,wt.p.y+Jt(1.6,-3.2,xt(.45,.95,N)),wt.p.z-38),wt.f=46,wt.x=wt.y=0;let k=xt(Kt[7]+1.4,Kt[7]+3.5,Et);k>0&&(bo(h,_),wt.p.lerp(Ee.p,k),wt.l.lerp(Ee.l,xt(0,1,k)),wt.f=Jt(46,Ee.f,k),wt.x=Ee.x*k,wt.y=Ee.y*k)},vr=()=>n.matches,_c=()=>fi==="jet"?2.15:2.85,ya=h=>{if(bp(),!Be)return;let _=ks,S=n.matches;S?sn.a=sn.b=0:(sn.a+=(sn.x-sn.a)*Math.min(1,h*3),sn.b+=(sn.y-sn.b)*Math.min(1,h*3)),Nt==="board"&&Mn>_c()&&(Nt="seat",ki=0,t.onSeat&&t.onSeat());let A=Nt==="fly",N=Nt==="rocket",k=["dark","apron","board","seat"].includes(Nt),F=N;if((A&&Et>=Bs||F&&Et>=Lp)&&(vo=Nt,pa=-1,Nt="home",In=!0,bo(sn.a,sn.b),Yn.p.set(0,0,0),Yn.l.set(0,0,0),Yn.f.v=Yn.x.v=Yn.y.v=0),Nt!=="home")Np();else if(Up(),Pi||S)wt.p.copy(Ee.p),wt.l.copy(Ee.l),wt.f=Ee.f,wt.x=Ee.x,wt.y=Ee.y,Yn.p.set(0,0,0),Yn.l.set(0,0,0),Yn.f.v=Yn.x.v=Yn.y.v=0;else{let I=mn.sys?.3:.42;of(wt.p,Ee.p,Yn.p,I,h),of(wt.l,Ee.l,Yn.l,I,h),wt.f=ma(wt.f,Ee.f,Yn.f,I,h),wt.x=ma(wt.x,Ee.x,Yn.x,I,h),wt.y=ma(wt.y,Ee.y,Yn.y,I,h)}let W=Pi||S;Pi=!1;let $=k||F&&Et<qn+di*.47?0:A?Jt(0,.3,xt(Kt[0]-2,Kt[5],Et))-.1*xt(Kt[7],Bs,Et):.16;gr=W||F?$:_t(gr,$,h*.25),ju=k||F&&Et<qn+di*.47?1:A?1-xt(Kt[0]-1,Kt[4],Et):0,ne.night.value=ju,ne.dawn.value=gr,ne.t.value=_,a.fov=wt.f,a.position.copy(wt.p),a.up.set(0,1,0),a.lookAt(wt.l);let P=0,Y=0;A&&!S&&(Kt.forEach((I,nt)=>{if(nt>6)return;let Tt=(Et-I-1.25)/(Kt[nt+1]-I-(nt===4?2.6:1.95));Tt>0&&Tt<1&&(P=Tt,Y=nt)}),Et>2.6&&Et<Kt[0]-.75&&(P=(Et-2.6)/(Kt[0]-3.35),Y=7),P&&a.rotateZ((Y%2?1:-1)*(Y===7?.028:Y>4?.034:.052)*Math.pow(Math.sin(P*Math.PI),2))),a.setViewOffset(Be,Xe,wt.x*Be,wt.y*Xe,Be,Xe),a.updateMatrixWorld(),oe.position.copy(a.position);let V=a.position.y;ne.far.value=Nt==="home"?Jt(95,250,xt(4,60,V)):Jt(170,300,xt(0,80,V)),ne.dip.value=V/1290,v.lo.value.set("#1a2c55"),v.mi.value.set("#5a8cc8"),v.hi.value.set("#22427e");let at=Xn,et=Nt==="dark"||Nt==="apron"||Nt==="board",mt=F&&Et<qn+di*.47,$t=et||Nt==="seat"||mt||A&&Et<Kt[0]+3,Vt=S?9:Nt==="dark"?-1:Nt==="apron"?(vn-1.7)*1.1:9,be=Qi==="jet"?-1:Qi==="rocket"?1:0;if(_a=W?Nt==="apron"?be:0:_a+((Nt==="apron"?be:0)-_a)*Math.min(1,h*2.6),ho.uniforms.sw.value=Vt,lt.visible=$t,$t){let I=A?1-xt(Kt[0],Kt[0]+3,Et):1;ho.uniforms.on.value=I,ho.uniforms.go.value=A?1:0,oc.material.uniforms.on.value=I}pp.forEach(I=>{I.visible=!1}),mp.visible=!1;let Ae=Nt==="dark"?0:Nt==="apron"&&!S?xt(.5,.9,vn):1,Ce=Ae,Bn=I=>Nt==="apron"&&!S?xt(3+I*.45,3.12+I*.45,vn)*(vn<3.4+I*.45&&Math.sin(vn*70)>.2?.45:1):Nt==="dark"?0:1,ue=Qi==="jet"||fi==="jet"&&Nt==="board"?1:.3,Ie=Qi==="rocket"||fi==="rocket"&&Nt==="board"?1:.3;if(Ri=W?ue:_t(Ri,ue,h*2),Ci=W?Ie:_t(Ci,Ie,h*2),G.visible=et||mt,Xt.visible=et,et){let I=S?1:Nt==="dark"?0:Nt==="apron"?xt(.85,3.7,vn):1,nt=.03+I*17;Wu[0].position.x=2.5-nt,Wu[1].position.x=2.5+nt;let Tt=S?1:xt(.1,.8,vn);ac.scale.x=.5+I*2,ac.material.opacity=Tt*(1-xt(0,.14,I)),co.material.uniforms.o.value=Tt*(1-xt(.08,.5,I)),co.material.uniforms.g.value=nt*2,["jet","rocket"].forEach((_e,Ne)=>{let qe=fr[_e],Je=_e==="jet"?Ri:Ci,ii=Bn(Ne);qe.g.visible=!at,qe.f.material.color.setScalar(ii*(.6+.4*Je)),qe.gl.material.opacity=ii*(.07+.13*Je)}),ui.visible=ua.visible=!0,ua.material.opacity=Ce*(.16+.2*Ci)*(Nt==="board"&&fi==="rocket"?1-xt(.7,1.7,Mn):1),sc.material.opacity=Math.pow(Math.max(0,Math.sin(_*3.1)),6),rc.material.opacity=.3+.7*Math.pow(.5+.5*Math.sin(_*1.7),4);let Qt=Nt==="board"&&fi==="jet"?1-.72*xt(.2,1.1,Mn):1;Us.material.opacity=Ae*(.28+.4*Ri)*Qt*Qt,ur.intensity=Ae*(2.4+2.2*Ri)*Qt,we.intensity*=Jt(.45,1,Qt),He.userData.nav[3].material.opacity*=Qt*Qt,ee.material.uniforms.l3.value=Ae*(.8+.7*Ri),Ns.uniforms.on.value=Ce,Ns.uniforms.go.value=Ci,Ns.uniforms.sw.value=S?9:Nt==="apron"?(vn-2.6)*1.2:9}else ur.intensity=0;He.userData.stair.visible=et,b.scale.setScalar(mt?1:2.35),b.position.set(mt?Ze.x+1.6:H.x+11.4,0,mt?Ze.z-13:H.z-.8),Os.visible=et&&(Nt!=="board"||Mn<.8),et||(fr.jet.g.visible=fr.rocket.g.visible=ui.visible=ua.visible=!1),Rt.visible=zt.visible=et,ao.forEach((I,nt)=>{if(I.visible=mt&&Et>1.5,!I.visible)return;let Tt=(Et-1.5-nt%5*.12)/1.9,Qt=nt*2.39;I.position.set(wt.p.x-3+Math.cos(Qt)*(4+nt*.9),3+Math.sin(Qt)*1.4+(1-Math.pow(1-Pe(Tt),2))*(8.5+nt%4*1.2),Ze.z-13-nt%6*2.4),I.scale.setScalar(5+Pe(Tt)*11),I.material.opacity=.62*xt(0,.2,Tt)*(1-xt(.65,1,Tt))}),pn.visible=et,[we,Ge,We].forEach((I,nt)=>{I.intensity=et?[2.1,2.3,1.2][nt]*(nt===1?Ce:Ae):mt&&nt===1?1.4:0}),ee.material.uniforms.l1.value=Ae,ee.material.uniforms.l2.value=Ce,De.forEach((I,nt)=>{I.visible=!1});let $e=I=>.5+.5*Math.sin(_*2.4+I);He.userData.body.emissiveIntensity=et?1*Ae*(.7+.5*Ri):.55,pn.userData.body.emissiveIntensity=Ce*(.7+.5*Ci),et&&(J.visible=!0,He.scale.setScalar(1),J.position.copy(K),J.rotation.set(0,0,0),J.quaternion.setFromEuler(new Vn(0,Ue,0)),He.rotation.set(0,0,0),He.position.set(0,.008*Math.sin(_*1.4),0),He.userData.gear.visible=!0,Zt.position.copy(J.position),Zt.quaternion.copy(J.quaternion),pn.position.set(H.x,.9,H.z),pn.rotation.set(0,.5,0),pn.scale.setScalar(2.5),re.position.copy(pn.position),re.rotation.copy(pn.rotation),he.position.copy(b.position),pn.userData.plume.visible=!1,He.userData.lamp.visible=!0,He.userData.lamp.material.opacity=Ae*(.35+.65*Ri),He.userData.lamp.scale.setScalar(1.2+1.8*Ri)),He.userData.fans&&He.userData.fans.forEach(I=>{I.rotation.z=Nt==="board"?_*14:_*(1+9*Ri)}),He.userData.hot.forEach(([I,nt])=>{let Tt=et?Ae*(.12+.7*Ri):1;I.material.opacity=Tt,nt.material.opacity=Tt*.75,nt.scale.setScalar(et?1.5:2.1+.12*Math.sin(_*31))}),He.userData.nav.forEach((I,nt)=>{let Tt=nt>1?Math.pow(Math.max(0,Math.sin(_*2.6+nt*2.1)),16):.8;I.material.opacity=(et?Ae:1)*Tt,I.scale.setScalar(nt>1?.4+Tt*.75:.6)}),b.userData.red[0].material.opacity=Ce*(.25+.75*Math.pow($e(0),3)),zt.material.opacity=Ce*(.35+.55*Ci),pn.userData.hot.forEach((I,nt)=>{I.material.opacity=et?Ce*(.1+.75*Ci*(.85+.15*Math.sin(_*19+nt))):1,I.scale.setScalar((et?1:2.4)*(nt?.9:1.5)*(1+.6*Ci))}),jt.forEach(I=>{let nt=(I.u+_*.045*(1+Ci))%1,Tt=3+nt*16;I.s.position.set(H.x+Math.cos(I.a)*Tt,1.4+nt*3.4,H.z+Math.sin(I.a)*Tt*.8+2),I.s.scale.setScalar(4+nt*12),I.s.material.opacity=Ce*.16*Math.sin(nt*Math.PI)*(.5+Ci)});let Qe=Nt==="seat"||mt||A&&Et<Kt[4]+2.15,ln=Hs[fi];if(Mi.visible=Qe&&!!ln,["jet","rocket"].forEach(I=>{Hs[I]&&(Hs[I].visible=I===fi)}),Hi.visible=Mi.visible&&(Nt==="seat"||Et<1.7),Mi.visible){let I=ln.userData,nt=Nt==="seat"?-1:Et,Tt=A?xt(1.6,Kt[0],Et):0,Qt=S?0:A?.0016*(1-xt(2.6,4.6,Et)):mt?.0045*xt(1.1,2.3,Et):0;Mi.position.copy(a.position),Mi.quaternion.copy(a.quaternion),ln.position.set(Math.sin(_*61)*Qt+sn.a*-.012,Math.sin(_*47)*Qt+sn.b*.008-Tt*I.hh*(I.tall?.26:.3),0),ln.scale.setScalar(1+Tt*(I.tall?.1:.085));let _e=Nt==="seat"?xt(.2,1.5,ki):1;fc.position.set(-.5,.1,-.55),dc.position.set(.55,.3,-.5),fc.intensity=.55*_e,dc.intensity=(.3+(mt?1.1*xt(1.6,2.6,Et)*(.8+.2*Math.sin(_*43)):0))*_e;let Ne=nt>=.62?xt(.62,.78,nt):0,qe=.5+.5*Math.sin(_*3);if(I.face2.material.opacity=Ne,I.ring.material.color.set(Ne>.5?"#6ff0b4":"#a9d6ff"),I.ring.material.opacity=_e*(Ne>.5?1:.45+.55*qe),I.halo2.material.color.set(Ne>.5?"#3fe08e":"#5fa8ff"),I.halo2.material.opacity=_e*(Ne?.75*(1-xt(1.2,2.2,nt))+.12:.25+.35*qe),I.halo2.scale.setScalar(Ne?.62+Ne*.3:.6),Hi.visible){ln.updateMatrixWorld(!0);let Je=nt<0?0:xt(0,.5,nt),ii=xt(.95,1.6,nt),$n=Nt==="seat"?xt(.7,1.9,ki):1,Gs=S?0:Math.sin(_*1.3)*.006;yt.set(I.tall?.02:I.hw*.33,I.tall?-I.hh*.06+Gs:-I.hh*.16+Gs,-.86),yt.y-=(1-$n)*.55,yt.x+=sn.a*.02,Me.copy(I.reader),I.dash.localToWorld(Me),Mi.worldToLocal(Me),Me.z+=.06,Me.y+=.035,yt.lerp(Me,Je),yt.y+=Math.sin(Je*Math.PI)*.05-ii*.5,yt.z+=ii*.1,Hi.position.copy(yt),Mi.localToWorld(Hi.position);let Mr=new Vn(Jt(-.16,-.62,Je),Jt(-.34+.25*sn.a,0,Je)+(S?0:.04*Math.sin(_*.7)),Jt(.07,0,Je));Hi.quaternion.copy(Mi.quaternion).multiply(new Ei().setFromEuler(Mr)),Hi.scale.setScalar(Jt(I.tall?.1:.118,.072,Je))}}let rn=A&&Et>Kt[4]+2;if(et||(J.visible=rn,He.userData.gear.visible=!1,He.userData.lamp.visible=!1),pn.visible&&F){let I=(Et-qn-di*.5)/(di*.5);yt.set(ut[6].x+9+I*5,-26+96*Math.pow(I,1.25),ut[6].z-12-I*16),pn.position.copy(yt),pn.rotation.set(-.15*I,I,-.22*I);let nt=pn.userData.plume;nt.visible=!0,pn.scale.setScalar(1.12),nt.scale.set(7.5,40+2.5*Math.sin(_*40),1),nt.material.rotation=.16}if(Zu.visible=uo.visible=!1,rn){let I=Et-Kt[4]-2,nt=Xn,Tt=xt(0,1.7,I),Qt=Math.sin(Et*.7)*.35;if(yt.set(Qt*.4,Jt(-4.6,nt?-.9:-1.72,Tt)+Math.sin(Et*.9)*.1,Jt(1.5,nt?-12:-10.5,Tt)),a.localToWorld(yt),J.position.copy(yt),J.quaternion.setFromEuler(new Vn(.05+.1*(1-Tt),-.1+Qt*.12,-Qt*.3+.22*(1-Tt))),He.position.set(0,0,0),He.scale.setScalar(nt?.3:.29),Et>Kt[7]+1.2){let _e=xt(Kt[7]+1.3,Kt[7]+3.2,Et),Ne=Math.pow(xt(Kt[7]+3.7,Kt[7]+5,Et),1.4),qe=6.4*Math.tan(wt.f*Math.PI/360)*Be/Xe,Je=nt?.36:.52;Pt.set(-qe*.6-5.3*Je-Ne*5,.9+.06*Math.sin(_*1.3)+Ne*.8,-6.4),a.localToWorld(Pt),J.position.lerp(Pt,_e);let ii=new Ei().setFromEuler(new Vn(.02,.05,.035*Math.sin(_*.8),"YXZ"));J.quaternion.slerp(ii,_e),He.scale.setScalar(Jt(nt?.3:.29,Je,_e)),J.visible=Ne<.99}}if(dr.visible=mt&&Et>qn+.75&&!S,dr.visible){let I=(Et-qn)/(di*.47);dr.position.copy(a.position),dr.children.forEach(nt=>{let Tt=(nt.userData.u+(Et-qn)*2.4*nt.userData.v)%1;nt.position.y=70-Tt*120,nt.material.opacity=xt(.18,.5,I)*.75})}qt.forEach((I,nt)=>{let Tt=tt[I],Qt=Kt[nt],_e=Et-Qt,Ne=I==="net"?2:1.75,qe=I==="net"?1.9:1.75,Je=A&&_e>-qe&&_e<Ne&&Et<Kt[7]+1.6,ii=wt.p.z-ji[nt].z;if(Tt.g.visible=Je,yp[nt].visible=!1,!Je)return;let $n=Xn,Gs=I==="net"?1.35:1.15,Mr=Math.max(0,_e-Gs),Op=12-.12*Pe(_e,-2,2),Mf=1-Math.pow(1-Pe((_e+qe)/1),3),Ro=1-Mf,yc=[[0,0,-26],[7,-5,0],[0,9,0],[11,0,-4],[2,-9,0],[0,0,-30],[6,7,0],[0,8,-4]][nt],Bp=[0,-1.6,.5,-1.5,.9,0,.8,0][nt],zp=Math.max(.6,Op);yt.set(yc[0]*Ro*($n?.5:1),($n?1.9+(I==="net"?.9:0):I==="net"?2.55:nt>5?2.4:2.1)+yc[1]*Ro,-zp+yc[2]*Ro),a.localToWorld(yt),Tt.g.position.copy(yt),Tt.g.quaternion.copy(a.quaternion).multiply(new Ei().setFromEuler(new Vn(0,-.08+Bp*Ro,0)));let Hp=Math.pow(Pe(Mr/.6),2);Tt.g.position.addScaledVector(Pt.set(0,1,.25).applyQuaternion(a.quaternion),Hp*8),Tt.g.scale.setScalar(vp[I]*($n?I==="net"?.42:.7:I==="net"?.86:I==="pay"?.72:I==="prep"||I==="id"?.7:.74)*Jt(.25,1,Mf)),Tt.move(S?2:_,Pe((_e+(I==="net"?.85:1.15))/1),0,I==="pay"?_e+.5:_e)});let ge=tt.net;if(ge.g.visible){let I=Et-Kt[5],nt=I>0?1+.22*Math.exp(-I*5)*Math.cos(I*14):0;ge.wire.color.set("#bfdcff"),ge.wire.opacity=.8,ge.core.visible=I>0,ge.core.scale.setScalar(1.9*Pe(I*6)*nt+.001),ge.core.position.set(0,0,.4),ge.core.quaternion.copy(ge.g.quaternion).invert().multiply(a.quaternion)}f.intensity=et?.16:Nt==="seat"||mt?.28:A?Jt(.28,2.2,xt(Kt[0]-2,Kt[0]+1,Et)):1.2,A&&(f.intensity*=1-.62*xt(Kt[7]+1.4,Kt[7]+2.6,Et)),r.environmentIntensity=et?.3+.25*Ae:Nt==="seat"||mt?.3:.75,kt.intensity=A?1.5*xt(Kt[0],Kt[1],Et):0,f.position.copy(wt.p).add(Pt.set(-8,10,8)),f.target.position.copy(wt.p).add(Pt.set(2,0,-10)),kt.position.copy(wt.p).add(Pt.set(9,6,-30)),kt.target.position.copy(wt.p).add(Pt.set(2,0,-8));let pi=A?xt(Kt[7]+.6,Kt[7]+3.6,Et):1,yr=A?xt(Kt[4]+.2,Kt[4]+1.6,Et):0;if(Yu.forEach(I=>{let nt=I.kind==="wisp"?(A?pi:Nt==="home"||F&&Et>qn+di*.47?1:0)*(1-xt(60,28,V))*.7*(1-Vi):yr*(1-pi);if(I.m.visible=nt>.01,!I.m.visible)return;I.m.position.x=I.x+(S?0:Math.sin(_*.03*I.d+I.x)*5)+(I.kind==="sea"?pi*Math.sign(I.x||1)*70:0);let Tt=a.position.distanceTo(I.m.position);I.m.material.opacity=nt*I.o*xt(3,26,Tt),I.m.material.color.setScalar(Jt(.62,1,gr*2))}),t.mist){let I=A?xt(39.5,47,V)*(1-xt(51,58.5,V))*(Et<Kt[6]?1:0):F?xt(.3,.45,(Et-qn)/di)*(1-xt(.49,.78,(Et-qn)/di)):0,nt=Nt==="board"?xt(_c()-.6,_c()-.05,Mn):Nt==="seat"?1-xt(.05,.8,ki):0;t.mist(nt||I,nt?"dark":F?"day":"cloud")}{let I=-1,nt=1;if(A)I=(Et-Kt[7]-4.05)/1.9;else if(F)I=-1;else if(Nt==="home"){pa<0&&(pa=ks);let Qt=ks-pa;vo==="fly"&&Qt<1.2?I=(Bs-Kt[7]-4.05+Qt)/1.9:(I=(Qt+(vo==="fly"?1.5:5.6))%8/3,nt=.55)}let Tt=I>0&&I<1&&de&&!S?nt*(1-xt(0,.3,Vi))*Math.min(1,I*14,(1-I)*14):0;if(ei.visible=Tt>.02,tf=Tt>.02?I:-1,ei.visible){de.getPointAt(xt(0,1,I)*.35+I*.65,ei.position),ef=ei.position.x,nf=ei.position.z;let Qt=a.position.distanceTo(ei.position)/100;ei.children[0].scale.setScalar(15*Qt),ei.children[1].scale.setScalar(6.2*Qt),ei.children[0].material.opacity=Tt*.9,ei.children[1].material.opacity=Tt}A&&Et>Kt[7]+3.4&&!yo&&(yo=!0,yt.copy(ut[0]).project(a),t.onDrop&&t.onDrop((yt.x*.5+.5)*Be,(-yt.y*.5+.5)*Xe,Be,Xe))}Ep.forEach((I,nt)=>{let Tt=P>0&&Y!==4&&nt<(Y===7?5:9);if(I.visible=Tt,!Tt)return;let Qt=Pe((P*1.7-I.userData.d)/.7),_e=Jt(-46,-2.2,Math.pow(Qt,1.5));I.visible=Qt>0&&Qt<1,yt.set(I.userData.x*(Xn?.55:1),I.userData.y,_e),a.localToWorld(yt),I.position.copy(yt),I.material.opacity=(Y===7?.16:.34)*xt(0,.25,Qt)*(1-xt(.82,1,Qt)),I.material.color.setScalar(Jt(.5,1,gr*2.6))});let Gi=A?xt(Kt[7]+2.4,Kt[7]+3.4,Et):F?xt(Mo-.5,Mo+.3,Et):k?0:1,To=Nt==="home"&&(mn.lvl||mn.sys)?1:0;W?(Vi=To,af.v=0):Vi=Pe(ma(Vi,To,af,.55,h));let Zn=xt(0,1,Vi),zn=Xn,ni=mn.fn;St.visible=Gi>.01,St.material.uniforms.on.value=Gi*Jt(1.25,.34,Zn)*(zn&&Zn>.5?.4:1),St.material.uniforms.h.value=A?Pe((Et-Kt[7]-sf)/rf)*1.06:F?Pe((Et-Mo)/1.2)*1.06:2;let mi=ts&&!mn.sys?ts:null,wo=I=>!mi||I===mi||Ht.some(nt=>nt.a===mi&&nt.b===I||nt.b===mi&&nt.a===I)||xe.some(nt=>nt.a===mi&&nt.b===I||nt.b===mi&&nt.a===I),es=I=>ni==null||ni===I?1:zn?0:.34;st.forEach((I,nt)=>{let Tt=me[I.id],Qt=Ft[I.id],_e=ts===I.id?1:0,Ne=es(Qt)*(wo(I.id)?1:.4);Tt.grow=W?_e:_t(Tt.grow,_e,h*6),Tt.seen=W?Ne:_t(Tt.seen,Ne,h*4);let qe=xt(.08+.1*w[Qt].sys.indexOf(I.id),.7+.1*w[Qt].sys.indexOf(I.id),Vi);Tt.g.position.lerpVectors(ut[Qt],ft[I.id],qe);let Je=Gi*Tt.seen*qe,ii=.92+.08*Math.sin(_*1.6+nt*2),$n=xt(0,1,Tt.grow);Tt.g.visible=Je>.01,Tt.halo.material.opacity=Je*ii*(.5+.4*$n),Tt.halo.scale.setScalar(9.5*(1+.4*$n)),Tt.core.material.opacity=Je,Tt.core.scale.setScalar(2.9*(1+.5*$n)),Tt.rings.forEach((Gs,Mr)=>{Gs.material.opacity=Je*(.85-.35*Mr),Gs.scale.setScalar(1+.22*$n+(Mr?.06*Math.sin(_*1.4+nt):0))}),Tt.beam.material.opacity=Je*(.4+.5*$n),Tt.beam.scale.y=3.4+4*$n}),Ke.forEach((I,nt)=>{let Tt=mr===nt?1:0,Qt=Jt(1,es(nt),Zn);I.grow=W?Tt:_t(I.grow,Tt,h*6),I.seen=W?Qt:_t(I.seen,Qt,h*4),I.g.position.copy(ut[nt]);let _e=A?xt(0,.25,Pe((Et-Kt[7]-sf)/rf)-nt/8.5):F?xt(0,.25,Pe((Et-Mo)/1.2)-nt/8.5):1,Ne=Math.min(Gi*1.6,1)*_e*I.seen,qe=Math.min(1,xt(0,1,I.grow)+(tf>0?.8*Math.exp(-(Math.pow(ef-ut[nt].x,2)+Math.pow(nf-ut[nt].z,2))*.05):0)),Je=.92+.08*Math.sin(_*1.5+nt*1.7);I.g.visible=Ne>.01,I.halo.material.opacity=Ne*Je*Jt(.72+.28*qe,.42,Zn),I.halo.scale.setScalar(Jt(19,8.5,Zn)*(1+.3*qe)),I.core.material.opacity=Ne,I.core.scale.setScalar(Jt(5.2,2.6,Zn)*(1+.4*qe)),I.rings.forEach((ii,$n)=>{ii.material.opacity=Ne*(.9-.35*$n),ii.scale.setScalar(Jt(1.7,.8,Zn)*(1+.18*qe+($n?.05*Math.sin(_*1.4+nt):0)))}),I.beam.material.opacity=Ne*Jt(.7+.3*qe,.25,Zn),I.beam.scale.set(1.1,Jt(12,4,Zn)+6*qe,1)}),At.forEach((I,nt)=>{let Tt=w[nt].sys.length,Qt=ut[nt].z-3,_e=zn?ut[nt].z+8:37;I.position.set(ut[nt].x+(zn?9:.3),.02,(Qt+_e)/2),I.scale.set(zn?.01:Tt>2?24.6:11.7,_e-Qt,1),I.userData.o=W?es(nt):_t(I.userData.o==null?1:I.userData.o,es(nt),h*4);let Ne=Zn*Gi*(zn?0:ni===nt?.52:.2+.32*Math.max(0,I.userData.o-.5)*(nt%2?.55:1));I.visible=Ne>.01,I.material.opacity=Ne,I.material.color.set(ni===nt?"#5b93d6":"#2f68ad")});let xr=(I,nt)=>{let Tt=mi&&(I.a===mi||I.b===mi),Qt=mi?Tt?2:.25:ni!=null?Ft[I.a]===ni||Ft[I.b]===ni?1.2:.22:1;I.on=W?Qt:_t(I.on,Qt,h*4);let _e=Gi*xt(.55,1,Vi)*I.on*nt*(zn&&ni!=null&&!(Ft[I.a]===ni&&Ft[I.b]===ni)?0:1);I.m.visible=_e>.01,I.m.material.uniforms.on.value=_e,I.m.material.uniforms.h.value=2};Ht.forEach(I=>xr(I,1.05)),xe.forEach(I=>xr(I,.42)),ce.forEach(I=>{let nt=Gi*Zn*.5*es(Ft[I.id]);I.m.visible=nt>.01,I.m.material.uniforms.on.value=nt,I.m.material.uniforms.h.value=Zn*1.02});let Ao=ts?st.findIndex(I=>I.id===ts):-1;x.uniforms.hot.value=Ao,x.uniforms.dim.value=Ao>=0?.4:0,$u.strength=.42;let yn=(I,nt,Tt,Qt=0,_e=0)=>{if(!I)return;if(Tt<=.02){I.style.visibility="hidden",I.style.opacity=0;return}yt.copy(nt).project(a);let Ne=I.offsetWidth/2+4;I.style.visibility="visible",I.style.opacity=Tt.toFixed(2);let qe=(yt.x*.5+.5)*Be,Je=(-yt.y*.5+.5)*Xe+Qt;I.style.transform=_e?`translate(${(qe+24).toFixed(1)}px,${Je.toFixed(1)}px) translate(0,-50%)`:`translate(${Pe(qe,Ne,Be-Ne).toFixed(1)}px,${Je.toFixed(1)}px) translate(-50%,0)`},Ii=Nt==="home"&&!mn.sys?1-xt(3,30,wt.p.distanceTo(Ee.p)):0,Wi=Ii*(1-xt(.1,.5,Vi)),Xi=Ii*xt(.55,.95,Vi);if((t.vehLabels||[]).forEach(I=>{if(!I.el)return;let nt=Nt==="apron"&&!zn&&vn>3;if(I.el.style.visibility=nt?"visible":"hidden",nt){let Tt=pf(I.id);I.el.style.width=(Tt[2]-Tt[0]+8).toFixed(0)+"px",I.el.style.height=(Tt[3]-Tt[1]+8).toFixed(0)+"px",I.el.style.transform=`translate(${(Tt[0]-4).toFixed(1)}px,${(Tt[1]-4).toFixed(1)}px)`}}),(t.fnLabels||[]).forEach((I,nt)=>yn(I.el,ut[nt],Wi*(mr==null||mr===nt?1:.55),zn?0:26,zn?1:0)),(t.fnTags||[]).forEach((I,nt)=>yn(I.el,ut[nt],zn?0:Xi*(ni==null||ni===nt?1:.55),-58)),(t.sysLabels||[]).forEach(I=>yn(I.el,ft[I.id],Xi*me[I.id].seen,zn?0:17,zn?1:0)),t.alt){let I=Nt==="home"?mn.sys?1e4:Jt(3e4,2e4,Zn):F?Jt(0,3e4,xt(0,1,(Et-qn)/di)):A?Et>Kt[7]?3e4:Jt(0,3e4,Pe((V-2.3)/68.9)):0;t.alt(I)}if(A||F||Nt==="home"){let I=Nt==="home"?8:-1;if(Nt==="fly"){Kt.forEach((Tt,Qt)=>{Et>=Tt-(Qt===5?.02:.62)&&(I=Et>Tt+(Qt===5?1.55:Qt===7?9:1.35)?-5:Qt)}),I===-1&&Et>1.25&&(I=Et>Kt[0]-1.75?-5:-4),Et>=Kt[4]+1.6&&Et<Kt[5]-.02&&(I=-2),Et>=Kt[7]+1.7&&(I=-3);let nt=0;Kt.forEach((Tt,Qt)=>{Et>=Tt+(Qt===5?-.05:.4)&&(nt=Qt+1)}),nt!==Qu&&(Qu=nt,t.onMark&&t.onMark(nt))}I!==da&&(da=I,t.onStep&&t.onStep(I))}zs.render()},hf=h=>{if(go)return;if(mo=requestAnimationFrame(hf),!Ku||document.hidden||xo){po=0;return}let _=po?(h-po)/1e3:.016,S=Math.min(.1,_);if(po=h,!(n.matches&&!In)){if(In=!1,ks+=S,Nt==="fly"||Nt==="rocket"?Et+=S:Nt==="apron"?vn+=S:Nt==="board"?Mn+=S:Nt==="seat"&&(ki+=S),Nt==="rocket"){let A=Et<.95?0:Et<qn?3-Math.floor((Et-.95)/.45):-1;A!==pc&&(pc=A,t.onCount&&t.onCount(A))}_o++,ya(S),_o>20&&_<.5&&(Vs=Vs*.95+_*.05,(_o>80||Vs>.06)&&Vs>.026&&pr>(Vs>.045?.55:.8)&&(pr=Math.max(Vs>.045?.5:.75,pr*.78),Ju(),_o=21,Vs=.016))}},uf=new IntersectionObserver(h=>{Ku=h[0].isIntersecting});uf.observe(i);let ff=new ResizeObserver(()=>{In=!0});ff.observe(i);let df=h=>{if(Nt!=="home"||mn.sys)return null;let _=i.getBoundingClientRect(),S=h.clientX-_.left,A=h.clientY-_.top,N=null,k=1e9,F=(W,$)=>{yt.copy(W).project(a);let P=Math.hypot((yt.x*.5+.5)*Be-S,(-yt.y*.5+.5)*Xe-A);P<k&&(k=P,N=$)};return mn.lvl&&st.forEach(W=>(mn.fn==null||!Xn||Ft[W.id]===mn.fn)&&F(ft[W.id],{s:W.id})),ut.forEach((W,$)=>(!mn.lvl||!Xn)&&F(W,{f:$})),k<(Xn?40:Be*.042)?N:null},pf=h=>{let _=fr[h].g,S=1e9,A=-1e9,N=1e9,k=-1e9;return[[-.93,.19],[.93,.19],[-.93,1.25],[.93,1.25]].forEach(F=>{yt.set(F[0],F[1],.07),_.localToWorld(yt),yt.project(a);let W=(yt.x*.5+.5)*Be,$=(-yt.y*.5+.5)*Xe;S=Math.min(S,W),A=Math.max(A,W),N=Math.min(N,$),k=Math.max(k,$)}),[S,N,A,k]},mf=h=>{if(Nt!=="apron"||vn<1.8)return null;let _=i.getBoundingClientRect(),S=h.clientX-_.left,A=h.clientY-_.top;if(!Xn)for(let N of["jet","rocket"]){let k=pf(N);if(S>k[0]-8&&S<k[2]+8&&A>k[1]-8&&A<k[3]+14)return N}return yt.set(H.x+3,18,H.z).project(a),Math.abs((yt.x*.5+.5)*Be-S)<Be*.09&&Math.abs((-yt.y*.5+.5)*Xe-A)<Xe*.24?"rocket":(yt.set(K.x-.5,1.7,K.z).project(a),Math.abs((yt.x*.5+.5)*Be-S)<Be*.27&&Math.abs((-yt.y*.5+.5)*Xe-A)<Xe*.17?"jet":null)},gf=h=>{if(Nt!=="seat"||ki<.9)return!1;let _=i.getBoundingClientRect();return yt.copy(Hi.position).project(a),Math.abs((yt.x*.5+.5)*Be-h.clientX+_.left)<(Xn?Be*.45:Be*.24)&&Math.abs((-yt.y*.5+.5)*Xe-h.clientY+_.top)<Xe*.3},_f=h=>{let _=i.getBoundingClientRect();if(sn.x=(h.clientX-_.left)/_.width*2-1,sn.y=(h.clientY-_.top)/_.height*2-1,h.target!==i)return;let S=df(h),A=mf(h);Qi=A,t.onHoverV&&t.onHoverV(A),i.style.cursor=S||A||gf(h)?"pointer":"default",ts=S&&S.s||null,mr=S&&S.f!=null?S.f:null},vf=h=>{let _=mf(h);if(_){t.onVeh&&t.onVeh(_);return}if(gf(h)){t.onTap&&t.onTap();return}let S=df(h);S&&t.onPick&&t.onPick(S)},yf=i.parentElement;yf.addEventListener("pointermove",_f),i.addEventListener("click",vf);let vc=()=>{dp(),T.forEach(([h,_])=>{let S=h.image.getContext("2d");S.clearRect(0,0,h.image.width,h.image.height),S.textAlign="left",_(S,h.image.width,h.image.height),h.needsUpdate=!0}),In=!0};document.fonts&&Promise.all([document.fonts.load('500 40px "Instrument Sans"'),document.fonts.load("400 40px Newsreader")]).then(()=>!go&&vc()).catch(()=>{});let xf=()=>{go||vc()};document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener("loadingdone",xf);let Fp={card(h){Object.assign(t,h);let _=hc,S=_.image.getContext("2d"),A=T.find(N=>N[0]===_)[1];S.textAlign="left",A(S,_.image.width,_.image.height),_.needsUpdate=!0,In=!0},enter(h){Nt="apron",vn=h||n.matches?1.7:0,Pi=!0,In=!0,n.matches&&(vn=9)},dark(){Nt="dark",vn=Mn=ki=Et=0,xo=!1,da=-9,Object.assign(mn,{lvl:0,fn:null,sys:null}),Pi=!0,In=!0},apron(){Nt="apron",vn=9,Mn=ki=Et=0,Qi=null,xo=!1,da=-9,Object.assign(mn,{lvl:0,fn:null,sys:null}),Pi=!0,In=!0},board(h){fi=h,Mn=0,Qi=null,Nt="board",In=!0,n.matches&&(Nt="seat",ki=9,t.onSeat&&t.onSeat())},tap(){Nt==="seat"&&(Nt=fi==="jet"?"fly":"rocket",Et=n.matches?fi==="jet"?Bs:qn+di:0,da=-9,pc=9,yo=!1,In=!0)},skip(){Nt==="fly"&&(Et=Math.max(Et,Bs-2.6)),In=!0},wake(h){Qi=h,In=!0},go(h){ts=mr=null,Nt!=="home"&&(Nt="home",Pi=!0),Object.assign(mn,{lvl:h.lvl||0,fn:h.fn==null?null:h.fn,sys:h.sys||null}),h.snap&&(Pi=!0),In=!0},hover(h){ts=h,In=!0},hoverFn(h){mr=h,In=!0},sleep(h){xo=h,In=!0},whereFn(h){return yt.copy(ut[h]).project(a),[(yt.x*.5+.5)*Be,(-yt.y*.5+.5)*Xe]},where(h){return yt.copy(ft[h]).project(a),[(yt.x*.5+.5)*Be,(-yt.y*.5+.5)*Xe]},info(){return{...s.info.render}},still(h){cancelAnimationFrame(mo),Object.assign(mn,{lvl:0,fn:null,sys:null},h.at),Nt=h.mode||"home",Et=h.T||0,vn=h.A==null?9:h.A,Mn=h.B||0,ki=h.S==null?9:h.S,fi=h.veh||"jet",Qi=h.hv||null,ks=h.c||3,pa=h.e==null?-1:ks-h.e,vo=h.by||"",yo=!!h.nd,sn.x=sn.y=sn.a=sn.b=0,ts=h.hover||null,Pi=!0,vc(),ya(0),Pi=!0,ya(0),Nt==="fly"&&(gr=Jt(0,.3,xt(0,Kt[5],Et))-.1*xt(Kt[7],Bs,Et),ya(0))},dispose(){go=!0,document.fonts&&document.fonts.removeEventListener&&document.fonts.removeEventListener("loadingdone",xf),cancelAnimationFrame(mo),uf.disconnect(),ff.disconnect(),yf.removeEventListener("pointermove",_f),i.removeEventListener("click",vf),zs.dispose(),o.dispose(),s.dispose()}};return ya(0),mo=requestAnimationFrame(hf),Fp}function la(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function eo(i,t,e){let n=new oi,s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.quadraticCurveTo(s+i,r,s+i,r+e),n.lineTo(s+i,r+t-e),n.quadraticCurveTo(s+i,r+t,s+i-e,r+t),n.lineTo(s+e,r+t),n.quadraticCurveTo(s,r+t,s,r+t-e),n.lineTo(s,r+e),n.quadraticCurveTo(s,r,s+e,r),n}function zu(i,t,e){let n=new Za(eo(i,t,e),10),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/t+.5);return n}function Hu(i,t,e,n){return new wi(eo(i,t,e),{depth:n,bevelEnabled:!1,curveSegments:10})}return qp(xx);})();
