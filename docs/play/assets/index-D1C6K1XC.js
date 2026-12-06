var dp=Object.defineProperty;var Ap=(n,t,e)=>t in n?dp(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var rt=(n,t,e)=>Ap(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jh="170",pp=0,Uu=1,mp=2,Sd=1,Id=2,ns=3,Ws=0,Qn=1,Di=2,ds=0,io=1,_r=2,Fu=3,Nu=4,gp=5,fr=100,vp=101,xp=102,Ep=103,_p=104,yp=200,Mp=201,Cp=202,Sp=203,th=204,eh=205,Ip=206,wp=207,bp=208,Bp=209,Tp=210,Rp=211,Dp=212,Pp=213,Lp=214,nh=0,ih=1,sh=2,uo=3,rh=4,oh=5,ah=6,ch=7,wd=0,Up=1,Fp=2,zs=0,bd=1,Bd=2,Td=3,Rd=4,Np=5,Kh=6,Dd=7,Pd=300,yr=301,fo=302,lh=303,hh=304,Fc=306,la=1e3,as=1001,uh=1002,oi=1003,Qp=1004,wa=1005,Fn=1006,tl=1007,cs=1008,xn=1009,Ld=1010,Ud=1011,ha=1012,jh=1013,Mr=1014,Nn=1015,fn=1016,Zh=1017,$h=1018,Ao=1020,Fd=35902,Nd=1021,Qd=1022,dn=1023,kd=1024,Od=1025,so=1026,po=1027,ls=1028,tu=1029,pr=1030,eu=1031,nu=1033,ac=33776,Zo=33777,cc=33778,$o=33779,mc=35840,fh=35841,gc=35842,dh=35843,vc=36196,xc=37492,Ec=37496,ua=37808,Ah=37809,ph=37810,mh=37811,fa=37812,gh=37813,vh=37814,xh=37815,Eh=37816,_h=37817,yh=37818,Mh=37819,Ch=37820,Sh=37821,ta=36492,Ih=36494,_c=36495,zd=36283,wh=36284,bh=36285,Bh=36286,kp=3200,Op=3201,Gd=0,zp=1,si="",$n="srgb",Sr="srgb-linear",Nc="linear",we="srgb",Rr=7680,Qu=519,Gp=512,Hp=513,Vp=514,Hd=515,Wp=516,qp=517,Yp=518,Xp=519,ku=35044,Ou="300 es",hs=2e3,yc=2001;class Io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zu=1234567;const ea=Math.PI/180,mo=180/Math.PI;function wo(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function un(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function Jp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kp(n,t,e){return n!==t?(e-n)/(t-n):0}function na(n,t,e){return(1-e)*n+e*t}function jp(n,t,e,i){return na(n,t,1-Math.exp(-e*i))}function Zp(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function $p(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function t0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function e0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function n0(n,t){return n+Math.random()*(t-n)}function i0(n){return n*(.5-Math.random())}function s0(n){n!==void 0&&(zu=n);let t=zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r0(n){return n*ea}function o0(n){return n*mo}function a0(n){return(n&n-1)===0&&n!==0}function c0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function h0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),A=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*A,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*A,a*l);break;case"ZYZ":n.set(c*A,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ht={DEG2RAD:ea,RAD2DEG:mo,generateUUID:wo,clamp:un,euclideanModulo:iu,mapLinear:Jp,inverseLerp:Kp,lerp:na,damp:jp,pingpong:Zp,smoothstep:$p,smootherstep:t0,randInt:e0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:o0,isPowerOfTwo:a0,ceilPowerOfTwo:c0,floorPowerOfTwo:l0,setQuaternionFromProperEuler:h0,normalize:zn,denormalize:Jr};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,i,s,r,o,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],A=i[8],g=s[0],m=s[3],p=s[6],C=s[1],x=s[4],v=s[7],y=s[2],M=s[5],S=s[8];return r[0]=o*g+a*C+c*y,r[3]=o*m+a*x+c*M,r[6]=o*p+a*v+c*S,r[1]=l*g+h*C+u*y,r[4]=l*m+h*x+u*M,r[7]=l*p+h*v+u*S,r[2]=f*g+d*C+A*y,r[5]=f*m+d*x+A*M,r[8]=f*p+d*v+A*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,A=e*u+i*f+s*d;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/A;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const el=new ne;function Vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function u0(){const n=da("canvas");return n.style.display="block",n}const Gu={};function qo(n){n in Gu||(Gu[n]=!0,console.warn(n))}function f0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function d0(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function A0(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const de={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(n.r=As(n.r),n.g=As(n.g),n.b=As(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(n.r=ro(n.r),n.g=ro(n.g),n.b=ro(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===si?Nc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Hu=[.64,.33,.3,.6,.15,.06],Vu=[.2126,.7152,.0722],Wu=[.3127,.329],qu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[Sr]:{primaries:Hu,whitePoint:Wu,transfer:Nc,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:Vu,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:Hu,whitePoint:Wu,transfer:we,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:Vu,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}});let Dr;class p0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Dr===void 0&&(Dr=da("canvas")),Dr.width=t.width,Dr.height=t.height;const i=Dr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Dr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(As(e[i]/255)*255):e[i]=As(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let m0=0;class Wd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=wo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?p0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let g0=0;class An extends Io{constructor(t=An.DEFAULT_IMAGE,e=An.DEFAULT_MAPPING,i=as,s=as,r=Fn,o=cs,a=dn,c=xn,l=An.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=wo(),this.name="",this.source=new Wd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case la:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case la:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Pd;An.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,i=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],A=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(A-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(A+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,y=(p+1)/2,M=(h+f)/4,S=(u+g)/4,B=(A+m)/4;return x>v&&x>y?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=M/i,r=S/i):v>y?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=B/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=S/r,s=B/r),this.set(i,s,r,e),this}let C=Math.sqrt((m-A)*(m-A)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(m-A)/C,this.y=(u-g)/C,this.z=(f-h)/C,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class v0 extends Io{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new An(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends v0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class qd extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends An{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],A=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=A,t[e+3]=g;return}if(u!==g||c!==f||l!==d||h!==A){let m=1-a;const p=c*f+l*d+h*A+u*g,C=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const y=Math.sqrt(x),M=Math.atan2(y,p*C);m=Math.sin(m*M)/y,a=Math.sin(a*M)/y}const v=a*C;if(c=c*m+f*v,l=l*m+d*v,h=h*m+A*v,u=u*m+g*v,m===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],A=r[o+3];return t[e]=a*A+h*u+c*d-l*f,t[e+1]=c*A+h*f+l*u-a*d,t[e+2]=l*A+h*d+a*f-c*u,t[e+3]=h*A-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),A=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u-f*d*A;break;case"YXZ":this._x=f*h*u+l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u+f*d*A;break;case"ZXY":this._x=f*h*u-l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u-f*d*A;break;case"ZYX":this._x=f*h*u-l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u+f*d*A;break;case"YZX":this._x=f*h*u+l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u-f*d*A;break;case"XZY":this._x=f*h*u-l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u+f*d*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const il=new R,Xu=new qn;class Ir{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lo),Ba.subVectors(this.max,Lo),Pr.subVectors(t.a,Lo),Lr.subVectors(t.b,Lo),Ur.subVectors(t.c,Lo),Cs.subVectors(Lr,Pr),Ss.subVectors(Ur,Lr),$s.subVectors(Pr,Ur);let e=[0,-Cs.z,Cs.y,0,-Ss.z,Ss.y,0,-$s.z,$s.y,Cs.z,0,-Cs.x,Ss.z,0,-Ss.x,$s.z,0,-$s.x,-Cs.y,Cs.x,0,-Ss.y,Ss.x,0,-$s.y,$s.x,0];return!sl(e,Pr,Lr,Ur,Ba)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,Pr,Lr,Ur,Ba))?!1:(Ta.crossVectors(Cs,Ss),e=[Ta.x,Ta.y,Ta.z],sl(e,Pr,Lr,Ur,Ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ji=[new R,new R,new R,new R,new R,new R,new R,new R],Ii=new R,ba=new Ir,Pr=new R,Lr=new R,Ur=new R,Cs=new R,Ss=new R,$s=new R,Lo=new R,Ba=new R,Ta=new R,tr=new R;function sl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);const a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=t.dot(tr),l=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const x0=new Ir,Uo=new R,rl=new R;class wr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):x0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);const e=Uo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Uo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(rl)),this.expandByPoint(Uo.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new R,ol=new R,Ra=new R,Is=new R,al=new R,Da=new R,cl=new R;class su{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ol.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Is.copy(this.origin).sub(ol);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Is.dot(this.direction),c=-Is.dot(Ra),l=Is.lengthSq(),h=Math.abs(1-o*o);let u,f,d,A;if(h>0)if(u=o*c-a,f=o*a-c,A=r*h,u>=0)if(f>=-A)if(f<=A){const g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-A?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=A?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Ra,f),d}intersectSphere(t,e){Ki.subVectors(t.center,this.origin);const i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,i,s,r){al.subVectors(e,t),Da.subVectors(i,t),cl.crossVectors(al,Da);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Is.subVectors(this.origin,t);const c=a*this.direction.dot(Da.crossVectors(Is,Da));if(c<0)return null;const l=a*this.direction.dot(al.cross(Is));if(l<0||c+l>o)return null;const h=-a*Is.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,A,g,m){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,A,g,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,A,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=A,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,A=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+A*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=A+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,A=l*h,g=l*u;e[0]=f+g*a,e[4]=A*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-A,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,A=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=A+d*a,e[1]=d+A*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,A=a*h,g=a*u;e[0]=c*h,e[4]=A*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-A,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,A=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=A*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+A,e[10]=f-g*u}else if(t.order==="XZY"){const f=o*c,d=o*l,A=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-A,e[2]=A*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,_0)}lookAt(t,e,i){const s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ws.crossVectors(i,ui),ws.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ws.crossVectors(i,ui)),ws.normalize(),Pa.crossVectors(ui,ws),s[0]=ws.x,s[4]=Pa.x,s[8]=ui.x,s[1]=ws.y,s[5]=Pa.y,s[9]=ui.y,s[2]=ws.z,s[6]=Pa.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],A=i[2],g=i[6],m=i[10],p=i[14],C=i[3],x=i[7],v=i[11],y=i[15],M=s[0],S=s[4],B=s[8],E=s[12],_=s[1],T=s[5],z=s[9],G=s[13],J=s[2],Z=s[6],Y=s[10],U=s[14],D=s[3],V=s[7],K=s[11],$=s[15];return r[0]=o*M+a*_+c*J+l*D,r[4]=o*S+a*T+c*Z+l*V,r[8]=o*B+a*z+c*Y+l*K,r[12]=o*E+a*G+c*U+l*$,r[1]=h*M+u*_+f*J+d*D,r[5]=h*S+u*T+f*Z+d*V,r[9]=h*B+u*z+f*Y+d*K,r[13]=h*E+u*G+f*U+d*$,r[2]=A*M+g*_+m*J+p*D,r[6]=A*S+g*T+m*Z+p*V,r[10]=A*B+g*z+m*Y+p*K,r[14]=A*E+g*G+m*U+p*$,r[3]=C*M+x*_+v*J+y*D,r[7]=C*S+x*T+v*Z+y*V,r[11]=C*B+x*z+v*Y+y*K,r[15]=C*E+x*G+v*U+y*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],A=t[3],g=t[7],m=t[11],p=t[15];return A*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],A=t[12],g=t[13],m=t[14],p=t[15],C=u*m*l-g*f*l+g*c*d-a*m*d-u*c*p+a*f*p,x=A*f*l-h*m*l-A*c*d+o*m*d+h*c*p-o*f*p,v=h*g*l-A*u*l+A*a*d-o*g*d-h*a*p+o*u*p,y=A*u*c-h*g*c-A*a*f+o*g*f+h*a*m-o*u*m,M=e*C+i*x+s*v+r*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=C*S,t[1]=(g*f*r-u*m*r-g*s*d+i*m*d+u*s*p-i*f*p)*S,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*p+i*c*p)*S,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*S,t[4]=x*S,t[5]=(h*m*r-A*f*r+A*s*d-e*m*d-h*s*p+e*f*p)*S,t[6]=(A*c*r-o*m*r-A*s*l+e*m*l+o*s*p-e*c*p)*S,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*S,t[8]=v*S,t[9]=(A*u*r-h*g*r-A*i*d+e*g*d+h*i*p-e*u*p)*S,t[10]=(o*g*r-A*a*r+A*i*l-e*g*l-o*i*p+e*a*p)*S,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*S,t[12]=y*S,t[13]=(h*g*s-A*u*s+A*i*f-e*g*f-h*i*m+e*u*m)*S,t[14]=(A*a*s-o*g*s-A*i*c+e*g*c+o*i*m-e*a*m)*S,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*S,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,A=r*u,g=o*h,m=o*u,p=a*u,C=c*l,x=c*h,v=c*u,y=i.x,M=i.y,S=i.z;return s[0]=(1-(g+p))*y,s[1]=(d+v)*y,s[2]=(A-x)*y,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(f+p))*M,s[6]=(m+C)*M,s[7]=0,s[8]=(A+x)*S,s[9]=(m-C)*S,s[10]=(1-(f+g))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Fr.set(s[0],s[1],s[2]).length();const o=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wi.copy(this);const l=1/r,h=1/o,u=1/a;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=hs){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,A;if(a===hs)d=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===yc)d=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hs){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,d=(i+s)*h;let A,g;if(a===hs)A=(o+r)*u,g=-2*u;else if(a===yc)A=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Fr=new R,wi=new Ot,E0=new R(0,0,0),_0=new R(1,1,1),ws=new R,Pa=new R,ui=new R,Ju=new Ot,Ku=new qn;class ci{constructor(t=0,e=0,i=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let y0=0;const ju=new R,Nr=new qn,ji=new Ot,La=new R,Fo=new R,M0=new R,C0=new qn,Zu=new R(1,0,0),$u=new R(0,1,0),tf=new R(0,0,1),ef={type:"added"},S0={type:"removed"},Qr={type:"childadded",child:null},ll={type:"childremoved",child:null};class an extends Io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new R,e=new ci,i=new qn,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ne}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Zu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?La.copy(t):La.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Fo,La,this.up):ji.lookAt(La,Fo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(ji),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),A=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),A.length>0&&(i.nodes=A)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}an.DEFAULT_UP=new R(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new R,Zi=new R,hl=new R,$i=new R,kr=new R,Or=new R,nf=new R,ul=new R,fl=new R,dl=new R,Al=new me,pl=new me,ml=new me;class Pi{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),Zi.subVectors(i,e),hl.subVectors(t,e);const o=bi.dot(bi),a=bi.dot(Zi),c=bi.dot(hl),l=Zi.dot(Zi),h=Zi.dot(hl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,A=(o*h-a*c)*f;return r.set(1-d-A,A,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$i.x),c.addScaledVector(o,$i.y),c.addScaledVector(a,$i.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Al.setScalar(0),pl.setScalar(0),ml.setScalar(0),Al.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,i),ml.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Al,r.x),o.addScaledVector(pl,r.y),o.addScaledVector(ml,r.z),o}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),Zi.subVectors(t,e),bi.cross(Zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),bi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Pi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;kr.subVectors(s,i),Or.subVectors(r,i),ul.subVectors(t,i);const c=kr.dot(ul),l=Or.dot(ul);if(c<=0&&l<=0)return e.copy(i);fl.subVectors(t,s);const h=kr.dot(fl),u=Or.dot(fl);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(kr,o);dl.subVectors(t,r);const d=kr.dot(dl),A=Or.dot(dl);if(A>=0&&d<=A)return e.copy(r);const g=d*l-c*A;if(g<=0&&l>=0&&A<=0)return a=l/(l-A),e.copy(i).addScaledVector(Or,a);const m=h*A-d*u;if(m<=0&&u-h>=0&&d-A>=0)return nf.subVectors(r,s),a=(u-h)/(u-h+(d-A)),e.copy(s).addScaledVector(nf,a);const p=1/(m+g+f);return o=g*p,a=f*p,e.copy(i).addScaledVector(kr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class St{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=iu(t,1),e=un(e,0,1),i=un(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gl(o,r,t+1/3),this.g=gl(o,r,t),this.b=gl(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=$n){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){const i=Xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return de.fromWorkingColorSpace(Rn.copy(this),t),Math.round(un(Rn.r*255,0,255))*65536+Math.round(un(Rn.g*255,0,255))*256+Math.round(un(Rn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Rn.copy(this),e);const i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=$n){de.fromWorkingColorSpace(Rn.copy(this),t);const e=Rn.r,i=Rn.g,s=Rn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Ua);const i=na(bs.h,Ua.h,e),s=na(bs.s,Ua.s,e),r=na(bs.l,Ua.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new St;St.NAMES=Xd;let I0=0;class bo extends Io{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=wo(),this.name="",this.blending=io,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==io&&(i.blending=this.blending),this.side!==Ws&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==th&&(i.blendSrc=this.blendSrc),this.blendDst!==eh&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xs extends bo{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rs=w0();function w0(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(l&8388608);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function b0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=un(n,-65504,65504),rs.floatView[0]=n;const t=rs.uint32View[0],e=t>>23&511;return rs.baseTable[e]+((t&8388607)>>rs.shiftTable[e])}function B0(n){const t=n>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[t]+(n&1023)]+rs.exponentTable[t],rs.floatView[0]}const sf={toHalfFloat:b0,fromHalfFloat:B0},sn=new R,Fa=new dt;class ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Jr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=zn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}}class Jd extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Kd extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Yt extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let T0=0;const gi=new Ot,vl=new an,zr=new R,fi=new Ir,No=new Ir,gn=new R;class Se extends Io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?Kd:Jd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(fi.min,No.min),fi.expandByPoint(gn),gn.addVectors(fi.max,No.max),fi.expandByPoint(gn)):(fi.expandByPoint(No.min),fi.expandByPoint(No.max))}fi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)gn.fromBufferAttribute(a,l),c&&(zr.fromBufferAttribute(t,l),gn.add(zr)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<i.count;B++)a[B]=new R,c[B]=new R;const l=new R,h=new R,u=new R,f=new dt,d=new dt,A=new dt,g=new R,m=new R;function p(B,E,_){l.fromBufferAttribute(i,B),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,B),d.fromBufferAttribute(r,E),A.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),A.sub(f);const T=1/(d.x*A.y-A.x*d.y);isFinite(T)&&(g.copy(h).multiplyScalar(A.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-A.x).multiplyScalar(T),a[B].add(g),a[E].add(g),a[_].add(g),c[B].add(m),c[E].add(m),c[_].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,E=C.length;B<E;++B){const _=C[B],T=_.start,z=_.count;for(let G=T,J=T+z;G<J;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const x=new R,v=new R,y=new R,M=new R;function S(B){y.fromBufferAttribute(s,B),M.copy(y);const E=a[B];x.copy(E),x.sub(y.multiplyScalar(y.dot(E))).normalize(),v.crossVectors(M,E);const T=v.dot(c[B])<0?-1:1;o.setXYZW(B,x.x,x.y,x.z,T)}for(let B=0,E=C.length;B<E;++B){const _=C[B],T=_.start,z=_.count;for(let G=T,J=T+z;G<J;G+=3)S(t.getX(G+0)),S(t.getX(G+1)),S(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const A=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,A),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,A=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)f[A++]=l[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new Ot,er=new su,Na=new wr,of=new R,Qa=new R,ka=new R,Oa=new R,xl=new R,za=new R,af=new R,Ga=new R;class We extends an{constructor(t=new Se,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(xl.fromBufferAttribute(u,t),o?za.addScaledVector(xl,h):za.addScaledVector(xl.sub(e),h))}e.add(za)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Na.containsPoint(er.origin)===!1&&(er.intersectSphere(Na,of)===null||er.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),er.copy(t.ray).applyMatrix4(rf),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=f.length;A<g;A++){const m=f[A],p=o[m.materialIndex],C=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=C,y=x;v<y;v+=3){const M=a.getX(v),S=a.getX(v+1),B=a.getX(v+2);s=Ha(this,p,t,i,l,h,u,M,S,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const A=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=A,p=g;m<p;m+=3){const C=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Ha(this,o,t,i,l,h,u,C,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,g=f.length;A<g;A++){const m=f[A],p=o[m.materialIndex],C=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=C,y=x;v<y;v+=3){const M=v,S=v+1,B=v+2;s=Ha(this,p,t,i,l,h,u,M,S,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const A=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=A,p=g;m<p;m+=3){const C=m,x=m+1,v=m+2;s=Ha(this,o,t,i,l,h,u,C,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function R0(n,t,e,i,s,r,o,a){let c;if(t.side===Qn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ws,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ga);return l<e.near||l>e.far?null:{distance:l,point:Ga.clone(),object:n}}function Ha(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Qa),n.getVertexPosition(c,ka),n.getVertexPosition(l,Oa);const h=R0(n,t,e,i,Qa,ka,Oa,af);if(h){const u=new R;Pi.getBarycoord(af,Qa,ka,Oa,u),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};Pi.getNormal(Qa,ka,Oa,f.normal),h.face=f,h.barycoord=u}return h}class yi extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;A("z","y","x",-1,-1,i,e,t,o,r,0),A("z","y","x",1,-1,i,e,-t,o,r,1),A("x","z","y",1,1,t,i,e,s,o,2),A("x","z","y",1,-1,t,i,-e,s,o,3),A("x","y","z",1,-1,t,e,i,s,r,4),A("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function A(g,m,p,C,x,v,y,M,S,B,E){const _=v/S,T=y/B,z=v/2,G=y/2,J=M/2,Z=S+1,Y=B+1;let U=0,D=0;const V=new R;for(let K=0;K<Y;K++){const $=K*T-G;for(let ht=0;ht<Z;ht++){const mt=ht*_-z;V[g]=mt*C,V[m]=$*x,V[p]=J,l.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[p]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(ht/S),u.push(1-K/B),U+=1}}for(let K=0;K<B;K++)for(let $=0;$<S;$++){const ht=f+$+Z*K,mt=f+$+Z*(K+1),w=f+($+1)+Z*(K+1),F=f+($+1)+Z*K;c.push(ht,mt,F),c.push(mt,w,F),D+=6}a.addGroup(d,D,E),d+=D,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function go(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Hn(n){const t={};for(let e=0;e<n.length;e++){const i=go(n[e]);for(const s in i)t[s]=i[s]}return t}function D0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Aa={clone:go,merge:Hn};var P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends bo{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=go(t.uniforms),this.uniformsGroups=D0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Zd extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=hs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new R,cf=new dt,lf=new dt;class ei extends Zd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,cf,lf),e.subVectors(lf,cf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ea*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gr=-90,Hr=1;class U0 extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ei(Gr,Hr,t,e);s.layers=this.layers,this.add(s);const r=new ei(Gr,Hr,t,e);r.layers=this.layers,this.add(r);const o=new ei(Gr,Hr,t,e);o.layers=this.layers,this.add(o);const a=new ei(Gr,Hr,t,e);a.layers=this.layers,this.add(a);const c=new ei(Gr,Hr,t,e);c.layers=this.layers,this.add(c);const l=new ei(Gr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===hs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}}class $d extends An{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class F0 extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $d(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:ds});r.uniforms.tEquirect.value=e;const o=new We(s,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=Fn),new U0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const El=new R,N0=new R,Q0=new ne;class ar{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=El.subVectors(i,e).cross(N0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(El),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(El).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new wr,Va=new R;class ou{constructor(t=new ar,e=new ar,i=new ar,s=new ar,r=new ar,o=new ar){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hs){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],A=s[9],g=s[10],m=s[11],p=s[12],C=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-r,f-l,m-d,v-p).normalize(),i[1].setComponents(c+r,f+l,m+d,v+p).normalize(),i[2].setComponents(c+o,f+h,m+A,v+C).normalize(),i[3].setComponents(c-o,f-h,m-A,v-C).normalize(),i[4].setComponents(c-a,f-u,m-g,v-x).normalize(),e===hs)i[5].setComponents(c+a,f+u,m+g,v+x).normalize();else if(e===yc)i[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tA(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function k0(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,A)=>d.start-A.start);let f=0;for(let d=1;d<u.length;d++){const A=u[f],g=u[d];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,A=u.length;d<A;d++){const g=u[d];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class xa extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],A=[],g=[],m=[];for(let p=0;p<h;p++){const C=p*f-o;for(let x=0;x<l;x++){const v=x*u-r;A.push(v,-C,0),g.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<a;C++){const x=C+l*p,v=C+l*(p+1),y=C+1+l*(p+1),M=C+1+l*p;d.push(x,v,M),d.push(v,y,M)}this.setIndex(d),this.setAttribute("position",new Yt(A,3)),this.setAttribute("normal",new Yt(g,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.width,t.height,t.widthSegments,t.heightSegments)}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,km=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define MATCAP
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
}`,sv=`#define MATCAP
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
}`,rv=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,av=`#define PHONG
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
}`,cv=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,uv=`#define TOON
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
}`,fv=`#define TOON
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
}`,dv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,vv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:O0,alphahash_pars_fragment:z0,alphamap_fragment:G0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:W0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:X0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Z0,iridescence_fragment:$0,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:cm,common:lm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:Am,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:vm,envmap_common_pars_fragment:xm,envmap_pars_fragment:Em,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Dm,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Cm,fog_fragment:Sm,fog_pars_fragment:Im,gradientmap_pars_fragment:wm,lightmap_pars_fragment:bm,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Rm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Nm,lights_physical_pars_fragment:Qm,lights_fragment_begin:km,lights_fragment_maps:Om,lights_fragment_end:zm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Wm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:Xm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:tg,morphtarget_pars_vertex:eg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:sg,normal_pars_fragment:rg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:ug,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:Ag,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:vg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Cg,skinbase_vertex:Sg,skinning_pars_vertex:Ig,skinning_vertex:wg,skinnormal_vertex:bg,specularmap_fragment:Bg,specularmap_pars_fragment:Tg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Dg,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Ug,uv_pars_vertex:Fg,uv_vertex:Ng,worldpos_vertex:Qg,background_vert:kg,background_frag:Og,backgroundCube_vert:zg,backgroundCube_frag:Gg,cube_vert:Hg,cube_frag:Vg,depth_vert:Wg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Xg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Zg,meshbasic_vert:$g,meshbasic_frag:tv,meshlambert_vert:ev,meshlambert_frag:nv,meshmatcap_vert:iv,meshmatcap_frag:sv,meshnormal_vert:rv,meshnormal_frag:ov,meshphong_vert:av,meshphong_frag:cv,meshphysical_vert:lv,meshphysical_frag:hv,meshtoon_vert:uv,meshtoon_frag:fv,points_vert:dv,points_frag:Av,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:vv},gt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},zi={basic:{uniforms:Hn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Hn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new St(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Hn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Hn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Hn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new St(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Hn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Hn([gt.points,gt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Hn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Hn([gt.common,gt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Hn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Hn([gt.sprite,gt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Hn([gt.common,gt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Hn([gt.lights,gt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};zi.physical={uniforms:Hn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Wa={r:0,b:0,g:0},ir=new ci,xv=new Ot;function Ev(n,t,e,i,s,r,o){const a=new St(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function A(C){let x=C.isScene===!0?C.background:null;return x&&x.isTexture&&(x=(C.backgroundBlurriness>0?e:t).get(x)),x}function g(C){let x=!1;const v=A(C);v===null?p(a,c):v&&v.isColor&&(p(v,1),x=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(C,x){const v=A(x);v&&(v.isCubeTexture||v.mapping===Fc)?(h===void 0&&(h=new We(new yi(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:go(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(x.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(ir)),h.material.toneMapped=de.getTransfer(v.colorSpace)!==we,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new We(new xa(2,2),new tn({name:"BackgroundMaterial",uniforms:go(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=de.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function p(C,x){C.getRGB(Wa,jd(n)),i.buffers.color.setClear(Wa.r,Wa.g,Wa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(C,x=1){a.set(C),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,p(a,c)},render:g,addToRenderList:m}}function _v(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(_,T,z,G,J){let Z=!1;const Y=u(G,z,T);r!==Y&&(r=Y,l(r.object)),Z=d(_,G,z,J),Z&&A(_,G,z,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(_,T,z,G),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,T,z){const G=z.wireframe===!0;let J=i[_.id];J===void 0&&(J={},i[_.id]=J);let Z=J[T.id];Z===void 0&&(Z={},J[T.id]=Z);let Y=Z[G];return Y===void 0&&(Y=f(c()),Z[G]=Y),Y}function f(_){const T=[],z=[],G=[];for(let J=0;J<e;J++)T[J]=0,z[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:z,attributeDivisors:G,object:_,attributes:{},index:null}}function d(_,T,z,G){const J=r.attributes,Z=T.attributes;let Y=0;const U=z.getAttributes();for(const D in U)if(U[D].location>=0){const K=J[D];let $=Z[D];if($===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),K===void 0||K.attribute!==$||$&&K.data!==$.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function A(_,T,z,G){const J={},Z=T.attributes;let Y=0;const U=z.getAttributes();for(const D in U)if(U[D].location>=0){let K=Z[D];K===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));const $={};$.attribute=K,K&&K.data&&($.data=K.data),J[D]=$,Y++}r.attributes=J,r.attributesNum=Y,r.index=G}function g(){const _=r.newAttributes;for(let T=0,z=_.length;T<z;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){const z=r.newAttributes,G=r.enabledAttributes,J=r.attributeDivisors;z[_]=1,G[_]===0&&(n.enableVertexAttribArray(_),G[_]=1),J[_]!==T&&(n.vertexAttribDivisor(_,T),J[_]=T)}function C(){const _=r.newAttributes,T=r.enabledAttributes;for(let z=0,G=T.length;z<G;z++)T[z]!==_[z]&&(n.disableVertexAttribArray(z),T[z]=0)}function x(_,T,z,G,J,Z,Y){Y===!0?n.vertexAttribIPointer(_,T,z,J,Z):n.vertexAttribPointer(_,T,z,G,J,Z)}function v(_,T,z,G){g();const J=G.attributes,Z=z.getAttributes(),Y=T.defaultAttributeValues;for(const U in Z){const D=Z[U];if(D.location>=0){let V=J[U];if(V===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){const K=V.normalized,$=V.itemSize,ht=t.get(V);if(ht===void 0)continue;const mt=ht.buffer,w=ht.type,F=ht.bytesPerElement,O=w===n.INT||w===n.UNSIGNED_INT||V.gpuType===jh;if(V.isInterleavedBufferAttribute){const N=V.data,k=N.stride,X=V.offset;if(N.isInstancedInterleavedBuffer){for(let ot=0;ot<D.locationSize;ot++)p(D.location+ot,N.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ot=0;ot<D.locationSize;ot++)m(D.location+ot);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let ot=0;ot<D.locationSize;ot++)x(D.location+ot,$/D.locationSize,w,K,k*F,(X+$/D.locationSize*ot)*F,O)}else{if(V.isInstancedBufferAttribute){for(let N=0;N<D.locationSize;N++)p(D.location+N,V.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let N=0;N<D.locationSize;N++)m(D.location+N);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let N=0;N<D.locationSize;N++)x(D.location+N,$/D.locationSize,w,K,$*F,$/D.locationSize*N*F,O)}}else if(Y!==void 0){const K=Y[U];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(D.location,K);break;case 3:n.vertexAttrib3fv(D.location,K);break;case 4:n.vertexAttrib4fv(D.location,K);break;default:n.vertexAttrib1fv(D.location,K)}}}}C()}function y(){B();for(const _ in i){const T=i[_];for(const z in T){const G=T[z];for(const J in G)h(G[J].object),delete G[J];delete T[z]}delete i[_]}}function M(_){if(i[_.id]===void 0)return;const T=i[_.id];for(const z in T){const G=T[z];for(const J in G)h(G[J].object),delete G[J];delete T[z]}delete i[_.id]}function S(_){for(const T in i){const z=i[T];if(z[_.id]===void 0)continue;const G=z[_.id];for(const J in G)h(G[J].object),delete G[J];delete z[_.id]}}function B(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:C}}function yv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let A=0;A<u;A++)d+=h[A];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let A=0;A<l.length;A++)o(l[A],h[A],f[A]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let A=0;for(let g=0;g<u;g++)A+=h[g]*f[g];e.update(A,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==dn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const B=S===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==xn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Nn&&!B)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=A>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:y,maxSamples:M}}function Cv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ar,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const A=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||A===null||A.length===0||r&&!m)r?h(null):l();else{const C=r?0:i,x=C*4;let v=p.clippingState||null;c.value=v,v=h(A,f,x,d);for(let y=0;y!==x;++y)v[y]=e[y];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,A){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,A!==!0||m===null){const p=d+g*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==g;++x,v+=4)o.copy(u[x]).applyMatrix4(C,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Sv(n){let t=new WeakMap;function e(o,a){return a===lh?o.mapping=yr:a===hh&&(o.mapping=fo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===lh||a===hh)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new F0(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class au extends Zd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Zr=4,hf=[.125,.215,.35,.446,.526,.582],dr=20,_l=new au,uf=new St;let yl=null,Ml=0,Cl=0,Sl=!1;const cr=(1+Math.sqrt(5))/2,Vr=1/cr,ff=[new R(-cr,Vr,0),new R(cr,Vr,0),new R(-Vr,0,cr),new R(Vr,0,cr),new R(0,cr,-Vr),new R(0,cr,Vr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Th{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){yl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,Ml,Cl),this._renderer.xr.enabled=Sl,t.scissorTest=!1,qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===fo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:fn,format:dn,colorSpace:Sr,depthBuffer:!1},s=df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(r)),this._blurMaterial=wv(r,t,e)}return s}_compileMaterial(t){const e=new We(this._lodPlanes[0],t);this._renderer.compile(e,_l)}_sceneToCubeUV(t,e,i,s){const a=new ei(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(uf),h.toneMapping=zs,h.autoClear=!1;const d=new xs({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),A=new We(new yi,d);let g=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(uf),g=!0);for(let p=0;p<6;p++){const C=p%3;C===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):C===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;qa(s,C*x,p>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(A,a),h.render(t,a)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===yr||t.mapping===fo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Af());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;qa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,_l)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ff[(s-r-1)%ff.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new We(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,A=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*dr-1),g=r/A,m=isFinite(r)?1+Math.floor(h*g):dr;m>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);const p=[];let C=0;for(let S=0;S<dr;++S){const B=S/g,E=Math.exp(-B*B/2);p.push(E),S===0?C+=E:S<m&&(C+=2*E)}for(let S=0;S<p.length;S++)p[S]=p[S]/C;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=A,f.mipInt.value=x-i;const v=this._sizeLods[s],y=3*v*(s>x-Zr?s-x+Zr:0),M=4*(this._cubeSize-v);qa(e,y,M,3*v,2*v),c.setRenderTarget(e),c.render(u,_l)}}function Iv(n){const t=[],e=[],i=[];let s=n;const r=n-Zr+1+hf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zr?c=hf[o-n+Zr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,A=6,g=3,m=2,p=1,C=new Float32Array(g*A*d),x=new Float32Array(m*A*d),v=new Float32Array(p*A*d);for(let M=0;M<d;M++){const S=M%3*2/3-1,B=M>2?0:-1,E=[S,B,0,S+2/3,B,0,S+2/3,B+1,0,S,B,0,S+2/3,B+1,0,S,B+1,0];C.set(E,g*A*M),x.set(f,m*A*M);const _=[M,M,M,M,M,M];v.set(_,p*A*M)}const y=new Se;y.setAttribute("position",new ge(C,g)),y.setAttribute("uv",new ge(x,m)),y.setAttribute("faceIndex",new ge(v,p)),t.push(y),s>Zr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function df(n,t,e){const i=new ai(n,t,e);return i.texture.mapping=Fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function wv(n,t,e){const i=new Float32Array(dr),s=new R(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Af(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function pf(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function bv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===lh||c===hh,h=c===yr||c===fo;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Th(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Th(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Bv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const A in f.attributes)t.remove(f.attributes[A]);for(const A in f.morphAttributes){const g=f.morphAttributes[A];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const A in f)t.update(f[A],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const A in d){const g=d[A];for(let m=0,p=g.length;m<p;m++)t.update(g[m],n.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,A=u.attributes.position;let g=0;if(d!==null){const C=d.array;g=d.version;for(let x=0,v=C.length;x<v;x+=3){const y=C[x+0],M=C[x+1],S=C[x+2];f.push(y,M,M,S,S,y)}}else if(A!==void 0){const C=A.array;g=A.version;for(let x=0,v=C.length/3-1;x<v;x+=3){const y=x+0,M=x+1,S=x+2;f.push(y,M,M,S,S,y)}}else return;const m=new(Vd(f)?Kd:Jd)(f,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Rv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,A){A!==0&&(n.drawElementsInstanced(i,d,r,f*o,A),e.update(d,i,A))}function h(f,d,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,A);let m=0;for(let p=0;p<A;p++)m+=d[p];e.update(m,i,1)}function u(f,d,A,g){if(A===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,A);let p=0;for(let C=0;C<A;C++)p+=d[C]*g[C];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Dv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pv(n,t,e){const i=new WeakMap,s=new me;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let _=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const A=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],C=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;A===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*M*4*u),B=new qd(S,y,M,u);B.type=Nn,B.needsUpdate=!0;const E=v*4;for(let T=0;T<u;T++){const z=p[T],G=C[T],J=x[T],Z=y*M*4*T;for(let Y=0;Y<z.count;Y++){const U=Y*E;A===!0&&(s.fromBufferAttribute(z,Y),S[Z+U+0]=s.x,S[Z+U+1]=s.y,S[Z+U+2]=s.z,S[Z+U+3]=0),g===!0&&(s.fromBufferAttribute(G,Y),S[Z+U+4]=s.x,S[Z+U+5]=s.y,S[Z+U+6]=s.z,S[Z+U+7]=0),m===!0&&(s.fromBufferAttribute(J,Y),S[Z+U+8]=s.x,S[Z+U+9]=s.y,S[Z+U+10]=s.z,S[Z+U+11]=J.itemSize===4?s.w:1)}}f={count:u,texture:B,size:new dt(y,M)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let A=0;for(let m=0;m<l.length;m++)A+=l[m];const g=a.morphTargetsRelative?1:1-A;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Lv(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Mc extends An{constructor(t,e,i,s,r,o,a,c,l,h=so){if(h!==so&&h!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===so&&(i=Mr),i===void 0&&h===po&&(i=Ao),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:oi,this.minFilter=c!==void 0?c:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eA=new An,mf=new Mc(1,1),nA=new qd,iA=new Yd,sA=new $d,gf=[],vf=[],xf=new Float32Array(16),Ef=new Float32Array(9),_f=new Float32Array(4);function Bo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qc(n,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Fv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function Nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function Qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;_f.set(i),n.uniformMatrix2fv(this.addr,!1,_f),mn(e,i)}}function Ov(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;Ef.set(i),n.uniformMatrix3fv(this.addr,!1,Ef),mn(e,i)}}function zv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),mn(e,i)}}function Gv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function Vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function Wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function qv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function Xv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function Kv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=Hd,r=mf):r=eA,e.setTexture2D(t||r,s)}function jv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||iA,s)}function Zv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||sA,s)}function $v(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nA,s)}function t1(n){switch(n){case 5126:return Uv;case 35664:return Fv;case 35665:return Nv;case 35666:return Qv;case 35674:return kv;case 35675:return Ov;case 35676:return zv;case 5124:case 35670:return Gv;case 35667:case 35671:return Hv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return qv;case 36294:return Yv;case 36295:return Xv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}function e1(n,t){n.uniform1fv(this.addr,t)}function n1(n,t){const e=Bo(t,this.size,2);n.uniform2fv(this.addr,e)}function i1(n,t){const e=Bo(t,this.size,3);n.uniform3fv(this.addr,e)}function s1(n,t){const e=Bo(t,this.size,4);n.uniform4fv(this.addr,e)}function r1(n,t){const e=Bo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o1(n,t){const e=Bo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a1(n,t){const e=Bo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c1(n,t){n.uniform1iv(this.addr,t)}function l1(n,t){n.uniform2iv(this.addr,t)}function h1(n,t){n.uniform3iv(this.addr,t)}function u1(n,t){n.uniform4iv(this.addr,t)}function f1(n,t){n.uniform1uiv(this.addr,t)}function d1(n,t){n.uniform2uiv(this.addr,t)}function A1(n,t){n.uniform3uiv(this.addr,t)}function p1(n,t){n.uniform4uiv(this.addr,t)}function m1(n,t,e){const i=this.cache,s=t.length,r=Qc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||eA,r[o])}function g1(n,t,e){const i=this.cache,s=t.length,r=Qc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||iA,r[o])}function v1(n,t,e){const i=this.cache,s=t.length,r=Qc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sA,r[o])}function x1(n,t,e){const i=this.cache,s=t.length,r=Qc(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nA,r[o])}function E1(n){switch(n){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return c1;case 35667:case 35671:return l1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return A1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return x1}}class _1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}}class y1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}}class M1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Il=/(\w+)(\])?(\[|\.)?/g;function yf(n,t){n.seq.push(t),n.map[t.id]=t}function C1(n,t,e){const i=n.name,s=i.length;for(Il.lastIndex=0;;){const r=Il.exec(i),o=Il.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yf(e,l===void 0?new _1(a,n,t):new y1(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new M1(a),yf(e,u)),e=u}}}class lc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);C1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Mf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const S1=37297;let I1=0;function w1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Cf=new ne;function b1(n){de._getMatrix(Cf,de.workingColorSpace,n);const t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Nc:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Sf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+w1(n.getShaderSource(t),o)}else return s}function B1(n,t){const e=b1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T1(n,t){let e;switch(t){case bd:e="Linear";break;case Bd:e="Reinhard";break;case Td:e="Cineon";break;case Rd:e="ACESFilmic";break;case Kh:e="AgX";break;case Dd:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ya=new R;function R1(){de.getLuminanceCoefficients(Ya);const n=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function P1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Yo(n){return n!==""}function If(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(U1,N1)}const F1=new Map;function N1(n,t){let e=re[t];if(e===void 0){const i=F1.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}const Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(Q1,k1)}function k1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function z1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case fo:t="ENVMAP_TYPE_CUBE";break;case Fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case fo:t="ENVMAP_MODE_REFRACTION";break}return t}function H1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wd:t="ENVMAP_BLENDING_MULTIPLY";break;case Up:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function V1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function W1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=O1(e),l=z1(e),h=G1(e),u=H1(e),f=V1(e),d=D1(e),A=P1(r),g=s.createProgram();let m,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zs?"#define TONE_MAPPING":"",e.toneMapping!==zs?re.tonemapping_pars_fragment:"",e.toneMapping!==zs?T1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),R1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Rh(o),o=If(o,e),o=wf(o,e),a=Rh(a),a=If(a,e),a=wf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=C+m+o,v=C+p+a,y=Mf(s,s.VERTEX_SHADER,x),M=Mf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,y),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(g).trim(),G=s.getShaderInfoLog(y).trim(),J=s.getShaderInfoLog(M).trim();let Z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,M);else{const U=Sf(s,y,"vertex"),D=Sf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+U+`
`+D)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(G===""||J==="")&&(Y=!1);Y&&(T.diagnostics={runnable:Z,programLog:z,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(y),s.deleteShader(M),B=new lc(s,g),E=L1(s,g)}let B;this.getUniforms=function(){return B===void 0&&S(this),B};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,S1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}let q1=0;class Y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new X1(t),e.set(t,i)),i}}class X1{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}}function J1(n,t,e,i,s,r,o){const a=new ru,c=new Y1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,_,T,z,G){const J=z.fog,Z=G.geometry,Y=E.isMeshStandardMaterial?z.environment:null,U=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),D=U&&U.mapping===Fc?U.image.height:null,V=A[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const K=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,$=K!==void 0?K.length:0;let ht=0;Z.morphAttributes.position!==void 0&&(ht=1),Z.morphAttributes.normal!==void 0&&(ht=2),Z.morphAttributes.color!==void 0&&(ht=3);let mt,w,F,O;if(V){const Ie=zi[V];mt=Ie.vertexShader,w=Ie.fragmentShader}else mt=E.vertexShader,w=E.fragmentShader,c.update(E),F=c.getVertexShaderID(E),O=c.getFragmentShaderID(E);const N=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),X=G.isInstancedMesh===!0,ot=G.isBatchedMesh===!0,st=!!E.map,tt=!!E.matcap,ft=!!U,Q=!!E.aoMap,Xt=!!E.lightMap,It=!!E.bumpMap,Rt=!!E.normalMap,Et=!!E.displacementMap,$t=!!E.emissiveMap,wt=!!E.metalnessMap,P=!!E.roughnessMap,I=E.anisotropy>0,j=E.clearcoat>0,ct=E.dispersion>0,ut=E.iridescence>0,at=E.sheen>0,Qt=E.transmission>0,xt=I&&!!E.anisotropyMap,bt=j&&!!E.clearcoatMap,Ae=j&&!!E.clearcoatNormalMap,At=j&&!!E.clearcoatRoughnessMap,Bt=ut&&!!E.iridescenceMap,Wt=ut&&!!E.iridescenceThicknessMap,Jt=at&&!!E.sheenColorMap,Tt=at&&!!E.sheenRoughnessMap,he=!!E.specularMap,ie=!!E.specularColorMap,Le=!!E.specularIntensityMap,H=Qt&&!!E.transmissionMap,vt=Qt&&!!E.thicknessMap,it=!!E.gradientMap,lt=!!E.alphaMap,Mt=E.alphaTest>0,_t=!!E.alphaHash,te=!!E.extensions;let Xe=zs;E.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Xe=n.toneMapping);const Bn={shaderID:V,shaderType:E.type,shaderName:E.name,vertexShader:mt,fragmentShader:w,defines:E.defines,customVertexShaderID:F,customFragmentShaderID:O,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ot,batchingColor:ot&&G._colorsTexture!==null,instancing:X,instancingColor:X&&G.instanceColor!==null,instancingMorph:X&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Sr,alphaToCoverage:!!E.alphaToCoverage,map:st,matcap:tt,envMap:ft,envMapMode:ft&&U.mapping,envMapCubeUVHeight:D,aoMap:Q,lightMap:Xt,bumpMap:It,normalMap:Rt,displacementMap:f&&Et,emissiveMap:$t,normalMapObjectSpace:Rt&&E.normalMapType===zp,normalMapTangentSpace:Rt&&E.normalMapType===Gd,metalnessMap:wt,roughnessMap:P,anisotropy:I,anisotropyMap:xt,clearcoat:j,clearcoatMap:bt,clearcoatNormalMap:Ae,clearcoatRoughnessMap:At,dispersion:ct,iridescence:ut,iridescenceMap:Bt,iridescenceThicknessMap:Wt,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:Tt,specularMap:he,specularColorMap:ie,specularIntensityMap:Le,transmission:Qt,transmissionMap:H,thicknessMap:vt,gradientMap:it,opaque:E.transparent===!1&&E.blending===io&&E.alphaToCoverage===!1,alphaMap:lt,alphaTest:Mt,alphaHash:_t,combine:E.combine,mapUv:st&&g(E.map.channel),aoMapUv:Q&&g(E.aoMap.channel),lightMapUv:Xt&&g(E.lightMap.channel),bumpMapUv:It&&g(E.bumpMap.channel),normalMapUv:Rt&&g(E.normalMap.channel),displacementMapUv:Et&&g(E.displacementMap.channel),emissiveMapUv:$t&&g(E.emissiveMap.channel),metalnessMapUv:wt&&g(E.metalnessMap.channel),roughnessMapUv:P&&g(E.roughnessMap.channel),anisotropyMapUv:xt&&g(E.anisotropyMap.channel),clearcoatMapUv:bt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&g(E.sheenRoughnessMap.channel),specularMapUv:he&&g(E.specularMap.channel),specularColorMapUv:ie&&g(E.specularColorMap.channel),specularIntensityMapUv:Le&&g(E.specularIntensityMap.channel),transmissionMapUv:H&&g(E.transmissionMap.channel),thicknessMapUv:vt&&g(E.thicknessMap.channel),alphaMapUv:lt&&g(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Rt||I),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(st||lt),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:k,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ht,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:st&&E.map.isVideoTexture===!0&&de.getTransfer(E.map.colorSpace)===we,decodeVideoTextureEmissive:$t&&E.emissiveMap.isVideoTexture===!0&&de.getTransfer(E.emissiveMap.colorSpace)===we,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Di,flipSided:E.side===Qn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:te&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&E.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bn.vertexUv1s=l.has(1),Bn.vertexUv2s=l.has(2),Bn.vertexUv3s=l.has(3),l.clear(),Bn}function p(E){const _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.customVertexShaderID),_.push(E.customFragmentShaderID)),E.defines!==void 0)for(const T in E.defines)_.push(T),_.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(C(_,E),x(_,E),_.push(n.outputColorSpace)),_.push(E.customProgramCacheKey),_.join()}function C(E,_){E.push(_.precision),E.push(_.outputColorSpace),E.push(_.envMapMode),E.push(_.envMapCubeUVHeight),E.push(_.mapUv),E.push(_.alphaMapUv),E.push(_.lightMapUv),E.push(_.aoMapUv),E.push(_.bumpMapUv),E.push(_.normalMapUv),E.push(_.displacementMapUv),E.push(_.emissiveMapUv),E.push(_.metalnessMapUv),E.push(_.roughnessMapUv),E.push(_.anisotropyMapUv),E.push(_.clearcoatMapUv),E.push(_.clearcoatNormalMapUv),E.push(_.clearcoatRoughnessMapUv),E.push(_.iridescenceMapUv),E.push(_.iridescenceThicknessMapUv),E.push(_.sheenColorMapUv),E.push(_.sheenRoughnessMapUv),E.push(_.specularMapUv),E.push(_.specularColorMapUv),E.push(_.specularIntensityMapUv),E.push(_.transmissionMapUv),E.push(_.thicknessMapUv),E.push(_.combine),E.push(_.fogExp2),E.push(_.sizeAttenuation),E.push(_.morphTargetsCount),E.push(_.morphAttributeCount),E.push(_.numDirLights),E.push(_.numPointLights),E.push(_.numSpotLights),E.push(_.numSpotLightMaps),E.push(_.numHemiLights),E.push(_.numRectAreaLights),E.push(_.numDirLightShadows),E.push(_.numPointLightShadows),E.push(_.numSpotLightShadows),E.push(_.numSpotLightShadowsWithMaps),E.push(_.numLightProbes),E.push(_.shadowMapType),E.push(_.toneMapping),E.push(_.numClippingPlanes),E.push(_.numClipIntersection),E.push(_.depthPacking)}function x(E,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const _=A[E.type];let T;if(_){const z=zi[_];T=Aa.clone(z.uniforms)}else T=E.uniforms;return T}function y(E,_){let T;for(let z=0,G=h.length;z<G;z++){const J=h[z];if(J.cacheKey===_){T=J,++T.usedTimes;break}}return T===void 0&&(T=new W1(n,_,E,r),h.push(T)),T}function M(E){if(--E.usedTimes===0){const _=h.indexOf(E);h[_]=h[h.length-1],h.pop(),E.destroy()}}function S(E){c.remove(E)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:B}}function K1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function j1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Tf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,A,g,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:A,renderOrder:u.renderOrder,z:g,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=A,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,f,d,A,g,m){const p=o(u,f,d,A,g,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,A,g,m){const p=o(u,f,d,A,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||j1),i.length>1&&i.sort(f||Tf),s.length>1&&s.sort(f||Tf)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Z1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Rf,n.set(i,[o])):s>=r.length?(o=new Rf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new St};break;case"SpotLight":e={position:new R,direction:new R,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function tx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ex=0;function nx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ix(n){const t=new $1,e=tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new R);const s=new R,r=new Ot,o=new Ot;function a(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,A=0,g=0,m=0,p=0,C=0,x=0,v=0,y=0,M=0,S=0;l.sort(nx);for(let E=0,_=l.length;E<_;E++){const T=l[E],z=T.color,G=T.intensity,J=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=z.r*G,u+=z.g*G,f+=z.b*G;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(T.sh.coefficients[Y],G);S++}else if(T.isDirectionalLight){const Y=t.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const U=T.shadow,D=e.get(T);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=T.shadow.matrix,C++}i.directional[d]=Y,d++}else if(T.isSpotLight){const Y=t.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(z).multiplyScalar(G),Y.distance=J,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,i.spot[g]=Y;const U=T.shadow;if(T.map&&(i.spotLightMap[y]=T.map,y++,U.updateMatrices(T),T.castShadow&&M++),i.spotLightMatrix[g]=U.matrix,T.castShadow){const D=e.get(T);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,i.spotShadow[g]=D,i.spotShadowMap[g]=Z,v++}g++}else if(T.isRectAreaLight){const Y=t.get(T);Y.color.copy(z).multiplyScalar(G),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=Y,m++}else if(T.isPointLight){const Y=t.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){const U=T.shadow,D=e.get(T);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,D.shadowCameraNear=U.camera.near,D.shadowCameraFar=U.camera.far,i.pointShadow[A]=D,i.pointShadowMap[A]=Z,i.pointShadowMatrix[A]=T.shadow.matrix,x++}i.point[A]=Y,A++}else if(T.isHemisphereLight){const Y=t.get(T);Y.skyColor.copy(T.color).multiplyScalar(G),Y.groundColor.copy(T.groundColor).multiplyScalar(G),i.hemi[p]=Y,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const B=i.hash;(B.directionalLength!==d||B.pointLength!==A||B.spotLength!==g||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==C||B.numPointShadows!==x||B.numSpotShadows!==v||B.numSpotMaps!==y||B.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=A,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,B.directionalLength=d,B.pointLength=A,B.spotLength=g,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=C,B.numPointShadows=x,B.numSpotShadows=v,B.numSpotMaps=y,B.numLightProbes=S,i.version=ex++)}function c(l,h){let u=0,f=0,d=0,A=0,g=0;const m=h.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){const x=l[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=i.rectArea[A];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),A++}else if(x.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=i.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function Df(n){const t=new ix(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Df(n),t.set(s,[a])):r>=o.length?(a=new Df(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class rx extends bo{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ox extends bo{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`;function lx(n,t,e){let i=new ou;const s=new dt,r=new dt,o=new me,a=new rx({depthPacking:Op}),c=new ox,l={},h=e.maxTextureSize,u={[Ws]:Qn,[Qn]:Ws,[Di]:Di},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:ax,fragmentShader:cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const A=new Se;A.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new We(A,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sd;let p=this.type;this.render=function(M,S,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const E=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ds),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const G=p!==ns&&this.type===ns,J=p===ns&&this.type!==ns;for(let Z=0,Y=M.length;Z<Y;Z++){const U=M[Z],D=U.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const V=D.getFrameExtents();if(s.multiply(V),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,D.mapSize.y=r.y)),D.map===null||G===!0||J===!0){const $=this.type!==ns?{minFilter:oi,magFilter:oi}:{};D.map!==null&&D.map.dispose(),D.map=new ai(s.x,s.y,$),D.map.texture.name=U.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const K=D.getViewportCount();for(let $=0;$<K;$++){const ht=D.getViewport($);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),z.viewport(o),D.updateMatrices(U,$),i=D.getFrustum(),v(S,B,D.camera,U,this.type)}D.isPointLightShadow!==!0&&this.type===ns&&C(D,B),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,_,T)};function C(M,S){const B=t.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ai(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,B,f,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,B,d,g,null)}function x(M,S,B,E){let _=null;const T=B.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)_=T;else if(_=B.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const z=_.uuid,G=S.uuid;let J=l[z];J===void 0&&(J={},l[z]=J);let Z=J[G];Z===void 0&&(Z=_.clone(),J[G]=Z,S.addEventListener("dispose",y)),_=Z}if(_.visible=S.visible,_.wireframe=S.wireframe,E===ns?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=n.properties.get(_);z.light=B}return _}function v(M,S,B,E,_){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===ns)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld);const G=t.update(M),J=M.material;if(Array.isArray(J)){const Z=G.groups;for(let Y=0,U=Z.length;Y<U;Y++){const D=Z[Y],V=J[D.materialIndex];if(V&&V.visible){const K=x(M,V,E,_);M.onBeforeShadow(n,M,S,B,G,K,D),n.renderBufferDirect(B,null,G,K,M,D),M.onAfterShadow(n,M,S,B,G,K,D)}}}else if(J.visible){const Z=x(M,J,E,_);M.onBeforeShadow(n,M,S,B,G,Z,null),n.renderBufferDirect(B,null,G,Z,M,null),M.onAfterShadow(n,M,S,B,G,Z,null)}}const z=M.children;for(let G=0,J=z.length;G<J;G++)v(z[G],S,B,E,_)}function y(M){M.target.removeEventListener("dispose",y);for(const B in l){const E=l[B],_=M.target.uuid;_ in E&&(E[_].dispose(),delete E[_])}}}const hx={[nh]:ih,[sh]:ah,[rh]:ch,[uo]:oh,[ih]:nh,[ah]:sh,[ch]:rh,[oh]:uo};function ux(n,t){function e(){let H=!1;const vt=new me;let it=null;const lt=new me(0,0,0,0);return{setMask:function(Mt){it!==Mt&&!H&&(n.colorMask(Mt,Mt,Mt,Mt),it=Mt)},setLocked:function(Mt){H=Mt},setClear:function(Mt,_t,te,Xe,Bn){Bn===!0&&(Mt*=Xe,_t*=Xe,te*=Xe),vt.set(Mt,_t,te,Xe),lt.equals(vt)===!1&&(n.clearColor(Mt,_t,te,Xe),lt.copy(vt))},reset:function(){H=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let H=!1,vt=!1,it=null,lt=null,Mt=null;return{setReversed:function(_t){if(vt!==_t){const te=t.get("EXT_clip_control");vt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Xe=Mt;Mt=null,this.setClear(Xe)}vt=_t},getReversed:function(){return vt},setTest:function(_t){_t?N(n.DEPTH_TEST):k(n.DEPTH_TEST)},setMask:function(_t){it!==_t&&!H&&(n.depthMask(_t),it=_t)},setFunc:function(_t){if(vt&&(_t=hx[_t]),lt!==_t){switch(_t){case nh:n.depthFunc(n.NEVER);break;case ih:n.depthFunc(n.ALWAYS);break;case sh:n.depthFunc(n.LESS);break;case uo:n.depthFunc(n.LEQUAL);break;case rh:n.depthFunc(n.EQUAL);break;case oh:n.depthFunc(n.GEQUAL);break;case ah:n.depthFunc(n.GREATER);break;case ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=_t}},setLocked:function(_t){H=_t},setClear:function(_t){Mt!==_t&&(vt&&(_t=1-_t),n.clearDepth(_t),Mt=_t)},reset:function(){H=!1,it=null,lt=null,Mt=null,vt=!1}}}function s(){let H=!1,vt=null,it=null,lt=null,Mt=null,_t=null,te=null,Xe=null,Bn=null;return{setTest:function(Ie){H||(Ie?N(n.STENCIL_TEST):k(n.STENCIL_TEST))},setMask:function(Ie){vt!==Ie&&!H&&(n.stencilMask(Ie),vt=Ie)},setFunc:function(Ie,Ci,Yi){(it!==Ie||lt!==Ci||Mt!==Yi)&&(n.stencilFunc(Ie,Ci,Yi),it=Ie,lt=Ci,Mt=Yi)},setOp:function(Ie,Ci,Yi){(_t!==Ie||te!==Ci||Xe!==Yi)&&(n.stencilOp(Ie,Ci,Yi),_t=Ie,te=Ci,Xe=Yi)},setLocked:function(Ie){H=Ie},setClear:function(Ie){Bn!==Ie&&(n.clearStencil(Ie),Bn=Ie)},reset:function(){H=!1,vt=null,it=null,lt=null,Mt=null,_t=null,te=null,Xe=null,Bn=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],A=null,g=!1,m=null,p=null,C=null,x=null,v=null,y=null,M=null,S=new St(0,0,0),B=0,E=!1,_=null,T=null,z=null,G=null,J=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,U=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(D)[1]),Y=U>=1):D.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Y=U>=2);let V=null,K={};const $=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),mt=new me().fromArray($),w=new me().fromArray(ht);function F(H,vt,it,lt){const Mt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(H,_t),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<it;te++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(vt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return _t}const O={};O[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(uo),It(!1),Rt(Uu),N(n.CULL_FACE),Q(ds);function N(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function k(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function X(H,vt){return u[H]!==vt?(n.bindFramebuffer(H,vt),u[H]=vt,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function ot(H,vt){let it=d,lt=!1;if(H){it=f.get(vt),it===void 0&&(it=[],f.set(vt,it));const Mt=H.textures;if(it.length!==Mt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,te=Mt.length;_t<te;_t++)it[_t]=n.COLOR_ATTACHMENT0+_t;it.length=Mt.length,lt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,lt=!0);lt&&n.drawBuffers(it)}function st(H){return A!==H?(n.useProgram(H),A=H,!0):!1}const tt={[fr]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[xp]:n.FUNC_REVERSE_SUBTRACT};tt[Ep]=n.MIN,tt[_p]=n.MAX;const ft={[yp]:n.ZERO,[Mp]:n.ONE,[Cp]:n.SRC_COLOR,[th]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[Ip]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[eh]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[wp]:n.ONE_MINUS_DST_ALPHA,[Rp]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Pp]:n.CONSTANT_ALPHA,[Lp]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(H,vt,it,lt,Mt,_t,te,Xe,Bn,Ie){if(H===ds){g===!0&&(k(n.BLEND),g=!1);return}if(g===!1&&(N(n.BLEND),g=!0),H!==gp){if(H!==m||Ie!==E){if((p!==fr||v!==fr)&&(n.blendEquation(n.FUNC_ADD),p=fr,v=fr),Ie)switch(H){case io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _r:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _r:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}C=null,x=null,y=null,M=null,S.set(0,0,0),B=0,m=H,E=Ie}return}Mt=Mt||vt,_t=_t||it,te=te||lt,(vt!==p||Mt!==v)&&(n.blendEquationSeparate(tt[vt],tt[Mt]),p=vt,v=Mt),(it!==C||lt!==x||_t!==y||te!==M)&&(n.blendFuncSeparate(ft[it],ft[lt],ft[_t],ft[te]),C=it,x=lt,y=_t,M=te),(Xe.equals(S)===!1||Bn!==B)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Bn),S.copy(Xe),B=Bn),m=H,E=!1}function Xt(H,vt){H.side===Di?k(n.CULL_FACE):N(n.CULL_FACE);let it=H.side===Qn;vt&&(it=!it),It(it),H.blending===io&&H.transparent===!1?Q(ds):Q(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const lt=H.stencilWrite;a.setTest(lt),lt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),$t(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):k(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function Rt(H){H!==pp?(N(n.CULL_FACE),H!==T&&(H===Uu?n.cullFace(n.BACK):H===mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):k(n.CULL_FACE),T=H}function Et(H){H!==z&&(Y&&n.lineWidth(H),z=H)}function $t(H,vt,it){H?(N(n.POLYGON_OFFSET_FILL),(G!==vt||J!==it)&&(n.polygonOffset(vt,it),G=vt,J=it)):k(n.POLYGON_OFFSET_FILL)}function wt(H){H?N(n.SCISSOR_TEST):k(n.SCISSOR_TEST)}function P(H){H===void 0&&(H=n.TEXTURE0+Z-1),V!==H&&(n.activeTexture(H),V=H)}function I(H,vt,it){it===void 0&&(V===null?it=n.TEXTURE0+Z-1:it=V);let lt=K[it];lt===void 0&&(lt={type:void 0,texture:void 0},K[it]=lt),(lt.type!==H||lt.texture!==vt)&&(V!==it&&(n.activeTexture(it),V=it),n.bindTexture(H,vt||O[H]),lt.type=H,lt.texture=vt)}function j(){const H=K[V];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Jt(H){mt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),mt.copy(H))}function Tt(H){w.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),w.copy(H))}function he(H,vt){let it=l.get(vt);it===void 0&&(it=new WeakMap,l.set(vt,it));let lt=it.get(H);lt===void 0&&(lt=n.getUniformBlockIndex(vt,H.name),it.set(H,lt))}function ie(H,vt){const lt=l.get(vt).get(H);c.get(vt)!==lt&&(n.uniformBlockBinding(vt,lt,H.__bindingPointIndex),c.set(vt,lt))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,K={},u={},f=new WeakMap,d=[],A=null,g=!1,m=null,p=null,C=null,x=null,v=null,y=null,M=null,S=new St(0,0,0),B=0,E=!1,_=null,T=null,z=null,G=null,J=null,mt.set(0,0,n.canvas.width,n.canvas.height),w.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:k,bindFramebuffer:X,drawBuffers:ot,useProgram:st,setBlending:Q,setMaterial:Xt,setFlipSided:It,setCullFace:Rt,setLineWidth:Et,setPolygonOffset:$t,setScissorTest:wt,activeTexture:P,bindTexture:I,unbindTexture:j,compressedTexImage2D:ct,compressedTexImage3D:ut,texImage2D:Bt,texImage3D:Wt,updateUBOMapping:he,uniformBlockBinding:ie,texStorage2D:Ae,texStorage3D:At,texSubImage2D:at,texSubImage3D:Qt,compressedTexSubImage2D:xt,compressedTexSubImage3D:bt,scissor:Jt,viewport:Tt,reset:Le}}function Pf(n,t,e,i){const s=fx(i);switch(e){case Nd:return n*t;case kd:return n*t;case Od:return n*t*2;case ls:return n*t/s.components*s.byteLength;case tu:return n*t/s.components*s.byteLength;case pr:return n*t*2/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case Qd:return n*t*3/s.components*s.byteLength;case dn:return n*t*4/s.components*s.byteLength;case nu:return n*t*4/s.components*s.byteLength;case ac:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cc:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:case dh:return Math.max(n,16)*Math.max(t,8)/4;case mc:case gc:return Math.max(n,8)*Math.max(t,8)/2;case vc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ta:case Ih:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zd:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bh:case Bh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fx(n){switch(n){case xn:case Ld:return{byteLength:1,components:1};case ha:case Ud:case fn:return{byteLength:2,components:1};case Zh:case $h:return{byteLength:2,components:4};case Mr:case jh:case Nn:return{byteLength:4,components:1};case Fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function dx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(P,I){return d?new OffscreenCanvas(P,I):da("canvas")}function g(P,I,j){let ct=1;const ut=wt(P);if((ut.width>j||ut.height>j)&&(ct=j/Math.max(ut.width,ut.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const at=Math.floor(ct*ut.width),Qt=Math.floor(ct*ut.height);u===void 0&&(u=A(at,Qt));const xt=I?A(at,Qt):u;return xt.width=at,xt.height=Qt,xt.getContext("2d").drawImage(P,0,0,at,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+Qt+")."),xt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,I,j,ct,ut=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=I;if(I===n.RED&&(j===n.FLOAT&&(at=n.R32F),j===n.HALF_FLOAT&&(at=n.R16F),j===n.UNSIGNED_BYTE&&(at=n.R8)),I===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(at=n.R8UI),j===n.UNSIGNED_SHORT&&(at=n.R16UI),j===n.UNSIGNED_INT&&(at=n.R32UI),j===n.BYTE&&(at=n.R8I),j===n.SHORT&&(at=n.R16I),j===n.INT&&(at=n.R32I)),I===n.RG&&(j===n.FLOAT&&(at=n.RG32F),j===n.HALF_FLOAT&&(at=n.RG16F),j===n.UNSIGNED_BYTE&&(at=n.RG8)),I===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(at=n.RG8UI),j===n.UNSIGNED_SHORT&&(at=n.RG16UI),j===n.UNSIGNED_INT&&(at=n.RG32UI),j===n.BYTE&&(at=n.RG8I),j===n.SHORT&&(at=n.RG16I),j===n.INT&&(at=n.RG32I)),I===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(at=n.RGB8UI),j===n.UNSIGNED_SHORT&&(at=n.RGB16UI),j===n.UNSIGNED_INT&&(at=n.RGB32UI),j===n.BYTE&&(at=n.RGB8I),j===n.SHORT&&(at=n.RGB16I),j===n.INT&&(at=n.RGB32I)),I===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),j===n.UNSIGNED_INT&&(at=n.RGBA32UI),j===n.BYTE&&(at=n.RGBA8I),j===n.SHORT&&(at=n.RGBA16I),j===n.INT&&(at=n.RGBA32I)),I===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),I===n.RGBA){const Qt=ut?Nc:de.getTransfer(ct);j===n.FLOAT&&(at=n.RGBA32F),j===n.HALF_FLOAT&&(at=n.RGBA16F),j===n.UNSIGNED_BYTE&&(at=Qt===we?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(P,I){let j;return P?I===null||I===Mr||I===Ao?j=n.DEPTH24_STENCIL8:I===Nn?j=n.DEPTH32F_STENCIL8:I===ha&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Mr||I===Ao?j=n.DEPTH_COMPONENT24:I===Nn?j=n.DEPTH_COMPONENT32F:I===ha&&(j=n.DEPTH_COMPONENT16),j}function y(P,I){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==oi&&P.minFilter!==Fn?Math.log2(Math.max(I.width,I.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?I.mipmaps.length:1}function M(P){const I=P.target;I.removeEventListener("dispose",M),B(I),I.isVideoTexture&&h.delete(I)}function S(P){const I=P.target;I.removeEventListener("dispose",S),_(I)}function B(P){const I=i.get(P);if(I.__webglInit===void 0)return;const j=P.source,ct=f.get(j);if(ct){const ut=ct[I.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&E(P),Object.keys(ct).length===0&&f.delete(j)}i.remove(P)}function E(P){const I=i.get(P);n.deleteTexture(I.__webglTexture);const j=P.source,ct=f.get(j);delete ct[I.__cacheKey],o.memory.textures--}function _(P){const I=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(I.__webglFramebuffer[ct]))for(let ut=0;ut<I.__webglFramebuffer[ct].length;ut++)n.deleteFramebuffer(I.__webglFramebuffer[ct][ut]);else n.deleteFramebuffer(I.__webglFramebuffer[ct]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ct])}else{if(Array.isArray(I.__webglFramebuffer))for(let ct=0;ct<I.__webglFramebuffer.length;ct++)n.deleteFramebuffer(I.__webglFramebuffer[ct]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ct=0;ct<I.__webglColorRenderbuffer.length;ct++)I.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ct]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const j=P.textures;for(let ct=0,ut=j.length;ct<ut;ct++){const at=i.get(j[ct]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(j[ct])}i.remove(P)}let T=0;function z(){T=0}function G(){const P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function J(P){const I=[];return I.push(P.wrapS),I.push(P.wrapT),I.push(P.wrapR||0),I.push(P.magFilter),I.push(P.minFilter),I.push(P.anisotropy),I.push(P.internalFormat),I.push(P.format),I.push(P.type),I.push(P.generateMipmaps),I.push(P.premultiplyAlpha),I.push(P.flipY),I.push(P.unpackAlignment),I.push(P.colorSpace),I.join()}function Z(P,I){const j=i.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){const ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(j,P,I);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+I)}function Y(P,I){const j=i.get(P);if(P.version>0&&j.__version!==P.version){w(j,P,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+I)}function U(P,I){const j=i.get(P);if(P.version>0&&j.__version!==P.version){w(j,P,I);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+I)}function D(P,I){const j=i.get(P);if(P.version>0&&j.__version!==P.version){F(j,P,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+I)}const V={[la]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[uh]:n.MIRRORED_REPEAT},K={[oi]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},$={[Gp]:n.NEVER,[Xp]:n.ALWAYS,[Hp]:n.LESS,[Hd]:n.LEQUAL,[Vp]:n.EQUAL,[Yp]:n.GEQUAL,[Wp]:n.GREATER,[qp]:n.NOTEQUAL};function ht(P,I){if(I.type===Nn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Fn||I.magFilter===tl||I.magFilter===wa||I.magFilter===cs||I.minFilter===Fn||I.minFilter===tl||I.minFilter===wa||I.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,V[I.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,V[I.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,V[I.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,K[I.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,K[I.minFilter]),I.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===oi||I.minFilter!==wa&&I.minFilter!==cs||I.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function mt(P,I){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,I.addEventListener("dispose",M));const ct=I.source;let ut=f.get(ct);ut===void 0&&(ut={},f.set(ct,ut));const at=J(I);if(at!==P.__cacheKey){ut[at]===void 0&&(ut[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ut[at].usedTimes++;const Qt=ut[P.__cacheKey];Qt!==void 0&&(ut[P.__cacheKey].usedTimes--,Qt.usedTimes===0&&E(I)),P.__cacheKey=at,P.__webglTexture=ut[at].texture}return j}function w(P,I,j){let ct=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ct=n.TEXTURE_3D);const ut=mt(P,I),at=I.source;e.bindTexture(ct,P.__webglTexture,n.TEXTURE0+j);const Qt=i.get(at);if(at.version!==Qt.__version||ut===!0){e.activeTexture(n.TEXTURE0+j);const xt=de.getPrimaries(de.workingColorSpace),bt=I.colorSpace===si?null:de.getPrimaries(I.colorSpace),Ae=I.colorSpace===si||xt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let At=g(I.image,!1,s.maxTextureSize);At=$t(I,At);const Bt=r.convert(I.format,I.colorSpace),Wt=r.convert(I.type);let Jt=x(I.internalFormat,Bt,Wt,I.colorSpace,I.isVideoTexture);ht(ct,I);let Tt;const he=I.mipmaps,ie=I.isVideoTexture!==!0,Le=Qt.__version===void 0||ut===!0,H=at.dataReady,vt=y(I,At);if(I.isDepthTexture)Jt=v(I.format===po,I.type),Le&&(ie?e.texStorage2D(n.TEXTURE_2D,1,Jt,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,Jt,At.width,At.height,0,Bt,Wt,null));else if(I.isDataTexture)if(he.length>0){ie&&Le&&e.texStorage2D(n.TEXTURE_2D,vt,Jt,he[0].width,he[0].height);for(let it=0,lt=he.length;it<lt;it++)Tt=he[it],ie?H&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Tt.width,Tt.height,Bt,Wt,Tt.data):e.texImage2D(n.TEXTURE_2D,it,Jt,Tt.width,Tt.height,0,Bt,Wt,Tt.data);I.generateMipmaps=!1}else ie?(Le&&e.texStorage2D(n.TEXTURE_2D,vt,Jt,At.width,At.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At.width,At.height,Bt,Wt,At.data)):e.texImage2D(n.TEXTURE_2D,0,Jt,At.width,At.height,0,Bt,Wt,At.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){ie&&Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Jt,he[0].width,he[0].height,At.depth);for(let it=0,lt=he.length;it<lt;it++)if(Tt=he[it],I.format!==dn)if(Bt!==null)if(ie){if(H)if(I.layerUpdates.size>0){const Mt=Pf(Tt.width,Tt.height,I.format,I.type);for(const _t of I.layerUpdates){const te=Tt.data.subarray(_t*Mt/Tt.data.BYTES_PER_ELEMENT,(_t+1)*Mt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,_t,Tt.width,Tt.height,1,Bt,te)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Tt.width,Tt.height,At.depth,Bt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Jt,Tt.width,Tt.height,At.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Tt.width,Tt.height,At.depth,Bt,Wt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Jt,Tt.width,Tt.height,At.depth,0,Bt,Wt,Tt.data)}else{ie&&Le&&e.texStorage2D(n.TEXTURE_2D,vt,Jt,he[0].width,he[0].height);for(let it=0,lt=he.length;it<lt;it++)Tt=he[it],I.format!==dn?Bt!==null?ie?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Tt.width,Tt.height,Bt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Jt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?H&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Tt.width,Tt.height,Bt,Wt,Tt.data):e.texImage2D(n.TEXTURE_2D,it,Jt,Tt.width,Tt.height,0,Bt,Wt,Tt.data)}else if(I.isDataArrayTexture)if(ie){if(Le&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Jt,At.width,At.height,At.depth),H)if(I.layerUpdates.size>0){const it=Pf(At.width,At.height,I.format,I.type);for(const lt of I.layerUpdates){const Mt=At.data.subarray(lt*it/At.data.BYTES_PER_ELEMENT,(lt+1)*it/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,At.width,At.height,1,Bt,Wt,Mt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Bt,Wt,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,At.width,At.height,At.depth,0,Bt,Wt,At.data);else if(I.isData3DTexture)ie?(Le&&e.texStorage3D(n.TEXTURE_3D,vt,Jt,At.width,At.height,At.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Bt,Wt,At.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,At.width,At.height,At.depth,0,Bt,Wt,At.data);else if(I.isFramebufferTexture){if(Le)if(ie)e.texStorage2D(n.TEXTURE_2D,vt,Jt,At.width,At.height);else{let it=At.width,lt=At.height;for(let Mt=0;Mt<vt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Jt,it,lt,0,Bt,Wt,null),it>>=1,lt>>=1}}else if(he.length>0){if(ie&&Le){const it=wt(he[0]);e.texStorage2D(n.TEXTURE_2D,vt,Jt,it.width,it.height)}for(let it=0,lt=he.length;it<lt;it++)Tt=he[it],ie?H&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Bt,Wt,Tt):e.texImage2D(n.TEXTURE_2D,it,Jt,Bt,Wt,Tt);I.generateMipmaps=!1}else if(ie){if(Le){const it=wt(At);e.texStorage2D(n.TEXTURE_2D,vt,Jt,it.width,it.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,Wt,At)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Bt,Wt,At);m(I)&&p(ct),Qt.__version=at.version,I.onUpdate&&I.onUpdate(I)}P.__version=I.version}function F(P,I,j){if(I.image.length!==6)return;const ct=mt(P,I),ut=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+j);const at=i.get(ut);if(ut.version!==at.__version||ct===!0){e.activeTexture(n.TEXTURE0+j);const Qt=de.getPrimaries(de.workingColorSpace),xt=I.colorSpace===si?null:de.getPrimaries(I.colorSpace),bt=I.colorSpace===si||Qt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Ae=I.isCompressedTexture||I.image[0].isCompressedTexture,At=I.image[0]&&I.image[0].isDataTexture,Bt=[];for(let lt=0;lt<6;lt++)!Ae&&!At?Bt[lt]=g(I.image[lt],!0,s.maxCubemapSize):Bt[lt]=At?I.image[lt].image:I.image[lt],Bt[lt]=$t(I,Bt[lt]);const Wt=Bt[0],Jt=r.convert(I.format,I.colorSpace),Tt=r.convert(I.type),he=x(I.internalFormat,Jt,Tt,I.colorSpace),ie=I.isVideoTexture!==!0,Le=at.__version===void 0||ct===!0,H=ut.dataReady;let vt=y(I,Wt);ht(n.TEXTURE_CUBE_MAP,I);let it;if(Ae){ie&&Le&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,he,Wt.width,Wt.height);for(let lt=0;lt<6;lt++){it=Bt[lt].mipmaps;for(let Mt=0;Mt<it.length;Mt++){const _t=it[Mt];I.format!==dn?Jt!==null?ie?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt,0,0,_t.width,_t.height,Jt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt,he,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt,0,0,_t.width,_t.height,Jt,Tt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt,he,_t.width,_t.height,0,Jt,Tt,_t.data)}}}else{if(it=I.mipmaps,ie&&Le){it.length>0&&vt++;const lt=wt(Bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,he,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(At){ie?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Bt[lt].width,Bt[lt].height,Jt,Tt,Bt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,he,Bt[lt].width,Bt[lt].height,0,Jt,Tt,Bt[lt].data);for(let Mt=0;Mt<it.length;Mt++){const te=it[Mt].image[lt].image;ie?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt+1,0,0,te.width,te.height,Jt,Tt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt+1,he,te.width,te.height,0,Jt,Tt,te.data)}}else{ie?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Jt,Tt,Bt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,he,Jt,Tt,Bt[lt]);for(let Mt=0;Mt<it.length;Mt++){const _t=it[Mt];ie?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt+1,0,0,Jt,Tt,_t.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Mt+1,he,Jt,Tt,_t.image[lt])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),at.__version=ut.version,I.onUpdate&&I.onUpdate(I)}P.__version=I.version}function O(P,I,j,ct,ut,at){const Qt=r.convert(j.format,j.colorSpace),xt=r.convert(j.type),bt=x(j.internalFormat,Qt,xt,j.colorSpace),Ae=i.get(I),At=i.get(j);if(At.__renderTarget=I,!Ae.__hasExternalTextures){const Bt=Math.max(1,I.width>>at),Wt=Math.max(1,I.height>>at);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,bt,Bt,Wt,I.depth,0,Qt,xt,null):e.texImage2D(ut,at,bt,Bt,Wt,0,Qt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Rt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,ut,At.__webglTexture,0,It(I)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,ut,At.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function N(P,I,j){if(n.bindRenderbuffer(n.RENDERBUFFER,P),I.depthBuffer){const ct=I.depthTexture,ut=ct&&ct.isDepthTexture?ct.type:null,at=v(I.stencilBuffer,ut),Qt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=It(I);Rt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,at,I.width,I.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,at,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,at,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Qt,n.RENDERBUFFER,P)}else{const ct=I.textures;for(let ut=0;ut<ct.length;ut++){const at=ct[ut],Qt=r.convert(at.format,at.colorSpace),xt=r.convert(at.type),bt=x(at.internalFormat,Qt,xt,at.colorSpace),Ae=It(I);j&&Rt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,bt,I.width,I.height):Rt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,bt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,bt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function k(P,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=i.get(I.depthTexture);ct.__renderTarget=I,(!ct.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),Z(I.depthTexture,0);const ut=ct.__webglTexture,at=It(I);if(I.depthTexture.format===so)Rt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(I.depthTexture.format===po)Rt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function X(P){const I=i.get(P),j=P.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==P.depthTexture){const ct=P.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ct){const ut=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ct.removeEventListener("dispose",ut)};ct.addEventListener("dispose",ut),I.__depthDisposeCallback=ut}I.__boundDepthTexture=ct}if(P.depthTexture&&!I.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");k(I.__webglFramebuffer,P)}else if(j){I.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ct]),I.__webglDepthbuffer[ct]===void 0)I.__webglDepthbuffer[ct]=n.createRenderbuffer(),N(I.__webglDepthbuffer[ct],P,!1);else{const ut=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=I.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,at)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),N(I.__webglDepthbuffer,P,!1);else{const ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(P,I,j){const ct=i.get(P);I!==void 0&&O(ct.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&X(P)}function st(P){const I=P.texture,j=i.get(P),ct=i.get(I);P.addEventListener("dispose",S);const ut=P.textures,at=P.isWebGLCubeRenderTarget===!0,Qt=ut.length>1;if(Qt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=I.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer[xt]=[];for(let bt=0;bt<I.mipmaps.length;bt++)j.__webglFramebuffer[xt][bt]=n.createFramebuffer()}else j.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer=[];for(let xt=0;xt<I.mipmaps.length;xt++)j.__webglFramebuffer[xt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Qt)for(let xt=0,bt=ut.length;xt<bt;xt++){const Ae=i.get(ut[xt]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Rt(P)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let xt=0;xt<ut.length;xt++){const bt=ut[xt];j.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[xt]);const Ae=r.convert(bt.format,bt.colorSpace),At=r.convert(bt.type),Bt=x(bt.internalFormat,Ae,At,bt.colorSpace,P.isXRRenderTarget===!0),Wt=It(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Bt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,j.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),N(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),ht(n.TEXTURE_CUBE_MAP,I);for(let xt=0;xt<6;xt++)if(I.mipmaps&&I.mipmaps.length>0)for(let bt=0;bt<I.mipmaps.length;bt++)O(j.__webglFramebuffer[xt][bt],P,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,bt);else O(j.__webglFramebuffer[xt],P,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(I)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let xt=0,bt=ut.length;xt<bt;xt++){const Ae=ut[xt],At=i.get(Ae);e.bindTexture(n.TEXTURE_2D,At.__webglTexture),ht(n.TEXTURE_2D,Ae),O(j.__webglFramebuffer,P,Ae,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),m(Ae)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ct.__webglTexture),ht(xt,I),I.mipmaps&&I.mipmaps.length>0)for(let bt=0;bt<I.mipmaps.length;bt++)O(j.__webglFramebuffer[bt],P,I,n.COLOR_ATTACHMENT0,xt,bt);else O(j.__webglFramebuffer,P,I,n.COLOR_ATTACHMENT0,xt,0);m(I)&&p(xt),e.unbindTexture()}P.depthBuffer&&X(P)}function tt(P){const I=P.textures;for(let j=0,ct=I.length;j<ct;j++){const ut=I[j];if(m(ut)){const at=C(P),Qt=i.get(ut).__webglTexture;e.bindTexture(at,Qt),p(at),e.unbindTexture()}}}const ft=[],Q=[];function Xt(P){if(P.samples>0){if(Rt(P)===!1){const I=P.textures,j=P.width,ct=P.height;let ut=n.COLOR_BUFFER_BIT;const at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Qt=i.get(P),xt=I.length>1;if(xt)for(let bt=0;bt<I.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let bt=0;bt<I.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Qt.__webglColorRenderbuffer[bt]);const Ae=i.get(I[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,j,ct,0,0,j,ct,ut,n.NEAREST),c===!0&&(ft.length=0,Q.length=0,ft.push(n.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(at),Q.push(at),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let bt=0;bt<I.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Qt.__webglColorRenderbuffer[bt]);const Ae=i.get(I[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Ae,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const I=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function It(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){const I=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Et(P){const I=o.render.frame;h.get(P)!==I&&(h.set(P,I),P.update())}function $t(P,I){const j=P.colorSpace,ct=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Sr&&j!==si&&(de.getTransfer(j)===we?(ct!==dn||ut!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),I}function wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=U,this.setTextureCube=D,this.rebindTextures=ot,this.setupRenderTarget=st,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=O,this.useMultisampledRTT=Rt}function Ax(n,t){function e(i,s=si){let r;const o=de.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Zh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$h)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ld)return n.BYTE;if(i===Ud)return n.SHORT;if(i===ha)return n.UNSIGNED_SHORT;if(i===jh)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===Nd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===dn)return n.RGBA;if(i===kd)return n.LUMINANCE;if(i===Od)return n.LUMINANCE_ALPHA;if(i===so)return n.DEPTH_COMPONENT;if(i===po)return n.DEPTH_STENCIL;if(i===ls)return n.RED;if(i===tu)return n.RED_INTEGER;if(i===pr)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===ac||i===Zo||i===cc||i===$o)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===fh||i===gc||i===dh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vc||i===xc||i===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vc||i===xc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ua||i===Ah||i===ph||i===mh||i===fa||i===gh||i===vh||i===xh||i===Eh||i===_h||i===yh||i===Mh||i===Ch||i===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ua)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ta||i===Ih||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ta)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===wh||i===bh||i===Bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class px extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Gi extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mx={type:"move"};class wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,A=.005;l.inputState.pinching&&f>d+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new An,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new tn({vertexShader:gx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new xa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends Io{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,A=null;const g=new xx,m=e.getContextAttributes();let p=null,C=null;const x=[],v=[],y=new dt;let M=null;const S=new ei;S.viewport=new me;const B=new ei;B.viewport=new me;const E=[S,B],_=new px;let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let F=x[w];return F===void 0&&(F=new wl,x[w]=F),F.getTargetRaySpace()},this.getControllerGrip=function(w){let F=x[w];return F===void 0&&(F=new wl,x[w]=F),F.getGripSpace()},this.getHand=function(w){let F=x[w];return F===void 0&&(F=new wl,x[w]=F),F.getHandSpace()};function G(w){const F=v.indexOf(w.inputSource);if(F===-1)return;const O=x[F];O!==void 0&&(O.update(w.inputSource,w.frame,l||o),O.dispatchEvent({type:w.type,data:w.inputSource}))}function J(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",Z);for(let w=0;w<x.length;w++){const F=v[w];F!==null&&(v[w]=null,x[w].disconnect(F))}T=null,z=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,C=null,mt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(w){l=w},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",J),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0){const F={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new ai(d.framebufferWidth,d.framebufferHeight,{format:dn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let F=null,O=null,N=null;m.depth&&(N=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=m.stencil?po:so,O=m.stencil?Ao:Mr);const k={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(k),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new ai(f.textureWidth,f.textureHeight,{format:dn,type:xn,depthTexture:new Mc(f.textureWidth,f.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(w){for(let F=0;F<w.removed.length;F++){const O=w.removed[F],N=v.indexOf(O);N>=0&&(v[N]=null,x[N].disconnect(O))}for(let F=0;F<w.added.length;F++){const O=w.added[F];let N=v.indexOf(O);if(N===-1){for(let X=0;X<x.length;X++)if(X>=v.length){v.push(O),N=X;break}else if(v[X]===null){v[X]=O,N=X;break}if(N===-1)break}const k=x[N];k&&k.connect(O)}}const Y=new R,U=new R;function D(w,F,O){Y.setFromMatrixPosition(F.matrixWorld),U.setFromMatrixPosition(O.matrixWorld);const N=Y.distanceTo(U),k=F.projectionMatrix.elements,X=O.projectionMatrix.elements,ot=k[14]/(k[10]-1),st=k[14]/(k[10]+1),tt=(k[9]+1)/k[5],ft=(k[9]-1)/k[5],Q=(k[8]-1)/k[0],Xt=(X[8]+1)/X[0],It=ot*Q,Rt=ot*Xt,Et=N/(-Q+Xt),$t=Et*-Q;if(F.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX($t),w.translateZ(Et),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),k[10]===-1)w.projectionMatrix.copy(F.projectionMatrix),w.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const wt=ot+Et,P=st+Et,I=It-$t,j=Rt+(N-$t),ct=tt*st/P*wt,ut=ft*st/P*wt;w.projectionMatrix.makePerspective(I,j,ct,ut,wt,P),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function V(w,F){F===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(F.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let F=w.near,O=w.far;g.texture!==null&&(g.depthNear>0&&(F=g.depthNear),g.depthFar>0&&(O=g.depthFar)),_.near=B.near=S.near=F,_.far=B.far=S.far=O,(T!==_.near||z!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,z=_.far),S.layers.mask=w.layers.mask|2,B.layers.mask=w.layers.mask|4,_.layers.mask=S.layers.mask|B.layers.mask;const N=w.parent,k=_.cameras;V(_,N);for(let X=0;X<k.length;X++)V(k[X],N);k.length===2?D(_,S,B):_.projectionMatrix.copy(S.projectionMatrix),K(w,_,N)};function K(w,F,O){O===null?w.matrix.copy(F.matrixWorld):(w.matrix.copy(O.matrixWorld),w.matrix.invert(),w.matrix.multiply(F.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(F.projectionMatrix),w.projectionMatrixInverse.copy(F.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=mo*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(w){c=w,f!==null&&(f.fixedFoveation=w),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=w)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)};let $=null;function ht(w,F){if(h=F.getViewerPose(l||o),A=F,h!==null){const O=h.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let N=!1;O.length!==_.cameras.length&&(_.cameras.length=0,N=!0);for(let X=0;X<O.length;X++){const ot=O[X];let st=null;if(d!==null)st=d.getViewport(ot);else{const ft=u.getViewSubImage(f,ot);st=ft.viewport,X===0&&(t.setRenderTargetTextures(C,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(C))}let tt=E[X];tt===void 0&&(tt=new ei,tt.layers.enable(X),tt.viewport=new me,E[X]=tt),tt.matrix.fromArray(ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(st.x,st.y,st.width,st.height),X===0&&(_.matrix.copy(tt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),N===!0&&_.cameras.push(tt)}const k=s.enabledFeatures;if(k&&k.includes("depth-sensing")){const X=u.getDepthInformation(O[0]);X&&X.isValid&&X.texture&&g.init(t,X,s.renderState)}}for(let O=0;O<x.length;O++){const N=v[O],k=x[O];N!==null&&k!==void 0&&k.update(N,F,l||o)}$&&$(w,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),A=null}const mt=new tA;mt.setAnimationLoop(ht),this.setAnimationLoop=function(w){$=w},this.dispose=function(){}}}const sr=new ci,_x=new Ot;function yx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,C,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),A(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,C,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const C=t.get(p),x=C.envMap,v=C.envMapRotation;x&&(m.envMap.value=x,sr.copy(v),sr.x*=-1,sr.y*=-1,sr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(sr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,C,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function A(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const C=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,x){const v=x.program;i.uniformBlockBinding(C,v)}function l(C,x){let v=s[C.id];v===void 0&&(A(C),v=h(C),s[C.id]=v,C.addEventListener("dispose",m));const y=x.program;i.updateUBOMapping(C,y);const M=t.render.frame;r[C.id]!==M&&(f(C),r[C.id]=M)}function h(C){const x=u();C.__bindingPointIndex=x;const v=n.createBuffer(),y=C.__size,M=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){const x=s[C.id],v=C.uniforms,y=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,S=v.length;M<S;M++){const B=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,_=B.length;E<_;E++){const T=B[E];if(d(T,M,E,y)===!0){const z=T.__offset,G=Array.isArray(T.value)?T.value:[T.value];let J=0;for(let Z=0;Z<G.length;Z++){const Y=G[Z],U=g(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,z+J,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,J),J+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(C,x,v,y){const M=C.value,S=x+"_"+v;if(y[S]===void 0)return typeof M=="number"||typeof M=="boolean"?y[S]=M:y[S]=M.clone(),!0;{const B=y[S];if(typeof M=="number"||typeof M=="boolean"){if(B!==M)return y[S]=M,!0}else if(B.equals(M)===!1)return B.copy(M),!0}return!1}function A(C){const x=C.uniforms;let v=0;const y=16;for(let S=0,B=x.length;S<B;S++){const E=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,T=E.length;_<T;_++){const z=E[_],G=Array.isArray(z.value)?z.value:[z.value];for(let J=0,Z=G.length;J<Z;J++){const Y=G[J],U=g(Y),D=v%y,V=D%U.boundary,K=D+V;v+=V,K!==0&&y-K<U.storage&&(v+=y-K),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=U.storage}}}const M=v%y;return M>0&&(v+=y-M),C.__size=v,C.__cache={},this}function g(C){const x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=48,x.storage=48):C.isMatrix4?(x.boundary=64,x.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),x}function m(C){const x=C.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Cx{constructor(t={}){const{canvas:e=u0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const A=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const C=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=zs,this.toneMappingExposure=1;const v=this;let y=!1,M=0,S=0,B=null,E=-1,_=null;const T=new me,z=new me;let G=null;const J=new St(0);let Z=0,Y=e.width,U=e.height,D=1,V=null,K=null;const $=new me(0,0,Y,U),ht=new me(0,0,Y,U);let mt=!1;const w=new ou;let F=!1,O=!1;const N=new Ot,k=new Ot,X=new R,ot=new me,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ft(){return B===null?D:1}let Q=i;function Xt(b,W){return e.getContext(b,W)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jh}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),Q===null){const W="webgl2";if(Q=Xt(W,b),Q===null)throw Xt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let It,Rt,Et,$t,wt,P,I,j,ct,ut,at,Qt,xt,bt,Ae,At,Bt,Wt,Jt,Tt,he,ie,Le,H;function vt(){It=new Bv(Q),It.init(),ie=new Ax(Q,It),Rt=new Mv(Q,It,t,ie),Et=new ux(Q,It),Rt.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),$t=new Dv(Q),wt=new K1,P=new dx(Q,It,Et,wt,Rt,ie,$t),I=new Sv(v),j=new bv(v),ct=new k0(Q),Le=new _v(Q,ct),ut=new Tv(Q,ct,$t,Le),at=new Lv(Q,ut,ct,$t),Jt=new Pv(Q,Rt,P),At=new Cv(wt),Qt=new J1(v,I,j,It,Rt,Le,At),xt=new yx(v,wt),bt=new Z1,Ae=new sx(It),Wt=new Ev(v,I,j,Et,at,d,c),Bt=new lx(v,at,Rt),H=new Mx(Q,$t,Rt,Et),Tt=new yv(Q,It,$t),he=new Rv(Q,It,$t),$t.programs=Qt.programs,v.capabilities=Rt,v.extensions=It,v.properties=wt,v.renderLists=bt,v.shadowMap=Bt,v.state=Et,v.info=$t}vt();const it=new Ex(v,Q);this.xr=it,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const b=It.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=It.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b!==void 0&&(D=b,this.setSize(Y,U,!1))},this.getSize=function(b){return b.set(Y,U)},this.setSize=function(b,W,et=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=b,U=W,e.width=Math.floor(b*D),e.height=Math.floor(W*D),et===!0&&(e.style.width=b+"px",e.style.height=W+"px"),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(Y*D,U*D).floor()},this.setDrawingBufferSize=function(b,W,et){Y=b,U=W,D=et,e.width=Math.floor(b*et),e.height=Math.floor(W*et),this.setViewport(0,0,b,W)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy($)},this.setViewport=function(b,W,et,nt){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,W,et,nt),Et.viewport(T.copy($).multiplyScalar(D).round())},this.getScissor=function(b){return b.copy(ht)},this.setScissor=function(b,W,et,nt){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,W,et,nt),Et.scissor(z.copy(ht).multiplyScalar(D).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){Et.setScissorTest(mt=b)},this.setOpaqueSort=function(b){V=b},this.setTransparentSort=function(b){K=b},this.getClearColor=function(b){return b.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(b=!0,W=!0,et=!0){let nt=0;if(b){let q=!1;if(B!==null){const pt=B.texture.format;q=pt===nu||pt===eu||pt===tu}if(q){const pt=B.texture.type,yt=pt===xn||pt===Mr||pt===ha||pt===Ao||pt===Zh||pt===$h,Pt=Wt.getClearColor(),Lt=Wt.getClearAlpha(),jt=Pt.r,ee=Pt.g,Ut=Pt.b;yt?(A[0]=jt,A[1]=ee,A[2]=Ut,A[3]=Lt,Q.clearBufferuiv(Q.COLOR,0,A)):(g[0]=jt,g[1]=ee,g[2]=Ut,g[3]=Lt,Q.clearBufferiv(Q.COLOR,0,g))}else nt|=Q.COLOR_BUFFER_BIT}W&&(nt|=Q.DEPTH_BUFFER_BIT),et&&(nt|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Ae.dispose(),wt.dispose(),I.dispose(),j.dispose(),at.dispose(),Le.dispose(),H.dispose(),Qt.dispose(),it.dispose(),it.removeEventListener("sessionstart",wu),it.removeEventListener("sessionend",bu),Zs.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const b=$t.autoReset,W=Bt.enabled,et=Bt.autoUpdate,nt=Bt.needsUpdate,q=Bt.type;vt(),$t.autoReset=b,Bt.enabled=W,Bt.autoUpdate=et,Bt.needsUpdate=nt,Bt.type=q}function _t(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function te(b){const W=b.target;W.removeEventListener("dispose",te),Xe(W)}function Xe(b){Bn(b),wt.remove(b)}function Bn(b){const W=wt.get(b).programs;W!==void 0&&(W.forEach(function(et){Qt.releaseProgram(et)}),b.isShaderMaterial&&Qt.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,et,nt,q,pt){W===null&&(W=st);const yt=q.isMesh&&q.matrixWorld.determinant()<0,Pt=hp(b,W,et,nt,q);Et.setMaterial(nt,yt);let Lt=et.index,jt=1;if(nt.wireframe===!0){if(Lt=ut.getWireframeAttribute(et),Lt===void 0)return;jt=2}const ee=et.drawRange,Ut=et.attributes.position;let ve=ee.start*jt,Ue=(ee.start+ee.count)*jt;pt!==null&&(ve=Math.max(ve,pt.start*jt),Ue=Math.min(Ue,(pt.start+pt.count)*jt)),Lt!==null?(ve=Math.max(ve,0),Ue=Math.min(Ue,Lt.count)):Ut!=null&&(ve=Math.max(ve,0),Ue=Math.min(Ue,Ut.count));const Qe=Ue-ve;if(Qe<0||Qe===1/0)return;Le.setup(q,nt,Pt,et,Lt);let Yn,ye=Tt;if(Lt!==null&&(Yn=ct.get(Lt),ye=he,ye.setIndex(Yn)),q.isMesh)nt.wireframe===!0?(Et.setLineWidth(nt.wireframeLinewidth*ft()),ye.setMode(Q.LINES)):ye.setMode(Q.TRIANGLES);else if(q.isLine){let kt=nt.linewidth;kt===void 0&&(kt=1),Et.setLineWidth(kt*ft()),q.isLineSegments?ye.setMode(Q.LINES):q.isLineLoop?ye.setMode(Q.LINE_LOOP):ye.setMode(Q.LINE_STRIP)}else q.isPoints?ye.setMode(Q.POINTS):q.isSprite&&ye.setMode(Q.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ye.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const kt=q._multiDrawStarts,Xi=q._multiDrawCounts,Me=q._multiDrawCount,Si=Lt?ct.get(Lt).bytesPerElement:1,Tr=wt.get(nt).currentProgram.getUniforms();for(let hi=0;hi<Me;hi++)Tr.setValue(Q,"_gl_DrawID",hi),ye.render(kt[hi]/Si,Xi[hi])}else if(q.isInstancedMesh)ye.renderInstances(ve,Qe,q.count);else if(et.isInstancedBufferGeometry){const kt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Xi=Math.min(et.instanceCount,kt);ye.renderInstances(ve,Qe,Xi)}else ye.render(ve,Qe)};function Ie(b,W,et){b.transparent===!0&&b.side===Di&&b.forceSinglePass===!1?(b.side=Qn,b.needsUpdate=!0,Ia(b,W,et),b.side=Ws,b.needsUpdate=!0,Ia(b,W,et),b.side=Di):Ia(b,W,et)}this.compile=function(b,W,et=null){et===null&&(et=b),p=Ae.get(et),p.init(W),x.push(p),et.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),b!==et&&b.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const nt=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const pt=q.material;if(pt)if(Array.isArray(pt))for(let yt=0;yt<pt.length;yt++){const Pt=pt[yt];Ie(Pt,et,q),nt.add(Pt)}else Ie(pt,et,q),nt.add(pt)}),x.pop(),p=null,nt},this.compileAsync=function(b,W,et=null){const nt=this.compile(b,W,et);return new Promise(q=>{function pt(){if(nt.forEach(function(yt){wt.get(yt).currentProgram.isReady()&&nt.delete(yt)}),nt.size===0){q(b);return}setTimeout(pt,10)}It.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ci=null;function Yi(b){Ci&&Ci(b)}function wu(){Zs.stop()}function bu(){Zs.start()}const Zs=new tA;Zs.setAnimationLoop(Yi),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(b){Ci=b,it.setAnimationLoop(b),b===null?Zs.stop():Zs.start()},it.addEventListener("sessionstart",wu),it.addEventListener("sessionend",bu),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,W,B),p=Ae.get(b,x.length),p.init(W),x.push(p),k.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),w.setFromProjectionMatrix(k),O=this.localClippingEnabled,F=At.init(this.clippingPlanes,O),m=bt.get(b,C.length),m.init(),C.push(m),it.enabled===!0&&it.isPresenting===!0){const pt=v.xr.getDepthSensingMesh();pt!==null&&$c(pt,W,-1/0,v.sortObjects)}$c(b,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(V,K),tt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,tt&&Wt.addToRenderList(m,b),this.info.render.frame++,F===!0&&At.beginShadows();const et=p.state.shadowsArray;Bt.render(et,b,W),F===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,q=m.transmissive;if(p.setupLights(),W.isArrayCamera){const pt=W.cameras;if(q.length>0)for(let yt=0,Pt=pt.length;yt<Pt;yt++){const Lt=pt[yt];Tu(nt,q,b,Lt)}tt&&Wt.render(b);for(let yt=0,Pt=pt.length;yt<Pt;yt++){const Lt=pt[yt];Bu(m,b,Lt,Lt.viewport)}}else q.length>0&&Tu(nt,q,b,W),tt&&Wt.render(b),Bu(m,b,W);B!==null&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(v,b,W),Le.resetDefaultState(),E=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],F===!0&&At.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function $c(b,W,et,nt){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)et=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||w.intersectsSprite(b)){nt&&ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(k);const yt=at.update(b),Pt=b.material;Pt.visible&&m.push(b,yt,Pt,et,ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||w.intersectsObject(b))){const yt=at.update(b),Pt=b.material;if(nt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ot.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ot.copy(yt.boundingSphere.center)),ot.applyMatrix4(b.matrixWorld).applyMatrix4(k)),Array.isArray(Pt)){const Lt=yt.groups;for(let jt=0,ee=Lt.length;jt<ee;jt++){const Ut=Lt[jt],ve=Pt[Ut.materialIndex];ve&&ve.visible&&m.push(b,yt,ve,et,ot.z,Ut)}}else Pt.visible&&m.push(b,yt,Pt,et,ot.z,null)}}const pt=b.children;for(let yt=0,Pt=pt.length;yt<Pt;yt++)$c(pt[yt],W,et,nt)}function Bu(b,W,et,nt){const q=b.opaque,pt=b.transmissive,yt=b.transparent;p.setupLightsView(et),F===!0&&At.setGlobalState(v.clippingPlanes,et),nt&&Et.viewport(T.copy(nt)),q.length>0&&Sa(q,W,et),pt.length>0&&Sa(pt,W,et),yt.length>0&&Sa(yt,W,et),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Tu(b,W,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new ai(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?fn:xn,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const pt=p.state.transmissionRenderTarget[nt.id],yt=nt.viewport||T;pt.setSize(yt.z,yt.w);const Pt=v.getRenderTarget();v.setRenderTarget(pt),v.getClearColor(J),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Wt.render(et);const Lt=v.toneMapping;v.toneMapping=zs;const jt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),F===!0&&At.setGlobalState(v.clippingPlanes,nt),Sa(b,et,nt),P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt),It.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ut=0,ve=W.length;Ut<ve;Ut++){const Ue=W[Ut],Qe=Ue.object,Yn=Ue.geometry,ye=Ue.material,kt=Ue.group;if(ye.side===Di&&Qe.layers.test(nt.layers)){const Xi=ye.side;ye.side=Qn,ye.needsUpdate=!0,Ru(Qe,et,nt,Yn,ye,kt),ye.side=Xi,ye.needsUpdate=!0,ee=!0}}ee===!0&&(P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt))}v.setRenderTarget(Pt),v.setClearColor(J,Z),jt!==void 0&&(nt.viewport=jt),v.toneMapping=Lt}function Sa(b,W,et){const nt=W.isScene===!0?W.overrideMaterial:null;for(let q=0,pt=b.length;q<pt;q++){const yt=b[q],Pt=yt.object,Lt=yt.geometry,jt=nt===null?yt.material:nt,ee=yt.group;Pt.layers.test(et.layers)&&Ru(Pt,W,et,Lt,jt,ee)}}function Ru(b,W,et,nt,q,pt){b.onBeforeRender(v,W,et,nt,q,pt),b.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(v,W,et,nt,b,pt),q.transparent===!0&&q.side===Di&&q.forceSinglePass===!1?(q.side=Qn,q.needsUpdate=!0,v.renderBufferDirect(et,W,nt,q,b,pt),q.side=Ws,q.needsUpdate=!0,v.renderBufferDirect(et,W,nt,q,b,pt),q.side=Di):v.renderBufferDirect(et,W,nt,q,b,pt),b.onAfterRender(v,W,et,nt,q,pt)}function Ia(b,W,et){W.isScene!==!0&&(W=st);const nt=wt.get(b),q=p.state.lights,pt=p.state.shadowsArray,yt=q.state.version,Pt=Qt.getParameters(b,q.state,pt,W,et),Lt=Qt.getProgramCacheKey(Pt);let jt=nt.programs;nt.environment=b.isMeshStandardMaterial?W.environment:null,nt.fog=W.fog,nt.envMap=(b.isMeshStandardMaterial?j:I).get(b.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,jt===void 0&&(b.addEventListener("dispose",te),jt=new Map,nt.programs=jt);let ee=jt.get(Lt);if(ee!==void 0){if(nt.currentProgram===ee&&nt.lightsStateVersion===yt)return Pu(b,Pt),ee}else Pt.uniforms=Qt.getUniforms(b),b.onBeforeCompile(Pt,v),ee=Qt.acquireProgram(Pt,Lt),jt.set(Lt,ee),nt.uniforms=Pt.uniforms;const Ut=nt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ut.clippingPlanes=At.uniform),Pu(b,Pt),nt.needsLights=fp(b),nt.lightsStateVersion=yt,nt.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.lightProbe.value=q.state.probe,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.directionalShadowMap.value=q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotShadowMap.value=q.state.spotShadowMap,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMap.value=q.state.pointShadowMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),nt.currentProgram=ee,nt.uniformsList=null,ee}function Du(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=lc.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Pu(b,W){const et=wt.get(b);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function hp(b,W,et,nt,q){W.isScene!==!0&&(W=st),P.resetTextureUnits();const pt=W.fog,yt=nt.isMeshStandardMaterial?W.environment:null,Pt=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Sr,Lt=(nt.isMeshStandardMaterial?j:I).get(nt.envMap||yt),jt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ee=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ut=!!et.morphAttributes.position,ve=!!et.morphAttributes.normal,Ue=!!et.morphAttributes.color;let Qe=zs;nt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Qe=v.toneMapping);const Yn=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ye=Yn!==void 0?Yn.length:0,kt=wt.get(nt),Xi=p.state.lights;if(F===!0&&(O===!0||b!==_)){const mi=b===_&&nt.id===E;At.setState(nt,b,mi)}let Me=!1;nt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Xi.state.version||kt.outputColorSpace!==Pt||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Lt||nt.fog===!0&&kt.fog!==pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==At.numPlanes||kt.numIntersection!==At.numIntersection)||kt.vertexAlphas!==jt||kt.vertexTangents!==ee||kt.morphTargets!==Ut||kt.morphNormals!==ve||kt.morphColors!==Ue||kt.toneMapping!==Qe||kt.morphTargetsCount!==ye)&&(Me=!0):(Me=!0,kt.__version=nt.version);let Si=kt.currentProgram;Me===!0&&(Si=Ia(nt,W,q));let Tr=!1,hi=!1,Do=!1;const ke=Si.getUniforms(),Qi=kt.uniforms;if(Et.useProgram(Si.program)&&(Tr=!0,hi=!0,Do=!0),nt.id!==E&&(E=nt.id,hi=!0),Tr||_!==b){Et.buffers.depth.getReversed()?(N.copy(b.projectionMatrix),d0(N),A0(N),ke.setValue(Q,"projectionMatrix",N)):ke.setValue(Q,"projectionMatrix",b.projectionMatrix),ke.setValue(Q,"viewMatrix",b.matrixWorldInverse);const ys=ke.map.cameraPosition;ys!==void 0&&ys.setValue(Q,X.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&ke.setValue(Q,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ke.setValue(Q,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,hi=!0,Do=!0)}if(q.isSkinnedMesh){ke.setOptional(Q,q,"bindMatrix"),ke.setOptional(Q,q,"bindMatrixInverse");const mi=q.skeleton;mi&&(mi.boneTexture===null&&mi.computeBoneTexture(),ke.setValue(Q,"boneTexture",mi.boneTexture,P))}q.isBatchedMesh&&(ke.setOptional(Q,q,"batchingTexture"),ke.setValue(Q,"batchingTexture",q._matricesTexture,P),ke.setOptional(Q,q,"batchingIdTexture"),ke.setValue(Q,"batchingIdTexture",q._indirectTexture,P),ke.setOptional(Q,q,"batchingColorTexture"),q._colorsTexture!==null&&ke.setValue(Q,"batchingColorTexture",q._colorsTexture,P));const Po=et.morphAttributes;if((Po.position!==void 0||Po.normal!==void 0||Po.color!==void 0)&&Jt.update(q,et,Si),(hi||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,ke.setValue(Q,"receiveShadow",q.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Qi.envMap.value=Lt,Qi.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&W.environment!==null&&(Qi.envMapIntensity.value=W.environmentIntensity),hi&&(ke.setValue(Q,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&up(Qi,Do),pt&&nt.fog===!0&&xt.refreshFogUniforms(Qi,pt),xt.refreshMaterialUniforms(Qi,nt,D,U,p.state.transmissionRenderTarget[b.id]),lc.upload(Q,Du(kt),Qi,P)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(lc.upload(Q,Du(kt),Qi,P),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ke.setValue(Q,"center",q.center),ke.setValue(Q,"modelViewMatrix",q.modelViewMatrix),ke.setValue(Q,"normalMatrix",q.normalMatrix),ke.setValue(Q,"modelMatrix",q.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const mi=nt.uniformsGroups;for(let ys=0,Ms=mi.length;ys<Ms;ys++){const Lu=mi[ys];H.update(Lu,Si),H.bind(Lu,Si)}}return Si}function up(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function fp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,W,et){wt.get(b.texture).__webglTexture=W,wt.get(b.depthTexture).__webglTexture=et;const nt=wt.get(b);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||It.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,W){const et=wt.get(b);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,et=0){B=b,M=W,S=et;let nt=!0,q=null,pt=!1,yt=!1;if(b){const Lt=wt.get(b);if(Lt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(Q.FRAMEBUFFER,null),nt=!1;else if(Lt.__webglFramebuffer===void 0)P.setupRenderTarget(b);else if(Lt.__hasExternalTextures)P.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ut=b.depthTexture;if(Lt.__boundDepthTexture!==Ut){if(Ut!==null&&wt.has(Ut)&&(b.width!==Ut.image.width||b.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(b)}}const jt=b.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(yt=!0);const ee=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ee[W])?q=ee[W][et]:q=ee[W],pt=!0):b.samples>0&&P.useMultisampledRTT(b)===!1?q=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(ee)?q=ee[et]:q=ee,T.copy(b.viewport),z.copy(b.scissor),G=b.scissorTest}else T.copy($).multiplyScalar(D).floor(),z.copy(ht).multiplyScalar(D).floor(),G=mt;if(Et.bindFramebuffer(Q.FRAMEBUFFER,q)&&nt&&Et.drawBuffers(b,q),Et.viewport(T),Et.scissor(z),Et.setScissorTest(G),pt){const Lt=wt.get(b.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Lt.__webglTexture,et)}else if(yt){const Lt=wt.get(b.texture),jt=W||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Lt.__webglTexture,et||0,jt)}E=-1},this.readRenderTargetPixels=function(b,W,et,nt,q,pt,yt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){Et.bindFramebuffer(Q.FRAMEBUFFER,Pt);try{const Lt=b.texture,jt=Lt.format,ee=Lt.type;if(!Rt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-nt&&et>=0&&et<=b.height-q&&Q.readPixels(W,et,nt,q,ie.convert(jt),ie.convert(ee),pt)}finally{const Lt=B!==null?wt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(Q.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,W,et,nt,q,pt,yt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){const Lt=b.texture,jt=Lt.format,ee=Lt.type;if(!Rt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=b.width-nt&&et>=0&&et<=b.height-q){Et.bindFramebuffer(Q.FRAMEBUFFER,Pt);const Ut=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ut),Q.bufferData(Q.PIXEL_PACK_BUFFER,pt.byteLength,Q.STREAM_READ),Q.readPixels(W,et,nt,q,ie.convert(jt),ie.convert(ee),0);const ve=B!==null?wt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(Q.FRAMEBUFFER,ve);const Ue=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await f0(Q,Ue,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ut),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,pt),Q.deleteBuffer(Ut),Q.deleteSync(Ue),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,W=null,et=0){b.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1]);const nt=Math.pow(2,-et),q=Math.floor(b.image.width*nt),pt=Math.floor(b.image.height*nt),yt=W!==null?W.x:0,Pt=W!==null?W.y:0;P.setTexture2D(b,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,et,0,0,yt,Pt,q,pt),Et.unbindTexture()},this.copyTextureToTexture=function(b,W,et=null,nt=null,q=0){b.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,b=arguments[1],W=arguments[2],q=arguments[3]||0,et=null);let pt,yt,Pt,Lt,jt,ee,Ut,ve,Ue;const Qe=b.isCompressedTexture?b.mipmaps[q]:b.image;et!==null?(pt=et.max.x-et.min.x,yt=et.max.y-et.min.y,Pt=et.isBox3?et.max.z-et.min.z:1,Lt=et.min.x,jt=et.min.y,ee=et.isBox3?et.min.z:0):(pt=Qe.width,yt=Qe.height,Pt=Qe.depth||1,Lt=0,jt=0,ee=0),nt!==null?(Ut=nt.x,ve=nt.y,Ue=nt.z):(Ut=0,ve=0,Ue=0);const Yn=ie.convert(W.format),ye=ie.convert(W.type);let kt;W.isData3DTexture?(P.setTexture3D(W,0),kt=Q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),kt=Q.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),kt=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,W.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,W.unpackAlignment);const Xi=Q.getParameter(Q.UNPACK_ROW_LENGTH),Me=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),Si=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Tr=Q.getParameter(Q.UNPACK_SKIP_ROWS),hi=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Qe.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Qe.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Lt),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,jt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,ee);const Do=b.isDataArrayTexture||b.isData3DTexture,ke=W.isDataArrayTexture||W.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Qi=wt.get(b),Po=wt.get(W),mi=wt.get(Qi.__renderTarget),ys=wt.get(Po.__renderTarget);Et.bindFramebuffer(Q.READ_FRAMEBUFFER,mi.__webglFramebuffer),Et.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let Ms=0;Ms<Pt;Ms++)Do&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,wt.get(b).__webglTexture,q,ee+Ms),b.isDepthTexture?(ke&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,q,Ue+Ms),Q.blitFramebuffer(Lt,jt,pt,yt,Ut,ve,pt,yt,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):ke?Q.copyTexSubImage3D(kt,q,Ut,ve,Ue+Ms,Lt,jt,pt,yt):Q.copyTexSubImage2D(kt,q,Ut,ve,Ue+Ms,Lt,jt,pt,yt);Et.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Et.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else ke?b.isDataTexture||b.isData3DTexture?Q.texSubImage3D(kt,q,Ut,ve,Ue,pt,yt,Pt,Yn,ye,Qe.data):W.isCompressedArrayTexture?Q.compressedTexSubImage3D(kt,q,Ut,ve,Ue,pt,yt,Pt,Yn,Qe.data):Q.texSubImage3D(kt,q,Ut,ve,Ue,pt,yt,Pt,Yn,ye,Qe):b.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,q,Ut,ve,pt,yt,Yn,ye,Qe.data):b.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,q,Ut,ve,Qe.width,Qe.height,Yn,Qe.data):Q.texSubImage2D(Q.TEXTURE_2D,q,Ut,ve,pt,yt,Yn,ye,Qe);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Xi),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Me),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Si),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Tr),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,hi),q===0&&W.generateMipmaps&&Q.generateMipmap(kt),Et.unbindTexture()},this.copyTextureToTexture3D=function(b,W,et=null,nt=null,q=0){return b.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,b=arguments[2],W=arguments[3],q=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,W,et,nt,q)},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&P.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?P.setTextureCube(b,0):b.isData3DTexture?P.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?P.setTexture2DArray(b,0):P.setTexture2D(b,0),Et.unbindTexture()},this.resetState=function(){M=0,S=0,B=null,Et.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class rA extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ea extends An{constructor(t=null,e=1,i=1,s,r,o,a,c,l=oi,h=oi,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lf extends ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wr=new Ot,Uf=new Ot,Xa=[],Ff=new Ir,Sx=new Ot,Qo=new We,ko=new wr;class vo extends We{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ir),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wr),Ff.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Ff)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wr),ko.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),t.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Uf.multiplyMatrices(i,Wr),Qo.matrixWorld=Uf,Qo.raycast(t,Xa);for(let o=0,a=Xa.length;o<a;o++){const c=Xa[o];c.instanceId=r,c.object=this,e.push(c)}Xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,ls,Nn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class lu extends bo{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nf=new Ot,Dh=new su,Ja=new wr,Ka=new R;class hu extends an{constructor(t=new Se,e=new lu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;Nf.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(Nf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let A=f,g=d;A<g;A++){const m=l.getX(A);Ka.fromBufferAttribute(u,m),Qf(Ka,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let A=f,g=d;A<g;A++)Ka.fromBufferAttribute(u,A),Qf(Ka,A,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qf(n,t,e,i,s,r,o){const a=Dh.distanceSqToPoint(n);if(a<e){const c=new R;Dh.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class kc extends An{constructor(t,e,i,s,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Ix extends kc{constructor(t,e,i,s,r,o){super(t,e,i,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=as,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wx extends kc{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,yr),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class oA extends An{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new R,s=[],r=[],o=[],a=new R,c=new Ot;for(let d=0;d<=t;d++){const A=d/t;s[d]=this.getTangentAt(A,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,A))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(un(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(s[A],d*A)),o[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class aA extends _s{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bx extends aA{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ja=new R,bl=new uu,Bl=new uu,Tl=new uu;class Gs extends _s{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ja.subVectors(s[0],s[1]).add(s[0]),l=ja);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ja),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let A=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),A<1e-4&&(A=g),m<1e-4&&(m=g),bl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,A,g,m),Bl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,A,g,m),Tl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,A,g,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Bl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Tl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(bl.calc(c),Bl.calc(c),Tl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Bx(n,t){const e=1-n;return e*e*t}function Tx(n,t){return 2*(1-n)*n*t}function Rx(n,t){return n*n*t}function ia(n,t,e,i){return Bx(n,t)+Tx(n,e)+Rx(n,i)}function Dx(n,t){const e=1-n;return e*e*e*t}function Px(n,t){const e=1-n;return 3*e*e*n*t}function Lx(n,t){return 3*(1-n)*n*n*t}function Ux(n,t){return n*n*n*t}function sa(n,t,e,i,s){return Dx(n,t)+Px(n,e)+Lx(n,i)+Ux(n,s)}class Fx extends _s{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,s.x,r.x,o.x,a.x),sa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nx extends _s{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,s.x,r.x,o.x,a.x),sa(t,s.y,r.y,o.y,a.y),sa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qx extends _s{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kx extends _s{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ox extends _s{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cA extends _s{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y),ia(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zx extends _s{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(kf(a,c.x,l.x,h.x,u.x),kf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Gx=Object.freeze({__proto__:null,ArcCurve:bx,CatmullRomCurve3:Gs,CubicBezierCurve:Fx,CubicBezierCurve3:Nx,EllipseCurve:aA,LineCurve:Qx,LineCurve3:kx,QuadraticBezierCurve:Ox,QuadraticBezierCurve3:cA,SplineCurve:zx});class Oc extends Se{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=un(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new R,f=new dt,d=new R,A=new R,g=new R;let m=0,p=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:m=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(A)}for(let C=0;C<=e;C++){const x=i+C*h*s,v=Math.sin(x),y=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*v,u.y=t[M].y,u.z=t[M].x*y,o.push(u.x,u.y,u.z),f.x=C/e,f.y=M/(t.length-1),a.push(f.x,f.y);const S=c[3*M+0]*v,B=c[3*M+1],E=c[3*M+0]*y;l.push(S,B,E)}}for(let C=0;C<e;C++)for(let x=0;x<t.length-1;x++){const v=x+C*t.length,y=v,M=v+t.length,S=v+t.length+1,B=v+1;r.push(y,M,B),r.push(S,B,M)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.points,t.segments,t.phiStart,t.phiLength)}}class Fi extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let A=0;const g=[],m=i/2;let p=0;C(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function C(){const v=new R,y=new R;let M=0;const S=(e-t)/i;for(let B=0;B<=r;B++){const E=[],_=B/r,T=_*(e-t)+t;for(let z=0;z<=s;z++){const G=z/s,J=G*c+a,Z=Math.sin(J),Y=Math.cos(J);y.x=T*Z,y.y=-_*i+m,y.z=T*Y,u.push(y.x,y.y,y.z),v.set(Z,S,Y).normalize(),f.push(v.x,v.y,v.z),d.push(G,1-_),E.push(A++)}g.push(E)}for(let B=0;B<s;B++)for(let E=0;E<r;E++){const _=g[E][B],T=g[E+1][B],z=g[E+1][B+1],G=g[E][B+1];(t>0||E!==0)&&(h.push(_,T,G),M+=3),(e>0||E!==r-1)&&(h.push(T,z,G),M+=3)}l.addGroup(p,M,0),p+=M}function x(v){const y=A,M=new dt,S=new R;let B=0;const E=v===!0?t:e,_=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),A++;const T=A;for(let z=0;z<=s;z++){const J=z/s*c+a,Z=Math.cos(J),Y=Math.sin(J);S.x=E*Y,S.y=m*_,S.z=E*Z,u.push(S.x,S.y,S.z),f.push(0,_,0),M.x=Z*.5+.5,M.y=Y*.5*_+.5,d.push(M.x,M.y),A++}for(let z=0;z<s;z++){const G=y+z,J=T+z;v===!0?h.push(J,J+1,G):h.push(J+1,J,G),B+=3}l.addGroup(p,B,v===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fu extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new R,A=new dt;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){const p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),A.x=(d.x/e+1)/2,A.y=(d.y/e+1)/2,h.push(A.x,A.y)}u+=f}for(let g=0;g<s;g++){const m=g*(i+1);for(let p=0;p<i;p++){const C=p+m,x=C,v=C+i+1,y=C+i+2,M=C+1;a.push(x,v,M),a.push(v,y,M)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qs extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,f=new R,d=[],A=[],g=[],m=[];for(let p=0;p<=i;p++){const C=[],x=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){const M=y/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+x*a),A.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(M+v,1-x),C.push(l++)}h.push(C)}for(let p=0;p<i;p++)for(let C=0;C<e;C++){const x=h[p][C+1],v=h[p][C],y=h[p+1][C],M=h[p+1][C+1];(p!==0||o>0)&&d.push(x,v,M),(p!==i-1||c<Math.PI)&&d.push(v,y,M)}this.setIndex(d),this.setAttribute("position",new Yt(A,3)),this.setAttribute("normal",new Yt(g,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _a extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=i;d++)for(let A=0;A<=s;A++){const g=A/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(A/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let A=1;A<=s;A++){const g=(s+1)*d+A-1,m=(s+1)*(d-1)+A-1,p=(s+1)*(d-1)+A,C=(s+1)*d+A;o.push(g,m,C),o.push(m,p,C)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _a(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vr extends Se{constructor(t=new cA(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,c=new R,l=new dt;let h=new R;const u=[],f=[],d=[],A=[];g(),this.setIndex(A),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function g(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),C(),p()}function m(x){h=t.getPointAt(x/e,h);const v=o.normals[x],y=o.binormals[x];for(let M=0;M<=s;M++){const S=M/s*Math.PI*2,B=Math.sin(S),E=-Math.cos(S);c.x=E*v.x+B*y.x,c.y=E*v.y+B*y.y,c.z=E*v.z+B*y.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const y=(s+1)*(x-1)+(v-1),M=(s+1)*x+(v-1),S=(s+1)*x+v,B=(s+1)*(x-1)+v;A.push(y,M,B),A.push(M,S,B)}}function C(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vr(new Gx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Hx extends tn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class xo extends bo{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Cc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Vx{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],A=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return A}return null}}}const Wx=new Vx;class ya{constructor(t){this.manager=t!==void 0?t:Wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ya.DEFAULT_MATERIAL_NAME="__DEFAULT";const ts={};class qx extends Error{constructor(t,e){super(t),this.response=e}}class Rl extends ya{constructor(t){super(t)}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Cc.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ts[t]!==void 0){ts[t].push({onLoad:e,onProgress:i,onError:s});return}ts[t]=[],ts[t].push({onLoad:e,onProgress:i,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ts[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,A=d!==0;let g=0;const m=new ReadableStream({start(p){C();function C(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{g+=v.byteLength;const y=new ProgressEvent("progress",{lengthComputable:A,loaded:g,total:d});for(let M=0,S=h.length;M<S;M++){const B=h[M];B.onProgress&&B.onProgress(y)}p.enqueue(v),C()}},x=>{p.error(x)})}}});return new Response(m)}else throw new qx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(A=>d.decode(A))}}}).then(l=>{Cc.add(t,l);const h=ts[t];delete ts[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=ts[t];if(h===void 0)throw this.manager.itemError(t),l;delete ts[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Yx extends ya{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Cc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=da("img");function c(){h(),Cc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Xx extends ya{constructor(t){super(t)}load(t,e,i,s){const r=new An,o=new Yx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class zc extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jx extends zc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dl=new Ot,Of=new R,zf=new R;class du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ou,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zf),e.updateMatrixWorld(),Dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Kx extends du{constructor(){super(new ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=mo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class jx extends zc{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Gf=new Ot,Oo=new R,Pl=new R;class Zx extends du{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Oo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Oo),Pl.copy(i.position),Pl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Pl),i.updateMatrixWorld(),s.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Gf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf)}}class To extends zc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $x extends du{constructor(){super(new au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Au extends zc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new $x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tE{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Hf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Hf(){return performance.now()}const Vf=new Ot;class lA{constructor(t,e,i=0,s=1/0){this.ray=new su(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(t,e=!0,i=[]){return Ph(t,this,i,e),i.sort(Wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ph(t[s],this,i,e);return i.sort(Wf),i}}function Wf(n,t){return n.distance-t.distance}function Ph(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Ph(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jh);const hA={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class br{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eE=new au(-1,1,1,-1,0,1);class nE extends Se{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const iE=new nE;class oo{constructor(t){this._mesh=new We(iE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,eE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class uA extends br{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Aa.clone(t.uniforms),this.material=new tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new oo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class qf extends br{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class sE extends br{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class rE{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new dt);this._width=i.width,this._height=i.height,e=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uA(hA),this.copyPass.material.blending=ds,this.clock=new tE}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qf!==void 0&&(o instanceof qf?i=!0:o instanceof sE&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class oE extends br{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const aE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Eo extends br{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ai(r,o,{type:fn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new ai(r,o,{type:fn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=aE;this.highPassUniforms=Aa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=hA;this.copyUniforms=Aa.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_r,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new xs,this.fsQuad=new oo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Eo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Eo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new tn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new tn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Eo.BlurDirectionX=new dt(1,0);Eo.BlurDirectionY=new dt(0,1);const cE={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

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

		}`};class lE extends br{constructor(){super();const t=cE;this.uniforms=Aa.clone(t.uniforms),this.material=new Hx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new oo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Td?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const hE=29,uE=96,fE=60,Gt=12e3,Ll=n=>new R(n[0],n[1],n[2]);function Za(n,t){const e=n.length,i=[],s=new Array(e).fill(0);for(let r=0;r<e-1;r++)i.push((t[r+1]-t[r])/Math.max(1e-9,n[r+1]-n[r]));s[0]=i[0],s[e-1]=i[e-2];for(let r=1;r<e-1;r++)if(i[r-1]*i[r]<=0)s[r]=0;else{const o=n[r]-n[r-1],a=n[r+1]-n[r],c=2*a+o,l=a+2*o;s[r]=(c+l)/(c/i[r-1]+l/i[r])}return r=>{let o=0;for(;o<e-2&&r>n[o+1];)o++;const a=n[o+1]-n[o],c=a>0?Ht.clamp((r-n[o])/a,0,1):0,l=c*c,h=l*c;return(2*h-3*l+1)*t[o]+(h-2*l+c)*a*s[o]+(-2*h+3*l)*t[o+1]+(h-l)*a*s[o+1]}}const qr=(n,t)=>{const e=Math.ceil(t*3),i=[];let s=0;for(let o=-e;o<=e;o++){const a=Math.exp(-(o*o)/(2*t*t));i.push(a),s+=a}const r=new Float32Array(n.length);for(let o=0;o<n.length;o++){let a=0;for(let c=-e;c<=e;c++)a+=n[Math.min(n.length-1,Math.max(0,o+c))]*i[c+e];r[o]=a/s}return r};class dE{constructor(t){rt(this,"keys");rt(this,"tab");rt(this,"sOfUTab",new Float32Array(Gt+1));rt(this,"uOfSTab",new Float32Array(Gt+1));rt(this,"stretch");rt(this,"lookAheadMax",0);rt(this,"basePace",0);rt(this,"needShare",0);rt(this,"rate",{turnU:new Float32Array(Gt+1),speedU:new Float32Array(Gt+1)});rt(this,"tmp",new R);this.keys=t,this.tab=[this.build(!1),this.build(!0)];const e=new Float32Array(Gt+1),i=new R,s=new R;for(let A=1;A<=Gt;A++){let g=0,m=0;for(const p of this.tab)i.fromArray(p.dir,(A-1)*3),s.fromArray(p.dir,A*3),g=Math.max(g,Ht.radToDeg(i.angleTo(s))*Gt/100),i.fromArray(p.pos,(A-1)*3),s.fromArray(p.pos,A*3),m=Math.max(m,i.distanceTo(s)*Gt/100);this.rate.turnU[A]=g,this.rate.speedU[A]=m}this.rate.turnU[0]=this.rate.turnU[1],this.rate.speedU[0]=this.rate.speedU[1];const r=new Float32Array(Gt+1);for(let A=0;A<=Gt;A++)r[A]=Math.max(this.rate.turnU[A]/hE,this.rate.speedU[A]/fE)/Gt;let o=r;for(let A=0;A<2;A++){o=qr(o,Gt*8e-4);for(let g=0;g<=Gt;g++)o[g]=Math.max(o[g],r[g])}let a=0;for(let A=0;A<=Gt;A++)a+=o[A];let c=0,l=4;const h=A=>1+1.3*Ht.smoothstep(.12-A,0,.02)+2.2*Ht.smoothstep(A-.935,0,.02),u=new Float32Array(Gt+1);for(let A=0;A<=Gt;A++)u[A]=h(A/Gt);for(let A=0;A<60;A++){const g=(c+l)/2;let m=0;for(let p=0;p<=Gt;p++)m+=Math.max(o[p],g*u[p]/Gt);m>1?l=g:c=g}this.basePace=c,this.needShare=a;for(let A=0;A<=Gt;A++)e[A]=Math.max(o[A],c*u[A]/Gt);let f=0;this.sOfUTab[0]=0;for(let A=1;A<=Gt;A++)f+=(e[A-1]+e[A])/2,this.sOfUTab[A]=f;for(let A=0;A<=Gt;A++)this.sOfUTab[A]/=f;this.stretch=uE/60;let d=0;for(let A=0;A<=Gt;A++){const g=A/Gt;for(;d<Gt-1&&this.sOfUTab[d+1]<g;)d++;const m=this.sOfUTab[d],p=this.sOfUTab[d+1];this.uOfSTab[A]=(d+(p>m?Ht.clamp((g-m)/(p-m),0,1):0))/Gt}}build(t){const e=this.keys,i=e.map(x=>x.p),s=new Gs(e.map(x=>Ll((t?x.mPos:void 0)??x.pos)),!1,"centripetal"),r=Za(i,e.map((x,v)=>v/(e.length-1))),o=Ht.degToRad(82),a=e.map(x=>{const v=Ll((t?x.mPos:void 0)??x.pos),M=Ll((t?x.mTarget:void 0)??x.target).sub(v).normalize();return{yaw:Math.atan2(M.x,M.z),pitch:Ht.clamp(Math.asin(M.y),-o,o)}});for(let x=1;x<a.length;x++){let v=a[x].yaw-a[x-1].yaw;for(;v>Math.PI;)v-=2*Math.PI;for(;v<-Math.PI;)v+=2*Math.PI;a[x].yaw=a[x-1].yaw+v}const c=Za(i,a.map(x=>x.yaw)),l=Za(i,a.map(x=>x.pitch)),h=Za(i,e.map(x=>x.fov)),u=new Float32Array((Gt+1)*3),f=new Float32Array((Gt+1)*3),d=new Float32Array(Gt+1),A=new R;for(let x=0;x<=Gt;x++){const v=x/Gt;s.getPoint(Ht.clamp(r(v),0,1),A),A.toArray(u,x*3);const y=c(v),M=Ht.clamp(l(v),-o,o);f[x*3]=Math.cos(M)*Math.sin(y),f[x*3+1]=Math.sin(M),f[x*3+2]=Math.cos(M)*Math.cos(y),d[x]=h(v)}{const x=new Float32Array(Gt+1),v=new Float32Array(Gt+1),y=new Float32Array(Gt+1),M=new Float32Array(Gt+1);for(let T=0;T<=Gt;T++){const z=Math.max(0,T-1),G=Math.min(Gt,T+1);x[T]=u[G*3]-u[z*3],v[T]=u[G*3+1]-u[z*3+1],y[T]=u[G*3+2]-u[z*3+2],M[T]=Math.hypot(x[T],v[T],y[T])/((G-z)/Gt)/100}const S=qr(x,Gt*.002),B=qr(v,Gt*.002),E=qr(y,Gt*.002),_=qr(M,Gt*.002);for(let T=0;T<=Gt;T++){const z=.22*Ht.smoothstep(_[T],30,80),G=Math.hypot(S[T],B[T],E[T]);z<=0||G<1e-9||(f[T*3]+=S[T]/G*z,f[T*3+1]+=B[T]/G*z,f[T*3+2]+=E[T]/G*z)}this.lookAheadMax=Math.max(this.lookAheadMax,_.reduce((T,z)=>Math.max(T,z),0))}const g=(x,v)=>{const y=new Float32Array(Gt+1);for(let M=0;M<=Gt;M++)y[M]=x[M*3+v];return qr(y,Gt*5e-4)},m=g(f,0),p=g(f,1),C=g(f,2);for(let x=0;x<=Gt;x++){const v=Math.hypot(m[x],p[x],C[x])||1;f[x*3]=m[x]/v,f[x*3+1]=p[x]/v,f[x*3+2]=C[x]/v}return{pos:u,dir:f,fov:d}}lerpTab(t,e){const i=Ht.clamp(e,0,1)*Gt,s=Math.min(Gt-1,Math.floor(i)),r=i-s;return t[s]+(t[s+1]-t[s])*r}uOfS(t){return this.lerpTab(this.uOfSTab,t)}sOfU(t){return this.lerpTab(this.sOfUTab,t)}sample(t,e,i){const s=this.tab[e?1:0],r=Ht.clamp(t,0,1)*Gt,o=Math.min(Gt-1,Math.floor(r)),a=r-o;i.pos.fromArray(s.pos,o*3).lerp(this.tmp.fromArray(s.pos,o*3+3),a);const c=this.tmp.fromArray(s.dir,o*3).lerp(new R().fromArray(s.dir,o*3+3),a).normalize();return i.target.copy(i.pos).addScaledVector(c,30),i.fov=s.fov[o]+(s.fov[o+1]-s.fov[o])*a,i}}const $a={get(n,t){try{return localStorage.getItem(n)??t}catch{return t}},set(n,t){try{localStorage.setItem(n,t)}catch{}}};class AE{constructor(){rt(this,"ctx",null);rt(this,"muted",$a.get("strata.mute","0")==="1");rt(this,"volume",+$a.get("strata.vol","0.7"));rt(this,"master");rt(this,"dry");rt(this,"wet");rt(this,"verb");rt(this,"wind");rt(this,"drone");rt(this,"tone");rt(this,"noiseBuf");rt(this,"nextEvent",{iron:4,drip:3,grain:2});rt(this,"lastWoken",0);rt(this,"started",!1);rt(this,"onState",null);rt(this,"endRung",!1)}start(){var m,p;if(this.started){(m=this.ctx)==null||m.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.started=!0,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(e.destination);const i=e.createDynamicsCompressor();i.threshold.value=-18,i.ratio.value=3,i.attack.value=.05,i.release.value=.4,i.connect(this.master),this.dry=e.createGain(),this.dry.connect(i),this.wet=e.createGain(),this.wet.gain.value=.35,this.verb=e.createConvolver(),this.verb.buffer=this.impulse(5.5,2.6),this.verb.connect(this.wet),this.wet.connect(i),this.noiseBuf=this.brown(6);const s=e.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=420,r.Q.value=.7;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1800;const a=e.createGain();a.gain.value=0,s.connect(r).connect(o).connect(a),a.connect(this.dry),a.connect(this.verb),s.start(),this.wind={src:s,bp:r,lp:o,g:a};const c=e.createGain();c.gain.value=0;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=220,l.Q.value=.5;const h=[[41.2,"sine",1],[41.6,"sine",.8],[82.4,"triangle",.35],[123.6,"sine",.22],[164.8,"sine",.12]].map(([C,x,v])=>{const y=e.createOscillator();y.type=x,y.frequency.value=C;const M=e.createGain();return M.gain.value=v,y.connect(M).connect(l),y.start(),y});l.connect(c),c.connect(this.dry),c.connect(this.verb),this.drone={oscs:h,g:c,lp:l};const u=e.createOscillator();u.type="sine",u.frequency.value=659.3;const f=e.createOscillator();f.type="sine",f.frequency.value=988.9;const d=e.createGain();d.gain.value=0;const A=e.createGain();A.gain.value=.35,u.connect(d),f.connect(A).connect(d),d.connect(this.verb);const g=e.createGain();g.gain.value=.25,d.connect(g).connect(this.dry),u.start(),f.start(),this.tone={osc:u,osc2:f,g:d},this.applyMaster(1.5),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.muted||this.ctx.resume())}),(p=this.onState)==null||p.call(this,!this.muted)}setMuted(t){var e,i;this.muted=t,$a.set("strata.mute",t?"1":"0"),t?this.applyMaster(.3):this.started?((e=this.ctx)==null||e.resume(),this.applyMaster(1.2)):this.start(),(i=this.onState)==null||i.call(this,!t)}setVolume(t){this.volume=Math.min(1,Math.max(0,t)),$a.set("strata.vol",String(this.volume)),this.applyMaster(.15)}applyMaster(t){if(!this.ctx)return;const e=this.master.gain,i=this.ctx.currentTime;e.cancelScheduledValues(i),e.setValueAtTime(e.value,i),e.linearRampToValueAtTime(this.muted?0:.9*this.volume*this.volume,i+t)}brown(t){const e=this.ctx,i=Math.floor(e.sampleRate*t),s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);let o=0;for(let c=0;c<i;c++){const l=Math.random()*2-1;o=(o+.02*l)/1.02,r[c]=o*3.5}const a=Math.floor(e.sampleRate*.25);for(let c=0;c<a;c++){const l=c/a;r[i-a+c]=r[i-a+c]*(1-l)+r[c]*l}return s}impulse(t,e){const i=this.ctx,s=Math.floor(i.sampleRate*t),r=i.createBuffer(2,s,i.sampleRate);for(let o=0;o<2;o++){const a=r.getChannelData(o);for(let c=0;c<s;c++){const l=c/s;a[c]=(Math.random()*2-1)*Math.pow(1-l,e)*(c<200?c/200:1)}}return r}ping(t,e,i,s=.8,r=0){const o=this.ctx,a=o.currentTime+r,c=o.createGain();c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(e,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+i);const l=o.createGain();l.gain.value=1-s,c.connect(l).connect(this.dry);const h=o.createGain();h.gain.value=s,c.connect(h).connect(this.verb);for(const[u,f]of t.entries()){const d=o.createOscillator();d.type="sine",d.frequency.value=f;const A=o.createGain();A.gain.value=1/(1+u*.8),d.connect(A).connect(c),d.start(a),d.stop(a+i+.1)}}burst(t,e,i,s,r=.6,o=0){const a=this.ctx,c=a.currentTime,l=a.createBufferSource();l.buffer=this.noiseBuf;const h=a.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(t,c),o&&h.frequency.exponentialRampToValueAtTime(t*o,c+s),h.Q.value=e;const u=a.createGain();u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(i,c+Math.min(.02,s*.3)),u.gain.exponentialRampToValueAtTime(1e-4,c+s),l.connect(h).connect(u);const f=a.createGain();f.gain.value=1-r,u.connect(f).connect(this.dry);const d=a.createGain();d.gain.value=r,u.connect(d).connect(this.verb),l.start(c,Math.random()*4),l.stop(c+s+.05)}focus(t){this.live()&&this.burst(t?300:900,1.2,.18,t?1.1:.8,.7,t?3:.33)}wake(){this.live()&&(this.ping([110,165,220,330,440],.16,7,.85),this.ping([659.3,988.9,1318.5],.05,6,.95,1.2))}live(){return!!this.ctx&&!this.muted&&this.ctx.state==="running"}sm(t,e,i=.25){t.setTargetAtTime(e,this.ctx.currentTime,i)}update(t,e,i,s,r,o,a,c){if(!this.ctx||this.ctx.state!=="running")return;const l=(g,m,p)=>{const C=Math.min(1,Math.max(0,(g-m)/(p-m)));return C*C*(3-2*C)},h=l(e,0,.95),u=(e<.12?.55:e<.3?.45:e<.56?.22:e<.66?.32:e<.81?.12:.05)+Math.min(.35,i*6);this.sm(this.wind.g.gain,u*.5,.6),this.sm(this.wind.bp.frequency,520-330*h+260*Math.min(1,i*8),.8),this.sm(this.wind.lp.frequency,2400-1900*h,.8),this.sm(this.wet.gain,s==="upper"?e<.12?.18:.42:s==="s3"?.38:s==="deep"?.55:.7,1);const f=.05+.35*h+.25*a-.2*l(c,.85,1);this.sm(this.drone.g.gain,Math.max(0,f)*.6,.8),this.sm(this.drone.lp.frequency,160+260*a+80*h,1.2);const d=1+.5*a;this.drone.oscs.forEach((g,m)=>this.sm(g.frequency,[41.2,41.6,82.4,123.6,164.8][m]*(m>1?d:1),2)),this.sm(this.tone.g.gain,.06*Math.min(1,r*1.4),.35),o>this.lastWoken&&(this.ping([784,1176,1568*1.003],.08,3.2,.75),this.lastWoken=o);const A=this.nextEvent;if(A.iron-=t,A.drip-=t,A.grain-=t,s==="upper"&&A.iron<0){const g=180+Math.random()*90;this.ping([g,g*2.76,g*5.4,g*8.9],.035,5,.85),A.iron=7+Math.random()*9}if(s==="s3"&&A.drip<0){const g=1400+Math.random()*900;this.ping([g,g*1.5],.025,.5,.9),A.drip=2.5+Math.random()*6}(s==="s3"||s==="deep")&&A.grain<0&&(this.burst(2200+Math.random()*1800,4,.03,.08,.5),A.grain=3+Math.random()*7),c>.98&&!this.endRung&&(this.endRung=!0,this.ping([55,82.5,110,165,220,330],.12,9,.9)),c<.9&&(this.endRung=!1)}}const pa=(n,t)=>1-Math.exp(-n*t),Yf=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;class pE{constructor(t,e){rt(this,"base",{pos:new R,target:new R,fov:45});rt(this,"focus",{pos:new R,target:new R,fov:38});rt(this,"focusWeight",0);rt(this,"pointerWeight",1);rt(this,"smoothed",{pos:new R,target:new R,fov:45});rt(this,"initialised",!1);rt(this,"tmpDir",new R);rt(this,"tmpRight",new R);rt(this,"up",new R(0,1,0));rt(this,"capture",!1);rt(this,"override",null);this.camera=t,this.timeline=e}update(t,e,i,s){this.timeline.sample(e,i,this.base);const r=this.focusWeight,o=this.base.pos.clone().lerp(this.focus.pos,r),a=this.base.target.clone().lerp(this.focus.target,r);let c=Ht.lerp(this.base.fov,this.focus.fov,r);const l=this.pointerWeight;if(l>0){this.tmpDir.subVectors(a,o);const h=this.tmpDir.length();this.tmpDir.normalize(),this.tmpRight.crossVectors(this.tmpDir,this.up).normalize();const u=Ht.degToRad(-2.5*s.x*l),f=Ht.degToRad(1.5*s.y*l);this.tmpDir.applyAxisAngle(this.up,u).applyAxisAngle(this.tmpRight,f),a.copy(o).addScaledVector(this.tmpDir,h),o.addScaledVector(this.tmpRight,.12*s.x*l),o.y+=.08*s.y*l}if(i){const h=this.camera.aspect,u=2*Math.atan(Math.tan(Ht.degToRad(c)/2)*1.6);c=Math.min(74+14*r,Ht.radToDeg(2*Math.atan(Math.tan(u/2)/h)))}if(this.override&&(o.copy(this.override.pos),a.copy(this.override.target),c=this.override.fov),!this.initialised||this.capture)this.smoothed.pos.copy(o),this.smoothed.target.copy(a),this.smoothed.fov=c,this.initialised=!0;else{const h=pa(7,t);this.smoothed.pos.lerp(o,h),this.smoothed.target.lerp(a,h),this.smoothed.fov+=(c-this.smoothed.fov)*h}this.camera.position.copy(this.smoothed.pos),this.camera.lookAt(this.smoothed.target),Math.abs(this.camera.fov-this.smoothed.fov)>.001&&(this.camera.fov=this.smoothed.fov,this.camera.updateProjectionMatrix())}}const Xf=(n,t,e)=>Math.min(e,Math.max(t,n));class mE{constructor(t,e=14){rt(this,"raw",0);rt(this,"p",0);rt(this,"locked",!1);rt(this,"lockY",0);rt(this,"accum",0);rt(this,"touchY",null);rt(this,"onLockedIntent",null);rt(this,"capture",!1);rt(this,"maxRate",1/0);rt(this,"jumpRate",1/0);rt(this,"maxAccel",.12);rt(this,"v",0);rt(this,"jumping",!1);rt(this,"lockRaw",0);t.style.height=`${e*100}vh`,window.addEventListener("wheel",i=>{this.locked&&(i.preventDefault(),this.intent(Math.abs(i.deltaY)))},{passive:!1}),window.addEventListener("touchstart",i=>{var s;this.locked&&(this.touchY=((s=i.touches[0])==null?void 0:s.clientY)??null)},{passive:!0}),window.addEventListener("touchmove",i=>{var r;if(!this.locked||this.touchY===null)return;const s=((r=i.touches[0])==null?void 0:r.clientY)??this.touchY;this.intent(Math.abs(s-this.touchY)*2),this.touchY=s},{passive:!0}),window.addEventListener("keydown",i=>{this.locked&&["ArrowDown","ArrowUp","PageDown","PageUp"," ","Home","End"].includes(i.key)&&(i.preventDefault(),this.intent(140))}),window.addEventListener("resize",()=>{const i=this.locked?this.lockRaw:this.raw,s=i*this.maxScroll();this.locked&&(this.lockY=s),window.scrollTo(0,s),this.raw=i}),this.read()}intent(t){var e;this.accum+=t,(e=this.onLockedIntent)==null||e.call(this,this.accum)}maxScroll(){return Math.max(1,document.documentElement.scrollHeight-window.innerHeight)}read(){this.raw=Math.min(1,Math.max(0,window.scrollY/this.maxScroll()))}update(t){if(this.locked){Math.abs(window.scrollY-this.lockY)>1&&window.scrollTo(0,this.lockY);return}if(this.read(),this.capture)this.p=this.raw,this.v=0;else if(!isFinite(this.maxRate))this.p+=(this.raw-this.p)*pa(5.5,t);else{const e=this.jumping?this.jumpRate:this.maxRate,i=Xf((this.raw-this.p)*5.5,-e,e),s=Xf(i-this.v,-this.maxAccel*t,this.maxAccel*t);this.v+=s;const r=this.raw-this.p,o=Math.sqrt(2*this.maxAccel*Math.abs(r))*Math.sign(r);Math.abs(this.v)>Math.abs(o)&&(this.v=o),this.p+=this.v*t,(r>0&&this.p>this.raw||r<0&&this.p<this.raw)&&(this.p=this.raw,this.v=0),this.jumping&&Math.abs(this.raw-this.p)<.002&&(this.jumping=!1)}Math.abs(this.raw-this.p)<1e-5&&(this.p=this.raw,this.v=0)}lock(){this.locked=!0,this.lockY=window.scrollY,this.lockRaw=this.raw,this.accum=0,document.documentElement.classList.add("scroll-locked")}unlock(){this.locked=!1,this.accum=0,this.touchY=null,document.documentElement.classList.remove("scroll-locked"),window.scrollTo(0,this.lockY)}jumpTo(t){this.jumping=!0,this.scrollToProgress(t)}scrollToProgress(t,e=!1){window.scrollTo({top:t*this.maxScroll(),behavior:e?"smooth":"instant"}),this.capture&&(this.read(),this.p=this.raw)}}class gE{constructor(t){rt(this,"raw",{x:.35,y:-.1});rt(this,"smooth",{x:.35,y:-.1});rt(this,"hasMouse",!1);rt(this,"aiming",!1);rt(this,"exploreMode",!1);rt(this,"touchMode","longpress");rt(this,"lastInput",0);rt(this,"capture",!1);rt(this,"pressTimer",0);rt(this,"pressStart",null);rt(this,"lastTouch",null);rt(this,"onTap",null);rt(this,"onMove",null);window.addEventListener("pointermove",e=>{var i;e.pointerType==="mouse"&&(this.hasMouse=!0,this.set(e.clientX,e.clientY),(i=this.onMove)==null||i.call(this,e.clientX,e.clientY))}),window.addEventListener("mouseleave",()=>{}),t.addEventListener("touchstart",e=>this.touchStart(e),{passive:!0}),t.addEventListener("touchmove",e=>this.touchMove(e),{passive:!1}),t.addEventListener("touchend",()=>this.touchEnd(),{passive:!0}),t.addEventListener("touchcancel",()=>this.touchEnd(),{passive:!0})}set(t,e){this.raw.x=t/window.innerWidth*2-1,this.raw.y=-(e/window.innerHeight*2-1),this.lastInput=performance.now()}touchStart(t){const e=t.touches[0];if(e){if(this.pressStart={x:e.clientX,y:e.clientY},this.lastTouch={...this.pressStart},this.exploreMode){this.aiming=!0,this.set(e.clientX,e.clientY);return}window.clearTimeout(this.pressTimer),this.pressTimer=window.setTimeout(()=>{this.pressStart&&(this.aiming=!0,this.set(this.pressStart.x,this.pressStart.y),document.documentElement.classList.add("aiming"))},350)}}touchMove(t){const e=t.touches[0];if(!(!e||!this.pressStart)){if(this.lastTouch={x:e.clientX,y:e.clientY},this.aiming){t.preventDefault(),this.set(e.clientX,e.clientY);return}Math.hypot(e.clientX-this.pressStart.x,e.clientY-this.pressStart.y)>8&&(window.clearTimeout(this.pressTimer),this.pressStart=null)}}touchEnd(){var s;window.clearTimeout(this.pressTimer);const t=this.pressStart,e=this.lastTouch,i=!!t&&!!e&&Math.hypot(e.x-t.x,e.y-t.y)<10;t&&i&&(!this.aiming||this.exploreMode)&&((s=this.onTap)==null||s.call(this,t.x,t.y)),this.pressStart=null,this.exploreMode||(this.aiming=!1,document.documentElement.classList.remove("aiming"))}setExplore(t){this.exploreMode=t,this.aiming=!1,document.documentElement.classList.toggle("explore",t)}update(t,e){const i=performance.now()-this.lastInput>3e3;if(!this.hasMouse&&i&&!this.aiming&&!this.capture&&(this.raw.x=.25+.45*Math.sin(e*.35),this.raw.y=-.05+.25*Math.sin(e*.23+1.3)),this.capture){this.smooth.x=this.raw.x,this.smooth.y=this.raw.y;return}const s=pa(9,t);this.smooth.x+=(this.raw.x-this.smooth.x)*s,this.smooth.y+=(this.raw.y-this.smooth.y)*s}}class vE{constructor(){rt(this,"state","IDLE");rt(this,"weight",0);rt(this,"lin",0);rt(this,"current",null);rt(this,"queued",null);rt(this,"stillTime",0);rt(this,"log",[]);rt(this,"onEnterFocus",null);rt(this,"onFocused",null);rt(this,"onExitStart",null);rt(this,"onExited",null);rt(this,"ignoredClicks",0)}set(t){t!==this.state&&(this.log.push(`${this.state}→${t}`),this.log.length>60&&this.log.shift(),this.state=t)}get focusing(){return this.state==="FOCUS_ENTERING"||this.state==="FOCUS"||this.state==="FOCUS_EXITING"}tick(t,e,i,s){var a,c;if(this.state==="FOCUS_ENTERING"){this.lin=Math.min(1,this.lin+t/1.4),this.weight=Yf(this.lin),this.lin>=1&&(this.set("FOCUS"),this.current&&((a=this.onFocused)==null||a.call(this,this.current)));return}if(this.state==="FOCUS"){this.weight=1;return}if(this.state==="FOCUS_EXITING"){if(this.lin=Math.max(0,this.lin-t/1.1),this.weight=Yf(this.lin),this.lin<=0){this.current=null,(c=this.onExited)==null||c.call(this);const l=this.queued;this.queued=null,this.set("IDLE"),l&&this.enter(l)}return}if(this.weight=0,i){this.set("SCENE_TRANSITION");return}if(e>.02){this.stillTime=0,this.set("SCROLL_NAV");return}this.stillTime+=t,!(this.state==="SCROLL_NAV"&&this.stillTime<.3)&&this.set(s?"HOVER":"IDLE")}request(t,e){var i;return this.state==="SCENE_TRANSITION"||this.state==="SCROLL_NAV"&&e>.08?(this.ignoredClicks++,"ignored"):this.state==="FOCUS_ENTERING"?(this.ignoredClicks++,"ignored"):this.state==="FOCUS"?((i=this.current)==null?void 0:i.id)===t.id?"ignored":(this.queued=t,this.exit(),"queued"):this.state==="FOCUS_EXITING"?this.queued?(this.ignoredClicks++,"ignored"):(this.queued=t,"queued"):(this.enter(t),"enter")}enter(t){var e;this.current=t,this.lin=0,this.set("FOCUS_ENTERING"),(e=this.onEnterFocus)==null||e.call(this,t)}exit(){var t;this.state!=="FOCUS"&&this.state!=="FOCUS_ENTERING"||(this.set("FOCUS_EXITING"),(t=this.onExitStart)==null||t.call(this))}snap(){var t,e;this.state==="FOCUS_ENTERING"?(this.lin=1,this.weight=1,this.set("FOCUS"),this.current&&((t=this.onFocused)==null||t.call(this,this.current))):this.state==="FOCUS_EXITING"&&(this.lin=0,this.weight=0,this.current=null,(e=this.onExited)==null||e.call(this),this.set("IDLE"))}}const Gn=new Uint8Array(512),ao=new Float32Array(256*3);(function(t=1337){let e=t>>>0;const i=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=Array.from({length:256},(r,o)=>o);for(let r=255;r>0;r--){const o=Math.floor(i()*(r+1));[s[r],s[o]]=[s[o],s[r]]}for(let r=0;r<512;r++)Gn[r]=s[r&255];for(let r=0;r<256;r++){const o=i()*2-1,a=i()*Math.PI*2,c=Math.sqrt(1-o*o);ao[r*3]=c*Math.cos(a),ao[r*3+1]=c*Math.sin(a),ao[r*3+2]=o}})();const Ul=n=>n*n*n*(n*(n*6-15)+10);function Ts(n,t,e,i){const s=n*3;return ao[s]*t+ao[s+1]*e+ao[s+2]*i}function De(n,t,e){const i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=n-i,a=t-s,c=e-r,l=i&255,h=s&255,u=r&255,f=Ul(o),d=Ul(a),A=Ul(c),g=Gn[l]+h,m=Gn[g]+u,p=Gn[g+1]+u,C=Gn[l+1]+h,x=Gn[C]+u,v=Gn[C+1]+u,y=(M,S,B)=>M+(S-M)*B;return y(y(y(Ts(Gn[m],o,a,c),Ts(Gn[x],o-1,a,c),f),y(Ts(Gn[p],o,a-1,c),Ts(Gn[v],o-1,a-1,c),f),d),y(y(Ts(Gn[m+1],o,a,c-1),Ts(Gn[x+1],o-1,a,c-1),f),y(Ts(Gn[p+1],o,a-1,c-1),Ts(Gn[v+1],o-1,a-1,c-1),f),d),A)*1.6}function Kt(n,t,e,i=4,s=2.03,r=.5){let o=0,a=1,c=1,l=0;for(let h=0;h<i;h++)o+=a*De(n*c+h*31.7,t*c,e*c),l+=a,a*=r,c*=s;return o/l}function xr(n,t,e,i=3){let s=0,r=1,o=1,a=0;for(let c=0;c<i;c++)s+=r*(1-Math.abs(De(n*o,t*o+c*13.1,e*o))),a+=r,r*=.5,o*=2.1;return s/a}function zt(n){let t=Math.imul(n|0,374761393)^1540483477;return t=Math.imul(t^t>>>15,2246822519),t^=t>>>13,(t>>>0)/4294967296}function ti(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const us=(n,t,e)=>n<t?t:n>e?e:n,Ct=(n,t,e)=>{const i=us((e-n)/(t-n),0,1);return i*i*(3-2*i)},Vt={hw:24,zNear:0,zFar:-180,ceil:46,floor:-120},ps=[-18,0,16],Ve={depth:2.8,thick:.62},Ce={half:1.5,out:1.2,door:{half:.55,h:2.3,depth:2.6}},nn=20,Wi=9,_o=[{y0:-34.2,rows:8},{y0:-17.3,rows:9},{y0:.45,rows:8},{y0:16.45,rows:7}],ks={yMin:-34.8,yMax:29.8},Ys={w:2.4,h:1.8,chamfer:.07,e:.025},yo={s0:1.6,cols:7},ni={xs:[-12,12],zs:[-34,-74,-114,-154],half:2.25},Cr=[{z:-37.85,y:16},{z:-77.85,y:0},{z:-117.85,y:-18},{z:-157.85,y:0}].map(n=>({...n,half:1.6,thick:.95})),qt={hw:1.6,h:4.2,z0:0,z1:36},Ze={hw:6,z1:-7.5,thick:.85},$r=[-14,-41,-83,-125,-163].map(n=>({z0:n+3.5,z1:n-3.5,depth:5,hw:3.4})),Be={hw:7,y0:-10,y1:24,z1:-196},Ps={cx:0,cz:-246,r:50,y0:-160,y1:140},pe={h:1.08,inset:.18,post:2};function fA(n,t){const e=ti(7e3+t*31+(n>0?1:0)),i=[];for(let s=0;s<yo.cols;s++){const r=yo.s0+s*Ys.w,o=r+Ys.w,a=1.58+e()*.26,c=(e()-.5)*.06,l=(r+o)/2+c;i.push({s0:r,s1:o,m0:l-a/2,m1:l+a/2})}return i}function dA(n,t){const e=ti(9100+t*5+(n>0?3:0)),i=_o[t],s=[];for(let r=0;r<i.rows;r++){const o=i.y0+r*Ys.h,a=o+Ys.h,c=1+e()*.2,l=.05+(e()-.5)*.06,h=(o+a)/2+l;s.push({y0:o,y1:a,m0:h-c/2,m1:h+c/2})}return s}function Ma(n){return{origin:new R(n*Vt.hw,0,0),a:new R(0,0,-1),b:new R(0,1,0),h:new R(-n,0,0)}}const xE=[0,8,17,25],Jf=32*yo.cols,Xo=(n,t,e,i,s)=>(n>0?0:Wi*Jf)+t*Jf+(xE[e]+i)*yo.cols+s,EE=(n,t,e)=>t>0&&t<Wi&&zt(t*7+(n>0?1:2)*131+e*3)<.45;function _E(){var t;const n=[];for(const e of[1,-1])for(let i=0;i<Wi;i++){const s=fA(e,i);for(let r=0;r<_o.length;r++)dA(e,r).forEach((a,c)=>s.forEach((l,h)=>{const u=n.length,f=zt(u*7+3),d=zt(u*13+11),A=i*nn+(l.s0+l.s1)/2,g=(a.y0+a.y1)/2,m=De(A*.012+e*40,g*.3,3.3)+.25*De(A*.06,g*.5,9.1),p=De(A*.07+e*17,g*.1,7.7)+.35*De(A*.3,g*.3,2.2),C=De(A*.05+e*5,g*.22,4.4),x=m>.1?3:p>.66?2:C>.42&&f<.55?1:f<.02?2:f<.06?1:0,v=x===2?.75:.3+d*.26,y=Ys.e,M=i*nn+l.m0+y,S=i*nn+l.m1-y,B=a.m0+y,E=a.m1-y,_=Ma(e),T=_.origin.clone().addScaledVector(_.a,(M+S)/2).addScaledVector(_.b,(B+E)/2).addScaledVector(_.h,-v);n.push({id:u,side:e,seg:i,band:r,row:c,col:h,kind:x,seed:zt(u*101+5),depth:v,center:T,normal:_.h.clone(),w:S-M,h:E-B,s0:M,s1:S,y0:B,y1:E,pin:x===0&&zt(u*29+1)<.14,mergeNext:!1,master:u,span:null,tilt:[(zt(u*41+7)-.5)*.05,(zt(u*43+9)-.5)*.04]})}))}yE(n);for(let e=0;e<n.length-1;e++){const i=n[e],s=n[e+1];i.kind===1&&s.kind===1&&!i.span&&!s.span&&i.col<yo.cols-1&&s.seg===i.seg&&s.row===i.row&&s.band===i.band&&!((t=n[e-1])!=null&&t.mergeNext)&&zt(i.id*59+3)<.7&&(i.mergeNext=!0,s.depth=i.depth,s.tilt=[0,i.tilt[1]],i.tilt=[0,i.tilt[1]])}return n}const Fl=[[3,2,1],[2,2,1.6],[2,1,2.2],[1,2,1.4],[3,1,1.2],[4,2,.5]];function yE(n){const t=yo.cols;for(const e of[1,-1])for(let i=0;i<Wi;i++)for(let s=0;s<_o.length;s++){const r=_o[s].rows,o=Xo(e,i,s,0,0),a=(A,g)=>n[o+A*t+g];if(zt(i*131+s*17+(e>0?5:9))<.11){for(let A=0;A<r*t;A++)n[o+A].kind!==2&&(n[o+A].kind=3);continue}const l=De(i*.53+e*7.1,s*.77+.3,2.9),h=ME((s===2?.62:s===1?.55:.36)+l*.35,.08,.9),u=ti(4400+i*97+s*13+(e>0?1:0)),f=new Uint8Array(r*t),d=Fl.reduce((A,g)=>A+g[2],0);for(let A=0;A<r;A++)for(let g=0;g<t;g++){if(f[A*t+g]||u()>h*.75)continue;let m=u()*d,p=Fl[0];for(const E of Fl)if(m-=E[2],m<=0){p=E;break}const[C,x]=p;if(g+C>t||A+x>r)continue;let v=!0;for(let E=0;E<x&&v;E++)for(let _=0;_<C;_++){const T=a(A+E,g+_);if(f[(A+E)*t+g+_]||T.kind!==0&&T.kind!==1){v=!1;break}}if(!v)continue;const y=a(A,g),M=a(A+x-1,g+C-1);for(let E=0;E<x;E++)for(let _=0;_<C;_++){f[(A+E)*t+g+_]=1;const T=a(A+E,g+_);T!==y&&(T.kind=4,T.master=y.id,T.pin=!1)}const S=u();y.kind=S<.08?2:S<.16?1:0,y.span=[g,g+C-1,A,A+x-1],y.s0=Math.min(y.s0,M.s0),y.s1=Math.max(y.s1,M.s1),y.y0=Math.min(y.y0,M.y0),y.y1=Math.max(y.y1,M.y1),y.w=y.s1-y.s0,y.h=y.y1-y.y0,y.depth=y.kind===2?.9:.42+u()*.3,y.tilt=[(u()-.5)*.02,(u()-.5)*.02],y.pin=y.kind===0&&u()<.3;const B=Ma(e);y.center=B.origin.clone().addScaledVector(B.a,(y.s0+y.s1)/2).addScaledVector(B.b,(y.y0+y.y1)/2).addScaledVector(B.h,-y.depth)}}}const ME=(n,t,e)=>Math.max(t,Math.min(e,n));function CE(){const n=[],t=(a,c,l,h,u,f,d)=>n.push({name:a,min:new R(Math.min(c,u),Math.min(l,f),Math.min(h,d)),max:new R(Math.max(c,u),Math.max(l,f),Math.max(h,d))}),{hw:e,zNear:i,zFar:s,ceil:r,floor:o}=Vt;t("wallR",e,o,s,e+4,r,i),t("wallL",-e-4,o,s,-e,r,i),t("ceiling",-e,r,s,e,r+4,i),t("endNearL",-e,o,i,-1.6,r,i+4),t("endNearR",qt.hw,o,i,e,r,i+4),t("endNearTop",-1.6,qt.h,i,qt.hw,r,i+4),t("passL",-1.6-3,0,0,-1.6,qt.h,qt.z1),t("passR",qt.hw,0,0,qt.hw+3,qt.h,qt.z1),t("passTop",-1.6,qt.h,0,qt.hw,qt.h+3,qt.z1),t("passFloor",-1.6,-1,0,qt.hw,0,qt.z1),t("passEnd",-1.6,0,qt.z1,qt.hw,qt.h,qt.z1+2),t("endFarL",-e,o,s-4,-7,r,s),t("endFarR",Be.hw,o,s-4,e,r,s),t("landing",-6,-.85,Ze.z1,Ze.hw,0,i);for(const a of ps)t(`ledgeR${a}`,e-Ve.depth,a-Ve.thick,s,e,a,i),t(`ledgeL${a}`,-e,a-Ve.thick,s,-e+Ve.depth,a,i);t("ledgeNear0",-e,-.62,-2.8,e,0,i);for(let a=1;a<Wi;a++)for(const c of[1,-1]){const l=-a*nn;t(`pil${c}${a}`,c*(e-Ce.out),o,l-Ce.half,c*e,r,l+Ce.half)}for(const a of ni.xs)for(const c of ni.zs)t(`pier${a}${c}`,a-ni.half,o,c-ni.half,a+ni.half,r,c+ni.half);for(const a of Cr)t(`bridge${a.z}`,-e,a.y-a.thick,a.z-a.half,e,a.y,a.z+a.half);for(const a of ps)for(const c of[1,-1]){const l=c*(e-Ve.depth+pe.inset);t(`railW${c}${a}`,l-.04,a,s,l+.04,a+pe.h,-2.8)}for(const a of Cr)for(const c of[-1,1]){const l=a.z+c*(a.half-pe.inset);t(`railB${a.z}${c}`,-e+Ve.depth,a.y,l-.04,e-Ve.depth,a.y+pe.h,l+.04)}for(const a of[1,-1])t(`railNear${a}`,a*Ze.hw,0,-2.8+pe.inset-.04,a*(e-Ve.depth+pe.inset),pe.h,-2.8+pe.inset+.04);return t("railLandL",-6+pe.inset-.04,0,Ze.z1,-6+pe.inset+.04,pe.h,-2.8),t("railLandR",Ze.hw-pe.inset-.04,0,Ze.z1,Ze.hw-pe.inset+.04,pe.h,-2.8),t("railLandF",-6,0,Ze.z1+pe.inset-.04,Ze.hw,pe.h,Ze.z1+pe.inset+.04),n}const Kf=new R;function Jo(n,t,e,i=400){let s=i,r=null;for(const o of n){let a=0,c=s;for(let l=0;l<3;l++){const h=t.getComponent(l),u=e.getComponent(l),f=o.min.getComponent(l),d=o.max.getComponent(l);if(Math.abs(u)<1e-9){if(h<f||h>d){a=1/0;break}continue}let A=(f-h)/u,g=(d-h)/u;if(A>g){const m=A;A=g,g=m}if(a=Math.max(a,A),c=Math.min(c,g),a>c)break}a<=c&&a<s&&(s=a,r=o)}return{t:s,box:r}}function SE(n,t){let e=1/0,i="";for(const s of n){Kf.set(Math.max(s.min.x-t.x,0,t.x-s.max.x),Math.max(s.min.y-t.y,0,t.y-s.max.y),Math.max(s.min.z-t.z,0,t.z-s.max.z));const r=Kf.length();r<e&&(e=r,i=s.name)}return{d:e,name:i}}class IE{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const i=this.workersResolve[t];if(i&&i(e),this.queue.length){const{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{const s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=i,this.workers[s].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const wE=0,jf=2,bE=1,Zf=2,BE=0,TE=1,RE=10,DE=0,AA=9,pA=15,mA=16,gA=22,vA=37,xA=43,EA=76,_A=83,yA=97,MA=100,CA=103,SA=109,IA=165,wA=166,pu=1000066e3;class PE{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class zo{constructor(t,e,i,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=s,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const i=this._offset;let s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,s)}}const On=[171,75,84,88,32,50,48,187,13,10,26,10];function $f(n){return new TextDecoder().decode(n)}function LE(n){const t=new Uint8Array(n.buffer,n.byteOffset,On.length);if(t[0]!==On[0]||t[1]!==On[1]||t[2]!==On[2]||t[3]!==On[3]||t[4]!==On[4]||t[5]!==On[5]||t[6]!==On[6]||t[7]!==On[7]||t[8]!==On[8]||t[9]!==On[9]||t[10]!==On[10]||t[11]!==On[11])throw new Error("Missing KTX 2.0 identifier.");const e=new PE,i=17*Uint32Array.BYTES_PER_ELEMENT,s=new zo(n,On.length,i,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32();const r=s._nextUint32();e.supercompressionScheme=s._nextUint32();const o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),l=s._nextUint32(),h=s._nextUint64(),u=s._nextUint64(),f=new zo(n,On.length+i,3*r*8,!0);for(let U=0;U<r;U++)e.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});const d=new zo(n,o,a,!0),A={vendorId:d._skip(4)._nextUint16(),descriptorType:d._nextUint16(),versionNumber:d._nextUint16(),descriptorBlockSize:d._nextUint16(),colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},g=(A.descriptorBlockSize/4-6)/4;for(let U=0;U<g;U++){const D={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&D.channelType?(D.sampleLower=d._nextInt32(),D.sampleUpper=d._nextInt32()):(D.sampleLower=d._nextUint32(),D.sampleUpper=d._nextUint32()),A.samples[U]=D}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(A);const m=new zo(n,c,l,!0);for(;m._offset<l;){const U=m._nextUint32(),D=m._scan(U),V=$f(D);if(e.keyValue[V]=m._nextUint8Array(U-D.byteLength-1),V.match(/^ktx/i)){const K=$f(e.keyValue[V]);e.keyValue[V]=K.substring(0,K.lastIndexOf("\0"))}m._skip(U%4?4-U%4:0)}if(u<=0)return e;const p=new zo(n,h,u,!0),C=p._nextUint16(),x=p._nextUint16(),v=p._nextUint32(),y=p._nextUint32(),M=p._nextUint32(),S=p._nextUint32(),B=[];for(let U=0;U<r;U++)B.push({imageFlags:p._nextUint32(),rgbSliceByteOffset:p._nextUint32(),rgbSliceByteLength:p._nextUint32(),alphaSliceByteOffset:p._nextUint32(),alphaSliceByteLength:p._nextUint32()});const E=h+p._offset,_=E+v,T=_+y,z=T+M,G=new Uint8Array(n.buffer,n.byteOffset+E,v),J=new Uint8Array(n.buffer,n.byteOffset+_,y),Z=new Uint8Array(n.buffer,n.byteOffset+T,M),Y=new Uint8Array(n.buffer,n.byteOffset+z,S);return e.globalData={endpointCount:C,selectorCount:x,imageDescs:B,endpointsData:G,selectorsData:J,tablesData:Z,extendedData:Y},e}let Nl,is,Lh;const Ql={env:{emscripten_notify_memory_growth:function(n){Lh=new Uint8Array(is.exports.memory.buffer)}}};class UE{init(){return Nl||(Nl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+td).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Ql)).then(this._init):WebAssembly.instantiate(Buffer.from(td,"base64"),Ql).then(this._init),Nl)}_init(t){is=t.instance,Ql.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!is)throw new Error("ZSTDDecoder: Await .init() before decoding.");const i=t.byteLength,s=is.exports.malloc(i);Lh.set(t,s),e=e||Number(is.exports.ZSTD_findDecompressedSize(s,i));const r=is.exports.malloc(e),o=is.exports.ZSTD_decompress(r,e,s,i),a=Lh.slice(r,r+o);return is.exports.free(s),is.exports.free(r),a}}const td="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",FE="display-p3",NE="display-p3-linear",kl=new WeakMap;let Ol=0,zl;class Ai extends ya{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new IE,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new Rl(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),i=new Rl(this.manager);i.setPath(this.transcoderPath),i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials);const s=i.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,s]).then(([r,o])=>{const a=Ai.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(Ai.EngineFormat),"let _EngineType = "+JSON.stringify(Ai.EngineType),"let _TranscoderFormat = "+JSON.stringify(Ai.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Ai.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),Ol>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ol++}return this.transcoderPending}load(t,e,i,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new Rl(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,s)},i,s)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(kl.has(t))return kl.get(t).promise.then(e).catch(i);this._createTexture(t).then(s=>e?e(s):null).catch(i)}_createTextureFrom(t,e){const{type:i,error:s,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:h}}=t;if(i==="error")return Promise.reject(s);let u;if(e.faceCount===6)u=new wx(r,c,l);else{const f=r[0].mipmaps;u=e.layerCount>1?new Ix(f,o,a,e.layerCount,c,l):new kc(f,o,a,c,l)}return u.minFilter=r[0].mipmaps.length===1?Fn:cs,u.magFilter=Fn,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=bA(e),u.premultiplyAlpha=!!(h&bE),u}async _createTexture(t,e={}){const i=LE(new Uint8Array(t)),s=i.vkFormat===pu&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===DE||s&&!this.workerConfig.astcHDRSupported))return kE(i);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,i));return kl.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ol--,this}}Ai.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Ai.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Ai.EngineFormat={RGBAFormat:dn,RGBA_ASTC_4x4_Format:ua,RGB_BPTC_UNSIGNED_Format:_c,RGBA_BPTC_Format:ta,RGBA_ETC2_EAC_Format:Ec,RGBA_PVRTC_4BPPV1_Format:gc,RGBA_S3TC_DXT5_Format:$o,RGB_ETC1_Format:vc,RGB_ETC2_Format:xc,RGB_PVRTC_4BPPV1_Format:mc,RGBA_S3TC_DXT1_Format:Zo};Ai.EngineType={UnsignedByteType:xn,HalfFloatType:fn,FloatType:Nn};Ai.BasisWorker=function(){let n,t,e;const i=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(A){const g=A.data;switch(g.type){case"init":n=g.config,a(g.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:m,buffers:p,width:C,height:x,hasAlpha:v,format:y,type:M,dfdFlags:S}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:m,width:C,height:x,hasAlpha:v,format:y,type:M,dfdFlags:S}},p)}catch(m){console.error(m),self.postMessage({type:"error",id:g.id,error:m.message})}});break}});function a(A){t=new Promise(g=>{e={wasmBinary:A,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){const g=new e.KTX2File(new Uint8Array(A));function m(){g.close(),g.delete()}if(!g.isValid())throw m(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(g.isUASTC())p=o.UASTC;else if(g.isETC1S())p=o.ETC1S;else if(g.isHDR())p=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const C=g.getWidth(),x=g.getHeight(),v=g.getLayers()||1,y=g.getLevels(),M=g.getFaces(),S=g.getHasAlpha(),B=g.getDFDFlags(),{transcoderFormat:E,engineFormat:_,engineType:T}=u(p,C,x,S);if(!C||!x||!y)throw m(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw m(),new Error("THREE.KTX2Loader: .startTranscoding failed");const z=[],G=[];for(let J=0;J<M;J++){const Z=[];for(let Y=0;Y<y;Y++){const U=[];let D,V;for(let $=0;$<v;$++){const ht=g.getImageLevelInfo(Y,$,J);J===0&&Y===0&&$===0&&(ht.origWidth%4!==0||ht.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?(D=ht.origWidth,V=ht.origHeight):(D=ht.width,V=ht.height);let mt=new Uint8Array(g.getImageTranscodedSizeInBytes(Y,$,0,E));const w=g.transcodeImage(mt,Y,$,J,E,0,-1,-1);if(T===s.HalfFloatType&&(mt=new Uint16Array(mt.buffer,mt.byteOffset,mt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!w)throw m(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(mt)}const K=d(U);Z.push({data:K,width:D,height:V}),G.push(K.buffer)}z.push({mipmaps:Z,width:C,height:x,format:_,type:T})}return m(),{faces:z,buffers:G,width:C,height:x,hasAlpha:S,dfdFlags:B,format:_,type:T}}const l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:l.filter(A=>A.basisFormat.includes(o.ETC1S)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[o.UASTC]:l.filter(A=>A.basisFormat.includes(o.UASTC)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:l.filter(A=>A.basisFormat.includes(o.UASTC_HDR)).sort((A,g)=>A.priorityHDR-g.priorityHDR)};function u(A,g,m,p){const C=h[A];for(let x=0;x<C.length;x++){const v=C[x];if(v.if&&!n[v.if]||!v.basisFormat.includes(A)||p&&v.transcoderFormat.length<2||v.needsPowerOfTwo&&!(f(g)&&f(m)))continue;const y=v.transcoderFormat[p?1:0],M=v.engineFormat[p?1:0],S=v.engineType[0];return{transcoderFormat:y,engineFormat:M,engineType:S}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(A){return A<=2?!0:(A&A-1)===0&&A!==0}function d(A){if(A.length===1)return A[0];let g=0;for(let C=0;C<A.length;C++){const x=A[C];g+=x.byteLength}const m=new Uint8Array(g);let p=0;for(let C=0;C<A.length;C++){const x=A[C];m.set(x,p),p+=x.byteLength}return m}};const QE=new Set([dn,pr,ls]),Gl={[SA]:dn,[yA]:dn,[vA]:dn,[xA]:dn,[CA]:pr,[_A]:pr,[mA]:pr,[gA]:pr,[MA]:ls,[EA]:ls,[pA]:ls,[AA]:ls,[pu]:ua,[wA]:fa,[IA]:fa},Hl={[SA]:Nn,[yA]:fn,[vA]:xn,[xA]:xn,[CA]:Nn,[_A]:fn,[mA]:xn,[gA]:xn,[MA]:Nn,[EA]:fn,[pA]:xn,[AA]:xn,[pu]:fn,[wA]:xn,[IA]:xn};async function kE(n){const{vkFormat:t}=n;if(Gl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;n.supercompressionScheme===jf&&(zl||(zl=new Promise(async r=>{const o=new UE;await o.init(),r(o)})),e=await zl);const i=[];for(let r=0;r<n.levels.length;r++){const o=Math.max(1,n.pixelWidth>>r),a=Math.max(1,n.pixelHeight>>r),c=n.pixelDepth?Math.max(1,n.pixelDepth>>r):0,l=n.levels[r];let h;if(n.supercompressionScheme===wE)h=l.levelData;else if(n.supercompressionScheme===jf)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;Hl[t]===Nn?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Hl[t]===fn?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):u=h,i.push({data:u,width:o,height:a,depth:c})}let s;if(QE.has(Gl[t]))s=n.pixelDepth===0?new Ea(i[0].data,n.pixelWidth,n.pixelHeight):new Yd(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth);else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new kc(i,n.pixelWidth,n.pixelHeight)}return s.mipmaps=i,s.type=Hl[t],s.format=Gl[t],s.colorSpace=bA(n),s.needsUpdate=!0,Promise.resolve(s)}function bA(n){const t=n.dataFormatDescriptor[0];return t.colorPrimaries===TE?t.transferFunction===Zf?$n:Sr:t.colorPrimaries===RE?t.transferFunction===Zf?FE:NE:(t.colorPrimaries===BE||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),si)}function Os(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967295}function OE(n,t,e,i){const s=Math.floor(n),r=Math.floor(t),o=n-s,a=t-r,c=o*o*(3-2*o),l=a*a*(3-2*a),h=g=>(g%e+e)%e,u=Os(h(s),h(r),i),f=Os(h(s+1),h(r),i),d=Os(h(s),h(r+1),i),A=Os(h(s+1),h(r+1),i);return u+(f-u)*c+(d-u)*l+(u-f-d+A)*c*l}function Xn(n,t,e,i,s){let r=0,o=.5,a=1,c=0;for(let l=0;l<i;l++)r+=o*OE(n*e*a,t*e*a,e*a,s+l*17),c+=o,o*=.5,a*=2;return r/c}function ed(n,t,e,i){const s=n*e,r=t*e,o=Math.floor(s),a=Math.floor(r);let c=9,l=9,h=0,u=0;for(let d=-1;d<=1;d++)for(let A=-1;A<=1;A++){const g=o+A,m=a+d,p=(g%e+e)%e,C=(m%e+e)%e,x=g+Os(p,C,i),v=m+Os(p,C,i+1),y=Math.hypot(x-s,v-r),M=Os(p,C,i+2);y<c?(l=c,u=h,c=y,h=M):y<l&&(l=y,u=M)}const f=Os(Math.floor(Math.min(h,u)*9973),Math.floor(Math.max(h,u)*9973),i+5);return{e:l-c,id:h,border:f}}function Vl(n,t,e){const i=new Ea(n,t,e,dn);return i.wrapS=i.wrapT=la,i.magFilter=Fn,i.minFilter=cs,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function zE(n){const t=performance.now(),e=new Float32Array(n*n),i=new Uint8Array(n*n*4);for(let u=0;u<n;u++)for(let f=0;f<n;f++){const d=f/n,A=u/n,g=Xn(d,A,5,6,1),m=Xn(d,A,40,3,7),p=Math.max(0,.32-Xn(d,A,64,2,31))*3,C=ed(d+.04*Xn(d,A,6,2,41),A+.04*Xn(d,A,6,2,43),6,5),x=Xn(d,A,3,2,21),v=.006+.012*Xn(d,A,12,2,51),y=Math.max(0,1-C.e/v)*(x>.6?Math.min(1,(x-.6)*6):0)*(C.border>.72?1:0),M=ed(d,A,14,9),S=Math.max(0,1-M.e/.006)*(Xn(d,A,5,2,61)>.66?.5:0)*(M.border>.6?1:0),B=(.5+.5*Math.sin((d*2+A)*Math.PI*2*22+Xn(d,A,9,2,9)*7))*Math.max(0,Xn(d,A,4,2,77)-.45)*2,E=g*.75+m*.08+B*.045-p*.1-y*.16-S*.06;e[u*n+f]=E;const _=(u*n+f)*4;i[_+1]=Math.min(255,(.7+.24*m+p*.1-y*.05)*255),i[_+2]=Math.max(0,Math.min(255,(.76+.34*(g-.5)+.12*m-p*.25-y*.18+(C.id-.5)*.06)*255)),i[_+3]=Math.min(255,Math.max(y,S)*255)}const s=Math.max(2,n>>6),r=new Float32Array(n*n),o=new Float32Array(n*n);for(let u=0;u<n;u++){let f=0;for(let d=-s;d<=s;d++)f+=e[u*n+(d+n)%n];for(let d=0;d<n;d++)r[u*n+d]=f/(2*s+1),f+=e[u*n+(d+s+1)%n]-e[u*n+(d-s+n)%n]}for(let u=0;u<n;u++){let f=0;for(let d=-s;d<=s;d++)f+=r[(d+n)%n*n+u];for(let d=0;d<n;d++)o[d*n+u]=f/(2*s+1),f+=r[(d+s+1)%n*n+u]-r[(d-s+n)%n*n+u]}for(let u=0;u<n*n;u++)i[u*4]=Math.max(0,Math.min(255,(.86+(e[u]-o[u])*2.4)*255));const a=new Uint8Array(n*n*4),c=n/56;for(let u=0;u<n;u++)for(let f=0;f<n;f++){const d=e[u*n+(f-1+n)%n],A=e[u*n+(f+1)%n],g=e[(u-1+n)%n*n+f],m=e[(u+1)%n*n+f];let p=(d-A)*c,C=(g-m)*c,x=1;const v=Math.hypot(p,C,x);p/=v,C/=v,x/=v;const y=(u*n+f)*4;a[y]=(p*.5+.5)*255,a[y+1]=(C*.5+.5)*255,a[y+2]=(x*.5+.5)*255,a[y+3]=255}const l=256,h=new Uint8Array(l*l*4);for(let u=0;u<l;u++)for(let f=0;f<l;f++){const d=f/l,A=u/l,g=(u*l+f)*4;h[g]=Xn(d,A,4,4,101)*255,h[g+1]=Xn(d,A,8,4,202)*255,h[g+2]=Xn(d,A,16,3,303)*255,h[g+3]=Xn(d,A,2,4,404)*255}return{orm:Vl(i,n,n),normal:Vl(a,n,n),noise:Vl(h,l,l),size:n,ms:performance.now()-t}}function GE(n,t){const e=Math.min(8,n.capabilities.getMaxAnisotropy()),i=()=>new An,s={kind:"scan",wallA:i(),wallN:i(),floorA:i(),floorN:i(),ready:Promise.resolve()},r=h=>(h.wrapS=h.wrapT=la,h.anisotropy=e,h.needsUpdate=!0,h),o=new Ai().setTranscoderPath("./basis/").detectSupport(n),a=t?"1k":"2k",c=t?"512":"1k",l=Promise.all([`wall_c_${a}`,`wall_n_${c}`,`floor_c_${a}`,`floor_n_${c}`].map(h=>o.loadAsync(`./tex/${h}.ktx2`))).then(([h,u,f,d])=>{h.colorSpace=f.colorSpace=$n,u.colorSpace=d.colorSpace=si,s.wallA=r(h),s.wallN=r(u),s.floorA=r(f),s.floorN=r(d),o.dispose()});return s.ready=l.catch(h=>{console.warn("scan rock set unavailable, using the generated set",(h==null?void 0:h.message)??h),s.kind="gen";const u=new Xx,f=d=>new Promise(A=>u.load(`./tex/${d}.webp`,g=>{g.colorSpace=si,A(r(g))},void 0,()=>{console.warn("rock texture missing",d),A(i())}));return Promise.all(["rock_wall_a","rock_wall_n","rock_floor_a","rock_floor_n"].map(f)).then(([d,A,g,m])=>{s.wallA=d,s.wallN=A,s.floorA=g,s.floorN=m})}),s}const Pn={x0:-56,z0:-300,step:.5,nx:225,nz:641},Us={y0:-170,step:.1,n:3200};function HE(){const n=new Uint16Array(Pn.nx*Pn.nz);for(let i=0;i<Pn.nz;i++)for(let s=0;s<Pn.nx;s++){const r=Pn.x0+s*Pn.step,o=Pn.z0+i*Pn.step;n[i*Pn.nx+s]=sf.toHalfFloat(.6*De(r*.02+5,.3,o*.02)+.15*De(r*.09,1.7,o*.09))}const t=new Uint16Array(Us.n);for(let i=0;i<Us.n;i++){const s=Us.y0+i*Us.step;t[i]=sf.toHalfFloat(.5*De(s*.31,7.7,.5))}const e=(i,s,r)=>{const o=new Ea(i,s,r,ls,fn);return o.minFilter=o.magFilter=Fn,o.wrapS=o.wrapT=as,o.generateMipmaps=!1,o.needsUpdate=!0,o};return{xz:e(n,Pn.nx,Pn.nz),y:e(t,Us.n,1)}}const VE=`
uniform sampler2D tBedXZ; uniform sampler2D tBedY;
float hash1u(int n) {
  uint h = uint(n) * 374761393u ^ 0x5bd1e995u;
  h = (h ^ (h >> 15u)) * 2246822519u; h ^= h >> 13u;
  return float(h) / 4294967296.0;
}
float bedT(vec3 p) {
  vec2 uv = (p.xz - vec2(${Pn.x0.toFixed(1)}, ${Pn.z0.toFixed(1)})) / ${Pn.step.toFixed(2)};
  float yw = p.y + texture2D(tBedXZ, (uv + 0.5) / vec2(${Pn.nx}.0, ${Pn.nz}.0)).r;
  float u = (yw - (${Us.y0.toFixed(1)})) / ${Us.step.toFixed(2)};
  return yw * 1.1 + texture2D(tBedY, vec2((u + 0.5) / ${Us.n}.0, 0.5)).r;
}
float bedHard(float bid) { return hash1u(int(bid) * 7919 + 13); }
`;function WE(n=!0){const t=new Map,e={applied:0,missing:[],on:!1};return{ready:n?Promise.all([fetch("./bake/ao.json").then(r=>r.json()),fetch("./bake/ao.bin").then(r=>r.arrayBuffer())]).then(([r,o])=>{for(const a of r)t.set(`${a.key}#${a.count}`,new Uint8Array(o,a.offset,a.count));e.on=!0}).catch(r=>console.warn("AO bake unavailable, using procedural AO",(r==null?void 0:r.message)??r)):Promise.resolve(),apply:(r,o)=>{if(!e.on)return r;const a=r.attributes.position.count,c=t.get(`${o}#${a}`),l=r.attributes.aAO;if(!c||!l)return e.missing.push(`${o}#${a}`),r;const h=l.array;for(let u=0;u<a;u++)h[u]=c[u]/255*(.7+.3*h[u]);return l.needsUpdate=!0,e.applied++,r},stats:e}}function Ni(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Se;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let A=0;A<d.count;++A)u.push(d.getX(A)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);const A=nd(d);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(A)}}return c}function nd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ge(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let A=0;A<e;A++){const g=h.getComponent(f,A);a.setComponent(f+u,A,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const qE=["slab_long","slab_wide","slab_step"],id=["block_a","block_b"],YE=Vt.hw;function sd(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const Wl=(n,t)=>{const e=(-n%nn+nn)%nn;return Math.min(e,nn-e)<Ce.half+t&&-n>1&&-n<Wi*nn-1};function XE(n){const t=[],e=new ci,i=new qn,s=new R,r=new R,o=(c,l,h,u,f,d,A={})=>{const g=(A.scale??1)*(.85+d()*.3);r.set(g*(.9+d()*.2),g*(.9+d()*.2),g*(.9+d()*.2));const m=c.startsWith("slab");A.lean?(e.set(0,Math.PI/2+(d()-.5)*.3,0),i.setFromEuler(e).premultiply(new qn().setFromAxisAngle(new R(0,0,1),l*(.95+d()*.35)))):(e.set((d()-.5)*(m?.16:.5),d()*6.283,(d()-.5)*(m?.16:.5)),i.setFromEuler(e));const p=c==="chip"?.09:m?.14:.34;s.set(l*(YE-h),u+p*g*(.5-(A.sink??.22))+(A.lean?.2*g:0),f),t.push({v:c,m:new Ot().compose(s.clone(),i.clone(),r.clone()),talus:!!A.talus})},a=c=>{let l=-1/0;for(const h of ps)h<c&&h>l&&(l=h);return l};for(const c of n){if(c.kind!==2)continue;const l=a(c.y0),h=c.y0-l,u=sd(c.id*7919+17),f=-(c.s0+c.s1)/2,d=(c.s1-c.s0)/2;if(zt(c.id*31+2)<.75){const y=1+Math.floor(u()*3);for(let M=0;M<y;M++)o("chip",c.side,-(.12+u()*(c.depth-.25)),c.y0,f+(u()-.5)*2*(d-.2),u,{scale:.9+u()*.5});u()<.35&&o("block_b",c.side,-(.2+u()*.25),c.y0,f+(u()-.5)*(d-.3),u,{scale:.6})}if(!(h>0&&h<14)||zt(c.id*17+9)>.8)continue;const A=.25+h*.05;let g=f+(u()-.5)*2*d;if(Wl(g,.9))continue;const m=u()<.55?qE[Math.floor(u()*3)]:id[Math.floor(u()*2)],p=m.startsWith("slab")&&u()<.3,C=!!c.span,x=C?1.45+u()*.35:h>6?.95:1.15;o(m,c.side,p?.35:.45+u()*.35,l,g,u,{lean:p,scale:x}),C&&o(id[Math.floor(u()*2)],c.side,.6+u()*.5,l,g+(u()-.5)*2*d,u,{scale:1.2+u()*.4});const v=(C?7:3)+Math.floor(u()*3);for(let y=0;y<v;y++){const M=g+(u()-.5)*2*(A+.4);Wl(M,.4)||o(u()<.18?"block_b":"chip",c.side,.2+u()*(.5+A*.4),l,M,u,{scale:.7+u()*.7})}}for(const c of ps)for(const l of[1,-1]){const h=sd((c+50)*131+(l>0?7:3));for(let u=1;u<Wi;u++)for(const f of[-1,1]){if(zt(u*13+c*3+l*5+f)>.6)continue;const d=-u*nn+f*(Ce.half+.3),A=2+Math.floor(h()*4);for(let g=0;g<A;g++)o(h()<.2?"block_b":"chip",l,Ce.out*(.15+h()*.6),c,d+f*h()*.7,h,{scale:.6+h()*.8,talus:!0})}for(let u=-3;u>-Wi*nn+2;u-=.9)De(u*.045+l*9,c*.07,5.5)+.3*De(u*.2,c*.1+l,1.3)<.62||Wl(u,.6)||h()>.55||o("chip",l,.15+h()*.45,c,u+(h()-.5)*.6,h,{scale:.6+h()*.9,talus:!0})}return t}function JE(n){const e=new DataView(n).getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,e))),s=20+e+8,r=a=>{const c=i.accessors[a],l=i.bufferViews[c.bufferView],h=c.count*{SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[c.type],u=s+(l.byteOffset??0)+(c.byteOffset??0),f=n.slice(u,u+h*(c.componentType===5126||c.componentType===5125?4:2));return c.componentType===5126?new Float32Array(f):c.componentType===5125?new Uint32Array(f):new Uint16Array(f)},o={};for(const a of i.nodes){if(a.mesh===void 0)continue;const c=i.meshes[a.mesh].primitives[0],l=new Se;l.setAttribute("position",new ge(r(c.attributes.POSITION),3)),l.setAttribute("normal",new ge(r(c.attributes.NORMAL),3)),l.setAttribute("uv",new ge(r(c.attributes.TEXCOORD_0),2));const h=r(c.indices);l.setIndex(new ge(h instanceof Float32Array?new Uint32Array(h):h,1)),o[a.name]=l}return o}function ql(n,t,e){const i=[];for(const s of t){const r=n[`${s.v}_lod${e}`].clone().applyMatrix4(s.m),o=r.attributes.position.count;r.setAttribute("aAO",new ge(new Float32Array(o).fill(1),1)),r.setAttribute("aRec",new ge(new Float32Array(o*4).fill(-1),4)),r.index.array instanceof Uint16Array&&r.setIndex(new ge(new Uint32Array(r.index.array),1)),i.push(r)}return Ni(i)}const Uh=40;function KE(n,t){const e=new Map,i=new R;for(const r of t){i.setFromMatrixPosition(r.m);const o=Math.floor(-i.z/Uh);let a=e.get(o);a||e.set(o,a=[]),a.push(r)}const s=[];for(const[r,o]of[...e.entries()].sort((a,c)=>a[0]-c[0])){s.push({key:`debris-lod0-${r}`,lod:0,talus:!1,slab:r,geo:ql(n,o,0)});const a=o.filter(l=>!l.talus),c=o.filter(l=>l.talus);a.length&&s.push({key:`debris-lod1-${r}`,lod:1,talus:!1,slab:r,geo:ql(n,a,1)}),c.length&&s.push({key:`debris-lod1-${r}-t`,lod:1,talus:!0,slab:r,geo:ql(n,c,1)})}return s}function jE(n,t){if(!t)return Promise.resolve(null);const e=new Ai().setTranscoderPath("./basis/").detectSupport(n);return Promise.all([fetch("./debris/debris.glb").then(i=>{if(!i.ok)throw new Error(`debris.glb ${i.status}`);return i.arrayBuffer()}),e.loadAsync("./debris/debris_nao.ktx2")]).then(([i,s])=>(s.colorSpace=si,s.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()),s.needsUpdate=!0,{kit:JE(i),nao:s})).catch(i=>(console.warn("debris kit unavailable",(i==null?void 0:i.message)??i),null)).finally(()=>e.dispose())}function ZE(n,t){const e=new xo({color:16777215,metalness:.4,roughness:.7,envMap:n,envMapIntensity:.35});return e.onBeforeCompile=i=>{i.uniforms.tORM={value:t},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMW; varying vec3 vNW;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w = vec4(transformed, 1.0); vec3 nn = objectNormal;
#ifdef USE_INSTANCING
w = instanceMatrix * w; nn = mat3(instanceMatrix) * nn;
#endif
vMW = (modelMatrix * w).xyz; vNW = normalize(mat3(modelMatrix) * nn); }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMW; varying vec3 vNW; uniform sampler2D tORM; float gRust; float gSteel;`).replace("#include <map_fragment>",`#include <map_fragment>
{
  vec3 n = normalize(vNW);
  // triplanar-ish lookup: pick the plane the face lies in, so streaks run down vertical faces
  vec2 uvV = abs(n.x) > abs(n.z) ? vMW.zy : vMW.xy;
  vec2 uvH = vMW.xz;
  float up = smoothstep(0.35, 0.9, n.y);
  float big = texture2D(tORM, (abs(n.y) > 0.6 ? uvH : uvV) * 0.11 + 0.37).b;
  float fine = texture2D(tORM, (abs(n.y) > 0.6 ? uvH : uvV) * 1.7).g;
  float streak = texture2D(tORM, vec2(uvV.x * 0.9, uvV.y * 0.045 + 0.2)).b; // stretched vertically: run-off
  float rust = smoothstep(0.6, 0.86, big * 0.6 + fine * 0.25 + up * 0.18 + streak * 0.3 * (1.0 - up));
  float steel = smoothstep(0.82, 0.95, fine + 0.15 * (1.0 - big)) * (1.0 - rust);
  vec3 paint = vec3(0.05, 0.052, 0.05) * (0.8 + 0.4 * fine);
  vec3 rustC = mix(vec3(0.075, 0.042, 0.025), vec3(0.15, 0.075, 0.038), fine) * (0.75 + 0.4 * streak);
  vec3 steelC = vec3(0.3, 0.29, 0.27);
  // decks and treads: riveted plates (1.2 x 0.6 m) laid in courses, each weathered on its own, with dark seams and
  // a raised-pattern wear line where boots went; a bare plank of one colour is what made the walkways read as plastic
  if (up > 0.5) {
    vec2 q = uvH / vec2(1.2, 0.6); q.x += 0.5 * mod(floor(q.y), 2.0);
    vec2 cell = floor(q), f = fract(q);
    float hcell = fract(sin(dot(cell, vec2(41.3, 289.1))) * 43758.5);
    float seam = smoothstep(0.0, 0.035, min(min(f.x, 1.0 - f.x) * 1.2, min(f.y, 1.0 - f.y) * 0.6));
    rust = clamp(rust + (hcell - 0.5) * 0.7, 0.0, 1.0);
    float tread = step(0.5, fract((uvH.x + uvH.y) * 9.0)) * step(0.5, fract((uvH.x - uvH.y) * 9.0));
    steel = max(steel, tread * 0.35 * (1.0 - rust) * up);
    diffuseColor.rgb = mix(mix(paint, rustC, rust), steelC, steel) * mix(0.35, 1.0, seam) * (0.8 + 0.4 * hcell);
  } else {
    diffuseColor.rgb = mix(mix(paint, rustC, rust), steelC, steel);
  }
  gRust = rust; gSteel = steel;
}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(mix(0.62, 0.93, gRust), 0.38, gSteel);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(mix(0.25, 0.0, gRust), 0.95, gSteel);")},e.customProgramCacheKey=()=>"strata-iron-v3",e}const $E=new St(1,.47,.1),BA=`
// Diffuse sky that enters through the ceiling openings: strongest high up and under the five wells, fading into the
// abyss. Light from the openings arrives from above and from the hall's centre line, so surfaces facing up or
// facing across the hall take more of it. (Shared with the haze in the atmosphere pass.)
float skyField(vec3 p) {
  // falls off with depth, but light keeps bouncing down the shaft walls: the galleries 30–60 m down stay readable
  float hgt = smoothstep(-150.0, 46.0, p.y);
  float pools = 0.0;
  pools += exp(-pow((p.z + 14.0) / 16.0, 2.0)); pools += exp(-pow((p.z + 41.0) / 16.0, 2.0));
  pools += exp(-pow((p.z + 83.0) / 16.0, 2.0)); pools += exp(-pow((p.z + 125.0) / 16.0, 2.0));
  pools += exp(-pow((p.z + 163.0) / 16.0, 2.0));
  float inHall = smoothstep(4.0, -6.0, p.z) * smoothstep(-200.0, -178.0, p.z);
  return hgt * hgt * 1.2 * (0.4 + 0.8 * min(pools, 1.0)) * inHall;
}
`;function Xs(n,t,e,i){const s=new xo({color:16777215,roughness:.85,metalness:0}),r={tORM:{value:t.wallA},tNrm:{value:t.wallN},tFloorA:{value:t.floorA},tFloorN:{value:t.floorN},tNoise:{value:n.noise},tState:{value:e},tBedXZ:{value:i.xz},tBedY:{value:i.y},uAOPow:{value:1.6},uWetEnv:{value:1},uDbg:{value:0},uScale:{value:.4},uScaleF:{value:1/3},uAlbGain:{value:1},uCav:{value:.9},uNrmStrength:{value:1},uDetail:{value:1},uGold:{value:$E.clone()},uDormant:{value:.035},uGain:{value:1.55},uSelGain:{value:.9},uTime:{value:0},uDirScale:{value:1},uAmbScale:{value:1},uCrack:{value:1},uBore:{value:0},uShaftC:{value:new dt(0,-246)},uShaftY:{value:new dt(-170,150)},uDirY:{value:new dt(30,140)},uShaftK:{value:1.6},uGateTop:{value:new dt(140,49)},uShadowGate:{value:new dt(1e9,0)},uTint:{value:new St(1,1,1)},uSatK:{value:1},uLam:{value:1},uMacro:{value:0},uBasalt:{value:0},uPolish:{value:0},uUpTint:{value:1},uFarAlb:{value:new St(.3,.26,.21)},uFarD:{value:new dt(45,240)},uSkyFill:{value:new St(.55,.6,.68).multiplyScalar(.9)},uBounce:{value:new St(.62,.48,.33).multiplyScalar(.5)},uRadio:{value:new St(.52,.41,.29).multiplyScalar(.3)}},o=()=>{r.tORM.value=t.wallA,r.tNrm.value=t.wallN,r.tFloorA.value=t.floorA,r.tFloorN.value=t.floorN,r.uScale.value=t.kind==="scan"?.5:.4,r.uAlbGain.value=t.kind==="scan"?1.35:1},a=(l,h)=>{o(),t.kind==="scan"&&(l.defines={...l.defines??{},ROCK_SCAN:""}),h&&(l.defines={...l.defines??{},ROCK_DEBRIS:""}),Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aAO; attribute vec4 aRec;
uniform highp sampler2D tState;
varying vec3 vWPos; varying vec3 vWNrm; varying float vAO; varying vec4 vRec; varying float vRecW; varying vec4 vState;
#ifdef ROCK_DEBRIS
varying vec2 vUvD;
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
{
#ifdef ROCK_DEBRIS
  vUvD = uv;
#endif
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vWPos = wp.xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vAO = aAO; vRec = aRec; vRecW = aRec.x >= 0.0 ? 1.0 : 0.0;
  int id = int(max(aRec.x, 0.0) + 0.5);
  vState = aRec.x >= 0.0 ? texelFetch(tState, ivec2(id % 64, id / 64), 0) : vec4(0.0);
}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
#ifdef ROCK_DEBRIS
varying vec2 vUvD; uniform sampler2D tDebNAO;
#endif
varying vec3 vWPos; varying vec3 vWNrm; varying float vAO; varying vec4 vRec; varying float vRecW; varying vec4 vState;
uniform sampler2D tORM; uniform sampler2D tNrm; uniform sampler2D tFloorA; uniform sampler2D tFloorN; uniform sampler2D tNoise;
uniform float uAOPow; uniform float uWetEnv; uniform float uDbg; uniform float uScale; uniform float uScaleF; uniform float uAlbGain; uniform float uCav; uniform float uDetail; uniform float uNrmStrength; uniform vec3 uGold; uniform float uDormant; uniform float uGain; uniform float uSelGain;
uniform float uTime; uniform float uDirScale; uniform float uAmbScale; uniform float uCrack; uniform vec3 uSkyFill; uniform vec3 uBounce; uniform vec3 uRadio; uniform float uBore;
uniform vec2 uShaftC; uniform vec2 uShaftY; uniform vec2 uDirY; uniform float uShaftK; uniform vec2 uShadowGate; uniform vec2 uGateTop; float gLit = 1.0; float gSky = 1.0; uniform vec3 uTint; uniform float uSatK; uniform float uLam; uniform float uMacro; uniform float uBasalt; uniform float uPolish; uniform float uUpTint; uniform vec3 uFarAlb; uniform vec2 uFarD;
${BA}
${VE}
// one scan sample from the wall atlas: lower half hard beds, upper half soft beds. Gradients come from the continuous
// coordinate, so bed offsets and the atlas wrap never pick a wrong mip level.
vec4 atl(sampler2D t, vec2 uv, float hf, vec2 gx, vec2 gy) {
  return textureGrad(t, vec2(uv.x, fract(uv.y) * 0.5 + hf * 0.5), gx * vec2(1.0, 0.5), gy * vec2(1.0, 0.5));
}
vec4 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 h22(vec2 p) { float n = h21(p); return vec2(n, h21(p + n * 17.0)); }
float lowN(vec2 p) { return texture2D(tNoise, p).r; }
vec3 perturbN(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection) {
  vec3 vSigmaX = dFdx(surf_pos); vec3 vSigmaY = dFdy(surf_pos); vec3 vN = surf_norm;
  vec3 R1 = cross(vSigmaY, vN); vec3 R2 = cross(vN, vSigmaX);
  float fDet = dot(vSigmaX, R1) * faceDirection;
  vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
  return normalize(abs(fDet) * surf_norm - vGrad);
}
// distance from p to the iso-line of f nearest to it, in metres (f varies ~linearly)
float isoDist(float f, float k) { float d = abs(fract(f) - 0.5); return (0.5 - d) / max(k, 1e-4); }
// procedural engraving: returns (groove 0..1, centre 0..1 = depth inside the groove, keep = weathering)
vec3 engrave(vec2 p, vec2 size, float seed, float wy) {
  float s1 = fract(seed * 7.13), s2 = fract(seed * 13.7), s3 = fract(seed * 29.3), s4 = fract(seed * 51.1);
  vec2 q = p / size; // 0..1
  float margin = 0.085;
  vec2 dm = min(p, size - p);
  float inside = smoothstep(margin - 0.01, margin + 0.01, min(dm.x, dm.y));
  float g = 0.0, c = 0.0;
  // 1. strata contours: wavy, uneven spacing, broken into runs
  {
    vec2 np = p * (0.55 + s1 * 0.5) + seed * 9.0;
    float warp = (texture2D(tNoise, np * 0.08).g - 0.5) * (0.5 + s2 * 0.9) + (texture2D(tNoise, np * 0.21 + 0.3).b - 0.5) * 0.18;
    float dens = 4.5 + s3 * 5.0; // lines per metre
    float f = (p.y + warp) * dens + (texture2D(tNoise, vec2(p.y * 0.07, seed)).r - 0.5) * 2.0;
    float k = dens * 1.15;
    float w = 0.008 + 0.006 * s4;
    float d = isoDist(f, k);
    float runs = smoothstep(0.38, 0.47, texture2D(tNoise, vec2(p.x * 0.09 + floor(f) * 0.137, floor(f) * 0.071 + seed)).r);
    float gl = (1.0 - smoothstep(w * 0.35, w, d)) * runs * step(0.18, s2 + 0.25);
    c = max(c, gl * (1.0 - d / w));
    g = max(g, gl);
    // tally notches on a few contours
    float lineId = floor(f);
    float notchRow = step(0.82, h21(vec2(lineId, seed * 31.0)));
    float nx = fract(p.x * (26.0 + s1 * 18.0) + lineId * 0.37);
    float nm = (1.0 - smoothstep(0.08, 0.16, abs(nx - 0.5))) * (1.0 - smoothstep(0.0, 0.03, d - 0.016)) * notchRow * runs;
    g = max(g, nm); c = max(c, nm * 0.7);
  }
  // 2. arcs: concentric partial rings around one or two centres (the "light ring" motif)
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    if (fi > 0.5 && s3 < 0.55) break;
    vec2 ce = vec2(fract(s2 * 3.1 + fi * 0.43), fract(s1 * 5.3 + fi * 0.71)) * size;
    vec2 dv = p - ce; float r = length(dv);
    float ringN = 6.0 + s4 * 10.0;
    float f = r * ringN;
    float d = isoDist(f, ringN);
    float ang = atan(dv.y, dv.x);
    float arc = smoothstep(0.42, 0.52, texture2D(tNoise, vec2(ang * 0.25 + fi, floor(f) * 0.093 + seed)).a);
    float rs = clamp(min(size.x, size.y) / 0.95, 1.0, 3.2); // large panels carry larger ring sets
    float lim = 1.0 - smoothstep((0.18 + s1 * 0.3) * rs, (0.24 + s1 * 0.3) * rs, r);
    float w = 0.008;
    float gr = (1.0 - smoothstep(w * 0.35, w, d)) * arc * lim * step(0.3, s4 + fi * 0.0);
    g = max(g, gr); c = max(c, gr * (1.0 - d / w));
  }
  // 3. drilled points along a band
  {
    vec2 cell = floor(p / 0.06); vec2 fp = fract(p / 0.06) - 0.5 + (h22(cell + seed) - 0.5) * 0.5;
    float pick = step(0.965 - s1 * 0.03, h21(cell + seed * 13.0)) * step(0.55, texture2D(tNoise, p * 0.05 + seed).b);
    float d = length(fp) * 0.06;
    float gd = (1.0 - smoothstep(0.006, 0.011, d)) * pick;
    g = max(g, gd); c = max(c, gd * (1.0 - d / 0.011));
  }
  // 4. chiselled border groove, slightly wobbly
  {
    float wob = (texture2D(tNoise, p * 0.11 + seed).r - 0.5) * 0.02;
    float d = abs(min(dm.x, dm.y) - margin - wob);
    float gb = (1.0 - smoothstep(0.004, 0.011, d)) * step(0.25, s3);
    g = max(g, gb); c = max(c, gb * (1.0 - d / 0.011));
  }
  g *= mix(1.0, inside, 0.92);
  // weathering per record: worn-away patches, calcite crust, a chipped corner
  float wear = texture2D(tNoise, p * 0.18 + seed * 3.7).g + texture2D(tNoise, p * 0.6 + seed).b * 0.4;
  // the lower bands are older: cut earlier, worn longer
  float age = smoothstep(14.0, -34.0, wy);
  float keep = smoothstep(0.42, 0.62, wear + 0.25 * q.y - 0.12 * s2 - 0.22 * age);
  return vec3(g * keep, c * keep, keep);
}`).replace("#include <map_fragment>",`
vec3 wn0 = normalize(vWNrm);
// projection weights: on creases (niche lintels, sills, chamfers) the smoothed vertex normal leans toward the
// neighbouring face and would project the scan edge-on (streaks); there the triangle's own normal decides
vec3 nFl = normalize(cross(dFdx(vWPos), dFdy(vWPos))); nFl *= sign(dot(nFl, wn0) + 1e-4);
vec3 wnP = normalize(mix(nFl, wn0, smoothstep(0.86, 0.96, dot(nFl, wn0))));
vec3 triW = pow(abs(wnP), vec3(4.0)); triW /= (triW.x + triW.y + triW.z);
// ---- strata first: the beds also offset the detail maps, so the 2.5 m tile never repeats along a bed ----
vec2 hz = vWPos.xz * 0.0035;
float sy = vWPos.y + (lowN(hz + 0.1) - 0.5) * 9.0 + (texture2D(tNoise, vWPos.xz * 0.011 + vWPos.y * 0.004).g - 0.5) * 2.2;
float bf = sy * 0.11 + (lowN(vec2(sy * 0.006, 0.3)) - 0.5) * 1.6;
float bid = floor(bf), bt = fract(bf);
float mb = sy * 0.8 + (texture2D(tNoise, vec2(sy * 0.02, vWPos.x * 0.003 + vWPos.z * 0.003)).r - 0.5) * 1.2;
float bedR = h21(vec2(floor(mb), bid + 3.0)), bedR2 = h21(vec2(floor(mb) + 0.5, bid + 9.0));
vec2 bo = vec2(bedR * 17.3, bedR2 * 0.37);
vec3 tp = vWPos * uScale;
bool upF = wnP.y > 0.0;
#ifdef ROCK_SCAN
// ---- scanned rock, chosen per geometric bed: hard beds stand proud (Rock022), soft beds are recessed (Cliff Side) ----
float gt = bedT(vWPos);
float gbid = floor(gt), gfr = fract(gt);
float sHalf = bedHard(gbid) > 0.55 ? 0.0 : 1.0;
// real scale: Rock022 2.0 m (no published size; set from its lamina thickness), Cliff Side 1.83 m (published)
float gS = (sHalf > 0.5 ? 1.0 / 1.83 : 0.5) / uScale;
// dressed: the carved zone and the piers were cut back to a tooled face, so the scan's macro relief is shaved off
// there while its grain stays; the raw rock above and below the carved zone keeps the full relief
float dressed = uBore > 0.5 ? 0.0 : smoothstep(33.0, 30.0, vWPos.y) * smoothstep(-38.0, -35.0, vWPos.y);
#ifdef ROCK_DEBRIS
dressed = 0.0; // fallen rock is broken, never tooled
#endif
vec2 gbo = vec2(h21(vec2(gbid, 1.7)) * 13.1, h21(vec2(gbid, 5.3)));
// along a bed, runs of 5-9 m show different parts of the scan; runs meet in a height-blended seam (no 2 m repeat)
vec2 gXx = dFdx(tp.zy) * gS, gXy = dFdy(tp.zy) * gS, gZx = dFdx(tp.xy) * gS, gZy = dFdy(tp.xy) * gS, gYx = dFdx(tp.xz) * gS, gYy = dFdy(tp.xz) * gS;
vec3 tf = vWPos * uScaleF; vec2 gFx = dFdx(tf.xz), gFy = dFdy(tf.xz);
vec4 cX = vec4(0.0), nX4 = vec4(0.5, 0.5, 1.0, 1.0), cY = cX, nY4 = nX4, cZ = cX, nZ4 = nX4;
#define RUN(U, V, GX, GY, C, N) {   float ru = (U) / 7.0 + h21(vec2(gbid, 2.9)); float rid = floor(ru), rf = fract(ru);   vec2 o1 = gbo + h22(vec2(rid, gbid)) * vec2(7.3, 0.83);   C = atl(tORM, vec2(U, V) * uScale * gS + o1, sHalf, GX, GY); N = atl(tNrm, vec2(U, V) * uScale * gS + o1, sHalf, GX, GY);   if (rf < 0.09) {     vec2 o0 = gbo + h22(vec2(rid - 1.0, gbid)) * vec2(7.3, 0.83);     vec4 C0 = atl(tORM, vec2(U, V) * uScale * gS + o0, sHalf, GX, GY), N0 = atl(tNrm, vec2(U, V) * uScale * gS + o0, sHalf, GX, GY);     float w = rf / 0.09; float b = clamp(w + (C.a - C0.a) * w * (1.0 - w) * 4.0, 0.0, 1.0); /* 0 at the run boundary, 1 at the end of the seam; height decides in between */     C = mix(C0, C, b); N = mix(N0, N, b);   } }
if (triW.x > 0.004) RUN(vWPos.z, vWPos.y, gXx, gXy, cX, nX4)
if (triW.z > 0.004) RUN(vWPos.x, vWPos.y, gZx, gZy, cZ, nZ4)
#ifdef ROCK_DEBRIS
// a fallen piece is wall rock on every face (no walkway gravel on its top)
if (triW.y > 0.004) RUN(vWPos.x, vWPos.z, gYx, gYy, cY, nY4)
#else
// sills and soffits inside the wall (niche floors and lintels, bed steps on the face) are cut rock, not walkway: the wall
// scan as a bedding plane (the gravel read as fur on these narrow strips seen edge-on)
bool inWall = dressed > 0.5 && abs(vWPos.x) > 24.05;
if (triW.y > 0.004 && inWall) RUN(vWPos.x, vWPos.z, gYx, gYy, cY, nY4)
else if (triW.y > 0.004) {
  if (upF && wnP.y > 0.9) {
    // decks are the bedrock bedding plane, dressed and walked on; grit and gravel lie only in the low points, along the
    // wall foot and in patches (KB-03: a hard stone floor), so standing water has a surface to sit on
    vec4 bC, bN; RUN(vWPos.x, vWPos.z, gYx, gYy, bC, bN)
    vec4 gC = textureGrad(tFloorA, tf.xz, gFx, gFy), gN = textureGrad(tFloorN, tf.xz, gFx, gFy);
    float grit = lowN(vWPos.xz * 0.045 + 0.3) * 0.7 + texture2D(tNoise, vWPos.xz * 0.29).g * 0.3 + 0.3 * smoothstep(22.4, 23.8, abs(vWPos.x)) - 0.2;
    float gb = smoothstep(0.35, 0.6, grit + (gC.a - bC.a) * 0.5);
    cY = mix(bC, gC, gb); nY4 = mix(bN, gN, gb);
    cY.rgb *= mix(vec3(1.0), vec3(0.93, 0.92, 0.9), 1.0 - gb);
  }
  // edge chamfers between a deck and its face: cut rock, not gravel seen edge-on (that read as fur along every lip)
  else if (upF) RUN(vWPos.x, vWPos.z, gYx, gYy, cY, nY4)
  // undersides (lintels, ledge soffits) show a bedding plane, not the laminae edge-on: use the isotropic scan, rock-tinted
  else { cY = textureGrad(tFloorA, tf.xz * 1.3 + gbo, gFx * 1.3, gFy * 1.3); cY.rgb *= vec3(1.6, 1.48, 1.36); nY4 = textureGrad(tFloorN, tf.xz * 1.3 + gbo, gFx * 1.3, gFy * 1.3); }
}
#endif
vec4 scC = cX * triW.x + cY * triW.y + cZ * triW.z;
vec4 scN = nX4 * triW.x + nY4 * triW.y + nZ4 * triW.z;
{
  // tooled face: contrast toward the material's mean, cavities half filled
  vec3 meanC = sHalf > 0.5 ? vec3(0.30, 0.243, 0.19) : vec3(0.336, 0.297, 0.255);
  float dz = dressed * (1.0 - smoothstep(0.55, 0.92, wn0.y));
  // record faces were dressed finer still (KB-04: smooth panels): keep the grain, lose the scan's blocky joints
  float rf2 = dz * 0.3 + vRecW * 0.45;
  scC.rgb = mix(scC.rgb, meanC, rf2); scN.a = mix(scN.a, 1.0, dz * 0.5 + vRecW * 0.3);
}
float scTone = clamp(dot(scC.rgb, vec3(0.2126, 0.7152, 0.0722)) * 2.2, 0.0, 1.0);
// the rest of the shader reads (cavity, roughness, tone, height)
vec4 triORM = vec4(scN.a, 0.35 + 0.65 * scN.b, scTone, scC.a);
#else
vec4 aX = texture2D(tORM, tp.zy + bo), aZ = texture2D(tORM, tp.xy + bo);
vec4 aY = upF ? texture2D(tFloorA, tp.xz) : texture2D(tORM, tp.xz + bo);
vec4 triORM = aX * triW.x + aY * triW.y + aZ * triW.z;
#endif
float lith = h21(vec2(bid, 7.0)), lith2 = h21(vec2(bid + 1.0, 7.0));
vec3 cLime = vec3(0.42, 0.39, 0.34), cSand = vec3(0.45, 0.37, 0.285), cMud = vec3(0.2, 0.19, 0.175), cChalk = vec3(0.55, 0.53, 0.48), cBas = vec3(0.13, 0.13, 0.135);
vec3 colA = lith < 0.38 ? cLime : lith < 0.66 ? cSand : lith < 0.84 ? cMud : lith < 0.94 ? cChalk : cBas;
vec3 colB = lith2 < 0.38 ? cLime : lith2 < 0.66 ? cSand : lith2 < 0.84 ? cMud : lith2 < 0.94 ? cChalk : cBas;
vec3 rockCol = mix(colA, colB, smoothstep(0.9, 0.99, bt + (triORM.b - 0.5) * 0.08));
// mid-scale beds (0.5–2 m) inside each band: tone and a slight hue shift between ochre and grey
rockCol *= 0.8 + 0.4 * bedR;
rockCol = mix(rockCol, rockCol * vec3(1.06, 0.98, 0.9), smoothstep(0.55, 0.95, bedR2) * 0.6);
rockCol = mix(rockCol, vec3(dot(rockCol, vec3(0.33))), smoothstep(0.7, 1.0, 1.0 - bedR2) * 0.35);
#ifdef ROCK_SCAN
// the scan carries the near and mid detail; the procedural bands only tint it, so the strata still read at 100 m
rockCol = scC.rgb * mix(vec3(1.0), rockCol / vec3(0.384, 0.347, 0.297), 0.55) * uAlbGain;
#else
rockCol *= 0.42 + 1.16 * triORM.b;
#endif
float isUp = smoothstep(0.55, 0.92, wn0.y);
float isVert = 1.0 - smoothstep(0.35, 0.7, abs(wn0.y));
// ---- large fractures: long meandering lines (iso-lines of warped low-frequency noise), in metres ----
vec2 pc = abs(wn0.x) > abs(wn0.z) ? (abs(wn0.y) > abs(wn0.x) ? vWPos.xz : vWPos.zy) : (abs(wn0.y) > abs(wn0.z) ? vWPos.xz : vWPos.xy);
vec2 fq = pc * 0.016 + (vec2(texture2D(tNoise, pc * 0.05).r, texture2D(tNoise, pc * 0.05 + 0.5).g) - 0.5) * 0.06;
float fn = texture2D(tNoise, fq).a;
float fe = 0.15;
float fgx = (texture2D(tNoise, fq + vec2(fe * 0.016, 0.0)).a - fn) / fe, fgy = (texture2D(tNoise, fq + vec2(0.0, fe * 0.016)).a - fn) / fe;
float fdist = abs(fn - 0.5) / max(length(vec2(fgx, fgy)), 1e-4); // metres to the fracture line
float cw = 0.012 + 0.03 * texture2D(tNoise, pc * 0.021).b;
float crackOn = smoothstep(0.52, 0.62, texture2D(tNoise, pc * 0.0071 + 0.31).g) * uCrack;
#ifdef ROCK_DEBRIS
crackOn = 0.0; // the hall's fracture network is in the walls, not in the pieces that fell out of them
#endif
float crack = (1.0 - smoothstep(cw * 0.25, cw, fdist)) * crackOn;
float lip = (smoothstep(cw, cw * 1.8, fdist) - smoothstep(cw * 1.8, cw * 5.0, fdist)) * crackOn;
float microC = 0.0;
rockCol *= 1.0 - crack * 0.42 - microC * 0.1;
rockCol *= 1.0 + lip * 0.06;
// ---- mineral traces ----
float along = abs(wn0.x) > abs(wn0.z) ? vWPos.z : vWPos.x;
float streakN = texture2D(tNoise, vec2(along * 0.35, vWPos.y * 0.018)).g;
float rust = smoothstep(0.66, 0.8, streakN) * isVert * smoothstep(0.2, 0.7, texture2D(tNoise, vec2(along * 0.05, vWPos.y * 0.004 + 0.4)).r);
rockCol = mix(rockCol, rockCol * vec3(1.18, 0.82, 0.58), rust * 0.65);
float calc = smoothstep(0.7, 0.82, texture2D(tNoise, vWPos.xz * 0.05 + vWPos.y * 0.03).b + 0.15 * triORM.b) * (1.0 - isUp * 0.5);
rockCol = mix(rockCol, cChalk * 1.15, calc * 0.45);
#ifdef ROCK_SCAN
rockCol = mix(rockCol, vec3(0.3, 0.29, 0.27) * (0.8 + 0.4 * triORM.b), isUp * 0.22);
#ifdef ROCK_DEBRIS
{
  // fallen rock has lain in the hall's dust: its top takes the walkway's colour, the rest is a shade duller than the face
  vec3 flo = textureGrad(tFloorA, tf.xz, gFx, gFy).rgb;
  rockCol = mix(rockCol * 0.74, flo * 1.1, smoothstep(0.15, 0.85, wn0.y) * 0.65);
}
#endif
#else
rockCol = mix(rockCol, vec3(0.34, 0.325, 0.3) * (0.85 + 0.3 * triORM.b), isUp * 0.5);
#endif
// ---- P1+: laminae, distance strata, edge wear, seeps (wetS also lowers roughness) ----
float camD = length(vWPos - cameraPosition);
float wetS = 0.0, lamH = 0.0;
#ifdef ROCK_SCAN
#ifndef ROCK_DEBRIS
{
  float hard = bedHard(gbid);
  float notRec = 1.0 - vRecW;
  // fine laminae: soft laminae weather back into thin grooves, spacing 3.5-11 cm per bed; they fade before they alias
  float lamY = vWPos.y + (lowN(vWPos.xz * 0.013 + 0.7) - 0.5) * 1.1 + (texture2D(tNoise, vWPos.xz * 0.09).r - 0.5) * 0.09;
  float sp = mix(0.04, 0.12, h21(vec2(gbid, 4.1)));
  // laminae undulate and pinch out along the face (never ruled lines)
  float lf = (lamY + (texture2D(tNoise, vec2(along * 0.37, lamY * 0.9)).g - 0.5) * sp * 0.8) / sp;
  float fw = fwidth(lf), lt = fract(lf);
  float amp = smoothstep(0.2, 0.75, texture2D(tNoise, vec2(along * 0.06 + floor(lf) * 0.173, floor(lf) * 0.031 + gbid * 0.11)).r)
            * (1.0 - smoothstep(0.12, 0.4, fw)) * isVert * notRec;
  // profile of one lamina: a hard top part, then the soft part weathered back into a rounded recess
  float rec = smoothstep(0.55, 0.72, lt) * (1.0 - smoothstep(0.88, 1.0, lt));
  float softK = mix(1.3, 0.7, hard);
  amp *= uLam;
  rockCol *= 1.0 - rec * amp * 0.2 * softK;
  lamH = -rec * amp * 0.006 * softK;
  // coarse laminae (18-45 cm): tone steps that still read at mid range
  float sp2 = mix(0.18, 0.45, h21(vec2(gbid, 6.3)));
  float lf2 = lamY / sp2, fw2 = fwidth(lf2);
  float tone2 = (h21(vec2(floor(lf2), gbid + 7.0)) - 0.5) * 0.26 * (1.0 - smoothstep(0.4, 0.9, fw2));
  float edge2 = smoothstep(0.0, 0.08, fract(lf2)) * smoothstep(1.0, 0.92, fract(lf2));
  rockCol *= 1.0 + tone2 * mix(1.0, edge2, 0.5) * isVert * notRec;
  // distance: whole beds carry the read (KB-03 piers: banded at 100 m), hard beds pale and warm, soft beds dark
  float far = smoothstep(18.0, 85.0, camD);
  vec3 tintB = mix(vec3(1.1, 0.99, 0.84), vec3(0.88, 0.9, 0.94), h21(vec2(gbid, 8.8)));
  rockCol *= mix(vec3(1.0), tintB * mix(0.8, 1.15, hard), (0.25 + 0.5 * far) * notRec);
  // edge wear: convex arrises are chipped back to fresher, paler rock; recesses keep grime
  float edgeK = smoothstep(0.06, 0.3, 1.0 - dot(nFl, wn0));
  float convex = smoothstep(0.72, 0.96, vAO);
  float chip = smoothstep(0.42, 0.7, texture2D(tNoise, vWPos.xz * 0.37 + vWPos.y * 0.21).g);
  rockCol = mix(rockCol, rockCol * 1.2 + 0.012, edgeK * convex * (0.3 + 0.45 * chip));
  rockCol *= mix(0.8, 1.0, smoothstep(0.2, 0.75, vAO));
  // seeps: water leaves the base of a permeable bed and runs a few metres down the face (patchy, never everywhere)
  float zone = smoothstep(0.52, 0.75, lowN(vec2(along * 0.0045 + gbid * 0.11, gbid * 0.13 + 0.4)));
  float col = smoothstep(0.58, 0.82, texture2D(tNoise, vec2(along * 0.19, gbid * 0.37)).r) * (0.6 + 0.4 * texture2D(tNoise, vec2(along * 1.7, vWPos.y * 0.05)).g);
  float fall = exp(-(1.0 - gfr) * mix(1.4, 4.5, h21(vec2(floor(along * 0.6), gbid))));
  wetS = clamp(zone * col * fall * isVert * 1.6, 0.0, 1.0) * notRec;
  rockCol *= 1.0 - wetS * 0.4;
  rockCol = mix(rockCol, vec3(0.6, 0.58, 0.53), clamp(zone * col * fall * (1.0 - fall) * 0.9, 0.0, 0.35) * isVert * notRec);
}
#endif
#endif
// ---- P3: water. Rain and condensation drip from the five skylight wells onto what lies under them (bridges, ledges);
// seeps from the walls pool along the wall foot. Puddles fill the low points of the walkway surface first. ----
float wetF = 0.0, puddle = 0.0, wellW = 0.0;
#ifndef ROCK_DEBRIS
if (uBore < 0.5 && wn0.y > 0.8 && abs(vWPos.x) < 24.05) {
  wellW = exp(-pow((vWPos.z + 14.0) / 4.0, 2.0)) + exp(-pow((vWPos.z + 41.0) / 4.0, 2.0)) + exp(-pow((vWPos.z + 83.0) / 4.0, 2.0))
        + exp(-pow((vWPos.z + 125.0) / 4.0, 2.0)) + exp(-pow((vWPos.z + 163.0) / 4.0, 2.0));
  wellW *= exp(-pow(vWPos.x / 5.5, 2.0));
  float footW = smoothstep(22.6, 23.7, abs(vWPos.x)) * smoothstep(0.5, 0.72, lowN(vec2(vWPos.z * 0.012 + sign(vWPos.x) * 0.31, vWPos.y * 0.013 + 0.2)));
  float wb = max(wellW * 1.25, footW * 0.9);
  float nz = texture2D(tNoise, vWPos.xz * 0.19).r * 0.6 + texture2D(tNoise, vWPos.xz * 0.83).g * 0.4;
  wetF = smoothstep(0.12, 0.55, wb + (nz - 0.5) * 0.45);
  puddle = smoothstep(0.5, 0.72, wb + (nz - 0.5) * 0.4 - (triORM.a - 0.5) * 0.7);
  rockCol *= mix(1.0, 0.58, wetF);
  rockCol *= mix(1.0, 0.7, puddle);
}
#endif
// ---- records ----
float isRec = step(0.999, vRecW);
float kindN = floor(vRec.y / 10.0 + 0.001);
float seedR = fract(vRec.y);
vec2 rsz = vState.ba;
vec3 eng = vec3(0.0);
float level = vState.r, sel = vState.g;
if (isRec > 0.5) {
  vec2 rp = vRec.zw * rsz;
  if (kindN < 0.5) eng = engrave(rp, rsz, seedR, vWPos.y);
  // honed face: darker, finer, slightly cooler than the surrounding rock, with a tooled margin
  vec2 dm = min(rp, rsz - rp);
  float edgeZone = 1.0 - smoothstep(0.03, 0.08, min(dm.x, dm.y));
  rockCol = mix(rockCol * 0.78 + vec3(0.0, 0.004, 0.008), rockCol, edgeZone * 0.7);
  rockCol *= 1.0 - eng.x * 0.35;
}
// open ground (STEP 4, uMacro > 0): weathering patches at 20-80 m break the scan's repeat, and far away the texture gives
// way to its own mean albedo, so a 900 m plateau never shows a 2-3 m tile
if (uMacro > 0.0) {
  float m1 = lowN(vWPos.xz * 0.0041 + 0.37), m2 = lowN(vWPos.xz * 0.0137 + 0.71), m3 = lowN(vWPos.xz * 0.051);
  float mac = 0.62 + 0.55 * m1 * (0.6 + 0.8 * m2) + 0.18 * (m3 - 0.5);
  float ff = smoothstep(uFarD.x, uFarD.y, length(vWPos - cameraPosition)) * uMacro * (wn0.y > 0.6 ? 1.0 : 0.55);
  rockCol = mix(rockCol, uFarAlb * (0.8 + 0.4 * m2), ff) * mix(1.0, mac, uMacro);
}
{ float lu = dot(rockCol, vec3(0.299, 0.587, 0.114)); rockCol = mix(vec3(lu), rockCol, uSatK) * uTint; }
rockCol *= mix(1.0, uUpTint, smoothstep(0.6, 0.9, wn0.y)); // open ground: worn, dusty, darker than the faces
// basalt / obsidian (STEP 4): the sandstone scan's bedding is pressed down to a whisper and a fine, dark, slightly blue
// grain takes over; the joints and facets of the geometry carry the read
if (uBasalt > 0.0) {
  float luB = dot(rockCol, vec3(0.299, 0.587, 0.114)), luT = max(0.02, 0.26 * dot(uTint, vec3(0.333)));
  float n1 = lowN(vWPos.xz * 0.21 + vWPos.y * 0.071), n2 = lowN(vec2(vWPos.x + vWPos.y, vWPos.z - vWPos.y) * 1.13);
  vec3 bas = uTint * 0.62 * (0.78 + 0.44 * n1) * (0.9 + 0.2 * n2);
  rockCol = mix(rockCol, bas * mix(1.0, clamp(luB / luT, 0.55, 1.5), 0.32), uBasalt);
}
diffuseColor.rgb = rockCol;
if (uDbg > 0.5) diffuseColor.rgb = vec3(wetF, puddle, min(wellW, 1.0)) * 0.5;
`).replace("#include <roughnessmap_fragment>",`
float roughnessFactor = clamp(0.05 + 0.95 * triORM.g + isUp * 0.04 + crack * 0.15 - calc * 0.1, 0.35, 1.0);
if (isRec > 0.5) roughnessFactor = mix(clamp(0.42 + 0.22 * triORM.g, 0.3, 0.7), 0.85, eng.x);
roughnessFactor = mix(roughnessFactor, 0.2, wetS * 0.85);
roughnessFactor = mix(roughnessFactor, 0.34, wetF);
roughnessFactor = mix(roughnessFactor, 0.035, puddle);
roughnessFactor = mix(roughnessFactor, 0.62 + 0.15 * triORM.g, uBasalt * 0.7);
roughnessFactor = mix(roughnessFactor, 0.2 + 0.12 * triORM.g, uPolish);`).replace("#include <normal_fragment_maps>",`
{
  vec3 wn = wn0;
  float ns = uNrmStrength * (isRec > 0.5 ? 0.35 : 1.0);
#ifdef ROCK_SCAN
  float nsD = ns * (1.0 - 0.5 * dressed);
  // gravel normals belong on the walkways; on carved sills and soffits (narrow strips seen edge-on) they read as fur
  float nsY = ns * (upF ? mix(1.0, 0.3, dressed) : 0.3);
  vec3 nX = vec3((nX4.xy * 2.0 - 1.0) * nsD, 1.0), nY = vec3((nY4.xy * 2.0 - 1.0) * nsY, 1.0), nZ = vec3((nZ4.xy * 2.0 - 1.0) * nsD, 1.0);
  nX.z = sqrt(max(1.0 - dot(nX.xy, nX.xy), 0.05)); nY.z = sqrt(max(1.0 - dot(nY.xy, nY.xy), 0.05)); nZ.z = sqrt(max(1.0 - dot(nZ.xy, nZ.xy), 0.05));
#else
  vec3 nX = texture2D(tNrm, tp.zy + bo).xyz * 2.0 - 1.0; nX.xy *= ns;
  vec3 nY = (upF ? texture2D(tFloorN, tp.xz) : texture2D(tNrm, tp.xz + bo)).xyz * 2.0 - 1.0; nY.xy *= ns;
  vec3 nZ = texture2D(tNrm, tp.xy + bo).xyz * 2.0 - 1.0; nZ.xy *= ns;
#endif
  nX = vec3(nX.xy + wn.zy, abs(nX.z) * wn.x);
  nY = vec3(nY.xy + wn.xz, abs(nY.z) * wn.y);
  nZ = vec3(nZ.xy + wn.xy, abs(nZ.z) * wn.z);
  vec3 bw = normalize(nX.zyx * triW.x + nY.xzy * triW.y + nZ.xyz * triW.z);
  // keep the interpolated (smooth) geometric normal's shading, add detail as a delta
  vec3 geoV = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
  vec3 detV = normalize((viewMatrix * vec4(bw, 0.0)).xyz);
  // crisp creases: where the triangle's own normal departs from the smoothed vertex normal (chamfers,
  // niche sides, broken edges), shade with the triangle normal; elsewhere keep the smooth normal
  vec3 flatN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
#ifdef ROCK_DEBRIS
  {
    // baked high-poly relief (Blender, tangent space, OpenGL green; glTF UVs run downward, hence -y), with a
    // derivative-built tangent frame (the kit carries no tangents); the scan adds grain at a third of its strength
    vec3 mn = texture2D(tDebNAO, vUvD).xyz * 2.0 - 1.0; mn.y = -mn.y; mn.z = sqrt(max(1.0 - dot(mn.xy, mn.xy), 0.0));
    vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 st0 = dFdx(vUvD), st1 = dFdy(vUvD);
    vec3 N = normal, q1p = cross(q1, N), q0p = cross(N, q0);
    vec3 T = q1p * st0.x + q0p * st1.x, B = q1p * st0.y + q0p * st1.y;
    float det = max(dot(T, T), dot(B, B)), sc = det == 0.0 ? 0.0 : inversesqrt(det);
    normal = normalize(T * sc * mn.x + B * sc * mn.y + N * mn.z);
    normal = normalize(normal + (detV - geoV) * 0.35);
  }
#else
  float crease = smoothstep(0.08, 0.3, 1.0 - dot(normal, flatN));
  normal = normalize(mix(normal, flatN, crease));
  normal = normalize(normal + (detV - geoV));
#endif
  // standing water is flat; drips from the well rim make rings in it
  normal = normalize(mix(normal, geoV, puddle * 0.92));
  float rip = 0.0;
  if (puddle * wellW > 0.01) {
    vec2 cc = floor(vWPos.xz / 0.7); vec2 fp = vWPos.xz - (cc + 0.5) * 0.7 - (h22(cc) - 0.5) * 0.4;
    float ph = fract(uTime * 0.55 + h21(cc + 3.0)); float rr = length(fp), r0 = ph * 0.32;
    rip = sin((rr - r0) * 90.0) * exp(-pow((rr - r0) / 0.03, 2.0)) * (1.0 - ph) * (1.0 - ph);
  }
  // procedural relief: fractures and engraved grooves are real height for the lighting (world metres)
  float hb = -crack * 0.03 - eng.y * 0.009 + lamH + rip * 0.0012 * puddle * min(wellW, 1.0); // V-shaped grooves: one wall catches the light, the other falls into shadow
  vec2 dH = vec2(dFdx(hb), dFdy(hb));
  normal = perturbN(-vViewPosition, normal, dH, faceDirection);
}`).replace("#include <aomap_fragment>",`
float cav = mix(1.0, triORM.r, uCav);
#ifdef ROCK_DEBRIS
{ float dao = texture2D(tDebNAO, vUvD).b; cav = mix(1.0, triORM.r, 0.5) * dao * dao; }
#endif
float ambientOcclusion = clamp(pow(vAO, uAOPow) * cav * (1.0 - crack * 0.6) * (1.0 - eng.x * 0.4), 0.0, 1.0);
{
  vec3 nW = normalize(inverseTransformDirection(normal, viewMatrix));
  float facing = clamp(0.22 + 0.58 * nW.y + 0.4 * (-sign(vWPos.x) * nW.x), 0.05, 1.0);
  float sk = skyField(vWPos);
  if (uBore > 0.5) {
    // inside the Bore: top light from the open shaft 1 km above, falling off with depth; surfaces that face up
    // (ledges, ring decks) catch it, the gallery recesses do not
    float g = smoothstep(uShaftY.x, uShaftY.y, vWPos.y);
    sk = g * g * uShaftK; facing = clamp(0.15 + 0.85 * nW.y + 0.25 * dot(nW.xz, normalize(uShaftC - vWPos.xz + 1e-4)), 0.04, 1.0);
#if NUM_DIR_LIGHTS > 0
    // strata only (S3 keeps strength 0): above uShadowGate.x the floors and benches see the sky/sun only through the
    // shaft's open top (y uGateTop.x, radius uGateTop.y): trace toward the sun to that plane. Exact for a round shaft,
    // so the Bore floor gets a lit lens and a shadowed rest instead of an even disc.
    if (uShadowGate.y > 0.0 && vWPos.y > uShadowGate.x) {
      vec3 Ls = normalize(inverseTransformDirection(directionalLights[ 0 ].direction, viewMatrix));
      float tt = (uGateTop.x - vWPos.y) / max(Ls.y, 0.05);
      vec2 q = vWPos.xz + Ls.xz * tt - uShaftC;
      gLit = smoothstep(uGateTop.y + 3.0, uGateTop.y - 3.0, length(q));
      float upF = smoothstep(0.45, 0.85, nW.y);
      sk *= mix(1.0, mix(1.0 - uShadowGate.y, 1.0, gLit), upF);
      gLit = mix(1.0, mix(1.0 - uShadowGate.y, 1.0, gLit), upF);
      // the open top is a small disc 300 m up: an up-facing floor sees almost none of the sky, so the hemisphere fill
      // (which assumes a whole sky) is cut the same way, and the lens of sunlight is what reads
      gSky = mix(1.0, 0.22, upF * uShadowGate.y);
    }
#endif
  }
  reflectedLight.indirectDiffuse += uSkyFill * sk * facing * BRDF_Lambert(material.diffuseColor);
  // warm-grey bounce from lit walkways and floors onto surfaces facing down (ledge undersides, niche lintels)
  reflectedLight.indirectDiffuse += uBounce * sk * clamp(-nW.y, 0.0, 1.0) * BRDF_Lambert(material.diffuseColor);
  // light that has already bounced off warm stone: warm, from every side, wherever the sky reaches (rock radiosity)
  reflectedLight.indirectDiffuse += uRadio * sk * BRDF_Lambert(material.diffuseColor);
}
{
  // wet: the cold skylight and the lit hall above reflected in water (cheap analytic environment for every profile;
  // High adds screen-space reflections in the atmosphere pass, written through the alpha mask below)
  float wetR = max(wetF * 0.45, puddle) + wetS * 0.3;
  if (wetR > 0.001) {
    vec3 nW = normalize(inverseTransformDirection(normal, viewMatrix));
    vec3 vW = normalize(vWPos - cameraPosition), rW = reflect(vW, nW);
    float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(-vW, nW), 0.0, 1.0), 5.0);
    vec3 envC = uSkyFill * skyField(vWPos + rW * 12.0) * (0.25 + 1.6 * smoothstep(0.3, 0.95, rW.y)) + vec3(0.006, 0.0065, 0.0075);
    // the five wells themselves, the brightest thing above: intersect the mirrored ray with the ceiling plane
    if (rW.y > 0.05 && uBore < 0.5) {
      vec3 hp = vWPos + rW * ((46.0 - vWPos.y) / rW.y);
      float wz = min(min(abs(hp.z + 14.0), abs(hp.z + 41.0)), min(min(abs(hp.z + 83.0), abs(hp.z + 125.0)), abs(hp.z + 163.0)));
      float inW = (1.0 - smoothstep(3.0, 3.6, wz)) * (1.0 - smoothstep(2.9, 3.5, abs(hp.x)));
      envC += vec3(0.62, 0.7, 0.82) * 2.6 * inW;
    }
    reflectedLight.indirectSpecular += envC * F * wetR * uWetEnv;
  }
}
reflectedLight.indirectDiffuse *= ambientOcclusion * uAmbScale * gSky;
reflectedLight.indirectSpecular *= ambientOcclusion * uAmbScale * gSky;
reflectedLight.directDiffuse *= mix(1.0, ambientOcclusion, 0.6) * uDirScale * (uBore > 0.5 ? smoothstep(uDirY.x, uDirY.y, vWPos.y) : 1.0) * gLit;
reflectedLight.directSpecular *= mix(1.0, ambientOcclusion, 0.6) * uDirScale;
`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
// SSR mask for the atmosphere pass: 1 = dry, 0.5 = standing water
gl_FragColor.a = 1.0 - 0.5 * clamp(max(puddle, wetF * 0.3), 0.0, 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (isRec > 0.5 && kindN < 0.5) {
  // gold rises inside the grooves: deepest part first, lower part of the record first, then upward and outward
  float fill = clamp(level * 1.35 - vRec.w * 0.32 + 0.05, 0.0, 1.0);
  float inGroove = smoothstep(1.0 - fill, 1.0 - fill + 0.3, eng.y) * step(0.001, eng.x);
  // the advancing front of the fill is brightest (light running along the cut), then settles
  float front = (smoothstep(1.0 - fill - 0.02, 1.0 - fill + 0.08, eng.y) - smoothstep(1.0 - fill + 0.08, 1.0 - fill + 0.32, eng.y)) * step(0.001, eng.x) * (1.0 - smoothstep(0.75, 1.0, fill));
  float pulse = 0.82 + 0.18 * sin(uTime * 2.1);
  float lv = level * uGain + sel * uSelGain * pulse;
  float dormant = uDormant * smoothstep(0.72, 0.95, eng.y);
  // colour: a dying record cools from gold to deep amber, like a cooling ember (afterglow), never white
  vec3 gc = mix(vec3(1.0, 0.3, 0.05), uGold, smoothstep(0.05, 0.7, level + sel * 0.6));
  totalEmissiveRadiance += gc * ((inGroove + front * 0.6) * lv + dormant) * eng.x;
}`)};return s.onBeforeCompile=l=>a(l,!1),s.customProgramCacheKey=()=>"strata-s3-rock-v5-"+t.kind,{material:s,uniforms:r,debrisMaterial:l=>{const h=new xo({color:16777215,roughness:.85,metalness:0});return r.tDebNAO={value:l},h.onBeforeCompile=u=>a(u,!0),h.customProgramCacheKey=()=>"strata-s3-rock-v5-debris-"+t.kind,h}}}function TA(n,t,e,i){const s=new xo({color:n,metalness:1,roughness:t,envMap:e,envMapIntensity:.4});return s.onBeforeCompile=r=>{r.uniforms.tORM={value:i.orm},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMW;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
w = instanceMatrix * w;
#endif
vMW = (modelMatrix * w).xyz; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMW; uniform sampler2D tORM;`).replace("#include <roughnessmap_fragment>",`
vec4 mo = texture2D(tORM, vMW.xz * 0.7 + vMW.y * 0.31);
float roughnessFactor = clamp(roughness + (mo.g - 0.8) * 0.5 + mo.a * 0.2, 0.15, 0.95);
// fine scratches run along the rails (horizontal); the handrail top is polished by hands; oxide is rough
float scr = texture2D(tORM, vec2((vMW.x + vMW.z) * 0.06, vMW.y * 7.0)).a;
roughnessFactor = clamp(roughnessFactor + (scr - 0.5) * 0.25, 0.12, 0.95);
roughnessFactor = mix(roughnessFactor, 0.2, handTop * 0.75);
roughnessFactor = mix(roughnessFactor, 0.9, oxide);`).replace("#include <map_fragment>",`#include <map_fragment>
vec4 mo2 = texture2D(tORM, vMW.zy * 1.3);
diffuseColor.rgb *= 0.82 + 0.3 * mo2.b;
// grime collects low on posts and plates
float relY = min(abs(vMW.y), min(abs(vMW.y + 18.0), abs(vMW.y - 16.0)));
diffuseColor.rgb *= mix(0.5, 1.0, smoothstep(0.0, 0.22, relY));
float handTop = 1.0 - smoothstep(0.012, 0.05, abs(relY - 1.1));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.0, 0.82), handTop * 0.6);
// oxide blooms: patchy, heavier near the deck where water and dust sit
float oxN = texture2D(tORM, vMW.xz * 0.23 + vMW.y * 0.17).b * 0.7 + texture2D(tORM, vMW.zy * 2.1).g * 0.3;
float oxide = smoothstep(0.62, 0.8, oxN + 0.25 * (1.0 - smoothstep(0.0, 0.5, relY))) * (1.0 - handTop);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.16, 0.11), oxide * 0.85);`)},s.customProgramCacheKey=()=>"strata-s3-metal-v2-"+n,s}function t_(n){const t=new rA,e=new qs(10,32,16),i=new tn({side:Qn,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP; void main(){ vec3 d = normalize(vP);
      vec3 c = mix(vec3(0.012,0.012,0.014), vec3(0.03,0.034,0.04), smoothstep(-0.2, 0.8, d.y));
      c += vec3(0.5,0.58,0.7) * smoothstep(0.985, 0.998, d.y) * 2.0;
      c += vec3(0.05,0.035,0.02) * smoothstep(0.0, -0.8, d.y);
      gl_FragColor = vec4(c, 1.0); }`});t.add(new We(e,i));const s=new Th(n),r=s.fromScene(t,0,.1,100);return s.dispose(),e.dispose(),i.dispose(),r.texture}const Cn={color:new St(1,.68,.38),intensity:175,calib:9,angleDeg:27,focusAngleDeg:30,penumbra:0,distance:48,hand:[.42,-.36,-.05],followTime:.16};function e_(n){if(n>=1)return 0;const t=Math.exp(-((n/.27)**2))*.48,e=Math.min(1,Math.max(0,n)),i=1-e*e*(3-2*e),s=Math.pow(i,1.7)*.52;return t+s}const RA=`float beamProfile(float r) {
  if (r >= 1.0) return 0.0;
  float core = exp(-pow(r / 0.27, 2.0)) * 0.48;
  float sp = 1.0 - smoothstep(0.0, 1.0, r);
  return core + pow(sp, 1.7) * 0.52;
}`;function n_(n=256){const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n);for(let r=0;r<n;r++)for(let o=0;o<n;o++){const a=(o+.5)/n-.5,c=(r+.5)/n-.5,l=Math.atan2(c,a),h=Math.hypot(a,c)/.5/(1+.04*Math.sin(2*l+.7)+.025*Math.sin(3*l+2.1)),u=Math.hypot(a-.012,c+.008)/.5,f=Math.min(h,1);let d=h>=1?0:Math.exp(-((u/.27)**2))*.48+Math.pow(1-f*f*(3-2*f),1.7)*.52;d*=1+.05*Math.sin(u*9+l)*Math.min(1,u*3);const A=Math.min(1,u/.55),g=1,m=1-.16*A,p=1-.4*A,C=(r*n+o)*4;i.data[C]=Math.max(0,Math.min(255,d*g*255)),i.data[C+1]=Math.max(0,Math.min(255,d*m*255)),i.data[C+2]=Math.max(0,Math.min(255,d*p*255)),i.data[C+3]=255}e.putImageData(i,0,0);const s=new oA(t);return s.colorSpace=si,s}class i_{constructor(t,e,i){rt(this,"light");rt(this,"bounce");rt(this,"aim",new R);rt(this,"hit",new R);rt(this,"dir",new R(0,0,-1));rt(this,"hitDist",30);rt(this,"hitName","");rt(this,"enabled",!0);rt(this,"capture",!1);rt(this,"effIntensity",0);rt(this,"ray",new lA);rt(this,"hand",new R(...Cn.hand));rt(this,"init",!1);rt(this,"nearOnly",[]);rt(this,"rim",new R);rt(this,"u",new R);rt(this,"v",new R);this.camera=e,this.boxes=i,this.light=new jx(Cn.color,Cn.intensity,Cn.distance,Ht.degToRad(Cn.angleDeg),Cn.penumbra,2),this.light.shadow.mapSize.set(1024,1024),this.light.shadow.camera.near=.25,this.light.shadow.camera.far=Cn.distance,this.light.shadow.bias=-6e-4,this.light.shadow.normalBias=.02,this.light.map=n_(),this.bounce=new To(new St(1,.66,.38),0,11,2),t.add(this.light,this.light.target,this.bounce)}pick(t){var i;this.ray.setFromCamera(new dt(t.x,t.y),this.camera);const e=Jo(this.boxes,this.ray.ray.origin,this.ray.ray.direction,200);return this.hitDist=e.t,this.hitName=((i=e.box)==null?void 0:i.name)??"",this.hit.copy(this.ray.ray.origin).addScaledVector(this.ray.ray.direction,Math.min(e.t,120)),e}update(t,e,i){this.pick(e),this.light.position.copy(this.hand).applyQuaternion(this.camera.quaternion).add(this.camera.position),!this.init||this.capture?(this.aim.copy(this.hit),this.init=!0):this.aim.lerp(this.hit,pa(1/Cn.followTime,t)),this.light.target.position.copy(this.aim),this.light.target.updateMatrixWorld(),this.dir.subVectors(this.aim,this.light.position).normalize();const s=Ht.degToRad(i?Cn.focusAngleDeg:Cn.angleDeg);this.light.angle+=(s-this.light.angle)*(this.capture?1:pa(4,t));const r=this.light.position.distanceTo(this.aim);let o=Ht.clamp((r/Cn.calib)**2,.025,1);o=Math.min(o,this.rimNear()),this.nearOnly.length&&(o=Math.min(o,Ht.clamp((Jo(this.nearOnly,this.light.position,this.dir,12).t/Cn.calib)**2,.025,1))),this.effIntensity=this.enabled?Cn.intensity*o:0,this.light.intensity=this.effIntensity,this.bounce.position.copy(this.aim).lerp(this.camera.position,.22);const a=this.effIntensity*.62/Math.max(r*r,1);this.bounce.intensity=this.enabled?Math.min(a,6)*.34:0}rimNear(){const t=this.light.angle*.5,e=Math.cos(t),i=Math.sin(t);this.u.set(0,1,0).cross(this.dir),this.u.lengthSq()<1e-4&&this.u.set(1,0,0),this.u.normalize(),this.v.crossVectors(this.dir,this.u);let s=1/0;for(let r=0;r<8;r++){const o=r/8*Math.PI*2;this.rim.copy(this.dir).multiplyScalar(e).addScaledVector(this.u,Math.cos(o)*i).addScaledVector(this.v,Math.sin(o)*i),s=Math.min(s,Jo(this.boxes,this.light.position,this.rim,12).t),this.nearOnly.length&&(s=Math.min(s,Jo(this.nearOnly,this.light.position,this.rim,12).t))}return Ht.clamp((s/Cn.calib)**2/.22,.025,1)}profileAt(t){const e=Ht.clamp(t.dot(this.dir),-1,1);return e_(Math.acos(e)/this.light.angle)}}const s_=`
#include <packing>
${RA}
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform sampler2D tNoise;
uniform mat4 uProjInv; uniform mat4 uCamWorld; uniform vec3 uCamPos; uniform mat4 uShadowMat; uniform float uShadowOn;
uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform float uSpotAngle; uniform vec3 uSpotCol;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uFogCol; uniform float uDensity; uniform float uFogY0; uniform float uFogH;
uniform vec3 uBore; uniform vec3 uBoreCol; uniform float uSteps; uniform float uTime; uniform float uMaxDist; uniform vec2 uRes;
uniform float uSkyAmb; uniform float uFrame; uniform vec2 uBoreY; uniform vec4 uSunBox; uniform vec3 uSunCyl;
varying vec2 vUv;
${BA}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / (4.0 * 3.14159 * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
vec3 worldAt(vec2 uv, float d) { vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w; return (uCamWorld * v).xyz; }
float density(vec3 p) {
  float h = exp(-(p.y - uFogY0) / uFogH);
  float n = texture2D(tNoise, p.xz * 0.012 + vec2(uTime * 0.004, p.y * 0.006)).r * 0.8 + texture2D(tNoise, p.zy * 0.03 + uTime * 0.006).g * 0.5;
  return uDensity * (0.55 + min(h, 6.0)) * (0.45 + n);
}
void main() {
  float d = texture2D(tDepth, vUv).x;
  vec3 wp = worldAt(vUv, d);
  vec3 rd = wp - uCamPos; float dist = length(rd); rd /= dist;
  if (d >= 0.99999) dist = uMaxDist;
  // open sky above a shaft (strata S1/S2, skyAmb 0): the haze column ends where the ray leaves the shaft top; beyond
  // it is open air that the sky dome already shows. Without this, looking up integrated 300 m of lit column (white).
  bool openTop = uSkyAmb < 0.01 && uBoreY.y > 150.0 && rd.y > 0.05; // strata S1/S2 envs only
  if (openTop) dist = min(dist, max(uBoreY.y - uCamPos.y, 0.0) / rd.y + 12.0);
  dist = min(dist, uMaxDist);
  int N = int(uSteps);
  float ds = dist / uSteps;
  // jitter changes every frame (golden-ratio sequence); the resolve pass accumulates it over time
  float jit = fract(ign(gl_FragCoord.xy) + uFrame * 0.61803);
  float jr = fract(ign(gl_FragCoord.yx + 17.0) + uFrame * 0.7548) * 6.2832;
  vec3 sOff = vec3(cos(jr), 0.0, sin(jr)) * 0.35; // soft shaft edges: the shadow lookup wanders inside a 0.35 m disk
  vec3 L = vec3(0.0); float T = 1.0;
  float cSun = dot(rd, -uSunDir);
  float phSun = mix(0.08, hg(cSun, 0.62) * 4.0, 0.7);
  // looking up out of a shaft into open sky (S1/S2): no forward-scatter peak toward the top light, otherwise 100 m of
  // lit haze against the light clips to white; the sky disc stays a soft, cool glow brighter than the rock
  if (openTop) phSun = min(phSun, 0.3);
  // samples are spaced quadratically: dense near the camera (where the Seeker beam and nearby shafts change
  // fastest), sparse far away. This removes most of the dither noise for the same number of steps.
  for (int i = 0; i < 48; i++) {
    if (i >= N) break;
    float u0 = float(i) / uSteps, u1 = float(i + 1) / uSteps, uj = (float(i) + jit) / uSteps;
    float t = dist * uj * uj;
    ds = dist * (u1 * u1 - u0 * u0);
    vec3 p = uCamPos + rd * t;
    float rho = density(p);
    if (openTop) rho *= mix(1.0, 0.4, smoothstep(10.0, 60.0, t)); // looking up a shaft at dusk: the far column thins so the sky and clouds read through it (STEP 5)
    // ambient light in the haze: diffuse sky from the openings, pooled under the wells and fading with depth, so
    // distance reads as layers of lighter air (aerial perspective) while the abyss still goes dark, not grey
    vec3 S = uFogCol * (0.04 + skyField(p) * uSkyAmb * (0.3 + 1.5 * exp(-p.x * p.x / 70.0)));
    // sun through the slot: lit only where the sun shadow map says so
    if (uShadowOn > 0.5 && p.z > uSunBox.x && p.z < uSunBox.y && p.y > uSunBox.z && p.y < uSunBox.w && (uSunCyl.z <= 0.0 || length(p.xz - uSunCyl.xy) < uSunCyl.z)) { // the sun shadow map covers the hall; the Bore gets its own top-light column below
      vec4 sc = uShadowMat * vec4(p + sOff * fract(jit * 7.0 + 0.3), 1.0);
      if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) {
        float occ = unpackRGBAToDepth(texture2D(tShadow, sc.xy));
        S += uSunCol * phSun * step(sc.z, occ - 0.0004); // lit only in front of the first occluder
      }
    }
    // Seeker cone
    vec3 v = p - uSpotPos; float dl = length(v);
    float cone = beamProfile(acos(clamp(dot(v / dl, uSpotDir), -1.0, 1.0)) / uSpotAngle);
    S += uSpotCol * cone / max(dl * dl, 6.0) * (0.3 + hg(dot(rd, v / dl), 0.5) * 3.0);
    // the round Bore beyond the throat: light falls from 1 km above
    float br = length(p.xz - uBore.xy);
    // a column of light down the middle (the open shaft above), thin ambient toward the walls: depth reads as a
    // bright core with darker rock behind it, not a flat grey card
    if (br < uBore.z) { float g = smoothstep(uBoreY.x, uBoreY.y, p.y); S += uBoreCol * g * (0.12 + 1.6 * exp(-br * br / 200.0)); }
    float ext = rho * ds;
    L += T * S * rho * ds;
    T *= exp(-ext);
  }
  gl_FragColor = vec4(L, T);
}`,r_=`
uniform sampler2D tCur; uniform sampler2D tHist; uniform sampler2D tDepth;
uniform mat4 uProjInv; uniform mat4 uCamWorld; uniform mat4 uPrevViewProj; uniform vec2 uLowRes; uniform float uBlend; uniform float uMaxDist; uniform vec3 uCamPos;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tCur, vUv);
  vec4 m1 = vec4(0.0), m2 = vec4(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec4 v = texture2D(tCur, vUv + vec2(float(i), float(j)) / uLowRes);
    m1 += v; m2 += v * v;
  }
  m1 /= 9.0; vec4 sd = sqrt(max(m2 / 9.0 - m1 * m1, 0.0));
  float d = texture2D(tDepth, vUv).x;
  vec4 v = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w;
  vec3 wp = (uCamWorld * v).xyz;
  vec3 rd = wp - uCamPos; float L = length(rd);
  if (d >= 0.99999 || L > uMaxDist) wp = uCamPos + rd / max(L, 1e-4) * uMaxDist;
  vec4 pc = uPrevViewProj * vec4(wp, 1.0);
  vec2 puv = pc.xy / pc.w * 0.5 + 0.5;
  float valid = step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0) * step(0.0, pc.w);
  vec4 h = texture2D(tHist, puv);
  h = clamp(h, m1 - sd * 1.25, m1 + sd * 1.25);
  // fast motion in screen space: trust the current frame more
  float motion = length((puv - vUv) * uLowRes);
  float a = uBlend * valid * (1.0 - smoothstep(2.0, 12.0, motion));
  gl_FragColor = mix(c, h, a);
}`,o_=`
uniform sampler2D tColor; uniform sampler2D tAtm; uniform sampler2D tDepth; uniform vec2 uLowRes; uniform float uNear; uniform float uFar;
uniform float uSSR; uniform mat4 uProj; uniform mat4 uProjInv; uniform mat4 uView; uniform float uTime; uniform vec2 uRes;
varying vec2 vUv;
float lin(float d) { float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec3 viewAt(vec2 uv, float d) { vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
/**
 * Screen-space reflection for standing water (P3). Water is horizontal, so the reflected ray is the view ray mirrored
 * about world up. It marches in view space with growing steps against the depth buffer, refines the hit, and returns
 * what the screen shows there after the haze (so the skylight shafts and the lit hall appear in the puddles).
 * Misses (ray leaves the screen or passes behind everything) return nothing: the material's analytic sky stays.
 */
vec4 ssr(vec2 uv, float d) {
  vec3 vp = viewAt(uv, d);
  vec3 nV = normalize((uView * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 vd = normalize(vp);
  vec3 r = reflect(vd, nV);
  float t = 0.18;
  vec3 q; vec2 huv = vec2(-1.0); float prevT = 0.0;
  for (int i = 0; i < 30; i++) {
    q = vp + r * t;
    if (q.z > -uNear) break;
    vec4 cl = uProj * vec4(q, 1.0); vec2 suv = cl.xy / cl.w * 0.5 + 0.5;
    if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) break;
    float sz = lin(texture2D(tDepth, suv).x), rz = -q.z;
    if (rz > sz + 0.03) {
      if (rz - sz < 0.6 + t * 0.12) {
        // refine between the last miss and this hit
        float a = prevT, b = t;
        for (int k = 0; k < 5; k++) { float m = 0.5 * (a + b); vec3 qm = vp + r * m; vec4 cm = uProj * vec4(qm, 1.0); vec2 um = cm.xy / cm.w * 0.5 + 0.5;
          if (-qm.z > lin(texture2D(tDepth, um).x) + 0.03) b = m; else a = m; }
        vec3 qh = vp + r * b; vec4 ch = uProj * vec4(qh, 1.0); huv = ch.xy / ch.w * 0.5 + 0.5; t = b;
      }
      break;
    }
    prevT = t; t *= 1.24; t += 0.05;
  }
  if (huv.x < 0.0) return vec4(0.0);
  vec2 e = smoothstep(0.0, 0.08, huv) * smoothstep(1.0, 0.92, huv);
  float fade = e.x * e.y * (1.0 - smoothstep(30.0, 70.0, t));
  vec4 hc = texture2D(tColor, huv); vec4 ha = texture2D(tAtm, huv);
  return vec4(hc.rgb * ha.a + ha.rgb, fade);
}
void main() {
  vec4 c = texture2D(tColor, vUv);
  float d0 = texture2D(tDepth, vUv).x;
  float dz = lin(d0);
  if (uSSR > 0.5 && c.a < 0.995 && d0 < 0.99999) {
    float m = clamp((1.0 - c.a) * 2.0, 0.0, 1.0);
    vec4 rf = ssr(vUv, d0);
    vec3 vd = normalize(viewAt(vUv, d0)); vec3 nV = normalize((uView * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    float F = 0.02 + 0.98 * pow(1.0 - clamp(dot(-vd, nV), 0.0, 1.0), 5.0);
    c.rgb += rf.rgb * rf.a * F * m;
    if (uSSR > 1.5) c.rgb = vec3(m, rf.a, F);
  }
  // joint bilateral upsample: weight the four nearest low-res texels by depth similarity
  vec2 lp = vUv * uLowRes; vec2 b = (floor(lp) + 0.5) / uLowRes; vec2 f = lp - floor(lp) - 0.5;
  vec4 acc = vec4(0.0); float wsum = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    vec2 uv = b + o / uLowRes;
    vec2 dd = o - f; float bw = exp(-dot(dd, dd) * 0.9);
    float sz = lin(texture2D(tDepth, uv).x);
    float w = bw * (1.0 / (0.02 + abs(sz - dz) / max(dz, 0.1) * 40.0)) + 1e-5;
    acc += texture2D(tAtm, uv) * w; wsum += w;
  }
  vec4 a = acc / wsum;
  gl_FragColor = vec4(c.rgb * a.a + a.rgb, 1.0);
}`,Yl="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";class a_ extends br{constructor(e,i){super();rt(this,"march");rt(this,"comp");rt(this,"resolve");rt(this,"rt");rt(this,"hist");rt(this,"qM");rt(this,"qC");rt(this,"qR");rt(this,"prevVP",new Ot);rt(this,"hasHist",!1);rt(this,"frame",0);rt(this,"scale",.5);rt(this,"temporal",.88);this.camera=e,this.rt=new ai(2,2,{type:fn,depthBuffer:!1});const s=()=>new ai(2,2,{type:fn,depthBuffer:!1,minFilter:Fn,magFilter:Fn});this.hist=[s(),s()],this.march=new tn({vertexShader:Yl,fragmentShader:s_,depthTest:!1,depthWrite:!1,uniforms:{tDepth:{value:null},tShadow:{value:null},tNoise:{value:i},uProjInv:{value:new Ot},uCamWorld:{value:new Ot},uCamPos:{value:new R},uShadowMat:{value:new Ot},uShadowOn:{value:0},uSpotPos:{value:new R},uSpotDir:{value:new R(0,0,-1)},uSpotAngle:{value:.4},uSpotCol:{value:new St(0,0,0)},uSunDir:{value:new R(0,-1,0)},uSunCol:{value:new St(0,0,0)},uFogCol:{value:new St(.0125,.0117,.0106)},uDensity:{value:.0045},uFogY0:{value:0},uFogH:{value:45},uBore:{value:new R(0,-246,50)},uBoreCol:{value:new St(.026,.031,.04)},uSkyAmb:{value:3.4},uFrame:{value:0},uBoreY:{value:new dt(-160,140)},uSunBox:{value:new me(-196,1e6,-1e6,1e6)},uSunCyl:{value:new R(0,0,0)},uSteps:{value:24},uTime:{value:0},uMaxDist:{value:260},uRes:{value:new dt}}}),this.comp=new tn({vertexShader:Yl,fragmentShader:o_,depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tAtm:{value:this.rt.texture},tDepth:{value:null},uLowRes:{value:new dt(1,1)},uNear:{value:.1},uFar:{value:1e3},uSSR:{value:1},uProj:{value:new Ot},uProjInv:{value:new Ot},uView:{value:new Ot},uTime:{value:0},uRes:{value:new dt(1,1)}}}),this.resolve=new tn({vertexShader:Yl,fragmentShader:r_,depthTest:!1,depthWrite:!1,uniforms:{tCur:{value:this.rt.texture},tHist:{value:null},tDepth:{value:null},uProjInv:{value:new Ot},uCamWorld:{value:new Ot},uPrevViewProj:{value:new Ot},uLowRes:{value:new dt(1,1)},uBlend:{value:0},uMaxDist:{value:260},uCamPos:{value:new R}}}),this.qM=new oo(this.march),this.qC=new oo(this.comp),this.qR=new oo(this.resolve)}setSize(e,i){const s=Math.max(2,Math.round(e*this.scale)),r=Math.max(2,Math.round(i*this.scale));this.rt.setSize(s,r),this.hist[0].setSize(s,r),this.hist[1].setSize(s,r),this.hasHist=!1,this.comp.uniforms.uLowRes.value.set(s,r),this.resolve.uniforms.uLowRes.value.set(s,r),this.march.uniforms.uRes.value.set(s,r)}render(e,i,s){const r=this.camera,o=this.march.uniforms;o.tDepth.value=s.depthTexture,o.uProjInv.value.copy(r.projectionMatrixInverse),o.uCamWorld.value.copy(r.matrixWorld),o.uCamPos.value.setFromMatrixPosition(r.matrixWorld),o.uFrame.value=this.temporal>0?this.frame%64:0,e.setRenderTarget(this.rt),this.qM.render(e);let a=this.rt.texture;if(this.temporal>0){const l=this.resolve.uniforms,h=this.hist[this.frame&1],u=this.hist[this.frame+1&1];l.tHist.value=h.texture,l.tDepth.value=s.depthTexture,l.uProjInv.value.copy(r.projectionMatrixInverse),l.uCamWorld.value.copy(r.matrixWorld),l.uCamPos.value.copy(o.uCamPos.value),l.uPrevViewProj.value.copy(this.prevVP),l.uBlend.value=this.hasHist?this.temporal:0,l.uMaxDist.value=o.uMaxDist.value,e.setRenderTarget(u),this.qR.render(e),a=u.texture,this.hasHist=!0}this.prevVP.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.frame++;const c=this.comp.uniforms;c.tAtm.value=a,c.tColor.value=s.texture,c.tDepth.value=s.depthTexture,c.uNear.value=r.near,c.uFar.value=r.far,c.uProj.value.copy(r.projectionMatrix),c.uProjInv.value.copy(r.projectionMatrixInverse),c.uView.value.copy(r.matrixWorldInverse),c.uTime.value=o.uTime.value,e.setRenderTarget(this.renderToScreen?null:i),this.qC.render(e)}reset(){this.hasHist=!1}dispose(){this.hist.forEach(e=>e.dispose()),this.resolve.dispose(),this.qR.dispose(),this.rt.dispose(),this.march.dispose(),this.comp.dispose(),this.qM.dispose(),this.qC.dispose()}}const c_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.035},uVig:{value:.32},uCurve:{value:.5},uSat:{value:1.22}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uGrain; uniform float uVig; uniform float uCurve; uniform float uSat; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main(){ vec4 c = texture2D(tDiffuse, vUv);
  vec2 q = vUv - 0.5; float v = 1.0 - uVig * smoothstep(0.25, 0.85, dot(q, q) * 2.2);
  float g = (h(vUv * 1000.0 + fract(uTime) * 91.0) - 0.5) * uGrain;
  vec3 col = c.rgb * v;
  // grade: a gentle S-curve around mid-grey (keeps detail at both ends) and a split tone, cool shadows / warm highlights
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  // AgX rolls highlights off gently but leaves the image grey: recover saturation in the mids, then the S-curve
  col = max(mix(vec3(l), col, uSat), 0.0);
  vec3 sc = mix(col, col * col * (3.0 - 2.0 * col), uCurve);
  // split tone: cool teal shadows (the cold air), warm amber highlights (the stone in light)
  sc += vec3(-0.008, 0.002, 0.014) * (1.0 - smoothstep(0.0, 0.3, l)) + vec3(0.02, 0.007, -0.016) * smoothstep(0.35, 0.85, l);
  gl_FragColor = vec4(sc + g * (0.35 + c.rgb), c.a); }`};function l_(n,t=26){const e=new Float32Array(n*3),i=new Float32Array(n);let s=99;const r=()=>(s=Math.imul(s,48271)%2147483647>>>0)/2147483647;for(let l=0;l<n;l++)e[l*3]=r()*t,e[l*3+1]=r()*t,e[l*3+2]=r()*t,i[l]=r();const o=new Se;o.setAttribute("position",new ge(e,3)),o.setAttribute("aR",new ge(i,1)),o.boundingSphere=new wr(new R,1e6);const a=new tn({transparent:!0,depthWrite:!1,blending:_r,uniforms:{uCam:{value:new R},uBox:{value:t},uTime:{value:0},uPx:{value:1},uSpotPos:{value:new R},uSpotDir:{value:new R(0,0,-1)},uSpotAngle:{value:.4},uSpotCol:{value:new St},tShadow:{value:null},uShadowMat:{value:new Ot},uShadowOn:{value:0},uSunCol:{value:new St}},vertexShader:`
#include <packing>
${RA}
attribute float aR;
uniform vec3 uCam; uniform float uBox; uniform float uTime; uniform float uPx;
uniform vec3 uSpotPos; uniform vec3 uSpotDir; uniform float uSpotAngle; uniform vec3 uSpotCol;
uniform sampler2D tShadow; uniform mat4 uShadowMat; uniform float uShadowOn; uniform vec3 uSunCol;
varying vec3 vCol; varying float vA;
void main() {
  vec3 drift = vec3(sin(uTime * 0.07 + aR * 40.0) * 0.6, -uTime * (0.02 + aR * 0.05), cos(uTime * 0.05 + aR * 17.0) * 0.6);
  vec3 p = mod(position + drift - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
  vec3 v = p - uSpotPos; float dl = length(v);
  float cone = beamProfile(acos(clamp(dot(v / dl, uSpotDir), -1.0, 1.0)) / uSpotAngle);
  vec3 c = uSpotCol * cone / max(dl * dl, 0.8);
  if (uShadowOn > 0.5) {
    vec4 sc = uShadowMat * vec4(p, 1.0);
    if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0)
      c += uSunCol * step(sc.z, unpackRGBAToDepth(texture2D(tShadow, sc.xy)) - 0.0004);
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dcam = -mv.z;
  float fadeBox = 1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(p - uCam));
  vA = fadeBox * smoothstep(0.25, 1.2, dcam) * (0.4 + 0.6 * fract(aR * 13.0));
  vCol = c;
  gl_PointSize = clamp((0.010 + 0.016 * aR) * uPx * 900.0 / max(dcam, 0.3), 1.0, 7.0);
}`,fragmentShader:`
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float r = dot(q, q); if (r > 0.25) discard; float s = exp(-r * 18.0); gl_FragColor = vec4(vCol * s * vA, 1.0); }`}),c=new hu(o,a);return c.frustumCulled=!1,c.renderOrder=5,{points:c,material:a,count:n}}const DA=1.7;class h_{constructor(t){rt(this,"tex");rt(this,"data");rt(this,"level");rt(this,"peak");rt(this,"left");rt(this,"target");rt(this,"selected",-1);rt(this,"selT",0);rt(this,"activeCount",0);rt(this,"tmp",new R);rt(this,"lastSel",-1);this.recs=t;const e=t.length,i=Math.max(64,Math.ceil(e/64));this.data=new Float32Array(64*i*4),t.forEach((s,r)=>{this.data[r*4+2]=s.w,this.data[r*4+3]=s.h}),this.tex=new Ea(this.data,64,i,dn,Nn),this.tex.magFilter=this.tex.minFilter=oi,this.tex.needsUpdate=!0,this.level=new Float32Array(e),this.peak=new Float32Array(e),this.left=new Float32Array(e).fill(99),this.target=new Float32Array(e)}exposure(t,e){if(e.effIntensity<=0||t.kind!==0)return 0;const i=e.light.position,s=this.tmp.subVectors(t.center,i),r=s.length();s.divideScalar(r);const o=s.dot(e.dir),a=e.profileAt(s);if(a<=0)return 0;const c=Math.max(0,-s.dot(t.normal));if(e.hitName&&!e.hitName.startsWith("wall")&&r*o>e.hitDist+1.2)return 0;const l=e.effIntensity/Math.max(r*r,.5),h=Cn.intensity/(Cn.calib*Cn.calib);return Math.min(1.15,Math.sqrt(Math.min(1,a))*Math.sqrt(c)*Math.min(1,1.25*l/h))}update(t,e,i=!1){let s=0,r=!1;for(let a=0;a<this.recs.length;a++){const c=this.recs[a],l=Math.abs(c.center.z-e.aim.z)<30&&Math.abs(c.center.x-e.aim.x)<30?this.exposure(c,e):0;this.target[a]=l;let h=this.level[a];if(l>=h-.001)h=i?l:h+(l-h)*(1-Math.exp(-t*3.2)),this.peak[a]=h,this.left[a]=0;else{this.left[a]+=t;const u=Math.min(1,this.left[a]/DA);h=Math.max(l,this.peak[a]*(1-u*u*(3-2*u)))}(Math.abs(h-this.level[a])>1e-4||h>0&&this.data[a*4]!==h)&&(this.data[a*4]=h,r=!0),this.level[a]=h,h>.02&&s++}const o=this.selT;this.selT=this.selected>=0?Math.min(1,this.selT+t/.6):Math.max(0,this.selT-t/.5),this.selT!==o&&(r=!0);for(let a=0;a<this.recs.length;a++){const c=a===this.lastSel?this.selT:0;this.data[a*4+1]!==c&&(this.data[a*4+1]=c,r=!0)}this.selected>=0&&(this.lastSel=this.selected),r&&(this.tex.needsUpdate=!0),this.activeCount=s}raise(t,e){e<=this.level[t]||(this.level[t]=e,this.peak[t]=e,this.left[t]=0,this.data[t*4]=e,this.tex.needsUpdate=!0)}pick(t,e,i,s){if(!s.startsWith("wall"))return null;const r=s==="wallR"?1:-1,o=r*Vt.hw;if(Math.abs(t.direction.x)<1e-4)return null;const a=(o-t.origin.x)/t.direction.x;if(a<0||a>e||a>i+.5)return null;const c=t.origin.y+t.direction.y*a,h=-(t.origin.z+t.direction.z*a);let u=null;for(const f of this.recs)if(f.side===r&&h>=f.s0-.08&&h<=f.s1+.08&&c>=f.y0-.08&&c<=f.y1+.08){u=f.kind===4?this.recs[f.master]:f;break}return u&&u.kind===0?u:null}focusFor(t,e){const i=Ma(t.side),s=t.center.clone(),r=Math.max(t.w/1.7,t.h/1.1,1),o=Math.min(e?2.6:2.5,(e?2:1.85)+.3*(r-1)),a=s.clone().addScaledVector(i.h,o);return{id:`rec-${t.id}`,kind:"record",title:f_(t),meta:d_(t),body:PA(t),pos:[a.x,a.y,a.z],target:[s.x,s.y,s.z],fov:Math.min(54,40+6*(r-1))}}}const u_=["D","C","B","A"];function f_(n){return`Record S3-${n.side>0?"E":"W"}${String(n.id).padStart(4,"0")}`}function d_(n){const t=n.span?`panel of ${(n.span[1]-n.span[0]+1)*(n.span[3]-n.span[2]+1)} niches, ${n.w.toFixed(1)} × ${n.h.toFixed(1)} m`:`row ${n.row+1}, niche ${n.col+1}`;return`Band ${u_[n.band]} · segment ${n.seg+1} · ${t} · cut ${n.depth.toFixed(2)} m deep`}function PA(n){const t=r=>r-Math.floor(r),e=t(n.seed*29.3),i=t(n.seed*51.1),s=[];return s.push(`${Math.round(7+e*9)} contour grooves per metre, broken into runs`),i>=.3&&s.push(e>=.55?"two sets of partial rings":"one set of partial rings"),s.push("scattered drill points"),e>=.25&&s.push("a chiselled border"),`Cut into the face: ${s.join(", ")}. Weathering has worn part of it away, most of all toward the bottom.${i<.35?" The grooves are cut unusually fine.":""}`}const LA=[{p:0,pos:[0,1.62,31],target:[0,1.75,0],fov:50,label:"A narrow cut"},{p:.07,pos:[0,1.62,19],target:[.1,1.9,-20],fov:50},{p:.15,pos:[0,1.64,6],target:[0,2.5,-40],fov:52},{p:.22,pos:[0,1.66,-1.2],target:[-1,6,-60],fov:56,label:"The gallery opens",mTarget:[-1,17,-60]},{p:.29,pos:[.4,1.68,-5.4],target:[-6,13,-90],fov:60,mPos:[-1.2,1.68,-5],mTarget:[-9,30,-40]},{p:.35,pos:[.6,1.72,-6.85],target:[3,-21,-55],fov:60,mPos:[3,1.72,-7.1],mTarget:[13,-16,-30],label:"A thousand metres of rock"},{p:.41,pos:[4.6,1.66,-4.7],target:[20,-3,-32],fov:56,mTarget:[20,-12,-26]},{p:.47,pos:[12,1.65,-1.45],target:[23,1.5,-30],fov:54},{p:.53,pos:[21.9,1.65,-1.6],target:[22.6,2.4,-40],fov:54,label:"Every niche a record",mPos:[21.4,1.65,-1.8],mTarget:[23.6,12,-26]},{p:.6,pos:[22.05,1.65,-18],target:[22.6,2.8,-60],fov:54,mTarget:[23.2,7,-45]},{p:.66,pos:[22,1.65,-37.6],target:[24,1.7,-47],fov:50},{p:.72,pos:[22.05,1.65,-46.2],target:[24,1.5,-48.6],fov:48,label:"Hold the light to them",mTarget:[24.4,1.4,-47.61]},{p:.8,pos:[22.05,1.65,-51.6],target:[24,1.7,-52.4],fov:48,mTarget:[24.4,1.4,-52.43]},{p:.86,pos:[22,1.65,-66],target:[19,1.4,-78],fov:52},{p:.91,pos:[19.6,1.65,-77.85],target:[0,1.4,-78.4],fov:54,label:"The crossing",mTarget:[2,-6,-88]},{p:.96,pos:[6,1.66,-78.1],target:[2,1.6,-150],fov:56,mTarget:[2,10,-150]},{p:1,pos:[1.5,1.68,-78.3],target:[0,3.5,-180],fov:56,mTarget:[0,8,-180]}];LA.filter(n=>n.label).map(n=>({p:n.p,label:n.label}));const vn={cx:0,cz:92,r:38,y0:0,rim:184,plateau:196},Mn={r0:38,r1:62,steps:8},rn={x:8.5,z0:140,z1:232,every:11.5,size:2.4,h:12.5},Go={z0:36,z1:55.5,hw:1.6,h:4.2,hOut:6},Nt={cx:0,cz:-246},lr={pitR:15},Xl={y1:-330},Ee={cy:-420,r:54,ringY:-404,ringR:35,spineY0:-470,spineY1:-388},Vn={s1:[0,.12],s2:[.12,.3],s3:[.3,.56],s4:[.56,.8],s5:[.8,.93],s6:[.93,1]};function*co(n){const{as:t,bs:e}=n,i=t.length,s=e.length,r=i*s,o=new Float32Array(r*3),a=new Float32Array(r),c=new Float32Array(r*4),l=n.origin,h=n.a,u=n.b,f=n.h,d={h:0,ao:1,rec:-1,seed:0,u:0,v:0};for(let p=0;p<s;p++){for(let C=0;C<i;C++){const x=t[C],v=e[p];d.h=0,d.ao=1,d.rec=-1,d.seed=0,d.u=0,d.v=0,d.dx=0,d.dy=0,n.vertex(x,v,d);const y=p*i+C,M=x+(d.dx??0),S=v+(d.dy??0);o[y*3]=l.x+h.x*M+u.x*S+f.x*d.h,o[y*3+1]=l.y+h.y*M+u.y*S+f.y*d.h,o[y*3+2]=l.z+h.z*M+u.z*S+f.z*d.h,a[y]=d.ao,c[y*4]=d.rec,c[y*4+1]=d.seed,c[y*4+2]=d.u,c[y*4+3]=d.v}(p&15)===15&&(yield)}const A=new R().crossVectors(h,u).dot(f)<0,g=[];for(let p=0;p<s-1;p++)for(let C=0;C<i-1;C++){if(n.skip&&n.skip((t[C]+t[C+1])/2,(e[p]+e[p+1])/2))continue;const x=p*i+C,v=x+1,y=x+i,M=y+1,S=Math.abs(o[x*3]-o[M*3])+Math.abs(o[x*3+1]-o[M*3+1])+Math.abs(o[x*3+2]-o[M*3+2]),B=Math.abs(o[v*3]-o[y*3])+Math.abs(o[v*3+1]-o[y*3+1])+Math.abs(o[v*3+2]-o[y*3+2]);S<=B?A?g.push(x,M,v,x,y,M):g.push(x,v,M,x,M,y):A?g.push(x,y,v,v,y,M):g.push(x,v,y,v,M,y)}yield;const m=new Se;return m.setAttribute("position",new ge(o,3)),m.setAttribute("aAO",new ge(a,1)),m.setAttribute("aRec",new ge(c,4)),m.setIndex(r>65535?new ge(new Uint32Array(g),1):new ge(new Uint16Array(g),1)),m.computeVertexNormals(),m.computeBoundingSphere(),m.computeBoundingBox(),m}function Fs(n,t,e){const i=Math.max(1,Math.ceil(Math.abs(t-n)/e));return Array.from({length:i+1},(s,r)=>n+(t-n)*r/i)}function lo(...n){const t=n.flat().sort((i,s)=>i-s),e=[];for(const i of t)(!e.length||i-e[e.length-1]>1e-4)&&e.push(i);return e}const mr=new R;function Gc(n,t,e){return .08*De(n*.13,t*.11,e*.13)+.008*Kt(n*1.15,t*1.3,e*1.15,3)}function Hc(n,t,e,i){const s=t+.6*De(n*.02+5,.3,e*.02)+.15*De(n*.09,1.7,e*.09),r=s*1.1+.5*De(s*.31,7.7,.5),o=Math.floor(r),a=r-o,c=zt(o*7919+13);let l=c>.55?.03*Math.pow(Math.sin(Math.PI*a),.6):-.055*(1-c)*(.55+.45*(1-a));if(l-=.022*(1-Ct(0,.14,a)),i>0){const h=s*.17+.35*De(s*.05,3.3,.5)+.08*De(n*.03,t*.03,e*.03),u=Math.floor(h),f=h-u,d=zt(u*4271+5),A=d>.5?.55*Ct(0,.18,f)*(1-Ct(.82,1,f)):-.45*(1-d)*Math.sin(Math.PI*f);l+=i*(A+4*l)}return l}function ri(n,t,e){return .9*Kt(n*.15,t*.19,e*.15,3)+.38*xr(n*.5,t*.62,e*.5,2)-.25}function UA(n,t,e){const i=1.4*De(n*.07+3.1,.5,e*.07);return Math.max(Ct(ks.yMax-.2+i,ks.yMax+3.2+i,t),Ct(ks.yMin+.2+i,ks.yMin-3.5+i,t))}function Jl(n,t,e,i){const s=Ma(n),r=t*nn,o=r+nn,a=fA(n,t).map(y=>({...y,s0:y.s0+r,s1:y.s1+r,m0:y.m0+r,m1:y.m1+r})),c=_o.map((y,M)=>dA(n,M)),l=Ys.chamfer,h=Ys.e,u=[],f=e===0?[0,Ce.door.half,Ce.door.half+.025,.85,1.15,1.42,Ce.half,Ce.half+.03,1.6]:[0,Ce.door.half,Ce.door.half+.025,Ce.half,Ce.half+.03,1.6];u.push(f.map(y=>r+y),f.map(y=>o-y));for(const y of a)e===0?u.push([y.s0,y.m0-.22,y.m0-l,y.m0,y.m0+h,...Fs(y.m0+h,y.m1-h,.5),y.m1-h,y.m1,y.m1+l,y.m1+.22,y.s1]):u.push([y.s0,y.m0,y.m0+h,(y.m0+y.m1)/2,y.m1-h,y.m1,y.s1]);const d=[];c.forEach(y=>y.forEach(M=>{e===0?d.push([M.y0,M.m0-.2,M.m0-l,M.m0,M.m0+h,...Fs(M.m0+h,M.m1-h,.42),M.m1-h,M.m1,M.m1+l,M.m1+.2,M.y1]):d.push([M.y0,M.m0,M.m0+h,M.m1-h,M.m1,M.y1])})),d.push(Fs(Vt.floor,ks.yMin,e===0?1.1:1.9),Fs(ks.yMax,Vt.ceil,e===0?.8:1.6));for(const y of ps)d.push([y-Ve.thick-1.2,y-Ve.thick,y,y+Ce.door.h,y+Ce.door.h+.025,y+.4]);const A=lo(...d),g=[];for(let y=0;y<A.length-1;y++)A[y+1]-A[y]>(e===0?.7:1.8)&&g.push(...Fs(A[y],A[y+1],e===0?.6:1.6));const m=lo(...u).filter(y=>y>=r-1e-6&&y<=o+1e-6),p=lo(A,g),C=y=>a.find(M=>y>=M.s0-1e-6&&y<=M.s1+1e-6),x=y=>{for(let M=0;M<_o.length;M++){const S=c[M];if(!(y<S[0].y0-1e-6||y>S[S.length-1].y1+1e-6)){for(let B=0;B<S.length;B++)if(y>=S[B].y0-1e-6&&y<=S[B].y1+1e-6)return[M,B]}}return null},v=(y,M,S)=>{mr.copy(s.origin).addScaledVector(s.a,y).addScaledVector(s.b,M);const B=mr.x,E=mr.z;let _=Gc(B,M,E),T=1,z=.5;const G=Math.round(y/nn),J=Math.abs(y-G*nn),Z=UA(B,M,E);if(J<=1.6+1e-6){let Y=0;J<=1.42?Y=Ce.out:J<=Ce.half?Y=Ce.out-.08*(J-1.42)/.08:J<=Ce.half+.03&&(Y=Ce.out-.08-(Ce.out-.08)*(J-Ce.half)/.03);const U=Ct(1,1.5,J)*(1-Ct(1.5,1.6,J)),D=Ct(.1,.45,Kt(B*2.1+9,M*1.7,E*2.1,2))*.16*U;_+=Y-D,z=.75,T*=1-D*2.2,J>Ce.half&&(T*=.62+.38*Ct(Ce.half,1.6,J));for(const V of ps)EE(n,G,V)&&J<=Ce.door.half+1e-6&&M>V+1e-4&&M<V+Ce.door.h-1e-4&&(_=Ce.out-Ce.door.depth,T=.18)}else{const Y=C(y),U=x(M);if(Y&&U){const[D,V]=U,K=c[D][V],$=a.indexOf(Y);let ht=Math.min(y-Y.m0,Y.m1-y),mt=NaN;const w=Math.min(M-K.m0,K.m1-M);let F=Xo(n,t,D,V,$);const O=i[i[F].master];if(O.span){const[tt,ft,Q,Xt]=O.span;ht=Math.min(y-a[tt].m0,a[ft].m1-y),F=O.id,mt=Math.min(M-c[D][Q].m0,c[D][Xt].m1-M)}const N=Number.isNaN(mt)?w:mt;O.span||(y>Y.m1&&$<a.length-1&&i[F].mergeNext?ht=1:y<Y.m0&&$>0&&i[Xo(n,t,D,V,$-1)].mergeNext?(F=Xo(n,t,D,V,$-1),ht=1):(i[F].mergeNext&&y>Y.m1-h||$>0&&i[Xo(n,t,D,V,$-1)].mergeNext&&y<Y.m0+h)&&(ht=1));const k=i[F],X=Math.max(-ht,-N),ot=k.kind===2,st=ot?.5:.22;if(k.kind===3)z=1;else if(X>0){X<l&&(_+=-l*(1-X/l)),ht<0&&N>-l?_-=.05*Ct(l,.2,-ht):M<K.m0&&M>K.m0-.2-1e-4&&(_+=.06*Ct(0,l,K.m0-M));const tt=1-us(X/(ot?st:.1),0,1),ft=Kt(B*2.7+F*.13,M*2.9,E*2.7,2),Q=Ct(ot?-.2:.06,ot?.25:.36,ft)*(ot?.42:.15)*tt*tt;_-=Q,T*=1-Q*2,T*=.86+.14*Ct(0,.18,X)}else{const tt=Math.min(ht,N);if(tt<h*.5){const ft=Kt(B*2.7+F*.13,M*2.9,E*2.7,2);_+=-l-Ct(.06,.36,ft)*(ot?.4:.14),z=0,T*=.72}else{z=0,_=-k.depth+k.tilt[0]*(y-(k.s0+k.s1)/2)+k.tilt[1]*(M-(k.y0+k.y1)/2)+(ot?.18*Kt(B*1.3,M*1.3,E*1.3,3):k.kind===1?.03*Kt(B*3,M*3,E*3,2):.004*De(B*4,M*4,E*4));const ft=1-.35*us((k.depth-.3)/.3,0,1);if(T=(.4+.45*Ct(0,.34,tt))*ft,k.kind!==1){S.rec=F,S.seed=k.kind*10+k.seed;const Q=(y-k.s0)/(k.s1-k.s0);S.u=n>0?1-Q:Q,S.v=(M-k.y0)/(k.y1-k.y0)}}}}}for(const Y of ps){const U=Y-Ve.thick-M;U>-.001&&U<2.2&&(T*=.5+.5*Ct(0,2.2,U));const D=M-Y;D>-.001&&D<.7&&(T*=.7+.3*Ct(0,.7,D))}_+=Hc(B,M,E,Z)*Math.max(z,Z),Z>0&&(_+=Z*ri(B,M,E)*1.2,T*=1-.25*Z*us(.5-Kt(B*.4,M*.4,E*.4,2),0,1)),T*=.55+.45*Ct(Vt.ceil,Vt.ceil-7,M),S.h=_,S.ao=us(T,.08,1)};return{as:m,bs:p,origin:s.origin,a:s.a,b:s.b,h:s.h,vertex:v}}const A_=[[Vt.floor,ks.yMin],[ks.yMin,-18-Ve.thick],[-18-Ve.thick,-.62],[-.62,16-Ve.thick],[16-Ve.thick,Vt.ceil]];function Kl(n,t,e){return{...n,bs:n.bs.filter(i=>i>=t-1e-6&&i<=e+1e-6)}}function di(n){const t=lo(Fs(n.a0,n.a1,n.step),(n.extraA??[]).filter(i=>i>n.a0&&i<n.a1)),e=lo(Fs(n.b0,n.b1,n.step),(n.extraB??[]).filter(i=>i>n.b0&&i<n.b1));return{as:t,bs:e,origin:n.origin,a:n.a,b:n.b,h:n.h,skip:n.skip,vertex:(i,s,r)=>{mr.copy(n.origin).addScaledVector(n.a,i).addScaledVector(n.b,s);const o=n.height(mr.x,mr.y,mr.z,i,s);let a=1;if(n.edgeTaper){const c=Math.min(i-n.a0,n.a1-i,s-n.b0,n.b1-s);a=Ct(0,n.edgeTaper,c)}r.h=o.h*a,r.ao=o.ao}}}const se=(n,t,e)=>new R(n,t,e);function p_(){const n=[],t=(l,h,u)=>{const f=UA(l,h,u);return Gc(l,h,u)+(f>0?f*ri(l,h,u)*1.2:0)},e=(l,h,u,f,d,A,g)=>{const m=Math.abs(l)-u,p=h-d,C=f-h,x=Math.max(m,p,C);return x<A&&x>0?-g:0};n.push({name:"endNear",spec:di({origin:se(0,0,Vt.zNear),a:se(1,0,0),b:se(0,1,0),h:se(0,0,-1),a0:-24-1.5,a1:Vt.hw+1.5,b0:Vt.floor,b1:Vt.ceil+2,step:.8,extraA:[-1.6,qt.hw,-1.6-.02,qt.hw+.02,-1.6-.7,qt.hw+.7,-1.6-.72,qt.hw+.72],extraB:[0,qt.h,qt.h+.02,qt.h+.7,qt.h+.72],height:(l,h,u,f,d)=>{const A=e(f,d,qt.hw+.02,0,qt.h+.02,.7,.22);return{h:t(l,h,u)+A,ao:A<0?.7:1}},skip:(l,h)=>Math.abs(l)<qt.hw&&h>0&&h<qt.h})}),n.push({name:"endFar",spec:di({origin:se(0,0,Vt.zFar),a:se(-1,0,0),b:se(0,1,0),h:se(0,0,1),a0:-24-1.5,a1:Vt.hw+1.5,b0:Vt.floor,b1:Vt.ceil+2,step:1.1,extraA:[-7,Be.hw,-7-1.6,Be.hw+1.6,-7-1.65,Be.hw+1.65],extraB:[Be.y0,Be.y1,Be.y1+1.6,Be.y1+1.65,Be.y0-1.6,Be.y0-1.65],height:(l,h,u,f,d)=>{const A=e(f,d,Be.hw,Be.y0,Be.y1,1.62,.5);return{h:t(l,h,u)+A,ao:A<0?.75:1}},skip:(l,h)=>Math.abs(l)<Be.hw&&h>Be.y0&&h<Be.y1})}),n.push({name:"ceiling",spec:di({origin:se(0,Vt.ceil,0),a:se(1,0,0),b:se(0,0,-1),h:se(0,-1,0),a0:-24-1.5,a1:Vt.hw+1.5,b0:-2,b1:182,step:1.3,extraA:[-$r[0].hw,$r[0].hw],extraB:$r.flatMap(l=>[-l.z0,-l.z1]),height:(l,h,u)=>({h:.6*ri(l,h,u)+.6,ao:.6}),skip:(l,h)=>$r.some(u=>Math.abs(l)<u.hw&&-h<u.z0&&-h>u.z1)})}),n.push({name:"abyss",spec:di({origin:se(0,Vt.floor,0),a:se(1,0,0),b:se(0,0,-1),h:se(0,1,0),a0:-25,a1:Vt.hw+1,b0:-1,b1:181,step:2.2,height:(l,h,u)=>({h:1.8*ri(l,h,u)+2*xr(l*.09,0,u*.09,2),ao:.5})})});const i=qt.z0-.05,s=qt.z1,r=(l,h,u)=>.03*Kt(l*1.4,h*1.4,u*1.4,3)+.05*De(l*.5,h*.5,u*.5)+.02*xr(l*3.1,h*3.1,u*3.1,2);n.push({name:"passFloor",spec:di({origin:se(0,0,0),a:se(1,0,0),b:se(0,0,1),h:se(0,1,0),a0:-1.6,a1:qt.hw,b0:i,b1:s,step:.2,edgeTaper:.15,height:(l,h,u,f)=>({h:.6*r(l,h,u)-.012*(1-Math.abs(f)/qt.hw),ao:.55+.45*Ct(0,.6,qt.hw-Math.abs(f))})})}),n.push({name:"passCeil",spec:di({origin:se(0,qt.h,0),a:se(1,0,0),b:se(0,0,-1),h:se(0,-1,0),a0:-1.6,a1:qt.hw,b0:-s,b1:-i,step:.24,edgeTaper:.15,height:(l,h,u,f)=>({h:r(l,h,u)*1.3,ao:.5+.4*Ct(0,.6,qt.hw-Math.abs(f))})})});for(const l of[-1,1])n.push({name:`passWall${l}`,spec:di({origin:se(l*qt.hw,0,0),a:se(0,0,l),b:se(0,1,0),h:se(-l,0,0),a0:l>0?i:-s,a1:l>0?s:-i,b0:0,b1:qt.h,step:.2,edgeTaper:.15,height:(h,u,f,d,A)=>({h:r(h,u,f)*1.4,ao:(.55+.45*Ct(0,.7,A))*(.6+.4*Ct(0,.6,qt.h-A))})})});const o=Vt.zFar+.3,a=Be.z1-1,c=(l,h,u)=>.35*ri(l,h,u)+.2;n.push({name:"throatFloor",spec:di({origin:se(0,Be.y0,0),a:se(1,0,0),b:se(0,0,-1),h:se(0,1,0),a0:-7,a1:Be.hw,b0:-o,b1:-a,step:.9,edgeTaper:.6,height:(l,h,u)=>({h:c(l,h,u),ao:.6})})}),n.push({name:"throatCeil",spec:di({origin:se(0,Be.y1,0),a:se(1,0,0),b:se(0,0,1),h:se(0,-1,0),a0:-7,a1:Be.hw,b0:a,b1:o,step:.9,edgeTaper:.6,height:(l,h,u)=>({h:c(l,h,u),ao:.5})})});for(const l of[-1,1])n.push({name:`throatWall${l}`,spec:di({origin:se(l*Be.hw,0,0),a:se(0,0,-l),b:se(0,1,0),h:se(-l,0,0),a0:l>0?-o:a,a1:l>0?-a:o,b0:Be.y0,b1:Be.y1,step:.9,edgeTaper:.6,height:(h,u,f)=>({h:c(h,u,f),ao:.65})})});return n}const rd=[-36,-10,30,66,102];function m_(){const{cx:n,cz:t,r:e,y0:i,y1:s}=Ps,r=180,o=3.6,a=lo(Fs(i,s,2.2),...rd.map(g=>[g-.9,g-.7,g,g+.15,g+.3,g+o-.3,g+o-.15,g+o,g+o+.2])),c=a.length-1,l=[],h=[],u=[],f=Math.atan2(0-n,Vt.zFar-t),d=2*Math.PI*e;for(let g=0;g<=c;g++){const m=a[g];for(let p=0;p<=r;p++){const C=p/r*Math.PI*2,x=Math.sin(C),v=Math.cos(C),y=n+x*e,M=t+v*e;let S=1.2*ri(y,m,M)+.9*Kt(y*.05,m*.03,M*.05,2)+2.4*Hc(y,m,M,1),B=.75;for(const _ of rd)if(m>_+.1&&m<_+o-.05){S=-1.6+.15*Kt(y*.4,m*.4,M*.4,2),B=.45;const T=C/(Math.PI*2)*d,z=Math.round(T/9);Math.abs(T-z*9)<1.25&&m<_+o-.35&&zt(z*13+_)<.8&&(S=-7,B=.08)}else m>_-.95&&m<=_+.1&&(S=Math.min(S,.2));const E=e-S;l.push(n+x*E,m,t+v*E),h.push(B)}}for(let g=0;g<c;g++)for(let m=0;m<r;m++){const p=(m+.5)/r*Math.PI*2,C=(a[g]+a[g+1])/2;let x=Math.abs(p-f);if(x=Math.min(x,Math.PI*2-x),x<.16&&C>Be.y0&&C<Be.y1)continue;const v=g*(r+1)+m,y=v+1,M=v+r+1,S=M+1;u.push(v,M,y,y,M,S)}const A=new Se;return A.setAttribute("position",new Yt(l,3)),A.setAttribute("aAO",new Yt(h,1)),A.setAttribute("aRec",new Yt(new Array(l.length/3*4).fill(-1),4)),A.setIndex(u),A.computeVertexNormals(),A}function Zt(n,t,e,i={}){const s=new yi(n.x,n.y,n.z,Math.max(1,Math.round(e.x)),Math.max(1,Math.round(e.y)),Math.max(1,Math.round(e.z))),r=s.attributes.position,o=r.count,a=new Float32Array(o),c=n.x/2,l=n.y/2,h=n.z/2,u=i.chipR??.3,f=i.erosion??1,d=i.chip??.14,A=i.strata??0,g=i.seed??0,m=new R,p=new R,C=new R;for(let x=0;x<o;x++){m.fromBufferAttribute(r,x),p.set(us(m.x,-c+u,c-u),us(m.y,-l+u,l-u),us(m.z,-h+u,h-u)),C.subVectors(m,p);const v=C.length()||1;C.divideScalar(v);const y=+(Math.abs(m.x)>c-u)+ +(Math.abs(m.y)>l-u)+ +(Math.abs(m.z)>h-u),M=t.x+m.x,S=t.y+m.y,B=t.z+m.z;let E=f*Gc(M,S,B);A&&(E-=A*Ct(.25,.85,.5+.5*Math.sin(S*.55+1.7*De(M*.05,S*.02,B*.05)))*(.6+.4*Kt(M*.3,S*.6,B*.3,2)));let _=1;if(y>=2){const T=Kt(M*2.3+g,S*2.3,B*2.3,2);let z=Ct(0,.32,T)*d+.03;i.spall&&(z+=i.spall*Ct(.25,.65,De(M*.11+g,S*.07,B*.11))*Ct(-.2,.4,Kt(M*.6,S*.9,B*.6,2))),E-=z*(v/u),_=1-z*1.6}r.setXYZ(x,m.x+C.x*E,m.y+C.y*E,m.z+C.z*E),a[x]=us(_*(m.y<-l+.01?i.aoBottom??.55:1),.1,1)}return s.translate(t.x,t.y,t.z),s.deleteAttribute("uv"),s.setAttribute("aAO",new ge(a,1)),s.setAttribute("aRec",new ge(new Float32Array(o*4).fill(-1),4)),s.computeVertexNormals(),s}const Ft=(n,t,e)=>new R(n,t,e);function g_(){const n=[],t=Vt.ceil-Vt.floor+2;for(const e of ni.xs)for(const i of ni.zs){const s=ni.half*2*(.9+.1*ti(Math.abs(e*31+i))());n.push(Zt(Ft(s,t,s),Ft(e,(Vt.ceil+Vt.floor)/2,i),Ft(8,170,8),{chipR:.75,chip:.24,strata:.3,seed:e*3+i,spall:.75})),n.push(Zt(Ft(s+1.6,7,s+1.6),Ft(e,Vt.ceil-2.5,i),Ft(5,6,5),{chipR:.6,chip:.3,strata:.2,seed:e+i*3,spall:.5}))}for(const e of Cr)for(const i of ni.xs)n.push(Zt(Ft(3.2,2.2,2.6),Ft(i,e.y-e.thick-1.1,e.z+.2),Ft(3,3,3),{chipR:.2,chip:.1}));return Ni(n)}function v_(){const n=[];for(const e of ps)for(const i of[1,-1]){n.push(Zt(Ft(Ve.depth+.4,Ve.thick,180),Ft(i*(Vt.hw-Ve.depth/2+.2),e-Ve.thick/2,Vt.zFar/2),Ft(5,2,220),{chipR:.18,chip:.12,seed:e+i}));for(let s=-4;s>Vt.zFar+1;s-=4)Math.abs(-s%nn)<2.2||Math.abs(-s%nn-nn)<2.2||n.push(Zt(Ft(1.5,.9,.55),Ft(i*(Vt.hw-.75),e-Ve.thick-.45,s),Ft(2,2,1),{chipR:.12,chip:.06,erosion:.5}))}return n.push(Zt(Ft(Vt.hw*2,Ve.thick,Ve.depth+.3),Ft(0,-.62/2,-2.5/2),Ft(60,2,5),{chipR:.18,chip:.12})),n.push(Zt(Ft(Ze.hw*2,Ze.thick,7.5),Ft(0,-.85/2,Ze.z1/2),Ft(16,2,10),{chipR:.25,chip:.16})),n.push(Zt(Ft(Ze.hw*2-1.5,2.4,7.5-1),Ft(0,-.85-1.2,Ze.z1/2-.4),Ft(8,3,8),{chipR:.3,chip:.2,aoBottom:.4})),Ni(n)}function x_(){const n=[],t=2*(Vt.hw-Ve.depth)+.6;for(const e of Cr)n.push(Zt(Ft(t,e.thick,e.half*2),Ft(0,e.y-e.thick/2,e.z),Ft(70,2,5),{chipR:.2,chip:.14,seed:e.z})),n.push(Zt(Ft(t-1,1.3,1.5),Ft(0,e.y-e.thick-.65,e.z),Ft(50,2,2),{chipR:.2,chip:.1,seed:e.z+7,aoBottom:.5}));for(const e of $r){const i=e.z0-e.z1,s=(e.z0+e.z1)/2,r=Vt.ceil+e.depth/2;for(const o of[-1,1])n.push(Zt(Ft(.8,e.depth+1,i+1.6),Ft(o*(e.hw+.4),r,s),Ft(2,8,8),{chipR:.2,chip:.12,aoBottom:.8}));for(const o of[e.z0+.4,e.z1-.4])n.push(Zt(Ft(e.hw*2,e.depth+1,.8),Ft(0,r,o),Ft(4,8,2),{chipR:.2,chip:.12,aoBottom:.8}))}return Ni(n)}function E_(){const n=[];for(const t of[-36,-10,30,66,102]){const e=[Ft(Ps.r+1.4,0,0),Ft(Ps.r-3.2,0,0),Ft(Ps.r-3.2,-.9,0),Ft(Ps.r+1.4,-.9,0),Ft(Ps.r+1.4,0,0)].map(r=>new dt(r.x,r.y)),i=new Oc(e,96);i.translate(Ps.cx,t,Ps.cz),i.deleteAttribute("uv");const s=i.attributes.position.count;i.setAttribute("aAO",new ge(new Float32Array(s).fill(.7),1)),i.setAttribute("aRec",new ge(new Float32Array(s*4).fill(-1),4)),n.push(i)}return Ni(n)}function __(){const n=[];for(let t=1;t<Wi;t++)for(const e of[1,-1]){const i=new xa(.7,Vt.ceil-Vt.floor);i.rotateY(e>0?-Math.PI/2:Math.PI/2),i.translate(e*(Vt.hw-Ce.out+.3),(Vt.ceil+Vt.floor)/2,-t*nn),n.push(i)}return Ni(n)}function y_(){const n=[],t=(u,f,d,A,g,m)=>{const p=new yi(Math.abs(f-u),Math.abs(A-d),Math.abs(m-g));p.translate((u+f)/2,(d+A)/2,(g+m)/2),n.push(p)},e=Vt.hw+5,i=2,s=Vt.zFar-6,r=Vt.ceil+2;for(const u of[1,-1])t(u*(Vt.hw+1.8),u*e,Vt.floor-5,Vt.ceil+30,i,s);const o=[...$r].sort((u,f)=>f.z0-u.z0);let a=i;for(const u of o){t(-e,e,r,r+2.5,a,u.z0);for(const f of[1,-1])t(f*u.hw,f*e,r,r+2.5,u.z0,u.z1);a=u.z1}t(-e,e,r,r+2.5,a,s);const c=qt.hw,l=qt.z0-.2,h=qt.z1+1;for(const u of[1,-1])t(u*(c+.6),u*(c+6),-4,qt.h+8,l,h);return t(-7.6,c+6,qt.h+.6,qt.h+3,l,h),Ni(n.map(u=>u.toNonIndexed()))}function M_(){const n=[],t=(h,u)=>n.push({a:h,b:u}),e=Vt.hw-Ve.depth+pe.inset;for(const h of ps)for(const u of[1,-1]){const f=Cr.filter(A=>A.y===h).map(A=>[A.z+A.half,A.z-A.half]);let d=h===0?-2.8:-.3;for(const[A,g]of f.sort((m,p)=>p[0]-m[0]))t(Ft(u*e,h,d),Ft(u*e,h,A)),d=g;t(Ft(u*e,h,d),Ft(u*e,h,Vt.zFar+.3))}for(const h of[1,-1])t(Ft(h*Ze.hw,0,-2.8+pe.inset),Ft(h*(e+0),0,-2.8+pe.inset));for(const h of[1,-1])t(Ft(h*(Ze.hw-pe.inset),0,-2.8+pe.inset),Ft(h*(Ze.hw-pe.inset),0,Ze.z1+pe.inset));t(Ft(-6+pe.inset,0,Ze.z1+pe.inset),Ft(Ze.hw-pe.inset,0,Ze.z1+pe.inset));for(const h of Cr)for(const u of[-1,1]){const f=h.z+u*(h.half-pe.inset),d=u>0?[[-e,-12-ni.half-.2],[-12+ni.half+.2,12-ni.half-.2],[12+ni.half+.2,e]]:[[-e,e]];for(const[A,g]of d)t(Ft(A,h.y,f),Ft(g,h.y,f))}const i=[],s=[],r=[],o=[],a=new Ot,c=new qn,l=new R;for(const h of n){const u=h.a.distanceTo(h.b);if(u<.3)continue;const f=h.b.clone().sub(h.a).normalize(),d=Math.max(1,Math.round(u/pe.post));for(let A=0;A<=d;A++){const g=h.a.clone().lerp(h.b,A/d);i.push(new Ot().makeTranslation(g.x,g.y+pe.h/2,g.z)),c.setFromUnitVectors(Ft(1,0,0),f),s.push(new Ot().compose(Ft(g.x,g.y+.006,g.z),c,l.set(1,1,1)));for(const m of[-.055,.055])r.push(new Ot().makeTranslation(g.x+f.x*m,g.y+.016,g.z+f.z*m))}for(const[A,g]of[[pe.h,.03],[pe.h*.52,.018]]){const m=new Fi(g,g,u,8,1);m.rotateZ(Math.PI/2),c.setFromUnitVectors(Ft(1,0,0),f),a.compose(h.a.clone().lerp(h.b,.5).add(Ft(0,A,0)),c,l.set(1,1,1)),m.applyMatrix4(a),m.deleteAttribute("uv"),o.push(m)}}return{posts:i,plates:s,bolts:r,rails:Ni(o),runs:n.length}}function C_(n){const t=[];for(const e of n){if(!e.pin)continue;const i=Ma(e.side),s=i.origin.clone().addScaledVector(i.a,(e.s0+e.s1)/2).addScaledVector(i.b,e.y0-Ys.e+.016).addScaledVector(i.h,-.1);t.push(new Ot().compose(s,new qn,Ft(.12,.032,.34)))}return t}const L=(n,t,e)=>new R(n,t,e);function Mo(n,t,e){const i=n.attributes.position.count;n.attributes.aAO||n.setAttribute("aAO",new ge(t?Float32Array.from(t):new Float32Array(i).fill(1),1)),n.attributes.aRec||n.setAttribute("aRec",new ge(new Float32Array(i*4).fill(-1),4));for(const s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&s!=="aAO"&&s!=="aRec"&&n.deleteAttribute(s);if(!n.index){const s=new Uint32Array(i);for(let r=0;r<i;r++)s[r]=r;n.setIndex(new ge(s,1))}return n.computeVertexNormals(),n.computeBoundingSphere(),n.computeBoundingBox(),n}function ii(n){const t=n.filter(i=>i&&i.attributes.position.count>0).map(i=>{const s=i.index?i:i.toNonIndexed();for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="aAO"&&r!=="aRec"&&s.deleteAttribute(r);return s.index||Mo(s),s.attributes.normal||s.computeVertexNormals(),s}),e=Ni(t,!1);return e.computeBoundingSphere(),e.computeBoundingBox(),e}function gr(n){const t=n.a0??0,e=n.a1??Math.PI*2,i=n.a0===void 0,s=n.ys.length,r=n.nu,o=[],a=[],c=[];for(let u=0;u<s;u++){const f=n.ys[u];for(let d=0;d<=r;d++){const A=t+d/r*(e-t),g=n.radius(i&&d===r?t:A,f);o.push(n.cx+Math.sin(A)*g,f,n.cz+Math.cos(A)*g),a.push(n.ao?n.ao(A,f):1)}}const l=n.inward??!0;for(let u=0;u<s-1;u++)for(let f=0;f<r;f++){const d=t+(f+.5)/r*(e-t),A=(n.ys[u]+n.ys[u+1])/2;if(n.skip&&n.skip(d,A))continue;const g=u*(r+1)+f,m=g+1,p=g+r+1,C=p+1;l?c.push(g,p,m,m,p,C):c.push(g,m,p,m,C,p)}const h=new Se;return h.setAttribute("position",new Yt(o,3)),h.setAttribute("aAO",new Yt(a,1)),h.setAttribute("aRec",new Yt(new Array(a.length*4).fill(-1),4)),h.setIndex(c),h.computeVertexNormals(),h.computeBoundingSphere(),h.computeBoundingBox(),h}function Er(n){const t=[],e=[],i=[],s=n.rs.length,r=n.nu;for(let a=0;a<s;a++)for(let c=0;c<=r;c++){const l=c/r*Math.PI*2,h=n.rs[a],u=c===r?0:l;t.push(n.cx+Math.sin(l)*h,n.height(h,u),n.cz+Math.cos(l)*h),e.push(n.ao?n.ao(h,u):1)}for(let a=0;a<s-1;a++)for(let c=0;c<r;c++){const l=a*(r+1)+c,h=l+1,u=l+r+1,f=u+1;n.skip&&n.skip((n.rs[a]+n.rs[a+1])/2,(c+.5)/r*Math.PI*2)||(n.down?i.push(l,h,u,h,f,u):i.push(l,u,h,h,u,f))}const o=new Se;return o.setAttribute("position",new Yt(t,3)),o.setAttribute("aAO",new Yt(e,1)),o.setAttribute("aRec",new Yt(new Array(e.length*4).fill(-1),4)),o.setIndex(i),o.computeVertexNormals(),o.computeBoundingSphere(),o.computeBoundingBox(),o}function Dt(n,t,e,i,s=L(0,1,0)){const r=t.clone().sub(n),o=r.length(),a=new yi(e,i,o),c=r.clone().normalize();let l=s.clone();Math.abs(l.dot(c))>.98&&(l=L(1,0,0));const h=new R().crossVectors(l,c).normalize(),u=new R().crossVectors(c,h),f=new Ot().makeBasis(h,u,c).setPosition(n.clone().add(t).multiplyScalar(.5));return a.applyMatrix4(f),a}function Yr(n,t,e,i,s=L(0,1,0),r=Math.max(.03,i*.11),o=Math.max(.025,e*.12)){const a=t.clone().sub(n).normalize();let c=s.clone();Math.abs(c.dot(a))>.98&&(c=L(1,0,0));const l=new R().crossVectors(c,a).normalize(),h=new R().crossVectors(a,l),u=h.clone().multiplyScalar(i/2-r/2);return[Dt(n,t,o,i-2*r,h),Dt(n.clone().add(u),t.clone().add(u),e,r,h),Dt(n.clone().sub(u),t.clone().sub(u),e,r,h)]}function od(n,t,e=.035){const i=new Fi(e*1.1,e*1.25,e*1.1,6,1,!1).toNonIndexed();return i.deleteAttribute("uv"),i.translate(0,e*.45,0),i.applyQuaternion(new qn().setFromUnitVectors(L(0,1,0),t.clone().normalize())),i.translate(n.x,n.y,n.z),i}function Ri(n,t,e,i=6){const s=t.clone().sub(n),r=s.length(),o=new Fi(e,e,r,i,1,!0),a=new qn().setFromUnitVectors(L(0,1,0),s.normalize());return o.applyQuaternion(a),o.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2),o}function pi(n){const t=n.map(i=>{const s=i.index?i.toNonIndexed():i;for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&s.deleteAttribute(r);return s}),e=Ni(t,!1);return e.computeBoundingSphere(),e}function In(n,t,e,i=[]){const s=[],r=Math.max(1,Math.round((t-n)/e));for(let o=0;o<=r;o++)s.push(n+(t-n)*o/r);for(const o of i)o>n&&o<t&&s.push(o);return s.sort((o,a)=>o-a),s.filter((o,a)=>a===0||o-s[a-1]>1e-4)}function ma(n){let t=n.next();for(;!t.done;)t=n.next();return t.value}const tc=(n,t,e,i)=>`wall${n}-${t}-${e}-lod${i}`;function S_(){const n={};for(const t of p_()){const e=t.name.replace(/(Floor|Ceil|Wall-?1|Wall1)$/,"");(n[e]??(n[e]=[])).push(ma(co(t.spec)))}return Object.keys(n).map(t=>({key:`shell-${t}`,geo:n[t].length>1?Ni(n[t]):n[t][0]}))}function I_(){return[{key:"piers",geo:g_()},{key:"ledges",geo:v_()},{key:"bridges",geo:x_()},{key:"bore",geo:m_(),bore:!0},{key:"boreRings",geo:E_(),bore:!0}]}const ki=.07,Ho=.025;function FA(n,t=.3){const e=[],i=[];for(const o of n.cells){for(const a of[o.s0,o.s1]){const c=a===o.s0?1:-1;e.push(a,a+c*ki,a+c*(ki+Ho))}for(const a of[o.y0,o.y1]){const c=a===o.y0?1:-1;i.push(a,a+c*ki,a+c*(ki+Ho))}}const s=n.border??1.4,r={as:In(-s,n.w+s,t,e),bs:In(-s,n.h+s,t,i),origin:n.origin,a:n.ax,b:n.ay,h:n.n,vertex:(o,a,c)=>{const l=n.origin.clone().addScaledVector(n.ax,o).addScaledVector(n.ay,a),h=Math.min(o+s,n.w+s-o,a+s,n.h+s-a);let u=Gc(l.x,l.y,l.z)+Hc(l.x,l.y,l.z,0)*.6-1.6*(1-Ct(0,s,h));n.raw&&(u+=n.raw*(1-Ct(0,s*.8,h))*ri(l.x,l.y,l.z)),c.ao=.55+.45*Ct(0,s,h);for(const f of n.cells){if(o<f.s0||o>f.s1||a<f.y0||a>f.y1)continue;const d=Math.min(o-f.s0,f.s1-o,a-f.y0,f.y1-a);if(f.kind===3)break;const A=f.kind===2?f.depth*(.5+.5*zt(Math.round(o*7)+Math.round(a*13)*31)):f.depth;d<ki?(u-=d,c.ao=.8):d<ki+Ho?(u-=ki+(A-ki)*((d-ki)/Ho),c.ao=.6):(u-=A+.012*Kt(l.x*1.3,l.y*1.3,l.z*1.3,2)+.02*((o-f.s0)/(f.s1-f.s0)-.5)*(zt(f.id)-.5),c.ao=.38+.4*Ct(0,.5,d-ki-Ho),f.kind===0&&(c.rec=f.id,c.seed=f.seed,c.u=o-f.s0,c.v=a-f.y0),f.kind===2&&(u-=.15*Math.abs(Kt(l.x*2.1,l.y*2.1,l.z*2.1,2))));break}c.h=u}};return ma(co(r))}function NA(n){const t=[],e=new Set;let i=n.idBase;const s=(r,o)=>({s0:n.x0+r*(n.cw+n.gapX),y0:n.y0+o*(n.rh+n.gapY)});for(const[r,o,a,c]of n.panels??[]){const l=s(r,o),h=s(a,c);for(let u=r;u<=a;u++)for(let f=o;f<=c;f++)e.add(`${u},${f}`);t.push({s0:l.s0,s1:h.s0+n.cw,y0:l.y0,y1:h.y0+n.rh,depth:.55+.15*zt(i+n.seed),kind:0,seed:zt(i*3+n.seed)*.97+.01,id:i++})}for(let r=0;r<n.rows;r++)for(let o=0;o<n.cols;o++){if(e.has(`${o},${r}`))continue;const a=s(o,r),c=(n.blank??[]).some(([d,A])=>d===o&&A===r),l=(n.collapsed??[]).some(([d,A])=>d===o&&A===r);if(c)continue;const h=zt(o*31+r*7+n.seed*13),u=l?2:h<.18?1:0,f=zt((u===0?i:-1-o-r*17)*3+n.seed)*.97+.01;t.push({s0:a.s0,s1:a.s0+n.cw,y0:a.y0,y1:a.y0+n.rh,depth:l?.9:.42+.2*h,kind:u,seed:f,id:u===0?i++:-1})}return t}function QA(n,t,e){return n.cells.filter(i=>i.kind===0).map((i,s)=>{const r=(i.s0+i.s1)/2,o=(i.y0+i.y1)/2,a=n.origin.clone().addScaledVector(n.ax,r).addScaledVector(n.ay,o).addScaledVector(n.n,-i.depth);return{id:i.id,side:0,seg:0,band:0,row:0,col:s,kind:0,seed:i.seed,depth:i.depth,center:a,normal:n.n.clone(),w:i.s1-i.s0,h:i.y1-i.y0,s0:i.s0,s1:i.s1,y0:i.y0,y1:i.y1,pin:!1,mergeNext:!1,tilt:[0,0],master:i.id,span:null,facade:n,stratum:t,label:e(i,s)}})}function w_(n,t,e){let i=null,s=e;const r=new Set;for(const o of n){const a=o.facade;if(r.has(a))continue;r.add(a);const c=t.direction.dot(a.n);if(c>-.001)continue;const l=a.origin.clone().sub(t.origin).dot(a.n)/c;if(l<0||l>s)continue;const h=t.origin.clone().addScaledVector(t.direction,l).sub(a.origin),u=h.dot(a.ax),f=h.dot(a.ay);for(const d of n)if(d.facade===a&&u>=d.s0-.08&&u<=d.s1+.08&&f>=d.y0-.08&&f<=d.y1+.08){i=d,s=l;break}}return i}const{cx:ue,cz:fe}=Nt,en=-228,En={a:-1.05,r0:19,r1:-21,y:en+3.2},Re={a0:1.2,a1:En.a,y0:-199.5,y1:-211.5,n:12};function ra(n){return 60.6+6*Kt(Math.sin(n)*1.3+3,-206*.012,Math.cos(n)*1.3,3)-3.4}const to=n=>Re.y0+(Re.y1-Re.y0)*Ht.clamp((n-Re.a0)/(Re.a1-Re.a0),0,1),ad=5,kA=()=>{const n=[];for(let e=0;e<=Re.n;e++){const i=Re.a0+(Re.a1-Re.a0)*(e/Re.n),s=ra(i);n.push(L(ue+Math.sin(i)*s,to(i),fe+Math.cos(i)*s))}const t=ra(Re.a1);for(let e=1;e<=ad;e++){const i=e/ad,s=t+(En.r0-t)*i,r=Re.y1+(En.y-Re.y1)*(i*.85+.15*i*i);n.push(L(ue+Math.sin(En.a)*s,r,fe+Math.cos(En.a)*s))}return n};function b_(){return kA()}const OA=()=>L(ue+Math.sin(En.a)*En.r1,En.y,fe+Math.cos(En.a)*En.r1),zA=()=>L(ue+Math.sin(En.a)*En.r0,En.y,fe+Math.cos(En.a)*En.r0);function Ar(n,t){const e=Math.sin(n),i=Math.cos(n),s=t>-168?50:t>-200?50+11*Ct(-168,-200,t):61-4*Ct(-200,en,t),r=6*Kt(e*1.3+3,t*.012,i*1.3,3),o=n*58/1.9,a=Math.floor(o),c=o-a,l=.35*(Math.abs(c-.5)*2)**2+.6*(zt(a*13+7)-.5),h=t/(1.2+1.8*zt(a*7+1)),f=h-Math.floor(h)<.06?.12:0;return s+r-l+f+.25*ri(ue+e*s,t,fe+i*s)}const B_=[[.62,33,7.5,1.7],[1.85,39,9,1.25],[2.85,27,5,2.1],[-2.25,41,8.5,1.45],[-.85,30,6.5,1.9],[-1.55,45,5,1.1]];function Fh(n,t){for(const[e,i,s,r]of B_){let o=t-e;o=Math.atan2(Math.sin(o),Math.cos(o));const a=(n-i)/s,c=o*n/r,l=.35*Kt(n*.35,t*9,e*3,2);if(a*a+c*c<1+l)return!0}return!1}function GA(n,t){return(n-17-1.6*Kt(Math.sin(t)*2.5,.3,Math.cos(t)*2.5,2))/6.5}function HA(n,t){const e=ue+Math.sin(t)*n,i=fe+Math.cos(t)*n,s=GA(n,t),r=Math.max(0,Math.floor(s)),o=s-Math.floor(s),a=s<=0?0:r*1.45+1.45*Ct(.86,1,o)*(s>0?1:0),c=7.5*Math.pow(Ct(38,51,n),1.6)*(.55+.45*Kt(e*.07,1.7,i*.07,2)),l=Math.floor(e/1.3),h=Math.floor(i/1.3),f=zt(l*41+h*23)>.82?.25+.5*zt(l*7+h*3):0;return-160.2+a+c+f*(.4+Ct(30,48,n))+.35*Kt(e*.3,0,i*.3,2)-.6*Ct(19,14,n)}function T_(n,t){const e=GA(n,t),i=e-Math.floor(e);return(.5+.38*Ct(48,30,n))*(e>0?1-.35*Ct(.55,.86,i):1)}function R_(n,t){const e=[],i=[],s=(c,l,h)=>L(ue+Math.sin(l)*c,h,fe+Math.cos(l)*c),r=(c,l)=>c>=0&&c<n.length-1&&Fh((n[c]+n[c+1])/2,((l%t+t)%t+.5)/t*Math.PI*2),o=(c,l)=>{const h=HA((Math.hypot(c.x-ue,c.z-fe)+Math.hypot(l.x-ue,l.z-fe))/2,Math.atan2(c.x-ue,c.z-fe))+.2,u=-166.8+.6*zt(Math.floor(c.x*3)+Math.floor(c.z*7)),f=-166.8+.6*zt(Math.floor(l.x*3)+Math.floor(l.z*7)),d=c.clone().setY(h),A=l.clone().setY(h),g=l.clone().setY(f),m=c.clone().setY(u);for(const p of[d,m,A,A,m,g,d,A,m,A,g,m])e.push(p.x,p.y,p.z),i.push(.55)};for(let c=0;c<n.length-1;c++)for(let l=0;l<t;l++){if(!r(c,l))continue;const h=l/t*Math.PI*2,u=(l+1)/t*Math.PI*2;r(c-1,l)||o(s(n[c],h,0),s(n[c],u,0)),r(c+1,l)||o(s(n[c+1],h,0),s(n[c+1],u,0)),r(c,l-1)||o(s(n[c],h,0),s(n[c+1],h,0)),r(c,l+1)||o(s(n[c],u,0),s(n[c+1],u,0))}const a=new Se;return a.setAttribute("position",new Yt(e,3)),a.setAttribute("aAO",new Yt(i,1)),Mo(a)}const Nh=[],Qh=[];function D_(){Nh.length=0,Qh.length=0;const n=[],t=[],e=ti(9001);for(const[s,r,o]of[[.35,-189,5],[1.45,-185,4],[2.55,-192,6],[-1.85,-187,5],[-2.85,-193,3],[-.45,-185,4],[3.05,-182,3]])for(let a=0;a<o;a++){const c=s+(a-o/2)*.06+(e()-.5)*.01,l=r+(e()<.3?-4.2:0);if(e()<.18)continue;const h=Ar(c,l+1.4)-.12,u=.95,f=1.45,d=L(ue+Math.sin(c)*h,l,fe+Math.cos(c)*h),A=L(Math.cos(c),0,-Math.sin(c)),g=[d.clone().addScaledVector(A,-u).setY(l),d.clone().addScaledVector(A,u).setY(l),d.clone().addScaledVector(A,u).setY(l+2*f),d.clone().addScaledVector(A,-u).setY(l+2*f)],m=.5+.5*e(),p=[1*m,.55*m,.24*m];for(const C of[g[0],g[2],g[1],g[0],g[3],g[2],g[0],g[1],g[2],g[0],g[2],g[3]])n.push(C.x,C.y,C.z),t.push(...p)}for(const s of[1.02,.55,.05,-.42,-.83]){const r=to(s)-.12,o=Ar(s,r+1.2)-.18,a=.62,c=1.18,l=L(ue+Math.sin(s)*o,r,fe+Math.cos(s)*o),h=L(Math.cos(s),0,-Math.sin(s)),u=[l.clone().addScaledVector(h,-a).setY(r),l.clone().addScaledVector(h,a).setY(r),l.clone().addScaledVector(h,a).setY(r+2*c),l.clone().addScaledVector(h,-a).setY(r+2*c)],f=[.95,.5,.2];for(const d of[u[0],u[2],u[1],u[0],u[3],u[2],u[0],u[1],u[2],u[0],u[2],u[3]])n.push(d.x,d.y,d.z),t.push(...f);Nh.push(L(ue+Math.sin(s)*(o-1.6),r+1.6,fe+Math.cos(s)*(o-1.6))),Qh.push({c:l,side:h,n:L(-Math.sin(s),0,-Math.cos(s)),y:r,w:a,h:c})}const i=new Se;return i.setAttribute("position",new Yt(n,3)),i.setAttribute("color",new Yt(t,3)),i}function jl(n,t){const e=n*15/1.6,i=Math.floor(e),s=e-i;return lr.pitR+1.2*Kt(Math.sin(n)*2,t*.03,Math.cos(n)*2,2)-.3*(Math.abs(s-.5)*2)**2+.4*(zt(i*5+3)-.5)+.3*ri(Math.sin(n)*15,t,Math.cos(n)*15)}function P_(n){const t=[],e=[];[[-162,-198],[-198,-212],[-212,en-2]].forEach(([U,D],V)=>t.push({key:`d-wall-${V}`,basalt:V>0,geo:gr({cx:ue,cz:fe,ys:In(D,U,.9),nu:260,radius:Ar,ao:(K,$)=>.5+.3*Ct(en,-170,$)})}));const s=(U,D)=>14+1.1*Kt(Math.sin(U)*3,D*.08,Math.cos(U)*3,2)+.35*ri(Math.sin(U)*14,D,Math.cos(U)*14);t.push({key:"d-roof",basalt:!0,geo:ii([Er({cx:ue,cz:fe,rs:In(13.2,53,.6),nu:360,skip:Fh,height:HA,ao:T_}),Er({cx:ue,cz:fe,rs:In(13.2,53,.6),nu:360,down:!0,skip:Fh,height:(U,D)=>{const V=ue+Math.sin(D)*U,K=fe+Math.cos(D)*U,$=Math.floor(V/1.9+Math.floor(K/1.65)%2*.5),ht=Math.floor(K/1.65);return-166.5+.9*(zt($*13+ht*7)-.5)+1.6*Ct(22,15,U)+1.2*Kt(V*.05,0,K*.05,2)},ao:U=>.4+.3*Ct(50,25,U)}),gr({cx:ue,cz:fe,ys:In(-166.5,-159.8,.7),nu:160,radius:s,ao:()=>.7}),R_(In(13.2,53,.6),360)])}),t.push({key:"d-floor",basalt:!0,geo:Er({cx:ue,cz:fe,rs:In(lr.pitR,62,.8),nu:300,height:(U,D)=>{const V=ue+Math.sin(D)*U,K=fe+Math.cos(D)*U,$=Math.floor(V/1.8+Math.floor(K/1.56)%2*.5),ht=Math.floor(K/1.56),mt=.35*(zt($*31+ht*17)-.5);return en+mt+2.5*Ct(50,60,U)*(.6+.4*Kt(V*.1,0,K*.1,2))+.4*Ct(lr.pitR+3,lr.pitR,U)*-1+.05*Kt(V,0,K,2)},ao:U=>.6+.3*Ct(58,40,U)})}),t.push({key:"d-pit",basalt:!0,geo:gr({cx:ue,cz:fe,ys:In(Xl.y1-2,en+.5,1.1),nu:120,radius:jl,ao:(U,D)=>.35+.3*Ct(Xl.y1,en,D)})});const r=[];for(let U=0;U<11;U++){const D=en-7-U*8.6-2*zt(U*5+1),V=En.a+.9+U*.83+.3*zt(U*9),K=jl(V,D)-.9;r.push(L(ue+Math.sin(V)*K,D,fe+Math.cos(V)*K))}const o=kA(),a=zA(),c=OA(),l=(U,D)=>{let V=1/0,K=0;for(let $=0;$<D.length-1;$++){const ht=D[$],mt=D[$+1],w=mt.clone().sub(ht).setY(0),F=U.clone().sub(ht).setY(0),O=Math.max(0,Math.min(1,F.dot(w)/Math.max(1e-6,w.lengthSq()))),N=F.sub(w.multiplyScalar(O)).length();N<V&&(V=N,K=ht.y+(mt.y-ht.y)*O)}return{d:V,y:K}},h=o.slice(0,Re.n+1),u=o.slice(Re.n).concat([a,c]),f=Array.from({length:10},()=>[]),d=Array.from({length:10},()=>[]),A=2.05,g=A*Math.sqrt(3)/2,m=U=>{const D=Math.min(Re.a0,Re.a1),V=Math.max(Re.a0,Re.a1);return U>D-.06&&U<V+.06};for(let U=-32;U<=32;U++)for(let D=-32;D<=32;D++){const V=ue+(D+(U&1)*.5)*A,K=fe+U*g,$=Math.hypot(V-ue,K-fe);if($<lr.pitR+2.2||$>60)continue;const ht=Math.atan2(V-ue,K-fe),mt=Ar(ht,en+2);if($>mt-1.2||m(ht)&&$>ra(ht)-1.9)continue;const w=L(V,0,K),F=l(w,h),O=l(w,u),N=zt(D*7919+U*104729),k=Math.floor(V/6.2+.5*Math.floor(K/5.4)),X=Math.floor(K/5.4),ot=zt(k*131+X*71),st=2+30*Math.pow(Ct(17,56,$),1.2)*(.45+.55*Kt(V*.03,0,K*.03,3)+.35*ot);let tt=Math.max(.6,Math.round(st/1.3)*1.3+.25*(N-.5));if(F.d>24&&O.d>10&&N>.965&&(tt+=10+12*zt(D+U*3)),tt=Math.min(tt,34+(N>.965?12:0)),F.d<18&&(tt=Math.min(tt,F.y-en-3.2-.45*(18-F.d))),O.d<1.25?tt=O.y-en-.28:O.d<7&&(tt=Math.min(tt,O.y-en-1.6-.9*(O.d-1.25))),$<lr.pitR+6&&(tt=Math.min(tt,1.2+3*N)),tt<.5)continue;const ft=A/2*(.93+.06*zt(D*3+U*5))/Math.cos(Math.PI/6)*.98,Q=Math.floor((ht+Math.PI)/(Math.PI*2)*10)%10;f[Q].push(ld(V,K,en-.6,tt+.6,ft,D*31+U)),d[Q].push(ld(V,K,en-.6,tt+.6,ft,D*31+U,1))}f.forEach((U,D)=>{U.length&&t.push({key:`d-cols-${D}`,basalt:!0,geo:ii(U)},{key:`d-colsL-${D}`,basalt:!0,geo:ii(d[D])})});const p=En.a+Math.PI,C=L(ue+Math.sin(p)*27,en,fe+Math.cos(p)*27),x=L(ue-C.x,0,fe-C.z).normalize(),v=L(x.z,0,-x.x);t.push({key:"d-mass",basalt:!0,geo:ii([Zt(L(9,13,4.5),C.clone().add(L(0,6.3,0)).addScaledVector(x,-2.6).addScaledVector(v,-6.2),L(6,10,4),{chipR:.5,chip:.4,erosion:2,seed:4}),Zt(L(8,15,4.5),C.clone().add(L(0,7.2,0)).addScaledVector(x,-2.6).addScaledVector(v,6),L(6,10,4),{chipR:.5,chip:.4,erosion:2,seed:9}),Zt(L(4.6,3.2,3.5),C.clone().add(L(0,8.9,0)).addScaledVector(x,-3.4),L(4,3,3),{chipR:.4,chip:.3,erosion:1.5,seed:2})].map(U=>cd(U,C,Math.atan2(x.x,x.z))))});const y=C.clone().addScaledVector(x,-2.2).addScaledVector(v,2.05).add(L(0,1,0)),M=NA({cols:2,rows:3,cw:1.65,rh:1.6,gapX:.28,gapY:.4,x0:.15,y0:.35,seed:41,idBase:n,panels:[[0,1,1,2]]}),S={name:"fissure",origin:y,ax:v.clone().multiplyScalar(-1),ay:L(0,1,0),n:x.clone(),w:3.9,h:6.1,cells:M,raw:1.4,border:.9};t.push({key:"d-recIII",basalt:!0,geo:FA(S,.2)});const B=QA(S,"S4",(U,D)=>D===0?"Record III":`Record III-${D+1}`);e.push({min:y.clone().addScaledVector(x,-3).add(L(-3,-1,-3)),max:y.clone().add(L(3,7,3)),name:"wallIII"});const E=[],_=[],T=new Gs(o,!1,"centripetal"),z=150,G=Re.n/(o.length-1);for(let U=0;U<z;U++){const D=T.getPoint(U/z),V=T.getPoint((U+1)/z),K=V.clone().sub(D).normalize(),$=L(K.z,0,-K.x);if((D.y-V.y)/Math.max(.01,Math.hypot(V.x-D.x,V.z-D.z))>.16){const mt=D.y-V.y,w=Math.max(1,Math.round(mt/.19));for(let F=0;F<w;F++){const O=D.clone().lerp(V,(F+.5)/w);E.push(Dt(O.clone().addScaledVector($,-.72),O.clone().addScaledVector($,.72),.3,.05))}}else E.push(Dt(D,V,1.5,.07));for(const mt of[-.74,.74])E.push(Dt(D.clone().addScaledVector($,mt).add(L(0,1.06,0)),V.clone().addScaledVector($,mt).add(L(0,1.06,0)),.045,.045)),E.push(Dt(D.clone().addScaledVector($,mt).add(L(0,-.12,0)),V.clone().addScaledVector($,mt).add(L(0,-.12,0)),.08,.16)),U%3===0&&E.push(Ri(D.clone().addScaledVector($,mt),D.clone().addScaledVector($,mt).add(L(0,1.08,0)),.026));if(U/z<G&&U%7===0){const mt=Math.atan2(D.x-ue,D.z-fe),w=L(-Math.sin(mt),0,-Math.cos(mt)),F=D.clone().addScaledVector(w,.7).add(L(0,-.2,0)),O=D.clone().addScaledVector(w,-1.6).add(L(0,-2.4,0));_.push(Dt(F,O,.1,.1))}}const J=D_();t.push({key:"d-doors",geo:ii(Qh.flatMap((U,D)=>{const V=U.c.clone().addScaledVector(U.n,.25),K=Math.atan2(U.n.x,U.n.z);return[Zt(L(.55,2*U.h+.5,.9),V.clone().addScaledVector(U.side,-U.w-.3).setY(U.y+U.h+.1),L(1,3,1),{chipR:.12,chip:.2,erosion:.6,seed:31+D}),Zt(L(.55,2*U.h+.5,.9),V.clone().addScaledVector(U.side,U.w+.3).setY(U.y+U.h+.1),L(1,3,1),{chipR:.12,chip:.2,erosion:.6,seed:47+D}),Zt(L(2*U.w+1.4,.6,1),V.clone().setY(U.y+2*U.h+.42),L(3,1,1),{chipR:.12,chip:.2,erosion:.6,seed:63+D})].map($=>cd($,V,K))}))});for(let U=0;U<80;U++){const D=T.getPoint(U/80),V=T.getPoint((U+1)/80);e.push({min:L(Math.min(D.x,V.x)-.8,Math.min(D.y,V.y)-.2,Math.min(D.z,V.z)-.8),max:L(Math.max(D.x,V.x)+.8,Math.max(D.y,V.y)+.02,Math.max(D.z,V.z)+.8),name:"deck"})}for(let U=0;U<24;U++){const D=a.clone().lerp(c,U/24),V=a.clone().lerp(c,(U+1)/24);e.push({min:L(Math.min(D.x,V.x)-.7,D.y-.6,Math.min(D.z,V.z)-.7),max:L(Math.max(D.x,V.x)+.7,D.y+.02,Math.max(D.z,V.z)+.7),name:"deck"})}{const U=[],D=[],K=(mt,w,F)=>L(ue+Math.sin(mt)*w,F,fe+Math.cos(mt)*w),$=(mt,w,F,O,N)=>{for(const[k,X]of[[mt,N[0]],[w,N[1]],[F,N[2]],[mt,N[0]],[F,N[2]],[O,N[3]]])U.push(k.x,k.y,k.z),D.push(X)};for(let mt=0;mt<220;mt++){const w=Re.a0+(Re.a1-Re.a0)*(mt/220),F=Re.a0+(Re.a1-Re.a0)*((mt+1)/220),O=ra(w)-1.05-.35*Kt(w*40,0,1,2),N=ra(F)-1.05-.35*Kt(F*40,0,1,2),k=Ar(w,to(w))+.6,X=Ar(F,to(F))+.6,ot=to(w)-.14,st=to(F)-.14,tt=ot-1.6-1.4*Kt(w*25,3,0,2)-(zt(mt>>2)>.8?1.8:0),ft=st-1.6-1.4*Kt(F*25,3,0,2)-(zt(mt+1>>2)>.8?1.8:0);$(K(w,O,ot),K(w,k,ot),K(F,X,st),K(F,N,st),[.8,.55,.55,.8]),$(K(w,O,tt),K(w,O,ot),K(F,N,st),K(F,N,ft),[.5,.75,.75,.5]),$(K(w,k-.4,tt-.8),K(w,O,tt),K(F,N,ft),K(F,X-.4,ft-.8),[.35,.45,.45,.35])}const ht=new Se;ht.setAttribute("position",new Yt(U,3)),ht.setAttribute("aAO",new Yt(D,1)),t.push({key:"d-ledge",basalt:!0,geo:Mo(ht)})}{const U=c.clone().sub(a).normalize(),D=L(U.z,0,-U.x);a.distanceTo(c);const V=$=>-.45*Math.sin(Math.PI*$),K=40;for(let $=0;$<K;$++){const ht=$/K,mt=($+1)/K,w=a.clone().lerp(c,ht).add(L(0,V(ht),0)),F=a.clone().lerp(c,mt).add(L(0,V(mt),0));E.push(Dt(w,F,1.3,.06));for(const k of[-.66,.66])E.push(Dt(w.clone().addScaledVector(D,k).add(L(0,1.05,0)),F.clone().addScaledVector(D,k).add(L(0,1.05,0)),.04,.04)),E.push(Dt(w.clone().addScaledVector(D,k).add(L(0,-.1,0)),F.clone().addScaledVector(D,k).add(L(0,-.1,0)),.07,.2)),$%2===0&&E.push(Ri(w.clone().addScaledVector(D,k),w.clone().addScaledVector(D,k).add(L(0,1.06,0)),.022));const O=1.4*Math.sin(Math.PI*ht),N=1.4*Math.sin(Math.PI*mt);E.push(Dt(w.clone().add(L(0,-.15-O,0)),F.clone().add(L(0,-.15-N,0)),.1,.1)),$%4===0&&E.push(Dt(w.clone().add(L(0,-.15,0)),w.clone().add(L(0,-.15-O,0)),.05,.05))}t.push({key:"d-abut",basalt:!0,geo:ii([a,c].map($=>Zt(L(3.4,3.6,3.4),$.clone().add(L(0,-1.9,0)).addScaledVector(U,$===a?1.2:-1.2),L(3,3,3),{chipR:.4,chip:.25,erosion:1.2})))})}const Z=[],Y=[];for(const[U,D,V,K]of[[p+.32,en+1.5,9,1],[.15,-196,14,2],[2.4,-236,-40,3]]){const $=ti(K*977);let ht=U,mt=D;const w=[];for(let O=0;O<18;O++){const N=K===3?jl(ht,mt)-.06:Ar(ht,mt)-.08;w.push(L(ue+Math.sin(ht)*N,mt,fe+Math.cos(ht)*N)),ht+=($()-.5)*.02+.004,mt+=V/18*(.6+$()*.8)}if(K===1){w.length=0;for(let O=0;O<14;O++)w.push(y.clone().addScaledVector(v,-.4-O*.05+($()-.5)*.15).add(L(0,-.8+O*.62,0)).addScaledVector(x,.05))}const F=new vr(new Gs(w),60,.045,5,!1);Z.push(F);for(let O=0;O<9;O++){const N=w[Math.floor($()*w.length)],k=new Fi(0,.05+$()*.06,.3+$()*.5,6,1);k.rotateZ(($()-.5)*1.6),k.rotateX(($()-.5)*1.6),k.translate(N.x,N.y,N.z),Z.push(k)}Y.push(w[Math.floor(w.length/2)].clone())}t.push({key:"d-fissure",basalt:!0,geo:gr({cx:ue,cz:fe,ys:In(-382,Xl.y1+.5,.8),nu:90,radius:(U,D)=>{const V=1/Math.sqrt((Math.sin(U)/9)**2+(Math.cos(U)/4.5)**2),K=Math.sqrt(Math.max(0,Ee.r*Ee.r-(D-Ee.cy)**2)),$=Ht.lerp(V,Math.max(V,K),Ct(-368,-381,D));return Ht.lerp($,lr.pitR,Ct(-342,-331,D))+1.4*xr(Math.sin(U)*3,D*.08,Math.cos(U)*3,2)+.6*Kt(Math.sin(U)*6,D*.2,Math.cos(U)*6,2)},ao:()=>.4})});for(const U of r){const D=L(U.x-ue,0,U.z-fe).normalize();_.push(Dt(U.clone().addScaledVector(D,1.05).add(L(0,.25,0)),U.clone().add(L(0,.18,0)),.06,.06))}return{rock:t,metal:[{key:"d-alloy",geo:pi(E),kind:"alloy"},{key:"d-iron",geo:pi(_),kind:"iron"}],crystal:pi(Z),glow:J,crystalSpots:Y,pitLamps:r,records:B,facades:[S],colliders:e.concat([{min:L(ue-70,en-120,fe-70),max:L(ue-69,en-119,fe-69),name:"deep"}])}}function cd(n,t,e){return n.translate(-t.x,-t.y,-t.z),n.rotateY(e),n.translate(t.x,t.y,t.z),n.computeVertexNormals(),n}function ld(n,t,e,i,s,r,o=0){const a=ti(r*2654435761>>>0),c=a()*Math.PI/3,l=(a()-.5)*.03,h=a()*Math.PI*2,u=[0];let f=0;for(;f<i-.5;)f+=.6+a()*1.8,u.push(Math.min(f,i));u[u.length-1]<i&&u.push(i),o&&u.splice(1,u.length-2);const d=[],A=[],g=(v,y,M)=>{const S=c+v/6*Math.PI*2,B=s*(1-M)*(1+.04*Math.sin(v*2.1+r));return L(n+Math.cos(S)*B+Math.cos(h)*l*y,e+y,t+Math.sin(S)*B+Math.sin(h)*l*y)},m=v=>.45+.55*Ct(0,3.5,v);for(let v=0;v<u.length-1;v++){const y=u[v],M=u[v+1],S=(B,E)=>E?.035:0;for(let B=0;B<6;B++){const E=g(B,y,S(y,v>0)),_=g(B+1,y,S(y,v>0)),T=g(B,M,S(M,!0)),z=g(B+1,M,S(M,!0)),G=g(B,y+.06,0),J=g(B+1,y+.06,0);for(const Z of o?[[E,T,_],[_,T,z]]:[[E,G,_],[_,G,J],[G,T,J],[J,T,z]])for(const Y of Z)d.push(Y.x,Y.y,Y.z),A.push(m(Y.y-e)*(Math.abs(Y.y-e-y)<.05&&v>0?.6:1))}}const p=L(n+Math.cos(h)*l*i,e+i+(a()<.5?.08:-.15),t+Math.sin(h)*l*i),C=a()<.35?Math.floor(a()*6):-1;for(let v=0;v<6;v++){const y=g(v,i,.035),M=g(v+1,i,.035);v===C&&(y.y-=.5,M.y-=.3);for(const S of[y,p,M])d.push(S.x,S.y,S.z),A.push(1)}const x=new Se;return x.setAttribute("position",new Yt(d,3)),x.setAttribute("aAO",new Yt(A,1)),Mo(x)}const ho=1.66,{cx:Ke,cz:je}=Nt,Ei=(n,t,e)=>[Ke+Math.sin(t)*n,e,je+Math.cos(t)*n],L_=[{p:0,pos:[0,197.7,238],target:[0,206,92],fov:46,label:"I · The Rim",mTarget:[0,214,92]},{p:.035,pos:[-.4,197.7,205],target:[0,207,92],fov:46,mTarget:[1.6,205,92]},{p:.065,pos:[.4,197.75,170],target:[0,199,92],fov:48,mTarget:[12,196,92]},{p:.085,pos:[1,197.6,156.5],target:[-1,178,80],fov:52,mTarget:[-1,170,86]},{p:.102,pos:[1.6,191.7,141],target:[-4,152,76],fov:54,mPos:[3,191.7,142],mTarget:[-2,120,86]}],U_=[{p:.12,pos:[2.2,181.5,127.6],target:[-8,150,60],fov:54,label:"II · The Iron Stratum",mTarget:[-4,110,72]},{p:.15,pos:[4.2,161,126.5],target:[-12,150,56],fov:52,mTarget:[-8,132,60]},{p:.18,pos:[5,148+ho,127],target:[-22,146,60],fov:50,mTarget:[-16,160,64]},{p:.205,pos:[12.5,121.2,116.5],target:[17,142,119],fov:56,label:"Iron under the sky"},{p:.225,pos:[6.5,103.5,99.5],target:[-5.2,98,89],fov:50},{p:.24,pos:[-1.5,101,102.6],target:[-5.2,97,89],fov:48},{p:.255,pos:[-12.5,99,100],target:[-5.2,96.5,89],fov:48},{p:.27,pos:[-11,63.6+.4,92.4],target:[-35.6,61.4,92],fov:46,label:"Record wall I",mTarget:[-35.6,61.4,92]},{p:.284,pos:[-15.8,60.74+ho,91.4],target:[-35.6,61,91.2],fov:44,mTarget:[-35.6,60.6,91.2]},{p:.2905,pos:[-6.5,60.74+ho,92],target:[-20,40,80],fov:48},{p:.2955,pos:[-.8,18,65.5],target:[0,-2,34],fov:52},{p:.2985,pos:[0,1.66,50.5],target:[0,1.7,20],fov:52}],F_=n=>Vn.s3[0]+n*(Vn.s3[1]-Vn.s3[0]),N_=LA.map((n,t)=>({...n,p:F_(n.p),label:t===0?"III · The Carved Stratum":n.label})),oa=b_(),es=(n,t=ho)=>[oa[n].x,oa[n].y+.04+t,oa[n].z],Vi=zA(),jn=OA(),Vo=n=>{const t=Vi.x+(jn.x-Vi.x)*n,e=Vi.z+(jn.z-Vi.z)*n;return[t,Vi.y+.04-.45*Math.sin(Math.PI*n)+ho,e]},hd=(n,t)=>{const e=kh(),i=e[0]-n[0],s=e[2]-n[2],r=Math.hypot(i,s);return[n[0]+i/r*t*30,n[1]-30,n[2]+s/r*t*30]},ud=(n,t,e=0)=>{const i=jn.x-Vi.x,s=jn.z-Vi.z,r=Math.hypot(i,s);return[Vi.x+i*n+s/r*e,Vi.y+t,Vi.z+s*n-i/r*e]},Rs=(n,t=0,e=0)=>{const i=oa[Math.min(n,oa.length-1)],s=Math.atan2(i.x-Ke,i.z-je)-.9+e*.5;return Ei(22-e*8,s,i.y-12+t)},kh=(n=0,t=0)=>{const e=En.a+Math.PI,i=Ke+Math.sin(e)*27,s=je+Math.cos(e)*27,r=Ke-i,o=je-s,a=Math.hypot(r,o),c=r/a,l=o/a,h=l,u=-c,f=i-c*2.2+h*2.05,d=s-l*2.2+u*2.05;return[f-h*1.95+c*t,en+1+3.05+n,d-u*1.95+l*t]},Q_=[{p:.565,pos:[-8,1.66,-78],target:[-22,1.6,-112],fov:54},{p:.573,pos:[-21.7,1.65,-84],target:[-21.6,1.6,-132],fov:54},{p:.588,pos:[-21.8,1.65,-140],target:[-19,1.5,-175],fov:54},{p:.596,pos:[-18.5,1.65,-157.9],target:[-4,1.2,-164],fov:54},{p:.603,pos:[-1,1.66,-158.6],target:[0,-6,-192],fov:56},{p:.611,pos:[0,-4.4,-175.5],target:[0,-8.3,-205],fov:56},{p:.619,pos:[0,-8.34,-191],target:[0,-12,-246],fov:56},{p:.626,pos:[0,-8.3,-199],target:[0,-90,-238],fov:58,label:"Throat II · The Bore",mTarget:[0,-110,-240]},{p:.638,pos:[.5,-45,-236],target:[-26,-160,-272],fov:60},{p:.652,pos:[1.2,-128,-244.5],target:[2,-250,-246],fov:60},{p:.664,pos:[5,-176,-240],target:[30,-204,-228],fov:56,label:"IV · The Deep Stratum"},{p:.674,pos:[30,-190,-233],target:Rs(0,-6),fov:56},{p:.684,pos:es(0),target:Rs(0),fov:54},{p:.693,pos:es(2),target:Rs(2),fov:54},{p:.702,pos:es(4),target:Rs(4),fov:54,label:"The ledge"},{p:.711,pos:es(6),target:Rs(6),fov:54},{p:.72,pos:es(8),target:Rs(8),fov:54},{p:.729,pos:es(10),target:Rs(10),fov:54},{p:.737,pos:es(12),target:Rs(12,0,.55),fov:54},{p:.745,pos:es(14),target:[jn.x,jn.y+2,jn.z],fov:54,label:"The causeway"},{p:.753,pos:es(17),target:[jn.x,jn.y+1,jn.z],fov:54},{p:.762,pos:Vo(.3),target:ud(.5,-13,30),fov:56,label:"Over the abyss",mTarget:ud(.5,-17,24)},{p:.772,pos:Vo(.7),target:kh(1.2),fov:50},{p:.782,pos:Vo(.8),target:kh(.2),fov:46,label:"Record III"},{p:.792,pos:Vo(.8),target:hd(Vo(.8),.35),fov:56},{p:.802,pos:Ei(5,Math.atan2(jn.x-Ke,jn.z-je),en-22),target:hd(Ei(5,Math.atan2(jn.x-Ke,jn.z-je),en-22),.12),fov:58}],Wo=Ee.ringR,ec=Ee.ringY+.04+ho,ss=Math.PI/180,k_=[{p:.812,pos:[Ke+.8,-306,je+.5],target:[Ke,-420,je],fov:58},{p:.826,pos:[Ke+.5,-362,je+.4],target:[Ke,-470,je+2],fov:56,label:"V · The Index"},{p:.84,pos:[Ke+3,-383,je+3.5],target:[Ke,-440,je],fov:54},{p:.856,pos:Ei(Wo+.2,141*ss,ec+2.5),target:[Ke,-418,je],fov:48,mTarget:[Ke,-414,je]},{p:.872,pos:Ei(Wo,120*ss,ec),target:[Ke,-420,je],fov:46},{p:.888,pos:Ei(Wo,95*ss,ec),target:[Ke,-422,je],fov:46,label:"The Codex"},{p:.902,pos:Ei(Wo,70*ss,ec),target:[Ke,-424,je],fov:46},{p:.914,pos:Ei(Wo-6,52*ss,-430),target:[Ke,-410,je],fov:48},{p:.926,pos:Ei(22,45*ss,-452),target:[Ke,-400,je],fov:50}],O_=[{p:.955,pos:Ei(19,43*ss,-458),target:[Ke,-392,je],fov:52,label:"VI · Light carries time"},{p:.98,pos:Ei(17.5,41*ss,-461),target:[Ke,-378,je],fov:54},{p:1,pos:Ei(17,40*ss,-462),target:[Ke,-350,je],fov:56}],mu=[...L_,...U_,...N_,...Q_,...k_,...O_],fd=mu.filter(n=>n.label).map(n=>({p:n.p,label:n.label})),Ti=1,Hs=2,z_=26;class eo{constructor(t){rt(this,"segs",[]);rt(this,"buildQueue",[]);rt(this,"debris",[]);rt(this,"debrisInfo",{pieces:0,lod0Tris:0,lod1Tris:0,lod1TalusTris:0});rt(this,"lodSwaps",0);rt(this,"released",0);this.c=t}static chunkDist(t,e){const i=Math.max(0,Math.abs(e.z-t.cz)-nn/2),s=Math.max(0,t.y0-e.y,e.y-t.y1),r=Math.abs(e.x-t.cx);return Math.hypot(r,s,i)}async*build(){const{c:t}=this;for(const s of[1,-1])for(let r=0;r<Wi;r++){const o=Jl(s,r,1,t.records);A_.forEach(([a,c],l)=>{const h=t.aoBake.apply(ma(co(Kl(o,a,c))),tc(s,r,l,1)),u=t.addMesh(h,t.rock,tc(s,r,l,1),!0,t.group);this.segs.push({side:s,seg:r,chunk:l,lod1:u,lod0:null,gen:null,queued:!1,cx:s*Vt.hw,cz:-(r+.5)*nn,y0:a,y1:c})}),r%3===2&&(yield"carving the walls")}for(const{key:s,geo:r}of S_())t.addMesh(t.aoBake.apply(r,s),t.rock,s,!0,t.group);yield"end walls, ceiling slot, passage";for(const{key:s,geo:r,bore:o}of I_()){const a=t.aoBake.apply(r,s);o?t.addMesh(a,t.bore,s,!1,t.boreGroup):G_(a).forEach(c=>t.addMesh(c,t.rock,s,!0,t.group))}t.addMesh(__(),new xs({color:197379}),"seamBackers",!1,t.group);{const s=t.addMesh(y_(),new xs({colorWrite:!1,depthWrite:!1}),"shadowMass",!0,t.group);s.receiveShadow=!1,s.layers.disable(Ti)}const e=M_();t.addMesh(e.rails,t.alloy,"rails",!0,t.group);const i=(s,r,o,a)=>{const c=new vo(s,o,r.length);return r.forEach((l,h)=>c.setMatrixAt(h,l)),c.name=a,c.castShadow=!0,c.receiveShadow=!0,c.layers.enable(Ti),c.layers.enable(Hs),c.computeBoundingSphere(),t.group.add(c),c};i(new Fi(.028,.032,1.08,8),e.posts,t.alloy,"posts");for(const s of[i(new yi(.17,.012,.13),e.plates,t.alloy,"plates"),i(new Fi(.013,.013,.02,6),e.bolts,t.alloy,"bolts"),i(new yi(1,1,1),C_(t.records),t.bronze,"pins")])s.castShadow=!1;t.addMesh(V_(),t.alloy,"farStair",!0,t.group),yield"piers, ledges, bridges"}async addDebris(t){if(!t)return;const{c:e}=this,i=e.debrisMat(t.nao),s=XE(e.records);this.debrisInfo.pieces=s.length;for(const r of KE(t.kit,s)){const o=e.addMesh(e.aoBake.apply(r.geo,r.key),i,r.key,!0,e.group);r.lod===0?(o.visible=!1,o.layers.disable(Hs),this.debrisInfo.lod0Tris+=r.geo.index.count/3):r.talus?this.debrisInfo.lod1TalusTris+=r.geo.index.count/3:this.debrisInfo.lod1Tris+=r.geo.index.count/3,this.debris.push({lod:r.lod,talus:r.talus,slab:r.slab,mesh:o})}}finishLod0(t,e){t.lod0=this.c.addMesh(this.c.aoBake.apply(e,tc(t.side,t.seg,t.chunk,0)),this.c.rock,tc(t.side,t.seg,t.chunk,0),!0,this.c.group),t.lod0.visible=!1,t.lod0.layers.disable(Hs),t.gen=null,t.queued=!1}update(t,e,i,s){var r;for(const o of this.segs){if(o.chunk===0){o.lod1.layers.disable(Ti);continue}const a=eo.chunkDist(o,t);if(!s){o.lod0&&a>e+60&&((r=o.lod0.parent)==null||r.remove(o.lod0),o.lod0.geometry.dispose(),o.lod0=null,o.lod1.layers.enable(0),this.released++);continue}a<e+16&&!o.lod0&&!o.queued&&(o.queued=!0,o.gen=co(Kl(Jl(o.side,o.seg,0,this.c.records),o.y0,o.y1)),this.buildQueue.push(o));const c=a<z_,l=a<e&&!!o.lod0;o.lod0&&o.lod0.visible!==l&&(o.lod0.visible=l,l?o.lod1.layers.disable(0):o.lod1.layers.enable(0),this.lodSwaps++);const h=!!o.lod0&&o.lod0.visible,u=(f,d)=>{f&&(d?f.layers.enable(Ti):f.layers.disable(Ti))};u(o.lod1,c&&!h),u(o.lod0,c&&h)}if(!s){this.buildQueue.length=0;for(const o of this.segs)o.queued=!1}this.buildQueue.sort((o,a)=>eo.chunkDist(o,t)-eo.chunkDist(a,t));for(const o of this.debris){const a=i&&s&&Math.max(0,Math.abs(t.z+(o.slab+.5)*Uh)-Uh/2)<10,c=o.mesh;if(c.castShadow=i,o.lod===0){c.visible=a,a?c.layers.enable(Ti):c.layers.disable(Ti);continue}c.visible=i||!o.talus,a?(c.layers.disable(0),c.layers.disable(Ti)):(c.layers.enable(0),c.layers.enable(Ti))}}pump(t){const e=performance.now();for(;this.buildQueue.length&&performance.now()-e<t;){const i=this.buildQueue[0],s=i.gen.next();s.done&&(this.buildQueue.shift(),this.finishLod0(i,s.value))}}prebuildNear(t,e){for(const i of this.segs)i.chunk>0&&!i.lod0&&eo.chunkDist(i,t)<e&&(i.gen=co(Kl(Jl(i.side,i.seg,0,this.c.records),i.y0,i.y1)),this.finishLod0(i,ma(i.gen)))}}function G_(n,t=40){const e=n.index.array,i=n.attributes.position,s=new Map;for(let r=0;r<e.length;r+=3){const o=(i.getZ(e[r])+i.getZ(e[r+1])+i.getZ(e[r+2]))/3,a=Math.floor(o/t);let c=s.get(a);c||s.set(a,c=[]),c.push(e[r],e[r+1],e[r+2])}return[...s.values()].map(r=>{const o=new Se;for(const a in n.attributes)o.setAttribute(a,n.attributes[a]);return o.setIndex(r),o.computeBoundingSphere(),o.computeBoundingBox(),o})}const H_={z0:-159.6,z1:-183.5,y0:0,y1:Be.y0};function V_(){const n=[],{z0:t,z1:e,y0:i,y1:s}=H_,r=Math.round((i-s)/.18);for(let o=0;o<r;o++){const a=o/r,c=t+(e-t)*a,l=i+(s-i)*a-.03;n.push(Dt(L(-.95,l,c),L(.95,l,c),.42,.05))}for(const o of[-1,1]){n.push(Dt(L(o,i-.12,t),L(o,s-.12,e),.07,.3)),n.push(Dt(L(o,i+1,t),L(o,s+1,e),.045,.045));for(let a=0;a<=12;a++){const c=a/12;n.push(Ri(L(o,i+(s-i)*c,t+(e-t)*c),L(o,i+(s-i)*c+1.02,t+(e-t)*c),.024))}}for(const o of[-1,1])for(let a=0;a<16;a++){const c=a/16,l=(a+1)/16,h=i+(s-i)*c,u=i+(s-i)*l,f=t+(e-t)*c,d=t+(e-t)*l;n.push(Dt(L(o,h-.95,f),L(o,u-.95,d),.06,.12),Dt(a%2?L(o,h-.95,f):L(o,h-.2,f),a%2?L(o,u-.2,d):L(o,u-.95,d),.04,.04))}return pi(n)}const{cx:le,cz:oe,r:qe}=vn,aa=[148,112,76,40],dd=[{y:152,ang:0},{y:118,ang:1.05},{y:86,ang:-.62},{y:60.4,ang:Math.PI/2}],Fe={a:-Math.PI/2,y0:56.2,w:15.6,h:9.4,plane:35.6},Xr={along:-6,chainTo:96.5},cn={a:.55,y:128,depth:9,w:7},W_=(n,t)=>{const e=le+Math.sin(n)*qe,i=oe+Math.cos(n)*qe;let s=1*ri(e,t,i)+.8*Kt(e*.05,t*.03,i*.05,2)+2.2*Hc(e,t,i,1);{const o=t+1.6*Kt(e*.02,t*.01,i*.02,2),a=3.4,c=Math.floor(o/a),l=o/a-c,h=a*(.75+.5*zt(c*7+3)),u=n*qe+c*2.37+1.3*Kt(e*.05,t*.05,i*.05,2),f=4.2+2.6*zt(c*11+1),d=Math.floor(u/f),A=u/f-d,g=(zt(c*13+5)-.62)*1.3,m=(zt(c*31+d*7+9)-.6)*.9,p=zt(c*57+d*19)<.06?-1.6*(.6+.4*zt(d*3+c)):0,C=Math.min(l,1-l)*h,x=Math.min(A,1-A)*f,v=-.45*(1-Ct(0,.6,C))-.3*(1-Ct(0,.45,x));s+=g+m+p+v}for(const o of aa)if(t>o+.1&&t<o+3.5){s=-1.5+.15*Kt(e*.4,t*.4,i*.4,2);const a=n*qe,c=Math.round(a/10);Math.abs(a-c*10)<1.2&&t<o+3.2&&zt(c*17+o)<.7&&(s=-6)}else t>o-.95&&t<=o+.1&&(s=Math.min(s,.2));let r=n-Fe.a;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;if(Math.abs(r)<.36&&t>Fe.y0-3&&t<Fe.y0+Fe.h+3){const o=Fe.plane/Math.cos(r)+.9;return Math.max(qe-s,o)}return t>vn.rim-6&&(s=s*.5+.3*Ct(vn.rim-6,vn.rim,t)),qe-s},q_=(n,t)=>{for(const e of aa)if(t>e+.1&&t<e+3.5)return .42;return .55+.35*Ct(0,160,t)};function Y_(n){const t=[],e=[],i=[],s=In(vn.y0-2,vn.rim,.85,aa.flatMap(w=>[w-.9,w-.7,w,w+.15,w+.3,w+3.2,w+3.35,w+3.5,w+3.7]).concat([Fe.y0-3,Fe.y0+Fe.h+3,6.2,6.6,32,66,100,134,160])),r=Math.PI,o=(w,F,O)=>t.push({key:O,geo:gr({cx:le,cz:oe,ys:s.filter(N=>N>=w-1e-6&&N<=F+1e-6),nu:380,radius:W_,ao:q_,skip:(N,k)=>{let X=Math.abs(N-r);if(X=Math.min(X,Math.PI*2-X),X<.072&&k<Go.hOut)return!0;let ot=N-Fe.a;for(;ot>Math.PI;)ot-=Math.PI*2;for(;ot<-Math.PI;)ot+=Math.PI*2;return Math.abs(ot)<.2&&k>Fe.y0-.6&&k<Fe.y0+Fe.h+.6}})}),a=[vn.y0-2,32,66,100,134,160,vn.rim];for(let w=0;w<a.length-1;w++)o(a[w],a[w+1],`u-shaft-${w}`);t.push({key:"u-foot",geo:Er({cx:le,cz:oe,rs:In(0,qe+2,1.1),nu:160,height:(w,F)=>{const O=le+Math.sin(F)*w,N=oe+Math.cos(F)*w,k=Ct(qe-9,qe+1,w)*(2.8+2.2*Kt(O*.08,0,N*.08,2));let X=Math.abs(F-r);X=Math.min(X,Math.PI*2-X);const ot=Ct(.35,.05,X)*Ct(qe-14,qe-2,w);return .6*ri(O,0,N)*.6+k*(1-ot)-.4*Ct(10,0,w)+.15*xr(O*.3,0,N*.3,2)},ao:w=>.5+.3*Ct(qe,qe-10,w)})});const c=(Mn.r1-Mn.r0)/Mn.steps,l=(vn.plateau-vn.rim)/Mn.steps,h=[];for(let w=0;w<=Mn.steps;w++){const F=Mn.r0+w*c;h.push(F-.04,F,F+.16)}const u=(w,F)=>{const O=le+Math.sin(F)*w,N=oe+Math.cos(F)*w;if(w<Mn.r0)return vn.rim;if(w>Mn.r1){const st=Ct(140,520,w);return vn.plateau+.35*Kt(O*.05,0,N*.05,3)+.12*xr(O*.4,0,N*.4,2)+st*(18+46*Math.abs(Kt(O*.004+3,0,N*.004,3)))+.04*ri(O,196,N)}const k=Math.floor((w-Mn.r0)/c),X=(w-Mn.r0-k*c)/c,ot=.06*Ct(.6,1,Math.cos(F))+.05*Math.abs(De(O*.3,0,N*.3));return vn.rim+(k+1)*l-ot*(1-X)-(X<.06?(.06-X)*2.5:0)+.02*Kt(O*1.1,0,N*1.1,2)};t.push({key:"u-terraces",geo:Er({cx:le,cz:oe,rs:In(Mn.r0-.4,Mn.r1+4,.9,h),nu:360,height:u,ao:w=>(w-Mn.r0)/c%1<.15?.62:1})}),t.push({key:"u-plateau",geo:Er({cx:le,cz:oe,rs:In(Mn.r1+4,120,2.2).concat(In(124,900,22)),nu:220,height:u})});for(let w=0;w<Mn.steps;w++){const F=Mn.r0+w*c,O=vn.rim+w*l-.1,N=vn.rim+(w+1)*l;t.push({key:`u-riser-${w}`,geo:gr({cx:le,cz:oe,ys:[O,(O+N)/2,N],nu:300,inward:!0,radius:(k,X)=>F+.05*Kt(Math.sin(k)*9,X,Math.cos(k)*9,2)+.02,ao:(k,X)=>.6+.4*(X-O)/(N-O)})})}const f=[],d=[],A=new Map,g=200;for(let w=rn.z0+18;w<=rn.z1;w+=rn.every)d.push(w);const m=(w,F)=>u(Math.hypot(w-le,F-oe),Math.atan2(w-le,F-oe));for(const w of d)for(const F of[-1,1]){const O=F*rn.x,N=m(O,w)-.4,k=ti(Math.round(w*7+F*3)),X=rn.size*(.94+.1*k()),ot=rn.h*(.97+.06*k());f.push(Zt(L(X,ot,X),L(O,N+ot/2,w),L(4,22,4),{chipR:.3,chip:.2,strata:.18,spall:.5,seed:w+F})),i.push({min:L(O-X/2,N,w-X/2),max:L(O+X/2,N+ot,w+X/2),name:"pier"});const st=w>175&&w<g;if(w<g&&!st&&f.push(Zt(L(rn.x-.4,1.3,X+.6),L(F*(rn.x/2+.55),N+ot+.6,w),L(10,2,3),{chipR:.22,chip:.16,strata:.1,seed:w*2+F})),st){const tt=ti(Math.round(w*5+F)),ft=3.6+.8*tt(),Q=rn.x-.4-ft-.3,Xt=Zt(L(ft,1.25,X+.5),L(0,0,0),L(5,2,3),{chipR:.25,chip:.22,spall:.4,seed:w+F*9});Xt.rotateZ(F*(.32+.1*tt())),Xt.rotateY((tt()-.5)*.3);const It=F*(rn.x-X/2-ft*.45),Rt=w+(tt()-.5)*1.2;Xt.translate(It,m(It,Rt)+1.15,Rt),f.push(Xt);const Et=Zt(L(Q,1.2,X+.4),L(0,0,0),L(4,2,3),{chipR:.25,chip:.25,spall:.5,seed:w*3+F});Et.rotateY((tt()-.5)*.9),Et.rotateX((tt()-.5)*.12);const $t=F*(rn.x-X/2-ft-.4),wt=w+(tt()-.5)*2.5+1.2;Et.translate($t,m($t,wt)+.5,wt),f.push(Et),i.push({min:L(Math.min(It,$t)-2.5,m(It,Rt),w-2.5),max:L(Math.max(It,$t)+2.5,m(It,Rt)+2.2,w+3.5),name:"rubble"})}A.set(w,Math.max(A.get(w)??-1e9,N+ot))}{const w=d.filter(O=>O>=g),F=2*rn.x+rn.size+1;for(const O of w){const N=A.get(O);f.push(Zt(L(F,1.5,rn.size+.5),L(0,N+.75,O),L(16,2,3),{chipR:.25,chip:.18,strata:.12,spall:.3,seed:O*3.7}))}for(let O=0;O<w.length;O++){const N=w[O]-(O===0?0:rn.every/2),k=O===w.length-1?w[O]+2.6:w[O]+rn.every/2,X=Math.max(A.get(w[O]),A.get(w[Math.min(w.length-1,O+1)]))+1.5,ot=4,st=F/ot;for(let tt=0;tt<ot;tt++){const ft=ti(O*31+tt*7+5);if(O===1&&tt===2)continue;const Xt=-F/2+st*(tt+.5),It=k-N-.03-.03*ft(),Rt=Zt(L(st-.03-.03*ft(),.62,It),L(0,0,0),L(4,1,8),{chipR:.14,chip:.12,erosion:.5,seed:O*9+tt});Rt.rotateZ((ft()-.5)*.02),Rt.rotateX((ft()-.5)*.012),Rt.translate(Xt,X+.31-.04*ft(),(N+k)/2),f.push(Rt)}if(O===1){const ft=-F/2+st*2.5,Q=(N+k)/2;for(let Xt=0;Xt<3;Xt++){const It=ti(O*77+Xt),Rt=2.2+1.6*It(),Et=1.4+1.2*It(),$t=ft+(It()-.5)*2.6,wt=Q+(Xt-1)*3.1+(It()-.5),P=Zt(L(Et,.6,Rt),L(0,0,0),L(3,1,4),{chipR:.18,chip:.2,erosion:.6,seed:O*5+Xt});P.rotateY(It()*3),P.rotateX((It()-.5)*.5),P.rotateZ((It()-.5)*.4),P.translate($t,m($t,wt)+.35+.25*It(),wt),f.push(P),i.push({min:L($t-1.4,m($t,wt),wt-1.6),max:L($t+1.4,m($t,wt)+1,wt+1.6),name:"rubble"})}}}}{const w=[],F=-8.5+rn.size/2+.25,O=-F;let N=rn.z0+8,k=0;for(;N<rn.z1+14;){const X=ti(k*13+1),ot=1.05+.5*X();let st=F+(k%2?-.4*X():0);for(;st<O;){const tt=ti(k*101+Math.round(st*10)+3),ft=Math.min(O-st,.9+.9*tt());if(ft>.3&&tt()>.05){const Q=st+ft/2,Xt=N+ot/2,It=m(Q,Xt),Rt=Math.abs(Q)<2.4?.035:0,Et=Zt(L(ft-.07-.05*tt(),.24,ot-.07-.05*tt()),L(0,0,0),L(2,1,2),{chipR:.07,chip:.06,erosion:.18,seed:k*3+st});Et.rotateX((tt()-.5)*.035),Et.rotateZ((tt()-.5)*.035),Et.translate(Q,It+.04-Rt-.05*tt(),Xt),w.push(Et)}st+=ft}N+=ot,k++}t.push({key:"u-paving",geo:ii(w)})}for(const w of d)for(const F of[-1,1]){const O=ti(Math.round(w*3+F*11));for(let N=0;N<3;N++){const k=.25+.5*O(),X=F*(rn.x-1.6-.8*O()),ot=w+(O()-.5)*3.2,st=Zt(L(k*(1+O()),k,k*(1+O())),L(0,0,0),L(2,2,2),{chipR:k*.35,chip:.2,erosion:.4,seed:w+N});st.rotateY(O()*3),st.rotateX((O()-.5)*.6),st.translate(X,m(X,ot)+k*.35,ot),f.push(st)}}const p=L(2.6,m(2.6,168)+1.25,168);f.push(Zt(L(.9,1.1,.9),L(2.6,m(2.6,168)+.5,168),L(2,2,2),{chipR:.12,chip:.08}));for(const[w,F,O]of[[-4.8,151,1.6],[5.4,183,2.1],[-6.1,207,1.2],[14,158,2.6],[-17,166,1.9]])f.push(Zt(L(.7,O,.45),L(w,m(w,F)+O/2-.15,F),L(2,3,1),{chipR:.14,chip:.12,erosion:1.5,seed:w*F}));t.push({key:"u-colonnade",geo:ii(f)});const C=L(-Math.sin(Fe.a),0,-Math.cos(Fe.a)),x=L(Math.cos(Fe.a),0,-Math.sin(Fe.a)).multiplyScalar(-1),v=L(le,0,oe).addScaledVector(C,-35.6).addScaledVector(x,-15.6/2).setY(Fe.y0),y=NA({cols:6,rows:4,cw:2.2,rh:1.75,gapX:.42,gapY:.62,x0:.25,y0:.6,seed:11,idBase:n,panels:[[1,1,2,2],[4,0,5,0],[0,3,1,3]],blank:[[5,3],[3,2]],collapsed:[[5,2]]}),M={name:"wallI",origin:v,ax:x,ay:L(0,1,0),n:C,w:Fe.w,h:Fe.h,cells:y,raw:.6,border:1.5};t.push({key:"u-wallI",geo:FA(M,.28)});const S=QA(M,"S2",(w,F)=>`Record I-${String(F+1).padStart(2,"0")}`),B=S.reduce((w,F)=>w.w*w.h>F.w*F.h?w:F);B.label="Record I";{const w=[],F=(ot,st)=>v.clone().addScaledVector(x,ot).addScaledVector(L(0,1,0),st).addScaledVector(C,.04),O=B.s0-.12,N=B.s1+.12,k=B.y0-.12,X=B.y1+.12;w.push(Dt(F(O,k),F(N,k),.09,.07),Dt(F(O,X),F(N,X),.09,.07),Dt(F(O,k),F(O,X),.09,.07),Dt(F(N,k),F(N,X),.09,.07)),e.push({key:"u-rimI",geo:pi(w),kind:"bronze"})}i.push({min:L(-qe-4,Fe.y0,oe-8),max:L(-35.6,Fe.y0+Fe.h,oe+8),name:"wallI"});const E=[],_=[];for(const w of aa)for(let O=0;O<120;O++){const N=O/120*Math.PI*2,k=(O+1)/120*Math.PI*2,X=(N+k)/2;let ot=X-Fe.a;for(;ot>Math.PI;)ot-=Math.PI*2;for(;ot<-Math.PI;)ot+=Math.PI*2;if(Math.abs(ot)<.26&&w>Fe.y0-4&&w<Fe.y0+Fe.h+4)continue;const st=qe-2.9,tt=qe+.3,ft=(It,Rt,Et)=>L(le+Math.sin(It)*Rt,Et,oe+Math.cos(It)*Rt),Q=ft(X,(st+tt)/2,w-.06),Xt=new yi(tt-st,.1,(k-N)*(st+tt)/2+.02);Xt.applyMatrix4(new Ot().makeRotationY(X+Math.PI/2).setPosition(Q)),E.push(Xt),_.push(Dt(ft(N,st+.1,w+1.08),ft(k,st+.1,w+1.08),.05,.05),Dt(ft(N,st+.1,w+.55),ft(k,st+.1,w+.55),.03,.03)),O%2===0&&(_.push(Ri(ft(N,st+.1,w),ft(N,st+.1,w+1.1),.03)),E.push(Dt(ft(N,st+.2,w-.12),ft(N,qe-.2,w-1.4),.12,.18)))}for(const w of dd){const F=L(Math.sin(w.ang),0,Math.cos(w.ang)),O=L(F.z,0,-F.x),N=qe+1.5,k=1.1,X=4.2,ot=L(le,w.y,oe),st=(tt,ft,Q)=>ot.clone().addScaledVector(F,tt).addScaledVector(O,Q).add(L(0,ft,0));for(const tt of[-k,k]){E.push(...Yr(st(-N,0,tt),st(N,0,tt),.42,.5),...Yr(st(-N,-4.2,tt),st(N,-4.2,tt),.42,.5));let ft=0;for(let Q=-N+1.2;Q<N-X;Q+=X,ft++){E.push(...Yr(st(Q,-4.2,tt),st(Q,0,tt),.26,.3,O)),E.push(...ft%2?Yr(st(Q,-4.2,tt),st(Q+X,0,tt),.24,.26,O):Yr(st(Q,0,tt),st(Q+X,-4.2,tt),.24,.26,O)),E.push(Dt(st(Q-.35,-.25,tt+Math.sign(tt)*.23),st(Q+.35,-.25,tt+Math.sign(tt)*.23),.03,.62)),E.push(Dt(st(Q-.35,-4.2+.25,tt+Math.sign(tt)*.23),st(Q+.35,-4.2+.25,tt+Math.sign(tt)*.23),.03,.62));const Xt=O.clone().multiplyScalar(Math.sign(tt));for(const It of[-.25,-4.2+.25])for(const Rt of[-.26,-.09,.09,.26])for(const Et of[-.19,.19])zt(Math.floor((Q+Rt)*31)+Math.floor((It+Et)*17)*7+w.y)<.07||E.push(od(st(Q+Rt,It+Et,tt+Math.sign(tt)*.245),Xt,.032))}}for(let tt=-N+1.2;tt<N;tt+=X)E.push(Dt(st(tt,0,-k),st(tt,0,k),.2,.22),Dt(st(tt,-4.2,-k),st(tt,-4.2,k),.2,.22));for(const tt of[-1,1]){const ft=tt*(qe-.35),Q=F.clone().multiplyScalar(-tt);E.push(Dt(st(ft,.6,0),st(ft,-4.2-.9,0),2*k+1.3,.08,F.clone()));for(let Xt=.3;Xt>-4.2-.7;Xt-=.55)for(const It of[-k-.45,-k+.2,k-.2,k+.45])E.push(od(st(ft-tt*.04,Xt,It),Q,.045));for(const Xt of[-k,k])E.push(...Yr(st(ft-tt*.05,-4.2-.6,Xt),st(ft-tt*2.6,-4.2+.05,Xt),.2,.22,O))}if(w.y<70){E.push(Dt(st(-N+1,.3,0),st(N-1,.3,0),2,.08));for(const tt of[-.95,.95]){_.push(Dt(st(-N+2,1.38,tt),st(N-2,1.38,tt),.05,.05));for(let ft=-N+2;ft<N-2;ft+=2.2)_.push(Ri(st(ft,.3,tt),st(ft,1.4,tt),.028))}}i.push({min:st(-N,-4.2,-k).min(st(N,.4,k)),max:st(-N,-4.2,-k).max(st(N,.4,k)),name:"truss"})}{const w=cn.a,F=L(-Math.sin(w),0,-Math.cos(w)),O=L(F.z,0,-F.x),N=L(le+Math.sin(w)*(qe-.6),cn.y,oe+Math.cos(w)*(qe-.6)),k=(X,ot,st=0)=>N.clone().addScaledVector(F,X).addScaledVector(O,ot).add(L(0,st,0));for(let X=0;X<=cn.depth;X+=.14)E.push(Dt(k(X,-7/2),k(X,cn.w/2),.02,.05));for(let X=-7/2;X<=cn.w/2+.001;X+=.5)E.push(Dt(k(0,X,-.05),k(cn.depth,X,-.05),.05,.12));for(const X of[-7/2,cn.w/2])E.push(Dt(k(0,X,-.3),k(cn.depth,X,-.3),.22,.5)),E.push(Dt(k(0,X,-4.2),k(cn.depth*.85,X,-.5),.2,.26));E.push(Dt(k(cn.depth,-7/2,-.3),k(cn.depth,cn.w/2,-.3),.22,.5));for(const[X,ot,st,tt]of[[0,-7/2,cn.depth,-7/2],[cn.depth,-7/2,cn.depth,cn.w/2],[cn.depth,cn.w/2,0,cn.w/2]]){_.push(Dt(k(X,ot,1.08),k(st,tt,1.08),.05,.05));const ft=Math.ceil(Math.hypot(st-X,tt-ot)/1.8);for(let Q=0;Q<=ft;Q++)_.push(Ri(k(X+(st-X)*Q/ft,ot+(tt-ot)*Q/ft,0),k(X+(st-X)*Q/ft,ot+(tt-ot)*Q/ft,1.1),.03))}}const T=[],z=dd[1],G=L(Math.sin(z.ang),0,Math.cos(z.ang)),J=L(G.z,0,-G.x),Z=L(le,z.y,oe).addScaledVector(G,Xr.along);E.push(Dt(Z.clone().addScaledVector(J,-1.6).add(L(0,.5,0)),Z.clone().addScaledVector(J,1.6).add(L(0,.5,0)),1.2,.8)),E.push(Ri(Z.clone().addScaledVector(J,-1.2).add(L(0,1.5,0)),Z.clone().addScaledVector(J,1.2).add(L(0,1.5,0)),.55,14));for(const w of[-.5,.5]){const F=Z.clone().addScaledVector(J,w).add(L(0,-4.4,0)),O=F.clone().setY(Xr.chainTo+2.4),N=Math.floor((F.y-O.y)/.19);for(let k=0;k<N;k++){const X=new Ot().compose(L(F.x,F.y-k*.19,F.z),new qn().setFromEuler(new ci(0,z.ang+k%2*Math.PI/2,Math.PI/2)),L(1,1,1));T.push(X)}}E.push(Dt(L(Z.x,Xr.chainTo+2.4,Z.z),L(Z.x,Xr.chainTo-2.4,Z.z),2.6,2.2)),E.push(Dt(Z.clone().addScaledVector(J,-1.5).setY(Xr.chainTo+2.6),Z.clone().addScaledVector(J,1.5).setY(Xr.chainTo+2.6),.3,.3));const Y=[];{const w=L(le,vn.plateau+38,oe),F=[L(le-46,0,oe-8),L(le-46,0,oe+8),L(le+46,0,oe-8),L(le+46,0,oe+8)].map(N=>N.setY(u(Math.hypot(N.x-le,N.z-oe),Math.atan2(N.x-le,N.z-oe))-.3)),O=[L(le-3,w.y,oe-3.2),L(le-3,w.y,oe+3.2),L(le+3,w.y,oe-3.2),L(le+3,w.y,oe+3.2)];F.forEach((N,k)=>{Y.push(Dt(N,O[k],.95,.95));for(let X=1;X<7;X++){const ot=X/7,st=(X+.5)/7,tt=N.clone().lerp(O[k],ot),ft=F[k^1].clone().lerp(O[k^1],st);Y.push(Dt(tt,ft,.22,.22))}f.push()});for(const[N,k]of[[0,2],[1,3],[0,1],[2,3]])Y.push(Dt(O[N],O[k],.8,.8));for(const N of[-1.6,1.6]){const k=new _a(2.6,.16,6,40);k.rotateY(Math.PI/2),k.translate(le+N,w.y+2.2,oe),Y.push(k);for(let X=0;X<6;X++){const ot=X/6*Math.PI*2;Y.push(Dt(L(le+N,w.y+2.2,oe),L(le+N,w.y+2.2+Math.sin(ot)*2.5,oe+Math.cos(ot)*2.5),.08,.12))}_.push(Ri(L(le+N,w.y+2.2-2.6,oe),L(le+N,z.y+1.5,oe),.045,5))}for(const N of F)f.push(Zt(L(3.2,1.6,3.2),N.clone().add(L(0,.5,0)),L(2,2,2),{chipR:.2,chip:.1}));t.push({key:"u-footings",geo:ii(f.slice(-4))})}{const w=[],F=(N,k,X,ot,st,tt)=>{const ft=m(N,k)-.6,Q=.55;w.push(Zt(L(X,st,ot),L(N,ft+st/2,k),L(6,4,4),{chipR:.3,chip:.2,strata:.15,spall:.4,seed:tt}));const Xt=Math.tan(Q)*(ot/2),It=ot/2/Math.cos(Q)+.6;for(const Rt of[-1,1]){const Et=Zt(L(X+1,.45,It),L(0,0,0),L(6,1,3),{chipR:.12,chip:.1,erosion:.4,seed:tt+Rt});Et.rotateX(Rt*Q),Et.translate(N,ft+st+Xt/2+.15,k+Rt*(ot/4+.1)),w.push(Et);const $t=new Se,wt=N+Rt*(X/2-.02);$t.setAttribute("position",new Yt([wt,ft+st,k-ot/2,wt,ft+st,k+ot/2,wt,ft+st+Xt,k],3)),$t.setIndex(Rt>0?[0,2,1]:[0,1,2]),w.push(Mo($t,[1,1,.9]))}};F(-17,24,18,11,8.5,401),F(13,19,12,9,6.2,402),F(31,30,8,7,4.8,403);const O=new Fi(1.15,1.75,27,14,10,!0);{const N=O.attributes.position;for(let k=0;k<N.count;k++){const X=N.getY(k)+13.5;N.setX(k,N.getX(k)+X*.006+.06*De(N.getX(k)*3,X*2,N.getZ(k)*3))}}O.translate(-31,m(-31,31)+13.2,31),w.push(Mo(O)),t.push({key:"u-houses",geo:ii(w)})}{const w=Mn.r0+.8,F=Math.round(Math.PI*2*w/2.3),O=k=>{const X=k/F*Math.PI*2,ot=le+Math.sin(X)*w,st=oe+Math.cos(X)*w,tt=m(ot,st),ft=.06*(zt(k*13+5)-.5);return{a:X,b:L(ot,tt-.1,st),t:L(ot+ft,tt+1.12,st+ft*.5)}},N=k=>{const X=(k/F*Math.PI*2+Math.PI)%(Math.PI*2)-Math.PI;return Math.abs(X)<.13||zt(Math.floor(k/4)*31+7)<.1};for(let k=0;k<F;k++){if(N(k))continue;const X=O(k),ot=O((k+1)%F);if(E.push(Dt(X.b,X.t,.06,.06)),!N((k+1)%F))for(const st of[1,.52])E.push(Dt(X.b.clone().lerp(X.t,st),ot.b.clone().lerp(ot.t,st),.05,st===1?.07:.035))}}for(const[w,F,O,N]of[[-9,6,182,70],[12,-10,170,40],[4,17,150,96],[-15,-14,140,18]])_.push(Ri(L(le+w,O,oe+F),L(le+w+.4,N,oe+F-.3),.035,5));const U=Go.z0,D=Go.z1+1.6,V=(w,F,O)=>.03*Kt(w*1.4,F*1.4,O*1.4,3)+.05*De(w*.5,F*.5,O*.5)+.02*xr(w*3.1,F*3.1,O*3.1,2),K=Go.hw,$=Go.h,ht=[di({origin:L(0,0,0),a:L(1,0,0),b:L(0,0,1),h:L(0,1,0),a0:-K,a1:K,b0:U-.05,b1:D,step:.22,edgeTaper:.15,height:(w,F,O,N)=>({h:.6*V(w,F,O)-.012*(1-Math.abs(N)/K),ao:.55+.45*Ct(0,.6,K-Math.abs(N))})}),di({origin:L(0,$,0),a:L(1,0,0),b:L(0,0,-1),h:L(0,-1,0),a0:-K,a1:K,b0:-D,b1:-U+.05,step:.26,edgeTaper:.15,height:(w,F,O)=>({h:V(w,F,O)*1.3,ao:.5})}),...[-1,1].map(w=>di({origin:L(w*K,0,0),a:L(0,0,w),b:L(0,1,0),h:L(-w,0,0),a0:w>0?U-.05:-D,a1:w>0?D:-U+.05,b0:0,b1:$,step:.22,edgeTaper:.15,height:(F,O,N,k,X)=>({h:V(F,O,N)*1.4,ao:(.55+.45*Ct(0,.7,X))*(.6+.4*Ct(0,.6,$-X))})}))];t.push({key:"u-throat1",geo:ii(ht.map(w=>ma(co(w))))}),t.push({key:"u-mouth",geo:ii([Zt(L(6.4,2.2,2.4),L(0,$+1.1,D-.6),L(5,2,2),{chipR:.25,chip:.16,strata:.1}),Zt(L(1.8,$+.2,2.4),L(-K-.9,$/2,D-.6),L(2,4,2),{chipR:.2,chip:.12}),Zt(L(1.8,$+.2,2.4),L(K+.9,$/2,D-.6),L(2,4,2),{chipR:.2,chip:.12})])}),E.push(Dt(L(-K-.1,$-.05,D-2),L(K+.1,$-.05,D-2),.18,.24),Dt(L(-K+.05,0,D-2),L(-K+.05,$,D-2),.16,.16),Dt(L(K-.05,0,D-2),L(K-.05,$,D-2),.16,.16)),i.push({min:L(-K-3,-1,U),max:L(-K,$,D),name:"throat1"},{min:L(K,-1,U),max:L(K+3,$,D),name:"throat1"}),e.push({key:"u-iron",geo:pi(E),kind:"iron"},{key:"u-alloy",geo:pi(_),kind:"alloy"},{key:"u-bronze",geo:pi(Y),kind:"bronze"});const mt=[new Ot().compose(L(-11.5,u(Math.hypot(-11.5,132-oe),Math.atan2(-11.5,132-oe)),132),new qn().setFromEuler(new ci(0,2.6,0)),L(1,1,1)),new Ot().compose(L(le+Math.sin(2.3)*(qe-1.6),aa[1],oe+Math.cos(2.3)*(qe-1.6)),new qn().setFromEuler(new ci(0,2.3+Math.PI,0)),L(1,1,1))];return{rock:t,metal:e,chains:T,figure:mt,records:S,facades:[M],colliders:i,lamp:p}}function X_(){const n=[[0,0],[.24,.02],[.27,.5],[.24,1.1],[.22,1.38],[.19,1.46],[.08,1.52],[.075,1.56],[.11,1.62],[.105,1.74],[.06,1.8],[0,1.81]].map(([e,i])=>new dt(e,i)),t=new Oc(n,10);return t.scale(1,1,.72),t}const{cx:Jn,cz:Kn}=Nt,rr=24,xe={r:8.4,turns:2,plates:36,y0:Ee.spineY0+6,y1:Ee.spineY1-2},or=n=>Math.sqrt(Math.max(0,Ee.r*Ee.r-(n-Ee.cy)**2));function J_(n){const t=[],e=[],i=S=>{const B=S/(Math.PI*2)*rr;return Math.abs(B-Math.round(B))*(Math.PI*2/rr)*Ee.r},r=Ee.cy-Ee.r+2;t.push({key:"v-shell",geo:gr({cx:Jn,cz:Kn,ys:In(r,-380,.9),nu:rr*14,radius:(S,B)=>{const E=or(B),_=Math.sin(S),T=Math.cos(S),z=i(S)*(E/Ee.r),G=-.35*(1-Ct(.12,.45,z));return E+.5*Kt(_*2.5,B*.05,T*2.5,3)+.15*ri(Jn+_*E,B,Kn+T*E)-G*1},ao:(S,B)=>(i(S)<.3?.55:.85)*(.6+.4*Ct(r,Ee.cy,B))})}),t.push({key:"v-floor",geo:Er({cx:Jn,cz:Kn,rs:In(0,or(r)+1,.8),nu:160,height:(S,B)=>r+.4*Ct(4,or(r),S)*(S*.08)+.08*Kt(Math.sin(B)*S*.3,0,Math.cos(B)*S*.3,2)-.25*Ct(12,5,S),ao:S=>.6+.3*Ct(4,10,S)})}),t.push({key:"v-plinth",geo:ii([Zt(L(11,1.4,11),L(Jn,r+.6,Kn),L(5,2,5),{chipR:.3,chip:.15}),Zt(L(8,1.6,8),L(Jn,r+2.1,Kn),L(4,2,4),{chipR:.25,chip:.12}),Zt(L(5.2,2.4,5.2),L(Jn,r+4,Kn),L(3,3,3),{chipR:.2,chip:.1})])});{const S=[],B=Math.PI*2/rr;let E=0;const _=(T,z,G,J,Z)=>(T.rotateX(-0),T.rotateY(z),T.translate(Jn+Math.sin(z)*J,Z,Kn+Math.cos(z)*J),T);for(let T=r+7.5;T<-384;T+=6.4){const z=or(T),G=Math.asin(Ht.clamp((T-Ee.cy)/Ee.r,-1,1));if(E++,!(Math.abs(G)>1.05))for(let J=0;J<rr;J++){const Z=(J+.5)*B,Y=2*z*Math.sin(B/2)-1.6;if(Y<3)continue;const U=V=>zt(J*131+Math.round(T)*17+V);if(S.push(_(Zt(L(Y,.55,1.9),L(0,0,0),L(Math.ceil(Y/1.2),1,2),{chipR:.14,chip:.14,erosion:.35,seed:J+T}),Z,0,z*Math.cos(B/2)-.2,T)),zt(J*71+E*13+3)<.16){const V=Z+(zt(J+E*5)-.5)*B*.6,K=z*Math.cos(B/2)-1;e.push(L(Jn+Math.sin(V)*K,T+.55,Kn+Math.cos(V)*K))}const D=Math.max(2,Math.floor(Y/1.9));for(let V=0;V<D;V++){const K=U(V);if(K<.12)continue;const $=2.6+.9*U(V+40),ht=1.15+.35*U(V+80),mt=-Y/2+(V+.5)*(Y/D)+(U(V+120)-.5)*.3,w=Zt(L(ht,$,.26),L(0,0,0),L(2,3,1),{chipR:.08,chip:.1,erosion:.25,seed:J*7+V+T}),F=K>.95,O=Z+mt/z,N=G>0?-G-.05:.1-G*.9;w.translate(0,$/2,0),w.rotateX(F?-1.25:N+.05*(U(V+160)-.5)),w.translate(0,0,F?-.4:0);const k=z-.5;w.rotateY(O),w.translate(Jn+Math.sin(O)*k,T+.27,Kn+Math.cos(O)*k),S.push(w)}}}t.push({key:"v-index",geo:ii(S)})}const o=[];for(let S=0;S<rr;S++){const B=S/rr*Math.PI*2,E=[];for(let _=r+1;_<=-381;_+=1.5){const T=or(_)-.08;E.push(L(Jn+Math.sin(B)*T,_,Kn+Math.cos(B)*T))}o.push(new vr(new Gs(E),70,.07,4,!1))}const a=[],c=[],l=Ee.ringY,h=Ee.ringR,u=96,f=(S,B,E)=>L(Jn+Math.sin(S)*B,E,Kn+Math.cos(S)*B);for(let S=0;S<u;S++){const B=S/u*Math.PI*2,E=(S+1)/u*Math.PI*2;a.push(Dt(f(B,h,l),f(E,h,l),1.6,.07));for(const _ of[-.78,.78])a.push(Dt(f(B,h+_,l+1.06),f(E,h+_,l+1.06),.045,.045)),a.push(Dt(f(B,h+_,l-.1),f(E,h+_,l-.1),.07,.18)),S%2===0&&a.push(Ri(f(B,h+_,l),f(B,h+_,l+1.08),.024))}for(let S=0;S<6;S++){const B=S/6*Math.PI*2+.13;a.push(Dt(f(B,h+.8,l-.2),f(B,or(l)-.2,l-.2),.3,.45)),a.push(Dt(f(B,h+.8,l-.5),f(B,or(l-9)-.2,l-9),.18,.18))}const d=xe.y1-xe.y0+8,A=(xe.y0+xe.y1)/2+1,g=new Fi(1.4,1.55,d,32,1,!1);g.translate(Jn,A,Kn),c.push(g);const m=[];for(let S=0;S<8;S++){const B=S/8*Math.PI*2+.2,E=new yi(.16,d-1,.08);E.rotateY(B),E.translate(Jn+Math.sin(B)*1.47,A,Kn+Math.cos(B)*1.47),m.push(E)}const p=pi(m),C=[];for(let S=0;S<8;S++){const B=S/8*Math.PI*2+.39,E=f(B,h+.95,l+1.45);C.push(E),a.push(Ri(f(B,h+.95,l+1.06),E.clone().add(L(0,-.12,0)),.03))}for(let S=xe.y0-3;S<=xe.y1+2;S+=5.5){const B=new _a(2.7,.17,8,40);B.rotateX(Math.PI/2),B.translate(Jn,S,Kn),c.push(B);for(let E=0;E<4;E++){const _=E*Math.PI/2+S*.1;c.push(Dt(f(_,2.6,S),f(_,1.5,S),.12,.12))}}const x=[],v=[],y=xe.y1-xe.y0;let M=n;for(let S=0;S<2;S++){const B=[],E=[];for(let _=0;_<=160;_++){const T=_/160,z=S*Math.PI+T*xe.turns*Math.PI*2,G=xe.y0+T*y;B.push(f(z,xe.r-1.7,G-.4)),E.push(f(z,xe.r+1.3,G+3.4))}a.push(new vr(new Gs(B),360,.15,6,!1),new vr(new Gs(E),360,.09,6,!1));for(let _=0;_<xe.plates/2;_++){const T=(_+.5)/(xe.plates/2),z=S*Math.PI+T*xe.turns*Math.PI*2,G=xe.y0+T*y,J=4.4+.8*zt(_*7+S),Z=3.3+.6*zt(_*3+S*11),Y=.55,U=f(z,xe.r,G),D=Zt(L(J,Z,Y),L(0,0,0),L(6,4,1),{chipR:.07,chip:.05,erosion:.3,seed:_*17+S}),V=D.attributes.aRec,K=D.attributes.position;for(let ht=0;ht<K.count;ht++)K.getZ(ht)>Y/2-.03&&V.setXYZW(ht,M,.01+.97*zt(M*3+5),K.getX(ht)+J/2,K.getY(ht)+Z/2);c.push(Dt(U.clone().add(L(0,-Z/2,0)),f(z,xe.r-1.7,G-.4),.13,.13));const $={id:M,side:0,seg:0,band:0,row:_,col:S,kind:0,seed:V.getY(K.count-1)||.5,depth:0,center:U.clone().add(L(Math.sin(z)*Y/2,0,Math.cos(z)*Y/2)),normal:L(Math.sin(z),0,Math.cos(z)),w:J,h:Z,s0:0,s1:J,y0:0,y1:Z,pin:!1,mergeNext:!1,tilt:[0,0],master:M,span:null,facade:null,stratum:"S5",label:`Index plate ${S===0?"A":"B"}-${String(_+1).padStart(2,"0")}`};for(let ht=0;ht<K.count;ht++)if(V.getX(ht)===M){$.seed=V.getY(ht);break}v.push($),x.push({geo:D,pos:U,ang:z,rec:$}),M++}}return{rock:t,metal:[{key:"v-alloy",geo:pi(a),kind:"alloy"},{key:"v-bronze",geo:pi(c),kind:"bronze"}],seams:pi(o),core:p,lanterns:C,indexLamps:e,plates:x,records:v}}function gu(n,t,e){return new tn({transparent:!0,depthWrite:!1,blending:_r,uniforms:{uCol:{value:n},uProg:{value:0},uBase:{value:0},uY:{value:new dt(t,e)},uTime:{value:0}},vertexShader:"varying float vY; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vY = w.y; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uCol; uniform float uProg; uniform float uBase; uniform vec2 uY; uniform float uTime; varying float vY;
void main(){ float h = (vY - uY.x) / (uY.y - uY.x); float f = uProg * 1.15 - h;
  float lit = smoothstep(0.0, 0.08, f); float front = exp(-pow(f / 0.03, 2.0)) * step(0.0, uProg - 0.001);
  float k = uBase + lit * 0.9 + front * 2.5 + lit * 0.12 * sin(uTime * 3.0 - vY * 0.4);
  gl_FragColor = vec4(uCol * k, 1.0); }`})}const Sc={upper:{id:"upper",dir:new R(-.42,-1,.2).normalize(),color:new St(.62,.72,1),intensity:1.5,shaft:2.4,target:new R(0,110,140),box:[-70,70,112,-112],sunBox:new me(52,133,-20,186)},s3:{id:"s3",dir:new R(-.3,-1,.11).normalize(),color:new St(.72,.83,1),intensity:3.1,shaft:12,target:new R(0,0,-80),box:[-62,62,128,-128],sunBox:new me(-196,38,-1e6,1e6)},deep:{id:"deep",dir:new R(-.16,-1,.1).normalize(),color:new St(.72,.79,.92),intensity:2,shaft:1.8,target:new R(0,-150,-246),box:[-66,66,66,-66],sunBox:new me(-330,-190,-345,140)},vault:{id:"vault",dir:new R(.05,-1,-.03).normalize(),color:new St(.55,.66,.9),intensity:.4,shaft:2,sunCyl:new R(0,-246,2.2),target:new R(0,-420,-246),box:[-60,60,60,-60],sunBox:new me(-320,-170,-480,-330)}},be=(n,t,e)=>new St(n,t,e),Js=(n,t)=>({p:n,hemiSky:be(.35,.38,.42),hemiGround:be(.23,.17,.11),hemi:.6,fill:0,fogCol:be(.0125,.0117,.0106),density:.0045,fogY0:0,fogH:45,skyAmb:3.4,maxDist:260,bore:new R(0,-246,50),boreCol:be(.026,.031,.04),boreY:new dt(-160,140),bounce:1,exposure:1.28,sky:0,...t}),Ad=n=>Js(n,{hemiSky:be(.42,.47,.56),hemiGround:be(.2,.16,.12),hemi:.75,fogCol:be(.024,.028,.036),density:.0021,fogY0:150,fogH:110,exposure:1.12,skyAmb:0,maxDist:420,bore:new R(0,92,37),boreCol:be(.03,.036,.048),boreY:new dt(-30,210),bounce:0,sky:1}),pd=n=>Js(n,{hemiSky:be(.36,.4,.46),hemiGround:be(.2,.15,.1),hemi:.62,fogCol:be(.014,.0145,.016),density:.0042,fogY0:40,fogH:70,skyAmb:0,maxDist:300,bore:new R(0,92,60),boreCol:be(.014,.017,.023),boreY:new dt(-30,200),bounce:0,sky:1}),md=n=>Js(n,{fill:1}),gd=n=>Js(n,{hemiSky:be(.3,.34,.4),hemiGround:be(.12,.1,.08),hemi:.5,fogCol:be(.0075,.0085,.0105),density:.0026,fogY0:-165,fogH:60,skyAmb:0,maxDist:300,bore:new R(0,-246,15),boreCol:be(.0042,.005,.0066),boreY:new dt(-330,140),bounce:0}),vd=n=>Js(n,{hemiSky:be(.22,.27,.33),hemiGround:be(.07,.075,.08),hemi:.58,exposure:1.5,fogCol:be(.0042,.0052,.0066),density:.0022,fogY0:-240,fogH:110,skyAmb:0,maxDist:220,bore:new R(0,-246,16),boreCol:be(.0035,.0048,.0066),boreY:new dt(-360,-120),bounce:0}),xd=n=>Js(n,{hemiSky:be(.2,.22,.27),hemiGround:be(.16,.1,.05),hemi:1,exposure:1.55,fogCol:be(.008,.008,.009),density:.0046,fogY0:-460,fogH:50,skyAmb:0,maxDist:200,bore:new R(0,-246,7),boreCol:be(.0035,.0045,.006),boreY:new dt(-395,-330),bounce:0}),K_=n=>Js(n,{hemiSky:be(.22,.26,.32),hemiGround:be(.1,.08,.06),hemi:1.1,exposure:1.6,fogCol:be(.005,.006,.0075),density:.004,fogY0:-400,fogH:80,skyAmb:0,maxDist:200,bore:new R(0,-246,9),boreCol:be(.014,.018,.024),boreY:new dt(-430,-220),bounce:0}),nc=[Ad(0),Ad(.1),pd(.15),pd(.296),md(.302),md(.612),gd(.626),gd(.65),vd(.668),vd(.798),K_(.812),xd(.832),xd(1)];function j_(n){return n<.299?"upper":n<.62?"s3":n<.81?"deep":"vault"}function VA(n){const t=[.299,.62,.81];let e=1;for(const i of t)e=Math.min(e,Ht.smoothstep(Math.abs(n-i),0,.004));return e}const ic=(n,t,e,i)=>i.copy(n).lerp(t,e);function Z_(n,t){let e=0;for(;e<nc.length-2&&n>nc[e+1].p;)e++;const i=nc[e],s=nc[e+1],r=Ht.smoothstep(n,i.p,s.p),o=(c,l)=>c+(l-c)*r;t.p=n,ic(i.hemiSky,s.hemiSky,r,t.hemiSky),ic(i.hemiGround,s.hemiGround,r,t.hemiGround),ic(i.fogCol,s.fogCol,r,t.fogCol),ic(i.boreCol,s.boreCol,r,t.boreCol),t.hemi=o(i.hemi,s.hemi),t.fill=o(i.fill,s.fill),t.density=o(i.density,s.density),t.fogY0=o(i.fogY0,s.fogY0),t.fogH=o(i.fogH,s.fogH),t.skyAmb=o(i.skyAmb,s.skyAmb),t.maxDist=o(i.maxDist,s.maxDist),t.bounce=o(i.bounce,s.bounce),t.exposure=o(i.exposure,s.exposure),t.sky=o(i.sky,s.sky);const a=r<.5?i:s;return t.bore.copy(a.bore),t.boreY.copy(a.boreY),t}const $_=()=>Js(0,{});function ty(){const n=new tn({side:Qn,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{uK:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`uniform float uK; varying vec3 vD;
float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719))) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main(){ vec3 d = normalize(vD); float y = d.y;
  vec3 zen = vec3(0.016, 0.024, 0.05), mid = vec3(0.045, 0.06, 0.095), hor = vec3(0.13, 0.11, 0.105);
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.2, y)); c = mix(c, zen, smoothstep(0.14, 0.75, y));
  // afterglow: the sun has set to the north-west, just left of the colonnade's axis
  vec3 wd = normalize(vec3(-0.55, 0.0, -1.0)); float wdot = max(0.0, dot(wd, normalize(vec3(d.x, 0.0, d.z))));
  float west = pow(wdot, 3.0), wide = pow(wdot, 1.2);
  float yl = max(y, 0.0);
  c += vec3(0.36, 0.165, 0.06) * west * exp(-yl * 11.0) + vec3(0.12, 0.06, 0.035) * west * exp(-yl * 5.0);            // the burning band on the horizon
  c += vec3(0.16, 0.085, 0.05) * wide * exp(-yl * 3.5);             // the warm wash over the west quarter
  c += vec3(0.05, 0.035, 0.03) * exp(-abs(y) * 12.0);               // haze all round the horizon
  // a deck of high stratocumulus: fbm on the cloud plane, lit warm from below toward the west, cold overhead
  float cv = 0.0;
  if (y > 0.0) {
    vec2 cp = d.xz / (y + 0.06) * 1.6;
    float n = 0.0, a = 0.55; vec2 q = cp + vec2(3.1, 7.7);
    for (int i = 0; i < 5; i++) { n += a * vn(q); q = q * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
    float streak = vn(vec2(cp.x * 0.35 + cp.y * 0.9, cp.y * 0.25) + 11.0);
    float cov = smoothstep(0.42, 0.78, n * 0.8 + streak * 0.35);
    float fade = smoothstep(0.0, 0.05, y) * (1.0 - smoothstep(0.55, 0.95, y) * 0.6);
    float edge = smoothstep(0.5, 0.95, n);                              // thick cores darker, thin edges lit
    vec3 lit = mix(vec3(0.07, 0.075, 0.095), vec3(0.62, 0.3, 0.13), west * exp(-yl * 4.0));
    lit += vec3(0.1, 0.06, 0.04) * wide * exp(-yl * 2.0);
    vec3 cloud = mix(lit, lit * 0.45 + vec3(0.01, 0.012, 0.02), edge);
    cv = cov * fade * 0.92; c = mix(c, cloud, cv);
  }
  // a few cold stars high up (they never twinkle, they are far)
  vec3 q = floor(d * 380.0); float s = step(0.9985, h(q)) * smoothstep(0.35, 0.8, y);
  c += vec3(0.5, 0.55, 0.65) * s * 0.35 * (1.0 - cv);
  c *= uK; if (y < -0.05) c *= 0.3;
  gl_FragColor = vec4(c, 1.0); }`}),t=new qs(600,48,24),e=new We(t,n);return e.frustumCulled=!1,e.renderOrder=-10,e}const Es=new URLSearchParams(location.search),wn=Es.has("capture");wn&&document.documentElement.classList.add("capture");const Vc=matchMedia("(pointer: coarse)").matches,Ca=matchMedia("(prefers-reduced-motion: reduce)").matches||Es.has("reduced");Ca&&document.documentElement.classList.add("reduced");const Wc={high:{ssr:!0,dprMax:1.75,msaa:4,steps:28,bloom:!0,seekerMap:1024,sunMap:4096,dust:7e3,lod0R:34,grain:.035,buildMs:7,bounce:!0,columns:1},medium:{ssr:!1,dprMax:1.5,msaa:2,steps:22,bloom:!0,seekerMap:1024,sunMap:2048,dust:4500,lod0R:28,grain:.035,buildMs:6,bounce:!0,columns:1},low:{ssr:!1,dprMax:1.25,msaa:0,steps:16,bloom:!1,seekerMap:512,sunMap:2048,dust:2200,lod0R:20,grain:.03,buildMs:4,bounce:!1,columns:1}};function ey(){try{const n=localStorage.getItem("strata-q");return n==="high"||n==="medium"||n==="low"?n:null}catch{return null}}let _n=Es.get("q")||ey()||(Vc?"low":"high");_n in Wc||(_n="high");let Oe=Wc[_n];const hc=document.getElementById("load"),ny=document.getElementById("load-bar"),hr=(n,t)=>{ny.style.width=`${Math.round(n*100)}%`,document.getElementById("load-msg").textContent=t},uc=()=>new Promise(n=>requestAnimationFrame(()=>n()));let Ne;try{Ne=new Cx({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:wn,stencil:!1})}catch(n){throw hc.classList.add("fail"),hr(0,"WebGL is not available here. Run the site from a static server in a browser with WebGL 2 (see README)."),n}Ne.toneMapping=Kh;Ne.toneMappingExposure=1.28;Ne.shadowMap.enabled=!0;Ne.shadowMap.type=Id;Ne.info.autoReset=!1;document.getElementById("app").appendChild(Ne.domElement);const Ln=Ne.getContext(),yn=new rA;yn.background=new St(0);const ze=new ei(50,innerWidth/innerHeight,.1,1200),Ks=_E(),Ro=CE(),Zn=Y_(Ks.length),Li=P_(Ks.length+Zn.records.length),vi=J_(Ks.length+Zn.records.length+Li.records.length),qc=[...Zn.records,...Li.records,...vi.records],Ui=[...Ks,...qc];qc.forEach((n,t)=>{if(n.id!==Ks.length+t)throw new Error("record ids out of order")});Ro.push(...Zn.colliders,...Li.colliders);const sc=xe.r+2.2,WA={min:L(Nt.cx-sc,xe.y0-6,Nt.cz-sc),max:L(Nt.cx+sc,xe.y1+4,Nt.cz+sc),name:"wallSpine"};Ro.push(WA);const Pe=new h_(Ui),Ic={},qA=(n,t)=>{const e=performance.now(),i=t();return Ic[n]=Math.round(performance.now()-e),i},Mi=qA("textures",()=>zE(Vc?512:1024)),qi=GE(Ne,Vc),js=HE(),ca=WE(!Es.has("nobake")),iy=jE(Ne,!Es.has("nodebris")),wc=Xs(Mi,qi,Pe.tex,js),Br=Xs(Mi,qi,Pe.tex,js);Br.uniforms.uDirScale.value=.5;Br.uniforms.uAmbScale.value=1;Br.uniforms.uBore.value=1;Br.uniforms.uShadowGate.value.set(-175,.85);const li=Xs(Mi,qi,Pe.tex,js);Object.assign(li.uniforms,{});li.uniforms.uBore.value=1;li.uniforms.uShaftC.value.set(vn.cx,vn.cz);li.uniforms.uShaftY.value.set(-40,205);li.uniforms.uDirY.value.set(-60,110);li.uniforms.uShaftK.value=1.9;li.uniforms.uTint.value.setRGB(.8,.77,.74);li.uniforms.uSatK.value=.95;li.uniforms.uUpTint.value=.5;li.uniforms.uMacro.value=1;li.uniforms.uFarAlb.value.setRGB(.19,.17,.145);const He=Xs(Mi,qi,Pe.tex,js);He.uniforms.uBore.value=1;He.uniforms.uShaftC.value.set(Nt.cx,Nt.cz);He.uniforms.uShaftY.value.set(-340,-60);He.uniforms.uDirY.value.set(-300,-170);He.uniforms.uShaftK.value=1;He.uniforms.uTint.value.setRGB(.4,.41,.44);He.uniforms.uSatK.value=.12;He.uniforms.uLam.value=.12;He.uniforms.uBasalt.value=1;He.uniforms.uUpTint.value=.7;He.uniforms.uDirScale.value=.55;He.uniforms.uNrmStrength.value=.55;He.uniforms.uMacro.value=.5;He.uniforms.uFarAlb.value.setRGB(.12,.12,.13);He.uniforms.uFarD.value.set(30,120);He.uniforms.uSkyFill.value.setRGB(.42,.5,.6);He.uniforms.uRadio.value.setRGB(.05,.06,.07);He.uniforms.uBounce.value.setRGB(.12,.13,.15);const Yc=Xs(Mi,qi,Pe.tex,js);for(const n in He.uniforms){const t=He.uniforms[n].value;Yc.uniforms[n].value=t&&t.clone&&!t.isTexture?t.clone():t}Yc.uniforms.uDirY.value.set(-2e3,-1990);const Xc=Xs(Mi,qi,Pe.tex,js);for(const n in He.uniforms){const t=He.uniforms[n].value;Xc.uniforms[n].value=t&&t.clone&&!t.isTexture?t.clone():t}Xc.uniforms.uShadowGate.value.set(-175,.85);const kn=Xs(Mi,qi,Pe.tex,js);kn.uniforms.uBore.value=1;kn.uniforms.uShaftC.value.set(Nt.cx,Nt.cz);kn.uniforms.uShaftY.value.set(-340,-60);kn.uniforms.uDirY.value.set(-300,-170);kn.uniforms.uShaftK.value=.8;kn.uniforms.uTint.value.setRGB(.86,.71,.56);kn.uniforms.uSatK.value=.75;kn.uniforms.uLam.value=1;kn.uniforms.uMacro.value=1;kn.uniforms.uFarAlb.value.setRGB(.2,.16,.12);kn.uniforms.uFarD.value.set(35,140);kn.uniforms.uSkyFill.value.setRGB(.36,.42,.5);kn.uniforms.uRadio.value.setRGB(.09,.07,.05);kn.uniforms.uBounce.value.setRGB(.14,.12,.1);const YA=new xs({vertexColors:!0,side:Di,toneMapped:!0});YA.color.setScalar(4);const bn=Xs(Mi,qi,Pe.tex,js);bn.uniforms.uBore.value=1;bn.uniforms.uShaftC.value.set(Nt.cx,Nt.cz);bn.uniforms.uShaftY.value.set(-520,-300);bn.uniforms.uDirY.value.set(-520,-330);bn.uniforms.uShaftK.value=.55;bn.uniforms.uTint.value.setRGB(.3,.29,.29);bn.uniforms.uSatK.value=.2;bn.uniforms.uLam.value=.3;bn.uniforms.uBasalt.value=.85;bn.uniforms.uPolish.value=.75;bn.uniforms.uNrmStrength.value=.4;bn.uniforms.uSkyFill.value.setRGB(.3,.34,.4);bn.uniforms.uRadio.value.setRGB(.09,.06,.03);const vu=t_(Ne),XA=TA(11776168,.55,vu,Mi),xu=TA(8017460,.5,vu,Mi),JA=ZE(vu,Mi.orm),sy=new xo({color:1315086,roughness:.95}),ry=new xo({color:797226,roughness:.25,metalness:0,emissive:new St(.05,.55,.5),emissiveIntensity:1.1}),Eu=new xs({color:new St(1,.62,.3).multiplyScalar(3)}),bc=gu(new St(1,.55,.16),Ee.cy-Ee.r,Ee.cy+Ee.r),Bc=gu(new St(1,.6,.2),xe.y0-4,xe.y1+4);Bc.uniforms.uBase.value=.18;const Oh=gu(new St(1,.66,.3),-384,-300);bc.uniforms.uBase.value=.14;const _e=new Au(16777215,3);_e.castShadow=!0;_e.shadow.camera.layers.set(Hs);const Ns=_e.shadow.camera;Ns.up.set(0,0,1);Ns.near=1;Ns.far=520;_e.shadow.mapSize.set(Oe.sunMap,Oe.sunMap);_e.shadow.bias=-4e-4;_e.shadow.normalBias=.12;_e.shadow.autoUpdate=!1;yn.add(_e,_e.target);let ms=null;function oy(n){if(ms===n)return;ms=n;const t=Sc[n];_e.color.copy(t.color),_e.target.position.copy(t.target),_e.position.copy(t.target).addScaledVector(t.dir,-260),_e.target.updateMatrixWorld(),_e.updateMatrixWorld(),[Ns.left,Ns.right,Ns.top,Ns.bottom]=t.box,Ns.updateProjectionMatrix(),ay.visible=n==="deep",_e.shadow.needsUpdate=!0,Wn&&Wn.reset()}const ay=(()=>{const n=new fu(1,70,96,1),t=n.attributes.position;for(let i=0;i<t.count;i++){const s=t.getX(i),r=t.getY(i);if(Math.hypot(s,r)<2){const a=Math.atan2(r,s),c=37+3.5*Math.sin(a*3+1)+2*Math.sin(a*7);t.setXY(i,Math.cos(a)*c,Math.sin(a)*c)}}n.rotateX(-Math.PI/2),n.translate(Nt.cx+10,-60,Nt.cz-6);const e=new We(n,new xs({side:Di}));return e.castShadow=!0,e.layers.set(Hs),e.visible=!1,e.name="bore-mask",yn.add(e),e})(),Oi=new Jx(5922922,3812124,.6);yn.add(Oi);const Sn=new Au(10521714,.45);Sn.position.set(-30,12,-60);Sn.target.position.set(0,0,-60);const Dn=new Au(9075302,.14);Dn.position.set(30,10,-90);Dn.target.position.set(0,0,-90);yn.add(Sn,Sn.target,Dn,Dn.target);const os=[],cy=Sc.s3.dir.x/Sc.s3.dir.y;for(const n of Cr){const t=new To(12101260,3.6,36,1.3);t.position.set((n.y-Vt.ceil)*cy,n.y+2,n.z),os.push(t)}for(const n of[-50,-130]){const t=new To(11049098,3.4,40,1.3);t.position.set(-20,-32,n),os.push(t)}os.forEach(n=>yn.add(n));const Zl=os.map(n=>({pos:n.position.clone(),col:n.color.clone(),dist:n.distance})),zh=new To(16753994,0,3.2,2);yn.add(zh);const ly=[0,1].map(()=>{const n=new To(16751164,0,3.6,2);return yn.add(n),n}),hy=[0,1].map(()=>{const n=new To(16777215,0,10,2);return yn.add(n),n}),ae={upper:new Gi,s3:new Gi,bore:new Gi,deep:new Gi,fissure:new Gi,vault:new Gi};Object.entries(ae).forEach(([n,t])=>{t.name=n,yn.add(t)});const hn={upper:!1,s3:!1,deep:!1,vault:!1};function Vs(n,t,e,i=!0,s=ae.s3){const r=new We(n,t);return r.name=e,r.castShadow=i,r.receiveShadow=!0,i&&(r.layers.enable(Ti),r.layers.enable(Hs)),s.add(r),r}const Co=new eo({addMesh:Vs,rock:wc.material,bore:Br.material,debrisMat:n=>wc.debrisMaterial(n),alloy:XA,bronze:xu,aoBake:ca,records:Ks,group:ae.s3,boreGroup:ae.bore}),Tc=n=>n==="iron"?JA:n==="bronze"?xu:XA,_u=ty();yn.add(_u);function uy(){for(const r of Zn.rock)Vs(r.geo,li.material,r.key,!0,ae.upper);for(const r of Zn.metal){const o=Vs(r.geo,Tc(r.kind),r.key,!0,ae.upper);r.key==="u-rimI"&&(o.castShadow=!1)}const n=new _a(.075,.022,4,8);n.scale(1,1.6,1);const t=new vo(n,JA,Zn.chains.length);Zn.chains.forEach((r,o)=>t.setMatrixAt(o,r)),t.name="u-chains",t.castShadow=!0,t.layers.enable(Hs),t.computeBoundingSphere(),ae.upper.add(t);const e=new vo(X_(),sy,Zn.figure.length);Zn.figure.forEach((r,o)=>e.setMatrixAt(o,r)),e.name="figures",e.castShadow=!0,e.layers.enable(Hs),e.computeBoundingSphere(),ae.upper.add(e);const i=new We(new qs(.11,12,10),Eu);i.position.copy(Zn.lamp),ae.upper.add(i);const s=new We(new Fi(.16,.2,.42,6,1,!0),xu);s.position.copy(Zn.lamp),ae.upper.add(s),hn.upper=!0}const Kr=[];function fy(n){const t=_n==="high"?46:_n==="medium"?30:16;for(const e of Kr){if(!e)continue;const i=e.c.distanceTo(n)<t+14;e.hi.visible=i,e.lo.visible=!i}}function KA(){for(const e of Li.rock){const i=Vs(e.geo,e.basalt===!1?kn.material:e.key==="d-fissure"?Yc.material:e.key==="d-roof"?Xc.material:He.material,e.key,!0,e.key==="d-fissure"||e.key==="d-pit"?ae.fissure:ae.deep),s=/^d-cols(L?)-(\d+)$/.exec(e.key);if(s){const r=+s[2];Kr[r]=Kr[r]??{hi:i,lo:i,c:new R},s[1]?Kr[r].lo=i:(Kr[r].hi=i,e.geo.computeBoundingSphere(),Kr[r].c.copy(e.geo.boundingSphere.center))}}for(const e of Li.metal)Vs(e.geo,Tc(e.kind),e.key,!0,ae.deep);const n=new We(Li.crystal,ry);n.name="d-crystal",ae.deep.add(n);const t=new We(Li.glow,YA);t.name="d-galleries",ae.deep.add(t),Gh(Li.pitLamps,ae.fissure,2.4,"d-pitlamps"),hn.deep=!0}const yu=[];let fc=null;function jA(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  gl_PointSize = min(gl_PointSize, scale * 0.12);`)},n}let jr=[],no=null,Qs=null;function ZA(n,t){const e=1/Math.sqrt((Math.sin(n)/9)**2+(Math.cos(n)/4.5)**2),i=Math.sqrt(Math.max(0,54*54-(t+420)**2)),s=(o,a,c)=>{const l=Ht.clamp((c-o)/(a-o),0,1);return l*l*(3-2*l)},r=Ht.lerp(e,Math.max(e,i),s(-368,-381,t));return Ht.lerp(r,15,s(-342,-331,t))}const dy=40*Math.PI/180+Math.PI;function Gh(n,t,e,i){if(!fc){const o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d"),c=a.createRadialGradient(32,32,0,32,32,32);c.addColorStop(0,"rgba(255,214,160,1)"),c.addColorStop(.18,"rgba(255,170,90,0.55)"),c.addColorStop(1,"rgba(255,140,60,0)"),a.fillStyle=c,a.fillRect(0,0,64,64),fc=new oA(o)}if(!n.length)return;const s=new hu(new Se().setFromPoints(n),jA(new lu({size:e,map:fc,color:new St(1,.7,.42),transparent:!0,depthWrite:!1,blending:_r,sizeAttenuation:!0})));s.name=i,s.frustumCulled=!1,t.add(s);const r=new vo(new qs(.15,10,8),Eu,n.length);n.forEach((o,a)=>r.setMatrixAt(a,new Ot().setPosition(o))),r.name=i+"-bulbs",t.add(r)}function $A(){Gh(vi.indexLamps,ae.vault,1.8,"v-indexlamps");for(const s of vi.rock)Vs(s.geo,bn.material,s.key,!0,ae.vault);for(const s of vi.metal)Vs(s.geo,Tc(s.kind),s.key,!0,ae.vault);const n=new We(vi.seams,bc);n.name="v-seams",n.frustumCulled=!1,ae.vault.add(n);const t=new We(vi.core,Bc);t.name="v-core",ae.vault.add(t);{const s=[];for(let o=-384;o<=-300;o+=4)s.push(new R(Nt.cx+.9*Math.sin(o*.11)+.6,o,Nt.cz+.5*Math.cos(o*.07)));const r=new We(new vr(new Gs(s),60,.22,6,!1),Oh);r.name="v-thread",r.frustumCulled=!1,ae.vault.add(r)}{jr=[-377,-371,-365,-359,-353,-347,-341,-335,-327,-318,-309].map((c,l)=>{const h=dy+l*1.37,u=ZA(h,c)-(c<-365?4.5:1.7);return new R(Nt.cx+Math.sin(h)*u,c,Nt.cz+Math.cos(h)*u)});const r=new Se().setFromPoints(jr);r.setAttribute("color",new Yt(new Float32Array(jr.length*3),3)),Gh([],ae.vault,0,""),no=new hu(r,jA(new lu({size:4.4,map:fc,vertexColors:!0,transparent:!0,depthWrite:!1,blending:_r,sizeAttenuation:!0}))),no.name="v-funnellamps",no.frustumCulled=!1,ae.fissure.add(no),Qs=new vo(new qs(.18,10,8),new xs({color:16777215}),jr.length);const o=[];jr.forEach((c,l)=>{Qs.setMatrixAt(l,new Ot().setPosition(c)),Qs.setColorAt(l,new St(.05,.04,.03));const h=new R(c.x-Nt.cx,0,c.z-Nt.cz).normalize();o.push(Dt(c.clone().addScaledVector(h,1.5).add(new R(0,.3,0)),c.clone().add(new R(0,.2,0)),.07,.07))}),Qs.name="v-funnellamps-bulbs",ae.fissure.add(Qs);const a=new We(pi(o),Tc("iron"));a.name="v-funnelbrackets",ae.fissure.add(a)}const e=new qs(.13,10,8),i=new vo(e,Eu,vi.lanterns.length);vi.lanterns.forEach((s,r)=>i.setMatrixAt(r,new Ot().setPosition(s))),i.name="v-lanterns",ae.vault.add(i);for(const s of vi.plates){const r=Vs(s.geo,bn.material,`v-plate-${s.rec.id}`,!0,ae.vault);r.position.copy(s.pos),r.rotation.y=s.ang,r.updateMatrix(),yu.push({mesh:r,base:r.quaternion.clone(),ang:s.ang,rec:s.rec,open:0})}hn.vault=!0}let Ed=!1;async function tp(){if(Ed)return;Ed=!0;const n=performance.now();for await(const t of Co.build())_y(`S3 · ${t}`),await uc();await Co.addDebris(await iy),Ic.s3=Math.round(performance.now()-n),hn.s3=!0}const Jc=l_(Wc.high.dust);yn.add(Jc.points);let xi,Wn,Hh,Rc;function Ay(){const n=innerWidth,t=innerHeight,e=new ai(n,t,{type:fn,samples:Oe.msaa,depthTexture:new Mc(n,t)});xi=new rE(Ne,e),xi.renderTarget2.depthTexture=new Mc(n,t),xi.addPass(new oE(yn,ze)),Wn=new a_(ze,Mi.noise),xi.addPass(Wn),Hh=new Eo(new dt(n,t),.3,.55,1.05),xi.addPass(Hh),xi.addPass(new lE),Rc=new uA(c_),xi.addPass(Rc)}let Un=Math.min(devicePixelRatio,Oe.dprMax);function Dc(){const n=innerWidth,t=innerHeight;ze.aspect=n/t,ze.updateProjectionMatrix(),Ne.setPixelRatio(Un),Ne.setSize(n,t,!1),Ne.domElement.style.width=`${n}px`,Ne.domElement.style.height=`${t}px`,xi.setPixelRatio(Un),xi.setSize(n,t),Wn.setSize(Math.round(n*Un),Math.round(t*Un)),Jc.material.uniforms.uPx.value=Un*t/900}function Mu(n){var t,e;_n=n,Oe=Wc[n],Wn==null||Wn.reset();try{localStorage.setItem("strata-q",n)}catch{}Un=Math.min(devicePixelRatio,Oe.dprMax);for(const i of[xi.renderTarget1,xi.renderTarget2])i.samples!==Oe.msaa&&(i.samples=Oe.msaa,i.dispose());Hh.enabled=Oe.bloom,Rc.uniforms.uGrain.value=Oe.grain,Wn.march.uniforms.uSteps.value=Oe.steps,Wn.comp.uniforms.uSSR.value=Oe.ssr?1:0,Te.light.shadow.mapSize.x!==Oe.seekerMap&&(Te.light.shadow.mapSize.set(Oe.seekerMap,Oe.seekerMap),(t=Te.light.shadow.map)==null||t.dispose(),Te.light.shadow.map=null),_e.shadow.mapSize.x!==Oe.sunMap&&(_e.shadow.mapSize.set(Oe.sunMap,Oe.sunMap),(e=_e.shadow.map)==null||e.dispose(),_e.shadow.map=null),_e.shadow.needsUpdate=!0;for(const i of["bolts","plates","pins"]){const s=yn.getObjectByName(i);s&&(s.visible=_n!=="low")}Jc.points.geometry.setDrawRange(0,Oe.dust),Dc(),document.querySelectorAll("[data-q]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.q===n)))}const _i=new dE(mu),gs=new pE(ze,_i);gs.capture=wn;const py=document.getElementById("spacer"),Ge=new mE(py,Math.round(60*_i.stretch));Ge.maxRate=.035;Ge.jumpRate=.08;Ge.maxAccel=.12;let Je=0;const Kc=n=>_i.sOfU(n);Ge.capture=wn;const $e=new gE(document.body);$e.capture=wn;$e.raw.x=.18;$e.raw.y=-.05;const ce=new vE,Te=new i_(yn,ze,Ro);for(let n=0;n<64;n++)for(const t of[-.78,.78]){const e=n/64*Math.PI*2,i=(n+1)/64*Math.PI*2,s=Ee.ringR+t,r=Ee.ringY+1.06,o=Nt.cx+Math.sin(e)*s,a=Nt.cz+Math.cos(e)*s,c=Nt.cx+Math.sin(i)*s,l=Nt.cz+Math.cos(i)*s;Te.nearOnly.push({min:L(Math.min(o,c)-.06,r-1.15,Math.min(a,l)-.06),max:L(Math.max(o,c)+.06,r+.06,Math.max(a,l)+.06),name:"ringRail"})}Te.capture=wn;Te.light.castShadow=!0;Te.light.shadow.camera.layers.set(Ti);const Pc=()=>innerHeight>innerWidth*1.05,Ls=document.getElementById("panel"),Cu=document.getElementById("wake"),fs=new Set,ep=n=>{if(n&&ce.current){Ls.querySelector(".t").textContent=ce.current.title,Ls.querySelector(".m").textContent=ce.current.meta,Ls.querySelector(".b").textContent=ce.current.kind==="codex"?Vh():ce.current.body;const t=ce.current.kind==="codex"||vs!==null&&vs.stratum==="S5";Cu.hidden=!t,t&&ce.current.kind!=="codex"&&(Ls.querySelector(".b").textContent=ce.current.body+" "+Vh())}Ls.classList.toggle("on",n),Ls.setAttribute("aria-hidden",String(!n)),n&&document.getElementById("close").focus({preventScroll:!0})};let vs=null;ce.onEnterFocus=n=>{Ge.lock(),gs.focus.pos.set(...n.pos),gs.focus.target.set(...n.target),gs.focus.fov=n.fov,vs=n.kind==="record"?Ui[Number(n.id.slice(4))]:null,Pe.selected=vs?vs.id:-1};ce.onFocused=()=>ep(!0);const $l=ce.onEnterFocus;ce.onEnterFocus=n=>{$l==null||$l(n),Ye.focus(!0)};ce.onExitStart=()=>{ep(!1),Pe.selected=-1,Ye.focus(!1)};ce.onExited=()=>{Ge.unlock(),vs=null};Ge.onLockedIntent=n=>{n>260&&ce.exit()};addEventListener("keydown",n=>{var t,e;n.key==="Escape"?ce.exit():n.key==="Enter"&&!((e=(t=n.target).closest)!=null&&e.call(t,"button, a, input"))&&!ce.focusing&&jc($e.smooth.x,$e.smooth.y)});document.getElementById("close").addEventListener("click",()=>ce.exit());document.addEventListener("visibilitychange",()=>{document.hidden&&ce.snap()});const my={S2:"The Iron Stratum",S4:"The Deep Stratum",S5:"The Index"};function np(n){if(n.id<Ks.length)return Pe.focusFor(n,Pc());const t=n,e=Math.max(n.w/1.7,n.h/1.1,1),i=(Pc()?2.3:2.1)+.45*(e-1),s=n.center.clone().addScaledVector(n.normal,i+(t.stratum==="S5"?.6:0)),r=o=>o-Math.floor(o);return{id:`rec-${n.id}`,kind:"record",title:t.label,meta:`${my[t.stratum]??t.stratum} · ${n.w.toFixed(1)} × ${n.h.toFixed(1)} m${t.stratum==="S5"?" · a plate of the Spine":` · cut ${n.depth.toFixed(2)} m deep`}`,body:t.stratum==="S5"?`One of ${xe.plates} stone plates of the Spine. Its face carries the same kind of engraving as the records above (${Math.round(7+r(n.seed*29.3)*9)} grooves per metre), ${r(n.seed*51.1)>=.3?"with partial rings, ":""}as if every stratum had been copied here, small.`:PA(n),pos:[s.x,s.y,s.z],target:[n.center.x,n.center.y,n.center.z],fov:Math.min(52,40+6*(e-1))}}function gy(){const n=Math.atan2(ze.position.x-Nt.cx,ze.position.z-Nt.cz),t=L(Nt.cx+Math.sin(n)*15,Ee.ringY+6,Nt.cz+Math.cos(n)*15);return{id:"codex",kind:"codex",title:"The Codex",meta:"The OPEN SPINE · the Index of every stratum",body:"",pos:[t.x,t.y,t.z],target:[Nt.cx,Ee.ringY+2,Nt.cz],fov:50}}function Vh(){const n={S2:0,S3:0,S4:0,S5:0};return fs.forEach(t=>{const e=t<Ks.length?"S3":Ui[t].stratum;n[e]=(n[e]??0)+1}),`Records you have woken with the light: ${fs.size} — Iron ${n.S2}, Carved ${n.S3}, Deep ${n.S4}, Index ${n.S5}. The Spine holds a plate for each stratum; its core is waiting for light.`}let ur=0;Cu.addEventListener("click",()=>{ur=1,Ye.wake(),Ls.querySelector(".b").textContent=Vh()+" The core answers."});const Bi=new lA;function Su(n,t){var r;Bi.setFromCamera(new dt(n,t),ze);const e=Jo(Ro,Bi.ray.origin,Bi.ray.direction,200),i=Pe.pick(Bi.ray,14,e.t,((r=e.box)==null?void 0:r.name)??"");if(i)return{rec:i,codex:!1};const s=w_(qc.filter(o=>o.facade),Bi.ray,26);if(s)return{rec:s,codex:!1};if(e.box===WA&&hn.vault){let o=null,a=60;for(const f of yu){const d=L(Math.sin(f.ang),0,Math.cos(f.ang)).applyQuaternion(new qn().setFromAxisAngle(L(0,1,0),f.mesh.rotation.y-f.ang)),A=Bi.ray.direction.dot(d);if(A>-.001)continue;const g=f.mesh.position.clone().sub(Bi.ray.origin).dot(d)/A;if(g<0||g>a)continue;const m=Bi.ray.origin.clone().addScaledVector(Bi.ray.direction,g).sub(f.mesh.position);Math.abs(m.y)<f.rec.h/2&&Math.hypot(m.x,m.z)<f.rec.w/2&&(o=f,a=g)}const c=Bi.ray.origin,l=Bi.ray.direction,h=-((c.x-Nt.cx)*l.x+(c.z-Nt.cz)*l.z)/Math.max(1e-6,l.x*l.x+l.z*l.z),u=c.clone().addScaledVector(l,h);return Math.hypot(u.x-Nt.cx,u.z-Nt.cz)<2.4&&h<a&&u.y>xe.y0-4&&u.y<xe.y1+4?{rec:null,codex:!0}:o?{rec:o.rec,codex:!1}:{rec:null,codex:!0}}return{rec:null,codex:!1}}let ga=0;function jc(n,t){const e=Su(n,t);return e.rec&&e.rec.kind===0?ce.request(np(e.rec),ga):e.codex?ce.request(gy(),ga):"none"}let Ko=null;addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&!n.target.closest("#ui")&&(Ko={x:n.clientX,y:n.clientY})});addEventListener("pointerup",n=>{if(n.pointerType!=="mouse"||!Ko)return;const t=Math.hypot(n.clientX-Ko.x,n.clientY-Ko.y);Ko=null,t<6&&jc(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1)});$e.onTap=(n,t)=>jc(n/innerWidth*2-1,-(t/innerHeight)*2+1);document.querySelectorAll("[data-q]").forEach(n=>n.addEventListener("click",()=>Mu(n.dataset.q)));const Wh=document.getElementById("explore");Wh.hidden=!Vc;Wh.addEventListener("click",()=>{$e.setExplore(!$e.exploreMode),Wh.setAttribute("aria-pressed",String($e.exploreMode))});const rc=document.getElementById("chapter"),vy=document.getElementById("rail-fill"),qh=document.getElementById("stats"),Lc=document.getElementById("status"),So=document.getElementById("intro"),xy=document.getElementById("end"),Ey=document.getElementById("end-count");qh.hidden=!Es.has("stats");const _y=n=>{Lc.textContent=n};function ip(n){if(Ca||wn){Ge.scrollToProgress(n),Ge.raw=n,Ge.p=n,Ge.v=0;return}Ge.jumpTo(n)}const sp=[{label:"I · The Rim",p:0},{label:"II · The Iron Stratum",p:.12},{label:"III · The Carved Stratum",p:Vn.s3[0]+.001},{label:"IV · The Deep Stratum",p:.664},{label:"V · The Index",p:.826},{label:"VI · Light carries time",p:.955}],rp=document.getElementById("nav");sp.forEach((n,t)=>{const e=document.createElement("button");e.type="button",e.className="n",e.dataset.i=String(t),e.innerHTML=`<i></i><span>${n.label}</span>`,e.setAttribute("aria-label",`Go to ${n.label}`),e.addEventListener("click",()=>{ce.focusing&&ce.exit(),ip(Kc(n.p))}),rp.appendChild(e)});document.getElementById("begin").addEventListener("click",()=>{So.classList.add("gone"),wn||Ye.setMuted(!1),Ge.scrollToProgress(Kc(.012),!Ca)});document.getElementById("again").addEventListener("click",()=>{ce.focusing&&ce.exit(),ip(0)});document.getElementById("begin-quiet").addEventListener("click",()=>{So.classList.add("gone"),Ye.setMuted(!0),Ge.scrollToProgress(Kc(.012),!Ca)});const Ye=new AE,op=document.getElementById("snd"),Yh=document.getElementById("vol");Yh.value=String(Ye.volume);Ye.onState=n=>op.setAttribute("aria-pressed",String(n));op.addEventListener("click",()=>Ye.setMuted(Ye.ctx?!Ye.muted:!1));Yh.addEventListener("input",()=>{Ye.setVolume(+Yh.value),!Ye.ctx&&!Ye.muted&&Ye.start()});addEventListener("keydown",n=>{(n.key==="m"||n.key==="M")&&!n.metaKey&&!n.ctrlKey&&!(n.target instanceof HTMLInputElement)&&Ye.setMuted(Ye.ctx?!Ye.muted:!1)});let _d="";const ln=$_(),Ds=new R,yd=new R,Md=new R;let Hi=0,Xh=0,dc=0,on=0,Ac=0;function ap(n){const t=Math.hypot(n.x-Nt.cx,n.z-Nt.cz);ae.upper.visible=n.z>28,ae.s3.visible=n.z<62&&n.z>-204&&n.y>-60&&n.y<40,ae.bore.visible=t<58&&n.y>-200&&n.y<150||n.z<-100&&n.z>-204&&n.y>-60,ae.deep.visible=t<75&&n.y<10&&n.y>-390,ae.vault.visible=n.y<-300,ae.fissure.visible=t<75&&n.y<-150,_u.visible=ae.upper.visible}let cp=0;function yy(n){let t=-1,e=-1,i=.06,s=.06;for(let r=0;r<Ui.length;r++){const o=Pe.level[r];o<=s||Ui[r].center.distanceToSquared(n)>196||(o>i?(e=t,s=i,t=r,i=o):(e=r,s=o))}cp=t>=0?i:0,[t,e].forEach((r,o)=>{const a=ly[o];if(r<0||o===1&&_n==="low"){a.intensity=0;return}const c=Ui[r];a.position.copy(c.center).addScaledVector(c.normal,.45),a.intensity=.55*Pe.level[r]*Math.min(1,c.w*c.h/1.5),a.distance=2.6+Math.sqrt(c.w*c.h)})}const Cd=new R;function lp(n,t){oy(j_(n));const e=Sc[ms],i=VA(n);if(_e.intensity=e.intensity*i,Z_(n,ln),Oi.color.copy(ln.hemiSky),Oi.groundColor.copy(ln.hemiGround),Oi.intensity=ln.hemi*(Oe.bounce?1:1.3),Sn.intensity=.45*ln.fill,Dn.intensity=.14*ln.fill,n>.81){const a=Ht.smoothstep(n,.81,.835),c=Math.max(on,ur*.5);Sn.color.setRGB(1,.6,.3),Sn.position.set(Nt.cx+12,Ee.cy-60,Nt.cz+20),Sn.target.position.set(Nt.cx,Ee.cy,Nt.cz),Dn.color.setRGB(.55,.65,.85),Dn.position.set(Nt.cx-10,Ee.cy+60,Nt.cz-14),Dn.target.position.set(Nt.cx,Ee.cy,Nt.cz),Sn.intensity=a*(.85+.6*c),Dn.intensity=a*.42*(1-.5*c),Sn.updateMatrixWorld(),Sn.target.updateMatrixWorld(),Dn.updateMatrixWorld(),Dn.target.updateMatrixWorld()}else Sn.position.y<-100&&(Sn.color.set(10521714),Sn.position.set(-30,12,-60),Sn.target.position.set(0,0,-60),Dn.color.set(9075302),Dn.position.set(30,10,-90),Dn.target.position.set(0,0,-90),Sn.updateMatrixWorld(),Sn.target.updateMatrixWorld(),Dn.updateMatrixWorld(),Dn.target.updateMatrixWorld());if(os.forEach((a,c)=>{a.position.copy(Zl[c].pos),a.color.copy(Zl[c].col),a.distance=Zl[c].dist,a.visible=Oe.bounce&&ln.bounce>.01,a.intensity=(a.position.y<-20?3.4:3.6)*ln.bounce}),ms==="deep"&&n>.655){const a=Ht.smoothstep(n,.655,.675);[[9,-217,3],[-8,-219,-5]].forEach(([l,h,u],f)=>{const d=os[f];d.visible=!0,d.position.set(Nt.cx+l,h,Nt.cz+u),d.color.setRGB(.5,.6,.78),d.distance=30,d.intensity=9*a});const c=Nh.map(l=>[l,l.distanceToSquared(ze.position)]).sort((l,h)=>l[1]-h[1]);for(let l=0;l<2&&l<c.length;l++){const h=os[2+l];h.visible=!0,h.position.copy(c[l][0]),h.color.setRGB(1,.56,.24),h.distance=16,h.intensity=7*a*Ht.smoothstep(Math.sqrt(c[l][1]),40,12)}}Ne.toneMappingExposure=ln.exposure,Ac&&(Oi.intensity=Ac,Oi.color.setRGB(1,1,1),Oi.groundColor.setRGB(.5,.5,.5)),_u.material.uniforms.uK.value=ln.sky;const s=Wn.march.uniforms;s.uFogCol.value.copy(ln.fogCol),s.uDensity.value=ln.density,s.uFogY0.value=ln.fogY0,s.uFogH.value=ln.fogH,s.uSkyAmb.value=ln.skyAmb,s.uMaxDist.value=ln.maxDist,s.uBore.value.copy(ln.bore),s.uBoreCol.value.copy(ln.boreCol),s.uBoreY.value.copy(ln.boreY),s.uSunBox.value.copy(e.sunBox),e.sunCyl?s.uSunCyl.value.copy(e.sunCyl):s.uSunCyl.value.set(0,0,0),Ac&&(s.uDensity.value=0,s.uBoreCol.value.setRGB(0,0,0)),s.uSunDir.value.copy(e.dir),s.uSunCol.value.copy(_e.color).multiplyScalar(e.shaft*i);const[r,o]=hy;if(on=Ht.clamp((n-Vn.s6[0])/(Vn.s6[1]-Vn.s6[0]),0,1),n<.2)r.position.copy(Zn.lamp),r.color.setRGB(1,.6,.28),r.intensity=14*(1-Ht.smoothstep(n,.12,.2)),r.distance=22,o.intensity=0;else if(n>.62&&n<.82){const a=Li.crystalSpots,c=Li.facades[0];n>.742?(r.position.copy(c.origin).addScaledVector(c.ax,c.w*.5).addScaledVector(c.n,2.4).add(new R(0,2.6,0)),r.color.setRGB(1,.62,.3),r.intensity=6*Ht.smoothstep(n,.742,.756),r.distance=13):(r.position.copy(a[1]),r.color.setRGB(.15,.85,.75),r.intensity=5,r.distance=16),o.position.copy(a[2]),o.color.setRGB(.15,.85,.75),o.intensity=5,o.distance=22}else if(n>=.8){const a=Math.max(on,ur*.5);Bc.uniforms.uProg.value=Math.min(1,on*1.2+ur*.35),bc.uniforms.uProg.value=Ht.clamp((on-.25)/.65,0,1),Oh.uniforms.uProg.value=Ht.clamp((on-.6)/.38,0,1),Oh.uniforms.uTime.value=Hi;const c=Ht.lerp(xe.y0,-330,Ht.smoothstep(on,.05,.98));if(r.position.set(Nt.cx+3.2,(xe.y0+xe.y1)/2,Nt.cz+3.2),r.color.setRGB(1,.58,.22),r.intensity=22+95*a,r.distance=55+45*a,Cd.set(Nt.cx+2,c,Nt.cz+2),on>.02)o.position.copy(Cd),o.color.setRGB(1,.62,.28),o.intensity=34*Math.sin(Math.PI*Math.min(1,on*1.05))+26*Ht.smoothstep(on,.6,1),o.distance=40+25*Ht.smoothstep(on,.6,1);else{let l=vi.lanterns[0],h=1/0;for(const u of vi.lanterns){const f=u.distanceToSquared(ze.position);f<h&&(h=f,l=u)}o.position.copy(l),o.color.setRGB(1,.64,.32),o.intensity=26,o.distance=48}}else r.intensity=0,o.intensity=0;if(n>=.74&&no&&Qs){const a=Ht.lerp(-392,-296,Ht.smoothstep(on,.5,1)),c=no.geometry.getAttribute("color"),l=new St;jr.forEach((u,f)=>{const d=Math.max(.3,Ht.clamp((a-u.y)/5,0,1));c.setXYZ(f,d*1,d*.7,d*.42),Qs.setColorAt(f,l.setRGB(.05+2.9*d,.04+1.8*d,.03+.85*d))}),c.needsUpdate=!0,Qs.instanceColor.needsUpdate=!0;const h=Ht.smoothstep(on,.5,.62);if(h>0){const u=Math.atan2(ze.position.x-Nt.cx,ze.position.z-Nt.cz),f=os[0];f.visible=!0,f.position.set(Nt.cx,Math.max(-374,Math.min(-366,a)),Nt.cz),f.color.setRGB(1,.6,.3),f.distance=48,f.intensity=240*h;const d=os[1],A=u+Math.PI,g=Math.min(-312,a-4),m=ZA(A,g)-2.5;d.visible=!0,d.position.set(Nt.cx+Math.sin(A)*m,g,Nt.cz+Math.cos(A)*m),d.color.setRGB(1,.62,.32),d.distance=26,d.intensity=90*h}}if(ur=Math.max(0,ur-t/6),Ye.ctx&&Ye.update(t,n,ga,ms,Pe.selected>=0?Pe.level[Pe.selected]:cp,fs.size,Math.max(on,ur*.5),on),Bc.uniforms.uTime.value=Hi,bc.uniforms.uTime.value=Hi,hn.vault)for(const a of yu){const c=(a.mesh.position.y-xe.y0)/(xe.y1-xe.y0),l=Ht.clamp((on*1.25-c)*6,0,1)*.95;l>0&&Pe.raise(a.rec.id,l);const h=Pe.level[a.rec.id];a.open+=(h-a.open)*(wn?1:Math.min(1,t*3));let f=Math.atan2(ze.position.x-a.mesh.position.x,ze.position.z-a.mesh.position.z)-a.ang;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;a.mesh.rotation.y=a.ang+Ht.clamp(f,-.6,.6)*a.open*.55}if(on>0){const a=Ht.smoothstep(on,0,.9);Oi.intensity+=.6*a,Oi.color.lerp(new St(1,.72,.42),.6*a),Oi.groundColor.lerp(new St(.5,.3,.14),.6*a),Ne.toneMappingExposure+=.15*a}xy.classList.toggle("on",on>.82),Ey.textContent=fs.size?`You woke ${fs.size} record${fs.size===1?"":"s"} on the way down.`:"The records sleep until light reaches them."}function Iu(n){Hi+=n,dc++,Ge.update(n),Je=_i.uOfS(Ge.p),ga=Math.abs(Je-Xh)/Math.max(n,.001),Xh=Je,$e.update(n,Hi),ce.tick(n,ga,!1,!1),gs.focusWeight=ce.weight,gs.pointerWeight=$e.hasMouse&&!Ca?ce.focusing?.25:1:0,gs.update(n,Je,Pc(),$e.smooth),ze.updateMatrixWorld(),Ds.copy(ze.position),ap(Ds),!hn.s3&&Je>.16&&tp(),!hn.deep&&Je>.45&&KA(),!hn.vault&&Je>.62&&$A();const t=Je>.29&&!hn.s3||Je>.62&&!hn.deep||Je>.8&&!hn.vault;Lc.classList.toggle("on",t),Te.update(n,$e.smooth,ce.focusing);{const c=Te.light.shadow,l=Te.dir.angleTo(yd)>.004||Ds.distanceToSquared(Md)>1e-4;c.autoUpdate=_n==="high",c.autoUpdate||(c.needsUpdate=l||dc%2===0||!c.map),yd.copy(Te.dir),Md.copy(Ds)}Pe.update(n,Te,wn&&n===0);for(let c=0;c<Ui.length;c++)Pe.level[c]>.35&&fs.add(c);lp((ce.focusing,Je),n),vs&&zh.position.copy(vs.center).addScaledVector(vs.normal,.35),zh.intensity=.6*Pe.selT,yy(Ds),hn.deep&&ae.deep.visible&&fy(Ds),hn.s3&&(Co.update(Ds,Oe.lod0R,_n==="high",ae.s3.visible),Co.pump(wn?1e9:Oe.buildMs));for(const c of[wc,li,He,kn,Yc,Xc,bn,Br])c.uniforms.uTime.value=Hi;const e=new St().copy(Te.light.color).multiplyScalar(Te.effIntensity*.0024),i=Wn.march.uniforms;i.uTime.value=Hi,i.uSpotPos.value.copy(Te.light.position),i.uSpotDir.value.copy(Te.dir),i.uSpotAngle.value=Te.light.angle,i.uSpotCol.value.copy(e),_e.shadow.map&&(i.tShadow.value=_e.shadow.map.texture,i.uShadowMat.value.copy(_e.shadow.matrix),i.uShadowOn.value=1);const s=Jc.material.uniforms;s.uCam.value.copy(Ds),s.uTime.value=Hi,s.uSpotPos.value.copy(Te.light.position),s.uSpotDir.value.copy(Te.dir),s.uSpotAngle.value=Te.light.angle,s.uSpotCol.value.copy(Te.light.color).multiplyScalar(Te.effIntensity*.012),_e.shadow.map&&(s.tShadow.value=_e.shadow.map.texture,s.uShadowMat.value.copy(_e.shadow.matrix),s.uShadowOn.value=1,s.uSunCol.value.copy(_e.color).multiplyScalar((ms==="deep"||ms==="vault"?.16:.5)*VA(Je))),Rc.uniforms.uTime.value=Hi,vy.style.transform=`scaleY(${Je.toFixed(4)})`;let r=fd[0].label,o=r;for(const c of fd)if(Je>=c.p-.004){const l=/^[IVX]+ ·/.test(c.label);l&&(o=c.label),r=l||Je<c.p+.014?c.label:o}r!==_d&&(_d=r,rc.classList.remove("on"),rc.offsetWidth,rc.textContent=r,rc.classList.add("on"));let a=0;if(sp.forEach((c,l)=>{Je>=c.p-.002&&(a=l)}),rp.querySelectorAll(".n").forEach((c,l)=>c.classList.toggle("cur",l===a)),So.classList.toggle("gone",Je>.006||So.classList.contains("gone")&&Je>0),$e.hasMouse&&dc%3===0&&!ce.focusing){const c=Su($e.raw.x,$e.raw.y);document.body.style.cursor=c.rec||c.codex?"pointer":""}}function va(){Ne.info.reset(),xi.render()}let jo=16,oc=0;function pc(n){const t=Math.min(.1,(n-pc.last||16)/1e3);pc.last=n,jo+=(t*1e3-jo)*.05,oc-=t;const e=_n==="high"?1e3/55:_n==="medium"?1e3/50:1e3/32;oc<=0&&Hi>3&&(jo>e*1.2&&Un>.75?(Un=Math.max(.75,Un-.15),Dc(),oc=2):jo<e*.7&&Un<Math.min(devicePixelRatio,Oe.dprMax)-.01&&(Un=Math.min(Math.min(devicePixelRatio,Oe.dprMax),Un+.15),Dc(),oc=3)),Iu(t),va(),!qh.hidden&&dc%15===0&&(qh.textContent=My()),requestAnimationFrame(pc)}function My(){const n=Ne.info;return`${_n} · dpr ${Un.toFixed(2)} · ${jo.toFixed(1)} ms · calls ${n.render.calls} · tris ${(n.render.triangles/1e3).toFixed(0)}k · key ${ms} · glow ${Pe.activeCount} · woken ${fs.size}`}function Cy(n=5e-4){const t=Math.round(60*_i.stretch),e={samples:0,pages:t,stretch:+_i.stretch.toFixed(3),maxTurnPer1:0,maxTurnAt:0,maxTurnPer1Portrait:0,maxTurnAtPortrait:0,maxTurnPerScreen:0,maxSpeedPer1:0,maxSpeedAt:0,minClearS3:1/0,minClearS3At:0,peaks:[],totalTurnDeg:0},i={pos:new R,target:new R,fov:50};for(const s of[!1,!0]){const r=new R,o=new R;let a=!1;for(let c=0;c<=1.00001;c+=n){const l=_i.uOfS(Math.min(1,c));_i.sample(l,s,i);const h=i.target.clone().sub(i.pos).normalize();if(a){const u=Ht.radToDeg(h.angleTo(o)),f=u*(.01/n);if(s)f>e.maxTurnPer1Portrait&&(e.maxTurnPer1Portrait=f,e.maxTurnAtPortrait=+l.toFixed(4));else{if(e.totalTurnDeg+=u,f>e.maxTurnPer1&&(e.maxTurnPer1=f,e.maxTurnAt=+l.toFixed(4)),f>30){const A=e.peaks[e.peaks.length-1];A&&l-A[0]<.004?f>A[1]&&(A[0]=+l.toFixed(4),A[1]=Math.round(f)):e.peaks.push([+l.toFixed(4),Math.round(f)])}const d=i.pos.distanceTo(r)*(.01/n);d>e.maxSpeedPer1&&(e.maxSpeedPer1=d,e.maxSpeedAt=+l.toFixed(4))}}if(!s&&l>Vn.s3[0]&&l<Vn.s3[1]){const u=SE(Ro,i.pos);u.d<e.minClearS3&&(e.minClearS3=u.d,e.minClearS3At=+l.toFixed(4))}r.copy(i.pos),o.copy(h),a=!0,s||e.samples++}}return e.maxTurnPerScreen=e.maxTurnPer1*100/t,e}function Sy(){const n=Ln.drawingBufferWidth,t=Ln.drawingBufferHeight,e=new Uint8Array(4*64*64);let i=0,s=0;for(const[r,o]of[[.25,.25],[.5,.5],[.75,.6]]){Ln.readPixels(Math.floor(n*r)-32,Math.floor(t*o)-32,64,64,Ln.RGBA,Ln.UNSIGNED_BYTE,e);for(let a=0;a<e.length;a+=4)i+=e[a]*.2126+e[a+1]*.7152+e[a+2]*.0722,s++}return i/s}const Iy=new Uint8Array(4);async function Uc(){hn.s3||await tp(),hn.deep||KA(),hn.vault||$A()}const Zc={ready:!1,records:Ui,colliders:Ro,timings:Ic,keys:mu,setProgress(n){const t=Kc(n);Ge.scrollToProgress(t),Ge.p=t,Ge.raw=t,Je=n,Xh=n},step(n=1,t=1/60){for(let e=0;e<n;e++)Iu(t),va();return Ln.readPixels(0,0,1,1,Ln.RGBA,Ln.UNSIGNED_BYTE,Iy),Zc.state()},aim(n,t){$e.raw.x=n,$e.raw.y=t,$e.smooth.x=n,$e.smooth.y=t,$e.lastInput=performance.now()},select:jc,exit:()=>ce.exit(),wake:()=>Cu.click(),selectRecord(n){return ce.request(np(Ui[n]),0)},state:()=>{var n;return{fsm:ce.state,weight:+ce.weight.toFixed(3),p:+Je.toFixed(4),selected:Pe.selected,selT:Pe.selT,glowing:Pe.activeCount,woken:fs.size,profile:_n,dpr:Un,key:ms,ending:+on.toFixed(3),locked:Ge.locked,scrollY,built:{...hn},visible:Object.fromEntries(Object.entries(ae).map(([t,e])=>[t,e.visible])),focusKind:((n=ce.current)==null?void 0:n.kind)??null,panel:Ls.querySelector(".t").textContent}},level:n=>Pe.level[n],audio:()=>({ctx:Ye.ctx?Ye.ctx.state:null,muted:Ye.muted,volume:Ye.volume}),camera:()=>({pos:ze.position.toArray().map(n=>+n.toFixed(3)),dir:ze.getWorldDirection(new R).toArray().map(n=>+n.toFixed(3)),fov:+ze.fov.toFixed(2)}),seeker:()=>({hit:Te.hit.toArray().map(n=>+n.toFixed(2)),hitName:Te.hitName,intensity:+Te.effIntensity.toFixed(1)}),scene3:()=>yn,cam3:()=>ze,pathReport:Cy,meanLuma:Sy,buildAll:Uc,uOfS:n=>_i.uOfS(n),sOfU:n=>_i.sOfU(n),passReport(n=!1){const t=Ne.shadowMap,e=Ne.info,i=t.render;let s=0,r=0;t.render=function(...a){const c=e.render.calls,l=e.render.triangles;i.apply(this,a),s+=e.render.calls-c,r+=e.render.triangles-l},e.autoReset=!1,e.reset(),n&&(_e.shadow.needsUpdate=!0),va();const o={totalCalls:e.render.calls,totalTris:e.render.triangles,shadowCalls:s,shadowTris:r,mainCalls:e.render.calls-s,mainTris:e.render.triangles-r,sunIncluded:n};return e.autoReset=!0,t.render=i,o},pose(n,t,e=50){gs.override=n?{pos:new R(...n),target:new R(...t),fov:e}:null,Wn.reset()},quality:n=>Mu(n),setSeeker:n=>{Te.enabled=n},debug:n=>{const t={rock:wc,upper:li,deep:He,vault:bn,bore:Br};if(n.rk){const e=t[n.mat??"rock"];for(const i in n.rk){const s=n.rk[i],r=e.uniforms[i];Array.isArray(s)?r.value.fromArray(s):r.value=s}}if(n.flat!==void 0&&(Ac=n.flat),n.sun!==void 0&&(_e.intensity=n.sun),n.u)for(const e in n.u)Wn.march.uniforms[e].value=n.u[e];if(n.cu)for(const e in n.cu)Wn.comp.uniforms[e].value=n.cu[e]},project(n){const t=Ui[n].center.clone().project(ze);return{x:t.x,y:t.y,z:t.z}},recordAt:(n,t)=>{var e;return((e=Su(n,t).rec)==null?void 0:e.id)??-1},extraIds:()=>({wallI:Zn.records.map(n=>n.id),recIII:Li.records.map(n=>n.id),plates:vi.records.map(n=>n.id)}),stats:()=>{const n=Ne.info;let t=0;return yn.traverse(e=>{const i=e;i.isMesh&&i.geometry.index&&(t+=i.geometry.index.count/3*(e.count??1))}),{calls:n.render.calls,trianglesDrawn:n.render.triangles,geometries:n.memory.geometries,textures:n.memory.textures,sceneTrisAllLods:t,programs:(n.programs??[]).length,timings:Ic,aoBake:{on:ca.stats.on,applied:ca.stats.applied,missing:ca.stats.missing.length},rockSet:qi.kind,debris:Co.debrisInfo,records:Ui.length,extraRecords:qc.length,afterglow:DA,profile:_n,dpr:Un,buffer:[Ln.drawingBufferWidth,Ln.drawingBufferHeight],lod0Released:Co.released,built:hn}}};window.__strata=Zc;(async()=>{hr(.05,"stone textures…"),await uc(),await ca.ready,hr(.25,"the rim and the iron stratum…"),await uc(),qA("upper",uy),Ay(),Mu(_n),addEventListener("resize",()=>{wn||(Dc(),va())}),await qi.ready,(wn||Es.has("all"))&&(hr(.5,"all strata…"),await Uc()),hr(.82,"compiling shaders…"),await uc();const n=wn?0:_i.uOfS(Ge.raw);Je=n,!wn&&n>.16&&await Uc(),lp(n,0),gs.update(0,n,Pc(),$e.smooth),ze.updateMatrixWorld(),ap(ze.position);try{await Ne.compileAsync(yn,ze)}catch{}Iu(0),va(),hr(1,""),hc.classList.add("done"),document.documentElement.classList.add("ready"),n>.006&&So.classList.add("gone"),Zc.ready=!0,wn||requestAnimationFrame(pc)})().catch(n=>{console.error(n),hc.classList.add("fail"),hc.classList.remove("done"),hr(0,"STRATA could not start ("+String((n==null?void 0:n.message)??n).slice(0,120)+"). Reload the page; if it persists, choose ?q=low or another browser.")});if(Es.has("bench")&&!wn){const n=Math.max(20,+(Es.get("bench")||90)||90);new Promise(e=>{const i=setInterval(()=>{Zc.ready&&(clearInterval(i),e())},100)}).then(async()=>{So.classList.add("gone");const e=["S1","S2","S3","S4","S5","S6"],i=[Vn.s1,Vn.s2,Vn.s3,Vn.s4,Vn.s5,Vn.s6],s=Object.fromEntries(e.map(f=>[f,[]]));await Uc();let r=-1,o=0;await new Promise(f=>{const d=A=>{r<0&&(r=A,o=A);const g=Math.min(1,(A-r)/1e3/n);Ge.scrollToProgress(g),Ge.raw=g,Ge.p=g,Ge.v=0;const m=A-o;o=A;const p=_i.uOfS(g),C=i.findIndex(x=>p>=x[0]&&p<=x[1]);m>0&&C>=0&&A-r>500&&s[e[C]].push(m),g<1?requestAnimationFrame(d):f()};requestAnimationFrame(d)});const a=Ln.getExtension("WEBGL_debug_renderer_info"),c=a?String(Ln.getParameter(a.UNMASKED_RENDERER_WEBGL)):"unknown",l=e.map(f=>{const d=s[f].slice().sort((m,p)=>m-p),A=d.reduce((m,p)=>m+p,0)/Math.max(1,d.length),g=d[Math.floor(d.length*.95)]??0;return{scene:f,frames:d.length,avgMs:+A.toFixed(1),fps:+(1e3/Math.max(A,.01)).toFixed(1),p95Ms:+g.toFixed(1),over33ms:d.filter(m=>m>33.4).length}}),h={profile:_n,dpr:Un,size:[innerWidth,innerHeight],buffer:[Ln.drawingBufferWidth,Ln.drawingBufferHeight],gpu:c,ua:navigator.userAgent,secs:n,rows:l};console.log("STRATA bench",JSON.stringify(h));const u=document.createElement("div");u.id="bench",u.innerHTML=`<p class="t">Benchmark · ${_n} · ${Ln.drawingBufferWidth}×${Ln.drawingBufferHeight} · ${c}</p><table><tr><th>Stratum</th><th>avg fps</th><th>avg ms</th><th>p95 ms</th><th>&gt;33 ms</th></tr>${l.map(f=>`<tr><td>${f.scene}</td><td>${f.fps}</td><td>${f.avgMs}</td><td>${f.p95Ms}</td><td>${f.over33ms}/${f.frames}</td></tr>`).join("")}</table><textarea readonly rows="4"></textarea><button type="button">Close</button>`,u.querySelector("textarea").value=JSON.stringify(h),u.querySelector("button").addEventListener("click",()=>u.remove()),document.getElementById("ui").appendChild(u)})}Ne.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),Lc.textContent="The graphics context was lost. Restoring…",Lc.classList.add("on")});Ne.domElement.addEventListener("webglcontextrestored",()=>{location.reload()});
