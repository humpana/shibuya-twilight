(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fd=0,nh=1,dd=2;var ih=1,pd=2,mi=3,kn=0,nn=1,fe=2,Bi=0,ws=1,Us=2,sh=3,rh=4,md=5,ts=100,gd=101,xd=102,yd=103,vd=104,_d=200,Md=201,bd=202,Sd=203,ac=204,cc=205,Td=206,wd=207,Ad=208,Ed=209,Cd=210,Rd=211,Id=212,Pd=213,Dd=214,kc=0,Vc=1,Gc=2,As=3,Hc=4,Wc=5,Xc=6,qc=7,oh=0,Ld=1,Ud=2,Oi=0,Nd=1,Fd=2,Bd=3,Od=4,zd=5,kd=6,Vd=7;var ah=300,Ns=301,Fs=302,Yc=303,Zc=304,Zo=306,lc=1e3,Qi=1001,uc=1002,Mn=1003,Gd=1004;var Ko=1005;var ni=1006,Kc=1007;var ss=1008;var Un=1009,ch=1010,lh=1011,Ur=1012,Jc=1013,rs=1014,si=1015,os=1016,$c=1017,jc=1018,Nr=1020,uh=35902,hh=35899,fh=1021,dh=1022,Wn=1023,Sr=1026,Fr=1027,Qc=1028,tl=1029,ph=1030,el=1031;var nl=1033,Jo=33776,$o=33777,jo=33778,Qo=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,cl=37492,ll=37496,ul=37808,hl=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,yl=37816,vl=37817,_l=37818,Ml=37819,bl=37820,Sl=37821,Tl=36492,wl=36494,Al=36495,El=36283,Cl=36284,Rl=36285,Il=36286;var Ro=2300,hc=2301,rc=2302,Yu=2400,Zu=2401,Ku=2402;var Hd=3200,Wd=3201;var mh=0,Xd=1,zi="",pe="srgb",Es="srgb-linear",Io="linear",me="srgb";var Ts=7680;var Ju=519,qd=512,Yd=513,Zd=514,gh=515,Kd=516,Jd=517,$d=518,jd=519,fc=35044,Pl=35048;var xh="300 es",ei=2e3,Po=2001;var Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,wo=Math.PI/180,Tr=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function F0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function B0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ao(i,t,e){return(1-e)*i+e*t}function O0(i,t,e,n){return Ao(i,t,1-Math.exp(-e*n))}function z0(i,t=1){return t-Math.abs(yh(i,t*2)-t)}function k0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function V0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function G0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function H0(i,t){return i+Math.random()*(t-i)}function W0(i){return i*(.5-Math.random())}function X0(i){i!==void 0&&(Bf=i);let t=Bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function q0(i){return i*wo}function Y0(i){return i*Tr}function Z0(i){return(i&i-1)===0&&i!==0}function K0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function J0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt={DEG2RAD:wo,RAD2DEG:Tr,generateUUID:Ii,clamp:Xt,euclideanModulo:yh,mapLinear:F0,inverseLerp:B0,lerp:Ao,damp:O0,pingpong:z0,smoothstep:k0,smootherstep:V0,randInt:G0,randFloat:H0,randFloatSpread:W0,seededRandom:X0,degToRad:q0,radToDeg:Y0,isPowerOfTwo:Z0,ceilPowerOfTwo:K0,floorPowerOfTwo:J0,setQuaternionFromProperEuler:$0,normalize:de,denormalize:ti},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==h||l!==d||u!==g){let m=1-a,x=c*h+l*d+u*g+f*v,T=x>=0?1:-1,y=1-x*x;if(y>Number.EPSILON){let M=Math.sqrt(y),_=Math.atan2(M,x*T);m=Math.sin(m*_)/M,a=Math.sin(a*_)/M}let p=a*T;if(c=c*m+h*p,l=l*m+d*p,u=u*m+g*p,f=f*m+v*p,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*d-l*h,t[e+1]=c*g+u*h+l*f-a*d,t[e+2]=l*g+u*d+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mu.copy(this).projectOnVector(t),this.sub(Mu)}reflect(t){return this.sub(Mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mu=new U,Of=new xn,Yt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],v=s[0],m=s[3],x=s[6],T=s[1],y=s[4],p=s[7],M=s[2],_=s[5],w=s[8];return r[0]=o*v+a*T+c*M,r[3]=o*m+a*y+c*_,r[6]=o*x+a*p+c*w,r[1]=l*v+u*T+f*M,r[4]=l*m+u*y+f*_,r[7]=l*x+u*p+f*w,r[2]=h*v+d*T+g*M,r[5]=h*m+d*y+g*_,r[8]=h*x+d*p+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bu.makeScale(t,e)),this}rotate(t){return this.premultiply(bu.makeRotation(-t)),this}translate(t,e){return this.premultiply(bu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bu=new Yt;function vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=wr("canvas");return i.style.display="block",i}var zf={};function Ar(i){i in zf||(zf[i]=!0,console.warn(i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kf=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:kf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:kf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}var re=j0();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{or===void 0&&(or=wr("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q0=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Su(s[o].image)):r.push(Su(s[o]))}else r=Su(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tg=0,Tu=new U,dn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=ni,o=ss,a=Wn,c=Un,l=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Ii(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lc:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lc:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ah;dn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],v=c[2],m=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,p=(d+1)/2,M=(x+1)/2,_=(u+h)/4,w=(f+v)/4,E=(g+m)/4;return y>p&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=_/n,r=w/n):p>M?p<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),n=_/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=E/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-v)/T,this.z=(h-u)/T,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Do=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Fa.subVectors(this.max,vo),ar.subVectors(t.a,vo),cr.subVectors(t.b,vo),lr.subVectors(t.c,vo),Yi.subVectors(cr,ar),Zi.subVectors(lr,cr),_s.subVectors(ar,lr);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-_s.z,_s.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,_s.z,0,-_s.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-_s.y,_s.x,0];return!wu(e,ar,cr,lr,Fa)||(e=[1,0,0,0,1,0,0,0,1],!wu(e,ar,cr,lr,Fa))?!1:(Ba.crossVectors(Yi,Zi),e=[Ba.x,Ba.y,Ba.z],wu(e,ar,cr,lr,Fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new U,new U,new U,new U,new U,new U,new U,new U],$n=new U,Na=new Ee,ar=new U,cr=new U,lr=new U,Yi=new U,Zi=new U,_s=new U,vo=new U,Fa=new U,Ba=new U,Ms=new U;function wu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ms.fromArray(i,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),l=e.dot(Ms),u=n.dot(Ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var eg=new Ee,_o=new U,Au=new U,ii=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):eg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(Au)),this.expandByPoint(_o.copy(t.center).sub(Au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ai=new U,Eu=new U,Oa=new U,Ki=new U,Cu=new U,za=new U,Ru=new U,es=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eu.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oa),a=Ki.dot(this.direction),c=-Ki.dot(Oa),l=Ki.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eu).addScaledVector(Oa,h),d}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){Cu.subVectors(e,t),za.subVectors(n,t),Ru.crossVectors(Cu,za);let o=this.direction.dot(Ru),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);let c=a*this.direction.dot(za.crossVectors(Ki,za));if(c<0)return null;let l=a*this.direction.dot(Cu.cross(Ki));if(l<0||c+l>o)return null;let u=-a*Ki.dot(Ru);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,h,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,h,d,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,f,h,d,g,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,d=c*f,g=l*u,v=l*f;e[0]=h+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=v+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,d=c*f,g=l*u,v=l*f;e[0]=h-v*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=v-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,d=o*f,g=a*u,v=a*f;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+v,e[1]=c*f,e[5]=v*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+g,e[10]=h-v*f}else if(t.order==="XZY"){let h=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+v,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,ig)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ji.crossVectors(n,In),Ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ji.crossVectors(n,In)),Ji.normalize(),ka.crossVectors(In,Ji),s[0]=Ji.x,s[4]=ka.x,s[8]=In.x,s[1]=Ji.y,s[5]=ka.y,s[9]=In.y,s[2]=Ji.z,s[6]=ka.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],x=n[14],T=n[3],y=n[7],p=n[11],M=n[15],_=s[0],w=s[4],E=s[8],b=s[12],S=s[1],C=s[5],A=s[9],R=s[13],I=s[2],D=s[6],N=s[10],V=s[14],z=s[3],B=s[7],W=s[11],F=s[15];return r[0]=o*_+a*S+c*I+l*z,r[4]=o*w+a*C+c*D+l*B,r[8]=o*E+a*A+c*N+l*W,r[12]=o*b+a*R+c*V+l*F,r[1]=u*_+f*S+h*I+d*z,r[5]=u*w+f*C+h*D+d*B,r[9]=u*E+f*A+h*N+d*W,r[13]=u*b+f*R+h*V+d*F,r[2]=g*_+v*S+m*I+x*z,r[6]=g*w+v*C+m*D+x*B,r[10]=g*E+v*A+m*N+x*W,r[14]=g*b+v*R+m*V+x*F,r[3]=T*_+y*S+p*I+M*z,r[7]=T*w+y*C+p*D+M*B,r[11]=T*E+y*A+p*N+M*W,r[15]=T*b+y*R+p*V+M*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],v=t[7],m=t[11],x=t[15];return g*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+v*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+x*(-s*a*u-e*c*f+e*a*h+s*o*f-n*o*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],v=t[13],m=t[14],x=t[15],T=f*m*l-v*h*l+v*c*d-a*m*d-f*c*x+a*h*x,y=g*h*l-u*m*l-g*c*d+o*m*d+u*c*x-o*h*x,p=u*v*l-g*f*l+g*a*d-o*v*d-u*a*x+o*f*x,M=g*f*c-u*v*c-g*a*h+o*v*h+u*a*m-o*f*m,_=e*T+n*y+s*p+r*M;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=T*w,t[1]=(v*h*r-f*m*r-v*s*d+n*m*d+f*s*x-n*h*x)*w,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*x+n*c*x)*w,t[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*w,t[4]=y*w,t[5]=(u*m*r-g*h*r+g*s*d-e*m*d-u*s*x+e*h*x)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*x-e*c*x)*w,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*d+e*c*d)*w,t[8]=p*w,t[9]=(g*f*r-u*v*r-g*n*d+e*v*d+u*n*x-e*f*x)*w,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*x+e*a*x)*w,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=M*w,t[13]=(u*v*s-g*f*s+g*n*h-e*v*h-u*n*m+e*f*m)*w,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*w,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*h+e*a*h)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,g=r*f,v=o*u,m=o*f,x=a*f,T=c*l,y=c*u,p=c*f,M=n.x,_=n.y,w=n.z;return s[0]=(1-(v+x))*M,s[1]=(d+p)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(d-p)*_,s[5]=(1-(h+x))*_,s[6]=(m+T)*_,s[7]=0,s[8]=(g+y)*w,s[9]=(m-T)*w,s[10]=(1-(h+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),a=ur.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let l=1/r,u=1/o,f=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei,c=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Po)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ei)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Po)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new U,jn=new Dt,ng=new U(0,0,0),ig=new U(1,1,1),Ji=new U,ka=new U,In=new U,Gf=new Dt,Hf=new xn,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sg=0,Wf=new U,hr=new xn,Ei=new Dt,Va=new U,Mo=new U,rg=new U,og=new xn,Xf=new U(1,0,0),qf=new U(0,1,0),Yf=new U(0,0,1),Zf={type:"added"},ag={type:"removed"},fr={type:"childadded",child:null},Iu={type:"childremoved",child:null},Ze=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new en,n=new xn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Yt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(qf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(qf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Mo,Va,this.up):Ei.lookAt(Va,Mo,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ei),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ag),Iu.child=t,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new U(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new U,Ci=new U,Pu=new U,Ri=new U,dr=new U,pr=new U,Kf=new U,Du=new U,Lu=new U,Uu=new U,Nu=new Se,Fu=new Se,Bu=new Se,fn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ci.subVectors(n,e),Pu.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ci),c=Qn.dot(Pu),l=Ci.dot(Ci),u=Ci.dot(Pu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nu.setScalar(0),Fu.setScalar(0),Bu.setScalar(0),Nu.fromBufferAttribute(t,e),Fu.fromBufferAttribute(t,n),Bu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nu,r.x),o.addScaledVector(Fu,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ci.subVectors(t,e),Qn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Qn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,n),pr.subVectors(r,n),Du.subVectors(t,n);let c=dr.dot(Du),l=pr.dot(Du);if(c<=0&&l<=0)return e.copy(n);Lu.subVectors(t,s);let u=dr.dot(Lu),f=pr.dot(Lu);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(dr,o);Uu.subVectors(t,r);let d=dr.dot(Uu),g=pr.dot(Uu);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(pr,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Kf.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(Kf,a);let x=1/(m+v+h);return o=v*x,a=h*x,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=yh(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ou(o,r,t+1/3),this.g=Ou(o,r,t),this.b=Ou(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return re.workingToColorSpace(un.copy(this),t),Math.round(Xt(un.r*255,0,255))*65536+Math.round(Xt(un.g*255,0,255))*256+Math.round(Xt(un.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=pe){re.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Ga);let n=Ao($i.h,Ga.h,e),s=Ao($i.s,Ga.s,e),r=Ao($i.l,Ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Et;Et.NAMES=ep;var cg=0,Li=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=ws,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$t=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new U,Ha=new bt,lg=0,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var Lo=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},ug=0,zn=new Dt,zu=new Ze,mr=new U,Pn=new Ee,bo=new Ee,Ye=new U,se=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?Uo:Lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return zu.lookAt(t),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Pn.min,bo.min),Pn.expandByPoint(Ye),Ye.addVectors(Pn.max,bo.max),Pn.expandByPoint(Ye)):(Pn.expandByPoint(bo.min),Pn.expandByPoint(bo.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),Ye.add(mr)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new U,c[E]=new U;let l=new U,u=new U,f=new U,h=new bt,d=new bt,g=new bt,v=new U,m=new U;function x(E,b,S){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),d.sub(h),g.sub(h);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(C),a[E].add(v),a[b].add(v),a[S].add(v),c[E].add(m),c[b].add(m),c[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let E=0,b=T.length;E<b;++E){let S=T[E],C=S.start,A=S.count;for(let R=C,I=C+A;R<I;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new U,p=new U,M=new U,_=new U;function w(E){M.fromBufferAttribute(s,E),_.copy(M);let b=a[E];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),p.crossVectors(_,b);let C=p.dot(c[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,b=T.length;E<b;++E){let S=T[E],C=S.start,A=S.count;for(let R=C,I=C+A;R<I;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,f=new U;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let x=0;x<u;x++)h[g++]=l[d++]}return new ie(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new Dt,bs=new es,Wa=new ii,$f=new U,Xa=new U,qa=new U,Ya=new U,ku=new U,Za=new U,jf=new U,Ka=new U,Nt=class extends Ze{constructor(t=new se,e=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(ku.fromBufferAttribute(f,t),o?Za.addScaledVector(ku,u):Za.addScaledVector(ku.sub(e),u))}e.add(Za)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Wa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Wa,$f)===null||bs.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Jf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],x=o[m.materialIndex],T=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let p=T,M=y;p<M;p+=3){let _=a.getX(p),w=a.getX(p+1),E=a.getX(p+2);s=Ja(this,x,t,n,l,u,f,_,w,E),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,x=v;m<x;m+=3){let T=a.getX(m),y=a.getX(m+1),p=a.getX(m+2);s=Ja(this,o,t,n,l,u,f,T,y,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],x=o[m.materialIndex],T=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let p=T,M=y;p<M;p+=3){let _=p,w=p+1,E=p+2;s=Ja(this,x,t,n,l,u,f,_,w,E),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,x=v;m<x;m+=3){let T=m,y=m+1,p=m+2;s=Ja(this,o,t,n,l,u,f,T,y,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hg(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===kn,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ka);return l<e.near||l>e.far?null:{distance:l,point:Ka.clone(),object:i}}function Ja(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Xa),i.getVertexPosition(c,qa),i.getVertexPosition(l,Ya);let u=hg(i,t,e,n,Xa,qa,Ya,jf);if(u){let f=new U;fn.getBarycoord(jf,Xa,qa,Ya,f),s&&(u.uv=fn.getInterpolatedAttribute(s,a,c,l,f,new bt)),r&&(u.uv1=fn.getInterpolatedAttribute(r,a,c,l,f,new bt)),o&&(u.normal=fn.getInterpolatedAttribute(o,a,c,l,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new U,materialIndex:0};fn.getNormal(Xa,qa,Ya,h.normal),u.face=h,u.barycoord=f}return u}var ee=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2));function g(v,m,x,T,y,p,M,_,w,E,b){let S=p/w,C=M/E,A=p/2,R=M/2,I=_/2,D=w+1,N=E+1,V=0,z=0,B=new U;for(let W=0;W<N;W++){let F=W*C-R;for(let G=0;G<D;G++){let Y=G*S-A;B[v]=Y*T,B[m]=F*y,B[x]=I,l.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[x]=_>0?1:-1,u.push(B.x,B.y,B.z),f.push(G/w),f.push(1-W/E),V+=1}}for(let W=0;W<E;W++)for(let F=0;F<w;F++){let G=h+F+D*W,Y=h+F+D*(W+1),$=h+(F+1)+D*(W+1),nt=h+(F+1)+D*W;c.push(G,Y,nt),c.push(Y,$,nt),z+=6}a.addGroup(d,z,b),d+=z,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function fg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Dl={clone:Bs,merge:pn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=fg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},No=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new U,Qf=new bt,td=new bt,Ve=class extends No{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,td),e.subVectors(td,Qf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gr=-90,xr=1,gc=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new Ve(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Ve(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Ve(gr,xr,t,e);a.layers=this.layers,this.add(a);let c=new Ve(gr,xr,t,e);c.layers=this.layers,this.add(c);let l=new Ve(gr,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fo=class extends dn{constructor(t=[],e=Ns,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xc=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=ni),new gc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oe=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(l,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Cs=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new U,Vn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $a=new U,ed=new U,Bo=class extends Ze{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){$a.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo($a);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){$a.setFromMatrixPosition(t.matrixWorld),ed.setFromMatrixPosition(this.matrixWorld);let n=$a.distanceTo(ed)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}};var yc=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Mn,u=Mn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Dt,nd=new Dt,ja=[],id=new Ee,gg=new Dt,So=new Nt,To=new ii,Dn=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ee),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),id.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),To.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),nd.multiplyMatrices(n,yr),So.matrixWorld=nd,So.raycast(t,ja);for(let o=0,a=ja.length;o<a;o++){let c=ja[o];c.instanceId=r,c.object=this,e.push(c)}ja.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(s*this.count),s,this.count,Qc,si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vu=new U,xg=new U,yg=new Yt,hn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vu.subVectors(n,e).cross(xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yg.getNormalMatrix(t),s=this.coplanarPoint(Vu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new ii,vg=new bt(.5,.5),Qa=new U,Pr=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,o=new hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],v=r[9],m=r[10],x=r[11],T=r[12],y=r[13],p=r[14],M=r[15];if(s[0].setComponents(l-o,d-u,x-g,M-T).normalize(),s[1].setComponents(l+o,d+u,x+g,M+T).normalize(),s[2].setComponents(l+a,d+f,x+v,M+y).normalize(),s[3].setComponents(l-a,d-f,x-v,M-y).normalize(),n)s[4].setComponents(c,h,m,p).normalize(),s[5].setComponents(l-c,d-h,x-m,M-p).normalize();else if(s[4].setComponents(l-c,d-h,x-m,M-p).normalize(),e===ei)s[5].setComponents(l+c,d+h,x+m,M+p).normalize();else if(e===Po)s[5].setComponents(c,h,m,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=vg.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vc=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sd=new Dt,$u=new es,tc=new ii,ec=new U,Oo=class extends Ze{constructor(t=new se,e=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;sd.copy(s).invert(),$u.copy(t.ray).applyMatrix4(sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,v=d;g<v;g++){let m=l.getX(g);ec.fromBufferAttribute(f,m),rd(ec,m,c,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,v=d;g<v;g++)ec.fromBufferAttribute(f,g),rd(ec,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rd(i,t,e,n,s,r,o){let a=$u.distanceSqToPoint(i);if(a<e){let c=new U;$u.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ke=class extends dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zo=class extends dn{constructor(t,e,n=rs,s,r,o,a=Mn,c=Mn,l,u=Sr,f=1){if(u!==Sr&&u!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ko=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Je=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,v=[],m=n/2,x=0;T(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function T(){let p=new U,M=new U,_=0,w=(e-t)/n;for(let E=0;E<=r;E++){let b=[],S=E/r,C=S*(e-t)+t;for(let A=0;A<=s;A++){let R=A/s,I=R*c+a,D=Math.sin(I),N=Math.cos(I);M.x=C*D,M.y=-S*n+m,M.z=C*N,f.push(M.x,M.y,M.z),p.set(D,w,N).normalize(),h.push(p.x,p.y,p.z),d.push(R,1-S),b.push(g++)}v.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let S=v[b][E],C=v[b+1][E],A=v[b+1][E+1],R=v[b][E+1];(t>0||b!==0)&&(u.push(S,C,R),_+=3),(e>0||b!==r-1)&&(u.push(C,A,R),_+=3)}l.addGroup(x,_,0),x+=_}function y(p){let M=g,_=new bt,w=new U,E=0,b=p===!0?t:e,S=p===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),g++;let C=g;for(let A=0;A<=s;A++){let I=A/s*c+a,D=Math.cos(I),N=Math.sin(I);w.x=b*N,w.y=m*S,w.z=b*D,f.push(w.x,w.y,w.z),h.push(0,S,0),_.x=D*.5+.5,_.y=N*.5*S+.5,d.push(_.x,_.y),g++}for(let A=0;A<s;A++){let R=M+A,I=C+A;p===!0?u.push(I,I+1,R):u.push(I+1,I,R),E+=3}l.addGroup(x,E,p===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _c=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let y=new U,p=new U,M=new U;for(let _=0;_<e.length;_+=3)d(e[_+0],y),d(e[_+1],p),d(e[_+2],M),c(y,p,M,T)}function c(T,y,p,M){let _=M+1,w=[];for(let E=0;E<=_;E++){w[E]=[];let b=T.clone().lerp(p,E/_),S=y.clone().lerp(p,E/_),C=_-E;for(let A=0;A<=C;A++)A===0&&E===_?w[E][A]=b:w[E][A]=b.clone().lerp(S,A/C)}for(let E=0;E<_;E++)for(let b=0;b<2*(_-E)-1;b++){let S=Math.floor(b/2);b%2===0?(h(w[E][S+1]),h(w[E+1][S]),h(w[E][S])):(h(w[E][S+1]),h(w[E+1][S+1]),h(w[E+1][S]))}}function l(T){let y=new U;for(let p=0;p<r.length;p+=3)y.x=r[p+0],y.y=r[p+1],y.z=r[p+2],y.normalize().multiplyScalar(T),r[p+0]=y.x,r[p+1]=y.y,r[p+2]=y.z}function u(){let T=new U;for(let y=0;y<r.length;y+=3){T.x=r[y+0],T.y=r[y+1],T.z=r[y+2];let p=m(T)/2/Math.PI+.5,M=x(T)/Math.PI+.5;o.push(p,1-M)}g(),f()}function f(){for(let T=0;T<o.length;T+=6){let y=o[T+0],p=o[T+2],M=o[T+4],_=Math.max(y,p,M),w=Math.min(y,p,M);_>.9&&w<.1&&(y<.2&&(o[T+0]+=1),p<.2&&(o[T+2]+=1),M<.2&&(o[T+4]+=1))}}function h(T){r.push(T.x,T.y,T.z)}function d(T,y){let p=T*3;y.x=t[p+0],y.y=t[p+1],y.z=t[p+2]}function g(){let T=new U,y=new U,p=new U,M=new U,_=new bt,w=new bt,E=new bt;for(let b=0,S=0;b<r.length;b+=9,S+=6){T.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),p.set(r[b+6],r[b+7],r[b+8]),_.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),M.copy(T).add(y).add(p).divideScalar(3);let C=m(M);v(_,S+0,T,C),v(w,S+2,y,C),v(E,S+4,p,C)}}function v(T,y,p,M){M<0&&T.x===1&&(o[y]=T.x-1),p.x===0&&p.z===0&&(o[y]=M/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new bt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new Dt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vo=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mc=class extends Vo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var nc=new U,Gu=new Mh,Hu=new Mh,Wu=new Mh,Ni=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(nc.subVectors(s[0],s[1]).add(s[0]),l=nc);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Gu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,v,m),Hu.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,v,m),Wu.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Gu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Hu.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Wu.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Gu.calc(c),Hu.calc(c),Wu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function _g(i,t){let e=1-i;return e*e*t}function Mg(i,t){return 2*(1-i)*i*t}function bg(i,t){return i*i*t}function Eo(i,t,e,n){return _g(i,t)+Mg(i,e)+bg(i,n)}function Sg(i,t){let e=1-i;return e*e*e*t}function Tg(i,t){let e=1-i;return 3*e*e*i*t}function wg(i,t){return 3*(1-i)*i*i*t}function Ag(i,t){return i*i*i*t}function Co(i,t,e,n,s){return Sg(i,t)+Tg(i,e)+wg(i,n)+Ag(i,s)}var bc=class extends Gn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends Gn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends Gn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends Gn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends Gn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Gn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(od(a,c.x,l.x,u.x,f.x),od(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Eg=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:Ni,CubicBezierCurve:bc,CubicBezierCurve3:Sc,EllipseCurve:Vo,LineCurve:Tc,LineCurve3:wc,QuadraticBezierCurve:Ac,QuadraticBezierCurve3:Rs,SplineCurve:Ec});var Is=class i extends _c{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var le=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,d=[],g=[],v=[],m=[];for(let x=0;x<u;x++){let T=x*h-o;for(let y=0;y<l;y++){let p=y*f-r;g.push(p,-T,0),v.push(0,0,1),m.push(y/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let T=0;T<a;T++){let y=T+l*x,p=T+l*(x+1),M=T+1+l*(x+1),_=T+1+l*x;d.push(y,p,_),d.push(p,M,_)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pi=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new U,h=new U,d=[],g=[],v=[],m=[];for(let x=0;x<=n;x++){let T=[],y=x/n,p=0;x===0&&o===0?p=.5/e:x===n&&c===Math.PI&&(p=-.5/e);for(let M=0;M<=e;M++){let _=M/e;f.x=-t*Math.cos(s+_*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+_*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(_+p,1-y),T.push(l++)}u.push(T)}for(let x=0;x<n;x++)for(let T=0;T<e;T++){let y=u[x][T+1],p=u[x][T],M=u[x+1][T],_=u[x+1][T+1];(x!==0||o>0)&&d.push(y,p,_),(x!==n-1||c<Math.PI)&&d.push(p,M,_)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new U,f=new U,h=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,x=(s+1)*(d-1)+g,T=(s+1)*d+g;o.push(v,m,T),o.push(m,x,T)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ps=class i extends se{constructor(t=new Rs(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new bt,u=new U,f=[],h=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),T(),x()}function m(y){u=t.getPointAt(y/e,u);let p=o.normals[y],M=o.binormals[y];for(let _=0;_<=s;_++){let w=_/s*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);c.x=b*p.x+E*M.x,c.y=b*p.y+E*M.y,c.z=b*p.z+E*M.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let p=1;p<=s;p++){let M=(s+1)*(y-1)+(p-1),_=(s+1)*y+(p-1),w=(s+1)*y+p,E=(s+1)*(y-1)+p;g.push(M,_,E),g.push(_,w,E)}}function T(){for(let y=0;y<=e;y++)for(let p=0;p<=s;p++)l.x=y/e,l.y=p/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Eg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Le=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Cc=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ic(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ic=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zu:r=t,a=2*e-n;break;case Ku:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zu:o=t,c=2*n-e;break;case Ku:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,x=-h*m+2*h*v-h*g,T=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,p=d*m-d*v;for(let M=0;M!==a;++M)r[M]=x*o[u+M]+T*o[l+M]+y*o[c+M]+p*o[f+M];return r}},Pc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},Dc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ic(e,this.TimeBufferType),this.values=ic(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ic(t.times,Array),values:ic(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Cg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[h+g]||v!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=hc;var ns=class extends Ln{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ro;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="color";var Uc=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="number";var Nc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Go=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ln{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ro;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Fc.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},np=new Bc,Lr=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=new WeakMap,Oc=class extends Lr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=oc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=vr.get(o);f===void 0&&(f=[],vr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=wr("img");function c(){u(),e&&e(this);let f=vr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}vr.delete(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),oc.remove(`image:${t}`);let h=vr.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oc.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Hn=class extends Lr{constructor(t){super(t)}load(t,e,n,s){let r=new dn,o=new Oc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ho=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ls=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xu=new Dt,ad=new U,cd=new U,ju=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(ad),cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cd),e.updateMatrixWorld(),Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wo=class extends No{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qu=class extends ju{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xo=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var zc=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bh="\\[\\]\\.:\\/",Rg=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",Ig="[^"+bh.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Sh),Dg=/(WCOD+)?/.source.replace("WCOD",Ig),Lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Ng=new RegExp("^"+Pg+Dg+Lg+Ug+"$"),Fg=["material","materials","bones","map"],th=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=th;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);var qo=class extends Ui{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ld=new Dt,Yo=class{constructor(t,e,n=0,s=1/0){this.ray=new es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,n=[]){return eh(t,this,n,e),n.sort(ud),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)eh(t[s],this,n,e);return n.sort(ud),n}};function ud(i,t){return i.distance-t.distance}function eh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)eh(r[o],t,e,!0)}}var hd=new U,sc=new U,_r=new U,Mr=new U,qu=new U,Bg=new U,Og=new U,yn=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){hd.subVectors(t,this.start),sc.subVectors(this.end,this.start);let n=sc.dot(sc),r=sc.dot(hd)/n;return e&&(r=Xt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Bg,n=Og){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;_r.subVectors(l,a),Mr.subVectors(u,c),qu.subVectors(a,c);let f=_r.dot(_r),h=Mr.dot(Mr),d=Mr.dot(qu);if(f<=s&&h<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(f<=s)r=0,o=d/h,o=Xt(o,0,1);else{let g=_r.dot(qu);if(h<=s)o=0,r=Xt(-g/f,0,1);else{let v=_r.dot(Mr),m=f*h-v*v;m!==0?r=Xt((v*d-g*h)/m,0,1):r=0,o=(v*r+d)/h,o<0?(o=0,r=Xt(-g/f,0,1)):o>1&&(o=1,r=Xt((v-g)/f,0,1))}}return e.copy(a).add(_r.multiplyScalar(r)),n.copy(c).add(Mr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Th(i,t,e,n){let s=zg(n);switch(e){case fh:return i*t;case Qc:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case al:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case wl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(i){switch(i){case Un:case ch:return{byteLength:1,components:1};case Ur:case lh:case os:return{byteLength:2,components:1};case $c:case jc:return{byteLength:2,components:4};case rs:case Jc:case si:return{byteLength:4,components:1};case uh:case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ap(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hg(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i1=`#ifdef USE_IRIDESCENCE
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
#endif`,s1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,p1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m1=`vec3 transformedNormal = objectNormal;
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
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P1=`#ifdef USE_GRADIENTMAP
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
}`,D1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N1=`uniform bool receiveShadow;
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
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,B1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V1=`PhysicalMaterial material;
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
#endif`,G1=`struct PhysicalMaterial {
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
}`,H1=`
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q1=`#if defined( USE_POINTS_UV )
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
#endif`,tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cx=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Jx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,jx=`#define DISTANCE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`uniform float scale;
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
}`,ay=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,ly=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,dy=`#define STANDARD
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
}`,py=`#define STANDARD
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
}`,my=`#define TOON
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
}`,gy=`#define TOON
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
}`,xy=`uniform float size;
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
}`,yy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,_y=`uniform vec3 color;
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
}`,My=`uniform float rotation;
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
}`,by=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Wg,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:Yg,alphatest_fragment:Zg,alphatest_pars_fragment:Kg,aomap_fragment:Jg,aomap_pars_fragment:$g,batching_pars_vertex:jg,batching_vertex:Qg,begin_vertex:t1,beginnormal_vertex:e1,bsdfs:n1,iridescence_fragment:i1,bumpmap_pars_fragment:s1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:o1,clipping_planes_pars_vertex:a1,clipping_planes_vertex:c1,color_fragment:l1,color_pars_fragment:u1,color_pars_vertex:h1,color_vertex:f1,common:d1,cube_uv_reflection_fragment:p1,defaultnormal_vertex:m1,displacementmap_pars_vertex:g1,displacementmap_vertex:x1,emissivemap_fragment:y1,emissivemap_pars_fragment:v1,colorspace_fragment:_1,colorspace_pars_fragment:M1,envmap_fragment:b1,envmap_common_pars_fragment:S1,envmap_pars_fragment:T1,envmap_pars_vertex:w1,envmap_physical_pars_fragment:F1,envmap_vertex:A1,fog_vertex:E1,fog_pars_vertex:C1,fog_fragment:R1,fog_pars_fragment:I1,gradientmap_pars_fragment:P1,lightmap_pars_fragment:D1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:U1,lights_pars_begin:N1,lights_toon_fragment:B1,lights_toon_pars_fragment:O1,lights_phong_fragment:z1,lights_phong_pars_fragment:k1,lights_physical_fragment:V1,lights_physical_pars_fragment:G1,lights_fragment_begin:H1,lights_fragment_maps:W1,lights_fragment_end:X1,logdepthbuf_fragment:q1,logdepthbuf_pars_fragment:Y1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:K1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:j1,map_particle_pars_fragment:Q1,metalnessmap_fragment:tx,metalnessmap_pars_fragment:ex,morphinstance_vertex:nx,morphcolor_vertex:ix,morphnormal_vertex:sx,morphtarget_pars_vertex:rx,morphtarget_vertex:ox,normal_fragment_begin:ax,normal_fragment_maps:cx,normal_pars_fragment:lx,normal_pars_vertex:ux,normal_vertex:hx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:px,clearcoat_pars_fragment:mx,iridescence_pars_fragment:gx,opaque_fragment:xx,packing:yx,premultiplied_alpha_fragment:vx,project_vertex:_x,dithering_fragment:Mx,dithering_pars_fragment:bx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Ax,shadowmap_vertex:Ex,shadowmask_pars_fragment:Cx,skinbase_vertex:Rx,skinning_pars_vertex:Ix,skinning_vertex:Px,skinnormal_vertex:Dx,specularmap_fragment:Lx,specularmap_pars_fragment:Ux,tonemapping_fragment:Nx,tonemapping_pars_fragment:Fx,transmission_fragment:Bx,transmission_pars_fragment:Ox,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Hx,background_frag:Wx,backgroundCube_vert:Xx,backgroundCube_frag:qx,cube_vert:Yx,cube_frag:Zx,depth_vert:Kx,depth_frag:Jx,distanceRGBA_vert:$x,distanceRGBA_frag:jx,equirect_vert:Qx,equirect_frag:ty,linedashed_vert:ey,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ry,meshlambert_frag:oy,meshmatcap_vert:ay,meshmatcap_frag:cy,meshnormal_vert:ly,meshnormal_frag:uy,meshphong_vert:hy,meshphong_frag:fy,meshphysical_vert:dy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:xy,points_frag:yy,shadow_vert:vy,shadow_frag:_y,sprite_vert:My,sprite_frag:by},xt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},gi={basic:{uniforms:pn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:pn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:pn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:pn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:pn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:pn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:pn([xt.points,xt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:pn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:pn([xt.common,xt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:pn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:pn([xt.sprite,xt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:pn([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:pn([xt.lights,xt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};gi.physical={uniforms:pn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ll={r:0,b:0,g:0},Os=new en,Sy=new Dt;function Ty(i,t,e,n,s,r,o){let a=new Et(0),c=r===!0?0:1,l,u,f=null,h=0,d=null;function g(y){let p=y.isScene===!0?y.background:null;return p&&p.isTexture&&(p=(y.backgroundBlurriness>0?e:t).get(p)),p}function v(y){let p=!1,M=g(y);M===null?x(a,c):M&&M.isColor&&(x(M,1),p=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,p){let M=g(p);M&&(M.isCubeTexture||M.mapping===Zo)?(u===void 0&&(u=new Nt(new ee(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Bs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Os.copy(p.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(Os)),u.material.toneMapped=re.getTransfer(M.colorSpace)!==me,(f!==M||h!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Nt(new le(2,2),new Qt({name:"BackgroundMaterial",uniforms:Bs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=re.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,p){y.getRGB(Ll,_h(i)),n.buffers.color.setClear(Ll.r,Ll.g,Ll.b,p,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,p=1){a.set(y),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,x(a,c)},render:v,addToRenderList:m,dispose:T}}function wy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(S,C,A,R,I){let D=!1,N=f(R,A,C);r!==N&&(r=N,l(r.object)),D=d(S,R,A,I),D&&g(S,R,A,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,p(S,C,A,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,C,A){let R=A.wireframe===!0,I=n[S.id];I===void 0&&(I={},n[S.id]=I);let D=I[C.id];D===void 0&&(D={},I[C.id]=D);let N=D[R];return N===void 0&&(N=h(c()),D[R]=N),N}function h(S){let C=[],A=[],R=[];for(let I=0;I<e;I++)C[I]=0,A[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:R,object:S,attributes:{},index:null}}function d(S,C,A,R){let I=r.attributes,D=C.attributes,N=0,V=A.getAttributes();for(let z in V)if(V[z].location>=0){let W=I[z],F=D[z];if(F===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(F=S.instanceColor)),W===void 0||W.attribute!==F||F&&W.data!==F.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function g(S,C,A,R){let I={},D=C.attributes,N=0,V=A.getAttributes();for(let z in V)if(V[z].location>=0){let W=D[z];W===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));let F={};F.attribute=W,W&&W.data&&(F.data=W.data),I[z]=F,N++}r.attributes=I,r.attributesNum=N,r.index=R}function v(){let S=r.newAttributes;for(let C=0,A=S.length;C<A;C++)S[C]=0}function m(S){x(S,0)}function x(S,C){let A=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;A[S]=1,R[S]===0&&(i.enableVertexAttribArray(S),R[S]=1),I[S]!==C&&(i.vertexAttribDivisor(S,C),I[S]=C)}function T(){let S=r.newAttributes,C=r.enabledAttributes;for(let A=0,R=C.length;A<R;A++)C[A]!==S[A]&&(i.disableVertexAttribArray(A),C[A]=0)}function y(S,C,A,R,I,D,N){N===!0?i.vertexAttribIPointer(S,C,A,I,D):i.vertexAttribPointer(S,C,A,R,I,D)}function p(S,C,A,R){v();let I=R.attributes,D=A.getAttributes(),N=C.defaultAttributeValues;for(let V in D){let z=D[V];if(z.location>=0){let B=I[V];if(B===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),B!==void 0){let W=B.normalized,F=B.itemSize,G=t.get(B);if(G===void 0)continue;let Y=G.buffer,$=G.type,nt=G.bytesPerElement,H=$===i.INT||$===i.UNSIGNED_INT||B.gpuType===Jc;if(B.isInterleavedBufferAttribute){let J=B.data,st=J.stride,ft=B.offset;if(J.isInstancedInterleavedBuffer){for(let dt=0;dt<z.locationSize;dt++)x(z.location+dt,J.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<z.locationSize;dt++)m(z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let dt=0;dt<z.locationSize;dt++)y(z.location+dt,F/z.locationSize,$,W,st*nt,(ft+F/z.locationSize*dt)*nt,H)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)x(z.location+J,B.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let J=0;J<z.locationSize;J++)y(z.location+J,F/z.locationSize,$,W,F*nt,F/z.locationSize*J*nt,H)}}else if(N!==void 0){let W=N[V];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(z.location,W);break;case 3:i.vertexAttrib3fv(z.location,W);break;case 4:i.vertexAttrib4fv(z.location,W);break;default:i.vertexAttrib1fv(z.location,W)}}}}T()}function M(){E();for(let S in n){let C=n[S];for(let A in C){let R=C[A];for(let I in R)u(R[I].object),delete R[I];delete C[A]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let A in C){let R=C[A];for(let I in R)u(R[I].object),delete R[I];delete C[A]}delete n[S.id]}function w(S){for(let C in n){let A=n[C];if(A[S.id]===void 0)continue;let R=A[S.id];for(let I in R)u(R[I].object),delete R[I];delete A[S.id]}}function E(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:_,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Ay(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ey(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==si&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),p=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:p,vertexTextures:M,maxSamples:_}}function Cy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,y=T*4,p=x.clippingState||null;c.value=p,p=u(g,h,y,d);for(let M=0;M!==y;++M)p[M]=e[M];x.clippingState=p,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let x=d+v*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,p=d;y!==v;++y,p+=4)o.copy(f[y]).applyMatrix4(T,a),o.normal.toArray(m,p),m[p+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ry(i){let t=new WeakMap;function e(o,a){return a===Yc?o.mapping=Ns:a===Zc&&(o.mapping=Fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yc||a===Zc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Or=4,ip=[.125,.215,.35,.446,.526,.582],Vs=20,wh=new Wo,sp=new Et,Ah=null,Eh=0,Ch=0,Rh=!1,ks=(1+Math.sqrt(5))/2,Br=1/ks,rp=[new U(-ks,Br,0),new U(ks,Br,0),new U(-Br,0,ks),new U(Br,0,ks),new U(0,ks,-Br),new U(0,ks,Br),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Iy=new U,Fl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Iy}=r;Ah=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ah,Eh,Ch),this._renderer.xr.enabled=Rh,t.scissorTest=!1,Ul(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ah=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:os,format:Wn,colorSpace:Es,depthBuffer:!1},s=op(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=op(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Py(r)),this._blurMaterial=Dy(r,t,e)}return s}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,wh)}_sceneToCubeUV(t,e,n,s,r){let c=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(sp),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new $t({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new Nt(new ee,v),x=!1,T=t.background;T?T.isColor&&(v.color.copy(T),t.background=null,x=!0):(v.color.copy(sp),x=!0);for(let y=0;y<6;y++){let p=y%3;p===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):p===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;Ul(s,p*M,y>2?M:0,M,M),f.setRenderTarget(s),x&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ns||t.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ap());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ul(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rp[(s-r-1)%rp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Nt(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Vs;m>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vs}`);let x=[],T=0;for(let w=0;w<Vs;++w){let E=w/v,b=Math.exp(-E*E/2);x.push(b),w===0?T+=b:w<m&&(T+=2*b)}for(let w=0;w<x.length;w++)x[w]=x[w]/T;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=x,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;let p=this._sizeLods[s],M=3*p*(s>y-Or?s-y+Or:0),_=4*(this._cubeSize-p);Ul(e,M,_,3*p,2*p),c.setRenderTarget(e),c.render(f,wh)}};function Py(i){let t=[],e=[],n=[],s=i,r=i-Or+1+ip.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Or?c=ip[o-i+Or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,m=2,x=1,T=new Float32Array(v*g*d),y=new Float32Array(m*g*d),p=new Float32Array(x*g*d);for(let _=0;_<d;_++){let w=_%3*2/3-1,E=_>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];T.set(b,v*g*_),y.set(h,m*g*_);let S=[_,_,_,_,_,_];p.set(S,x*g*_)}let M=new se;M.setAttribute("position",new ie(T,v)),M.setAttribute("uv",new ie(y,m)),M.setAttribute("faceIndex",new ie(p,x)),t.push(M),s>Or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function op(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Dy(i,t,e){let n=new Float32Array(Vs),s=new U(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function ap(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function cp(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function Ly(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Yc||c===Zc,u=c===Ns||c===Fs;if(l||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Fl(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Fl(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Uy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ny(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function l(f){let h=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let T=d.array;v=d.version;for(let y=0,p=T.length;y<p;y+=3){let M=T[y+0],_=T[y+1],w=T[y+2];h.push(M,_,_,w,w,M)}}else if(g!==void 0){let T=g.array;v=g.version;for(let y=0,p=T.length/3-1;y<p;y+=3){let M=y+0,_=y+1,w=y+2;h.push(M,_,_,w,w,M)}}else return;let m=new(vh(h)?Uo:Lo)(h,1);m.version=v;let x=r.get(f);x&&t.remove(x),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Fy(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*o,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x];e.update(m,n,1)}function f(h,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<h.length;x++)l(h[x]/o,d[x],v[x]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,g);let x=0;for(let T=0;T<g;T++)x+=d[T]*v[T];e.update(x,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function By(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Oy(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let p=a.attributes.position.count*y,M=1;p>t.maxTextureSize&&(M=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let _=new Float32Array(p*M*4*f),w=new Do(_,p,M,f);w.type=si,w.needsUpdate=!0;let E=y*4;for(let S=0;S<f;S++){let C=m[S],A=x[S],R=T[S],I=p*M*4*S;for(let D=0;D<C.count;D++){let N=D*E;d===!0&&(s.fromBufferAttribute(C,D),_[I+N+0]=s.x,_[I+N+1]=s.y,_[I+N+2]=s.z,_[I+N+3]=0),g===!0&&(s.fromBufferAttribute(A,D),_[I+N+4]=s.x,_[I+N+5]=s.y,_[I+N+6]=s.z,_[I+N+7]=0),v===!0&&(s.fromBufferAttribute(R,D),_[I+N+8]=s.x,_[I+N+9]=s.y,_[I+N+10]=s.z,_[I+N+11]=R.itemSize===4?s.w:1)}}h={count:f,texture:w,size:new bt(p,M)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function zy(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ep=new dn,lp=new zo(1,1),Cp=new Do,Rp=new mc,Ip=new Fo,up=[],hp=[],fp=new Float32Array(16),dp=new Float32Array(9),pp=new Float32Array(4);function kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=hp[t];e===void 0&&(e=new Int32Array(t),hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Wy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;pp.set(n),i.uniformMatrix2fv(this.addr,!1,pp),Xe(e,n)}}function Xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;dp.set(n),i.uniformMatrix3fv(this.addr,!1,dp),Xe(e,n)}}function qy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;fp.set(n),i.uniformMatrix4fv(this.addr,!1,fp),Xe(e,n)}}function Yy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function $y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lp.compareFunction=gh,r=lp):r=Ep,e.setTexture2D(t||r,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rp,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ip,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cp,s)}function rv(i){switch(i){case 5126:return ky;case 35664:return Vy;case 35665:return Gy;case 35666:return Hy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Zy;case 35668:case 35672:return Ky;case 35669:case 35673:return Jy;case 5125:return $y;case 36294:return jy;case 36295:return Qy;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(i,t){i.uniform1fv(this.addr,t)}function av(i,t){let e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function cv(i,t){let e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function lv(i,t){let e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function uv(i,t){let e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hv(i,t){let e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fv(i,t){let e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dv(i,t){i.uniform1iv(this.addr,t)}function pv(i,t){i.uniform2iv(this.addr,t)}function mv(i,t){i.uniform3iv(this.addr,t)}function gv(i,t){i.uniform4iv(this.addr,t)}function xv(i,t){i.uniform1uiv(this.addr,t)}function yv(i,t){i.uniform2uiv(this.addr,t)}function vv(i,t){i.uniform3uiv(this.addr,t)}function _v(i,t){i.uniform4uiv(this.addr,t)}function Mv(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ep,r[o])}function bv(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rp,r[o])}function Sv(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ip,r[o])}function Tv(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Cp,r[o])}function wv(i){switch(i){case 5126:return ov;case 35664:return av;case 35665:return cv;case 35666:return lv;case 35674:return uv;case 35675:return hv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return yv;case 36295:return vv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Tv}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rv(e.type)}},Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function mp(i,t){i.seq.push(t),i.map[t.id]=t}function Av(i,t,e){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){mp(e,l===void 0?new Ph(a,i,t):new Dh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Lh(a),mp(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Av(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ev=37297,Cv=0;function Rv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xp=new Yt;function Iv(i){re._getMatrix(xp,re.workingColorSpace,i);let t=`mat3( ${xp.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(t),a)}else return r}function Pv(i,t){let e=Iv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dv(i,t){let e;switch(t){case Nd:e="Linear";break;case Fd:e="Reinhard";break;case Bd:e="Cineon";break;case Od:e="ACESFilmic";break;case kd:e="AgX";break;case Vd:e="Neutral";break;case zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new U;function Lv(){re.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Nv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ta(i){return i!==""}function vp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _p(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(Bv,zv)}var Ov=new Map;function zv(i,t){let e=Zt[t];if(e===void 0){let n=Ov.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uh(e)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(i){return i.replace(kv,Vv)}function Vv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Hv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Fs:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fs&&(t="ENVMAP_MODE_REFRACTION"),t}function Xv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Ud:t="ENVMAP_BLENDING_ADD";break}return t}function qv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Yv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gv(e),l=Hv(e),u=Wv(e),f=Xv(e),h=qv(e),d=Uv(e),g=Nv(r),v=s.createProgram(),m,x,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ta).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ta).join(`
`),x.length>0&&(x+=`
`)):(m=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),x=[bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),o=Uh(o),o=vp(o,e),o=_p(o,e),a=Uh(a),a=vp(a,e),a=_p(a,e),o=Mp(o),a=Mp(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=T+m+o,p=T+x+a,M=gp(s,s.VERTEX_SHADER,y),_=gp(s,s.FRAGMENT_SHADER,p);s.attachShader(v,M),s.attachShader(v,_),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(_)||"",D=A.trim(),N=R.trim(),V=I.trim(),z=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,_);else{let W=yp(s,M,"vertex"),F=yp(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+W+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||V==="")&&(B=!1);B&&(C.diagnostics={runnable:z,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:x}})}s.deleteShader(M),s.deleteShader(_),E=new zr(s,v),b=Fv(s,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Ev)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=_,this}var Zv=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=Zv++,this.code=t,this.usedTimes=0}};function Kv(i,t,e,n,s,r,o){let a=new Cr,c=new Nh,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,C,A,R){let I=A.fog,D=R.geometry,N=b.isMeshStandardMaterial?A.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),z=V&&V.mapping===Zo?V.image.height:null,B=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=W!==void 0?W.length:0,G=0;D.morphAttributes.position!==void 0&&(G=1),D.morphAttributes.normal!==void 0&&(G=2),D.morphAttributes.color!==void 0&&(G=3);let Y,$,nt,H;if(B){let he=gi[B];Y=he.vertexShader,$=he.fragmentShader}else Y=b.vertexShader,$=b.fragmentShader,c.update(b),nt=c.getVertexShaderID(b),H=c.getFragmentShaderID(b);let J=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ft=R.isInstancedMesh===!0,dt=R.isBatchedMesh===!0,_t=!!b.map,Ht=!!b.matcap,k=!!V,jt=!!b.aoMap,Ut=!!b.lightMap,Lt=!!b.bumpMap,mt=!!b.normalMap,ue=!!b.displacementMap,St=!!b.emissiveMap,Wt=!!b.metalnessMap,ge=!!b.roughnessMap,Me=b.anisotropy>0,O=b.clearcoat>0,P=b.dispersion>0,K=b.iridescence>0,it=b.sheen>0,ot=b.transmission>0,et=Me&&!!b.anisotropyMap,Ct=O&&!!b.clearcoatMap,ct=O&&!!b.clearcoatNormalMap,Mt=O&&!!b.clearcoatRoughnessMap,wt=K&&!!b.iridescenceMap,at=K&&!!b.iridescenceThicknessMap,yt=it&&!!b.sheenColorMap,Bt=it&&!!b.sheenRoughnessMap,Rt=!!b.specularMap,gt=!!b.specularColorMap,Jt=!!b.specularIntensityMap,X=ot&&!!b.transmissionMap,ht=ot&&!!b.thicknessMap,pt=!!b.gradientMap,At=!!b.alphaMap,lt=b.alphaTest>0,rt=!!b.alphaHash,Pt=!!b.extensions,qt=Oi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(qt=i.toneMapping);let be={shaderID:B,shaderType:b.type,shaderName:b.name,vertexShader:Y,fragmentShader:$,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:dt,batchingColor:dt&&R._colorsTexture!==null,instancing:ft,instancingColor:ft&&R.instanceColor!==null,instancingMorph:ft&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Es,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:Ht,envMap:k,envMapMode:k&&V.mapping,envMapCubeUVHeight:z,aoMap:jt,lightMap:Ut,bumpMap:Lt,normalMap:mt,displacementMap:h&&ue,emissiveMap:St,normalMapObjectSpace:mt&&b.normalMapType===Xd,normalMapTangentSpace:mt&&b.normalMapType===mh,metalnessMap:Wt,roughnessMap:ge,anisotropy:Me,anisotropyMap:et,clearcoat:O,clearcoatMap:Ct,clearcoatNormalMap:ct,clearcoatRoughnessMap:Mt,dispersion:P,iridescence:K,iridescenceMap:wt,iridescenceThicknessMap:at,sheen:it,sheenColorMap:yt,sheenRoughnessMap:Bt,specularMap:Rt,specularColorMap:gt,specularIntensityMap:Jt,transmission:ot,transmissionMap:X,thicknessMap:ht,gradientMap:pt,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:lt,alphaHash:rt,combine:b.combine,mapUv:_t&&v(b.map.channel),aoMapUv:jt&&v(b.aoMap.channel),lightMapUv:Ut&&v(b.lightMap.channel),bumpMapUv:Lt&&v(b.bumpMap.channel),normalMapUv:mt&&v(b.normalMap.channel),displacementMapUv:ue&&v(b.displacementMap.channel),emissiveMapUv:St&&v(b.emissiveMap.channel),metalnessMapUv:Wt&&v(b.metalnessMap.channel),roughnessMapUv:ge&&v(b.roughnessMap.channel),anisotropyMapUv:et&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(b.sheenRoughnessMap.channel),specularMapUv:Rt&&v(b.specularMap.channel),specularColorMapUv:gt&&v(b.specularColorMap.channel),specularIntensityMapUv:Jt&&v(b.specularIntensityMap.channel),transmissionMapUv:X&&v(b.transmissionMap.channel),thicknessMapUv:ht&&v(b.thicknessMap.channel),alphaMapUv:At&&v(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||Me),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(_t||At),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:G,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:St&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fe,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(T(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function T(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function p(b){let S=g[b.type],C;if(S){let A=gi[S];C=Dl.clone(A.uniforms)}else C=b.uniforms;return C}function M(b,S){let C;for(let A=0,R=u.length;A<R;A++){let I=u[A];if(I.cacheKey===S){C=I,++C.usedTimes;break}}return C===void 0&&(C=new Yv(i,S,b,r),u.push(C)),C}function _(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:p,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:u,dispose:E}}function Jv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,d,g,v,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=d,x.groupOrder=g,x.renderOrder=f.renderOrder,x.z=v,x.group=m),t++,x}function a(f,h,d,g,v,m){let x=o(f,h,d,g,v,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function c(f,h,d,g,v,m){let x=o(f,h,d,g,v,m);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function l(f,h){e.length>1&&e.sort(f||$v),n.length>1&&n.sort(h||Sp),s.length>1&&s.sort(h||Sp)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function jv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tp,i.set(n,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Et};break;case"SpotLight":e={position:new U,direction:new U,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e_=0;function n_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i_(i){let t=new Qv,e=t_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Dt,o=new Dt;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,x=0,T=0,y=0,p=0,M=0,_=0,w=0;l.sort(n_);for(let b=0,S=l.length;b<S;b++){let C=l[b],A=C.color,R=C.intensity,I=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=A.r*R,f+=A.g*R,h+=A.b*R;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],R);w++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,z=e.get(C);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=C.shadow.matrix,T++}n.directional[d]=N,d++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(A).multiplyScalar(R),N.distance=I,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;let V=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,V.updateMatrices(C),C.castShadow&&_++),n.spotLightMatrix[v]=V.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=D,p++}v++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(A).multiplyScalar(R),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let V=C.shadow,z=e.get(C);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=N,g++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(R),N.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[x]=N,x++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==x||E.numDirectionalShadows!==T||E.numPointShadows!==y||E.numSpotShadows!==p||E.numSpotMaps!==M||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=p+M-_,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=w,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=x,E.numDirectionalShadows=T,E.numPointShadows=y,E.numSpotShadows=p,E.numSpotMaps=M,E.numLightProbes=w,n.version=e_++)}function c(l,u){let f=0,h=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let x=0,T=l.length;x<T;x++){let y=l[x];if(y.isDirectionalLight){let p=n.directional[f];p.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(m),f++}else if(y.isSpotLight){let p=n.spot[d];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(m),p.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let p=n.rectArea[g];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),p.halfWidth.set(y.width*.5,0,0),p.halfHeight.set(0,y.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let p=n.point[h];p.position.setFromMatrixPosition(y.matrixWorld),p.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let p=n.hemi[v];p.direction.setFromMatrixPosition(y.matrixWorld),p.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function wp(i){let t=new i_(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function s_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wp(i),t.set(s,[a])):r>=o.length?(a=new wp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`;function a_(i,t,e){let n=new Pr,s=new bt,r=new bt,o=new Se,a=new Cc({depthPacking:Wd}),c=new Rc,l={},u=e.maxTextureSize,f={[kn]:nn,[nn]:kn,[fe]:fe},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Nt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let x=this.type;this.render=function(_,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Bi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=x!==mi&&this.type===mi,I=x===mi&&this.type!==mi;for(let D=0,N=_.length;D<N;D++){let V=_[D],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();if(s.multiply(B),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,z.mapSize.y=r.y)),z.map===null||R===!0||I===!0){let F=this.type!==mi?{minFilter:Mn,magFilter:Mn}:{};z.map!==null&&z.map.dispose(),z.map=new bn(s.x,s.y,F),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let W=z.getViewportCount();for(let F=0;F<W;F++){let G=z.getViewport(F);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),A.viewport(o),z.updateMatrices(V,F),n=z.getFrustum(),p(w,E,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===mi&&T(z,E),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,C)};function T(_,w){let E=t.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new bn(s.x,s.y)),h.uniforms.shadow_pass.value=_.map.texture,h.uniforms.resolution.value=_.mapSize,h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(w,null,E,h,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(w,null,E,d,v,null)}function y(_,w,E,b){let S=null,C=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)S=C;else if(S=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let A=S.uuid,R=w.uuid,I=l[A];I===void 0&&(I={},l[A]=I);let D=I[R];D===void 0&&(D=S.clone(),I[R]=D,w.addEventListener("dispose",M)),S=D}if(S.visible=w.visible,S.wireframe=w.wireframe,b===mi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let A=i.properties.get(S);A.light=E}return S}function p(_,w,E,b,S){if(_.visible===!1)return;if(_.layers.test(w.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===mi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let R=t.update(_),I=_.material;if(Array.isArray(I)){let D=R.groups;for(let N=0,V=D.length;N<V;N++){let z=D[N],B=I[z.materialIndex];if(B&&B.visible){let W=y(_,B,b,S);_.onBeforeShadow(i,_,w,E,R,W,z),i.renderBufferDirect(E,null,R,W,_,z),_.onAfterShadow(i,_,w,E,R,W,z)}}}else if(I.visible){let D=y(_,I,b,S);_.onBeforeShadow(i,_,w,E,R,D,null),i.renderBufferDirect(E,null,R,D,_,null),_.onAfterShadow(i,_,w,E,R,D,null)}}let A=_.children;for(let R=0,I=A.length;R<I;R++)p(A[R],w,E,b,S)}function M(_){_.target.removeEventListener("dispose",M);for(let E in l){let b=l[E],S=_.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var c_={[kc]:Vc,[Gc]:Xc,[Hc]:qc,[As]:Wc,[Vc]:kc,[Xc]:Gc,[qc]:Hc,[Wc]:As};function l_(i,t){function e(){let X=!1,ht=new Se,pt=null,At=new Se(0,0,0,0);return{setMask:function(lt){pt!==lt&&!X&&(i.colorMask(lt,lt,lt,lt),pt=lt)},setLocked:function(lt){X=lt},setClear:function(lt,rt,Pt,qt,be){be===!0&&(lt*=qt,rt*=qt,Pt*=qt),ht.set(lt,rt,Pt,qt),At.equals(ht)===!1&&(i.clearColor(lt,rt,Pt,qt),At.copy(ht))},reset:function(){X=!1,pt=null,At.set(-1,0,0,0)}}}function n(){let X=!1,ht=!1,pt=null,At=null,lt=null;return{setReversed:function(rt){if(ht!==rt){let Pt=t.get("EXT_clip_control");rt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ht=rt;let qt=lt;lt=null,this.setClear(qt)}},getReversed:function(){return ht},setTest:function(rt){rt?J(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(rt){pt!==rt&&!X&&(i.depthMask(rt),pt=rt)},setFunc:function(rt){if(ht&&(rt=c_[rt]),At!==rt){switch(rt){case kc:i.depthFunc(i.NEVER);break;case Vc:i.depthFunc(i.ALWAYS);break;case Gc:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=rt}},setLocked:function(rt){X=rt},setClear:function(rt){lt!==rt&&(ht&&(rt=1-rt),i.clearDepth(rt),lt=rt)},reset:function(){X=!1,pt=null,At=null,lt=null,ht=!1}}}function s(){let X=!1,ht=null,pt=null,At=null,lt=null,rt=null,Pt=null,qt=null,be=null;return{setTest:function(he){X||(he?J(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(he){ht!==he&&!X&&(i.stencilMask(he),ht=he)},setFunc:function(he,Ti,di){(pt!==he||At!==Ti||lt!==di)&&(i.stencilFunc(he,Ti,di),pt=he,At=Ti,lt=di)},setOp:function(he,Ti,di){(rt!==he||Pt!==Ti||qt!==di)&&(i.stencilOp(he,Ti,di),rt=he,Pt=Ti,qt=di)},setLocked:function(he){X=he},setClear:function(he){be!==he&&(i.clearStencil(he),be=he)},reset:function(){X=!1,ht=null,pt=null,At=null,lt=null,rt=null,Pt=null,qt=null,be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,x=null,T=null,y=null,p=null,M=null,_=null,w=new Et(0,0,0),E=0,b=!1,S=null,C=null,A=null,R=null,I=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=V>=2);let B=null,W={},F=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),Y=new Se().fromArray(F),$=new Se().fromArray(G);function nt(X,ht,pt,At){let lt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(X,rt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<pt;Pt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(ht+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return rt}let H={};H[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(As),Lt(!1),mt(nh),J(i.CULL_FACE),jt(Bi);function J(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function st(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ft(X,ht){return f[X]!==ht?(i.bindFramebuffer(X,ht),f[X]=ht,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function dt(X,ht){let pt=d,At=!1;if(X){pt=h.get(ht),pt===void 0&&(pt=[],h.set(ht,pt));let lt=X.textures;if(pt.length!==lt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Pt=lt.length;rt<Pt;rt++)pt[rt]=i.COLOR_ATTACHMENT0+rt;pt.length=lt.length,At=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,At=!0);At&&i.drawBuffers(pt)}function _t(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let Ht={[ts]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};Ht[yd]=i.MIN,Ht[vd]=i.MAX;let k={[_d]:i.ZERO,[Md]:i.ONE,[bd]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[Td]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(X,ht,pt,At,lt,rt,Pt,qt,be,he){if(X===Bi){v===!0&&(st(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),X!==md){if(X!==m||he!==b){if((x!==ts||p!==ts)&&(i.blendEquation(i.FUNC_ADD),x=ts,p=ts),he)switch(X){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}T=null,y=null,M=null,_=null,w.set(0,0,0),E=0,m=X,b=he}return}lt=lt||ht,rt=rt||pt,Pt=Pt||At,(ht!==x||lt!==p)&&(i.blendEquationSeparate(Ht[ht],Ht[lt]),x=ht,p=lt),(pt!==T||At!==y||rt!==M||Pt!==_)&&(i.blendFuncSeparate(k[pt],k[At],k[rt],k[Pt]),T=pt,y=At,M=rt,_=Pt),(qt.equals(w)===!1||be!==E)&&(i.blendColor(qt.r,qt.g,qt.b,be),w.copy(qt),E=be),m=X,b=!1}function Ut(X,ht){X.side===fe?st(i.CULL_FACE):J(i.CULL_FACE);let pt=X.side===nn;ht&&(pt=!pt),Lt(pt),X.blending===ws&&X.transparent===!1?jt(Bi):jt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let At=X.stencilWrite;a.setTest(At),At&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),St(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function mt(X){X!==fd?(J(i.CULL_FACE),X!==C&&(X===nh?i.cullFace(i.BACK):X===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),C=X}function ue(X){X!==A&&(N&&i.lineWidth(X),A=X)}function St(X,ht,pt){X?(J(i.POLYGON_OFFSET_FILL),(R!==ht||I!==pt)&&(i.polygonOffset(ht,pt),R=ht,I=pt)):st(i.POLYGON_OFFSET_FILL)}function Wt(X){X?J(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function ge(X){X===void 0&&(X=i.TEXTURE0+D-1),B!==X&&(i.activeTexture(X),B=X)}function Me(X,ht,pt){pt===void 0&&(B===null?pt=i.TEXTURE0+D-1:pt=B);let At=W[pt];At===void 0&&(At={type:void 0,texture:void 0},W[pt]=At),(At.type!==X||At.texture!==ht)&&(B!==pt&&(i.activeTexture(pt),B=pt),i.bindTexture(X,ht||H[X]),At.type=X,At.texture=ht)}function O(){let X=W[B];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(X){Y.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Y.copy(X))}function Bt(X){$.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),$.copy(X))}function Rt(X,ht){let pt=l.get(ht);pt===void 0&&(pt=new WeakMap,l.set(ht,pt));let At=pt.get(X);At===void 0&&(At=i.getUniformBlockIndex(ht,X.name),pt.set(X,At))}function gt(X,ht){let At=l.get(ht).get(X);c.get(ht)!==At&&(i.uniformBlockBinding(ht,At,X.__bindingPointIndex),c.set(ht,At))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},B=null,W={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,x=null,T=null,y=null,p=null,M=null,_=null,w=new Et(0,0,0),E=0,b=!1,S=null,C=null,A=null,R=null,I=null,Y.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:st,bindFramebuffer:ft,drawBuffers:dt,useProgram:_t,setBlending:jt,setMaterial:Ut,setFlipSided:Lt,setCullFace:mt,setLineWidth:ue,setPolygonOffset:St,setScissorTest:Wt,activeTexture:ge,bindTexture:Me,unbindTexture:O,compressedTexImage2D:P,compressedTexImage3D:K,texImage2D:wt,texImage3D:at,updateUBOMapping:Rt,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Mt,texSubImage2D:it,texSubImage3D:ot,compressedTexSubImage2D:et,compressedTexSubImage3D:Ct,scissor:yt,viewport:Bt,reset:Jt}}function u_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,P){return d?new OffscreenCanvas(O,P):wr("canvas")}function v(O,P,K){let it=1,ot=Me(O);if((ot.width>K||ot.height>K)&&(it=K/Math.max(ot.width,ot.height)),it<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let et=Math.floor(it*ot.width),Ct=Math.floor(it*ot.height);f===void 0&&(f=g(et,Ct));let ct=P?g(et,Ct):f;return ct.width=et,ct.height=Ct,ct.getContext("2d").drawImage(O,0,0,et,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+Ct+")."),ct}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),O;return O}function m(O){return O.generateMipmaps}function x(O){i.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,P,K,it,ot=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let et=P;if(P===i.RED&&(K===i.FLOAT&&(et=i.R32F),K===i.HALF_FLOAT&&(et=i.R16F),K===i.UNSIGNED_BYTE&&(et=i.R8)),P===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.R8UI),K===i.UNSIGNED_SHORT&&(et=i.R16UI),K===i.UNSIGNED_INT&&(et=i.R32UI),K===i.BYTE&&(et=i.R8I),K===i.SHORT&&(et=i.R16I),K===i.INT&&(et=i.R32I)),P===i.RG&&(K===i.FLOAT&&(et=i.RG32F),K===i.HALF_FLOAT&&(et=i.RG16F),K===i.UNSIGNED_BYTE&&(et=i.RG8)),P===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RG8UI),K===i.UNSIGNED_SHORT&&(et=i.RG16UI),K===i.UNSIGNED_INT&&(et=i.RG32UI),K===i.BYTE&&(et=i.RG8I),K===i.SHORT&&(et=i.RG16I),K===i.INT&&(et=i.RG32I)),P===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGB8UI),K===i.UNSIGNED_SHORT&&(et=i.RGB16UI),K===i.UNSIGNED_INT&&(et=i.RGB32UI),K===i.BYTE&&(et=i.RGB8I),K===i.SHORT&&(et=i.RGB16I),K===i.INT&&(et=i.RGB32I)),P===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),K===i.UNSIGNED_INT&&(et=i.RGBA32UI),K===i.BYTE&&(et=i.RGBA8I),K===i.SHORT&&(et=i.RGBA16I),K===i.INT&&(et=i.RGBA32I)),P===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),P===i.RGBA){let Ct=ot?Io:re.getTransfer(it);K===i.FLOAT&&(et=i.RGBA32F),K===i.HALF_FLOAT&&(et=i.RGBA16F),K===i.UNSIGNED_BYTE&&(et=Ct===me?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function p(O,P){let K;return O?P===null||P===rs||P===Nr?K=i.DEPTH24_STENCIL8:P===si?K=i.DEPTH32F_STENCIL8:P===Ur&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===rs||P===Nr?K=i.DEPTH_COMPONENT24:P===si?K=i.DEPTH_COMPONENT32F:P===Ur&&(K=i.DEPTH_COMPONENT16),K}function M(O,P){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Mn&&O.minFilter!==ni?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function _(O){let P=O.target;P.removeEventListener("dispose",_),E(P),P.isVideoTexture&&u.delete(P)}function w(O){let P=O.target;P.removeEventListener("dispose",w),S(P)}function E(O){let P=n.get(O);if(P.__webglInit===void 0)return;let K=O.source,it=h.get(K);if(it){let ot=it[P.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(O),Object.keys(it).length===0&&h.delete(K)}n.remove(O)}function b(O){let P=n.get(O);i.deleteTexture(P.__webglTexture);let K=O.source,it=h.get(K);delete it[P.__cacheKey],o.memory.textures--}function S(O){let P=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(P.__webglFramebuffer[it]))for(let ot=0;ot<P.__webglFramebuffer[it].length;ot++)i.deleteFramebuffer(P.__webglFramebuffer[it][ot]);else i.deleteFramebuffer(P.__webglFramebuffer[it]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[it])}else{if(Array.isArray(P.__webglFramebuffer))for(let it=0;it<P.__webglFramebuffer.length;it++)i.deleteFramebuffer(P.__webglFramebuffer[it]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let it=0;it<P.__webglColorRenderbuffer.length;it++)P.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[it]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let K=O.textures;for(let it=0,ot=K.length;it<ot;it++){let et=n.get(K[it]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(K[it])}n.remove(O)}let C=0;function A(){C=0}function R(){let O=C;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),C+=1,O}function I(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function D(O,P){let K=n.get(O);if(O.isVideoTexture&&Wt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){let it=O.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(K,O,P);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+P)}function N(O,P){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){H(K,O,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+P)}function V(O,P){let K=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){H(K,O,P);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+P)}function z(O,P){let K=n.get(O);if(O.version>0&&K.__version!==O.version){J(K,O,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+P)}let B={[lc]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},W={[Mn]:i.NEAREST,[Gd]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},F={[qd]:i.NEVER,[jd]:i.ALWAYS,[Yd]:i.LESS,[gh]:i.LEQUAL,[Zd]:i.EQUAL,[$d]:i.GEQUAL,[Kd]:i.GREATER,[Jd]:i.NOTEQUAL};function G(O,P){if(P.type===si&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===ni||P.magFilter===Kc||P.magFilter===Ko||P.magFilter===ss||P.minFilter===ni||P.minFilter===Kc||P.minFilter===Ko||P.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,B[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,B[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,B[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,W[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,W[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,F[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Mn||P.minFilter!==Ko&&P.minFilter!==ss||P.type===si&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Y(O,P){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",_));let it=P.source,ot=h.get(it);ot===void 0&&(ot={},h.set(it,ot));let et=I(P);if(et!==O.__cacheKey){ot[et]===void 0&&(ot[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ot[et].usedTimes++;let Ct=ot[O.__cacheKey];Ct!==void 0&&(ot[O.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(P)),O.__cacheKey=et,O.__webglTexture=ot[et].texture}return K}function $(O,P,K){return Math.floor(Math.floor(O/K)/P)}function nt(O,P,K,it){let et=O.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,K,it,P.data);else{et.sort((at,yt)=>at.start-yt.start);let Ct=0;for(let at=1;at<et.length;at++){let yt=et[Ct],Bt=et[at],Rt=yt.start+yt.count,gt=$(Bt.start,P.width,4),Jt=$(yt.start,P.width,4);Bt.start<=Rt+1&&gt===Jt&&$(Bt.start+Bt.count-1,P.width,4)===gt?yt.count=Math.max(yt.count,Bt.start+Bt.count-yt.start):(++Ct,et[Ct]=Bt)}et.length=Ct+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let at=0,yt=et.length;at<yt;at++){let Bt=et[at],Rt=Math.floor(Bt.start/4),gt=Math.ceil(Bt.count/4),Jt=Rt%P.width,X=Math.floor(Rt/P.width),ht=gt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),e.texSubImage2D(i.TEXTURE_2D,0,Jt,X,ht,pt,K,it,P.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function H(O,P,K){let it=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(it=i.TEXTURE_3D);let ot=Y(O,P),et=P.source;e.bindTexture(it,O.__webglTexture,i.TEXTURE0+K);let Ct=n.get(et);if(et.version!==Ct.__version||ot===!0){e.activeTexture(i.TEXTURE0+K);let ct=re.getPrimaries(re.workingColorSpace),Mt=P.colorSpace===zi?null:re.getPrimaries(P.colorSpace),wt=P.colorSpace===zi||ct===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let at=v(P.image,!1,s.maxTextureSize);at=ge(P,at);let yt=r.convert(P.format,P.colorSpace),Bt=r.convert(P.type),Rt=y(P.internalFormat,yt,Bt,P.colorSpace,P.isVideoTexture);G(it,P);let gt,Jt=P.mipmaps,X=P.isVideoTexture!==!0,ht=Ct.__version===void 0||ot===!0,pt=et.dataReady,At=M(P,at);if(P.isDepthTexture)Rt=p(P.format===Fr,P.type),ht&&(X?e.texStorage2D(i.TEXTURE_2D,1,Rt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Rt,at.width,at.height,0,yt,Bt,null));else if(P.isDataTexture)if(Jt.length>0){X&&ht&&e.texStorage2D(i.TEXTURE_2D,At,Rt,Jt[0].width,Jt[0].height);for(let lt=0,rt=Jt.length;lt<rt;lt++)gt=Jt[lt],X?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,yt,Bt,gt.data):e.texImage2D(i.TEXTURE_2D,lt,Rt,gt.width,gt.height,0,yt,Bt,gt.data);P.generateMipmaps=!1}else X?(ht&&e.texStorage2D(i.TEXTURE_2D,At,Rt,at.width,at.height),pt&&nt(P,at,yt,Bt)):e.texImage2D(i.TEXTURE_2D,0,Rt,at.width,at.height,0,yt,Bt,at.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){X&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Rt,Jt[0].width,Jt[0].height,at.depth);for(let lt=0,rt=Jt.length;lt<rt;lt++)if(gt=Jt[lt],P.format!==Wn)if(yt!==null)if(X){if(pt)if(P.layerUpdates.size>0){let Pt=Th(gt.width,gt.height,P.format,P.type);for(let qt of P.layerUpdates){let be=gt.data.subarray(qt*Pt/gt.data.BYTES_PER_ELEMENT,(qt+1)*Pt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,qt,gt.width,gt.height,1,yt,be)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,gt.width,gt.height,at.depth,yt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Rt,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,gt.width,gt.height,at.depth,yt,Bt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Rt,gt.width,gt.height,at.depth,0,yt,Bt,gt.data)}else{X&&ht&&e.texStorage2D(i.TEXTURE_2D,At,Rt,Jt[0].width,Jt[0].height);for(let lt=0,rt=Jt.length;lt<rt;lt++)gt=Jt[lt],P.format!==Wn?yt!==null?X?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,yt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Rt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,yt,Bt,gt.data):e.texImage2D(i.TEXTURE_2D,lt,Rt,gt.width,gt.height,0,yt,Bt,gt.data)}else if(P.isDataArrayTexture)if(X){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Rt,at.width,at.height,at.depth),pt)if(P.layerUpdates.size>0){let lt=Th(at.width,at.height,P.format,P.type);for(let rt of P.layerUpdates){let Pt=at.data.subarray(rt*lt/at.data.BYTES_PER_ELEMENT,(rt+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,at.width,at.height,1,yt,Bt,Pt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,at.width,at.height,at.depth,0,yt,Bt,at.data);else if(P.isData3DTexture)X?(ht&&e.texStorage3D(i.TEXTURE_3D,At,Rt,at.width,at.height,at.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,at.width,at.height,at.depth,0,yt,Bt,at.data);else if(P.isFramebufferTexture){if(ht)if(X)e.texStorage2D(i.TEXTURE_2D,At,Rt,at.width,at.height);else{let lt=at.width,rt=at.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Rt,lt,rt,0,yt,Bt,null),lt>>=1,rt>>=1}}else if(Jt.length>0){if(X&&ht){let lt=Me(Jt[0]);e.texStorage2D(i.TEXTURE_2D,At,Rt,lt.width,lt.height)}for(let lt=0,rt=Jt.length;lt<rt;lt++)gt=Jt[lt],X?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,yt,Bt,gt):e.texImage2D(i.TEXTURE_2D,lt,Rt,yt,Bt,gt);P.generateMipmaps=!1}else if(X){if(ht){let lt=Me(at);e.texStorage2D(i.TEXTURE_2D,At,Rt,lt.width,lt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,Rt,yt,Bt,at);m(P)&&x(it),Ct.__version=et.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function J(O,P,K){if(P.image.length!==6)return;let it=Y(O,P),ot=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);let et=n.get(ot);if(ot.version!==et.__version||it===!0){e.activeTexture(i.TEXTURE0+K);let Ct=re.getPrimaries(re.workingColorSpace),ct=P.colorSpace===zi?null:re.getPrimaries(P.colorSpace),Mt=P.colorSpace===zi||Ct===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let wt=P.isCompressedTexture||P.image[0].isCompressedTexture,at=P.image[0]&&P.image[0].isDataTexture,yt=[];for(let rt=0;rt<6;rt++)!wt&&!at?yt[rt]=v(P.image[rt],!0,s.maxCubemapSize):yt[rt]=at?P.image[rt].image:P.image[rt],yt[rt]=ge(P,yt[rt]);let Bt=yt[0],Rt=r.convert(P.format,P.colorSpace),gt=r.convert(P.type),Jt=y(P.internalFormat,Rt,gt,P.colorSpace),X=P.isVideoTexture!==!0,ht=et.__version===void 0||it===!0,pt=ot.dataReady,At=M(P,Bt);G(i.TEXTURE_CUBE_MAP,P);let lt;if(wt){X&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Jt,Bt.width,Bt.height);for(let rt=0;rt<6;rt++){lt=yt[rt].mipmaps;for(let Pt=0;Pt<lt.length;Pt++){let qt=lt[Pt];P.format!==Wn?Rt!==null?X?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,qt.width,qt.height,Rt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,Jt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,0,0,qt.width,qt.height,Rt,gt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt,Jt,qt.width,qt.height,0,Rt,gt,qt.data)}}}else{if(lt=P.mipmaps,X&&ht){lt.length>0&&At++;let rt=Me(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(at){X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,yt[rt].width,yt[rt].height,Rt,gt,yt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,yt[rt].width,yt[rt].height,0,Rt,gt,yt[rt].data);for(let Pt=0;Pt<lt.length;Pt++){let be=lt[Pt].image[rt].image;X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,be.width,be.height,Rt,gt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,Jt,be.width,be.height,0,Rt,gt,be.data)}}else{X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt,gt,yt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Rt,gt,yt[rt]);for(let Pt=0;Pt<lt.length;Pt++){let qt=lt[Pt];X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,0,0,Rt,gt,qt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Pt+1,Jt,Rt,gt,qt.image[rt])}}}m(P)&&x(i.TEXTURE_CUBE_MAP),et.__version=ot.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function st(O,P,K,it,ot,et){let Ct=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),Mt=y(K.internalFormat,Ct,ct,K.colorSpace),wt=n.get(P),at=n.get(K);if(at.__renderTarget=P,!wt.__hasExternalTextures){let yt=Math.max(1,P.width>>et),Bt=Math.max(1,P.height>>et);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,Mt,yt,Bt,P.depth,0,Ct,ct,null):e.texImage2D(ot,et,Mt,yt,Bt,0,Ct,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),St(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ot,at.__webglTexture,0,ue(P)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ot,at.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(O,P,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){let it=P.depthTexture,ot=it&&it.isDepthTexture?it.type:null,et=p(P.stencilBuffer,ot),Ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=ue(P);St(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,et,P.width,P.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,et,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,O)}else{let it=P.textures;for(let ot=0;ot<it.length;ot++){let et=it[ot],Ct=r.convert(et.format,et.colorSpace),ct=r.convert(et.type),Mt=y(et.internalFormat,Ct,ct,et.colorSpace),wt=ue(P);K&&St(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Mt,P.width,P.height):St(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Mt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(P.depthTexture);it.__renderTarget=P,(!it.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),D(P.depthTexture,0);let ot=it.__webglTexture,et=ue(P);if(P.depthTexture.format===Sr)St(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(P.depthTexture.format===Fr)St(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function _t(O){let P=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let it=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),it){let ot=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,it.removeEventListener("dispose",ot)};it.addEventListener("dispose",ot),P.__depthDisposeCallback=ot}P.__boundDepthTexture=it}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let it=O.texture.mipmaps;it&&it.length>0?dt(P.__webglFramebuffer[0],O):dt(P.__webglFramebuffer,O)}else if(K){P.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[it]),P.__webglDepthbuffer[it]===void 0)P.__webglDepthbuffer[it]=i.createRenderbuffer(),ft(P.__webglDepthbuffer[it],O,!1);else{let ot=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=P.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}else{let it=O.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ft(P.__webglDepthbuffer,O,!1);else{let ot=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(O,P,K){let it=n.get(O);P!==void 0&&st(it.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&_t(O)}function k(O){let P=O.texture,K=n.get(O),it=n.get(P);O.addEventListener("dispose",w);let ot=O.textures,et=O.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=P.version,o.memory.textures++),et){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let Mt=0;Mt<P.mipmaps.length;Mt++)K.__webglFramebuffer[ct][Mt]=i.createFramebuffer()}else K.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<P.mipmaps.length;ct++)K.__webglFramebuffer[ct]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ct=0,Mt=ot.length;ct<Mt;ct++){let wt=n.get(ot[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&St(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<ot.length;ct++){let Mt=ot[ct];K.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let wt=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),yt=y(Mt.internalFormat,wt,at,Mt.colorSpace,O.isXRRenderTarget===!0),Bt=ue(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,yt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(K.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),G(i.TEXTURE_CUBE_MAP,P);for(let ct=0;ct<6;ct++)if(P.mipmaps&&P.mipmaps.length>0)for(let Mt=0;Mt<P.mipmaps.length;Mt++)st(K.__webglFramebuffer[ct][Mt],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Mt);else st(K.__webglFramebuffer[ct],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(P)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ct=0,Mt=ot.length;ct<Mt;ct++){let wt=ot[ct],at=n.get(wt),yt=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(yt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,at.__webglTexture),G(yt,wt),st(K.__webglFramebuffer,O,wt,i.COLOR_ATTACHMENT0+ct,yt,0),m(wt)&&x(yt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ct=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,it.__webglTexture),G(ct,P),P.mipmaps&&P.mipmaps.length>0)for(let Mt=0;Mt<P.mipmaps.length;Mt++)st(K.__webglFramebuffer[Mt],O,P,i.COLOR_ATTACHMENT0,ct,Mt);else st(K.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,ct,0);m(P)&&x(ct),e.unbindTexture()}O.depthBuffer&&_t(O)}function jt(O){let P=O.textures;for(let K=0,it=P.length;K<it;K++){let ot=P[K];if(m(ot)){let et=T(O),Ct=n.get(ot).__webglTexture;e.bindTexture(et,Ct),x(et),e.unbindTexture()}}}let Ut=[],Lt=[];function mt(O){if(O.samples>0){if(St(O)===!1){let P=O.textures,K=O.width,it=O.height,ot=i.COLOR_BUFFER_BIT,et=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(O),ct=P.length>1;if(ct)for(let wt=0;wt<P.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Mt=O.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let wt=0;wt<P.length;wt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let at=n.get(P[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,ot,i.NEAREST),c===!0&&(Ut.length=0,Lt.length=0,Ut.push(i.COLOR_ATTACHMENT0+wt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Ut.push(et),Lt.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<P.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let at=n.get(P[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ue(O){return Math.min(s.maxSamples,O.samples)}function St(O){let P=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Wt(O){let P=o.render.frame;u.get(O)!==P&&(u.set(O,P),O.update())}function ge(O,P){let K=O.colorSpace,it=O.format,ot=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==Es&&K!==zi&&(re.getTransfer(K)===me?(it!==Wn||ot!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),P}function Me(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=A,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=Ht,this.setupRenderTarget=k,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=st,this.useMultisampledRTT=St}function h_(i,t){function e(n,s=zi){let r,o=re.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===lh)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Wn)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===Jo||n===$o||n===jo||n===Qo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===cl)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl||n===_l||n===Ml||n===bl||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===wl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Cl||n===Rl||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qt({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new Bh,x={},T=e.getContextAttributes(),y=null,p=null,M=[],_=[],w=new bt,E=null,b=new Ve;b.viewport=new Se;let S=new Ve;S.viewport=new Se;let C=[b,S],A=new zc,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=M[H];return J===void 0&&(J=new Rr,M[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=M[H];return J===void 0&&(J=new Rr,M[H]=J),J.getGripSpace()},this.getHand=function(H){let J=M[H];return J===void 0&&(J=new Rr,M[H]=J),J.getHandSpace()};function D(H){let J=_.indexOf(H.inputSource);if(J===-1)return;let st=M[J];st!==void 0&&(st.update(H.inputSource,H.frame,l||o),st.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let H=0;H<M.length;H++){let J=_[H];J!==null&&(_[H]=null,M[H].disconnect(J))}R=null,I=null,m.reset();for(let H in x)delete x[H];t.setRenderTarget(y),d=null,h=null,f=null,s=null,p=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),T.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ft=null,dt=null;T.depth&&(dt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=T.stencil?Fr:Sr,ft=T.stencil?Nr:rs);let _t={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(_t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),p=new bn(h.textureWidth,h.textureHeight,{format:Wn,type:Un,depthTexture:new zo(h.textureWidth,h.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let st={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new bn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(H){for(let J=0;J<H.removed.length;J++){let st=H.removed[J],ft=_.indexOf(st);ft>=0&&(_[ft]=null,M[ft].disconnect(st))}for(let J=0;J<H.added.length;J++){let st=H.added[J],ft=_.indexOf(st);if(ft===-1){for(let _t=0;_t<M.length;_t++)if(_t>=_.length){_.push(st),ft=_t;break}else if(_[_t]===null){_[_t]=st,ft=_t;break}if(ft===-1)break}let dt=M[ft];dt&&dt.connect(st)}}let z=new U,B=new U;function W(H,J,st){z.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(st.matrixWorld);let ft=z.distanceTo(B),dt=J.projectionMatrix.elements,_t=st.projectionMatrix.elements,Ht=dt[14]/(dt[10]-1),k=dt[14]/(dt[10]+1),jt=(dt[9]+1)/dt[5],Ut=(dt[9]-1)/dt[5],Lt=(dt[8]-1)/dt[0],mt=(_t[8]+1)/_t[0],ue=Ht*Lt,St=Ht*mt,Wt=ft/(-Lt+mt),ge=Wt*-Lt;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ge),H.translateZ(Wt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),dt[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Me=Ht+Wt,O=k+Wt,P=ue-ge,K=St+(ft-ge),it=jt*k/O*Me,ot=Ut*k/O*Me;H.projectionMatrix.makePerspective(P,K,it,ot,Me,O),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function F(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,st=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(st=m.depthFar)),A.near=S.near=b.near=J,A.far=S.far=b.far=st,(R!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),R=A.near,I=A.far),A.layers.mask=H.layers.mask|6,b.layers.mask=A.layers.mask&3,S.layers.mask=A.layers.mask&5;let ft=H.parent,dt=A.cameras;F(A,ft);for(let _t=0;_t<dt.length;_t++)F(dt[_t],ft);dt.length===2?W(A,b,S):A.projectionMatrix.copy(b.projectionMatrix),G(H,A,ft)};function G(H,J,st){st===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(st.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Tr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(H){return x[H]};let Y=null;function $(H,J){if(u=J.getViewerPose(l||o),g=J,u!==null){let st=u.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let ft=!1;st.length!==A.cameras.length&&(A.cameras.length=0,ft=!0);for(let k=0;k<st.length;k++){let jt=st[k],Ut=null;if(d!==null)Ut=d.getViewport(jt);else{let mt=f.getViewSubImage(h,jt);Ut=mt.viewport,k===0&&(t.setRenderTargetTextures(p,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(p))}let Lt=C[k];Lt===void 0&&(Lt=new Ve,Lt.layers.enable(k),Lt.viewport=new Se,C[k]=Lt),Lt.matrix.fromArray(jt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(jt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),k===0&&(A.matrix.copy(Lt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ft===!0&&A.cameras.push(Lt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let k=f.getDepthInformation(st[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let k=0;k<st.length;k++){let jt=st[k].camera;if(jt){let Ut=x[jt];Ut||(Ut=new ko,x[jt]=Ut);let Lt=f.getCameraImage(jt);Ut.sourceTexture=Lt}}}}for(let st=0;st<M.length;st++){let ft=_[st],dt=M[st];ft!==null&&dt!==void 0&&dt.update(ft,J,l||o)}Y&&Y(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let nt=new Ap;nt.setAnimationLoop($),this.setAnimationLoop=function(H){Y=H},this.dispose=function(){}}},zs=new en,p_=new Dt;function m_(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,_h(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,T,y,p){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,p)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,T,y):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===nn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===nn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let T=t.get(x),y=T.envMap,p=T.envMapRotation;y&&(m.envMap.value=y,zs.copy(p),zs.x*=-1,zs.y*=-1,zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(p_.makeRotationFromEuler(zs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,T,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*T,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,T){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===nn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let T=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,y){let p=y.program;n.uniformBlockBinding(T,p)}function l(T,y){let p=s[T.id];p===void 0&&(g(T),p=u(T),s[T.id]=p,T.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(T,M);let _=t.render.frame;r[T.id]!==_&&(h(T),r[T.id]=_)}function u(T){let y=f();T.__bindingPointIndex=y;let p=i.createBuffer(),M=T.__size,_=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,p),i.bufferData(i.UNIFORM_BUFFER,M,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,p),p}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){let y=s[T.id],p=T.uniforms,M=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let _=0,w=p.length;_<w;_++){let E=Array.isArray(p[_])?p[_]:[p[_]];for(let b=0,S=E.length;b<S;b++){let C=E[b];if(d(C,_,b,M)===!0){let A=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],I=0;for(let D=0;D<R.length;D++){let N=R[D],V=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,A+I,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,y,p,M){let _=T.value,w=y+"_"+p;if(M[w]===void 0)return typeof _=="number"||typeof _=="boolean"?M[w]=_:M[w]=_.clone(),!0;{let E=M[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[w]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function g(T){let y=T.uniforms,p=0,M=16;for(let w=0,E=y.length;w<E;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,C=b.length;S<C;S++){let A=b[S],R=Array.isArray(A.value)?A.value:[A.value];for(let I=0,D=R.length;I<D;I++){let N=R[I],V=v(N),z=p%M,B=z%V.boundary,W=z+B;p+=B,W!==0&&M-W<V.storage&&(p+=M-W),A.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=p,p+=V.storage}}}let _=p%M;return _>0&&(p+=M-_),T.__size=p,T.__cache={},this}function v(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let p=o.indexOf(y.__bindingPointIndex);o.splice(p,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:x}}var ea=class{constructor(t={}){let{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,x=null,T=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,M=!1;this._outputColorSpace=pe;let _=0,w=0,E=null,b=-1,S=null,C=new Se,A=new Se,R=null,I=new Et(0),D=0,N=e.width,V=e.height,z=1,B=null,W=null,F=new Se(0,0,N,V),G=new Se(0,0,N,V),Y=!1,$=new Pr,nt=!1,H=!1,J=new Dt,st=new U,ft=new Se,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ht(){return E===null?z:1}let k=n;function jt(L,q){return e.getContext(L,q)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",lt,!1),k===null){let q="webgl2";if(k=jt(q,L),k===null)throw jt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ut,Lt,mt,ue,St,Wt,ge,Me,O,P,K,it,ot,et,Ct,ct,Mt,wt,at,yt,Bt,Rt,gt,Jt;function X(){Ut=new Uy(k),Ut.init(),Rt=new h_(k,Ut),Lt=new Ey(k,Ut,t,Rt),mt=new l_(k,Ut),Lt.reversedDepthBuffer&&h&&mt.buffers.depth.setReversed(!0),ue=new By(k),St=new Jv,Wt=new u_(k,Ut,mt,St,Lt,Rt,ue),ge=new Ry(p),Me=new Ly(p),O=new Hg(k),gt=new wy(k,O),P=new Ny(k,O,ue,gt),K=new zy(k,P,O,ue),at=new Oy(k,Lt,Wt),ct=new Cy(St),it=new Kv(p,ge,Me,Ut,Lt,gt,ct),ot=new m_(p,St),et=new jv,Ct=new s_(Ut),wt=new Ty(p,ge,Me,mt,K,d,c),Mt=new a_(p,K,Lt),Jt=new g_(k,ue,Lt,mt),yt=new Ay(k,Ut,ue),Bt=new Fy(k,Ut,ue),ue.programs=it.programs,p.capabilities=Lt,p.extensions=Ut,p.properties=St,p.renderLists=et,p.shadowMap=Mt,p.state=mt,p.info=ue}X();let ht=new Oh(p,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let L=Ut.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ut.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(N,V,!1))},this.getSize=function(L){return L.set(N,V)},this.setSize=function(L,q,j=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,V=q,e.width=Math.floor(L*z),e.height=Math.floor(q*z),j===!0&&(e.style.width=L+"px",e.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(N*z,V*z).floor()},this.setDrawingBufferSize=function(L,q,j){N=L,V=q,z=j,e.width=Math.floor(L*j),e.height=Math.floor(q*j),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(F)},this.setViewport=function(L,q,j,Q){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,q,j,Q),mt.viewport(C.copy(F).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(G)},this.setScissor=function(L,q,j,Q){L.isVector4?G.set(L.x,L.y,L.z,L.w):G.set(L,q,j,Q),mt.scissor(A.copy(G).multiplyScalar(z).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(L){mt.setScissorTest(Y=L)},this.setOpaqueSort=function(L){B=L},this.setTransparentSort=function(L){W=L},this.getClearColor=function(L){return L.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,j=!0){let Q=0;if(L){let Z=!1;if(E!==null){let ut=E.texture.format;Z=ut===nl||ut===el||ut===tl}if(Z){let ut=E.texture.type,vt=ut===Un||ut===rs||ut===Ur||ut===Nr||ut===$c||ut===jc,It=wt.getClearColor(),Tt=wt.getClearAlpha(),zt=It.r,kt=It.g,Ft=It.b;vt?(g[0]=zt,g[1]=kt,g[2]=Ft,g[3]=Tt,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=zt,v[1]=kt,v[2]=Ft,v[3]=Tt,k.clearBufferiv(k.COLOR,0,v))}else Q|=k.COLOR_BUFFER_BIT}q&&(Q|=k.DEPTH_BUFFER_BIT),j&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),wt.dispose(),et.dispose(),Ct.dispose(),St.dispose(),ge.dispose(),Me.dispose(),K.dispose(),gt.dispose(),Jt.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",di),ht.removeEventListener("sessionend",Pf),ys.stop()};function pt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=ue.autoReset,q=Mt.enabled,j=Mt.autoUpdate,Q=Mt.needsUpdate,Z=Mt.type;X(),ue.autoReset=L,Mt.enabled=q,Mt.autoUpdate=j,Mt.needsUpdate=Q,Mt.type=Z}function lt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function rt(L){let q=L.target;q.removeEventListener("dispose",rt),Pt(q)}function Pt(L){qt(L),St.remove(L)}function qt(L){let q=St.get(L).programs;q!==void 0&&(q.forEach(function(j){it.releaseProgram(j)}),L.isShaderMaterial&&it.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,j,Q,Z,ut){q===null&&(q=dt);let vt=Z.isMesh&&Z.matrixWorld.determinant()<0,It=I0(L,q,j,Q,Z);mt.setMaterial(Q,vt);let Tt=j.index,zt=1;if(Q.wireframe===!0){if(Tt=P.getWireframeAttribute(j),Tt===void 0)return;zt=2}let kt=j.drawRange,Ft=j.attributes.position,ne=kt.start*zt,xe=(kt.start+kt.count)*zt;ut!==null&&(ne=Math.max(ne,ut.start*zt),xe=Math.min(xe,(ut.start+ut.count)*zt)),Tt!==null?(ne=Math.max(ne,0),xe=Math.min(xe,Tt.count)):Ft!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Ft.count));let De=xe-ne;if(De<0||De===1/0)return;gt.setup(Z,Q,It,j,Tt);let we,ye=yt;if(Tt!==null&&(we=O.get(Tt),ye=Bt,ye.setIndex(we)),Z.isMesh)Q.wireframe===!0?(mt.setLineWidth(Q.wireframeLinewidth*Ht()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(Z.isLine){let Ot=Q.linewidth;Ot===void 0&&(Ot=1),mt.setLineWidth(Ot*Ht()),Z.isLineSegments?ye.setMode(k.LINES):Z.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else Z.isPoints?ye.setMode(k.POINTS):Z.isSprite&&ye.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))ye.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ot=Z._multiDrawStarts,Re=Z._multiDrawCounts,ce=Z._multiDrawCount,Cn=Tt?O.get(Tt).bytesPerElement:1,rr=St.get(Q).currentProgram.getUniforms();for(let Rn=0;Rn<ce;Rn++)rr.setValue(k,"_gl_DrawID",Rn),ye.render(Ot[Rn]/Cn,Re[Rn])}else if(Z.isInstancedMesh)ye.renderInstances(ne,De,Z.count);else if(j.isInstancedBufferGeometry){let Ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Re=Math.min(j.instanceCount,Ot);ye.renderInstances(ne,De,Re)}else ye.render(ne,De)};function be(L,q,j){L.transparent===!0&&L.side===fe&&L.forceSinglePass===!1?(L.side=nn,L.needsUpdate=!0,Ua(L,q,j),L.side=kn,L.needsUpdate=!0,Ua(L,q,j),L.side=fe):Ua(L,q,j)}this.compile=function(L,q,j=null){j===null&&(j=L),x=Ct.get(j),x.init(q),y.push(x),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),L!==j&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights();let Q=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ut=Z.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){let It=ut[vt];be(It,j,Z),Q.add(It)}else be(ut,j,Z),Q.add(ut)}),x=y.pop(),Q},this.compileAsync=function(L,q,j=null){let Q=this.compile(L,q,j);return new Promise(Z=>{function ut(){if(Q.forEach(function(vt){St.get(vt).currentProgram.isReady()&&Q.delete(vt)}),Q.size===0){Z(L);return}setTimeout(ut,10)}Ut.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let he=null;function Ti(L){he&&he(L)}function di(){ys.stop()}function Pf(){ys.start()}let ys=new Ap;ys.setAnimationLoop(Ti),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(L){he=L,ht.setAnimationLoop(L),L===null?ys.stop():ys.start()},ht.addEventListener("sessionstart",di),ht.addEventListener("sessionend",Pf),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(q),q=ht.getCamera()),L.isScene===!0&&L.onBeforeRender(p,L,q,E),x=Ct.get(L,y.length),x.init(q),y.push(x),J.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$.setFromProjectionMatrix(J,ei,q.reversedDepth),H=this.localClippingEnabled,nt=ct.init(this.clippingPlanes,H),m=et.get(L,T.length),m.init(),T.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ut=p.xr.getDepthSensingMesh();ut!==null&&vu(ut,q,-1/0,p.sortObjects)}vu(L,q,0,p.sortObjects),m.finish(),p.sortObjects===!0&&m.sort(B,W),_t=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,_t&&wt.addToRenderList(m,L),this.info.render.frame++,nt===!0&&ct.beginShadows();let j=x.state.shadowsArray;Mt.render(j,L,q),nt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Z=m.transmissive;if(x.setupLights(),q.isArrayCamera){let ut=q.cameras;if(Z.length>0)for(let vt=0,It=ut.length;vt<It;vt++){let Tt=ut[vt];Lf(Q,Z,L,Tt)}_t&&wt.render(L);for(let vt=0,It=ut.length;vt<It;vt++){let Tt=ut[vt];Df(m,L,Tt,Tt.viewport)}}else Z.length>0&&Lf(Q,Z,L,q),_t&&wt.render(L),Df(m,L,q);E!==null&&w===0&&(Wt.updateMultisampleRenderTarget(E),Wt.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(p,L,q),gt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(x=y[y.length-1],nt===!0&&ct.setGlobalState(p.clippingPlanes,x.state.camera)):x=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function vu(L,q,j,Q){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||$.intersectsSprite(L)){Q&&ft.setFromMatrixPosition(L.matrixWorld).applyMatrix4(J);let vt=K.update(L),It=L.material;It.visible&&m.push(L,vt,It,j,ft.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||$.intersectsObject(L))){let vt=K.update(L),It=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ft.copy(L.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ft.copy(vt.boundingSphere.center)),ft.applyMatrix4(L.matrixWorld).applyMatrix4(J)),Array.isArray(It)){let Tt=vt.groups;for(let zt=0,kt=Tt.length;zt<kt;zt++){let Ft=Tt[zt],ne=It[Ft.materialIndex];ne&&ne.visible&&m.push(L,vt,ne,j,ft.z,Ft)}}else It.visible&&m.push(L,vt,It,j,ft.z,null)}}let ut=L.children;for(let vt=0,It=ut.length;vt<It;vt++)vu(ut[vt],q,j,Q)}function Df(L,q,j,Q){let Z=L.opaque,ut=L.transmissive,vt=L.transparent;x.setupLightsView(j),nt===!0&&ct.setGlobalState(p.clippingPlanes,j),Q&&mt.viewport(C.copy(Q)),Z.length>0&&La(Z,q,j),ut.length>0&&La(ut,q,j),vt.length>0&&La(vt,q,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Lf(L,q,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[Q.id]===void 0&&(x.state.transmissionRenderTarget[Q.id]=new bn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?os:Un,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let ut=x.state.transmissionRenderTarget[Q.id],vt=Q.viewport||C;ut.setSize(vt.z*p.transmissionResolutionScale,vt.w*p.transmissionResolutionScale);let It=p.getRenderTarget(),Tt=p.getActiveCubeFace(),zt=p.getActiveMipmapLevel();p.setRenderTarget(ut),p.getClearColor(I),D=p.getClearAlpha(),D<1&&p.setClearColor(16777215,.5),p.clear(),_t&&wt.render(j);let kt=p.toneMapping;p.toneMapping=Oi;let Ft=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),x.setupLightsView(Q),nt===!0&&ct.setGlobalState(p.clippingPlanes,Q),La(L,j,Q),Wt.updateMultisampleRenderTarget(ut),Wt.updateRenderTargetMipmap(ut),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let xe=0,De=q.length;xe<De;xe++){let we=q[xe],ye=we.object,Ot=we.geometry,Re=we.material,ce=we.group;if(Re.side===fe&&ye.layers.test(Q.layers)){let Cn=Re.side;Re.side=nn,Re.needsUpdate=!0,Uf(ye,j,Q,Ot,Re,ce),Re.side=Cn,Re.needsUpdate=!0,ne=!0}}ne===!0&&(Wt.updateMultisampleRenderTarget(ut),Wt.updateRenderTargetMipmap(ut))}p.setRenderTarget(It,Tt,zt),p.setClearColor(I,D),Ft!==void 0&&(Q.viewport=Ft),p.toneMapping=kt}function La(L,q,j){let Q=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,ut=L.length;Z<ut;Z++){let vt=L[Z],It=vt.object,Tt=vt.geometry,zt=vt.group,kt=vt.material;kt.allowOverride===!0&&Q!==null&&(kt=Q),It.layers.test(j.layers)&&Uf(It,q,j,Tt,kt,zt)}}function Uf(L,q,j,Q,Z,ut){L.onBeforeRender(p,q,j,Q,Z,ut),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(p,q,j,Q,L,ut),Z.transparent===!0&&Z.side===fe&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,p.renderBufferDirect(j,q,Q,Z,L,ut),Z.side=kn,Z.needsUpdate=!0,p.renderBufferDirect(j,q,Q,Z,L,ut),Z.side=fe):p.renderBufferDirect(j,q,Q,Z,L,ut),L.onAfterRender(p,q,j,Q,Z,ut)}function Ua(L,q,j){q.isScene!==!0&&(q=dt);let Q=St.get(L),Z=x.state.lights,ut=x.state.shadowsArray,vt=Z.state.version,It=it.getParameters(L,Z.state,ut,q,j),Tt=it.getProgramCacheKey(It),zt=Q.programs;Q.environment=L.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(L.isMeshStandardMaterial?Me:ge).get(L.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,zt===void 0&&(L.addEventListener("dispose",rt),zt=new Map,Q.programs=zt);let kt=zt.get(Tt);if(kt!==void 0){if(Q.currentProgram===kt&&Q.lightsStateVersion===vt)return Ff(L,It),kt}else It.uniforms=it.getUniforms(L),L.onBeforeCompile(It,p),kt=it.acquireProgram(It,Tt),zt.set(Tt,kt),Q.uniforms=It.uniforms;let Ft=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ft.clippingPlanes=ct.uniform),Ff(L,It),Q.needsLights=D0(L),Q.lightsStateVersion=vt,Q.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.lightProbe.value=Z.state.probe,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.directionalShadowMap.value=Z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotShadowMap.value=Z.state.spotShadowMap,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMap.value=Z.state.pointShadowMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=kt,Q.uniformsList=null,kt}function Nf(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=zr.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Ff(L,q){let j=St.get(L);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.batchingColor=q.batchingColor,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.instancingMorph=q.instancingMorph,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function I0(L,q,j,Q,Z){q.isScene!==!0&&(q=dt),Wt.resetTextureUnits();let ut=q.fog,vt=Q.isMeshStandardMaterial?q.environment:null,It=E===null?p.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Es,Tt=(Q.isMeshStandardMaterial?Me:ge).get(Q.envMap||vt),zt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,kt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ft=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,xe=!!j.morphAttributes.color,De=Oi;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(De=p.toneMapping);let we=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=we!==void 0?we.length:0,Ot=St.get(Q),Re=x.state.lights;if(nt===!0&&(H===!0||L!==S)){let mn=L===S&&Q.id===b;ct.setState(Q,L,mn)}let ce=!1;Q.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Re.state.version||Ot.outputColorSpace!==It||Z.isBatchedMesh&&Ot.batching===!1||!Z.isBatchedMesh&&Ot.batching===!0||Z.isBatchedMesh&&Ot.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ot.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ot.instancing===!1||!Z.isInstancedMesh&&Ot.instancing===!0||Z.isSkinnedMesh&&Ot.skinning===!1||!Z.isSkinnedMesh&&Ot.skinning===!0||Z.isInstancedMesh&&Ot.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ot.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ot.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ot.instancingMorph===!1&&Z.morphTexture!==null||Ot.envMap!==Tt||Q.fog===!0&&Ot.fog!==ut||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==kt||Ot.morphTargets!==Ft||Ot.morphNormals!==ne||Ot.morphColors!==xe||Ot.toneMapping!==De||Ot.morphTargetsCount!==ye)&&(ce=!0):(ce=!0,Ot.__version=Q.version);let Cn=Ot.currentProgram;ce===!0&&(Cn=Ua(Q,q,Z));let rr=!1,Rn=!1,yo=!1,Ie=Cn.getUniforms(),Bn=Ot.uniforms;if(mt.useProgram(Cn.program)&&(rr=!0,Rn=!0,yo=!0),Q.id!==b&&(b=Q.id,Rn=!0),rr||S!==L){mt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ie.setValue(k,"projectionMatrix",L.projectionMatrix),Ie.setValue(k,"viewMatrix",L.matrixWorldInverse);let _n=Ie.map.cameraPosition;_n!==void 0&&_n.setValue(k,st.setFromMatrixPosition(L.matrixWorld)),Lt.logarithmicDepthBuffer&&Ie.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ie.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Rn=!0,yo=!0)}if(Z.isSkinnedMesh){Ie.setOptional(k,Z,"bindMatrix"),Ie.setOptional(k,Z,"bindMatrixInverse");let mn=Z.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ie.setValue(k,"boneTexture",mn.boneTexture,Wt))}Z.isBatchedMesh&&(Ie.setOptional(k,Z,"batchingTexture"),Ie.setValue(k,"batchingTexture",Z._matricesTexture,Wt),Ie.setOptional(k,Z,"batchingIdTexture"),Ie.setValue(k,"batchingIdTexture",Z._indirectTexture,Wt),Ie.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ie.setValue(k,"batchingColorTexture",Z._colorsTexture,Wt));let On=j.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&at.update(Z,j,Cn),(Rn||Ot.receiveShadow!==Z.receiveShadow)&&(Ot.receiveShadow=Z.receiveShadow,Ie.setValue(k,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Bn.envMap.value=Tt,Bn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(Bn.envMapIntensity.value=q.environmentIntensity),Rn&&(Ie.setValue(k,"toneMappingExposure",p.toneMappingExposure),Ot.needsLights&&P0(Bn,yo),ut&&Q.fog===!0&&ot.refreshFogUniforms(Bn,ut),ot.refreshMaterialUniforms(Bn,Q,z,V,x.state.transmissionRenderTarget[L.id]),zr.upload(k,Nf(Ot),Bn,Wt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(zr.upload(k,Nf(Ot),Bn,Wt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ie.setValue(k,"center",Z.center),Ie.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Ie.setValue(k,"normalMatrix",Z.normalMatrix),Ie.setValue(k,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let mn=Q.uniformsGroups;for(let _n=0,_u=mn.length;_n<_u;_n++){let vs=mn[_n];Jt.update(vs,Cn),Jt.bind(vs,Cn)}}return Cn}function P0(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function D0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,q,j){let Q=St.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),St.get(L.texture).__webglTexture=q,St.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let j=St.get(L);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0};let L0=k.createFramebuffer();this.setRenderTarget=function(L,q=0,j=0){E=L,_=q,w=j;let Q=!0,Z=null,ut=!1,vt=!1;if(L){let Tt=St.get(L);if(Tt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(k.FRAMEBUFFER,null),Q=!1;else if(Tt.__webglFramebuffer===void 0)Wt.setupRenderTarget(L);else if(Tt.__hasExternalTextures)Wt.rebindTextures(L,St.get(L.texture).__webglTexture,St.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ft=L.depthTexture;if(Tt.__boundDepthTexture!==Ft){if(Ft!==null&&St.has(Ft)&&(L.width!==Ft.image.width||L.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(L)}}let zt=L.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(vt=!0);let kt=St.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(kt[q])?Z=kt[q][j]:Z=kt[q],ut=!0):L.samples>0&&Wt.useMultisampledRTT(L)===!1?Z=St.get(L).__webglMultisampledFramebuffer:Array.isArray(kt)?Z=kt[j]:Z=kt,C.copy(L.viewport),A.copy(L.scissor),R=L.scissorTest}else C.copy(F).multiplyScalar(z).floor(),A.copy(G).multiplyScalar(z).floor(),R=Y;if(j!==0&&(Z=L0),mt.bindFramebuffer(k.FRAMEBUFFER,Z)&&Q&&mt.drawBuffers(L,Z),mt.viewport(C),mt.scissor(A),mt.setScissorTest(R),ut){let Tt=St.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+q,Tt.__webglTexture,j)}else if(vt){let Tt=q;for(let zt=0;zt<L.textures.length;zt++){let kt=St.get(L.textures[zt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+zt,kt.__webglTexture,j,Tt)}}else if(L!==null&&j!==0){let Tt=St.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(L,q,j,Q,Z,ut,vt,It=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt){mt.bindFramebuffer(k.FRAMEBUFFER,Tt);try{let zt=L.textures[It],kt=zt.format,Ft=zt.type;if(!Lt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-Q&&j>=0&&j<=L.height-Z&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+It),k.readPixels(q,j,Q,Z,Rt.convert(kt),Rt.convert(Ft),ut))}finally{let zt=E!==null?St.get(E).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(L,q,j,Q,Z,ut,vt,It=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt)if(q>=0&&q<=L.width-Q&&j>=0&&j<=L.height-Z){mt.bindFramebuffer(k.FRAMEBUFFER,Tt);let zt=L.textures[It],kt=zt.format,Ft=zt.type;if(!Lt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+It),k.readPixels(q,j,Q,Z,Rt.convert(kt),Rt.convert(Ft),0);let xe=E!==null?St.get(E).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,xe);let De=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await tp(k,De,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.deleteBuffer(ne),k.deleteSync(De),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,j=0){let Q=Math.pow(2,-j),Z=Math.floor(L.image.width*Q),ut=Math.floor(L.image.height*Q),vt=q!==null?q.x:0,It=q!==null?q.y:0;Wt.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,vt,It,Z,ut),mt.unbindTexture()};let U0=k.createFramebuffer(),N0=k.createFramebuffer();this.copyTextureToTexture=function(L,q,j=null,Q=null,Z=0,ut=null){ut===null&&(Z!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=Z,Z=0):ut=0);let vt,It,Tt,zt,kt,Ft,ne,xe,De,we=L.isCompressedTexture?L.mipmaps[ut]:L.image;if(j!==null)vt=j.max.x-j.min.x,It=j.max.y-j.min.y,Tt=j.isBox3?j.max.z-j.min.z:1,zt=j.min.x,kt=j.min.y,Ft=j.isBox3?j.min.z:0;else{let On=Math.pow(2,-Z);vt=Math.floor(we.width*On),It=Math.floor(we.height*On),L.isDataArrayTexture?Tt=we.depth:L.isData3DTexture?Tt=Math.floor(we.depth*On):Tt=1,zt=0,kt=0,Ft=0}Q!==null?(ne=Q.x,xe=Q.y,De=Q.z):(ne=0,xe=0,De=0);let ye=Rt.convert(q.format),Ot=Rt.convert(q.type),Re;q.isData3DTexture?(Wt.setTexture3D(q,0),Re=k.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Wt.setTexture2DArray(q,0),Re=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(q,0),Re=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,q.unpackAlignment);let ce=k.getParameter(k.UNPACK_ROW_LENGTH),Cn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),rr=k.getParameter(k.UNPACK_SKIP_PIXELS),Rn=k.getParameter(k.UNPACK_SKIP_ROWS),yo=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,we.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,zt),k.pixelStorei(k.UNPACK_SKIP_ROWS,kt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ft);let Ie=L.isDataArrayTexture||L.isData3DTexture,Bn=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let On=St.get(L),mn=St.get(q),_n=St.get(On.__renderTarget),_u=St.get(mn.__renderTarget);mt.bindFramebuffer(k.READ_FRAMEBUFFER,_n.__webglFramebuffer),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,_u.__webglFramebuffer);for(let vs=0;vs<Tt;vs++)Ie&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.get(L).__webglTexture,Z,Ft+vs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,St.get(q).__webglTexture,ut,De+vs)),k.blitFramebuffer(zt,kt,vt,It,ne,xe,vt,It,k.DEPTH_BUFFER_BIT,k.NEAREST);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||St.has(L)){let On=St.get(L),mn=St.get(q);mt.bindFramebuffer(k.READ_FRAMEBUFFER,U0),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N0);for(let _n=0;_n<Tt;_n++)Ie?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,On.__webglTexture,Z,Ft+_n):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,On.__webglTexture,Z),Bn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mn.__webglTexture,ut,De+_n):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mn.__webglTexture,ut),Z!==0?k.blitFramebuffer(zt,kt,vt,It,ne,xe,vt,It,k.COLOR_BUFFER_BIT,k.NEAREST):Bn?k.copyTexSubImage3D(Re,ut,ne,xe,De+_n,zt,kt,vt,It):k.copyTexSubImage2D(Re,ut,ne,xe,zt,kt,vt,It);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Bn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Re,ut,ne,xe,De,vt,It,Tt,ye,Ot,we.data):q.isCompressedArrayTexture?k.compressedTexSubImage3D(Re,ut,ne,xe,De,vt,It,Tt,ye,we.data):k.texSubImage3D(Re,ut,ne,xe,De,vt,It,Tt,ye,Ot,we):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ut,ne,xe,vt,It,ye,Ot,we.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ut,ne,xe,we.width,we.height,ye,we.data):k.texSubImage2D(k.TEXTURE_2D,ut,ne,xe,vt,It,ye,Ot,we);k.pixelStorei(k.UNPACK_ROW_LENGTH,ce),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Cn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,rr),k.pixelStorei(k.UNPACK_SKIP_ROWS,Rn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,yo),ut===0&&q.generateMipmaps&&k.generateMipmap(Re),mt.unbindTexture()},this.initRenderTarget=function(L){St.get(L).__webglFramebuffer===void 0&&Wt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Wt.setTextureCube(L,0):L.isData3DTexture?Wt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Wt.setTexture2DArray(L,0):Wt.setTexture2D(L,0),mt.unbindTexture()},this.resetState=function(){_=0,w=0,E=null,mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var as=["\u5C71\u624B\u7DDA","\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3"],oi=["\u6E0B\u8C37\u5317","\u6E0B\u8C37\u5357"],cs=[-5.275,5.275],Vr=[-8.5,-2.05,2.05,8.5],Ue=1.35,Gs=(i,t)=>i<=-t?0:i>=t?i:(i+t)**2/(4*t),Xn=i=>69-.052*i+.468*Gs(i-37,59)-.091*Gs(i-160,34)+.426*Gs(i-232,37),kh=i=>5.55+.009*(Gs(i+325,22)-Gs(i+137,22))-.011*(Gs(i-194,24)-Gs(i-278,18)),Pp=-500,ri=[0];for(let i=Pp;i<460;i++)ri.push(ri.at(-1)+Math.hypot(1,Xn(i+1)-Xn(i)));var ls=[ri[101],ri[842]],zl=ri[26],Gr=ri[912];function Te(i,t=0){let e=0,n=ri.length-1;for(;n-e>1;){let a=e+n>>1;ri[a]<i?e=a:n=a}let s=Pp+e+(i-ri[e])/(ri[n]-ri[e]),r=Math.atan((Xn(s+1)-Xn(s-1))*.5),o=-Math.atan((kh(s+1)-kh(s-1))*.5*Math.cos(r));return{x:Xn(s)+t*Math.cos(r),z:s-t*Math.sin(r),y:kh(s),a:r,pitch:o}}function na(i,t){let{x:e,y:n,z:s,a:r}=Te(ls[i],cs[t]);return[oi[i]+"\u30FB"+as[t],e,s,(i?0:Math.PI)-r,"\u30DB\u30FC\u30E0",n+Ue]}function Dp(i,t){for(let[e,n]of ls.entries()){let s=Te(n),r=i-s.x,o=t-s.z,a=r*Math.cos(s.a)-o*Math.sin(s.a),c=r*Math.sin(s.a)+o*Math.cos(s.a);if(Math.abs(a)<17&&Math.abs(c)<43)return{station:e,u:a,along:c,y:s.y}}}function Lp(i,t){return(i-Xn(t))/Math.hypot(1,(Xn(t+1)-Xn(t-1))*.5)}function Up(i){let t=i.attributes.position,e=i.attributes.uv,n=i.index.array,s=[],r=[],o=new Float32Array(t.count);for(let h=0;h<t.count;h++)o[h]=Lp(t.getX(h),t.getZ(h));let a=!1;function c(h){return[t.getX(h),t.getY(h),t.getZ(h),e.getX(h),e.getY(h),o[h]]}function l(h){let d=t.count+s.length/5;for(let g of h)s.push(...g.slice(0,5));for(let g=2;g<h.length;g++)r.push(d,d+g-1,d+g)}for(let h=0;h<n.length;h+=3){let d=n[h],g=n[h+1],v=n[h+2];if(Math.min(t.getY(d),t.getY(g),t.getY(v))>66.55||Math.min(o[d],o[g],o[v])>12.3||Math.max(o[d],o[g],o[v])<-12.3){r.push(d,g,v);continue}a=!0;let m=[c(d),c(g),c(v)];for(let x of[T=>T[1]-66.55,T=>T[5]-12.3,T=>-T[5]-12.3]){if(!m.length)break;let T=[],y=[],p=m.at(-1),M=x(p);for(let _ of m){let w=x(_);if(w>0!=M>0){let E=_.map((b,S)=>p[S]+(b-p[S])*M/(M-w));T.push(E),y.push(E)}w>0?T.push(_):y.push(_),p=_,M=w}T.length>=3&&l(T),m=y}}if(!a)return;let u=new Float32Array(t.count*5+s.length);u.set(t.data.array),u.set(s,t.count*5);let f=new Ui(u,5);i.setAttribute("position",new Vn(f,3,0)),i.setAttribute("uv",new Vn(f,2,3)),i.setIndex(r)}function Np(i,t,e,n,s,r,o){let f=(_,w,E,b,S,C,A,R=n)=>{let I=Te(E,_);R(I.x,I.y+w,I.z,b,S,C,A,I.a,I.pitch)},h=(_,w,E,b,S,C)=>{let A=Te(E,_);t.push(new ee(b,S,C).rotateX(A.pitch).rotateY(A.a).translate(A.x,A.y+w+o,A.z))},d=[[481,519],[694,740]],g=_=>_<62||_>753&&_<824||_>925,v=_=>d.some(([w,E])=>_>=w&&_<=E),m=[],x=[];for(let _=zl;_<Gr;_+=2){let w=Te(_),b=2.04+11*Math.abs(Te(_+1).a-Te(_-1).a);f(0,-.37,_,21.9,.83,b,5722977);for(let S of Vr){let C=1-S*(Te(_+1).a-Te(_-1).a)*.5,A=m.length/3;for(let D of[_-1,_+1])for(let N of[-1.59,1.59]){let V=Te(D,S+N);m.push(V.x,V.y+.104,V.z)}x.push(A,A+2,A+1,A+1,A+2,A+3);for(let D of[-.68,.68])f(S+D,.193,_,.087,.129,2.04*C,11578548);for(let D=-1;D<=1;D++)f(S,.125,_+D*.667,2.24,.07,.2,3748155);f(S,5.92,_,.032,.035,2.04*C,2698816);let R=Te(_-1.1,S),I=Te(_+1.1,S);e.strokeStyle=S<0?"#a9d756":"#ff9e4b",e.lineWidth=3,e.beginPath(),e.moveTo(2048+4*R.x,2048+4*R.z),e.lineTo(2048+4*I.x,2048+4*I.z),e.stroke()}for(let S of[-1,1]){if(f(S*10.78,.26,_,.26,.65,b,9670548),f(S*10.8,1.19,_,.065,.085,b,7963795),f(S*10.8,.88,_,.062,.68,.058,7963795),f(S*10.94,-.4,_,.14,.13,b,2698816),f(S*10.31,.112,_,.32,.12,b,9012353),v(_)){f(S*11.14,-.86,_,.082,1.43,.24,4222055);for(let C=0;C<5;C++)f(S*11.21,-.38-C*.26,_,.048,.076,.076,8951443)}if(v(_)){f(S*10.89,-.88,_,.29,1.72,b,3498593),f(S*10.67,-1.7,_,.94,.14,b,2574660),f(S*11.07,-.88,_,.12,1.56,.12,5669758);for(let C of[-.27,-1.48])f(S*11.13,C,_,.108,.105,.11,7963795)}}if(g(_)){f(0,-w.y/2,_,21.48,w.y,b,6643034);for(let S of[-1,1])f(S*10.8,-w.y/2,_,.25,w.y-.15,1.97,8617083)}else if(v(_)){f(0,-1.04,_,21.45,.63,.29,4155749);for(let S of Vr)f(S,-1.02,_,.52,1.22,b,3560532)}}let T=new se;T.setAttribute("position",new Gt(m,3)),T.setIndex(x),i.add(new Nt(T,new Qt({vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
   float noise(vec2 x){return fract(52.982*fract(dot(floor(x),vec2(.06711,.005837))));}
   void main(){
    float grain=noise(p*31.)*.13+noise(p*11.)*.075;
    float fade=smoothstep(.012,.12,length(fwidth(p)));
    gl_FragColor=vec4(vec3(.205,.188,.216)+mix(grain,.09,fade),1.);
   }`})));let y=[],p=[];for(let _=zl-1;_<=Gr+2;_+=2){let w=y.length/3;for(let E of[-.79,.08])for(let b of[-10.95,10.95]){let S=Te(_,b);y.push(S.x,o+S.y+E,S.z)}if(w)for(let[E,b]of[[0,1],[1,3],[3,2],[2,0]])p.push(w+E-4,w+b-4,w+E,w+E,w+b-4,w+b)}let M=new se;M.setAttribute("position",new Gt(y,3)),M.setIndex(p),t.push(M);for(let[_,w]of[[zl,62],[753,824],[925,Gr]])for(let E=_;E<w;E+=4){let b=Math.min(4,w-E),S=Te(E+b/2).y;h(0,-S/2,E+b/2,21.5,S,b+.16)}for(let _=750;_<=826;_+=8){f(0,8.63,_,24.5,.61,8.25,9670548),f(0,8.02,_,23.98,.62,.81,7963795);for(let w of[-1,1])f(w*11.68,4,_,.63,8,.87,9670548),f(w*10.95,7.64,_,.98,.07,.33,16768416,s),f(w*11.92,3.74,_,.21,7.46,8.34,4605270)}for(let _=30;_<Gr;_+=24){for(let w of[-1,1])f(w*10.46,3.45,_,.19,6.9,.19,7963795);for(let w of[6.21,6.89])f(0,w,_,21.16,.106,.11,7963795);for(let w=-10;w<=10;w++)f(w,6.55,_,.054,.64,.08,7963795);for(let w of Vr)f(w,6.09,_,.086,.34,.086,2698816)}for(let _=37;_<Gr;_+=16){let w=Te(_);if(!(v(_)||g(_))){f(0,-1.09,_,21.4,.72,1.79,9670548);for(let E of[-1,1]){let b=E*7.8,S=w.y-1.35;f(b,-w.y+S/2,_,1.2,S,1.49,9670548),h(b,-w.y+S/2,_,1.2,S,1.49),f(b,-1.67,_,2.19,.55,1.62,9670548),f(b,-w.y+.29,_,1.55,.58,1.85,7963795),f(b*.77,-1.48,_,1.33,.075,.29,16768416,s)}}}for(let[_,w]of d)for(let E of[_-1,w+1]){f(0,-1.65,E,22,.78,1.77,9670548);for(let b of[-9,0,9]){let S=Te(E).y-1.94;f(b,-1.94-S/2,E,1.58,S,1.55,9670548),h(b,-1.94-S/2,E,1.58,S,1.55)}}for(let[_,w]of ls.entries())for(let[E,b]of cs.entries()){let A=E?10047527:5469753,R=(D,N,V,z,B)=>{let W=Te(V,b);r(i,D,W.x,W.y+N,W.z,3.12,.68,W.a+(z>0?0:Math.PI),"#fff",B)};h(b,Ue/2,w,3.46,Ue,62),f(b,Ue/2,w,3.46,Ue,62,6643820),f(b,Ue-.016,w,3.46,.035,62,11378593);for(let D of[-1,1])f(b+D*1.35,Ue+.009,w,.21,.012,62,16627254),f(b+D*1.687,Ue+.012,w,.065,.014,62,16773089),R(as[E],.82,w+31.1*D,D,A);for(let D=-30;D<=30;D+=2)f(b,Ue+.008,w+D,3.46,.009,.02,6642791);for(let D of[-21,21]){let N=E?1:-1,V=Te(w+D,N*11.01);r(i,oi[_]+"\u99C5   "+(_?"Shibuya South":"Shibuya North"),V.x,V.y-.46,V.z,7.6,1.05,V.a+N*Math.PI/2,"#fffaf0","#213749"),f(N*10.94,-.5,w+D,.12,1.25,8.3,7963795),f(N*11.04,.12,w+D,.06,.082,8.3,16768416,s);let z=w+D;for(let B=-6;B<=6;B+=3)f(b,5.31,z+B,3.8,.15,.13,7963795),f(b,5.65,z+B,3.74,.12,.06,9670548);f(b,5.49,z,3.88,.25,16,4802652);for(let B of[-1,1])f(b,3.37,z+5*B,.19,4.08,.19,7963795),f(b+B*1.46,5.32,z,.1,.06,15.72,16768416,s),R(oi[_]+(_?"  Shibuya South":"  Shibuya North"),4.49,z+B*.07,B,A)}for(let D of[-1,1]){let N=w+D*29.7;f(b,2,N,2.23,1.36,.22,7963795),h(b,2,N,2.23,1.36,.22),R("\u2193  \u5730\u4E0A\u51FA\u53E3   EXIT",2.31,N-D*.13,-D,"#283745")}let I=Te(w,b);e.fillStyle="#fff2ce",e.beginPath(),e.arc(2048+I.x*4,2048+I.z*4,9,0,Math.PI*2),e.fill()}}function Hr(){let i=0,t=0;return(e,n,s)=>{if(s===0)return i;let r=i-e,o=t+n*r,a=Math.exp(-n*s);return i=e+(r+o*s)*a,t=(t-n*o*s)*a,i}}function kl(){let i=Hr(),t=Hr(),e=Hr(),n=Hr(),s=Hr(),r=Hr(),o=0,a=0,c=1;return{camera:0,advance(l,u,f,h){let d=l.mode==="glide",g=l.mode==="air",v=l.mode==="walk",m=g||d;v&&o>0&&u>0&&(a=Math.min(1,o/7),c=0),c+=u,o=m?Math.max(0,-l.vy):0;let x=v?a*c*29*Math.exp(-c*11):0,T=Math.max(0,l.y-h),y=m&&l.vy<0?1-Vt.smoothstep(T,.08,.38+o*.16):0,p=r(y,26,u),M=e(d?1:0,12,u),_=n(m?1:0,v?25:17,u),w=t(d?1:0,d?14:23,u);this.camera=i(d?1:0,d?8.1:8.7,u);let E=d?-.075+.017*Math.sin(f*3.3):g?Math.atan(l.vy*.038):0,b=s(E*(1-.84*p),v?26:14,u);return{flight:M,jump:_,reach:p,land:x,angle:b,open:w<.002?0:w>.998?1:w}}}}function rn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new se,l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Fp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);let g=Fp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Fp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new ie(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/e;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<e;g++){let v=u.getComponent(h,g);a.setComponent(h+f,g,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var ia=class i extends Nt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ve;let n=this,s=e.color!==void 0?new Et(e.color):new Et(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new hn,f=new U,h=new U,d=new U,g=new Dt,v=new U(0,0,-1),m=new Se,x=new U,T=new U,y=new Se,p=new Dt,M=this.camera,_=new bn(r,o,{samples:l,type:os}),w=new Qt({name:c.name!==void 0?c.name:"unspecified",uniforms:Dl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=_.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=p,this.material=w,this.onBeforeRender=function(E,b,S){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),x.subVectors(h,d),x.dot(f)>0===!0&&this.forceUpdate===!1)return;x.reflect(f).negate(),x.add(h),g.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(d),T.subVectors(h,v),T.reflect(f).negate(),T.add(h),M.position.copy(x),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(f),M.lookAt(T),M.far=S.far,M.updateMatrixWorld(),M.projectionMatrix.copy(S.projectionMatrix),p.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),p.multiply(M.projectionMatrix),p.multiply(M.matrixWorldInverse),p.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let A=M.projectionMatrix;y.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],y.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],y.z=-1,y.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(y)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-a,A.elements[14]=m.w,n.visible=!1;let R=E.getRenderTarget(),I=E.xr.enabled,D=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(_),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,M),E.xr.enabled=I,E.shadowMap.autoUpdate=D,E.setRenderTarget(R);let N=S.viewport;N!==void 0&&E.state.viewport(N),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),n.material.dispose()}}};ia.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var qn=Math.PI,$e=1053473,Hs=9410206,Sn=14809087;function ai(i,t,e,n,s,r,o,a=0,c=0){let l=new Nt(new le(t,e),o);return l.position.set(n,s,r),l.rotation.set(c,a,0,"YXZ"),i.add(l),l}function Vh(i,t){return new Qt({uniforms:{time:t},side:fe,vertexShader:`
 varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float time;
 void main(){
 vec2 p=q-.5;
 float w=sin(q.x*7.+time*.53)+cos(q.y*5.+time*.95);
 vec3 c=.55+.45*cos(vec3(3.2,4.5,5.9)+w+q.y*2.);
 `+{hall:"c=mix(c,vec3(.6,.87,1.),.25);c*=.88+.12*step(.011,min(fract(q.x*6.),fract(q.y*10.)));",pod:"float d=max(abs(p.x),abs(p.y));vec2 cell=floor(p*35./max(d,.02));float r=fract(log(d+.01)*2.-time*1.85);c=vec3(.1,.66,1.)*(.1+r*r)*(.6+.4*sin(dot(cell,vec2(.2,1.3))));",data:"float r=sin(q.x*33.+time+sin(p.y*4.));float a=abs(p.y-r*.21);c*=.04+exp(-7.*a)*1.85*step(.15,fract(q.x*115.))*step(.14,fract(q.y*46.));"}[i]+"gl_FragColor=vec4(c,1.);}"})}function Bp(i,t,e,n,s,r){let{box:o,light:a,round:c,ball:l,finish:u}=e,f={value:0},h=(y,p,M,_,w=$e,E=5.8)=>{o(y,E/2,p,M,E,_,w),s(y,p,M,_,E)},d=(y,p,M,_,w)=>n(t,y,p,M,_,w,.58,"#0d121f","#edfaff"),g=(y,p,M,_,w=0)=>ai(t,p,5.8,M,2.88,_,new Qt({uniforms:{city:{value:y}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D city;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}),w),v=new ia(new le(36,32),{textureWidth:512,textureHeight:320,multisample:0,clipBias:.001});v.getRenderTarget().texture.type=Un,v.rotation.x=-qn/2,v.position.y=.004;let m=v.material;m.transparent=!0,m.depthWrite=!1,m.uniforms.strength={value:i===45?.47:i===46?.19:.135},m.fragmentShader=`
 uniform sampler2D tDiffuse;
 uniform float strength;
 varying vec4 vUv;
 void main(){
  vec2 uv=vUv.xy/vUv.w;
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  vec2 offset=vec2(.001,.004)*(noise-.5)*(1.3-strength*2.);
  vec3 col=texture2D(tDiffuse,uv+offset).rgb;
  col+=texture2D(tDiffuse,uv-offset).rgb;
  gl_FragColor=vec4(col*.5,strength*(.82+.18*noise));
  #include <colorspace_fragment>
 }`,t.add(v);let x=14803678;o(0,5.94,0,36,.3,32,i===14?x:724504),o(0,2.9,15.84,36,5.8,.25,i===14?x:$e);for(let y=-12;y<12;y++)for(let p=-11;p<11;p++){let M=i===14&&p>=-2?14473680:i===46?2239040:1119783;o(y*1.5+.75,-.06,p*1.5+.75,1.488,.12,1.488,new Et(M).multiplyScalar(.87+.13*Math.sin(y*81+p*17)**2))}if(i!==46){h(0,-15.57,36,.4);for(let y of[-1,1])h(y*17.85,0,.24,32,i===14?x:$e)}if(i===14){for(let p of[-1,1]){h(p*11,-3,13,.46,x),h(p*4.56,-9.3,.2,12.5),a(p*4.34,2.69,-3.27,.056,5.38,.06,Sn),h(p*2.04,.95,.59,2.26,Hs,1),a(p*2.04,1.02,1,.57,.038,2.18,6352351);for(let M=0;M<5;M++)c(p*(5+M*2.5),2.9,11,.5,5.8,.5,x),s(p*(5+M*2.5),11,.5,.5,5.8)}for(let p=0;p<31;p++)o(0,5.69,-2.5+p*.58,35.6,.14,.063,10526622);for(let p of[-1,1]){for(let M=0;M<6;M++)o(p*(4.47+M*.09),2.06,-2.68+M*.09,.065,4.12,.11,2698553),o(0,4.12+M*.09,-2.68+M*.09,9+M*.18,.065,.11,2698553);o(p*2.04,1.09,1.63,.48,.14,.62,$e,0,0,.23),a(p*2.04,1.17,1.63,.31,.02,.32,9688045,0,0,.23),o(p*2.04,.5,2.1,.54,.95,.08,$e),n(t,"\u2191",p*2.04,.58,2.149,.35,.36,"#091822","#75ffde");for(let M=0;M<10;M++){let _=-3.8-M*1.16;o(p*4.43,2.44,_,.046,4.88,1.13,1712693),a(p*4.388,4.43,_,.023,.047,1.1,9296383)}}for(let p=0;p<80;p++)o(5.68+p*.124,.57,.865,.062,1.12,.085,10787207);o(10.6,1.175,.02,10.25,.084,1.95,4605527),a(10.6,1.12,1,10,.034,.018,16772552),o(0,5,-2.98,9,1.63,.51,$e),d("SHIBUYA SKY     \u2191     SKY GATE",0,4.84,-2.69,7.5),d("TICKETS   /   \u30C1\u30B1\u30C3\u30C8\u30AB\u30A6\u30F3\u30BF\u30FC",10.6,3.33,-2.74,7.33),h(10.6,.02,10,1.64,x,1.18),a(10.6,1.19,.86,10,.06,.04,Sn);for(let p=0;p<4;p++){let M=7+p*2.38;o(M,1.51,0,.97,.54,.11,$e),a(M,1.5,.062,.91,.44,.019,4424877),o(M,1.28,0,.12,.22,.18,Hs);for(let _=0;_<4;_++)a(M-.13,1.59-_*.055,.079,.48-_*.05,.022,.01,Sn);o(M+.72,1.29,.65,.38,.19,.34,$e,0,0,.29),n(t,"0"+(p+1),M,2.46,-2.73,1,.48);for(let _=0;_<4;_++)c(M,.54,3+_*1.68,.055,1.08,.055,Hs),c(M,.035,3+_*1.68,.43,.07,.43,Hs),_<3&&o(M,.9,3.84+_*1.68,.03,.12,1.67,2372437);s(M,5.52,.17,5.23,1.1)}let y=document.getElementById("sq-photo-14");if(y){let p=new Hn().load("data:image/webp;base64,"+y.textContent);p.colorSpace=pe,ai(t,11.7,4.55,-10.86,2.35,-2.73,new $t({map:p})),d("Photo: Wikipedia user -Wpcpey  /  2019",-11,.44,-2.7,6.5)}for(let p=-15;p<=15;p+=3)for(let M=0;M<=15;M+=3)a(p,5.77,M,.19,.04,.19,16777211);o(0,5.53,-9.32,9,.56,12.4,$e),ai(t,7.85,11.85,0,5.16,-9.3,Vh("hall",f),0,qn/2);for(let p of[-3,0,3])o(p,1.98,-15.28,2.71,3.96,.16,2369593),a(p,2,-15.18,.028,4,.02,Sn),a(p,4,-15.18,2.7,.035,.03,Sn);d("TRANSITION POD    \u2191    45F",0,4.48,-15.18,5);for(let p of[-1,1])a(p*3.73,.015,-9,.038,.02,12,Sn)}if(i===45){let y=function(p,M,_,w,E){let b=Math.hypot(p-_,M-w),S=Math.atan2(w-M,_-p);o((p+_)/2,(M+w)/2,E,b,.087,.079,3420730,0,S);for(let C of[-1,1])a((p+_)/2,(M+w)/2,E+C*.044,b,.03,.016,16774631,0,S)};for(let p of[-1,1]){h(p*10.65,0,14.1,31.5,1053210);for(let M=0;M<18;M++)o(p*3.57,2.9,14.8-M*1.72,.03,5.74,1.706,M%2?1448483:1251110);for(let[M,_,w,E]of[[2.36,.19,1.07,4014931],[2.95,.18,.085,$e],[2.86,.196,.035,Sn]])(E===Sn?a:o)(p*1.94,M,-10.16,_,w,9.68,E,0,0,.376);for(let M=0;M<23;M++)a(p*1.69,.159+M*.15,-6-M*.38,.035,.013,.355,16766883)}for(let p=0;p<9;p++){let M=13-p*3.17,_=.83*Math.sin(p*1.32),w=.37*Math.cos(p*1.32),E=-3.53+Math.max(_,0),b=3.53+Math.min(_,0);y(-3.5,.02,E,5.22+w,M),y(E,5.22+w,b,5.22-w,M),y(b,5.22-w,3.5,.02,M),p<6&&a(0,.014,M,7,.012,.022,Sn)}for(let p=0;p<23;p++)o(0,.073+p*.074,-6-p*.38,3.7,.145+p*.15,.39,4540759),a(0,.147+p*.15,-5.82-p*.38,3.7,.019,.032,8895966);for(let p=0;p<23;p++)for(let M=0;M<36;M++)o(M*.089-1.56,.149+p*.149,-6-p*.38,.023,.012,.366,2896192);for(let p of[-1,1])a(p*2.7,3.75,-15.13,.054,3.9,.04,Sn);a(0,4.55,-15.21,6.51,2.24,.08,11198463),d("46F   \u2191   SKY GALLERY",0,4.52,-15.14,4)}if(i===46){g(r[0],36,0,-15.9);for(let E of[-1,1]){g(r[E<0?1:2],32,E*17.86,0,-E*qn/2);for(let b=-7;b<=7;b++)o(E*17.69,2.89,b*2,.15,5.78,.115,1054246);o(E*17.7,.17,0,.3,.34,32,$e)}for(let E=-9;E<=9;E++)o(E*2,2.89,-15.75,.105,5.78,.15,$e);o(0,.18,-15.75,36,.36,.22,$e),h(-4.4,0,11.8,12,1185318),h(8.76,-.9,4.6,10.2,1185318);for(let E=-8;E<=8;E++){o(E*2.04,5.53,0,.074,.16,31.5,2500663);for(let b=-3;b<=3;b++)c(E*2.04,5.31,b*4.22,.17,.29,.17,3158588)}for(let E of[-1,1]){for(let b=0;b<4;b++){let S=-10.2+6.7*b;o(E*16.76,.25,S,.93,.49,3.83,1908266),o(E*16.76,.53,S,1.08,.08,3.99,9400928),a(E*16.28,.13,S,.024,.027,3.71,16565924),s(E*16.76,S,1.08,4,.57)}for(let b=0;b<12;b++)o(E*17.36,5.35,b*2.57-14,.6,.57,2.55,2500151),a(E*17.32,5.05,b*2.57-14,.058,.018,2.51,11521017);for(let b=0;b<30;b++){let S=E<0?1.54:6.43;o(S,2.68,4.12-b*.34,.06,5.36,.057,4805217)}a(E<0?1.59:6.22,.18,-.91,.053,.036,10.26,9360366)}for(let E of[-6.05,6.05])o(-4.4,.56,E,11.78,1.12,.12,2303026),a(-4.4,.16,E*1.012,11.68,.024,.016,7983103);let y=document.createElement("canvas");y.width=1536,y.height=288;let p=y.getContext("2d"),M=new Ke(y);M.colorSpace=pe;let _=-1;t.onBeforeRender=()=>{let E=Math.floor(f.value*14);if(E===_)return;_=E,p.fillStyle="#121521",p.fillRect(0,0,1536,288),p.font="200 232px system-ui",p.textBaseline="middle";let b=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Tokyo",hour12:!1}),S=p.measureText(b+"   ").width;for(let C=-(E*4%S);C<1536;C+=S)p.fillStyle="#fed8aa",p.fillText(b,C,136),p.strokeStyle="#75ddfd",p.strokeText(b,C+9,144);M.needsUpdate=!0},ai(t,11.6,2.22,-4.42,2.37,6.03,new $t({map:M})),ai(t,11.6,3.6,-4.42,2.4,-6.03,Vh("data",f),qn),d("TIME RIVER",-4,4.07,6.06,4.15),d("DATA SCAPE",-4,4.63,-6.05,4.15),d("SKY STAGE  \u2191  \u5C4B\u4E0A",4,4.5,4.3,4.89);for(let E=0;E<22;E++)for(let b=0;b<16;b++){let S=E*1.54-16,C=b*1.86-14.4,A=4.44+.57*Math.cos(b*.53+E*.78);c(S,(A+5.8)/2,C,.018,5.8-A,.018,$e),a(S,A,C,.104,.12,.104,[9560063,9662975,16757225,6261247][(E+b)%4])}for(let E of[-7,7]){s(E,-14,3.35,.24,4),o(E,2.4,-14,.08,4.8,.08,$e);for(let b=-1;b<=1;b++)for(let S=-1;S<=1;S++){let C=E+1.12*b,A=2.4+.74*S+.155*Math.sin(b*3.9+S*.6);S===0&&o(C,2.4,-14.06,.034,2.42,.039,Hs),o(C,A,-14,1.12,.71,.09,$e);let R=new $t({map:r[0]});R.color.setHSL(.55+.06*S,.32,.75+.1*b);let D=ai(t,1.03,.62,C,A,-13.94,R).geometry.attributes.uv;for(let N=0;N<D.count;N++)D.setXY(N,(D.getX(N)+1+b)/3,(D.getY(N)+1+S)/3)}d("PARALLEL WINDOWS",E,3.98,-13.95,4.6)}for(let E=0;E<7;E++)for(let b=0;b<6;b++)o(6.39,.56+b*.56,-4.6+E*1.23,.17,.54,1.19,4805217),a(6.27,.58+b*.56,-4.19+E*1.23,.05,.065,.055,10019311);d("LOCKERS",8.75,3.49,4.27,3),n(t,"SHIBUYA SKY   /   SOUVENIR SHOP",-10.33,3.63,-.25,8,.65,"#141c28","#ffffff",-qn/2),s(-10.68,0,.9,10.8,3);for(let E=-2;E<=2;E++){o(-10.56,1.6,E*2.12,.46,3.15,2,9791556);for(let b=0;b<4;b++){let S=.33+.69*b;o(-10.82,S,E*2.12,.61,.08,2,14460012),a(-11.13,S,E*2.12,.03,.038,2,16768430);for(let C=-2;C<=2;C++)o(-10.92,S+.26,E*2.12+C*.35,.28,.41,.29,[3163245,14799551,10007778][(E+b+C+6)%3])}}h(10.9,11.86,8,1.35,8803889,1.18),a(10.9,1.19,11.18,8.1,.05,.1,16763e3),n(t,"Paradise Lounge",10.8,3.14,15.64,6,.8,"#2e1f27","#ffd295",qn);for(let E=8;E<=14;E+=1.5)c(E,.51,10.21,.12,1,.12,Hs),c(E,1,10.21,.62,.13,.62,9987906),s(E,10.21,.6,.6,1);let w=document.getElementById("sq-photo-46");if(w){let E=new Hn().load("data:image/webp;base64,"+w.textContent);E.colorSpace=pe,ai(t,10.8,4.24,-7,2.52,15.65,new $t({map:E}),qn)}}u();let T=new oe;return T.visible=!1,i===14&&(ai(T,18,8,0,0,-2.44,Vh("pod",f)),T.position.y=20,t.add(T)),{time:f,pod:T}}var Gh=[[-11.507,-13.972],[-6.813,-18.765],[-3.37,-18.755],[-1.343,-16.695],[5.086,-16.618],[12.64,-24.194],[16.399,-20.735],[13.041,-17.541],[13.305,12.005],[12.399,12.761],[-9.025,12.728],[-14.883,6.961],[-14.92,3.294],[-11.471,-.194]],Hh=Gh.map(([i,t],e)=>{let[n,s]=Gh[(e+1)%Gh.length],r=Math.hypot(n-i,s-t);return{x:i,z:t,length:r,u:(n-i)/r,v:(s-t)/r}}),Wh=Math.atan2(.383,.924),Wr=Math.cos(Wh),Xr=Math.sin(Wh);function Op(i,t,e){if(i.mode!=="walk"||i.y<228||i.y>231)return;let n=(t-160.1)*Wr-(e-128.3)*Xr,s=(t-160.1)*Xr+(e-128.3)*Wr,r=(i.x-160.1)*Wr-(i.z-128.3)*Xr,o=(i.x-160.1)*Xr+(i.z-128.3)*Wr;for(let a of Hh){let{x:c,z:l,u,v:f,length:h}=a;if((s-l)*u-(n-c)*f<0)continue;let d=Vt.clamp((r-c)*u+(o-l)*f,0,h),g=r-c-d*u,v=o-l-d*f,m=Math.hypot(g,v);if(m>=.48)continue;let x=m>0&&v*u>=g*f?g/m:-f,T=m>0&&v*u>=g*f?v/m:u;r=c+d*u+.48*x,o=l+d*f+.48*T}i.x=160.1+Wr*r+Xr*o,i.z=128.3-Xr*r+Wr*o}function zp(i,t,e,n){let s=new oe,r=[];s.position.set(160.1,280.987,128.3),s.rotation.y=Wh,s.updateMatrixWorld(),i.add(s);let{box:o,light:a,finish:c}=e(s),l=10516822,u=16769722,f=new $t({color:10213631,transparent:!0,opacity:.115,side:fe,depthWrite:!1});for(let[T,{x:y,z:p,length:M,u:_,v:w}]of Hh.entries()){let E=-Math.atan2(w,_),b=T===0?1.22:2.12,S=Math.ceil(M/1.74),C=y+M*_/2,A=p+M*w/2;ai(s,M,b,C,b/2,A,f,E),o(C,.074,A,M,.148,.105,5265253,E),o(C,b,A,M,.024,.036,11781323,E),a(C-w*.08,.09,A+_*.08,M,.019,.026,u,E);for(let R=0;R<S;R++){let I=R*M/S;o(y+I*_,b/2,p+I*w,.019,b,.043,8824752,E),o(y+I*_,.11,p+I*w,.09,.22,.15,Hs,E)}}for(let T=0;T<3;T++){let y=10.89+T*.159;for(let p of[-1,1])if(o(p*y,.017,0,.15,.032,2*y,l),o(0,.017,p*y,2*y,.032,.15,l),T===2)for(let M=-5;M<=5;M++)a(p*y,.035,M*2,.045,.009,.48,u),a(M*2,.035,p*y,.48,.009,.045,u)}let h=Hh[0];for(let T=0;T<8;T++){let y=.22+T*.392,p=h.x+h.u*3.33-h.v*y,M=h.z+h.v*3.33+h.u*y,_=-Math.atan2(h.v,h.u),w=5.92-T*.28,E=.32-.039*T;o(p,E/2,M,w,E,.394,14606050,_),a(p-.194*h.v,E-.013,M+.194*h.u,w,.023,.025,Sn,_),r.push(new ee(w,E,.394).rotateY(_).translate(p,E/2,M).applyMatrix4(s.matrixWorld))}for(let T=0;T<4;T++){let y=-.2+T*2.31;for(let p=0;p<=18;p++){let M=-11.3-p*.158,_=.045+.0028*p*p;o(y,_,M,2.27,.026,.042,15327184),p===18&&o(y,_,M,2.33,.12,.16,l)}for(let p=0;p<6;p++){let M=.045+.0028*((p+.5)*3)**2,_=-11.537-p*.474,w=Math.atan(.1063*(p+.5));for(let E=-10;E<=10;E++)o(y+E*.101,M,_,.031,.025,.48/Math.cos(w),16775407,0,0,w);for(let E of[-1,1])o(y+E*1.11,M-.018,_,.087,.12,.48/Math.cos(w),l,0,0,w);r.push(new ee(2.3,.065,.48/Math.cos(w)).rotateX(w).translate(y,M-.03,_).applyMatrix4(s.matrixWorld))}}let d=document.createElement("canvas");d.width=d.height=512;let g=d.getContext("2d");g.fillStyle="#edece9",g.fillRect(0,0,512,512),g.translate(256,256),g.fillStyle=g.strokeStyle="#234469",g.lineWidth=12,g.beginPath(),g.arc(0,0,188,0,2*qn),g.stroke(),g.rotate(.393);for(let T of["N","E","S","W"])g.font="bold 46px sans-serif",g.textAlign="center",g.fillText(T,0,-204),g.beginPath(),g.moveTo(0,-175),g.lineTo(36,0),g.lineTo(-36,0),g.fill(),g.rotate(qn/2);let v=new Ke(d);v.colorSpace=pe;for(let T=0;T<3;T++){let y=4.3-T*.32,p=.097*(T+1);o(-12.36,p/2,5.16,y,p,y,l),r.push(new ee(y,p,y).translate(-12.36,p/2,5.16).applyMatrix4(s.matrixWorld))}ai(s,3.55,3.55,-12.36,.296,5.16,new $t({map:v}),0,-qn/2);let m=new oe;m.position.set(11.25,0,-19.12),m.rotation.y=-qn/4,s.add(m);let x=e(m);for(let T=0;T<19;T++)x.box(0,.016,-2.94+T*.32,4.2,.03,.31,4737369),x.light(0,.035,-2.8+T*.32,4.2,.01,.017,Sn);for(let T of[-2.1,0,2.1])ai(m,6.05,1.03,T,.55,0,f,qn/2),x.box(T,1.08,0,.099,.096,6.05,$e),x.light(T,.99,0,.068,.039,6.05,Sn);x.finish();for(let T=0;T<2;T++)for(let y=0;y<7;y++){let p=T?12.38:-8+y*3,M=T?-10+y*3:11.98,_=new Nt(new Je(.44,.035,1,10,1,!0),new Qt({transparent:!0,depthWrite:!1,blending:Us,uniforms:{t:n,phase:{value:y*.24}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;uniform float t,phase;void main(){gl_FragColor=vec4(.43,.63,1.,(.12+.08*sin(t*.8+phase))*(1.-h));}"})),w=new U(T?-13:y*1.6-8,32,T?y*1.6-8:-13),E=new U(p,.16,M);_.position.lerpVectors(E,w,.5),_.scale.y=E.distanceTo(w),_.quaternion.setFromUnitVectors(new U(0,1,0),w.sub(E).normalize()),s.add(_),o(p,.01,M,.54,.27,.54,$e),a(p,.16,M,.34,.04,.34,Sn)}c(),t.push(rn(r))}var x_={"-2":["TACO RICO|UP Noodle|YAKITORI STAND IPPON","JUICE STAND BUBBLES","PARIYA|PAPABUBBLE|GARGANTUA","bread -12 -7;fruit -5 -7;cake 2 -7;pot 10 -5;bread -5 0;fruit 3 0;cafe -12 6;cake 11 4"],"-1":["GOURMET MARKET","KINOKUNIYA","GOURMET MARKET","fruit -12 -4;fruit -12 2;bread -6 -7;bread -6 -2;bread -6 3;fruit 1 -7;fruit 1 -2;pot 8 -7;pot 8 -2;fruit 13 4"],1:["RAN'S DONUTS|EN VEDETTE|DEMEL","\u30A8\u30AD\u30E5\u30FC\u30C8 \u30A8\u30C7\u30A3\u30B7\u30E7\u30F3","FRAN\xC7AIS|\xC9CHIR\xC9","cake -13 4;cake -9 -4;bread -3 -4;cake 3 -4;cake 9 -4;cafe 13 5;bread -6 3;cake 6 3"],2:["NIKE|CONVERSE TOKYO","Calvin Klein","EYEVAN|A\u0113sop","shoes -12 -5;shoes -12 5;cloth -4 -6;bag 4 -6;dress -4 1;scent 5 1;scent 13 -2"],3:["sacai|GIVENCHY","BALENCIAGA     /     SAINT LAURENT","Maison Francis Kurkdjian","dress -13 -4;bag -12 6;bag -6 -4;dress 2 -4;cloth 9 -4;shoes -3 3;shoes 4 3;scent 13 4"],4:["TATRAS|BRITISH MADE|New Balance","THE TOKYO","SMITH TEAMAKER","cloth -12 -7;shoes -12 4;bag -5 -4;bag 1 -4;dress 7 -4;cafe 13 -7;cafe 13 0;scent -4 3;lamp 7 5"],5:["LONGCHAMP|kate spade|COACH","\uFF0BQ GOODS","ABC-MART SPORTS|MAKE ART YOUR ZOO","bag -12 -6;bag -12 0;bag -12 6;shoes -5 -6;shoes 1 -6;shoes 6 -6;bag -5 0;shoes 1 0;shoes 7 0;shoes 13 -4;bag 13 5"],6:["SUQQU|POLA|SK-II","\uFF0BQ BEAUTY","FANCL|ReFa|LANC\xD4ME","scent -13 -7;scent -7 -7;scent -1 -7;scent 5 -7;scent 12 -7;scent -13 -1;scent -7 -1;scent -1 -1;scent 5 -1;scent 12 -1;scent -13 5;scent -7 5;scent 6 5;scent 12 5"],7:["\xC9DIFICE et I\xC9NA|PUBLIC TOKYO|PUMA","TOMORROWLAND","ete bijoux","cloth -12 -6;dress -12 2;shoes -12 8;cloth -3 -4;dress 3 -4;bag 12 3;scent 12 9"],8:["JOURNAL STANDARD|KEY TREY","KURA CHIKA by PORTER","UNITED ARROWS","dress -12 -7;cloth -12 0;bag -12 7;bag -4 -6;cloth 3 -6;dress 12 -5;cloth 12 4"],9:["garage SHIBUYA","A&F COUNTRY","TULLY\u2019S COFFEE","plant -13 -7;plant -8 -5;plant -13 0;plant -8 2;plant -12 7;tent 0 -6;shoes 6 -6;cafe 12 1;cafe 12 7;cafe 5 5"],10:["HANDS","\u30CF\u30F3\u30BA    /    HANDS","ocha room ashita ITOEN","pot -13 -6;books -7 -6;lamp -13 0;books -7 0;pot -13 6;lamp -7 6;pot 0 -4;books 6 -4;cafe 13 -6;cafe 13 1;bag 8 6"],11:["\u4E2D\u5DDD\u653F\u4E03\u5546\u5E97","TSUTAYA BOOKSTORE    /    SHARE LOUNGE","\u571F\u5C4B\u9784\u88FD\u9020\u6240|Hori\u2019s Watch","pot -13 2;lamp -13 8;books -12 -8;books -6 -8;books 0 -8;books 6 -8;cafe 12 -8;books -4 -2;books 3 -2;bag 12 -1;sofa 6 6"],12:["TEPPANYAKI 10|\u3068\u308A\u3084\u5E78 NEO|\u3057\u3083\u3076\u3057\u3083\u3076\u3064\u304B\u3060","FOODIES SCRAMBLE     12","\u4E32\u306E\u574A|\u534A\u7B11","sushi -12 -8;cafe -12 -1;cafe -12 6;sushi -4 -4;sushi 3 -4;cafe 13 -5;pot 13 1;cafe 8 6"],13:["La Coquina|PASTA HOUSE|\u3059\u3057\u677E\u6804","FOODIES SCRAMBLE     13","\u3064\u308B\u3068\u3093\u305F\u3093|\u5929\u3077\u3089 \u5929\u5BC5","cafe -12 -7;cafe -12 0;sushi -12 7;plant -7 5;cafe -3 -4;cafe 4 -4;pot 12 -8;cafe 12 1;plant 8 6"],14:["Flying Tiger Copenhagen","SHIBUYA SKY    /    TICKETS","\u304A\u307F\u3084\u3052","pot -13 -6;lamp -13 1;bag -13 7;books -7 -7;gate 5 -7;gate 12 -7;city -5 5;bag 6 5"]};function kp(i,t,e,n,s,r){let o=i.n,a=x_[o];if(!a)return!1;let{box:c,round:l,light:u,ball:f}=e,h=2367780,d=11636829,g=16769702,v=16775921,m=9012612,x=8605493,T=[1,2,6,14].includes(o)?14999250:[4,9,11,13].includes(o)?x:h,y=o<2||o===12||o===13;c(0,5.64,0,36,.16,32,o===13?9460275:o===12?3485487:o===6?14801102:o===10?7819831:15394269);for(let b of[-1,1]){let S=a[b<0?0:2].split("|"),C=27/S.length;S.forEach((A,R)=>{let I=-14+C*(R+.5),D=-b*Math.PI/2;c(b*17.35,2.37,I,.43,4.74,C-.06,T);for(let V=0;V<Math.floor(C*2);V++)c(b*17.08,1.77,I-C/2+V*.5,.11,3.54,.07,d);if(n(t,A,b*17,3.95,I,Math.min(C-.6,7.8),.92,"#262326","#fff5da",D),u(b*17,3.34,I,.16,.06,C-.2,g),o===12||o===13){let V=o===12?3416874:8399653;for(let z=-2;z<=2;z++)c(b*16.86,2.67,I+z*.82,.12,1.22,.79,V);for(let z of[-1,1]){let B=I+z*2.38;l(b*16.77,2.46,B,.51,.94,.51,g);for(let W of[-.5,.5])l(b*16.77,2.46+W,B,.46,.12,.46,h)}return}let N=Math.floor(C/2);for(let V=0;V<N;V++){let z=I-C*.5+1.25+V*1.95;for(let B=0;B<3;B++){c(b*16.77,.59+B*.85,z,.61,.06,1.85,d);for(let W=-2;W<=2;W++)c(b*16.72,.84+B*.85,z+W*.34,.29,.37+.16*Math.sin(W+V+B),.27,[i.tint,v,h,d][(W+2+V+B)%4])}}}),s(b*17.25,0,1.56,29,5)}let M=document.getElementById("sq-photo-"+o),_=M?13:10;if(c(0,2.6,-14.88,35.9,5.2,.56,T),s(0,-15,36,1.1,5),M){let b=new Hn().load("data:image/webp;base64,"+M.textContent);b.colorSpace=pe;let S=new Nt(new le(_,4.35),new $t({map:b}));S.position.set(0,2.22,-14.54),t.add(S),n(t,"Photo: Wikipedia user -Wpcpey  /  2019",4.1,.28,-14.42,4.6,.39)}n(t,a[1],0,4.93,-14.4,_,1,"#211f23","#fff6dc");for(let b of[-1,1]){c(b*_*.5,2.53,-14.16,.28,5.06,.72,d);for(let S=0;S<22;S++)c(b*(7+S*.48),2.21,-14.43,.13,4.42,.24,d);n(t,o===1?"SWEETS":o===11?"BOOKS":o===14?"SKY GATE":i.label,b*11.8,2.6,-14.23,5,1.3)}for(let b of a[3].split(";")){let[S,C,A]=b.split(" "),R=+C,I=+A;if(o===6){let D=R<0?v:h;s(R,I,3.73,2.25,1.45),c(R,.52,I,3.7,1.04,2.2,D),u(R,.12,I,3.73,.055,2.24,g),c(R,1.09,I,3.84,.12,2.29,d);for(let N=-6;N<=6;N++){let V=R+N*.25;l(V,1.34,I+.77,.126,.38,.13,[16047326,v,9781843,h][(N+6)%4]),l(V,1.57,I+.77,.081,.09,.081,d)}for(let N of[-1,1])c(R+N*1.77,1.96,I-.66,.055,1.95,.07,d),l(R+N*.94,1.65,I-.26,.73,.055,.73,d),f(R+N*.94,1.98,I-.26,.76,.76,.068,14671599)}else r(S,R,I);if(y&&["cake","fruit","bread","sushi"].includes(S)){for(let N of[-1,1]){for(let V of[-1,1])c(R+N*1.73,1.59,I+V*1.27,.035,.86,.035,d);u(R,1.98,I+N*1.27,3.53,.042,.054,v)}let D=new Nt(new ee(3.48,.83,2.54),new $t({color:12446207,transparent:!0,opacity:.095,depthWrite:!1}));D.position.set(R,1.6,I),t.add(D)}if(o===6){let D=["BAUM","KANEBO","CLARINS","EST\xC9E LAUDER","ReFa","POLA","RMK","OSAJI","NARS","LANC\xD4ME","SK-II","SHISEIDO","Dior","YSL"][a[3].split(";").indexOf(b)];n(t,D,R,2.82,I-.66,3.47,.53),u(R,3.1,I-.66,3.6,.06,.36,v)}}let w=o===13||o===7?10:-10,E=12.25;if(![-1,1,2,5,6,9,10,11,14].includes(o)){let b=w,S=E;s(b,S,6.4,2.75,3.95);for(let C=0;C<18;C++){let A=.18+C*.187;c(b+C*.34-2.9,A/2,S,.35,A,2.6,m),c(b+C*.34-3.06,A,S,.038,.027,2.6,d)}for(let C of[-1.33,0,1.33])c(b,2.26,S+C,7.02,1,.09,11183522,0,.502),c(b,2.83,S+C,7.05,.1,.14,h,0,.502)}if(o===7||o===8){for(let b of[-1,1]){c(0,.68,5+b*1.83,9,.065,.09,m),c(4.5*b,.68,5,.09,.065,3.72,m);for(let S=-4;S<=4;S+=2)l(S,.35,5+b*1.83,.055,.7,.055,m)}if(s(0,5,9,3.68,1),c(0,.025,5,9,.04,3.6,2499632),o===7)for(let b=0;b<53;b++)f(4.1*Math.sin(b*2.4)-2.8,4.38+.39*Math.cos(b*4),3+1.07*Math.sin(b*3.8),1.46,1.34,1.4,b%3?11780060:14475775)}if(o===8||o===7)for(let b of[-1,1])for(let S=0;S<4;S++)c(4.38*b,.34,3.6+S*.91,.035,.64,.88,m),c(b*(S+.5)*1.08,.34,3.2,1.06,.64,.04,m);if(o===14)for(let b=0;b<3;b++)for(let S=0;S<5;S++)l(3+2.6*b,.53,-4.6+S*1.6,.085,1.06,.085,m),l(3+2.6*b,.06,-4.6+S*1.6,.49,.08,.49,m),S<4&&c(3+2.6*b,.94,-3.8+S*1.6,.04,.13,1.6,3552069);if(o===11)for(let b=-12;b<=12;b+=4){c(b,2,-14.15,3.93,4,.5,x);for(let S=0;S<6;S++){c(b,.36+S*.58,-13.85,3.9,.055,.39,d);for(let C=0;C<28;C++)c(b-1.83+C*.135,.62+S*.58,-13.8,.12,.44+.09*Math.sin(37*C+S),.3,[v,5595763,10048840,x,h][(S+C)%5])}}for(let b=-3;b<=3;b++)for(let S=-3;S<=3;S++)u(b*4.9,5.53,S*4.6,.21,.06,.21,v);if(o===12||o===13||o===-2)for(let b of[-7,0,7]){let S=o===12?2.25:1.18;for(let C=0;C<28;C++){let A=C*Math.PI/14;c(b+S*Math.cos(A),4.77,1+S*Math.sin(A),.12,.13,S*.25,h,-A),C%4===0&&(l(b+S*Math.cos(A),5,1+S*Math.sin(A),.026,1.16,.026,d),f(b+S*Math.cos(A),4.45,1+S*Math.sin(A),.22,.37,.22,g))}}else if(o===3||o===6||o===1)for(let b of[-10,0,10]){c(b,5.28,-2,8,.39,14,v);for(let S of[-1,1])u(b+3.85*S,5,-2,.18,.18,14,v);if(o===1)for(let S=-5;S<=5;S++)c(b,4.88,S-2,8,.1,.1,v,.16*(S%2))}else if(o===4||o===11||o===9)for(let b=-34;b<=34;b++)c(b*.5,5.33,0,.32,.32,31,x);return!0}var y_=`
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
SKY GATE\u30FB\u5C55\u671B\u53D7\u4ED8|gate|city|books|\u53CC\u5CF6|476fc3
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
LEADING LINE|gate|desk|prism|\u8ECC\u9053|367699
\u5C55\u671B\u30AE\u30E3\u30E9\u30EA\u30FC SKY GALLERY|art|cafe|city|\u5EAD|835fc5
\u5915\u7A7A\u306E\u30D1\u30CE\u30E9\u30DE\u56DE\u5ECA|orbit|prism|sofa|\u5EAD|ce7c59`,Vl=y_.trim().split(`
`).map((i,t)=>{let[e,n,s,r,o,a]=i.split("|"),c=t<7?t-7:t-6;return{n:c,name:e,main:n,left:s,right:r,plan:o,tint:parseInt(a,16),label:(c<0?"B"+-c:c)+"F"}});var qe=16771007,Oe=2433591,ki=11233605,xi=14922856,qr=16775660,v_=(...i)=>new U(...i),__={cake:"P\xC2TISSERIE",fruit:"FRESH MARKET",bread:"BAKERY",shoes:"SHOES",dress:"MAISON",cloth:"STUDIO",bag:"LEATHER",pot:"CERAMICS",desk:"WORKS",sushi:"\u9BA8  \xB7  SUSHI",cafe:"CAF\xC9",books:"BOOKS",plant:"BOTANICA",lamp:"LIGHTING",sofa:"LOUNGE",art:"GALLERY",screen:"CINEMA",scent:"PARFUM",city:"TOKYO",pool:"AQUA",prism:"PRISM",rock:"STONE",orbit:"COSMOS",vinyl:"SOUND"};function Ge(i,t,e,n,s,r,o,a="#252132",c="#ffdda0",l=0){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let f=u.getContext("2d");f.fillStyle=a,f.fillRect(0,0,u.width,u.height),f.textAlign="center",f.textBaseline="middle",f.font="bold "+u.height*.57+"px system-ui",f.fillStyle=c,f.fillText(t,384,u.height*.49,714);let h=new Ke(u);h.colorSpace=pe;let d=new Nt(new le(r,o),new $t({map:h}));d.position.set(e,n,s),d.rotation.y=l,i.add(d)}function Ws(i){let t=new Map;function e(s,r,o,a,c,l,u,f,h=0,d=0,g=0){t.has(s)||t.set(s,[]);let v=new Dt().makeRotationFromEuler(new en(g,h,d)).scale(v_(c,l,u)).setPosition(r,o,a);t.get(s).push([v,new Et(f)])}function n(){for(let[s,r]of t){let o=s==="round"?new Je(.5,.5,1,24):s==="ball"?new pi(.5,12,8):new ee,a=s==="light"?new $t:new Le({roughness:.66}),c=new Dn(o,a,r.length);r.forEach(([l,u],f)=>{c.setMatrixAt(f,l),c.setColorAt(f,u)}),i.add(c)}}return{finish:n,box:e.bind(null,"box"),light:e.bind(null,"light"),round:e.bind(null,"round"),ball:e.bind(null,"ball")}}var Vp=(i,t,e)=>zp(i,t,Ws,e);function M_(i,t){let e=new oe;e.position.set(142,t,93.7),e.rotation.y=Math.PI+.394,i.add(e);let{box:n,light:s,finish:r}=Ws(e);n(0,1.9,-.82,7,3.8,2,Oe);for(let o=-3;o<=3;o++)n(o,1.55,.2,.92,3.1,.1,Math.abs(o)<2?5256761:11039048),s(o+.46,1.5,.29,.025,3,.04,qe);n(0,3.5,-.32,7.6,.16,3.28,Oe),s(0,3.43,1.32,7.5,.06,.03,qe),Ge(e,"SHIBUYA  SCRAMBLE  SQUARE",0,3.82,1.32,7.5,.73),Ge(e,"1F   \u5165\u53E3   ENTER",0,1.72,.31,2.75,.54),r()}var sa=i=>i.mode==="walk"&&(i.y<.15&&Math.hypot(i.x-142,i.z-93.7)<9||i.y>218&&Math.hypot(i.x-160.1,i.z-128.3)<32),Gl=Vl.map(i=>[i.label+"\u3000"+i.name,0,0,0,i.n===1?"\u5165\u53E3":i.n===46?"\u5C55\u671B":""]);function b_(i,t,e){let n=Vl[i],s=n.tint,r=new Cs,o=[],{box:a,light:c,round:l,ball:u,finish:f}=Ws(r),h=n.n>=17&&n.n<45,d=n.n>=45,g=n.n>=45||["orbit","screen","vinyl","prism"].includes(n.main),v=g?3419461:15390654,m=[s,14643801,qe,5868422,15971673,8546451],x=new Fi(16769477,1.65);x.position.set(-5,10,6),r.add(x,new Ls(16774636,11902120,1.84)),r.background=new Et(Oe);let T=(p,M,_,w,E)=>o.push({x:p,z:M,w:_/2,d:w/2,h:E});if([14,45,46].includes(n.n)){let p=Bp(n.n,r,{box:a,light:c,round:l,ball:u,finish:f},Ge,T,e);return{room:r,blocks:o,f:n,index:i,...p}}a(0,-.09,0,36,.16,32,Oe);for(let p=-9;p<9;p++)for(let M=-8;M<8;M++){let _=Math.abs(p+.5)<1.5;if(n.n>=-2&&n.n<=14){let b=[-2,2,3,6,7,14].includes(n.n)?15131613:13614505,S=[4,8,10,11,13].includes(n.n),A=n.n===-2&&(Math.abs(p+.5)===4.5||M===3)||n.n===6&&Math.abs(p+.5)===3.5?3946806:S&&!_?10051900:n.n===12?9666931:b,R=S?5:n.n===7||n.n===6?4:2;for(let I=0;I<R;I++)for(let D=0;D<(S?1:R);D++){let N=new Et(A).multiplyScalar(.82+.18*Math.sin(p*33+M*4+I*5+D)**2);n.n===7&&(p*7+M+2*I+D)%5===0&&N.set(5656910),n.n===6&&(p*11+M*9+2*I+D)%13===0&&N.set(9537927),a(2*p+(I+.5)*2/R,-.05,2*M+(S?1:(D+.5)*2/R),2/R-.007,.1,S?1.992:2/R-.007,N)}continue}let w=new Et(g?4801116:n.n<0?12562077:h?9535354:14600108);w.lerp(new Et(s),_?.14:h?.35:.05).multiplyScalar(.87+.12*Math.sin(p*75+M*21)**2),a(2*p+1,-.05,2*M+1,1.99,.1,1.99,w)}for(let p of[-1,1]){a(p*18,3,0,.2,6,32,v),(n.n>14||n.n<-2)&&a(p*3,.008,0,.065,.012,32,xi);for(let M=-12;M<=12;M+=6)a(p*17.7,3,M,.52,6,.62,ki),c(p*17.4,3,M,.06,5.9,.12,qe)}if(a(0,6.06,0,36,.14,32,Oe),a(0,3,16,36,6,.22,v),h||d)for(let p=-15;p<=15;p+=3)a(0,5.89,p,36,.2,2.89,d?3420491:12168353),c(0,5.69,p,32,.04,.07,qe);else for(let p=-35;p<=35;p++)a(p*.5,5.87,0,.25,.23,32,g?5457252:ki);for(let p=-15;p<=15;p+=5)c(p,5.71,0,.13,.085,31.6,qr);if(n.n>0){let p=new Nt(new le(36,7),new Qt({uniforms:{city:{value:t}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D city;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}));p.position.set(0,2.7,-16),r.add(p)}else{a(0,3,-16,36,6,.2,s);for(let p=-34;p<=34;p++)c(p*.5,3,-15.85,.08,2+2*Math.sin(p*.4)+1,.12,qe)}for(let p=-18;p<=18;p+=3)a(p,3,-15.78,.1,6,.14,Oe);a(0,.29,-15.7,36,.58,.24,Oe),c(0,.61,-15.7,36,.05,.24,qe);for(let p of[-5,0,5]){a(p,1.96,15.7,3.9,3.92,.46,Oe);for(let M of[-1,1])a(p+M*.78,1.62,15.44,1.54,3.24,.09,9666681);Ge(r,p===0?n.label+"  \uFF5C  "+n.name:"\u2195   ELEVATOR",p,3.58,15.42,3.65,.58,"#241e2a","#ffde89",Math.PI)}function y(p,M,_){let w=["stage","train","gate","screen","tent","desk","cloth","dress"].includes(p),E=w?4.6:3.6;T(M,_,E,2.85,3.6),a(M,.046,_,E+.48,.09,3.22,g?2696247:8413260),c(M,.113,_,E+.16,.05,2.99,qe),a(M,.19,_,E+.18,.14,3,v);let b=(A,R,I,D,N,V,z,B=0,W=0)=>a(M+A,R,_+I,D,N,V,z,B,W),S=(A,R,I,D,N,V,z)=>l(M+A,R,_+I,D,N,V,z),C=(A,R,I,D,N,V,z)=>u(M+A,R,_+I,D,N,V,z);if(p==="plant"||p==="rock"||p==="pool"){S(0,.48,0,2.8,.46,2.8,p==="pool"?5027784:5524553);for(let A=0;A<8;A++){let R=Math.cos(A*2.4),I=Math.sin(A*2.4);if(p==="plant"){S(R*.4,1.35,I*.4,.09,1.65,.09,ki);for(let D=0;D<4;D++)C(R*(.45+D*.18),2.87-D*.39,I*(.45+D*.18),1,.74,1,D%2?4290647:7972957)}else p==="pool"?S(R,1,I,.1,1.2+.6*R,.1,11069679):C(R*.78,1,I*.68,.97,1.4+R,1,A%2?6641766:8877687)}}else if(p==="cloth"||p==="dress"){for(let A of[-1.86,1.86])S(A,1.49,0,.06,2.48,.06,xi);b(0,2.72,0,3.8,.06,.07,xi);for(let A=0;A<7;A++){let R=(A-3)*.53,I=m[A%6];S(R,2.58,0,.045,.3,.045,Oe),b(R,1.96,0,.34,1,.65,I),b(R,2.23,0,.43,.33,1.02,I),p==="dress"&&S(R,1.23,0,.48,.78,.88,I)}}else if(p==="books"||p==="bag"||p==="shoes"||p==="pot"||p==="scent"){b(0,1.52,0,3.3,2.5,.19,ki);for(let A=0;A<4;A++){let R=.39+A*.6;b(0,R,0,3.45,.08,1.42,ki);for(let I=0;I<6;I++)for(let D of[-1,1]){let N=(I-2.5)*.54,V=m[(I+A)%6],z=D*.39;if(p==="books")for(let B=-1;B<=1;B++)b(N+B*.16,R+.26,z,.14,.38+.08*Math.sin(I+B),.42,m[(B+I+1)%6]);p==="bag"&&(b(N,R+.21,z,.45,.35,.29,V),S(N,R+.39,z,.2,.14,.14,xi)),p==="shoes"&&(C(N,R+.15,z,.46,.18,.24,V),b(N-.12,R+.23,z,.18,.2,.21,V)),p==="pot"&&(C(N,R+.27,z,.4,.39,.4,V),S(N,R+.48,z,.18,.12,.18,qr)),p==="scent"&&(b(N,R+.22,z,.23,.33,.21,V),S(N,R+.43,z,.12,.1,.12,xi))}}}else if(["fruit","cake","bread","sushi"].includes(p)){b(0,.68,0,3.3,.86,2.4,s),b(0,1.14,0,3.56,.12,2.6,qe);for(let A=-2;A<=2;A++)for(let R=-1;R<=1;R++){let I=A*.65,D=R*.78;if(S(I,1.23,D,.61,.05,.61,qr),p==="cake"&&(S(I,1.43,D,.51,.36,.51,R?16771012:8535856),C(I,1.69,D,.16,.19,.16,13052225)),p==="bread"&&C(I,1.39,D,.44,.29,.64,12941617),p==="sushi"&&(b(I,1.32,D,.37,.14,.19,qr),b(I,1.44,D,.43,.09,.24,A%2?16748363:13451831)),p==="fruit")for(let N=-1;N<=1;N++)C(I+N*.16,1.42,D+.12*N,.29,.29,.29,[15620167,16104505,8895825][R+1])}}else if(p==="cafe"||p==="desk"||p==="sofa"){for(let A of[-1,1]){let R=A*1.14;if(b(R,.64,0,.83,.64,2.28,s),b(R+A*.35,1.18,0,.22,1.07,2.31,s),p==="sofa")for(let I of[-.72,.72])b(R,1.19,I,.32,.47,.53,qe)}if(S(0,.77,0,.16,1,.16,Oe),b(0,1.26,0,1.26,.11,2.36,ki),p==="desk")b(0,1.71,0,.1,.72,1.3,Oe),b(0,1.71,0,.12,.59,1.19,7708113);else for(let A of[-.54,.54])S(0,1.46,A,.28,.3,.28,qr)}else if(p==="train"){b(0,1.21,0,4.32,1.4,1.6,11385029),b(0,1,0,4.34,.24,1.66,s);for(let A=-3;A<=3;A++)b(A*.57,1.49,0,.43,.5,1.64,Oe);for(let A of[-1.5,1.5])C(A,.51,0,.59,.54,1.43,Oe)}else if(p==="orbit"||p==="vinyl"){C(0,1.89,0,1.93,1.93,1.93,p==="vinyl"?Oe:s);for(let A=0;A<36;A++){let R=A*Math.PI/18;C(1.62*Math.cos(R),1.9+.64*Math.cos(R),1.15*Math.sin(R),.15,.15,.15,xi)}p==="vinyl"&&C(0,1.89,0,.71,.71,2.1,15231573)}else if(p==="tent"){for(let A of[-1,1])b(A*.89,1.43,0,.13,3,2.55,s,0,A*.66);b(0,.46,0,2,.37,2.2,qe)}else if(p==="city"||p==="prism"||p==="game")for(let A=-3;A<=3;A++)for(let R=-2;R<=2;R++){let I=p==="game"?.18+(A+R+5)%2*.27:.45+Math.cos(A*13+R*7)**2*2;b(A*.46,.26+I/2,R*.49,.41,I,.42,p==="city"?qe:m[(A+R+5)%6])}else if(p==="bot"){b(0,1.75,0,1.2,1.2,.93,s),b(0,2.77,0,1.66,.76,1.11,qr);for(let A of[-1,1])b(.38*A,.74,0,.42,.97,.54,Oe),C(.36*A,2.83,.55,.23,.24,.18,Oe),C(.94*A,1.79,0,.55,1.19,.47,xi)}else if(p==="lamp")for(let A=-1;A<=1;A++)S(A,1.33,0,.07,2.19,.07,Oe),S(A,2.23+A*.37,0,.94,.64,.94,qe);else if(p==="gate")b(0,.92,0,4.38,1.29,1.38,ki),b(0,1.63,0,4.54,.16,1.62,qe),Ge(r,"INFORMATION",M,1,_+.71,3.53,.62);else if(b(0,1.87,0,w?4.26:3.3,2.67,.24,Oe),p==="screen"||p==="stage")Ge(r,p==="stage"?"SQUARE   /   TALK":"ON AIR",M,1.9,_+.13,4,1.9,"#462956","#ffdcb8");else for(let A=0;A<10;A++)C(Math.cos(A*4.1),1.85+Math.sin(A*2.4)*.81,.12,.71,.74,.14,m[A%6])}if(!kp(n,r,{box:a,round:l,light:c,ball:u},Ge,T,y)){if(n.n===15||n.n===46){let p=document.getElementById("sq-photo-"+n.n);if(p){let M=new Hn().load("data:image/webp;base64,"+p.textContent);M.colorSpace=pe;let _=new Nt(new le(12,4.7),new $t({map:M}));_.rotation.y=Math.PI/2,_.position.set(-17.2,2.55,0),r.add(_)}}if(h&&n.n!==17){let p=n.n%2?1:-1,M=n.n%5-2,_=p*(8.4+M*.58),w=8+n.n%4*1.45,E=M*1.28;T(_,E,4.3,w,2),a(_,.84,E,2.65,.16,w,ki);for(let b=0;b<Math.floor(w/2);b++){let S=E-w/2+1+b*2;for(let C of[-1,1])a(_+C,.44,S,.13,.87,.13,Oe),a(_+C*1.79,.56,S,.61,.21,.79,s),a(_+C*2.04,1,S,.15,.91,.79,s),a(_+C*.52,1.44,S,.085,.72,1.23,Oe),a(_+C*.57,1.44,S,.028,.62,1.13,7706556)}for(let b of[-1,1])y(b===1?n.main:n.left,-p*(6+M*.6),b*5.3+M),y(b===1?n.right:"plant",-p*13,b*5.8-M),y(b===1?"sofa":n.main,p*12,b*10.9);a(-p*10,1.67,0,11,3.32,.25,s),T(-p*10,0,11,.25,3.32),Ge(r,n.name,-p*10,2.2,.16,6,.84)}else{let p={\u53CC\u5CF6:[[-4,0],[4,0]],\u5217:[[-5,4],[5,4],[-5,-5],[5,-5]],\u8ECC\u9053:[[0,-3],[-6,3],[6,3]],\u5EAD:[[0,-3]],\u5E02\u5834:[[-4,4],[4,4],[-4,-4],[4,-4]]};for(let[M,_]of p[n.plan])y(n.main,M,_);for(let M of[-1,1]){let _=12*M,w=M<0?n.left:n.right;for(let E of[-7,6]){let b=E===6?w:h?"desk":d?M<0?"sofa":"plant":M<0?n.left:n.right;y(b,_,E);let S=__[b];if(h||d){d||(a(_,1.39,E-1.8,7,2.78,.13,s),T(_,E-1.8,7,.13,2.78),Ge(r,S||n.name,_,2,E-1.72,3,.57));continue}if(n.plan==="\u5E02\u5834"||n.n===12){for(let C=-8;C<=8;C++)a(_+.5*C,3.75,E+2.65,.499,.22,1.68,C%2?qe:s);for(let C=-8;C<=8;C++)a(_+.5*C,3.54,E+3.46,.499,.4,.07,C%2?qe:s)}a(_,4.51,E+2,9,.99,.42,s),Ge(r,S||n.name,_,4.51,E+2.23,6,.83,"#"+s.toString(16).padStart(6,"0"),"#ffffff");for(let C of[-4.33,4.33])a(_+C,2.25,E+2,.31,4.54,.45,ki),T(_+C,E+2,.35,.45,4.5);c(_,3.96,E+2,8.5,.07,.41,qe)}if(y(d?"sofa":n.n>15?"plant":n.n<2?"cafe":w,M*8,-11.6),(n.n===11||h||n.n===9)&&y("books",M*13.4,-11.6),(n.n===13||n.n===12||n.n===1)&&y("plant",M*7,11),d)for(let E=0;E<12;E++){let b=3.6+.75*Math.cos(E*.64);l(M*(6+.38*E),b,1,.027,2,.027,xi),u(M*(6+.38*E),b-1,1,.26,.26,.26,qe)}}}}Ge(r,n.label+"     /     "+n.name,0,4.39,-6.9,8.6,1.08);for(let p of[-3.9,3.9])a(p,5.3,-6.95,.03,1.1,.03,xi);for(let p=-3;p<=3;p++){let M=4.08+.43*Math.sin(p*3.7+i);l(p*.88+6,M,2,.36,.25,.36,xi),u(p*.88+6,M-.2,2,.32,.34,.32,qe),l(p*.88+6,(6+M)/2,2,.024,6-M,.024,Oe)}return f(),{room:r,blocks:o,f:n,index:i}}function Gp(i,t,e,n,s,r){let o,a,c=[];M_(t,r);function l(){o&&(t.add(n,s),o.room.traverse(g=>{g.isInstancedMesh&&g.dispose(),g.isReflector&&g.getRenderTarget().dispose(),g.geometry?.dispose(),g.material?.map&&g.material.map.dispose(),g.material?.dispose()}),c.forEach(g=>g.dispose()),c=[],a=null,o=null)}function u(g,v){l();let m=Vl[g].n;if(m>0&&m!==14&&m!==45)for(let x of m===46?[0,-Math.PI/2,Math.PI/2]:[0]){let T=new bn(1536,384);c.push(T),a=c[0];let y=new Ve(39,4,.2,3e3);if(y.position.set(126,r+m*4.72,87),y.lookAt(0,r+m*3.88,0),x){let M=x<0?-1:1;y.position.set(157+M*42,r+m*4.72,124-M*16),y.lookAt(157+M*180,r+m*3.23,124-M*70)}let p=e.position.clone();e.position.copy(y.position),i.setRenderTarget(T);try{i.render(t,y)}finally{i.setRenderTarget(null),e.position.copy(p)}}o=b_(g,a?.texture,c.map(x=>x.texture)),o.room.add(n,s),Object.assign(v,{x:m===46?4:0,z:10.8,y:0,yaw:0,pitch:.16,heading:Math.PI/2,mode:"walk",vy:0,vx:0,vz:0,pace:0,bank:0,orbit:0})}function f(g,v,m,x,T,y){if(o.time&&(o.time.value+=v),o.pod?.visible){o.timer+=v;return}let p=Math.cos(g.yaw),M=Math.sin(g.yaw),_=v*T/Math.max(1,Math.hypot(m,x)),w=(S,C)=>Math.abs(S)<17&&Math.abs(C)<14.6&&!o.blocks.some(A=>Math.abs(S-A.x)<A.w+.64&&Math.abs(C-A.z)<A.d+.64),E=g.x+(p*m+M*x)*_,b=g.z+(M*m-p*x)*_;if(w(E,g.z)&&(g.x=E),w(g.x,b)&&(g.z=b),o.f.n===45&&g.z<-5.7){g.z=Math.max(-14.2,g.z-v*.68),g.x=Vt.clamp(g.x,-1.62,1.62),g.y=Math.max(0,(-g.z-5.6)*.395),g.vy=0;return}y&&!g.y&&(g.vy=5.9),g.vy-=15*v,g.y=Math.max(0,g.y+g.vy*v),g.y||(g.vy=0)}function h(g,v,m){if(o.pod?.visible){g.position.set(0,20,0),g.lookAt(0,20,-1);return}let x=m?v.portraitAngle:v.yaw,T=m?Math.cos(x):-Math.sin(x),y=m?-Math.sin(x):Math.cos(x),p=m?.71:1.22+v.y,M=m?.16:Vt.clamp(v.pitch+.13,0,.74),_=m?2.1:Math.min(5.3,v.zoom);for(let w=.12;w<_;w+=.1){let E=v.x+T*w,b=v.z+y*w,S=p+w*M;if(Math.abs(E)>17.52||Math.abs(b)>15.03||S>5.35||o.blocks.some(C=>S<C.h&&Math.abs(E-C.x)<C.w+.14&&Math.abs(b-C.z)<C.d+.14)){_=Math.max(.26,w-.15);break}}g.position.set(v.x+T*_,p+_*M,v.z+y*_),g.lookAt(v.x,p,v.z)}function d(g,v){g.fillStyle="#221e32",g.fillRect(0,0,360,360),g.fillStyle="#52495d",g.fillRect(54,68,252,224),g.fillStyle="#d3a981";for(let{x:m,z:x,w:T,d:y}of o.blocks)g.fillRect(180+7*(m-T),180+7*(x-y),14*T,14*y);g.fillStyle="#ffe3ad",g.fillRect(136,281,88,9),g.save(),g.translate(180+v.x*7,180+v.z*7),g.rotate(v.yaw),g.fillStyle="white",g.beginPath(),g.moveTo(0,-19),g.lineTo(12,13),g.lineTo(0,8),g.lineTo(-12,13),g.fill(),g.restore()}return{enter:u,close:l,move:f,camera:h,mini:d,get current(){return o}}}var Hl=.394,Hp=Math.cos(Hl),Wp=Math.sin(Hl),Ne=Math.PI,ra=(i,t)=>[(i-160.1)*Hp-(t-128.3)*Wp,(i-160.1)*Wp+(t-128.3)*Hp];function Yr(i){if(i.mode!=="walk")return null;let[t,e]=ra(i.x,i.z);if(Math.abs(i.y-22)<.2&&Math.hypot(t+52,e+31)<14)return[14,"\u4E2D\u592E\u68DF 10F\u3078"];if(Math.abs(i.y-52)<.2&&Math.hypot(t+52,e-22)<17)return[13,"\u4E2D\u592E\u68DF 4F\u3078"];if(Math.abs(i.y-14)<.2&&Math.hypot(t+100,e+31)<14)return[15,"\u897F\u68DF \u5C4B\u4E0A\u3078"];if(Math.abs(i.y-76)<.2&&Math.hypot(t+100,e-22)<16)return[12,"\u897F\u53E3\u30C7\u30C3\u30AD\u3078"]}function Xp(i,t){return i>-123&&i<-70&&t>-131&&t<-29||i>=-70&&i<-33&&t>-112&&t<-29}function qp(i){let t=i.attributes.position,e=i.index.array,n=0;for(let s=0;s<e.length;s+=3){let r=e[s],o=e[s+1],a=e[s+2],c=(t.getX(r)+t.getX(o)+t.getX(a))/3;if(c>-12&&c<140&&Math.max(t.getY(r),t.getY(o),t.getY(a))<79){let l=(t.getZ(r)+t.getZ(o)+t.getZ(a))/3;if(Xp(...ra(c,l)))continue}e[n++]=r,e[n++]=o,e[n++]=a}n!==e.length&&i.setIndex(new ie(e.slice(0,n),1))}function Yp(i){if(i.mode!=="walk")return"";let[t,e]=ra(i.x,i.z),n=i.y;return e>-133&&e<-95&&t>-121&&t<-71&&n<.1?"\u30CF\u30C1\u516C\u5E83\u5834\u3000\u5B8C\u6210\u4E88\u60F3":t>-126&&t<-70&&e>-30&&e<32&&Math.abs(n-76)<.2?"\u897F\u68DF\u3000\u5C4B\u4E0A\u5EAD\u5712":t>-71&&t<-30&&e>-30&&e<32&&Math.abs(n-52)<.2?"\u4E2D\u592E\u68DF\u300010F\u5E83\u5834":e<-30&&e>-113&&t>-72&&t<59&&Math.abs(n-22)<.2?"4F\u3000\u30B9\u30AB\u30A4\u30A6\u30A7\u30A4":e<-30&&e>-77&&t>-130&&t<-70&&Math.abs(n-14)<.2?"\u897F\u53E3\u30003F\u4E0A\u7A7A\u30C7\u30C3\u30AD":Math.abs(Math.hypot(t+66,e+99)-46)<6&&t<-66&&e>-99&&n<22?"\u30A2\u30FC\u30D0\u30F3\u30FB\u30B3\u30A2":""}function Zp(i,t){if(i.mode!=="walk"||i.y!==0)return;let[e,n]=ra(i.x,i.z);e>-118&&e<-106&&n>=-99&&n<-98&&(i.y=t.floor(i.x,i.z,.42))}function S_(i,t,e){return new Qt({uniforms:{size:{value:new bt(i,t)},rows:{value:e}},vertexShader:`varying vec2 st; varying vec3 pos;varying vec3 norm;
  void main(){st=uv;pos=(modelMatrix*vec4(position,1.)).xyz;norm=mat3(modelMatrix)*normal;
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`varying vec2 st;varying vec3 pos,norm;uniform vec2 size;uniform float rows;
  float hash(vec2 p){return fract(sin(dot(p,vec2(73.89,27.11)))*4215.7);}
  void main(){
   vec3 r=reflect(normalize(pos-cameraPosition),norm);
   vec2 cell=st*vec2(floor(size.x/1.65),rows);
   vec2 q=fract(cell),b=floor(cell);
   float id=hash(vec2(floor(b.x/4.),b.y));
   float depth=clamp(r.x+r.z,-1.,1.)*.23;
   float horizon=.12+.28*hash(vec2(floor(23.*atan(r.x,r.z)),1.));
   vec3 sky=mix(vec3(.97,.55,.39),vec3(.24,.31,.55),smoothstep(-.1,.6,r.y));
   vec3 glass=mix(vec3(.13,.17,.29),sky,.12+.53*smoothstep(horizon-.06,horizon+.02,r.y));
   float strip=step(.89,fract(4.*(q.y+.18*depth)))*step(.61,q.y);
   float shop=step(.37,id)*step(.14,q.y)*step(q.y,.9);
   vec3 inside=mix(vec3(.30,.45,.68),vec3(1.,.68,.38),step(.58,id));
   glass+=inside*shop*(.13+strip*.39+.12*hash(floor((cell+depth)*vec2(9.,5.))));
   glass*=.70+.30*smoothstep(.012,.047,min(q.x,1.-q.x));
   glass=mix(glass,vec3(.15,.17,.26),1.-smoothstep(.07,.105,q.y));
   gl_FragColor=vec4(glass,1.);
  }`})}function Kp(i,t,e,n,s){let r=new oe;r.position.set(160.1,e,128.3),r.rotation.y=Hl,i.add(r),r.updateMatrixWorld();let{box:o,light:a,round:c,finish:l}=Ws(r),u=[],f=8552333,h=11708322,d=16769195,g=2631742,v=(F,G,Y,$,nt,H)=>u.push(new ee($,nt,H).translate(F,G,Y)),m=n.getContext("2d"),x=n.width;for(let F=Math.floor(.5*x);F<x*.72;F++)for(let G=Math.floor(.48*x);G<x*.67;G++){let[Y,$]=ra((G/x-.5)*1024,(F/x-.5)*1024);Xp(Y,$)&&(s[F*x+G]=0)}m.save(),m.translate(2048+4*160.1,2048+4*128.3),m.rotate(-Hl),m.scale(4,4),m.fillStyle="#433e57",m.fillRect(-123,-131,53,101),m.fillRect(-70,-112,37,82),m.fillStyle="#797682",m.fillRect(-71,-111,38,81),m.fillRect(-128,-56,57,26),m.fillStyle="#89738b",m.fillRect(-123,-30,93,61),m.strokeStyle="#ffd2ab",m.lineWidth=3,m.beginPath(),m.arc(-66,-99,46,Ne/2,Ne),m.stroke(),m.restore();let T=new Qt({vertexShader:`varying vec2 v; void main(){vec4 p=modelMatrix*vec4(position,1.);v=p.xz;
    gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec2 v;
   float hash(vec2 p){return fract(sin(dot(p,vec2(13.57,91.3)))*4312.4);}
   void main(){
    vec2 tile=mat2(.924,.384,-.384,.924)*v*vec2(.97,1.94);
    tile.x+=.5*mod(floor(tile.y),2.);
    vec2 seam=abs(fract(tile)-.5);
    float grout=smoothstep(.478,.5,max(seam.x,seam.y))*(1.-smoothstep(.02,.27,fwidth(tile.y)));
    vec3 color=mix(vec3(.32,.31,.4),vec3(.7,.54,.47),.43+.15*sin(v.x*.1)+.18*cos(v.y*.15));
    color+=.055*hash(floor(tile))+.037*hash(floor(v*45.))-.1*grout;
    gl_FragColor=vec4(color,1.);
   }`});function y(F,G,Y,$,nt){let H=new Nt(new le($,nt),T);H.rotation.x=-Ne/2,H.position.set(F,G+.019,Y),r.add(H)}y(-97,0,-110,51,49),y(-7,0,-95,49,31);function p(F,G,Y,$,nt,H=1.4){o(F,G-H/2,Y,$,H,nt,h),v(F,G-H/2,Y,$,H,nt),y(F,G,Y,$,nt)}function M(F,G,Y,$,nt,H,J){let st=new Nt(new le($,nt),S_($,nt,H));st.position.set(F,G+nt/2,Y),st.rotation.y=J,r.add(st)}function _(F,G,Y,$,nt){let H=(F+G)/2,J=G-F,st=Y/$;nt?v(H,Y/2,0,J,Y,60):v(H,(Y+15)/2,0,J,Y-15,60);for(let ft of[-1,1])M(H,nt?0:15,30*ft,J,nt?Y:Y-15,nt?$:$-2,ft<0?Ne:0),M(H+ft*J/2,0,0,60,Y,$,ft*Ne/2);for(let ft=0;ft<=$;ft++){if(!nt&&ft*st<15)continue;let dt=ft*st;o(H,dt-.32,0,J+.52,.62,60.52,nt?10065568:f);for(let _t of[-1,1])a(H,dt-.58,_t*30.28,J,.04,.06,ft%3?9603994:d),a(H+_t*(J/2+.28),dt-.58,0,.05,.04,60,11975370)}for(let ft=0;ft<=5;ft++)o(F+J*ft/5,(Y+(nt?0:15))/2,-30.16,.24,Y-(nt?0:15),.35,f);if(nt)for(let ft=0;ft<=40;ft++)o(F-.23,Y/2,30-ft*1.5,.45,Y,.095,12105408);p(H,Y,0,J,60,.21),Ge(r,nt?"S H I B U Y A   S C R A M B L E   S Q U A R E":"C E N T R A L",H,nt?17.3:24.7,-30.43,nt?31:14,1.34,"#252435","#fff5de",Ne)}_(-123,-71,76,13,!0),_(-71,-30,52,9,!1),p(-52,22,-70.5,38,81,2),p(11,22,-72,88,11,1.1),p(-99.5,14,-42,57,24),p(-80,14,-64,18,20),p(-91,14,-55.5,4,3);for(let F of[-69,-36])for(let G of[-106,-81,-58,-35])c(F,10,G,1.6,20,1.6,f),v(F,10,G,1.25,20,1.25);for(let F of[-124,-98,-76])for(let G of[-51,-33])c(F,6.3,G,1.14,12.6,1.14,f),v(F,6.3,G,1,12.6,1);for(let F=0;F<15;F++)o(-52,19.48,-32-F*5.45,38,.96,.34,f),a(-52,18.99,-32-F*5.45,36,.045,.13,d);for(let F of[-1,1])o(11,22.6,-72+F*5.38,88,1.2,.13,f),a(11,23.22,-72+F*5.38,88,.05,.15,d);for(let F of[-24,-1,23,46]){for(let G of[-1,1])c(F,10.48,-72+G*4,.91,20.96,.91,f),v(F,10.48,-72+G*4,.88,20.96,.88),a(F,23.9,-72+G*5.2,.084,1.65,.084,d);o(F,20.56,-72,1.1,.8,10.9,f)}for(let[F,G]of[[-120,-102],[-102,-126],[-83,-101],[-77,-126]])c(F,2.59,G,.16,5.18,.16,g),c(F,5.23,G,1.01,.14,1.01,f),a(F,5.09,G,.68,.15,.68,d);for(let F=0;F<10;F++){let G=-120.4+F*5.2;o(G,15.86,-30.47,5.09,3.66,.15,g);for(let Y of[-1,1]){o(G+1.26*Y,15.76,-30.56,2.43,3.41,.08,4407636);for(let $=0;$<3;$++)a(G+1.26*Y,14.68+$*.93,-30.62,2.36,.034,.08,d);for(let $=-2;$<=2;$++)o(G+1.26*Y+$*.41,14.98,-30.66,.32,.57,.11,[9925992,14797747,5790326][($+2+F)%3])}}o(-97,18.44,-32.26,52,.23,4.4,f),a(-97,18.3,-34.44,51.8,.06,.06,d),M(-52,15,-105,30,3.3,1,Ne);for(let F of[-1,1])M(-52+F*15,3.9,-68,74,14.4,3,F*Ne/2);v(-52,16.65,-68,30,3.3,74);for(let F=0;F<17;F++)o(-67+F*1.875,16.65,-105.18,.105,3.3,.18,f),F%2===0&&(o(-67+F*1.875,1.95,-105,.32,3.9,.44,f),a(-67+F*1.875,3.76,-105.4,3.47,.072,.12,d));for(let F of[4,8.7,13.5,18.2]){(F>14||F<5)&&o(-52,F,-105.2,30.4,.34,.36,f);for(let G of[-1,1])o(-52+G*15.13,F,-68,.32,.34,74,f)}for(let[F,G,Y,$,nt]of[[-52,22,-30.6,-1,"10F   SKY PLAZA"],[-100,14,-30.6,-1,"13F   WEST"],[-52,52,24,1,"4F   SKYWAY"],[-100,76,24,1,"3F   WEST DECK"]]){let H=$<0?Y-.48:Y-1.53;o(F,G+2,Y,7,4,$<0?.9:3,g),v(F,G+2,Y,7,4,$<0?.9:3);for(let J of[-1,1])o(F+J*.86,G+1.56,H,1.66,3.12,.08,f),a(F+J*1.84,G+1.57,H-.06,.048,3.14,.05,d);Ge(r,nt,F,G+3.56,H-.1,5,.64,"#171a2b","#fff4cf",Ne),$===1&&Ge(r,nt,F,G+2.4,Y+1.54,5,.64,"#171a2b","#fff4cf")}let w=[],E=[],b=F=>F<.48?22-8*Vt.clamp((F-.14)/.34,0,1):14*Math.min(1,(Ne/2-F)/(Ne/2-.66)),S=(F,G)=>[-66-G*Math.sin(F),b(F),-99+G*Math.cos(F)],C=(F,G,Y)=>{let[$,nt,H]=S(F,G);return new U($,nt+Y,H)};function A(F,G,Y,$=!1){let nt=F.clone().lerp(G,.5),H=G.clone().sub(F),J=new ee(Y,Y,H.length());J.applyQuaternion(new xn().setFromUnitVectors(new U(0,0,1),H.normalize())),J.translate(...nt.toArray()),($?I:R).push(J)}let R=[],I=[];for(let F=0;F<=48;F++){let G=F*Ne/96,Y=F*2;for(let nt of[41,51])w.push(...S(G,nt));if(F===48)break;let $=G+Ne/96;if(F%8===4&&F<39){let[nt,H,J]=S(G,46);F>20&&c(nt,H/2-.2,J,1.26,H-.4,1.26,f)}E.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3);for(let nt of[41,51])F<=3||F>=15&&F<=19||(A(C(G,nt,.65),C($,nt,.65),1.24),A(C(G,nt,1.29),C($,nt,1.29),.079,!0));if(A(C(G,41,.034),C(G,51,.034),.039,F%4===0),F%2===0)for(let nt=0;nt<12;nt++){let H=J=>C(G,46+5.7*Math.cos(J),1+5.65*Math.sin(J));A(H(nt*Ne/12),H((nt+1)*Ne/12),.135)}for(let nt=1;nt<8;nt++){let H=nt*Ne/8;A(C(G,46+5.7*Math.cos(H),1+5.65*Math.sin(H)),C($,46+5.7*Math.cos(H),1+5.65*Math.sin(H)),.076,nt===4)}}let D=new se;D.setAttribute("position",new Gt(w,3)),D.setIndex(E),D.computeVertexNormals(),r.add(new Nt(D,new Le({color:11182241,side:fe}))),u.push(D.clone());for(let F=0;F<48;F++){let G=-110+F*1.66;for(let Y of[-70.94,-33.06])o(Y,21,G,.27,1.97,.135,12958122),a(Y,20.23,G,.31,.057,1.63,d)}for(let F=0;F<24;F++){let G=-109+F*3.15;for(let Y of[-70.82,-33.18])Y<-50&&Math.abs(G+53)<6||Y>-50&&Math.abs(G+72)<6||(o(Y,22.6,G,.055,1.2,.055,f),o(Y,23.2,G,.058,.058,3.16,f))}function N(F,G,Y,$,nt,H,J){let st=[],ft=[];for(let _t=0;_t<=64;_t++){let Ht=_t*Ne/32,k=J?Math.sin(Ht*3+.4):.12*Math.cos(2*Ht),jt=F+$*Math.cos(Ht)*(1+k*.15),Ut=Y+nt*Math.sin(Ht)*(1+k*.15),Lt=G+H-1.4+1.35*k;st.push(jt,Lt,Ut,jt,Lt-.48,Ut,F,G+H-1.18,Y);let mt=_t*3;if(_t<64&&ft.push(mt,mt+2,mt+3,mt,mt+3,mt+1,mt+1,mt+3,mt+4,mt+1,mt+4,mt+2),_t%4===0&&_t!==48){let ue=F+.84*(jt-F),St=Y+.84*(Ut-Y);c(ue,(Lt+G)/2-.16,St,.17,Lt-G-.32,.17,f),a(ue,G+.15,St,.21,.23,.21,d)}}let dt=new se;dt.setAttribute("position",new Gt(st,3)),dt.setIndex(ft),dt.computeVertexNormals(),r.add(new Nt(dt,new Le({color:14802392,side:fe}))),u.push(dt.clone()),c(F,G+.044,Y,$*1.3,.04,nt*1.25,11900022);for(let _t=0;_t<60;_t++){let Ht=Ne*(_t/59-.5)*1.23,k=F+$*.62*Math.sin(Ht),jt=Y+nt*.62*Math.cos(Ht);o(k,G+2.18,jt,.58,4.32,.14,g,Ht),_t%2===0&&v(k,G+2.18,jt,.86,4.32,.86);for(let Ut=0;Ut<8;Ut++){let Lt=new Et().setHSL(.56+.095*Math.sin(_t*.12+Ut*.35),.56,.35+.18*Math.cos(Ut*.68-_t*.22));a(k-.1*Math.sin(Ht),G+.45+Ut*.49,jt-.1*Math.cos(Ht),.35,.455,.05,Lt,Ht)}_t%2===0&&o(k+.17*Math.sin(Ht),G+2.18,jt+.17*Math.cos(Ht),.12,4.36,.15,11437155,Ht)}}N(-52,22,-95,12,12,7,!0),N(-51,52,16,14,9,9,!1);let V=[],z=new Qt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.06,.04,.12,.49*(1.-smoothstep(.12,.5,length(v))));}"});function B(F,G,Y,$){let nt=new Nt(new le(11,9),z);nt.rotation.x=-Ne/2,nt.position.set(F+.54,G+.032,Y+.51),r.add(nt),c(F,G+.21,Y,$*2,.42,$*2,12161137),u.push(new Je($,$,.34,20).translate(F,G+.17,Y)),c(F,G+.44,Y,$*1.86,.05,$*1.86,4277816),c(F,G+2,Y,.25,4,.25,5915969),v(F,G+1.5,Y,.44,3,.44);for(let H=0;H<154;H++){let J=H*2.4,st=2.55*Math.sqrt(H/154),ft=5.42-st*.74+.64*Math.sin(H*45+F),dt=new Et().setHSL(.19+.075*Math.cos(H*3),.31,.14+.14*Math.sin(H*67)**2+.045*(ft-4));V.push([new Dt().makeRotationY(J).scale(new U(.52,.33+.19*Math.sin(H),.59)).setPosition(F+st*Math.cos(J),G+ft,Y+st*Math.sin(J)),dt])}for(let H=0;H<6;H++){let J=H*Ne/3;o(F+.7*Math.cos(J),G+2.87,Y+.7*Math.sin(J),.11,2.49,.11,5456960,-J,-.64)}for(let H of[-1,1])a(F+H*$*.92,G+.48,Y,.19,.08,.19,d)}for(let F of[-115,-79])for(let G of[-23,-10,3,16,25])B(F,76,G,2.8);for(let F=0;F<18;F++)o(-97,76.027,-16+F*2,23,.026,2,F%2?4348227:4546375);for(let F of[-65,-37])for(let G of[-22,-8,5])B(F,52,G,2.55);for(let F of[-78,-66,-39])for(let G of[-64,-40])B(G,22,F,2.38);for(let F of[-121,-106,-79])B(F,14,-49,2.62);for(let F of[-118,-96,-80])for(let G of[-124,-108])B(F,0,G,2.75);for(let F of[-90,-104])for(let G of[-23,9])B(G,0,F,2.4);let W=new Dn(new Is(1,0),new Le({flatShading:!0}),V.length);V.forEach(([F,G],Y)=>{W.setMatrixAt(Y,F),W.setColorAt(Y,G)}),r.add(W);for(let[F,G,Y]of[[-114,14,-36],[-105,14,-36],[-85,14,-39],[-60,22,-70],[-44,22,-70],[-59,52,-17],[-43,52,-17],[-103,0,-116],[-86,0,-116]]){for(let $=0;$<7;$++)o(F,G+.48,Y+$*.12,4.8,.095,.105,12026708);for(let $ of[-1,1])o(F+$*1.76,G+.23,Y+.36,.19,.46,.68,g);a(F,G+.34,Y,4.69,.029,.045,d),v(F,G+.25,Y+.36,4.8,.5,.82)}for(let[F,G,Y,$]of[[-97,76,-30,52],[-50.5,52,-30,41],[-52,22,-111,38],[-110,14,-54,36]]){o(F,G+.13,Y,$,.26,.19,f),a(F,G+1.24,Y,$,.045,.058,d);for(let nt=0;nt<=$;nt+=2)o(F-$/2+nt,G+.62,Y,.047,1.24,.05,f)}Ge(r,"\u6E0B\u8C37\u99C5     SHIBUYA STATION",-52,20.76,-111.08,23,1.82,"#21283d","#fff8ee",Ne),Ge(r,"4F    SKYWAY    \u2192",-64,23.5,-57,5,.83,"#202539","#ffefd1",Ne);for(let[F,G]of[[R,new Le({color:11909059})],[I,new $t({color:16768691})]])r.add(new Nt(rn(F),G));l(),t.push(rn(u.map(F=>(F.deleteAttribute("uv"),F.deleteAttribute("normal"),F))).applyMatrix4(r.matrixWorld))}var T_=[9555505,15829798],Zr=51.95,Xs=10,Ys=46,us=Xs+Ys,Jp=i=>(i%(2*us)+2*us)%(2*us);function w_(i){let t=Vt.clamp(i,0,Ys),e=8;return t>Ys-e?1-(Ys-t)**2/(2*e*(Ys-e)):(t<e?t*t/(2*e):t-e/2)/(Ys-e)}var qs=(...i)=>new U(...i),Kr=10065052,Wl=2237236,A_=16762981;function oa(i,t=!1){let e=[];function n(s,r,o,a,c,l,u,f=0,h=0){e.push([new Dt().makeRotationFromEuler(new en(h,f,0,"YXZ")).scale(qs(a,c,l)).setPosition(s,r,o),new Et(u)])}return n.finish=()=>{let s=t?new $t:new Le({roughness:.62,metalness:.22}),r=new Dn(new ee,s,e.length);return e.forEach(([o,a],c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),i.add(r),r},n}function Xh(i,t,e,n,s,r,o,a,c="#fff6dc",l="#171c2b"){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let f=u.getContext("2d");f.fillStyle=l,f.fillRect(0,0,768,u.height),f.fillStyle=c,f.textAlign="center",f.textBaseline="middle",f.font="bold "+u.height*.69+"px sans-serif",f.fillText(t,384,u.height*.51,730);let h=new Ke(u);h.colorSpace=pe,h.anisotropy=4;let d=new Nt(new le(r,o),new $t({map:h}));d.position.set(e,n,s),d.rotation.y=a,i.add(d)}function E_(i,t,e){let n=new oe,s=oa(n),r=oa(n,!0),o=T_[i],a=[new oe,new oe];n.add(...a),n.userData.doors=a;let c=a.map(u=>oa(u)),l=Ue;s(0,.98,0,2.79,.68,17.7,4342355),s(0,l-.04,0,2.86,.08,17.78,9074035),s(0,3.91,0,2.91,.2,17.84,12170431),s(0,3.79,0,2.78,.055,17.68,16773083);for(let u of[-5.3,5.3]){s(0,4.12,u,1.63,.29,3.15,Kr),s(0,4.28,u,1.44,.04,2.86,Wl);for(let f=-6;f<=6;f++)s(0,4.32,u+f*.21,1.32,.035,.065,Kr);s(0,.65,u,2.08,.52,3.2,Wl);for(let f of[-1,1])for(let h of[-1,1])s(h*.67,.53,u+f,.19,.63,.74,1381662)}for(let u of[-1,1]){let f=u*1.39;r(u*.65,3.745,0,.16,.05,17.4,16772538),s(u*.84,3.27,0,.04,.042,17.5,Kr),s(f,3.61,0,.1,.46,17.77,12501965),r(u*1.448,3.68,0,.025,.115,17.76,o);for(let h of[-8.1,-4.4,0,4.4,8.1]){let d=Math.abs(h)>7?1.56:2.96;s(f,1.54,h,.1,1.17,d,13093840);for(let[g,v,m]of[[1.89,.28,o],[1.69,.115,i?2328417:o]])r(u*1.448,g,h,.025,v,d,m)}for(let h of[-6.6,-2.2,2.2,6.6]){for(let d of[-1,1]){let g=u===e?c[(d+1)/2]:s,v=h+d*.36;g(u*1.48,2.38,v,.052,2.06,.707,11251383),g(u*1.51,2.77,v,.022,.94,.54,Wl),g(u*1.528,2.77,v,.012,.84,.45,5591652),g(u*1.51,1.89,v,.026,.26,.67,o),g(u*1.51,1.69,v,.026,.11,.67,i?2328417:o)}for(let d of[-1,1])s(f,2.72,h+d*.765,.13,1.24,.115,Kr)}for(let h of[-4.4,0,4.4]){s(f,2.69,h,.08,1.24,.06,3354939),s(u*1.094,1.72,h,.54,.22,2.72,i?5465714:7510914),s(u*1.29,1.96,h,.12,.46,2.72,i?5994380:7577984);for(let d of[-1,1])s(u*.82,2.32,h+d*1.33,.044,1.86,.044,Kr);for(let d=-2;d<=2;d++)s(u*.84,3.135,h+d*.5,.022,.26,.024,5392200),r(u*.84,2.993,h+d*.5,.048,.065,.16,A_)}for(let h of[-1,1])s(f,2.7,h*8.52,.12,1.28,.77,Kr);Xh(n,as[i],u*1.463,3.46,0,2.24,.34,u*Math.PI/2),u!==t&&(s(0,2.55,u*8.81,2.79,2.5,.12,9144722),s(0,2.43,u*8.89,1.08,2.1,.08,Wl))}if(t){let u=t*8.91;s(0,2.51,u,2.81,2.78,.17,13553364),s(0,2.81,u+t*.103,2.66,1.84,.05,1448230);for(let f of[-1,1])s(f*.63,2.75,u+t*.137,1.18,1.08,.024,3685456),r(f*1.03,3.54,u+t*.145,.33,.11,.03,16775371),r(f*1.11,1.39,u+t*.114,.21,.1,.04,16602694);r(0,1.82,u+t*.132,2.77,.29,.038,o),i&&r(0,1.61,u+t*.132,2.77,.12,.037,1672023),Xh(n,as[i],0,3.5,u+t*.16,1.57,.31,t>0?0:Math.PI,"#ffdf94")}return s.finish(),r.finish(),c.forEach(u=>u.finish()),n}function $p(i,t,e){let n=new oe;n.position.y=Zr,i.add(n);let s=oa(n),r=oa(n,!0),o=[];Np(n,o,e.getContext("2d"),s,r,Xh,Zr);for(let A of o)A.deleteAttribute("normal"),A.deleteAttribute("uv");t.push(rn(o)),s.finish(),r.finish();let a=Vr.map((A,R)=>{let I=R>>1,D=[-1,0,1].map(N=>E_(I,N,R%2?-1:1));return n.add(...D),{u:A,line:I,cars:D,offset:R%2*us+I*4}}),c=0,l=null,u=null,f=!1,h=!1;function d(A){c+=A;for(let R of a){l?.train===R&&l.stage!=="ride"&&R.left<1.1&&(R.offset-=A);let I=Jp(c+R.offset),D=I<us?0:1,N=I%us,V=w_(N-Xs);R.distance=Vt.lerp(ls[D],ls[1-D],V),R.z=Te(R.distance,R.u).z,R.station=N<Xs?D:-1,R.from=D,R.left=Xs-N,R.cars.forEach((z,B)=>{let W=(B-1)*18.4,F=Te(R.distance,R.u).a,G=Te(R.distance+W,R.u).a,Y=Te(R.distance+W+R.u*(G-F),R.u),$=.69*Vt.smoothstep(Math.min(N,R.left),0,.7);z.userData.doors.forEach((nt,H)=>nt.position.z=H?$:-$),z.position.set(Y.x,Y.y,Y.z),z.rotation.set(Y.pitch,Y.a,0,"YXZ")})}}d(0);let g=document.getElementById("ride");g.onclick=()=>{h=!0};let v=A=>{if(A.mode!=="walk")return null;let R=Dp(A.x,A.z);if(!R||A.y>R.y+Ue+.25)return null;let I=R.u<0?0:1;return{station:R.station,line:I,exit:Math.abs(R.along)>26.4,platform:Math.abs(R.along)<31&&Math.abs(R.u-cs[I])<1.8&&Math.abs(A.y-R.y-Ue)<.15}},m=({station:A,line:R})=>a.filter(I=>I.line===R).map(I=>{let D=Jp(c+I.offset-A*us);return{train:I,wait:D<Xs-1.15?0:2*us-D}}).sort((I,D)=>I.wait-D.wait)[0];function x(A,{station:R,line:I},D=!1){let N=Te(ls[R],cs[I]);A.z=N.z,A.x=N.x,A.y=D?0:N.y+Ue,A.yaw=(R?0:Math.PI)-N.a,A.heading=Math.PI/2-A.yaw,A.pitch=.08,A.vx=A.vz=A.vy=A.pace=A.orbit=0,A.brake=!1}function T(){l=u=null,h=f=!1}let y=[-6.6,-2.2,2.2,6.6],p=A=>y.reduce((R,I)=>Math.abs(A-R)<Math.abs(A-I)?R:I),M=0,_=0;function w(A,R,I){let D=I.cars.reduce((B,W)=>Math.hypot(B.position.x-A.x,B.position.z-A.z)<Math.hypot(W.position.x-A.x,W.position.z-A.z)?B:W),N=Math.sign(cs[R.line]-I.u),V=D.worldToLocal(qs(A.x,Zr+A.y,A.z)),z=p(V.z);l={...R,train:I,car:D,side:N,door:z,x:V.x,z:V.z,stage:"enter",route:[[V.x,z],[0,z]]},u=null,A.vx=A.vz=A.vy=A.pace=0}function E(A,R,I,D,N,V){M=_=0,d(R);let z=I||h;if(h=!1,l){let st=l;st.stage==="ride"&&(st.train.station===1-st.station||D&&st.train.station===st.station&&st.train.left>.85?(st.stage="exit",f=!1,st.door=p(st.z),st.route=[[0,st.z],[0,st.door],[st.side*3.22,st.door]]):z&&(f=!f))}else if(u){if(D||z)return T(),!0}else if(z){let st=v(A);if(!st)return!1;if(!st.platform)return x(A,st),!0;if(st.exit)return x(A,st,!0),!0;u=st,A.pace=0}if(u){let{train:st,wait:ft}=m(u);if(ft)return!0;w(A,u,st)}if(!l)return!1;let B=l,{car:W,train:F,station:G}=B,Y=G?1:-1,$=B.x,nt=B.z;if(B.route.length){let[st,ft]=B.route[0],dt=Math.hypot(st-$,ft-nt);if(!(B.route.length===1)||F.left<=Xs-.7){let Ht=dt?Math.min(1,R*2.65/dt):1;B.x+=(st-$)*Ht,B.z+=(ft-nt)*Ht,Ht===1&&B.route.shift()}}else{let st=R*2.1*Y/Math.max(1,Math.hypot(N,V));B.x=Vt.clamp($+st*N,-.43,.43),B.z=Vt.clamp(nt-st*V,-6.65,6.65)}let H=W.localToWorld(qs(B.x,Ue,B.z));A.x=H.x,A.z=H.z,A.y=H.y-Zr,A.yaw=(G?0:Math.PI)-W.rotation.y;let J=qs(B.x-$,0,B.z-nt).applyQuaternion(W.quaternion);return M=J.x,_=J.z,!B.route.length&&B.stage==="exit"?(A.yaw=(F.station?0:Math.PI)-W.rotation.y,A.pitch=.08,A.orbit=0,A.brake=!1,T()):B.route.length||(B.stage="ride"),!0}function b(A,R){if(!l)return!1;let{car:I,station:D,stage:N,side:V,door:z,x:B,z:W,route:F}=l,G=D?1:-1,Y=($,nt,H)=>I.localToWorld(qs($,nt,H));if(f){let $=Vt.smoothstep(I.position.z,-10,32)*(1-Vt.smoothstep(I.position.z,313,350));A.position.copy(Y(4.4,9.2-4.2*$,G*20)),A.lookAt(Y(0,2.6,-G*6))}else N!=="ride"&&F.length===1?(A.position.copy(Y(-V*.88,Ue+1.14,z+G*1.25)),A.lookAt(Y(V*Math.max(.12,Math.abs(B)*.66),Ue+.68,z))):N==="enter"?(A.position.copy(Y(V*3.3,Ue+1.52,W+G*2.6)),A.lookAt(Y(V*2.25,Ue+.68,W))):(A.position.copy(Y(-.57,Ue+1.12,Vt.clamp(W+G*2.48,-8.51,8.51))),A.lookAt(Y(B*.65,Ue+.66,W)));return R.position.copy(A.position),!0}function S(A,R){let I=l||u||v(A);if(g.hidden=!I||!!l&&l.stage!=="ride",l&&l.stage!=="ride"){document.getElementById("hint").textContent=as[I.line]+(l.stage==="enter"?"\u3000\u4E57\u8ECA\u4E2D":"\u3000\u964D\u8ECA\u4E2D");return}if(!I)return;document.getElementById("where").textContent=l?oi[I.station]+" \u2192 "+oi[1-I.station]:oi[I.station]+"\u99C5";let D=!R&&matchMedia("(pointer:coarse)").matches,N=R?"L1":D?"":"F",V=as[I.line],z=oi[1-I.station],B=Math.ceil(l?l.train.left+Ys:m(I).wait);if(g.textContent=(N?N+"\u3000":"")+(l?f?"\u8ECA\u5185\u3092\u898B\u308B":"\u8ECA\u5916\u3092\u898B\u308B":u?"\u4E57\u8ECA\u5F85\u3061\u3092\u3084\u3081\u308B":I.platform?I.exit?"\u5730\u4E0A\u3078":"\u4E57\u8ECA\u3059\u308B":"\u30DB\u30FC\u30E0\u3078"),I.platform&&I.exit&&!l&&!u){document.getElementById("hint").textContent=oi[I.station]+"\u99C5\u3000\u5730\u4E0A\u51FA\u53E3";return}document.getElementById("hint").textContent=V+"\u3000"+(l?z+"\u307E\u3067 "+B+"\u79D2\u3000"+(R?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF":D?"\u5DE6\u30D1\u30C3\u30C9":"WASD")+"\u3067\u8ECA\u5185\u79FB\u52D5":I.platform?B?"\u5230\u7740\u307E\u3067 "+B+"\u79D2"+(u?"\u30FB\u4E57\u8ECA\u5F85\u3061":""):z+"\u884C\u304D \u505C\u8ECA\u4E2D":oi[I.station]+"\u30DB\u30FC\u30E0")}function C(A,R,I){let D=v(A);if(D?.platform){let{train:N,wait:V}=m(D);if(!V&&N.left<Xs-.65)for(let z of N.cars){let B=z.worldToLocal(qs(A.x,Zr+A.y,A.z)),W=(R-A.x-Math.tan(z.rotation.y)*(I-A.z))*Math.sign(cs[D.line]-N.u);if(Math.abs(B.x)<1.99&&Math.abs(B.z-p(B.z))<.51&&W>Math.max(.001,.12*Math.abs(I-A.z))){w(A,D,N);return}}}if(!(A.y>12||A.mode==="climb"||A.mode==="mantle")){for(let N of a)if(!(Math.abs(A.z-N.z)>42))for(let V of N.cars){if(A.y<V.position.y-.2||A.y>V.position.y+4.32)continue;let z=V.worldToLocal(qs(A.x,Zr+A.y,A.z));Math.abs(z.z)>9.1||Math.abs(z.x)>=1.81||(z.x=z.x<0?-1.81:1.81,V.localToWorld(z),A.x=z.x,A.z=z.z)}}}return{update:E,camera:b,hud:S,reset:T,separate:C,get dx(){return M},get dz(){return _},get passenger(){return l},get riding(){return!!l},get waiting(){return!!u},get trains(){return a}}}var li=-630,yi=470,Yh=Math.PI,Jr=(i,t,e)=>{let n=Vt.clamp((i-t)/(e-t),0,1);return n*n*(3-2*n)},Qp=i=>.394-.046*Jr(-i,125,290)-.102*Jr(-i,390,558)-.19*Jr(i,69,162)-.176*Jr(i,223,325),ci=i=>20.5-8.4*Jr(-i,48,430)-7.8*Jr(i,50,393),Zh=new Map([[0,[133,205]]]);for(let i of[-1,1])for(let t=i;t>=li&&t<=yi;t+=i){let[e,n]=Zh.get(t-i),s=Qp(t-i*.5);Zh.set(t,[e+i*Math.cos(s),n-i*Math.sin(s)])}function Nn(i,t=0){let e=Math.floor(i),[n,s]=Zh.get(e),r=Qp(i);return{x:n+(i-e)*Math.cos(r)+t*Math.sin(r),z:s-(i-e)*Math.sin(r)+t*Math.cos(r),y:ci(i),a:r}}function tm({x:i,y:t,z:e}){let n=Vt.clamp(i-133,li,yi);for(let r=0;r<2;r++){let o=Nn(n);n=Vt.clamp(n+(i-o.x)*Math.cos(o.a)-(e-o.z)*Math.sin(o.a),li,yi)}let s=Nn(n);if(Math.hypot(i-s.x,e-s.z)<(t<2?13:8.4)&&t<s.y+2)return t>s.y-.4?"\u9996\u90FD\u9AD83\u53F7\u6E0B\u8C37\u7DDA":t<2?"\u56FD\u9053246\u53F7\u30FB\u9996\u90FD\u9AD8\u4E0B":""}var aa=-75.5,ca=68.5,jp=i=>i>=aa&&i<=ca,qh=i=>1.63+2.43*Math.max(0,1-Math.abs(Math.abs(i)-29.5)/29.5)**2;function em(i,t,e,n,s){let r=new oe;i.add(r),r.position.y=e;let{box:o,round:a,light:c,finish:l}=Ws(r),u=11183779,f=7897739,h=4079697;function d(T,y,p=!1,M=li,_=yi){let w=[],E=[],b=[];for(let C=M;C<=_;C+=2){let A=T(C),R=A.length,I=w.length/3;for(let D=0;D<R;D++){let[N,V]=A[D],z=Nn(C,N);w.push(z.x,V,z.z),E.push(C,N);let B=I+D;I&&D&&b.push(B-R-1,B-R,B,B,B-1,B-R-1)}}let S=new se;S.setAttribute("position",new Gt(w,3)),S.setAttribute("uv",new Gt(E,2)),S.setIndex(b),S.computeVertexNormals(),p&&t.push(S.clone().translate(0,e,0)),y.side=fe,r.add(new Nt(S,y))}let g=T=>new Le({color:T});for(let T of[!1,!0]){let y=T?12:8.2;d(p=>[-y,y].map(M=>[M,T?.022:ci(p)]),new Qt({uniforms:{street:{value:T}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform bool street;
   void main(){
    float u=abs(q.y),s=q.x;
    float f=length(fwidth(q)),aa=max(fwidth(q.y),.012);
    vec2 p=floor(q*58.);
    float grain=(fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545)-.5)*(1.-smoothstep(.02,.24,f));
    float c=street?1.55:.53;
    float m=abs(mod(u-c,3.3)-1.65);
    float light=pow(max(0.,cos((s+8.)*.19635)),5.)*smoothstep(1.,8.,u);
    vec3 col=vec3(.226,.211,.26)+grain*.082-.023*smoothstep(.45,.82,m)+light*vec3(.14,.09,.046);
    float edge=min(abs(u-c),abs(u-(street?11.45:7.13)));
    float dash=step(mod(s+2.,10.),5.);
    float line=max(1.-smoothstep(.045,.09+aa,edge),dash*smoothstep(1.56-aa,1.62,m));
    if(street){
     float cross=min(abs(s+104.),abs(s-135.));
     if(cross<16.)line=step(11.,cross)*step(.46,fract(u));
     col*=.69+.31*smoothstep(6.,11.,u);
    }
    col=mix(col,vec3(.84,.796,.716),line*.89/(1.+aa*3.));
    gl_FragColor=vec4(mix(col,vec3(.65,.38,.44),1.-exp(-.002*gl_FragCoord.z/gl_FragCoord.w)),1.);
   }`}),!T)}d(T=>[[-8.2,0],[-8.2,-.52],[8.2,-.52],[8.2,0]].map(([y,p])=>[y,ci(T)+p]),g(u),!0);for(let T of[-1,1]){d(y=>[[.76,-.5],[1.02,-qh(y)],[6.57,-qh(y)],[7.08,-.5]].map(([p,M])=>[T*p,ci(y)+M]),g(10262160),!0,aa,ca);for(let y of[1.27,6.3])d(p=>[-.07,.07].map(M=>[T*y+M,ci(p)-qh(p)-.06]),g(h),!1,aa,ca);for(let[y,p]of[[li,-74],[68,yi]])for(let M of[1.2,4.25,7.3])d(_=>[[-.45,-.48],[0,-.62],[0,-2.08],[-.45,-2.08],[-.45,-2.21],[.45,-2.21],[.45,-2.08],[0,-2.08]].map(([w,E])=>[T*M+w,ci(_)+E]),g(6715015),!1,y,p)}for(let T of[-7.91,0,7.91])d(y=>[[-.29,0],[-.19,.83],[.19,.83],[.29,0]].map(([p,M])=>[T+p,ci(y)+M]),g(u),!0);function v(T,y,p,M,_,w,E,b=o){let S=Nn(T,y);b(S.x,S.y+p,S.z,M,_,w,E,S.a,Math.atan((ci(T+1)-ci(T-1))/2))}let m=n.getContext("2d");m.save();for(let T of[-8,0,8]){m.beginPath();for(let y=li;y<=yi;y+=5){let p=Nn(y,T);m.lineTo(2048+4*p.x,2048+4*p.z)}m.strokeStyle=T?"#aca1ad":"#564e6b",m.lineWidth=T?5:60,m.stroke()}m.restore();for(let T=li+2;T<yi;T+=4){for(let y of[-1,1])v(T,8.14*y,-.42,4.14,.18,.22,h),v(T,7.94*y,1.07,4.15,.09,.115,f),v(T,7.94*y,.95,.09,.28,.11,f),v(T,8.07*y,.69,.13,.17,.22,16760686,c),v(T,7.63*y,-.76,4.14,.18,.21,f),jp(T)||v(T,7.31*y,-1.34,.14,1.47,.65,f);if(Math.abs(T)<225)for(let y of[-1,1])v(T,8.205*y,-.21,.055,.42,.025,h),v(T,7.77*y,.62,.031,.36,.07,f),v(T,7.72*y,.62,.07,.125,.05,16760150,c),v(T,7.64*y,-.76,.15,.3,.28,h);if(jp(T)||v(T,0,-1.21,.23,.95,14.7,h),T%8===0&&v(T,0,-.65,.21,.26,15.6,f),(T+8)%32===0&&T!==-152&&T!==56)for(let y of[-1,1]){let p=Nn(T,y*7.96);a(p.x,p.y+4.38,p.z,.145,7.32,.145,f),v(T,y*7.51,8,.14,.12,1.8,f),v(T,y*6.59,7.96,.44,.2,1.21,h),v(T,y*6.59,7.844,.37,.046,1.08,16770474,c),v(T,y*5.2,-2.29,2.24,.095,.39,16766623,c)}}let x=[aa,-29.5,29.5,ca];for(let T=aa-39;T>li;T-=35)x.push(T);for(let T=ca+37;T<yi;T+=35)x.push(T);for(let T of x){let y=Nn(T),p=Math.abs(T)===29.5,M=y.y-(p?4:2.26),_=p?4.4:2.45;o(y.x,M/2,y.z,_,M,2.38,u,y.a),t.push(new ee(_,M,2.38).rotateY(y.a).translate(y.x,e+M/2,y.z));for(let w=-1;w<=1;w++){let E=Nn(T+w*(_/2-1));s.push([E.x,E.z,1.22])}o(y.x,.45,y.z,_+.33,.9,2.75,f,y.a),o(y.x,M-.64,y.z,_+.55,1.36,15.5,u,y.a);for(let w of[-1,1]){let E=Nn(T,w*3.17);o(E.x,M-2.12,E.z,_-.34,1.05,5.75,u,y.a,0,-w*.42);let b=Nn(T,w*1.21);a(b.x,(M-2)/2,b.z,.23,M-2,.23,f);for(let S=2;S<M-2;S+=3)a(b.x,S,b.z,.3,.1,.3,h);v(T,w*6.3,M-y.y-1.37,1.78,.09,.37,16767916,c)}p||v(T,0,.013,.19,.02,16,h)}for(let[T,y]of[[-152,1],[55,1],[-49,-1],[222,-1]]){let p=Nn(T);for(let _ of[-7.97,7.97])v(T,_,3.65,.27,7.3,.27,f);for(let _ of[5.57,7.19])v(T,0,_,.29,.22,16.25,f);for(let _=-8;_<=8;_++)v(T,_,6.4,.14,1.66,.1,f);for(let _=-3;_<=3;_++)v(T+.2*y,-4*y+_,6.39,.08,2.28,.066,f);for(let _ of[5.34,6.4,7.45])v(T+.27*y,-4*y,_,.065,.08,6.72,f);let M=Nn(T-y*.21,-4*y);v(T,-4*y,6.39,.32,2.3,6.7,h),Ge(r,y===1?"\u2462\u3000\u971E\u304C\u95A2\u3000\u90FD\u5FC3\u74B0\u72B6":"\u2462\u3000\u4E09\u8ED2\u8336\u5C4B\u3000\u6771\u540D",M.x,p.y+6.85,M.z,6.63,1.25,"#00634c","#fffdf1",p.a-y*Yh/2),Ge(r,y===1?"\u2191   Kasumigaseki   C1   \u2191":"\u2191   Sangenjaya   E1   \u2191",M.x,p.y+5.74,M.z,6.63,.98,"#00634c","#fffdf1",p.a-y*Yh/2),v(T-y*.48,-4*y,5.14,1.23,.1,7,f)}return l(),C_(r)}function C_(i){let t=[],e=[13947339,2303282,4805489,9844012,9474971,15853523],n=[[],[]];for(let a of[-1,1])for(let c of[0,1])for(let l=0;l<14;l++){let h=function(m,x,T,y,p,M,_,w=0){n[w].push({car:f,local:new Dt().makeScale(y,p,M).setPosition(m,x,T),c:_})},u=!c&&l%4===1,f={k:a,u:-a*(2.18+c*3.3),speed:c?13.4:16.7,start:(l+.24*Math.sin(l*51+a)+c*.43+a*.19+1)*(yi-li)/14,m:new Dt};t.push(f);let d=e[(l+c+a+1)%e.length],g=2105908,v=u?3.45:2.22;h(0,.032,0,v*2.02,.014,1.94,2564918,1),h(0,.55,0,v*2,.64,1.83,d),h(u?2.55:-.25,u?1.39:1.12,0,u?1.64:2.73,u?1.12:.6,1.66,g),h(u?2.55:-.25,u?1.97:1.45,0,u?1.71:2.6,.11,1.72,d),u&&(h(-.9,1.94,0,5.01,2.36,2.07,12236980),h(-.9,1.44,0,5.03,.24,2.09,3236727));for(let m of[-1,1]){h(v,.63,m*.62,.06,.18,.46,16774083,1),h(-v,.65,m*.62,.06,.18,.46,16724508,1);for(let x of[-1,1])h(x*(v-.76),.32,m*.846,.61,.6,.19,1644582);u||h(-.25,1.1,m*.835,.11,.6,.05,d)}h(-v,.46,0,.075,.21,.38,15065812)}let s=n.map((a,c)=>{let l=new Dn(new ee,c?new $t:new Le,a.length);return a.forEach(({c:u},f)=>l.setColorAt(f,new Et(u))),l.frustumCulled=!1,i.add(l),l}),r=new Dt,o=new en(0,0,0,"YXZ");return a=>{for(let{k:c,u:l,start:u,speed:f,m:h}of t){let d=li+Vt.euclideanModulo(u+c*a*f,yi-li),g=Nn(d,l);h.makeRotationFromEuler(o.set(0,g.a+(c<0?Yh:0),c*Math.atan((ci(d+1)-ci(d-1))*.5))).setPosition(g.x,g.y,g.z)}n.forEach((c,l)=>{c.forEach(({car:u,local:f},h)=>s[l].setMatrixAt(h,r.multiplyMatrices(u.m,f))),s[l].instanceMatrix.needsUpdate=!0})}}var Kh=.394,nm=Math.cos(Kh),im=Math.sin(Kh),la=(i,t,e,n,s,r)=>[i,160.1+nm*t+im*e,128.3-im*t+nm*e,s-Kh,r,n],R_=[la("\u30CF\u30C1\u516C\u5E83\u5834\u30FB\u5B8C\u6210\u4E88\u60F3",-111,-126,0,2.67,"2034"),la("\u897F\u53E3\u4E0A\u7A7A\u30C7\u30C3\u30AD",-115,-43,14,1.27,"\u897F\u68DF 3F"),la("\u4E2D\u592E\u68DF\u30FB\u30B9\u30AB\u30A4\u30A6\u30A7\u30A4",-50,-48,22,-.12,"4F"),la("\u4E2D\u592E\u68DF\u30FB\u5C4B\u4E0A\u5E83\u5834",-50,7,52,-.09,"10F"),la("\u897F\u68DF\u30FB\u5C4B\u4E0A\u5EAD\u5712",-99,8,76,.83,"13F")],ua=[["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9",6.3,14.2,-.23,"\u521D\u671F\u4F4D\u7F6E"],["\u30BB\u30F3\u30BF\u30FC\u8857\u5165\u53E3",-23,-27.5,-.785],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u4E2D\u592E",-91,-69,-1.32],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u5965",-220,-126,-1.1],["SHIBUYA109 \u524D",-45,-5,-1.55],["\u6E0B\u8C37\u30D5\u30AF\u30E9\u30B9\u524D",42,165,-2.14],["\u30B5\u30AF\u30E9\u30B9\u30C6\u30FC\u30B8\u524D",51,188,2.68],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2",156,122,2.56,"\u5C4B\u4E0A"],na(0,0),na(0,1),["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2 \u5165\u53E3",139,87,2.748,"1F"],...R_,na(1,0),na(1,1),["\u9996\u90FD\u9AD83\u53F7\u30FB\u6E0B\u8C37\u9AD8\u67B6\u6A4B",115.52,220.34,-1.965,"\u4E0B\u308A\u5074",20.5],["\u56FD\u9053246\u53F7\u30FB\u9AD8\u67B6\u4E0B",96,207,1.95,"\u99C5\u897F\u5074"]];function sm(i){let t=document.getElementById("travel"),e=t.querySelector("h2"),n=t.querySelector("section"),s=t.querySelector("p"),r=0,o=!1,a=[];function c(v){let m=a[(v+a.length)%a.length];m.focus({preventScroll:!0}),m.scrollIntoView({block:"nearest"})}function l(v,m,x){let T=document.createElement("button");if(T.textContent=v,T.type="button",T.onclick=m,x){let y=document.createElement("span");y.textContent=x,T.append(y)}n.append(T),a.push(T)}function u(){t.close(),i(null)}function f(v,m,x){o=!1,n.replaceChildren(),a=[],e.textContent="\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3000"+v[m][0],s.textContent="\u30B2\u30FC\u30E0\u7528\u306B\u518D\u69CB\u6210\u3057\u305F\u9928\u5185\u3067\u3059";function T(y,p,M){l(y,()=>{t.close(),x(p)},M)}l("\u3053\u306E\u968E\u306B\u6B8B\u308B",u),T("1F\u304B\u3089\u5916\u3078",-1),T("\u5C4B\u4E0A\u3078",v.length),m+1<v.length&&T("\u2191 "+v[m+1][0],m+1,"\u4E0A\u306E\u968E"),m>0&&T("\u2193 "+v[m-1][0],m-1,"\u4E0B\u306E\u968E"),v.forEach(([y],p)=>T(y,p,m===p?"\u73FE\u5728\u968E":"")),t.classList.add("lift"),t.showModal(),c(0),t.scrollTop=0}function h(v){t.classList.remove("lift"),o=v,n.replaceChildren(),a=[];let m=ua[r][0];e.textContent=v?r===0?"\u521D\u671F\u4F4D\u7F6E\u306B\u623B\u308A\u307E\u3059\u304B\uFF1F":m+(ua[r][4]==="\u5C4B\u4E0A"?"\u306E\u5C4B\u4E0A":"")+"\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F":"\u3069\u3053\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F",s.textContent=v&&r===0?"\u79FB\u52D5\u5148\u3000\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":matchMedia("(pointer:coarse)").matches?v?"\u79FB\u52D5\u5148\u3092\u78BA\u8A8D\u3057\u3066\u30BF\u30C3\u30D7":"\u884C\u304D\u5148\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304F\u3060\u3055\u3044":"\u65B9\u5411\u30AD\u30FC\u3067\u9078\u629E\u3000\xD7 \u6C7A\u5B9A\u3000\u25CB \u623B\u308B\u3000\uFF5C\u3000Enter / Esc",v?(l("\u9078\u3073\u76F4\u3059",()=>h(!1)),l("\u79FB\u52D5\u3059\u308B",()=>{t.close(),i(r)})):(ua.forEach(([x,,,,T],y)=>l(x,()=>{r=y,h(!0)},T)),l("\u79FB\u52D5\u305B\u305A\u306B\u623B\u308B",u)),t.open||t.showModal(),c(v?0:r)}let d=()=>o?h(!1):u();t.oncancel=v=>{v.preventDefault(),d()};function g(v){let m=a.indexOf(document.activeElement);v==="back"?d():v==="cancel"?u():v==="choose"?a[m]?.click():v&&c(m+v)}return{elevator:f,open:()=>{r=0,h(!1)},input:g,get active(){return t.open}}}var rm=Math.pow(2,-24),Xl=Symbol("SKIP_GENERATION");function I_(i){return i.index?i.index.count:i.attributes.position.count}function Tn(i){return I_(i)/3}function P_(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function om(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=P_(e,n);i.setIndex(new ie(s,1));for(let r=0;r<e;r++)s[r]=r}}function Jh(i,t){let e=Tn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function $h(i,t){if(!i.groups||!i.groups.length)return Jh(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function am(i,t){let e=Tn(i),n=$h(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function ql(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,g=-1/0,v=-1/0,m=-1/0;for(let x=t*6,T=(t+e)*6;x<T;x+=6){let y=i[x+0],p=i[x+1],M=y-p,_=y+p;M<r&&(r=M),_>c&&(c=_),y<f&&(f=y),y>g&&(g=y);let w=i[x+2],E=i[x+3],b=w-E,S=w+E;b<o&&(o=b),S>l&&(l=S),w<h&&(h=w),w>v&&(v=w);let C=i[x+4],A=i[x+5],R=C-A,I=C+A;R<a&&(a=R),I>u&&(u=I),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=f,s[1]=h,s[2]=d,s[3]=g,s[4]=v,s[5]=m}function cm(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Tn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,f=3;s.isInterleavedBufferAttribute&&(f=s.data.stride);let h=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let g=d*3,v=d*6,m=g+0,x=g+1,T=g+2;r&&(m=r[m],x=r[x],T=r[T]),a||(m=m*f+u,x=x*f+u,T=T*f+u);for(let y=0;y<3;y++){let p,M,_;a?(p=s[h[y]](m),M=s[h[y]](x),_=s[h[y]](T)):(p=l[m+y],M=l[x+y],_=l[T+y]);let w=p;M<w&&(w=M),_<w&&(w=_);let E=p;M>E&&(E=M),_>E&&(E=_);let b=(E-w)/2,S=y*2;c[v+S+0]=w+b,c[v+S+1]=b+(Math.abs(w)+b)*rm}}return c}function ve(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function jh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Qh(i,t){t.set(i)}function tf(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function ha(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function $r(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Vi=32,L_=(i,t)=>i.candidate-t.candidate,hs=new Array(Vi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Yl=new Float32Array(6);function hm(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=jh(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=jh(i),o!==-1&&(a=U_(e,n,s,o));else if(r===2){let c=$r(i),l=1.25*s,u=n*6,f=(n+s)*6;for(let h=0;h<3;h++){let d=t[h],m=(t[h+3]-d)/Vi;if(s<Vi/4){let x=[...hs];x.length=s;let T=0;for(let p=u;p<f;p+=6,T++){let M=x[T];M.candidate=e[p+2*h],M.count=0;let{bounds:_,leftCacheBounds:w,rightCacheBounds:E}=M;for(let b=0;b<3;b++)E[b]=1/0,E[b+3]=-1/0,w[b]=1/0,w[b+3]=-1/0,_[b]=1/0,_[b+3]=-1/0;ha(p,e,_)}x.sort(L_);let y=s;for(let p=0;p<y;p++){let M=x[p];for(;p+1<y&&x[p+1].candidate===M.candidate;)x.splice(p+1,1),y--}for(let p=u;p<f;p+=6){let M=e[p+2*h];for(let _=0;_<y;_++){let w=x[_];M>=w.candidate?ha(p,e,w.rightCacheBounds):(ha(p,e,w.leftCacheBounds),w.count++)}}for(let p=0;p<y;p++){let M=x[p],_=M.count,w=s-M.count,E=M.leftCacheBounds,b=M.rightCacheBounds,S=0;_!==0&&(S=$r(E)/c);let C=0;w!==0&&(C=$r(b)/c);let A=1+1.25*(S*_+C*w);A<l&&(o=h,l=A,a=M.candidate)}}else{for(let y=0;y<Vi;y++){let p=hs[y];p.count=0,p.candidate=d+m+y*m;let M=p.bounds;for(let _=0;_<3;_++)M[_]=1/0,M[_+3]=-1/0}for(let y=u;y<f;y+=6){let _=~~((e[y+2*h]-d)/m);_>=Vi&&(_=Vi-1);let w=hs[_];w.count++,ha(y,e,w.bounds)}let x=hs[Vi-1];Qh(x.bounds,x.rightCacheBounds);for(let y=Vi-2;y>=0;y--){let p=hs[y],M=hs[y+1];tf(p.bounds,M.rightCacheBounds,p.rightCacheBounds)}let T=0;for(let y=0;y<Vi-1;y++){let p=hs[y],M=p.count,_=p.bounds,E=hs[y+1].rightCacheBounds;M!==0&&(T===0?Qh(_,Yl):tf(_,Yl,Yl)),T+=M;let b=0,S=0;T!==0&&(b=$r(Yl)/c);let C=s-T;C!==0&&(S=$r(E)/c);let A=1+1.25*(b*T+S*C);A<l&&(o=h,l=A,a=p.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function U_(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var jr=class{constructor(){this.boundingData=new Float32Array(6)}};function fm(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let f=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=f}for(let u=0;u<6;u++){let f=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=f}o++,a--}else return o}}function dm(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let f=0;f<6;f++){let h=e[o*6+f];e[o*6+f]=e[a*6+f],e[a*6+f]=h}o++,a--}else return o}}function Pe(i,t){return t[i+15]===65535}function ze(i,t){return t[i+6]}function He(i,t){return t[i+14]}function je(i){return i+8}function Qe(i,t){return t[i+6]}function Zl(i,t){return t[i+7]}var pm,fa,Kl,mm,N_=Math.pow(2,32);function Jl(i){return"count"in i?1:1+Jl(i.left)+Jl(i.right)}function gm(i,t,e){return pm=new Float32Array(e),fa=new Uint32Array(e),Kl=new Uint16Array(e),mm=new Uint8Array(e),ef(i,t)}function ef(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)pm[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;mm.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Pe(l,Kl)||(fa[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return fa[e+6]=o,Kl[n+14]=a,Kl[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=ef(i+32,o),l/4>N_)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return fa[e+6]=l/4,l=ef(l,a),fa[e+7]=c,l}}function F_(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function B_(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,f=i._indirectBuffer,h=i.geometry,d=h.index?h.index.array:null,g=u?dm:fm,v=Tn(h),m=new Float32Array(6),x=!1,T=new jr;return ql(t,e,n,T.boundingData,m),p(T,e,n,m),T;function y(M){l&&l(M/v)}function p(M,_,w,E=null,b=0){if(!x&&b>=r&&(x=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),w<=a||b>=r)return y(_+w),M.offset=_,M.count=w,M;let S=hm(M.boundingData,E,t,_,w,c);if(S.axis===-1)return y(_+w),M.offset=_,M.count=w,M;let C=g(f,d,t,_,w,S);if(C===_||C===_+w)y(_+w),M.offset=_,M.count=w;else{M.splitAxis=S.axis;let A=new jr,R=_,I=C-_;M.left=A,ql(t,R,I,A.boundingData,m),p(A,R,I,m,b+1);let D=new jr,N=C,V=w-I;M.right=D,ql(t,N,V,D.boundingData,m),p(D,N,V,m,b+1)}return M}}function xm(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=F_(e,t.useSharedArrayBuffer),am(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||om(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Jh(e,t.range),r=cm(e,null,s[0].offset,s[0].count),o=t.indirect?s:$h(e,t.range);i._roots=o.map(a=>{let c=B_(i,r,a.offset,a.count,t),l=Jl(c),u=new n(32*l);return gm(0,c,u),u})}var wn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};wn.prototype.setFromBox=(function(){let i=new U;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var h3=(function(){let i=new wn;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let f=o[u],h=r[u];if(i.setFromPoints(h,a),f.isSeparated(i))return!1}for(let u=0;u<3;u++){let f=l[u],h=c[u];if(i.setFromPoints(h,s),f.isSeparated(i))return!1}}})();var O_=(function(){let i=new U,t=new U,e=new U;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let f=e.dot(u),h=u.dot(c),d=u.dot(u),g=e.dot(c),m=c.dot(c)*d-h*h,x,T;m!==0?x=(f*h-g*d)/m:x=0,T=(f+x*h)/d,o.x=x,o.y=T}})(),pa=(function(){let i=new bt,t=new U,e=new U;return function(s,r,o,a){O_(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let f;l<0?f=r.start:f=r.end;let h=t,d=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(u,!0,e),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),ym=(function(){let i=new U,t=new U,e=new hn,n=new yn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:f}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let v=o.getPlane(e);if(Math.abs(v.distanceToPoint(c))<=a){let x=v.projectPoint(c,t);if(o.containsPoint(x))return!0}return!1}})();var z_=["x","y","z"],Gi=1e-15,vm=Gi*Gi;function Yn(i){return Math.abs(i)<Gi}var on=class extends fn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new U),this.satBounds=new Array(4).fill().map(()=>new wn),this.points=[this.a,this.b,this.c],this.plane=new hn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new yn,this.needsUpdate=!0}intersectsSphere(t){return ym(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let f=r[2],h=o[2];f.subVectors(e,n),h.setFromPoints(f,s);let d=r[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,s);let v=l.length(),m=f.length(),x=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,v<Gi?m<Gi||x<Gi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<Gi?x<Gi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):x<Gi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};on.prototype.closestPointToSegment=(function(){let i=new U,t=new U,e=new yn;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,f=1/0;for(let h=0;h<3;h++){let d=(h+1)%3;e.start.copy(l[h]),e.end.copy(l[d]),pa(e,s,i,t),u=i.distanceToSquared(t),u<f&&(f=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(f)}})();on.prototype.intersectsTriangle=(function(){let i=new on,t=new wn,e=new wn,n=new U,s=new U,r=new U,o=new U,a=new yn,c=new yn,l=new U,u=new bt,f=new bt;function h(y,p,M,_){let w=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?w.copy(y.plane.normal):w.copy(p.plane.normal);let E=y.satBounds,b=y.satAxes;for(let A=1;A<4;A++){let R=E[A],I=b[A];if(t.setFromPoints(I,p.points),R.isSeparated(t)||(o.copy(w).cross(I),t.setFromPoints(o,y.points),e.setFromPoints(o,p.points),t.isSeparated(e)))return!1}let S=p.satBounds,C=p.satAxes;for(let A=1;A<4;A++){let R=S[A],I=C[A];if(t.setFromPoints(I,y.points),R.isSeparated(t)||(o.crossVectors(w,I),t.setFromPoints(o,y.points),e.setFromPoints(o,p.points),t.isSeparated(e)))return!1}return M&&(_||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(y,p,M,_,w,E,b,S,C,A,R){let I=b/(b-S);A.x=_+(w-_)*I,R.start.subVectors(p,y).multiplyScalar(I).add(y),I=b/(b-C),A.y=_+(E-_)*I,R.end.subVectors(M,y).multiplyScalar(I).add(y)}function g(y,p,M,_,w,E,b,S,C,A,R){if(w>0)d(y.c,y.a,y.b,_,p,M,C,b,S,A,R);else if(E>0)d(y.b,y.a,y.c,M,p,_,S,b,C,A,R);else if(S*C>0||b!=0)d(y.a,y.b,y.c,p,M,_,b,S,C,A,R);else if(S!=0)d(y.b,y.a,y.c,M,p,_,S,b,C,A,R);else if(C!=0)d(y.c,y.a,y.b,_,p,M,C,b,S,A,R);else return!0;return!1}function v(y,p,M,_){let w=p.degenerateSegment,E=y.plane.distanceToPoint(w.start),b=y.plane.distanceToPoint(w.end);return Yn(E)?Yn(b)?h(y,p,M,_):(M&&(M.start.copy(w.start),M.end.copy(w.start)),y.containsPoint(w.start)):Yn(b)?(M&&(M.start.copy(w.end),M.end.copy(w.end)),y.containsPoint(w.end)):y.plane.intersectLine(w,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),y.containsPoint(n)):!1}function m(y,p,M){let _=p.a;return Yn(y.plane.distanceToPoint(_))&&y.containsPoint(_)?(M&&(M.start.copy(_),M.end.copy(_)),!0):!1}function x(y,p,M){let _=y.degenerateSegment,w=p.a;return _.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<vm?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function T(y,p,M,_){if(y.isDegenerateIntoSegment)if(p.isDegenerateIntoSegment){let w=y.degenerateSegment,E=p.degenerateSegment,b=s,S=r;w.delta(b),E.delta(S);let C=n.subVectors(E.start,w.start),A=b.x*S.y-b.y*S.x;if(Yn(A))return!1;let R=(C.x*S.y-C.y*S.x)/A,I=-(b.x*C.y-b.y*C.x)/A;if(R<0||R>1||I<0||I>1)return!1;let D=w.start.z+b.z*R,N=E.start.z+S.z*I;return Yn(D-N)?(M&&(M.start.copy(w.start).addScaledVector(b,R),M.end.copy(w.start).addScaledVector(b,R)),!0):!1}else return p.isDegenerateIntoPoint?x(y,p,M):v(p,y,M,_);else{if(y.isDegenerateIntoPoint)return p.isDegenerateIntoPoint?p.a.distanceToSquared(y.a)<vm?(M&&(M.start.copy(y.a),M.end.copy(y.a)),!0):!1:p.isDegenerateIntoSegment?x(p,y,M):m(p,y,M);if(p.isDegenerateIntoPoint)return m(y,p,M);if(p.isDegenerateIntoSegment)return v(y,p,M,_)}}return function(p,M=null,_=!1){this.needsUpdate&&this.update(),p.isExtendedTriangle?p.needsUpdate&&p.update():(i.copy(p),i.update(),p=i);let w=T(this,p,M,_);if(w!==void 0)return w;let E=this.plane,b=p.plane,S=b.distanceToPoint(this.a),C=b.distanceToPoint(this.b),A=b.distanceToPoint(this.c);Yn(S)&&(S=0),Yn(C)&&(C=0),Yn(A)&&(A=0);let R=S*C,I=S*A;if(R>0&&I>0)return!1;let D=E.distanceToPoint(p.a),N=E.distanceToPoint(p.b),V=E.distanceToPoint(p.c);Yn(D)&&(D=0),Yn(N)&&(N=0),Yn(V)&&(V=0);let z=D*N,B=D*V;if(z>0&&B>0)return!1;s.copy(E.normal),r.copy(b.normal);let W=s.cross(r),F=0,G=Math.abs(W.x),Y=Math.abs(W.y);Y>G&&(G=Y,F=1),Math.abs(W.z)>G&&(F=2);let nt=z_[F],H=this.a[nt],J=this.b[nt],st=this.c[nt],ft=p.a[nt],dt=p.b[nt],_t=p.c[nt];if(g(this,H,J,st,R,I,S,C,A,u,a))return h(this,p,M,_);if(g(p,ft,dt,_t,z,B,D,N,V,f,c))return h(this,p,M,_);if(u.y<u.x){let Ht=u.y;u.y=u.x,u.x=Ht,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){let Ht=f.y;f.y=f.x,f.x=Ht,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<f.x||f.y<u.x?!1:(M&&(f.x>u.x?M.start.copy(c.start):M.start.copy(a.start),f.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();on.prototype.distanceToPoint=(function(){let i=new U;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();on.prototype.distanceToTriangle=(function(){let i=new U,t=new U,e=["a","b","c"],n=new yn,s=new yn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=e[f],g=o[d];this.closestPointToPoint(g,i),h=g.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),c&&c.copy(g));let v=this[d];o.closestPointToPoint(v,i),h=v.distanceToSquared(i),h<u&&(u=h,a&&a.copy(v),c&&c.copy(i))}for(let f=0;f<3;f++){let h=e[f],d=e[(f+1)%3];n.set(this[h],this[d]);for(let g=0;g<3;g++){let v=e[g],m=e[(g+1)%3];s.set(o[v],o[m]),pa(n,s,i,t);let x=i.distanceToSquared(t);x<u&&(u=x,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var Fe=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new Dt,this.invMatrix=new Dt,this.points=new Array(8).fill().map(()=>new U),this.satAxes=new Array(3).fill().map(()=>new U),this.satBounds=new Array(3).fill().map(()=>new wn),this.alignedSatBounds=new Array(3).fill().map(()=>new wn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Fe.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*l|2*u|4*f,d=s[h];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],f=r[l],h=1<<l,d=s[h];u.subVectors(a,d),f.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Fe.prototype.intersectsBox=(function(){let i=new wn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Fe.prototype.intersectsTriangle=(function(){let i=new on,t=new Array(3),e=new wn,n=new wn,s=new U;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let h=0;h<3;h++){let d=a[h],g=c[h];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=l[h],g=u[h];if(e.setFromPoints(g,f),d.isSeparated(e))return!1}for(let h=0;h<3;h++){let d=c[h];for(let g=0;g<4;g++){let v=u[g];if(s.crossVectors(d,v),e.setFromPoints(s,t),n.setFromPoints(s,f),e.isSeparated(n))return!1}}return!0}})();Fe.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Fe.prototype.distanceToPoint=(function(){let i=new U;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Fe.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new yn),e=new Array(12).fill().map(()=>new yn),n=new U,s=new U;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,f=o.min,h=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let x=d[m];s.copy(x).clamp(f,h);let T=x.distanceToSquared(s);if(T<g&&(g=T,c&&c.copy(x),l&&l.copy(s),T<u))return Math.sqrt(T)}let v=0;for(let m=0;m<3;m++)for(let x=0;x<=1;x++)for(let T=0;T<=1;T++){let y=(m+1)%3,p=(m+2)%3,M=x<<y|T<<p,_=1<<m|x<<y|T<<p,w=d[M],E=d[_];t[v].set(w,E);let S=i[m],C=i[y],A=i[p],R=e[v],I=R.start,D=R.end;I[S]=f[S],I[C]=x?f[C]:h[C],I[A]=T?f[A]:h[C],D[S]=h[S],D[C]=x?f[C]:h[C],D[A]=T?f[A]:h[C],v++}for(let m=0;m<=1;m++)for(let x=0;x<=1;x++)for(let T=0;T<=1;T++){s.x=m?h.x:f.x,s.y=x?h.y:f.y,s.z=T?h.z:f.z,this.closestPointToPoint(s,n);let y=s.distanceToSquared(n);if(y<g&&(g=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}for(let m=0;m<12;m++){let x=t[m];for(let T=0;T<12;T++){let y=e[T];pa(x,y,n,s);let p=n.distanceToSquared(s);if(p<g&&(g=p,c&&c.copy(n),l&&l.copy(s),p<u))return Math.sqrt(p)}}return Math.sqrt(g)}})();var fs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var nf=class extends fs{constructor(){super(()=>new on)}},vn=new nf;var sf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ae=new sf;var ds,to,Qr=[],jl=new fs(()=>new Ee);function _m(i,t,e,n,s,r){ds=jl.getPrimitive(),to=jl.getPrimitive(),Qr.push(ds,to),ae.setBuffer(i._roots[t]);let o=rf(0,i.geometry,e,n,s,r);ae.clearBuffer(),jl.releasePrimitive(ds),jl.releasePrimitive(to),Qr.pop(),Qr.pop();let a=Qr.length;return a>0&&(to=Qr[a-1],ds=Qr[a-2]),o}function rf(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=ae,u=i*2;if(Pe(u,c)){let h=ze(i,l),d=He(u,c);return ve(i,a,ds),n(h,d,!1,o,r+i,ds)}else{let S=function(A){let{uint16Array:R,uint32Array:I}=ae,D=A*2;for(;!Pe(D,R);)A=je(A),D=A*2;return ze(A,I)},C=function(A){let{uint16Array:R,uint32Array:I}=ae,D=A*2;for(;!Pe(D,R);)A=Qe(A,I),D=A*2;return ze(A,I)+He(D,R)},h=je(i),d=Qe(i,l),g=h,v=d,m,x,T,y;if(s&&(T=ds,y=to,ve(g,a,T),ve(v,a,y),m=s(T),x=s(y),x<m)){g=d,v=h;let A=m;m=x,x=A,T=y}T||(T=ds,ve(g,a,T));let p=Pe(g*2,c),M=e(T,p,m,o+1,r+g),_;if(M===2){let A=S(g),I=C(g)-A;_=n(A,I,!0,o+1,r+g,T)}else _=M&&rf(g,t,e,n,s,r,o+1);if(_)return!0;y=to,ve(v,a,y);let w=Pe(v*2,c),E=e(y,w,x,o+1,r+v),b;if(E===2){let A=S(v),I=C(v)-A;b=n(A,I,!0,o+1,r+v,y)}else b=E&&rf(v,t,e,n,s,r,o+1);return!!b}}var ma=new U,af=new U;function Mm(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(ma.copy(t).clamp(u.min,u.max),ma.distanceToSquared(t)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,ma);let h=t.distanceToSquared(ma);return h<a&&(af.copy(ma),a=h,c=f),h<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(af):e.point=af.clone(),e.distance=l,e.faceIndex=c,e}var Ql=parseInt("180")>=169,V_=parseInt("180")<=161,Zs=new U,Ks=new U,Js=new U,tu=new bt,eu=new bt,nu=new bt,bm=new U,Sm=new U,Tm=new U,ga=new U;function G_(i,t,e,n,s,r,o,a){let c;if(r===nn?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==fe,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function H_(i,t,e,n,s,r,o,a,c,l,u){Zs.fromBufferAttribute(t,r),Ks.fromBufferAttribute(t,o),Js.fromBufferAttribute(t,a);let f=G_(i,Zs,Ks,Js,ga,c,l,u);if(f){if(n){tu.fromBufferAttribute(n,r),eu.fromBufferAttribute(n,o),nu.fromBufferAttribute(n,a),f.uv=new bt;let d=fn.getInterpolation(ga,Zs,Ks,Js,tu,eu,nu,f.uv);Ql||(f.uv=d)}if(s){tu.fromBufferAttribute(s,r),eu.fromBufferAttribute(s,o),nu.fromBufferAttribute(s,a),f.uv1=new bt;let d=fn.getInterpolation(ga,Zs,Ks,Js,tu,eu,nu,f.uv1);Ql||(f.uv1=d),V_&&(f.uv2=f.uv1)}if(e){bm.fromBufferAttribute(e,r),Sm.fromBufferAttribute(e,o),Tm.fromBufferAttribute(e,a),f.normal=new U;let d=fn.getInterpolation(ga,Zs,Ks,Js,bm,Sm,Tm,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),Ql||(f.normal=d)}let h={a:r,b:o,c:a,normal:new U,materialIndex:0};if(fn.getNormal(Zs,Ks,Js,h.normal),f.face=h,f.faceIndex=r,Ql){let d=new U;fn.getBarycoord(ga,Zs,Ks,Js,d),f.barycoord=d}}return f}function eo(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,f=i.index;i.index&&(c=f.getX(c),l=f.getX(l),u=f.getX(u));let{position:h,normal:d,uv:g,uv1:v}=i.attributes,m=H_(e,h,d,g,v,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function _e(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function wm(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+s;u<f;u++)eo(c,t,e,u,r,o,a)}function Am(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=eo(a,t,e,f,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Em(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=u,_e(o,h*3,c,l),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function Cm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(h,d,g=!1){let v=h*2;if(a[v+15]===65535){let x=o[h+6],T=a[v+14],y=1/0,p=1/0,M=1/0,_=-1/0,w=-1/0,E=-1/0;for(let b=3*x,S=3*(x+T);b<S;b++){let C=n[b],A=s.getX(C),R=s.getY(C),I=s.getZ(C);A<y&&(y=A),A>_&&(_=A),R<p&&(p=R),R>w&&(w=R),I<M&&(M=I),I>E&&(E=I)}return c[h+0]!==y||c[h+1]!==p||c[h+2]!==M||c[h+3]!==_||c[h+4]!==w||c[h+5]!==E?(c[h+0]=y,c[h+1]=p,c[h+2]=M,c[h+3]=_,c[h+4]=w,c[h+5]=E,!0):!1}else{let x=h+8,T=o[h+6],y=x+d,p=T+d,M=g,_=!1,w=!1;t?M||(_=t.has(y),w=t.has(p),M=!_&&!w):(_=!0,w=!0);let E=M||_,b=M||w,S=!1;E&&(S=f(x,d,M));let C=!1;b&&(C=f(T,d,M));let A=S||C;if(A)for(let R=0;R<3;R++){let I=x+R,D=T+R,N=c[I],V=c[I+3],z=c[D],B=c[D+3];c[h+R]=N<z?N:z,c[h+R+3]=V>B?V:B}return A}}}function Zn(i,t,e,n,s){let r,o,a,c,l,u,f=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,v=e.origin.y,m=e.origin.z,x=t[i],T=t[i+3],y=t[i+1],p=t[i+3+1],M=t[i+2],_=t[i+3+2];return f>=0?(r=(x-g)*f,o=(T-g)*f):(r=(T-g)*f,o=(x-g)*f),h>=0?(a=(y-v)*h,c=(p-v)*h):(a=(p-v)*h,c=(y-v)*h),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(M-m)*d,u=(_-m)*d):(l=(_-m)*d,u=(M-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function Rm(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,f=n+s;u<f;u++){let h=l?l[u]:u;eo(c,t,e,h,r,o,a)}}function Im(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=eo(a,t,e,c?c[f]:f,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Pm(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=e.resolveTriangleIndex(u),_e(o,h*3,c,l),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function Dm(i,t,e,n,s,r,o){ae.setBuffer(i._roots[t]),cf(0,i,e,n,s,r,o),ae.clearBuffer()}function cf(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ae,u=i*2;if(Pe(u,c)){let h=ze(i,l),d=He(u,c);wm(t,e,n,h,d,s,r,o)}else{let h=je(i);Zn(h,a,n,r,o)&&cf(h,t,e,n,s,r,o);let d=Qe(i,l);Zn(d,a,n,r,o)&&cf(d,t,e,n,s,r,o)}}var W_=["x","y","z"];function Lm(i,t,e,n,s,r){ae.setBuffer(i._roots[t]);let o=lf(0,i,e,n,s,r);return ae.clearBuffer(),o}function lf(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=ae,l=i*2;if(Pe(l,a)){let f=ze(i,c),h=He(l,a);return Am(t,e,n,f,h,s,r)}else{let f=Zl(i,c),h=W_[f],g=n.direction[h]>=0,v,m;g?(v=je(i),m=Qe(i,c)):(v=Qe(i,c),m=je(i));let T=Zn(v,o,n,s,r)?lf(v,t,e,n,s,r):null;if(T){let M=T.point[h];if(g?M<=o[m+f]:M>=o[m+f+3])return T}let p=Zn(m,o,n,s,r)?lf(m,t,e,n,s,r):null;return T&&p?T.distance<=p.distance?T:p:T||p||null}}var iu=new Ee,no=new on,io=new on,xa=new Dt,Um=new Fe,su=new Fe;function Nm(i,t,e,n){ae.setBuffer(i._roots[t]);let s=uf(0,i,e,n);return ae.clearBuffer(),s}function uf(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ae,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Um.set(e.boundingBox.min,e.boundingBox.max,n),s=Um),Pe(c,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,g=e.attributes.position,v=ze(i,a),m=He(c,o);if(xa.copy(n).invert(),e.boundsTree)return ve(i,r,su),su.matrix.copy(xa),su.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:T=>su.intersectsBox(T),intersectsTriangle:T=>{T.a.applyMatrix4(n),T.b.applyMatrix4(n),T.c.applyMatrix4(n),T.needsUpdate=!0;for(let y=v*3,p=(m+v)*3;y<p;y+=3)if(_e(io,y,f,h),io.needsUpdate=!0,T.intersectsTriangle(io))return!0;return!1}});{let x=Tn(e);for(let T=v*3,y=(m+v)*3;T<y;T+=3){_e(no,T,f,h),no.a.applyMatrix4(xa),no.b.applyMatrix4(xa),no.c.applyMatrix4(xa),no.needsUpdate=!0;for(let p=0,M=x*3;p<M;p+=3)if(_e(io,p,d,g),io.needsUpdate=!0,no.intersectsTriangle(io))return!0}}}else{let u=i+8,f=a[i+6];return ve(u,r,iu),!!(s.intersectsBox(iu)&&uf(u,t,e,n,s)||(ve(f,r,iu),s.intersectsBox(iu)&&uf(f,t,e,n,s)))}}var ru=new Dt,hf=new Fe,ya=new Fe,X_=new U,q_=new U,Y_=new U,Z_=new U;function Fm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),hf.set(t.boundingBox.min,t.boundingBox.max,e),hf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=vn.getPrimitive(),d=vn.getPrimitive(),g=X_,v=q_,m=null,x=null;s&&(m=Y_,x=Z_);let T=1/0,y=null,p=null;return ru.copy(e).invert(),ya.matrix.copy(ru),i.shapecast({boundsTraverseOrder:M=>hf.distanceToBox(M),intersectsBounds:(M,_,w)=>w<T&&w<o?(_&&(ya.min.copy(M.min),ya.max.copy(M.max),ya.needsUpdate=!0),!0):!1,intersectsRange:(M,_)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>ya.distanceToBox(E),intersectsBounds:(E,b,S)=>S<T&&S<o,intersectsRange:(E,b)=>{for(let S=E,C=E+b;S<C;S++){_e(d,3*S,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let A=M,R=M+_;A<R;A++){_e(h,3*A,l,c),h.needsUpdate=!0;let I=h.distanceToTriangle(d,g,m);if(I<T&&(v.copy(g),x&&x.copy(m),T=I,y=A,p=S),I<r)return!0}}}});{let w=Tn(t);for(let E=0,b=w;E<b;E++){_e(d,3*E,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=M,C=M+_;S<C;S++){_e(h,3*S,l,c),h.needsUpdate=!0;let A=h.distanceToTriangle(d,g,m);if(A<T&&(v.copy(g),x&&x.copy(m),T=A,y=S,p=E),A<r)return!0}}}}}),vn.releasePrimitive(h),vn.releasePrimitive(d),T===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=T,n.faceIndex=y,s&&(s.point?s.point.copy(x):s.point=x.clone(),s.point.applyMatrix4(ru),v.applyMatrix4(ru),s.distance=v.sub(s.point).length(),s.faceIndex=p),n)}function Bm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),f(0,l),l+=r.byteLength;function f(h,d,g=!1){let v=h*2;if(a[v+15]===65535){let x=o[h+6],T=a[v+14],y=1/0,p=1/0,M=1/0,_=-1/0,w=-1/0,E=-1/0;for(let b=x,S=x+T;b<S;b++){let C=3*i.resolveTriangleIndex(b);for(let A=0;A<3;A++){let R=C+A;R=n?n[R]:R;let I=s.getX(R),D=s.getY(R),N=s.getZ(R);I<y&&(y=I),I>_&&(_=I),D<p&&(p=D),D>w&&(w=D),N<M&&(M=N),N>E&&(E=N)}}return c[h+0]!==y||c[h+1]!==p||c[h+2]!==M||c[h+3]!==_||c[h+4]!==w||c[h+5]!==E?(c[h+0]=y,c[h+1]=p,c[h+2]=M,c[h+3]=_,c[h+4]=w,c[h+5]=E,!0):!1}else{let x=h+8,T=o[h+6],y=x+d,p=T+d,M=g,_=!1,w=!1;t?M||(_=t.has(y),w=t.has(p),M=!_&&!w):(_=!0,w=!0);let E=M||_,b=M||w,S=!1;E&&(S=f(x,d,M));let C=!1;b&&(C=f(T,d,M));let A=S||C;if(A)for(let R=0;R<3;R++){let I=x+R,D=T+R,N=c[I],V=c[I+3],z=c[D],B=c[D+3];c[h+R]=N<z?N:z,c[h+R+3]=V>B?V:B}return A}}}function Om(i,t,e,n,s,r,o){ae.setBuffer(i._roots[t]),ff(0,i,e,n,s,r,o),ae.clearBuffer()}function ff(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ae,u=i*2;if(Pe(u,c)){let h=ze(i,l),d=He(u,c);Rm(t,e,n,h,d,s,r,o)}else{let h=je(i);Zn(h,a,n,r,o)&&ff(h,t,e,n,s,r,o);let d=Qe(i,l);Zn(d,a,n,r,o)&&ff(d,t,e,n,s,r,o)}}var K_=["x","y","z"];function zm(i,t,e,n,s,r){ae.setBuffer(i._roots[t]);let o=df(0,i,e,n,s,r);return ae.clearBuffer(),o}function df(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=ae,l=i*2;if(Pe(l,a)){let f=ze(i,c),h=He(l,a);return Im(t,e,n,f,h,s,r)}else{let f=Zl(i,c),h=K_[f],g=n.direction[h]>=0,v,m;g?(v=je(i),m=Qe(i,c)):(v=Qe(i,c),m=je(i));let T=Zn(v,o,n,s,r)?df(v,t,e,n,s,r):null;if(T){let M=T.point[h];if(g?M<=o[m+f]:M>=o[m+f+3])return T}let p=Zn(m,o,n,s,r)?df(m,t,e,n,s,r):null;return T&&p?T.distance<=p.distance?T:p:T||p||null}}var ou=new Ee,so=new on,ro=new on,va=new Dt,km=new Fe,au=new Fe;function Vm(i,t,e,n){ae.setBuffer(i._roots[t]);let s=pf(0,i,e,n);return ae.clearBuffer(),s}function pf(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ae,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),km.set(e.boundingBox.min,e.boundingBox.max,n),s=km),Pe(c,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,g=e.attributes.position,v=ze(i,a),m=He(c,o);if(va.copy(n).invert(),e.boundsTree)return ve(i,r,au),au.matrix.copy(va),au.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:T=>au.intersectsBox(T),intersectsTriangle:T=>{T.a.applyMatrix4(n),T.b.applyMatrix4(n),T.c.applyMatrix4(n),T.needsUpdate=!0;for(let y=v,p=m+v;y<p;y++)if(_e(ro,3*t.resolveTriangleIndex(y),f,h),ro.needsUpdate=!0,T.intersectsTriangle(ro))return!0;return!1}});{let x=Tn(e);for(let T=v,y=m+v;T<y;T++){let p=t.resolveTriangleIndex(T);_e(so,3*p,f,h),so.a.applyMatrix4(va),so.b.applyMatrix4(va),so.c.applyMatrix4(va),so.needsUpdate=!0;for(let M=0,_=x*3;M<_;M+=3)if(_e(ro,M,d,g),ro.needsUpdate=!0,so.intersectsTriangle(ro))return!0}}}else{let u=i+8,f=a[i+6];return ve(u,r,ou),!!(s.intersectsBox(ou)&&pf(u,t,e,n,s)||(ve(f,r,ou),s.intersectsBox(ou)&&pf(f,t,e,n,s)))}}var cu=new Dt,mf=new Fe,_a=new Fe,J_=new U,$_=new U,j_=new U,Q_=new U;function Gm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),mf.set(t.boundingBox.min,t.boundingBox.max,e),mf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=vn.getPrimitive(),d=vn.getPrimitive(),g=J_,v=$_,m=null,x=null;s&&(m=j_,x=Q_);let T=1/0,y=null,p=null;return cu.copy(e).invert(),_a.matrix.copy(cu),i.shapecast({boundsTraverseOrder:M=>mf.distanceToBox(M),intersectsBounds:(M,_,w)=>w<T&&w<o?(_&&(_a.min.copy(M.min),_a.max.copy(M.max),_a.needsUpdate=!0),!0):!1,intersectsRange:(M,_)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:E=>_a.distanceToBox(E),intersectsBounds:(E,b,S)=>S<T&&S<o,intersectsRange:(E,b)=>{for(let S=E,C=E+b;S<C;S++){let A=w.resolveTriangleIndex(S);_e(d,3*A,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=M,I=M+_;R<I;R++){let D=i.resolveTriangleIndex(R);_e(h,3*D,l,c),h.needsUpdate=!0;let N=h.distanceToTriangle(d,g,m);if(N<T&&(v.copy(g),x&&x.copy(m),T=N,y=R,p=S),N<r)return!0}}}})}else{let w=Tn(t);for(let E=0,b=w;E<b;E++){_e(d,3*E,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=M,C=M+_;S<C;S++){let A=i.resolveTriangleIndex(S);_e(h,3*A,l,c),h.needsUpdate=!0;let R=h.distanceToTriangle(d,g,m);if(R<T&&(v.copy(g),x&&x.copy(m),T=R,y=S,p=E),R<r)return!0}}}}}),vn.releasePrimitive(h),vn.releasePrimitive(d),T===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=T,n.faceIndex=y,s&&(s.point?s.point.copy(x):s.point=x.clone(),s.point.applyMatrix4(cu),v.applyMatrix4(cu),s.distance=v.sub(s.point).length(),s.faceIndex=p),n)}function Hm(){return typeof SharedArrayBuffer<"u"}var Ma=new ae.constructor,lu=new ae.constructor,ps=new fs(()=>new Ee),oo=new Ee,ao=new Ee,gf=new Ee,xf=new Ee,yf=!1;function Wm(i,t,e,n){if(yf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");yf=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new Dt().copy(e).invert();for(let u=0,f=s.length;u<f;u++){Ma.setBuffer(s[u]),c=0;let h=ps.getPrimitive();ve(0,Ma.float32Array,h),h.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(lu.setBuffer(r[d]),o=ui(0,0,e,l,n,a,c,0,0,h),lu.clearBuffer(),c+=r[d].length,!o);d++);if(ps.releasePrimitive(h),Ma.clearBuffer(),a+=s[u].length,o)break}return yf=!1,o}function ui(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let f,h;u?(f=lu,h=Ma):(f=Ma,h=lu);let d=f.float32Array,g=f.uint32Array,v=f.uint16Array,m=h.float32Array,x=h.uint32Array,T=h.uint16Array,y=i*2,p=t*2,M=Pe(y,v),_=Pe(p,T),w=!1;if(_&&M)u?w=s(ze(t,x),He(t*2,T),ze(i,g),He(i*2,v),c,o+t,a,r+i):w=s(ze(i,g),He(i*2,v),ze(t,x),He(t*2,T),a,r+i,c,o+t);else if(_){let E=ps.getPrimitive();ve(t,m,E),E.applyMatrix4(e);let b=je(i),S=Qe(i,g);ve(b,d,oo),ve(S,d,ao);let C=E.intersectsBox(oo),A=E.intersectsBox(ao);w=C&&ui(t,b,n,e,s,o,r,c,a+1,E,!u)||A&&ui(t,S,n,e,s,o,r,c,a+1,E,!u),ps.releasePrimitive(E)}else{let E=je(t),b=Qe(t,x);ve(E,m,gf),ve(b,m,xf);let S=l.intersectsBox(gf),C=l.intersectsBox(xf);if(S&&C)w=ui(i,E,e,n,s,r,o,a,c+1,l,u)||ui(i,b,e,n,s,r,o,a,c+1,l,u);else if(S)if(M)w=ui(i,E,e,n,s,r,o,a,c+1,l,u);else{let A=ps.getPrimitive();A.copy(gf).applyMatrix4(e);let R=je(i),I=Qe(i,g);ve(R,d,oo),ve(I,d,ao);let D=A.intersectsBox(oo),N=A.intersectsBox(ao);w=D&&ui(E,R,n,e,s,o,r,c,a+1,A,!u)||N&&ui(E,I,n,e,s,o,r,c,a+1,A,!u),ps.releasePrimitive(A)}else if(C)if(M)w=ui(i,b,e,n,s,r,o,a,c+1,l,u);else{let A=ps.getPrimitive();A.copy(xf).applyMatrix4(e);let R=je(i),I=Qe(i,g);ve(R,d,oo),ve(I,d,ao);let D=A.intersectsBox(oo),N=A.intersectsBox(ao);w=D&&ui(b,R,n,e,s,o,r,c,a+1,A,!u)||N&&ui(b,I,n,e,s,o,r,c,a+1,A,!u),ps.releasePrimitive(A)}}return w}var uu=new Fe,Xm=new Ee,t2={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ba=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Xl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new ie(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...t2,[Xl]:!1},e),e.useSharedArrayBuffer&&!Hm())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Xl]||(xm(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ee))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?Bm:Cm)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let f=s[a+6],h=r[l+14];t(c,u,new Float32Array(n,a*4,6),f,h)}else{let f=a+32/4,h=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(f,c+1),o(h,c+1))}}}raycast(t,e=kn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,f=c?e.side:e,h=this.indirect?Om:Dm;for(let d=0,g=r.length;d<g;d++){let v=l?e[u[d].materialIndex].side:f,m=a.length;if(h(this,d,v,t,a,n,s),l){let x=u[d].materialIndex;for(let T=m,y=a.length;T<y;T++)a[T].face.materialIndex=x}}return a}raycastFirst(t,e=kn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,f=a?e.side:e,h=this.indirect?zm:Lm;for(let d=0,g=r.length;d<g;d++){let v=c?e[u[d].materialIndex].side:f,m=h(this,d,v,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Vm:Nm;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=vn.getPrimitive(),n=this.indirect?Pm:Em,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let f=o;o=(h,d,g,v,m)=>f(h,d,g,v,m)?!0:n(h,d,this,a,g,v,e)}else o||(a?o=(f,h,d,g)=>n(f,h,this,a,d,g,e):o=(f,h,d)=>d);let c=!1,l=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(c=_m(this,f,r,o,s,l),c)break;l+=d.byteLength}return vn.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=vn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let v=this.resolveTriangleIndex(g);_e(o,v*3,a,c)}:g=>{_e(o,g*3,a,c)},u=vn.getPrimitive(),f=t.geometry.index,h=t.geometry.attributes.position,d=t.indirect?g=>{let v=t.resolveTriangleIndex(g);_e(u,v*3,f,h)}:g=>{_e(u,g*3,f,h)};if(r){let g=(v,m,x,T,y,p,M,_)=>{for(let w=x,E=x+T;w<E;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let b=v,S=v+m;b<S;b++)if(l(b),o.needsUpdate=!0,r(o,u,b,w,y,p,M,_))return!0}return!1};if(s){let v=s;s=function(m,x,T,y,p,M,_,w){return v(m,x,T,y,p,M,_,w)?!0:g(m,x,T,y,p,M,_,w)}}else s=g}return Wm(this,t,e,s)}intersectsBox(t,e){return uu.set(t.min,t.max,e),uu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>uu.intersectsBox(n),intersectsTriangle:n=>uu.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Gm:Fm)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return Mm(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ve(0,new Float32Array(n),Xm),t.union(Xm)}),t}};var qm=`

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
`;var Ym=`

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
`;var Aw=`
	${qm}
	${Ym}
`;var n2=(...i)=>new U(...i),Zm=i=>Math.atan2(Math.sin(i),Math.cos(i)),Sa=(i,t)=>i*i+t*t<449.9**2,$s=.76;function Km(i,t){let e=new Float32Array(3*i.reduce((h,d)=>h+d.attributes.position.count,0)),n=new Uint32Array(i.reduce((h,d)=>h+d.index.count,0)),s=0,r=0;for(let h of i){let d=h.attributes.position;for(let g=0;g<d.count;g++){let v=3*(s+g);e[v]=d.getX(g),e[v+1]=d.getY(g)-t,e[v+2]=d.getZ(g)}for(let g of h.index.array)n[r++]=s+g;s+=d.count}let o=new se;o.setAttribute("position",new ie(e,3)),o.setIndex(new ie(n,1));let a=new ba(o),c=new es;function l(h,d,g,v,m,x,T){c.origin.set(h,d,g),c.direction.set(v,m,x).normalize();let y=a.raycastFirst(c,fe,.001,T);return y&&y.face.normal.dot(c.direction)>0&&y.face.normal.negate(),y}function u(h,d,g){let v=l(h,g,d,0,-1,0,g+.1);return v&&v.face.normal.y>.58?Math.max(0,v.point.y):0}function f(h,d,g,v,m,x){let T=l(h,d,g,v,0,m,x);return!T||Math.abs(T.face.normal.y)>.62?null:(T.n=T.face.normal.clone().setY(0).normalize(),T)}return{cast:l,floor:u,facade:f}}function Jm(i,t,e,n){let{cast:s,floor:r,facade:o}=t;function a(){Object.assign(i,{mode:"walk",y:0,vy:0,vx:0,vz:0,lock:0,normal:n2(),boost:0,brake:!1,gripAngle:0,ledge:null,bank:0})}function c(v){let m=v.n;return Sa(v.point.x+m.x*$s,v.point.z+m.z*$s)?(i.x=v.point.x+m.x*$s,i.z=v.point.z+m.z*$s,i.normal.copy(m),i.y=Math.max(.88,i.y+.48),i.vy=i.vx=i.vz=i.boost=i.gripAngle=0,i.mode="climb",i.yaw=Math.atan2(-m.x,m.z),i.pitch=.06,!0):!1}function l(v){let m=i.normal;i.mode="air",i.lock=.45,i.vy=v?5.3:0,i.vx=m.x*(v?6:1.9),i.vz=m.z*(v?6:1.9),i.yaw=Math.atan2(m.x,-m.z),i.y=Math.max(0,i.y-.42)}function u(v,m,x){if(m){i.mode==="climb"?l(!1):i.mode==="glide"&&(i.mode="air");return}v&&(i.mode==="walk"?(i.mode="air",i.vy=5.2):i.mode==="air"?i.mode="glide":i.mode==="climb"&&(x<-.35?l(!0):i.boost<=0&&(i.boost=.34)))}function f(v,m,x,T){let y=i.normal,p=y.z,M=-y.x,_=m*T*.68,w=x*T+(i.boost>0?9:0);if(i.boost=Math.max(0,i.boost-v),Math.abs(_)+Math.abs(w)<.01)return;let E=i.x+p*_*v,b=i.z+M*_*v,S=i.y+w*v;if(!Sa(E,b))return;if(w<0&&S<=.88){i.y=0,i.mode="walk",i.lock=.38;return}if(w<0){let A=r(E,b,i.y+.1);if(A>0&&S<A+.86){i.y=A,i.mode="walk",i.lock=.3;return}}let C=o(E,S,b,-y.x,-y.z,1.26);if(C&&y.dot(C.n)>.55){let A=C.point.x+C.n.x*$s,R=C.point.z+C.n.z*$s;if(!Sa(A,R))return;i.x=A,i.z=R,i.y=S,i.gripAngle+=Zm(Math.atan2(_,w)-i.gripAngle)*Math.min(1,v*11),i.yaw+=Zm(Math.atan2(-C.n.x,C.n.z)-Math.atan2(-y.x,y.z)),y.copy(C.n);return}if(!(w<=0))for(let A of[1.85,1.45,2.3,1.04,.92]){let R=i.x-y.x*A,I=i.z-y.z*A;if(!Sa(R,I))continue;let D=r(R,I,S+1.1);if(!(D<.5||Math.abs(D-S)>1.05)&&![-.25,.25].some(N=>Math.abs(r(R+N*p,I+N*M,D+.3)-D)>.35)&&!s(R,D+.05,I,0,1,0,1.15)){i.mode="mantle",i.ledge={x:i.x,y:i.y,z:i.z,px:R,pz:I,top:D,t:0},i.boost=0;return}}}function h(v){let m=i.ledge,x=m.t=Math.min(1,m.t+v/.53),T=Vt.smoothstep(x,.26,1);i.x=Vt.lerp(m.x,m.px,T),i.z=Vt.lerp(m.z,m.pz,T),i.y=Vt.lerp(m.y,m.top,x)+.86*Math.sin(Math.PI*x),i.heading=Math.atan2(i.normal.z,-i.normal.x),x>=1&&(i.mode="walk",i.pitch=.29,i.lock=.1,i.brake=!0,i.vx=i.vz=0)}function d(v,m,x,T){if(i.lock=Math.max(0,i.lock-v),i.mode==="mantle"){h(v);return}if(i.mode==="climb"){f(v,m,x,3.8+T*.61);return}if(i.brake&&i.mode==="walk"&&x>.15)return;i.brake=!1;let y=i.mode==="glide",p=i.mode==="walk";y&&(i.yaw+=m*v*1.65),i.bank=Vt.damp(i.bank,y?-m*.32:0,6,v);let M=Math.sin(i.yaw),_=Math.cos(i.yaw),w=y?M*(10.5+3*x):T*(m*_+x*M),E=y?-_*(10.5+3*x):T*(m*M-x*_),b=p?1:1-Math.exp(-v*(i.lock>0?1.6:y?7:9));i.vx+=(w-i.vx)*b,i.vz+=(E-i.vz)*b;let S=Math.hypot(i.vx,i.vz),C=i.vx*v,A=i.vz*v;if(S>.01){let N=i.vx/S,V=i.vz/S,z=o(i.x,i.y+.52,i.z,N,V,$s+S*v+.23);if(z){let B=-(N*z.n.x+V*z.n.z);if(!i.lock&&B>.32&&(y||x>.12||p)&&c(z))return;B>0&&(C+=z.n.x*B*S*v,A+=z.n.z*B*S*v)}}if(p&&i.y===0){e(C,A);return}let R=i.x+C,I=i.z+A;Sa(R,I)&&(i.y>1.15||n(R,I,.34))&&(i.x=R,i.z=I),y?i.vy=i.vy<-1.65?Vt.damp(i.vy,-1.65,12,v):Math.max(-1.65,i.vy-10.5*v):p||(i.vy=Math.max(-27,i.vy-10.5*v));let D=r(i.x,i.z,i.y+(p?.38:.08));if(p&&i.y-D>.44){i.mode="air",i.vy=0;return}!p&&i.vy>0&&s(i.x,i.y+.93,i.z,0,1,0,.14+i.vy*v)&&(i.vy=0),i.y+=i.vy*v,(p||i.y<=D&&i.vy<=0)&&(i.y=D,i.vy=0,i.mode="walk")}function g(v,m,x,T,y,p){let M=Math.max(1,Math.hypot(m,x));u(y,p,x);let _=Math.ceil(v*100);for(let w=0;w<_;w++)d(v/_,m/M,x/M,T)}return a(),{reset:a,update:g}}function $m(i){let t=new oe,e=new se,n=10,s=16,r=4,o=s*r,a=n+1,c=Array.from({length:(o+1)*a},()=>new U),l=[14707015,16762752,16771001,16762752,16762752,14707015,16771001,2515310].map(S=>new Et(S)),u=[],f=[],h=[];for(let S=0;S<s;S++){let C=l[S<8?7-S:S-8];for(let A=0;A<=r;A++)for(let R=0;R<=n;R++){let I=h.length;h.push((S*r+A)*a+R);let D=(A===0||A===r?.86:1)*(R===n?.81:1);u.push(C.r*D,C.g*D,C.b*D),A<r&&R<n&&f.push(I,I+1,I+a,I+1,I+a+1,I+a)}}let d=new Gt(new Float32Array(h.length*3),3).setUsage(Pl);e.setIndex(f),e.setAttribute("position",d),e.setAttribute("color",new Gt(u,3));let g=new Le({vertexColors:!0,side:fe,roughness:.8});g.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += .21 * diffuseColor.rgb;")};let v=new Nt(e,g);v.frustumCulled=!1,t.add(v);let m=new Dn(new Je(1,1,1,7),new Le({color:2699329}),o+9*n+8);m.instanceMatrix.setUsage(Pl),m.frustumCulled=!1,t.add(m);let x=new U,T=new U,y=new U(0,1,0),p=new xn,M=new Dt,_=new U,w=0;function E(S,C,A){x.lerpVectors(S,C,.5),T.subVectors(C,S),_.set(A,T.length(),A),p.setFromUnitVectors(y,T.normalize()),m.setMatrixAt(w++,M.compose(x,p,_))}let b=new U;return t.userData.open=0,t.userData.update=(S,C,A)=>{if(t.visible=S>0,t.userData.open=S,!t.visible)return;let R=1-(1-S)**3,I=S*(1+.11*Math.sin(Math.PI*S));for(let D=0;D<=o;D++){let N=2*D/o-1,V=Math.abs(N),z=.045*Math.sin(D*Math.PI/r)**2;for(let B=0;B<=n;B++){let W=B/n,F=Math.sin(W*Math.PI),G=.026*Math.sin(C*6.7-3.2*W+N*2.1)+.014*Math.sin(C*11-4*V);c[D*a+B].set(-.09+(.82-.55*V-(1.35-.67*V)*W)*R-.23*V*(1-S),.79+.76*R-.55*V*V*I+(.15+z)*F*S+V*S*(G*(.45+W)-.16*A*N),N*(.052+2.188*I))}}for(let D=0;D<h.length;D++){let N=c[h[D]];d.setXYZ(D,N.x,N.y,N.z)}d.needsUpdate=!0,e.computeVertexNormals(),w=0;for(let D=0;D<o;D++)E(c[D*a],c[(D+1)*a],.019*R);for(let D=0;D<=o;D+=8)for(let N=0;N<n;N++){let V=D*a+N;E(c[V],c[V+1],.008*R)}for(let D of[-1,1])for(let N of[0,n])for(let V of[8,28])b.set(N?-.24:.23,.62,.185*D),E(b,c[(32+D*V)*a+N],.009*R);m.instanceMatrix.needsUpdate=!0},i.add(t),t.visible=!1,t}var i2=[3684166,7697794,10525593,12959661,5724007,5525594].map(i=>new Et(i)),s2=new Qt({uniforms:{colors:{value:i2}},vertexShader:`
 attribute vec3 foot,dimensions,axis;
 uniform vec3 colors[6];
 varying vec3 tint;
 varying vec2 st;
 varying float fan;
 void main(){
  vec3 v=position*dimensions;
  vec3 N=vec3(axis.x,0.,axis.y);
  vec3 R=vec3(axis.y,0.,-axis.x);
  vec3 norm=R*normal.x+N*normal.z+vec3(0.,normal.y,0.);
  vec3 p=foot+v.x*R+vec3(0.,v.y,0.)+N*v.z;
  float dist=length(cameraPosition-(modelMatrix*vec4(p,1.)).xyz);
  p-=N*smoothstep(78.,128.,dist)*.83;
  float light=max(0.,dot(norm,vec3(-.94,.31,.08)));
  vec3 c=colors[int(axis.z)];
  tint=sqrt(c)*(.65+normal.y*.23)*mix(vec3(.78,.81,1.),vec3(1.6,1.08,.84),light)+vec3(.03,.018,.068);
  tint=mix(tint,vec3(.55,.38,.55),1.-exp(-dist*.0019));
  fan=axis.z>4.5&&normal.z>.9?1.:0.;
  st=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 varying vec3 tint;varying vec2 st;varying float fan;
 void main(){
  vec3 col=tint;
  if(fan>.5){
   vec2 q=(st-.5)*vec2(1.47,1.);
   float r=length(q+vec2(.18,0.));
   float grille=.5+.5*cos(r*128.);
   float disk=1.-smoothstep(.38,.42,r);
   col*=mix(1.8,.58+.38*grille+.45*step(r,.086),disk);
   if(q.x>.34&&q.y>.06&&q.y<.32)col*=vec3(.42,.57,.68);
  }
  gl_FragColor=vec4(col,1.);
 }`});function jm(i,t,e){let n=new Map,{towerUV:s,streetUV:r}=t.attributes;for(let a of e){let A=function(V,z,B,W,F,G,Y){let $=h+B;C.push((f+V)*g+$*d-w,z-74,$*g-(f+V)*d-E,W,F,G,d,g,Y)},{width:c,low:l,high:u,left:f,offset:h,x:d,z:g,pitch:v,base:m,bay:x,seed:T,type:y}=a,p=u-l;if(a.slope>.006||y===8||p<5||c<2.3||c>82||Math.abs(a.area/(c*p)-1)>.006||a.tris.some(V=>s?.getZ(V)||r?.getZ(V)))continue;let M=(f+c*.5)*g+h*d,_=h*g-(f+c*.5)*d;if(Math.hypot(M,_)>465)continue;let w=Math.round(M/90)*90,E=Math.round(_/90)*90,b=w*1e4+E,S=Math.max(l+.08,m+2*v);if(S>u-.8)continue;let C=n.get(b);C||n.set(b,C=[]);let R=c/2,I=T%2?1:0,D=y===1||y===6||y===5,N=y===3||y===0&&T%3===1;if(N)for(let V=0;V<=a.cols;V++)A(x*V,(S+u)/2,.078,.094,u-S,y===3?.37:.195,I+1);if(D){A(.13,(S+u)/2,.086,.093,u-S,.12,2);for(let V=S+.5;V<u;V+=v)A(.13,V,.078,.151,.06,.19,I)}A(R,u-.1,.053,c,.14,.21,I);for(let V=Math.ceil((S-m-.09)/v);m+(V+.5)*v<u;V++){let z=m+v*V;if((y===7||y===4||y===2||N)&&(A(R,z+.07,.086,c,.135,y===4?.48:.31,I),y===7&&A(R,z+.19,.13,c,.026,.34,2)),y===5){A(R,z+.13,.22,c,.17,.6,2),A(R,z+1.22,.486,c,.051,.065,1);for(let B=0;B<=a.cols;B++)A(B*x,z+.68,.48,.053,1.08,.06,I);for(let B=1;B<=3;B++)A(R,z+.26+B*.2,.486,c,.028,.045,1)}if(D&&y!==5&&c>3.5&&(T+7*V)%5<3){let B=T%2?.76:c-.63;A(B,z+.422,.22,.82,.56,.353,5),A(B,z+.117,.21,.94,.061,.48,I),A(B,z+.331,.035,.97,.64,.04,0)}}}let o=new ee;for(let[a,c]of n){if(!c.length)continue;let l=new Xo;l.index=o.index,l.attributes={...o.attributes};let u=new qo(new Float32Array(c),9);for(let[g,v]of["foot","dimensions","axis"].entries())l.setAttribute(v,new Vn(u,3,3*g));l.instanceCount=c.length/9,l.boundingSphere=new ii(new U(0,25,0),139);let f=new Nt(l,s2),h=new Bo,d=Math.round(a/1e4);h.position.set(d,74,a-d*1e4),h.addLevel(f,0),h.addLevel(new oe,205),i.add(h)}}async function Qm(){let i=await fetch("city-7af5f95487a4.bin");if(!i.ok)throw Error("city "+i.status);let t=new Uint8Array(12175261),e=i.body.getReader(),n=document.getElementById("loading"),s=0;for(;;){let{done:c,value:l}=await e.read();if(c)break;t.set(l,s),s+=l.length,n.textContent="\u6E0B\u8C37\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u3000"+Math.floor(100*s/t.length)+"%"}if(s!==t.length)throw Error("incomplete city");let r=new DataView(t.buffer);s=0;function o(){let c=r.getUint32(s,!0);s+=4;let l=s;if(s+=c,s>t.length)throw Error("bad tile");return c?t.subarray(l,s):null}let a=[];for(;s<t.length;)a.push([o(),o(),o()]);return[a,null,null,"ground.png"]}async function t0(i,t){let e=URL.createObjectURL(new Blob([t],{type:"image/webp"}));try{return await i.loadAsync(e)}finally{URL.revokeObjectURL(e)}}function e0(){let i=(...B)=>new U(...B),t=B=>new Et(B),e=new oe,n=[],s=new Map,r=(B,W,F,G,Y)=>{let $=new oe;return $.position.set(F,G,Y),$.name=W,B.add($),$},o=r(e,"head",.389,.817,0),a=new Le({vertexColors:!0,roughness:.94,side:fe}),c=new Le({vertexColors:!0,roughness:1,side:fe});c.onBeforeCompile=B=>{B.fragmentShader=B.fragmentShader.replace("#include <normal_fragment_begin>",Zt.normal_fragment_begin.replace("normal *= faceDirection;",""))};let l=(B,W=.65,F=0)=>new Le({color:B,roughness:W,metalness:F}),u=l(1445655,.33),f=l(6762774,.23),h=l(2103581,.46),d=l(11343660),g=l(16166723,.3,.55),v=l(12477546),m=t(16772564),x=t(11162665),T=t(13533502),y=t(7943452),p=8231,M=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,_=(B,W,F)=>Vt.smoothstep(B,W,F);function w(B,W,F,G=0,Y=0,$=0){let nt=new Nt(W,F);return nt.position.set(G,Y,$),B.add(nt),nt}function E(B,W,F,G,Y,$,nt,H,J=0){let st=w(B,new pi(1,24,16),W,F,G,Y);return st.scale.set($,nt,H),st.rotation.z=J,st}function b(B,W,F,G){return w(B,new Ps(new Ni(F.map(Y=>i(...Y))),24,G,8),W)}function S(B,W,F,G=.012,Y=i(-1,-.5,0),$=1){let nt=new Ni(W.map(([P,K,,,it=0])=>i(K,P,it)),!1,"catmullrom",.4),H=new Ni(W.map(([,,P,K])=>i(P,0,K)),!1,"catmullrom",.4),J=B.name!=="tail_01",st=[],ft=[],dt=[],_t=J?44:32,Ht=W.length*(J?5:4);for(let P=0;P<=Ht;P++){let K=nt.getPoint(P/Ht),it=H.getPoint(P/Ht);for(let ot=0;ot<_t;ot++){let et=ot*Math.PI*2/_t,Ct=K.x+Math.cos(et)*it.x,ct=K.z+Math.sin(et)*it.z;st.push(Ct,K.y,ct);let Mt=(typeof F=="function"?F(Ct,K.y,ct):F).clone().multiplyScalar(.94+.12*M());if(ft.push(Mt.r,Mt.g,Mt.b),P<Ht){let wt=P*_t+ot,at=P*_t+(ot+1)%_t;dt.push(wt,wt+_t,at,at,wt+_t,at+_t)}}}let k=new se;k.setIndex(dt),k.setAttribute("position",new Gt(st,3)),k.setAttribute("color",new Gt(ft,3)),k.computeVertexNormals(),s.has(B)||s.set(B,{skin:[],v:[],n:[],c:[]});let jt=s.get(B);if(jt.skin.push(k),!G)return;let Ut=k.attributes.position,Lt=k.attributes.normal,mt=i(),ue=i(),St=i(),Wt=i(),ge=i(),Me=i(),O=i();for(let P=0;P<dt.length;P+=3){let K=dt[P],it=dt[P+1],ot=dt[P+2];mt.fromBufferAttribute(Ut,K),ue.fromBufferAttribute(Ut,it).sub(mt),St.fromBufferAttribute(Ut,ot).sub(mt);let et=Math.floor(ue.clone().cross(St).length()*5200*$+M());for(let Ct=0;Ct<et;Ct++){let ct=M(),Mt=M();ct+Mt>1&&(ct=1-ct,Mt=1-Mt),Wt.copy(mt).addScaledVector(ue,ct).addScaledVector(St,Mt),ge.fromBufferAttribute(Lt,K).multiplyScalar(1-ct-Mt),ge.addScaledVector(O.fromBufferAttribute(Lt,it),ct).addScaledVector(O.fromBufferAttribute(Lt,ot),Mt).normalize();let wt=typeof Y=="function"?Y(Wt):Y;Me.copy(wt).addScaledVector(ge,-wt.dot(ge)).normalize().multiplyScalar(.8).addScaledVector(ge,.48+M()*.52),O.crossVectors(ge,Me).normalize().multiplyScalar(.001+.0026*M()),Me.add(i(M()-.5,M()-.5,M()-.5).multiplyScalar(.5)).multiplyScalar(G*(.6+.86*M()));let at=new Et().fromArray(ft,K*3).multiplyScalar(.78+.39*M());for(let yt of[-1,1,0]){let Bt=yt===0,Rt=Wt.clone().addScaledVector(O,yt).addScaledVector(Me,Bt?1:-.09);jt.v.push(Rt.x,Rt.y,Rt.z),jt.n.push(ge.x,ge.y,ge.z);let gt=Bt?1.22:1;jt.c.push(at.r*gt,at.g*gt,at.b*gt)}}}}function C(B,W,F,G,Y,$,nt,H,J=.009,st){S(B,Array.from({length:9},(ft,dt)=>{let _t=dt*Math.PI/8;return[G-nt*Math.cos(_t),F,$*Math.sin(_t),H*Math.sin(_t),Y]}),W,J,st)}S(e,[[.316,.203,.01,.01],[.36,.145,.23,.122],[.414,.032,.417,.159],[.5,-.01,.502,.198],[.635,-.006,.513,.205],[.73,-.01,.46,.172],[.77,.04,.32,.08],[.79,.21,.01,0]],(B,W,F)=>T.clone().lerp(x,_(W,.45,.7)).lerp(y,.48*_(W,.65,.78)).lerp(m,1-_(W,.41+.28*B,.485+.24*B)),.021),S(e,[[.35,.32,.03,.02],[.45,.3,.124,.126],[.62,.305,.185,.208],[.75,.316,.193,.211],[.87,.372,.17,.184],[.98,.425,.125,.144],[1.035,.46,.01,.01]],(B,W,F)=>T.clone().lerp(x,.55).lerp(m,_(B,.296+.31*(W-.6),.38+.33*(W-.6))),.029,i(-.4,-1,0)),S(o,[[-.055,.095,.024,.02],[-.026,.087,.123,.116],[.028,.084,.178,.189],[.098,.082,.197,.21],[.174,.075,.19,.197],[.237,.068,.155,.163],[.274,.064,.117,.126],[.298,.062,.012,.012]],(B,W,F)=>T.clone().lerp(x,.56*_(W,.055,.264)).lerp(m,(1-_(W,.035+.37*Math.abs(F),.078+.36*Math.abs(F)))*_(B,-.063,.094)),.016,B=>i(-.6,-.7,B.z*4),2);for(let B of[-1,1]){let W=r(o,B>0?"ear_l":"ear_r",.046,.202,B*.124);S(W,[[0,0,.074,.086],[.062,.001,.064,.079,.012*B],[.137,.014,.045,.056,.025*B],[.202,.035,.022,.025,.039*B],[.218,.039,.002,.002,.039*B]],(G,Y,$)=>x.clone().lerp(y,_(Y,.1,.22)*.82),.009,i(-.2,1,B*.35),2),S(W,[[.061,.063,.005,.035,.012*B],[.089,.062,.009,.049,.016*B],[.16,.054,.009,.025,.031*B],[.196,.053,.002,.002,.039*B]],t(7815223),.005,i(0,1,0));let F=r(o,"eye",.234,.147,.106*B);F.rotation.y=-B*.54,n.push(F),E(F,u,0,0,0,.023,.024,.036).rotation.x=-B*.22,E(F,f,.012,0,0,.014,.019,.023),E(F,u,.018,.002,0,.011,.017,.018),E(F,new $t({color:16775662}),.028,.01,-.005,.005,.005,.005),C(o,m,.218,.193,B*.102,.022,.012,.031,.005),C(o,m,.273,.067,.046*B,.088,.057,.068,.006),b(o,u,[[.352,.046,0],[.34,.026,.062*B],[.301,.021,.098*B],[.25,.04,.119*B]],.005)}C(o,m,.288,.009,0,.071,.028,.084,.005),E(o,u,.317,.022,0,.043,.014,.072),E(o,v,.345,.009,0,.029,.012,.035,-.43),C(o,T,.266,.116,0,.072,.046,.06,.005),E(o,h,.35,.099,0,.044,.035,.057,-.14);for(let B of[-1,1])E(o,u,.387,.103,B*.024,.009,.009,.012);b(o,h,[[.382,.087,0],[.367,.066,0],[.356,.043,0]],.003);let A=r(e,"collar",.35,.784,0);A.rotation.z=-.38;for(let[B,W,F]of[[0,.032,d],[-.026,.008,g],[.026,.008,g]]){let G=w(A,new Dr(.201,W,12,48),F,0,B,0);G.rotation.x=Math.PI/2,G.scale.x=.96}E(A,g,.21,-.054,0,.012,.05,.047);for(let B of[-1,1]){for(let W=0;W<3;W++)E(A,g,(W-1)*.067,0,B*(W===1?.231:.219),.009,.009,.007);for(let W=0;W<3;W++)b(o,l(7619368),[[.326,.074-W*.011,.088*B],[.305,.069-W*.014,.127*B],[.267,.06-W*.017,.162*B]],72e-5)}let R=l(4533553,.87),I=w(A,new Dr(.036,.004,6,24),d,.222,-.054,0);I.rotation.y=Math.PI/2;for(let B of[-1,1])for(let W of[!0,!1]){let F=(W?"f":"h")+(B>0?"l":"r"),G=r(e,F+"_upper",W?.297:-.326,.585,B*.127),Y=r(G,F+"_lower",W?-.027:.038,-.265,0),$=r(Y,F+"_paw",W?.034:-.076,-.263,0);S(G,W?[[-.306,-.025,.03,.031],[-.26,-.027,.062,.059],[-.162,-.043,.084,.075],[-.024,0,.123,.095],[.086,-.013,.101,.068],[.14,-.03,.01,.01]]:[[-.31,.03,.035,.04],[-.26,.038,.084,.066],[-.14,.013,.138,.097],[.005,-.012,.164,.112],[.102,-.008,.132,.084],[.17,0,.01,.01]],(H,J)=>T.clone().lerp(m,1-_(J,-.27,-.155)).lerp(x,_(J,-.08,.14)),.013,i(-.2,-1,0)),C(G,W?T:x,-.018,.009,B*.039,W?.106:.135,W?.103:.122,.069,.014,i(-.46,-1,B*.1));let nt=W?.034:-.076;S(Y,[[-.29,nt,.025,.024],[-.241,nt,.045,.044],[-.142,W?.012:-.077,.047,.047],[-.105,W?.01:-.07,.051,.05],[-.03,0,.06,.057],[.044,0,.03,.03]],m,.008,i(0,-1,0)),C($,m,.019,-.008,0,.079,.047,.061,.004),E($,R,.013,-.049,0,.036,.008,.038);for(let H=-1;H<=1;H++){let J=.078-.012*Math.abs(H);E($,l(16573630),J,-.025,H*.033,.04,.028,.022),E($,R,J,-.051,H*.033,.018,.005,.013)}}let D=r(e,"tail_01",-.392,.62,0),N=new Ni([i(0,0,0),i(-.146,.125,.022),i(-.129,.28,.085),i(-.026,.374,.142),i(.091,.345,.179),i(.146,.236,.208),i(.097,.168,.222),i(.036,.205,.231)]);for(let B=0;B<24;B++){let W=B/23,F=N.getPoint(W),G=(.071+.019*Math.sin(W*3.14))*(1-.55*_(W,.78,1));C(D,(Y,$,nt)=>T.clone().lerp(m,Math.max(_(W,.46,.93),1-_(Y,F.x-.06,F.x+.02))),F.x,F.y,F.z,G,G,G*.88,.02,N.getTangent(W))}for(let[B,W]of s){if(w(B,rn(W.skin),a),!W.v.length)continue;let F=new se;for(let[G,Y]of[["position",W.v],["color",W.c],["normal",W.n]])F.setAttribute(G,new Gt(Y,3));w(B,F,c)}let V=e.getObjectByName("ear_l"),z=e.getObjectByName("ear_r");return e.userData.animate=(B,W,F=0,G=0)=>{let Y=1-.95*Math.pow(Math.max(0,Math.sin(B*1.77)),240);for(let $ of n)$.scale.y=Y;o.position.y=.817+.006*Math.sin(B*2.4)*(1-W),o.position.x=.389+.029*F,o.position.y-=.023*G,z.rotation.x=-.075*Math.sin(B*3+.62)**9,V.rotation.z=F*(.49+.053*Math.sin(16*B))-.14*G,z.rotation.z=F*(.47+.061*Math.sin(15.2*B+.8))-.14*G},e}var r2=[[-34.9,-30.6,-58.5,-53.8,20.9],[-36.7,-49.7,-31.3,-44.2,8.9],[-40.4,-51.9,-37.6,-48.7,10.3],[-52.7,-64.4,-41,-53.1,14.9],[-70.6,-58.5,-83.7,-61.5,11.7],[-73.2,-71.5,-69.6,-71,20.6],[-76.2,-72,-73.2,-71.5,17.5],[-79.7,-73.1,-76.5,-71.8,14.4],[-83.7,-61.4,-88,-62.1,7.4],[-84.9,-74.5,-80.2,-72.7,10.8],[-88,-62.3,-94.4,-63.8,15.7],[-95.3,-63.9,-101,-65.4,14.8],[-99.6,-75.1,-94.4,-74.1,14.5],[-101,-65.4,-104.2,-65.8,14.8],[-104.2,-65.8,-106.3,-65,14.8],[-105.2,-77.1,-99.5,-75.8,14.5],[-115.8,-69.7,-130.7,-75,16.8],[-127.3,-86.1,-120.3,-83.2,16.3],[-135.1,-77.7,-142.5,-81.3,15.5],[-138.3,-90.2,-127.8,-86,15.2],[-143.3,-81.4,-152.6,-85.5,15],[-148.4,-94.3,-138.5,-90.4,15.9],[-152.4,-96.6,-149,-95.2,4.7],[-157.1,-86.7,-170,-92.7,24.4],[-159.6,-99.9,-152.6,-97.1,15.1],[-164,-101.6,-160.6,-100.1,20.9],[-181,-108.4,-175.3,-110,7.9],[-182.9,-101.7,-194,-107.2,17.3],[-190.6,-113.1,-181,-108.4,7.9],[-196.1,-108.7,-202,-111.4,9.5],[-202.3,-118.9,-190.7,-113.2,10.5],[-208,-114,-218.4,-119,9],[-210.8,-123.5,-207.4,-123.9,7.6],[-219.4,-119.9,-244.3,-131.4,10.2],[-225.3,-132.6,-222.2,-131.2,9.5],[-256.1,-147.9,-251,-145.3,11.7],[-258.5,-149.1,-256.1,-147.9,10.1],[-240.1,-138.1,-226.2,-131.2,10.9],[-282.6,-159.2,-259.6,-148.3,9.2],[-290.7,-164.1,-284.9,-161.3,18.8],[-301.7,-169.3,-293.4,-165.7,16.2],[-300.8,-157.6,-313.5,-167.3,29.2],[-304,-171.5,-301.3,-170.3,16.2],[-320,-181.1,-306.8,-174.3,5.1],[-257,-135.9,-294.9,-153.7,17.2],[-218.9,-127.7,-210.8,-123.5,7.6]],o2=[[0,"\u5927\u76DB\u5802\u66F8\u5E97",37],[1,"\u73C8\u7432"],[2,"\u8336\u623F"],[3,"THE SMASH",8],[4,"\u904A\u697D\u5834",10,28,10],[5,"\u5370\u5237"],[6,"\u6642\u8A08",38],[7,"\u7518\u5473"],[8,"\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u30B9\u30A4\u30FC\u30C4",3],[9,"\u548C\u98DF",4,13],[10,"\u53E4\u7740",35],[11,"\u58F1\u89D2\u5BB6",1],[12,"GOTCHA",2,5],[13,"\u82B1\u5C4B"],[14,"\u8336",39],[15,"\u6D0B\u54C1\u5E97",36],[16,"ABC MART",11,null,14],[17,"\u9774\u4E0B"],[18,"\u5929\u4E0B\u4E00\u54C1",9],[19,"\u30AB\u30E9\u30AA\u30B1",6,16,6],[20,"\u30EC\u30B3\u30FC\u30C9"],[21,"\u30DE\u30C4\u30E2\u30C8\u30AD\u30E8\u30B7",12,null,7],[22,"\u6642\u8A08\u4FEE\u7406"],[23,"McDonald\u2019s",0,null,6],[24,"\u5199\u771F\u9928"],[25,"\u4E3C",31],[26,"\u30B2\u30FC\u30E0"],[27,"\u697D\u5668",32,null,15],[28,"\u5C45\u9152\u5C4B",null,29],[29,"\u4F0D\u798F\u8ED2",7],[30,"\u96D1\u8CA8"],[31,"\u55AB\u8336\u5E97",34],[32,"\u5BFF\u53F8",30],[33,"\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3"],[34,"\u670D\u98FE"],[35,"\u548C\u725B",17],[36,"\u82B1"],[37,"\u9152\u5834",null,14],[38,"\u96D1\u8CA8",null,33],[39,"\u85AC\u5C40"],[40,"\u773C\u93E1",null,15],[41,"\u548C\u98DF",null,41],[42,"\u5BFF\u53F8\u51E6"],[43,"\u5546\u696D\u30D3\u30EB",null,40],[44,"\u767E\u8CA8\u5E97"],[45,"\u30EC\u30B9\u30C8\u30E9\u30F3"]];function n0(i,t,e){let n=document.createElement("canvas");n.width=3072,n.height=4096;let s=n.getContext("2d"),r=["#652835","#1a3d54","#26342f","#dc402e","#854222","#30234b","#286971","#9b234a","#172238"],o=[],a=[],c=[],l=[],u=(h,d)=>{let g=d%6*512,v=Math.floor(d/6)*256;s.fillStyle=r[d%r.length],s.fillRect(g,v,512,256),s.fillStyle=d%3?"#ffe9c4":"#fff",s.font="bold 88px sans-serif",s.textAlign="center",s.fillText(h,g+256,v+156,457);for(let m of[22,224])s.fillRect(g+14,v+m,484,4)};for(let[h,[d,g,v,m,x=4.25]]of o2.entries()){let S=function(I,D,N,V,z,B,W){let F=new ee(I,D,N).translate(V,z,B).applyMatrix4(b),G=new Et(W),Y=new Float32Array(F.attributes.position.count*3);for(let $=0;$<Y.length;$+=3)G.toArray(Y,$);F.setAttribute("color",new ie(Y,3)),l.push(F)},C=function(I,D,N,V,z,B,W=0,F=!1){let G=new le(I,D).rotateY(W*Math.PI/2).translate(N,V,z).applyMatrix4(b),Y=G.attributes.uv;for(let $=0;$<4;$++)Y.setXY($,(B%6+.012+.976*Y.getX($))/6,(Math.floor(B/6)+.99-.98*Y.getY($))/(F?16:8));(F?c:o).push(G)},[T,y,p,M,_]=r2[d],w=Math.hypot(p-T,M-y),E=-Math.atan2(M-y,p-T),b=new Dt().makeRotationY(E).setPosition((T+p)/2,51.95,(y+M)/2);u(g,h);let A=r[h%r.length],R=Math.min(_-.2,x);if(v!=null&&v!==37&&v!==10){let I=v===30||v===39?2.5:v===0?2.7:v===6||v===12?3.2:.06;C(w-.1,R-I,0,(R+I)/2,.105,v),S(w,.13,.27,0,R,.1,"#252333");for(let D of[-1,1])S(.09,R,.22,D*(w-.1)/2,R/2,.07,"#464252")}else{let I=Math.ceil(w/(5+h%4));for(let D=0;D<I;D++){let N=w/I,V=(D-(I-1)/2)*N;S(N-.03,3.08,.05,V,1.55,.08,h%2?"#211d2b":"#152430");let z=[[12,8,154,72],[144,85,285,147],[7,405,149,444],[166,548,289,583],[333,347,435,426],[445,349,531,427],[13,551,142,581],[43,167,184,222],[153,405,286,442],[311,476,382,578],[174,236,282,286]],[B,W,F,G]=z[(v===37?[2,8,3,5,1,0,7][D%7]:h*7+D*3)%z.length],Y=new le(N-.09,2.76).translate(V,1.44,.13).applyMatrix4(b),$=Y.attributes.uv;for(let H=0;H<4;H++)$.setXY(H,(B+(F-B)*$.getX(H))/600,(G-(G-W)*$.getY(H))/600);a.push(Y);let nt=2+h%4;for(let H=0;H<=nt;H++)S(.07,2.8,.08,V+N*(H/nt-.5),1.42,.17,"#292634");h%2&&S(N,.22,.08,V,.15,.19,A),h%3&&S(N,.045,.08,V,2.36,.17,"#483e42"),S(N-.03,.19,.62,V,2.93,.26,A),S(N-.04,.065,.09,V,2.82,.46,"#ffdf93")}S(w,1.15,.12,0,3.59,.1,A),v===10&&C(w-.25,6.2,0,7.05,.18,10),v===37?C(9,1.55,-10,3.73,.2,37):C(Math.min(w-.12,6.3),1.13,0,3.59,.19,h,0,!0)}if(m!=null||h%3===1&&g.length<=6){let I=w/2-.36,D=Math.min(4.8,_-3.45),N=3.25+D/2;S(.22,D+.12,.99,I,N,.56,A);for(let V of[-1,1])if(m!=null)C(.89,D,I+V*.116,N,.56,m,V);else{let z=h+48,B=z%6*512,W=Math.floor(z/6)*256;s.fillStyle=A,s.fillRect(B,W,512,256),s.fillStyle="#fff1d0";let F=Array.from(g).slice(0,6);s.font="bold 42px sans-serif",F.forEach((G,Y)=>{s.save(),s.translate(B+256,W+145+(Y-(F.length-1)/2)*38),s.scale(9,1),s.fillText(G,0,0),s.restore()}),C(.89,D,I+V*.116,N,.56,z,V,!0)}}}let f=new Ke(n);f.flipY=!1,f.anisotropy=4;for(let[h,d]of[[o,t],[a,e],[c,f],[l,null]]){let g=d?new Qt({uniforms:{art:{value:d}},vertexShader:"varying vec2 st;varying float range;void main(){st=uv;range=distance(position,cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D art;varying vec2 st;varying float range;void main(){vec3 c=texture2D(art,st).rgb;vec3 tint=c*vec3(.96,.82,.86)+vec3(.026,.017,.062)+max(c-.62,0.)*.37;gl_FragColor=vec4(mix(tint,vec3(.55,.38,.55),1.-exp(-range*.0017)),1.);}"}):new $t({vertexColors:!0});i.add(new Nt(rn(h),g))}}var a2=[[157.8,123.8,-.394,59.4,65.3,0,222.2,18,19,4.3],[269,52,-.344,75,39,98.8,184.9,20,20,4.17],[270,54,-.344,87,53,0,99,21,21,5.9],[238,258,.734,51,39,33,181.6,22,23,4.1],[118,287,-.499,69,90,29,183.6,42,43,4.03],[118,287,-.499,76,92,0,32,47,47,5.4],[160,350,.759,66,36,35,94,24,24,3.95],[-28,203,-.403,52,55,39,86,25,25,4.25],[-28,203,-.403,53,56,0,40,44,44,5.5],[-76,96,-.373,63,22,32,100,27,27,4.6],[-85,351,-.36,33,33,80,164,26,26,3.6],[-222,170,-.341,120,33,25,112.4,27,27,4.2]].map(([i,t,e,n,s,r,o,a,c,l])=>({x:i,z:t,w:n,h:s,base:r,top:o,main:a,side:c,pitch:l,c:Math.cos(e),s:Math.sin(e)}));function i0(i,t,e){let n=i.attributes.position,s=new U,r=s.clone(),o=s.clone(),a;for(let c=0;c<n.count;c+=3){s.fromBufferAttribute(n,c),r.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2);let l=(s.x+r.x+o.x)/3,u=(s.z+r.z+o.z)/3,f=(s.y+r.y+o.y)/3-51.95;if(u<10||l>335||l<-295||u>380||f<2)continue;let h=r.sub(s).cross(o.sub(s)).normalize();for(let d of a2){if(f<d.base-.4||f>d.top+(d.main===25?18:10)||Math.abs(l-d.x)>83||Math.abs(u-d.z)>75)continue;let g=(l-d.x)*d.c+(u-d.z)*d.s,v=(u-d.z)*d.c-(l-d.x)*d.s;if(Math.abs(g)>d.w/2+3||Math.abs(v)>d.h/2+3)continue;let m=Math.abs(h.y)>.72;if(m&&f<d.top-10)continue;let x=h.x*d.c+h.z*d.s,T=h.z*d.c-h.x*d.s,y=Math.abs(x)>Math.abs(T);a??=new Float32Array(n.count*4);for(let p=c;p<c+3;p++){let M=n.getX(p)-d.x,_=n.getZ(p)-d.z,w=M*d.c+_*d.s,E=_*d.c-M*d.s;a[4*p]=.5+(y?-Math.sign(x)*E/d.h:Math.sign(T)*w/d.w),a[4*p+1]=(n.getY(p)-51.95-d.base)/(d.top-d.base);let b=y?d.side:d.main;d.main===25&&f>84&&(b=46),a[4*p+2]=m?-d.main:b,a[4*p+3]=d.pitch}break}}a&&(i.setAttribute("towerUV",new ie(a,4)),t.uniforms.towerArt={value:e},t.vertexShader=`attribute vec4 towerUV;varying vec4 tower;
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
   if(id==18.&&p.y>275.){
    vec2 offset=p.xz-vec2(160.1,128.3);
    float panel=dot(offset,vec2(.924,-.383)) + dot(offset,vec2(.383,.924));
    float rib=smoothstep(.05,.14,fract(panel*.59));
    float slat=step(.35,fract(p.y*8.));
    col=vec3(.265,.285,.36)*(.72+.28*slat)*(.56+.44*rib);
    col+=vec3(.38,.27,.21)*step(279.87,p.y)*step(p.y,280.02);
   }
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
    if(border<10.86&&p.y>280.96)col=grass*(.96+.04*step(.5,fract(local.y*.42)));
    else if(abs(p.y-280.98)<.01){
     vec2 boards=local.yx*vec2(5.,.34);
     boards.y+=.333*floor(boards.x);
     vec2 gap=.5-abs(fract(boards)-.5);
     float grain=hash(floor(local.yx*vec2(67.,3.)));
     float joint=min(gap.x,gap.y*14.);
     col=vec3(.63,.46,.335)*(.88+.15*hash(floor(boards))+.075*grain);
     col*=mix(.56,1.,smoothstep(0.,.047,joint+fwidth(boards.x)*.16));
    }
    else {
     vec2 tile=abs(fract(local*.63)-.5);
     float gap=smoothstep(.0,.024,min(tile.x,tile.y));
     col=vec3(.27,.26,.32)*(.76+.24*gap)+.035*turf+.043*hash(floor(local*.63+.5));
     if(abs(p.y-279.84)<.012)col=vec3(.51,.51,.58)*(.7+.3*step(.33,fract(local.y*7.)));
    }
   }
 }
 float fog=1.`))}function s0(i){function t(r,o,a,c){let l=new oe,u=Math.hypot(a-r,c-o);l.position.set((r+a)/2,51.95,(o+c)/2),l.rotation.y=-Math.atan2(c-o,a-r),i.add(l);function f(d,g,v,m,x,T,y){let p=new Nt(new ee(d,g,v),new $t({color:y}));p.position.set(m,x,T),l.add(p)}function h(d,g,v,m,x,T,y){let p=document.createElement("canvas");p.width=1536,p.height=192;let M=p.getContext("2d");M.fillStyle=y,M.fillRect(0,0,1536,192),M.textAlign="center",M.textBaseline="middle",M.font="600 130px sans-serif",M.fillStyle=T,M.shadowBlur=12,M.shadowColor=T,M.fillText(d,768,100,1420);let _=new Ke(p);_.colorSpace=pe,_.anisotropy=8;let w=new Nt(new le(g,v),new $t({map:_}));w.position.set(m,x,.44),l.add(w)}return{beam:f,name:h,width:u}}let e=t(6.5,215.6,-13.1,169.5);e.name("S H I B U Y A   F U K U R A S",22,2.55,12,80.6,"#fffde4","#232639"),e.name("T O K Y U   P L A Z A",18,2.12,3,8.18,"#fff3dd","#282237"),e.beam(21,.42,2.1,3,6.86,1.02,4208201),e.beam(20.95,.115,.16,3,6.73,2.03,16767124);for(let r=-4;r<=4;r++)e.beam(.076,5.68,.13,3+2.25*r,3.55,.25,6378593);for(let r of[11,40,81.98])e.beam(e.width,.21,.32,0,r,.13,4671574);for(let r=-4;r<=4;r++)e.beam(.094,39,.16,r*5.46,60,.12,8749456);let n=t(126.7,231.4,66.8,264);n.name("Shibuya   Sakura   Stage",24,3.45,-11,31.9,"#ffdae8","#462742");for(let r of[33.8,37.4,182.8])n.beam(n.width,.18,.34,0,r,.14,r>100?16772585:16746935);for(let r of[-33.85,33.85])n.beam(.27,145,.3,r,110,.15,9212332);let s=t(104.2,240.9,65.4,257.1);s.name("S A K U R A    S T A G E",17,2.25,-3,8.15,"#ffebf2","#622f50");for(let r=0;r<3;r++)s.beam(s.width,.2,.46,0,6.45+.24*r,.21,[16758477,12477085,7096699][r])}var r0=[[-15.6,-28.3,1.3,-30.3,52.13,2.4,0,[520,159,638,76,719,438,544,456]],[-30,-42.2,-15.6,-28.3,52.13,2.4,5,[403,104,478,16,477,397,398,416]],[1.3,-30.3,5.3,-49.1,52.13,2.4,0,[642,79,692,107,781,439,721,437]],[5.3,-49.1,14.2,-93.5,31.85,3.4,5,[817,219,898,328,906,482,839,470]],[-62,-22,-36.1,-24.9,31.3,2.5,1,[345,376,409,354,406,493,343,495]],[-36.1,-24.9,-34.9,-30.6,28,3,2,[622,184,684,167,717,327,645,347]],[-45.1,54.4,-38.4,20.6,31.4,1.75,2,[209,224,292,199,270,378,175,377]],[-38.4,20.6,-46.8,10.7,31.4,1.75,2,[296,204,413,209,398,379,277,379]],[-46.8,10.7,-62.5,10,31.4,1.75,2,[416,217,454,247,455,372,413,374]],[35.4,-65.2,25.7,-19.3,34.2,3.5,3,[184,339,552,233,545,595,173,539]],[25.7,-19.3,33.6,-11.3,34.2,1.2,3,[554,232,654,224,666,510,556,511]],[33.6,-11.3,49.3,-9.9,42.4,3.5,4,[193,82,404,124,454,562,163,538]],[-40.8,17.9,-46.5,11.2,48.92,31.22,1,[69,80,192,154,181,243,60,182]],[-40.4,30,-40.8,17.9,48.92,31.2,2,[233,149,299,118,287,194,217,219]],[-46.5,11.2,-50.1,14,48.92,31.18,1,[10,56,69,80,60,182,2,142]],[-34.9,-30.6,-42.5,-38.1,28,2,5,[194,236,310,249,304,506,183,497]],[0,0,0,0,49.8,1.7,6,[318,33,483,33,529,969,275,969]],[-172.4,14.6,-132.3,.8,32,1.6,7,[124,220,201,150,207,364,116,368]],[-129.7,-14.2,-135.5,-17,32,1.6,6,[594,403,654,465,718,942,648,917]],[-42.5,-38.1,-46.9,-42.4,20.9,1.4,8,[319,235,340,226,337,390,311,394]],[-46.9,-42.4,-58.5,-53.8,25.8,1.3,9,[2,29,138,174,125,371,2,379]],[-36.7,-49.7,-31.3,-44.2,8.9,1.1,8,[403,252,522,194,526,450,402,451]],[-73.2,-71.5,-69.6,-71,20.6,1,8,[208,276,254,278,249,441,206,441]],[0,0,0,0,1,0,8,[125,191,376,112,377,133,125,211]],[-122.1,-33.5,-108.6,-27.2,31,1.7,7,[439,145,477,53,487,358,452,366]],[-108.6,-27.2,-103.7,-24.9,34.2,1.7,7,[481,42,509,45,537,357,505,361]],[-101.4,-23.3,-96.6,-21.1,30,1.7,7,[514,15,554,13,598,367,553,361]],[-88.6,-22.8,-73,-20,31.3,1.7,7,[579,2,701,3,718,368,622,368]],[-69.6,-71,-66.7,-72.5,20.6,1.1,8,[255,278,285,281,277,443,249,441]],[-57.5,-68.7,-53,-64.3,15.1,1.3,8,[354,219,385,212,386,431,352,435]]],Ta=6,vf=5;var js=r0.map(([i,t,e,n,s,r,o],a)=>{let c=e-i,l=n-t,u=Math.hypot(c,l);return{x:i,z:t,top:s,base:r,source:o,i:a,len:u,ax:c/u,az:l/u}});js.push({...js[21],x:-52.6,z:-64.4,ax:.716,az:.698,len:16.2,top:15});function o0(i,t,e){let n=i.attributes.position,s=new Float32Array(n.count*4),r=new U,o=new U,a=new U,c=0;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1),a.fromBufferAttribute(n,l+2);let u=(r.x+o.x+a.x)/3,f=(r.z+o.z+a.z)/3;if(u<-175||u>70||f>56||f<-96)continue;let h=o.sub(r).cross(a.sub(r)).normalize();if(Math.abs(h.y)>.24)continue;let d,g=1/0;for(let w of js){if(!w.len)continue;let E=Math.abs((u-w.x)*w.az-(f-w.z)*w.ax),b=(u-w.x)*w.ax+(f-w.z)*w.az,S=Math.abs(h.x*w.az-h.z*w.ax);b<-.3||b>w.len+.3||E>.48||S<.987||E>g||(d=w,g=E)}let v=(n.getY(l)+n.getY(l+1)+n.getY(l+2))/3-51.95;if(!d&&u>26&&u<33.6&&f>-18.3&&f<-11.3&&v<34.2&&(d=js[10]),u>-41.1&&u<-38.9&&f>17.9&&f<30.1&&v>31.4&&(d=js[13]),Math.abs(Math.hypot(u+134.85,f+7.25)-5.72)<.32&&v<50&&(d=js[16]),d&&[15,19,20].includes(d.i)&&(d=js[15]),!d)continue;let{i:m,ax:x,az:T,base:y,top:p,len:M,source:_}=d;for(let w=l;w<l+3;w++)s[4*w]=m===16?.5-Math.atan2(n.getZ(w)+7.25,n.getX(w)+134.85)/3.28:((n.getX(w)-d.x)*x+(n.getZ(w)-d.z)*T)/M,s[4*w+1]=(n.getY(w)-51.95-y)/(p-y),s[4*w+2]=m+1,s[4*w+3]=_===2||_===3?1:0;c++}c&&(i.setAttribute("streetUV",new ie(s,4)),t.uniforms.streetPhoto={value:e},t.vertexShader=`attribute vec4 streetUV; varying vec4 shot;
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
   vec2 grid=vec2(${Ta}.,${vf}.);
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
 float fog=1.`))}function a0(i,t,e){let n=new oe;n.position.set(-30,51.95,-34.5),n.rotation.y=Math.PI/4,i.add(n);let s=new $t({color:11184578}),r=new $t({color:3747401});function o(f,h,d,g,v=0){let m=new Nt(f,h);return m.position.set(d,g,v),n.add(m),m}for(let f of[-1,1]){let h=f*5.65;e?.push([-30+h*Math.SQRT1_2,-34.5-h*Math.SQRT1_2,.22]),o(new Je(.15,.22,4.3,20),s,h,2.15);for(let T of[.3,3.7,4.05,4.21])o(new Je(.28,.28,.12,20),r,h,T);let d=new Rs(new U(h,4.25,0),new U(h,7.35,0),new U(f*3.1,7.35,0));o(new Ps(d,32,.34,16,!1),s,0,0),o(new Je(.032,.032,1.1),r,f*3.2,6.8);let g=document.createElement("canvas");g.width=768,g.height=112;let v=g.getContext("2d");v.font="bold 92px sans-serif",v.fillStyle="#18213c",v.textAlign="center",v.fillText("\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u8857",384,93);let m=new le(3.68,.54,40,1),x=m.attributes.position;for(let T=0;T<x.count;T++){let y=f*x.getX(T)/3.68+.5,p=d.getPointAt(Vt.clamp(1-y,0,1)),M=d.getTangentAt(Vt.clamp(1-y,0,1)),_=x.getY(T)*f;x.setXYZ(T,p.x+M.y*_,p.y-M.x*_,.344)}o(m,new $t({map:new Ke(g),transparent:!0}),0,0)}o(new ee(7.6,.64,.74),new $t({color:9904202}),0,6);let a=new le(7.58,.63),c=a.attributes.uv,l=23;for(let f=0;f<c.count;f++)c.setXY(f,(l%Ta+.01+.98*c.getX(f))/Ta,(Math.floor(l/Ta)+.992-.984*c.getY(f))/vf);let u=new Qt({uniforms:{atlas:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D atlas;void main(){vec3 c=texture2D(atlas,st).rgb;gl_FragColor=vec4(smoothstep(.18,.91,c)*vec3(1.,.94,.92),1.);}"});o(a,u,0,6,.372),o(a,u,0,6,-.372).rotation.y=Math.PI}var c2=[1.53,3.45,4.3,2.08,5.6,3.14,2.65,4.65,3.1],hu=i=>{let t=Math.sin(i)*43758.5453;return t-Math.floor(t)},c0=Vt.clamp;function l2(i){let t=i.attributes.position,e=t.count,n=new Int32Array(e/3),s=new Map;function r(h){for(;n[h]!==h;)n[h]=n[n[h]],h=n[h];return h}for(let h=0;h<e;h+=3){let d=h/3;n[d]=d;for(let g=h;g<h+3;g++){let v=(Math.round(t.getX(g)*100)*2e5+Math.round(t.getZ(g)*100))*1e5+Math.round(t.getY(g)*100),m=s.get(v);m===void 0?s.set(v,d):n[r(d)]=r(m)}}let o=new Map,a=[],c=new U,l=c.clone(),u=c.clone();for(let h=0;h<e;h+=3){let d=r(h/3),g=o.get(d);g||o.set(d,g={minX:1/0,minZ:1/0,bottom:1/0,top:-1/0,planes:new Map});for(let w=h;w<h+3;w++)g.minX=Math.min(g.minX,t.getX(w)),g.minZ=Math.min(g.minZ,t.getZ(w)),g.top=Math.max(g.top,t.getY(w)),g.bottom=Math.min(g.bottom,t.getY(w));c.fromBufferAttribute(t,h);let v=l.fromBufferAttribute(t,h+1).sub(c).cross(u.fromBufferAttribute(t,h+2).sub(c)),m=Math.hypot(v.x,v.z);if(m<1e-5||Math.abs(v.y)>m*.62)continue;let x=v.x/m,T=v.z/m,y=Math.round(Math.atan2(x,T)*256)/256,p=c.x*Math.sin(y)+c.z*Math.cos(y),M=y*256*1e5+Math.round(p*10),_=g.planes.get(M);_||(_={x,z:T,offset:c.x*x+c.z*T,left:1/0,right:-1/0,low:1/0,high:-1/0,area:0,tris:[]},g.planes.set(M,_),a.push(_)),_.slope=Math.max(_.slope||0,Math.abs(v.y)/m),_.area+=m*.5,_.tris.push(h);for(let w=h;w<h+3;w++){let E=t.getX(w)*_.z-t.getZ(w)*_.x;_.left=Math.min(_.left,E),_.right=Math.max(_.right,E),_.low=Math.min(_.low,t.getY(w)),_.high=Math.max(_.high,t.getY(w))}}let f=new Float32Array(e*4);for(let h of o.values()){let d=Math.floor(hu(Math.round(h.minX*10)*.123+Math.round(h.minZ*10)*.817)*1024),g=h.top-h.bottom,v=hu(d+14),m=g>53?[0,3,4,7,0,2]:g<17?[1,2,5,6,7,1,4,5]:[0,1,2,3,4,5,6,7],x=m[Math.floor(v*m.length)],T=(g>53?3.8:3.16)+hu(d+6)*.58,y=c0(g/Math.max(1,Math.round(g/T)),2.9,4.34),p=c0(h.bottom,51.95,60);for(let M of h.planes.values()){let _=M.right-M.left,w=_<1.15||M.high-M.low<1.68||M.low>h.top-3?8:x,E=Math.max(1,Math.round(_/(c2[w]*(.88+hu(d+2)*.24)))),b=_/E;Object.assign(M,{seed:d,type:w,bay:b,pitch:y,base:p,width:_,cols:E});for(let S of M.tris)for(let C=S;C<S+3;C++)f[C*4]=t.getX(C)*M.z-t.getZ(C)*M.x-M.left,f[C*4+1]=(t.getY(C)-p)/y,f[C*4+2]=Math.max(.1,b),f[C*4+3]=1+d+w*1024}}return i.setAttribute("facadeUV",new ie(f,4)),a}function l0(i,t,e){let n=l2(i);return t.uniforms.facades={value:e},t.vertexShader=`attribute vec4 facadeUV;varying vec4 building;
`+t.vertexShader.replace("u=uv;","u=uv;building=facadeUV;"),t.fragmentShader=`uniform sampler2D facades;varying vec4 building;
`+t.fragmentShader,n}var u0=`
 vec2 wallDx=dFdx(building.xy),wallDy=dFdy(building.xy);
 if(building.w>.5){
  float code=floor(building.w+.5)-1.,id=mod(code,1024.),kind=floor(code/1024.);
  float seed=id/1024.,bay=building.z;
  vec2 gridUV=vec2(building.x/bay,building.y);
  vec2 cell=floor(gridUV),f=fract(gridUV);
  float floorSeed=hash(vec2(id,cell.y));
  float room=hash(cell+vec2(id,31.));
  float group=hash(vec2(floor(cell.x*.3333),cell.y+id));
  float floorY=p.y-51.95;
  float w=max(.004,length(vec2(wallDx.x,wallDy.x)));
  float h=max(.001,length(vec2(wallDx.y,wallDy.y)));
  vec2 tangent=vec2(n.z,-n.x);
  float facing=max(.15,abs(dot(n,d)));
  vec2 view=vec2(dot(d.xz,tangent),d.y)/facing;
  float nearby=1.-smoothstep(65.,185.,dist);
  float shopId=hash(vec2(id,14.));
  bool shop=building.y<2.&&floorY<8.7&&kind!=8.&&length(p.xz)<245.&&shopId>.71;
  if(shop){
   float frontage=7.2+3.8*seed;
   vec2 st=vec2(building.x/frontage,building.y*.5);
   if(shopId>.86)st.x=1.-st.x;
   vec2 uv=.504+.492*vec2(fract(st.x),1.-fract(st.y));
   vec3 retail=textureGrad(facades,uv,wallDx*vec2(.492/frontage,-.246),wallDy*vec2(.492/frontage,-.246)).rgb;
   if(shopId<.81)retail=mix(retail,retail.bgr,.46);
   col=retail*mix(vec3(.78,.79,1.),vec3(1.16,.85,.72),light)+vec3(.04,.023,.07);
   col+=max(retail-.54,0.)*vec3(.36,.19,.08);
  }else{
   // metal grid, porcelain tile, strip, fins, stone, residential, brick, steel
   float jamb=.035,sill=.082,head=.945,split=1.;
   vec3 stone=vec3(.24,.30,.39);
   if(kind==1.){stone=vec3(.68,.63,.54);jamb=.30;sill=.28;head=.845;split=2.;}
   if(kind==2.){stone=vec3(.37,.365,.39);jamb=.053;sill=.31;head=.89;split=3.;}
   if(kind==3.){stone=vec3(.57,.58,.59);jamb=.16;sill=.16;head=.955;}
   if(kind==4.){stone=vec3(.62,.6,.56);jamb=.44;sill=.205;head=.845;split=4.;}
   if(kind==5.){stone=vec3(.46,.425,.406);jamb=.27;sill=.14;head=.82;split=2.;}
   if(kind==6.){stone=vec3(.49,.334,.267);jamb=.43;sill=.29;head=.827;split=2.;}
   if(kind==7.){stone=vec3(.18,.205,.25);jamb=.083;sill=.096;head=.89;split=3.;}
   if(kind==8.)stone=vec3(.45,.44,.45);
   stone*=.74+.55*seed;
   stone=mix(stone,stone.bgr,.35*hash(vec2(id,67.)));
   vec2 m=vec2(building.x,building.y*3.5);
   float weather=noise2(m*vec2(2.7,.37)+seed)+.5*noise2(m*.41);
   vec3 finish=stone*mix(vec3(.56,.61,.84),vec3(1.22,.80,.64),light)*(.82+.21*ao+.14*weather);
   finish+=vec3(.035,.025,.077);
   bool tile=kind==1.||kind==6.;
   vec2 size=tile?vec2(.225,.096):vec2(bay/split,.87);
   vec2 joint=m/size;
   if(kind==6.)joint.x+=.5*mod(floor(joint.y),2.);
   vec2 distJoint=(.5-abs(fract(joint)-.5))*size;
   float line=min(distJoint.x,distJoint.y);
   finish*=1.-.27*(1.-smoothstep(.002,.009+w,line))*(1.-smoothstep(.016,tile?.085:.29,w));
   if(kind==8.){
    col=finish;
   }else{
    float span=bay-2.*jamb;
    vec2 local=vec2((f.x*bay-jamb)/span,(f.y-sill)/(head-sill));
    vec2 border=vec2((.5-abs(f.x-.5))*bay-jamb,min(f.y-sill,head-f.y)*3.5);
    float edgeDist=min(border.x,border.y),aa=clamp(max(w,h*3.5)*.61,.004,.22);
    float aperture=smoothstep(-aa,aa,edgeDist);
    // Shift the far jamb, furniture and blinds at different depths.
    vec2 paneSize=vec2(span,(head-sill)*3.5);
    vec2 offset=view/paneSize;
    vec2 recessed=local+offset*(kind==0.?.025:.088);
    vec2 rebate=(.5-abs(recessed-.5))*paneSize;
    float edgeInside=min(rebate.x,rebate.y);
    float bar=(.5-abs(fract(recessed.x*split)-.5))*span/split;
    float crossBar=abs(recessed.y-(kind==3.?.26:.76))*paneSize.y;
    if(kind==1.||kind==4.||kind==6.)crossBar=1.;
    float frame=min(min(edgeInside-.04,bar-.023),crossBar-.022);
    float glassMask=smoothstep(-aa,aa,frame);
    vec3 metal=mix(vec3(.098,.09,.135),finish*.89+.086,step(.48,seed));
    metal*=.52+.52*smoothstep(-.02,.025,edgeInside);
    metal+=vec3(.23,.2,.195)*(1.-smoothstep(0.,.015+aa,abs(frame+.014)))*nearby;
    // Independent rows, crops and orientation keep furniture from repeating.
    float row=floor(hash(cell+id+7.)*4.);
    float source=step(.47,hash(cell+id+33.));
    float crop=clamp(span*.062,.135,.39);
    vec2 back=clamp(local+offset*(.29+.18*room),-.16,1.16);
    if(group>.53)back.x=1.-back.x;
    vec2 sampleUV=vec2(.028+(.91-crop)*room+back.x*crop,
      source*.5+(row+.17+.66*(1.-back.y))*.125);
    sampleUV.x*=.5;
    vec2 grad=vec2(.5*crop/span,-.0825/(head-sill));
    vec3 interior=textureGrad(facades,sampleUV,wallDx*grad,wallDy*grad).rgb;
    float occupancy=.44*floorSeed+.29*group+.27*room;
    float lit=smoothstep(.43,.676,occupancy+.12*(seed-.5));
    vec3 lamp=mix(vec3(1.53,.93,.54),vec3(1.04,1.13,1.23),smoothstep(.48,.71,group));
    interior=interior*mix(vec3(.27,.31,.44),lamp*1.16,lit);
    interior+=max(interior-.45,0.)*lit*.35;
    vec2 blind=local+offset*.156;
    float lowered=hash(cell+id+61.);
    if((kind==5.||kind==6.)&&lowered<.55){
     // Partly drawn fabric along the sides of residential windows.
     float wave=sin(blind.x*span*35.)*(1.-smoothstep(.01,.08,w));
     float drape=smoothstep(.26+lowered*.34,.28+lowered*.34,abs(blind.x-.5)+.023*wave);
     interior=mix(interior,lamp*(.16+lit*.32+wave*.054),drape*.89);
    }
    if(lowered>.63&&blind.y>1.-(lowered-.63)*2.53){
     float slat=cos(blind.y*paneSize.y*111.)*(1.-smoothstep(.005,.03,h*3.5));
     interior=mix(interior,(.155+lit*.35+slat*.054)*lamp,.8);
    }
    // The sky and a silhouette of the opposite street move with the eye.
    vec3 ray=reflect(d,n);
    float horizon=clamp(ray.y,-.3,1.);
    float lineX=dot(ray.xz,tangent)*6.+.042*building.x;
    float roof=.09+.32*hash(vec2(floor(lineX),id))-.0027*floorY;
    float glassNoise=weather-.75;
    horizon+=glassNoise*.018;
    float skyView=smoothstep(roof-.012,roof+.012,horizon);
    vec3 skyColor=mix(vec3(.91,.47,.38),vec3(.21,.29,.57),smoothstep(.04,.68,horizon));
    skyColor+=vec3(1.,.56,.22)*pow(max(dot(ray,sun),0.),42.);
    vec3 reflected=mix(vec3(.106,.138,.235)+.043*hash(vec2(floor(lineX),id)),skyColor,skyView);
    float fresnel=pow(1.-facing,3.);
    vec3 glass=interior*(.89-.41*fresnel)+reflected*(.33+.43*fresnel+.14*(1.-lit));
    glass*=.76+.24*smoothstep(0.,.17,edgeInside);
    float ledge=1.-smoothstep(.012,.04+aa,abs((f.y-sill)*3.5+.045));
    finish*=1.-.30*exp(-16.*abs(f.y-head))-.19*exp(-20.*abs(f.y-sill));
    finish+=ledge*vec3(.14,.12,.11)*nearby;
    col=mix(finish,mix(metal,glass,glassMask),aperture);
    // Thin panes and light bars converge towards one filtered room tone.
    col=mix(col,mix(finish,glass,.69),smoothstep(.085,.32,max(h,w/bay))*.82);
   }
   col=mix(col,base*vec3(.58,.52,.74),.056);
  }
 }
`;var ms=!0,co,lo,Qs,hi=i=>document.querySelector(i),gs=(...i)=>new U(...i),an=new Cs,cn=new Ve(48,1,.05,3300);var Ce,fu,du,_f,h0=23,tn=()=>(h0=h0*16807%2147483647)/2147483647,Wi={value:0},d0={value:gs(-1,.119,.08).normalize()};function Fn(i,t,e=0,n=0,s=0){let r=new Nt(i,t);return r.position.set(e,n,s),an.add(r),r}var u2=`
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*noise2(p)+.27*noise2(p*2.1)+.14*noise2(p*4.3)+.07*noise2(p*9.2)+.035*noise2(p*19.);}
`;function Hi(i,t){return new Qt({side:fe,uniforms:{t:Wi,sun:d0,photo:{value:t}},vertexShader:`
 varying vec3 p;varying vec2 u;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float t;uniform vec3 sun;uniform sampler2D photo;varying vec3 p;varying vec2 u;
 ${u2}
 void main(){vec3 d=normalize(p-cameraPosition);float r=distance(d,sun);vec3 col;
 ${i}
 gl_FragColor=vec4(col,1.);}`})}var Aa=Fn(new pi(2600,48,28),Hi(`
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
`));function p0(i,t=!1){return Hi(`
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 float dist=length(cameraPosition-p);
 vec3 base=${i?"texture2D(photo,u).rgb":"vec3(.43)"};
 float light=max(0.,dot(n,sun));
 float up=abs(n.y);
 float ao=smoothstep(49.,92.,p.y);
 col=(base*.91+.08)*mix(vec3(.29,.32,.56),vec3(1.38,.73,.43),light)*(.87+.23*ao)+vec3(.045,.035,.095);
 ${t?`
 // Distant towers get separate occupancy patterns without extra textures.
 float style=floor(u.x);
 vec2 blocks=vec2(fract(u.x)*32.,u.y);
 float strip=hash(vec2(style,22.));
 vec2 cell=floor(blocks);
 float groupLight=hash(vec2(floor(cell.x*.25)+style,cell.y));
 float floorLight=hash(vec2(style,cell.y));
 float lit=smoothstep(.48,.75,.53*floorLight+.47*groupLight);
 float subpixel=smoothstep(.24,1.,length(fwidth(blocks)));
 vec2 edge=abs(fract(blocks)-.5);
 float band=(1.-smoothstep(.29,.47,edge.x))*(1.-smoothstep(.13+.17*strip,.32+.16*strip,edge.y));
 vec3 office=mix(vec3(1.,.53,.27),vec3(.72,.75,.95),strip);
 col*=.72+.33*hash(vec2(style,7.));
 col+=office*mix(lit*band,.11,subpixel)*.62*(1.-up);
 `:`
 vec2 grid=vec2((p.x*n.z-p.z*n.x)*.56,p.y*.29);
 float on=step(.73,hash(floor(grid)));
 vec2 edge=abs(fract(grid)-.5);
 float pane=(1.-smoothstep(.28,.36,edge.x))*(1.-smoothstep(.15,.26,edge.y));
 col+=vec3(1.,.61,.28)*on*pane*(1.-up)*(.24+.35*ao)*smoothstep(0.,30.,dist);
 `}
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
 ${t?"":u0}
 float fog=1.-exp(-dist*.0022);
 vec3 haze=mix(vec3(.55,.38,.55),vec3(1.,.59,.41),exp(-2.6*r));
 col=mix(col,haze,fog*${t?".90":".78"});
 col+=vec3(1.,.51,.22)*exp(-5.*r)*.52;
 `,i)}async function f0(i){let t=ms?i:Uint8Array.from(atob(i),e=>e.charCodeAt(0));return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function m0(i,t){let[e,n,s,r]=ms?await Qm():JSON.parse(hi("#assets").textContent);hi("#assets")?.remove();let o=new Hn;Qs=await o.loadAsync(ms?"facade.webp":"data:image/png;base64,"+hi("#facadeData").textContent),Qs.flipY=!1,Qs.anisotropy=4,hi("#facadeData")?.remove(),lo=await o.loadAsync(ms?"street.webp":"data:image/webp;base64,"+hi("#streetData").textContent),lo.flipY=!1,lo.anisotropy=8,hi("#streetData")?.remove(),co=await o.loadAsync(ms?"detail.webp":"data:image/webp;base64,"+hi("#detailData").textContent),co.flipY=!1,co.anisotropy=8,hi("#detailData")?.remove(),n0(an,co,Qs),s0(an),i&&await i(await o.loadAsync(ms?r:"data:image/png;base64,"+r));for(let c=0;c<e.length;c+=10)await Promise.all(e.slice(c,c+10).map(async([l,u,f])=>{ms&&(hi("#loading").textContent="\u8857\u4E26\u307F\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u3000"+Math.round(c/e.length*100)+"%");let h=new se,d=new Ui(new Float32Array(await f0(l)),5);h.setAttribute("position",new Vn(d,3,0)),h.setAttribute("uv",new Vn(d,2,3)),h.setIndex(new ie(new Uint32Array(await f0(u)),1));let g=f?ms?await t0(o,f):await o.loadAsync("data:image/webp;base64,"+f):null;g&&(g.flipY=!1),t?.(h);let v=p0(g),m=Qs?h.toNonIndexed():h,x=Qs&&l0(m,v,Qs);lo&&o0(m,v,lo),co&&i0(m,v,co),x&&jm(an,m,x),Fn(m,v)}));{Ce=e0();let c=new Fi(16772306,1.12);c.position.set(3,5,4);let l=new Fi(11258623,1.23);l.position.set(1,2,-4),an.add(c,l)}an.add(Ce),Ce.position.set(65,112.988,22),Ce.rotation.y=2.85,fu=Ce.getObjectByName("head"),du=Ce.getObjectByName("tail_01"),_f=Ce.getObjectByName("ear_l"),Ce.userData.animate||Ce.traverse(c=>{if(c.isMesh){if(c.material.side=fe,c.material.roughness=.86,c.material.name==="M_Akita_Leather"&&(c.visible=!1),c.material.name==="M_Akita_Dark"){c.material.color.set(1511450),c.material.roughness=.48;return}c.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.62;outgoingLight+=vec3(1.,.42,.105)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*.46;
 #include <opaque_fragment>`)}}});let a=new Fi(16760180,4);a.position.copy(d0.value).y=.45,an.add(a,new Ls(16768731,6377364,1.4))}function g0(i){let t=[];for(let o=0;o<3200;o++){let a=tn()*6.283,c=(i?570:475)+tn()*1100,l=14+tn()**4*120+tn()**24*90,u=12+tn()*34,f=12+tn()*30,h=new ee(u,l,f).translate(Math.sin(a)*c,48+l/2,Math.cos(a)*c);{let d=h.attributes.uv;for(let g=0;g<d.count;g++){let v=Math.round((g<8?f:u)/(1.74+o%6*.31));d.setXY(g,o+.001+d.getX(g)*v/32,.001+d.getY(g)*Math.round(l/(3.15+o%4*.24)))}}t.push(h)}Fn(rn(t),p0(null,!0)),Fn(new ee(3e3,.5,3e3),i||Hi(`
 float glint=exp(-abs(d.z-.08)*6.)*fb(p.xz*vec2(1.6,.25));
 col=vec3(.095,.10,.18)+vec3(.56,.26,.12)*glint+noise2(p.xz*4.)*.045;
 col=mix(col,vec3(.65,.38,.44),1.-exp(-.002*length(p-cameraPosition)));
 `),0,51.7);let e=[];for(let[o,a,c,l,u]of[[.8,-.4,66.5,6,38],[-1.2,.9,-31.5,5.6,36],[8.3,-17.8,4,5.2,15],[26.7,3,94,5,15],[-7.6,18.5,8,6.2,16],[-27.5,-1.2,84,5.2,15]])for(let f=0;f<u;f++)e.push(new ee(.55,.015,l).translate((f-(u-1)/2)*1.1,0,0).rotateY(-c*Math.PI/180).translate(o,51.98,a));if(Fn(rn(e),Hi("col=vec3(.66,.55,.56)*(.71+.29*noise2(p.xz*12.));")),i)return;Fn(new ee(14,1.6,20),Hi(`
 float shadow=smoothstep(.19,.49,length((p.xz-vec2(65.,22.))*vec2(.54,1.)));
 col=(vec3(.135,.12,.19)+fb(p.xz*12.)*.12+noise2(p.xz*160.)*.04)*(.33+.67*shadow);
 col+=vec3(.38,.16,.06)*exp(-abs(p.x-64.)*2.);
 vec2 local=mat2(-.958,.287,-.287,-.958)*(p.xz-vec2(65.,22.));
 float pad=length(vec2(min(abs(local.x-.395),abs(local.x+.095))*.66,abs(abs(local.y)-.155)));
 col*=.15+.85*smoothstep(.01,.124,pad);
 `),71,112.2,22);let n=[];for(let o=0;o<5200;o++){let a=64+tn()*5,c=16+tn()*12,l=.04+tn()**3*.38;Math.abs(c-22)<.6&&a<66||n.push(a,113,c,a+.017,113,c+.012,a-.14*l,113+l,c+tn()*.15)}let s=new se;s.setAttribute("position",new Gt(n,3));let r=Hi("col=mix(vec3(.08,.07,.15),vec3(1.,.56,.20),smoothstep(113.,113.42,p.y));");r.vertexShader=r.vertexShader.replace("u=uv;","p.z+=.18*(p.y-113.)*sin(t*2.+p.x+p.z*3.);u=uv;").replace("varying vec3","uniform float t;varying vec3"),Fn(s,r)}var h2=!0;var vi,wa,uo=(i,t,e)=>{let n=hi("#"+i);n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+t+'"/></svg>',e&&n.setAttribute("aria-label",e)};function x0(){if(!vi){vi=new AudioContext,wa=vi.createGain(),wa.gain.value=0,wa.connect(vi.destination);for(let[t,e]of[110,164.81,220.4,246.94,329.63,440,493.88,659.25].entries()){let n=vi.createOscillator(),s=vi.createGain(),r=vi.createOscillator(),o=vi.createGain();n.frequency.value=e,r.frequency.value=(t+1)/48,o.gain.value=s.gain.value=.038/(1+t*.45),r.connect(o).connect(s.gain),n.connect(s).connect(wa),r.start(),n.start()}}let i=hi("#sound").getAttribute("aria-label")==="\u97F3\u3092\u51FA\u3059";wa.gain.setTargetAtTime(i?.68:0,vi.currentTime,.3),h2||vi.suspend(),uo("sound","M3 9h4l5-4v14l-5-4H3z "+(i?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 10l5 5m0-5-5 5"),i?"\u6D88\u97F3":"\u97F3\u3092\u51FA\u3059")}function y0(i,t){a0(an,lo,i);let e=u=>new $t({color:u});function n(u,f,h,d,g,v,m,x,T="#1f1e39",y=!1){let p=document.createElement("canvas");p.width=1024,p.height=512;let M=!y;M&&(p.height=Math.round(1024*v/g));let _=p.getContext("2d");if(_.fillStyle=T,_.fillRect(0,0,1024,p.height),y){let b=_.createLinearGradient(0,0,0,512);b.addColorStop(0,"#433476"),b.addColorStop(.67,"#f47787"),b.addColorStop(1,"#ffa55d"),_.fillStyle=b,_.fillRect(0,0,1024,512),_.fillStyle="#ffdc99",_.beginPath(),_.arc(520,323,186,0,7),_.fill(),_.fillStyle="#29254b";for(let S=0;S<1024;S+=16)_.fillRect(S,390-tn()**4*150,17,300);for(let S=0;S<512;S+=5)_.fillStyle="#14143244",_.fillRect(0,S,1024,2)}if(_.textAlign="center",_.textBaseline="middle",_.fillStyle=x,_.font="bold "+(y?80:Math.min(370,1540/m.length))+"px sans-serif",M){let b=Math.min(p.height*.57,1600/m.length);_.font="600 "+b+"px sans-serif",_.shadowBlur=7,_.shadowColor=x,_.fillText(m,512,p.height*.53,944),_.shadowBlur=0,_.fillStyle="#ffefd44d",_.fillRect(0,1,1024,3),_.fillRect(0,p.height-4,1024,2)}else _.fillText(m,512,y?75:256,950);let w=new Ke(p);w.colorSpace=pe,M&&(w.anisotropy=4);let E=Fn(new le(g,v),new $t({map:w}),u,f,h);E.rotation.y=d,t&&(E.updateMatrixWorld(),t.push(E))}let s=[],r=[],o=[];for(let[u,f]of[[-18,-19],[-11,-23],[21,-14],[30,-6],[30,12],[16,20],[8,26],[-21,15],[-34,6],[-32,-11],[-24,-18],[-35,18]]){s.push(new Je(.075,.14,6,8).translate(u,55,f)),o.push(new pi(.23,8,6).translate(u,58,f));let h=u*1.22,d=f*1.22;i?.push([u,f,.16],[h,d,.32]),s.push(new Je(.16,.32,5,7).translate(h,54.5,d));for(let g=0;g<24;g++)r.push(new Is(.55+tn(),1).translate(h+tn()*3-1.5,56+tn()*2,d+tn()*3-1.5))}Fn(rn(r),Hi("col=mix(vec3(.06,.065,.12),vec3(.36,.28,.19),smoothstep(55.,60.,p.y)*fb(p.xz*4.));")),Fn(rn(s),e(2957876)),Fn(rn(o),e(16765561));let a=[];for(let u=0;u<950;u++)a.push(tn()*24-12,tn()*11,tn()*24-12);let c=new se;c.setAttribute("position",new Gt(a,3));let l=new Oo(c,new Qt({uniforms:{t:Wi},transparent:!0,depthWrite:!1,blending:Us,vertexShader:`uniform float t;varying float lum;void main(){
 vec3 p=position;lum=.46+.37*sin(t*1.7+p.x*44.);
 p.y=mod(p.y+.21*t,11.);p.z+=.55*sin(t*.7+p.x);p.x+=.22*cos(t+p.z);
 vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(35./(-q.z),2.,13.);}`,fragmentShader:"varying float lum;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.59,.2,lum*pow(max(0.,1.-r*2.),2.));}"}));return l.position.set(65,112,22),an.add(l),l}var yu=kl(),Be,_0,En,er=!1,Si=!1,If,xs,Sf,Mi=!1,Xi=!1,Kt=i=>document.querySelector(i),mo=Vt.clamp,pu=Kt("#view"),M0=[],Mf=new Yo,gu=new Set,go=[],Tf=[],f2=Array.from({length:20},(i,t)=>[Math.cos(t*Math.PI/10),Math.sin(t*Math.PI/10)]),te=Kt("#map").getContext("2d"),An=document.createElement("canvas"),tt={x:0,z:0,yaw:0,pitch:.22,zoom:4.4,heading:0,step:0,pace:0},fo,Ca,nr,b0,Jn=!1,po=0,xu=!1,_i,Ea,Ra=0,Ia=0,bf=[],fi=!1,qi=!1,wf=!0,xo=!0,Kn=51.95;function d2(i){let t=An.width=An.height=i.image.width,e=An.getContext("2d");e.drawImage(i.image,0,0);let n=e.getImageData(0,0,t,t);fo=new Uint8Array(t*t);for(let r=0;r<fo.length;r++){let o=r*4,a=n.data[o],c=n.data[o+1];fo[r]=a,n.data[o]=a?95:c?30:54,n.data[o+1]=a?84:c?30:50,n.data[o+2]=a?118:c?59:84}e.putImageData(n,0,0),e.scale(t/4096,t/4096),i.flipY=!1;let s=Hi(`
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
 `,i);g0(s),b0=y0(go,M0);for(let[r,o,a]of go)e.fillStyle="#e8a971",e.beginPath(),e.arc(2048+r*4,2048+o*4,3,0,7),e.fill();nr=Fn(new le(2.2,1.12),new Qt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 a; void main(){a=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 a;void main(){gl_FragColor=vec4(.035,.02,.07,.72*(1.-smoothstep(.05,.49,length(a))));}"})),nr.rotation.x=-Math.PI/2}function Af(i,t){if(i*i+t*t>450*450)return!0;let e=An.width;if(fo[Math.round(e*(.5+t/1024))*e+Math.round(e*(.5+i/1024))])return!0;for(let[n,s,r]of go)if((n-i)**2+(s-t)**2<r*r)return!0;return!1}function Pa(i,t,e=.76){if(Af(i,t))return!1;for(let[n,s]of f2)if(Af(i+e*n,t+e*s))return!1;for(let[n,s,r]of go)if((i-n)**2+(t-s)**2<(e+r)**2)return!1;return!0}function v0(i,t){let e=Math.ceil(Math.hypot(i,t)/.095);for(let n=0;n<e;n++)Pa(tt.x+i/e,tt.z)&&(tt.x+=i/e),Pa(tt.x,tt.z+t/e)&&(tt.z+=t/e)}function Da(i=0){if(yu=kl(),Be?.close(),En?.reset(),Si=!1,Object.assign(tt,{x:6.3,z:14.2,yaw:-.23,pitch:.065,zoom:4.7,heading:Math.PI/2+.37,step:0,pace:0}),tt.orbit=0,If.reset(),sr(),xo=!0,i){let[,t,e,n,s,r]=ua[i],o=s==="\u5C4B\u4E0A",a=s==="\u30DB\u30FC\u30E0";Object.assign(tt,{x:t,z:e,yaw:n,heading:Math.PI/2-n,pitch:i===19?-.26:r?.13:o?.4:i===5||i===6?-.24:-.07,y:r??(o||a?xs.floor(t,e,270):0)})}}var bi=sm(i=>{i!==null?(Da(i),ir(0,0,0),tr(!1)):sr(),po=0});function mu(){sr(),bi.open()}function ho(i){yu=kl(),i===-1||i===Gl.length?Da(i===-1?10:7):(sr(),En.reset(),Si=!1,Be.enter(i,tt)),ir(0,0,0),xo=!0,po=0}function S0(){let i=Be.current?.f.n;if(i===14&&tt.z<-8&&Math.abs(tt.x)<4)return"45F\u3078";if(i===45&&tt.z<-6)return"46F\u3078";if(i===46&&tt.z<-7)return"\u5C4B\u4E0A\u3078"}function T0(){if(!(Jn||bi.active||Be.current?.pod?.visible))if(Be.current){sr();let i=S0();if(i==="45F\u3078"){Be.current.timer=0,Be.current.pod.visible=!0;return}if(i==="46F\u3078"){ho(52);return}if(i==="\u5C4B\u4E0A\u3078"){ho(Gl.length);return}bi.elevator(Gl,Be.current.index,ho)}else Yr(tt)?(Da(Yr(tt)[0]),ir(0,0,0)):sa(tt)&&ho(tt.y>218?52:7)}function w0(){let i=Be.current,t=Kt("#square");t.hidden=!i&&!sa(tt)&&!Yr(tt),document.querySelector("main").classList.toggle("indoor",!!i);let e=qi?"L1\u3000":matchMedia("(pointer:coarse)").matches?"":"F\u3000";if(i){Be.mini(te,tt),Kt("#where").textContent=i.f.label+"\u3000"+i.f.name,Kt("#ride").hidden=!0,Kt("#jump").hidden=!1,Kt("#jump").textContent="\u30B8\u30E3\u30F3\u30D7",Kt("#hint").textContent="",t.textContent=e+(S0()||"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC"),i.pod?.visible&&(t.hidden=!0,Kt("#hint").textContent="TRANSITION POD\u3000\u2191\u300045F");return}t.hidden||(t.textContent=e+(Yr(tt)?.[1]??(tt.y>218?"46F\u306B\u5165\u308B":"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2\u306B\u5165\u308B")));let{x:n,z:s}=tt;te.clearRect(0,0,360,360),te.save(),te.translate(180,180),te.scale(.69,.69),te.drawImage(An,-2048-n*4,-2048-s*4,4096,4096),te.lineWidth=3,te.strokeStyle="#ffd198",te.beginPath(),te.arc(-4*n,-4*s,14,0,Math.PI*2),te.stroke(),te.strokeStyle="#ffab82",te.beginPath(),te.arc(-4*n,-4*s,1800,0,Math.PI*2),te.stroke(),te.restore(),te.save(),te.translate(180,180),te.rotate(A0());let r=te.createLinearGradient(0,0,0,-140);r.addColorStop(0,"#ffbf7888"),r.addColorStop(1,"#ffbf7800"),te.fillStyle=r,te.beginPath(),te.moveTo(0,0),te.lineTo(-96,-140),te.lineTo(96,-140),te.fill(),te.fillStyle="#ffc28e",te.strokeStyle="#211b31",te.lineWidth=3,te.beginPath();for(let m of[[0,-24],[18,18],[0,12],[-18,18]])te.lineTo(...m);te.closePath(),te.fill(),te.stroke(),te.restore(),te.fillStyle="#fff",te.font="bold 25px system-ui",te.fillText("N",170,35);let o=Math.hypot(n,s);Kt("#where").textContent=o<24?"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":"\u4EA4\u5DEE\u70B9\u307E\u3067 "+Math.round(o)+" m";let a=qi?"\xD7":"Space",c=qi?"\u25CB":"C",l=window.matchMedia("(pointer:coarse),(max-width:720px)").matches&&!qi,u=l?"\u30B8\u30E3\u30F3\u30D7":a,f=l?"\u96E2\u3059":c,h=Math.round(tt.y)+" m",d={climb:"\u58C1\u767B\u308A\u3000"+h+"\u3000"+u+" \u3067\u4E0A\u3078",mantle:"\u4E57\u308A\u8D8A\u3048\u4E2D",glide:"\u6ED1\u7A7A\u3000"+h+"\u3000"+(l?"\u5DE6\u53F3\u3067\u65CB\u56DE":f+" \u3067\u9589\u3058\u308B"),air:h+"\u3000"+(l?"\u6ED1\u7A7A\u30DC\u30BF\u30F3":qi?"\u25B3":a)+" \u3067\u6ED1\u7A7A",walk:tt.y>.1?"\u5C4B\u4E0A\u3000"+h+(tt.brake?"\u3000\u79FB\u52D5\u3092\u4E00\u5EA6\u96E2\u3059":"\u3000\u7E01\u304B\u3089\u30B8\u30E3\u30F3\u30D7"):""};if(Kt("#hint").textContent=o>445?"\u6563\u6B69\u30A8\u30EA\u30A2\u306E\u7AEF\u3067\u3059":d[tt.mode],sa(tt)&&tt.y>218){let m=tt.x-160.1,x=tt.z-128.3,T=.924*m-.383*x,y=.383*m+.924*x;Kt("#hint").textContent=T<-6&&y<-12?"SKY EDGE":T<-10&&y>2?"GEO COMPASS":y<-11&&y>-15&&T>-1.6&&T<8.3?"CLOUD HAMMOCK":"SKY STAGE\u3000\u5C4B\u4E0A 229 m"}let g=Yp(tt);g&&(Kt("#where").textContent=g,Kt("#hint").textContent="\u7B2C\u2161\u671F\u3000\u5B8C\u6210\u4E88\u60F3"+(tt.y>0?"\u3000"+h:""));let v=tm(tt);v&&(Kt("#where").textContent=v,tt.mode==="walk"&&(Kt("#hint").textContent=tt.y>2?"\u9AD8\u67B6\u9053\u8DEF\u3000"+h:"")),En.hud(tt,qi),document.querySelector("main").classList.toggle("passenger",En.riding||En.waiting),Kt("#jump").hidden=tt.mode==="glide",Kt("#jump").textContent=tt.mode==="air"?"\u6ED1\u7A7A":tt.mode==="climb"?"\u4E0A\u3078":"\u30B8\u30E3\u30F3\u30D7",Kt("#drop").textContent=tt.mode==="glide"?"\u9589\u3058\u308B":"\u96E2\u3059"}function ir(i,t,e,n=0){let s=tt.mode==="climb",r=tt.mode==="glide",o=tt.mode==="air",a=Math.hypot(t,e,s?n:0)/Math.max(1e-4,i);if(a>.05&&!s&&tt.mode!=="mantle"){let T=Math.atan2(-e,t)-tt.heading,y=Math.atan2(Math.sin(T),Math.cos(T))*(1-Math.exp(-(r?10:18)*i));tt.heading+=o||r?mo(y,-6*i,6*i):y}tt.pace=Vt.damp(tt.pace,o||r?0:Math.min(a/2.6,1),15,i);let c=Wi.value,l=tt.pace;tt.step+=i*(6.8+a*1.48)*l;let u=Be.current?0:En.riding?tt.y:xs.floor(tt.x,tt.z,tt.y+.18),{flight:f,jump:h,reach:d,land:g,angle:v,open:m}=yu.advance(tt,i,c,u),x=tt.normal;if(Ce.position.set(tt.x,Kn+tt.y-.003+.024*l*Math.abs(Math.sin(tt.step)),tt.z),Ce.rotation.set(tt.bank,tt.heading,v,"YZX"),Ce.position.y+=.58*(1-Math.cos(v))-.051*g+.014*f*Math.sin(3*c),Ce.position.addScaledVector(gs(Math.cos(tt.heading),0,-Math.sin(tt.heading)),.58*Math.sin(v)),s||tt.mode==="mantle"){let T=gs(0,1,0),y=T.clone().multiplyScalar(Math.cos(tt.gripAngle)).addScaledVector(gs(x.z,0,-x.x),Math.sin(tt.gripAngle)),p=new xn().setFromRotationMatrix(new Dt().makeBasis(y,x,y.clone().cross(x)));if(s){Mf.set(Ce.position,x.clone().negate()),Mf.far=.76;let M=Mf.intersectObjects(M0,!1)[0];Ce.position.addScaledVector(x,.03-(M?.distance??.76))}else p.slerp(Ce.quaternion,Vt.smoothstep(tt.ledge.t,0,.68));Ce.quaternion.copy(p)}Sf.userData.update(s||tt.mode==="mantle"?0:m,c,tt.bank);for(let[T,y,p,M]of Tf){let _=tt.step+M,w=Math.max(0,Math.sin(_)),E=T.name.startsWith("f"),b=T.name[1]==="l"?1:-1,S=Math.sin(c*4.1+M+(E?0:1.4)),C=h*(1-f)*(1-d),A=f*(1-d),R=d*h;T.rotation.z=l*(.52*Math.cos(_)+.28*w)+C*(E?.74:-.65)+A*((E?.45:-.71)+.06*S+.17*tt.bank*b)+R*(E?.25:-.19)+g*(E?-.27:.31),y.rotation.z=-.65*l*w+C*(E?-.87:.72)+A*((E?-.49:.38)+.046*S)+g*(E?.52:-.55),T.rotation.x=-b*(.095*A+.043*C),p.rotation.z=-T.rotation.z-y.rotation.z-.49*C-.32*A+.11*A*S}fu.rotation.y=.14*Math.sin(c*.97)*(1-l)*(1-f)-.38*tt.bank,fu.rotation.z=.055*Math.sin(2*c)+.04*l*Math.cos(tt.step*2)-.67*v+.076*f-.095*g,du.rotation.x=.25*Math.sin(3*c+tt.step*.5)*(1-.65*f)-.41*tt.bank,du.rotation.z=f*(.36+.052*Math.sin(5*c))+.1*g,_f.rotation.x=.13*Math.sin(c*3)**9,Ce.userData.animate?.(c,l,f,g),nr.visible=!s&&tt.mode!=="mantle"&&tt.y-u<4,nr.position.set(tt.x,Kn+u+.046,tt.z),nr.rotation.z=tt.heading,Be.current&&(Ce.position.y-=Kn,nr.position.y-=Kn),b0.position.set(tt.x,Kn+tt.y,tt.z)}function A0(){let{yaw:i,mode:t}=tt,e=i+tt.orbit;if(t==="climb"){let n=Math.atan2(-tt.normal.x,tt.normal.z);e=n+mo(Math.atan2(Math.sin(e-n),Math.cos(e-n)),-1.28,1.28)}return e}function Ef(){if(!(tt.mode!=="walk"||Jn)){if(En.riding){er=!0;return}Si=!Si,Si&&(tt.portraitAngle=tt.heading+.51)}}function Cf(){if(_0(Wi.value),Be.current){Be.camera(cn,tt,Si);return}if(En.camera(cn,Aa))return;if(Si&&tt.mode==="walk"){let M=tt.portraitAngle,_=Ce.localToWorld(gs(.19,.71,0)),w=gs(Math.cos(M),.145,-Math.sin(M)).normalize(),E=xs.cast(_.x,_.y-Kn,_.z,w.x,w.y,w.z,2.27);cn.position.copy(_).addScaledVector(w,E?Math.max(.24,E.distance-.11):2.16),cn.lookAt(_),Aa.position.copy(cn.position);return}let{pitch:i,x:t,y:e,z:n,zoom:s,mode:r}=tt,o=A0(),a=Math.sin(o),c=-Math.cos(o),l=r==="climb",u=yu.camera,f=Vt.lerp(i,Math.max(.19,i),u),h=e+(l?.45:Vt.lerp(1.16+Math.min(.24,s*.052),.72,u)),d=Math.max(0,-.07-f),g=(s+2.7*u)*Math.cos(Math.max(-.07,f)),v=g*Math.tan(Math.max(-.07,f))+(l?.52:Vt.lerp(1.18-(h-e),.94,u)),m=gs(-a*g,v,-c*g),x=m.length();m.normalize();let T=xs.cast(t,h,n,m.x,m.y,m.z,x+.25),y=T?Math.max(.12,T.distance-.27):x;if(e<6)for(let[M,_,w]of go){let E=(M-t)*m.x+(_-n)*m.z;E>0&&E<y&&Math.hypot(t+E*m.x-M,n+E*m.z-_)<w+.17&&(y=Math.max(.25,E-w-.2))}let p=Math.max(0,2.25-y);cn.position.set(t+m.x*y,Kn+Math.max(e+.38,h+m.y*y+p),n+m.z*y),cn.lookAt(t,Kn+h-p*.45,n),d>0&&cn.rotateX(d),Aa.position.copy(cn.position)}function E0(i,t){if(Si){tt.portraitAngle+=i;return}if(tt.yaw+=i,tt.mode==="climb"){let e=Math.atan2(-tt.normal.x,tt.normal.z);tt.yaw=e+mo(Math.atan2(Math.sin(tt.yaw-e),Math.cos(tt.yaw-e)),-1.28,1.28)}tt.pitch=mo(tt.pitch+t,-.48,1.04)}function sr(){er=Mi=Xi=!1,gu.clear(),Ea=_i=null,Ra=Ia=0,xu=!1,fi=!0,Kt("#stick i").style.transform="",Kt("#dash").classList.remove("active")}function tr(i){Jn=i,sr(),Kt("#menu").hidden=!Jn,po=0,Jn||(xo=!0)}function Rf(i){qi=i,Kt("nav").innerHTML=i?"<kbd>L</kbd>\u79FB\u52D5 <kbd>R</kbd>\u8996\u70B9 <kbd>\u25A1</kbd>\u30C0\u30C3\u30B7\u30E5 <kbd>\xD7</kbd>\u8DF3\u3076 <kbd>\u25B3</kbd>\u6ED1\u7A7A <kbd>\u25CB</kbd>\u96E2\u3059 <kbd>Create</kbd>\u79FB\u52D5\u5148":"<kbd>WASD</kbd>\u79FB\u52D5 <kbd>Shift</kbd>\u8D70\u308B <kbd>Space</kbd>\u8DF3\u3076\u30FB\u6ED1\u7A7A <kbd>C</kbd>\u96E2\u3059 <kbd>Esc</kbd>\u4F11\u61A9"}function C0(i){let t=Array.from(navigator.getGamepads?.()||[]).find(y=>y?.mapping==="standard"),e=y=>{let p=t?.axes[y]||0;return Math.sign(p)*Math.max(0,Math.abs(p)-.17)/.83},n=y=>t?.buttons[y]?.value||0,s=Array.from({length:16},(y,p)=>n(p)>.5),r=e(1)<-.55||e(0)<-.55?-1:e(1)>.55||e(0)>.55?1:0,o=r!==bf[16]?r:0,a=s.map((y,p)=>y&&!bf[p]);if(bf=[...s,r],!wf||document.hidden)return;if(!e(0)&&!e(1)&&!e(2)&&!e(3)&&n(7)<.1&&!s.some(Boolean)&&(fi=!1),!fi&&(e(0)||e(1)||e(2)||e(3)||a.some(Boolean))&&!qi&&Rf(!0),bi.active){if(!fi){let y=a[12]||a[14]?-1:a[13]||a[15]?1:o;bi.input(a[8]||a[9]?"cancel":a[1]?"back":y||(a[0]?"choose":0))}return}if(!fi&&a[8]){mu();return}if(!fi&&a[9]){tr(!Jn);return}if(Jn)return;!fi&&a[11]&&Ef(),fi||(Mi||=tt.mode==="air"?a[3]:a[0],Xi||=a[1]);let c=(...y)=>Number(y.some(p=>gu.has(p))),l=y=>fi?0:e(y),u=Ra+c("KeyD","ArrowRight")-c("KeyA","ArrowLeft")+l(0),f=Ia+c("KeyW","ArrowUp")-c("KeyS","ArrowDown")-l(1);(u||f||Mi||tt.mode!=="walk")&&(Si=!1),E0((c("KeyE")-c("KeyQ")+l(2))*i*2.1,-l(3)*i*1.35);let h=2.8+5.7*(xu||c("ShiftLeft","ShiftRight")?1:fi?0:Math.max(n(7),n(2),n(10))),{x:d,z:g,y:v}=tt,m=er||!fi&&a[4];if(er=!1,m&&(Be.current||sa(tt)||Yr(tt))){T0();return}if(Be.current){if(Be.current.timer>=1.65){ho(51);return}Be.move(tt,i,u,f,h,Mi),er=Mi=Xi=!1,Wi.value+=i,ir(i,tt.x-d,tt.z-g);return}let x=En.update(tt,i,m,Xi,u,f);if(er=!1,x){Si=!1,Mi=Xi=!1,Wi.value+=i,ir(i,En.dx,En.dz,0);return}If.update(i,u,f,h,Mi,Xi),Zp(tt,xs),Op(tt,d,g),En.separate(tt,d,g),Mi=Xi=!1;let T=tt.mode==="climb"?mo((tt.y-1)*.14,0,1.05):0;tt.orbit=Vt.damp(tt.orbit,T,5,i),Wi.value+=i,ir(i,tt.x-d,tt.z-g,tt.y-v)}function R0(i){let t=po?Math.min(.085,(i-po)/1e3):0;po=i,C0(t),(!Jn&&!bi.active||xo)&&(Cf(),w0(),Ca.render(Be.current?.room||an,cn),xo=!1),requestAnimationFrame(R0)}function p2(){Rf(!1),Kt("#square").onclick=T0,Kt("#portrait")&&(uo("portrait","M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Kt("#portrait").onclick=Ef),uo("home","M3 11L12 3l9 8M5 10v11h5v-7h4v7h5V10"),uo("pause","M8 5v14M16 5v14"),uo("sound","M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"),Kt("#home").onclick=mu,Kt("#sound").onclick=x0,Kt("#pause").onclick=()=>tr(!0),Kt("#resume").onclick=()=>tr(!1),Kt("#restart").onclick=mu,Kt("#jump").onpointerdown=()=>{Mi=!0},Kt("#drop").onpointerdown=()=>{Xi=!0},Kt("#dash").onclick=()=>{Kt("#dash").classList.toggle("active",xu=!xu)},window.onkeydown=t=>{if(!(t.metaKey||t.ctrlKey||t.altKey)){if(bi.active){let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Escape:"back",Enter:"choose",Space:"choose",KeyR:"cancel"}[t.code];e&&(t.preventDefault(),t.repeat||bi.input(e));return}if(t.code==="Escape"&&!t.repeat){tr(!Jn);return}if(!Jn){if(qi&&Rf(!1),t.code==="KeyV"&&!t.repeat){Ef();return}if(t.code==="KeyF"&&!t.repeat){er=!0;return}if(t.code==="Space"){t.preventDefault(),t.repeat||(Mi=!0);return}if(t.code==="KeyC"){t.repeat||(Xi=!0);return}if(t.code==="KeyR"&&!t.repeat){mu();return}t.code.startsWith("Arrow")&&t.preventDefault(),t.repeat||gu.add(t.code)}}},window.onkeyup=t=>gu.delete(t.code),window.onblur=()=>{wf=!1,bi.active&&bi.input("cancel"),tr(!0)},window.onfocus=()=>{wf=!0,sr()},document.onvisibilitychange=()=>{document.hidden&&tr(!0)},pu.onpointerdown=t=>{!Jn&&t.button===0&&(_i={id:t.pointerId,x:t.clientX,y:t.clientY})},pu.onwheel=t=>{Jn||(tt.zoom=mo(tt.zoom+t.deltaY*.008,2.2,8))};function i(t){let e=Kt("#stick").getBoundingClientRect(),n=t.clientX-e.x-e.width/2,s=t.clientY-e.y-e.height/2,r=Math.max(30,Math.hypot(n,s));Ra=n/r,Ia=-s/r,Kt("#stick i").style.transform="translate("+Ra*30+"px,"+-Ia*30+"px)"}Kt("#stick").onpointerdown=t=>{Ea=t.pointerId,i(t)},window.onpointermove=t=>{t.pointerId===Ea&&i(t),_i?.id===t.pointerId&&(E0((t.clientX-_i.x)*.005,(_i.y-t.clientY)*.004),_i.x=t.clientX,_i.y=t.clientY)},window.onpointercancel=window.onpointerup=t=>{_i?.id===t.pointerId&&(_i=null),Ea===t.pointerId&&(Ea=null,Ra=Ia=0,Kt("#stick i").style.transform="")},pu.onpointerleave=t=>{t.pointerType==="mouse"&&(_i=null)},window.onresize=()=>{let t=Math.min(devicePixelRatio,1600/innerWidth,1e3/innerHeight,matchMedia("(pointer:coarse)").matches?1.35:2);Ca.setSize(innerWidth*t,innerHeight*t,!1),cn.aspect=innerWidth/innerHeight,cn.fov=cn.aspect<1?68:61,cn.updateProjectionMatrix(),xo=!0},window.onresize()}async function m2(){Ca=new ea({canvas:pu,antialias:!matchMedia("(pointer:coarse)").matches});let i=[];await m0(d2,t=>{qp(t),Up(t),t.index.count&&i.push(t)}),Kt("#loading").textContent="\u7DDA\u8DEF\u3068\u5EFA\u7269\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026",Kp(an,i,Kn,An,fo);for(let t=0;t<An.width;t++){let e=1024*(t/An.width-.5),n=Xn(e),s=12.25*Math.hypot(1,(Xn(e+1)-Xn(e-1))*.5),r=t*An.width+An.width/2;fo.fill(0,Math.ceil(r+(n-s)*An.width/1024),Math.ceil(r+(n+s)*An.width/1024))}_0=em(an,i,Kn,An,go),En=$p(an,i,An),Vp(an,i,Wi),xs=Km(i,Kn),If=Jm(tt,xs,v0,Pa),Sf=$m(Ce);for(let[t,e]of[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]])Tf.push([...["upper","lower","paw"].map(n=>Ce.getObjectByName(t+"_"+n)),e]);if(Be=Gp(Ca,an,Aa,Ce,nr,Kn),p2(),Da(),ir(0,0,0),!Pa(tt.x,tt.z))throw Error("spawn obstructed");Kt("#loading").hidden=!0,typeof WALK_TEST<"u"&&(window.probe={tower:Be,changeFloor:ho,rail:En,state:tt,clear:Pa,move:v0,cam:cn,legs:Tf,reset:Da,controls:C0,camera:Cf,wall:Af,geo:xs,wings:Sf,dog:Ce,draw:()=>{Cf(),w0(),Ca.render(Be.current?.room||an,cn)}}),requestAnimationFrame(R0)}m2().catch(i=>{console.error(i),Kt("#loading").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002WebGL 2 \u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"});})();
