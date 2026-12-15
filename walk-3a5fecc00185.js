(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yf=0,gu=1,vf=2;var xu=1,Mf=2,$n=3,En=0,Ye=1,Pe=2,bi=0,is=1,po=2,_u=3,yu=4,bf=5,Oi=100,Sf=101,Tf=102,wf=103,Af=104,Ef=200,Cf=201,Rf=202,If=203,Ta=204,wa=205,Pf=206,Df=207,Lf=208,Uf=209,Nf=210,Ff=211,Bf=212,Of=213,zf=214,ic=0,sc=1,rc=2,ss=3,oc=4,ac=5,cc=6,lc=7,vu=0,kf=1,Vf=2,Si=0,Hf=1,Gf=2,Wf=3,Xf=4,qf=5,Yf=6,Zf=7;var Mu=300,ds=301,ps=302,uc=303,hc=304,mo=306,Aa=1e3,Bi=1001,Ea=1002,un=1003,Jf=1004;var go=1005;var Vn=1006,fc=1007;var Hi=1008;var Gn=1009,bu=1010,Su=1011,lr=1012,dc=1013,Gi=1014,Wn=1015,ur=1016,pc=1017,mc=1018,hr=1020,Tu=35902,wu=35899,Au=1021,Eu=1022,In=1023,$s=1026,fr=1027,gc=1028,xc=1029,Cu=1030,_c=1031;var yc=1033,xo=33776,_o=33777,yo=33778,vo=33779,vc=35840,Mc=35841,bc=35842,Sc=35843,Tc=36196,wc=37492,Ac=37496,Ec=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,Dc=37813,Lc=37814,Uc=37815,Nc=37816,Fc=37817,Bc=37818,Oc=37819,zc=37820,kc=37821,Vc=36492,Hc=36494,Gc=36495,Wc=36283,Xc=36284,qc=36285,Yc=36286;var Kr=2300,Ca=2301,ba=2302,au=2400,cu=2401,lu=2402;var Kf=3200,$f=3201;var Ru=0,jf=1,Ti="",Me="srgb",rs="srgb-linear",$r="linear",ae="srgb";var ns=7680;var uu=519,Qf=512,td=513,ed=514,Iu=515,nd=516,id=517,sd=518,rd=519,Ra=35044;var Pu="300 es",kn=2e3,jr=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=1234567,qr=Math.PI/180,js=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function ym(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vm(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function Mm(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function bm(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function Sm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Am(i,t){return i+Math.random()*(t-i)}function Em(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(Wh=i);let t=Wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rm(i){return i*qr}function Im(i){return i*js}function Pm(i){return(i&i-1)===0&&i!==0}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Um(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var me={DEG2RAD:qr,RAD2DEG:js,generateUUID:pi,clamp:Vt,euclideanModulo:Du,mapLinear:ym,inverseLerp:vm,lerp:Yr,damp:Mm,pingpong:bm,smoothstep:Sm,smootherstep:Tm,randInt:wm,randFloat:Am,randFloatSpread:Em,seededRandom:Cm,degToRad:Rm,radToDeg:Im,isPowerOfTwo:Pm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Lm,setQuaternionFromProperEuler:Um,normalize:oe,denormalize:zn},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==x){let m=1-a,p=c*f+l*d+u*x+h*_,S=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){let b=Math.sqrt(g),T=Math.atan2(b,p*S);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let y=a*S;if(c=c*m+f*y,l=l*m+d*y,u=u*m+x*y,h=h*m+_*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*d-l*f,t[e+1]=c*x+u*f+l*h-a*d,t[e+2]=l*x+u*d+a*f-c*h,t[e+3]=u*x-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new N,Xh=new Hn,Gt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],_=s[0],m=s[3],p=s[6],S=s[1],g=s[4],y=s[7],b=s[2],T=s[5],w=s[8];return r[0]=o*_+a*S+c*b,r[3]=o*m+a*g+c*T,r[6]=o*p+a*y+c*w,r[1]=l*_+u*S+h*b,r[4]=l*m+u*g+h*T,r[7]=l*p+u*y+h*w,r[2]=f*_+d*S+x*b,r[5]=f*m+d*g+x*T,r[8]=f*p+d*y+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,x=e*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Gt;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=Qs("canvas");return i.style.display="block",i}var qh={};function tr(i){i in qh||(qh[i]=!0,console.warn(i))}function ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Yh,fromXYZ:Zh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}var jt=Nm();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Qs("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fm=0,er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bl(s[o].image)):r.push(Bl(s[o]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bm=0,Ol=new N,tn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Vn,o=Hi,a=In,c=Gn,l=i.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=pi(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Aa:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Aa:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Mu;tn.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,y=(d+1)/2,b=(p+1)/2,T=(u+f)/4,w=(h+_)/4,E=(x+m)/4;return g>y&&g>b?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=T/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=E/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(h-_)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kr),ta.subVectors(this.max,kr),Ns.subVectors(t.a,kr),Fs.subVectors(t.b,kr),Bs.subVectors(t.c,kr),Pi.subVectors(Fs,Ns),Di.subVectors(Bs,Fs),ji.subVectors(Ns,Bs);let e=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return!zl(e,Ns,Fs,Bs,ta)||(e=[1,0,0,0,1,0,0,0,1],!zl(e,Ns,Fs,Bs,ta))?!1:(ea.crossVectors(Pi,Di),e=[ea.x,ea.y,ea.z],zl(e,Ns,Fs,Bs,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new N,new N,new N,new N,new N,new N,new N,new N],Fn=new N,Qo=new ye,Ns=new N,Fs=new N,Bs=new N,Pi=new N,Di=new N,ji=new N,kr=new N,ta=new N,ea=new N,Qi=new N;function zl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Om=new ye,Vr=new N,kl=new N,xi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Om.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(kl)),this.expandByPoint(Vr.copy(t.center).sub(kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ui=new N,Vl=new N,na=new N,Li=new N,Hl=new N,ia=new N,Gl=new N,zi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vl.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=Li.dot(this.direction),c=-Li.dot(na),l=Li.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vl).addScaledVector(na,f),d}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){Hl.subVectors(e,t),ia.subVectors(n,t),Gl.crossVectors(Hl,ia);let o=this.direction.dot(Gl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(ia.crossVectors(Li,ia));if(c<0)return null;let l=a*this.direction.dot(Hl.cross(Li));if(l<0||c+l>o)return null;let u=-a*Li.dot(Gl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,x=l*u,_=l*h;e[0]=f+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,x=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=x*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+x,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zm,t,km)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ui.crossVectors(n,_n),Ui.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ui.crossVectors(n,_n)),Ui.normalize(),sa.crossVectors(_n,Ui),s[0]=Ui.x,s[4]=sa.x,s[8]=_n.x,s[1]=Ui.y,s[5]=sa.y,s[9]=_n.y,s[2]=Ui.z,s[6]=sa.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],_=n[6],m=n[10],p=n[14],S=n[3],g=n[7],y=n[11],b=n[15],T=s[0],w=s[4],E=s[8],M=s[12],v=s[1],A=s[5],R=s[9],L=s[13],C=s[2],U=s[6],P=s[10],B=s[14],O=s[3],H=s[7],X=s[11],J=s[15];return r[0]=o*T+a*v+c*C+l*O,r[4]=o*w+a*A+c*U+l*H,r[8]=o*E+a*R+c*P+l*X,r[12]=o*M+a*L+c*B+l*J,r[1]=u*T+h*v+f*C+d*O,r[5]=u*w+h*A+f*U+d*H,r[9]=u*E+h*R+f*P+d*X,r[13]=u*M+h*L+f*B+d*J,r[2]=x*T+_*v+m*C+p*O,r[6]=x*w+_*A+m*U+p*H,r[10]=x*E+_*R+m*P+p*X,r[14]=x*M+_*L+m*B+p*J,r[3]=S*T+g*v+y*C+b*O,r[7]=S*w+g*A+y*U+b*H,r[11]=S*E+g*R+y*P+b*X,r[15]=S*M+g*L+y*B+b*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],_=t[13],m=t[14],p=t[15],S=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,g=x*f*l-u*m*l-x*c*d+o*m*d+u*c*p-o*f*p,y=u*_*l-x*h*l+x*a*d-o*_*d-u*a*p+o*h*p,b=x*h*c-u*_*c-x*a*f+o*_*f+u*a*m-o*h*m,T=e*S+n*g+s*y+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=S*w,t[1]=(_*f*r-h*m*r-_*s*d+n*m*d+h*s*p-n*f*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=g*w,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*p+e*f*p)*w,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=y*w,t[9]=(x*h*r-u*_*r-x*n*d+e*_*d+u*n*p-e*h*p)*w,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=b*w,t[13]=(u*_*s-x*h*s+x*n*f-e*_*f-u*n*m+e*h*m)*w,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,x=r*h,_=o*u,m=o*h,p=a*h,S=c*l,g=c*u,y=c*h,b=n.x,T=n.y,w=n.z;return s[0]=(1-(_+p))*b,s[1]=(d+y)*b,s[2]=(x-g)*b,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(x+g)*w,s[9]=(m-S)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let l=1/r,u=1/o,h=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,_;if(c)x=r/(o-r),_=o*r/(o-r);else if(a===kn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===jr)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,_;if(c)x=1/(o-r),_=o/(o-r);else if(a===kn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===jr)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new N,Bn=new Bt,zm=new N(0,0,0),km=new N(1,1,1),Ui=new N,sa=new N,_n=new N,Jh=new Bt,Kh=new Hn,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vm=0,$h=new N,zs=new Hn,hi=new Bt,ra=new N,Hr=new N,Hm=new N,Gm=new Hn,jh=new N(1,0,0),Qh=new N(0,1,0),tf=new N(0,0,1),ef={type:"added"},Wm={type:"removed"},ks={type:"childadded",child:null},Wl={type:"childremoved",child:null},qe=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new vn,n=new Hn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Gt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Hr,ra,this.up):hi.lookAt(ra,Hr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(hi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new N,fi=new N,Xl=new N,di=new N,Vs=new N,Hs=new N,nf=new N,ql=new N,Yl=new N,Zl=new N,Jl=new Ae,Kl=new Ae,$l=new Ae,Qe=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),fi.subVectors(n,e),Xl.subVectors(t,e);let o=On.dot(On),a=On.dot(fi),c=On.dot(Xl),l=fi.dot(fi),u=fi.dot(Xl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jl.setScalar(0),Kl.setScalar(0),$l.setScalar(0),Jl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),fi.subVectors(t,e),On.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),ql.subVectors(t,n);let c=Vs.dot(ql),l=Hs.dot(ql);if(c<=0&&l<=0)return e.copy(n);Yl.subVectors(t,s);let u=Vs.dot(Yl),h=Hs.dot(Yl);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Vs,o);Zl.subVectors(t,r);let d=Vs.dot(Zl),x=Hs.dot(Zl);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Hs,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return nf.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(nf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},oa={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Du(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jl(o,r,t+1/3),this.g=jl(o,r,t),this.b=jl(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return jt.workingToColorSpace(je.copy(this),t),Math.round(Vt(je.r*255,0,255))*65536+Math.round(Vt(je.g*255,0,255))*256+Math.round(Vt(je.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Me){jt.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(oa);let n=Yr(Ni.h,oa.h,e),s=Yr(Ni.s,oa.s,e),r=Yr(Ni.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Nt;Nt.NAMES=cd;var Xm=0,_i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=is,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=wa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},se=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new N,aa=new vt,qm=0,$t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ra&&(t.usage=this.usage),t}};var to=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var eo=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ym=0,An=new Bt,Ql=new qe,Gs=new N,yn=new ye,Gr=new ye,Ve=new N,he=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?eo:to)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(yn.min,Gr.min),yn.expandByPoint(Ve),Ve.addVectors(yn.max,Gr.max),yn.expandByPoint(Ve)):(yn.expandByPoint(Gr.min),yn.expandByPoint(Gr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ve.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(t,l),Ve.add(Gs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new N,c[E]=new N;let l=new N,u=new N,h=new N,f=new vt,d=new vt,x=new vt,_=new N,m=new N;function p(E,M,v){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),x.fromBufferAttribute(r,v),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let A=1/(d.x*x.y-x.x*d.y);isFinite(A)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(A),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(A),a[E].add(_),a[M].add(_),a[v].add(_),c[E].add(m),c[M].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,M=S.length;E<M;++E){let v=S[E],A=v.start,R=v.count;for(let L=A,C=A+R;L<C;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let g=new N,y=new N,b=new N,T=new N;function w(E){b.fromBufferAttribute(s,E),T.copy(b);let M=a[E];g.copy(M),g.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(T,M);let A=y.dot(c[E])<0?-1:1;o.setXYZW(E,g.x,g.y,g.z,A)}for(let E=0,M=S.length;E<M;++E){let v=S[E],A=v.start,R=v.count;for(let L=A,C=A+R;L<C;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[x++]=l[d++]}return new $t(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new Bt,ts=new zi,ca=new xi,rf=new N,la=new N,ua=new N,ha=new N,tu=new N,fa=new N,of=new N,da=new N,Yt=class extends qe{constructor(t=new he,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(tu.fromBufferAttribute(h,t),o?fa.addScaledVector(tu,u):fa.addScaledVector(tu.sub(e),u))}e.add(fa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(ca.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ca,rf)===null||ts.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),ts.copy(t.ray).applyMatrix4(sf),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=o[m.materialIndex],S=Math.max(m.start,d.start),g=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,b=g;y<b;y+=3){let T=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);s=pa(this,p,t,n,l,u,h,T,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let S=a.getX(m),g=a.getX(m+1),y=a.getX(m+2);s=pa(this,o,t,n,l,u,h,S,g,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=o[m.materialIndex],S=Math.max(m.start,d.start),g=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,b=g;y<b;y+=3){let T=y,w=y+1,E=y+2;s=pa(this,p,t,n,l,u,h,T,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let S=m,g=m+1,y=m+2;s=pa(this,o,t,n,l,u,h,S,g,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zm(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===En,a),c===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(da);return l<e.near||l>e.far?null:{distance:l,point:da.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,la),i.getVertexPosition(c,ua),i.getVertexPosition(l,ha);let u=Zm(i,t,e,n,la,ua,ha,of);if(u){let h=new N;Qe.getBarycoord(of,la,ua,ha,h),s&&(u.uv=Qe.getInterpolatedAttribute(s,a,c,l,h,new vt)),r&&(u.uv1=Qe.getInterpolatedAttribute(r,a,c,l,h,new vt)),o&&(u.normal=Qe.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Qe.getNormal(la,ua,ha,f.normal),u.face=f,u.barycoord=h}return u}var be=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function x(_,m,p,S,g,y,b,T,w,E,M){let v=y/w,A=b/E,R=y/2,L=b/2,C=T/2,U=w+1,P=E+1,B=0,O=0,H=new N;for(let X=0;X<P;X++){let J=X*A-L;for(let at=0;at<U;at++){let ht=at*v-R;H[_]=ht*S,H[m]=J*g,H[p]=C,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[p]=T>0?1:-1,u.push(H.x,H.y,H.z),h.push(at/w),h.push(1-X/E),B+=1}}for(let X=0;X<E;X++)for(let J=0;J<w;J++){let at=f+J+U*X,ht=f+J+U*(X+1),gt=f+(J+1)+U*(X+1),xt=f+(J+1)+U*X;c.push(at,ht,xt),c.push(ht,gt,xt),O+=6}a.addGroup(d,O,M),d+=O,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var ld={clone:ms,merge:en},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},no=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new N,af=new vt,cf=new vt,He=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,af,cf),e.subVectors(cf,af)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,La=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new He(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new He(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new He(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let c=new He(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new He(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},io=class extends tn{constructor(t=[],e=ds,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ua=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new be(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:bi});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Vn),new La(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},we=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var os=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new N,as=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $t(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Na=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,u=un,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends $t{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Bt,lf=new Bt,ma=[],uf=new ye,Qm=new Bt,Wr=new Yt,Xr=new xi,cs=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),uf.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(uf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Xr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),lf.multiplyMatrices(n,qs),Wr.matrixWorld=lf,Wr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,e.push(c)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,gc,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eu=new N,tg=new N,eg=new Gt,ln=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eu.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new xi,ng=new vt(.5,.5),ga=new N,or=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],_=r[9],m=r[10],p=r[11],S=r[12],g=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,p-x,b-S).normalize(),s[1].setComponents(l+o,d+u,p+x,b+S).normalize(),s[2].setComponents(l+a,d+h,p+_,b+g).normalize(),s[3].setComponents(l-a,d-h,p-_,b-g).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-y).normalize(),e===kn)s[5].setComponents(l+c,d+f,p+m,b+y).normalize();else if(e===jr)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=ng.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fa=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hf=new Bt,hu=new zi,xa=new xi,_a=new N,so=class extends qe{constructor(t=new he,e=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;hf.copy(s).invert(),hu.copy(t.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,_=d;x<_;x++){let m=l.getX(x);_a.fromBufferAttribute(h,m),ff(_a,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,_=d;x<_;x++)_a.fromBufferAttribute(h,x),ff(_a,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(i,t,e,n,s,r,o){let a=hu.distanceSqToPoint(i);if(a<e){let c=new N;hu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var rn=class extends tn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ro=class extends tn{constructor(t,e,n=Gi,s,r,o,a=un,c=un,l,u=$s,h=1){if(u!==$s&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},oo=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var hn=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,_=[],m=n/2,p=0;S(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function S(){let y=new N,b=new N,T=0,w=(e-t)/n;for(let E=0;E<=r;E++){let M=[],v=E/r,A=v*(e-t)+t;for(let R=0;R<=s;R++){let L=R/s,C=L*c+a,U=Math.sin(C),P=Math.cos(C);b.x=A*U,b.y=-v*n+m,b.z=A*P,h.push(b.x,b.y,b.z),y.set(U,w,P).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-v),M.push(x++)}_.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let v=_[M][E],A=_[M+1][E],R=_[M+1][E+1],L=_[M][E+1];(t>0||M!==0)&&(u.push(v,A,L),T+=3),(e>0||M!==r-1)&&(u.push(A,R,L),T+=3)}l.addGroup(p,T,0),p+=T}function g(y){let b=x,T=new vt,w=new N,E=0,M=y===!0?t:e,v=y===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),x++;let A=x;for(let R=0;R<=s;R++){let C=R/s*c+a,U=Math.cos(C),P=Math.sin(C);w.x=M*P,w.y=m*v,w.z=M*U,h.push(w.x,w.y,w.z),f.push(0,v,0),T.x=U*.5+.5,T.y=P*.5*v+.5,d.push(T.x,T.y),x++}for(let R=0;R<s;R++){let L=b+R,C=A+R;y===!0?u.push(C,C+1,L):u.push(C+1,C,L),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ba=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let g=new N,y=new N,b=new N;for(let T=0;T<e.length;T+=3)d(e[T+0],g),d(e[T+1],y),d(e[T+2],b),c(g,y,b,S)}function c(S,g,y,b){let T=b+1,w=[];for(let E=0;E<=T;E++){w[E]=[];let M=S.clone().lerp(y,E/T),v=g.clone().lerp(y,E/T),A=T-E;for(let R=0;R<=A;R++)R===0&&E===T?w[E][R]=M:w[E][R]=M.clone().lerp(v,R/A)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){let v=Math.floor(M/2);M%2===0?(f(w[E][v+1]),f(w[E+1][v]),f(w[E][v])):(f(w[E][v+1]),f(w[E+1][v+1]),f(w[E+1][v]))}}function l(S){let g=new N;for(let y=0;y<r.length;y+=3)g.x=r[y+0],g.y=r[y+1],g.z=r[y+2],g.normalize().multiplyScalar(S),r[y+0]=g.x,r[y+1]=g.y,r[y+2]=g.z}function u(){let S=new N;for(let g=0;g<r.length;g+=3){S.x=r[g+0],S.y=r[g+1],S.z=r[g+2];let y=m(S)/2/Math.PI+.5,b=p(S)/Math.PI+.5;o.push(y,1-b)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let g=o[S+0],y=o[S+2],b=o[S+4],T=Math.max(g,y,b),w=Math.min(g,y,b);T>.9&&w<.1&&(g<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),b<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,g){let y=S*3;g.x=t[y+0],g.y=t[y+1],g.z=t[y+2]}function x(){let S=new N,g=new N,y=new N,b=new N,T=new vt,w=new vt,E=new vt;for(let M=0,v=0;M<r.length;M+=9,v+=6){S.set(r[M+0],r[M+1],r[M+2]),g.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),E.set(o[v+4],o[v+5]),b.copy(S).add(g).add(y).divideScalar(3);let A=m(b);_(T,v+0,S,A),_(w,v+2,g,A),_(E,v+4,y,A)}}function _(S,g,y,b){b<0&&S.x===1&&(o[g]=S.x-1),y.x===0&&y.z===0&&(o[g]=b/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Bt;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Vt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ao=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oa=class extends ao{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ya=new N,nu=new Nu,iu=new Nu,su=new Nu,yi=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),nu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,_,m),iu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,_,m),su.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,_,m)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),iu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),su.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(nu.calc(c),iu.calc(c),su.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function ig(i,t){let e=1-i;return e*e*t}function sg(i,t){return 2*(1-i)*i*t}function rg(i,t){return i*i*t}function Zr(i,t,e,n){return ig(i,t)+sg(i,e)+rg(i,n)}function og(i,t){let e=1-i;return e*e*e*t}function ag(i,t){let e=1-i;return 3*e*e*i*t}function cg(i,t){return 3*(1-i)*i*i*t}function lg(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return og(i,t)+ag(i,e)+cg(i,n)+lg(i,s)}var za=class extends Rn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Rn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends Rn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Rn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Rn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ls=class extends Rn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,c.x,l.x,u.x,h.x),df(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},ug=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:yi,CubicBezierCurve:za,CubicBezierCurve3:ka,EllipseCurve:ao,LineCurve:Va,LineCurve3:Ha,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:ls,SplineCurve:Wa});var co=class i extends Ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ve=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],x=[],_=[],m=[];for(let p=0;p<u;p++){let S=p*f-o;for(let g=0;g<l;g++){let y=g*h-r;x.push(y,-S,0),_.push(0,0,1),m.push(g/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let g=S+l*p,y=S+l*(p+1),b=S+1+l*(p+1),T=S+1+l*p;d.push(g,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Kn=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],g=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let T=b/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+g*a),h.y=t*Math.cos(o+g*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+g*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(T+y,1-g),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let g=u[p][S+1],y=u[p][S],b=u[p+1][S],T=u[p+1][S+1];(p!==0||o>0)&&d.push(g,y,T),(p!==n-1||c<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ar=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,S=(s+1)*d+x;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var us=class i extends he{constructor(t=new ls(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new vt,u=new N,h=[],f=[],d=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function _(){for(let g=0;g<e;g++)m(g);m(r===!1?e:0),S(),p()}function m(g){u=t.getPointAt(g/e,u);let y=o.normals[g],b=o.binormals[g];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,E=Math.sin(w),M=-Math.cos(w);c.x=M*y.x+E*b.x,c.y=M*y.y+E*b.y,c.z=M*y.z+E*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let g=1;g<=e;g++)for(let y=1;y<=s;y++){let b=(s+1)*(g-1)+(y-1),T=(s+1)*g+(y-1),w=(s+1)*g+y,E=(s+1)*(g-1)+y;x.push(b,T,E),x.push(T,w,E)}}function S(){for(let g=0;g<=e;g++)for(let y=0;y<=s;y++)l.x=g/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ug[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fn=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function va(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=t,a=2*e-n;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:o=t,c=2*n-e;break;case lu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,p=-f*m+2*f*_-f*x,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,g=(-1-d)*m+(1.5+d)*_+.5*x,y=d*m-d*_;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+S*o[l+b]+g*o[c+b]+y*o[h+b];return r}},Za=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ja=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&hg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let _=e[h+x];if(_!==e[f+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ca;var ki=class extends Mn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Kr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="color";var $a=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="number";var ja=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},lo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Kr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="vector";var Sa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ud=new tc,cr=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,ec=class extends cr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Sa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Ys.get(o);h===void 0&&(h=[],Ys.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Qs("img");function c(){u(),e&&e(this);let h=Ys.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),Sa.remove(`image:${t}`);let f=Ys.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var vi=class extends cr{constructor(t){super(t)}load(t,e,n,s){let r=new tn,o=new ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},uo=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fs=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ru=new Bt,pf=new N,mf=new N,fu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ho=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},du=class extends fu{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nc=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fu="\\[\\]\\.:\\/",fg=new RegExp("["+Fu+"]","g"),Bu="[^"+Fu+"]",dg="[^"+Fu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Bu),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),_g=new RegExp("^"+pg+mg+gg+xg+"$"),yg=["material","materials","bones","map"],pu=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=_g.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=pu;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var gf=new Bt,fo=class{constructor(t,e,n=0,s=1/0){this.ray=new zi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(t,e=!0,n=[]){return mu(t,this,n,e),n.sort(xf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)mu(t[s],this,n,e);return n.sort(xf),n}};function xf(i,t){return i.distance-t.distance}function mu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)mu(r[o],t,e,!0)}}var _f=new N,Ma=new N,Zs=new N,Js=new N,ou=new N,vg=new N,Mg=new N,on=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){_f.subVectors(t,this.start),Ma.subVectors(this.end,this.start);let n=Ma.dot(Ma),r=Ma.dot(_f)/n;return e&&(r=Vt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=vg,n=Mg){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;Zs.subVectors(l,a),Js.subVectors(u,c),ou.subVectors(a,c);let h=Zs.dot(Zs),f=Js.dot(Js),d=Js.dot(ou);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Vt(o,0,1);else{let x=Zs.dot(ou);if(f<=s)o=0,r=Vt(-x/h,0,1);else{let _=Zs.dot(Js),m=h*f-_*_;m!==0?r=Vt((_*d-x*f)/m,0,1):r=0,o=(_*r+d)/f,o<0?(o=0,r=Vt(-x/h,0,1)):o>1&&(o=1,r=Vt((_-x)/h,0,1))}}return e.copy(a).add(Zs.multiplyScalar(r)),n.copy(c).add(Js.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ou(i,t,e,n){let s=bg(n);switch(e){case Au:return i*t;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case Cu:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Eu:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case Tc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(i){switch(i){case Gn:case bu:return{byteLength:1,components:1};case lr:case Su:case ur:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Gi:case dc:case Wn:return{byteLength:4,components:1};case Tu:case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ud(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ag(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,w0=`struct PhysicalMaterial {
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
}`,A0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ux=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,t_=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Eg,alphahash_pars_fragment:Cg,alphamap_fragment:Rg,alphamap_pars_fragment:Ig,alphatest_fragment:Pg,alphatest_pars_fragment:Dg,aomap_fragment:Lg,aomap_pars_fragment:Ug,batching_pars_vertex:Ng,batching_vertex:Fg,begin_vertex:Bg,beginnormal_vertex:Og,bsdfs:zg,iridescence_fragment:kg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Jg,common:Kg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:jg,displacementmap_pars_vertex:Qg,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:y0,envmap_vertex:l0,fog_vertex:u0,fog_pars_vertex:h0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:_0,lights_toon_fragment:v0,lights_toon_pars_fragment:M0,lights_phong_fragment:b0,lights_phong_pars_fragment:S0,lights_physical_fragment:T0,lights_physical_pars_fragment:w0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:D0,map_fragment:L0,map_pars_fragment:U0,map_particle_fragment:N0,map_particle_pars_fragment:F0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:O0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:V0,morphtarget_pars_vertex:H0,morphtarget_vertex:G0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Q0,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:lx,shadowmap_vertex:ux,shadowmask_pars_fragment:hx,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:_x,tonemapping_pars_fragment:yx,transmission_fragment:vx,transmission_pars_fragment:Mx,uv_pars_fragment:bx,uv_pars_vertex:Sx,uv_vertex:Tx,worldpos_vertex:wx,background_vert:Ax,background_frag:Ex,backgroundCube_vert:Cx,backgroundCube_frag:Rx,cube_vert:Ix,cube_frag:Px,depth_vert:Dx,depth_frag:Lx,distanceRGBA_vert:Ux,distanceRGBA_frag:Nx,equirect_vert:Fx,equirect_frag:Bx,linedashed_vert:Ox,linedashed_frag:zx,meshbasic_vert:kx,meshbasic_frag:Vx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:Kx,meshphysical_frag:$x,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:t_,points_frag:e_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},ft={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},jn={basic:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:en([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:en([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:en([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:en([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:en([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:en([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:en([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:en([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:en([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:en([ft.lights,ft.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Zc={r:0,b:0,g:0},gs=new vn,o_=new Bt;function a_(i,t,e,n,s,r,o){let a=new Nt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function x(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?e:t).get(y)),y}function _(g){let y=!1,b=x(g);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(g,y){let b=x(y);b&&(b.isCubeTexture||b.mapping===mo)?(u===void 0&&(u=new Yt(new be(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:ms(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(y.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(gs)),u.material.toneMapped=jt.getTransfer(b.colorSpace)!==ae,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Yt(new ve(2,2),new Ie({name:"BackgroundMaterial",uniforms:ms(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=jt.getTransfer(b.colorSpace)!==ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function p(g,y){g.getRGB(Zc,Uu(i)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,p(a,c)},render:_,addToRenderList:m,dispose:S}}function c_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,A,R,L,C){let U=!1,P=h(L,R,A);r!==P&&(r=P,l(r.object)),U=d(v,L,R,C),U&&x(v,L,R,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(v,A,R,L),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,A,R){let L=R.wireframe===!0,C=n[v.id];C===void 0&&(C={},n[v.id]=C);let U=C[A.id];U===void 0&&(U={},C[A.id]=U);let P=U[L];return P===void 0&&(P=f(c()),U[L]=P),P}function f(v){let A=[],R=[],L=[];for(let C=0;C<e;C++)A[C]=0,R[C]=0,L[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:L,object:v,attributes:{},index:null}}function d(v,A,R,L){let C=r.attributes,U=A.attributes,P=0,B=R.getAttributes();for(let O in B)if(B[O].location>=0){let X=C[O],J=U[O];if(J===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function x(v,A,R,L){let C={},U=A.attributes,P=0,B=R.getAttributes();for(let O in B)if(B[O].location>=0){let X=U[O];X===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(X=v.instanceColor));let J={};J.attribute=X,X&&X.data&&(J.data=X.data),C[O]=J,P++}r.attributes=C,r.attributesNum=P,r.index=L}function _(){let v=r.newAttributes;for(let A=0,R=v.length;A<R;A++)v[A]=0}function m(v){p(v,0)}function p(v,A){let R=r.newAttributes,L=r.enabledAttributes,C=r.attributeDivisors;R[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),C[v]!==A&&(i.vertexAttribDivisor(v,A),C[v]=A)}function S(){let v=r.newAttributes,A=r.enabledAttributes;for(let R=0,L=A.length;R<L;R++)A[R]!==v[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function g(v,A,R,L,C,U,P){P===!0?i.vertexAttribIPointer(v,A,R,C,U):i.vertexAttribPointer(v,A,R,L,C,U)}function y(v,A,R,L){_();let C=L.attributes,U=R.getAttributes(),P=A.defaultAttributeValues;for(let B in U){let O=U[B];if(O.location>=0){let H=C[B];if(H===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(H=v.instanceColor)),H!==void 0){let X=H.normalized,J=H.itemSize,at=t.get(H);if(at===void 0)continue;let ht=at.buffer,gt=at.type,xt=at.bytesPerElement,Y=gt===i.INT||gt===i.UNSIGNED_INT||H.gpuType===dc;if(H.isInterleavedBufferAttribute){let j=H.data,ut=j.stride,Ct=H.offset;if(j.isInstancedInterleavedBuffer){for(let st=0;st<O.locationSize;st++)p(O.location+st,j.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<O.locationSize;st++)m(O.location+st);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let st=0;st<O.locationSize;st++)g(O.location+st,J/O.locationSize,gt,X,ut*xt,(Ct+J/O.locationSize*st)*xt,Y)}else{if(H.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)p(O.location+j,H.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let j=0;j<O.locationSize;j++)m(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let j=0;j<O.locationSize;j++)g(O.location+j,J/O.locationSize,gt,X,J*xt,J/O.locationSize*j*xt,Y)}}else if(P!==void 0){let X=P[B];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(O.location,X);break;case 3:i.vertexAttrib3fv(O.location,X);break;case 4:i.vertexAttrib4fv(O.location,X);break;default:i.vertexAttrib1fv(O.location,X)}}}}S()}function b(){E();for(let v in n){let A=n[v];for(let R in A){let L=A[R];for(let C in L)u(L[C].object),delete L[C];delete A[R]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let R in A){let L=A[R];for(let C in L)u(L[C].object),delete L[C];delete A[R]}delete n[v.id]}function w(v){for(let A in n){let R=n[A];if(R[v.id]===void 0)continue;let L=R[v.id];for(let C in L)u(L[C].object),delete L[C];delete R[v.id]}}function E(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function l_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*f[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function u_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==In&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wn&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:b,maxSamples:T}}function h_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ln,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let S=r?0:n,g=S*4,y=p.clippingState||null;c.value=y,y=u(x,f,g,d);for(let b=0;b!==g;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let p=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let g=0,y=d;g!==_;++g,y+=4)o.copy(h[g]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function f_(i){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=ds:a===hc&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===uc||a===hc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ua(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pr=4,hd=[.125,.215,.35,.446,.526,.582],ys=20,zu=new ho,fd=new Nt,ku=null,Vu=0,Hu=0,Gu=!1,_s=(1+Math.sqrt(5))/2,dr=1/_s,dd=[new N(-_s,dr,0),new N(_s,dr,0),new N(-dr,0,_s),new N(dr,0,_s),new N(0,_s,-dr),new N(0,_s,dr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],d_=new N,$c=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=d_}=r;ku=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ku,Vu,Hu),this._renderer.xr.enabled=Gu,t.scissorTest=!1,Jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ku=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ur,format:In,colorSpace:rs,depthBuffer:!1},s=pd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p_(r)),this._blurMaterial=m_(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,zu)}_sceneToCubeUV(t,e,n,s,r){let c=new He(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(fd),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new se({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new Yt(new be,_),p=!1,S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,p=!0):(_.color.copy(fd),p=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(c.up.set(0,l[g],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[g],r.y,r.z)):y===1?(c.up.set(0,0,l[g]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[g],r.z)):(c.up.set(0,l[g],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[g]));let b=this._cubeSize;Jc(s,y*b,g>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Jc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,zu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dd[(s-r-1)%dd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Yt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),_=r/x,m=isFinite(r)?1+Math.floor(u*_):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let p=[],S=0;for(let w=0;w<ys;++w){let E=w/_,M=Math.exp(-E*E/2);p.push(M),w===0?S+=M:w<m&&(S+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=x,f.mipInt.value=g-n;let y=this._sizeLods[s],b=3*y*(s>g-pr?s-g+pr:0),T=4*(this._cubeSize-y);Jc(e,b,T,3*y,2*y),c.setRenderTarget(e),c.render(h,zu)}};function p_(i){let t=[],e=[],n=[],s=i,r=i-pr+1+hd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-pr?c=hd[o-i+pr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,_=3,m=2,p=1,S=new Float32Array(_*x*d),g=new Float32Array(m*x*d),y=new Float32Array(p*x*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,E=T>2?0:-1,M=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];S.set(M,_*x*T),g.set(f,m*x*T);let v=[T,T,T,T,T,T];y.set(v,p*x*T)}let b=new he;b.setAttribute("position",new $t(S,_)),b.setAttribute("uv",new $t(g,m)),b.setAttribute("faceIndex",new $t(y,p)),t.push(b),s>pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pd(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function m_(i,t,e){let n=new Float32Array(ys),s=new N(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function md(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function gd(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function g_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===uc||c===hc,u=c===ds||c===ps;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new $c(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new $c(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function x_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function __(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let g=0,y=S.length;g<y;g+=3){let b=S[g+0],T=S[g+1],w=S[g+2];f.push(b,T,T,w,w,b)}}else if(x!==void 0){let S=x.array;_=x.version;for(let g=0,y=S.length/3-1;g<y;g+=3){let b=g+0,T=g+1,w=g+2;f.push(b,T,T,w,w,b)}}else return;let m=new(Lu(f)?eo:to)(f,1);m.version=_;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function y_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),e.update(d,n,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,n,1)}function h(f,d,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,x);let p=0;for(let S=0;S<x;S++)p+=d[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function v_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M_(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],g=0;d===!0&&(g=1),x===!0&&(g=2),_===!0&&(g=3);let y=a.attributes.position.count*g,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*b*4*h),w=new Qr(T,y,b,h);w.type=Wn,w.needsUpdate=!0;let E=g*4;for(let v=0;v<h;v++){let A=m[v],R=p[v],L=S[v],C=y*b*4*v;for(let U=0;U<A.count;U++){let P=U*E;d===!0&&(s.fromBufferAttribute(A,U),T[C+P+0]=s.x,T[C+P+1]=s.y,T[C+P+2]=s.z,T[C+P+3]=0),x===!0&&(s.fromBufferAttribute(R,U),T[C+P+4]=s.x,T[C+P+5]=s.y,T[C+P+6]=s.z,T[C+P+7]=0),_===!0&&(s.fromBufferAttribute(L,U),T[C+P+8]=s.x,T[C+P+9]=s.y,T[C+P+10]=s.z,T[C+P+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new vt(y,b)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function b_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nd=new tn,xd=new ro(1,1),Fd=new Qr,Bd=new Da,Od=new io,_d=[],yd=[],vd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qc(i,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),ze(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Md.set(n),i.uniformMatrix3fv(this.addr,!1,Md),ze(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),ze(e,n)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xd.compareFunction=Iu,r=xd):r=Nd,e.setTexture2D(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bd,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Od,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function H_(i){switch(i){case 5126:return S_;case 35664:return T_;case 35665:return w_;case 35666:return A_;case 35674:return E_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return D_;case 35669:case 35673:return L_;case 5125:return U_;case 36294:return N_;case 36295:return F_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return V_}}function G_(i,t){i.uniform1fv(this.addr,t)}function W_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function X_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function q_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Y_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function j_(i,t){i.uniform3iv(this.addr,t)}function Q_(i,t){i.uniform4iv(this.addr,t)}function ty(i,t){i.uniform1uiv(this.addr,t)}function ey(i,t){i.uniform2uiv(this.addr,t)}function ny(i,t){i.uniform3uiv(this.addr,t)}function iy(i,t){i.uniform4uiv(this.addr,t)}function sy(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nd,r[o])}function ry(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bd,r[o])}function oy(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Od,r[o])}function ay(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function cy(i){switch(i){case 5126:return G_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return $_;case 35668:case 35672:return j_;case 35669:case 35673:return Q_;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}var Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function ly(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sd(e,l===void 0?new Xu(a,i,t):new qu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Yu(a),Sd(e,h)),e=h}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ly(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Td(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uy=37297,hy=0;function fy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wd=new Gt;function dy(i){jt._getMatrix(wd,jt.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fy(i.getShaderSource(t),a)}else return r}function py(i,t){let e=dy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function my(i,t){let e;switch(t){case Hf:e="Linear";break;case Gf:e="Reinhard";break;case Wf:e="Cineon";break;case Xf:e="ACESFilmic";break;case Yf:e="AgX";break;case Zf:e="Neutral";break;case qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new N;function gy(){jt.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function _y(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mo(i){return i!==""}function Ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(vy,by)}var My=new Map;function by(i,t){let e=Wt[t];if(e===void 0){let n=My.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zu(e)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(Sy,Ty)}function Ty(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Id(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function Ay(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ey(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Cy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vu:t="ENVMAP_BLENDING_MULTIPLY";break;case kf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Ry(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=wy(e),l=Ay(e),u=Ey(e),h=Cy(e),f=Ry(e),d=xy(e),x=_y(r),_=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(m=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Si?my("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,py("linearToOutputTexel",e.outputColorSpace),gy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Zu(o),o=Ed(o,e),o=Cd(o,e),a=Zu(a),a=Ed(a,e),a=Cd(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let g=S+m+o,y=S+p+a,b=Td(s,s.VERTEX_SHADER,g),T=Td(s,s.FRAGMENT_SHADER,y);s.attachShader(_,b),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(T)||"",U=R.trim(),P=L.trim(),B=C.trim(),O=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,T);else{let X=Ad(s,b,"vertex"),J=Ad(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+X+`
`+J)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||B==="")&&(H=!1);H&&(A.diagnostics={runnable:O,programLog:U,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(b),s.deleteShader(T),E=new mr(s,_),M=yy(s,_)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,uy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}var Py=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ku(t),e.set(t,n)),n}},Ku=class{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}};function Dy(i,t,e,n,s,r,o){let a=new nr,c=new Ju,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,A,R,L){let C=R.fog,U=L.geometry,P=M.isMeshStandardMaterial?R.environment:null,B=(M.isMeshStandardMaterial?e:t).get(M.envMap||P),O=B&&B.mapping===mo?B.image.height:null,H=x[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=X!==void 0?X.length:0,at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let ht,gt,xt,Y;if(H){let ie=jn[H];ht=ie.vertexShader,gt=ie.fragmentShader}else ht=M.vertexShader,gt=M.fragmentShader,c.update(M),xt=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let j=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,st=L.isBatchedMesh===!0,kt=!!M.map,ge=!!M.matcap,z=!!B,te=!!M.aoMap,zt=!!M.lightMap,Dt=!!M.bumpMap,_t=!!M.normalMap,re=!!M.displacementMap,St=!!M.emissiveMap,Rt=!!M.metalnessMap,ne=!!M.roughnessMap,ce=M.anisotropy>0,F=M.clearcoat>0,I=M.dispersion>0,W=M.iridescence>0,$=M.sheen>0,tt=M.transmission>0,K=ce&&!!M.anisotropyMap,Mt=F&&!!M.clearcoatMap,ct=F&&!!M.clearcoatNormalMap,Tt=F&&!!M.clearcoatRoughnessMap,wt=W&&!!M.iridescenceMap,nt=W&&!!M.iridescenceThicknessMap,mt=$&&!!M.sheenColorMap,Ft=$&&!!M.sheenRoughnessMap,It=!!M.specularMap,dt=!!M.specularColorMap,Xt=!!M.specularIntensityMap,k=tt&&!!M.transmissionMap,ot=tt&&!!M.thicknessMap,lt=!!M.gradientMap,bt=!!M.alphaMap,it=M.alphaTest>0,Q=!!M.alphaHash,Et=!!M.extensions,Ht=Si;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let pe={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:ht,fragmentShader:gt,defines:M.defines,customVertexShaderID:xt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:st,batchingColor:st&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rs,alphaToCoverage:!!M.alphaToCoverage,map:kt,matcap:ge,envMap:z,envMapMode:z&&B.mapping,envMapCubeUVHeight:O,aoMap:te,lightMap:zt,bumpMap:Dt,normalMap:_t,displacementMap:f&&re,emissiveMap:St,normalMapObjectSpace:_t&&M.normalMapType===jf,normalMapTangentSpace:_t&&M.normalMapType===Ru,metalnessMap:Rt,roughnessMap:ne,anisotropy:ce,anisotropyMap:K,clearcoat:F,clearcoatMap:Mt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Tt,dispersion:I,iridescence:W,iridescenceMap:wt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:It,specularColorMap:dt,specularIntensityMap:Xt,transmission:tt,transmissionMap:k,thicknessMap:ot,gradientMap:lt,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:bt,alphaTest:it,alphaHash:Q,combine:M.combine,mapUv:kt&&_(M.map.channel),aoMapUv:te&&_(M.aoMap.channel),lightMapUv:zt&&_(M.lightMap.channel),bumpMapUv:Dt&&_(M.bumpMap.channel),normalMapUv:_t&&_(M.normalMap.channel),displacementMapUv:re&&_(M.displacementMap.channel),emissiveMapUv:St&&_(M.emissiveMap.channel),metalnessMapUv:Rt&&_(M.metalnessMap.channel),roughnessMapUv:ne&&_(M.roughnessMap.channel),anisotropyMapUv:K&&_(M.anisotropyMap.channel),clearcoatMapUv:Mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(M.sheenRoughnessMap.channel),specularMapUv:It&&_(M.specularMap.channel),specularColorMapUv:dt&&_(M.specularColorMap.channel),specularIntensityMapUv:Xt&&_(M.specularIntensityMap.channel),transmissionMapUv:k&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:bt&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_t||ce),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(kt||bt),fog:!!C,useFog:M.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:at,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:kt&&M.map.isVideoTexture===!0&&jt.getTransfer(M.map.colorSpace)===ae,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&jt.getTransfer(M.emissiveMap.colorSpace)===ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===Ye,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Et&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&M.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)v.push(A),v.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(S(v,M),g(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function g(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=x[M.type],A;if(v){let R=jn[v];A=ld.clone(R.uniforms)}else A=M.uniforms;return A}function b(M,v){let A;for(let R=0,L=u.length;R<L;R++){let C=u[R];if(C.cacheKey===v){A=C,++A.usedTimes;break}}return A===void 0&&(A=new Iy(i,v,M,r),u.push(A)),A}function T(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:E}}function Ly(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,x,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,x,_,m){let p=o(h,f,d,x,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,x,_,m){let p=o(h,f,d,x,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Uy),n.length>1&&n.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Ny(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Dd,i.set(n,[o])):s>=r.length?(o=new Dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Nt};break;case"SpotLight":e={position:new N,direction:new N,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function By(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Oy=0;function zy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ky(i){let t=new Fy,e=By(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Bt,o=new Bt;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,x=0,_=0,m=0,p=0,S=0,g=0,y=0,b=0,T=0,w=0;l.sort(zy);for(let M=0,v=l.length;M<v;M++){let A=l[M],R=A.color,L=A.intensity,C=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=R.r*L,h+=R.g*L,f+=R.b*L;else if(A.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(A.sh.coefficients[P],L);w++}else if(A.isDirectionalLight){let P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let B=A.shadow,O=e.get(A);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=A.shadow.matrix,S++}n.directional[d]=P,d++}else if(A.isSpotLight){let P=t.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(R).multiplyScalar(L),P.distance=C,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,n.spot[_]=P;let B=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,B.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=B.matrix,A.castShadow){let O=e.get(A);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=U,y++}_++}else if(A.isRectAreaLight){let P=t.get(A);P.color.copy(R).multiplyScalar(L),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=P,m++}else if(A.isPointLight){let P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){let B=A.shadow,O=e.get(A);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[x]=O,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=A.shadow.matrix,g++}n.point[x]=P,x++}else if(A.isHemisphereLight){let P=t.get(A);P.skyColor.copy(A.color).multiplyScalar(L),P.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==g||E.numSpotShadows!==y||E.numSpotMaps!==b||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,E.directionalLength=d,E.pointLength=x,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=g,E.numSpotShadows=y,E.numSpotMaps=b,E.numLightProbes=w,n.version=Oy++)}function c(l,u){let h=0,f=0,d=0,x=0,_=0,m=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let g=l[p];if(g.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(g.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(g.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(g.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(g.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),f++}else if(g.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Ld(i){let t=new ky(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ld(i),t.set(s,[a])):r>=o.length?(a=new Ld(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`;function Wy(i,t,e){let n=new or,s=new vt,r=new vt,o=new Ae,a=new Xa({depthPacking:$f}),c=new qa,l={},u=e.maxTextureSize,h={[En]:Ye,[Ye]:En,[Pe]:Pe},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Hy,fragmentShader:Gy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new he;x.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let p=this.type;this.render=function(T,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(bi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=p!==$n&&this.type===$n,C=p===$n&&this.type!==$n;for(let U=0,P=T.length;U<P;U++){let B=T[U],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();if(s.multiply(H),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,O.mapSize.y=r.y)),O.map===null||L===!0||C===!0){let J=this.type!==$n?{minFilter:un,magFilter:un}:{};O.map!==null&&O.map.dispose(),O.map=new Cn(s.x,s.y,J),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let X=O.getViewportCount();for(let J=0;J<X;J++){let at=O.getViewport(J);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),R.viewport(o),O.updateMatrices(B,J),n=O.getFrustum(),y(w,E,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===$n&&S(O,E),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,A)};function S(T,w){let E=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,E,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,E,d,_,null)}function g(T,w,E,M){let v=null,A=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)v=A;else if(v=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=v.uuid,L=w.uuid,C=l[R];C===void 0&&(C={},l[R]=C);let U=C[L];U===void 0&&(U=v.clone(),C[L]=U,w.addEventListener("dispose",b)),v=U}if(v.visible=w.visible,v.wireframe=w.wireframe,M===$n?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let R=i.properties.get(v);R.light=E}return v}function y(T,w,E,M,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let L=t.update(T),C=T.material;if(Array.isArray(C)){let U=L.groups;for(let P=0,B=U.length;P<B;P++){let O=U[P],H=C[O.materialIndex];if(H&&H.visible){let X=g(T,H,M,v);T.onBeforeShadow(i,T,w,E,L,X,O),i.renderBufferDirect(E,null,L,X,T,O),T.onAfterShadow(i,T,w,E,L,X,O)}}}else if(C.visible){let U=g(T,C,M,v);T.onBeforeShadow(i,T,w,E,L,U,null),i.renderBufferDirect(E,null,L,U,T,null),T.onAfterShadow(i,T,w,E,L,U,null)}}let R=T.children;for(let L=0,C=R.length;L<C;L++)y(R[L],w,E,M,v)}function b(T){T.target.removeEventListener("dispose",b);for(let E in l){let M=l[E],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Xy={[ic]:sc,[rc]:cc,[oc]:lc,[ss]:ac,[sc]:ic,[cc]:rc,[lc]:oc,[ac]:ss};function qy(i,t){function e(){let k=!1,ot=new Ae,lt=null,bt=new Ae(0,0,0,0);return{setMask:function(it){lt!==it&&!k&&(i.colorMask(it,it,it,it),lt=it)},setLocked:function(it){k=it},setClear:function(it,Q,Et,Ht,pe){pe===!0&&(it*=Ht,Q*=Ht,Et*=Ht),ot.set(it,Q,Et,Ht),bt.equals(ot)===!1&&(i.clearColor(it,Q,Et,Ht),bt.copy(ot))},reset:function(){k=!1,lt=null,bt.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,lt=null,bt=null,it=null;return{setReversed:function(Q){if(ot!==Q){let Et=t.get("EXT_clip_control");Q?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ot=Q;let Ht=it;it=null,this.setClear(Ht)}},getReversed:function(){return ot},setTest:function(Q){Q?j(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Q){lt!==Q&&!k&&(i.depthMask(Q),lt=Q)},setFunc:function(Q){if(ot&&(Q=Xy[Q]),bt!==Q){switch(Q){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Q}},setLocked:function(Q){k=Q},setClear:function(Q){it!==Q&&(ot&&(Q=1-Q),i.clearDepth(Q),it=Q)},reset:function(){k=!1,lt=null,bt=null,it=null,ot=!1}}}function s(){let k=!1,ot=null,lt=null,bt=null,it=null,Q=null,Et=null,Ht=null,pe=null;return{setTest:function(ie){k||(ie?j(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ie){ot!==ie&&!k&&(i.stencilMask(ie),ot=ie)},setFunc:function(ie,ci,Jn){(lt!==ie||bt!==ci||it!==Jn)&&(i.stencilFunc(ie,ci,Jn),lt=ie,bt=ci,it=Jn)},setOp:function(ie,ci,Jn){(Q!==ie||Et!==ci||Ht!==Jn)&&(i.stencilOp(ie,ci,Jn),Q=ie,Et=ci,Ht=Jn)},setLocked:function(ie){k=ie},setClear:function(ie){pe!==ie&&(i.clearStencil(ie),pe=ie)},reset:function(){k=!1,ot=null,lt=null,bt=null,it=null,Q=null,Et=null,Ht=null,pe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,p=null,S=null,g=null,y=null,b=null,T=null,w=new Nt(0,0,0),E=0,M=!1,v=null,A=null,R=null,L=null,C=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=B>=2);let H=null,X={},J=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),ht=new Ae().fromArray(J),gt=new Ae().fromArray(at);function xt(k,ot,lt,bt){let it=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<lt;Et++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ot+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return Q}let Y={};Y[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ss),Dt(!1),_t(gu),j(i.CULL_FACE),te(bi);function j(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function ut(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ct(k,ot){return h[k]!==ot?(i.bindFramebuffer(k,ot),h[k]=ot,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function st(k,ot){let lt=d,bt=!1;if(k){lt=f.get(ot),lt===void 0&&(lt=[],f.set(ot,lt));let it=k.textures;if(lt.length!==it.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Et=it.length;Q<Et;Q++)lt[Q]=i.COLOR_ATTACHMENT0+Q;lt.length=it.length,bt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(lt)}function kt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let ge={[Oi]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};ge[wf]=i.MIN,ge[Af]=i.MAX;let z={[Ef]:i.ZERO,[Cf]:i.ONE,[Rf]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function te(k,ot,lt,bt,it,Q,Et,Ht,pe,ie){if(k===bi){_===!0&&(ut(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),k!==bf){if(k!==m||ie!==M){if((p!==Oi||y!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,y=Oi),ie)switch(k){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _u:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,g=null,b=null,T=null,w.set(0,0,0),E=0,m=k,M=ie}return}it=it||ot,Q=Q||lt,Et=Et||bt,(ot!==p||it!==y)&&(i.blendEquationSeparate(ge[ot],ge[it]),p=ot,y=it),(lt!==S||bt!==g||Q!==b||Et!==T)&&(i.blendFuncSeparate(z[lt],z[bt],z[Q],z[Et]),S=lt,g=bt,b=Q,T=Et),(Ht.equals(w)===!1||pe!==E)&&(i.blendColor(Ht.r,Ht.g,Ht.b,pe),w.copy(Ht),E=pe),m=k,M=!1}function zt(k,ot){k.side===Pe?ut(i.CULL_FACE):j(i.CULL_FACE);let lt=k.side===Ye;ot&&(lt=!lt),Dt(lt),k.blending===is&&k.transparent===!1?te(bi):te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let bt=k.stencilWrite;a.setTest(bt),bt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),St(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function _t(k){k!==yf?(j(i.CULL_FACE),k!==A&&(k===gu?i.cullFace(i.BACK):k===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),A=k}function re(k){k!==R&&(P&&i.lineWidth(k),R=k)}function St(k,ot,lt){k?(j(i.POLYGON_OFFSET_FILL),(L!==ot||C!==lt)&&(i.polygonOffset(ot,lt),L=ot,C=lt)):ut(i.POLYGON_OFFSET_FILL)}function Rt(k){k?j(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function ne(k){k===void 0&&(k=i.TEXTURE0+U-1),H!==k&&(i.activeTexture(k),H=k)}function ce(k,ot,lt){lt===void 0&&(H===null?lt=i.TEXTURE0+U-1:lt=H);let bt=X[lt];bt===void 0&&(bt={type:void 0,texture:void 0},X[lt]=bt),(bt.type!==k||bt.texture!==ot)&&(H!==lt&&(i.activeTexture(lt),H=lt),i.bindTexture(k,ot||Y[k]),bt.type=k,bt.texture=ot)}function F(){let k=X[H];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(k){ht.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ht.copy(k))}function Ft(k){gt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),gt.copy(k))}function It(k,ot){let lt=l.get(ot);lt===void 0&&(lt=new WeakMap,l.set(ot,lt));let bt=lt.get(k);bt===void 0&&(bt=i.getUniformBlockIndex(ot,k.name),lt.set(k,bt))}function dt(k,ot){let bt=l.get(ot).get(k);c.get(ot)!==bt&&(i.uniformBlockBinding(ot,bt,k.__bindingPointIndex),c.set(ot,bt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,X={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,p=null,S=null,g=null,y=null,b=null,T=null,w=new Nt(0,0,0),E=0,M=!1,v=null,A=null,R=null,L=null,C=null,ht.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ut,bindFramebuffer:Ct,drawBuffers:st,useProgram:kt,setBlending:te,setMaterial:zt,setFlipSided:Dt,setCullFace:_t,setLineWidth:re,setPolygonOffset:St,setScissorTest:Rt,activeTexture:ne,bindTexture:ce,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:W,texImage2D:wt,texImage3D:nt,updateUBOMapping:It,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Tt,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:K,compressedTexSubImage3D:Mt,scissor:mt,viewport:Ft,reset:Xt}}function Yy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,I){return d?new OffscreenCanvas(F,I):Qs("canvas")}function _(F,I,W){let $=1,tt=ce(F);if((tt.width>W||tt.height>W)&&($=W/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let K=Math.floor($*tt.width),Mt=Math.floor($*tt.height);h===void 0&&(h=x(K,Mt));let ct=I?x(K,Mt):h;return ct.width=K,ct.height=Mt,ct.getContext("2d").drawImage(F,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Mt+")."),ct}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(F,I,W,$,tt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let K=I;if(I===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),I===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),I===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),I===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),I===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),I===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),I===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),I===i.RGBA){let Mt=tt?$r:jt.getTransfer($);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=Mt===ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(F,I){let W;return F?I===null||I===Gi||I===hr?W=i.DEPTH24_STENCIL8:I===Wn?W=i.DEPTH32F_STENCIL8:I===lr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Gi||I===hr?W=i.DEPTH_COMPONENT24:I===Wn?W=i.DEPTH_COMPONENT32F:I===lr&&(W=i.DEPTH_COMPONENT16),W}function b(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==un&&F.minFilter!==Vn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function T(F){let I=F.target;I.removeEventListener("dispose",T),E(I),I.isVideoTexture&&u.delete(I)}function w(F){let I=F.target;I.removeEventListener("dispose",w),v(I)}function E(F){let I=n.get(F);if(I.__webglInit===void 0)return;let W=F.source,$=f.get(W);if($){let tt=$[I.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(F),Object.keys($).length===0&&f.delete(W)}n.remove(F)}function M(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let W=F.source,$=f.get(W);delete $[I.__cacheKey],o.memory.textures--}function v(F){let I=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(I.__webglFramebuffer[$]))for(let tt=0;tt<I.__webglFramebuffer[$].length;tt++)i.deleteFramebuffer(I.__webglFramebuffer[$][tt]);else i.deleteFramebuffer(I.__webglFramebuffer[$]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[$])}else{if(Array.isArray(I.__webglFramebuffer))for(let $=0;$<I.__webglFramebuffer.length;$++)i.deleteFramebuffer(I.__webglFramebuffer[$]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let $=0;$<I.__webglColorRenderbuffer.length;$++)I.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[$]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=F.textures;for(let $=0,tt=W.length;$<tt;$++){let K=n.get(W[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(F)}let A=0;function R(){A=0}function L(){let F=A;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),A+=1,F}function C(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function U(F,I){let W=n.get(F);if(F.isVideoTexture&&Rt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let $=F.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,F,I);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+I)}function P(F,I){let W=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Y(W,F,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+I)}function B(F,I){let W=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Y(W,F,I);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+I)}function O(F,I){let W=n.get(F);if(F.version>0&&W.__version!==F.version){j(W,F,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+I)}let H={[Aa]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},X={[un]:i.NEAREST,[Jf]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[fc]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},J={[Qf]:i.NEVER,[rd]:i.ALWAYS,[td]:i.LESS,[Iu]:i.LEQUAL,[ed]:i.EQUAL,[sd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function at(F,I){if(I.type===Wn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Vn||I.magFilter===fc||I.magFilter===go||I.magFilter===Hi||I.minFilter===Vn||I.minFilter===fc||I.minFilter===go||I.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,H[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,H[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,H[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,X[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,X[I.minFilter]),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,J[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===un||I.minFilter!==go&&I.minFilter!==Hi||I.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ht(F,I){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",T));let $=I.source,tt=f.get($);tt===void 0&&(tt={},f.set($,tt));let K=C(I);if(K!==F.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[K].usedTimes++;let Mt=tt[F.__cacheKey];Mt!==void 0&&(tt[F.__cacheKey].usedTimes--,Mt.usedTimes===0&&M(I)),F.__cacheKey=K,F.__webglTexture=tt[K].texture}return W}function gt(F,I,W){return Math.floor(Math.floor(F/W)/I)}function xt(F,I,W,$){let K=F.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,W,$,I.data);else{K.sort((nt,mt)=>nt.start-mt.start);let Mt=0;for(let nt=1;nt<K.length;nt++){let mt=K[Mt],Ft=K[nt],It=mt.start+mt.count,dt=gt(Ft.start,I.width,4),Xt=gt(mt.start,I.width,4);Ft.start<=It+1&&dt===Xt&&gt(Ft.start+Ft.count-1,I.width,4)===dt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++Mt,K[Mt]=Ft)}K.length=Mt+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let nt=0,mt=K.length;nt<mt;nt++){let Ft=K[nt],It=Math.floor(Ft.start/4),dt=Math.ceil(Ft.count/4),Xt=It%I.width,k=Math.floor(It/I.width),ot=dt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Xt,k,ot,lt,W,$,I.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Y(F,I,W){let $=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&($=i.TEXTURE_3D);let tt=ht(F,I),K=I.source;e.bindTexture($,F.__webglTexture,i.TEXTURE0+W);let Mt=n.get(K);if(K.version!==Mt.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let ct=jt.getPrimaries(jt.workingColorSpace),Tt=I.colorSpace===Ti?null:jt.getPrimaries(I.colorSpace),wt=I.colorSpace===Ti||ct===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let nt=_(I.image,!1,s.maxTextureSize);nt=ne(I,nt);let mt=r.convert(I.format,I.colorSpace),Ft=r.convert(I.type),It=g(I.internalFormat,mt,Ft,I.colorSpace,I.isVideoTexture);at($,I);let dt,Xt=I.mipmaps,k=I.isVideoTexture!==!0,ot=Mt.__version===void 0||tt===!0,lt=K.dataReady,bt=b(I,nt);if(I.isDepthTexture)It=y(I.format===fr,I.type),ot&&(k?e.texStorage2D(i.TEXTURE_2D,1,It,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,It,nt.width,nt.height,0,mt,Ft,null));else if(I.isDataTexture)if(Xt.length>0){k&&ot&&e.texStorage2D(i.TEXTURE_2D,bt,It,Xt[0].width,Xt[0].height);for(let it=0,Q=Xt.length;it<Q;it++)dt=Xt[it],k?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,it,It,dt.width,dt.height,0,mt,Ft,dt.data);I.generateMipmaps=!1}else k?(ot&&e.texStorage2D(i.TEXTURE_2D,bt,It,nt.width,nt.height),lt&&xt(I,nt,mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,It,nt.width,nt.height,0,mt,Ft,nt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){k&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,It,Xt[0].width,Xt[0].height,nt.depth);for(let it=0,Q=Xt.length;it<Q;it++)if(dt=Xt[it],I.format!==In)if(mt!==null)if(k){if(lt)if(I.layerUpdates.size>0){let Et=Ou(dt.width,dt.height,I.format,I.type);for(let Ht of I.layerUpdates){let pe=dt.data.subarray(Ht*Et/dt.data.BYTES_PER_ELEMENT,(Ht+1)*Et/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Ht,dt.width,dt.height,1,mt,pe)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,dt.width,dt.height,nt.depth,mt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,It,dt.width,dt.height,nt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,dt.width,dt.height,nt.depth,mt,Ft,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,It,dt.width,dt.height,nt.depth,0,mt,Ft,dt.data)}else{k&&ot&&e.texStorage2D(i.TEXTURE_2D,bt,It,Xt[0].width,Xt[0].height);for(let it=0,Q=Xt.length;it<Q;it++)dt=Xt[it],I.format!==In?mt!==null?k?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,It,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,it,It,dt.width,dt.height,0,mt,Ft,dt.data)}else if(I.isDataArrayTexture)if(k){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,It,nt.width,nt.height,nt.depth),lt)if(I.layerUpdates.size>0){let it=Ou(nt.width,nt.height,I.format,I.type);for(let Q of I.layerUpdates){let Et=nt.data.subarray(Q*it/nt.data.BYTES_PER_ELEMENT,(Q+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,mt,Ft,Et)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ft,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,nt.width,nt.height,nt.depth,0,mt,Ft,nt.data);else if(I.isData3DTexture)k?(ot&&e.texStorage3D(i.TEXTURE_3D,bt,It,nt.width,nt.height,nt.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ft,nt.data)):e.texImage3D(i.TEXTURE_3D,0,It,nt.width,nt.height,nt.depth,0,mt,Ft,nt.data);else if(I.isFramebufferTexture){if(ot)if(k)e.texStorage2D(i.TEXTURE_2D,bt,It,nt.width,nt.height);else{let it=nt.width,Q=nt.height;for(let Et=0;Et<bt;Et++)e.texImage2D(i.TEXTURE_2D,Et,It,it,Q,0,mt,Ft,null),it>>=1,Q>>=1}}else if(Xt.length>0){if(k&&ot){let it=ce(Xt[0]);e.texStorage2D(i.TEXTURE_2D,bt,It,it.width,it.height)}for(let it=0,Q=Xt.length;it<Q;it++)dt=Xt[it],k?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt,Ft,dt):e.texImage2D(i.TEXTURE_2D,it,It,mt,Ft,dt);I.generateMipmaps=!1}else if(k){if(ot){let it=ce(nt);e.texStorage2D(i.TEXTURE_2D,bt,It,it.width,it.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ft,nt)}else e.texImage2D(i.TEXTURE_2D,0,It,mt,Ft,nt);m(I)&&p($),Mt.__version=K.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function j(F,I,W){if(I.image.length!==6)return;let $=ht(F,I),tt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+W);let K=n.get(tt);if(tt.version!==K.__version||$===!0){e.activeTexture(i.TEXTURE0+W);let Mt=jt.getPrimaries(jt.workingColorSpace),ct=I.colorSpace===Ti?null:jt.getPrimaries(I.colorSpace),Tt=I.colorSpace===Ti||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let wt=I.isCompressedTexture||I.image[0].isCompressedTexture,nt=I.image[0]&&I.image[0].isDataTexture,mt=[];for(let Q=0;Q<6;Q++)!wt&&!nt?mt[Q]=_(I.image[Q],!0,s.maxCubemapSize):mt[Q]=nt?I.image[Q].image:I.image[Q],mt[Q]=ne(I,mt[Q]);let Ft=mt[0],It=r.convert(I.format,I.colorSpace),dt=r.convert(I.type),Xt=g(I.internalFormat,It,dt,I.colorSpace),k=I.isVideoTexture!==!0,ot=K.__version===void 0||$===!0,lt=tt.dataReady,bt=b(I,Ft);at(i.TEXTURE_CUBE_MAP,I);let it;if(wt){k&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Xt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){it=mt[Q].mipmaps;for(let Et=0;Et<it.length;Et++){let Ht=it[Et];I.format!==In?It!==null?k?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,0,0,Ht.width,Ht.height,It,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,0,0,Ht.width,Ht.height,It,dt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et,Xt,Ht.width,Ht.height,0,It,dt,Ht.data)}}}else{if(it=I.mipmaps,k&&ot){it.length>0&&bt++;let Q=ce(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt[Q].width,mt[Q].height,It,dt,mt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,mt[Q].width,mt[Q].height,0,It,dt,mt[Q].data);for(let Et=0;Et<it.length;Et++){let pe=it[Et].image[Q].image;k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,0,0,pe.width,pe.height,It,dt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,Xt,pe.width,pe.height,0,It,dt,pe.data)}}else{k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,dt,mt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,It,dt,mt[Q]);for(let Et=0;Et<it.length;Et++){let Ht=it[Et];k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,0,0,It,dt,Ht.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Et+1,Xt,It,dt,Ht.image[Q])}}}m(I)&&p(i.TEXTURE_CUBE_MAP),K.__version=tt.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function ut(F,I,W,$,tt,K){let Mt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),Tt=g(W.internalFormat,Mt,ct,W.colorSpace),wt=n.get(I),nt=n.get(W);if(nt.__renderTarget=I,!wt.__hasExternalTextures){let mt=Math.max(1,I.width>>K),Ft=Math.max(1,I.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,Tt,mt,Ft,I.depth,0,Mt,ct,null):e.texImage2D(tt,K,Tt,mt,Ft,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,tt,nt.__webglTexture,0,re(I)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,tt,nt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(F,I,W){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer){let $=I.depthTexture,tt=$&&$.isDepthTexture?$.type:null,K=y(I.stencilBuffer,tt),Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=re(I);St(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,K,I.width,I.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,K,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,K,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,F)}else{let $=I.textures;for(let tt=0;tt<$.length;tt++){let K=$[tt],Mt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),Tt=g(K.internalFormat,Mt,ct,K.colorSpace),wt=re(I);W&&St(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Tt,I.width,I.height):St(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Tt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(I.depthTexture);$.__renderTarget=I,(!$.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);let tt=$.__webglTexture,K=re(I);if(I.depthTexture.format===$s)St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(I.depthTexture.format===fr)St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(F){let I=n.get(F),W=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let $=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),$){let tt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),I.__depthDisposeCallback=tt}I.__boundDepthTexture=$}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=F.texture.mipmaps;$&&$.length>0?st(I.__webglFramebuffer[0],F):st(I.__webglFramebuffer,F)}else if(W){I.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[$]),I.__webglDepthbuffer[$]===void 0)I.__webglDepthbuffer[$]=i.createRenderbuffer(),Ct(I.__webglDepthbuffer[$],F,!1);else{let tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=I.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else{let $=F.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Ct(I.__webglDepthbuffer,F,!1);else{let tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(F,I,W){let $=n.get(F);I!==void 0&&ut($.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&kt(F)}function z(F){let I=F.texture,W=n.get(F),$=n.get(I);F.addEventListener("dispose",w);let tt=F.textures,K=F.isWebGLCubeRenderTarget===!0,Mt=tt.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=I.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let Tt=0;Tt<I.mipmaps.length;Tt++)W.__webglFramebuffer[ct][Tt]=i.createFramebuffer()}else W.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<I.mipmaps.length;ct++)W.__webglFramebuffer[ct]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,Tt=tt.length;ct<Tt;ct++){let wt=n.get(tt[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&St(F)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){let Tt=tt[ct];W.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);let wt=r.convert(Tt.format,Tt.colorSpace),nt=r.convert(Tt.type),mt=g(Tt.internalFormat,wt,nt,Tt.colorSpace,F.isXRRenderTarget===!0),Ft=re(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),at(i.TEXTURE_CUBE_MAP,I);for(let ct=0;ct<6;ct++)if(I.mipmaps&&I.mipmaps.length>0)for(let Tt=0;Tt<I.mipmaps.length;Tt++)ut(W.__webglFramebuffer[ct][Tt],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt);else ut(W.__webglFramebuffer[ct],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(I)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,Tt=tt.length;ct<Tt;ct++){let wt=tt[ct],nt=n.get(wt),mt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),at(mt,wt),ut(W.__webglFramebuffer,F,wt,i.COLOR_ATTACHMENT0+ct,mt,0),m(wt)&&p(mt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),at(ct,I),I.mipmaps&&I.mipmaps.length>0)for(let Tt=0;Tt<I.mipmaps.length;Tt++)ut(W.__webglFramebuffer[Tt],F,I,i.COLOR_ATTACHMENT0,ct,Tt);else ut(W.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,ct,0);m(I)&&p(ct),e.unbindTexture()}F.depthBuffer&&kt(F)}function te(F){let I=F.textures;for(let W=0,$=I.length;W<$;W++){let tt=I[W];if(m(tt)){let K=S(F),Mt=n.get(tt).__webglTexture;e.bindTexture(K,Mt),p(K),e.unbindTexture()}}}let zt=[],Dt=[];function _t(F){if(F.samples>0){if(St(F)===!1){let I=F.textures,W=F.width,$=F.height,tt=i.COLOR_BUFFER_BIT,K=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(F),ct=I.length>1;if(ct)for(let wt=0;wt<I.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let Tt=F.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let wt=0;wt<I.length;wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let nt=n.get(I[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,tt,i.NEAREST),c===!0&&(zt.length=0,Dt.length=0,zt.push(i.COLOR_ATTACHMENT0+wt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(zt.push(K),Dt.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<I.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let nt=n.get(I[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function re(F){return Math.min(s.maxSamples,F.samples)}function St(F){let I=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Rt(F){let I=o.render.frame;u.get(F)!==I&&(u.set(F,I),F.update())}function ne(F,I){let W=F.colorSpace,$=F.format,tt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==rs&&W!==Ti&&(jt.getTransfer(W)===ae?($!==In||tt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function ce(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=ge,this.setupRenderTarget=z,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=St}function Zy(i,t){function e(n,s=Ti){let r,o=jt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===Su)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Eu)return i.RGB;if(n===In)return i.RGBA;if(n===$s)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===Cu)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===xo||n===_o||n===yo||n===vo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===wc||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===wc)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ie({vertexShader:Jy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,_=typeof XRWebGLBinding<"u",m=new $u,p={},S=e.getContextAttributes(),g=null,y=null,b=[],T=[],w=new vt,E=null,M=new He;M.viewport=new Ae;let v=new He;v.viewport=new Ae;let A=[M,v],R=new nc,L=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=b[Y];return j===void 0&&(j=new ir,b[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=b[Y];return j===void 0&&(j=new ir,b[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=b[Y];return j===void 0&&(j=new ir,b[Y]=j),j.getHandSpace()};function U(Y){let j=T.indexOf(Y.inputSource);if(j===-1)return;let ut=b[j];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,l||o),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<b.length;Y++){let j=T[Y];j!==null&&(T[Y]=null,b[Y].disconnect(j))}L=null,C=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(g),d=null,f=null,h=null,s=null,y=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Ct=null,st=null;S.depth&&(st=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=S.stencil?fr:$s,Ct=S.stencil?hr:Gi);let kt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Cn(f.textureWidth,f.textureHeight,{format:In,type:Gn,depthTexture:new ro(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Cn(d.framebufferWidth,d.framebufferHeight,{format:In,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Y){for(let j=0;j<Y.removed.length;j++){let ut=Y.removed[j],Ct=T.indexOf(ut);Ct>=0&&(T[Ct]=null,b[Ct].disconnect(ut))}for(let j=0;j<Y.added.length;j++){let ut=Y.added[j],Ct=T.indexOf(ut);if(Ct===-1){for(let kt=0;kt<b.length;kt++)if(kt>=T.length){T.push(ut),Ct=kt;break}else if(T[kt]===null){T[kt]=ut,Ct=kt;break}if(Ct===-1)break}let st=b[Ct];st&&st.connect(ut)}}let O=new N,H=new N;function X(Y,j,ut){O.setFromMatrixPosition(j.matrixWorld),H.setFromMatrixPosition(ut.matrixWorld);let Ct=O.distanceTo(H),st=j.projectionMatrix.elements,kt=ut.projectionMatrix.elements,ge=st[14]/(st[10]-1),z=st[14]/(st[10]+1),te=(st[9]+1)/st[5],zt=(st[9]-1)/st[5],Dt=(st[8]-1)/st[0],_t=(kt[8]+1)/kt[0],re=ge*Dt,St=ge*_t,Rt=Ct/(-Dt+_t),ne=Rt*-Dt;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ne),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),st[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ce=ge+Rt,F=z+Rt,I=re-ne,W=St+(Ct-ne),$=te*z/F*ce,tt=zt*z/F*ce;Y.projectionMatrix.makePerspective(I,W,$,tt,ce,F),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,ut=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),R.near=v.near=M.near=j,R.far=v.far=M.far=ut,(L!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,C=R.far),R.layers.mask=Y.layers.mask|6,M.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;let Ct=Y.parent,st=R.cameras;J(R,Ct);for(let kt=0;kt<st.length;kt++)J(st[kt],Ct);st.length===2?X(R,M,v):R.projectionMatrix.copy(M.projectionMatrix),at(Y,R,Ct)};function at(Y,j,ut){ut===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Y){return p[Y]};let ht=null;function gt(Y,j){if(u=j.getViewerPose(l||o),x=j,u!==null){let ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ct=!1;ut.length!==R.cameras.length&&(R.cameras.length=0,Ct=!0);for(let z=0;z<ut.length;z++){let te=ut[z],zt=null;if(d!==null)zt=d.getViewport(te);else{let _t=h.getViewSubImage(f,te);zt=_t.viewport,z===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let Dt=A[z];Dt===void 0&&(Dt=new He,Dt.layers.enable(z),Dt.viewport=new Ae,A[z]=Dt),Dt.matrix.fromArray(te.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(te.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(zt.x,zt.y,zt.width,zt.height),z===0&&(R.matrix.copy(Dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ct===!0&&R.cameras.push(Dt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let z=h.getDepthInformation(ut[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(st&&st.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<ut.length;z++){let te=ut[z].camera;if(te){let zt=p[te];zt||(zt=new oo,p[te]=zt);let Dt=h.getCameraImage(te);zt.sourceTexture=Dt}}}}for(let ut=0;ut<b.length;ut++){let Ct=T[ut],st=b[ut];Ct!==null&&st!==void 0&&st.update(Ct,j,l||o)}ht&&ht(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let xt=new Ud;xt.setAnimationLoop(gt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},xs=new vn,$y=new Bt;function jy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,g,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,g):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),g=S.envMap,y=S.envMapRotation;g&&(m.envMap.value=g,xs.copy(y),xs.x*=-1,xs.y*=-1,xs.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(xs)),m.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,g){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=g*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,g){let y=g.program;n.uniformBlockBinding(S,y)}function l(S,g){let y=s[S.id];y===void 0&&(x(S),y=u(S),s[S.id]=y,S.addEventListener("dispose",m));let b=g.program;n.updateUBOMapping(S,b);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function u(S){let g=h();S.__bindingPointIndex=g;let y=i.createBuffer(),b=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let g=s[S.id],y=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let T=0,w=y.length;T<w;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,v=E.length;M<v;M++){let A=E[M];if(d(A,T,M,b)===!0){let R=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],C=0;for(let U=0;U<L.length;U++){let P=L[U],B=_(P);typeof P=="number"||typeof P=="boolean"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,R+C,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=0,A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=0,A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=0):(P.toArray(A.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,g,y,b){let T=S.value,w=g+"_"+y;if(b[w]===void 0)return typeof T=="number"||typeof T=="boolean"?b[w]=T:b[w]=T.clone(),!0;{let E=b[w];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return b[w]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function x(S){let g=S.uniforms,y=0,b=16;for(let w=0,E=g.length;w<E;w++){let M=Array.isArray(g[w])?g[w]:[g[w]];for(let v=0,A=M.length;v<A;v++){let R=M[v],L=Array.isArray(R.value)?R.value:[R.value];for(let C=0,U=L.length;C<U;C++){let P=L[C],B=_(P),O=y%b,H=O%B.boundary,X=O+H;y+=H,X!==0&&b-X<B.storage&&(y+=b-X),R.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=B.storage}}}let T=y%b;return T>0&&(y+=b-T),S.__size=y,S.__cache={},this}function _(S){let g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=48,g.storage=48):S.isMatrix4?(g.boundary=64,g.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),g}function m(S){let g=S.target;g.removeEventListener("dispose",m);let y=o.indexOf(g.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var bo=class{constructor(t={}){let{canvas:e=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Me;let T=0,w=0,E=null,M=-1,v=null,A=new Ae,R=new Ae,L=null,C=new Nt(0),U=0,P=e.width,B=e.height,O=1,H=null,X=null,J=new Ae(0,0,P,B),at=new Ae(0,0,P,B),ht=!1,gt=new or,xt=!1,Y=!1,j=new Bt,ut=new N,Ct=new Ae,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ge(){return E===null?O:1}let z=n;function te(D,V){return e.getContext(D,V)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",it,!1),z===null){let V="webgl2";if(z=te(V,D),z===null)throw te(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let zt,Dt,_t,re,St,Rt,ne,ce,F,I,W,$,tt,K,Mt,ct,Tt,wt,nt,mt,Ft,It,dt,Xt;function k(){zt=new x_(z),zt.init(),It=new Zy(z,zt),Dt=new u_(z,zt,t,It),_t=new qy(z,zt),Dt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),re=new v_(z),St=new Ly,Rt=new Yy(z,zt,_t,St,Dt,It,re),ne=new f_(y),ce=new g_(y),F=new Ag(z),dt=new c_(z,F),I=new __(z,F,re,dt),W=new b_(z,I,F,re),nt=new M_(z,Dt,Rt),ct=new h_(St),$=new Dy(y,ne,ce,zt,Dt,dt,ct),tt=new jy(y,St),K=new Ny,Mt=new Vy(zt),wt=new a_(y,ne,ce,_t,W,d,c),Tt=new Wy(y,W,Dt),Xt=new Qy(z,re,Dt,_t),mt=new l_(z,zt,re),Ft=new y_(z,zt,re),re.programs=$.programs,y.capabilities=Dt,y.extensions=zt,y.properties=St,y.renderLists=K,y.shadowMap=Tt,y.state=_t,y.info=re}k();let ot=new ju(y,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let D=zt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=zt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(D){D!==void 0&&(O=D,this.setSize(P,B,!1))},this.getSize=function(D){return D.set(P,B)},this.setSize=function(D,V,q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,B=V,e.width=Math.floor(D*O),e.height=Math.floor(V*O),q===!0&&(e.style.width=D+"px",e.style.height=V+"px"),this.setViewport(0,0,D,V)},this.getDrawingBufferSize=function(D){return D.set(P*O,B*O).floor()},this.setDrawingBufferSize=function(D,V,q){P=D,B=V,O=q,e.width=Math.floor(D*q),e.height=Math.floor(V*q),this.setViewport(0,0,D,V)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(J)},this.setViewport=function(D,V,q,Z){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,V,q,Z),_t.viewport(A.copy(J).multiplyScalar(O).round())},this.getScissor=function(D){return D.copy(at)},this.setScissor=function(D,V,q,Z){D.isVector4?at.set(D.x,D.y,D.z,D.w):at.set(D,V,q,Z),_t.scissor(R.copy(at).multiplyScalar(O).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(D){_t.setScissorTest(ht=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(D=!0,V=!0,q=!0){let Z=0;if(D){let G=!1;if(E!==null){let rt=E.texture.format;G=rt===yc||rt===_c||rt===xc}if(G){let rt=E.texture.type,pt=rt===Gn||rt===Gi||rt===lr||rt===hr||rt===pc||rt===mc,At=wt.getClearColor(),yt=wt.getClearAlpha(),Ut=At.r,Ot=At.g,Pt=At.b;pt?(x[0]=Ut,x[1]=Ot,x[2]=Pt,x[3]=yt,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=Ut,_[1]=Ot,_[2]=Pt,_[3]=yt,z.clearBufferiv(z.COLOR,0,_))}else Z|=z.COLOR_BUFFER_BIT}V&&(Z|=z.DEPTH_BUFFER_BIT),q&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),wt.dispose(),K.dispose(),Mt.dispose(),St.dispose(),ne.dispose(),ce.dispose(),W.dispose(),dt.dispose(),Xt.dispose(),$.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Jn),ot.removeEventListener("sessionend",Oh),Ki.stop()};function lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=re.autoReset,V=Tt.enabled,q=Tt.autoUpdate,Z=Tt.needsUpdate,G=Tt.type;k(),re.autoReset=D,Tt.enabled=V,Tt.autoUpdate=q,Tt.needsUpdate=Z,Tt.type=G}function it(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Q(D){let V=D.target;V.removeEventListener("dispose",Q),Et(V)}function Et(D){Ht(D),St.remove(D)}function Ht(D){let V=St.get(D).programs;V!==void 0&&(V.forEach(function(q){$.releaseProgram(q)}),D.isShaderMaterial&&$.releaseShaderCache(D))}this.renderBufferDirect=function(D,V,q,Z,G,rt){V===null&&(V=st);let pt=G.isMesh&&G.matrixWorld.determinant()<0,At=dm(D,V,q,Z,G);_t.setMaterial(Z,pt);let yt=q.index,Ut=1;if(Z.wireframe===!0){if(yt=I.getWireframeAttribute(q),yt===void 0)return;Ut=2}let Ot=q.drawRange,Pt=q.attributes.position,Zt=Ot.start*Ut,le=(Ot.start+Ot.count)*Ut;rt!==null&&(Zt=Math.max(Zt,rt.start*Ut),le=Math.min(le,(rt.start+rt.count)*Ut)),yt!==null?(Zt=Math.max(Zt,0),le=Math.min(le,yt.count)):Pt!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,Pt.count));let Re=le-Zt;if(Re<0||Re===1/0)return;dt.setup(G,Z,At,q,yt);let xe,ue=mt;if(yt!==null&&(xe=F.get(yt),ue=Ft,ue.setIndex(xe)),G.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*ge()),ue.setMode(z.LINES)):ue.setMode(z.TRIANGLES);else if(G.isLine){let Lt=Z.linewidth;Lt===void 0&&(Lt=1),_t.setLineWidth(Lt*ge()),G.isLineSegments?ue.setMode(z.LINES):G.isLineLoop?ue.setMode(z.LINE_LOOP):ue.setMode(z.LINE_STRIP)}else G.isPoints?ue.setMode(z.POINTS):G.isSprite&&ue.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ue.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Lt=G._multiDrawStarts,Se=G._multiDrawCounts,ee=G._multiDrawCount,gn=yt?F.get(yt).bytesPerElement:1,Ls=St.get(Z).currentProgram.getUniforms();for(let xn=0;xn<ee;xn++)Ls.setValue(z,"_gl_DrawID",xn),ue.render(Lt[xn]/gn,Se[xn])}else if(G.isInstancedMesh)ue.renderInstances(Zt,Re,G.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Lt);ue.renderInstances(Zt,Re,Se)}else ue.render(Zt,Re)};function pe(D,V,q){D.transparent===!0&&D.side===Pe&&D.forceSinglePass===!1?(D.side=Ye,D.needsUpdate=!0,jo(D,V,q),D.side=En,D.needsUpdate=!0,jo(D,V,q),D.side=Pe):jo(D,V,q)}this.compile=function(D,V,q=null){q===null&&(q=D),p=Mt.get(q),p.init(V),g.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),D!==q&&D.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Z=new Set;return D.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let rt=G.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let At=rt[pt];pe(At,q,G),Z.add(At)}else pe(rt,q,G),Z.add(rt)}),p=g.pop(),Z},this.compileAsync=function(D,V,q=null){let Z=this.compile(D,V,q);return new Promise(G=>{function rt(){if(Z.forEach(function(pt){St.get(pt).currentProgram.isReady()&&Z.delete(pt)}),Z.size===0){G(D);return}setTimeout(rt,10)}zt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ie=null;function ci(D){ie&&ie(D)}function Jn(){Ki.stop()}function Oh(){Ki.start()}let Ki=new Ud;Ki.setAnimationLoop(ci),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(D){ie=D,ot.setAnimationLoop(D),D===null?Ki.stop():Ki.start()},ot.addEventListener("sessionstart",Jn),ot.addEventListener("sessionend",Oh),this.render=function(D,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(V),V=ot.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,V,E),p=Mt.get(D,g.length),p.init(V),g.push(p),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),gt.setFromProjectionMatrix(j,kn,V.reversedDepth),Y=this.localClippingEnabled,xt=ct.init(this.clippingPlanes,Y),m=K.get(D,S.length),m.init(),S.push(m),ot.enabled===!0&&ot.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&Ll(rt,V,-1/0,y.sortObjects)}Ll(D,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(H,X),kt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,kt&&wt.addToRenderList(m,D),this.info.render.frame++,xt===!0&&ct.beginShadows();let q=p.state.shadowsArray;Tt.render(q,D,V),xt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let rt=V.cameras;if(G.length>0)for(let pt=0,At=rt.length;pt<At;pt++){let yt=rt[pt];kh(Z,G,D,yt)}kt&&wt.render(D);for(let pt=0,At=rt.length;pt<At;pt++){let yt=rt[pt];zh(m,D,yt,yt.viewport)}}else G.length>0&&kh(Z,G,D,V),kt&&wt.render(D),zh(m,D,V);E!==null&&w===0&&(Rt.updateMultisampleRenderTarget(E),Rt.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(y,D,V),dt.resetDefaultState(),M=-1,v=null,g.pop(),g.length>0?(p=g[g.length-1],xt===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ll(D,V,q,Z){if(D.visible===!1)return;if(D.layers.test(V.layers)){if(D.isGroup)q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(V);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||gt.intersectsSprite(D)){Z&&Ct.setFromMatrixPosition(D.matrixWorld).applyMatrix4(j);let pt=W.update(D),At=D.material;At.visible&&m.push(D,pt,At,q,Ct.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||gt.intersectsObject(D))){let pt=W.update(D),At=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ct.copy(D.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ct.copy(pt.boundingSphere.center)),Ct.applyMatrix4(D.matrixWorld).applyMatrix4(j)),Array.isArray(At)){let yt=pt.groups;for(let Ut=0,Ot=yt.length;Ut<Ot;Ut++){let Pt=yt[Ut],Zt=At[Pt.materialIndex];Zt&&Zt.visible&&m.push(D,pt,Zt,q,Ct.z,Pt)}}else At.visible&&m.push(D,pt,At,q,Ct.z,null)}}let rt=D.children;for(let pt=0,At=rt.length;pt<At;pt++)Ll(rt[pt],V,q,Z)}function zh(D,V,q,Z){let G=D.opaque,rt=D.transmissive,pt=D.transparent;p.setupLightsView(q),xt===!0&&ct.setGlobalState(y.clippingPlanes,q),Z&&_t.viewport(A.copy(Z)),G.length>0&&$o(G,V,q),rt.length>0&&$o(rt,V,q),pt.length>0&&$o(pt,V,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function kh(D,V,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Cn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ur:Gn,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let rt=p.state.transmissionRenderTarget[Z.id],pt=Z.viewport||A;rt.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let At=y.getRenderTarget(),yt=y.getActiveCubeFace(),Ut=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(C),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),kt&&wt.render(q);let Ot=y.toneMapping;y.toneMapping=Si;let Pt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),xt===!0&&ct.setGlobalState(y.clippingPlanes,Z),$o(D,q,Z),Rt.updateMultisampleRenderTarget(rt),Rt.updateRenderTargetMipmap(rt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let le=0,Re=V.length;le<Re;le++){let xe=V[le],ue=xe.object,Lt=xe.geometry,Se=xe.material,ee=xe.group;if(Se.side===Pe&&ue.layers.test(Z.layers)){let gn=Se.side;Se.side=Ye,Se.needsUpdate=!0,Vh(ue,q,Z,Lt,Se,ee),Se.side=gn,Se.needsUpdate=!0,Zt=!0}}Zt===!0&&(Rt.updateMultisampleRenderTarget(rt),Rt.updateRenderTargetMipmap(rt))}y.setRenderTarget(At,yt,Ut),y.setClearColor(C,U),Pt!==void 0&&(Z.viewport=Pt),y.toneMapping=Ot}function $o(D,V,q){let Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,rt=D.length;G<rt;G++){let pt=D[G],At=pt.object,yt=pt.geometry,Ut=pt.group,Ot=pt.material;Ot.allowOverride===!0&&Z!==null&&(Ot=Z),At.layers.test(q.layers)&&Vh(At,V,q,yt,Ot,Ut)}}function Vh(D,V,q,Z,G,rt){D.onBeforeRender(y,V,q,Z,G,rt),D.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),G.onBeforeRender(y,V,q,Z,D,rt),G.transparent===!0&&G.side===Pe&&G.forceSinglePass===!1?(G.side=Ye,G.needsUpdate=!0,y.renderBufferDirect(q,V,Z,G,D,rt),G.side=En,G.needsUpdate=!0,y.renderBufferDirect(q,V,Z,G,D,rt),G.side=Pe):y.renderBufferDirect(q,V,Z,G,D,rt),D.onAfterRender(y,V,q,Z,G,rt)}function jo(D,V,q){V.isScene!==!0&&(V=st);let Z=St.get(D),G=p.state.lights,rt=p.state.shadowsArray,pt=G.state.version,At=$.getParameters(D,G.state,rt,V,q),yt=$.getProgramCacheKey(At),Ut=Z.programs;Z.environment=D.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(D.isMeshStandardMaterial?ce:ne).get(D.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&D.envMap===null?V.environmentRotation:D.envMapRotation,Ut===void 0&&(D.addEventListener("dispose",Q),Ut=new Map,Z.programs=Ut);let Ot=Ut.get(yt);if(Ot!==void 0){if(Z.currentProgram===Ot&&Z.lightsStateVersion===pt)return Gh(D,At),Ot}else At.uniforms=$.getUniforms(D),D.onBeforeCompile(At,y),Ot=$.acquireProgram(At,yt),Ut.set(yt,Ot),Z.uniforms=At.uniforms;let Pt=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Pt.clippingPlanes=ct.uniform),Gh(D,At),Z.needsLights=mm(D),Z.lightsStateVersion=pt,Z.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.lightProbe.value=G.state.probe,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.directionalShadowMap.value=G.state.directionalShadowMap,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotShadowMap.value=G.state.spotShadowMap,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMap.value=G.state.pointShadowMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Ot,Z.uniformsList=null,Ot}function Hh(D){if(D.uniformsList===null){let V=D.currentProgram.getUniforms();D.uniformsList=mr.seqWithValue(V.seq,D.uniforms)}return D.uniformsList}function Gh(D,V){let q=St.get(D);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function dm(D,V,q,Z,G){V.isScene!==!0&&(V=st),Rt.resetTextureUnits();let rt=V.fog,pt=Z.isMeshStandardMaterial?V.environment:null,At=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rs,yt=(Z.isMeshStandardMaterial?ce:ne).get(Z.envMap||pt),Ut=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ot=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pt=!!q.morphAttributes.position,Zt=!!q.morphAttributes.normal,le=!!q.morphAttributes.color,Re=Si;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Re=y.toneMapping);let xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=xe!==void 0?xe.length:0,Lt=St.get(Z),Se=p.state.lights;if(xt===!0&&(Y===!0||D!==v)){let nn=D===v&&Z.id===M;ct.setState(Z,D,nn)}let ee=!1;Z.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Se.state.version||Lt.outputColorSpace!==At||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==yt||Z.fog===!0&&Lt.fog!==rt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ct.numPlanes||Lt.numIntersection!==ct.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Ot||Lt.morphTargets!==Pt||Lt.morphNormals!==Zt||Lt.morphColors!==le||Lt.toneMapping!==Re||Lt.morphTargetsCount!==ue)&&(ee=!0):(ee=!0,Lt.__version=Z.version);let gn=Lt.currentProgram;ee===!0&&(gn=jo(Z,V,G));let Ls=!1,xn=!1,zr=!1,Te=gn.getUniforms(),Tn=Lt.uniforms;if(_t.useProgram(gn.program)&&(Ls=!0,xn=!0,zr=!0),Z.id!==M&&(M=Z.id,xn=!0),Ls||v!==D){_t.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Te.setValue(z,"projectionMatrix",D.projectionMatrix),Te.setValue(z,"viewMatrix",D.matrixWorldInverse);let cn=Te.map.cameraPosition;cn!==void 0&&cn.setValue(z,ut.setFromMatrixPosition(D.matrixWorld)),Dt.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Te.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),v!==D&&(v=D,xn=!0,zr=!0)}if(G.isSkinnedMesh){Te.setOptional(z,G,"bindMatrix"),Te.setOptional(z,G,"bindMatrixInverse");let nn=G.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Te.setValue(z,"boneTexture",nn.boneTexture,Rt))}G.isBatchedMesh&&(Te.setOptional(z,G,"batchingTexture"),Te.setValue(z,"batchingTexture",G._matricesTexture,Rt),Te.setOptional(z,G,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",G._indirectTexture,Rt),Te.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",G._colorsTexture,Rt));let wn=q.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&nt.update(G,q,gn),(xn||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,Te.setValue(z,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Tn.envMap.value=yt,Tn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Tn.envMapIntensity.value=V.environmentIntensity),xn&&(Te.setValue(z,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&pm(Tn,zr),rt&&Z.fog===!0&&tt.refreshFogUniforms(Tn,rt),tt.refreshMaterialUniforms(Tn,Z,O,B,p.state.transmissionRenderTarget[D.id]),mr.upload(z,Hh(Lt),Tn,Rt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mr.upload(z,Hh(Lt),Tn,Rt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Te.setValue(z,"center",G.center),Te.setValue(z,"modelViewMatrix",G.modelViewMatrix),Te.setValue(z,"normalMatrix",G.normalMatrix),Te.setValue(z,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let nn=Z.uniformsGroups;for(let cn=0,Ul=nn.length;cn<Ul;cn++){let $i=nn[cn];Xt.update($i,gn),Xt.bind($i,gn)}}return gn}function pm(D,V){D.ambientLightColor.needsUpdate=V,D.lightProbe.needsUpdate=V,D.directionalLights.needsUpdate=V,D.directionalLightShadows.needsUpdate=V,D.pointLights.needsUpdate=V,D.pointLightShadows.needsUpdate=V,D.spotLights.needsUpdate=V,D.spotLightShadows.needsUpdate=V,D.rectAreaLights.needsUpdate=V,D.hemisphereLights.needsUpdate=V}function mm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,V,q){let Z=St.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),St.get(D.texture).__webglTexture=V,St.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,V){let q=St.get(D);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let gm=z.createFramebuffer();this.setRenderTarget=function(D,V=0,q=0){E=D,T=V,w=q;let Z=!0,G=null,rt=!1,pt=!1;if(D){let yt=St.get(D);if(yt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1;else if(yt.__webglFramebuffer===void 0)Rt.setupRenderTarget(D);else if(yt.__hasExternalTextures)Rt.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Pt=D.depthTexture;if(yt.__boundDepthTexture!==Pt){if(Pt!==null&&St.has(Pt)&&(D.width!==Pt.image.width||D.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(D)}}let Ut=D.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(pt=!0);let Ot=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ot[V])?G=Ot[V][q]:G=Ot[V],rt=!0):D.samples>0&&Rt.useMultisampledRTT(D)===!1?G=St.get(D).__webglMultisampledFramebuffer:Array.isArray(Ot)?G=Ot[q]:G=Ot,A.copy(D.viewport),R.copy(D.scissor),L=D.scissorTest}else A.copy(J).multiplyScalar(O).floor(),R.copy(at).multiplyScalar(O).floor(),L=ht;if(q!==0&&(G=gm),_t.bindFramebuffer(z.FRAMEBUFFER,G)&&Z&&_t.drawBuffers(D,G),_t.viewport(A),_t.scissor(R),_t.setScissorTest(L),rt){let yt=St.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,yt.__webglTexture,q)}else if(pt){let yt=V;for(let Ut=0;Ut<D.textures.length;Ut++){let Ot=St.get(D.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,Ot.__webglTexture,q,yt)}}else if(D!==null&&q!==0){let yt=St.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yt.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(D,V,q,Z,G,rt,pt,At=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){_t.bindFramebuffer(z.FRAMEBUFFER,yt);try{let Ut=D.textures[At],Ot=Ut.format,Pt=Ut.type;if(!Dt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=D.width-Z&&q>=0&&q<=D.height-G&&(D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At),z.readPixels(V,q,Z,G,It.convert(Ot),It.convert(Pt),rt))}finally{let Ut=E!==null?St.get(E).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(D,V,q,Z,G,rt,pt,At=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt)if(V>=0&&V<=D.width-Z&&q>=0&&q<=D.height-G){_t.bindFramebuffer(z.FRAMEBUFFER,yt);let Ut=D.textures[At],Ot=Ut.format,Pt=Ut.type;if(!Dt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Zt),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At),z.readPixels(V,q,Z,G,It.convert(Ot),It.convert(Pt),0);let le=E!==null?St.get(E).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,le);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ad(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Zt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(Zt),z.deleteSync(Re),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,V=null,q=0){let Z=Math.pow(2,-q),G=Math.floor(D.image.width*Z),rt=Math.floor(D.image.height*Z),pt=V!==null?V.x:0,At=V!==null?V.y:0;Rt.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pt,At,G,rt),_t.unbindTexture()};let xm=z.createFramebuffer(),_m=z.createFramebuffer();this.copyTextureToTexture=function(D,V,q=null,Z=null,G=0,rt=null){rt===null&&(G!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=G,G=0):rt=0);let pt,At,yt,Ut,Ot,Pt,Zt,le,Re,xe=D.isCompressedTexture?D.mipmaps[rt]:D.image;if(q!==null)pt=q.max.x-q.min.x,At=q.max.y-q.min.y,yt=q.isBox3?q.max.z-q.min.z:1,Ut=q.min.x,Ot=q.min.y,Pt=q.isBox3?q.min.z:0;else{let wn=Math.pow(2,-G);pt=Math.floor(xe.width*wn),At=Math.floor(xe.height*wn),D.isDataArrayTexture?yt=xe.depth:D.isData3DTexture?yt=Math.floor(xe.depth*wn):yt=1,Ut=0,Ot=0,Pt=0}Z!==null?(Zt=Z.x,le=Z.y,Re=Z.z):(Zt=0,le=0,Re=0);let ue=It.convert(V.format),Lt=It.convert(V.type),Se;V.isData3DTexture?(Rt.setTexture3D(V,0),Se=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Rt.setTexture2DArray(V,0),Se=z.TEXTURE_2D_ARRAY):(Rt.setTexture2D(V,0),Se=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let ee=z.getParameter(z.UNPACK_ROW_LENGTH),gn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ls=z.getParameter(z.UNPACK_SKIP_PIXELS),xn=z.getParameter(z.UNPACK_SKIP_ROWS),zr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,xe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ot),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pt);let Te=D.isDataArrayTexture||D.isData3DTexture,Tn=V.isDataArrayTexture||V.isData3DTexture;if(D.isDepthTexture){let wn=St.get(D),nn=St.get(V),cn=St.get(wn.__renderTarget),Ul=St.get(nn.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,cn.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let $i=0;$i<yt;$i++)Te&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(D).__webglTexture,G,Pt+$i),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(V).__webglTexture,rt,Re+$i)),z.blitFramebuffer(Ut,Ot,pt,At,Zt,le,pt,At,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||D.isRenderTargetTexture||St.has(D)){let wn=St.get(D),nn=St.get(V);_t.bindFramebuffer(z.READ_FRAMEBUFFER,xm),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,_m);for(let cn=0;cn<yt;cn++)Te?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wn.__webglTexture,G,Pt+cn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wn.__webglTexture,G),Tn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,rt,Re+cn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,rt),G!==0?z.blitFramebuffer(Ut,Ot,pt,At,Zt,le,pt,At,z.COLOR_BUFFER_BIT,z.NEAREST):Tn?z.copyTexSubImage3D(Se,rt,Zt,le,Re+cn,Ut,Ot,pt,At):z.copyTexSubImage2D(Se,rt,Zt,le,Ut,Ot,pt,At);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Tn?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Se,rt,Zt,le,Re,pt,At,yt,ue,Lt,xe.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Se,rt,Zt,le,Re,pt,At,yt,ue,xe.data):z.texSubImage3D(Se,rt,Zt,le,Re,pt,At,yt,ue,Lt,xe):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,rt,Zt,le,pt,At,ue,Lt,xe.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,rt,Zt,le,xe.width,xe.height,ue,xe.data):z.texSubImage2D(z.TEXTURE_2D,rt,Zt,le,pt,At,ue,Lt,xe);z.pixelStorei(z.UNPACK_ROW_LENGTH,ee),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ls),z.pixelStorei(z.UNPACK_SKIP_ROWS,xn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zr),rt===0&&V.generateMipmaps&&z.generateMipmap(Se),_t.unbindTexture()},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&Rt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Rt.setTextureCube(D,0):D.isData3DTexture?Rt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Rt.setTexture2DArray(D,0):Rt.setTexture2D(D,0),_t.unbindTexture()},this.resetState=function(){T=0,w=0,E=null,_t.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var tv={"-2":["TACO RICO|UP Noodle|YAKITORI STAND IPPON","JUICE STAND BUBBLES","PARIYA|PAPABUBBLE|GARGANTUA","bread -12 -7;fruit -5 -7;cake 2 -7;pot 10 -5;bread -5 0;fruit 3 0;cafe -12 6;cake 11 4"],"-1":["GOURMET MARKET","KINOKUNIYA","GOURMET MARKET","fruit -12 -4;fruit -12 2;bread -6 -7;bread -6 -2;bread -6 3;fruit 1 -7;fruit 1 -2;pot 8 -7;pot 8 -2;fruit 13 4"],1:["RAN'S DONUTS|EN VEDETTE|DEMEL","\u30A8\u30AD\u30E5\u30FC\u30C8 \u30A8\u30C7\u30A3\u30B7\u30E7\u30F3","FRAN\xC7AIS|\xC9CHIR\xC9","cake -13 4;cake -9 -4;bread -3 -4;cake 3 -4;cake 9 -4;cafe 13 5;bread -6 3;cake 6 3"],2:["NIKE|CONVERSE TOKYO","Calvin Klein","EYEVAN|A\u0113sop","shoes -12 -5;shoes -12 5;cloth -4 -6;bag 4 -6;dress -4 1;scent 5 1;scent 13 -2"],3:["sacai|GIVENCHY","BALENCIAGA     /     SAINT LAURENT","Maison Francis Kurkdjian","dress -13 -4;bag -12 6;bag -6 -4;dress 2 -4;cloth 9 -4;shoes -3 3;shoes 4 3;scent 13 4"],4:["TATRAS|BRITISH MADE|New Balance","THE TOKYO","SMITH TEAMAKER","cloth -12 -7;shoes -12 4;bag -5 -4;bag 1 -4;dress 7 -4;cafe 13 -7;cafe 13 0;scent -4 3;lamp 7 5"],5:["LONGCHAMP|kate spade|COACH","\uFF0BQ GOODS","ABC-MART SPORTS|MAKE ART YOUR ZOO","bag -12 -6;bag -12 0;bag -12 6;shoes -5 -6;shoes 1 -6;shoes 6 -6;bag -5 0;shoes 1 0;shoes 7 0;shoes 13 -4;bag 13 5"],6:["SUQQU|POLA|SK-II","\uFF0BQ BEAUTY","FANCL|ReFa|LANC\xD4ME","scent -13 -7;scent -7 -7;scent -1 -7;scent 5 -7;scent 12 -7;scent -13 -1;scent -7 -1;scent -1 -1;scent 5 -1;scent 12 -1;scent -13 5;scent -7 5;scent 6 5;scent 12 5"],7:["\xC9DIFICE et I\xC9NA|PUBLIC TOKYO|PUMA","TOMORROWLAND","ete bijoux","cloth -12 -6;dress -12 2;shoes -12 8;cloth -3 -4;dress 3 -4;bag 12 3;scent 12 9"],8:["JOURNAL STANDARD|KEY TREY","KURA CHIKA by PORTER","UNITED ARROWS","dress -12 -7;cloth -12 0;bag -12 7;bag -4 -6;cloth 3 -6;dress 12 -5;cloth 12 4"],9:["garage SHIBUYA","A&F COUNTRY","TULLY\u2019S COFFEE","plant -13 -7;plant -8 -5;plant -13 0;plant -8 2;plant -12 7;tent 0 -6;shoes 6 -6;cafe 12 1;cafe 12 7;cafe 5 5"],10:["HANDS","\u30CF\u30F3\u30BA    /    HANDS","ocha room ashita ITOEN","pot -13 -6;books -7 -6;lamp -13 0;books -7 0;pot -13 6;lamp -7 6;pot 0 -4;books 6 -4;cafe 13 -6;cafe 13 1;bag 8 6"],11:["\u4E2D\u5DDD\u653F\u4E03\u5546\u5E97","TSUTAYA BOOKSTORE    /    SHARE LOUNGE","\u571F\u5C4B\u9784\u88FD\u9020\u6240|Hori\u2019s Watch","pot -13 2;lamp -13 8;books -12 -8;books -6 -8;books 0 -8;books 6 -8;cafe 12 -8;books -4 -2;books 3 -2;bag 12 -1;sofa 6 6"],12:["TEPPANYAKI 10|\u3068\u308A\u3084\u5E78 NEO|\u3057\u3083\u3076\u3057\u3083\u3076\u3064\u304B\u3060","FOODIES SCRAMBLE     12","\u4E32\u306E\u574A|\u534A\u7B11","sushi -12 -8;cafe -12 -1;cafe -12 6;sushi -4 -4;sushi 3 -4;cafe 13 -5;pot 13 1;cafe 8 6"],13:["La Coquina|PASTA HOUSE|\u3059\u3057\u677E\u6804","FOODIES SCRAMBLE     13","\u3064\u308B\u3068\u3093\u305F\u3093|\u5929\u3077\u3089 \u5929\u5BC5","cafe -12 -7;cafe -12 0;sushi -12 7;plant -7 5;cafe -3 -4;cafe 4 -4;pot 12 -8;cafe 12 1;plant 8 6"],14:["Flying Tiger Copenhagen","SHIBUYA SKY    /    TICKETS","\u304A\u307F\u3084\u3052","pot -13 -6;lamp -13 1;bag -13 7;books -7 -7;gate 5 -7;gate 12 -7;city -5 5;bag 6 5"]};function zd(i,t,e,n,s,r){let o=i.n,a=tv[o];if(!a)return!1;let{box:c,round:l,light:u,ball:h}=e,f=2367780,d=11636829,x=16769702,_=16775921,m=9012612,p=8605493,S=[1,2,6,14].includes(o)?14999250:[4,9,11,13].includes(o)?p:f,g=o<2||o===12||o===13;c(0,5.64,0,36,.16,32,o===13?9460275:o===12?3485487:o===6?14801102:o===10?7819831:15394269);for(let M of[-1,1]){let v=a[M<0?0:2].split("|"),A=27/v.length;v.forEach((R,L)=>{let C=-14+A*(L+.5),U=-M*Math.PI/2;c(M*17.35,2.37,C,.43,4.74,A-.06,S);for(let B=0;B<Math.floor(A*2);B++)c(M*17.08,1.77,C-A/2+B*.5,.11,3.54,.07,d);if(n(t,R,M*17,3.95,C,Math.min(A-.6,7.8),.92,"#262326","#fff5da",U),u(M*17,3.34,C,.16,.06,A-.2,x),o===12||o===13){let B=o===12?3416874:8399653;for(let O=-2;O<=2;O++)c(M*16.86,2.67,C+O*.82,.12,1.22,.79,B);for(let O of[-1,1]){let H=C+O*2.38;l(M*16.77,2.46,H,.51,.94,.51,x);for(let X of[-.5,.5])l(M*16.77,2.46+X,H,.46,.12,.46,f)}return}let P=Math.floor(A/2);for(let B=0;B<P;B++){let O=C-A*.5+1.25+B*1.95;for(let H=0;H<3;H++){c(M*16.77,.59+H*.85,O,.61,.06,1.85,d);for(let X=-2;X<=2;X++)c(M*16.72,.84+H*.85,O+X*.34,.29,.37+.16*Math.sin(X+B+H),.27,[i.tint,_,f,d][(X+2+B+H)%4])}}}),s(M*17.25,0,1.56,29,5)}let b=document.getElementById("sq-photo-"+o),T=b?13:10;if(c(0,2.6,-14.88,35.9,5.2,.56,S),s(0,-15,36,1.1,5),b){let M=new vi().load("data:image/webp;base64,"+b.textContent);M.colorSpace=Me;let v=new Yt(new ve(T,4.35),new se({map:M}));v.position.set(0,2.22,-14.54),t.add(v),n(t,"Photo: Wikipedia user -Wpcpey  /  2019",4.1,.28,-14.42,4.6,.39)}n(t,a[1],0,4.93,-14.4,T,1,"#211f23","#fff6dc");for(let M of[-1,1]){c(M*T*.5,2.53,-14.16,.28,5.06,.72,d);for(let v=0;v<22;v++)c(M*(7+v*.48),2.21,-14.43,.13,4.42,.24,d);n(t,o===1?"SWEETS":o===11?"BOOKS":o===14?"SKY GATE":i.label,M*11.8,2.6,-14.23,5,1.3)}for(let M of a[3].split(";")){let[v,A,R]=M.split(" "),L=+A,C=+R;if(o===6){let U=L<0?_:f;s(L,C,3.73,2.25,1.45),c(L,.52,C,3.7,1.04,2.2,U),u(L,.12,C,3.73,.055,2.24,x),c(L,1.09,C,3.84,.12,2.29,d);for(let P=-6;P<=6;P++){let B=L+P*.25;l(B,1.34,C+.77,.126,.38,.13,[16047326,_,9781843,f][(P+6)%4]),l(B,1.57,C+.77,.081,.09,.081,d)}for(let P of[-1,1])c(L+P*1.77,1.96,C-.66,.055,1.95,.07,d),l(L+P*.94,1.65,C-.26,.73,.055,.73,d),h(L+P*.94,1.98,C-.26,.76,.76,.068,14671599)}else r(v,L,C);if(g&&["cake","fruit","bread","sushi"].includes(v)){for(let P of[-1,1]){for(let B of[-1,1])c(L+P*1.73,1.59,C+B*1.27,.035,.86,.035,d);u(L,1.98,C+P*1.27,3.53,.042,.054,_)}let U=new Yt(new be(3.48,.83,2.54),new se({color:12446207,transparent:!0,opacity:.095,depthWrite:!1}));U.position.set(L,1.6,C),t.add(U)}if(o===6){let U=["BAUM","KANEBO","CLARINS","EST\xC9E LAUDER","ReFa","POLA","RMK","OSAJI","NARS","LANC\xD4ME","SK-II","SHISEIDO","Dior","YSL"][a[3].split(";").indexOf(M)];n(t,U,L,2.82,C-.66,3.47,.53),u(L,3.1,C-.66,3.6,.06,.36,_)}}let w=o===13||o===7?10:-10,E=12.25;if(![-1,1,2,5,6,9,10,11,14].includes(o)){let M=w,v=E;s(M,v,6.4,2.75,3.95);for(let A=0;A<18;A++){let R=.18+A*.187;c(M+A*.34-2.9,R/2,v,.35,R,2.6,m),c(M+A*.34-3.06,R,v,.038,.027,2.6,d)}for(let A of[-1.33,0,1.33])c(M,2.26,v+A,7.02,1,.09,11183522,0,.502),c(M,2.83,v+A,7.05,.1,.14,f,0,.502)}if(o===7||o===8){for(let M of[-1,1]){c(0,.68,5+M*1.83,9,.065,.09,m),c(4.5*M,.68,5,.09,.065,3.72,m);for(let v=-4;v<=4;v+=2)l(v,.35,5+M*1.83,.055,.7,.055,m)}if(s(0,5,9,3.68,1),c(0,.025,5,9,.04,3.6,2499632),o===7)for(let M=0;M<53;M++)h(4.1*Math.sin(M*2.4)-2.8,4.38+.39*Math.cos(M*4),3+1.07*Math.sin(M*3.8),1.46,1.34,1.4,M%3?11780060:14475775)}if(o===8||o===7)for(let M of[-1,1])for(let v=0;v<4;v++)c(4.38*M,.34,3.6+v*.91,.035,.64,.88,m),c(M*(v+.5)*1.08,.34,3.2,1.06,.64,.04,m);if(o===14)for(let M=0;M<3;M++)for(let v=0;v<5;v++)l(3+2.6*M,.53,-4.6+v*1.6,.085,1.06,.085,m),l(3+2.6*M,.06,-4.6+v*1.6,.49,.08,.49,m),v<4&&c(3+2.6*M,.94,-3.8+v*1.6,.04,.13,1.6,3552069);if(o===11)for(let M=-12;M<=12;M+=4){c(M,2,-14.15,3.93,4,.5,p);for(let v=0;v<6;v++){c(M,.36+v*.58,-13.85,3.9,.055,.39,d);for(let A=0;A<28;A++)c(M-1.83+A*.135,.62+v*.58,-13.8,.12,.44+.09*Math.sin(37*A+v),.3,[_,5595763,10048840,p,f][(v+A)%5])}}for(let M=-3;M<=3;M++)for(let v=-3;v<=3;v++)u(M*4.9,5.53,v*4.6,.21,.06,.21,_);if(o===12||o===13||o===-2)for(let M of[-7,0,7]){let v=o===12?2.25:1.18;for(let A=0;A<28;A++){let R=A*Math.PI/14;c(M+v*Math.cos(R),4.77,1+v*Math.sin(R),.12,.13,v*.25,f,-R),A%4===0&&(l(M+v*Math.cos(R),5,1+v*Math.sin(R),.026,1.16,.026,d),h(M+v*Math.cos(R),4.45,1+v*Math.sin(R),.22,.37,.22,x))}}else if(o===3||o===6||o===1)for(let M of[-10,0,10]){c(M,5.28,-2,8,.39,14,_);for(let v of[-1,1])u(M+3.85*v,5,-2,.18,.18,14,_);if(o===1)for(let v=-5;v<=5;v++)c(M,4.88,v-2,8,.1,.1,_,.16*(v%2))}else if(o===4||o===11||o===9)for(let M=-34;M<=34;M++)c(M*.5,5.33,0,.32,.32,31,p);return!0}var ev=`
\u5730\u4E0B\u306E\u5149\u4E95\u6238|prism|lamp|pool|\u8ECC\u9053|69bbce
\u77F3\u306E\u56DE\u5ECA|rock|art|plant|\u53CC\u5CF6|b39783
\u96E8\u97F3\u306E\u5EAD|pool|plant|rock|\u5EAD|549ea8
\u5C0F\u3055\u306A\u8ECA\u4E21\u535A\u7269\u9928|train|desk|books|\u5217|77b86a
\u8857\u306E\u6A21\u578B\u5BA4|city|art|desk|\u5EAD|ce785e
\u6771\u6025\u30D5\u30FC\u30C9\u30B7\u30E7\u30FC\u30A8\u30C3\u30B8|fruit|bread|plant|\u5E02\u5834|83ab55
\u7D00\u30CE\u56FD\u5C4B\u30DE\u30FC\u30B1\u30C3\u30C8|bread|fruit|cafe|\u53CC\u5CF6|bd6e3b
\u30A8\u30AD\u30E5\u30FC\u30C8\u30FB\u6D0B\u83D3\u5B50|cake|bread|fruit|\u5E02\u5834|cb6682
\u9769\u5C0F\u7269\u3068\u30D0\u30C3\u30B0|bag|shoes|cloth|\u53CC\u5CF6|ae7957
\u30B9\u30C8\u30EA\u30FC\u30C8\u30A6\u30A7\u30A2|cloth|shoes|art|\u5217|567bd3
\u30C9\u30EC\u30B9\u30B5\u30ED\u30F3|dress|bag|lamp|\u5EAD|cd889a
\uFF0BQ \u30B0\u30C3\u30BA|shoes|cloth|bag|\u8ECC\u9053|c05b39
\u9999\u308A\u3068\u30B3\u30B9\u30E1|scent|lamp|plant|\u5E02\u5834|bd7bb5
\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3\u3068\u30A2\u30C8\u30EA\u30A6\u30E0|cloth|desk|bag|\u53CC\u5CF6|46647e
\u30A2\u30D1\u30EC\u30EB\u3068\u30D0\u30C3\u30B0|tent|shoes|plant|\u5EAD|588969
\u690D\u7269\u3068\u30A2\u30A6\u30C8\u30C9\u30A2|sofa|lamp|books|\u5217|bf7748
\u30CF\u30F3\u30BA\u3068\u65E5\u672C\u8336|pot|cafe|plant|\u5E02\u5834|458984
\u66F8\u5E97\u3068\u30B7\u30A7\u30A2\u30E9\u30A6\u30F3\u30B8|books|desk|sofa|\u53CC\u5CF6|90704e
\u548C\u98DF\u3068\u8336\u306E\u9593|sushi|pot|cafe|\u5217|be463c
\u5915\u666F\u30C0\u30A4\u30CB\u30F3\u30B0|cafe|cake|sofa|\u5EAD|b87342
\u5C55\u671B\u53D7\u4ED8\u3068\u304A\u307F\u3084\u3052|gate|city|books|\u53CC\u5CF6|476fc3
QWS \u5171\u5275\u30DB\u30FC\u30EB|stage|desk|art|\u5EAD|d39535
\u96F2\u306E\u4F11\u61A9\u5EAD\u5712|plant|pool|sofa|\u8ECC\u9053|4f9386
\u30AA\u30D5\u30A3\u30B9\u30ED\u30D3\u30FC|gate|sofa|plant|\u5EAD|a18a5e
\u88FD\u672C\u5DE5\u623F|books|desk|art|\u5217|a95842
\u5EFA\u7BC9\u8A2D\u8A08\u5BA4|city|desk|rock|\u53CC\u5CF6|6796b6
\u6620\u50CF\u7DE8\u96C6\u5BA4|screen|desk|sofa|\u5EAD|6365b8
\u5BB6\u5177\u30C7\u30B6\u30A4\u30F3\u5BA4|sofa|desk|lamp|\u5E02\u5834|be895c
\u30EC\u30B3\u30FC\u30C9\u5236\u4F5C\u5BA4|vinyl|screen|desk|\u53CC\u5CF6|9e5083
\u5712\u82B8\u7814\u7A76\u5BA4|plant|desk|books|\u5217|72a469
\u4EA4\u901A\u30C7\u30B6\u30A4\u30F3\u5BA4|train|city|desk|\u5EAD|459ca3
\u30A4\u30E9\u30B9\u30C8\u5DE5\u623F|art|lamp|desk|\u8ECC\u9053|db794b
\u7D20\u6750\u30E9\u30A4\u30D6\u30E9\u30EA\u30FC|rock|books|desk|\u5217|a98c73
\u30D7\u30ED\u30C0\u30AF\u30C8\u8A2D\u8A08\u5BA4|lamp|desk|pot|\u53CC\u5CF6|ddab44
\u9999\u6C34\u8ABF\u5408\u5BA4|scent|plant|desk|\u5EAD|bb78b3
\u30DC\u30FC\u30C9\u30B2\u30FC\u30E0\u958B\u767A\u5BA4|game|desk|books|\u5E02\u5834|418179
\u90FD\u5E02\u8A08\u753B\u5BA4|city|screen|desk|\u5217|518cba
\u65C5\u306E\u7DE8\u96C6\u90E8|tent|desk|books|\u53CC\u5CF6|b57846
\u670D\u98FE\u30C7\u30B6\u30A4\u30F3\u5BA4|dress|cloth|desk|\u5E02\u5834|ce6689
\u30B5\u30A6\u30F3\u30C9\u30E9\u30DC|vinyl|desk|lamp|\u8ECC\u9053|765597
\u30D5\u30A9\u30C8\u30B9\u30BF\u30B8\u30AA|art|desk|screen|\u53CC\u5CF6|427596
\u6C34\u3068\u5149\u306E\u7814\u7A76\u5BA4|pool|desk|lamp|\u5EAD|499da9
\u30ED\u30DC\u30C3\u30C8\u5DE5\u623F|bot|desk|screen|\u5217|be6641
\u5929\u4F53\u30B7\u30A2\u30BF\u30FC|orbit|sofa|screen|\u8ECC\u9053|44519a
\u30E9\u30B8\u30AA\u30D6\u30FC\u30B9|screen|vinyl|desk|\u53CC\u5CF6|b85669
\u5F79\u54E1\u4F1A\u8B70\u5BA4|desk|art|sofa|\u5EAD|715344
\u7DD1\u306E\u30EF\u30FC\u30AF\u30E9\u30A6\u30F3\u30B8|plant|sofa|desk|\u5E02\u5834|52836c
\u9244\u9053\u4F01\u753B\u5BA4|train|desk|screen|\u53CC\u5CF6|78a455
\u30C7\u30B8\u30BF\u30EB\u30A2\u30FC\u30C8\u5BA4|prism|desk|art|\u5217|7860cf
\u7A7A\u306E\u56F3\u66F8\u5BA4|books|sofa|desk|\u5EAD|90724b
\u661F\u306E\u30D7\u30EC\u30BC\u30F3\u30DB\u30FC\u30EB|stage|screen|orbit|\u53CC\u5CF6|61519c
\u5C55\u671B\u4E57\u308A\u7D99\u304E\u30ED\u30D3\u30FC|gate|desk|prism|\u8ECC\u9053|367699
\u5C55\u671B\u30AE\u30E3\u30E9\u30EA\u30FC|art|cafe|city|\u5EAD|835fc5
\u5915\u7A7A\u306E\u30D1\u30CE\u30E9\u30DE\u56DE\u5ECA|orbit|prism|sofa|\u5EAD|ce7c59`,tl=ev.trim().split(`
`).map((i,t)=>{let[e,n,s,r,o,a]=i.split("|"),c=t<7?t-7:t-6;return{n:c,name:e,main:n,left:s,right:r,plan:o,tint:parseInt(a,16),label:(c<0?"B"+-c:c)+"F"}});var ke=16771007,Le=2433591,wi=11233605,Qn=14922856,xr=16775660,nv=(...i)=>new N(...i),iv={cake:"P\xC2TISSERIE",fruit:"FRESH MARKET",bread:"BAKERY",shoes:"SHOES",dress:"MAISON",cloth:"STUDIO",bag:"LEATHER",pot:"CERAMICS",desk:"WORKS",sushi:"\u9BA8  \xB7  SUSHI",cafe:"CAF\xC9",books:"BOOKS",plant:"BOTANICA",lamp:"LIGHTING",sofa:"LOUNGE",art:"GALLERY",screen:"CINEMA",scent:"PARFUM",city:"TOKYO",pool:"AQUA",prism:"PRISM",rock:"STONE",orbit:"COSMOS",vinyl:"SOUND"};function ti(i,t,e,n,s,r,o,a="#252132",c="#ffdda0",l=0){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=a,h.fillRect(0,0,u.width,u.height),h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.57+"px system-ui",h.fillStyle=c,h.fillText(t,384,u.height*.49,714);let f=new rn(u);f.colorSpace=Me;let d=new Yt(new ve(r,o),new se({map:f}));d.position.set(e,n,s),d.rotation.y=l,i.add(d)}function kd(i){let t=new Map;function e(s,r,o,a,c,l,u,h,f=0,d=0){t.has(s)||t.set(s,[]);let x=new Bt().makeRotationFromEuler(new vn(0,f,d)).scale(nv(c,l,u)).setPosition(r,o,a);t.get(s).push([x,new Nt(h)])}function n(){for(let[s,r]of t){let o=s==="round"?new hn(.5,.5,1,24):s==="ball"?new Kn(.5,12,8):new be,a=s==="light"?new se:new fn({roughness:.66}),c=new cs(o,a,r.length);r.forEach(([l,u],h)=>{c.setMatrixAt(h,l),c.setColorAt(h,u)}),i.add(c)}}return{finish:n,box:e.bind(null,"box"),light:e.bind(null,"light"),round:e.bind(null,"round"),ball:e.bind(null,"ball")}}function sv(i,t){let e=new we;e.position.set(142,t,93.7),e.rotation.y=Math.PI+.394,i.add(e);let{box:n,light:s,finish:r}=kd(e);n(0,1.9,-.82,7,3.8,2,Le);for(let o=-3;o<=3;o++)n(o,1.55,.2,.92,3.1,.1,Math.abs(o)<2?5256761:11039048),s(o+.46,1.5,.29,.025,3,.04,ke);n(0,3.5,-.32,7.6,.16,3.28,Le),s(0,3.43,1.32,7.5,.06,.03,ke),ti(e,"SHIBUYA  SCRAMBLE  SQUARE",0,3.82,1.32,7.5,.73),ti(e,"1F   \u5165\u53E3   ENTER",0,1.72,.31,2.75,.54),r()}var el=i=>i.mode==="walk"&&(i.y<.15&&Math.hypot(i.x-142,i.z-93.7)<9||i.y>218&&Math.hypot(i.x-156,i.z-122)<23),nl=tl.map(i=>[i.label+"\u3000"+i.name,0,0,0,i.n===1?"\u5165\u53E3":i.n===46?"\u5C55\u671B":""]);function rv(i,t){let e=tl[i],n=e.tint,s=new os,r=[],{box:o,light:a,round:c,ball:l,finish:u}=kd(s),h=e.n>=17&&e.n<45,f=e.n>=45,d=e.n>=45||["orbit","screen","vinyl","prism"].includes(e.main),x=d?3419461:15390654,_=[n,14643801,ke,5868422,15971673,8546451],m=new Mi(16769477,1.65);m.position.set(-5,10,6),s.add(m,new fs(16774636,11902120,1.84)),s.background=new Nt(Le);let p=(g,y,b,T,w)=>r.push({x:g,z:y,w:b/2,d:T/2,h:w});o(0,-.09,0,36,.16,32,Le);for(let g=-9;g<9;g++)for(let y=-8;y<8;y++){let b=Math.abs(g+.5)<1.5;if(e.n>=-2&&e.n<=14){let E=[-2,2,3,6,7,14].includes(e.n)?15131613:13614505,M=[4,8,10,11,13].includes(e.n),A=e.n===-2&&(Math.abs(g+.5)===4.5||y===3)||e.n===6&&Math.abs(g+.5)===3.5?3946806:M&&!b?10051900:e.n===12?9666931:E,R=M?5:e.n===7||e.n===6?4:2;for(let L=0;L<R;L++)for(let C=0;C<(M?1:R);C++){let U=new Nt(A).multiplyScalar(.82+.18*Math.sin(g*33+y*4+L*5+C)**2);e.n===7&&(g*7+y+2*L+C)%5===0&&U.set(5656910),e.n===6&&(g*11+y*9+2*L+C)%13===0&&U.set(9537927),o(2*g+(L+.5)*2/R,-.05,2*y+(M?1:(C+.5)*2/R),2/R-.007,.1,M?1.992:2/R-.007,U)}continue}let T=new Nt(d?4801116:e.n<0?12562077:h?9535354:14600108);T.lerp(new Nt(n),b?.14:h?.35:.05).multiplyScalar(.87+.12*Math.sin(g*75+y*21)**2),o(2*g+1,-.05,2*y+1,1.99,.1,1.99,T)}for(let g of[-1,1]){o(g*18,3,0,.2,6,32,x),(e.n>14||e.n<-2)&&o(g*3,.008,0,.065,.012,32,Qn);for(let y=-12;y<=12;y+=6)o(g*17.7,3,y,.52,6,.62,wi),a(g*17.4,3,y,.06,5.9,.12,ke)}if(o(0,6.06,0,36,.14,32,Le),o(0,3,16,36,6,.22,x),h||f)for(let g=-15;g<=15;g+=3)o(0,5.89,g,36,.2,2.89,f?3420491:12168353),a(0,5.69,g,32,.04,.07,ke);else for(let g=-35;g<=35;g++)o(g*.5,5.87,0,.25,.23,32,d?5457252:wi);for(let g=-15;g<=15;g+=5)a(g,5.71,0,.13,.085,31.6,xr);if(e.n>0){let g=new Yt(new ve(36,7),new Ie({uniforms:{city:{value:t}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D city;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}));g.position.set(0,2.7,-16),s.add(g)}else{o(0,3,-16,36,6,.2,n);for(let g=-34;g<=34;g++)a(g*.5,3,-15.85,.08,2+2*Math.sin(g*.4)+1,.12,ke)}for(let g=-18;g<=18;g+=3)o(g,3,-15.78,.1,6,.14,Le);o(0,.29,-15.7,36,.58,.24,Le),a(0,.61,-15.7,36,.05,.24,ke);for(let g of[-5,0,5]){o(g,1.96,15.7,3.9,3.92,.46,Le);for(let y of[-1,1])o(g+y*.78,1.62,15.44,1.54,3.24,.09,9666681);ti(s,g===0?e.label+"  \uFF5C  "+e.name:"\u2195   ELEVATOR",g,3.58,15.42,3.65,.58,"#241e2a","#ffde89",Math.PI)}function S(g,y,b){let T=["stage","train","gate","screen","tent","desk","cloth","dress"].includes(g),w=T?4.6:3.6;p(y,b,w,2.85,3.6),o(y,.046,b,w+.48,.09,3.22,d?2696247:8413260),a(y,.113,b,w+.16,.05,2.99,ke),o(y,.19,b,w+.18,.14,3,x);let E=(A,R,L,C,U,P,B,O=0,H=0)=>o(y+A,R,b+L,C,U,P,B,O,H),M=(A,R,L,C,U,P,B)=>c(y+A,R,b+L,C,U,P,B),v=(A,R,L,C,U,P,B)=>l(y+A,R,b+L,C,U,P,B);if(g==="plant"||g==="rock"||g==="pool"){M(0,.48,0,2.8,.46,2.8,g==="pool"?5027784:5524553);for(let A=0;A<8;A++){let R=Math.cos(A*2.4),L=Math.sin(A*2.4);if(g==="plant"){M(R*.4,1.35,L*.4,.09,1.65,.09,wi);for(let C=0;C<4;C++)v(R*(.45+C*.18),2.87-C*.39,L*(.45+C*.18),1,.74,1,C%2?4290647:7972957)}else g==="pool"?M(R,1,L,.1,1.2+.6*R,.1,11069679):v(R*.78,1,L*.68,.97,1.4+R,1,A%2?6641766:8877687)}}else if(g==="cloth"||g==="dress"){for(let A of[-1.86,1.86])M(A,1.49,0,.06,2.48,.06,Qn);E(0,2.72,0,3.8,.06,.07,Qn);for(let A=0;A<7;A++){let R=(A-3)*.53,L=_[A%6];M(R,2.58,0,.045,.3,.045,Le),E(R,1.96,0,.34,1,.65,L),E(R,2.23,0,.43,.33,1.02,L),g==="dress"&&M(R,1.23,0,.48,.78,.88,L)}}else if(g==="books"||g==="bag"||g==="shoes"||g==="pot"||g==="scent"){E(0,1.52,0,3.3,2.5,.19,wi);for(let A=0;A<4;A++){let R=.39+A*.6;E(0,R,0,3.45,.08,1.42,wi);for(let L=0;L<6;L++)for(let C of[-1,1]){let U=(L-2.5)*.54,P=_[(L+A)%6],B=C*.39;if(g==="books")for(let O=-1;O<=1;O++)E(U+O*.16,R+.26,B,.14,.38+.08*Math.sin(L+O),.42,_[(O+L+1)%6]);g==="bag"&&(E(U,R+.21,B,.45,.35,.29,P),M(U,R+.39,B,.2,.14,.14,Qn)),g==="shoes"&&(v(U,R+.15,B,.46,.18,.24,P),E(U-.12,R+.23,B,.18,.2,.21,P)),g==="pot"&&(v(U,R+.27,B,.4,.39,.4,P),M(U,R+.48,B,.18,.12,.18,xr)),g==="scent"&&(E(U,R+.22,B,.23,.33,.21,P),M(U,R+.43,B,.12,.1,.12,Qn))}}}else if(["fruit","cake","bread","sushi"].includes(g)){E(0,.68,0,3.3,.86,2.4,n),E(0,1.14,0,3.56,.12,2.6,ke);for(let A=-2;A<=2;A++)for(let R=-1;R<=1;R++){let L=A*.65,C=R*.78;if(M(L,1.23,C,.61,.05,.61,xr),g==="cake"&&(M(L,1.43,C,.51,.36,.51,R?16771012:8535856),v(L,1.69,C,.16,.19,.16,13052225)),g==="bread"&&v(L,1.39,C,.44,.29,.64,12941617),g==="sushi"&&(E(L,1.32,C,.37,.14,.19,xr),E(L,1.44,C,.43,.09,.24,A%2?16748363:13451831)),g==="fruit")for(let U=-1;U<=1;U++)v(L+U*.16,1.42,C+.12*U,.29,.29,.29,[15620167,16104505,8895825][R+1])}}else if(g==="cafe"||g==="desk"||g==="sofa"){for(let A of[-1,1]){let R=A*1.14;if(E(R,.64,0,.83,.64,2.28,n),E(R+A*.35,1.18,0,.22,1.07,2.31,n),g==="sofa")for(let L of[-.72,.72])E(R,1.19,L,.32,.47,.53,ke)}if(M(0,.77,0,.16,1,.16,Le),E(0,1.26,0,1.26,.11,2.36,wi),g==="desk")E(0,1.71,0,.1,.72,1.3,Le),E(0,1.71,0,.12,.59,1.19,7708113);else for(let A of[-.54,.54])M(0,1.46,A,.28,.3,.28,xr)}else if(g==="train"){E(0,1.21,0,4.32,1.4,1.6,11385029),E(0,1,0,4.34,.24,1.66,n);for(let A=-3;A<=3;A++)E(A*.57,1.49,0,.43,.5,1.64,Le);for(let A of[-1.5,1.5])v(A,.51,0,.59,.54,1.43,Le)}else if(g==="orbit"||g==="vinyl"){v(0,1.89,0,1.93,1.93,1.93,g==="vinyl"?Le:n);for(let A=0;A<36;A++){let R=A*Math.PI/18;v(1.62*Math.cos(R),1.9+.64*Math.cos(R),1.15*Math.sin(R),.15,.15,.15,Qn)}g==="vinyl"&&v(0,1.89,0,.71,.71,2.1,15231573)}else if(g==="tent"){for(let A of[-1,1])E(A*.89,1.43,0,.13,3,2.55,n,0,A*.66);E(0,.46,0,2,.37,2.2,ke)}else if(g==="city"||g==="prism"||g==="game")for(let A=-3;A<=3;A++)for(let R=-2;R<=2;R++){let L=g==="game"?.18+(A+R+5)%2*.27:.45+Math.cos(A*13+R*7)**2*2;E(A*.46,.26+L/2,R*.49,.41,L,.42,g==="city"?ke:_[(A+R+5)%6])}else if(g==="bot"){E(0,1.75,0,1.2,1.2,.93,n),E(0,2.77,0,1.66,.76,1.11,xr);for(let A of[-1,1])E(.38*A,.74,0,.42,.97,.54,Le),v(.36*A,2.83,.55,.23,.24,.18,Le),v(.94*A,1.79,0,.55,1.19,.47,Qn)}else if(g==="lamp")for(let A=-1;A<=1;A++)M(A,1.33,0,.07,2.19,.07,Le),M(A,2.23+A*.37,0,.94,.64,.94,ke);else if(g==="gate")E(0,.92,0,4.38,1.29,1.38,wi),E(0,1.63,0,4.54,.16,1.62,ke),ti(s,"INFORMATION",y,1,b+.71,3.53,.62);else if(E(0,1.87,0,T?4.26:3.3,2.67,.24,Le),g==="screen"||g==="stage")ti(s,g==="stage"?"SQUARE   /   TALK":"ON AIR",y,1.9,b+.13,4,1.9,"#462956","#ffdcb8");else for(let A=0;A<10;A++)v(Math.cos(A*4.1),1.85+Math.sin(A*2.4)*.81,.12,.71,.74,.14,_[A%6])}if(!zd(e,s,{box:o,round:c,light:a,ball:l},ti,p,S)){if(e.n===15||e.n===46){let g=document.getElementById("sq-photo-"+e.n);if(g){let y=new vi().load("data:image/webp;base64,"+g.textContent);y.colorSpace=Me;let b=new Yt(new ve(12,4.7),new se({map:y}));b.rotation.y=Math.PI/2,b.position.set(-17.2,2.55,0),s.add(b)}}if(h&&e.n!==17){let g=e.n%2?1:-1,y=e.n%5-2,b=g*(8.4+y*.58),T=8+e.n%4*1.45,w=y*1.28;p(b,w,4.3,T,2),o(b,.84,w,2.65,.16,T,wi);for(let E=0;E<Math.floor(T/2);E++){let M=w-T/2+1+E*2;for(let v of[-1,1])o(b+v,.44,M,.13,.87,.13,Le),o(b+v*1.79,.56,M,.61,.21,.79,n),o(b+v*2.04,1,M,.15,.91,.79,n),o(b+v*.52,1.44,M,.085,.72,1.23,Le),o(b+v*.57,1.44,M,.028,.62,1.13,7706556)}for(let E of[-1,1])S(E===1?e.main:e.left,-g*(6+y*.6),E*5.3+y),S(E===1?e.right:"plant",-g*13,E*5.8-y),S(E===1?"sofa":e.main,g*12,E*10.9);o(-g*10,1.67,0,11,3.32,.25,n),p(-g*10,0,11,.25,3.32),ti(s,e.name,-g*10,2.2,.16,6,.84)}else{let g={\u53CC\u5CF6:[[-4,0],[4,0]],\u5217:[[-5,4],[5,4],[-5,-5],[5,-5]],\u8ECC\u9053:[[0,-3],[-6,3],[6,3]],\u5EAD:[[0,-3]],\u5E02\u5834:[[-4,4],[4,4],[-4,-4],[4,-4]]};for(let[y,b]of g[e.plan])S(e.main,y,b);for(let y of[-1,1]){let b=12*y,T=y<0?e.left:e.right;for(let w of[-7,6]){let E=w===6?T:h?"desk":f?y<0?"sofa":"plant":y<0?e.left:e.right;S(E,b,w);let M=iv[E];if(h||f){f||(o(b,1.39,w-1.8,7,2.78,.13,n),p(b,w-1.8,7,.13,2.78),ti(s,M||e.name,b,2,w-1.72,3,.57));continue}if(e.plan==="\u5E02\u5834"||e.n===12){for(let v=-8;v<=8;v++)o(b+.5*v,3.75,w+2.65,.499,.22,1.68,v%2?ke:n);for(let v=-8;v<=8;v++)o(b+.5*v,3.54,w+3.46,.499,.4,.07,v%2?ke:n)}o(b,4.51,w+2,9,.99,.42,n),ti(s,M||e.name,b,4.51,w+2.23,6,.83,"#"+n.toString(16).padStart(6,"0"),"#ffffff");for(let v of[-4.33,4.33])o(b+v,2.25,w+2,.31,4.54,.45,wi),p(b+v,w+2,.35,.45,4.5);a(b,3.96,w+2,8.5,.07,.41,ke)}if(S(f?"sofa":e.n>15?"plant":e.n<2?"cafe":T,y*8,-11.6),(e.n===11||h||e.n===9)&&S("books",y*13.4,-11.6),(e.n===13||e.n===12||e.n===1)&&S("plant",y*7,11),f)for(let w=0;w<12;w++){let E=3.6+.75*Math.cos(w*.64);c(y*(6+.38*w),E,1,.027,2,.027,Qn),l(y*(6+.38*w),E-1,1,.26,.26,.26,ke)}}}}ti(s,e.label+"     /     "+e.name,0,4.39,-6.9,8.6,1.08);for(let g of[-3.9,3.9])o(g,5.3,-6.95,.03,1.1,.03,Qn);for(let g=-3;g<=3;g++){let y=4.08+.43*Math.sin(g*3.7+i);c(g*.88+6,y,2,.36,.25,.36,Qn),l(g*.88+6,y-.2,2,.32,.34,.32,ke),c(g*.88+6,(6+y)/2,2,.024,6-y,.024,Le)}return u(),{room:s,blocks:r,f:e,index:i}}function Vd(i,t,e,n,s,r){let o,a;sv(t,r);function c(){o&&(t.add(n,s),o.room.traverse(d=>{d.isInstancedMesh&&d.dispose(),d.geometry?.dispose(),d.material?.map&&d.material.map.dispose(),d.material?.dispose()}),a?.dispose(),a=null,o=null)}function l(d,x){c();let _=tl[d].n;if(_>0){a=new Cn(1536,384);let m=new He(39,4,.2,3e3);m.position.set(126,r+_*4.72,87),m.lookAt(0,r+_*3.88,0);let p=e.position.clone();e.position.copy(m.position),i.setRenderTarget(a);try{i.render(t,m)}finally{i.setRenderTarget(null),e.position.copy(p)}}o=rv(d,a?.texture),o.room.add(n,s),Object.assign(x,{x:0,z:10.8,y:0,yaw:0,pitch:.16,heading:Math.PI/2,mode:"walk",vy:0,vx:0,vz:0,pace:0,bank:0,orbit:0})}function u(d,x,_,m,p,S){let g=Math.cos(d.yaw),y=Math.sin(d.yaw),b=x*p/Math.max(1,Math.hypot(_,m)),T=(M,v)=>Math.abs(M)<17&&Math.abs(v)<14.6&&!o.blocks.some(A=>Math.abs(M-A.x)<A.w+.64&&Math.abs(v-A.z)<A.d+.64),w=d.x+(g*_+y*m)*b,E=d.z+(y*_-g*m)*b;T(w,d.z)&&(d.x=w),T(d.x,E)&&(d.z=E),S&&!d.y&&(d.vy=5.9),d.vy-=15*x,d.y=Math.max(0,d.y+d.vy*x),d.y||(d.vy=0)}function h(d,x,_){let m=_?x.portraitAngle:x.yaw,p=_?Math.cos(m):-Math.sin(m),S=_?-Math.sin(m):Math.cos(m),g=_?.71:1.22+x.y,y=_?.16:me.clamp(x.pitch+.13,0,.74),b=_?2.1:Math.min(5.3,x.zoom);for(let T=.12;T<b;T+=.1){let w=x.x+p*T,E=x.z+S*T,M=g+T*y;if(Math.abs(w)>17.52||Math.abs(E)>15.03||M>5.35||o.blocks.some(v=>M<v.h&&Math.abs(w-v.x)<v.w+.14&&Math.abs(E-v.z)<v.d+.14)){b=Math.max(.26,T-.15);break}}d.position.set(x.x+p*b,g+b*y,x.z+S*b),d.lookAt(x.x,g,x.z)}function f(d,x){d.fillStyle="#221e32",d.fillRect(0,0,360,360),d.fillStyle="#52495d",d.fillRect(54,68,252,224),d.fillStyle="#d3a981";for(let{x:_,z:m,w:p,d:S}of o.blocks)d.fillRect(180+7*(_-p),180+7*(m-S),14*p,14*S);d.fillStyle="#ffe3ad",d.fillRect(136,281,88,9),d.save(),d.translate(180+x.x*7,180+x.z*7),d.rotate(x.yaw),d.fillStyle="white",d.beginPath(),d.moveTo(0,-19),d.lineTo(12,13),d.lineTo(0,8),d.lineTo(-12,13),d.fill(),d.restore()}return{enter:l,close:c,move:u,camera:h,mini:f,get current(){return o}}}function Dn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new he,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Hd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let x=Hd(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Hd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new $t(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<e;x++){let _=u.getComponent(f,x);a.setComponent(f+h,x,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var So=[-43,-354],il=[-8.5,-2.05,2.05,8.5],To=[-5.275,5.275],wo=["\u5C71\u624B\u7DDA","\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3"],ov=[9555505,15829798],sl=51.95,Gd=i=>(i%(2*Wi)+2*Wi)%(2*Wi),vs=9,eh=24,Wi=vs+eh,Ue=1.35,Xn=i=>69-.052*i-2.35*Math.exp(-(((i+113)/24)**2)),th=i=>Math.atan((Xn(i+1)-Xn(i-1))/2),_r=(...i)=>new N(...i),ei=10065052,Ms=2237236,av=16762981;function Ao(i,t=!1){let e=[];function n(s,r,o,a,c,l,u,h=0){e.push([new Bt().makeRotationY(h).scale(_r(a,c,l)).setPosition(s,r,o),new Nt(u)])}return n.finish=()=>{let s=t?new se:new fn({roughness:.62,metalness:.22}),r=new cs(new be,s,e.length);return e.forEach(([o,a],c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),i.add(r),r},n}function rl(i,t,e,n,s,r,o,a,c="#fff6dc",l="#171c2b"){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=l,h.fillRect(0,0,768,u.height),h.fillStyle=c,h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.69+"px sans-serif",h.fillText(t,384,u.height*.51,730);let f=new rn(u);f.colorSpace=Me,f.anisotropy=4;let d=new Yt(new ve(r,o),new se({map:f}));d.position.set(e,n,s),d.rotation.y=a,i.add(d)}function cv(i,t,e){let n=new we,s=Ao(n),r=Ao(n,!0),o=ov[i],a=[new we,new we];n.add(...a),n.userData.doors=a;let c=a.map(u=>Ao(u)),l=Ue;s(0,.98,0,2.79,.68,17.7,4342355),s(0,l-.04,0,2.86,.08,17.78,9074035),s(0,3.91,0,2.91,.2,17.84,12170431),s(0,3.79,0,2.78,.055,17.68,16773083);for(let u of[-5.3,5.3]){s(0,4.12,u,1.63,.29,3.15,ei),s(0,4.28,u,1.44,.04,2.86,Ms);for(let h=-6;h<=6;h++)s(0,4.32,u+h*.21,1.32,.035,.065,ei);s(0,.65,u,2.08,.52,3.2,Ms);for(let h of[-1,1])for(let f of[-1,1])s(f*.67,.53,u+h,.19,.63,.74,1381662)}for(let u of[-1,1]){let h=u*1.39;r(u*.65,3.745,0,.16,.05,17.4,16772538),s(u*.84,3.27,0,.04,.042,17.5,ei),s(h,3.61,0,.1,.46,17.77,12501965),r(u*1.448,3.68,0,.025,.115,17.76,o);for(let f of[-8.1,-4.4,0,4.4,8.1]){let d=Math.abs(f)>7?1.56:2.96;s(h,1.54,f,.1,1.17,d,13093840);for(let[x,_,m]of[[1.89,.28,o],[1.69,.115,i?2328417:o]])r(u*1.448,x,f,.025,_,d,m)}for(let f of[-6.6,-2.2,2.2,6.6]){for(let d of[-1,1]){let x=u===e?c[(d+1)/2]:s,_=f+d*.36;x(u*1.48,2.38,_,.052,2.06,.707,11251383),x(u*1.51,2.77,_,.022,.94,.54,Ms),x(u*1.528,2.77,_,.012,.84,.45,5591652),x(u*1.51,1.89,_,.026,.26,.67,o),x(u*1.51,1.69,_,.026,.11,.67,i?2328417:o)}for(let d of[-1,1])s(h,2.72,f+d*.765,.13,1.24,.115,ei)}for(let f of[-4.4,0,4.4]){s(h,2.69,f,.08,1.24,.06,3354939),s(u*1.094,1.72,f,.54,.22,2.72,i?5465714:7510914),s(u*1.29,1.96,f,.12,.46,2.72,i?5994380:7577984);for(let d of[-1,1])s(u*.82,2.32,f+d*1.33,.044,1.86,.044,ei);for(let d=-2;d<=2;d++)s(u*.84,3.135,f+d*.5,.022,.26,.024,5392200),r(u*.84,2.993,f+d*.5,.048,.065,.16,av)}for(let f of[-1,1])s(h,2.7,f*8.52,.12,1.28,.77,ei);rl(n,wo[i],u*1.463,3.46,0,2.24,.34,u*Math.PI/2),u!==t&&(s(0,2.55,u*8.81,2.79,2.5,.12,9144722),s(0,2.43,u*8.89,1.08,2.1,.08,Ms))}if(t){let u=t*8.91;s(0,2.51,u,2.81,2.78,.17,13553364),s(0,2.81,u+t*.103,2.66,1.84,.05,1448230);for(let h of[-1,1])s(h*.63,2.75,u+t*.137,1.18,1.08,.024,3685456),r(h*1.03,3.54,u+t*.145,.33,.11,.03,16775371),r(h*1.11,1.39,u+t*.114,.21,.1,.04,16602694);r(0,1.82,u+t*.132,2.77,.29,.038,o),i&&r(0,1.61,u+t*.132,2.77,.12,.037,1672023),rl(n,wo[i],0,3.5,u+t*.16,1.57,.31,t>0?0:Math.PI,"#ffdf94")}return s.finish(),r.finish(),c.forEach(u=>u.finish()),n}function Wd(i,t,e){let n=new we;n.position.y=sl,i.add(n);let s=Ao(n),r=Ao(n,!0),o=(C,U,P,B,O,H,X)=>s(Xn(P)+C,U,P,B,O,H,X,th(P)),a=[],c=e.getContext("2d");for(let C=-470;C<4;C+=2){o(0,.015,C,21.3,.075,2.04,4801619);for(let U of il){o(U,.073,C,3.18,.07,2.05,6051421);for(let P of[-.68,.68])o(U+P,.193,C,.095,.129,2.025,10000291);for(let P=0;P<3;P++)o(U,.125,C+(P-1)*.667,2.24,.07,.2,3682876);o(U,5.92,C,.033,.031,2.04,Ms),c.fillStyle=U<0?"#a9d756":"#ff9e4b",c.fillRect(2048+4*(Xn(C)+U)-2,2048+4*C-4,4,9)}if((C+470)%30===0){for(let U of[-1,1])o(U*10.46,3.45,C,.19,6.9,.19,ei);for(let U of[6.21,6.89])o(0,U,C,21.16,.106,.11,ei);for(let U=-10;U<=10;U++)o(U,6.55,C,.054,.64,.08,ei);for(let U of il)o(U,6.09,C,.086,.34,.086,Ms)}}for(let C of il){for(let U of[-1,1])o(C+.68*U,.67,1.5,.14,1.02,.27,Ms);o(C,1.13,1.5,1.91,.28,.24,16248541);for(let U of[-1,0,1])o(C+.64*U,1.13,1.5,.32,.29,.25,12924725)}for(let[C,U]of So.entries())for(let[P,B]of To.entries()){let O=Xn(U)+B,H=th(U),X=3.46,J=62,at=new be(X,Ue,J).rotateY(H).translate(O,sl+Ue/2,U);a.push(at),o(B,Ue/2,U,X,Ue,J,6643820),o(B,Ue-.016,U,X,.035,J,11378593);for(let ht of[-1,1])o(B+ht*1.35,Ue+.009,U,.21,.012,J,16627254),o(B+ht*1.687,Ue+.012,U,.065,.014,J,16773089);for(let ht=-30;ht<=30;ht+=2)o(B,Ue+.008,U+ht,X,.009,.02,6642791);for(let ht of[-21,21]){let gt=U+ht;o(B,5.49,gt,3.88,.25,16,4802652);for(let xt of[-1,1])o(B,3.37,gt+5*xt,.19,4.08,.19,ei),r(Xn(gt)+B+xt*1.46,5.32,gt,.1,.06,15.72,16768667,H),rl(n,C?"\u5317\u53E3\u3000NORTH":"\u6E0B \u8C37\u3000Shibuya",Xn(gt)+B,4.49,gt+xt*.07,3.12,.68,H+(xt>0?0:Math.PI))}for(let ht of[-1,1]){let gt=U+30.6*ht;rl(n,wo[P],Xn(gt)+B,.82,gt+ht*.46,3.16,.68,H+(ht>0?0:Math.PI),"#fff",P?"#ae4f19":"#447429")}}t.push(Dn(a)),s.finish(),r.finish();let l=il.map((C,U)=>{let P=U>>1,B=[-1,0,1].map(O=>cv(P,O,U%2?-1:1));return n.add(...B),{u:C,line:P,cars:B,offset:U%2*Wi+P*4}}),u=0,h=null,f=null,d=!1,x=!1;function _(C){u+=C;for(let U of l){h?.train===U&&h.stage!=="ride"&&U.left<1.1&&(U.offset-=C);let P=Gd(u+U.offset),B=P<Wi?0:1,O=P%Wi,H=me.clamp((O-vs)/eh,0,1);U.z=me.lerp(So[B],So[1-B],H*H*(3-2*H)),U.station=O<vs?B:-1,U.from=B,U.left=vs-O,U.cars.forEach((X,J)=>{let at=U.z+(J-1)*18.4,ht=.69*me.smoothstep(Math.min(O,U.left),0,.7);X.userData.doors.forEach((gt,xt)=>gt.position.z=xt?ht:-ht),X.position.set(Xn(at)+U.u,0,at),X.rotation.y=th(at)})}}_(0);let m=document.getElementById("ride");m.onclick=()=>{x=!0};let p=C=>{if(C.mode!=="walk")return null;let U=So.findIndex(O=>Math.abs(C.z-O)<47),P=C.x-Xn(C.z),B=P<0?0:1;return U<0||Math.abs(P)>14||C.y>Ue+.2?null:{station:U,line:B,platform:Math.abs(P-To[B])<1.8&&C.y>1}},S=({station:C,line:U})=>l.filter(P=>P.line===U).map(P=>{let B=Gd(u+P.offset-C*Wi);return{train:P,wait:B<vs-1.15?0:2*Wi-B}}).sort((P,B)=>P.wait-B.wait)[0];function g(C,{station:U,line:P}){C.z=So[U],C.x=Xn(C.z)+To[P],C.y=Ue,C.yaw=U?Math.PI:.05,C.heading=Math.PI/2-C.yaw,C.pitch=.08,C.vx=C.vz=C.vy=C.pace=C.orbit=0,C.brake=!1}function y(){h=f=null,x=d=!1}let b=[-6.6,-2.2,2.2,6.6],T=C=>b.reduce((U,P)=>Math.abs(C-U)<Math.abs(C-P)?U:P),w=0,E=0;function M(C,U,P){let B=P.cars.reduce((J,at)=>Math.abs(J.position.z-C.z)<Math.abs(at.position.z-C.z)?J:at),O=Math.sign(To[U.line]-P.u),H=B.worldToLocal(_r(C.x,sl+Ue,C.z)),X=T(H.z);h={...U,train:P,car:B,side:O,door:X,x:H.x,z:H.z,stage:"enter",route:[[H.x,X],[0,X]]},f=null,C.vx=C.vz=C.vy=C.pace=0}function v(C,U,P,B,O,H){w=E=0,_(U);let X=P||x;if(x=!1,h){let st=h;st.stage==="ride"&&(st.train.station===1-st.station||B&&st.train.station===st.station&&st.train.left>.85?(st.stage="exit",d=!1,st.door=T(st.z),st.route=[[0,st.z],[0,st.door],[st.side*3.22,st.door]]):X&&(d=!d))}else if(f){if(B||X)return y(),!0}else if(X){let st=p(C);if(!st)return!1;if(!st.platform)return g(C,st),!0;f=st,C.pace=0}if(f){let{train:st,wait:kt}=S(f);if(kt)return!0;M(C,f,st)}if(!h)return!1;let J=h,{car:at,train:ht,station:gt}=J,xt=gt?-1:1,Y=J.x,j=J.z;if(J.route.length){let[st,kt]=J.route[0],ge=Math.hypot(st-Y,kt-j);if(!(J.route.length===1)||ht.left<=vs-.7){let te=ge?Math.min(1,U*2.65/ge):1;J.x+=(st-Y)*te,J.z+=(kt-j)*te,te===1&&J.route.shift()}}else{let st=U*2.1*xt/Math.max(1,Math.hypot(O,H));J.x=me.clamp(Y+st*O,-.43,.43),J.z=me.clamp(j-st*H,-6.65,6.65)}let ut=at.localToWorld(_r(J.x,Ue,J.z));C.x=ut.x,C.z=ut.z,C.y=Ue,C.yaw=(gt?Math.PI:0)-at.rotation.y;let Ct=_r(J.x-Y,0,J.z-j).applyQuaternion(at.quaternion);return w=Ct.x,E=Ct.z,!J.route.length&&J.stage==="exit"?(C.yaw=ht.station?Math.PI:.05,C.pitch=.08,C.orbit=0,C.brake=!1,y()):J.route.length||(J.stage="ride"),!0}function A(C,U){if(!h)return!1;let{car:P,station:B,stage:O,side:H,door:X,x:J,z:at,route:ht}=h,gt=B?-1:1,xt=(Y,j,ut)=>P.localToWorld(_r(Y,j,ut));return d?(C.position.copy(xt(4.4,10.6,gt*22)),C.lookAt(xt(0,2.6,-gt*6))):O!=="ride"&&ht.length===1?(C.position.copy(xt(-H*.88,Ue+1.14,X+gt*1.25)),C.lookAt(xt(H*Math.max(.12,Math.abs(J)*.66),Ue+.68,X))):O==="enter"?(C.position.copy(xt(H*3.3,Ue+1.52,at+gt*2.6)),C.lookAt(xt(H*2.25,Ue+.68,at))):(C.position.copy(xt(-.57,Ue+1.12,me.clamp(at+gt*2.48,-8.51,8.51))),C.lookAt(xt(J*.65,Ue+.66,at))),U.position.copy(C.position),!0}function R(C,U){let P=h||f||p(C);if(m.hidden=!P||!!h&&h.stage!=="ride",h&&h.stage!=="ride"){document.getElementById("hint").textContent=wo[P.line]+(h.stage==="enter"?"\u3000\u4E57\u8ECA\u4E2D":"\u3000\u964D\u8ECA\u4E2D");return}if(!P)return;let B=!U&&matchMedia("(pointer:coarse)").matches,O=U?"L1":B?"":"F",H=wo[P.line],X=P.station?"\u6E0B\u8C37":"\u5317\u53E3",J=Math.ceil(h?h.train.left+eh:S(P).wait);m.textContent=(O?O+"\u3000":"")+(h?d?"\u8ECA\u5185\u3092\u898B\u308B":"\u8ECA\u5916\u3092\u898B\u308B":f?"\u4E57\u8ECA\u5F85\u3061\u3092\u3084\u3081\u308B":P.platform?"\u4E57\u8ECA\u3059\u308B":"\u30DB\u30FC\u30E0\u3078"),document.getElementById("hint").textContent=H+"\u3000"+(h?X+"\u307E\u3067 "+J+"\u79D2\u3000"+(U?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF":B?"\u5DE6\u30D1\u30C3\u30C9":"WASD")+"\u3067\u8ECA\u5185\u79FB\u52D5":P.platform?J?"\u5230\u7740\u307E\u3067 "+J+"\u79D2"+(f?"\u30FB\u4E57\u8ECA\u5F85\u3061":""):X+"\u884C\u304D \u505C\u8ECA\u4E2D":P.station?"\u5317\u53E3\u30DB\u30FC\u30E0":"\u6E0B\u8C37\u99C5\u30DB\u30FC\u30E0")}function L(C,U,P){let B=p(C);if(B?.platform){let{train:O,wait:H}=S(B);if(!H&&O.left<vs-.65)for(let X of O.cars){let J=X.worldToLocal(_r(C.x,sl+Ue,C.z)),at=(U-C.x-Math.tan(X.rotation.y)*(P-C.z))*Math.sign(To[B.line]-O.u);if(Math.abs(J.x)<1.99&&Math.abs(J.z-T(J.z))<.51&&at>Math.max(.001,.12*Math.abs(P-C.z))){M(C,B,O);return}}}if(!(C.y>4.32||C.mode==="climb"||C.mode==="mantle"))for(let O of l){if(Math.abs(C.z-O.z)>28)continue;let H=O.cars[Math.max(0,Math.min(2,1+Math.round((C.z-O.z)/18.4)))],X=H.position.x+Math.tan(H.rotation.y)*(C.z-H.position.z);Math.abs(C.x-X)<1.81&&(C.x=X+(C.x<X?-1.81:1.81))}}return{update:v,camera:A,hud:R,reset:y,separate:L,get dx(){return w},get dz(){return E},get passenger(){return h},get riding(){return!!h},get waiting(){return!!f},get trains(){return l}}}var Eo=[["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9",6.3,14.2,-.23,"\u521D\u671F\u4F4D\u7F6E"],["\u30BB\u30F3\u30BF\u30FC\u8857\u5165\u53E3",-23,-27.5,-.785],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u4E2D\u592E",-91,-69,-1.32],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u5965",-220,-126,-1.1],["SHIBUYA109 \u524D",-45,-5,-1.55],["\u6E0B\u8C37\u30D5\u30AF\u30E9\u30B9\u524D",42,165,-2.14],["\u30B5\u30AF\u30E9\u30B9\u30C6\u30FC\u30B8\u524D",51,188,2.68],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2",156,122,2.56,"\u5C4B\u4E0A"],["\u6E0B\u8C37\u99C5\u30FB\u5C71\u624B\u7DDA",65.96,-43,.052,"\u30DB\u30FC\u30E0"],["\u6E0B\u8C37\u99C5\u30FB\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3",76.51,-43,.052,"\u30DB\u30FC\u30E0"],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2 \u5165\u53E3",139,87,2.748,"1F"]];function Xd(i){let t=document.getElementById("travel"),e=t.querySelector("h2"),n=t.querySelector("section"),s=t.querySelector("p"),r=0,o=!1,a=[];function c(_){let m=a[(_+a.length)%a.length];m.focus({preventScroll:!0}),m.scrollIntoView({block:"nearest"})}function l(_,m,p){let S=document.createElement("button");if(S.textContent=_,S.type="button",S.onclick=m,p){let g=document.createElement("span");g.textContent=p,S.append(g)}n.append(S),a.push(S)}function u(){t.close(),i(null)}function h(_,m,p){o=!1,n.replaceChildren(),a=[],e.textContent="\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3000"+_[m][0],s.textContent="\u30B2\u30FC\u30E0\u7528\u306B\u518D\u69CB\u6210\u3057\u305F\u9928\u5185\u3067\u3059";function S(g,y,b){l(g,()=>{t.close(),p(y)},b)}l("\u3053\u306E\u968E\u306B\u6B8B\u308B",u),S("1F\u304B\u3089\u5916\u3078",-1),S("\u5C4B\u4E0A\u3078",_.length),m+1<_.length&&S("\u2191 "+_[m+1][0],m+1,"\u4E0A\u306E\u968E"),m>0&&S("\u2193 "+_[m-1][0],m-1,"\u4E0B\u306E\u968E"),_.forEach(([g],y)=>S(g,y,m===y?"\u73FE\u5728\u968E":"")),t.classList.add("lift"),t.showModal(),c(0),t.scrollTop=0}function f(_){t.classList.remove("lift"),o=_,n.replaceChildren(),a=[];let m=Eo[r][0];e.textContent=_?r===0?"\u521D\u671F\u4F4D\u7F6E\u306B\u623B\u308A\u307E\u3059\u304B\uFF1F":m+(Eo[r][4]==="\u5C4B\u4E0A"?"\u306E\u5C4B\u4E0A":"")+"\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F":"\u3069\u3053\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F",s.textContent=_&&r===0?"\u79FB\u52D5\u5148\u3000\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":matchMedia("(pointer:coarse)").matches?_?"\u79FB\u52D5\u5148\u3092\u78BA\u8A8D\u3057\u3066\u30BF\u30C3\u30D7":"\u884C\u304D\u5148\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304F\u3060\u3055\u3044":"\u65B9\u5411\u30AD\u30FC\u3067\u9078\u629E\u3000\xD7 \u6C7A\u5B9A\u3000\u25CB \u623B\u308B\u3000\uFF5C\u3000Enter / Esc",_?(l("\u9078\u3073\u76F4\u3059",()=>f(!1)),l("\u79FB\u52D5\u3059\u308B",()=>{t.close(),i(r)})):(Eo.forEach(([p,,,,S],g)=>l(p,()=>{r=g,f(!0)},S)),l("\u79FB\u52D5\u305B\u305A\u306B\u623B\u308B",u)),t.open||t.showModal(),c(_?0:r)}let d=()=>o?f(!1):u();t.oncancel=_=>{_.preventDefault(),d()};function x(_){let m=a.indexOf(document.activeElement);_==="back"?d():_==="cancel"?u():_==="choose"?a[m]?.click():_&&c(m+_)}return{elevator:h,open:()=>{r=0,f(!1)},input:x,get active(){return t.open}}}var qd=Math.pow(2,-24),ol=Symbol("SKIP_GENERATION");function lv(i){return i.index?i.index.count:i.attributes.position.count}function dn(i){return lv(i)/3}function uv(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Yd(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=uv(e,n);i.setIndex(new $t(s,1));for(let r=0;r<e;r++)s[r]=r}}function nh(i,t){let e=dn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function ih(i,t){if(!i.groups||!i.groups.length)return nh(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function Zd(i,t){let e=dn(i),n=ih(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function al(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,x=-1/0,_=-1/0,m=-1/0;for(let p=t*6,S=(t+e)*6;p<S;p+=6){let g=i[p+0],y=i[p+1],b=g-y,T=g+y;b<r&&(r=b),T>c&&(c=T),g<h&&(h=g),g>x&&(x=g);let w=i[p+2],E=i[p+3],M=w-E,v=w+E;M<o&&(o=M),v>l&&(l=v),w<f&&(f=w),w>_&&(_=w);let A=i[p+4],R=i[p+5],L=A-R,C=A+R;L<a&&(a=L),C>u&&(u=C),A<d&&(d=A),A>m&&(m=A)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=x,s[4]=_,s[5]=m}function Jd(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=dn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let x=d*3,_=d*6,m=x+0,p=x+1,S=x+2;r&&(m=r[m],p=r[p],S=r[S]),a||(m=m*h+u,p=p*h+u,S=S*h+u);for(let g=0;g<3;g++){let y,b,T;a?(y=s[f[g]](m),b=s[f[g]](p),T=s[f[g]](S)):(y=l[m+g],b=l[p+g],T=l[S+g]);let w=y;b<w&&(w=b),T<w&&(w=T);let E=y;b>E&&(E=b),T>E&&(E=T);let M=(E-w)/2,v=g*2;c[_+v+0]=w+M,c[_+v+1]=M+(Math.abs(w)+M)*qd}}return c}function fe(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function sh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function rh(i,t){t.set(i)}function oh(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Co(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function yr(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Ai=32,fv=(i,t)=>i.candidate-t.candidate,Xi=new Array(Ai).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),cl=new Float32Array(6);function jd(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=sh(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=sh(i),o!==-1&&(a=dv(e,n,s,o));else if(r===2){let c=yr(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/Ai;if(s<Ai/4){let p=[...Xi];p.length=s;let S=0;for(let y=u;y<h;y+=6,S++){let b=p[S];b.candidate=e[y+2*f],b.count=0;let{bounds:T,leftCacheBounds:w,rightCacheBounds:E}=b;for(let M=0;M<3;M++)E[M]=1/0,E[M+3]=-1/0,w[M]=1/0,w[M+3]=-1/0,T[M]=1/0,T[M+3]=-1/0;Co(y,e,T)}p.sort(fv);let g=s;for(let y=0;y<g;y++){let b=p[y];for(;y+1<g&&p[y+1].candidate===b.candidate;)p.splice(y+1,1),g--}for(let y=u;y<h;y+=6){let b=e[y+2*f];for(let T=0;T<g;T++){let w=p[T];b>=w.candidate?Co(y,e,w.rightCacheBounds):(Co(y,e,w.leftCacheBounds),w.count++)}}for(let y=0;y<g;y++){let b=p[y],T=b.count,w=s-b.count,E=b.leftCacheBounds,M=b.rightCacheBounds,v=0;T!==0&&(v=yr(E)/c);let A=0;w!==0&&(A=yr(M)/c);let R=1+1.25*(v*T+A*w);R<l&&(o=f,l=R,a=b.candidate)}}else{for(let g=0;g<Ai;g++){let y=Xi[g];y.count=0,y.candidate=d+m+g*m;let b=y.bounds;for(let T=0;T<3;T++)b[T]=1/0,b[T+3]=-1/0}for(let g=u;g<h;g+=6){let T=~~((e[g+2*f]-d)/m);T>=Ai&&(T=Ai-1);let w=Xi[T];w.count++,Co(g,e,w.bounds)}let p=Xi[Ai-1];rh(p.bounds,p.rightCacheBounds);for(let g=Ai-2;g>=0;g--){let y=Xi[g],b=Xi[g+1];oh(y.bounds,b.rightCacheBounds,y.rightCacheBounds)}let S=0;for(let g=0;g<Ai-1;g++){let y=Xi[g],b=y.count,T=y.bounds,E=Xi[g+1].rightCacheBounds;b!==0&&(S===0?rh(T,cl):oh(T,cl,cl)),S+=b;let M=0,v=0;S!==0&&(M=yr(cl)/c);let A=s-S;A!==0&&(v=yr(E)/c);let R=1+1.25*(M*S+v*A);R<l&&(o=f,l=R,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function dv(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var vr=class{constructor(){this.boundingData=new Float32Array(6)}};function Qd(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function tp(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function Ee(i,t){return t[i+15]===65535}function Ne(i,t){return t[i+6]}function Be(i,t){return t[i+14]}function Ge(i){return i+8}function We(i,t){return t[i+6]}function ll(i,t){return t[i+7]}var ep,Ro,ul,np,pv=Math.pow(2,32);function hl(i){return"count"in i?1:1+hl(i.left)+hl(i.right)}function ip(i,t,e){return ep=new Float32Array(e),Ro=new Uint32Array(e),ul=new Uint16Array(e),np=new Uint8Array(e),ah(i,t)}function ah(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)ep[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;np.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Ee(l,ul)||(Ro[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Ro[e+6]=o,ul[n+14]=a,ul[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=ah(i+32,o),l/4>pv)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Ro[e+6]=l/4,l=ah(l,a),Ro[e+7]=c,l}}function mv(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function gv(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,x=u?tp:Qd,_=dn(f),m=new Float32Array(6),p=!1,S=new vr;return al(t,e,n,S.boundingData,m),y(S,e,n,m),S;function g(b){l&&l(b/_)}function y(b,T,w,E=null,M=0){if(!p&&M>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||M>=r)return g(T+w),b.offset=T,b.count=w,b;let v=jd(b.boundingData,E,t,T,w,c);if(v.axis===-1)return g(T+w),b.offset=T,b.count=w,b;let A=x(h,d,t,T,w,v);if(A===T||A===T+w)g(T+w),b.offset=T,b.count=w;else{b.splitAxis=v.axis;let R=new vr,L=T,C=A-T;b.left=R,al(t,L,C,R.boundingData,m),y(R,L,C,m,M+1);let U=new vr,P=A,B=w-C;b.right=U,al(t,P,B,U.boundingData,m),y(U,P,B,m,M+1)}return b}}function sp(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=mv(e,t.useSharedArrayBuffer),Zd(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||Yd(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=nh(e,t.range),r=Jd(e,null,s[0].offset,s[0].count),o=t.indirect?s:ih(e,t.range);i._roots=o.map(a=>{let c=gv(i,r,a.offset,a.count,t),l=hl(c),u=new n(32*l);return ip(0,c,u),u})}var pn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};pn.prototype.setFromBox=(function(){let i=new N;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var wS=(function(){let i=new pn;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})();var xv=(function(){let i=new N,t=new N,e=new N;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(c),d=u.dot(u),x=e.dot(c),m=c.dot(c)*d-f*f,p,S;m!==0?p=(h*f-x*d)/m:p=0,S=(h+p*f)/d,o.x=p,o.y=S}})(),Po=(function(){let i=new vt,t=new N,e=new N;return function(s,r,o,a){xv(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),rp=(function(){let i=new N,t=new N,e=new ln,n=new on;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let _=o.getPlane(e);if(Math.abs(_.distanceToPoint(c))<=a){let p=_.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var _v=["x","y","z"],Ei=1e-15,op=Ei*Ei;function Ln(i){return Math.abs(i)<Ei}var Ze=class extends Qe{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new pn),this.points=[this.a,this.b,this.c],this.plane=new ln,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new on,this.needsUpdate=!0}intersectsSphere(t){return rp(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],x=o[3];d.subVectors(n,t),x.setFromPoints(d,s);let _=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<Ei?m<Ei||p<Ei?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<Ei?p<Ei?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Ei&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Ze.prototype.closestPointToSegment=(function(){let i=new N,t=new N,e=new on;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),Po(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();Ze.prototype.intersectsTriangle=(function(){let i=new Ze,t=new pn,e=new pn,n=new N,s=new N,r=new N,o=new N,a=new on,c=new on,l=new N,u=new vt,h=new vt;function f(g,y,b,T){let w=n;!g.isDegenerateIntoPoint&&!g.isDegenerateIntoSegment?w.copy(g.plane.normal):w.copy(y.plane.normal);let E=g.satBounds,M=g.satAxes;for(let R=1;R<4;R++){let L=E[R],C=M[R];if(t.setFromPoints(C,y.points),L.isSeparated(t)||(o.copy(w).cross(C),t.setFromPoints(o,g.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}let v=y.satBounds,A=y.satAxes;for(let R=1;R<4;R++){let L=v[R],C=A[R];if(t.setFromPoints(C,g.points),L.isSeparated(t)||(o.crossVectors(w,C),t.setFromPoints(o,g.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}return b&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(g,y,b,T,w,E,M,v,A,R,L){let C=M/(M-v);R.x=T+(w-T)*C,L.start.subVectors(y,g).multiplyScalar(C).add(g),C=M/(M-A),R.y=T+(E-T)*C,L.end.subVectors(b,g).multiplyScalar(C).add(g)}function x(g,y,b,T,w,E,M,v,A,R,L){if(w>0)d(g.c,g.a,g.b,T,y,b,A,M,v,R,L);else if(E>0)d(g.b,g.a,g.c,b,y,T,v,M,A,R,L);else if(v*A>0||M!=0)d(g.a,g.b,g.c,y,b,T,M,v,A,R,L);else if(v!=0)d(g.b,g.a,g.c,b,y,T,v,M,A,R,L);else if(A!=0)d(g.c,g.a,g.b,T,y,b,A,M,v,R,L);else return!0;return!1}function _(g,y,b,T){let w=y.degenerateSegment,E=g.plane.distanceToPoint(w.start),M=g.plane.distanceToPoint(w.end);return Ln(E)?Ln(M)?f(g,y,b,T):(b&&(b.start.copy(w.start),b.end.copy(w.start)),g.containsPoint(w.start)):Ln(M)?(b&&(b.start.copy(w.end),b.end.copy(w.end)),g.containsPoint(w.end)):g.plane.intersectLine(w,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),g.containsPoint(n)):!1}function m(g,y,b){let T=y.a;return Ln(g.plane.distanceToPoint(T))&&g.containsPoint(T)?(b&&(b.start.copy(T),b.end.copy(T)),!0):!1}function p(g,y,b){let T=g.degenerateSegment,w=y.a;return T.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<op?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function S(g,y,b,T){if(g.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let w=g.degenerateSegment,E=y.degenerateSegment,M=s,v=r;w.delta(M),E.delta(v);let A=n.subVectors(E.start,w.start),R=M.x*v.y-M.y*v.x;if(Ln(R))return!1;let L=(A.x*v.y-A.y*v.x)/R,C=-(M.x*A.y-M.y*A.x)/R;if(L<0||L>1||C<0||C>1)return!1;let U=w.start.z+M.z*L,P=E.start.z+v.z*C;return Ln(U-P)?(b&&(b.start.copy(w.start).addScaledVector(M,L),b.end.copy(w.start).addScaledVector(M,L)),!0):!1}else return y.isDegenerateIntoPoint?p(g,y,b):_(y,g,b,T);else{if(g.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(g.a)<op?(b&&(b.start.copy(g.a),b.end.copy(g.a)),!0):!1:y.isDegenerateIntoSegment?p(y,g,b):m(y,g,b);if(y.isDegenerateIntoPoint)return m(g,y,b);if(y.isDegenerateIntoSegment)return _(g,y,b,T)}}return function(y,b=null,T=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(i.copy(y),i.update(),y=i);let w=S(this,y,b,T);if(w!==void 0)return w;let E=this.plane,M=y.plane,v=M.distanceToPoint(this.a),A=M.distanceToPoint(this.b),R=M.distanceToPoint(this.c);Ln(v)&&(v=0),Ln(A)&&(A=0),Ln(R)&&(R=0);let L=v*A,C=v*R;if(L>0&&C>0)return!1;let U=E.distanceToPoint(y.a),P=E.distanceToPoint(y.b),B=E.distanceToPoint(y.c);Ln(U)&&(U=0),Ln(P)&&(P=0),Ln(B)&&(B=0);let O=U*P,H=U*B;if(O>0&&H>0)return!1;s.copy(E.normal),r.copy(M.normal);let X=s.cross(r),J=0,at=Math.abs(X.x),ht=Math.abs(X.y);ht>at&&(at=ht,J=1),Math.abs(X.z)>at&&(J=2);let xt=_v[J],Y=this.a[xt],j=this.b[xt],ut=this.c[xt],Ct=y.a[xt],st=y.b[xt],kt=y.c[xt];if(x(this,Y,j,ut,L,C,v,A,R,u,a))return f(this,y,b,T);if(x(y,Ct,st,kt,O,H,U,P,B,h,c))return f(this,y,b,T);if(u.y<u.x){let ge=u.y;u.y=u.x,u.x=ge,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let ge=h.y;h.y=h.x,h.x=ge,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(c.start):b.start.copy(a.start),h.y<u.y?b.end.copy(c.end):b.end.copy(a.end)),!0)}})();Ze.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ze.prototype.distanceToTriangle=(function(){let i=new N,t=new N,e=["a","b","c"],n=new on,s=new on;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],x=o[d];this.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(x));let _=this[d];o.closestPointToPoint(_,i),f=_.distanceToSquared(i),f<u&&(u=f,a&&a.copy(_),c&&c.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let x=0;x<3;x++){let _=e[x],m=e[(x+1)%3];s.set(o[_],o[m]),Po(n,s,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var De=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Bt,this.invMatrix=new Bt,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new pn),this.alignedSatBounds=new Array(3).fill().map(()=>new pn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};De.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();De.prototype.intersectsBox=(function(){let i=new pn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();De.prototype.intersectsTriangle=(function(){let i=new Ze,t=new Array(3),e=new pn,n=new pn,s=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],x=c[f];if(e.setFromPoints(x,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],x=u[f];if(e.setFromPoints(x,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let x=0;x<4;x++){let _=u[x];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();De.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();De.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();De.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new on),e=new Array(12).fill().map(()=>new on),n=new N,s=new N;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,x=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(h,f);let S=p.distanceToSquared(s);if(S<x&&(x=S,c&&c.copy(p),l&&l.copy(s),S<u))return Math.sqrt(S)}let _=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let S=0;S<=1;S++){let g=(m+1)%3,y=(m+2)%3,b=p<<g|S<<y,T=1<<m|p<<g|S<<y,w=d[b],E=d[T];t[_].set(w,E);let v=i[m],A=i[g],R=i[y],L=e[_],C=L.start,U=L.end;C[v]=h[v],C[A]=p?h[A]:f[A],C[R]=S?h[R]:f[A],U[v]=f[v],U[A]=p?h[A]:f[A],U[R]=S?h[R]:f[A],_++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let S=0;S<=1;S++){s.x=m?f.x:h.x,s.y=p?f.y:h.y,s.z=S?f.z:h.z,this.closestPointToPoint(s,n);let g=s.distanceToSquared(n);if(g<x&&(x=g,c&&c.copy(n),l&&l.copy(s),g<u))return Math.sqrt(g)}for(let m=0;m<12;m++){let p=t[m];for(let S=0;S<12;S++){let g=e[S];Po(p,g,n,s);let y=n.distanceToSquared(s);if(y<x&&(x=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(x)}})();var qi=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var ch=class extends qi{constructor(){super(()=>new Ze)}},an=new ch;var lh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Qt=new lh;var Yi,br,Mr=[],dl=new qi(()=>new ye);function ap(i,t,e,n,s,r){Yi=dl.getPrimitive(),br=dl.getPrimitive(),Mr.push(Yi,br),Qt.setBuffer(i._roots[t]);let o=uh(0,i.geometry,e,n,s,r);Qt.clearBuffer(),dl.releasePrimitive(Yi),dl.releasePrimitive(br),Mr.pop(),Mr.pop();let a=Mr.length;return a>0&&(br=Mr[a-1],Yi=Mr[a-2]),o}function uh(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=Qt,u=i*2;if(Ee(u,c)){let f=Ne(i,l),d=Be(u,c);return fe(i,a,Yi),n(f,d,!1,o,r+i,Yi)}else{let v=function(R){let{uint16Array:L,uint32Array:C}=Qt,U=R*2;for(;!Ee(U,L);)R=Ge(R),U=R*2;return Ne(R,C)},A=function(R){let{uint16Array:L,uint32Array:C}=Qt,U=R*2;for(;!Ee(U,L);)R=We(R,C),U=R*2;return Ne(R,C)+Be(U,L)},f=Ge(i),d=We(i,l),x=f,_=d,m,p,S,g;if(s&&(S=Yi,g=br,fe(x,a,S),fe(_,a,g),m=s(S),p=s(g),p<m)){x=d,_=f;let R=m;m=p,p=R,S=g}S||(S=Yi,fe(x,a,S));let y=Ee(x*2,c),b=e(S,y,m,o+1,r+x),T;if(b===2){let R=v(x),C=A(x)-R;T=n(R,C,!0,o+1,r+x,S)}else T=b&&uh(x,t,e,n,s,r,o+1);if(T)return!0;g=br,fe(_,a,g);let w=Ee(_*2,c),E=e(g,w,p,o+1,r+_),M;if(E===2){let R=v(_),C=A(_)-R;M=n(R,C,!0,o+1,r+_,g)}else M=E&&uh(_,t,e,n,s,r,o+1);return!!M}}var Do=new N,fh=new N;function cp(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Do.copy(t).clamp(u.min,u.max),Do.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,Do);let f=t.distanceToSquared(Do);return f<a&&(fh.copy(Do),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(fh):e.point=fh.clone(),e.distance=l,e.faceIndex=c,e}var pl=parseInt("180")>=169,vv=parseInt("180")<=161,bs=new N,Ss=new N,Ts=new N,ml=new vt,gl=new vt,xl=new vt,lp=new N,up=new N,hp=new N,Lo=new N;function Mv(i,t,e,n,s,r,o,a){let c;if(r===Ye?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==Pe,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function bv(i,t,e,n,s,r,o,a,c,l,u){bs.fromBufferAttribute(t,r),Ss.fromBufferAttribute(t,o),Ts.fromBufferAttribute(t,a);let h=Mv(i,bs,Ss,Ts,Lo,c,l,u);if(h){if(n){ml.fromBufferAttribute(n,r),gl.fromBufferAttribute(n,o),xl.fromBufferAttribute(n,a),h.uv=new vt;let d=Qe.getInterpolation(Lo,bs,Ss,Ts,ml,gl,xl,h.uv);pl||(h.uv=d)}if(s){ml.fromBufferAttribute(s,r),gl.fromBufferAttribute(s,o),xl.fromBufferAttribute(s,a),h.uv1=new vt;let d=Qe.getInterpolation(Lo,bs,Ss,Ts,ml,gl,xl,h.uv1);pl||(h.uv1=d),vv&&(h.uv2=h.uv1)}if(e){lp.fromBufferAttribute(e,r),up.fromBufferAttribute(e,o),hp.fromBufferAttribute(e,a),h.normal=new N;let d=Qe.getInterpolation(Lo,bs,Ss,Ts,lp,up,hp,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),pl||(h.normal=d)}let f={a:r,b:o,c:a,normal:new N,materialIndex:0};if(Qe.getNormal(bs,Ss,Ts,f.normal),h.face=f,h.faceIndex=r,pl){let d=new N;Qe.getBarycoord(Lo,bs,Ss,Ts,d),h.barycoord=d}}return h}function Sr(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:x,uv1:_}=i.attributes,m=bv(e,f,d,x,_,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function de(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function fp(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)Sr(c,t,e,u,r,o,a)}function dp(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Sr(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function pp(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,de(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function mp(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let _=f*2;if(a[_+15]===65535){let p=o[f+6],S=a[_+14],g=1/0,y=1/0,b=1/0,T=-1/0,w=-1/0,E=-1/0;for(let M=3*p,v=3*(p+S);M<v;M++){let A=n[M],R=s.getX(A),L=s.getY(A),C=s.getZ(A);R<g&&(g=R),R>T&&(T=R),L<y&&(y=L),L>w&&(w=L),C<b&&(b=C),C>E&&(E=C)}return c[f+0]!==g||c[f+1]!==y||c[f+2]!==b||c[f+3]!==T||c[f+4]!==w||c[f+5]!==E?(c[f+0]=g,c[f+1]=y,c[f+2]=b,c[f+3]=T,c[f+4]=w,c[f+5]=E,!0):!1}else{let p=f+8,S=o[f+6],g=p+d,y=S+d,b=x,T=!1,w=!1;t?b||(T=t.has(g),w=t.has(y),b=!T&&!w):(T=!0,w=!0);let E=b||T,M=b||w,v=!1;E&&(v=h(p,d,b));let A=!1;M&&(A=h(S,d,b));let R=v||A;if(R)for(let L=0;L<3;L++){let C=p+L,U=S+L,P=c[C],B=c[C+3],O=c[U],H=c[U+3];c[f+L]=P<O?P:O,c[f+L+3]=B>H?B:H}return R}}}function Un(i,t,e,n,s){let r,o,a,c,l,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,x=e.origin.x,_=e.origin.y,m=e.origin.z,p=t[i],S=t[i+3],g=t[i+1],y=t[i+3+1],b=t[i+2],T=t[i+3+2];return h>=0?(r=(p-x)*h,o=(S-x)*h):(r=(S-x)*h,o=(p-x)*h),f>=0?(a=(g-_)*f,c=(y-_)*f):(a=(y-_)*f,c=(g-_)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(b-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(b-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function gp(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;Sr(c,t,e,f,r,o,a)}}function xp(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Sr(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function _p(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),de(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function yp(i,t,e,n,s,r,o){Qt.setBuffer(i._roots[t]),dh(0,i,e,n,s,r,o),Qt.clearBuffer()}function dh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Qt,u=i*2;if(Ee(u,c)){let f=Ne(i,l),d=Be(u,c);fp(t,e,n,f,d,s,r,o)}else{let f=Ge(i);Un(f,a,n,r,o)&&dh(f,t,e,n,s,r,o);let d=We(i,l);Un(d,a,n,r,o)&&dh(d,t,e,n,s,r,o)}}var Sv=["x","y","z"];function vp(i,t,e,n,s,r){Qt.setBuffer(i._roots[t]);let o=ph(0,i,e,n,s,r);return Qt.clearBuffer(),o}function ph(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=Qt,l=i*2;if(Ee(l,a)){let h=Ne(i,c),f=Be(l,a);return dp(t,e,n,h,f,s,r)}else{let h=ll(i,c),f=Sv[h],x=n.direction[f]>=0,_,m;x?(_=Ge(i),m=We(i,c)):(_=We(i,c),m=Ge(i));let S=Un(_,o,n,s,r)?ph(_,t,e,n,s,r):null;if(S){let b=S.point[f];if(x?b<=o[m+h]:b>=o[m+h+3])return S}let y=Un(m,o,n,s,r)?ph(m,t,e,n,s,r):null;return S&&y?S.distance<=y.distance?S:y:S||y||null}}var _l=new ye,Tr=new Ze,wr=new Ze,Uo=new Bt,Mp=new De,yl=new De;function bp(i,t,e,n){Qt.setBuffer(i._roots[t]);let s=mh(0,i,e,n);return Qt.clearBuffer(),s}function mh(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qt,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Mp.set(e.boundingBox.min,e.boundingBox.max,n),s=Mp),Ee(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,_=Ne(i,a),m=Be(c,o);if(Uo.copy(n).invert(),e.boundsTree)return fe(i,r,yl),yl.matrix.copy(Uo),yl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>yl.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let g=_*3,y=(m+_)*3;g<y;g+=3)if(de(wr,g,h,f),wr.needsUpdate=!0,S.intersectsTriangle(wr))return!0;return!1}});{let p=dn(e);for(let S=_*3,g=(m+_)*3;S<g;S+=3){de(Tr,S,h,f),Tr.a.applyMatrix4(Uo),Tr.b.applyMatrix4(Uo),Tr.c.applyMatrix4(Uo),Tr.needsUpdate=!0;for(let y=0,b=p*3;y<b;y+=3)if(de(wr,y,d,x),wr.needsUpdate=!0,Tr.intersectsTriangle(wr))return!0}}}else{let u=i+8,h=a[i+6];return fe(u,r,_l),!!(s.intersectsBox(_l)&&mh(u,t,e,n,s)||(fe(h,r,_l),s.intersectsBox(_l)&&mh(h,t,e,n,s)))}}var vl=new Bt,gh=new De,No=new De,Tv=new N,wv=new N,Av=new N,Ev=new N;function Sp(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),gh.set(t.boundingBox.min,t.boundingBox.max,e),gh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=an.getPrimitive(),d=an.getPrimitive(),x=Tv,_=wv,m=null,p=null;s&&(m=Av,p=Ev);let S=1/0,g=null,y=null;return vl.copy(e).invert(),No.matrix.copy(vl),i.shapecast({boundsTraverseOrder:b=>gh.distanceToBox(b),intersectsBounds:(b,T,w)=>w<S&&w<o?(T&&(No.min.copy(b.min),No.max.copy(b.max),No.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>No.distanceToBox(E),intersectsBounds:(E,M,v)=>v<S&&v<o,intersectsRange:(E,M)=>{for(let v=E,A=E+M;v<A;v++){de(d,3*v,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=b,L=b+T;R<L;R++){de(f,3*R,l,c),f.needsUpdate=!0;let C=f.distanceToTriangle(d,x,m);if(C<S&&(_.copy(x),p&&p.copy(m),S=C,g=R,y=v),C<r)return!0}}}});{let w=dn(t);for(let E=0,M=w;E<M;E++){de(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let v=b,A=b+T;v<A;v++){de(f,3*v,l,c),f.needsUpdate=!0;let R=f.distanceToTriangle(d,x,m);if(R<S&&(_.copy(x),p&&p.copy(m),S=R,g=v,y=E),R<r)return!0}}}}}),an.releasePrimitive(f),an.releasePrimitive(d),S===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=S,n.faceIndex=g,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(vl),_.applyMatrix4(vl),s.distance=_.sub(s.point).length(),s.faceIndex=y),n)}function Tp(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let _=f*2;if(a[_+15]===65535){let p=o[f+6],S=a[_+14],g=1/0,y=1/0,b=1/0,T=-1/0,w=-1/0,E=-1/0;for(let M=p,v=p+S;M<v;M++){let A=3*i.resolveTriangleIndex(M);for(let R=0;R<3;R++){let L=A+R;L=n?n[L]:L;let C=s.getX(L),U=s.getY(L),P=s.getZ(L);C<g&&(g=C),C>T&&(T=C),U<y&&(y=U),U>w&&(w=U),P<b&&(b=P),P>E&&(E=P)}}return c[f+0]!==g||c[f+1]!==y||c[f+2]!==b||c[f+3]!==T||c[f+4]!==w||c[f+5]!==E?(c[f+0]=g,c[f+1]=y,c[f+2]=b,c[f+3]=T,c[f+4]=w,c[f+5]=E,!0):!1}else{let p=f+8,S=o[f+6],g=p+d,y=S+d,b=x,T=!1,w=!1;t?b||(T=t.has(g),w=t.has(y),b=!T&&!w):(T=!0,w=!0);let E=b||T,M=b||w,v=!1;E&&(v=h(p,d,b));let A=!1;M&&(A=h(S,d,b));let R=v||A;if(R)for(let L=0;L<3;L++){let C=p+L,U=S+L,P=c[C],B=c[C+3],O=c[U],H=c[U+3];c[f+L]=P<O?P:O,c[f+L+3]=B>H?B:H}return R}}}function wp(i,t,e,n,s,r,o){Qt.setBuffer(i._roots[t]),xh(0,i,e,n,s,r,o),Qt.clearBuffer()}function xh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Qt,u=i*2;if(Ee(u,c)){let f=Ne(i,l),d=Be(u,c);gp(t,e,n,f,d,s,r,o)}else{let f=Ge(i);Un(f,a,n,r,o)&&xh(f,t,e,n,s,r,o);let d=We(i,l);Un(d,a,n,r,o)&&xh(d,t,e,n,s,r,o)}}var Cv=["x","y","z"];function Ap(i,t,e,n,s,r){Qt.setBuffer(i._roots[t]);let o=_h(0,i,e,n,s,r);return Qt.clearBuffer(),o}function _h(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=Qt,l=i*2;if(Ee(l,a)){let h=Ne(i,c),f=Be(l,a);return xp(t,e,n,h,f,s,r)}else{let h=ll(i,c),f=Cv[h],x=n.direction[f]>=0,_,m;x?(_=Ge(i),m=We(i,c)):(_=We(i,c),m=Ge(i));let S=Un(_,o,n,s,r)?_h(_,t,e,n,s,r):null;if(S){let b=S.point[f];if(x?b<=o[m+h]:b>=o[m+h+3])return S}let y=Un(m,o,n,s,r)?_h(m,t,e,n,s,r):null;return S&&y?S.distance<=y.distance?S:y:S||y||null}}var Ml=new ye,Ar=new Ze,Er=new Ze,Fo=new Bt,Ep=new De,bl=new De;function Cp(i,t,e,n){Qt.setBuffer(i._roots[t]);let s=yh(0,i,e,n);return Qt.clearBuffer(),s}function yh(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qt,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Ep.set(e.boundingBox.min,e.boundingBox.max,n),s=Ep),Ee(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,_=Ne(i,a),m=Be(c,o);if(Fo.copy(n).invert(),e.boundsTree)return fe(i,r,bl),bl.matrix.copy(Fo),bl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>bl.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let g=_,y=m+_;g<y;g++)if(de(Er,3*t.resolveTriangleIndex(g),h,f),Er.needsUpdate=!0,S.intersectsTriangle(Er))return!0;return!1}});{let p=dn(e);for(let S=_,g=m+_;S<g;S++){let y=t.resolveTriangleIndex(S);de(Ar,3*y,h,f),Ar.a.applyMatrix4(Fo),Ar.b.applyMatrix4(Fo),Ar.c.applyMatrix4(Fo),Ar.needsUpdate=!0;for(let b=0,T=p*3;b<T;b+=3)if(de(Er,b,d,x),Er.needsUpdate=!0,Ar.intersectsTriangle(Er))return!0}}}else{let u=i+8,h=a[i+6];return fe(u,r,Ml),!!(s.intersectsBox(Ml)&&yh(u,t,e,n,s)||(fe(h,r,Ml),s.intersectsBox(Ml)&&yh(h,t,e,n,s)))}}var Sl=new Bt,vh=new De,Bo=new De,Rv=new N,Iv=new N,Pv=new N,Dv=new N;function Rp(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),vh.set(t.boundingBox.min,t.boundingBox.max,e),vh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=an.getPrimitive(),d=an.getPrimitive(),x=Rv,_=Iv,m=null,p=null;s&&(m=Pv,p=Dv);let S=1/0,g=null,y=null;return Sl.copy(e).invert(),Bo.matrix.copy(Sl),i.shapecast({boundsTraverseOrder:b=>vh.distanceToBox(b),intersectsBounds:(b,T,w)=>w<S&&w<o?(T&&(Bo.min.copy(b.min),Bo.max.copy(b.max),Bo.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:E=>Bo.distanceToBox(E),intersectsBounds:(E,M,v)=>v<S&&v<o,intersectsRange:(E,M)=>{for(let v=E,A=E+M;v<A;v++){let R=w.resolveTriangleIndex(v);de(d,3*R,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=b,C=b+T;L<C;L++){let U=i.resolveTriangleIndex(L);de(f,3*U,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,x,m);if(P<S&&(_.copy(x),p&&p.copy(m),S=P,g=L,y=v),P<r)return!0}}}})}else{let w=dn(t);for(let E=0,M=w;E<M;E++){de(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let v=b,A=b+T;v<A;v++){let R=i.resolveTriangleIndex(v);de(f,3*R,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,x,m);if(L<S&&(_.copy(x),p&&p.copy(m),S=L,g=v,y=E),L<r)return!0}}}}}),an.releasePrimitive(f),an.releasePrimitive(d),S===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=S,n.faceIndex=g,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Sl),_.applyMatrix4(Sl),s.distance=_.sub(s.point).length(),s.faceIndex=y),n)}function Ip(){return typeof SharedArrayBuffer<"u"}var Oo=new Qt.constructor,Tl=new Qt.constructor,Zi=new qi(()=>new ye),Cr=new ye,Rr=new ye,Mh=new ye,bh=new ye,Sh=!1;function Pp(i,t,e,n){if(Sh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Sh=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new Bt().copy(e).invert();for(let u=0,h=s.length;u<h;u++){Oo.setBuffer(s[u]),c=0;let f=Zi.getPrimitive();fe(0,Oo.float32Array,f),f.applyMatrix4(l);for(let d=0,x=r.length;d<x&&(Tl.setBuffer(r[d]),o=qn(0,0,e,l,n,a,c,0,0,f),Tl.clearBuffer(),c+=r[d].length,!o);d++);if(Zi.releasePrimitive(f),Oo.clearBuffer(),a+=s[u].length,o)break}return Sh=!1,o}function qn(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Tl,f=Oo):(h=Oo,f=Tl);let d=h.float32Array,x=h.uint32Array,_=h.uint16Array,m=f.float32Array,p=f.uint32Array,S=f.uint16Array,g=i*2,y=t*2,b=Ee(g,_),T=Ee(y,S),w=!1;if(T&&b)u?w=s(Ne(t,p),Be(t*2,S),Ne(i,x),Be(i*2,_),c,o+t,a,r+i):w=s(Ne(i,x),Be(i*2,_),Ne(t,p),Be(t*2,S),a,r+i,c,o+t);else if(T){let E=Zi.getPrimitive();fe(t,m,E),E.applyMatrix4(e);let M=Ge(i),v=We(i,x);fe(M,d,Cr),fe(v,d,Rr);let A=E.intersectsBox(Cr),R=E.intersectsBox(Rr);w=A&&qn(t,M,n,e,s,o,r,c,a+1,E,!u)||R&&qn(t,v,n,e,s,o,r,c,a+1,E,!u),Zi.releasePrimitive(E)}else{let E=Ge(t),M=We(t,p);fe(E,m,Mh),fe(M,m,bh);let v=l.intersectsBox(Mh),A=l.intersectsBox(bh);if(v&&A)w=qn(i,E,e,n,s,r,o,a,c+1,l,u)||qn(i,M,e,n,s,r,o,a,c+1,l,u);else if(v)if(b)w=qn(i,E,e,n,s,r,o,a,c+1,l,u);else{let R=Zi.getPrimitive();R.copy(Mh).applyMatrix4(e);let L=Ge(i),C=We(i,x);fe(L,d,Cr),fe(C,d,Rr);let U=R.intersectsBox(Cr),P=R.intersectsBox(Rr);w=U&&qn(E,L,n,e,s,o,r,c,a+1,R,!u)||P&&qn(E,C,n,e,s,o,r,c,a+1,R,!u),Zi.releasePrimitive(R)}else if(A)if(b)w=qn(i,M,e,n,s,r,o,a,c+1,l,u);else{let R=Zi.getPrimitive();R.copy(bh).applyMatrix4(e);let L=Ge(i),C=We(i,x);fe(L,d,Cr),fe(C,d,Rr);let U=R.intersectsBox(Cr),P=R.intersectsBox(Rr);w=U&&qn(M,L,n,e,s,o,r,c,a+1,R,!u)||P&&qn(M,C,n,e,s,o,r,c,a+1,R,!u),Zi.releasePrimitive(R)}}return w}var wl=new De,Dp=new ye,Lv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},zo=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[ol]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new $t(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Lv,[ol]:!1},e),e.useSharedArrayBuffer&&!Ip())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[ol]||(sp(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ye))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?Tp:mp)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];t(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(t,e=En,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,h=c?e.side:e,f=this.indirect?wp:yp;for(let d=0,x=r.length;d<x;d++){let _=l?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,_,t,a,n,s),l){let p=u[d].materialIndex;for(let S=m,g=a.length;S<g;S++)a[S].face.materialIndex=p}}return a}raycastFirst(t,e=En,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,h=a?e.side:e,f=this.indirect?Ap:vp;for(let d=0,x=r.length;d<x;d++){let _=c?e[u[d].materialIndex].side:h,m=f(this,d,_,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Cp:bp;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=an.getPrimitive(),n=this.indirect?_p:pp,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,x,_,m)=>h(f,d,x,_,m)?!0:n(f,d,this,a,x,_,e)}else o||(a?o=(h,f,d,x)=>n(h,f,this,a,d,x,e):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=ap(this,h,r,o,s,l),c)break;l+=d.byteLength}return an.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=an.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?x=>{let _=this.resolveTriangleIndex(x);de(o,_*3,a,c)}:x=>{de(o,x*3,a,c)},u=an.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?x=>{let _=t.resolveTriangleIndex(x);de(u,_*3,h,f)}:x=>{de(u,x*3,h,f)};if(r){let x=(_,m,p,S,g,y,b,T)=>{for(let w=p,E=p+S;w<E;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let M=_,v=_+m;M<v;M++)if(l(M),o.needsUpdate=!0,r(o,u,M,w,g,y,b,T))return!0}return!1};if(s){let _=s;s=function(m,p,S,g,y,b,T,w){return _(m,p,S,g,y,b,T,w)?!0:x(m,p,S,g,y,b,T,w)}}else s=x}return Pp(this,t,e,s)}intersectsBox(t,e){return wl.set(t.min,t.max,e),wl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>wl.intersectsBox(n),intersectsTriangle:n=>wl.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Rp:Sp)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return cp(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{fe(0,new Float32Array(n),Dp),t.union(Dp)}),t}};var Lp=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Up=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var k2=`
	${Lp}
	${Up}
`;var Nv=(...i)=>new N(...i),Np=i=>Math.atan2(Math.sin(i),Math.cos(i)),ko=(i,t)=>i*i+t*t<449.9**2,ws=.76;function Fp(i,t){let e=new Float32Array(3*i.reduce((f,d)=>f+d.attributes.position.count,0)),n=new Uint32Array(i.reduce((f,d)=>f+d.index.count,0)),s=0,r=0;for(let f of i){let d=f.attributes.position;for(let x=0;x<d.count;x++){let _=3*(s+x);e[_]=d.getX(x),e[_+1]=d.getY(x)-t,e[_+2]=d.getZ(x)}for(let x of f.index.array)n[r++]=s+x;s+=d.count}let o=new he;o.setAttribute("position",new $t(e,3)),o.setIndex(new $t(n,1));let a=new zo(o),c=new zi;function l(f,d,x,_,m,p,S){c.origin.set(f,d,x),c.direction.set(_,m,p).normalize();let g=a.raycastFirst(c,Pe,.001,S);return g&&g.face.normal.dot(c.direction)>0&&g.face.normal.negate(),g}function u(f,d,x){let _=l(f,x,d,0,-1,0,x+.1);return _&&_.face.normal.y>.58?Math.max(0,_.point.y):0}function h(f,d,x,_,m,p){let S=l(f,d,x,_,0,m,p);return!S||Math.abs(S.face.normal.y)>.62?null:(S.n=S.face.normal.clone().setY(0).normalize(),S)}return{cast:l,floor:u,facade:h}}function Bp(i,t,e,n){let{cast:s,floor:r,facade:o}=t;function a(){Object.assign(i,{mode:"walk",y:0,vy:0,vx:0,vz:0,lock:0,normal:Nv(),boost:0,brake:!1,gripAngle:0,ledge:null,bank:0})}function c(_){let m=_.n;return ko(_.point.x+m.x*ws,_.point.z+m.z*ws)?(i.x=_.point.x+m.x*ws,i.z=_.point.z+m.z*ws,i.normal.copy(m),i.y=Math.max(.88,i.y+.48),i.vy=i.vx=i.vz=i.boost=i.gripAngle=0,i.mode="climb",i.yaw=Math.atan2(-m.x,m.z),i.pitch=.06,!0):!1}function l(_){let m=i.normal;i.mode="air",i.lock=.45,i.vy=_?5.3:0,i.vx=m.x*(_?6:1.9),i.vz=m.z*(_?6:1.9),i.yaw=Math.atan2(m.x,-m.z),i.y=Math.max(0,i.y-.42)}function u(_,m,p){if(m){i.mode==="climb"?l(!1):i.mode==="glide"&&(i.mode="air",i.vy=-2);return}_&&(i.mode==="walk"?(i.mode="air",i.vy=5.2):i.mode==="air"?(i.mode="glide",i.vy=Math.max(-1.65,i.vy),i.pitch=Math.max(.19,i.pitch)):i.mode==="climb"&&(p<-.35?l(!0):i.boost<=0&&(i.boost=.34)))}function h(_,m,p,S){let g=i.normal,y=g.z,b=-g.x,T=m*S*.68,w=p*S+(i.boost>0?9:0);if(i.boost=Math.max(0,i.boost-_),Math.abs(T)+Math.abs(w)<.01)return;let E=i.x+y*T*_,M=i.z+b*T*_,v=i.y+w*_;if(!ko(E,M))return;if(w<0&&v<=.88){i.y=0,i.mode="walk",i.lock=.38;return}if(w<0){let R=r(E,M,i.y+.1);if(R>0&&v<R+.86){i.y=R,i.mode="walk",i.lock=.3;return}}let A=o(E,v,M,-g.x,-g.z,1.26);if(A&&g.dot(A.n)>.55){let R=A.point.x+A.n.x*ws,L=A.point.z+A.n.z*ws;if(!ko(R,L))return;i.x=R,i.z=L,i.y=v,i.gripAngle+=Np(Math.atan2(T,w)-i.gripAngle)*Math.min(1,_*11),i.yaw+=Np(Math.atan2(-A.n.x,A.n.z)-Math.atan2(-g.x,g.z)),g.copy(A.n);return}if(!(w<=0))for(let R of[1.85,1.45,2.3,1.04,.92]){let L=i.x-g.x*R,C=i.z-g.z*R;if(!ko(L,C))continue;let U=r(L,C,v+1.1);if(!(U<.5||Math.abs(U-v)>1.05)&&![-.25,.25].some(P=>Math.abs(r(L+P*y,C+P*b,U+.3)-U)>.35)&&!s(L,U+.05,C,0,1,0,1.15)){i.mode="mantle",i.ledge={x:i.x,y:i.y,z:i.z,px:L,pz:C,top:U,t:0},i.boost=0;return}}}function f(_){let m=i.ledge,p=m.t=Math.min(1,m.t+_/.53),S=me.smoothstep(p,.26,1);i.x=me.lerp(m.x,m.px,S),i.z=me.lerp(m.z,m.pz,S),i.y=me.lerp(m.y,m.top,p)+.86*Math.sin(Math.PI*p),i.heading=Math.atan2(i.normal.z,-i.normal.x),p>=1&&(i.mode="walk",i.pitch=.29,i.lock=.1,i.brake=!0,i.vx=i.vz=0)}function d(_,m,p,S){if(i.lock=Math.max(0,i.lock-_),i.mode==="mantle"){f(_);return}if(i.mode==="climb"){h(_,m,p,3.8+S*.61);return}if(i.brake&&i.mode==="walk"&&p>.15)return;i.brake=!1;let g=i.mode==="glide",y=i.mode==="walk";g&&(i.yaw+=m*_*1.65),i.bank=me.damp(i.bank,g?-m*.32:0,6,_);let b=Math.sin(i.yaw),T=Math.cos(i.yaw),w=g?b*(10.5+3*p):S*(m*T+p*b),E=g?-T*(10.5+3*p):S*(m*b-p*T),M=y?1:1-Math.exp(-_*(i.lock>0?1.6:g?7:9));i.vx+=(w-i.vx)*M,i.vz+=(E-i.vz)*M;let v=Math.hypot(i.vx,i.vz),A=i.vx*_,R=i.vz*_;if(v>.01){let P=i.vx/v,B=i.vz/v,O=o(i.x,i.y+.52,i.z,P,B,ws+v*_+.23);if(O){let H=-(P*O.n.x+B*O.n.z);if(!i.lock&&H>.32&&(g||p>.12||y)&&c(O))return;H>0&&(A+=O.n.x*H*v*_,R+=O.n.z*H*v*_)}}if(y&&i.y===0){e(A,R);return}let L=i.x+A,C=i.z+R;ko(L,C)&&(i.y>1.15||n(L,C,.34))&&(i.x=L,i.z=C),g?i.vy=Math.max(-1.65,i.vy-10.5*_):y||(i.vy=Math.max(-27,i.vy-10.5*_));let U=r(i.x,i.z,i.y+(y?.38:.08));if(y&&i.y-U>.44){i.mode="air",i.vy=0;return}!y&&i.vy>0&&s(i.x,i.y+.93,i.z,0,1,0,.14+i.vy*_)&&(i.vy=0),i.y+=i.vy*_,(y||i.y<=U&&i.vy<=0)&&(i.y=U,i.vy=0,i.mode="walk")}function x(_,m,p,S,g,y){let b=Math.max(1,Math.hypot(m,p));u(g,y,p);let T=Math.ceil(_*100);for(let w=0;w<T;w++)d(_/T,m/b,p/b,S)}return a(),{reset:a,update:x}}function Op(i){let t=new we,e=(...o)=>new N(...o),n=[16762752,14707015,16771001,2515310].map(o=>new fn({color:o,side:Pe,roughness:.72,emissive:o,emissiveIntensity:.2})),s=new fn({color:3285048});function r(o,a,c,l=s){let u=new Yt(new hn(c,c,o.distanceTo(a),6),l);u.position.copy(o).lerp(a,.5),u.quaternion.setFromUnitVectors(e(0,1,0),a.clone().sub(o).normalize()),t.add(u)}for(let o of[-1,1]){let a=function(c,l){let u=c/8,h=l/4;return e(.73-.55*u-(1.35-.67*u)*h,1.55-.55*u*u+.15*Math.sin(h*Math.PI),o*2.24*u)};for(let c=0;c<8;c++){let l=[];for(let h=0;h<4;h++)for(let f of[a(c,h),a(c+1,h),a(c+1,h+1),a(c,h),a(c+1,h+1),a(c,h+1)])l.push(...f.toArray());let u=new he;u.setAttribute("position",new Kt(l,3)),u.computeVertexNormals(),t.add(new Yt(u,n[[1,0,2,0,0,1,2,3][c]])),r(a(c,0),a(c+1,0),.021,n[3]),c%2===0&&r(a(c,0),a(c,4),.012)}for(let c of[0,4])for(let l of[2,7])r(e(c?-.27:.26,.58,.14*o),a(l,c),.011)}return i.add(t),t.visible=!1,t}async function zp(){let i=await fetch("city-7af5f95487a4.bin");if(!i.ok)throw Error("city "+i.status);let t=new Uint8Array(12175261),e=i.body.getReader(),n=document.getElementById("loading"),s=0;for(;;){let{done:c,value:l}=await e.read();if(c)break;t.set(l,s),s+=l.length,n.textContent="\u6E0B\u8C37\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u3000"+Math.floor(100*s/t.length)+"%"}if(s!==t.length)throw Error("incomplete city");let r=new DataView(t.buffer);s=0;function o(){let c=r.getUint32(s,!0);s+=4;let l=s;if(s+=c,s>t.length)throw Error("bad tile");return c?t.subarray(l,s):null}let a=[];for(;s<t.length;)a.push([o(),o(),o()]);return[a,null,null,"ground.png"]}async function kp(i,t){let e=URL.createObjectURL(new Blob([t],{type:"image/webp"}));try{return await i.loadAsync(e)}finally{URL.revokeObjectURL(e)}}function Vp(){let i=(...P)=>new N(...P),t=P=>new Nt(P),e=new we,n=[],s=new Map,r=(P,B,O,H,X)=>{let J=new we;return J.position.set(O,H,X),J.name=B,P.add(J),J},o=r(e,"head",.389,.817,0),a=new fn({vertexColors:!0,roughness:.94,side:Pe}),c=new fn({vertexColors:!0,roughness:1,side:Pe});c.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",Wt.normal_fragment_begin.replace("normal *= faceDirection;",""))};let l=(P,B=.65,O=0)=>new fn({color:P,roughness:B,metalness:O}),u=l(1445655,.33),h=l(6762774,.23),f=l(2103581,.46),d=l(11343660),x=l(16166723,.3,.55),_=l(12477546),m=t(16772564),p=t(11162665),S=t(13533502),g=t(7943452),y=8231,b=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296,T=(P,B,O)=>me.smoothstep(P,B,O);function w(P,B,O,H=0,X=0,J=0){let at=new Yt(B,O);return at.position.set(H,X,J),P.add(at),at}function E(P,B,O,H,X,J,at,ht,gt=0){let xt=w(P,new Kn(1,24,16),B,O,H,X);return xt.scale.set(J,at,ht),xt.rotation.z=gt,xt}function M(P,B,O,H){return w(P,new us(new yi(O.map(X=>i(...X))),24,H,8),B)}function v(P,B,O,H=.012,X=i(-1,-.5,0),J=1){let at=new yi(B.map(([Rt,ne,,,ce=0])=>i(ne,Rt,ce)),!1,"catmullrom",.4),ht=new yi(B.map(([,,Rt,ne])=>i(Rt,0,ne)),!1,"catmullrom",.4),gt=[],xt=[],Y=[],j=32,ut=B.length*4;for(let Rt=0;Rt<=ut;Rt++){let ne=at.getPoint(Rt/ut),ce=ht.getPoint(Rt/ut);for(let F=0;F<j;F++){let I=F*Math.PI*2/j,W=ne.x+Math.cos(I)*ce.x,$=ne.z+Math.sin(I)*ce.z;gt.push(W,ne.y,$);let tt=(typeof O=="function"?O(W,ne.y,$):O).clone().multiplyScalar(.94+.12*b());if(xt.push(tt.r,tt.g,tt.b),Rt<ut){let K=Rt*j+F,Mt=Rt*j+(F+1)%j;Y.push(K,K+j,Mt,Mt,K+j,Mt+j)}}}let Ct=new he;Ct.setIndex(Y),Ct.setAttribute("position",new Kt(gt,3)),Ct.setAttribute("color",new Kt(xt,3)),Ct.computeVertexNormals(),s.has(P)||s.set(P,{skin:[],v:[],n:[],c:[]});let st=s.get(P);if(st.skin.push(Ct),!H)return;let kt=Ct.attributes.position,ge=Ct.attributes.normal,z=i(),te=i(),zt=i(),Dt=i(),_t=i(),re=i(),St=i();for(let Rt=0;Rt<Y.length;Rt+=3){let ne=Y[Rt],ce=Y[Rt+1],F=Y[Rt+2];z.fromBufferAttribute(kt,ne),te.fromBufferAttribute(kt,ce).sub(z),zt.fromBufferAttribute(kt,F).sub(z);let I=Math.floor(te.clone().cross(zt).length()*5200*J+b());for(let W=0;W<I;W++){let $=b(),tt=b();$+tt>1&&($=1-$,tt=1-tt),Dt.copy(z).addScaledVector(te,$).addScaledVector(zt,tt),_t.fromBufferAttribute(ge,ne);let K=typeof X=="function"?X(Dt):X;re.copy(K).addScaledVector(_t,-K.dot(_t)).normalize().multiplyScalar(.8).addScaledVector(_t,.48+b()*.52),St.crossVectors(_t,re).normalize().multiplyScalar(.001+.0026*b()),re.add(i(b()-.5,b()-.5,b()-.5).multiplyScalar(.5)).multiplyScalar(H*(.6+.86*b()));let Mt=new Nt().fromArray(xt,ne*3).multiplyScalar(.78+.39*b());for(let ct of[-1,1,0]){let Tt=ct===0,wt=Dt.clone().addScaledVector(St,ct).addScaledVector(re,Tt?1:-.09);st.v.push(wt.x,wt.y,wt.z),st.n.push(_t.x,_t.y,_t.z);let nt=Tt?1.22:1;st.c.push(Mt.r*nt,Mt.g*nt,Mt.b*nt)}}}}function A(P,B,O,H,X,J,at,ht,gt=.009,xt){v(P,Array.from({length:9},(Y,j)=>{let ut=j*Math.PI/8;return[H-at*Math.cos(ut),O,J*Math.sin(ut),ht*Math.sin(ut),X]}),B,gt,xt)}v(e,[[.316,.203,.01,.01],[.36,.145,.23,.122],[.414,.032,.417,.159],[.5,-.01,.502,.198],[.635,-.006,.513,.205],[.73,-.01,.46,.172],[.77,.04,.32,.08],[.79,.21,.01,0]],(P,B,O)=>S.clone().lerp(p,T(B,.45,.7)).lerp(g,.48*T(B,.65,.78)).lerp(m,1-T(B,.41+.28*P,.485+.24*P)),.021),v(e,[[.35,.32,.03,.02],[.45,.3,.124,.126],[.62,.305,.185,.208],[.75,.316,.193,.211],[.87,.372,.17,.184],[.98,.425,.125,.144],[1.035,.46,.01,.01]],(P,B,O)=>S.clone().lerp(p,.55).lerp(m,T(P,.296+.31*(B-.6),.38+.33*(B-.6))),.029,i(-.4,-1,0)),v(o,[[-.055,.095,.024,.02],[-.026,.087,.123,.116],[.028,.084,.178,.189],[.098,.082,.197,.21],[.174,.075,.19,.197],[.237,.068,.155,.163],[.274,.064,.117,.126],[.298,.062,.012,.012]],(P,B,O)=>S.clone().lerp(p,.56*T(B,.055,.264)).lerp(m,(1-T(B,.035+.37*Math.abs(O),.078+.36*Math.abs(O)))*T(P,-.063,.094)),.016,P=>i(-.6,-.7,P.z*4),2);for(let P of[-1,1]){let B=r(o,P>0?"ear_l":"ear_r",.046,.202,P*.124);v(B,[[0,0,.074,.086],[.062,.001,.064,.079,.012*P],[.137,.014,.045,.056,.025*P],[.202,.035,.022,.025,.039*P],[.218,.039,.002,.002,.039*P]],(H,X,J)=>p.clone().lerp(g,T(X,.1,.22)*.82),.009,i(-.2,1,P*.35),2),v(B,[[.061,.063,.005,.035,.012*P],[.089,.062,.009,.049,.016*P],[.16,.054,.009,.025,.031*P],[.196,.053,.002,.002,.039*P]],t(7815223),.005,i(0,1,0));let O=r(o,"eye",.234,.147,.106*P);O.rotation.y=-P*.54,n.push(O),E(O,u,0,0,0,.023,.024,.036).rotation.x=-P*.22,E(O,h,.012,0,0,.014,.019,.023),E(O,u,.018,.002,0,.011,.017,.018),E(O,new se({color:16775662}),.028,.01,-.005,.005,.005,.005),A(o,m,.218,.193,P*.102,.022,.012,.031,.005),A(o,m,.273,.067,.046*P,.088,.057,.068,.006),M(o,u,[[.352,.046,0],[.34,.026,.062*P],[.301,.021,.098*P],[.25,.04,.119*P]],.005)}A(o,m,.288,.009,0,.071,.028,.084,.005),E(o,u,.317,.022,0,.043,.014,.072),E(o,_,.345,.009,0,.029,.012,.035,-.43),A(o,S,.266,.116,0,.072,.046,.06,.005),E(o,f,.35,.099,0,.044,.035,.057,-.14);for(let P of[-1,1])E(o,u,.387,.103,P*.024,.009,.009,.012);M(o,f,[[.382,.087,0],[.367,.066,0],[.356,.043,0]],.003);let R=r(e,"collar",.35,.784,0);R.rotation.z=-.38;for(let[P,B,O]of[[0,.032,d],[-.026,.008,x],[.026,.008,x]]){let H=w(R,new ar(.201,B,12,48),O,0,P,0);H.rotation.x=Math.PI/2,H.scale.x=.96}E(R,x,.21,-.054,0,.012,.05,.047);for(let P of[-1,1]){for(let B=0;B<3;B++)E(R,x,(B-1)*.067,0,P*(B===1?.231:.219),.009,.009,.007);for(let B=0;B<3;B++)M(o,l(7619368),[[.326,.074-B*.011,.088*P],[.305,.069-B*.014,.127*P],[.267,.06-B*.017,.162*P]],72e-5)}let L=w(R,new ar(.036,.004,6,24),d,.222,-.054,0);L.rotation.y=Math.PI/2;for(let P of[-1,1])for(let B of[!0,!1]){let O=(B?"f":"h")+(P>0?"l":"r"),H=r(e,O+"_upper",B?.297:-.326,.585,P*.127),X=r(H,O+"_lower",B?-.027:.038,-.265,0),J=r(X,O+"_paw",B?.034:-.076,-.263,0);v(H,B?[[-.306,-.025,.03,.031],[-.26,-.027,.062,.059],[-.162,-.043,.084,.075],[-.024,0,.123,.095],[.086,-.013,.101,.068],[.14,-.03,.01,.01]]:[[-.31,.03,.035,.04],[-.26,.038,.084,.066],[-.14,.013,.138,.097],[.005,-.012,.164,.112],[.102,-.008,.132,.084],[.17,0,.01,.01]],(ht,gt)=>S.clone().lerp(m,1-T(gt,-.27,-.155)).lerp(p,T(gt,-.08,.14)),.013,i(-.2,-1,0));let at=B?.034:-.076;v(X,[[-.29,at,.025,.024],[-.241,at,.045,.044],[-.142,B?.012:-.077,.047,.047],[-.105,B?.01:-.07,.051,.05],[-.03,0,.06,.057],[.044,0,.03,.03]],m,.008,i(0,-1,0)),A(J,m,.019,-.008,0,.079,.047,.061,.004);for(let ht=-1;ht<=1;ht++)E(J,l(16573630),.078-.012*Math.abs(ht),-.025,ht*.033,.04,.028,.022)}let C=r(e,"tail_01",-.392,.62,0),U=new yi([i(0,0,0),i(-.146,.125,.022),i(-.129,.28,.085),i(-.026,.374,.142),i(.091,.345,.179),i(.146,.236,.208),i(.097,.168,.222),i(.036,.205,.231)]);for(let P=0;P<24;P++){let B=P/23,O=U.getPoint(B),H=(.071+.019*Math.sin(B*3.14))*(1-.55*T(B,.78,1));A(C,(X,J,at)=>S.clone().lerp(m,Math.max(T(B,.46,.93),1-T(X,O.x-.06,O.x+.02))),O.x,O.y,O.z,H,H,H*.88,.02,U.getTangent(B))}for(let[P,B]of s){if(w(P,Dn(B.skin),a),!B.v.length)continue;let O=new he;for(let[H,X]of[["position",B.v],["color",B.c],["normal",B.n]])O.setAttribute(H,new Kt(X,3));w(P,O,c)}return e.userData.animate=(P,B)=>{let O=1-.95*Math.pow(Math.max(0,Math.sin(P*1.77)),240);for(let H of n)H.scale.y=O;o.position.y=.817+.006*Math.sin(P*2.4)*(1-B),e.getObjectByName("ear_r").rotation.x=-.075*Math.sin(P*3+.62)**9},e}var Fv=[[-34.9,-30.6,-58.5,-53.8,20.9],[-36.7,-49.7,-31.3,-44.2,8.9],[-40.4,-51.9,-37.6,-48.7,10.3],[-52.7,-64.4,-41,-53.1,14.9],[-70.6,-58.5,-83.7,-61.5,11.7],[-73.2,-71.5,-69.6,-71,20.6],[-76.2,-72,-73.2,-71.5,17.5],[-79.7,-73.1,-76.5,-71.8,14.4],[-83.7,-61.4,-88,-62.1,7.4],[-84.9,-74.5,-80.2,-72.7,10.8],[-88,-62.3,-94.4,-63.8,15.7],[-95.3,-63.9,-101,-65.4,14.8],[-99.6,-75.1,-94.4,-74.1,14.5],[-101,-65.4,-104.2,-65.8,14.8],[-104.2,-65.8,-106.3,-65,14.8],[-105.2,-77.1,-99.5,-75.8,14.5],[-115.8,-69.7,-130.7,-75,16.8],[-127.3,-86.1,-120.3,-83.2,16.3],[-135.1,-77.7,-142.5,-81.3,15.5],[-138.3,-90.2,-127.8,-86,15.2],[-143.3,-81.4,-152.6,-85.5,15],[-148.4,-94.3,-138.5,-90.4,15.9],[-152.4,-96.6,-149,-95.2,4.7],[-157.1,-86.7,-170,-92.7,24.4],[-159.6,-99.9,-152.6,-97.1,15.1],[-164,-101.6,-160.6,-100.1,20.9],[-181,-108.4,-175.3,-110,7.9],[-182.9,-101.7,-194,-107.2,17.3],[-190.6,-113.1,-181,-108.4,7.9],[-196.1,-108.7,-202,-111.4,9.5],[-202.3,-118.9,-190.7,-113.2,10.5],[-208,-114,-218.4,-119,9],[-210.8,-123.5,-207.4,-123.9,7.6],[-219.4,-119.9,-244.3,-131.4,10.2],[-225.3,-132.6,-222.2,-131.2,9.5],[-256.1,-147.9,-251,-145.3,11.7],[-258.5,-149.1,-256.1,-147.9,10.1],[-240.1,-138.1,-226.2,-131.2,10.9],[-282.6,-159.2,-259.6,-148.3,9.2],[-290.7,-164.1,-284.9,-161.3,18.8],[-301.7,-169.3,-293.4,-165.7,16.2],[-300.8,-157.6,-313.5,-167.3,29.2],[-304,-171.5,-301.3,-170.3,16.2],[-320,-181.1,-306.8,-174.3,5.1],[-257,-135.9,-294.9,-153.7,17.2],[-218.9,-127.7,-210.8,-123.5,7.6]],Bv=[[0,"\u5927\u76DB\u5802\u66F8\u5E97",37],[1,"\u73C8\u7432"],[2,"\u8336\u623F"],[3,"THE SMASH",8],[4,"\u904A\u697D\u5834",10,28,10],[5,"\u5370\u5237"],[6,"\u6642\u8A08",38],[7,"\u7518\u5473"],[8,"\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u30B9\u30A4\u30FC\u30C4",3],[9,"\u548C\u98DF",4,13],[10,"\u53E4\u7740",35],[11,"\u58F1\u89D2\u5BB6",1],[12,"GOTCHA",2,5],[13,"\u82B1\u5C4B"],[14,"\u8336",39],[15,"\u6D0B\u54C1\u5E97",36],[16,"ABC MART",11,null,14],[17,"\u9774\u4E0B"],[18,"\u5929\u4E0B\u4E00\u54C1",9],[19,"\u30AB\u30E9\u30AA\u30B1",6,16,6],[20,"\u30EC\u30B3\u30FC\u30C9"],[21,"\u30DE\u30C4\u30E2\u30C8\u30AD\u30E8\u30B7",12,null,7],[22,"\u6642\u8A08\u4FEE\u7406"],[23,"McDonald\u2019s",0,null,6],[24,"\u5199\u771F\u9928"],[25,"\u4E3C",31],[26,"\u30B2\u30FC\u30E0"],[27,"\u697D\u5668",32,null,15],[28,"\u5C45\u9152\u5C4B",null,29],[29,"\u4F0D\u798F\u8ED2",7],[30,"\u96D1\u8CA8"],[31,"\u55AB\u8336\u5E97",34],[32,"\u5BFF\u53F8",30],[33,"\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3"],[34,"\u670D\u98FE"],[35,"\u548C\u725B",17],[36,"\u82B1"],[37,"\u9152\u5834",null,14],[38,"\u96D1\u8CA8",null,33],[39,"\u85AC\u5C40"],[40,"\u773C\u93E1",null,15],[41,"\u548C\u98DF",null,41],[42,"\u5BFF\u53F8\u51E6"],[43,"\u5546\u696D\u30D3\u30EB",null,40],[44,"\u767E\u8CA8\u5E97"],[45,"\u30EC\u30B9\u30C8\u30E9\u30F3"]];function Hp(i,t,e){let n=document.createElement("canvas");n.width=3072,n.height=4096;let s=n.getContext("2d"),r=["#652835","#1a3d54","#26342f","#dc402e","#854222","#30234b","#286971","#9b234a","#172238"],o=[],a=[],c=[],l=[],u=(f,d)=>{let x=d%6*512,_=Math.floor(d/6)*256;s.fillStyle=r[d%r.length],s.fillRect(x,_,512,256),s.fillStyle=d%3?"#ffe9c4":"#fff",s.font="bold 88px sans-serif",s.textAlign="center",s.fillText(f,x+256,_+156,457);for(let m of[22,224])s.fillRect(x+14,_+m,484,4)};for(let[f,[d,x,_,m,p=4.25]]of Bv.entries()){let v=function(C,U,P,B,O,H,X){let J=new be(C,U,P).translate(B,O,H).applyMatrix4(M),at=new Nt(X),ht=new Float32Array(J.attributes.position.count*3);for(let gt=0;gt<ht.length;gt+=3)at.toArray(ht,gt);J.setAttribute("color",new $t(ht,3)),l.push(J)},A=function(C,U,P,B,O,H,X=0,J=!1){let at=new ve(C,U).rotateY(X*Math.PI/2).translate(P,B,O).applyMatrix4(M),ht=at.attributes.uv;for(let gt=0;gt<4;gt++)ht.setXY(gt,(H%6+.012+.976*ht.getX(gt))/6,(Math.floor(H/6)+.99-.98*ht.getY(gt))/(J?16:8));(J?c:o).push(at)},[S,g,y,b,T]=Fv[d],w=Math.hypot(y-S,b-g),E=-Math.atan2(b-g,y-S),M=new Bt().makeRotationY(E).setPosition((S+y)/2,51.95,(g+b)/2);u(x,f);let R=r[f%r.length],L=Math.min(T-.2,p);if(_!=null&&_!==37&&_!==10){let C=_===30||_===39?2.5:_===0?2.7:_===6||_===12?3.2:.06;A(w-.1,L-C,0,(L+C)/2,.105,_),v(w,.13,.27,0,L,.1,"#252333");for(let U of[-1,1])v(.09,L,.22,U*(w-.1)/2,L/2,.07,"#464252")}else{let C=Math.ceil(w/(5+f%4));for(let U=0;U<C;U++){let P=w/C,B=(U-(C-1)/2)*P;v(P-.03,3.08,.05,B,1.55,.08,f%2?"#211d2b":"#152430");let O=[[12,8,154,72],[144,85,285,147],[7,405,149,444],[166,548,289,583],[333,347,435,426],[445,349,531,427],[13,551,142,581],[43,167,184,222],[153,405,286,442],[311,476,382,578],[174,236,282,286]],[H,X,J,at]=O[(_===37?[2,8,3,5,1,0,7][U%7]:f*7+U*3)%O.length],ht=new ve(P-.09,2.76).translate(B,1.44,.13).applyMatrix4(M),gt=ht.attributes.uv;for(let Y=0;Y<4;Y++)gt.setXY(Y,(H+(J-H)*gt.getX(Y))/600,(at-(at-X)*gt.getY(Y))/600);a.push(ht);let xt=2+f%4;for(let Y=0;Y<=xt;Y++)v(.07,2.8,.08,B+P*(Y/xt-.5),1.42,.17,"#292634");f%2&&v(P,.22,.08,B,.15,.19,R),f%3&&v(P,.045,.08,B,2.36,.17,"#483e42"),v(P-.03,.19,.62,B,2.93,.26,R),v(P-.04,.065,.09,B,2.82,.46,"#ffdf93")}v(w,1.15,.12,0,3.59,.1,R),_===10&&A(w-.25,6.2,0,7.05,.18,10),_===37?A(9,1.55,-10,3.73,.2,37):A(Math.min(w-.12,6.3),1.13,0,3.59,.19,f,0,!0)}if(m!=null||f%3===1&&x.length<=6){let C=w/2-.36,U=Math.min(4.8,T-3.45),P=3.25+U/2;v(.22,U+.12,.99,C,P,.56,R);for(let B of[-1,1])if(m!=null)A(.89,U,C+B*.116,P,.56,m,B);else{let O=f+48,H=O%6*512,X=Math.floor(O/6)*256;s.fillStyle=R,s.fillRect(H,X,512,256),s.fillStyle="#fff1d0";let J=Array.from(x).slice(0,6);s.font="bold 42px sans-serif",J.forEach((at,ht)=>{s.save(),s.translate(H+256,X+145+(ht-(J.length-1)/2)*38),s.scale(9,1),s.fillText(at,0,0),s.restore()}),A(.89,U,C+B*.116,P,.56,O,B,!0)}}}let h=new rn(n);h.flipY=!1,h.anisotropy=4;for(let[f,d]of[[o,t],[a,e],[c,h],[l,null]]){let x=d?new Ie({uniforms:{art:{value:d}},vertexShader:"varying vec2 st;varying float range;void main(){st=uv;range=distance(position,cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D art;varying vec2 st;varying float range;void main(){vec3 c=texture2D(art,st).rgb;vec3 tint=c*vec3(.96,.82,.86)+vec3(.026,.017,.062)+max(c-.62,0.)*.37;gl_FragColor=vec4(mix(tint,vec3(.55,.38,.55),1.-exp(-range*.0017)),1.);}"}):new se({vertexColors:!0});i.add(new Yt(Dn(f),x))}}var Ov=[[157.8,123.8,-.394,59.4,65.3,0,222.2,18,19,4.3],[269,52,-.344,75,39,98.8,184.9,20,20,4.17],[270,54,-.344,87,53,0,99,21,21,5.9],[238,258,.734,51,39,33,181.6,22,23,4.1],[118,287,-.499,69,90,29,183.6,42,43,4.03],[118,287,-.499,76,92,0,32,47,47,5.4],[160,350,.759,66,36,35,94,24,24,3.95],[-28,203,-.403,52,55,39,86,25,25,4.25],[-28,203,-.403,53,56,0,40,44,44,5.5],[-76,96,-.373,63,22,32,100,27,27,4.6],[-85,351,-.36,33,33,80,164,26,26,3.6],[-222,170,-.341,120,33,25,112.4,27,27,4.2]].map(([i,t,e,n,s,r,o,a,c,l])=>({x:i,z:t,w:n,h:s,base:r,top:o,main:a,side:c,pitch:l,c:Math.cos(e),s:Math.sin(e)}));function Gp(i,t,e){let n=i.attributes.position,s=new N,r=s.clone(),o=s.clone(),a;for(let c=0;c<n.count;c+=3){s.fromBufferAttribute(n,c),r.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2);let l=(s.x+r.x+o.x)/3,u=(s.z+r.z+o.z)/3,h=(s.y+r.y+o.y)/3-51.95;if(u<10||l>335||l<-295||u>380||h<2)continue;let f=r.sub(s).cross(o.sub(s)).normalize();for(let d of Ov){if(h<d.base-.4||h>d.top+(d.main===25?18:10)||Math.abs(l-d.x)>83||Math.abs(u-d.z)>75)continue;let x=(l-d.x)*d.c+(u-d.z)*d.s,_=(u-d.z)*d.c-(l-d.x)*d.s;if(Math.abs(x)>d.w/2+3||Math.abs(_)>d.h/2+3)continue;let m=Math.abs(f.y)>.72;if(m&&h<d.top-10)continue;let p=f.x*d.c+f.z*d.s,S=f.z*d.c-f.x*d.s,g=Math.abs(p)>Math.abs(S);a??=new Float32Array(n.count*4);for(let y=c;y<c+3;y++){let b=n.getX(y)-d.x,T=n.getZ(y)-d.z,w=b*d.c+T*d.s,E=T*d.c-b*d.s;a[4*y]=.5+(g?-Math.sign(p)*E/d.h:Math.sign(S)*w/d.w),a[4*y+1]=(n.getY(y)-51.95-d.base)/(d.top-d.base);let M=g?d.side:d.main;d.main===25&&h>84&&(M=46),a[4*y+2]=m?-d.main:M,a[4*y+3]=d.pitch}break}}a&&(i.setAttribute("towerUV",new $t(a,4)),t.uniforms.towerArt={value:e},t.vertexShader=`attribute vec4 towerUV;varying vec4 tower;
`+t.vertexShader.replace("u=uv;","u=uv;tower=towerUV;"),t.fragmentShader=`uniform sampler2D towerArt;varying vec4 tower;
`+t.fragmentShader.replace("float fog=1.",`
 if(tower.z>1.){
   float id=floor(tower.z+.5);
   vec2 cell=vec2(mod(id,6.),floor(id/6.));
   vec2 st=vec2(tower.x,1.-tower.y);
   if(id==25.||id==44.||id==46.){
    float h=p.y-51.95;
    id=h>83.?46.:h>40.?25.:h>11.?44.:45.;
    st.y=1.-(h>83.?(h-83.)/14.:h>40.?(h-40.)/43.:h>11.?(h-11.)/29.:h/11.);
    if(id==45.){st.x=clamp(st.x,0.,1.);st.y=.29+st.y*.71;}
    if(id==46.)st.y=clamp(st.y,.07,.97);
    if(id==44.)st.y=.015+st.y*.76;
    cell=vec2(mod(id,6.),floor(id/6.));
   }
   if((id==42.||id==43.)&&p.y<81.){
    id=47.;st.y=1.-(p.y-51.95)/29.;
    cell=vec2(5.,7.);
   }
   vec2 scale=vec2(.98/6.,.975/8.);
   vec3 photoColor=textureGrad(towerArt,(cell+vec2(.01,.0125))/vec2(6.,8.)+clamp(st,0.,1.)*scale,dFdx(st)*scale,dFdy(st)*scale).rgb;
   vec2 bay=vec2(dot(p.xz,vec2(n.z,-n.x))/1.68,(p.y-51.95)/tower.w);
   vec2 fw=min(fwidth(bay),vec2(.48));
   vec2 pane=smoothstep(vec2(.025,.09)-fw,vec2(.045,.13)+fw,abs(fract(bay+.5)-.5));
   float interior=hash(vec2(floor(bay.x/2.),floor(bay.y)));
   float strip=step(.84,interior)*pane.x*pane.y;
   if(id==22.||id==23.)strip*=.47;
   if(id==26.)strip*=.58;
   vec3 refl=reflect(d,n);
   vec3 sunset=mix(vec3(.29,.36,.69),vec3(1.,.51,.27),pow(max(0.,dot(refl,sun)),3.));
   col=photoColor*vec3(.81,.72,.92)*(.78+.24*light)+vec3(.018,.015,.067);
   col+=sunset*(.09+.22*pow(1.-abs(dot(d,n)),2.))*pane.y;
   col+=vec3(.6,.36,.13)*strip*(.5+.4*hash(floor(bay)));
   col+=vec3(.45,.61,.83)*(1.-smoothstep(.001,.005,abs(tower.y-.995)));
   col*=.82+.18*pane.x;
   float fin=1.-smoothstep(.004,.012,abs(fract(st.x*5.+.5)-.5));
   if(id>=42.&&id<=47.||id==25.)col-=vec3(.42,.25,.1)*strip*(.5+.4*hash(floor(bay)));
   if(id==42.||id==43.){
    float column=abs(fract(st.x*33.)-.5);
    col=mix(col,vec3(.23,.23,.32),.42*smoothstep(.45,.5,column));
    col+=vec3(.95,.65,.81)*(1.-smoothstep(.001,.004,abs(st.y-.013)));
    col+=vec3(.38,.29,.24)*pow(max(0.,dot(refl,sun)),14.);
   }
   if(id==44.||id==45.||id==47.||id==46.)col=mix(col,photoColor*vec3(1.,.88,.91)+vec3(.04,.02,.05),.7);
   if(id==43.)col=mix(col,vec3(.115,.155,.242)+vec3(.18,.1,.085)*strip,.3);
   if(tower.z==46.&&p.y>146.)col=vec3(.195,.186,.239)+.046*noise2(p.xz*3.);
   if(id==25.)col+=vec3(.11,.09,.08)*smoothstep(.3,.8,photoColor.b);
   if(id==24.)col+=fin*vec3(.18,.19,.26);
   if(id==18.||id==19.)col+=vec3(.14,.125,.11)*smoothstep(.83,.87,tower.y)*pane.y;
   if(id==22.||id==23.)col+=vec3(.25,.21,.22)*max(photoColor.g-.4,0.);
   if(id==26.)col=mix(col,photoColor*vec3(.9,.62,.5),.32);
 }else if(tower.z<-.5){
   vec2 seam=abs(fract(p.xz*.5)-.5);
   float edge=min(seam.x,seam.y);
   col=mix(base*vec3(.45,.39,.52),vec3(.31,.27,.38),.55)*(.74+.26*smoothstep(.0,.013,edge));
   if(tower.z== -18.&&p.y>275.){
    vec2 v=p.xz-vec2(160.1,128.3);
    vec2 local=vec2(dot(v,vec2(.924,-.383)),dot(v,vec2(.383,.924)));
    vec2 q=abs(local);
    float border=max(q.x,q.y);
    float turf=hash(floor(local*65.));
    vec3 grass=vec3(.085,.205,.165)+vec3(.045,.07,.048)*turf;
    float ring=abs(length(q)-3.95);
    float letter=min(max(abs(q.x-1.35)-.18,q.y-2.11),max(q.x-1.4,q.y-.2));
    float mark=min(min(ring-.09,letter),min(abs(border-9.7)-.095,abs(border-10.7)-.04));
    grass=mix(grass,vec3(.99,.72,.19),1.-smoothstep(-.03,.03,mark));
    if(border<11.2)col=grass;
    else col=vec3(.245,.228,.261)*(.8+.2*smoothstep(0.,.018,edge))+.033*turf;
   }
 }
 float fog=1.`))}function Wp(i){function t(r,o,a,c){let l=new we,u=Math.hypot(a-r,c-o);l.position.set((r+a)/2,51.95,(o+c)/2),l.rotation.y=-Math.atan2(c-o,a-r),i.add(l);function h(d,x,_,m,p,S,g){let y=new Yt(new be(d,x,_),new se({color:g}));y.position.set(m,p,S),l.add(y)}function f(d,x,_,m,p,S,g){let y=document.createElement("canvas");y.width=1536,y.height=192;let b=y.getContext("2d");b.fillStyle=g,b.fillRect(0,0,1536,192),b.textAlign="center",b.textBaseline="middle",b.font="600 130px sans-serif",b.fillStyle=S,b.shadowBlur=12,b.shadowColor=S,b.fillText(d,768,100,1420);let T=new rn(y);T.colorSpace=Me,T.anisotropy=8;let w=new Yt(new ve(x,_),new se({map:T}));w.position.set(m,p,.44),l.add(w)}return{beam:h,name:f,width:u}}let e=t(6.5,215.6,-13.1,169.5);e.name("S H I B U Y A   F U K U R A S",22,2.55,12,80.6,"#fffde4","#232639"),e.name("T O K Y U   P L A Z A",18,2.12,3,8.18,"#fff3dd","#282237"),e.beam(21,.42,2.1,3,6.86,1.02,4208201),e.beam(20.95,.115,.16,3,6.73,2.03,16767124);for(let r=-4;r<=4;r++)e.beam(.076,5.68,.13,3+2.25*r,3.55,.25,6378593);for(let r of[11,40,81.98])e.beam(e.width,.21,.32,0,r,.13,4671574);for(let r=-4;r<=4;r++)e.beam(.094,39,.16,r*5.46,60,.12,8749456);let n=t(126.7,231.4,66.8,264);n.name("Shibuya   Sakura   Stage",24,3.45,-11,31.9,"#ffdae8","#462742");for(let r of[33.8,37.4,182.8])n.beam(n.width,.18,.34,0,r,.14,r>100?16772585:16746935);for(let r of[-33.85,33.85])n.beam(.27,145,.3,r,110,.15,9212332);let s=t(104.2,240.9,65.4,257.1);s.name("S A K U R A    S T A G E",17,2.25,-3,8.15,"#ffebf2","#622f50");for(let r=0;r<3;r++)s.beam(s.width,.2,.46,0,6.45+.24*r,.21,[16758477,12477085,7096699][r])}var Xp=[[-15.6,-28.3,1.3,-30.3,52.13,2.4,0,[520,159,638,76,719,438,544,456]],[-30,-42.2,-15.6,-28.3,52.13,2.4,5,[403,104,478,16,477,397,398,416]],[1.3,-30.3,5.3,-49.1,52.13,2.4,0,[642,79,692,107,781,439,721,437]],[5.3,-49.1,14.2,-93.5,31.85,3.4,5,[817,219,898,328,906,482,839,470]],[-62,-22,-36.1,-24.9,31.3,2.5,1,[345,376,409,354,406,493,343,495]],[-36.1,-24.9,-34.9,-30.6,28,3,2,[622,184,684,167,717,327,645,347]],[-45.1,54.4,-38.4,20.6,31.4,1.75,2,[209,224,292,199,270,378,175,377]],[-38.4,20.6,-46.8,10.7,31.4,1.75,2,[296,204,413,209,398,379,277,379]],[-46.8,10.7,-62.5,10,31.4,1.75,2,[416,217,454,247,455,372,413,374]],[35.4,-65.2,25.7,-19.3,34.2,3.5,3,[184,339,552,233,545,595,173,539]],[25.7,-19.3,33.6,-11.3,34.2,1.2,3,[554,232,654,224,666,510,556,511]],[33.6,-11.3,49.3,-9.9,42.4,3.5,4,[193,82,404,124,454,562,163,538]],[-40.8,17.9,-46.5,11.2,48.92,31.22,1,[69,80,192,154,181,243,60,182]],[-40.4,30,-40.8,17.9,48.92,31.2,2,[233,149,299,118,287,194,217,219]],[-46.5,11.2,-50.1,14,48.92,31.18,1,[10,56,69,80,60,182,2,142]],[-34.9,-30.6,-42.5,-38.1,28,2,5,[194,236,310,249,304,506,183,497]],[0,0,0,0,49.8,1.7,6,[318,33,483,33,529,969,275,969]],[-172.4,14.6,-132.3,.8,32,1.6,7,[124,220,201,150,207,364,116,368]],[-129.7,-14.2,-135.5,-17,32,1.6,6,[594,403,654,465,718,942,648,917]],[-42.5,-38.1,-46.9,-42.4,20.9,1.4,8,[319,235,340,226,337,390,311,394]],[-46.9,-42.4,-58.5,-53.8,25.8,1.3,9,[2,29,138,174,125,371,2,379]],[-36.7,-49.7,-31.3,-44.2,8.9,1.1,8,[403,252,522,194,526,450,402,451]],[-73.2,-71.5,-69.6,-71,20.6,1,8,[208,276,254,278,249,441,206,441]],[0,0,0,0,1,0,8,[125,191,376,112,377,133,125,211]],[-122.1,-33.5,-108.6,-27.2,31,1.7,7,[439,145,477,53,487,358,452,366]],[-108.6,-27.2,-103.7,-24.9,34.2,1.7,7,[481,42,509,45,537,357,505,361]],[-101.4,-23.3,-96.6,-21.1,30,1.7,7,[514,15,554,13,598,367,553,361]],[-88.6,-22.8,-73,-20,31.3,1.7,7,[579,2,701,3,718,368,622,368]],[-69.6,-71,-66.7,-72.5,20.6,1.1,8,[255,278,285,281,277,443,249,441]],[-57.5,-68.7,-53,-64.3,15.1,1.3,8,[354,219,385,212,386,431,352,435]]],Vo=6,Th=5;var As=Xp.map(([i,t,e,n,s,r,o],a)=>{let c=e-i,l=n-t,u=Math.hypot(c,l);return{x:i,z:t,top:s,base:r,source:o,i:a,len:u,ax:c/u,az:l/u}});As.push({...As[21],x:-52.6,z:-64.4,ax:.716,az:.698,len:16.2,top:15});function qp(i,t,e){let n=i.attributes.position,s=new Float32Array(n.count*4),r=new N,o=new N,a=new N,c=0;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1),a.fromBufferAttribute(n,l+2);let u=(r.x+o.x+a.x)/3,h=(r.z+o.z+a.z)/3;if(u<-175||u>70||h>56||h<-96)continue;let f=o.sub(r).cross(a.sub(r)).normalize();if(Math.abs(f.y)>.24)continue;let d,x=1/0;for(let w of As){if(!w.len)continue;let E=Math.abs((u-w.x)*w.az-(h-w.z)*w.ax),M=(u-w.x)*w.ax+(h-w.z)*w.az,v=Math.abs(f.x*w.az-f.z*w.ax);M<-.3||M>w.len+.3||E>.48||v<.987||E>x||(d=w,x=E)}let _=(n.getY(l)+n.getY(l+1)+n.getY(l+2))/3-51.95;if(!d&&u>26&&u<33.6&&h>-18.3&&h<-11.3&&_<34.2&&(d=As[10]),u>-41.1&&u<-38.9&&h>17.9&&h<30.1&&_>31.4&&(d=As[13]),Math.abs(Math.hypot(u+134.85,h+7.25)-5.72)<.32&&_<50&&(d=As[16]),d&&[15,19,20].includes(d.i)&&(d=As[15]),!d)continue;let{i:m,ax:p,az:S,base:g,top:y,len:b,source:T}=d;for(let w=l;w<l+3;w++)s[4*w]=m===16?.5-Math.atan2(n.getZ(w)+7.25,n.getX(w)+134.85)/3.28:((n.getX(w)-d.x)*p+(n.getZ(w)-d.z)*S)/b,s[4*w+1]=(n.getY(w)-51.95-g)/(y-g),s[4*w+2]=m+1,s[4*w+3]=T===2||T===3?1:0;c++}c&&(i.setAttribute("streetUV",new $t(s,4)),t.uniforms.streetPhoto={value:e},t.vertexShader=`attribute vec4 streetUV; varying vec4 shot;
`+t.vertexShader.replace("u=uv;","u=uv;shot=streetUV;"),t.fragmentShader=`uniform sampler2D streetPhoto; varying vec4 shot;
`+t.fragmentShader.replace("float fog=1.",`
 if(shot.z>.5&&shot.y>=0.&&shot.y<1.012){
   float tile=floor(shot.z+.5)-1.;
   vec2 coords=vec2(shot.x,1.-shot.y);
   if(tile==15.){
    float d=shot.x*7.6;
    if(d>12.){tile=20.;coords=vec2((d-12.)/11.6,1.-(shot.y*26.+.7)/24.5);}
    else if(d>7.6){tile=19.;coords=vec2((d-7.6)/4.4,1.-(shot.y*26.+.6)/19.5);}
   }
   vec2 grid=vec2(${Vo}.,${Th}.);
   vec2 at=vec2(mod(tile,grid.x),floor(tile/grid.x));
   vec2 scale=vec2(.98,.984)/grid;
   vec2 st=(at+vec2(.01,.008))/grid+clamp(coords,0.,1.)*scale;
   vec3 raw=textureGrad(streetPhoto,st,dFdx(coords)*scale,dFdy(coords)*scale).rgb;
   vec3 dusk=raw*mix(vec3(.69,.66,.84),vec3(1.12,.79,.62),light);
   vec3 night=raw*vec3(.91,.85,.97);
   vec3 tone=mix(dusk,night,shot.w)+vec3(.027,.018,.065);
   tone+=max(raw-.57,0.)*vec3(.37,.21,.085);
   col=mix(col,tone,smoothstep(0.,.012,shot.y));
 }
 float fog=1.`))}function Yp(i,t,e){let n=new we;n.position.set(-30,51.95,-34.5),n.rotation.y=Math.PI/4,i.add(n);let s=new se({color:11184578}),r=new se({color:3747401});function o(h,f,d,x,_=0){let m=new Yt(h,f);return m.position.set(d,x,_),n.add(m),m}for(let h of[-1,1]){let f=h*5.65;e?.push([-30+f*Math.SQRT1_2,-34.5-f*Math.SQRT1_2,.22]),o(new hn(.15,.22,4.3,20),s,f,2.15);for(let S of[.3,3.7,4.05,4.21])o(new hn(.28,.28,.12,20),r,f,S);let d=new ls(new N(f,4.25,0),new N(f,7.35,0),new N(h*3.1,7.35,0));o(new us(d,32,.34,16,!1),s,0,0),o(new hn(.032,.032,1.1),r,h*3.2,6.8);let x=document.createElement("canvas");x.width=768,x.height=112;let _=x.getContext("2d");_.font="bold 92px sans-serif",_.fillStyle="#18213c",_.textAlign="center",_.fillText("\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u8857",384,93);let m=new ve(3.68,.54,40,1),p=m.attributes.position;for(let S=0;S<p.count;S++){let g=h*p.getX(S)/3.68+.5,y=d.getPointAt(me.clamp(1-g,0,1)),b=d.getTangentAt(me.clamp(1-g,0,1)),T=p.getY(S)*h;p.setXYZ(S,y.x+b.y*T,y.y-b.x*T,.344)}o(m,new se({map:new rn(x),transparent:!0}),0,0)}o(new be(7.6,.64,.74),new se({color:9904202}),0,6);let a=new ve(7.58,.63),c=a.attributes.uv,l=23;for(let h=0;h<c.count;h++)c.setXY(h,(l%Vo+.01+.98*c.getX(h))/Vo,(Math.floor(l/Vo)+.992-.984*c.getY(h))/Th);let u=new Ie({uniforms:{atlas:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D atlas;void main(){vec3 c=texture2D(atlas,st).rgb;gl_FragColor=vec4(smoothstep(.18,.91,c)*vec3(1.,.94,.92),1.);}"});o(a,u,0,6,.372),o(a,u,0,6,-.372).rotation.y=Math.PI}function Zp(i,t,e){let n=i.toNonIndexed(),s=n.attributes.position,r=new Float32Array(s.count*3),o=new N,a=new N,c=new N;for(let l=0;l<s.count;l+=3){o.fromBufferAttribute(s,l),a.fromBufferAttribute(s,l+1).sub(o),c.fromBufferAttribute(s,l+2).sub(o);let u=a.cross(c),h=Math.hypot(u.x,u.z);if(h<1e-5||Math.abs(u.y)>h*.62)continue;let f=u.x/h,d=u.z/h,x=Math.round((o.x*f+o.z*d)*2),_=Math.abs(Math.sin(x*5.374+Math.round(f*24)*31.42)*491.37)%1;Math.abs(x+59)<3&&d>.95&&(_=.21);for(let m=l;m<l+3;m++)r[m*3]=s.getX(m)*d-s.getZ(m)*f,r[m*3+1]=s.getY(m)-51.95,r[m*3+2]=1+_}return n.setAttribute("facadeUV",new $t(r,3)),t.uniforms.facades={value:e},t.vertexShader=`attribute vec3 facadeUV;varying vec3 building;
`+t.vertexShader.replace("u=uv;","u=uv;building=facadeUV;"),t.fragmentShader=`uniform sampler2D facades;varying vec3 building;
`+t.fragmentShader,n}var Jp=`
 if(building.z>.5){
  float seed=building.z-1.;
  float y=max(building.y,0.);
  float metres=building.x+seed*19.;
  float level=3.35+.65*seed;
  float kind=seed<.35?0.:seed<.71?1.:2.;
  float floorId=floor(y/level);
  float bayWidth=kind==1.?10.:kind==0.?14.6:16.;
  vec2 uvWall=vec2(metres/bayWidth,y/(level*4.));
  vec2 slot=vec2(kind==1.?1.:0.,kind==2.?1.:0.);
  // Spread retail units among offices only at street height.
  float unit=floor(metres/9.);
  bool shop=y<7.2&&hash(vec2(seed*16.,unit))>.46&&length(p.xz)<245.;
  if(shop){slot=vec2(1.);uvWall=vec2(metres/9.,y/7.2);}
  vec2 coord=(slot+.008+.984*vec2(fract(uvWall.x),1.-fract(uvWall.y)))*.5;
  vec3 face=textureGrad(facades,coord,dFdx(uvWall)*vec2(.492,-.492),dFdy(uvWall)*vec2(.492,-.492)).rgb;
  float room=hash(vec2(floor(uvWall.x*4.),floorId+seed*87.));
  float lit=smoothstep(.42,.86,max(face.r,face.g));
  float reflection=pow(1.-abs(dot(n,d)),3.);
  vec3 tint=mix(vec3(.7,.77,1.),vec3(1.08,.87,.76),light);
  vec3 surf=face*tint*(.78+ao*.16)+vec3(.028,.025,.08);
  if(!shop){
    float windowBand=smoothstep(.10,.18,fract(y/level))*(1.-smoothstep(.86,.97,fract(y/level)));
    float variation=mix(.45,1.22,smoothstep(.2,.82,room));
    surf*=mix(1.,variation,windowBand*(kind==1.?.32:.89));
    surf+=vec3(.27,.14,.064)*lit*lit*variation*windowBand;
    surf+=vec3(.23,.18,.26)*reflection*(1.-lit);
    surf*=.86+.22*seed;
  }else{
    surf+=face*lit*.27;
  }
  col=mix(surf,base*vec3(.65,.59,.74),.07);
 }
`;var Ji=!0,Ir,Dr,Pr,Yn=i=>document.querySelector(i),Es=(...i)=>new N(...i),bn=new os,Je=new He(48,1,.05,3300);var Ce,Al,wh,Ah,Kp=23,Xe=()=>(Kp=Kp*16807%2147483647)/2147483647,Cs={value:0},jp={value:Es(-1,.119,.08).normalize()};function Sn(i,t,e=0,n=0,s=0){let r=new Yt(i,t);return r.position.set(e,n,s),bn.add(r),r}var zv=`
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*noise2(p)+.27*noise2(p*2.1)+.14*noise2(p*4.3)+.07*noise2(p*9.2)+.035*noise2(p*19.);}
`;function Ci(i,t){return new Ie({side:Pe,uniforms:{t:Cs,sun:jp,photo:{value:t}},vertexShader:`
 varying vec3 p;varying vec2 u;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float t;uniform vec3 sun;uniform sampler2D photo;varying vec3 p;varying vec2 u;
 ${zv}
 void main(){vec3 d=normalize(p-cameraPosition);float r=distance(d,sun);vec3 col;
 ${i}
 gl_FragColor=vec4(col,1.);}`})}var Go=Sn(new Kn(2600,48,28),Ci(`
 float h=max(0.,d.y);
 col=mix(vec3(1.,.61,.46),vec3(.68,.39,.57),smoothstep(.015,.27,h));
 col=mix(col,vec3(.095,.14,.36),smoothstep(.15,.63,h));
 col+=vec3(.24,.22,.07)*exp(-4.*r);
 vec2 q=d.xz/(h+.055)*vec2(1.2,2.3)+vec2(t*.012,3.5);
 float c=fb(q+fb(q*.65)*.9);
 float w=smoothstep(.44,.68,c)*smoothstep(.0,.1,h);
 vec3 vapor=mix(vec3(1.,.57,.46),vec3(.27,.21,.44),smoothstep(.46,.75,c+h*.16));
 col=mix(col,vapor,w*.77);
 col+=vec3(1.,.58,.24)*(.44*exp(-10.*r)+.55*exp(-32.*r));
 col=mix(col,vec3(1.,1.,.88),1.-smoothstep(.033,.034,r));
 col+=smoothstep(.998,1.,hash(floor(d.xz*450.)))*smoothstep(.29,.62,h)*.6;
`));function Qp(i,t=!1){return Ci(`
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 float dist=length(cameraPosition-p);
 vec3 base=${i?"texture2D(photo,u).rgb":"vec3(.43)"};
 float light=max(0.,dot(n,sun));
 float up=abs(n.y);
 float ao=smoothstep(49.,92.,p.y);
 col=(base*.91+.08)*mix(vec3(.29,.32,.56),vec3(1.38,.73,.43),light)*(.87+.23*ao)+vec3(.045,.035,.095);
 vec2 grid=vec2((p.x*n.z-p.z*n.x)*.56,p.y*.29);
 float on=step(.73,hash(floor(grid)));
 vec2 edge=abs(fract(grid)-.5);
 float pane=(1.-smoothstep(.28,.36,edge.x))*(1.-smoothstep(.15,.26,edge.y));
 col+=vec3(1.,.61,.28)*on*pane*(1.-up)*(.24+.35*ao)*smoothstep(0.,30.,dist);
 ${t?"":`
 // Recessed windows at street level. The glass tint follows each bay.
 vec2 bay=vec2((p.x*n.z-p.z*n.x)*.44,p.y-51.95);
 float frame=smoothstep(.025,.047,abs(fract(bay.x)-.5));
 float glass=frame*smoothstep(.35,.47,bay.y)*(1.-smoothstep(2.96,3.04,bay.y));
 vec3 glow=mix(vec3(.24,.22,.38),vec3(.95,.48,.25),smoothstep(.52,.88,hash(vec2(floor(bay.x),floor(p.x*.1+p.z*.1)))));
 float lightStrip=1.-smoothstep(.018,.056,abs(bay.y-3.31));
 float shelf=1.-smoothstep(.02,.06,abs(bay.y-2.4));
 col=mix(col,col*.66+glow*(.32+.36*bay.y/3.)*(1.-shelf*.75),glass*(1.-up));
 col+=vec3(.97,.58,.28)*lightStrip*.73*(1.-up);
 `}
 ${t?"":Jp}
 float fog=1.-exp(-dist*.0022);
 vec3 haze=mix(vec3(.55,.38,.55),vec3(1.,.59,.41),exp(-2.6*r));
 col=mix(col,haze,fog*${t?".90":".78"});
 col+=vec3(1.,.51,.22)*exp(-5.*r)*.52;
 `,i)}async function $p(i){let t=Ji?i:Uint8Array.from(atob(i),e=>e.charCodeAt(0));return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function tm(i,t){let[e,n,s,r]=Ji?await zp():JSON.parse(Yn("#assets").textContent);Yn("#assets")?.remove();let o=new vi;Pr=await o.loadAsync(Ji?"facade.webp":"data:image/png;base64,"+Yn("#facadeData").textContent),Pr.flipY=!1,Pr.anisotropy=4,Yn("#facadeData")?.remove(),Dr=await o.loadAsync(Ji?"street.webp":"data:image/webp;base64,"+Yn("#streetData").textContent),Dr.flipY=!1,Dr.anisotropy=8,Yn("#streetData")?.remove(),Ir=await o.loadAsync(Ji?"detail.webp":"data:image/webp;base64,"+Yn("#detailData").textContent),Ir.flipY=!1,Ir.anisotropy=8,Yn("#detailData")?.remove(),Hp(bn,Ir,Pr),Wp(bn),i&&await i(await o.loadAsync(Ji?r:"data:image/png;base64,"+r));for(let c=0;c<e.length;c+=10)await Promise.all(e.slice(c,c+10).map(async([l,u,h])=>{Ji&&(Yn("#loading").textContent="\u8857\u4E26\u307F\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u3000"+Math.round(c/e.length*100)+"%");let f=new he,d=new sr(new Float32Array(await $p(l)),5);f.setAttribute("position",new as(d,3,0)),f.setAttribute("uv",new as(d,2,3)),f.setIndex(new $t(new Uint32Array(await $p(u)),1));let x=h?Ji?await kp(o,h):await o.loadAsync("data:image/webp;base64,"+h):null;x&&(x.flipY=!1),t?.(f);let _=Qp(x),m=Pr?Zp(f,_,Pr):f;Dr&&qp(m,_,Dr),Ir&&Gp(m,_,Ir),Sn(m,_)}));{Ce=Vp();let c=new Mi(16772306,1.12);c.position.set(3,5,4);let l=new Mi(11258623,1.23);l.position.set(1,2,-4),bn.add(c,l)}bn.add(Ce),Ce.position.set(65,112.988,22),Ce.rotation.y=2.85,Al=Ce.getObjectByName("head"),wh=Ce.getObjectByName("tail_01"),Ah=Ce.getObjectByName("ear_l"),Ce.userData.animate||Ce.traverse(c=>{if(c.isMesh){if(c.material.side=Pe,c.material.roughness=.86,c.material.name==="M_Akita_Leather"&&(c.visible=!1),c.material.name==="M_Akita_Dark"){c.material.color.set(1511450),c.material.roughness=.48;return}c.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.62;outgoingLight+=vec3(1.,.42,.105)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*.46;
 #include <opaque_fragment>`)}}});let a=new Mi(16760180,4);a.position.copy(jp.value).y=.45,bn.add(a,new fs(16768731,6377364,1.4))}function em(i){let t=[];for(let o=0;o<3200;o++){let a=Xe()*6.283,c=(i?570:475)+Xe()*1100,l=14+Xe()**4*120+Xe()**24*90;t.push(new be(12+Xe()*34,l,12+Xe()*30).translate(Math.sin(a)*c,48+l/2,Math.cos(a)*c))}Sn(Dn(t),Qp(null,!0)),Sn(new be(3e3,.5,3e3),i||Ci(`
 float glint=exp(-abs(d.z-.08)*6.)*fb(p.xz*vec2(1.6,.25));
 col=vec3(.095,.10,.18)+vec3(.56,.26,.12)*glint+noise2(p.xz*4.)*.045;
 col=mix(col,vec3(.65,.38,.44),1.-exp(-.002*length(p-cameraPosition)));
 `),0,51.7);let e=[];for(let[o,a,c,l,u]of[[.8,-.4,66.5,6,38],[-1.2,.9,-31.5,5.6,36],[8.3,-17.8,4,5.2,15],[26.7,3,94,5,15],[-7.6,18.5,8,6.2,16],[-27.5,-1.2,84,5.2,15]])for(let h=0;h<u;h++)e.push(new be(.55,.015,l).translate((h-(u-1)/2)*1.1,0,0).rotateY(-c*Math.PI/180).translate(o,51.98,a));if(Sn(Dn(e),Ci("col=vec3(.66,.55,.56)*(.71+.29*noise2(p.xz*12.));")),i)return;Sn(new be(14,1.6,20),Ci(`
 float shadow=smoothstep(.19,.49,length((p.xz-vec2(65.,22.))*vec2(.54,1.)));
 col=(vec3(.135,.12,.19)+fb(p.xz*12.)*.12+noise2(p.xz*160.)*.04)*(.33+.67*shadow);
 col+=vec3(.38,.16,.06)*exp(-abs(p.x-64.)*2.);
 vec2 local=mat2(-.958,.287,-.287,-.958)*(p.xz-vec2(65.,22.));
 float pad=length(vec2(min(abs(local.x-.395),abs(local.x+.095))*.66,abs(abs(local.y)-.155)));
 col*=.15+.85*smoothstep(.01,.124,pad);
 `),71,112.2,22);let n=[];for(let o=0;o<5200;o++){let a=64+Xe()*5,c=16+Xe()*12,l=.04+Xe()**3*.38;Math.abs(c-22)<.6&&a<66||n.push(a,113,c,a+.017,113,c+.012,a-.14*l,113+l,c+Xe()*.15)}let s=new he;s.setAttribute("position",new Kt(n,3));let r=Ci("col=mix(vec3(.08,.07,.15),vec3(1.,.56,.20),smoothstep(113.,113.42,p.y));");r.vertexShader=r.vertexShader.replace("u=uv;","p.z+=.18*(p.y-113.)*sin(t*2.+p.x+p.z*3.);u=uv;").replace("varying vec3","uniform float t;varying vec3"),Sn(s,r)}var kv=!0;var ni,Ho,Lr=(i,t,e)=>{let n=Yn("#"+i);n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+t+'"/></svg>',e&&n.setAttribute("aria-label",e)};function nm(){if(!ni){ni=new AudioContext,Ho=ni.createGain(),Ho.gain.value=0,Ho.connect(ni.destination);for(let[t,e]of[110,164.81,220.4,246.94,329.63,440,493.88,659.25].entries()){let n=ni.createOscillator(),s=ni.createGain(),r=ni.createOscillator(),o=ni.createGain();n.frequency.value=e,r.frequency.value=(t+1)/48,o.gain.value=s.gain.value=.038/(1+t*.45),r.connect(o).connect(s.gain),n.connect(s).connect(Ho),r.start(),n.start()}}let i=Yn("#sound").getAttribute("aria-label")==="\u97F3\u3092\u51FA\u3059";Ho.gain.setTargetAtTime(i?.68:0,ni.currentTime,.3),kv||ni.suspend(),Lr("sound","M3 9h4l5-4v14l-5-4H3z "+(i?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 10l5 5m0-5-5 5"),i?"\u6D88\u97F3":"\u97F3\u3092\u51FA\u3059")}function im(i,t){Yp(bn,Dr,i);let e=u=>new se({color:u});function n(u,h,f,d,x,_,m,p,S="#1f1e39",g=!1){let y=document.createElement("canvas");y.width=1024,y.height=512;let b=!g;b&&(y.height=Math.round(1024*_/x));let T=y.getContext("2d");if(T.fillStyle=S,T.fillRect(0,0,1024,y.height),g){let M=T.createLinearGradient(0,0,0,512);M.addColorStop(0,"#433476"),M.addColorStop(.67,"#f47787"),M.addColorStop(1,"#ffa55d"),T.fillStyle=M,T.fillRect(0,0,1024,512),T.fillStyle="#ffdc99",T.beginPath(),T.arc(520,323,186,0,7),T.fill(),T.fillStyle="#29254b";for(let v=0;v<1024;v+=16)T.fillRect(v,390-Xe()**4*150,17,300);for(let v=0;v<512;v+=5)T.fillStyle="#14143244",T.fillRect(0,v,1024,2)}if(T.textAlign="center",T.textBaseline="middle",T.fillStyle=p,T.font="bold "+(g?80:Math.min(370,1540/m.length))+"px sans-serif",b){let M=Math.min(y.height*.57,1600/m.length);T.font="600 "+M+"px sans-serif",T.shadowBlur=7,T.shadowColor=p,T.fillText(m,512,y.height*.53,944),T.shadowBlur=0,T.fillStyle="#ffefd44d",T.fillRect(0,1,1024,3),T.fillRect(0,y.height-4,1024,2)}else T.fillText(m,512,g?75:256,950);let w=new rn(y);w.colorSpace=Me,b&&(w.anisotropy=4);let E=Sn(new ve(x,_),new se({map:w}),u,h,f);E.rotation.y=d,t&&(E.updateMatrixWorld(),t.push(E))}let s=[],r=[],o=[];for(let[u,h]of[[-18,-19],[-11,-23],[21,-14],[30,-6],[30,12],[16,20],[8,26],[-21,15],[-34,6],[-32,-11],[-24,-18],[-35,18]]){s.push(new hn(.075,.14,6,8).translate(u,55,h)),o.push(new Kn(.23,8,6).translate(u,58,h));let f=u*1.22,d=h*1.22;i?.push([u,h,.16],[f,d,.32]),s.push(new hn(.16,.32,5,7).translate(f,54.5,d));for(let x=0;x<24;x++)r.push(new co(.55+Xe(),1).translate(f+Xe()*3-1.5,56+Xe()*2,d+Xe()*3-1.5))}Sn(Dn(r),Ci("col=mix(vec3(.06,.065,.12),vec3(.36,.28,.19),smoothstep(55.,60.,p.y)*fb(p.xz*4.));")),Sn(Dn(s),e(2957876)),Sn(Dn(o),e(16765561));let a=[];for(let u=0;u<950;u++)a.push(Xe()*24-12,Xe()*11,Xe()*24-12);let c=new he;c.setAttribute("position",new Kt(a,3));let l=new so(c,new Ie({uniforms:{t:Cs},transparent:!0,depthWrite:!1,blending:po,vertexShader:`uniform float t;varying float lum;void main(){
 vec3 p=position;lum=.46+.37*sin(t*1.7+p.x*44.);
 p.y=mod(p.y+.21*t,11.);p.z+=.55*sin(t*.7+p.x);p.x+=.22*cos(t+p.z);
 vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(35./(-q.z),2.,13.);}`,fragmentShader:"varying float lum;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.59,.2,lum*pow(max(0.,1.-r*2.),2.));}"}));return l.position.set(65,112,22),bn.add(l),l}var Ke,mn,Ur=!1,ai=!1,Bh,Ps,Rh,si=!1,Ri=!1,Jt=i=>document.querySelector(i),Jo=me.clamp,El=Jt("#view"),rm=[],Eh=new fo,Il=new Set,Ko=[],Ih=[],Vv=Array.from({length:20},(i,t)=>[Math.cos(t*Math.PI/10),Math.sin(t*Math.PI/10)]),qt=Jt("#map").getContext("2d"),Nr=document.createElement("canvas"),et={x:0,z:0,yaw:0,pitch:.22,zoom:4.4,heading:0,step:0,pace:0},Cl,Xo,Is,om,Nn=!1,Fr=0,Pl=!1,ii,Wo,qo=0,Yo=0,Ch=[],Zn=!1,Ii=!1,Ph=!0,Or=!0,ri=51.95;function Hv(i){let t=Nr.width=Nr.height=i.image.width,e=Nr.getContext("2d");e.drawImage(i.image,0,0);let n=e.getImageData(0,0,t,t);Cl=new Uint8Array(t*t);for(let r=0;r<Cl.length;r++){let o=r*4,a=n.data[o],c=n.data[o+1];Cl[r]=a,n.data[o]=a?95:c?30:54,n.data[o+1]=a?84:c?30:50,n.data[o+2]=a?118:c?59:84}e.putImageData(n,0,0),e.scale(t/4096,t/4096),i.flipY=!1;let s=Ci(`
 vec2 uvMap=p.xz/1024.+.5;
 vec3 mask=texture2D(photo,uvMap).rgb;
 float grit=hash(floor(p.xz*86.));
 float light=fb(p.xz*.23)+.22*grit;
 vec2 tile=abs(fract(p.xz*1.4)-.5);
 float seam=smoothstep(.461,.495,max(tile.x,tile.y));
 vec3 stone=vec3(.18,.16,.23)+light*.13-seam*.038;
 vec3 asphalt=vec3(.082,.082,.15)+light*.115;
 col=mix(stone,asphalt,mask.g);
 col+=vec3(.49,.24,.115)*max(0.,1.-abs(mask.b-.5)*8.)*.6;
 col+=vec3(.57,.24,.13)*fb(p.xz*vec2(1.2,6.))*pow(1.-abs(d.y),6.)*(.43+.57*exp(-abs(d.z-.08)*6.));
 
 // Centre street paving and pools of coloured light along both shop rows.
 float centre=mix(.50*p.x-14.,.39*p.x-30.,smoothstep(-176.,-97.,p.x));
 centre=mix(centre,p.x-4.,smoothstep(-73.,-43.,p.x));
 float lane=abs(p.z-centre);
 if(p.x< -33.&&p.x> -323.&&lane<8.){
  vec2 q=vec2(.90*p.x+.435*p.z,-.435*p.x+.90*p.z);
  vec2 blocks=q*vec2(1.8,3.6);
  blocks.x+=mod(floor(blocks.y),2.)*.5;
  vec2 borders=min(fract(blocks),1.-fract(blocks));
  vec2 aa=min(fwidth(blocks),vec2(.48));
  vec2 cracks=smoothstep(vec2(.017)-aa,vec2(.03)+aa,borders);
  float pavement=(.72+.3*cracks.x*cracks.y)*(.92+.16*hash(floor(blocks)));
  vec3 paving=vec3(.18,.155,.203)*pavement+grit*.048;
  float pool=.5+.5*sin(q.x*.87+noise2(q*.29)*2.);
  vec3 glow=mix(vec3(.15,.045,.09),vec3(.085,.077,.18),noise2(q*.48));
  paving+=pool*glow*(.5+smoothstep(1.,5.,lane));
  col=mix(col,paving,1.-smoothstep(5.,8.,lane));
 }
 col=mix(col,vec3(.65,.38,.44),1.-exp(-.002*length(p-cameraPosition)));
 `,i);em(s),om=im(Ko,rm);for(let[r,o,a]of Ko)e.fillStyle="#e8a971",e.beginPath(),e.arc(2048+r*4,2048+o*4,3,0,7),e.fill();Is=Sn(new ve(2.2,1.12),new Ie({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 a; void main(){a=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 a;void main(){gl_FragColor=vec4(.035,.02,.07,.72*(1.-smoothstep(.05,.49,length(a))));}"})),Is.rotation.x=-Math.PI/2}function Dh(i,t){if(i*i+t*t>450*450)return!0;let e=Nr.width;if(Cl[Math.round(e*(.5+t/1024))*e+Math.round(e*(.5+i/1024))])return!0;for(let[n,s,r]of Ko)if((n-i)**2+(s-t)**2<r*r)return!0;return!1}function Zo(i,t,e=.76){if(Dh(i,t))return!1;for(let[n,s]of Vv)if(Dh(i+e*n,t+e*s))return!1;for(let[n,s,r]of Ko)if((i-n)**2+(t-s)**2<(e+r)**2)return!1;return!0}function sm(i,t){let e=Math.ceil(Math.hypot(i,t)/.095);for(let n=0;n<e;n++)Zo(et.x+i/e,et.z)&&(et.x+=i/e),Zo(et.x,et.z+t/e)&&(et.z+=t/e)}function Dl(i=0){if(Ke?.close(),mn?.reset(),ai=!1,Object.assign(et,{x:6.3,z:14.2,yaw:-.23,pitch:.065,zoom:4.7,heading:Math.PI/2+.37,step:0,pace:0}),et.orbit=0,Bh.reset(),Ds(),Or=!0,i){let[,t,e,n,s]=Eo[i],r=s==="\u5C4B\u4E0A",o=s==="\u30DB\u30FC\u30E0";Object.assign(et,{x:t,z:e,yaw:n,heading:Math.PI/2-n,pitch:r?.4:i===5||i===6?-.24:-.07,y:r||o?Ps.floor(t,e,270):0})}}var oi=Xd(i=>{i!==null?(Dl(i),Br(0,0,0),Rs(!1)):Ds(),Fr=0});function Rl(){Ds(),oi.open()}function Lh(i){i===-1||i===nl.length?Dl(i===-1?10:7):(Ds(),mn.reset(),ai=!1,Ke.enter(i,et)),Br(0,0,0),Or=!0,Fr=0}function am(){Nn||oi.active||(Ke.current?(Ds(),oi.elevator(nl,Ke.current.index,Lh)):el(et)&&Lh(et.y>218?nl.length-1:7))}function cm(){let i=Ke.current,t=Jt("#square");t.hidden=!i&&!el(et),document.querySelector("main").classList.toggle("indoor",!!i);let e=Ii?"L1\u3000":matchMedia("(pointer:coarse)").matches?"":"F\u3000";if(i){Ke.mini(qt,et),Jt("#where").textContent=i.f.label+"\u3000"+i.f.name,Jt("#ride").hidden=!0,Jt("#jump").hidden=!1,Jt("#jump").textContent="\u30B8\u30E3\u30F3\u30D7",Jt("#hint").textContent="",t.textContent=e+"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC";return}t.hidden||(t.textContent=e+(et.y>218?"47F\u306B\u5165\u308B":"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2\u306B\u5165\u308B"));let{x:n,z:s}=et;qt.clearRect(0,0,360,360),qt.save(),qt.translate(180,180),qt.scale(.69,.69),qt.drawImage(Nr,-2048-n*4,-2048-s*4,4096,4096),qt.lineWidth=3,qt.strokeStyle="#ffd198",qt.beginPath(),qt.arc(-4*n,-4*s,14,0,Math.PI*2),qt.stroke(),qt.strokeStyle="#ffab82",qt.beginPath(),qt.arc(-4*n,-4*s,1800,0,Math.PI*2),qt.stroke(),qt.restore(),qt.save(),qt.translate(180,180),qt.rotate(lm());let r=qt.createLinearGradient(0,0,0,-140);r.addColorStop(0,"#ffbf7888"),r.addColorStop(1,"#ffbf7800"),qt.fillStyle=r,qt.beginPath(),qt.moveTo(0,0),qt.lineTo(-96,-140),qt.lineTo(96,-140),qt.fill(),qt.fillStyle="#ffc28e",qt.strokeStyle="#211b31",qt.lineWidth=3,qt.beginPath();for(let x of[[0,-24],[18,18],[0,12],[-18,18]])qt.lineTo(...x);qt.closePath(),qt.fill(),qt.stroke(),qt.restore(),qt.fillStyle="#fff",qt.font="bold 25px system-ui",qt.fillText("N",170,35);let o=Math.hypot(n,s);Jt("#where").textContent=o<24?"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":"\u4EA4\u5DEE\u70B9\u307E\u3067 "+Math.round(o)+" m";let a=Ii?"\xD7":"Space",c=Ii?"\u25CB":"C",l=window.matchMedia("(pointer:coarse),(max-width:720px)").matches&&!Ii,u=l?"\u30B8\u30E3\u30F3\u30D7":a,h=l?"\u96E2\u3059":c,f=Math.round(et.y)+" m",d={climb:"\u58C1\u767B\u308A\u3000"+f+"\u3000"+u+" \u3067\u4E0A\u3078",mantle:"\u4E57\u308A\u8D8A\u3048\u4E2D",glide:"\u6ED1\u7A7A\u3000"+f+"\u3000"+(l?"\u5DE6\u53F3\u3067\u65CB\u56DE":h+" \u3067\u9589\u3058\u308B"),air:f+"\u3000"+(l?"\u6ED1\u7A7A\u30DC\u30BF\u30F3":Ii?"\u25B3":a)+" \u3067\u6ED1\u7A7A",walk:et.y>.1?"\u5C4B\u4E0A\u3000"+f+(et.brake?"\u3000\u79FB\u52D5\u3092\u4E00\u5EA6\u96E2\u3059":"\u3000\u7E01\u304B\u3089\u30B8\u30E3\u30F3\u30D7"):""};Jt("#hint").textContent=o>445?"\u6563\u6B69\u30A8\u30EA\u30A2\u306E\u7AEF\u3067\u3059":d[et.mode],mn.hud(et,Ii),document.querySelector("main").classList.toggle("passenger",mn.riding||mn.waiting),Jt("#jump").hidden=et.mode==="glide",Jt("#jump").textContent=et.mode==="air"?"\u6ED1\u7A7A":et.mode==="climb"?"\u4E0A\u3078":"\u30B8\u30E3\u30F3\u30D7",Jt("#drop").textContent=et.mode==="glide"?"\u9589\u3058\u308B":"\u96E2\u3059"}function Br(i,t,e,n=0){let s=et.mode==="climb",r=et.mode==="glide",o=et.mode==="air",a=Math.hypot(t,e,s?n:0)/Math.max(1e-4,i);if(a>.05&&!s&&et.mode!=="mantle"){let f=Math.atan2(-e,t)-et.heading;et.heading+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-18*i))}et.pace=me.damp(et.pace,o||r?0:Math.min(a/2.6,1),15,i);let c=Cs.value,l=et.pace;et.step+=i*(6.8+a*1.48)*l;let u=et.normal;if(Ce.position.set(et.x,ri+et.y-.003+.024*l*Math.abs(Math.sin(et.step)),et.z),Ce.rotation.set(et.bank,et.heading,r?-.08:o?Math.atan(et.vy*.04):0,"YZX"),s||et.mode==="mantle"){let f=Es(0,1,0),d=f.clone().multiplyScalar(Math.cos(et.gripAngle)).addScaledVector(Es(u.z,0,-u.x),Math.sin(et.gripAngle)),x=new Hn().setFromRotationMatrix(new Bt().makeBasis(d,u,d.clone().cross(u)));if(s){Eh.set(Ce.position,u.clone().negate()),Eh.far=.76;let _=Eh.intersectObjects(rm,!1)[0];Ce.position.addScaledVector(u,.03-(_?.distance??.76))}else x.slerp(Ce.quaternion,me.smoothstep(et.ledge.t,0,.68));Ce.quaternion.copy(x)}Rh.visible=r;for(let[f,d,x,_]of Ih){let m=et.step+_,p=Math.max(0,Math.sin(m));f.rotation.z=l*(.52*Math.cos(m)+.28*p),d.rotation.z=-.65*l*p,(o||r)&&(f.rotation.z=f.name.startsWith("f")?.68:-.72,d.rotation.z=r?-.18:-.46),x.rotation.z=-f.rotation.z-d.rotation.z}Al.rotation.y=.14*Math.sin(c*.97)*(1-l),Al.rotation.z=.055*Math.sin(2*c)+.04*l*Math.cos(et.step*2),wh.rotation.x=.25*Math.sin(3*c+et.step*.5),Ah.rotation.x=.13*Math.sin(c*3)**9,Ce.userData.animate?.(c,l);let h=Ke.current?0:mn.riding?et.y:Ps.floor(et.x,et.z,et.y+.18);Is.visible=!s&&et.mode!=="mantle"&&et.y-h<4,Is.position.set(et.x,ri+h+.046,et.z),Is.rotation.z=et.heading,Ke.current&&(Ce.position.y-=ri,Is.position.y-=ri),om.position.set(et.x,ri+et.y,et.z)}function lm(){let{yaw:i,mode:t}=et,e=i+et.orbit;if(t==="climb"){let n=Math.atan2(-et.normal.x,et.normal.z);e=n+Jo(Math.atan2(Math.sin(e-n),Math.cos(e-n)),-1.28,1.28)}return e}function Uh(){if(!(et.mode!=="walk"||Nn)){if(mn.riding){Ur=!0;return}ai=!ai,ai&&(et.portraitAngle=et.heading+.51)}}function Nh(){if(Ke.current){Ke.camera(Je,et,ai);return}if(mn.camera(Je,Go))return;if(ai&&et.mode==="walk"){let y=et.portraitAngle,b=Ce.localToWorld(Es(.19,.71,0)),T=Es(Math.cos(y),.145,-Math.sin(y)).normalize(),w=Ps.cast(b.x,b.y-ri,b.z,T.x,T.y,T.z,2.27);Je.position.copy(b).addScaledVector(T,w?Math.max(.24,w.distance-.11):2.16),Je.lookAt(b),Go.position.copy(Je.position);return}let{pitch:i,x:t,y:e,z:n,zoom:s,mode:r}=et,o=lm(),a=Math.sin(o),c=-Math.cos(o),l=r==="climb",u=r==="glide",h=e+(l?.45:u?.72:1.16+Math.min(.24,s*.052)),f=Math.max(0,-.07-i),d=(s+(u?2.7:0))*Math.cos(Math.max(-.07,i)),x=d*Math.tan(Math.max(-.07,i))+(l?.52:u?.94:1.18-(h-e)),_=Es(-a*d,x,-c*d),m=_.length();_.normalize();let p=Ps.cast(t,h,n,_.x,_.y,_.z,m+.25),S=p?Math.max(.12,p.distance-.27):m;if(e<6)for(let[y,b,T]of Ko){let w=(y-t)*_.x+(b-n)*_.z;w>0&&w<S&&Math.hypot(t+w*_.x-y,n+w*_.z-b)<T+.17&&(S=Math.max(.25,w-T-.2))}let g=Math.max(0,2.25-S);Je.position.set(t+_.x*S,ri+Math.max(e+.38,h+_.y*S+g),n+_.z*S),Je.lookAt(t,ri+h-g*.45,n),f>0&&Je.rotateX(f),Go.position.copy(Je.position)}function um(i,t){if(ai){et.portraitAngle+=i;return}if(et.yaw+=i,et.mode==="climb"){let e=Math.atan2(-et.normal.x,et.normal.z);et.yaw=e+Jo(Math.atan2(Math.sin(et.yaw-e),Math.cos(et.yaw-e)),-1.28,1.28)}et.pitch=Jo(et.pitch+t,-.48,1.04)}function Ds(){Ur=si=Ri=!1,Il.clear(),Wo=ii=null,qo=Yo=0,Pl=!1,Zn=!0,Jt("#stick i").style.transform="",Jt("#dash").classList.remove("active")}function Rs(i){Nn=i,Ds(),Jt("#menu").hidden=!Nn,Fr=0,Nn||(Or=!0)}function Fh(i){Ii=i,Jt("nav").innerHTML=i?"<kbd>L</kbd>\u79FB\u52D5 <kbd>R</kbd>\u8996\u70B9 <kbd>\u25A1</kbd>\u30C0\u30C3\u30B7\u30E5 <kbd>\xD7</kbd>\u8DF3\u3076 <kbd>\u25B3</kbd>\u6ED1\u7A7A <kbd>\u25CB</kbd>\u96E2\u3059 <kbd>Create</kbd>\u79FB\u52D5\u5148":"<kbd>WASD</kbd>\u79FB\u52D5 <kbd>Shift</kbd>\u8D70\u308B <kbd>Space</kbd>\u8DF3\u3076\u30FB\u6ED1\u7A7A <kbd>C</kbd>\u96E2\u3059 <kbd>Esc</kbd>\u4F11\u61A9"}function hm(i){let t=Array.from(navigator.getGamepads?.()||[]).find(g=>g?.mapping==="standard"),e=g=>{let y=t?.axes[g]||0;return Math.sign(y)*Math.max(0,Math.abs(y)-.17)/.83},n=g=>t?.buttons[g]?.value||0,s=Array.from({length:16},(g,y)=>n(y)>.5),r=e(1)<-.55||e(0)<-.55?-1:e(1)>.55||e(0)>.55?1:0,o=r!==Ch[16]?r:0,a=s.map((g,y)=>g&&!Ch[y]);if(Ch=[...s,r],!Ph||document.hidden)return;if(!e(0)&&!e(1)&&!e(2)&&!e(3)&&n(7)<.1&&!s.some(Boolean)&&(Zn=!1),!Zn&&(e(0)||e(1)||e(2)||e(3)||a.some(Boolean))&&!Ii&&Fh(!0),oi.active){if(!Zn){let g=a[12]||a[14]?-1:a[13]||a[15]?1:o;oi.input(a[8]||a[9]?"cancel":a[1]?"back":g||(a[0]?"choose":0))}return}if(!Zn&&a[8]){Rl();return}if(!Zn&&a[9]){Rs(!Nn);return}if(Nn)return;!Zn&&a[11]&&Uh(),Zn||(si||=et.mode==="air"?a[3]:a[0],Ri||=a[1]);let c=(...g)=>Number(g.some(y=>Il.has(y))),l=g=>Zn?0:e(g),u=qo+c("KeyD","ArrowRight")-c("KeyA","ArrowLeft")+l(0),h=Yo+c("KeyW","ArrowUp")-c("KeyS","ArrowDown")-l(1);(u||h||si||et.mode!=="walk")&&(ai=!1),um((c("KeyE")-c("KeyQ")+l(2))*i*2.1,-l(3)*i*1.35);let f=2.8+5.7*(Pl||c("ShiftLeft","ShiftRight")?1:Zn?0:Math.max(n(7),n(2),n(10))),{x:d,z:x,y:_}=et,m=Ur||!Zn&&a[4];if(m&&(Ke.current||el(et))){am();return}if(Ke.current){Ke.move(et,i,u,h,f,si),Ur=si=Ri=!1,Cs.value+=i,Br(i,et.x-d,et.z-x);return}let p=mn.update(et,i,m,Ri,u,h);if(Ur=!1,p){ai=!1,si=Ri=!1,Cs.value+=i,Br(i,mn.dx,mn.dz,0);return}Bh.update(i,u,h,f,si,Ri),mn.separate(et,d,x),si=Ri=!1;let S=et.mode==="climb"?Jo((et.y-1)*.14,0,1.05):0;et.orbit=me.damp(et.orbit,S,5,i),Cs.value+=i,Br(i,et.x-d,et.z-x,et.y-_)}function fm(i){let t=Fr?Math.min(.085,(i-Fr)/1e3):0;Fr=i,hm(t),(!Nn&&!oi.active||Or)&&(Nh(),cm(),Xo.render(Ke.current?.room||bn,Je),Or=!1),requestAnimationFrame(fm)}function Gv(){Fh(!1),Jt("#square").onclick=am,Jt("#portrait")&&(Lr("portrait","M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Jt("#portrait").onclick=Uh),Lr("home","M3 11L12 3l9 8M5 10v11h5v-7h4v7h5V10"),Lr("pause","M8 5v14M16 5v14"),Lr("sound","M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"),Jt("#home").onclick=Rl,Jt("#sound").onclick=nm,Jt("#pause").onclick=()=>Rs(!0),Jt("#resume").onclick=()=>Rs(!1),Jt("#restart").onclick=Rl,Jt("#jump").onpointerdown=()=>{si=!0},Jt("#drop").onpointerdown=()=>{Ri=!0},Jt("#dash").onclick=()=>{Jt("#dash").classList.toggle("active",Pl=!Pl)},window.onkeydown=t=>{if(!(t.metaKey||t.ctrlKey||t.altKey)){if(oi.active){let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Escape:"back",Enter:"choose",Space:"choose",KeyR:"cancel"}[t.code];e&&(t.preventDefault(),t.repeat||oi.input(e));return}if(t.code==="Escape"&&!t.repeat){Rs(!Nn);return}if(!Nn){if(Ii&&Fh(!1),t.code==="KeyV"&&!t.repeat){Uh();return}if(t.code==="KeyF"&&!t.repeat){Ur=!0;return}if(t.code==="Space"){t.preventDefault(),t.repeat||(si=!0);return}if(t.code==="KeyC"){t.repeat||(Ri=!0);return}if(t.code==="KeyR"&&!t.repeat){Rl();return}t.code.startsWith("Arrow")&&t.preventDefault(),t.repeat||Il.add(t.code)}}},window.onkeyup=t=>Il.delete(t.code),window.onblur=()=>{Ph=!1,oi.active&&oi.input("cancel"),Rs(!0)},window.onfocus=()=>{Ph=!0,Ds()},document.onvisibilitychange=()=>{document.hidden&&Rs(!0)},El.onpointerdown=t=>{!Nn&&t.button===0&&(ii={id:t.pointerId,x:t.clientX,y:t.clientY})},El.onwheel=t=>{Nn||(et.zoom=Jo(et.zoom+t.deltaY*.008,2.2,8))};function i(t){let e=Jt("#stick").getBoundingClientRect(),n=t.clientX-e.x-e.width/2,s=t.clientY-e.y-e.height/2,r=Math.max(30,Math.hypot(n,s));qo=n/r,Yo=-s/r,Jt("#stick i").style.transform="translate("+qo*30+"px,"+-Yo*30+"px)"}Jt("#stick").onpointerdown=t=>{Wo=t.pointerId,i(t)},window.onpointermove=t=>{t.pointerId===Wo&&i(t),ii?.id===t.pointerId&&(um((t.clientX-ii.x)*.005,(ii.y-t.clientY)*.004),ii.x=t.clientX,ii.y=t.clientY)},window.onpointercancel=window.onpointerup=t=>{ii?.id===t.pointerId&&(ii=null),Wo===t.pointerId&&(Wo=null,qo=Yo=0,Jt("#stick i").style.transform="")},El.onpointerleave=t=>{t.pointerType==="mouse"&&(ii=null)},window.onresize=()=>{let t=Math.min(devicePixelRatio,1600/innerWidth,1e3/innerHeight,matchMedia("(pointer:coarse)").matches?1.35:2);Xo.setSize(innerWidth*t,innerHeight*t,!1),Je.aspect=innerWidth/innerHeight,Je.fov=Je.aspect<1?68:61,Je.updateProjectionMatrix(),Or=!0},window.onresize()}async function Wv(){Xo=new bo({canvas:El,antialias:!matchMedia("(pointer:coarse)").matches});let i=[];await tm(Hv,t=>i.push(t)),Jt("#loading").textContent="\u7DDA\u8DEF\u3068\u5EFA\u7269\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026",mn=Wd(bn,i,Nr),Ps=Fp(i,ri),Bh=Bp(et,Ps,sm,Zo),Rh=Op(Ce);for(let[t,e]of[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]])Ih.push([...["upper","lower","paw"].map(n=>Ce.getObjectByName(t+"_"+n)),e]);if(Ke=Vd(Xo,bn,Go,Ce,Is,ri),Gv(),Dl(),Br(0,0,0),!Zo(et.x,et.z))throw Error("spawn obstructed");Jt("#loading").hidden=!0,typeof WALK_TEST<"u"&&(window.probe={tower:Ke,changeFloor:Lh,rail:mn,state:et,clear:Zo,move:sm,cam:Je,legs:Ih,reset:Dl,controls:hm,camera:Nh,wall:Dh,geo:Ps,wings:Rh,dog:Ce,draw:()=>{Nh(),cm(),Xo.render(Ke.current?.room||bn,Je)}}),requestAnimationFrame(fm)}Wv().catch(i=>{console.error(i),Jt("#loading").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002WebGL 2 \u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"});})();
