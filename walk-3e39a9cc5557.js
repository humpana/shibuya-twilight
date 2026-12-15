(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jf=0,Wu=1,$f=2;var Xu=1,jf=2,hi=3,On=0,tn=1,xe=2,Di=0,Ms=1,Is=2,qu=3,Yu=4,Qf=5,Zi=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,Ja=204,$a=205,cd=206,ld=207,ud=208,hd=209,fd=210,dd=211,pd=212,md=213,gd=214,Rc=0,Ic=1,Pc=2,bs=3,Dc=4,Lc=5,Uc=6,Nc=7,Zu=0,xd=1,yd=2,Li=0,_d=1,vd=2,Md=3,bd=4,Sd=5,Td=6,wd=7;var Ku=300,Ps=301,Ds=302,Fc=303,Bc=304,Oo=306,ja=1e3,Yi=1001,Qa=1002,Mn=1003,Ad=1004;var zo=1005;var jn=1006,Oc=1007;var Qi=1008;var Dn=1009,Ju=1010,$u=1011,Cr=1012,zc=1013,ts=1014,ti=1015,es=1016,kc=1017,Vc=1018,Rr=1020,ju=35902,Qu=35899,th=1021,eh=1022,Vn=1023,xr=1026,Ir=1027,Gc=1028,Hc=1029,nh=1030,Wc=1031;var Xc=1033,ko=33776,Vo=33777,Go=33778,Ho=33779,qc=35840,Yc=35841,Zc=35842,Kc=35843,Jc=36196,$c=37492,jc=37496,Qc=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,yl=36285,_l=36286;var bo=2300,tc=2301,Za=2302,Nu=2400,Fu=2401,Bu=2402;var Ed=3200,Cd=3201;var ih=0,Rd=1,Ui="",fe="srgb",Ss="srgb-linear",So="linear",pe="srgb";var vs=7680;var Ou=519,Id=512,Pd=513,Dd=514,sh=515,Ld=516,Ud=517,Nd=518,Fd=519,ec=35044,vl=35048;var rh="300 es",$n=2e3,To=2001;var Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,yo=Math.PI/180,yr=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ht(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function d0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function p0(i,t,e){return i!==t?(e-i)/(t-i):0}function _o(i,t,e){return(1-e)*i+e*t}function m0(i,t,e,n){return _o(i,t,1-Math.exp(-e*n))}function g0(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function x0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function v0(i,t){return i+Math.random()*(t-i)}function M0(i){return i*(.5-Math.random())}function b0(i){i!==void 0&&(bf=i);let t=bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function S0(i){return i*yo}function T0(i){return i*yr}function w0(i){return(i&i-1)===0&&i!==0}function A0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function C0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t={DEG2RAD:yo,RAD2DEG:yr,generateUUID:wi,clamp:Ht,euclideanModulo:oh,mapLinear:d0,inverseLerp:p0,lerp:_o,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:y0,randInt:_0,randFloat:v0,randFloatSpread:M0,seededRandom:b0,degToRad:S0,radToDeg:T0,isPowerOfTwo:w0,ceilPowerOfTwo:A0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:C0,normalize:he,denormalize:Jn},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==x){let m=1-a,g=c*f+l*d+u*x+h*_,T=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let v=Math.sqrt(S),b=Math.atan2(v,g*T);m=Math.sin(m*b)/v,a=Math.sin(a*b)/v}let p=a*T;if(c=c*m+f*p,l=l*m+d*p,u=u*m+x*p,h=h*m+_*p,m===1-a){let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*d-l*f,t[e+1]=c*x+u*f+l*h-a*d,t[e+2]=l*x+u*d+a*f-c*h,t[e+3]=u*x-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lu.copy(this).projectOnVector(t),this.sub(lu)}reflect(t){return this.sub(lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new U,Sf=new pn,qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],_=s[0],m=s[3],g=s[6],T=s[1],S=s[4],p=s[7],v=s[2],b=s[5],w=s[8];return r[0]=o*_+a*T+c*v,r[3]=o*m+a*S+c*b,r[6]=o*g+a*p+c*w,r[1]=l*_+u*T+h*v,r[4]=l*m+u*S+h*b,r[7]=l*g+u*p+h*w,r[2]=f*_+d*T+x*v,r[5]=f*m+d*S+x*b,r[8]=f*g+d*p+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,x=e*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uu.makeScale(t,e)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new qt;function ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){let i=_r("canvas");return i.style.display="block",i}var Tf={};function vr(i){i in Tf||(Tf[i]=!0,console.warn(i))}function Od(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:So,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}var ie=R0();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=_r("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I0=0,Mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hu(s[o].image)):r.push(hu(s[o]))}else r=hu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var P0=0,fu=new U,un=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=jn,o=Qi,a=Vn,c=Dn,l=i.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=wi(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ja:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ja:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ku;un.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,p=(d+1)/2,v=(g+1)/2,b=(u+f)/4,w=(h+_)/4,E=(x+m)/4;return S>p&&S>v?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=w/n):p>v?p<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),n=b/s,r=E/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=w/r,s=E/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(h-_)/T,this.z=(f-u)/T,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wo=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ho),Aa.subVectors(this.max,ho),er.subVectors(t.a,ho),nr.subVectors(t.b,ho),ir.subVectors(t.c,ho),Vi.subVectors(nr,er),Gi.subVectors(ir,nr),gs.subVectors(er,ir);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-gs.z,gs.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,gs.z,0,-gs.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-gs.y,gs.x,0];return!du(e,er,nr,ir,Aa)||(e=[1,0,0,0,1,0,0,0,1],!du(e,er,nr,ir,Aa))?!1:(Ea.crossVectors(Vi,Gi),e=[Ea.x,Ea.y,Ea.z],du(e,er,nr,ir,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,wa=new Ee,er=new U,nr=new U,ir=new U,Vi=new U,Gi=new U,gs=new U,ho=new U,Aa=new U,Ea=new U,xs=new U;function du(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var D0=new Ee,fo=new U,pu=new U,Ci=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):D0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);let e=fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(pu)),this.expandByPoint(fo.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mi=new U,mu=new U,Ca=new U,Hi=new U,gu=new U,Ra=new U,xu=new U,Ki=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mu.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=Hi.dot(this.direction),c=-Hi.dot(Ca),l=Hi.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(mu).addScaledVector(Ca,f),d}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){gu.subVectors(e,t),Ra.subVectors(n,t),xu.crossVectors(gu,Ra);let o=this.direction.dot(xu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);let c=a*this.direction.dot(Ra.crossVectors(Hi,Ra));if(c<0)return null;let l=a*this.direction.dot(gu.cross(Hi));if(l<0||c+l>o)return null;let u=-a*Hi.dot(xu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=x,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,x=l*u,_=l*h;e[0]=f+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,x=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=x*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+x,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L0,t,U0)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Wi.crossVectors(n,Rn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Wi.crossVectors(n,Rn)),Wi.normalize(),Ia.crossVectors(Rn,Wi),s[0]=Wi.x,s[4]=Ia.x,s[8]=Rn.x,s[1]=Wi.y,s[5]=Ia.y,s[9]=Rn.y,s[2]=Wi.z,s[6]=Ia.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],_=n[6],m=n[10],g=n[14],T=n[3],S=n[7],p=n[11],v=n[15],b=s[0],w=s[4],E=s[8],y=s[12],M=s[1],C=s[5],A=s[9],R=s[13],P=s[2],L=s[6],N=s[10],H=s[14],k=s[3],O=s[7],W=s[11],F=s[15];return r[0]=o*b+a*M+c*P+l*k,r[4]=o*w+a*C+c*L+l*O,r[8]=o*E+a*A+c*N+l*W,r[12]=o*y+a*R+c*H+l*F,r[1]=u*b+h*M+f*P+d*k,r[5]=u*w+h*C+f*L+d*O,r[9]=u*E+h*A+f*N+d*W,r[13]=u*y+h*R+f*H+d*F,r[2]=x*b+_*M+m*P+g*k,r[6]=x*w+_*C+m*L+g*O,r[10]=x*E+_*A+m*N+g*W,r[14]=x*y+_*R+m*H+g*F,r[3]=T*b+S*M+p*P+v*k,r[7]=T*w+S*C+p*L+v*O,r[11]=T*E+S*A+p*N+v*W,r[15]=T*y+S*R+p*H+v*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],_=t[7],m=t[11],g=t[15];return x*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+g*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],_=t[13],m=t[14],g=t[15],T=h*m*l-_*f*l+_*c*d-a*m*d-h*c*g+a*f*g,S=x*f*l-u*m*l-x*c*d+o*m*d+u*c*g-o*f*g,p=u*_*l-x*h*l+x*a*d-o*_*d-u*a*g+o*h*g,v=x*h*c-u*_*c-x*a*f+o*_*f+u*a*m-o*h*m,b=e*T+n*S+s*p+r*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=T*w,t[1]=(_*f*r-h*m*r-_*s*d+n*m*d+h*s*g-n*f*g)*w,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*g+n*c*g)*w,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=S*w,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*g+e*f*g)*w,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*g-e*c*g)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=p*w,t[9]=(x*h*r-u*_*r-x*n*d+e*_*d+u*n*g-e*h*g)*w,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*g+e*a*g)*w,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=v*w,t[13]=(u*_*s-x*h*s+x*n*f-e*_*f-u*n*m+e*h*m)*w,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,x=r*h,_=o*u,m=o*h,g=a*h,T=c*l,S=c*u,p=c*h,v=n.x,b=n.y,w=n.z;return s[0]=(1-(_+g))*v,s[1]=(d+p)*v,s[2]=(x-S)*v,s[3]=0,s[4]=(d-p)*b,s[5]=(1-(f+g))*b,s[6]=(m+T)*b,s[7]=0,s[8]=(x+S)*w,s[9]=(m-T)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let l=1/r,u=1/o,h=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=$n,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,_;if(c)x=r/(o-r),_=o*r/(o-r);else if(a===$n)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===To)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,_;if(c)x=1/(o-r),_=o/(o-r);else if(a===$n)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===To)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new U,Zn=new Ut,L0=new U(0,0,0),U0=new U(1,1,1),Wi=new U,Ia=new U,Rn=new U,Ef=new Ut,Cf=new pn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},N0=0,Rf=new U,rr=new pn,bi=new Ut,Pa=new U,po=new U,F0=new U,B0=new pn,If=new U(1,0,0),Pf=new U(0,1,0),Df=new U(0,0,1),Lf={type:"added"},O0={type:"removed"},or={type:"childadded",child:null},yu={type:"childremoved",child:null},Qe=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new mn,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new qt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(If,t)}rotateY(t){return this.rotateOnAxis(Pf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return Rf.copy(t).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(If,t)}translateY(t){return this.translateOnAxis(Pf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(po,Pa,this.up):bi.lookAt(Pa,po,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(bi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lf),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(O0),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,B0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new U(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new U,Si=new U,_u=new U,Ti=new U,ar=new U,cr=new U,Uf=new U,vu=new U,Mu=new U,bu=new U,Su=new Se,Tu=new Se,wu=new Se,ln=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Si.subVectors(n,e),_u.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Si),c=Kn.dot(_u),l=Si.dot(Si),u=Si.dot(_u),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Su.setScalar(0),Tu.setScalar(0),wu.setScalar(0),Su.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,n),wu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(Tu,r.y),o.addScaledVector(wu,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Si.subVectors(t,e),Kn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),cr.subVectors(r,n),vu.subVectors(t,n);let c=ar.dot(vu),l=cr.dot(vu);if(c<=0&&l<=0)return e.copy(n);Mu.subVectors(t,s);let u=ar.dot(Mu),h=cr.dot(Mu);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ar,o);bu.subVectors(t,r);let d=ar.dot(bu),x=cr.dot(bu);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(cr,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return Uf.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(Uf,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=oh(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Au(o,r,t+1/3),this.g=Au(o,r,t),this.b=Au(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return ie.workingToColorSpace(an.copy(this),t),Math.round(Ht(an.r*255,0,255))*65536+Math.round(Ht(an.g*255,0,255))*256+Math.round(Ht(an.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=fe){ie.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Da);let n=_o(Xi.h,Da.h,e),s=_o(Xi.s,Da.s,e),r=_o(Xi.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Pt;Pt.NAMES=zd;var z0=0,Ri=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Ms,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jt=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new U,La=new bt,k0=0,ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var Ao=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eo=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},V0=0,Bn=new Ut,Eu=new Qe,lr=new U,In=new Ee,mo=new Ee,qe=new U,se=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?Eo:Ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Eu.lookAt(t),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(In.min,mo.min),In.expandByPoint(qe),qe.addVectors(In.max,mo.max),In.expandByPoint(qe)):(In.expandByPoint(mo.min),In.expandByPoint(mo.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)qe.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(t,l),qe.add(lr)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new U,c[E]=new U;let l=new U,u=new U,h=new U,f=new bt,d=new bt,x=new bt,_=new U,m=new U;function g(E,y,M){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,y),x.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(C),a[E].add(_),a[y].add(_),a[M].add(_),c[E].add(m),c[y].add(m),c[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let E=0,y=T.length;E<y;++E){let M=T[E],C=M.start,A=M.count;for(let R=C,P=C+A;R<P;R+=3)g(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new U,p=new U,v=new U,b=new U;function w(E){v.fromBufferAttribute(s,E),b.copy(v);let y=a[E];S.copy(y),S.sub(v.multiplyScalar(v.dot(y))).normalize(),p.crossVectors(b,y);let C=p.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,C)}for(let E=0,y=T.length;E<y;++E){let M=T[E],C=M.start,A=M.count;for(let R=C,P=C+A;R<P;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let g=0;g<u;g++)f[x++]=l[d++]}return new ee(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nf=new Ut,ys=new Ki,Ua=new Ci,Ff=new U,Na=new U,Fa=new U,Ba=new U,Cu=new U,Oa=new U,Bf=new U,za=new U,Ot=class extends Qe{constructor(t=new se,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Cu.fromBufferAttribute(h,t),o?Oa.addScaledVector(Cu,u):Oa.addScaledVector(Cu.sub(e),u))}e.add(Oa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Ua.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ua,Ff)===null||ys.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],g=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let p=T,v=S;p<v;p+=3){let b=a.getX(p),w=a.getX(p+1),E=a.getX(p+2);s=ka(this,g,t,n,l,u,h,b,w,E),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,g=_;m<g;m+=3){let T=a.getX(m),S=a.getX(m+1),p=a.getX(m+2);s=ka(this,o,t,n,l,u,h,T,S,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],g=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let p=T,v=S;p<v;p+=3){let b=p,w=p+1,E=p+2;s=ka(this,g,t,n,l,u,h,b,w,E),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=x,g=_;m<g;m+=3){let T=m,S=m+1,p=m+2;s=ka(this,o,t,n,l,u,h,T,S,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function G0(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===On,a),c===null)return null;za.copy(a),za.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(za);return l<e.near||l>e.far?null:{distance:l,point:za.clone(),object:i}}function ka(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Na),i.getVertexPosition(c,Fa),i.getVertexPosition(l,Ba);let u=G0(i,t,e,n,Na,Fa,Ba,Bf);if(u){let h=new U;ln.getBarycoord(Bf,Na,Fa,Ba,h),s&&(u.uv=ln.getInterpolatedAttribute(s,a,c,l,h,new bt)),r&&(u.uv1=ln.getInterpolatedAttribute(r,a,c,l,h,new bt)),o&&(u.normal=ln.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};ln.getNormal(Na,Fa,Ba,f.normal),u.face=f,u.barycoord=h}return u}var ae=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function x(_,m,g,T,S,p,v,b,w,E,y){let M=p/w,C=v/E,A=p/2,R=v/2,P=b/2,L=w+1,N=E+1,H=0,k=0,O=new U;for(let W=0;W<N;W++){let F=W*C-R;for(let V=0;V<L;V++){let Y=V*M-A;O[_]=Y*T,O[m]=F*S,O[g]=P,l.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[g]=b>0?1:-1,u.push(O.x,O.y,O.z),h.push(V/w),h.push(1-W/E),H+=1}}for(let W=0;W<E;W++)for(let F=0;F<w;F++){let V=f+F+L*W,Y=f+F+L*(W+1),Q=f+(F+1)+L*(W+1),nt=f+(F+1)+L*W;c.push(V,Y,nt),c.push(Y,Q,nt),k+=6}a.addGroup(d,k,y),d+=k,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function H0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Ml={clone:Ls,merge:hn},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ne=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Co=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new U,Of=new bt,zf=new bt,ke=class extends Co{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Of,zf),e.subVectors(zf,Of)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,hr=1,rc=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(ur,hr,t,e);s.layers=this.layers,this.add(s);let r=new ke(ur,hr,t,e);r.layers=this.layers,this.add(r);let o=new ke(ur,hr,t,e);o.layers=this.layers,this.add(o);let a=new ke(ur,hr,t,e);a.layers=this.layers,this.add(a);let c=new ke(ur,hr,t,e);c.layers=this.layers,this.add(c);let l=new ke(ur,hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ro=class extends un{constructor(t=[],e=Ps,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oc=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new ne({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Di});r.uniforms.tEquirect.value=e;let o=new Ot(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=jn),new rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},de=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ts=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,li=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ac=class extends un{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Mn,u=Mn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new Ut,kf=new Ut,Va=[],Vf=new Ee,Y0=new Ut,go=new Ot,xo=new Ci,Qn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ee),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),Vf.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(Vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fr),xo.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),t.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),kf.multiplyMatrices(n,fr),go.matrixWorld=kf,go.raycast(t,Va);for(let o=0,a=Va.length;o<a;o++){let c=Va[o];c.instanceId=r,c.object=this,e.push(c)}Va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(s*this.count),s,this.count,Gc,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ru=new U,Z0=new U,K0=new qt,cn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ru.subVectors(n,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ru),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||K0.getNormalMatrix(t),s=this.coplanarPoint(Ru).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Ci,J0=new bt(.5,.5),Ga=new U,wr=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],_=r[9],m=r[10],g=r[11],T=r[12],S=r[13],p=r[14],v=r[15];if(s[0].setComponents(l-o,d-u,g-x,v-T).normalize(),s[1].setComponents(l+o,d+u,g+x,v+T).normalize(),s[2].setComponents(l+a,d+h,g+_,v+S).normalize(),s[3].setComponents(l-a,d-h,g-_,v-S).normalize(),n)s[4].setComponents(c,f,m,p).normalize(),s[5].setComponents(l-c,d-f,g-m,v-p).normalize();else if(s[4].setComponents(l-c,d-f,g-m,v-p).normalize(),e===$n)s[5].setComponents(l+c,d+f,g+m,v+p).normalize();else if(e===To)s[5].setComponents(c,f,m,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=J0.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cc=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gf=new Ut,zu=new Ki,Ha=new Ci,Wa=new U,Io=class extends Qe{constructor(t=new se,e=new cc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Gf.copy(s).invert(),zu.copy(t.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,_=d;x<_;x++){let m=l.getX(x);Wa.fromBufferAttribute(h,m),Hf(Wa,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,_=d;x<_;x++)Wa.fromBufferAttribute(h,x),Hf(Wa,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hf(i,t,e,n,s,r,o){let a=zu.distanceSqToPoint(i);if(a<e){let c=new U;zu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ye=class extends un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Po=class extends un{constructor(t,e,n=ts,s,r,o,a=Mn,c=Mn,l,u=xr,h=1){if(u!==xr&&u!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Do=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ze=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,_=[],m=n/2,g=0;T(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function T(){let p=new U,v=new U,b=0,w=(e-t)/n;for(let E=0;E<=r;E++){let y=[],M=E/r,C=M*(e-t)+t;for(let A=0;A<=s;A++){let R=A/s,P=R*c+a,L=Math.sin(P),N=Math.cos(P);v.x=C*L,v.y=-M*n+m,v.z=C*N,h.push(v.x,v.y,v.z),p.set(L,w,N).normalize(),f.push(p.x,p.y,p.z),d.push(R,1-M),y.push(x++)}_.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let M=_[y][E],C=_[y+1][E],A=_[y+1][E+1],R=_[y][E+1];(t>0||y!==0)&&(u.push(M,C,R),b+=3),(e>0||y!==r-1)&&(u.push(C,A,R),b+=3)}l.addGroup(g,b,0),g+=b}function S(p){let v=x,b=new bt,w=new U,E=0,y=p===!0?t:e,M=p===!0?1:-1;for(let A=1;A<=s;A++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),x++;let C=x;for(let A=0;A<=s;A++){let P=A/s*c+a,L=Math.cos(P),N=Math.sin(P);w.x=y*N,w.y=m*M,w.z=y*L,h.push(w.x,w.y,w.z),f.push(0,M,0),b.x=L*.5+.5,b.y=N*.5*M+.5,d.push(b.x,b.y),x++}for(let A=0;A<s;A++){let R=v+A,P=C+A;p===!0?u.push(P,P+1,R):u.push(P+1,P,R),E+=3}l.addGroup(g,E,p===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lc=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let S=new U,p=new U,v=new U;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],p),d(e[b+2],v),c(S,p,v,T)}function c(T,S,p,v){let b=v+1,w=[];for(let E=0;E<=b;E++){w[E]=[];let y=T.clone().lerp(p,E/b),M=S.clone().lerp(p,E/b),C=b-E;for(let A=0;A<=C;A++)A===0&&E===b?w[E][A]=y:w[E][A]=y.clone().lerp(M,A/C)}for(let E=0;E<b;E++)for(let y=0;y<2*(b-E)-1;y++){let M=Math.floor(y/2);y%2===0?(f(w[E][M+1]),f(w[E+1][M]),f(w[E][M])):(f(w[E][M+1]),f(w[E+1][M+1]),f(w[E+1][M]))}}function l(T){let S=new U;for(let p=0;p<r.length;p+=3)S.x=r[p+0],S.y=r[p+1],S.z=r[p+2],S.normalize().multiplyScalar(T),r[p+0]=S.x,r[p+1]=S.y,r[p+2]=S.z}function u(){let T=new U;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let p=m(T)/2/Math.PI+.5,v=g(T)/Math.PI+.5;o.push(p,1-v)}x(),h()}function h(){for(let T=0;T<o.length;T+=6){let S=o[T+0],p=o[T+2],v=o[T+4],b=Math.max(S,p,v),w=Math.min(S,p,v);b>.9&&w<.1&&(S<.2&&(o[T+0]+=1),p<.2&&(o[T+2]+=1),v<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,S){let p=T*3;S.x=t[p+0],S.y=t[p+1],S.z=t[p+2]}function x(){let T=new U,S=new U,p=new U,v=new U,b=new bt,w=new bt,E=new bt;for(let y=0,M=0;y<r.length;y+=9,M+=6){T.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),p.set(r[y+6],r[y+7],r[y+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),v.copy(T).add(S).add(p).divideScalar(3);let C=m(v);_(b,M+0,T,C),_(w,M+2,S,C),_(E,M+4,p,C)}}function _(T,S,p,v){v<0&&T.x===1&&(o[S]=T.x-1),p.x===0&&p.z===0&&(o[S]=v/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new bt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,c=new Ut;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ht(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lo=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uc=class extends Lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new U,Iu=new lh,Pu=new lh,Du=new lh,Ii=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),l=Xa);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),Iu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,_,m),Pu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,_,m),Du.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,_,m)}else this.curveType==="catmullrom"&&(Iu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Pu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Du.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Iu.calc(c),Pu.calc(c),Du.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function $0(i,t){let e=1-i;return e*e*t}function j0(i,t){return 2*(1-i)*i*t}function Q0(i,t){return i*i*t}function vo(i,t,e,n){return $0(i,t)+j0(i,e)+Q0(i,n)}function tg(i,t){let e=1-i;return e*e*e*t}function eg(i,t){let e=1-i;return 3*e*e*i*t}function ng(i,t){return 3*(1-i)*i*i*t}function ig(i,t){return i*i*i*t}function Mo(i,t,e,n,s){return tg(i,t)+eg(i,e)+ng(i,n)+ig(i,s)}var hc=class extends zn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fc=class extends zn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y),Mo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends zn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends zn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends zn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ws=class extends zn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y),vo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Wf(a,c.x,l.x,u.x,h.x),Wf(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},sg=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Ii,CubicBezierCurve:hc,CubicBezierCurve3:fc,EllipseCurve:Lo,LineCurve:dc,LineCurve3:pc,QuadraticBezierCurve:mc,QuadraticBezierCurve3:ws,SplineCurve:gc});var As=class i extends lc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ce=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],x=[],_=[],m=[];for(let g=0;g<u;g++){let T=g*f-o;for(let S=0;S<l;S++){let p=S*h-r;x.push(p,-T,0),_.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let T=0;T<a;T++){let S=T+l*g,p=T+l*(g+1),v=T+1+l*(g+1),b=T+1+l*g;d.push(S,p,b),d.push(p,v,b)}this.setIndex(d),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new U,f=new U,d=[],x=[],_=[],m=[];for(let g=0;g<=n;g++){let T=[],S=g/n,p=0;g===0&&o===0?p=.5/e:g===n&&c===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let b=v/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(b+p,1-S),T.push(l++)}u.push(T)}for(let g=0;g<n;g++)for(let T=0;T<e;T++){let S=u[g][T+1],p=u[g][T],v=u[g+1][T],b=u[g+1][T+1];(g!==0||o>0)&&d.push(S,p,b),(g!==n-1||c<Math.PI)&&d.push(p,v,b)}this.setIndex(d),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ar=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new U,h=new U,f=new U;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,g=(s+1)*(d-1)+x,T=(s+1)*d+x;o.push(_,m,T),o.push(m,g,T)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Es=class i extends se{constructor(t=new ws(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new bt,u=new U,h=[],f=[],d=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),T(),g()}function m(S){u=t.getPointAt(S/e,u);let p=o.normals[S],v=o.binormals[S];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,E=Math.sin(w),y=-Math.cos(w);c.x=y*p.x+E*v.x,c.y=y*p.y+E*v.y,c.z=y*p.z+E*v.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let p=1;p<=s;p++){let v=(s+1)*(S-1)+(p-1),b=(s+1)*S+(p-1),w=(s+1)*S+p,E=(s+1)*(S-1)+p;x.push(v,b,E),x.push(b,w,E)}}function T(){for(let S=0;S<=e;S++)for(let p=0;p<=s;p++)l.x=S/e,l.y=p/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ge=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xc=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case Bu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,c=2*n-e;break;case Bu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,g=-f*m+2*f*_-f*x,T=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,S=(-1-d)*m+(1.5+d)*_+.5*x,p=d*m-d*_;for(let v=0;v!==a;++v)r[v]=g*o[u+v]+T*o[l+v]+S*o[c+v]+p*o[h+v];return r}},vc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Mc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let _=e[h+x];if(_!==e[f+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=tc;var $i=class extends Pn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=bo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="color";var Sc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Sc.prototype.ValueTypeName="number";var Tc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Uo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Pn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=bo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ac=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kd=new Ac,Er=class{constructor(t){this.manager=t!==void 0?t:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=new WeakMap,Ec=class extends Er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ka.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=dr.get(o);h===void 0&&(h=[],dr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=_r("img");function c(){u(),e&&e(this);let h=dr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}dr.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),Ka.remove(`image:${t}`);let f=dr.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ka.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var kn=class extends Er{constructor(t){super(t)}load(t,e,n,s){let r=new un,o=new Ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},No=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Rs=class extends No{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lu=new Ut,Xf=new U,qf=new U,ku=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),Lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fo=class extends Co{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vu=class extends ku{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Cc=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var uh="\\[\\]\\.:\\/",og=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",ag="[^"+uh.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",hh),lg=/(WCOD+)?/.source.replace("WCOD",ag),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),fg=new RegExp("^"+cg+lg+ug+hg+"$"),dg=["material","materials","bones","map"],Gu=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Gu;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var Yf=new Ut,Bo=class{constructor(t,e,n=0,s=1/0){this.ray=new Ki(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(t,e=!0,n=[]){return Hu(t,this,n,e),n.sort(Zf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hu(t[s],this,n,e);return n.sort(Zf),n}};function Zf(i,t){return i.distance-t.distance}function Hu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hu(r[o],t,e,!0)}}var Kf=new U,Ya=new U,pr=new U,mr=new U,Uu=new U,pg=new U,mg=new U,gn=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Kf.subVectors(t,this.start),Ya.subVectors(this.end,this.start);let n=Ya.dot(Ya),r=Ya.dot(Kf)/n;return e&&(r=Ht(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=pg,n=mg){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;pr.subVectors(l,a),mr.subVectors(u,c),Uu.subVectors(a,c);let h=pr.dot(pr),f=mr.dot(mr),d=mr.dot(Uu);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Ht(o,0,1);else{let x=pr.dot(Uu);if(f<=s)o=0,r=Ht(-x/h,0,1);else{let _=pr.dot(mr),m=h*f-_*_;m!==0?r=Ht((_*d-x*f)/m,0,1):r=0,o=(_*r+d)/f,o<0?(o=0,r=Ht(-x/h,0,1)):o>1&&(o=1,r=Ht((_-x)/h,0,1))}}return e.copy(a).add(pr.multiplyScalar(r)),n.copy(c).add(mr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function fh(i,t,e,n){let s=gg(n);switch(e){case th:return i*t;case Gc:return i*t/s.components*s.byteLength;case Hc:return i*t/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case qc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Jc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gg(i){switch(i){case Dn:case Ju:return{byteLength:1,components:1};case Cr:case $u:case es:return{byteLength:2,components:1};case kc:case Vc:return{byteLength:2,components:4};case ts:case zc:case ti:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function up(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vg(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,v1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Rx=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:Sg,alphamap_pars_fragment:Tg,alphatest_fragment:wg,alphatest_pars_fragment:Ag,aomap_fragment:Eg,aomap_pars_fragment:Cg,batching_pars_vertex:Rg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Dg,bsdfs:Lg,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Vg,color_pars_vertex:Gg,color_vertex:Hg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:Kg,emissivemap_pars_fragment:Jg,colorspace_fragment:$g,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:c1,lightmap_pars_fragment:l1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:h1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:y1,lights_physical_pars_fragment:_1,lights_fragment_begin:v1,lights_fragment_maps:M1,lights_fragment_end:b1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:w1,logdepthbuf_vertex:A1,map_fragment:E1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:I1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:D1,morphinstance_vertex:L1,morphcolor_vertex:U1,morphnormal_vertex:N1,morphtarget_pars_vertex:F1,morphtarget_vertex:B1,normal_fragment_begin:O1,normal_fragment_maps:z1,normal_pars_fragment:k1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:Z1,packing:K1,premultiplied_alpha_fragment:J1,project_vertex:$1,dithering_fragment:j1,dithering_pars_fragment:Q1,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:cx,skinnormal_vertex:lx,specularmap_fragment:ux,specularmap_pars_fragment:hx,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:yx,worldpos_vertex:_x,background_vert:vx,background_frag:Mx,backgroundCube_vert:bx,backgroundCube_frag:Sx,cube_vert:Tx,cube_frag:wx,depth_vert:Ax,depth_frag:Ex,distanceRGBA_vert:Cx,distanceRGBA_frag:Rx,equirect_vert:Ix,equirect_frag:Px,linedashed_vert:Dx,linedashed_frag:Lx,meshbasic_vert:Ux,meshbasic_frag:Nx,meshlambert_vert:Fx,meshlambert_frag:Bx,meshmatcap_vert:Ox,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Kx,shadow_vert:Jx,shadow_frag:$x,sprite_vert:jx,sprite_frag:Qx},xt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},fi={basic:{uniforms:hn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:hn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:hn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:hn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:hn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:hn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:hn([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:hn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:hn([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:hn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:hn([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:hn([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:hn([xt.lights,xt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};fi.physical={uniforms:hn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var bl={r:0,b:0,g:0},Us=new mn,ty=new Ut;function ey(i,t,e,n,s,r,o){let a=new Pt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function x(S){let p=S.isScene===!0?S.background:null;return p&&p.isTexture&&(p=(S.backgroundBlurriness>0?e:t).get(p)),p}function _(S){let p=!1,v=x(S);v===null?g(a,c):v&&v.isColor&&(g(v,1),p=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,p){let v=x(p);v&&(v.isCubeTexture||v.mapping===Oo)?(u===void 0&&(u=new Ot(new ae(1,1,1),new ne({name:"BackgroundCubeMaterial",uniforms:Ls(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Us.copy(p.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(Us)),u.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,(h!==v||f!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ot(new ce(2,2),new ne({name:"BackgroundMaterial",uniforms:Ls(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,p){S.getRGB(bl,ch(i)),n.buffers.color.setClear(bl.r,bl.g,bl.b,p,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,p=1){a.set(S),c=p,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,g(a,c)},render:_,addToRenderList:m,dispose:T}}function ny(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,A,R,P){let L=!1,N=h(R,A,C);r!==N&&(r=N,l(r.object)),L=d(M,R,A,P),L&&x(M,R,A,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,p(M,C,A,R),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,A){let R=A.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let L=P[C.id];L===void 0&&(L={},P[C.id]=L);let N=L[R];return N===void 0&&(N=f(c()),L[R]=N),N}function f(M){let C=[],A=[],R=[];for(let P=0;P<e;P++)C[P]=0,A[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:R,object:M,attributes:{},index:null}}function d(M,C,A,R){let P=r.attributes,L=C.attributes,N=0,H=A.getAttributes();for(let k in H)if(H[k].location>=0){let W=P[k],F=L[k];if(F===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),W===void 0||W.attribute!==F||F&&W.data!==F.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function x(M,C,A,R){let P={},L=C.attributes,N=0,H=A.getAttributes();for(let k in H)if(H[k].location>=0){let W=L[k];W===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));let F={};F.attribute=W,W&&W.data&&(F.data=W.data),P[k]=F,N++}r.attributes=P,r.attributesNum=N,r.index=R}function _(){let M=r.newAttributes;for(let C=0,A=M.length;C<A;C++)M[C]=0}function m(M){g(M,0)}function g(M,C){let A=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;A[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),P[M]!==C&&(i.vertexAttribDivisor(M,C),P[M]=C)}function T(){let M=r.newAttributes,C=r.enabledAttributes;for(let A=0,R=C.length;A<R;A++)C[A]!==M[A]&&(i.disableVertexAttribArray(A),C[A]=0)}function S(M,C,A,R,P,L,N){N===!0?i.vertexAttribIPointer(M,C,A,P,L):i.vertexAttribPointer(M,C,A,R,P,L)}function p(M,C,A,R){_();let P=R.attributes,L=A.getAttributes(),N=C.defaultAttributeValues;for(let H in L){let k=L[H];if(k.location>=0){let O=P[H];if(O===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),O!==void 0){let W=O.normalized,F=O.itemSize,V=t.get(O);if(V===void 0)continue;let Y=V.buffer,Q=V.type,nt=V.bytesPerElement,G=Q===i.INT||Q===i.UNSIGNED_INT||O.gpuType===zc;if(O.isInterleavedBufferAttribute){let J=O.data,st=J.stride,ft=O.offset;if(J.isInstancedInterleavedBuffer){for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt,J.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<k.locationSize;dt++)m(k.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let dt=0;dt<k.locationSize;dt++)S(k.location+dt,F/k.locationSize,Q,W,st*nt,(ft+F/k.locationSize*dt)*nt,G)}else{if(O.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)g(k.location+J,O.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let J=0;J<k.locationSize;J++)S(k.location+J,F/k.locationSize,Q,W,F*nt,F/k.locationSize*J*nt,G)}}else if(N!==void 0){let W=N[H];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(k.location,W);break;case 3:i.vertexAttrib3fv(k.location,W);break;case 4:i.vertexAttrib4fv(k.location,W);break;default:i.vertexAttrib1fv(k.location,W)}}}}T()}function v(){E();for(let M in n){let C=n[M];for(let A in C){let R=C[A];for(let P in R)u(R[P].object),delete R[P];delete C[A]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let A in C){let R=C[A];for(let P in R)u(R[P].object),delete R[P];delete C[A]}delete n[M.id]}function w(M){for(let C in n){let A=n[C];if(A[M.id]===void 0)continue;let R=A[M.id];for(let P in R)u(R[P].object),delete R[P];delete A[M.id]}}function E(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function iy(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*f[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),p=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:p,vertexTextures:v,maxSamples:b}}function ry(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,S=T*4,p=g.clippingState||null;c.value=p,p=u(x,f,S,d);for(let v=0;v!==S;++v)p[v]=e[v];g.clippingState=p,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let g=d+_*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,p=d;S!==_;++S,p+=4)o.copy(h[S]).applyMatrix4(T,a),o.normal.toArray(m,p),m[p+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function oy(i){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=Ps:a===Bc&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Bc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=4,Vd=[.125,.215,.35,.446,.526,.582],Bs=20,dh=new Fo,Gd=new Pt,ph=null,mh=0,gh=0,xh=!1,Fs=(1+Math.sqrt(5))/2,Pr=1/Fs,Hd=[new U(-Fs,Pr,0),new U(Fs,Pr,0),new U(-Pr,0,Fs),new U(Pr,0,Fs),new U(0,Fs,-Pr),new U(0,Fs,Pr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ay=new U,wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ay}=r;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=xh,t.scissorTest=!1,Sl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:es,format:Vn,colorSpace:Ss,depthBuffer:!1},s=Wd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cy(r)),this._blurMaterial=ly(r,t,e)}return s}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,dh)}_sceneToCubeUV(t,e,n,s,r){let c=new ke(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Gd),h.toneMapping=Li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Jt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Ot(new ae,_),g=!1,T=t.background;T?T.isColor&&(_.color.copy(T),t.background=null,g=!0):(_.color.copy(Gd),g=!0);for(let S=0;S<6;S++){let p=S%3;p===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):p===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let v=this._cubeSize;Sl(s,p*v,S>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Sl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,dh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hd[(s-r-1)%Hd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),_=r/x,m=isFinite(r)?1+Math.floor(u*_):Bs;m>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bs}`);let g=[],T=0;for(let w=0;w<Bs;++w){let E=w/_,y=Math.exp(-E*E/2);g.push(y),w===0?T+=y:w<m&&(T+=2*y)}for(let w=0;w<g.length;w++)g[w]=g[w]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=x,f.mipInt.value=S-n;let p=this._sizeLods[s],v=3*p*(s>S-Dr?s-S+Dr:0),b=4*(this._cubeSize-p);Sl(e,v,b,3*p,2*p),c.setRenderTarget(e),c.render(h,dh)}};function cy(i){let t=[],e=[],n=[],s=i,r=i-Dr+1+Vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Dr?c=Vd[o-i+Dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,_=3,m=2,g=1,T=new Float32Array(_*x*d),S=new Float32Array(m*x*d),p=new Float32Array(g*x*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,E=b>2?0:-1,y=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];T.set(y,_*x*b),S.set(f,m*x*b);let M=[b,b,b,b,b,b];p.set(M,g*x*b)}let v=new se;v.setAttribute("position",new ee(T,_)),v.setAttribute("uv",new ee(S,m)),v.setAttribute("faceIndex",new ee(p,g)),t.push(v),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wd(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ly(i,t,e){let n=new Float32Array(Bs),s=new U(0,1,0);return new ne({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Xd(){return new ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function qd(){return new ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function uy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fc||c===Bc,u=c===Ps||c===Ds;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new wl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new wl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fy(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,_=0;if(d!==null){let T=d.array;_=d.version;for(let S=0,p=T.length;S<p;S+=3){let v=T[S+0],b=T[S+1],w=T[S+2];f.push(v,b,b,w,w,v)}}else if(x!==void 0){let T=x.array;_=x.version;for(let S=0,p=T.length/3-1;S<p;S+=3){let v=S+0,b=S+1,w=S+2;f.push(v,b,b,w,w,v)}}else return;let m=new(ah(f)?Eo:Ao)(f,1);m.version=_;let g=r.get(h);g&&t.remove(g),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function dy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),e.update(d,n,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let g=0;g<x;g++)m+=d[g];e.update(m,n,1)}function h(f,d,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,x);let g=0;for(let T=0;T<x;T++)g+=d[T]*_[T];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function py(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function my(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let p=a.attributes.position.count*S,v=1;p>t.maxTextureSize&&(v=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let b=new Float32Array(p*v*4*h),w=new wo(b,p,v,h);w.type=ti,w.needsUpdate=!0;let E=S*4;for(let M=0;M<h;M++){let C=m[M],A=g[M],R=T[M],P=p*v*4*M;for(let L=0;L<C.count;L++){let N=L*E;d===!0&&(s.fromBufferAttribute(C,L),b[P+N+0]=s.x,b[P+N+1]=s.y,b[P+N+2]=s.z,b[P+N+3]=0),x===!0&&(s.fromBufferAttribute(A,L),b[P+N+4]=s.x,b[P+N+5]=s.y,b[P+N+6]=s.z,b[P+N+7]=0),_===!0&&(s.fromBufferAttribute(R,L),b[P+N+8]=s.x,b[P+N+9]=s.y,b[P+N+10]=s.z,b[P+N+11]=R.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new bt(p,v)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gy(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var hp=new un,Yd=new Po(1,1),fp=new wo,dp=new sc,pp=new Ro,Zd=[],Kd=[],Jd=new Float32Array(16),$d=new Float32Array(9),jd=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function My(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),We(e,n)}}function by(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),We(e,n)}}function Sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Jd.set(n),i.uniformMatrix4fv(this.addr,!1,Jd),We(e,n)}}function Ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Dy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yd.compareFunction=sh,r=Yd):r=hp,e.setTexture2D(t||r,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dp,s)}function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pp,s)}function Ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fp,s)}function Fy(i){switch(i){case 5126:return xy;case 35664:return yy;case 35665:return _y;case 35666:return vy;case 35674:return My;case 35675:return by;case 35676:return Sy;case 5124:case 35670:return Ty;case 35667:case 35671:return wy;case 35668:case 35672:return Ay;case 35669:case 35673:return Ey;case 5125:return Cy;case 36294:return Ry;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Ny}}function By(i,t){i.uniform1fv(this.addr,t)}function Oy(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function zy(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function ky(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Vy(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gy(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hy(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wy(i,t){i.uniform1iv(this.addr,t)}function Xy(i,t){i.uniform2iv(this.addr,t)}function qy(i,t){i.uniform3iv(this.addr,t)}function Yy(i,t){i.uniform4iv(this.addr,t)}function Zy(i,t){i.uniform1uiv(this.addr,t)}function Ky(i,t){i.uniform2uiv(this.addr,t)}function Jy(i,t){i.uniform3uiv(this.addr,t)}function $y(i,t){i.uniform4uiv(this.addr,t)}function jy(i,t,e){let n=this.cache,s=t.length,r=El(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hp,r[o])}function Qy(i,t,e){let n=this.cache,s=t.length,r=El(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dp,r[o])}function t_(i,t,e){let n=this.cache,s=t.length,r=El(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pp,r[o])}function e_(i,t,e){let n=this.cache,s=t.length,r=El(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fp,r[o])}function n_(i){switch(i){case 5126:return By;case 35664:return Oy;case 35665:return zy;case 35666:return ky;case 35674:return Vy;case 35675:return Gy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return Ky;case 36295:return Jy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fy(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n_(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Qd(i,t){i.seq.push(t),i.map[t.id]=t}function i_(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qd(e,l===void 0?new _h(a,i,t):new vh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Mh(a),Qd(e,h)),e=h}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function tp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var s_=37297,r_=0;function o_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ep=new qt;function a_(i){ie._getMatrix(ep,ie.workingColorSpace,i);let t=`mat3( ${ep.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case So:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+o_(i.getShaderSource(t),a)}else return r}function c_(i,t){let e=a_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l_(i,t){let e;switch(t){case _d:e="Linear";break;case vd:e="Reinhard";break;case Md:e="Cineon";break;case bd:e="ACESFilmic";break;case Td:e="AgX";break;case wd:e="Neutral";break;case Sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new U;function u_(){ie.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function f_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wo(i){return i!==""}function ip(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(p_,g_)}var m_=new Map;function g_(i,t){let e=Yt[t];if(e===void 0){let n=m_.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bh(e)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(x_,y_)}function y_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function op(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function __(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function v_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Ds:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function b_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zu:t="ENVMAP_BLENDING_MULTIPLY";break;case xd:t="ENVMAP_BLENDING_MIX";break;case yd:t="ENVMAP_BLENDING_ADD";break}return t}function S_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=__(e),l=v_(e),u=M_(e),h=b_(e),f=S_(e),d=h_(e),x=f_(r),_=s.createProgram(),m,g,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(m=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[op(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Li?l_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),o=bh(o),o=ip(o,e),o=sp(o,e),a=bh(a),a=ip(a,e),a=sp(a,e),o=rp(o),a=rp(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=T+m+o,p=T+g+a,v=tp(s,s.VERTEX_SHADER,S),b=tp(s,s.FRAGMENT_SHADER,p);s.attachShader(_,v),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(_)||"",R=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(b)||"",L=A.trim(),N=R.trim(),H=P.trim(),k=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,b);else{let W=np(s,v,"vertex"),F=np(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+W+`
`+F)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||H==="")&&(O=!1);O&&(C.diagnostics={runnable:k,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:g}})}s.deleteShader(v),s.deleteShader(b),E=new Lr(s,_),y=d_(s,_)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,s_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=b,this}var w_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function A_(i,t,e,n,s,r,o){let a=new br,c=new Sh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,C,A,R){let P=A.fog,L=R.geometry,N=y.isMeshStandardMaterial?A.environment:null,H=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),k=H&&H.mapping===Oo?H.image.height:null,O=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=W!==void 0?W.length:0,V=0;L.morphAttributes.position!==void 0&&(V=1),L.morphAttributes.normal!==void 0&&(V=2),L.morphAttributes.color!==void 0&&(V=3);let Y,Q,nt,G;if(O){let ue=fi[O];Y=ue.vertexShader,Q=ue.fragmentShader}else Y=y.vertexShader,Q=y.fragmentShader,c.update(y),nt=c.getVertexShaderID(y),G=c.getFragmentShaderID(y);let J=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ft=R.isInstancedMesh===!0,dt=R.isBatchedMesh===!0,vt=!!y.map,Vt=!!y.matcap,z=!!H,jt=!!y.aoMap,Lt=!!y.lightMap,Dt=!!y.bumpMap,mt=!!y.normalMap,le=!!y.displacementMap,St=!!y.emissiveMap,Gt=!!y.metalnessMap,me=!!y.roughnessMap,Me=y.anisotropy>0,B=y.clearcoat>0,I=y.dispersion>0,K=y.iridescence>0,it=y.sheen>0,ot=y.transmission>0,et=Me&&!!y.anisotropyMap,Et=B&&!!y.clearcoatMap,ct=B&&!!y.clearcoatNormalMap,Mt=B&&!!y.clearcoatRoughnessMap,wt=K&&!!y.iridescenceMap,at=K&&!!y.iridescenceThicknessMap,yt=it&&!!y.sheenColorMap,Ft=it&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,gt=!!y.specularColorMap,Zt=!!y.specularIntensityMap,X=ot&&!!y.transmissionMap,ht=ot&&!!y.thicknessMap,pt=!!y.gradientMap,At=!!y.alphaMap,lt=y.alphaTest>0,rt=!!y.alphaHash,It=!!y.extensions,Wt=Li;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Wt=i.toneMapping);let be={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:Q,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:G,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:dt,batchingColor:dt&&R._colorsTexture!==null,instancing:ft,instancingColor:ft&&R.instanceColor!==null,instancingMorph:ft&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ss,alphaToCoverage:!!y.alphaToCoverage,map:vt,matcap:Vt,envMap:z,envMapMode:z&&H.mapping,envMapCubeUVHeight:k,aoMap:jt,lightMap:Lt,bumpMap:Dt,normalMap:mt,displacementMap:f&&le,emissiveMap:St,normalMapObjectSpace:mt&&y.normalMapType===Rd,normalMapTangentSpace:mt&&y.normalMapType===ih,metalnessMap:Gt,roughnessMap:me,anisotropy:Me,anisotropyMap:et,clearcoat:B,clearcoatMap:Et,clearcoatNormalMap:ct,clearcoatRoughnessMap:Mt,dispersion:I,iridescence:K,iridescenceMap:wt,iridescenceThicknessMap:at,sheen:it,sheenColorMap:yt,sheenRoughnessMap:Ft,specularMap:Ct,specularColorMap:gt,specularIntensityMap:Zt,transmission:ot,transmissionMap:X,thicknessMap:ht,gradientMap:pt,opaque:y.transparent===!1&&y.blending===Ms&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:lt,alphaHash:rt,combine:y.combine,mapUv:vt&&_(y.map.channel),aoMapUv:jt&&_(y.aoMap.channel),lightMapUv:Lt&&_(y.lightMap.channel),bumpMapUv:Dt&&_(y.bumpMap.channel),normalMapUv:mt&&_(y.normalMap.channel),displacementMapUv:le&&_(y.displacementMap.channel),emissiveMapUv:St&&_(y.emissiveMap.channel),metalnessMapUv:Gt&&_(y.metalnessMap.channel),roughnessMapUv:me&&_(y.roughnessMap.channel),anisotropyMapUv:et&&_(y.anisotropyMap.channel),clearcoatMapUv:Et&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(y.sheenRoughnessMap.channel),specularMapUv:Ct&&_(y.specularMap.channel),specularColorMapUv:gt&&_(y.specularColorMap.channel),specularIntensityMapUv:Zt&&_(y.specularIntensityMap.channel),transmissionMapUv:X&&_(y.transmissionMap.channel),thicknessMapUv:ht&&_(y.thicknessMap.channel),alphaMapUv:At&&_(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(mt||Me),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(vt||At),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:st,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:V,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:vt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xe,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function g(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(T(M,y),S(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function T(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function p(y){let M=x[y.type],C;if(M){let A=fi[M];C=Ml.clone(A.uniforms)}else C=y.uniforms;return C}function v(y,M){let C;for(let A=0,R=u.length;A<R;A++){let P=u[A];if(P.cacheKey===M){C=P,++C.usedTimes;break}}return C===void 0&&(C=new T_(i,M,y,r),u.push(C)),C}function b(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function w(y){c.remove(y)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:p,acquireProgram:v,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:E}}function E_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,x,_,m){let g=i[t];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},i[t]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=x,g.renderOrder=h.renderOrder,g.z=_,g.group=m),t++,g}function a(h,f,d,x,_,m){let g=o(h,f,d,x,_,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(h,f,d,x,_,m){let g=o(h,f,d,x,_,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(h,f){e.length>1&&e.sort(h||C_),n.length>1&&n.sort(f||ap),s.length>1&&s.sort(f||ap)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function R_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new cp,i.set(n,[o])):s>=r.length?(o=new cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Pt};break;case"SpotLight":e={position:new U,direction:new U,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function P_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D_=0;function L_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U_(i){let t=new I_,e=P_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Ut,o=new Ut;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,x=0,_=0,m=0,g=0,T=0,S=0,p=0,v=0,b=0,w=0;l.sort(L_);for(let y=0,M=l.length;y<M;y++){let C=l[y],A=C.color,R=C.intensity,P=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=A.r*R,h+=A.g*R,f+=A.b*R;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],R);w++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,k=e.get(C);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=C.shadow.matrix,T++}n.directional[d]=N,d++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(A).multiplyScalar(R),N.distance=P,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[_]=N;let H=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,H.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[_]=H.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=L,p++}_++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(A).multiplyScalar(R),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let H=C.shadow,k=e.get(C);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=C.shadow.matrix,S++}n.point[x]=N,x++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(R),N.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[g]=N,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==g||E.numDirectionalShadows!==T||E.numPointShadows!==S||E.numSpotShadows!==p||E.numSpotMaps!==v||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=p+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,E.directionalLength=d,E.pointLength=x,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=g,E.numDirectionalShadows=T,E.numPointShadows=S,E.numSpotShadows=p,E.numSpotMaps=v,E.numLightProbes=w,n.version=D_++)}function c(l,u){let h=0,f=0,d=0,x=0,_=0,m=u.matrixWorldInverse;for(let g=0,T=l.length;g<T;g++){let S=l[g];if(S.isDirectionalLight){let p=n.directional[h];p.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(m),h++}else if(S.isSpotLight){let p=n.spot[d];p.position.setFromMatrixPosition(S.matrixWorld),p.position.applyMatrix4(m),p.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let p=n.rectArea[x];p.position.setFromMatrixPosition(S.matrixWorld),p.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),p.halfWidth.set(S.width*.5,0,0),p.halfHeight.set(0,S.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let p=n.point[f];p.position.setFromMatrixPosition(S.matrixWorld),p.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let p=n.hemi[_];p.direction.setFromMatrixPosition(S.matrixWorld),p.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function lp(i){let t=new U_(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function N_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lp(i),t.set(s,[a])):r>=o.length?(a=new lp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`;function O_(i,t,e){let n=new wr,s=new bt,r=new bt,o=new Se,a=new xc({depthPacking:Cd}),c=new yc,l={},u=e.maxTextureSize,h={[On]:tn,[tn]:On,[xe]:xe},f=new ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:F_,fragmentShader:B_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new se;x.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let g=this.type;this.render=function(b,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Di),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let R=g!==hi&&this.type===hi,P=g===hi&&this.type!==hi;for(let L=0,N=b.length;L<N;L++){let H=b[L],k=H.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();if(s.multiply(O),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||R===!0||P===!0){let F=this.type!==hi?{minFilter:Mn,magFilter:Mn}:{};k.map!==null&&k.map.dispose(),k.map=new bn(s.x,s.y,F),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let W=k.getViewportCount();for(let F=0;F<W;F++){let V=k.getViewport(F);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),A.viewport(o),k.updateMatrices(H,F),n=k.getFrustum(),p(w,E,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===hi&&T(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,C)};function T(b,w){let E=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,E,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,E,d,_,null)}function S(b,w,E,y){let M=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let A=M.uuid,R=w.uuid,P=l[A];P===void 0&&(P={},l[A]=P);let L=P[R];L===void 0&&(L=M.clone(),P[R]=L,w.addEventListener("dispose",v)),M=L}if(M.visible=w.visible,M.wireframe=w.wireframe,y===hi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let A=i.properties.get(M);A.light=E}return M}function p(b,w,E,y,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===hi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),P=b.material;if(Array.isArray(P)){let L=R.groups;for(let N=0,H=L.length;N<H;N++){let k=L[N],O=P[k.materialIndex];if(O&&O.visible){let W=S(b,O,y,M);b.onBeforeShadow(i,b,w,E,R,W,k),i.renderBufferDirect(E,null,R,W,b,k),b.onAfterShadow(i,b,w,E,R,W,k)}}}else if(P.visible){let L=S(b,P,y,M);b.onBeforeShadow(i,b,w,E,R,L,null),i.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(i,b,w,E,R,L,null)}}let A=b.children;for(let R=0,P=A.length;R<P;R++)p(A[R],w,E,y,M)}function v(b){b.target.removeEventListener("dispose",v);for(let E in l){let y=l[E],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var z_={[Rc]:Ic,[Pc]:Uc,[Dc]:Nc,[bs]:Lc,[Ic]:Rc,[Uc]:Pc,[Nc]:Dc,[Lc]:bs};function k_(i,t){function e(){let X=!1,ht=new Se,pt=null,At=new Se(0,0,0,0);return{setMask:function(lt){pt!==lt&&!X&&(i.colorMask(lt,lt,lt,lt),pt=lt)},setLocked:function(lt){X=lt},setClear:function(lt,rt,It,Wt,be){be===!0&&(lt*=Wt,rt*=Wt,It*=Wt),ht.set(lt,rt,It,Wt),At.equals(ht)===!1&&(i.clearColor(lt,rt,It,Wt),At.copy(ht))},reset:function(){X=!1,pt=null,At.set(-1,0,0,0)}}}function n(){let X=!1,ht=!1,pt=null,At=null,lt=null;return{setReversed:function(rt){if(ht!==rt){let It=t.get("EXT_clip_control");rt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ht=rt;let Wt=lt;lt=null,this.setClear(Wt)}},getReversed:function(){return ht},setTest:function(rt){rt?J(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(rt){pt!==rt&&!X&&(i.depthMask(rt),pt=rt)},setFunc:function(rt){if(ht&&(rt=z_[rt]),At!==rt){switch(rt){case Rc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=rt}},setLocked:function(rt){X=rt},setClear:function(rt){lt!==rt&&(ht&&(rt=1-rt),i.clearDepth(rt),lt=rt)},reset:function(){X=!1,pt=null,At=null,lt=null,ht=!1}}}function s(){let X=!1,ht=null,pt=null,At=null,lt=null,rt=null,It=null,Wt=null,be=null;return{setTest:function(ue){X||(ue?J(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ue){ht!==ue&&!X&&(i.stencilMask(ue),ht=ue)},setFunc:function(ue,_i,ci){(pt!==ue||At!==_i||lt!==ci)&&(i.stencilFunc(ue,_i,ci),pt=ue,At=_i,lt=ci)},setOp:function(ue,_i,ci){(rt!==ue||It!==_i||Wt!==ci)&&(i.stencilOp(ue,_i,ci),rt=ue,It=_i,Wt=ci)},setLocked:function(ue){X=ue},setClear:function(ue){be!==ue&&(i.clearStencil(ue),be=ue)},reset:function(){X=!1,ht=null,pt=null,At=null,lt=null,rt=null,It=null,Wt=null,be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,g=null,T=null,S=null,p=null,v=null,b=null,w=new Pt(0,0,0),E=0,y=!1,M=null,C=null,A=null,R=null,P=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=H>=2);let O=null,W={},F=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),Y=new Se().fromArray(F),Q=new Se().fromArray(V);function nt(X,ht,pt,At){let lt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(X,rt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<pt;It++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(ht+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return rt}let G={};G[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(bs),Dt(!1),mt(Wu),J(i.CULL_FACE),jt(Di);function J(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function st(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function ft(X,ht){return h[X]!==ht?(i.bindFramebuffer(X,ht),h[X]=ht,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function dt(X,ht){let pt=d,At=!1;if(X){pt=f.get(ht),pt===void 0&&(pt=[],f.set(ht,pt));let lt=X.textures;if(pt.length!==lt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,It=lt.length;rt<It;rt++)pt[rt]=i.COLOR_ATTACHMENT0+rt;pt.length=lt.length,At=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,At=!0);At&&i.drawBuffers(pt)}function vt(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let Vt={[Zi]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};Vt[nd]=i.MIN,Vt[id]=i.MAX;let z={[sd]:i.ZERO,[rd]:i.ONE,[od]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[dd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(X,ht,pt,At,lt,rt,It,Wt,be,ue){if(X===Di){_===!0&&(st(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),X!==Qf){if(X!==m||ue!==y){if((g!==Zi||p!==Zi)&&(i.blendEquation(i.FUNC_ADD),g=Zi,p=Zi),ue)switch(X){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFunc(i.ONE,i.ONE);break;case qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}T=null,S=null,v=null,b=null,w.set(0,0,0),E=0,m=X,y=ue}return}lt=lt||ht,rt=rt||pt,It=It||At,(ht!==g||lt!==p)&&(i.blendEquationSeparate(Vt[ht],Vt[lt]),g=ht,p=lt),(pt!==T||At!==S||rt!==v||It!==b)&&(i.blendFuncSeparate(z[pt],z[At],z[rt],z[It]),T=pt,S=At,v=rt,b=It),(Wt.equals(w)===!1||be!==E)&&(i.blendColor(Wt.r,Wt.g,Wt.b,be),w.copy(Wt),E=be),m=X,y=!1}function Lt(X,ht){X.side===xe?st(i.CULL_FACE):J(i.CULL_FACE);let pt=X.side===tn;ht&&(pt=!pt),Dt(pt),X.blending===Ms&&X.transparent===!1?jt(Di):jt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let At=X.stencilWrite;a.setTest(At),At&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),St(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(X){M!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),M=X)}function mt(X){X!==Jf?(J(i.CULL_FACE),X!==C&&(X===Wu?i.cullFace(i.BACK):X===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),C=X}function le(X){X!==A&&(N&&i.lineWidth(X),A=X)}function St(X,ht,pt){X?(J(i.POLYGON_OFFSET_FILL),(R!==ht||P!==pt)&&(i.polygonOffset(ht,pt),R=ht,P=pt)):st(i.POLYGON_OFFSET_FILL)}function Gt(X){X?J(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function me(X){X===void 0&&(X=i.TEXTURE0+L-1),O!==X&&(i.activeTexture(X),O=X)}function Me(X,ht,pt){pt===void 0&&(O===null?pt=i.TEXTURE0+L-1:pt=O);let At=W[pt];At===void 0&&(At={type:void 0,texture:void 0},W[pt]=At),(At.type!==X||At.texture!==ht)&&(O!==pt&&(i.activeTexture(pt),O=pt),i.bindTexture(X,ht||G[X]),At.type=X,At.texture=ht)}function B(){let X=W[O];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(X){Y.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Y.copy(X))}function Ft(X){Q.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Q.copy(X))}function Ct(X,ht){let pt=l.get(ht);pt===void 0&&(pt=new WeakMap,l.set(ht,pt));let At=pt.get(X);At===void 0&&(At=i.getUniformBlockIndex(ht,X.name),pt.set(X,At))}function gt(X,ht){let At=l.get(ht).get(X);c.get(ht)!==At&&(i.uniformBlockBinding(ht,At,X.__bindingPointIndex),c.set(ht,At))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,W={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,g=null,T=null,S=null,p=null,v=null,b=null,w=new Pt(0,0,0),E=0,y=!1,M=null,C=null,A=null,R=null,P=null,Y.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:st,bindFramebuffer:ft,drawBuffers:dt,useProgram:vt,setBlending:jt,setMaterial:Lt,setFlipSided:Dt,setCullFace:mt,setLineWidth:le,setPolygonOffset:St,setScissorTest:Gt,activeTexture:me,bindTexture:Me,unbindTexture:B,compressedTexImage2D:I,compressedTexImage3D:K,texImage2D:wt,texImage3D:at,updateUBOMapping:Ct,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Mt,texSubImage2D:it,texSubImage3D:ot,compressedTexSubImage2D:et,compressedTexSubImage3D:Et,scissor:yt,viewport:Ft,reset:Zt}}function V_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,I){return d?new OffscreenCanvas(B,I):_r("canvas")}function _(B,I,K){let it=1,ot=Me(B);if((ot.width>K||ot.height>K)&&(it=K/Math.max(ot.width,ot.height)),it<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let et=Math.floor(it*ot.width),Et=Math.floor(it*ot.height);h===void 0&&(h=x(et,Et));let ct=I?x(et,Et):h;return ct.width=et,ct.height=Et,ct.getContext("2d").drawImage(B,0,0,et,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+Et+")."),ct}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),B;return B}function m(B){return B.generateMipmaps}function g(B){i.generateMipmap(B)}function T(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(B,I,K,it,ot=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let et=I;if(I===i.RED&&(K===i.FLOAT&&(et=i.R32F),K===i.HALF_FLOAT&&(et=i.R16F),K===i.UNSIGNED_BYTE&&(et=i.R8)),I===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.R8UI),K===i.UNSIGNED_SHORT&&(et=i.R16UI),K===i.UNSIGNED_INT&&(et=i.R32UI),K===i.BYTE&&(et=i.R8I),K===i.SHORT&&(et=i.R16I),K===i.INT&&(et=i.R32I)),I===i.RG&&(K===i.FLOAT&&(et=i.RG32F),K===i.HALF_FLOAT&&(et=i.RG16F),K===i.UNSIGNED_BYTE&&(et=i.RG8)),I===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RG8UI),K===i.UNSIGNED_SHORT&&(et=i.RG16UI),K===i.UNSIGNED_INT&&(et=i.RG32UI),K===i.BYTE&&(et=i.RG8I),K===i.SHORT&&(et=i.RG16I),K===i.INT&&(et=i.RG32I)),I===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGB8UI),K===i.UNSIGNED_SHORT&&(et=i.RGB16UI),K===i.UNSIGNED_INT&&(et=i.RGB32UI),K===i.BYTE&&(et=i.RGB8I),K===i.SHORT&&(et=i.RGB16I),K===i.INT&&(et=i.RGB32I)),I===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),K===i.UNSIGNED_INT&&(et=i.RGBA32UI),K===i.BYTE&&(et=i.RGBA8I),K===i.SHORT&&(et=i.RGBA16I),K===i.INT&&(et=i.RGBA32I)),I===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),I===i.RGBA){let Et=ot?So:ie.getTransfer(it);K===i.FLOAT&&(et=i.RGBA32F),K===i.HALF_FLOAT&&(et=i.RGBA16F),K===i.UNSIGNED_BYTE&&(et=Et===pe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function p(B,I){let K;return B?I===null||I===ts||I===Rr?K=i.DEPTH24_STENCIL8:I===ti?K=i.DEPTH32F_STENCIL8:I===Cr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ts||I===Rr?K=i.DEPTH_COMPONENT24:I===ti?K=i.DEPTH_COMPONENT32F:I===Cr&&(K=i.DEPTH_COMPONENT16),K}function v(B,I){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Mn&&B.minFilter!==jn?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function b(B){let I=B.target;I.removeEventListener("dispose",b),E(I),I.isVideoTexture&&u.delete(I)}function w(B){let I=B.target;I.removeEventListener("dispose",w),M(I)}function E(B){let I=n.get(B);if(I.__webglInit===void 0)return;let K=B.source,it=f.get(K);if(it){let ot=it[I.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&y(B),Object.keys(it).length===0&&f.delete(K)}n.remove(B)}function y(B){let I=n.get(B);i.deleteTexture(I.__webglTexture);let K=B.source,it=f.get(K);delete it[I.__cacheKey],o.memory.textures--}function M(B){let I=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(I.__webglFramebuffer[it]))for(let ot=0;ot<I.__webglFramebuffer[it].length;ot++)i.deleteFramebuffer(I.__webglFramebuffer[it][ot]);else i.deleteFramebuffer(I.__webglFramebuffer[it]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[it])}else{if(Array.isArray(I.__webglFramebuffer))for(let it=0;it<I.__webglFramebuffer.length;it++)i.deleteFramebuffer(I.__webglFramebuffer[it]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let it=0;it<I.__webglColorRenderbuffer.length;it++)I.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[it]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let K=B.textures;for(let it=0,ot=K.length;it<ot;it++){let et=n.get(K[it]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(K[it])}n.remove(B)}let C=0;function A(){C=0}function R(){let B=C;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),C+=1,B}function P(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function L(B,I){let K=n.get(B);if(B.isVideoTexture&&Gt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&K.__version!==B.version){let it=B.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(K,B,I);return}}else B.isExternalTexture&&(K.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+I)}function N(B,I){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){G(K,B,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+I)}function H(B,I){let K=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&K.__version!==B.version){G(K,B,I);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+I)}function k(B,I){let K=n.get(B);if(B.version>0&&K.__version!==B.version){J(K,B,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+I)}let O={[ja]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},W={[Mn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[zo]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[Oc]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},F={[Id]:i.NEVER,[Fd]:i.ALWAYS,[Pd]:i.LESS,[sh]:i.LEQUAL,[Dd]:i.EQUAL,[Nd]:i.GEQUAL,[Ld]:i.GREATER,[Ud]:i.NOTEQUAL};function V(B,I){if(I.type===ti&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===jn||I.magFilter===Oc||I.magFilter===zo||I.magFilter===Qi||I.minFilter===jn||I.minFilter===Oc||I.minFilter===zo||I.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,O[I.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,O[I.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,O[I.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,W[I.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,W[I.minFilter]),I.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,F[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Mn||I.minFilter!==zo&&I.minFilter!==Qi||I.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Y(B,I){let K=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",b));let it=I.source,ot=f.get(it);ot===void 0&&(ot={},f.set(it,ot));let et=P(I);if(et!==B.__cacheKey){ot[et]===void 0&&(ot[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ot[et].usedTimes++;let Et=ot[B.__cacheKey];Et!==void 0&&(ot[B.__cacheKey].usedTimes--,Et.usedTimes===0&&y(I)),B.__cacheKey=et,B.__webglTexture=ot[et].texture}return K}function Q(B,I,K){return Math.floor(Math.floor(B/K)/I)}function nt(B,I,K,it){let et=B.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,K,it,I.data);else{et.sort((at,yt)=>at.start-yt.start);let Et=0;for(let at=1;at<et.length;at++){let yt=et[Et],Ft=et[at],Ct=yt.start+yt.count,gt=Q(Ft.start,I.width,4),Zt=Q(yt.start,I.width,4);Ft.start<=Ct+1&&gt===Zt&&Q(Ft.start+Ft.count-1,I.width,4)===gt?yt.count=Math.max(yt.count,Ft.start+Ft.count-yt.start):(++Et,et[Et]=Ft)}et.length=Et+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let at=0,yt=et.length;at<yt;at++){let Ft=et[at],Ct=Math.floor(Ft.start/4),gt=Math.ceil(Ft.count/4),Zt=Ct%I.width,X=Math.floor(Ct/I.width),ht=gt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),e.texSubImage2D(i.TEXTURE_2D,0,Zt,X,ht,pt,K,it,I.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function G(B,I,K){let it=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(it=i.TEXTURE_3D);let ot=Y(B,I),et=I.source;e.bindTexture(it,B.__webglTexture,i.TEXTURE0+K);let Et=n.get(et);if(et.version!==Et.__version||ot===!0){e.activeTexture(i.TEXTURE0+K);let ct=ie.getPrimaries(ie.workingColorSpace),Mt=I.colorSpace===Ui?null:ie.getPrimaries(I.colorSpace),wt=I.colorSpace===Ui||ct===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let at=_(I.image,!1,s.maxTextureSize);at=me(I,at);let yt=r.convert(I.format,I.colorSpace),Ft=r.convert(I.type),Ct=S(I.internalFormat,yt,Ft,I.colorSpace,I.isVideoTexture);V(it,I);let gt,Zt=I.mipmaps,X=I.isVideoTexture!==!0,ht=Et.__version===void 0||ot===!0,pt=et.dataReady,At=v(I,at);if(I.isDepthTexture)Ct=p(I.format===Ir,I.type),ht&&(X?e.texStorage2D(i.TEXTURE_2D,1,Ct,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ct,at.width,at.height,0,yt,Ft,null));else if(I.isDataTexture)if(Zt.length>0){X&&ht&&e.texStorage2D(i.TEXTURE_2D,At,Ct,Zt[0].width,Zt[0].height);for(let lt=0,rt=Zt.length;lt<rt;lt++)gt=Zt[lt],X?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,yt,Ft,gt.data):e.texImage2D(i.TEXTURE_2D,lt,Ct,gt.width,gt.height,0,yt,Ft,gt.data);I.generateMipmaps=!1}else X?(ht&&e.texStorage2D(i.TEXTURE_2D,At,Ct,at.width,at.height),pt&&nt(I,at,yt,Ft)):e.texImage2D(i.TEXTURE_2D,0,Ct,at.width,at.height,0,yt,Ft,at.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){X&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ct,Zt[0].width,Zt[0].height,at.depth);for(let lt=0,rt=Zt.length;lt<rt;lt++)if(gt=Zt[lt],I.format!==Vn)if(yt!==null)if(X){if(pt)if(I.layerUpdates.size>0){let It=fh(gt.width,gt.height,I.format,I.type);for(let Wt of I.layerUpdates){let be=gt.data.subarray(Wt*It/gt.data.BYTES_PER_ELEMENT,(Wt+1)*It/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Wt,gt.width,gt.height,1,yt,be)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,gt.width,gt.height,at.depth,yt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Ct,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,gt.width,gt.height,at.depth,yt,Ft,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Ct,gt.width,gt.height,at.depth,0,yt,Ft,gt.data)}else{X&&ht&&e.texStorage2D(i.TEXTURE_2D,At,Ct,Zt[0].width,Zt[0].height);for(let lt=0,rt=Zt.length;lt<rt;lt++)gt=Zt[lt],I.format!==Vn?yt!==null?X?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,yt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt.width,gt.height,yt,Ft,gt.data):e.texImage2D(i.TEXTURE_2D,lt,Ct,gt.width,gt.height,0,yt,Ft,gt.data)}else if(I.isDataArrayTexture)if(X){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Ct,at.width,at.height,at.depth),pt)if(I.layerUpdates.size>0){let lt=fh(at.width,at.height,I.format,I.type);for(let rt of I.layerUpdates){let It=at.data.subarray(rt*lt/at.data.BYTES_PER_ELEMENT,(rt+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,at.width,at.height,1,yt,Ft,It)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Ft,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,at.width,at.height,at.depth,0,yt,Ft,at.data);else if(I.isData3DTexture)X?(ht&&e.texStorage3D(i.TEXTURE_3D,At,Ct,at.width,at.height,at.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Ft,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,at.width,at.height,at.depth,0,yt,Ft,at.data);else if(I.isFramebufferTexture){if(ht)if(X)e.texStorage2D(i.TEXTURE_2D,At,Ct,at.width,at.height);else{let lt=at.width,rt=at.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,Ct,lt,rt,0,yt,Ft,null),lt>>=1,rt>>=1}}else if(Zt.length>0){if(X&&ht){let lt=Me(Zt[0]);e.texStorage2D(i.TEXTURE_2D,At,Ct,lt.width,lt.height)}for(let lt=0,rt=Zt.length;lt<rt;lt++)gt=Zt[lt],X?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,yt,Ft,gt):e.texImage2D(i.TEXTURE_2D,lt,Ct,yt,Ft,gt);I.generateMipmaps=!1}else if(X){if(ht){let lt=Me(at);e.texStorage2D(i.TEXTURE_2D,At,Ct,lt.width,lt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Ft,at)}else e.texImage2D(i.TEXTURE_2D,0,Ct,yt,Ft,at);m(I)&&g(it),Et.__version=et.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function J(B,I,K){if(I.image.length!==6)return;let it=Y(B,I),ot=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+K);let et=n.get(ot);if(ot.version!==et.__version||it===!0){e.activeTexture(i.TEXTURE0+K);let Et=ie.getPrimaries(ie.workingColorSpace),ct=I.colorSpace===Ui?null:ie.getPrimaries(I.colorSpace),Mt=I.colorSpace===Ui||Et===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let wt=I.isCompressedTexture||I.image[0].isCompressedTexture,at=I.image[0]&&I.image[0].isDataTexture,yt=[];for(let rt=0;rt<6;rt++)!wt&&!at?yt[rt]=_(I.image[rt],!0,s.maxCubemapSize):yt[rt]=at?I.image[rt].image:I.image[rt],yt[rt]=me(I,yt[rt]);let Ft=yt[0],Ct=r.convert(I.format,I.colorSpace),gt=r.convert(I.type),Zt=S(I.internalFormat,Ct,gt,I.colorSpace),X=I.isVideoTexture!==!0,ht=et.__version===void 0||it===!0,pt=ot.dataReady,At=v(I,Ft);V(i.TEXTURE_CUBE_MAP,I);let lt;if(wt){X&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,Ft.width,Ft.height);for(let rt=0;rt<6;rt++){lt=yt[rt].mipmaps;for(let It=0;It<lt.length;It++){let Wt=lt[It];I.format!==Vn?Ct!==null?X?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,0,0,Wt.width,Wt.height,Ct,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,Zt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,0,0,Wt.width,Wt.height,Ct,gt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,Zt,Wt.width,Wt.height,0,Ct,gt,Wt.data)}}}else{if(lt=I.mipmaps,X&&ht){lt.length>0&&At++;let rt=Me(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(at){X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,yt[rt].width,yt[rt].height,Ct,gt,yt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Zt,yt[rt].width,yt[rt].height,0,Ct,gt,yt[rt].data);for(let It=0;It<lt.length;It++){let be=lt[It].image[rt].image;X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,0,0,be.width,be.height,Ct,gt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,Zt,be.width,be.height,0,Ct,gt,be.data)}}else{X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,gt,yt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Zt,Ct,gt,yt[rt]);for(let It=0;It<lt.length;It++){let Wt=lt[It];X?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,0,0,Ct,gt,Wt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,Zt,Ct,gt,Wt.image[rt])}}}m(I)&&g(i.TEXTURE_CUBE_MAP),et.__version=ot.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function st(B,I,K,it,ot,et){let Et=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),Mt=S(K.internalFormat,Et,ct,K.colorSpace),wt=n.get(I),at=n.get(K);if(at.__renderTarget=I,!wt.__hasExternalTextures){let yt=Math.max(1,I.width>>et),Ft=Math.max(1,I.height>>et);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,Mt,yt,Ft,I.depth,0,Et,ct,null):e.texImage2D(ot,et,Mt,yt,Ft,0,Et,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ot,at.__webglTexture,0,le(I)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ot,at.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(B,I,K){if(i.bindRenderbuffer(i.RENDERBUFFER,B),I.depthBuffer){let it=I.depthTexture,ot=it&&it.isDepthTexture?it.type:null,et=p(I.stencilBuffer,ot),Et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=le(I);St(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,et,I.width,I.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,et,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,et,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,B)}else{let it=I.textures;for(let ot=0;ot<it.length;ot++){let et=it[ot],Et=r.convert(et.format,et.colorSpace),ct=r.convert(et.type),Mt=S(et.internalFormat,Et,ct,et.colorSpace),wt=le(I);K&&St(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Mt,I.width,I.height):St(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Mt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(I.depthTexture);it.__renderTarget=I,(!it.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let ot=it.__webglTexture,et=le(I);if(I.depthTexture.format===xr)St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(I.depthTexture.format===Ir)St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function vt(B){let I=n.get(B),K=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let it=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),it){let ot=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,it.removeEventListener("dispose",ot)};it.addEventListener("dispose",ot),I.__depthDisposeCallback=ot}I.__boundDepthTexture=it}if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let it=B.texture.mipmaps;it&&it.length>0?dt(I.__webglFramebuffer[0],B):dt(I.__webglFramebuffer,B)}else if(K){I.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[it]),I.__webglDepthbuffer[it]===void 0)I.__webglDepthbuffer[it]=i.createRenderbuffer(),ft(I.__webglDepthbuffer[it],B,!1);else{let ot=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=I.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}else{let it=B.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),ft(I.__webglDepthbuffer,B,!1);else{let ot=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(B,I,K){let it=n.get(B);I!==void 0&&st(it.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&vt(B)}function z(B){let I=B.texture,K=n.get(B),it=n.get(I);B.addEventListener("dispose",w);let ot=B.textures,et=B.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=I.version,o.memory.textures++),et){K.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer[ct]=[];for(let Mt=0;Mt<I.mipmaps.length;Mt++)K.__webglFramebuffer[ct][Mt]=i.createFramebuffer()}else K.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){K.__webglFramebuffer=[];for(let ct=0;ct<I.mipmaps.length;ct++)K.__webglFramebuffer[ct]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ct=0,Mt=ot.length;ct<Mt;ct++){let wt=n.get(ot[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&St(B)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ct=0;ct<ot.length;ct++){let Mt=ot[ct];K.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let wt=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),yt=S(Mt.internalFormat,wt,at,Mt.colorSpace,B.isXRRenderTarget===!0),Ft=le(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,yt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,K.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(K.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),V(i.TEXTURE_CUBE_MAP,I);for(let ct=0;ct<6;ct++)if(I.mipmaps&&I.mipmaps.length>0)for(let Mt=0;Mt<I.mipmaps.length;Mt++)st(K.__webglFramebuffer[ct][Mt],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Mt);else st(K.__webglFramebuffer[ct],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(I)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ct=0,Mt=ot.length;ct<Mt;ct++){let wt=ot[ct],at=n.get(wt),yt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,at.__webglTexture),V(yt,wt),st(K.__webglFramebuffer,B,wt,i.COLOR_ATTACHMENT0+ct,yt,0),m(wt)&&g(yt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ct=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,it.__webglTexture),V(ct,I),I.mipmaps&&I.mipmaps.length>0)for(let Mt=0;Mt<I.mipmaps.length;Mt++)st(K.__webglFramebuffer[Mt],B,I,i.COLOR_ATTACHMENT0,ct,Mt);else st(K.__webglFramebuffer,B,I,i.COLOR_ATTACHMENT0,ct,0);m(I)&&g(ct),e.unbindTexture()}B.depthBuffer&&vt(B)}function jt(B){let I=B.textures;for(let K=0,it=I.length;K<it;K++){let ot=I[K];if(m(ot)){let et=T(B),Et=n.get(ot).__webglTexture;e.bindTexture(et,Et),g(et),e.unbindTexture()}}}let Lt=[],Dt=[];function mt(B){if(B.samples>0){if(St(B)===!1){let I=B.textures,K=B.width,it=B.height,ot=i.COLOR_BUFFER_BIT,et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(B),ct=I.length>1;if(ct)for(let wt=0;wt<I.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let Mt=B.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<I.length;wt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let at=n.get(I[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,ot,i.NEAREST),c===!0&&(Lt.length=0,Dt.length=0,Lt.push(i.COLOR_ATTACHMENT0+wt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Lt.push(et),Dt.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<I.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);let at=n.get(I[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let I=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function le(B){return Math.min(s.maxSamples,B.samples)}function St(B){let I=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Gt(B){let I=o.render.frame;u.get(B)!==I&&(u.set(B,I),B.update())}function me(B,I){let K=B.colorSpace,it=B.format,ot=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||K!==Ss&&K!==Ui&&(ie.getTransfer(K)===pe?(it!==Vn||ot!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),I}function Me(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=A,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=Vt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=St}function G_(i,t){function e(n,s=Ui){let r,o=ie.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===$u)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===es)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===Vn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Ir)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===ko||n===Vo||n===Go||n===Ho)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===$c||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jc||n===$c)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===yl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Do(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ne({vertexShader:H_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,_=typeof XRWebGLBinding<"u",m=new wh,g={},T=e.getContextAttributes(),S=null,p=null,v=[],b=[],w=new bt,E=null,y=new ke;y.viewport=new Se;let M=new ke;M.viewport=new Se;let C=[y,M],A=new Cc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=v[G];return J===void 0&&(J=new Sr,v[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=v[G];return J===void 0&&(J=new Sr,v[G]=J),J.getGripSpace()},this.getHand=function(G){let J=v[G];return J===void 0&&(J=new Sr,v[G]=J),J.getHandSpace()};function L(G){let J=b.indexOf(G.inputSource);if(J===-1)return;let st=v[J];st!==void 0&&(st.update(G.inputSource,G.frame,l||o),st.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let G=0;G<v.length;G++){let J=b[G];J!==null&&(b[G]=null,v[G].disconnect(J))}R=null,P=null,m.reset();for(let G in g)delete g[G];t.setRenderTarget(S),d=null,f=null,h=null,s=null,p=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),T.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ft=null,dt=null;T.depth&&(dt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=T.stencil?Ir:xr,ft=T.stencil?Rr:ts);let vt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new bn(f.textureWidth,f.textureHeight,{format:Vn,type:Dn,depthTexture:new Po(f.textureWidth,f.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new bn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(G){for(let J=0;J<G.removed.length;J++){let st=G.removed[J],ft=b.indexOf(st);ft>=0&&(b[ft]=null,v[ft].disconnect(st))}for(let J=0;J<G.added.length;J++){let st=G.added[J],ft=b.indexOf(st);if(ft===-1){for(let vt=0;vt<v.length;vt++)if(vt>=b.length){b.push(st),ft=vt;break}else if(b[vt]===null){b[vt]=st,ft=vt;break}if(ft===-1)break}let dt=v[ft];dt&&dt.connect(st)}}let k=new U,O=new U;function W(G,J,st){k.setFromMatrixPosition(J.matrixWorld),O.setFromMatrixPosition(st.matrixWorld);let ft=k.distanceTo(O),dt=J.projectionMatrix.elements,vt=st.projectionMatrix.elements,Vt=dt[14]/(dt[10]-1),z=dt[14]/(dt[10]+1),jt=(dt[9]+1)/dt[5],Lt=(dt[9]-1)/dt[5],Dt=(dt[8]-1)/dt[0],mt=(vt[8]+1)/vt[0],le=Vt*Dt,St=Vt*mt,Gt=ft/(-Dt+mt),me=Gt*-Dt;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(me),G.translateZ(Gt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),dt[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Me=Vt+Gt,B=z+Gt,I=le-me,K=St+(ft-me),it=jt*z/B*Me,ot=Lt*z/B*Me;G.projectionMatrix.makePerspective(I,K,it,ot,Me,B),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function F(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,st=G.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(st=m.depthFar)),A.near=M.near=y.near=J,A.far=M.far=y.far=st,(R!==A.near||P!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),R=A.near,P=A.far),A.layers.mask=G.layers.mask|6,y.layers.mask=A.layers.mask&3,M.layers.mask=A.layers.mask&5;let ft=G.parent,dt=A.cameras;F(A,ft);for(let vt=0;vt<dt.length;vt++)F(dt[vt],ft);dt.length===2?W(A,y,M):A.projectionMatrix.copy(y.projectionMatrix),V(G,A,ft)};function V(G,J,st){st===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(st.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=yr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(G){return g[G]};let Y=null;function Q(G,J){if(u=J.getViewerPose(l||o),x=J,u!==null){let st=u.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let ft=!1;st.length!==A.cameras.length&&(A.cameras.length=0,ft=!0);for(let z=0;z<st.length;z++){let jt=st[z],Lt=null;if(d!==null)Lt=d.getViewport(jt);else{let mt=h.getViewSubImage(f,jt);Lt=mt.viewport,z===0&&(t.setRenderTargetTextures(p,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(p))}let Dt=C[z];Dt===void 0&&(Dt=new ke,Dt.layers.enable(z),Dt.viewport=new Se,C[z]=Dt),Dt.matrix.fromArray(jt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(jt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),z===0&&(A.matrix.copy(Dt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ft===!0&&A.cameras.push(Dt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let z=h.getDepthInformation(st[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<st.length;z++){let jt=st[z].camera;if(jt){let Lt=g[jt];Lt||(Lt=new Do,g[jt]=Lt);let Dt=h.getCameraImage(jt);Lt.sourceTexture=Dt}}}}for(let st=0;st<v.length;st++){let ft=b[st],dt=v[st];ft!==null&&dt!==void 0&&dt.update(ft,J,l||o)}Y&&Y(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let nt=new up;nt.setAnimationLoop(Q),this.setAnimationLoop=function(G){Y=G},this.dispose=function(){}}},Ns=new mn,X_=new Ut;function q_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ch(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,S,p){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,p)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,T,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=t.get(g),S=T.envMap,p=T.envMapRotation;S&&(m.envMap.value=S,Ns.copy(p),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Ns)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,T,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,T){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let T=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let p=S.program;n.uniformBlockBinding(T,p)}function l(T,S){let p=s[T.id];p===void 0&&(x(T),p=u(T),s[T.id]=p,T.addEventListener("dispose",m));let v=S.program;n.updateUBOMapping(T,v);let b=t.render.frame;r[T.id]!==b&&(f(T),r[T.id]=b)}function u(T){let S=h();T.__bindingPointIndex=S;let p=i.createBuffer(),v=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,p),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,p),p}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],p=T.uniforms,v=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,w=p.length;b<w;b++){let E=Array.isArray(p[b])?p[b]:[p[b]];for(let y=0,M=E.length;y<M;y++){let C=E[y];if(d(C,b,y,v)===!0){let A=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],P=0;for(let L=0;L<R.length;L++){let N=R[L],H=_(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,A+P,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,S,p,v){let b=T.value,w=S+"_"+p;if(v[w]===void 0)return typeof b=="number"||typeof b=="boolean"?v[w]=b:v[w]=b.clone(),!0;{let E=v[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return v[w]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function x(T){let S=T.uniforms,p=0,v=16;for(let w=0,E=S.length;w<E;w++){let y=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,C=y.length;M<C;M++){let A=y[M],R=Array.isArray(A.value)?A.value:[A.value];for(let P=0,L=R.length;P<L;P++){let N=R[P],H=_(N),k=p%v,O=k%H.boundary,W=k+O;p+=O,W!==0&&v-W<H.storage&&(p+=v-W),A.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=p,p+=H.storage}}}let b=p%v;return b>0&&(p+=v-b),T.__size=p,T.__cache={},this}function _(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let p=o.indexOf(S.__bindingPointIndex);o.splice(p,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Xo=class{constructor(t={}){let{canvas:e=Bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,v=!1;this._outputColorSpace=fe;let b=0,w=0,E=null,y=-1,M=null,C=new Se,A=new Se,R=null,P=new Pt(0),L=0,N=e.width,H=e.height,k=1,O=null,W=null,F=new Se(0,0,N,H),V=new Se(0,0,N,H),Y=!1,Q=new wr,nt=!1,G=!1,J=new Ut,st=new U,ft=new Se,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Vt(){return E===null?k:1}let z=n;function jt(D,q){return e.getContext(D,q)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){let q="webgl2";if(z=jt(q,D),z===null)throw jt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Lt,Dt,mt,le,St,Gt,me,Me,B,I,K,it,ot,et,Et,ct,Mt,wt,at,yt,Ft,Ct,gt,Zt;function X(){Lt=new hy(z),Lt.init(),Ct=new G_(z,Lt),Dt=new sy(z,Lt,t,Ct),mt=new k_(z,Lt),Dt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),le=new py(z),St=new E_,Gt=new V_(z,Lt,mt,St,Dt,Ct,le),me=new oy(p),Me=new uy(p),B=new vg(z),gt=new ny(z,B),I=new fy(z,B,le,gt),K=new gy(z,I,B,le),at=new my(z,Dt,Gt),ct=new ry(St),it=new A_(p,me,Me,Lt,Dt,gt,ct),ot=new q_(p,St),et=new R_,Et=new N_(Lt),wt=new ey(p,me,Me,mt,K,d,c),Mt=new O_(p,K,Dt),Zt=new Y_(z,le,Dt,mt),yt=new iy(z,Lt,le),Ft=new dy(z,Lt,le),le.programs=it.programs,p.capabilities=Dt,p.extensions=Lt,p.properties=St,p.renderLists=et,p.shadowMap=Mt,p.state=mt,p.info=le}X();let ht=new Ah(p,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let D=Lt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Lt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(D){D!==void 0&&(k=D,this.setSize(N,H,!1))},this.getSize=function(D){return D.set(N,H)},this.setSize=function(D,q,$=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=D,H=q,e.width=Math.floor(D*k),e.height=Math.floor(q*k),$===!0&&(e.style.width=D+"px",e.style.height=q+"px"),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(N*k,H*k).floor()},this.setDrawingBufferSize=function(D,q,$){N=D,H=q,k=$,e.width=Math.floor(D*$),e.height=Math.floor(q*$),this.setViewport(0,0,D,q)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(F)},this.setViewport=function(D,q,$,j){D.isVector4?F.set(D.x,D.y,D.z,D.w):F.set(D,q,$,j),mt.viewport(C.copy(F).multiplyScalar(k).round())},this.getScissor=function(D){return D.copy(V)},this.setScissor=function(D,q,$,j){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,q,$,j),mt.scissor(A.copy(V).multiplyScalar(k).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(D){mt.setScissorTest(Y=D)},this.setOpaqueSort=function(D){O=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,$=!0){let j=0;if(D){let Z=!1;if(E!==null){let ut=E.texture.format;Z=ut===Xc||ut===Wc||ut===Hc}if(Z){let ut=E.texture.type,_t=ut===Dn||ut===ts||ut===Cr||ut===Rr||ut===kc||ut===Vc,Rt=wt.getClearColor(),Tt=wt.getClearAlpha(),zt=Rt.r,kt=Rt.g,Nt=Rt.b;_t?(x[0]=zt,x[1]=kt,x[2]=Nt,x[3]=Tt,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=zt,_[1]=kt,_[2]=Nt,_[3]=Tt,z.clearBufferiv(z.COLOR,0,_))}else j|=z.COLOR_BUFFER_BIT}q&&(j|=z.DEPTH_BUFFER_BIT),$&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),wt.dispose(),et.dispose(),Et.dispose(),St.dispose(),me.dispose(),Me.dispose(),K.dispose(),gt.dispose(),Zt.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ci),ht.removeEventListener("sessionend",gf),ps.stop()};function pt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let D=le.autoReset,q=Mt.enabled,$=Mt.autoUpdate,j=Mt.needsUpdate,Z=Mt.type;X(),le.autoReset=D,Mt.enabled=q,Mt.autoUpdate=$,Mt.needsUpdate=j,Mt.type=Z}function lt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function rt(D){let q=D.target;q.removeEventListener("dispose",rt),It(q)}function It(D){Wt(D),St.remove(D)}function Wt(D){let q=St.get(D).programs;q!==void 0&&(q.forEach(function($){it.releaseProgram($)}),D.isShaderMaterial&&it.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,$,j,Z,ut){q===null&&(q=dt);let _t=Z.isMesh&&Z.matrixWorld.determinant()<0,Rt=a0(D,q,$,j,Z);mt.setMaterial(j,_t);let Tt=$.index,zt=1;if(j.wireframe===!0){if(Tt=I.getWireframeAttribute($),Tt===void 0)return;zt=2}let kt=$.drawRange,Nt=$.attributes.position,te=kt.start*zt,ge=(kt.start+kt.count)*zt;ut!==null&&(te=Math.max(te,ut.start*zt),ge=Math.min(ge,(ut.start+ut.count)*zt)),Tt!==null?(te=Math.max(te,0),ge=Math.min(ge,Tt.count)):Nt!=null&&(te=Math.max(te,0),ge=Math.min(ge,Nt.count));let De=ge-te;if(De<0||De===1/0)return;gt.setup(Z,j,Rt,$,Tt);let we,ye=yt;if(Tt!==null&&(we=B.get(Tt),ye=Ft,ye.setIndex(we)),Z.isMesh)j.wireframe===!0?(mt.setLineWidth(j.wireframeLinewidth*Vt()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(Z.isLine){let Bt=j.linewidth;Bt===void 0&&(Bt=1),mt.setLineWidth(Bt*Vt()),Z.isLineSegments?ye.setMode(z.LINES):Z.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else Z.isPoints?ye.setMode(z.POINTS):Z.isSprite&&ye.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))ye.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Bt=Z._multiDrawStarts,Re=Z._multiDrawCounts,oe=Z._multiDrawCount,En=Tt?B.get(Tt).bytesPerElement:1,Qs=St.get(j).currentProgram.getUniforms();for(let Cn=0;Cn<oe;Cn++)Qs.setValue(z,"_gl_DrawID",Cn),ye.render(Bt[Cn]/En,Re[Cn])}else if(Z.isInstancedMesh)ye.renderInstances(te,De,Z.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Re=Math.min($.instanceCount,Bt);ye.renderInstances(te,De,Re)}else ye.render(te,De)};function be(D,q,$){D.transparent===!0&&D.side===xe&&D.forceSinglePass===!1?(D.side=tn,D.needsUpdate=!0,Ta(D,q,$),D.side=On,D.needsUpdate=!0,Ta(D,q,$),D.side=xe):Ta(D,q,$)}this.compile=function(D,q,$=null){$===null&&($=D),g=Et.get($),g.init(q),S.push(g),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),D!==$&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let j=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ut=Z.material;if(ut)if(Array.isArray(ut))for(let _t=0;_t<ut.length;_t++){let Rt=ut[_t];be(Rt,$,Z),j.add(Rt)}else be(ut,$,Z),j.add(ut)}),g=S.pop(),j},this.compileAsync=function(D,q,$=null){let j=this.compile(D,q,$);return new Promise(Z=>{function ut(){if(j.forEach(function(_t){St.get(_t).currentProgram.isReady()&&j.delete(_t)}),j.size===0){Z(D);return}setTimeout(ut,10)}Lt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ue=null;function _i(D){ue&&ue(D)}function ci(){ps.stop()}function gf(){ps.start()}let ps=new up;ps.setAnimationLoop(_i),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(D){ue=D,ht.setAnimationLoop(D),D===null?ps.stop():ps.start()},ht.addEventListener("sessionstart",ci),ht.addEventListener("sessionend",gf),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(q),q=ht.getCamera()),D.isScene===!0&&D.onBeforeRender(p,D,q,E),g=Et.get(D,S.length),g.init(q),S.push(g),J.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q.setFromProjectionMatrix(J,$n,q.reversedDepth),G=this.localClippingEnabled,nt=ct.init(this.clippingPlanes,G),m=et.get(D,T.length),m.init(),T.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ut=p.xr.getDepthSensingMesh();ut!==null&&au(ut,q,-1/0,p.sortObjects)}au(D,q,0,p.sortObjects),m.finish(),p.sortObjects===!0&&m.sort(O,W),vt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,vt&&wt.addToRenderList(m,D),this.info.render.frame++,nt===!0&&ct.beginShadows();let $=g.state.shadowsArray;Mt.render($,D,q),nt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,Z=m.transmissive;if(g.setupLights(),q.isArrayCamera){let ut=q.cameras;if(Z.length>0)for(let _t=0,Rt=ut.length;_t<Rt;_t++){let Tt=ut[_t];yf(j,Z,D,Tt)}vt&&wt.render(D);for(let _t=0,Rt=ut.length;_t<Rt;_t++){let Tt=ut[_t];xf(m,D,Tt,Tt.viewport)}}else Z.length>0&&yf(j,Z,D,q),vt&&wt.render(D),xf(m,D,q);E!==null&&w===0&&(Gt.updateMultisampleRenderTarget(E),Gt.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(p,D,q),gt.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(g=S[S.length-1],nt===!0&&ct.setGlobalState(p.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function au(D,q,$,j){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)$=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Q.intersectsSprite(D)){j&&ft.setFromMatrixPosition(D.matrixWorld).applyMatrix4(J);let _t=K.update(D),Rt=D.material;Rt.visible&&m.push(D,_t,Rt,$,ft.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Q.intersectsObject(D))){let _t=K.update(D),Rt=D.material;if(j&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ft.copy(D.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ft.copy(_t.boundingSphere.center)),ft.applyMatrix4(D.matrixWorld).applyMatrix4(J)),Array.isArray(Rt)){let Tt=_t.groups;for(let zt=0,kt=Tt.length;zt<kt;zt++){let Nt=Tt[zt],te=Rt[Nt.materialIndex];te&&te.visible&&m.push(D,_t,te,$,ft.z,Nt)}}else Rt.visible&&m.push(D,_t,Rt,$,ft.z,null)}}let ut=D.children;for(let _t=0,Rt=ut.length;_t<Rt;_t++)au(ut[_t],q,$,j)}function xf(D,q,$,j){let Z=D.opaque,ut=D.transmissive,_t=D.transparent;g.setupLightsView($),nt===!0&&ct.setGlobalState(p.clippingPlanes,$),j&&mt.viewport(C.copy(j)),Z.length>0&&Sa(Z,q,$),ut.length>0&&Sa(ut,q,$),_t.length>0&&Sa(_t,q,$),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function yf(D,q,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new bn(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?es:Dn,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ut=g.state.transmissionRenderTarget[j.id],_t=j.viewport||C;ut.setSize(_t.z*p.transmissionResolutionScale,_t.w*p.transmissionResolutionScale);let Rt=p.getRenderTarget(),Tt=p.getActiveCubeFace(),zt=p.getActiveMipmapLevel();p.setRenderTarget(ut),p.getClearColor(P),L=p.getClearAlpha(),L<1&&p.setClearColor(16777215,.5),p.clear(),vt&&wt.render($);let kt=p.toneMapping;p.toneMapping=Li;let Nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),nt===!0&&ct.setGlobalState(p.clippingPlanes,j),Sa(D,$,j),Gt.updateMultisampleRenderTarget(ut),Gt.updateRenderTargetMipmap(ut),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ge=0,De=q.length;ge<De;ge++){let we=q[ge],ye=we.object,Bt=we.geometry,Re=we.material,oe=we.group;if(Re.side===xe&&ye.layers.test(j.layers)){let En=Re.side;Re.side=tn,Re.needsUpdate=!0,_f(ye,$,j,Bt,Re,oe),Re.side=En,Re.needsUpdate=!0,te=!0}}te===!0&&(Gt.updateMultisampleRenderTarget(ut),Gt.updateRenderTargetMipmap(ut))}p.setRenderTarget(Rt,Tt,zt),p.setClearColor(P,L),Nt!==void 0&&(j.viewport=Nt),p.toneMapping=kt}function Sa(D,q,$){let j=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,ut=D.length;Z<ut;Z++){let _t=D[Z],Rt=_t.object,Tt=_t.geometry,zt=_t.group,kt=_t.material;kt.allowOverride===!0&&j!==null&&(kt=j),Rt.layers.test($.layers)&&_f(Rt,q,$,Tt,kt,zt)}}function _f(D,q,$,j,Z,ut){D.onBeforeRender(p,q,$,j,Z,ut),D.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(p,q,$,j,D,ut),Z.transparent===!0&&Z.side===xe&&Z.forceSinglePass===!1?(Z.side=tn,Z.needsUpdate=!0,p.renderBufferDirect($,q,j,Z,D,ut),Z.side=On,Z.needsUpdate=!0,p.renderBufferDirect($,q,j,Z,D,ut),Z.side=xe):p.renderBufferDirect($,q,j,Z,D,ut),D.onAfterRender(p,q,$,j,Z,ut)}function Ta(D,q,$){q.isScene!==!0&&(q=dt);let j=St.get(D),Z=g.state.lights,ut=g.state.shadowsArray,_t=Z.state.version,Rt=it.getParameters(D,Z.state,ut,q,$),Tt=it.getProgramCacheKey(Rt),zt=j.programs;j.environment=D.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(D.isMeshStandardMaterial?Me:me).get(D.envMap||j.environment),j.envMapRotation=j.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,zt===void 0&&(D.addEventListener("dispose",rt),zt=new Map,j.programs=zt);let kt=zt.get(Tt);if(kt!==void 0){if(j.currentProgram===kt&&j.lightsStateVersion===_t)return Mf(D,Rt),kt}else Rt.uniforms=it.getUniforms(D),D.onBeforeCompile(Rt,p),kt=it.acquireProgram(Rt,Tt),zt.set(Tt,kt),j.uniforms=Rt.uniforms;let Nt=j.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),Mf(D,Rt),j.needsLights=l0(D),j.lightsStateVersion=_t,j.needsLights&&(Nt.ambientLightColor.value=Z.state.ambient,Nt.lightProbe.value=Z.state.probe,Nt.directionalLights.value=Z.state.directional,Nt.directionalLightShadows.value=Z.state.directionalShadow,Nt.spotLights.value=Z.state.spot,Nt.spotLightShadows.value=Z.state.spotShadow,Nt.rectAreaLights.value=Z.state.rectArea,Nt.ltc_1.value=Z.state.rectAreaLTC1,Nt.ltc_2.value=Z.state.rectAreaLTC2,Nt.pointLights.value=Z.state.point,Nt.pointLightShadows.value=Z.state.pointShadow,Nt.hemisphereLights.value=Z.state.hemi,Nt.directionalShadowMap.value=Z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Nt.spotShadowMap.value=Z.state.spotShadowMap,Nt.spotLightMatrix.value=Z.state.spotLightMatrix,Nt.spotLightMap.value=Z.state.spotLightMap,Nt.pointShadowMap.value=Z.state.pointShadowMap,Nt.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.currentProgram=kt,j.uniformsList=null,kt}function vf(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=Lr.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function Mf(D,q){let $=St.get(D);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function a0(D,q,$,j,Z){q.isScene!==!0&&(q=dt),Gt.resetTextureUnits();let ut=q.fog,_t=j.isMeshStandardMaterial?q.environment:null,Rt=E===null?p.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ss,Tt=(j.isMeshStandardMaterial?Me:me).get(j.envMap||_t),zt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,kt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!$.morphAttributes.position,te=!!$.morphAttributes.normal,ge=!!$.morphAttributes.color,De=Li;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(De=p.toneMapping);let we=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ye=we!==void 0?we.length:0,Bt=St.get(j),Re=g.state.lights;if(nt===!0&&(G===!0||D!==M)){let fn=D===M&&j.id===y;ct.setState(j,D,fn)}let oe=!1;j.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Re.state.version||Bt.outputColorSpace!==Rt||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==Tt||j.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==kt||Bt.morphTargets!==Nt||Bt.morphNormals!==te||Bt.morphColors!==ge||Bt.toneMapping!==De||Bt.morphTargetsCount!==ye)&&(oe=!0):(oe=!0,Bt.__version=j.version);let En=Bt.currentProgram;oe===!0&&(En=Ta(j,q,Z));let Qs=!1,Cn=!1,uo=!1,Ie=En.getUniforms(),Nn=Bt.uniforms;if(mt.useProgram(En.program)&&(Qs=!0,Cn=!0,uo=!0),j.id!==y&&(y=j.id,Cn=!0),Qs||M!==D){mt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ie.setValue(z,"projectionMatrix",D.projectionMatrix),Ie.setValue(z,"viewMatrix",D.matrixWorldInverse);let vn=Ie.map.cameraPosition;vn!==void 0&&vn.setValue(z,st.setFromMatrixPosition(D.matrixWorld)),Dt.logarithmicDepthBuffer&&Ie.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ie.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,Cn=!0,uo=!0)}if(Z.isSkinnedMesh){Ie.setOptional(z,Z,"bindMatrix"),Ie.setOptional(z,Z,"bindMatrixInverse");let fn=Z.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ie.setValue(z,"boneTexture",fn.boneTexture,Gt))}Z.isBatchedMesh&&(Ie.setOptional(z,Z,"batchingTexture"),Ie.setValue(z,"batchingTexture",Z._matricesTexture,Gt),Ie.setOptional(z,Z,"batchingIdTexture"),Ie.setValue(z,"batchingIdTexture",Z._indirectTexture,Gt),Ie.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ie.setValue(z,"batchingColorTexture",Z._colorsTexture,Gt));let Fn=$.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&at.update(Z,$,En),(Cn||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,Ie.setValue(z,"receiveShadow",Z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Nn.envMap.value=Tt,Nn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&q.environment!==null&&(Nn.envMapIntensity.value=q.environmentIntensity),Cn&&(Ie.setValue(z,"toneMappingExposure",p.toneMappingExposure),Bt.needsLights&&c0(Nn,uo),ut&&j.fog===!0&&ot.refreshFogUniforms(Nn,ut),ot.refreshMaterialUniforms(Nn,j,k,H,g.state.transmissionRenderTarget[D.id]),Lr.upload(z,vf(Bt),Nn,Gt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Lr.upload(z,vf(Bt),Nn,Gt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ie.setValue(z,"center",Z.center),Ie.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Ie.setValue(z,"normalMatrix",Z.normalMatrix),Ie.setValue(z,"modelMatrix",Z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let fn=j.uniformsGroups;for(let vn=0,cu=fn.length;vn<cu;vn++){let ms=fn[vn];Zt.update(ms,En),Zt.bind(ms,En)}}return En}function c0(D,q){D.ambientLightColor.needsUpdate=q,D.lightProbe.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function l0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,q,$){let j=St.get(D);j.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),St.get(D.texture).__webglTexture=q,St.get(D.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){let $=St.get(D);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};let u0=z.createFramebuffer();this.setRenderTarget=function(D,q=0,$=0){E=D,b=q,w=$;let j=!0,Z=null,ut=!1,_t=!1;if(D){let Tt=St.get(D);if(Tt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(z.FRAMEBUFFER,null),j=!1;else if(Tt.__webglFramebuffer===void 0)Gt.setupRenderTarget(D);else if(Tt.__hasExternalTextures)Gt.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Nt=D.depthTexture;if(Tt.__boundDepthTexture!==Nt){if(Nt!==null&&St.has(Nt)&&(D.width!==Nt.image.width||D.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(D)}}let zt=D.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);let kt=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(kt[q])?Z=kt[q][$]:Z=kt[q],ut=!0):D.samples>0&&Gt.useMultisampledRTT(D)===!1?Z=St.get(D).__webglMultisampledFramebuffer:Array.isArray(kt)?Z=kt[$]:Z=kt,C.copy(D.viewport),A.copy(D.scissor),R=D.scissorTest}else C.copy(F).multiplyScalar(k).floor(),A.copy(V).multiplyScalar(k).floor(),R=Y;if($!==0&&(Z=u0),mt.bindFramebuffer(z.FRAMEBUFFER,Z)&&j&&mt.drawBuffers(D,Z),mt.viewport(C),mt.scissor(A),mt.setScissorTest(R),ut){let Tt=St.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Tt.__webglTexture,$)}else if(_t){let Tt=q;for(let zt=0;zt<D.textures.length;zt++){let kt=St.get(D.textures[zt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+zt,kt.__webglTexture,$,Tt)}}else if(D!==null&&$!==0){let Tt=St.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,$)}y=-1},this.readRenderTargetPixels=function(D,q,$,j,Z,ut,_t,Rt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt){mt.bindFramebuffer(z.FRAMEBUFFER,Tt);try{let zt=D.textures[Rt],kt=zt.format,Nt=zt.type;if(!Dt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-j&&$>=0&&$<=D.height-Z&&(D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt),z.readPixels(q,$,j,Z,Ct.convert(kt),Ct.convert(Nt),ut))}finally{let zt=E!==null?St.get(E).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(D,q,$,j,Z,ut,_t,Rt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&_t!==void 0&&(Tt=Tt[_t]),Tt)if(q>=0&&q<=D.width-j&&$>=0&&$<=D.height-Z){mt.bindFramebuffer(z.FRAMEBUFFER,Tt);let zt=D.textures[Rt],kt=zt.format,Nt=zt.type;if(!Dt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,te),z.bufferData(z.PIXEL_PACK_BUFFER,ut.byteLength,z.STREAM_READ),D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt),z.readPixels(q,$,j,Z,Ct.convert(kt),Ct.convert(Nt),0);let ge=E!==null?St.get(E).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,ge);let De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Od(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ut),z.deleteBuffer(te),z.deleteSync(De),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,$=0){let j=Math.pow(2,-$),Z=Math.floor(D.image.width*j),ut=Math.floor(D.image.height*j),_t=q!==null?q.x:0,Rt=q!==null?q.y:0;Gt.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,_t,Rt,Z,ut),mt.unbindTexture()};let h0=z.createFramebuffer(),f0=z.createFramebuffer();this.copyTextureToTexture=function(D,q,$=null,j=null,Z=0,ut=null){ut===null&&(Z!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=Z,Z=0):ut=0);let _t,Rt,Tt,zt,kt,Nt,te,ge,De,we=D.isCompressedTexture?D.mipmaps[ut]:D.image;if($!==null)_t=$.max.x-$.min.x,Rt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,kt=$.min.y,Nt=$.isBox3?$.min.z:0;else{let Fn=Math.pow(2,-Z);_t=Math.floor(we.width*Fn),Rt=Math.floor(we.height*Fn),D.isDataArrayTexture?Tt=we.depth:D.isData3DTexture?Tt=Math.floor(we.depth*Fn):Tt=1,zt=0,kt=0,Nt=0}j!==null?(te=j.x,ge=j.y,De=j.z):(te=0,ge=0,De=0);let ye=Ct.convert(q.format),Bt=Ct.convert(q.type),Re;q.isData3DTexture?(Gt.setTexture3D(q,0),Re=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Gt.setTexture2DArray(q,0),Re=z.TEXTURE_2D_ARRAY):(Gt.setTexture2D(q,0),Re=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let oe=z.getParameter(z.UNPACK_ROW_LENGTH),En=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Qs=z.getParameter(z.UNPACK_SKIP_PIXELS),Cn=z.getParameter(z.UNPACK_SKIP_ROWS),uo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,kt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Nt);let Ie=D.isDataArrayTexture||D.isData3DTexture,Nn=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){let Fn=St.get(D),fn=St.get(q),vn=St.get(Fn.__renderTarget),cu=St.get(fn.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,vn.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,cu.__webglFramebuffer);for(let ms=0;ms<Tt;ms++)Ie&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(D).__webglTexture,Z,Nt+ms),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(q).__webglTexture,ut,De+ms)),z.blitFramebuffer(zt,kt,_t,Rt,te,ge,_t,Rt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||D.isRenderTargetTexture||St.has(D)){let Fn=St.get(D),fn=St.get(q);mt.bindFramebuffer(z.READ_FRAMEBUFFER,h0),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,f0);for(let vn=0;vn<Tt;vn++)Ie?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fn.__webglTexture,Z,Nt+vn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fn.__webglTexture,Z),Nn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,ut,De+vn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,ut),Z!==0?z.blitFramebuffer(zt,kt,_t,Rt,te,ge,_t,Rt,z.COLOR_BUFFER_BIT,z.NEAREST):Nn?z.copyTexSubImage3D(Re,ut,te,ge,De+vn,zt,kt,_t,Rt):z.copyTexSubImage2D(Re,ut,te,ge,zt,kt,_t,Rt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Nn?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Re,ut,te,ge,De,_t,Rt,Tt,ye,Bt,we.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Re,ut,te,ge,De,_t,Rt,Tt,ye,we.data):z.texSubImage3D(Re,ut,te,ge,De,_t,Rt,Tt,ye,Bt,we):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ut,te,ge,_t,Rt,ye,Bt,we.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ut,te,ge,we.width,we.height,ye,we.data):z.texSubImage2D(z.TEXTURE_2D,ut,te,ge,_t,Rt,ye,Bt,we);z.pixelStorei(z.UNPACK_ROW_LENGTH,oe),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,En),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Qs),z.pixelStorei(z.UNPACK_SKIP_ROWS,Cn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,uo),ut===0&&q.generateMipmaps&&z.generateMipmap(Re),mt.unbindTexture()},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&Gt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Gt.setTextureCube(D,0):D.isData3DTexture?Gt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Gt.setTexture2DArray(D,0):Gt.setTexture2D(D,0),mt.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,mt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var ns=["\u5C71\u624B\u7DDA","\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3"],ni=["\u6E0B\u8C37\u5317","\u6E0B\u8C37\u5357"],is=[-5.275,5.275],Nr=[-8.5,-2.05,2.05,8.5],Le=1.35,Os=(i,t)=>i<=-t?0:i>=t?i:(i+t)**2/(4*t),Gn=i=>69-.052*i+.468*Os(i-37,59)-.091*Os(i-160,34)+.426*Os(i-232,37),Ch=i=>5.55+.009*(Os(i+325,22)-Os(i+137,22))-.011*(Os(i-194,24)-Os(i-278,18)),mp=-500,ei=[0];for(let i=mp;i<460;i++)ei.push(ei.at(-1)+Math.hypot(1,Gn(i+1)-Gn(i)));var ss=[ei[101],ei[842]],Cl=ei[26],Fr=ei[912];function Te(i,t=0){let e=0,n=ei.length-1;for(;n-e>1;){let a=e+n>>1;ei[a]<i?e=a:n=a}let s=mp+e+(i-ei[e])/(ei[n]-ei[e]),r=Math.atan((Gn(s+1)-Gn(s-1))*.5),o=-Math.atan((Ch(s+1)-Ch(s-1))*.5*Math.cos(r));return{x:Gn(s)+t*Math.cos(r),z:s-t*Math.sin(r),y:Ch(s),a:r,pitch:o}}function qo(i,t){let{x:e,y:n,z:s,a:r}=Te(ss[i],is[t]);return[ni[i]+"\u30FB"+ns[t],e,s,(i?0:Math.PI)-r,"\u30DB\u30FC\u30E0",n+Le]}function gp(i,t){for(let[e,n]of ss.entries()){let s=Te(n),r=i-s.x,o=t-s.z,a=r*Math.cos(s.a)-o*Math.sin(s.a),c=r*Math.sin(s.a)+o*Math.cos(s.a);if(Math.abs(a)<17&&Math.abs(c)<43)return{station:e,u:a,along:c,y:s.y}}}function xp(i,t){return(i-Gn(t))/Math.hypot(1,(Gn(t+1)-Gn(t-1))*.5)}function yp(i){let t=i.attributes.position,e=i.attributes.uv,n=i.index.array,s=[],r=[],o=new Float32Array(t.count);for(let f=0;f<t.count;f++)o[f]=xp(t.getX(f),t.getZ(f));let a=!1;function c(f){return[t.getX(f),t.getY(f),t.getZ(f),e.getX(f),e.getY(f),o[f]]}function l(f){let d=t.count+s.length/5;for(let x of f)s.push(...x.slice(0,5));for(let x=2;x<f.length;x++)r.push(d,d+x-1,d+x)}for(let f=0;f<n.length;f+=3){let d=n[f],x=n[f+1],_=n[f+2];if(Math.min(t.getY(d),t.getY(x),t.getY(_))>66.55||Math.min(o[d],o[x],o[_])>12.3||Math.max(o[d],o[x],o[_])<-12.3){r.push(d,x,_);continue}a=!0;let m=[c(d),c(x),c(_)];for(let g of[T=>T[1]-66.55,T=>T[5]-12.3,T=>-T[5]-12.3]){if(!m.length)break;let T=[],S=[],p=m.at(-1),v=g(p);for(let b of m){let w=g(b);if(w>0!=v>0){let E=b.map((y,M)=>p[M]+(y-p[M])*v/(v-w));T.push(E),S.push(E)}w>0?T.push(b):S.push(b),p=b,v=w}T.length>=3&&l(T),m=S}}if(!a)return;let u=new Float32Array(t.count*5+s.length);u.set(t.data.array),u.set(s,t.count*5);let h=new Ji(u,5);i.setAttribute("position",new li(h,3,0)),i.setAttribute("uv",new li(h,2,3)),i.setIndex(r)}function _p(i,t,e,n,s,r,o){let h=(b,w,E,y,M,C,A,R=n)=>{let P=Te(E,b);R(P.x,P.y+w,P.z,y,M,C,A,P.a,P.pitch)},f=(b,w,E,y,M,C)=>{let A=Te(E,b);t.push(new ae(y,M,C).rotateX(A.pitch).rotateY(A.a).translate(A.x,A.y+w+o,A.z))},d=[[481,519],[672,718]],x=b=>b<62||b>753&&b<824||b>925,_=b=>d.some(([w,E])=>b>=w&&b<=E),m=[],g=[];for(let b=Cl;b<Fr;b+=2){let w=Te(b),y=2.04+11*Math.abs(Te(b+1).a-Te(b-1).a);h(0,-.37,b,21.9,.83,y,5722977);for(let M of Nr){let C=1-M*(Te(b+1).a-Te(b-1).a)*.5,A=m.length/3;for(let L of[b-1,b+1])for(let N of[-1.59,1.59]){let H=Te(L,M+N);m.push(H.x,H.y+.104,H.z)}g.push(A,A+2,A+1,A+1,A+2,A+3);for(let L of[-.68,.68])h(M+L,.193,b,.087,.129,2.04*C,11578548);for(let L=-1;L<=1;L++)h(M,.125,b+L*.667,2.24,.07,.2,3748155);h(M,5.92,b,.032,.035,2.04*C,2698816);let R=Te(b-1.1,M),P=Te(b+1.1,M);e.strokeStyle=M<0?"#a9d756":"#ff9e4b",e.lineWidth=3,e.beginPath(),e.moveTo(2048+4*R.x,2048+4*R.z),e.lineTo(2048+4*P.x,2048+4*P.z),e.stroke()}for(let M of[-1,1]){if(h(M*10.78,.26,b,.26,.65,y,9670548),h(M*10.8,1.19,b,.065,.085,y,7963795),h(M*10.8,.88,b,.062,.68,.058,7963795),h(M*10.94,-.4,b,.14,.13,y,2698816),h(M*10.31,.112,b,.32,.12,y,9012353),_(b)){h(M*11.14,-.86,b,.082,1.43,.24,4222055);for(let C=0;C<5;C++)h(M*11.21,-.38-C*.26,b,.048,.076,.076,8951443)}if(_(b)){h(M*10.89,-.88,b,.29,1.72,y,3498593),h(M*10.67,-1.7,b,.94,.14,y,2574660),h(M*11.07,-.88,b,.12,1.56,.12,5669758);for(let C of[-.27,-1.48])h(M*11.13,C,b,.108,.105,.11,7963795)}}if(x(b)){h(0,-w.y/2,b,21.48,w.y,y,6643034);for(let M of[-1,1])h(M*10.8,-w.y/2,b,.25,w.y-.15,1.97,8617083)}else if(_(b)){h(0,-1.04,b,21.45,.63,.29,4155749);for(let M of Nr)h(M,-1.02,b,.52,1.22,y,3560532)}}let T=new se;T.setAttribute("position",new Xt(m,3)),T.setIndex(g),i.add(new Ot(T,new ne({vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
   float noise(vec2 x){return fract(52.982*fract(dot(floor(x),vec2(.06711,.005837))));}
   void main(){
    float grain=noise(p*31.)*.13+noise(p*11.)*.075;
    float fade=smoothstep(.012,.12,length(fwidth(p)));
    gl_FragColor=vec4(vec3(.205,.188,.216)+mix(grain,.09,fade),1.);
   }`})));let S=[],p=[];for(let b=Cl-1;b<=Fr+2;b+=2){let w=S.length/3;for(let E of[-.79,.08])for(let y of[-10.95,10.95]){let M=Te(b,y);S.push(M.x,o+M.y+E,M.z)}if(w)for(let[E,y]of[[0,1],[1,3],[3,2],[2,0]])p.push(w+E-4,w+y-4,w+E,w+E,w+y-4,w+y)}let v=new se;v.setAttribute("position",new Xt(S,3)),v.setIndex(p),t.push(v);for(let[b,w]of[[Cl,62],[753,824],[925,Fr]])for(let E=b;E<w;E+=4){let y=Math.min(4,w-E),M=Te(E+y/2).y;f(0,-M/2,E+y/2,21.5,M,y+.16)}for(let b=750;b<=826;b+=8){h(0,8.63,b,24.5,.61,8.25,9670548),h(0,8.02,b,23.98,.62,.81,7963795);for(let w of[-1,1])h(w*11.68,4,b,.63,8,.87,9670548),h(w*10.95,7.64,b,.98,.07,.33,16768416,s),h(w*11.92,3.74,b,.21,7.46,8.34,4605270)}for(let b=30;b<Fr;b+=24){for(let w of[-1,1])h(w*10.46,3.45,b,.19,6.9,.19,7963795);for(let w of[6.21,6.89])h(0,w,b,21.16,.106,.11,7963795);for(let w=-10;w<=10;w++)h(w,6.55,b,.054,.64,.08,7963795);for(let w of Nr)h(w,6.09,b,.086,.34,.086,2698816)}for(let b=37;b<Fr;b+=16){let w=Te(b);if(!(_(b)||x(b))){h(0,-1.09,b,21.4,.72,1.79,9670548);for(let E of[-1,1]){let y=E*7.8,M=w.y-1.35;h(y,-w.y+M/2,b,1.2,M,1.49,9670548),f(y,-w.y+M/2,b,1.2,M,1.49),h(y,-1.67,b,2.19,.55,1.62,9670548),h(y,-w.y+.29,b,1.55,.58,1.85,7963795),h(y*.77,-1.48,b,1.33,.075,.29,16768416,s)}}}for(let[b,w]of d)for(let E of[b-1,w+1]){h(0,-1.65,E,22,.78,1.77,9670548);for(let y of[-9,0,9]){let M=Te(E).y-1.94;h(y,-1.94-M/2,E,1.58,M,1.55,9670548),f(y,-1.94-M/2,E,1.58,M,1.55)}}for(let[b,w]of ss.entries())for(let[E,y]of is.entries()){let A=E?10047527:5469753,R=(L,N,H,k,O)=>{let W=Te(H,y);r(i,L,W.x,W.y+N,W.z,3.12,.68,W.a+(k>0?0:Math.PI),"#fff",O)};f(y,Le/2,w,3.46,Le,62),h(y,Le/2,w,3.46,Le,62,6643820),h(y,Le-.016,w,3.46,.035,62,11378593);for(let L of[-1,1])h(y+L*1.35,Le+.009,w,.21,.012,62,16627254),h(y+L*1.687,Le+.012,w,.065,.014,62,16773089),R(ns[E],.82,w+31.1*L,L,A);for(let L=-30;L<=30;L+=2)h(y,Le+.008,w+L,3.46,.009,.02,6642791);for(let L of[-21,21]){let N=E?1:-1,H=Te(w+L,N*11.01);r(i,ni[b]+"\u99C5   "+(b?"Shibuya South":"Shibuya North"),H.x,H.y-.46,H.z,7.6,1.05,H.a+N*Math.PI/2,"#fffaf0","#213749"),h(N*10.94,-.5,w+L,.12,1.25,8.3,7963795),h(N*11.04,.12,w+L,.06,.082,8.3,16768416,s);let k=w+L;for(let O=-6;O<=6;O+=3)h(y,5.31,k+O,3.8,.15,.13,7963795),h(y,5.65,k+O,3.74,.12,.06,9670548);h(y,5.49,k,3.88,.25,16,4802652);for(let O of[-1,1])h(y,3.37,k+5*O,.19,4.08,.19,7963795),h(y+O*1.46,5.32,k,.1,.06,15.72,16768416,s),R(ni[b]+(b?"  Shibuya South":"  Shibuya North"),4.49,k+O*.07,O,A)}for(let L of[-1,1]){let N=w+L*29.7;h(y,2,N,2.23,1.36,.22,7963795),f(y,2,N,2.23,1.36,.22),R("\u2193  \u5730\u4E0A\u51FA\u53E3   EXIT",2.31,N-L*.13,-L,"#283745")}let P=Te(w,y);e.fillStyle="#fff2ce",e.beginPath(),e.arc(2048+P.x*4,2048+P.z*4,9,0,Math.PI*2),e.fill()}}function Br(){let i=0,t=0;return(e,n,s)=>{if(s===0)return i;let r=i-e,o=t+n*r,a=Math.exp(-n*s);return i=e+(r+o*s)*a,t=(t-n*o*s)*a,i}}function Rl(){let i=Br(),t=Br(),e=Br(),n=Br(),s=Br(),r=Br(),o=0,a=0,c=1;return{camera:0,advance(l,u,h,f){let d=l.mode==="glide",x=l.mode==="air",_=l.mode==="walk",m=x||d;_&&o>0&&u>0&&(a=Math.min(1,o/7),c=0),c+=u,o=m?Math.max(0,-l.vy):0;let g=_?a*c*29*Math.exp(-c*11):0,T=Math.max(0,l.y-f),S=m&&l.vy<0?1-$t.smoothstep(T,.08,.38+o*.16):0,p=r(S,26,u),v=e(d?1:0,12,u),b=n(m?1:0,_?25:17,u),w=t(d?1:0,d?14:23,u);this.camera=i(d?1:0,d?8.1:8.7,u);let E=d?-.075+.017*Math.sin(h*3.3):x?Math.atan(l.vy*.038):0,y=s(E*(1-.84*p),_?26:14,u);return{flight:v,jump:b,reach:p,land:g,angle:y,open:w<.002?0:w>.998?1:w}}}}function en(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new se,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=vp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let x=vp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function vp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new ee(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<e;x++){let _=u.getComponent(f,x);a.setComponent(f+h,x,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Yo=class i extends Ot{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ke;let n=this,s=e.color!==void 0?new Pt(e.color):new Pt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new cn,h=new U,f=new U,d=new U,x=new Ut,_=new U(0,0,-1),m=new Se,g=new U,T=new U,S=new Se,p=new Ut,v=this.camera,b=new bn(r,o,{samples:l,type:es}),w=new ne({name:c.name!==void 0?c.name:"unspecified",uniforms:Ml.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=p,this.material=w,this.onBeforeRender=function(E,y,M){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(M.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),x.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(x),_.add(d),T.subVectors(f,_),T.reflect(h).negate(),T.add(f),v.position.copy(g),v.up.set(0,1,0),v.up.applyMatrix4(x),v.up.reflect(h),v.lookAt(T),v.far=M.far,v.updateMatrixWorld(),v.projectionMatrix.copy(M.projectionMatrix),p.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),p.multiply(v.projectionMatrix),p.multiply(v.matrixWorldInverse),p.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(v.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let A=v.projectionMatrix;S.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],S.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],S.z=-1,S.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(S)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-a,A.elements[14]=m.w,n.visible=!1;let R=E.getRenderTarget(),P=E.xr.enabled,L=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(b),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(y,v),E.xr.enabled=P,E.shadowMap.autoUpdate=L,E.setRenderTarget(R);let N=M.viewport;N!==void 0&&E.state.viewport(N),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}};Yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Hn=Math.PI,Ke=1053473,zs=9410206,Sn=14809087;function ii(i,t,e,n,s,r,o,a=0,c=0){let l=new Ot(new ce(t,e),o);return l.position.set(n,s,r),l.rotation.set(c,a,0,"YXZ"),i.add(l),l}function Rh(i,t){return new ne({uniforms:{time:t},side:xe,vertexShader:`
 varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float time;
 void main(){
 vec2 p=q-.5;
 float w=sin(q.x*7.+time*.53)+cos(q.y*5.+time*.95);
 vec3 c=.55+.45*cos(vec3(3.2,4.5,5.9)+w+q.y*2.);
 `+{hall:"c=mix(c,vec3(.6,.87,1.),.25);c*=.88+.12*step(.011,min(fract(q.x*6.),fract(q.y*10.)));",pod:"float d=max(abs(p.x),abs(p.y));vec2 cell=floor(p*35./max(d,.02));float r=fract(log(d+.01)*2.-time*1.85);c=vec3(.1,.66,1.)*(.1+r*r)*(.6+.4*sin(dot(cell,vec2(.2,1.3))));",data:"float r=sin(q.x*33.+time+sin(p.y*4.));float a=abs(p.y-r*.21);c*=.04+exp(-7.*a)*1.85*step(.15,fract(q.x*115.))*step(.14,fract(q.y*46.));"}[i]+"gl_FragColor=vec4(c,1.);}"})}function Mp(i,t,e,n,s,r){let{box:o,light:a,round:c,ball:l,finish:u}=e,h={value:0},f=(S,p,v,b,w=Ke,E=5.8)=>{o(S,E/2,p,v,E,b,w),s(S,p,v,b,E)},d=(S,p,v,b,w)=>n(t,S,p,v,b,w,.58,"#0d121f","#edfaff"),x=(S,p,v,b,w=0)=>ii(t,p,5.8,v,2.88,b,new ne({uniforms:{city:{value:S}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D city;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}),w),_=new Yo(new ce(36,32),{textureWidth:512,textureHeight:320,multisample:0,clipBias:.001});_.getRenderTarget().texture.type=Dn,_.rotation.x=-Hn/2,_.position.y=.004;let m=_.material;m.transparent=!0,m.depthWrite=!1,m.uniforms.strength={value:i===45?.47:i===46?.19:.135},m.fragmentShader=`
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
 }`,t.add(_);let g=14803678;o(0,5.94,0,36,.3,32,i===14?g:724504),o(0,2.9,15.84,36,5.8,.25,i===14?g:Ke);for(let S=-12;S<12;S++)for(let p=-11;p<11;p++){let v=i===14&&p>=-2?14473680:i===46?2239040:1119783;o(S*1.5+.75,-.06,p*1.5+.75,1.488,.12,1.488,new Pt(v).multiplyScalar(.87+.13*Math.sin(S*81+p*17)**2))}if(i!==46){f(0,-15.57,36,.4);for(let S of[-1,1])f(S*17.85,0,.24,32,i===14?g:Ke)}if(i===14){for(let p of[-1,1]){f(p*11,-3,13,.46,g),f(p*4.56,-9.3,.2,12.5),a(p*4.34,2.69,-3.27,.056,5.38,.06,Sn),f(p*2.04,.95,.59,2.26,zs,1),a(p*2.04,1.02,1,.57,.038,2.18,6352351);for(let v=0;v<5;v++)c(p*(5+v*2.5),2.9,11,.5,5.8,.5,g),s(p*(5+v*2.5),11,.5,.5,5.8)}for(let p=0;p<31;p++)o(0,5.69,-2.5+p*.58,35.6,.14,.063,10526622);for(let p of[-1,1]){for(let v=0;v<6;v++)o(p*(4.47+v*.09),2.06,-2.68+v*.09,.065,4.12,.11,2698553),o(0,4.12+v*.09,-2.68+v*.09,9+v*.18,.065,.11,2698553);o(p*2.04,1.09,1.63,.48,.14,.62,Ke,0,0,.23),a(p*2.04,1.17,1.63,.31,.02,.32,9688045,0,0,.23),o(p*2.04,.5,2.1,.54,.95,.08,Ke),n(t,"\u2191",p*2.04,.58,2.149,.35,.36,"#091822","#75ffde");for(let v=0;v<10;v++){let b=-3.8-v*1.16;o(p*4.43,2.44,b,.046,4.88,1.13,1712693),a(p*4.388,4.43,b,.023,.047,1.1,9296383)}}for(let p=0;p<80;p++)o(5.68+p*.124,.57,.865,.062,1.12,.085,10787207);o(10.6,1.175,.02,10.25,.084,1.95,4605527),a(10.6,1.12,1,10,.034,.018,16772552),o(0,5,-2.98,9,1.63,.51,Ke),d("SHIBUYA SKY     \u2191     SKY GATE",0,4.84,-2.69,7.5),d("TICKETS   /   \u30C1\u30B1\u30C3\u30C8\u30AB\u30A6\u30F3\u30BF\u30FC",10.6,3.33,-2.74,7.33),f(10.6,.02,10,1.64,g,1.18),a(10.6,1.19,.86,10,.06,.04,Sn);for(let p=0;p<4;p++){let v=7+p*2.38;o(v,1.51,0,.97,.54,.11,Ke),a(v,1.5,.062,.91,.44,.019,4424877),o(v,1.28,0,.12,.22,.18,zs);for(let b=0;b<4;b++)a(v-.13,1.59-b*.055,.079,.48-b*.05,.022,.01,Sn);o(v+.72,1.29,.65,.38,.19,.34,Ke,0,0,.29),n(t,"0"+(p+1),v,2.46,-2.73,1,.48);for(let b=0;b<4;b++)c(v,.54,3+b*1.68,.055,1.08,.055,zs),c(v,.035,3+b*1.68,.43,.07,.43,zs),b<3&&o(v,.9,3.84+b*1.68,.03,.12,1.67,2372437);s(v,5.52,.17,5.23,1.1)}let S=document.getElementById("sq-photo-14");if(S){let p=new kn().load("data:image/webp;base64,"+S.textContent);p.colorSpace=fe,ii(t,11.7,4.55,-10.86,2.35,-2.73,new Jt({map:p})),d("Photo: Wikipedia user -Wpcpey  /  2019",-11,.44,-2.7,6.5)}for(let p=-15;p<=15;p+=3)for(let v=0;v<=15;v+=3)a(p,5.77,v,.19,.04,.19,16777211);o(0,5.53,-9.32,9,.56,12.4,Ke),ii(t,7.85,11.85,0,5.16,-9.3,Rh("hall",h),0,Hn/2);for(let p of[-3,0,3])o(p,1.98,-15.28,2.71,3.96,.16,2369593),a(p,2,-15.18,.028,4,.02,Sn),a(p,4,-15.18,2.7,.035,.03,Sn);d("TRANSITION POD    \u2191    45F",0,4.48,-15.18,5);for(let p of[-1,1])a(p*3.73,.015,-9,.038,.02,12,Sn)}if(i===45){let S=function(p,v,b,w,E){let y=Math.hypot(p-b,v-w),M=Math.atan2(w-v,b-p);o((p+b)/2,(v+w)/2,E,y,.087,.079,3420730,0,M);for(let C of[-1,1])a((p+b)/2,(v+w)/2,E+C*.044,y,.03,.016,16774631,0,M)};for(let p of[-1,1]){f(p*10.65,0,14.1,31.5,1053210);for(let v=0;v<18;v++)o(p*3.57,2.9,14.8-v*1.72,.03,5.74,1.706,v%2?1448483:1251110);for(let[v,b,w,E]of[[2.36,.19,1.07,4014931],[2.95,.18,.085,Ke],[2.86,.196,.035,Sn]])(E===Sn?a:o)(p*1.94,v,-10.16,b,w,9.68,E,0,0,.376);for(let v=0;v<23;v++)a(p*1.69,.159+v*.15,-6-v*.38,.035,.013,.355,16766883)}for(let p=0;p<9;p++){let v=13-p*3.17,b=.83*Math.sin(p*1.32),w=.37*Math.cos(p*1.32),E=-3.53+Math.max(b,0),y=3.53+Math.min(b,0);S(-3.5,.02,E,5.22+w,v),S(E,5.22+w,y,5.22-w,v),S(y,5.22-w,3.5,.02,v),p<6&&a(0,.014,v,7,.012,.022,Sn)}for(let p=0;p<23;p++)o(0,.073+p*.074,-6-p*.38,3.7,.145+p*.15,.39,4540759),a(0,.147+p*.15,-5.82-p*.38,3.7,.019,.032,8895966);for(let p=0;p<23;p++)for(let v=0;v<36;v++)o(v*.089-1.56,.149+p*.149,-6-p*.38,.023,.012,.366,2896192);for(let p of[-1,1])a(p*2.7,3.75,-15.13,.054,3.9,.04,Sn);a(0,4.55,-15.21,6.51,2.24,.08,11198463),d("46F   \u2191   SKY GALLERY",0,4.52,-15.14,4)}if(i===46){x(r[0],36,0,-15.9);for(let E of[-1,1]){x(r[E<0?1:2],32,E*17.86,0,-E*Hn/2);for(let y=-7;y<=7;y++)o(E*17.69,2.89,y*2,.15,5.78,.115,1054246);o(E*17.7,.17,0,.3,.34,32,Ke)}for(let E=-9;E<=9;E++)o(E*2,2.89,-15.75,.105,5.78,.15,Ke);o(0,.18,-15.75,36,.36,.22,Ke),f(-4.4,0,11.8,12,1185318),f(8.76,-.9,4.6,10.2,1185318);for(let E=-8;E<=8;E++){o(E*2.04,5.53,0,.074,.16,31.5,2500663);for(let y=-3;y<=3;y++)c(E*2.04,5.31,y*4.22,.17,.29,.17,3158588)}for(let E of[-1,1]){for(let y=0;y<4;y++){let M=-10.2+6.7*y;o(E*16.76,.25,M,.93,.49,3.83,1908266),o(E*16.76,.53,M,1.08,.08,3.99,9400928),a(E*16.28,.13,M,.024,.027,3.71,16565924),s(E*16.76,M,1.08,4,.57)}for(let y=0;y<12;y++)o(E*17.36,5.35,y*2.57-14,.6,.57,2.55,2500151),a(E*17.32,5.05,y*2.57-14,.058,.018,2.51,11521017);for(let y=0;y<30;y++){let M=E<0?1.54:6.43;o(M,2.68,4.12-y*.34,.06,5.36,.057,4805217)}a(E<0?1.59:6.22,.18,-.91,.053,.036,10.26,9360366)}for(let E of[-6.05,6.05])o(-4.4,.56,E,11.78,1.12,.12,2303026),a(-4.4,.16,E*1.012,11.68,.024,.016,7983103);let S=document.createElement("canvas");S.width=1536,S.height=288;let p=S.getContext("2d"),v=new Ye(S);v.colorSpace=fe;let b=-1;t.onBeforeRender=()=>{let E=Math.floor(h.value*14);if(E===b)return;b=E,p.fillStyle="#121521",p.fillRect(0,0,1536,288),p.font="200 232px system-ui",p.textBaseline="middle";let y=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Tokyo",hour12:!1}),M=p.measureText(y+"   ").width;for(let C=-(E*4%M);C<1536;C+=M)p.fillStyle="#fed8aa",p.fillText(y,C,136),p.strokeStyle="#75ddfd",p.strokeText(y,C+9,144);v.needsUpdate=!0},ii(t,11.6,2.22,-4.42,2.37,6.03,new Jt({map:v})),ii(t,11.6,3.6,-4.42,2.4,-6.03,Rh("data",h),Hn),d("TIME RIVER",-4,4.07,6.06,4.15),d("DATA SCAPE",-4,4.63,-6.05,4.15),d("SKY STAGE  \u2191  \u5C4B\u4E0A",4,4.5,4.3,4.89);for(let E=0;E<22;E++)for(let y=0;y<16;y++){let M=E*1.54-16,C=y*1.86-14.4,A=4.44+.57*Math.cos(y*.53+E*.78);c(M,(A+5.8)/2,C,.018,5.8-A,.018,Ke),a(M,A,C,.104,.12,.104,[9560063,9662975,16757225,6261247][(E+y)%4])}for(let E of[-7,7]){s(E,-14,3.35,.24,4),o(E,2.4,-14,.08,4.8,.08,Ke);for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++){let C=E+1.12*y,A=2.4+.74*M+.155*Math.sin(y*3.9+M*.6);M===0&&o(C,2.4,-14.06,.034,2.42,.039,zs),o(C,A,-14,1.12,.71,.09,Ke);let R=new Jt({map:r[0]});R.color.setHSL(.55+.06*M,.32,.75+.1*y);let L=ii(t,1.03,.62,C,A,-13.94,R).geometry.attributes.uv;for(let N=0;N<L.count;N++)L.setXY(N,(L.getX(N)+1+y)/3,(L.getY(N)+1+M)/3)}d("PARALLEL WINDOWS",E,3.98,-13.95,4.6)}for(let E=0;E<7;E++)for(let y=0;y<6;y++)o(6.39,.56+y*.56,-4.6+E*1.23,.17,.54,1.19,4805217),a(6.27,.58+y*.56,-4.19+E*1.23,.05,.065,.055,10019311);d("LOCKERS",8.75,3.49,4.27,3),n(t,"SHIBUYA SKY   /   SOUVENIR SHOP",-10.33,3.63,-.25,8,.65,"#141c28","#ffffff",-Hn/2),s(-10.68,0,.9,10.8,3);for(let E=-2;E<=2;E++){o(-10.56,1.6,E*2.12,.46,3.15,2,9791556);for(let y=0;y<4;y++){let M=.33+.69*y;o(-10.82,M,E*2.12,.61,.08,2,14460012),a(-11.13,M,E*2.12,.03,.038,2,16768430);for(let C=-2;C<=2;C++)o(-10.92,M+.26,E*2.12+C*.35,.28,.41,.29,[3163245,14799551,10007778][(E+y+C+6)%3])}}f(10.9,11.86,8,1.35,8803889,1.18),a(10.9,1.19,11.18,8.1,.05,.1,16763e3),n(t,"Paradise Lounge",10.8,3.14,15.64,6,.8,"#2e1f27","#ffd295",Hn);for(let E=8;E<=14;E+=1.5)c(E,.51,10.21,.12,1,.12,zs),c(E,1,10.21,.62,.13,.62,9987906),s(E,10.21,.6,.6,1);let w=document.getElementById("sq-photo-46");if(w){let E=new kn().load("data:image/webp;base64,"+w.textContent);E.colorSpace=fe,ii(t,10.8,4.24,-7,2.52,15.65,new Jt({map:E}),Hn)}}u();let T=new de;return T.visible=!1,i===14&&(ii(T,18,8,0,0,-2.44,Rh("pod",h)),T.position.y=20,t.add(T)),{time:h,pod:T}}var Ih=[[-11.507,-13.972],[-6.813,-18.765],[-3.37,-18.755],[-1.343,-16.695],[5.086,-16.618],[12.64,-24.194],[16.399,-20.735],[13.041,-17.541],[13.305,12.005],[12.399,12.761],[-9.025,12.728],[-14.883,6.961],[-14.92,3.294],[-11.471,-.194]],Ph=Ih.map(([i,t],e)=>{let[n,s]=Ih[(e+1)%Ih.length],r=Math.hypot(n-i,s-t);return{x:i,z:t,length:r,u:(n-i)/r,v:(s-t)/r}}),Dh=Math.atan2(.383,.924),Or=Math.cos(Dh),zr=Math.sin(Dh);function bp(i,t,e){if(i.mode!=="walk"||i.y<228||i.y>231)return;let n=(t-160.1)*Or-(e-128.3)*zr,s=(t-160.1)*zr+(e-128.3)*Or,r=(i.x-160.1)*Or-(i.z-128.3)*zr,o=(i.x-160.1)*zr+(i.z-128.3)*Or;for(let a of Ph){let{x:c,z:l,u,v:h,length:f}=a;if((s-l)*u-(n-c)*h<0)continue;let d=$t.clamp((r-c)*u+(o-l)*h,0,f),x=r-c-d*u,_=o-l-d*h,m=Math.hypot(x,_);if(m>=.48)continue;let g=m>0&&_*u>=x*h?x/m:-h,T=m>0&&_*u>=x*h?_/m:u;r=c+d*u+.48*g,o=l+d*h+.48*T}i.x=160.1+Or*r+zr*o,i.z=128.3-zr*r+Or*o}function Sp(i,t,e,n){let s=new de,r=[];s.position.set(160.1,280.987,128.3),s.rotation.y=Dh,s.updateMatrixWorld(),i.add(s);let{box:o,light:a,finish:c}=e(s),l=10516822,u=16769722,h=new Jt({color:10213631,transparent:!0,opacity:.115,side:xe,depthWrite:!1});for(let[T,{x:S,z:p,length:v,u:b,v:w}]of Ph.entries()){let E=-Math.atan2(w,b),y=T===0?1.22:2.12,M=Math.ceil(v/1.74),C=S+v*b/2,A=p+v*w/2;ii(s,v,y,C,y/2,A,h,E),o(C,.074,A,v,.148,.105,5265253,E),o(C,y,A,v,.024,.036,11781323,E),a(C-w*.08,.09,A+b*.08,v,.019,.026,u,E);for(let R=0;R<M;R++){let P=R*v/M;o(S+P*b,y/2,p+P*w,.019,y,.043,8824752,E),o(S+P*b,.11,p+P*w,.09,.22,.15,zs,E)}}for(let T=0;T<3;T++){let S=10.89+T*.159;for(let p of[-1,1])if(o(p*S,.017,0,.15,.032,2*S,l),o(0,.017,p*S,2*S,.032,.15,l),T===2)for(let v=-5;v<=5;v++)a(p*S,.035,v*2,.045,.009,.48,u),a(v*2,.035,p*S,.48,.009,.045,u)}let f=Ph[0];for(let T=0;T<8;T++){let S=.22+T*.392,p=f.x+f.u*3.33-f.v*S,v=f.z+f.v*3.33+f.u*S,b=-Math.atan2(f.v,f.u),w=5.92-T*.28,E=.32-.039*T;o(p,E/2,v,w,E,.394,14606050,b),a(p-.194*f.v,E-.013,v+.194*f.u,w,.023,.025,Sn,b),r.push(new ae(w,E,.394).rotateY(b).translate(p,E/2,v).applyMatrix4(s.matrixWorld))}for(let T=0;T<4;T++){let S=-.2+T*2.31;for(let p=0;p<=18;p++){let v=-11.3-p*.158,b=.045+.0028*p*p;o(S,b,v,2.27,.026,.042,15327184),p===18&&o(S,b,v,2.33,.12,.16,l)}for(let p=0;p<6;p++){let v=.045+.0028*((p+.5)*3)**2,b=-11.537-p*.474,w=Math.atan(.1063*(p+.5));for(let E=-10;E<=10;E++)o(S+E*.101,v,b,.031,.025,.48/Math.cos(w),16775407,0,0,w);for(let E of[-1,1])o(S+E*1.11,v-.018,b,.087,.12,.48/Math.cos(w),l,0,0,w);r.push(new ae(2.3,.065,.48/Math.cos(w)).rotateX(w).translate(S,v-.03,b).applyMatrix4(s.matrixWorld))}}let d=document.createElement("canvas");d.width=d.height=512;let x=d.getContext("2d");x.fillStyle="#edece9",x.fillRect(0,0,512,512),x.translate(256,256),x.fillStyle=x.strokeStyle="#234469",x.lineWidth=12,x.beginPath(),x.arc(0,0,188,0,2*Hn),x.stroke(),x.rotate(.393);for(let T of["N","E","S","W"])x.font="bold 46px sans-serif",x.textAlign="center",x.fillText(T,0,-204),x.beginPath(),x.moveTo(0,-175),x.lineTo(36,0),x.lineTo(-36,0),x.fill(),x.rotate(Hn/2);let _=new Ye(d);_.colorSpace=fe;for(let T=0;T<3;T++){let S=4.3-T*.32,p=.097*(T+1);o(-12.36,p/2,5.16,S,p,S,l),r.push(new ae(S,p,S).translate(-12.36,p/2,5.16).applyMatrix4(s.matrixWorld))}ii(s,3.55,3.55,-12.36,.296,5.16,new Jt({map:_}),0,-Hn/2);let m=new de;m.position.set(11.25,0,-19.12),m.rotation.y=-Hn/4,s.add(m);let g=e(m);for(let T=0;T<19;T++)g.box(0,.016,-2.94+T*.32,4.2,.03,.31,4737369),g.light(0,.035,-2.8+T*.32,4.2,.01,.017,Sn);for(let T of[-2.1,0,2.1])ii(m,6.05,1.03,T,.55,0,h,Hn/2),g.box(T,1.08,0,.099,.096,6.05,Ke),g.light(T,.99,0,.068,.039,6.05,Sn);g.finish();for(let T=0;T<2;T++)for(let S=0;S<7;S++){let p=T?12.38:-8+S*3,v=T?-10+S*3:11.98,b=new Ot(new Ze(.44,.035,1,10,1,!0),new ne({transparent:!0,depthWrite:!1,blending:Is,uniforms:{t:n,phase:{value:S*.24}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;uniform float t,phase;void main(){gl_FragColor=vec4(.43,.63,1.,(.12+.08*sin(t*.8+phase))*(1.-h));}"})),w=new U(T?-13:S*1.6-8,32,T?S*1.6-8:-13),E=new U(p,.16,v);b.position.lerpVectors(E,w,.5),b.scale.y=E.distanceTo(w),b.quaternion.setFromUnitVectors(new U(0,1,0),w.sub(E).normalize()),s.add(b),o(p,.01,v,.54,.27,.54,Ke),a(p,.16,v,.34,.04,.34,Sn)}c(),t.push(en(r))}var Z_={"-2":["TACO RICO|UP Noodle|YAKITORI STAND IPPON","JUICE STAND BUBBLES","PARIYA|PAPABUBBLE|GARGANTUA","bread -12 -7;fruit -5 -7;cake 2 -7;pot 10 -5;bread -5 0;fruit 3 0;cafe -12 6;cake 11 4"],"-1":["GOURMET MARKET","KINOKUNIYA","GOURMET MARKET","fruit -12 -4;fruit -12 2;bread -6 -7;bread -6 -2;bread -6 3;fruit 1 -7;fruit 1 -2;pot 8 -7;pot 8 -2;fruit 13 4"],1:["RAN'S DONUTS|EN VEDETTE|DEMEL","\u30A8\u30AD\u30E5\u30FC\u30C8 \u30A8\u30C7\u30A3\u30B7\u30E7\u30F3","FRAN\xC7AIS|\xC9CHIR\xC9","cake -13 4;cake -9 -4;bread -3 -4;cake 3 -4;cake 9 -4;cafe 13 5;bread -6 3;cake 6 3"],2:["NIKE|CONVERSE TOKYO","Calvin Klein","EYEVAN|A\u0113sop","shoes -12 -5;shoes -12 5;cloth -4 -6;bag 4 -6;dress -4 1;scent 5 1;scent 13 -2"],3:["sacai|GIVENCHY","BALENCIAGA     /     SAINT LAURENT","Maison Francis Kurkdjian","dress -13 -4;bag -12 6;bag -6 -4;dress 2 -4;cloth 9 -4;shoes -3 3;shoes 4 3;scent 13 4"],4:["TATRAS|BRITISH MADE|New Balance","THE TOKYO","SMITH TEAMAKER","cloth -12 -7;shoes -12 4;bag -5 -4;bag 1 -4;dress 7 -4;cafe 13 -7;cafe 13 0;scent -4 3;lamp 7 5"],5:["LONGCHAMP|kate spade|COACH","\uFF0BQ GOODS","ABC-MART SPORTS|MAKE ART YOUR ZOO","bag -12 -6;bag -12 0;bag -12 6;shoes -5 -6;shoes 1 -6;shoes 6 -6;bag -5 0;shoes 1 0;shoes 7 0;shoes 13 -4;bag 13 5"],6:["SUQQU|POLA|SK-II","\uFF0BQ BEAUTY","FANCL|ReFa|LANC\xD4ME","scent -13 -7;scent -7 -7;scent -1 -7;scent 5 -7;scent 12 -7;scent -13 -1;scent -7 -1;scent -1 -1;scent 5 -1;scent 12 -1;scent -13 5;scent -7 5;scent 6 5;scent 12 5"],7:["\xC9DIFICE et I\xC9NA|PUBLIC TOKYO|PUMA","TOMORROWLAND","ete bijoux","cloth -12 -6;dress -12 2;shoes -12 8;cloth -3 -4;dress 3 -4;bag 12 3;scent 12 9"],8:["JOURNAL STANDARD|KEY TREY","KURA CHIKA by PORTER","UNITED ARROWS","dress -12 -7;cloth -12 0;bag -12 7;bag -4 -6;cloth 3 -6;dress 12 -5;cloth 12 4"],9:["garage SHIBUYA","A&F COUNTRY","TULLY\u2019S COFFEE","plant -13 -7;plant -8 -5;plant -13 0;plant -8 2;plant -12 7;tent 0 -6;shoes 6 -6;cafe 12 1;cafe 12 7;cafe 5 5"],10:["HANDS","\u30CF\u30F3\u30BA    /    HANDS","ocha room ashita ITOEN","pot -13 -6;books -7 -6;lamp -13 0;books -7 0;pot -13 6;lamp -7 6;pot 0 -4;books 6 -4;cafe 13 -6;cafe 13 1;bag 8 6"],11:["\u4E2D\u5DDD\u653F\u4E03\u5546\u5E97","TSUTAYA BOOKSTORE    /    SHARE LOUNGE","\u571F\u5C4B\u9784\u88FD\u9020\u6240|Hori\u2019s Watch","pot -13 2;lamp -13 8;books -12 -8;books -6 -8;books 0 -8;books 6 -8;cafe 12 -8;books -4 -2;books 3 -2;bag 12 -1;sofa 6 6"],12:["TEPPANYAKI 10|\u3068\u308A\u3084\u5E78 NEO|\u3057\u3083\u3076\u3057\u3083\u3076\u3064\u304B\u3060","FOODIES SCRAMBLE     12","\u4E32\u306E\u574A|\u534A\u7B11","sushi -12 -8;cafe -12 -1;cafe -12 6;sushi -4 -4;sushi 3 -4;cafe 13 -5;pot 13 1;cafe 8 6"],13:["La Coquina|PASTA HOUSE|\u3059\u3057\u677E\u6804","FOODIES SCRAMBLE     13","\u3064\u308B\u3068\u3093\u305F\u3093|\u5929\u3077\u3089 \u5929\u5BC5","cafe -12 -7;cafe -12 0;sushi -12 7;plant -7 5;cafe -3 -4;cafe 4 -4;pot 12 -8;cafe 12 1;plant 8 6"],14:["Flying Tiger Copenhagen","SHIBUYA SKY    /    TICKETS","\u304A\u307F\u3084\u3052","pot -13 -6;lamp -13 1;bag -13 7;books -7 -7;gate 5 -7;gate 12 -7;city -5 5;bag 6 5"]};function Tp(i,t,e,n,s,r){let o=i.n,a=Z_[o];if(!a)return!1;let{box:c,round:l,light:u,ball:h}=e,f=2367780,d=11636829,x=16769702,_=16775921,m=9012612,g=8605493,T=[1,2,6,14].includes(o)?14999250:[4,9,11,13].includes(o)?g:f,S=o<2||o===12||o===13;c(0,5.64,0,36,.16,32,o===13?9460275:o===12?3485487:o===6?14801102:o===10?7819831:15394269);for(let y of[-1,1]){let M=a[y<0?0:2].split("|"),C=27/M.length;M.forEach((A,R)=>{let P=-14+C*(R+.5),L=-y*Math.PI/2;c(y*17.35,2.37,P,.43,4.74,C-.06,T);for(let H=0;H<Math.floor(C*2);H++)c(y*17.08,1.77,P-C/2+H*.5,.11,3.54,.07,d);if(n(t,A,y*17,3.95,P,Math.min(C-.6,7.8),.92,"#262326","#fff5da",L),u(y*17,3.34,P,.16,.06,C-.2,x),o===12||o===13){let H=o===12?3416874:8399653;for(let k=-2;k<=2;k++)c(y*16.86,2.67,P+k*.82,.12,1.22,.79,H);for(let k of[-1,1]){let O=P+k*2.38;l(y*16.77,2.46,O,.51,.94,.51,x);for(let W of[-.5,.5])l(y*16.77,2.46+W,O,.46,.12,.46,f)}return}let N=Math.floor(C/2);for(let H=0;H<N;H++){let k=P-C*.5+1.25+H*1.95;for(let O=0;O<3;O++){c(y*16.77,.59+O*.85,k,.61,.06,1.85,d);for(let W=-2;W<=2;W++)c(y*16.72,.84+O*.85,k+W*.34,.29,.37+.16*Math.sin(W+H+O),.27,[i.tint,_,f,d][(W+2+H+O)%4])}}}),s(y*17.25,0,1.56,29,5)}let v=document.getElementById("sq-photo-"+o),b=v?13:10;if(c(0,2.6,-14.88,35.9,5.2,.56,T),s(0,-15,36,1.1,5),v){let y=new kn().load("data:image/webp;base64,"+v.textContent);y.colorSpace=fe;let M=new Ot(new ce(b,4.35),new Jt({map:y}));M.position.set(0,2.22,-14.54),t.add(M),n(t,"Photo: Wikipedia user -Wpcpey  /  2019",4.1,.28,-14.42,4.6,.39)}n(t,a[1],0,4.93,-14.4,b,1,"#211f23","#fff6dc");for(let y of[-1,1]){c(y*b*.5,2.53,-14.16,.28,5.06,.72,d);for(let M=0;M<22;M++)c(y*(7+M*.48),2.21,-14.43,.13,4.42,.24,d);n(t,o===1?"SWEETS":o===11?"BOOKS":o===14?"SKY GATE":i.label,y*11.8,2.6,-14.23,5,1.3)}for(let y of a[3].split(";")){let[M,C,A]=y.split(" "),R=+C,P=+A;if(o===6){let L=R<0?_:f;s(R,P,3.73,2.25,1.45),c(R,.52,P,3.7,1.04,2.2,L),u(R,.12,P,3.73,.055,2.24,x),c(R,1.09,P,3.84,.12,2.29,d);for(let N=-6;N<=6;N++){let H=R+N*.25;l(H,1.34,P+.77,.126,.38,.13,[16047326,_,9781843,f][(N+6)%4]),l(H,1.57,P+.77,.081,.09,.081,d)}for(let N of[-1,1])c(R+N*1.77,1.96,P-.66,.055,1.95,.07,d),l(R+N*.94,1.65,P-.26,.73,.055,.73,d),h(R+N*.94,1.98,P-.26,.76,.76,.068,14671599)}else r(M,R,P);if(S&&["cake","fruit","bread","sushi"].includes(M)){for(let N of[-1,1]){for(let H of[-1,1])c(R+N*1.73,1.59,P+H*1.27,.035,.86,.035,d);u(R,1.98,P+N*1.27,3.53,.042,.054,_)}let L=new Ot(new ae(3.48,.83,2.54),new Jt({color:12446207,transparent:!0,opacity:.095,depthWrite:!1}));L.position.set(R,1.6,P),t.add(L)}if(o===6){let L=["BAUM","KANEBO","CLARINS","EST\xC9E LAUDER","ReFa","POLA","RMK","OSAJI","NARS","LANC\xD4ME","SK-II","SHISEIDO","Dior","YSL"][a[3].split(";").indexOf(y)];n(t,L,R,2.82,P-.66,3.47,.53),u(R,3.1,P-.66,3.6,.06,.36,_)}}let w=o===13||o===7?10:-10,E=12.25;if(![-1,1,2,5,6,9,10,11,14].includes(o)){let y=w,M=E;s(y,M,6.4,2.75,3.95);for(let C=0;C<18;C++){let A=.18+C*.187;c(y+C*.34-2.9,A/2,M,.35,A,2.6,m),c(y+C*.34-3.06,A,M,.038,.027,2.6,d)}for(let C of[-1.33,0,1.33])c(y,2.26,M+C,7.02,1,.09,11183522,0,.502),c(y,2.83,M+C,7.05,.1,.14,f,0,.502)}if(o===7||o===8){for(let y of[-1,1]){c(0,.68,5+y*1.83,9,.065,.09,m),c(4.5*y,.68,5,.09,.065,3.72,m);for(let M=-4;M<=4;M+=2)l(M,.35,5+y*1.83,.055,.7,.055,m)}if(s(0,5,9,3.68,1),c(0,.025,5,9,.04,3.6,2499632),o===7)for(let y=0;y<53;y++)h(4.1*Math.sin(y*2.4)-2.8,4.38+.39*Math.cos(y*4),3+1.07*Math.sin(y*3.8),1.46,1.34,1.4,y%3?11780060:14475775)}if(o===8||o===7)for(let y of[-1,1])for(let M=0;M<4;M++)c(4.38*y,.34,3.6+M*.91,.035,.64,.88,m),c(y*(M+.5)*1.08,.34,3.2,1.06,.64,.04,m);if(o===14)for(let y=0;y<3;y++)for(let M=0;M<5;M++)l(3+2.6*y,.53,-4.6+M*1.6,.085,1.06,.085,m),l(3+2.6*y,.06,-4.6+M*1.6,.49,.08,.49,m),M<4&&c(3+2.6*y,.94,-3.8+M*1.6,.04,.13,1.6,3552069);if(o===11)for(let y=-12;y<=12;y+=4){c(y,2,-14.15,3.93,4,.5,g);for(let M=0;M<6;M++){c(y,.36+M*.58,-13.85,3.9,.055,.39,d);for(let C=0;C<28;C++)c(y-1.83+C*.135,.62+M*.58,-13.8,.12,.44+.09*Math.sin(37*C+M),.3,[_,5595763,10048840,g,f][(M+C)%5])}}for(let y=-3;y<=3;y++)for(let M=-3;M<=3;M++)u(y*4.9,5.53,M*4.6,.21,.06,.21,_);if(o===12||o===13||o===-2)for(let y of[-7,0,7]){let M=o===12?2.25:1.18;for(let C=0;C<28;C++){let A=C*Math.PI/14;c(y+M*Math.cos(A),4.77,1+M*Math.sin(A),.12,.13,M*.25,f,-A),C%4===0&&(l(y+M*Math.cos(A),5,1+M*Math.sin(A),.026,1.16,.026,d),h(y+M*Math.cos(A),4.45,1+M*Math.sin(A),.22,.37,.22,x))}}else if(o===3||o===6||o===1)for(let y of[-10,0,10]){c(y,5.28,-2,8,.39,14,_);for(let M of[-1,1])u(y+3.85*M,5,-2,.18,.18,14,_);if(o===1)for(let M=-5;M<=5;M++)c(y,4.88,M-2,8,.1,.1,_,.16*(M%2))}else if(o===4||o===11||o===9)for(let y=-34;y<=34;y++)c(y*.5,5.33,0,.32,.32,31,g);return!0}var K_=`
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
\u5915\u7A7A\u306E\u30D1\u30CE\u30E9\u30DE\u56DE\u5ECA|orbit|prism|sofa|\u5EAD|ce7c59`,Il=K_.trim().split(`
`).map((i,t)=>{let[e,n,s,r,o,a]=i.split("|"),c=t<7?t-7:t-6;return{n:c,name:e,main:n,left:s,right:r,plan:o,tint:parseInt(a,16),label:(c<0?"B"+-c:c)+"F"}});var Xe=16771007,Be=2433591,Ni=11233605,di=14922856,kr=16775660,J_=(...i)=>new U(...i),$_={cake:"P\xC2TISSERIE",fruit:"FRESH MARKET",bread:"BAKERY",shoes:"SHOES",dress:"MAISON",cloth:"STUDIO",bag:"LEATHER",pot:"CERAMICS",desk:"WORKS",sushi:"\u9BA8  \xB7  SUSHI",cafe:"CAF\xC9",books:"BOOKS",plant:"BOTANICA",lamp:"LIGHTING",sofa:"LOUNGE",art:"GALLERY",screen:"CINEMA",scent:"PARFUM",city:"TOKYO",pool:"AQUA",prism:"PRISM",rock:"STONE",orbit:"COSMOS",vinyl:"SOUND"};function nn(i,t,e,n,s,r,o,a="#252132",c="#ffdda0",l=0){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=a,h.fillRect(0,0,u.width,u.height),h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.57+"px system-ui",h.fillStyle=c,h.fillText(t,384,u.height*.49,714);let f=new Ye(u);f.colorSpace=fe;let d=new Ot(new ce(r,o),new Jt({map:f}));d.position.set(e,n,s),d.rotation.y=l,i.add(d)}function Zo(i){let t=new Map;function e(s,r,o,a,c,l,u,h,f=0,d=0,x=0){t.has(s)||t.set(s,[]);let _=new Ut().makeRotationFromEuler(new mn(x,f,d)).scale(J_(c,l,u)).setPosition(r,o,a);t.get(s).push([_,new Pt(h)])}function n(){for(let[s,r]of t){let o=s==="round"?new Ze(.5,.5,1,24):s==="ball"?new ui(.5,12,8):new ae,a=s==="light"?new Jt:new Ge({roughness:.66}),c=new Qn(o,a,r.length);r.forEach(([l,u],h)=>{c.setMatrixAt(h,l),c.setColorAt(h,u)}),i.add(c)}}return{finish:n,box:e.bind(null,"box"),light:e.bind(null,"light"),round:e.bind(null,"round"),ball:e.bind(null,"ball")}}var wp=(i,t,e)=>Sp(i,t,Zo,e);function j_(i,t){let e=new de;e.position.set(142,t,93.7),e.rotation.y=Math.PI+.394,i.add(e);let{box:n,light:s,finish:r}=Zo(e);n(0,1.9,-.82,7,3.8,2,Be);for(let o=-3;o<=3;o++)n(o,1.55,.2,.92,3.1,.1,Math.abs(o)<2?5256761:11039048),s(o+.46,1.5,.29,.025,3,.04,Xe);n(0,3.5,-.32,7.6,.16,3.28,Be),s(0,3.43,1.32,7.5,.06,.03,Xe),nn(e,"SHIBUYA  SCRAMBLE  SQUARE",0,3.82,1.32,7.5,.73),nn(e,"1F   \u5165\u53E3   ENTER",0,1.72,.31,2.75,.54),r()}var Ko=i=>i.mode==="walk"&&(i.y<.15&&Math.hypot(i.x-142,i.z-93.7)<9||i.y>218&&Math.hypot(i.x-160.1,i.z-128.3)<32),Pl=Il.map(i=>[i.label+"\u3000"+i.name,0,0,0,i.n===1?"\u5165\u53E3":i.n===46?"\u5C55\u671B":""]);function Q_(i,t,e){let n=Il[i],s=n.tint,r=new Ts,o=[],{box:a,light:c,round:l,ball:u,finish:h}=Zo(r),f=n.n>=17&&n.n<45,d=n.n>=45,x=n.n>=45||["orbit","screen","vinyl","prism"].includes(n.main),_=x?3419461:15390654,m=[s,14643801,Xe,5868422,15971673,8546451],g=new Pi(16769477,1.65);g.position.set(-5,10,6),r.add(g,new Rs(16774636,11902120,1.84)),r.background=new Pt(Be);let T=(p,v,b,w,E)=>o.push({x:p,z:v,w:b/2,d:w/2,h:E});if([14,45,46].includes(n.n)){let p=Mp(n.n,r,{box:a,light:c,round:l,ball:u,finish:h},nn,T,e);return{room:r,blocks:o,f:n,index:i,...p}}a(0,-.09,0,36,.16,32,Be);for(let p=-9;p<9;p++)for(let v=-8;v<8;v++){let b=Math.abs(p+.5)<1.5;if(n.n>=-2&&n.n<=14){let y=[-2,2,3,6,7,14].includes(n.n)?15131613:13614505,M=[4,8,10,11,13].includes(n.n),A=n.n===-2&&(Math.abs(p+.5)===4.5||v===3)||n.n===6&&Math.abs(p+.5)===3.5?3946806:M&&!b?10051900:n.n===12?9666931:y,R=M?5:n.n===7||n.n===6?4:2;for(let P=0;P<R;P++)for(let L=0;L<(M?1:R);L++){let N=new Pt(A).multiplyScalar(.82+.18*Math.sin(p*33+v*4+P*5+L)**2);n.n===7&&(p*7+v+2*P+L)%5===0&&N.set(5656910),n.n===6&&(p*11+v*9+2*P+L)%13===0&&N.set(9537927),a(2*p+(P+.5)*2/R,-.05,2*v+(M?1:(L+.5)*2/R),2/R-.007,.1,M?1.992:2/R-.007,N)}continue}let w=new Pt(x?4801116:n.n<0?12562077:f?9535354:14600108);w.lerp(new Pt(s),b?.14:f?.35:.05).multiplyScalar(.87+.12*Math.sin(p*75+v*21)**2),a(2*p+1,-.05,2*v+1,1.99,.1,1.99,w)}for(let p of[-1,1]){a(p*18,3,0,.2,6,32,_),(n.n>14||n.n<-2)&&a(p*3,.008,0,.065,.012,32,di);for(let v=-12;v<=12;v+=6)a(p*17.7,3,v,.52,6,.62,Ni),c(p*17.4,3,v,.06,5.9,.12,Xe)}if(a(0,6.06,0,36,.14,32,Be),a(0,3,16,36,6,.22,_),f||d)for(let p=-15;p<=15;p+=3)a(0,5.89,p,36,.2,2.89,d?3420491:12168353),c(0,5.69,p,32,.04,.07,Xe);else for(let p=-35;p<=35;p++)a(p*.5,5.87,0,.25,.23,32,x?5457252:Ni);for(let p=-15;p<=15;p+=5)c(p,5.71,0,.13,.085,31.6,kr);if(n.n>0){let p=new Ot(new ce(36,7),new ne({uniforms:{city:{value:t}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D city;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}));p.position.set(0,2.7,-16),r.add(p)}else{a(0,3,-16,36,6,.2,s);for(let p=-34;p<=34;p++)c(p*.5,3,-15.85,.08,2+2*Math.sin(p*.4)+1,.12,Xe)}for(let p=-18;p<=18;p+=3)a(p,3,-15.78,.1,6,.14,Be);a(0,.29,-15.7,36,.58,.24,Be),c(0,.61,-15.7,36,.05,.24,Xe);for(let p of[-5,0,5]){a(p,1.96,15.7,3.9,3.92,.46,Be);for(let v of[-1,1])a(p+v*.78,1.62,15.44,1.54,3.24,.09,9666681);nn(r,p===0?n.label+"  \uFF5C  "+n.name:"\u2195   ELEVATOR",p,3.58,15.42,3.65,.58,"#241e2a","#ffde89",Math.PI)}function S(p,v,b){let w=["stage","train","gate","screen","tent","desk","cloth","dress"].includes(p),E=w?4.6:3.6;T(v,b,E,2.85,3.6),a(v,.046,b,E+.48,.09,3.22,x?2696247:8413260),c(v,.113,b,E+.16,.05,2.99,Xe),a(v,.19,b,E+.18,.14,3,_);let y=(A,R,P,L,N,H,k,O=0,W=0)=>a(v+A,R,b+P,L,N,H,k,O,W),M=(A,R,P,L,N,H,k)=>l(v+A,R,b+P,L,N,H,k),C=(A,R,P,L,N,H,k)=>u(v+A,R,b+P,L,N,H,k);if(p==="plant"||p==="rock"||p==="pool"){M(0,.48,0,2.8,.46,2.8,p==="pool"?5027784:5524553);for(let A=0;A<8;A++){let R=Math.cos(A*2.4),P=Math.sin(A*2.4);if(p==="plant"){M(R*.4,1.35,P*.4,.09,1.65,.09,Ni);for(let L=0;L<4;L++)C(R*(.45+L*.18),2.87-L*.39,P*(.45+L*.18),1,.74,1,L%2?4290647:7972957)}else p==="pool"?M(R,1,P,.1,1.2+.6*R,.1,11069679):C(R*.78,1,P*.68,.97,1.4+R,1,A%2?6641766:8877687)}}else if(p==="cloth"||p==="dress"){for(let A of[-1.86,1.86])M(A,1.49,0,.06,2.48,.06,di);y(0,2.72,0,3.8,.06,.07,di);for(let A=0;A<7;A++){let R=(A-3)*.53,P=m[A%6];M(R,2.58,0,.045,.3,.045,Be),y(R,1.96,0,.34,1,.65,P),y(R,2.23,0,.43,.33,1.02,P),p==="dress"&&M(R,1.23,0,.48,.78,.88,P)}}else if(p==="books"||p==="bag"||p==="shoes"||p==="pot"||p==="scent"){y(0,1.52,0,3.3,2.5,.19,Ni);for(let A=0;A<4;A++){let R=.39+A*.6;y(0,R,0,3.45,.08,1.42,Ni);for(let P=0;P<6;P++)for(let L of[-1,1]){let N=(P-2.5)*.54,H=m[(P+A)%6],k=L*.39;if(p==="books")for(let O=-1;O<=1;O++)y(N+O*.16,R+.26,k,.14,.38+.08*Math.sin(P+O),.42,m[(O+P+1)%6]);p==="bag"&&(y(N,R+.21,k,.45,.35,.29,H),M(N,R+.39,k,.2,.14,.14,di)),p==="shoes"&&(C(N,R+.15,k,.46,.18,.24,H),y(N-.12,R+.23,k,.18,.2,.21,H)),p==="pot"&&(C(N,R+.27,k,.4,.39,.4,H),M(N,R+.48,k,.18,.12,.18,kr)),p==="scent"&&(y(N,R+.22,k,.23,.33,.21,H),M(N,R+.43,k,.12,.1,.12,di))}}}else if(["fruit","cake","bread","sushi"].includes(p)){y(0,.68,0,3.3,.86,2.4,s),y(0,1.14,0,3.56,.12,2.6,Xe);for(let A=-2;A<=2;A++)for(let R=-1;R<=1;R++){let P=A*.65,L=R*.78;if(M(P,1.23,L,.61,.05,.61,kr),p==="cake"&&(M(P,1.43,L,.51,.36,.51,R?16771012:8535856),C(P,1.69,L,.16,.19,.16,13052225)),p==="bread"&&C(P,1.39,L,.44,.29,.64,12941617),p==="sushi"&&(y(P,1.32,L,.37,.14,.19,kr),y(P,1.44,L,.43,.09,.24,A%2?16748363:13451831)),p==="fruit")for(let N=-1;N<=1;N++)C(P+N*.16,1.42,L+.12*N,.29,.29,.29,[15620167,16104505,8895825][R+1])}}else if(p==="cafe"||p==="desk"||p==="sofa"){for(let A of[-1,1]){let R=A*1.14;if(y(R,.64,0,.83,.64,2.28,s),y(R+A*.35,1.18,0,.22,1.07,2.31,s),p==="sofa")for(let P of[-.72,.72])y(R,1.19,P,.32,.47,.53,Xe)}if(M(0,.77,0,.16,1,.16,Be),y(0,1.26,0,1.26,.11,2.36,Ni),p==="desk")y(0,1.71,0,.1,.72,1.3,Be),y(0,1.71,0,.12,.59,1.19,7708113);else for(let A of[-.54,.54])M(0,1.46,A,.28,.3,.28,kr)}else if(p==="train"){y(0,1.21,0,4.32,1.4,1.6,11385029),y(0,1,0,4.34,.24,1.66,s);for(let A=-3;A<=3;A++)y(A*.57,1.49,0,.43,.5,1.64,Be);for(let A of[-1.5,1.5])C(A,.51,0,.59,.54,1.43,Be)}else if(p==="orbit"||p==="vinyl"){C(0,1.89,0,1.93,1.93,1.93,p==="vinyl"?Be:s);for(let A=0;A<36;A++){let R=A*Math.PI/18;C(1.62*Math.cos(R),1.9+.64*Math.cos(R),1.15*Math.sin(R),.15,.15,.15,di)}p==="vinyl"&&C(0,1.89,0,.71,.71,2.1,15231573)}else if(p==="tent"){for(let A of[-1,1])y(A*.89,1.43,0,.13,3,2.55,s,0,A*.66);y(0,.46,0,2,.37,2.2,Xe)}else if(p==="city"||p==="prism"||p==="game")for(let A=-3;A<=3;A++)for(let R=-2;R<=2;R++){let P=p==="game"?.18+(A+R+5)%2*.27:.45+Math.cos(A*13+R*7)**2*2;y(A*.46,.26+P/2,R*.49,.41,P,.42,p==="city"?Xe:m[(A+R+5)%6])}else if(p==="bot"){y(0,1.75,0,1.2,1.2,.93,s),y(0,2.77,0,1.66,.76,1.11,kr);for(let A of[-1,1])y(.38*A,.74,0,.42,.97,.54,Be),C(.36*A,2.83,.55,.23,.24,.18,Be),C(.94*A,1.79,0,.55,1.19,.47,di)}else if(p==="lamp")for(let A=-1;A<=1;A++)M(A,1.33,0,.07,2.19,.07,Be),M(A,2.23+A*.37,0,.94,.64,.94,Xe);else if(p==="gate")y(0,.92,0,4.38,1.29,1.38,Ni),y(0,1.63,0,4.54,.16,1.62,Xe),nn(r,"INFORMATION",v,1,b+.71,3.53,.62);else if(y(0,1.87,0,w?4.26:3.3,2.67,.24,Be),p==="screen"||p==="stage")nn(r,p==="stage"?"SQUARE   /   TALK":"ON AIR",v,1.9,b+.13,4,1.9,"#462956","#ffdcb8");else for(let A=0;A<10;A++)C(Math.cos(A*4.1),1.85+Math.sin(A*2.4)*.81,.12,.71,.74,.14,m[A%6])}if(!Tp(n,r,{box:a,round:l,light:c,ball:u},nn,T,S)){if(n.n===15||n.n===46){let p=document.getElementById("sq-photo-"+n.n);if(p){let v=new kn().load("data:image/webp;base64,"+p.textContent);v.colorSpace=fe;let b=new Ot(new ce(12,4.7),new Jt({map:v}));b.rotation.y=Math.PI/2,b.position.set(-17.2,2.55,0),r.add(b)}}if(f&&n.n!==17){let p=n.n%2?1:-1,v=n.n%5-2,b=p*(8.4+v*.58),w=8+n.n%4*1.45,E=v*1.28;T(b,E,4.3,w,2),a(b,.84,E,2.65,.16,w,Ni);for(let y=0;y<Math.floor(w/2);y++){let M=E-w/2+1+y*2;for(let C of[-1,1])a(b+C,.44,M,.13,.87,.13,Be),a(b+C*1.79,.56,M,.61,.21,.79,s),a(b+C*2.04,1,M,.15,.91,.79,s),a(b+C*.52,1.44,M,.085,.72,1.23,Be),a(b+C*.57,1.44,M,.028,.62,1.13,7706556)}for(let y of[-1,1])S(y===1?n.main:n.left,-p*(6+v*.6),y*5.3+v),S(y===1?n.right:"plant",-p*13,y*5.8-v),S(y===1?"sofa":n.main,p*12,y*10.9);a(-p*10,1.67,0,11,3.32,.25,s),T(-p*10,0,11,.25,3.32),nn(r,n.name,-p*10,2.2,.16,6,.84)}else{let p={\u53CC\u5CF6:[[-4,0],[4,0]],\u5217:[[-5,4],[5,4],[-5,-5],[5,-5]],\u8ECC\u9053:[[0,-3],[-6,3],[6,3]],\u5EAD:[[0,-3]],\u5E02\u5834:[[-4,4],[4,4],[-4,-4],[4,-4]]};for(let[v,b]of p[n.plan])S(n.main,v,b);for(let v of[-1,1]){let b=12*v,w=v<0?n.left:n.right;for(let E of[-7,6]){let y=E===6?w:f?"desk":d?v<0?"sofa":"plant":v<0?n.left:n.right;S(y,b,E);let M=$_[y];if(f||d){d||(a(b,1.39,E-1.8,7,2.78,.13,s),T(b,E-1.8,7,.13,2.78),nn(r,M||n.name,b,2,E-1.72,3,.57));continue}if(n.plan==="\u5E02\u5834"||n.n===12){for(let C=-8;C<=8;C++)a(b+.5*C,3.75,E+2.65,.499,.22,1.68,C%2?Xe:s);for(let C=-8;C<=8;C++)a(b+.5*C,3.54,E+3.46,.499,.4,.07,C%2?Xe:s)}a(b,4.51,E+2,9,.99,.42,s),nn(r,M||n.name,b,4.51,E+2.23,6,.83,"#"+s.toString(16).padStart(6,"0"),"#ffffff");for(let C of[-4.33,4.33])a(b+C,2.25,E+2,.31,4.54,.45,Ni),T(b+C,E+2,.35,.45,4.5);c(b,3.96,E+2,8.5,.07,.41,Xe)}if(S(d?"sofa":n.n>15?"plant":n.n<2?"cafe":w,v*8,-11.6),(n.n===11||f||n.n===9)&&S("books",v*13.4,-11.6),(n.n===13||n.n===12||n.n===1)&&S("plant",v*7,11),d)for(let E=0;E<12;E++){let y=3.6+.75*Math.cos(E*.64);l(v*(6+.38*E),y,1,.027,2,.027,di),u(v*(6+.38*E),y-1,1,.26,.26,.26,Xe)}}}}nn(r,n.label+"     /     "+n.name,0,4.39,-6.9,8.6,1.08);for(let p of[-3.9,3.9])a(p,5.3,-6.95,.03,1.1,.03,di);for(let p=-3;p<=3;p++){let v=4.08+.43*Math.sin(p*3.7+i);l(p*.88+6,v,2,.36,.25,.36,di),u(p*.88+6,v-.2,2,.32,.34,.32,Xe),l(p*.88+6,(6+v)/2,2,.024,6-v,.024,Be)}return h(),{room:r,blocks:o,f:n,index:i}}function Ap(i,t,e,n,s,r){let o,a,c=[];j_(t,r);function l(){o&&(t.add(n,s),o.room.traverse(x=>{x.isInstancedMesh&&x.dispose(),x.isReflector&&x.getRenderTarget().dispose(),x.geometry?.dispose(),x.material?.map&&x.material.map.dispose(),x.material?.dispose()}),c.forEach(x=>x.dispose()),c=[],a=null,o=null)}function u(x,_){l();let m=Il[x].n;if(m>0&&m!==14&&m!==45)for(let g of m===46?[0,-Math.PI/2,Math.PI/2]:[0]){let T=new bn(1536,384);c.push(T),a=c[0];let S=new ke(39,4,.2,3e3);if(S.position.set(126,r+m*4.72,87),S.lookAt(0,r+m*3.88,0),g){let v=g<0?-1:1;S.position.set(157+v*42,r+m*4.72,124-v*16),S.lookAt(157+v*180,r+m*3.23,124-v*70)}let p=e.position.clone();e.position.copy(S.position),i.setRenderTarget(T);try{i.render(t,S)}finally{i.setRenderTarget(null),e.position.copy(p)}}o=Q_(x,a?.texture,c.map(g=>g.texture)),o.room.add(n,s),Object.assign(_,{x:m===46?4:0,z:10.8,y:0,yaw:0,pitch:.16,heading:Math.PI/2,mode:"walk",vy:0,vx:0,vz:0,pace:0,bank:0,orbit:0})}function h(x,_,m,g,T,S){if(o.time&&(o.time.value+=_),o.pod?.visible){o.timer+=_;return}let p=Math.cos(x.yaw),v=Math.sin(x.yaw),b=_*T/Math.max(1,Math.hypot(m,g)),w=(M,C)=>Math.abs(M)<17&&Math.abs(C)<14.6&&!o.blocks.some(A=>Math.abs(M-A.x)<A.w+.64&&Math.abs(C-A.z)<A.d+.64),E=x.x+(p*m+v*g)*b,y=x.z+(v*m-p*g)*b;if(w(E,x.z)&&(x.x=E),w(x.x,y)&&(x.z=y),o.f.n===45&&x.z<-5.7){x.z=Math.max(-14.2,x.z-_*.68),x.x=$t.clamp(x.x,-1.62,1.62),x.y=Math.max(0,(-x.z-5.6)*.395),x.vy=0;return}S&&!x.y&&(x.vy=5.9),x.vy-=15*_,x.y=Math.max(0,x.y+x.vy*_),x.y||(x.vy=0)}function f(x,_,m){if(o.pod?.visible){x.position.set(0,20,0),x.lookAt(0,20,-1);return}let g=m?_.portraitAngle:_.yaw,T=m?Math.cos(g):-Math.sin(g),S=m?-Math.sin(g):Math.cos(g),p=m?.71:1.22+_.y,v=m?.16:$t.clamp(_.pitch+.13,0,.74),b=m?2.1:Math.min(5.3,_.zoom);for(let w=.12;w<b;w+=.1){let E=_.x+T*w,y=_.z+S*w,M=p+w*v;if(Math.abs(E)>17.52||Math.abs(y)>15.03||M>5.35||o.blocks.some(C=>M<C.h&&Math.abs(E-C.x)<C.w+.14&&Math.abs(y-C.z)<C.d+.14)){b=Math.max(.26,w-.15);break}}x.position.set(_.x+T*b,p+b*v,_.z+S*b),x.lookAt(_.x,p,_.z)}function d(x,_){x.fillStyle="#221e32",x.fillRect(0,0,360,360),x.fillStyle="#52495d",x.fillRect(54,68,252,224),x.fillStyle="#d3a981";for(let{x:m,z:g,w:T,d:S}of o.blocks)x.fillRect(180+7*(m-T),180+7*(g-S),14*T,14*S);x.fillStyle="#ffe3ad",x.fillRect(136,281,88,9),x.save(),x.translate(180+_.x*7,180+_.z*7),x.rotate(_.yaw),x.fillStyle="white",x.beginPath(),x.moveTo(0,-19),x.lineTo(12,13),x.lineTo(0,8),x.lineTo(-12,13),x.fill(),x.restore()}return{enter:u,close:l,move:h,camera:f,mini:d,get current(){return o}}}var Dl=.394,Ep=Math.cos(Dl),Cp=Math.sin(Dl),Ue=Math.PI,Jo=(i,t)=>[(i-160.1)*Ep-(t-128.3)*Cp,(i-160.1)*Cp+(t-128.3)*Ep];function Vr(i){if(i.mode!=="walk")return null;let[t,e]=Jo(i.x,i.z);if(Math.abs(i.y-22)<.2&&Math.hypot(t+52,e+31)<14)return[14,"\u4E2D\u592E\u68DF 10F\u3078"];if(Math.abs(i.y-52)<.2&&Math.hypot(t+52,e-22)<17)return[13,"\u4E2D\u592E\u68DF 4F\u3078"];if(Math.abs(i.y-14)<.2&&Math.hypot(t+100,e+31)<14)return[15,"\u897F\u68DF \u5C4B\u4E0A\u3078"];if(Math.abs(i.y-76)<.2&&Math.hypot(t+100,e-22)<16)return[12,"\u897F\u53E3\u30C7\u30C3\u30AD\u3078"]}function Rp(i,t){return i>-123&&i<-70&&t>-131&&t<-29||i>=-70&&i<-33&&t>-112&&t<-29}function Ip(i){let t=i.attributes.position,e=i.index.array,n=0;for(let s=0;s<e.length;s+=3){let r=e[s],o=e[s+1],a=e[s+2],c=(t.getX(r)+t.getX(o)+t.getX(a))/3;if(c>-12&&c<140&&Math.max(t.getY(r),t.getY(o),t.getY(a))<79){let l=(t.getZ(r)+t.getZ(o)+t.getZ(a))/3;if(Rp(...Jo(c,l)))continue}e[n++]=r,e[n++]=o,e[n++]=a}n!==e.length&&i.setIndex(new ee(e.slice(0,n),1))}function Pp(i){if(i.mode!=="walk")return"";let[t,e]=Jo(i.x,i.z),n=i.y;return e>-133&&e<-95&&t>-121&&t<-71&&n<.1?"\u30CF\u30C1\u516C\u5E83\u5834\u3000\u5B8C\u6210\u4E88\u60F3":t>-126&&t<-70&&e>-30&&e<32&&Math.abs(n-76)<.2?"\u897F\u68DF\u3000\u5C4B\u4E0A\u5EAD\u5712":t>-71&&t<-30&&e>-30&&e<32&&Math.abs(n-52)<.2?"\u4E2D\u592E\u68DF\u300010F\u5E83\u5834":e<-30&&e>-113&&t>-72&&t<59&&Math.abs(n-22)<.2?"4F\u3000\u30B9\u30AB\u30A4\u30A6\u30A7\u30A4":e<-30&&e>-77&&t>-130&&t<-70&&Math.abs(n-14)<.2?"\u897F\u53E3\u30003F\u4E0A\u7A7A\u30C7\u30C3\u30AD":Math.abs(Math.hypot(t+66,e+99)-46)<6&&t<-66&&e>-99&&n<22?"\u30A2\u30FC\u30D0\u30F3\u30FB\u30B3\u30A2":""}function Dp(i,t){if(i.mode!=="walk"||i.y!==0)return;let[e,n]=Jo(i.x,i.z);e>-118&&e<-106&&n>=-99&&n<-98&&(i.y=t.floor(i.x,i.z,.42))}function tv(i,t,e){return new ne({uniforms:{size:{value:new bt(i,t)},rows:{value:e}},vertexShader:`varying vec2 st; varying vec3 pos;varying vec3 norm;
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
  }`})}function Lp(i,t,e,n,s){let r=new de;r.position.set(160.1,e,128.3),r.rotation.y=Dl,i.add(r),r.updateMatrixWorld();let{box:o,light:a,round:c,finish:l}=Zo(r),u=[],h=8552333,f=11708322,d=16769195,x=2631742,_=(F,V,Y,Q,nt,G)=>u.push(new ae(Q,nt,G).translate(F,V,Y)),m=n.getContext("2d"),g=n.width;for(let F=Math.floor(.5*g);F<g*.72;F++)for(let V=Math.floor(.48*g);V<g*.67;V++){let[Y,Q]=Jo((V/g-.5)*1024,(F/g-.5)*1024);Rp(Y,Q)&&(s[F*g+V]=0)}m.save(),m.translate(2048+4*160.1,2048+4*128.3),m.rotate(-Dl),m.scale(4,4),m.fillStyle="#433e57",m.fillRect(-123,-131,53,101),m.fillRect(-70,-112,37,82),m.fillStyle="#797682",m.fillRect(-71,-111,38,81),m.fillRect(-128,-56,57,26),m.fillStyle="#89738b",m.fillRect(-123,-30,93,61),m.strokeStyle="#ffd2ab",m.lineWidth=3,m.beginPath(),m.arc(-66,-99,46,Ue/2,Ue),m.stroke(),m.restore();let T=new ne({vertexShader:`varying vec2 v; void main(){vec4 p=modelMatrix*vec4(position,1.);v=p.xz;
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
   }`});function S(F,V,Y,Q,nt){let G=new Ot(new ce(Q,nt),T);G.rotation.x=-Ue/2,G.position.set(F,V+.019,Y),r.add(G)}S(-97,0,-110,51,49),S(-7,0,-95,49,31);function p(F,V,Y,Q,nt,G=1.4){o(F,V-G/2,Y,Q,G,nt,f),_(F,V-G/2,Y,Q,G,nt),S(F,V,Y,Q,nt)}function v(F,V,Y,Q,nt,G,J){let st=new Ot(new ce(Q,nt),tv(Q,nt,G));st.position.set(F,V+nt/2,Y),st.rotation.y=J,r.add(st)}function b(F,V,Y,Q,nt){let G=(F+V)/2,J=V-F,st=Y/Q;nt?_(G,Y/2,0,J,Y,60):_(G,(Y+15)/2,0,J,Y-15,60);for(let ft of[-1,1])v(G,nt?0:15,30*ft,J,nt?Y:Y-15,nt?Q:Q-2,ft<0?Ue:0),v(G+ft*J/2,0,0,60,Y,Q,ft*Ue/2);for(let ft=0;ft<=Q;ft++){if(!nt&&ft*st<15)continue;let dt=ft*st;o(G,dt-.32,0,J+.52,.62,60.52,nt?10065568:h);for(let vt of[-1,1])a(G,dt-.58,vt*30.28,J,.04,.06,ft%3?9603994:d),a(G+vt*(J/2+.28),dt-.58,0,.05,.04,60,11975370)}for(let ft=0;ft<=5;ft++)o(F+J*ft/5,(Y+(nt?0:15))/2,-30.16,.24,Y-(nt?0:15),.35,h);if(nt)for(let ft=0;ft<=40;ft++)o(F-.23,Y/2,30-ft*1.5,.45,Y,.095,12105408);p(G,Y,0,J,60,.21),nn(r,nt?"S H I B U Y A   S C R A M B L E   S Q U A R E":"C E N T R A L",G,nt?17.3:24.7,-30.43,nt?31:14,1.34,"#252435","#fff5de",Ue)}b(-123,-71,76,13,!0),b(-71,-30,52,9,!1),p(-52,22,-70.5,38,81,2),p(11,22,-72,88,11,1.1),p(-99.5,14,-42,57,24),p(-80,14,-64,18,20),p(-91,14,-55.5,4,3);for(let F of[-69,-36])for(let V of[-106,-81,-58,-35])c(F,10,V,1.6,20,1.6,h),_(F,10,V,1.25,20,1.25);for(let F of[-124,-98,-76])for(let V of[-51,-33])c(F,6.3,V,1.14,12.6,1.14,h),_(F,6.3,V,1,12.6,1);for(let F=0;F<15;F++)o(-52,19.48,-32-F*5.45,38,.96,.34,h),a(-52,18.99,-32-F*5.45,36,.045,.13,d);for(let F of[-1,1])o(11,22.6,-72+F*5.38,88,1.2,.13,h),a(11,23.22,-72+F*5.38,88,.05,.15,d);for(let F of[-24,-1,23,46]){for(let V of[-1,1])c(F,10.48,-72+V*4,.91,20.96,.91,h),_(F,10.48,-72+V*4,.88,20.96,.88),a(F,23.9,-72+V*5.2,.084,1.65,.084,d);o(F,20.56,-72,1.1,.8,10.9,h)}for(let[F,V]of[[-120,-102],[-102,-126],[-83,-101],[-77,-126]])c(F,2.59,V,.16,5.18,.16,x),c(F,5.23,V,1.01,.14,1.01,h),a(F,5.09,V,.68,.15,.68,d);for(let F=0;F<10;F++){let V=-120.4+F*5.2;o(V,15.86,-30.47,5.09,3.66,.15,x);for(let Y of[-1,1]){o(V+1.26*Y,15.76,-30.56,2.43,3.41,.08,4407636);for(let Q=0;Q<3;Q++)a(V+1.26*Y,14.68+Q*.93,-30.62,2.36,.034,.08,d);for(let Q=-2;Q<=2;Q++)o(V+1.26*Y+Q*.41,14.98,-30.66,.32,.57,.11,[9925992,14797747,5790326][(Q+2+F)%3])}}o(-97,18.44,-32.26,52,.23,4.4,h),a(-97,18.3,-34.44,51.8,.06,.06,d),v(-52,15,-105,30,3.3,1,Ue);for(let F of[-1,1])v(-52+F*15,3.9,-68,74,14.4,3,F*Ue/2);_(-52,16.65,-68,30,3.3,74);for(let F=0;F<17;F++)o(-67+F*1.875,16.65,-105.18,.105,3.3,.18,h),F%2===0&&(o(-67+F*1.875,1.95,-105,.32,3.9,.44,h),a(-67+F*1.875,3.76,-105.4,3.47,.072,.12,d));for(let F of[4,8.7,13.5,18.2]){(F>14||F<5)&&o(-52,F,-105.2,30.4,.34,.36,h);for(let V of[-1,1])o(-52+V*15.13,F,-68,.32,.34,74,h)}for(let[F,V,Y,Q,nt]of[[-52,22,-30.6,-1,"10F   SKY PLAZA"],[-100,14,-30.6,-1,"13F   WEST"],[-52,52,24,1,"4F   SKYWAY"],[-100,76,24,1,"3F   WEST DECK"]]){let G=Q<0?Y-.48:Y-1.53;o(F,V+2,Y,7,4,Q<0?.9:3,x),_(F,V+2,Y,7,4,Q<0?.9:3);for(let J of[-1,1])o(F+J*.86,V+1.56,G,1.66,3.12,.08,h),a(F+J*1.84,V+1.57,G-.06,.048,3.14,.05,d);nn(r,nt,F,V+3.56,G-.1,5,.64,"#171a2b","#fff4cf",Ue),Q===1&&nn(r,nt,F,V+2.4,Y+1.54,5,.64,"#171a2b","#fff4cf")}let w=[],E=[],y=F=>F<.48?22-8*$t.clamp((F-.14)/.34,0,1):14*Math.min(1,(Ue/2-F)/(Ue/2-.66)),M=(F,V)=>[-66-V*Math.sin(F),y(F),-99+V*Math.cos(F)],C=(F,V,Y)=>{let[Q,nt,G]=M(F,V);return new U(Q,nt+Y,G)};function A(F,V,Y,Q=!1){let nt=F.clone().lerp(V,.5),G=V.clone().sub(F),J=new ae(Y,Y,G.length());J.applyQuaternion(new pn().setFromUnitVectors(new U(0,0,1),G.normalize())),J.translate(...nt.toArray()),(Q?P:R).push(J)}let R=[],P=[];for(let F=0;F<=48;F++){let V=F*Ue/96,Y=F*2;for(let nt of[41,51])w.push(...M(V,nt));if(F===48)break;let Q=V+Ue/96;if(F%8===4&&F<39){let[nt,G,J]=M(V,46);F>20&&c(nt,G/2-.2,J,1.26,G-.4,1.26,h)}E.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3);for(let nt of[41,51])F<=3||F>=15&&F<=19||(A(C(V,nt,.65),C(Q,nt,.65),1.24),A(C(V,nt,1.29),C(Q,nt,1.29),.079,!0));if(A(C(V,41,.034),C(V,51,.034),.039,F%4===0),F%2===0)for(let nt=0;nt<12;nt++){let G=J=>C(V,46+5.7*Math.cos(J),1+5.65*Math.sin(J));A(G(nt*Ue/12),G((nt+1)*Ue/12),.135)}for(let nt=1;nt<8;nt++){let G=nt*Ue/8;A(C(V,46+5.7*Math.cos(G),1+5.65*Math.sin(G)),C(Q,46+5.7*Math.cos(G),1+5.65*Math.sin(G)),.076,nt===4)}}let L=new se;L.setAttribute("position",new Xt(w,3)),L.setIndex(E),L.computeVertexNormals(),r.add(new Ot(L,new Ge({color:11182241,side:xe}))),u.push(L.clone());for(let F=0;F<48;F++){let V=-110+F*1.66;for(let Y of[-70.94,-33.06])o(Y,21,V,.27,1.97,.135,12958122),a(Y,20.23,V,.31,.057,1.63,d)}for(let F=0;F<24;F++){let V=-109+F*3.15;for(let Y of[-70.82,-33.18])Y<-50&&Math.abs(V+53)<6||Y>-50&&Math.abs(V+72)<6||(o(Y,22.6,V,.055,1.2,.055,h),o(Y,23.2,V,.058,.058,3.16,h))}function N(F,V,Y,Q,nt,G,J){let st=[],ft=[];for(let vt=0;vt<=64;vt++){let Vt=vt*Ue/32,z=J?Math.sin(Vt*3+.4):.12*Math.cos(2*Vt),jt=F+Q*Math.cos(Vt)*(1+z*.15),Lt=Y+nt*Math.sin(Vt)*(1+z*.15),Dt=V+G-1.4+1.35*z;st.push(jt,Dt,Lt,jt,Dt-.48,Lt,F,V+G-1.18,Y);let mt=vt*3;if(vt<64&&ft.push(mt,mt+2,mt+3,mt,mt+3,mt+1,mt+1,mt+3,mt+4,mt+1,mt+4,mt+2),vt%4===0&&vt!==48){let le=F+.84*(jt-F),St=Y+.84*(Lt-Y);c(le,(Dt+V)/2-.16,St,.17,Dt-V-.32,.17,h),a(le,V+.15,St,.21,.23,.21,d)}}let dt=new se;dt.setAttribute("position",new Xt(st,3)),dt.setIndex(ft),dt.computeVertexNormals(),r.add(new Ot(dt,new Ge({color:14802392,side:xe}))),u.push(dt.clone()),c(F,V+.044,Y,Q*1.3,.04,nt*1.25,11900022);for(let vt=0;vt<60;vt++){let Vt=Ue*(vt/59-.5)*1.23,z=F+Q*.62*Math.sin(Vt),jt=Y+nt*.62*Math.cos(Vt);o(z,V+2.18,jt,.58,4.32,.14,x,Vt),vt%2===0&&_(z,V+2.18,jt,.86,4.32,.86);for(let Lt=0;Lt<8;Lt++){let Dt=new Pt().setHSL(.56+.095*Math.sin(vt*.12+Lt*.35),.56,.35+.18*Math.cos(Lt*.68-vt*.22));a(z-.1*Math.sin(Vt),V+.45+Lt*.49,jt-.1*Math.cos(Vt),.35,.455,.05,Dt,Vt)}vt%2===0&&o(z+.17*Math.sin(Vt),V+2.18,jt+.17*Math.cos(Vt),.12,4.36,.15,11437155,Vt)}}N(-52,22,-95,12,12,7,!0),N(-51,52,16,14,9,9,!1);let H=[],k=new ne({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.06,.04,.12,.49*(1.-smoothstep(.12,.5,length(v))));}"});function O(F,V,Y,Q){let nt=new Ot(new ce(11,9),k);nt.rotation.x=-Ue/2,nt.position.set(F+.54,V+.032,Y+.51),r.add(nt),c(F,V+.21,Y,Q*2,.42,Q*2,12161137),u.push(new Ze(Q,Q,.34,20).translate(F,V+.17,Y)),c(F,V+.44,Y,Q*1.86,.05,Q*1.86,4277816),c(F,V+2,Y,.25,4,.25,5915969),_(F,V+1.5,Y,.44,3,.44);for(let G=0;G<154;G++){let J=G*2.4,st=2.55*Math.sqrt(G/154),ft=5.42-st*.74+.64*Math.sin(G*45+F),dt=new Pt().setHSL(.19+.075*Math.cos(G*3),.31,.14+.14*Math.sin(G*67)**2+.045*(ft-4));H.push([new Ut().makeRotationY(J).scale(new U(.52,.33+.19*Math.sin(G),.59)).setPosition(F+st*Math.cos(J),V+ft,Y+st*Math.sin(J)),dt])}for(let G=0;G<6;G++){let J=G*Ue/3;o(F+.7*Math.cos(J),V+2.87,Y+.7*Math.sin(J),.11,2.49,.11,5456960,-J,-.64)}for(let G of[-1,1])a(F+G*Q*.92,V+.48,Y,.19,.08,.19,d)}for(let F of[-115,-79])for(let V of[-23,-10,3,16,25])O(F,76,V,2.8);for(let F=0;F<18;F++)o(-97,76.027,-16+F*2,23,.026,2,F%2?4348227:4546375);for(let F of[-65,-37])for(let V of[-22,-8,5])O(F,52,V,2.55);for(let F of[-78,-66,-39])for(let V of[-64,-40])O(V,22,F,2.38);for(let F of[-121,-106,-79])O(F,14,-49,2.62);for(let F of[-118,-96,-80])for(let V of[-124,-108])O(F,0,V,2.75);for(let F of[-90,-104])for(let V of[-23,9])O(V,0,F,2.4);let W=new Qn(new As(1,0),new Ge({flatShading:!0}),H.length);H.forEach(([F,V],Y)=>{W.setMatrixAt(Y,F),W.setColorAt(Y,V)}),r.add(W);for(let[F,V,Y]of[[-114,14,-36],[-105,14,-36],[-85,14,-39],[-60,22,-70],[-44,22,-70],[-59,52,-17],[-43,52,-17],[-103,0,-116],[-86,0,-116]]){for(let Q=0;Q<7;Q++)o(F,V+.48,Y+Q*.12,4.8,.095,.105,12026708);for(let Q of[-1,1])o(F+Q*1.76,V+.23,Y+.36,.19,.46,.68,x);a(F,V+.34,Y,4.69,.029,.045,d),_(F,V+.25,Y+.36,4.8,.5,.82)}for(let[F,V,Y,Q]of[[-97,76,-30,52],[-50.5,52,-30,41],[-52,22,-111,38],[-110,14,-54,36]]){o(F,V+.13,Y,Q,.26,.19,h),a(F,V+1.24,Y,Q,.045,.058,d);for(let nt=0;nt<=Q;nt+=2)o(F-Q/2+nt,V+.62,Y,.047,1.24,.05,h)}nn(r,"\u6E0B\u8C37\u99C5     SHIBUYA STATION",-52,20.76,-111.08,23,1.82,"#21283d","#fff8ee",Ue),nn(r,"4F    SKYWAY    \u2192",-64,23.5,-57,5,.83,"#202539","#ffefd1",Ue);for(let[F,V]of[[R,new Ge({color:11909059})],[P,new Jt({color:16768691})]])r.add(new Ot(en(F),V));l(),t.push(en(u.map(F=>(F.deleteAttribute("uv"),F.deleteAttribute("normal"),F))).applyMatrix4(r.matrixWorld))}var ev=[9555505,15829798],Gr=51.95,ks=10,Gs=46,rs=ks+Gs,Up=i=>(i%(2*rs)+2*rs)%(2*rs);function nv(i){let t=$t.clamp(i,0,Gs),e=8;return t>Gs-e?1-(Gs-t)**2/(2*e*(Gs-e)):(t<e?t*t/(2*e):t-e/2)/(Gs-e)}var Vs=(...i)=>new U(...i),Hr=10065052,Ll=2237236,iv=16762981;function $o(i,t=!1){let e=[];function n(s,r,o,a,c,l,u,h=0,f=0){e.push([new Ut().makeRotationFromEuler(new mn(f,h,0,"YXZ")).scale(Vs(a,c,l)).setPosition(s,r,o),new Pt(u)])}return n.finish=()=>{let s=t?new Jt:new Ge({roughness:.62,metalness:.22}),r=new Qn(new ae,s,e.length);return e.forEach(([o,a],c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),i.add(r),r},n}function Lh(i,t,e,n,s,r,o,a,c="#fff6dc",l="#171c2b"){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=l,h.fillRect(0,0,768,u.height),h.fillStyle=c,h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.69+"px sans-serif",h.fillText(t,384,u.height*.51,730);let f=new Ye(u);f.colorSpace=fe,f.anisotropy=4;let d=new Ot(new ce(r,o),new Jt({map:f}));d.position.set(e,n,s),d.rotation.y=a,i.add(d)}function sv(i,t,e){let n=new de,s=$o(n),r=$o(n,!0),o=ev[i],a=[new de,new de];n.add(...a),n.userData.doors=a;let c=a.map(u=>$o(u)),l=Le;s(0,.98,0,2.79,.68,17.7,4342355),s(0,l-.04,0,2.86,.08,17.78,9074035),s(0,3.91,0,2.91,.2,17.84,12170431),s(0,3.79,0,2.78,.055,17.68,16773083);for(let u of[-5.3,5.3]){s(0,4.12,u,1.63,.29,3.15,Hr),s(0,4.28,u,1.44,.04,2.86,Ll);for(let h=-6;h<=6;h++)s(0,4.32,u+h*.21,1.32,.035,.065,Hr);s(0,.65,u,2.08,.52,3.2,Ll);for(let h of[-1,1])for(let f of[-1,1])s(f*.67,.53,u+h,.19,.63,.74,1381662)}for(let u of[-1,1]){let h=u*1.39;r(u*.65,3.745,0,.16,.05,17.4,16772538),s(u*.84,3.27,0,.04,.042,17.5,Hr),s(h,3.61,0,.1,.46,17.77,12501965),r(u*1.448,3.68,0,.025,.115,17.76,o);for(let f of[-8.1,-4.4,0,4.4,8.1]){let d=Math.abs(f)>7?1.56:2.96;s(h,1.54,f,.1,1.17,d,13093840);for(let[x,_,m]of[[1.89,.28,o],[1.69,.115,i?2328417:o]])r(u*1.448,x,f,.025,_,d,m)}for(let f of[-6.6,-2.2,2.2,6.6]){for(let d of[-1,1]){let x=u===e?c[(d+1)/2]:s,_=f+d*.36;x(u*1.48,2.38,_,.052,2.06,.707,11251383),x(u*1.51,2.77,_,.022,.94,.54,Ll),x(u*1.528,2.77,_,.012,.84,.45,5591652),x(u*1.51,1.89,_,.026,.26,.67,o),x(u*1.51,1.69,_,.026,.11,.67,i?2328417:o)}for(let d of[-1,1])s(h,2.72,f+d*.765,.13,1.24,.115,Hr)}for(let f of[-4.4,0,4.4]){s(h,2.69,f,.08,1.24,.06,3354939),s(u*1.094,1.72,f,.54,.22,2.72,i?5465714:7510914),s(u*1.29,1.96,f,.12,.46,2.72,i?5994380:7577984);for(let d of[-1,1])s(u*.82,2.32,f+d*1.33,.044,1.86,.044,Hr);for(let d=-2;d<=2;d++)s(u*.84,3.135,f+d*.5,.022,.26,.024,5392200),r(u*.84,2.993,f+d*.5,.048,.065,.16,iv)}for(let f of[-1,1])s(h,2.7,f*8.52,.12,1.28,.77,Hr);Lh(n,ns[i],u*1.463,3.46,0,2.24,.34,u*Math.PI/2),u!==t&&(s(0,2.55,u*8.81,2.79,2.5,.12,9144722),s(0,2.43,u*8.89,1.08,2.1,.08,Ll))}if(t){let u=t*8.91;s(0,2.51,u,2.81,2.78,.17,13553364),s(0,2.81,u+t*.103,2.66,1.84,.05,1448230);for(let h of[-1,1])s(h*.63,2.75,u+t*.137,1.18,1.08,.024,3685456),r(h*1.03,3.54,u+t*.145,.33,.11,.03,16775371),r(h*1.11,1.39,u+t*.114,.21,.1,.04,16602694);r(0,1.82,u+t*.132,2.77,.29,.038,o),i&&r(0,1.61,u+t*.132,2.77,.12,.037,1672023),Lh(n,ns[i],0,3.5,u+t*.16,1.57,.31,t>0?0:Math.PI,"#ffdf94")}return s.finish(),r.finish(),c.forEach(u=>u.finish()),n}function Np(i,t,e){let n=new de;n.position.y=Gr,i.add(n);let s=$o(n),r=$o(n,!0),o=[];_p(n,o,e.getContext("2d"),s,r,Lh,Gr);for(let A of o)A.deleteAttribute("normal"),A.deleteAttribute("uv");t.push(en(o)),s.finish(),r.finish();let a=Nr.map((A,R)=>{let P=R>>1,L=[-1,0,1].map(N=>sv(P,N,R%2?-1:1));return n.add(...L),{u:A,line:P,cars:L,offset:R%2*rs+P*4}}),c=0,l=null,u=null,h=!1,f=!1;function d(A){c+=A;for(let R of a){l?.train===R&&l.stage!=="ride"&&R.left<1.1&&(R.offset-=A);let P=Up(c+R.offset),L=P<rs?0:1,N=P%rs,H=nv(N-ks);R.distance=$t.lerp(ss[L],ss[1-L],H),R.z=Te(R.distance,R.u).z,R.station=N<ks?L:-1,R.from=L,R.left=ks-N,R.cars.forEach((k,O)=>{let W=(O-1)*18.4,F=Te(R.distance,R.u).a,V=Te(R.distance+W,R.u).a,Y=Te(R.distance+W+R.u*(V-F),R.u),Q=.69*$t.smoothstep(Math.min(N,R.left),0,.7);k.userData.doors.forEach((nt,G)=>nt.position.z=G?Q:-Q),k.position.set(Y.x,Y.y,Y.z),k.rotation.set(Y.pitch,Y.a,0,"YXZ")})}}d(0);let x=document.getElementById("ride");x.onclick=()=>{f=!0};let _=A=>{if(A.mode!=="walk")return null;let R=gp(A.x,A.z);if(!R||A.y>R.y+Le+.25)return null;let P=R.u<0?0:1;return{station:R.station,line:P,exit:Math.abs(R.along)>26.4,platform:Math.abs(R.along)<31&&Math.abs(R.u-is[P])<1.8&&Math.abs(A.y-R.y-Le)<.15}},m=({station:A,line:R})=>a.filter(P=>P.line===R).map(P=>{let L=Up(c+P.offset-A*rs);return{train:P,wait:L<ks-1.15?0:2*rs-L}}).sort((P,L)=>P.wait-L.wait)[0];function g(A,{station:R,line:P},L=!1){let N=Te(ss[R],is[P]);A.z=N.z,A.x=N.x,A.y=L?0:N.y+Le,A.yaw=(R?0:Math.PI)-N.a,A.heading=Math.PI/2-A.yaw,A.pitch=.08,A.vx=A.vz=A.vy=A.pace=A.orbit=0,A.brake=!1}function T(){l=u=null,f=h=!1}let S=[-6.6,-2.2,2.2,6.6],p=A=>S.reduce((R,P)=>Math.abs(A-R)<Math.abs(A-P)?R:P),v=0,b=0;function w(A,R,P){let L=P.cars.reduce((O,W)=>Math.hypot(O.position.x-A.x,O.position.z-A.z)<Math.hypot(W.position.x-A.x,W.position.z-A.z)?O:W),N=Math.sign(is[R.line]-P.u),H=L.worldToLocal(Vs(A.x,Gr+A.y,A.z)),k=p(H.z);l={...R,train:P,car:L,side:N,door:k,x:H.x,z:H.z,stage:"enter",route:[[H.x,k],[0,k]]},u=null,A.vx=A.vz=A.vy=A.pace=0}function E(A,R,P,L,N,H){v=b=0,d(R);let k=P||f;if(f=!1,l){let st=l;st.stage==="ride"&&(st.train.station===1-st.station||L&&st.train.station===st.station&&st.train.left>.85?(st.stage="exit",h=!1,st.door=p(st.z),st.route=[[0,st.z],[0,st.door],[st.side*3.22,st.door]]):k&&(h=!h))}else if(u){if(L||k)return T(),!0}else if(k){let st=_(A);if(!st)return!1;if(!st.platform)return g(A,st),!0;if(st.exit)return g(A,st,!0),!0;u=st,A.pace=0}if(u){let{train:st,wait:ft}=m(u);if(ft)return!0;w(A,u,st)}if(!l)return!1;let O=l,{car:W,train:F,station:V}=O,Y=V?1:-1,Q=O.x,nt=O.z;if(O.route.length){let[st,ft]=O.route[0],dt=Math.hypot(st-Q,ft-nt);if(!(O.route.length===1)||F.left<=ks-.7){let Vt=dt?Math.min(1,R*2.65/dt):1;O.x+=(st-Q)*Vt,O.z+=(ft-nt)*Vt,Vt===1&&O.route.shift()}}else{let st=R*2.1*Y/Math.max(1,Math.hypot(N,H));O.x=$t.clamp(Q+st*N,-.43,.43),O.z=$t.clamp(nt-st*H,-6.65,6.65)}let G=W.localToWorld(Vs(O.x,Le,O.z));A.x=G.x,A.z=G.z,A.y=G.y-Gr,A.yaw=(V?0:Math.PI)-W.rotation.y;let J=Vs(O.x-Q,0,O.z-nt).applyQuaternion(W.quaternion);return v=J.x,b=J.z,!O.route.length&&O.stage==="exit"?(A.yaw=(F.station?0:Math.PI)-W.rotation.y,A.pitch=.08,A.orbit=0,A.brake=!1,T()):O.route.length||(O.stage="ride"),!0}function y(A,R){if(!l)return!1;let{car:P,station:L,stage:N,side:H,door:k,x:O,z:W,route:F}=l,V=L?1:-1,Y=(Q,nt,G)=>P.localToWorld(Vs(Q,nt,G));if(h){let Q=$t.smoothstep(P.position.z,-10,32)*(1-$t.smoothstep(P.position.z,313,350));A.position.copy(Y(4.4,9.2-4.2*Q,V*20)),A.lookAt(Y(0,2.6,-V*6))}else N!=="ride"&&F.length===1?(A.position.copy(Y(-H*.88,Le+1.14,k+V*1.25)),A.lookAt(Y(H*Math.max(.12,Math.abs(O)*.66),Le+.68,k))):N==="enter"?(A.position.copy(Y(H*3.3,Le+1.52,W+V*2.6)),A.lookAt(Y(H*2.25,Le+.68,W))):(A.position.copy(Y(-.57,Le+1.12,$t.clamp(W+V*2.48,-8.51,8.51))),A.lookAt(Y(O*.65,Le+.66,W)));return R.position.copy(A.position),!0}function M(A,R){let P=l||u||_(A);if(x.hidden=!P||!!l&&l.stage!=="ride",l&&l.stage!=="ride"){document.getElementById("hint").textContent=ns[P.line]+(l.stage==="enter"?"\u3000\u4E57\u8ECA\u4E2D":"\u3000\u964D\u8ECA\u4E2D");return}if(!P)return;document.getElementById("where").textContent=l?ni[P.station]+" \u2192 "+ni[1-P.station]:ni[P.station]+"\u99C5";let L=!R&&matchMedia("(pointer:coarse)").matches,N=R?"L1":L?"":"F",H=ns[P.line],k=ni[1-P.station],O=Math.ceil(l?l.train.left+Gs:m(P).wait);if(x.textContent=(N?N+"\u3000":"")+(l?h?"\u8ECA\u5185\u3092\u898B\u308B":"\u8ECA\u5916\u3092\u898B\u308B":u?"\u4E57\u8ECA\u5F85\u3061\u3092\u3084\u3081\u308B":P.platform?P.exit?"\u5730\u4E0A\u3078":"\u4E57\u8ECA\u3059\u308B":"\u30DB\u30FC\u30E0\u3078"),P.platform&&P.exit&&!l&&!u){document.getElementById("hint").textContent=ni[P.station]+"\u99C5\u3000\u5730\u4E0A\u51FA\u53E3";return}document.getElementById("hint").textContent=H+"\u3000"+(l?k+"\u307E\u3067 "+O+"\u79D2\u3000"+(R?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF":L?"\u5DE6\u30D1\u30C3\u30C9":"WASD")+"\u3067\u8ECA\u5185\u79FB\u52D5":P.platform?O?"\u5230\u7740\u307E\u3067 "+O+"\u79D2"+(u?"\u30FB\u4E57\u8ECA\u5F85\u3061":""):k+"\u884C\u304D \u505C\u8ECA\u4E2D":ni[P.station]+"\u30DB\u30FC\u30E0")}function C(A,R,P){let L=_(A);if(L?.platform){let{train:N,wait:H}=m(L);if(!H&&N.left<ks-.65)for(let k of N.cars){let O=k.worldToLocal(Vs(A.x,Gr+A.y,A.z)),W=(R-A.x-Math.tan(k.rotation.y)*(P-A.z))*Math.sign(is[L.line]-N.u);if(Math.abs(O.x)<1.99&&Math.abs(O.z-p(O.z))<.51&&W>Math.max(.001,.12*Math.abs(P-A.z))){w(A,L,N);return}}}if(!(A.y>12||A.mode==="climb"||A.mode==="mantle")){for(let N of a)if(!(Math.abs(A.z-N.z)>42))for(let H of N.cars){if(A.y<H.position.y-.2||A.y>H.position.y+4.32)continue;let k=H.worldToLocal(Vs(A.x,Gr+A.y,A.z));Math.abs(k.z)>9.1||Math.abs(k.x)>=1.81||(k.x=k.x<0?-1.81:1.81,H.localToWorld(k),A.x=k.x,A.z=k.z)}}}return{update:E,camera:y,hud:M,reset:T,separate:C,get dx(){return v},get dz(){return b},get passenger(){return l},get riding(){return!!l},get waiting(){return!!u},get trains(){return a}}}var Uh=.394,Fp=Math.cos(Uh),Bp=Math.sin(Uh),jo=(i,t,e,n,s,r)=>[i,160.1+Fp*t+Bp*e,128.3-Bp*t+Fp*e,s-Uh,r,n],rv=[jo("\u30CF\u30C1\u516C\u5E83\u5834\u30FB\u5B8C\u6210\u4E88\u60F3",-111,-126,0,2.67,"2034"),jo("\u897F\u53E3\u4E0A\u7A7A\u30C7\u30C3\u30AD",-115,-43,14,1.27,"\u897F\u68DF 3F"),jo("\u4E2D\u592E\u68DF\u30FB\u30B9\u30AB\u30A4\u30A6\u30A7\u30A4",-50,-48,22,-.12,"4F"),jo("\u4E2D\u592E\u68DF\u30FB\u5C4B\u4E0A\u5E83\u5834",-50,7,52,-.09,"10F"),jo("\u897F\u68DF\u30FB\u5C4B\u4E0A\u5EAD\u5712",-99,8,76,.83,"13F")],Qo=[["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9",6.3,14.2,-.23,"\u521D\u671F\u4F4D\u7F6E"],["\u30BB\u30F3\u30BF\u30FC\u8857\u5165\u53E3",-23,-27.5,-.785],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u4E2D\u592E",-91,-69,-1.32],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u5965",-220,-126,-1.1],["SHIBUYA109 \u524D",-45,-5,-1.55],["\u6E0B\u8C37\u30D5\u30AF\u30E9\u30B9\u524D",42,165,-2.14],["\u30B5\u30AF\u30E9\u30B9\u30C6\u30FC\u30B8\u524D",51,188,2.68],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2",156,122,2.56,"\u5C4B\u4E0A"],qo(0,0),qo(0,1),["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2 \u5165\u53E3",139,87,2.748,"1F"],...rv,qo(1,0),qo(1,1)];function Op(i){let t=document.getElementById("travel"),e=t.querySelector("h2"),n=t.querySelector("section"),s=t.querySelector("p"),r=0,o=!1,a=[];function c(_){let m=a[(_+a.length)%a.length];m.focus({preventScroll:!0}),m.scrollIntoView({block:"nearest"})}function l(_,m,g){let T=document.createElement("button");if(T.textContent=_,T.type="button",T.onclick=m,g){let S=document.createElement("span");S.textContent=g,T.append(S)}n.append(T),a.push(T)}function u(){t.close(),i(null)}function h(_,m,g){o=!1,n.replaceChildren(),a=[],e.textContent="\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3000"+_[m][0],s.textContent="\u30B2\u30FC\u30E0\u7528\u306B\u518D\u69CB\u6210\u3057\u305F\u9928\u5185\u3067\u3059";function T(S,p,v){l(S,()=>{t.close(),g(p)},v)}l("\u3053\u306E\u968E\u306B\u6B8B\u308B",u),T("1F\u304B\u3089\u5916\u3078",-1),T("\u5C4B\u4E0A\u3078",_.length),m+1<_.length&&T("\u2191 "+_[m+1][0],m+1,"\u4E0A\u306E\u968E"),m>0&&T("\u2193 "+_[m-1][0],m-1,"\u4E0B\u306E\u968E"),_.forEach(([S],p)=>T(S,p,m===p?"\u73FE\u5728\u968E":"")),t.classList.add("lift"),t.showModal(),c(0),t.scrollTop=0}function f(_){t.classList.remove("lift"),o=_,n.replaceChildren(),a=[];let m=Qo[r][0];e.textContent=_?r===0?"\u521D\u671F\u4F4D\u7F6E\u306B\u623B\u308A\u307E\u3059\u304B\uFF1F":m+(Qo[r][4]==="\u5C4B\u4E0A"?"\u306E\u5C4B\u4E0A":"")+"\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F":"\u3069\u3053\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F",s.textContent=_&&r===0?"\u79FB\u52D5\u5148\u3000\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":matchMedia("(pointer:coarse)").matches?_?"\u79FB\u52D5\u5148\u3092\u78BA\u8A8D\u3057\u3066\u30BF\u30C3\u30D7":"\u884C\u304D\u5148\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304F\u3060\u3055\u3044":"\u65B9\u5411\u30AD\u30FC\u3067\u9078\u629E\u3000\xD7 \u6C7A\u5B9A\u3000\u25CB \u623B\u308B\u3000\uFF5C\u3000Enter / Esc",_?(l("\u9078\u3073\u76F4\u3059",()=>f(!1)),l("\u79FB\u52D5\u3059\u308B",()=>{t.close(),i(r)})):(Qo.forEach(([g,,,,T],S)=>l(g,()=>{r=S,f(!0)},T)),l("\u79FB\u52D5\u305B\u305A\u306B\u623B\u308B",u)),t.open||t.showModal(),c(_?0:r)}let d=()=>o?f(!1):u();t.oncancel=_=>{_.preventDefault(),d()};function x(_){let m=a.indexOf(document.activeElement);_==="back"?d():_==="cancel"?u():_==="choose"?a[m]?.click():_&&c(m+_)}return{elevator:h,open:()=>{r=0,f(!1)},input:x,get active(){return t.open}}}var zp=Math.pow(2,-24),Ul=Symbol("SKIP_GENERATION");function ov(i){return i.index?i.index.count:i.attributes.position.count}function Tn(i){return ov(i)/3}function av(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function kp(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=av(e,n);i.setIndex(new ee(s,1));for(let r=0;r<e;r++)s[r]=r}}function Nh(i,t){let e=Tn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Fh(i,t){if(!i.groups||!i.groups.length)return Nh(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function Vp(i,t){let e=Tn(i),n=Fh(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function Nl(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,x=-1/0,_=-1/0,m=-1/0;for(let g=t*6,T=(t+e)*6;g<T;g+=6){let S=i[g+0],p=i[g+1],v=S-p,b=S+p;v<r&&(r=v),b>c&&(c=b),S<h&&(h=S),S>x&&(x=S);let w=i[g+2],E=i[g+3],y=w-E,M=w+E;y<o&&(o=y),M>l&&(l=M),w<f&&(f=w),w>_&&(_=w);let C=i[g+4],A=i[g+5],R=C-A,P=C+A;R<a&&(a=R),P>u&&(u=P),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=x,s[4]=_,s[5]=m}function Gp(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Tn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let x=d*3,_=d*6,m=x+0,g=x+1,T=x+2;r&&(m=r[m],g=r[g],T=r[T]),a||(m=m*h+u,g=g*h+u,T=T*h+u);for(let S=0;S<3;S++){let p,v,b;a?(p=s[f[S]](m),v=s[f[S]](g),b=s[f[S]](T)):(p=l[m+S],v=l[g+S],b=l[T+S]);let w=p;v<w&&(w=v),b<w&&(w=b);let E=p;v>E&&(E=v),b>E&&(E=b);let y=(E-w)/2,M=S*2;c[_+M+0]=w+y,c[_+M+1]=y+(Math.abs(w)+y)*zp}}return c}function _e(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Bh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Oh(i,t){t.set(i)}function zh(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function ta(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Wr(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Fi=32,lv=(i,t)=>i.candidate-t.candidate,os=new Array(Fi).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Fl=new Float32Array(6);function Xp(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=Bh(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=Bh(i),o!==-1&&(a=uv(e,n,s,o));else if(r===2){let c=Wr(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/Fi;if(s<Fi/4){let g=[...os];g.length=s;let T=0;for(let p=u;p<h;p+=6,T++){let v=g[T];v.candidate=e[p+2*f],v.count=0;let{bounds:b,leftCacheBounds:w,rightCacheBounds:E}=v;for(let y=0;y<3;y++)E[y]=1/0,E[y+3]=-1/0,w[y]=1/0,w[y+3]=-1/0,b[y]=1/0,b[y+3]=-1/0;ta(p,e,b)}g.sort(lv);let S=s;for(let p=0;p<S;p++){let v=g[p];for(;p+1<S&&g[p+1].candidate===v.candidate;)g.splice(p+1,1),S--}for(let p=u;p<h;p+=6){let v=e[p+2*f];for(let b=0;b<S;b++){let w=g[b];v>=w.candidate?ta(p,e,w.rightCacheBounds):(ta(p,e,w.leftCacheBounds),w.count++)}}for(let p=0;p<S;p++){let v=g[p],b=v.count,w=s-v.count,E=v.leftCacheBounds,y=v.rightCacheBounds,M=0;b!==0&&(M=Wr(E)/c);let C=0;w!==0&&(C=Wr(y)/c);let A=1+1.25*(M*b+C*w);A<l&&(o=f,l=A,a=v.candidate)}}else{for(let S=0;S<Fi;S++){let p=os[S];p.count=0,p.candidate=d+m+S*m;let v=p.bounds;for(let b=0;b<3;b++)v[b]=1/0,v[b+3]=-1/0}for(let S=u;S<h;S+=6){let b=~~((e[S+2*f]-d)/m);b>=Fi&&(b=Fi-1);let w=os[b];w.count++,ta(S,e,w.bounds)}let g=os[Fi-1];Oh(g.bounds,g.rightCacheBounds);for(let S=Fi-2;S>=0;S--){let p=os[S],v=os[S+1];zh(p.bounds,v.rightCacheBounds,p.rightCacheBounds)}let T=0;for(let S=0;S<Fi-1;S++){let p=os[S],v=p.count,b=p.bounds,E=os[S+1].rightCacheBounds;v!==0&&(T===0?Oh(b,Fl):zh(b,Fl,Fl)),T+=v;let y=0,M=0;T!==0&&(y=Wr(Fl)/c);let C=s-T;C!==0&&(M=Wr(E)/c);let A=1+1.25*(y*T+M*C);A<l&&(o=f,l=A,a=p.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function uv(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var Xr=class{constructor(){this.boundingData=new Float32Array(6)}};function qp(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function Yp(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function Pe(i,t){return t[i+15]===65535}function Oe(i,t){return t[i+6]}function Ve(i,t){return t[i+14]}function Je(i){return i+8}function $e(i,t){return t[i+6]}function Bl(i,t){return t[i+7]}var Zp,ea,Ol,Kp,hv=Math.pow(2,32);function zl(i){return"count"in i?1:1+zl(i.left)+zl(i.right)}function Jp(i,t,e){return Zp=new Float32Array(e),ea=new Uint32Array(e),Ol=new Uint16Array(e),Kp=new Uint8Array(e),kh(i,t)}function kh(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)Zp[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;Kp.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Pe(l,Ol)||(ea[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return ea[e+6]=o,Ol[n+14]=a,Ol[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=kh(i+32,o),l/4>hv)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return ea[e+6]=l/4,l=kh(l,a),ea[e+7]=c,l}}function fv(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function dv(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,x=u?Yp:qp,_=Tn(f),m=new Float32Array(6),g=!1,T=new Xr;return Nl(t,e,n,T.boundingData,m),p(T,e,n,m),T;function S(v){l&&l(v/_)}function p(v,b,w,E=null,y=0){if(!g&&y>=r&&(g=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||y>=r)return S(b+w),v.offset=b,v.count=w,v;let M=Xp(v.boundingData,E,t,b,w,c);if(M.axis===-1)return S(b+w),v.offset=b,v.count=w,v;let C=x(h,d,t,b,w,M);if(C===b||C===b+w)S(b+w),v.offset=b,v.count=w;else{v.splitAxis=M.axis;let A=new Xr,R=b,P=C-b;v.left=A,Nl(t,R,P,A.boundingData,m),p(A,R,P,m,y+1);let L=new Xr,N=C,H=w-P;v.right=L,Nl(t,N,H,L.boundingData,m),p(L,N,H,m,y+1)}return v}}function $p(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=fv(e,t.useSharedArrayBuffer),Vp(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||kp(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Nh(e,t.range),r=Gp(e,null,s[0].offset,s[0].count),o=t.indirect?s:Fh(e,t.range);i._roots=o.map(a=>{let c=dv(i,r,a.offset,a.count,t),l=zl(c),u=new n(32*l);return Jp(0,c,u),u})}var wn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};wn.prototype.setFromBox=(function(){let i=new U;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var OS=(function(){let i=new wn;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})();var pv=(function(){let i=new U,t=new U,e=new U;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(c),d=u.dot(u),x=e.dot(c),m=c.dot(c)*d-f*f,g,T;m!==0?g=(h*f-x*d)/m:g=0,T=(h+g*f)/d,o.x=g,o.y=T}})(),ia=(function(){let i=new bt,t=new U,e=new U;return function(s,r,o,a){pv(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),jp=(function(){let i=new U,t=new U,e=new cn,n=new gn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let _=o.getPlane(e);if(Math.abs(_.distanceToPoint(c))<=a){let g=_.projectPoint(c,t);if(o.containsPoint(g))return!0}return!1}})();var mv=["x","y","z"],Bi=1e-15,Qp=Bi*Bi;function Wn(i){return Math.abs(i)<Bi}var sn=class extends ln{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new U),this.satBounds=new Array(4).fill().map(()=>new wn),this.points=[this.a,this.b,this.c],this.plane=new cn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new gn,this.needsUpdate=!0}intersectsSphere(t){return jp(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],x=o[3];d.subVectors(n,t),x.setFromPoints(d,s);let _=l.length(),m=h.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<Bi?m<Bi||g<Bi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<Bi?g<Bi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<Bi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};sn.prototype.closestPointToSegment=(function(){let i=new U,t=new U,e=new gn;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),ia(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();sn.prototype.intersectsTriangle=(function(){let i=new sn,t=new wn,e=new wn,n=new U,s=new U,r=new U,o=new U,a=new gn,c=new gn,l=new U,u=new bt,h=new bt;function f(S,p,v,b){let w=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?w.copy(S.plane.normal):w.copy(p.plane.normal);let E=S.satBounds,y=S.satAxes;for(let A=1;A<4;A++){let R=E[A],P=y[A];if(t.setFromPoints(P,p.points),R.isSeparated(t)||(o.copy(w).cross(P),t.setFromPoints(o,S.points),e.setFromPoints(o,p.points),t.isSeparated(e)))return!1}let M=p.satBounds,C=p.satAxes;for(let A=1;A<4;A++){let R=M[A],P=C[A];if(t.setFromPoints(P,S.points),R.isSeparated(t)||(o.crossVectors(w,P),t.setFromPoints(o,S.points),e.setFromPoints(o,p.points),t.isSeparated(e)))return!1}return v&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function d(S,p,v,b,w,E,y,M,C,A,R){let P=y/(y-M);A.x=b+(w-b)*P,R.start.subVectors(p,S).multiplyScalar(P).add(S),P=y/(y-C),A.y=b+(E-b)*P,R.end.subVectors(v,S).multiplyScalar(P).add(S)}function x(S,p,v,b,w,E,y,M,C,A,R){if(w>0)d(S.c,S.a,S.b,b,p,v,C,y,M,A,R);else if(E>0)d(S.b,S.a,S.c,v,p,b,M,y,C,A,R);else if(M*C>0||y!=0)d(S.a,S.b,S.c,p,v,b,y,M,C,A,R);else if(M!=0)d(S.b,S.a,S.c,v,p,b,M,y,C,A,R);else if(C!=0)d(S.c,S.a,S.b,b,p,v,C,y,M,A,R);else return!0;return!1}function _(S,p,v,b){let w=p.degenerateSegment,E=S.plane.distanceToPoint(w.start),y=S.plane.distanceToPoint(w.end);return Wn(E)?Wn(y)?f(S,p,v,b):(v&&(v.start.copy(w.start),v.end.copy(w.start)),S.containsPoint(w.start)):Wn(y)?(v&&(v.start.copy(w.end),v.end.copy(w.end)),S.containsPoint(w.end)):S.plane.intersectLine(w,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),S.containsPoint(n)):!1}function m(S,p,v){let b=p.a;return Wn(S.plane.distanceToPoint(b))&&S.containsPoint(b)?(v&&(v.start.copy(b),v.end.copy(b)),!0):!1}function g(S,p,v){let b=S.degenerateSegment,w=p.a;return b.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<Qp?(v&&(v.start.copy(w),v.end.copy(w)),!0):!1}function T(S,p,v,b){if(S.isDegenerateIntoSegment)if(p.isDegenerateIntoSegment){let w=S.degenerateSegment,E=p.degenerateSegment,y=s,M=r;w.delta(y),E.delta(M);let C=n.subVectors(E.start,w.start),A=y.x*M.y-y.y*M.x;if(Wn(A))return!1;let R=(C.x*M.y-C.y*M.x)/A,P=-(y.x*C.y-y.y*C.x)/A;if(R<0||R>1||P<0||P>1)return!1;let L=w.start.z+y.z*R,N=E.start.z+M.z*P;return Wn(L-N)?(v&&(v.start.copy(w.start).addScaledVector(y,R),v.end.copy(w.start).addScaledVector(y,R)),!0):!1}else return p.isDegenerateIntoPoint?g(S,p,v):_(p,S,v,b);else{if(S.isDegenerateIntoPoint)return p.isDegenerateIntoPoint?p.a.distanceToSquared(S.a)<Qp?(v&&(v.start.copy(S.a),v.end.copy(S.a)),!0):!1:p.isDegenerateIntoSegment?g(p,S,v):m(p,S,v);if(p.isDegenerateIntoPoint)return m(S,p,v);if(p.isDegenerateIntoSegment)return _(S,p,v,b)}}return function(p,v=null,b=!1){this.needsUpdate&&this.update(),p.isExtendedTriangle?p.needsUpdate&&p.update():(i.copy(p),i.update(),p=i);let w=T(this,p,v,b);if(w!==void 0)return w;let E=this.plane,y=p.plane,M=y.distanceToPoint(this.a),C=y.distanceToPoint(this.b),A=y.distanceToPoint(this.c);Wn(M)&&(M=0),Wn(C)&&(C=0),Wn(A)&&(A=0);let R=M*C,P=M*A;if(R>0&&P>0)return!1;let L=E.distanceToPoint(p.a),N=E.distanceToPoint(p.b),H=E.distanceToPoint(p.c);Wn(L)&&(L=0),Wn(N)&&(N=0),Wn(H)&&(H=0);let k=L*N,O=L*H;if(k>0&&O>0)return!1;s.copy(E.normal),r.copy(y.normal);let W=s.cross(r),F=0,V=Math.abs(W.x),Y=Math.abs(W.y);Y>V&&(V=Y,F=1),Math.abs(W.z)>V&&(F=2);let nt=mv[F],G=this.a[nt],J=this.b[nt],st=this.c[nt],ft=p.a[nt],dt=p.b[nt],vt=p.c[nt];if(x(this,G,J,st,R,P,M,C,A,u,a))return f(this,p,v,b);if(x(p,ft,dt,vt,k,O,L,N,H,h,c))return f(this,p,v,b);if(u.y<u.x){let Vt=u.y;u.y=u.x,u.x=Vt,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let Vt=h.y;h.y=h.x,h.x=Vt,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(v&&(h.x>u.x?v.start.copy(c.start):v.start.copy(a.start),h.y<u.y?v.end.copy(c.end):v.end.copy(a.end)),!0)}})();sn.prototype.distanceToPoint=(function(){let i=new U;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();sn.prototype.distanceToTriangle=(function(){let i=new U,t=new U,e=["a","b","c"],n=new gn,s=new gn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],x=o[d];this.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(x));let _=this[d];o.closestPointToPoint(_,i),f=_.distanceToSquared(i),f<u&&(u=f,a&&a.copy(_),c&&c.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let x=0;x<3;x++){let _=e[x],m=e[(x+1)%3];s.set(o[_],o[m]),ia(n,s,i,t);let g=i.distanceToSquared(t);g<u&&(u=g,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var Ne=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new Ut,this.invMatrix=new Ut,this.points=new Array(8).fill().map(()=>new U),this.satAxes=new Array(3).fill().map(()=>new U),this.satBounds=new Array(3).fill().map(()=>new wn),this.alignedSatBounds=new Array(3).fill().map(()=>new wn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Ne.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ne.prototype.intersectsBox=(function(){let i=new wn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Ne.prototype.intersectsTriangle=(function(){let i=new sn,t=new Array(3),e=new wn,n=new wn,s=new U;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],x=c[f];if(e.setFromPoints(x,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],x=u[f];if(e.setFromPoints(x,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let x=0;x<4;x++){let _=u[x];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();Ne.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Ne.prototype.distanceToPoint=(function(){let i=new U;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ne.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new gn),e=new Array(12).fill().map(()=>new gn),n=new U,s=new U;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,x=1/0;for(let m=0;m<8;m++){let g=d[m];s.copy(g).clamp(h,f);let T=g.distanceToSquared(s);if(T<x&&(x=T,c&&c.copy(g),l&&l.copy(s),T<u))return Math.sqrt(T)}let _=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let T=0;T<=1;T++){let S=(m+1)%3,p=(m+2)%3,v=g<<S|T<<p,b=1<<m|g<<S|T<<p,w=d[v],E=d[b];t[_].set(w,E);let M=i[m],C=i[S],A=i[p],R=e[_],P=R.start,L=R.end;P[M]=h[M],P[C]=g?h[C]:f[C],P[A]=T?h[A]:f[C],L[M]=f[M],L[C]=g?h[C]:f[C],L[A]=T?h[A]:f[C],_++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let T=0;T<=1;T++){s.x=m?f.x:h.x,s.y=g?f.y:h.y,s.z=T?f.z:h.z,this.closestPointToPoint(s,n);let S=s.distanceToSquared(n);if(S<x&&(x=S,c&&c.copy(n),l&&l.copy(s),S<u))return Math.sqrt(S)}for(let m=0;m<12;m++){let g=t[m];for(let T=0;T<12;T++){let S=e[T];ia(g,S,n,s);let p=n.distanceToSquared(s);if(p<x&&(x=p,c&&c.copy(n),l&&l.copy(s),p<u))return Math.sqrt(p)}}return Math.sqrt(x)}})();var as=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Vh=class extends as{constructor(){super(()=>new sn)}},yn=new Vh;var Gh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},re=new Gh;var cs,Yr,qr=[],Vl=new as(()=>new Ee);function tm(i,t,e,n,s,r){cs=Vl.getPrimitive(),Yr=Vl.getPrimitive(),qr.push(cs,Yr),re.setBuffer(i._roots[t]);let o=Hh(0,i.geometry,e,n,s,r);re.clearBuffer(),Vl.releasePrimitive(cs),Vl.releasePrimitive(Yr),qr.pop(),qr.pop();let a=qr.length;return a>0&&(Yr=qr[a-1],cs=qr[a-2]),o}function Hh(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=re,u=i*2;if(Pe(u,c)){let f=Oe(i,l),d=Ve(u,c);return _e(i,a,cs),n(f,d,!1,o,r+i,cs)}else{let M=function(A){let{uint16Array:R,uint32Array:P}=re,L=A*2;for(;!Pe(L,R);)A=Je(A),L=A*2;return Oe(A,P)},C=function(A){let{uint16Array:R,uint32Array:P}=re,L=A*2;for(;!Pe(L,R);)A=$e(A,P),L=A*2;return Oe(A,P)+Ve(L,R)},f=Je(i),d=$e(i,l),x=f,_=d,m,g,T,S;if(s&&(T=cs,S=Yr,_e(x,a,T),_e(_,a,S),m=s(T),g=s(S),g<m)){x=d,_=f;let A=m;m=g,g=A,T=S}T||(T=cs,_e(x,a,T));let p=Pe(x*2,c),v=e(T,p,m,o+1,r+x),b;if(v===2){let A=M(x),P=C(x)-A;b=n(A,P,!0,o+1,r+x,T)}else b=v&&Hh(x,t,e,n,s,r,o+1);if(b)return!0;S=Yr,_e(_,a,S);let w=Pe(_*2,c),E=e(S,w,g,o+1,r+_),y;if(E===2){let A=M(_),P=C(_)-A;y=n(A,P,!0,o+1,r+_,S)}else y=E&&Hh(_,t,e,n,s,r,o+1);return!!y}}var sa=new U,Xh=new U;function em(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(sa.copy(t).clamp(u.min,u.max),sa.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,sa);let f=t.distanceToSquared(sa);return f<a&&(Xh.copy(sa),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Xh):e.point=Xh.clone(),e.distance=l,e.faceIndex=c,e}var Gl=parseInt("180")>=169,xv=parseInt("180")<=161,Hs=new U,Ws=new U,Xs=new U,Hl=new bt,Wl=new bt,Xl=new bt,nm=new U,im=new U,sm=new U,ra=new U;function yv(i,t,e,n,s,r,o,a){let c;if(r===tn?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==xe,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function _v(i,t,e,n,s,r,o,a,c,l,u){Hs.fromBufferAttribute(t,r),Ws.fromBufferAttribute(t,o),Xs.fromBufferAttribute(t,a);let h=yv(i,Hs,Ws,Xs,ra,c,l,u);if(h){if(n){Hl.fromBufferAttribute(n,r),Wl.fromBufferAttribute(n,o),Xl.fromBufferAttribute(n,a),h.uv=new bt;let d=ln.getInterpolation(ra,Hs,Ws,Xs,Hl,Wl,Xl,h.uv);Gl||(h.uv=d)}if(s){Hl.fromBufferAttribute(s,r),Wl.fromBufferAttribute(s,o),Xl.fromBufferAttribute(s,a),h.uv1=new bt;let d=ln.getInterpolation(ra,Hs,Ws,Xs,Hl,Wl,Xl,h.uv1);Gl||(h.uv1=d),xv&&(h.uv2=h.uv1)}if(e){nm.fromBufferAttribute(e,r),im.fromBufferAttribute(e,o),sm.fromBufferAttribute(e,a),h.normal=new U;let d=ln.getInterpolation(ra,Hs,Ws,Xs,nm,im,sm,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),Gl||(h.normal=d)}let f={a:r,b:o,c:a,normal:new U,materialIndex:0};if(ln.getNormal(Hs,Ws,Xs,f.normal),h.face=f,h.faceIndex=r,Gl){let d=new U;ln.getBarycoord(ra,Hs,Ws,Xs,d),h.barycoord=d}}return h}function Zr(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:x,uv1:_}=i.attributes,m=_v(e,f,d,x,_,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function ve(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function rm(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)Zr(c,t,e,u,r,o,a)}function om(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Zr(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function am(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,ve(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function cm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let _=f*2;if(a[_+15]===65535){let g=o[f+6],T=a[_+14],S=1/0,p=1/0,v=1/0,b=-1/0,w=-1/0,E=-1/0;for(let y=3*g,M=3*(g+T);y<M;y++){let C=n[y],A=s.getX(C),R=s.getY(C),P=s.getZ(C);A<S&&(S=A),A>b&&(b=A),R<p&&(p=R),R>w&&(w=R),P<v&&(v=P),P>E&&(E=P)}return c[f+0]!==S||c[f+1]!==p||c[f+2]!==v||c[f+3]!==b||c[f+4]!==w||c[f+5]!==E?(c[f+0]=S,c[f+1]=p,c[f+2]=v,c[f+3]=b,c[f+4]=w,c[f+5]=E,!0):!1}else{let g=f+8,T=o[f+6],S=g+d,p=T+d,v=x,b=!1,w=!1;t?v||(b=t.has(S),w=t.has(p),v=!b&&!w):(b=!0,w=!0);let E=v||b,y=v||w,M=!1;E&&(M=h(g,d,v));let C=!1;y&&(C=h(T,d,v));let A=M||C;if(A)for(let R=0;R<3;R++){let P=g+R,L=T+R,N=c[P],H=c[P+3],k=c[L],O=c[L+3];c[f+R]=N<k?N:k,c[f+R+3]=H>O?H:O}return A}}}function Xn(i,t,e,n,s){let r,o,a,c,l,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,x=e.origin.x,_=e.origin.y,m=e.origin.z,g=t[i],T=t[i+3],S=t[i+1],p=t[i+3+1],v=t[i+2],b=t[i+3+2];return h>=0?(r=(g-x)*h,o=(T-x)*h):(r=(T-x)*h,o=(g-x)*h),f>=0?(a=(S-_)*f,c=(p-_)*f):(a=(p-_)*f,c=(S-_)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(v-m)*d,u=(b-m)*d):(l=(b-m)*d,u=(v-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function lm(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;Zr(c,t,e,f,r,o,a)}}function um(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Zr(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function hm(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),ve(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function fm(i,t,e,n,s,r,o){re.setBuffer(i._roots[t]),qh(0,i,e,n,s,r,o),re.clearBuffer()}function qh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=re,u=i*2;if(Pe(u,c)){let f=Oe(i,l),d=Ve(u,c);rm(t,e,n,f,d,s,r,o)}else{let f=Je(i);Xn(f,a,n,r,o)&&qh(f,t,e,n,s,r,o);let d=$e(i,l);Xn(d,a,n,r,o)&&qh(d,t,e,n,s,r,o)}}var vv=["x","y","z"];function dm(i,t,e,n,s,r){re.setBuffer(i._roots[t]);let o=Yh(0,i,e,n,s,r);return re.clearBuffer(),o}function Yh(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=re,l=i*2;if(Pe(l,a)){let h=Oe(i,c),f=Ve(l,a);return om(t,e,n,h,f,s,r)}else{let h=Bl(i,c),f=vv[h],x=n.direction[f]>=0,_,m;x?(_=Je(i),m=$e(i,c)):(_=$e(i,c),m=Je(i));let T=Xn(_,o,n,s,r)?Yh(_,t,e,n,s,r):null;if(T){let v=T.point[f];if(x?v<=o[m+h]:v>=o[m+h+3])return T}let p=Xn(m,o,n,s,r)?Yh(m,t,e,n,s,r):null;return T&&p?T.distance<=p.distance?T:p:T||p||null}}var ql=new Ee,Kr=new sn,Jr=new sn,oa=new Ut,pm=new Ne,Yl=new Ne;function mm(i,t,e,n){re.setBuffer(i._roots[t]);let s=Zh(0,i,e,n);return re.clearBuffer(),s}function Zh(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=re,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),pm.set(e.boundingBox.min,e.boundingBox.max,n),s=pm),Pe(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,_=Oe(i,a),m=Ve(c,o);if(oa.copy(n).invert(),e.boundsTree)return _e(i,r,Yl),Yl.matrix.copy(oa),Yl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:T=>Yl.intersectsBox(T),intersectsTriangle:T=>{T.a.applyMatrix4(n),T.b.applyMatrix4(n),T.c.applyMatrix4(n),T.needsUpdate=!0;for(let S=_*3,p=(m+_)*3;S<p;S+=3)if(ve(Jr,S,h,f),Jr.needsUpdate=!0,T.intersectsTriangle(Jr))return!0;return!1}});{let g=Tn(e);for(let T=_*3,S=(m+_)*3;T<S;T+=3){ve(Kr,T,h,f),Kr.a.applyMatrix4(oa),Kr.b.applyMatrix4(oa),Kr.c.applyMatrix4(oa),Kr.needsUpdate=!0;for(let p=0,v=g*3;p<v;p+=3)if(ve(Jr,p,d,x),Jr.needsUpdate=!0,Kr.intersectsTriangle(Jr))return!0}}}else{let u=i+8,h=a[i+6];return _e(u,r,ql),!!(s.intersectsBox(ql)&&Zh(u,t,e,n,s)||(_e(h,r,ql),s.intersectsBox(ql)&&Zh(h,t,e,n,s)))}}var Zl=new Ut,Kh=new Ne,aa=new Ne,Mv=new U,bv=new U,Sv=new U,Tv=new U;function gm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Kh.set(t.boundingBox.min,t.boundingBox.max,e),Kh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=yn.getPrimitive(),d=yn.getPrimitive(),x=Mv,_=bv,m=null,g=null;s&&(m=Sv,g=Tv);let T=1/0,S=null,p=null;return Zl.copy(e).invert(),aa.matrix.copy(Zl),i.shapecast({boundsTraverseOrder:v=>Kh.distanceToBox(v),intersectsBounds:(v,b,w)=>w<T&&w<o?(b&&(aa.min.copy(v.min),aa.max.copy(v.max),aa.needsUpdate=!0),!0):!1,intersectsRange:(v,b)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:E=>aa.distanceToBox(E),intersectsBounds:(E,y,M)=>M<T&&M<o,intersectsRange:(E,y)=>{for(let M=E,C=E+y;M<C;M++){ve(d,3*M,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let A=v,R=v+b;A<R;A++){ve(f,3*A,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,x,m);if(P<T&&(_.copy(x),g&&g.copy(m),T=P,S=A,p=M),P<r)return!0}}}});{let w=Tn(t);for(let E=0,y=w;E<y;E++){ve(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=v,C=v+b;M<C;M++){ve(f,3*M,l,c),f.needsUpdate=!0;let A=f.distanceToTriangle(d,x,m);if(A<T&&(_.copy(x),g&&g.copy(m),T=A,S=M,p=E),A<r)return!0}}}}}),yn.releasePrimitive(f),yn.releasePrimitive(d),T===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=T,n.faceIndex=S,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(Zl),_.applyMatrix4(Zl),s.distance=_.sub(s.point).length(),s.faceIndex=p),n)}function xm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let _=f*2;if(a[_+15]===65535){let g=o[f+6],T=a[_+14],S=1/0,p=1/0,v=1/0,b=-1/0,w=-1/0,E=-1/0;for(let y=g,M=g+T;y<M;y++){let C=3*i.resolveTriangleIndex(y);for(let A=0;A<3;A++){let R=C+A;R=n?n[R]:R;let P=s.getX(R),L=s.getY(R),N=s.getZ(R);P<S&&(S=P),P>b&&(b=P),L<p&&(p=L),L>w&&(w=L),N<v&&(v=N),N>E&&(E=N)}}return c[f+0]!==S||c[f+1]!==p||c[f+2]!==v||c[f+3]!==b||c[f+4]!==w||c[f+5]!==E?(c[f+0]=S,c[f+1]=p,c[f+2]=v,c[f+3]=b,c[f+4]=w,c[f+5]=E,!0):!1}else{let g=f+8,T=o[f+6],S=g+d,p=T+d,v=x,b=!1,w=!1;t?v||(b=t.has(S),w=t.has(p),v=!b&&!w):(b=!0,w=!0);let E=v||b,y=v||w,M=!1;E&&(M=h(g,d,v));let C=!1;y&&(C=h(T,d,v));let A=M||C;if(A)for(let R=0;R<3;R++){let P=g+R,L=T+R,N=c[P],H=c[P+3],k=c[L],O=c[L+3];c[f+R]=N<k?N:k,c[f+R+3]=H>O?H:O}return A}}}function ym(i,t,e,n,s,r,o){re.setBuffer(i._roots[t]),Jh(0,i,e,n,s,r,o),re.clearBuffer()}function Jh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=re,u=i*2;if(Pe(u,c)){let f=Oe(i,l),d=Ve(u,c);lm(t,e,n,f,d,s,r,o)}else{let f=Je(i);Xn(f,a,n,r,o)&&Jh(f,t,e,n,s,r,o);let d=$e(i,l);Xn(d,a,n,r,o)&&Jh(d,t,e,n,s,r,o)}}var wv=["x","y","z"];function _m(i,t,e,n,s,r){re.setBuffer(i._roots[t]);let o=$h(0,i,e,n,s,r);return re.clearBuffer(),o}function $h(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=re,l=i*2;if(Pe(l,a)){let h=Oe(i,c),f=Ve(l,a);return um(t,e,n,h,f,s,r)}else{let h=Bl(i,c),f=wv[h],x=n.direction[f]>=0,_,m;x?(_=Je(i),m=$e(i,c)):(_=$e(i,c),m=Je(i));let T=Xn(_,o,n,s,r)?$h(_,t,e,n,s,r):null;if(T){let v=T.point[f];if(x?v<=o[m+h]:v>=o[m+h+3])return T}let p=Xn(m,o,n,s,r)?$h(m,t,e,n,s,r):null;return T&&p?T.distance<=p.distance?T:p:T||p||null}}var Kl=new Ee,$r=new sn,jr=new sn,ca=new Ut,vm=new Ne,Jl=new Ne;function Mm(i,t,e,n){re.setBuffer(i._roots[t]);let s=jh(0,i,e,n);return re.clearBuffer(),s}function jh(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=re,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),vm.set(e.boundingBox.min,e.boundingBox.max,n),s=vm),Pe(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,_=Oe(i,a),m=Ve(c,o);if(ca.copy(n).invert(),e.boundsTree)return _e(i,r,Jl),Jl.matrix.copy(ca),Jl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:T=>Jl.intersectsBox(T),intersectsTriangle:T=>{T.a.applyMatrix4(n),T.b.applyMatrix4(n),T.c.applyMatrix4(n),T.needsUpdate=!0;for(let S=_,p=m+_;S<p;S++)if(ve(jr,3*t.resolveTriangleIndex(S),h,f),jr.needsUpdate=!0,T.intersectsTriangle(jr))return!0;return!1}});{let g=Tn(e);for(let T=_,S=m+_;T<S;T++){let p=t.resolveTriangleIndex(T);ve($r,3*p,h,f),$r.a.applyMatrix4(ca),$r.b.applyMatrix4(ca),$r.c.applyMatrix4(ca),$r.needsUpdate=!0;for(let v=0,b=g*3;v<b;v+=3)if(ve(jr,v,d,x),jr.needsUpdate=!0,$r.intersectsTriangle(jr))return!0}}}else{let u=i+8,h=a[i+6];return _e(u,r,Kl),!!(s.intersectsBox(Kl)&&jh(u,t,e,n,s)||(_e(h,r,Kl),s.intersectsBox(Kl)&&jh(h,t,e,n,s)))}}var $l=new Ut,Qh=new Ne,la=new Ne,Av=new U,Ev=new U,Cv=new U,Rv=new U;function bm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Qh.set(t.boundingBox.min,t.boundingBox.max,e),Qh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=yn.getPrimitive(),d=yn.getPrimitive(),x=Av,_=Ev,m=null,g=null;s&&(m=Cv,g=Rv);let T=1/0,S=null,p=null;return $l.copy(e).invert(),la.matrix.copy($l),i.shapecast({boundsTraverseOrder:v=>Qh.distanceToBox(v),intersectsBounds:(v,b,w)=>w<T&&w<o?(b&&(la.min.copy(v.min),la.max.copy(v.max),la.needsUpdate=!0),!0):!1,intersectsRange:(v,b)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:E=>la.distanceToBox(E),intersectsBounds:(E,y,M)=>M<T&&M<o,intersectsRange:(E,y)=>{for(let M=E,C=E+y;M<C;M++){let A=w.resolveTriangleIndex(M);ve(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=v,P=v+b;R<P;R++){let L=i.resolveTriangleIndex(R);ve(f,3*L,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,x,m);if(N<T&&(_.copy(x),g&&g.copy(m),T=N,S=R,p=M),N<r)return!0}}}})}else{let w=Tn(t);for(let E=0,y=w;E<y;E++){ve(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=v,C=v+b;M<C;M++){let A=i.resolveTriangleIndex(M);ve(f,3*A,l,c),f.needsUpdate=!0;let R=f.distanceToTriangle(d,x,m);if(R<T&&(_.copy(x),g&&g.copy(m),T=R,S=M,p=E),R<r)return!0}}}}}),yn.releasePrimitive(f),yn.releasePrimitive(d),T===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=T,n.faceIndex=S,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4($l),_.applyMatrix4($l),s.distance=_.sub(s.point).length(),s.faceIndex=p),n)}function Sm(){return typeof SharedArrayBuffer<"u"}var ua=new re.constructor,jl=new re.constructor,ls=new as(()=>new Ee),Qr=new Ee,to=new Ee,tf=new Ee,ef=new Ee,nf=!1;function Tm(i,t,e,n){if(nf)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");nf=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new Ut().copy(e).invert();for(let u=0,h=s.length;u<h;u++){ua.setBuffer(s[u]),c=0;let f=ls.getPrimitive();_e(0,ua.float32Array,f),f.applyMatrix4(l);for(let d=0,x=r.length;d<x&&(jl.setBuffer(r[d]),o=si(0,0,e,l,n,a,c,0,0,f),jl.clearBuffer(),c+=r[d].length,!o);d++);if(ls.releasePrimitive(f),ua.clearBuffer(),a+=s[u].length,o)break}return nf=!1,o}function si(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=jl,f=ua):(h=ua,f=jl);let d=h.float32Array,x=h.uint32Array,_=h.uint16Array,m=f.float32Array,g=f.uint32Array,T=f.uint16Array,S=i*2,p=t*2,v=Pe(S,_),b=Pe(p,T),w=!1;if(b&&v)u?w=s(Oe(t,g),Ve(t*2,T),Oe(i,x),Ve(i*2,_),c,o+t,a,r+i):w=s(Oe(i,x),Ve(i*2,_),Oe(t,g),Ve(t*2,T),a,r+i,c,o+t);else if(b){let E=ls.getPrimitive();_e(t,m,E),E.applyMatrix4(e);let y=Je(i),M=$e(i,x);_e(y,d,Qr),_e(M,d,to);let C=E.intersectsBox(Qr),A=E.intersectsBox(to);w=C&&si(t,y,n,e,s,o,r,c,a+1,E,!u)||A&&si(t,M,n,e,s,o,r,c,a+1,E,!u),ls.releasePrimitive(E)}else{let E=Je(t),y=$e(t,g);_e(E,m,tf),_e(y,m,ef);let M=l.intersectsBox(tf),C=l.intersectsBox(ef);if(M&&C)w=si(i,E,e,n,s,r,o,a,c+1,l,u)||si(i,y,e,n,s,r,o,a,c+1,l,u);else if(M)if(v)w=si(i,E,e,n,s,r,o,a,c+1,l,u);else{let A=ls.getPrimitive();A.copy(tf).applyMatrix4(e);let R=Je(i),P=$e(i,x);_e(R,d,Qr),_e(P,d,to);let L=A.intersectsBox(Qr),N=A.intersectsBox(to);w=L&&si(E,R,n,e,s,o,r,c,a+1,A,!u)||N&&si(E,P,n,e,s,o,r,c,a+1,A,!u),ls.releasePrimitive(A)}else if(C)if(v)w=si(i,y,e,n,s,r,o,a,c+1,l,u);else{let A=ls.getPrimitive();A.copy(ef).applyMatrix4(e);let R=Je(i),P=$e(i,x);_e(R,d,Qr),_e(P,d,to);let L=A.intersectsBox(Qr),N=A.intersectsBox(to);w=L&&si(y,R,n,e,s,o,r,c,a+1,A,!u)||N&&si(y,P,n,e,s,o,r,c,a+1,A,!u),ls.releasePrimitive(A)}}return w}var Ql=new Ne,wm=new Ee,Iv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ha=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Ul]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new ee(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Iv,[Ul]:!1},e),e.useSharedArrayBuffer&&!Sm())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Ul]||($p(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ee))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?xm:cm)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];t(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(t,e=On,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,h=c?e.side:e,f=this.indirect?ym:fm;for(let d=0,x=r.length;d<x;d++){let _=l?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,_,t,a,n,s),l){let g=u[d].materialIndex;for(let T=m,S=a.length;T<S;T++)a[T].face.materialIndex=g}}return a}raycastFirst(t,e=On,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,h=a?e.side:e,f=this.indirect?_m:dm;for(let d=0,x=r.length;d<x;d++){let _=c?e[u[d].materialIndex].side:h,m=f(this,d,_,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Mm:mm;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=yn.getPrimitive(),n=this.indirect?hm:am,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,x,_,m)=>h(f,d,x,_,m)?!0:n(f,d,this,a,x,_,e)}else o||(a?o=(h,f,d,x)=>n(h,f,this,a,d,x,e):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=tm(this,h,r,o,s,l),c)break;l+=d.byteLength}return yn.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=yn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?x=>{let _=this.resolveTriangleIndex(x);ve(o,_*3,a,c)}:x=>{ve(o,x*3,a,c)},u=yn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?x=>{let _=t.resolveTriangleIndex(x);ve(u,_*3,h,f)}:x=>{ve(u,x*3,h,f)};if(r){let x=(_,m,g,T,S,p,v,b)=>{for(let w=g,E=g+T;w<E;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let y=_,M=_+m;y<M;y++)if(l(y),o.needsUpdate=!0,r(o,u,y,w,S,p,v,b))return!0}return!1};if(s){let _=s;s=function(m,g,T,S,p,v,b,w){return _(m,g,T,S,p,v,b,w)?!0:x(m,g,T,S,p,v,b,w)}}else s=x}return Tm(this,t,e,s)}intersectsBox(t,e){return Ql.set(t.min,t.max,e),Ql.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ql.intersectsBox(n),intersectsTriangle:n=>Ql.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?bm:gm)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return em(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{_e(0,new Float32Array(n),wm),t.union(wm)}),t}};var Am=`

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
`;var Em=`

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
`;var Qw=`
	${Am}
	${Em}
`;var Dv=(...i)=>new U(...i),Cm=i=>Math.atan2(Math.sin(i),Math.cos(i)),fa=(i,t)=>i*i+t*t<449.9**2,qs=.76;function Rm(i,t){let e=new Float32Array(3*i.reduce((f,d)=>f+d.attributes.position.count,0)),n=new Uint32Array(i.reduce((f,d)=>f+d.index.count,0)),s=0,r=0;for(let f of i){let d=f.attributes.position;for(let x=0;x<d.count;x++){let _=3*(s+x);e[_]=d.getX(x),e[_+1]=d.getY(x)-t,e[_+2]=d.getZ(x)}for(let x of f.index.array)n[r++]=s+x;s+=d.count}let o=new se;o.setAttribute("position",new ee(e,3)),o.setIndex(new ee(n,1));let a=new ha(o),c=new Ki;function l(f,d,x,_,m,g,T){c.origin.set(f,d,x),c.direction.set(_,m,g).normalize();let S=a.raycastFirst(c,xe,.001,T);return S&&S.face.normal.dot(c.direction)>0&&S.face.normal.negate(),S}function u(f,d,x){let _=l(f,x,d,0,-1,0,x+.1);return _&&_.face.normal.y>.58?Math.max(0,_.point.y):0}function h(f,d,x,_,m,g){let T=l(f,d,x,_,0,m,g);return!T||Math.abs(T.face.normal.y)>.62?null:(T.n=T.face.normal.clone().setY(0).normalize(),T)}return{cast:l,floor:u,facade:h}}function Im(i,t,e,n){let{cast:s,floor:r,facade:o}=t;function a(){Object.assign(i,{mode:"walk",y:0,vy:0,vx:0,vz:0,lock:0,normal:Dv(),boost:0,brake:!1,gripAngle:0,ledge:null,bank:0})}function c(_){let m=_.n;return fa(_.point.x+m.x*qs,_.point.z+m.z*qs)?(i.x=_.point.x+m.x*qs,i.z=_.point.z+m.z*qs,i.normal.copy(m),i.y=Math.max(.88,i.y+.48),i.vy=i.vx=i.vz=i.boost=i.gripAngle=0,i.mode="climb",i.yaw=Math.atan2(-m.x,m.z),i.pitch=.06,!0):!1}function l(_){let m=i.normal;i.mode="air",i.lock=.45,i.vy=_?5.3:0,i.vx=m.x*(_?6:1.9),i.vz=m.z*(_?6:1.9),i.yaw=Math.atan2(m.x,-m.z),i.y=Math.max(0,i.y-.42)}function u(_,m,g){if(m){i.mode==="climb"?l(!1):i.mode==="glide"&&(i.mode="air");return}_&&(i.mode==="walk"?(i.mode="air",i.vy=5.2):i.mode==="air"?i.mode="glide":i.mode==="climb"&&(g<-.35?l(!0):i.boost<=0&&(i.boost=.34)))}function h(_,m,g,T){let S=i.normal,p=S.z,v=-S.x,b=m*T*.68,w=g*T+(i.boost>0?9:0);if(i.boost=Math.max(0,i.boost-_),Math.abs(b)+Math.abs(w)<.01)return;let E=i.x+p*b*_,y=i.z+v*b*_,M=i.y+w*_;if(!fa(E,y))return;if(w<0&&M<=.88){i.y=0,i.mode="walk",i.lock=.38;return}if(w<0){let A=r(E,y,i.y+.1);if(A>0&&M<A+.86){i.y=A,i.mode="walk",i.lock=.3;return}}let C=o(E,M,y,-S.x,-S.z,1.26);if(C&&S.dot(C.n)>.55){let A=C.point.x+C.n.x*qs,R=C.point.z+C.n.z*qs;if(!fa(A,R))return;i.x=A,i.z=R,i.y=M,i.gripAngle+=Cm(Math.atan2(b,w)-i.gripAngle)*Math.min(1,_*11),i.yaw+=Cm(Math.atan2(-C.n.x,C.n.z)-Math.atan2(-S.x,S.z)),S.copy(C.n);return}if(!(w<=0))for(let A of[1.85,1.45,2.3,1.04,.92]){let R=i.x-S.x*A,P=i.z-S.z*A;if(!fa(R,P))continue;let L=r(R,P,M+1.1);if(!(L<.5||Math.abs(L-M)>1.05)&&![-.25,.25].some(N=>Math.abs(r(R+N*p,P+N*v,L+.3)-L)>.35)&&!s(R,L+.05,P,0,1,0,1.15)){i.mode="mantle",i.ledge={x:i.x,y:i.y,z:i.z,px:R,pz:P,top:L,t:0},i.boost=0;return}}}function f(_){let m=i.ledge,g=m.t=Math.min(1,m.t+_/.53),T=$t.smoothstep(g,.26,1);i.x=$t.lerp(m.x,m.px,T),i.z=$t.lerp(m.z,m.pz,T),i.y=$t.lerp(m.y,m.top,g)+.86*Math.sin(Math.PI*g),i.heading=Math.atan2(i.normal.z,-i.normal.x),g>=1&&(i.mode="walk",i.pitch=.29,i.lock=.1,i.brake=!0,i.vx=i.vz=0)}function d(_,m,g,T){if(i.lock=Math.max(0,i.lock-_),i.mode==="mantle"){f(_);return}if(i.mode==="climb"){h(_,m,g,3.8+T*.61);return}if(i.brake&&i.mode==="walk"&&g>.15)return;i.brake=!1;let S=i.mode==="glide",p=i.mode==="walk";S&&(i.yaw+=m*_*1.65),i.bank=$t.damp(i.bank,S?-m*.32:0,6,_);let v=Math.sin(i.yaw),b=Math.cos(i.yaw),w=S?v*(10.5+3*g):T*(m*b+g*v),E=S?-b*(10.5+3*g):T*(m*v-g*b),y=p?1:1-Math.exp(-_*(i.lock>0?1.6:S?7:9));i.vx+=(w-i.vx)*y,i.vz+=(E-i.vz)*y;let M=Math.hypot(i.vx,i.vz),C=i.vx*_,A=i.vz*_;if(M>.01){let N=i.vx/M,H=i.vz/M,k=o(i.x,i.y+.52,i.z,N,H,qs+M*_+.23);if(k){let O=-(N*k.n.x+H*k.n.z);if(!i.lock&&O>.32&&(S||g>.12||p)&&c(k))return;O>0&&(C+=k.n.x*O*M*_,A+=k.n.z*O*M*_)}}if(p&&i.y===0){e(C,A);return}let R=i.x+C,P=i.z+A;fa(R,P)&&(i.y>1.15||n(R,P,.34))&&(i.x=R,i.z=P),S?i.vy=i.vy<-1.65?$t.damp(i.vy,-1.65,12,_):Math.max(-1.65,i.vy-10.5*_):p||(i.vy=Math.max(-27,i.vy-10.5*_));let L=r(i.x,i.z,i.y+(p?.38:.08));if(p&&i.y-L>.44){i.mode="air",i.vy=0;return}!p&&i.vy>0&&s(i.x,i.y+.93,i.z,0,1,0,.14+i.vy*_)&&(i.vy=0),i.y+=i.vy*_,(p||i.y<=L&&i.vy<=0)&&(i.y=L,i.vy=0,i.mode="walk")}function x(_,m,g,T,S,p){let v=Math.max(1,Math.hypot(m,g));u(S,p,g);let b=Math.ceil(_*100);for(let w=0;w<b;w++)d(_/b,m/v,g/v,T)}return a(),{reset:a,update:x}}function Pm(i){let t=new de,e=new se,n=10,s=16,r=4,o=s*r,a=n+1,c=Array.from({length:(o+1)*a},()=>new U),l=[14707015,16762752,16771001,16762752,16762752,14707015,16771001,2515310].map(M=>new Pt(M)),u=[],h=[],f=[];for(let M=0;M<s;M++){let C=l[M<8?7-M:M-8];for(let A=0;A<=r;A++)for(let R=0;R<=n;R++){let P=f.length;f.push((M*r+A)*a+R);let L=(A===0||A===r?.86:1)*(R===n?.81:1);u.push(C.r*L,C.g*L,C.b*L),A<r&&R<n&&h.push(P,P+1,P+a,P+1,P+a+1,P+a)}}let d=new Xt(new Float32Array(f.length*3),3).setUsage(vl);e.setIndex(h),e.setAttribute("position",d),e.setAttribute("color",new Xt(u,3));let x=new Ge({vertexColors:!0,side:xe,roughness:.8});x.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += .21 * diffuseColor.rgb;")};let _=new Ot(e,x);_.frustumCulled=!1,t.add(_);let m=new Qn(new Ze(1,1,1,7),new Ge({color:2699329}),o+9*n+8);m.instanceMatrix.setUsage(vl),m.frustumCulled=!1,t.add(m);let g=new U,T=new U,S=new U(0,1,0),p=new pn,v=new Ut,b=new U,w=0;function E(M,C,A){g.lerpVectors(M,C,.5),T.subVectors(C,M),b.set(A,T.length(),A),p.setFromUnitVectors(S,T.normalize()),m.setMatrixAt(w++,v.compose(g,p,b))}let y=new U;return t.userData.open=0,t.userData.update=(M,C,A)=>{if(t.visible=M>0,t.userData.open=M,!t.visible)return;let R=1-(1-M)**3,P=M*(1+.11*Math.sin(Math.PI*M));for(let L=0;L<=o;L++){let N=2*L/o-1,H=Math.abs(N),k=.045*Math.sin(L*Math.PI/r)**2;for(let O=0;O<=n;O++){let W=O/n,F=Math.sin(W*Math.PI),V=.026*Math.sin(C*6.7-3.2*W+N*2.1)+.014*Math.sin(C*11-4*H);c[L*a+O].set(-.09+(.82-.55*H-(1.35-.67*H)*W)*R-.23*H*(1-M),.79+.76*R-.55*H*H*P+(.15+k)*F*M+H*M*(V*(.45+W)-.16*A*N),N*(.052+2.188*P))}}for(let L=0;L<f.length;L++){let N=c[f[L]];d.setXYZ(L,N.x,N.y,N.z)}d.needsUpdate=!0,e.computeVertexNormals(),w=0;for(let L=0;L<o;L++)E(c[L*a],c[(L+1)*a],.019*R);for(let L=0;L<=o;L+=8)for(let N=0;N<n;N++){let H=L*a+N;E(c[H],c[H+1],.008*R)}for(let L of[-1,1])for(let N of[0,n])for(let H of[8,28])y.set(N?-.24:.23,.62,.185*L),E(y,c[(32+L*H)*a+N],.009*R);m.instanceMatrix.needsUpdate=!0},i.add(t),t.visible=!1,t}async function Dm(){let i=await fetch("city-7af5f95487a4.bin");if(!i.ok)throw Error("city "+i.status);let t=new Uint8Array(12175261),e=i.body.getReader(),n=document.getElementById("loading"),s=0;for(;;){let{done:c,value:l}=await e.read();if(c)break;t.set(l,s),s+=l.length,n.textContent="\u6E0B\u8C37\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u3000"+Math.floor(100*s/t.length)+"%"}if(s!==t.length)throw Error("incomplete city");let r=new DataView(t.buffer);s=0;function o(){let c=r.getUint32(s,!0);s+=4;let l=s;if(s+=c,s>t.length)throw Error("bad tile");return c?t.subarray(l,s):null}let a=[];for(;s<t.length;)a.push([o(),o(),o()]);return[a,null,null,"ground.png"]}async function Lm(i,t){let e=URL.createObjectURL(new Blob([t],{type:"image/webp"}));try{return await i.loadAsync(e)}finally{URL.revokeObjectURL(e)}}function Um(){let i=(...O)=>new U(...O),t=O=>new Pt(O),e=new de,n=[],s=new Map,r=(O,W,F,V,Y)=>{let Q=new de;return Q.position.set(F,V,Y),Q.name=W,O.add(Q),Q},o=r(e,"head",.389,.817,0),a=new Ge({vertexColors:!0,roughness:.94,side:xe}),c=new Ge({vertexColors:!0,roughness:1,side:xe});c.onBeforeCompile=O=>{O.fragmentShader=O.fragmentShader.replace("#include <normal_fragment_begin>",Yt.normal_fragment_begin.replace("normal *= faceDirection;",""))};let l=(O,W=.65,F=0)=>new Ge({color:O,roughness:W,metalness:F}),u=l(1445655,.33),h=l(6762774,.23),f=l(2103581,.46),d=l(11343660),x=l(16166723,.3,.55),_=l(12477546),m=t(16772564),g=t(11162665),T=t(13533502),S=t(7943452),p=8231,v=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,b=(O,W,F)=>$t.smoothstep(O,W,F);function w(O,W,F,V=0,Y=0,Q=0){let nt=new Ot(W,F);return nt.position.set(V,Y,Q),O.add(nt),nt}function E(O,W,F,V,Y,Q,nt,G,J=0){let st=w(O,new ui(1,24,16),W,F,V,Y);return st.scale.set(Q,nt,G),st.rotation.z=J,st}function y(O,W,F,V){return w(O,new Es(new Ii(F.map(Y=>i(...Y))),24,V,8),W)}function M(O,W,F,V=.012,Y=i(-1,-.5,0),Q=1){let nt=new Ii(W.map(([I,K,,,it=0])=>i(K,I,it)),!1,"catmullrom",.4),G=new Ii(W.map(([,,I,K])=>i(I,0,K)),!1,"catmullrom",.4),J=O.name!=="tail_01",st=[],ft=[],dt=[],vt=J?44:32,Vt=W.length*(J?5:4);for(let I=0;I<=Vt;I++){let K=nt.getPoint(I/Vt),it=G.getPoint(I/Vt);for(let ot=0;ot<vt;ot++){let et=ot*Math.PI*2/vt,Et=K.x+Math.cos(et)*it.x,ct=K.z+Math.sin(et)*it.z;st.push(Et,K.y,ct);let Mt=(typeof F=="function"?F(Et,K.y,ct):F).clone().multiplyScalar(.94+.12*v());if(ft.push(Mt.r,Mt.g,Mt.b),I<Vt){let wt=I*vt+ot,at=I*vt+(ot+1)%vt;dt.push(wt,wt+vt,at,at,wt+vt,at+vt)}}}let z=new se;z.setIndex(dt),z.setAttribute("position",new Xt(st,3)),z.setAttribute("color",new Xt(ft,3)),z.computeVertexNormals(),s.has(O)||s.set(O,{skin:[],v:[],n:[],c:[]});let jt=s.get(O);if(jt.skin.push(z),!V)return;let Lt=z.attributes.position,Dt=z.attributes.normal,mt=i(),le=i(),St=i(),Gt=i(),me=i(),Me=i(),B=i();for(let I=0;I<dt.length;I+=3){let K=dt[I],it=dt[I+1],ot=dt[I+2];mt.fromBufferAttribute(Lt,K),le.fromBufferAttribute(Lt,it).sub(mt),St.fromBufferAttribute(Lt,ot).sub(mt);let et=Math.floor(le.clone().cross(St).length()*5200*Q+v());for(let Et=0;Et<et;Et++){let ct=v(),Mt=v();ct+Mt>1&&(ct=1-ct,Mt=1-Mt),Gt.copy(mt).addScaledVector(le,ct).addScaledVector(St,Mt),me.fromBufferAttribute(Dt,K).multiplyScalar(1-ct-Mt),me.addScaledVector(B.fromBufferAttribute(Dt,it),ct).addScaledVector(B.fromBufferAttribute(Dt,ot),Mt).normalize();let wt=typeof Y=="function"?Y(Gt):Y;Me.copy(wt).addScaledVector(me,-wt.dot(me)).normalize().multiplyScalar(.8).addScaledVector(me,.48+v()*.52),B.crossVectors(me,Me).normalize().multiplyScalar(.001+.0026*v()),Me.add(i(v()-.5,v()-.5,v()-.5).multiplyScalar(.5)).multiplyScalar(V*(.6+.86*v()));let at=new Pt().fromArray(ft,K*3).multiplyScalar(.78+.39*v());for(let yt of[-1,1,0]){let Ft=yt===0,Ct=Gt.clone().addScaledVector(B,yt).addScaledVector(Me,Ft?1:-.09);jt.v.push(Ct.x,Ct.y,Ct.z),jt.n.push(me.x,me.y,me.z);let gt=Ft?1.22:1;jt.c.push(at.r*gt,at.g*gt,at.b*gt)}}}}function C(O,W,F,V,Y,Q,nt,G,J=.009,st){M(O,Array.from({length:9},(ft,dt)=>{let vt=dt*Math.PI/8;return[V-nt*Math.cos(vt),F,Q*Math.sin(vt),G*Math.sin(vt),Y]}),W,J,st)}M(e,[[.316,.203,.01,.01],[.36,.145,.23,.122],[.414,.032,.417,.159],[.5,-.01,.502,.198],[.635,-.006,.513,.205],[.73,-.01,.46,.172],[.77,.04,.32,.08],[.79,.21,.01,0]],(O,W,F)=>T.clone().lerp(g,b(W,.45,.7)).lerp(S,.48*b(W,.65,.78)).lerp(m,1-b(W,.41+.28*O,.485+.24*O)),.021),M(e,[[.35,.32,.03,.02],[.45,.3,.124,.126],[.62,.305,.185,.208],[.75,.316,.193,.211],[.87,.372,.17,.184],[.98,.425,.125,.144],[1.035,.46,.01,.01]],(O,W,F)=>T.clone().lerp(g,.55).lerp(m,b(O,.296+.31*(W-.6),.38+.33*(W-.6))),.029,i(-.4,-1,0)),M(o,[[-.055,.095,.024,.02],[-.026,.087,.123,.116],[.028,.084,.178,.189],[.098,.082,.197,.21],[.174,.075,.19,.197],[.237,.068,.155,.163],[.274,.064,.117,.126],[.298,.062,.012,.012]],(O,W,F)=>T.clone().lerp(g,.56*b(W,.055,.264)).lerp(m,(1-b(W,.035+.37*Math.abs(F),.078+.36*Math.abs(F)))*b(O,-.063,.094)),.016,O=>i(-.6,-.7,O.z*4),2);for(let O of[-1,1]){let W=r(o,O>0?"ear_l":"ear_r",.046,.202,O*.124);M(W,[[0,0,.074,.086],[.062,.001,.064,.079,.012*O],[.137,.014,.045,.056,.025*O],[.202,.035,.022,.025,.039*O],[.218,.039,.002,.002,.039*O]],(V,Y,Q)=>g.clone().lerp(S,b(Y,.1,.22)*.82),.009,i(-.2,1,O*.35),2),M(W,[[.061,.063,.005,.035,.012*O],[.089,.062,.009,.049,.016*O],[.16,.054,.009,.025,.031*O],[.196,.053,.002,.002,.039*O]],t(7815223),.005,i(0,1,0));let F=r(o,"eye",.234,.147,.106*O);F.rotation.y=-O*.54,n.push(F),E(F,u,0,0,0,.023,.024,.036).rotation.x=-O*.22,E(F,h,.012,0,0,.014,.019,.023),E(F,u,.018,.002,0,.011,.017,.018),E(F,new Jt({color:16775662}),.028,.01,-.005,.005,.005,.005),C(o,m,.218,.193,O*.102,.022,.012,.031,.005),C(o,m,.273,.067,.046*O,.088,.057,.068,.006),y(o,u,[[.352,.046,0],[.34,.026,.062*O],[.301,.021,.098*O],[.25,.04,.119*O]],.005)}C(o,m,.288,.009,0,.071,.028,.084,.005),E(o,u,.317,.022,0,.043,.014,.072),E(o,_,.345,.009,0,.029,.012,.035,-.43),C(o,T,.266,.116,0,.072,.046,.06,.005),E(o,f,.35,.099,0,.044,.035,.057,-.14);for(let O of[-1,1])E(o,u,.387,.103,O*.024,.009,.009,.012);y(o,f,[[.382,.087,0],[.367,.066,0],[.356,.043,0]],.003);let A=r(e,"collar",.35,.784,0);A.rotation.z=-.38;for(let[O,W,F]of[[0,.032,d],[-.026,.008,x],[.026,.008,x]]){let V=w(A,new Ar(.201,W,12,48),F,0,O,0);V.rotation.x=Math.PI/2,V.scale.x=.96}E(A,x,.21,-.054,0,.012,.05,.047);for(let O of[-1,1]){for(let W=0;W<3;W++)E(A,x,(W-1)*.067,0,O*(W===1?.231:.219),.009,.009,.007);for(let W=0;W<3;W++)y(o,l(7619368),[[.326,.074-W*.011,.088*O],[.305,.069-W*.014,.127*O],[.267,.06-W*.017,.162*O]],72e-5)}let R=l(4533553,.87),P=w(A,new Ar(.036,.004,6,24),d,.222,-.054,0);P.rotation.y=Math.PI/2;for(let O of[-1,1])for(let W of[!0,!1]){let F=(W?"f":"h")+(O>0?"l":"r"),V=r(e,F+"_upper",W?.297:-.326,.585,O*.127),Y=r(V,F+"_lower",W?-.027:.038,-.265,0),Q=r(Y,F+"_paw",W?.034:-.076,-.263,0);M(V,W?[[-.306,-.025,.03,.031],[-.26,-.027,.062,.059],[-.162,-.043,.084,.075],[-.024,0,.123,.095],[.086,-.013,.101,.068],[.14,-.03,.01,.01]]:[[-.31,.03,.035,.04],[-.26,.038,.084,.066],[-.14,.013,.138,.097],[.005,-.012,.164,.112],[.102,-.008,.132,.084],[.17,0,.01,.01]],(G,J)=>T.clone().lerp(m,1-b(J,-.27,-.155)).lerp(g,b(J,-.08,.14)),.013,i(-.2,-1,0)),C(V,W?T:g,-.018,.009,O*.039,W?.106:.135,W?.103:.122,.069,.014,i(-.46,-1,O*.1));let nt=W?.034:-.076;M(Y,[[-.29,nt,.025,.024],[-.241,nt,.045,.044],[-.142,W?.012:-.077,.047,.047],[-.105,W?.01:-.07,.051,.05],[-.03,0,.06,.057],[.044,0,.03,.03]],m,.008,i(0,-1,0)),C(Q,m,.019,-.008,0,.079,.047,.061,.004),E(Q,R,.013,-.049,0,.036,.008,.038);for(let G=-1;G<=1;G++){let J=.078-.012*Math.abs(G);E(Q,l(16573630),J,-.025,G*.033,.04,.028,.022),E(Q,R,J,-.051,G*.033,.018,.005,.013)}}let L=r(e,"tail_01",-.392,.62,0),N=new Ii([i(0,0,0),i(-.146,.125,.022),i(-.129,.28,.085),i(-.026,.374,.142),i(.091,.345,.179),i(.146,.236,.208),i(.097,.168,.222),i(.036,.205,.231)]);for(let O=0;O<24;O++){let W=O/23,F=N.getPoint(W),V=(.071+.019*Math.sin(W*3.14))*(1-.55*b(W,.78,1));C(L,(Y,Q,nt)=>T.clone().lerp(m,Math.max(b(W,.46,.93),1-b(Y,F.x-.06,F.x+.02))),F.x,F.y,F.z,V,V,V*.88,.02,N.getTangent(W))}for(let[O,W]of s){if(w(O,en(W.skin),a),!W.v.length)continue;let F=new se;for(let[V,Y]of[["position",W.v],["color",W.c],["normal",W.n]])F.setAttribute(V,new Xt(Y,3));w(O,F,c)}let H=e.getObjectByName("ear_l"),k=e.getObjectByName("ear_r");return e.userData.animate=(O,W,F=0,V=0)=>{let Y=1-.95*Math.pow(Math.max(0,Math.sin(O*1.77)),240);for(let Q of n)Q.scale.y=Y;o.position.y=.817+.006*Math.sin(O*2.4)*(1-W),o.position.x=.389+.029*F,o.position.y-=.023*V,k.rotation.x=-.075*Math.sin(O*3+.62)**9,H.rotation.z=F*(.49+.053*Math.sin(16*O))-.14*V,k.rotation.z=F*(.47+.061*Math.sin(15.2*O+.8))-.14*V},e}var Lv=[[-34.9,-30.6,-58.5,-53.8,20.9],[-36.7,-49.7,-31.3,-44.2,8.9],[-40.4,-51.9,-37.6,-48.7,10.3],[-52.7,-64.4,-41,-53.1,14.9],[-70.6,-58.5,-83.7,-61.5,11.7],[-73.2,-71.5,-69.6,-71,20.6],[-76.2,-72,-73.2,-71.5,17.5],[-79.7,-73.1,-76.5,-71.8,14.4],[-83.7,-61.4,-88,-62.1,7.4],[-84.9,-74.5,-80.2,-72.7,10.8],[-88,-62.3,-94.4,-63.8,15.7],[-95.3,-63.9,-101,-65.4,14.8],[-99.6,-75.1,-94.4,-74.1,14.5],[-101,-65.4,-104.2,-65.8,14.8],[-104.2,-65.8,-106.3,-65,14.8],[-105.2,-77.1,-99.5,-75.8,14.5],[-115.8,-69.7,-130.7,-75,16.8],[-127.3,-86.1,-120.3,-83.2,16.3],[-135.1,-77.7,-142.5,-81.3,15.5],[-138.3,-90.2,-127.8,-86,15.2],[-143.3,-81.4,-152.6,-85.5,15],[-148.4,-94.3,-138.5,-90.4,15.9],[-152.4,-96.6,-149,-95.2,4.7],[-157.1,-86.7,-170,-92.7,24.4],[-159.6,-99.9,-152.6,-97.1,15.1],[-164,-101.6,-160.6,-100.1,20.9],[-181,-108.4,-175.3,-110,7.9],[-182.9,-101.7,-194,-107.2,17.3],[-190.6,-113.1,-181,-108.4,7.9],[-196.1,-108.7,-202,-111.4,9.5],[-202.3,-118.9,-190.7,-113.2,10.5],[-208,-114,-218.4,-119,9],[-210.8,-123.5,-207.4,-123.9,7.6],[-219.4,-119.9,-244.3,-131.4,10.2],[-225.3,-132.6,-222.2,-131.2,9.5],[-256.1,-147.9,-251,-145.3,11.7],[-258.5,-149.1,-256.1,-147.9,10.1],[-240.1,-138.1,-226.2,-131.2,10.9],[-282.6,-159.2,-259.6,-148.3,9.2],[-290.7,-164.1,-284.9,-161.3,18.8],[-301.7,-169.3,-293.4,-165.7,16.2],[-300.8,-157.6,-313.5,-167.3,29.2],[-304,-171.5,-301.3,-170.3,16.2],[-320,-181.1,-306.8,-174.3,5.1],[-257,-135.9,-294.9,-153.7,17.2],[-218.9,-127.7,-210.8,-123.5,7.6]],Uv=[[0,"\u5927\u76DB\u5802\u66F8\u5E97",37],[1,"\u73C8\u7432"],[2,"\u8336\u623F"],[3,"THE SMASH",8],[4,"\u904A\u697D\u5834",10,28,10],[5,"\u5370\u5237"],[6,"\u6642\u8A08",38],[7,"\u7518\u5473"],[8,"\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u30B9\u30A4\u30FC\u30C4",3],[9,"\u548C\u98DF",4,13],[10,"\u53E4\u7740",35],[11,"\u58F1\u89D2\u5BB6",1],[12,"GOTCHA",2,5],[13,"\u82B1\u5C4B"],[14,"\u8336",39],[15,"\u6D0B\u54C1\u5E97",36],[16,"ABC MART",11,null,14],[17,"\u9774\u4E0B"],[18,"\u5929\u4E0B\u4E00\u54C1",9],[19,"\u30AB\u30E9\u30AA\u30B1",6,16,6],[20,"\u30EC\u30B3\u30FC\u30C9"],[21,"\u30DE\u30C4\u30E2\u30C8\u30AD\u30E8\u30B7",12,null,7],[22,"\u6642\u8A08\u4FEE\u7406"],[23,"McDonald\u2019s",0,null,6],[24,"\u5199\u771F\u9928"],[25,"\u4E3C",31],[26,"\u30B2\u30FC\u30E0"],[27,"\u697D\u5668",32,null,15],[28,"\u5C45\u9152\u5C4B",null,29],[29,"\u4F0D\u798F\u8ED2",7],[30,"\u96D1\u8CA8"],[31,"\u55AB\u8336\u5E97",34],[32,"\u5BFF\u53F8",30],[33,"\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3"],[34,"\u670D\u98FE"],[35,"\u548C\u725B",17],[36,"\u82B1"],[37,"\u9152\u5834",null,14],[38,"\u96D1\u8CA8",null,33],[39,"\u85AC\u5C40"],[40,"\u773C\u93E1",null,15],[41,"\u548C\u98DF",null,41],[42,"\u5BFF\u53F8\u51E6"],[43,"\u5546\u696D\u30D3\u30EB",null,40],[44,"\u767E\u8CA8\u5E97"],[45,"\u30EC\u30B9\u30C8\u30E9\u30F3"]];function Nm(i,t,e){let n=document.createElement("canvas");n.width=3072,n.height=4096;let s=n.getContext("2d"),r=["#652835","#1a3d54","#26342f","#dc402e","#854222","#30234b","#286971","#9b234a","#172238"],o=[],a=[],c=[],l=[],u=(f,d)=>{let x=d%6*512,_=Math.floor(d/6)*256;s.fillStyle=r[d%r.length],s.fillRect(x,_,512,256),s.fillStyle=d%3?"#ffe9c4":"#fff",s.font="bold 88px sans-serif",s.textAlign="center",s.fillText(f,x+256,_+156,457);for(let m of[22,224])s.fillRect(x+14,_+m,484,4)};for(let[f,[d,x,_,m,g=4.25]]of Uv.entries()){let M=function(P,L,N,H,k,O,W){let F=new ae(P,L,N).translate(H,k,O).applyMatrix4(y),V=new Pt(W),Y=new Float32Array(F.attributes.position.count*3);for(let Q=0;Q<Y.length;Q+=3)V.toArray(Y,Q);F.setAttribute("color",new ee(Y,3)),l.push(F)},C=function(P,L,N,H,k,O,W=0,F=!1){let V=new ce(P,L).rotateY(W*Math.PI/2).translate(N,H,k).applyMatrix4(y),Y=V.attributes.uv;for(let Q=0;Q<4;Q++)Y.setXY(Q,(O%6+.012+.976*Y.getX(Q))/6,(Math.floor(O/6)+.99-.98*Y.getY(Q))/(F?16:8));(F?c:o).push(V)},[T,S,p,v,b]=Lv[d],w=Math.hypot(p-T,v-S),E=-Math.atan2(v-S,p-T),y=new Ut().makeRotationY(E).setPosition((T+p)/2,51.95,(S+v)/2);u(x,f);let A=r[f%r.length],R=Math.min(b-.2,g);if(_!=null&&_!==37&&_!==10){let P=_===30||_===39?2.5:_===0?2.7:_===6||_===12?3.2:.06;C(w-.1,R-P,0,(R+P)/2,.105,_),M(w,.13,.27,0,R,.1,"#252333");for(let L of[-1,1])M(.09,R,.22,L*(w-.1)/2,R/2,.07,"#464252")}else{let P=Math.ceil(w/(5+f%4));for(let L=0;L<P;L++){let N=w/P,H=(L-(P-1)/2)*N;M(N-.03,3.08,.05,H,1.55,.08,f%2?"#211d2b":"#152430");let k=[[12,8,154,72],[144,85,285,147],[7,405,149,444],[166,548,289,583],[333,347,435,426],[445,349,531,427],[13,551,142,581],[43,167,184,222],[153,405,286,442],[311,476,382,578],[174,236,282,286]],[O,W,F,V]=k[(_===37?[2,8,3,5,1,0,7][L%7]:f*7+L*3)%k.length],Y=new ce(N-.09,2.76).translate(H,1.44,.13).applyMatrix4(y),Q=Y.attributes.uv;for(let G=0;G<4;G++)Q.setXY(G,(O+(F-O)*Q.getX(G))/600,(V-(V-W)*Q.getY(G))/600);a.push(Y);let nt=2+f%4;for(let G=0;G<=nt;G++)M(.07,2.8,.08,H+N*(G/nt-.5),1.42,.17,"#292634");f%2&&M(N,.22,.08,H,.15,.19,A),f%3&&M(N,.045,.08,H,2.36,.17,"#483e42"),M(N-.03,.19,.62,H,2.93,.26,A),M(N-.04,.065,.09,H,2.82,.46,"#ffdf93")}M(w,1.15,.12,0,3.59,.1,A),_===10&&C(w-.25,6.2,0,7.05,.18,10),_===37?C(9,1.55,-10,3.73,.2,37):C(Math.min(w-.12,6.3),1.13,0,3.59,.19,f,0,!0)}if(m!=null||f%3===1&&x.length<=6){let P=w/2-.36,L=Math.min(4.8,b-3.45),N=3.25+L/2;M(.22,L+.12,.99,P,N,.56,A);for(let H of[-1,1])if(m!=null)C(.89,L,P+H*.116,N,.56,m,H);else{let k=f+48,O=k%6*512,W=Math.floor(k/6)*256;s.fillStyle=A,s.fillRect(O,W,512,256),s.fillStyle="#fff1d0";let F=Array.from(x).slice(0,6);s.font="bold 42px sans-serif",F.forEach((V,Y)=>{s.save(),s.translate(O+256,W+145+(Y-(F.length-1)/2)*38),s.scale(9,1),s.fillText(V,0,0),s.restore()}),C(.89,L,P+H*.116,N,.56,k,H,!0)}}}let h=new Ye(n);h.flipY=!1,h.anisotropy=4;for(let[f,d]of[[o,t],[a,e],[c,h],[l,null]]){let x=d?new ne({uniforms:{art:{value:d}},vertexShader:"varying vec2 st;varying float range;void main(){st=uv;range=distance(position,cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D art;varying vec2 st;varying float range;void main(){vec3 c=texture2D(art,st).rgb;vec3 tint=c*vec3(.96,.82,.86)+vec3(.026,.017,.062)+max(c-.62,0.)*.37;gl_FragColor=vec4(mix(tint,vec3(.55,.38,.55),1.-exp(-range*.0017)),1.);}"}):new Jt({vertexColors:!0});i.add(new Ot(en(f),x))}}var Nv=[[157.8,123.8,-.394,59.4,65.3,0,222.2,18,19,4.3],[269,52,-.344,75,39,98.8,184.9,20,20,4.17],[270,54,-.344,87,53,0,99,21,21,5.9],[238,258,.734,51,39,33,181.6,22,23,4.1],[118,287,-.499,69,90,29,183.6,42,43,4.03],[118,287,-.499,76,92,0,32,47,47,5.4],[160,350,.759,66,36,35,94,24,24,3.95],[-28,203,-.403,52,55,39,86,25,25,4.25],[-28,203,-.403,53,56,0,40,44,44,5.5],[-76,96,-.373,63,22,32,100,27,27,4.6],[-85,351,-.36,33,33,80,164,26,26,3.6],[-222,170,-.341,120,33,25,112.4,27,27,4.2]].map(([i,t,e,n,s,r,o,a,c,l])=>({x:i,z:t,w:n,h:s,base:r,top:o,main:a,side:c,pitch:l,c:Math.cos(e),s:Math.sin(e)}));function Fm(i,t,e){let n=i.attributes.position,s=new U,r=s.clone(),o=s.clone(),a;for(let c=0;c<n.count;c+=3){s.fromBufferAttribute(n,c),r.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2);let l=(s.x+r.x+o.x)/3,u=(s.z+r.z+o.z)/3,h=(s.y+r.y+o.y)/3-51.95;if(u<10||l>335||l<-295||u>380||h<2)continue;let f=r.sub(s).cross(o.sub(s)).normalize();for(let d of Nv){if(h<d.base-.4||h>d.top+(d.main===25?18:10)||Math.abs(l-d.x)>83||Math.abs(u-d.z)>75)continue;let x=(l-d.x)*d.c+(u-d.z)*d.s,_=(u-d.z)*d.c-(l-d.x)*d.s;if(Math.abs(x)>d.w/2+3||Math.abs(_)>d.h/2+3)continue;let m=Math.abs(f.y)>.72;if(m&&h<d.top-10)continue;let g=f.x*d.c+f.z*d.s,T=f.z*d.c-f.x*d.s,S=Math.abs(g)>Math.abs(T);a??=new Float32Array(n.count*4);for(let p=c;p<c+3;p++){let v=n.getX(p)-d.x,b=n.getZ(p)-d.z,w=v*d.c+b*d.s,E=b*d.c-v*d.s;a[4*p]=.5+(S?-Math.sign(g)*E/d.h:Math.sign(T)*w/d.w),a[4*p+1]=(n.getY(p)-51.95-d.base)/(d.top-d.base);let y=S?d.side:d.main;d.main===25&&h>84&&(y=46),a[4*p+2]=m?-d.main:y,a[4*p+3]=d.pitch}break}}a&&(i.setAttribute("towerUV",new ee(a,4)),t.uniforms.towerArt={value:e},t.vertexShader=`attribute vec4 towerUV;varying vec4 tower;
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
 float fog=1.`))}function Bm(i){function t(r,o,a,c){let l=new de,u=Math.hypot(a-r,c-o);l.position.set((r+a)/2,51.95,(o+c)/2),l.rotation.y=-Math.atan2(c-o,a-r),i.add(l);function h(d,x,_,m,g,T,S){let p=new Ot(new ae(d,x,_),new Jt({color:S}));p.position.set(m,g,T),l.add(p)}function f(d,x,_,m,g,T,S){let p=document.createElement("canvas");p.width=1536,p.height=192;let v=p.getContext("2d");v.fillStyle=S,v.fillRect(0,0,1536,192),v.textAlign="center",v.textBaseline="middle",v.font="600 130px sans-serif",v.fillStyle=T,v.shadowBlur=12,v.shadowColor=T,v.fillText(d,768,100,1420);let b=new Ye(p);b.colorSpace=fe,b.anisotropy=8;let w=new Ot(new ce(x,_),new Jt({map:b}));w.position.set(m,g,.44),l.add(w)}return{beam:h,name:f,width:u}}let e=t(6.5,215.6,-13.1,169.5);e.name("S H I B U Y A   F U K U R A S",22,2.55,12,80.6,"#fffde4","#232639"),e.name("T O K Y U   P L A Z A",18,2.12,3,8.18,"#fff3dd","#282237"),e.beam(21,.42,2.1,3,6.86,1.02,4208201),e.beam(20.95,.115,.16,3,6.73,2.03,16767124);for(let r=-4;r<=4;r++)e.beam(.076,5.68,.13,3+2.25*r,3.55,.25,6378593);for(let r of[11,40,81.98])e.beam(e.width,.21,.32,0,r,.13,4671574);for(let r=-4;r<=4;r++)e.beam(.094,39,.16,r*5.46,60,.12,8749456);let n=t(126.7,231.4,66.8,264);n.name("Shibuya   Sakura   Stage",24,3.45,-11,31.9,"#ffdae8","#462742");for(let r of[33.8,37.4,182.8])n.beam(n.width,.18,.34,0,r,.14,r>100?16772585:16746935);for(let r of[-33.85,33.85])n.beam(.27,145,.3,r,110,.15,9212332);let s=t(104.2,240.9,65.4,257.1);s.name("S A K U R A    S T A G E",17,2.25,-3,8.15,"#ffebf2","#622f50");for(let r=0;r<3;r++)s.beam(s.width,.2,.46,0,6.45+.24*r,.21,[16758477,12477085,7096699][r])}var Om=[[-15.6,-28.3,1.3,-30.3,52.13,2.4,0,[520,159,638,76,719,438,544,456]],[-30,-42.2,-15.6,-28.3,52.13,2.4,5,[403,104,478,16,477,397,398,416]],[1.3,-30.3,5.3,-49.1,52.13,2.4,0,[642,79,692,107,781,439,721,437]],[5.3,-49.1,14.2,-93.5,31.85,3.4,5,[817,219,898,328,906,482,839,470]],[-62,-22,-36.1,-24.9,31.3,2.5,1,[345,376,409,354,406,493,343,495]],[-36.1,-24.9,-34.9,-30.6,28,3,2,[622,184,684,167,717,327,645,347]],[-45.1,54.4,-38.4,20.6,31.4,1.75,2,[209,224,292,199,270,378,175,377]],[-38.4,20.6,-46.8,10.7,31.4,1.75,2,[296,204,413,209,398,379,277,379]],[-46.8,10.7,-62.5,10,31.4,1.75,2,[416,217,454,247,455,372,413,374]],[35.4,-65.2,25.7,-19.3,34.2,3.5,3,[184,339,552,233,545,595,173,539]],[25.7,-19.3,33.6,-11.3,34.2,1.2,3,[554,232,654,224,666,510,556,511]],[33.6,-11.3,49.3,-9.9,42.4,3.5,4,[193,82,404,124,454,562,163,538]],[-40.8,17.9,-46.5,11.2,48.92,31.22,1,[69,80,192,154,181,243,60,182]],[-40.4,30,-40.8,17.9,48.92,31.2,2,[233,149,299,118,287,194,217,219]],[-46.5,11.2,-50.1,14,48.92,31.18,1,[10,56,69,80,60,182,2,142]],[-34.9,-30.6,-42.5,-38.1,28,2,5,[194,236,310,249,304,506,183,497]],[0,0,0,0,49.8,1.7,6,[318,33,483,33,529,969,275,969]],[-172.4,14.6,-132.3,.8,32,1.6,7,[124,220,201,150,207,364,116,368]],[-129.7,-14.2,-135.5,-17,32,1.6,6,[594,403,654,465,718,942,648,917]],[-42.5,-38.1,-46.9,-42.4,20.9,1.4,8,[319,235,340,226,337,390,311,394]],[-46.9,-42.4,-58.5,-53.8,25.8,1.3,9,[2,29,138,174,125,371,2,379]],[-36.7,-49.7,-31.3,-44.2,8.9,1.1,8,[403,252,522,194,526,450,402,451]],[-73.2,-71.5,-69.6,-71,20.6,1,8,[208,276,254,278,249,441,206,441]],[0,0,0,0,1,0,8,[125,191,376,112,377,133,125,211]],[-122.1,-33.5,-108.6,-27.2,31,1.7,7,[439,145,477,53,487,358,452,366]],[-108.6,-27.2,-103.7,-24.9,34.2,1.7,7,[481,42,509,45,537,357,505,361]],[-101.4,-23.3,-96.6,-21.1,30,1.7,7,[514,15,554,13,598,367,553,361]],[-88.6,-22.8,-73,-20,31.3,1.7,7,[579,2,701,3,718,368,622,368]],[-69.6,-71,-66.7,-72.5,20.6,1.1,8,[255,278,285,281,277,443,249,441]],[-57.5,-68.7,-53,-64.3,15.1,1.3,8,[354,219,385,212,386,431,352,435]]],da=6,sf=5;var Ys=Om.map(([i,t,e,n,s,r,o],a)=>{let c=e-i,l=n-t,u=Math.hypot(c,l);return{x:i,z:t,top:s,base:r,source:o,i:a,len:u,ax:c/u,az:l/u}});Ys.push({...Ys[21],x:-52.6,z:-64.4,ax:.716,az:.698,len:16.2,top:15});function zm(i,t,e){let n=i.attributes.position,s=new Float32Array(n.count*4),r=new U,o=new U,a=new U,c=0;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1),a.fromBufferAttribute(n,l+2);let u=(r.x+o.x+a.x)/3,h=(r.z+o.z+a.z)/3;if(u<-175||u>70||h>56||h<-96)continue;let f=o.sub(r).cross(a.sub(r)).normalize();if(Math.abs(f.y)>.24)continue;let d,x=1/0;for(let w of Ys){if(!w.len)continue;let E=Math.abs((u-w.x)*w.az-(h-w.z)*w.ax),y=(u-w.x)*w.ax+(h-w.z)*w.az,M=Math.abs(f.x*w.az-f.z*w.ax);y<-.3||y>w.len+.3||E>.48||M<.987||E>x||(d=w,x=E)}let _=(n.getY(l)+n.getY(l+1)+n.getY(l+2))/3-51.95;if(!d&&u>26&&u<33.6&&h>-18.3&&h<-11.3&&_<34.2&&(d=Ys[10]),u>-41.1&&u<-38.9&&h>17.9&&h<30.1&&_>31.4&&(d=Ys[13]),Math.abs(Math.hypot(u+134.85,h+7.25)-5.72)<.32&&_<50&&(d=Ys[16]),d&&[15,19,20].includes(d.i)&&(d=Ys[15]),!d)continue;let{i:m,ax:g,az:T,base:S,top:p,len:v,source:b}=d;for(let w=l;w<l+3;w++)s[4*w]=m===16?.5-Math.atan2(n.getZ(w)+7.25,n.getX(w)+134.85)/3.28:((n.getX(w)-d.x)*g+(n.getZ(w)-d.z)*T)/v,s[4*w+1]=(n.getY(w)-51.95-S)/(p-S),s[4*w+2]=m+1,s[4*w+3]=b===2||b===3?1:0;c++}c&&(i.setAttribute("streetUV",new ee(s,4)),t.uniforms.streetPhoto={value:e},t.vertexShader=`attribute vec4 streetUV; varying vec4 shot;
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
   vec2 grid=vec2(${da}.,${sf}.);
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
 float fog=1.`))}function km(i,t,e){let n=new de;n.position.set(-30,51.95,-34.5),n.rotation.y=Math.PI/4,i.add(n);let s=new Jt({color:11184578}),r=new Jt({color:3747401});function o(h,f,d,x,_=0){let m=new Ot(h,f);return m.position.set(d,x,_),n.add(m),m}for(let h of[-1,1]){let f=h*5.65;e?.push([-30+f*Math.SQRT1_2,-34.5-f*Math.SQRT1_2,.22]),o(new Ze(.15,.22,4.3,20),s,f,2.15);for(let T of[.3,3.7,4.05,4.21])o(new Ze(.28,.28,.12,20),r,f,T);let d=new ws(new U(f,4.25,0),new U(f,7.35,0),new U(h*3.1,7.35,0));o(new Es(d,32,.34,16,!1),s,0,0),o(new Ze(.032,.032,1.1),r,h*3.2,6.8);let x=document.createElement("canvas");x.width=768,x.height=112;let _=x.getContext("2d");_.font="bold 92px sans-serif",_.fillStyle="#18213c",_.textAlign="center",_.fillText("\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u8857",384,93);let m=new ce(3.68,.54,40,1),g=m.attributes.position;for(let T=0;T<g.count;T++){let S=h*g.getX(T)/3.68+.5,p=d.getPointAt($t.clamp(1-S,0,1)),v=d.getTangentAt($t.clamp(1-S,0,1)),b=g.getY(T)*h;g.setXYZ(T,p.x+v.y*b,p.y-v.x*b,.344)}o(m,new Jt({map:new Ye(x),transparent:!0}),0,0)}o(new ae(7.6,.64,.74),new Jt({color:9904202}),0,6);let a=new ce(7.58,.63),c=a.attributes.uv,l=23;for(let h=0;h<c.count;h++)c.setXY(h,(l%da+.01+.98*c.getX(h))/da,(Math.floor(l/da)+.992-.984*c.getY(h))/sf);let u=new ne({uniforms:{atlas:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D atlas;void main(){vec3 c=texture2D(atlas,st).rgb;gl_FragColor=vec4(smoothstep(.18,.91,c)*vec3(1.,.94,.92),1.);}"});o(a,u,0,6,.372),o(a,u,0,6,-.372).rotation.y=Math.PI}function Vm(i,t,e){let n=i.toNonIndexed(),s=n.attributes.position,r=new Float32Array(s.count*3),o=new U,a=new U,c=new U;for(let l=0;l<s.count;l+=3){o.fromBufferAttribute(s,l),a.fromBufferAttribute(s,l+1).sub(o),c.fromBufferAttribute(s,l+2).sub(o);let u=a.cross(c),h=Math.hypot(u.x,u.z);if(h<1e-5||Math.abs(u.y)>h*.62)continue;let f=u.x/h,d=u.z/h,x=Math.round((o.x*f+o.z*d)*2),_=Math.abs(Math.sin(x*5.374+Math.round(f*24)*31.42)*491.37)%1;Math.abs(x+59)<3&&d>.95&&(_=.21);for(let m=l;m<l+3;m++)r[m*3]=s.getX(m)*d-s.getZ(m)*f,r[m*3+1]=s.getY(m)-51.95,r[m*3+2]=1+_}return n.setAttribute("facadeUV",new ee(r,3)),t.uniforms.facades={value:e},t.vertexShader=`attribute vec3 facadeUV;varying vec3 building;
`+t.vertexShader.replace("u=uv;","u=uv;building=facadeUV;"),t.fragmentShader=`uniform sampler2D facades;varying vec3 building;
`+t.fragmentShader,n}var Gm=`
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
`;var us=!0,eo,io,no,ri=i=>document.querySelector(i),hs=(...i)=>new U(...i),_n=new Ts,rn=new ke(48,1,.05,3300);var Ce,tu,eu,rf,Hm=23,je=()=>(Hm=Hm*16807%2147483647)/2147483647,fs={value:0},Xm={value:hs(-1,.119,.08).normalize()};function Ln(i,t,e=0,n=0,s=0){let r=new Ot(i,t);return r.position.set(e,n,s),_n.add(r),r}var Fv=`
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*noise2(p)+.27*noise2(p*2.1)+.14*noise2(p*4.3)+.07*noise2(p*9.2)+.035*noise2(p*19.);}
`;function Oi(i,t){return new ne({side:xe,uniforms:{t:fs,sun:Xm,photo:{value:t}},vertexShader:`
 varying vec3 p;varying vec2 u;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float t;uniform vec3 sun;uniform sampler2D photo;varying vec3 p;varying vec2 u;
 ${Fv}
 void main(){vec3 d=normalize(p-cameraPosition);float r=distance(d,sun);vec3 col;
 ${i}
 gl_FragColor=vec4(col,1.);}`})}var ma=Ln(new ui(2600,48,28),Oi(`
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
`));function qm(i,t=!1){return Oi(`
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
 ${t?"":Gm}
 float fog=1.-exp(-dist*.0022);
 vec3 haze=mix(vec3(.55,.38,.55),vec3(1.,.59,.41),exp(-2.6*r));
 col=mix(col,haze,fog*${t?".90":".78"});
 col+=vec3(1.,.51,.22)*exp(-5.*r)*.52;
 `,i)}async function Wm(i){let t=us?i:Uint8Array.from(atob(i),e=>e.charCodeAt(0));return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Ym(i,t){let[e,n,s,r]=us?await Dm():JSON.parse(ri("#assets").textContent);ri("#assets")?.remove();let o=new kn;no=await o.loadAsync(us?"facade.webp":"data:image/png;base64,"+ri("#facadeData").textContent),no.flipY=!1,no.anisotropy=4,ri("#facadeData")?.remove(),io=await o.loadAsync(us?"street.webp":"data:image/webp;base64,"+ri("#streetData").textContent),io.flipY=!1,io.anisotropy=8,ri("#streetData")?.remove(),eo=await o.loadAsync(us?"detail.webp":"data:image/webp;base64,"+ri("#detailData").textContent),eo.flipY=!1,eo.anisotropy=8,ri("#detailData")?.remove(),Nm(_n,eo,no),Bm(_n),i&&await i(await o.loadAsync(us?r:"data:image/png;base64,"+r));for(let c=0;c<e.length;c+=10)await Promise.all(e.slice(c,c+10).map(async([l,u,h])=>{us&&(ri("#loading").textContent="\u8857\u4E26\u307F\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u3000"+Math.round(c/e.length*100)+"%");let f=new se,d=new Ji(new Float32Array(await Wm(l)),5);f.setAttribute("position",new li(d,3,0)),f.setAttribute("uv",new li(d,2,3)),f.setIndex(new ee(new Uint32Array(await Wm(u)),1));let x=h?us?await Lm(o,h):await o.loadAsync("data:image/webp;base64,"+h):null;x&&(x.flipY=!1),t?.(f);let _=qm(x),m=no?Vm(f,_,no):f;io&&zm(m,_,io),eo&&Fm(m,_,eo),Ln(m,_)}));{Ce=Um();let c=new Pi(16772306,1.12);c.position.set(3,5,4);let l=new Pi(11258623,1.23);l.position.set(1,2,-4),_n.add(c,l)}_n.add(Ce),Ce.position.set(65,112.988,22),Ce.rotation.y=2.85,tu=Ce.getObjectByName("head"),eu=Ce.getObjectByName("tail_01"),rf=Ce.getObjectByName("ear_l"),Ce.userData.animate||Ce.traverse(c=>{if(c.isMesh){if(c.material.side=xe,c.material.roughness=.86,c.material.name==="M_Akita_Leather"&&(c.visible=!1),c.material.name==="M_Akita_Dark"){c.material.color.set(1511450),c.material.roughness=.48;return}c.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.62;outgoingLight+=vec3(1.,.42,.105)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*.46;
 #include <opaque_fragment>`)}}});let a=new Pi(16760180,4);a.position.copy(Xm.value).y=.45,_n.add(a,new Rs(16768731,6377364,1.4))}function Zm(i){let t=[];for(let o=0;o<3200;o++){let a=je()*6.283,c=(i?570:475)+je()*1100,l=14+je()**4*120+je()**24*90;t.push(new ae(12+je()*34,l,12+je()*30).translate(Math.sin(a)*c,48+l/2,Math.cos(a)*c))}Ln(en(t),qm(null,!0)),Ln(new ae(3e3,.5,3e3),i||Oi(`
 float glint=exp(-abs(d.z-.08)*6.)*fb(p.xz*vec2(1.6,.25));
 col=vec3(.095,.10,.18)+vec3(.56,.26,.12)*glint+noise2(p.xz*4.)*.045;
 col=mix(col,vec3(.65,.38,.44),1.-exp(-.002*length(p-cameraPosition)));
 `),0,51.7);let e=[];for(let[o,a,c,l,u]of[[.8,-.4,66.5,6,38],[-1.2,.9,-31.5,5.6,36],[8.3,-17.8,4,5.2,15],[26.7,3,94,5,15],[-7.6,18.5,8,6.2,16],[-27.5,-1.2,84,5.2,15]])for(let h=0;h<u;h++)e.push(new ae(.55,.015,l).translate((h-(u-1)/2)*1.1,0,0).rotateY(-c*Math.PI/180).translate(o,51.98,a));if(Ln(en(e),Oi("col=vec3(.66,.55,.56)*(.71+.29*noise2(p.xz*12.));")),i)return;Ln(new ae(14,1.6,20),Oi(`
 float shadow=smoothstep(.19,.49,length((p.xz-vec2(65.,22.))*vec2(.54,1.)));
 col=(vec3(.135,.12,.19)+fb(p.xz*12.)*.12+noise2(p.xz*160.)*.04)*(.33+.67*shadow);
 col+=vec3(.38,.16,.06)*exp(-abs(p.x-64.)*2.);
 vec2 local=mat2(-.958,.287,-.287,-.958)*(p.xz-vec2(65.,22.));
 float pad=length(vec2(min(abs(local.x-.395),abs(local.x+.095))*.66,abs(abs(local.y)-.155)));
 col*=.15+.85*smoothstep(.01,.124,pad);
 `),71,112.2,22);let n=[];for(let o=0;o<5200;o++){let a=64+je()*5,c=16+je()*12,l=.04+je()**3*.38;Math.abs(c-22)<.6&&a<66||n.push(a,113,c,a+.017,113,c+.012,a-.14*l,113+l,c+je()*.15)}let s=new se;s.setAttribute("position",new Xt(n,3));let r=Oi("col=mix(vec3(.08,.07,.15),vec3(1.,.56,.20),smoothstep(113.,113.42,p.y));");r.vertexShader=r.vertexShader.replace("u=uv;","p.z+=.18*(p.y-113.)*sin(t*2.+p.x+p.z*3.);u=uv;").replace("varying vec3","uniform float t;varying vec3"),Ln(s,r)}var Bv=!0;var pi,pa,so=(i,t,e)=>{let n=ri("#"+i);n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+t+'"/></svg>',e&&n.setAttribute("aria-label",e)};function Km(){if(!pi){pi=new AudioContext,pa=pi.createGain(),pa.gain.value=0,pa.connect(pi.destination);for(let[t,e]of[110,164.81,220.4,246.94,329.63,440,493.88,659.25].entries()){let n=pi.createOscillator(),s=pi.createGain(),r=pi.createOscillator(),o=pi.createGain();n.frequency.value=e,r.frequency.value=(t+1)/48,o.gain.value=s.gain.value=.038/(1+t*.45),r.connect(o).connect(s.gain),n.connect(s).connect(pa),r.start(),n.start()}}let i=ri("#sound").getAttribute("aria-label")==="\u97F3\u3092\u51FA\u3059";pa.gain.setTargetAtTime(i?.68:0,pi.currentTime,.3),Bv||pi.suspend(),so("sound","M3 9h4l5-4v14l-5-4H3z "+(i?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 10l5 5m0-5-5 5"),i?"\u6D88\u97F3":"\u97F3\u3092\u51FA\u3059")}function Jm(i,t){km(_n,io,i);let e=u=>new Jt({color:u});function n(u,h,f,d,x,_,m,g,T="#1f1e39",S=!1){let p=document.createElement("canvas");p.width=1024,p.height=512;let v=!S;v&&(p.height=Math.round(1024*_/x));let b=p.getContext("2d");if(b.fillStyle=T,b.fillRect(0,0,1024,p.height),S){let y=b.createLinearGradient(0,0,0,512);y.addColorStop(0,"#433476"),y.addColorStop(.67,"#f47787"),y.addColorStop(1,"#ffa55d"),b.fillStyle=y,b.fillRect(0,0,1024,512),b.fillStyle="#ffdc99",b.beginPath(),b.arc(520,323,186,0,7),b.fill(),b.fillStyle="#29254b";for(let M=0;M<1024;M+=16)b.fillRect(M,390-je()**4*150,17,300);for(let M=0;M<512;M+=5)b.fillStyle="#14143244",b.fillRect(0,M,1024,2)}if(b.textAlign="center",b.textBaseline="middle",b.fillStyle=g,b.font="bold "+(S?80:Math.min(370,1540/m.length))+"px sans-serif",v){let y=Math.min(p.height*.57,1600/m.length);b.font="600 "+y+"px sans-serif",b.shadowBlur=7,b.shadowColor=g,b.fillText(m,512,p.height*.53,944),b.shadowBlur=0,b.fillStyle="#ffefd44d",b.fillRect(0,1,1024,3),b.fillRect(0,p.height-4,1024,2)}else b.fillText(m,512,S?75:256,950);let w=new Ye(p);w.colorSpace=fe,v&&(w.anisotropy=4);let E=Ln(new ce(x,_),new Jt({map:w}),u,h,f);E.rotation.y=d,t&&(E.updateMatrixWorld(),t.push(E))}let s=[],r=[],o=[];for(let[u,h]of[[-18,-19],[-11,-23],[21,-14],[30,-6],[30,12],[16,20],[8,26],[-21,15],[-34,6],[-32,-11],[-24,-18],[-35,18]]){s.push(new Ze(.075,.14,6,8).translate(u,55,h)),o.push(new ui(.23,8,6).translate(u,58,h));let f=u*1.22,d=h*1.22;i?.push([u,h,.16],[f,d,.32]),s.push(new Ze(.16,.32,5,7).translate(f,54.5,d));for(let x=0;x<24;x++)r.push(new As(.55+je(),1).translate(f+je()*3-1.5,56+je()*2,d+je()*3-1.5))}Ln(en(r),Oi("col=mix(vec3(.06,.065,.12),vec3(.36,.28,.19),smoothstep(55.,60.,p.y)*fb(p.xz*4.));")),Ln(en(s),e(2957876)),Ln(en(o),e(16765561));let a=[];for(let u=0;u<950;u++)a.push(je()*24-12,je()*11,je()*24-12);let c=new se;c.setAttribute("position",new Xt(a,3));let l=new Io(c,new ne({uniforms:{t:fs},transparent:!0,depthWrite:!1,blending:Is,vertexShader:`uniform float t;varying float lum;void main(){
 vec3 p=position;lum=.46+.37*sin(t*1.7+p.x*44.);
 p.y=mod(p.y+.21*t,11.);p.z+=.55*sin(t*.7+p.x);p.x+=.22*cos(t+p.z);
 vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(35./(-q.z),2.,13.);}`,fragmentShader:"varying float lum;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.59,.2,lum*pow(max(0.,1.-r*2.),2.));}"}));return l.position.set(65,112,22),_n.add(l),l}var ou=Rl(),Fe,An,Ks=!1,yi=!1,mf,ds,cf,gi=!1,zi=!1,Kt=i=>document.querySelector(i),co=$t.clamp,nu=Kt("#view"),jm=[],of=new Bo,su=new Set,Ma=[],lf=[],Ov=Array.from({length:20},(i,t)=>[Math.cos(t*Math.PI/10),Math.sin(t*Math.PI/10)]),Qt=Kt("#map").getContext("2d"),Un=document.createElement("canvas"),tt={x:0,z:0,yaw:0,pitch:.22,zoom:4.4,heading:0,step:0,pace:0},oo,xa,Js,Qm,qn=!1,ao=0,ru=!1,mi,ga,ya=0,_a=0,af=[],oi=!1,ki=!1,uf=!0,lo=!0,ai=51.95;function zv(i){let t=Un.width=Un.height=i.image.width,e=Un.getContext("2d");e.drawImage(i.image,0,0);let n=e.getImageData(0,0,t,t);oo=new Uint8Array(t*t);for(let r=0;r<oo.length;r++){let o=r*4,a=n.data[o],c=n.data[o+1];oo[r]=a,n.data[o]=a?95:c?30:54,n.data[o+1]=a?84:c?30:50,n.data[o+2]=a?118:c?59:84}e.putImageData(n,0,0),e.scale(t/4096,t/4096),i.flipY=!1;let s=Oi(`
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
 `,i);Zm(s),Qm=Jm(Ma,jm);for(let[r,o,a]of Ma)e.fillStyle="#e8a971",e.beginPath(),e.arc(2048+r*4,2048+o*4,3,0,7),e.fill();Js=Ln(new ce(2.2,1.12),new ne({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 a; void main(){a=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 a;void main(){gl_FragColor=vec4(.035,.02,.07,.72*(1.-smoothstep(.05,.49,length(a))));}"})),Js.rotation.x=-Math.PI/2}function hf(i,t){if(i*i+t*t>450*450)return!0;let e=Un.width;if(oo[Math.round(e*(.5+t/1024))*e+Math.round(e*(.5+i/1024))])return!0;for(let[n,s,r]of Ma)if((n-i)**2+(s-t)**2<r*r)return!0;return!1}function va(i,t,e=.76){if(hf(i,t))return!1;for(let[n,s]of Ov)if(hf(i+e*n,t+e*s))return!1;for(let[n,s,r]of Ma)if((i-n)**2+(t-s)**2<(e+r)**2)return!1;return!0}function $m(i,t){let e=Math.ceil(Math.hypot(i,t)/.095);for(let n=0;n<e;n++)va(tt.x+i/e,tt.z)&&(tt.x+=i/e),va(tt.x,tt.z+t/e)&&(tt.z+=t/e)}function ba(i=0){if(ou=Rl(),Fe?.close(),An?.reset(),yi=!1,Object.assign(tt,{x:6.3,z:14.2,yaw:-.23,pitch:.065,zoom:4.7,heading:Math.PI/2+.37,step:0,pace:0}),tt.orbit=0,mf.reset(),js(),lo=!0,i){let[,t,e,n,s,r]=Qo[i],o=s==="\u5C4B\u4E0A",a=s==="\u30DB\u30FC\u30E0";Object.assign(tt,{x:t,z:e,yaw:n,heading:Math.PI/2-n,pitch:r?.13:o?.4:i===5||i===6?-.24:-.07,y:r??(o||a?ds.floor(t,e,270):0)})}}var xi=Op(i=>{i!==null?(ba(i),$s(0,0,0),Zs(!1)):js(),ao=0});function iu(){js(),xi.open()}function ro(i){ou=Rl(),i===-1||i===Pl.length?ba(i===-1?10:7):(js(),An.reset(),yi=!1,Fe.enter(i,tt)),$s(0,0,0),lo=!0,ao=0}function t0(){let i=Fe.current?.f.n;if(i===14&&tt.z<-8&&Math.abs(tt.x)<4)return"45F\u3078";if(i===45&&tt.z<-6)return"46F\u3078";if(i===46&&tt.z<-7)return"\u5C4B\u4E0A\u3078"}function e0(){if(!(qn||xi.active||Fe.current?.pod?.visible))if(Fe.current){js();let i=t0();if(i==="45F\u3078"){Fe.current.timer=0,Fe.current.pod.visible=!0;return}if(i==="46F\u3078"){ro(52);return}if(i==="\u5C4B\u4E0A\u3078"){ro(Pl.length);return}xi.elevator(Pl,Fe.current.index,ro)}else Vr(tt)?(ba(Vr(tt)[0]),$s(0,0,0)):Ko(tt)&&ro(tt.y>218?52:7)}function n0(){let i=Fe.current,t=Kt("#square");t.hidden=!i&&!Ko(tt)&&!Vr(tt),document.querySelector("main").classList.toggle("indoor",!!i);let e=ki?"L1\u3000":matchMedia("(pointer:coarse)").matches?"":"F\u3000";if(i){Fe.mini(Qt,tt),Kt("#where").textContent=i.f.label+"\u3000"+i.f.name,Kt("#ride").hidden=!0,Kt("#jump").hidden=!1,Kt("#jump").textContent="\u30B8\u30E3\u30F3\u30D7",Kt("#hint").textContent="",t.textContent=e+(t0()||"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC"),i.pod?.visible&&(t.hidden=!0,Kt("#hint").textContent="TRANSITION POD\u3000\u2191\u300045F");return}t.hidden||(t.textContent=e+(Vr(tt)?.[1]??(tt.y>218?"46F\u306B\u5165\u308B":"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2\u306B\u5165\u308B")));let{x:n,z:s}=tt;Qt.clearRect(0,0,360,360),Qt.save(),Qt.translate(180,180),Qt.scale(.69,.69),Qt.drawImage(Un,-2048-n*4,-2048-s*4,4096,4096),Qt.lineWidth=3,Qt.strokeStyle="#ffd198",Qt.beginPath(),Qt.arc(-4*n,-4*s,14,0,Math.PI*2),Qt.stroke(),Qt.strokeStyle="#ffab82",Qt.beginPath(),Qt.arc(-4*n,-4*s,1800,0,Math.PI*2),Qt.stroke(),Qt.restore(),Qt.save(),Qt.translate(180,180),Qt.rotate(i0());let r=Qt.createLinearGradient(0,0,0,-140);r.addColorStop(0,"#ffbf7888"),r.addColorStop(1,"#ffbf7800"),Qt.fillStyle=r,Qt.beginPath(),Qt.moveTo(0,0),Qt.lineTo(-96,-140),Qt.lineTo(96,-140),Qt.fill(),Qt.fillStyle="#ffc28e",Qt.strokeStyle="#211b31",Qt.lineWidth=3,Qt.beginPath();for(let _ of[[0,-24],[18,18],[0,12],[-18,18]])Qt.lineTo(..._);Qt.closePath(),Qt.fill(),Qt.stroke(),Qt.restore(),Qt.fillStyle="#fff",Qt.font="bold 25px system-ui",Qt.fillText("N",170,35);let o=Math.hypot(n,s);Kt("#where").textContent=o<24?"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":"\u4EA4\u5DEE\u70B9\u307E\u3067 "+Math.round(o)+" m";let a=ki?"\xD7":"Space",c=ki?"\u25CB":"C",l=window.matchMedia("(pointer:coarse),(max-width:720px)").matches&&!ki,u=l?"\u30B8\u30E3\u30F3\u30D7":a,h=l?"\u96E2\u3059":c,f=Math.round(tt.y)+" m",d={climb:"\u58C1\u767B\u308A\u3000"+f+"\u3000"+u+" \u3067\u4E0A\u3078",mantle:"\u4E57\u308A\u8D8A\u3048\u4E2D",glide:"\u6ED1\u7A7A\u3000"+f+"\u3000"+(l?"\u5DE6\u53F3\u3067\u65CB\u56DE":h+" \u3067\u9589\u3058\u308B"),air:f+"\u3000"+(l?"\u6ED1\u7A7A\u30DC\u30BF\u30F3":ki?"\u25B3":a)+" \u3067\u6ED1\u7A7A",walk:tt.y>.1?"\u5C4B\u4E0A\u3000"+f+(tt.brake?"\u3000\u79FB\u52D5\u3092\u4E00\u5EA6\u96E2\u3059":"\u3000\u7E01\u304B\u3089\u30B8\u30E3\u30F3\u30D7"):""};if(Kt("#hint").textContent=o>445?"\u6563\u6B69\u30A8\u30EA\u30A2\u306E\u7AEF\u3067\u3059":d[tt.mode],Ko(tt)&&tt.y>218){let _=tt.x-160.1,m=tt.z-128.3,g=.924*_-.383*m,T=.383*_+.924*m;Kt("#hint").textContent=g<-6&&T<-12?"SKY EDGE":g<-10&&T>2?"GEO COMPASS":T<-11&&T>-15&&g>-1.6&&g<8.3?"CLOUD HAMMOCK":"SKY STAGE\u3000\u5C4B\u4E0A 229 m"}let x=Pp(tt);x&&(Kt("#where").textContent=x,Kt("#hint").textContent="\u7B2C\u2161\u671F\u3000\u5B8C\u6210\u4E88\u60F3"+(tt.y>0?"\u3000"+f:"")),An.hud(tt,ki),document.querySelector("main").classList.toggle("passenger",An.riding||An.waiting),Kt("#jump").hidden=tt.mode==="glide",Kt("#jump").textContent=tt.mode==="air"?"\u6ED1\u7A7A":tt.mode==="climb"?"\u4E0A\u3078":"\u30B8\u30E3\u30F3\u30D7",Kt("#drop").textContent=tt.mode==="glide"?"\u9589\u3058\u308B":"\u96E2\u3059"}function $s(i,t,e,n=0){let s=tt.mode==="climb",r=tt.mode==="glide",o=tt.mode==="air",a=Math.hypot(t,e,s?n:0)/Math.max(1e-4,i);if(a>.05&&!s&&tt.mode!=="mantle"){let T=Math.atan2(-e,t)-tt.heading,S=Math.atan2(Math.sin(T),Math.cos(T))*(1-Math.exp(-(r?10:18)*i));tt.heading+=o||r?co(S,-6*i,6*i):S}tt.pace=$t.damp(tt.pace,o||r?0:Math.min(a/2.6,1),15,i);let c=fs.value,l=tt.pace;tt.step+=i*(6.8+a*1.48)*l;let u=Fe.current?0:An.riding?tt.y:ds.floor(tt.x,tt.z,tt.y+.18),{flight:h,jump:f,reach:d,land:x,angle:_,open:m}=ou.advance(tt,i,c,u),g=tt.normal;if(Ce.position.set(tt.x,ai+tt.y-.003+.024*l*Math.abs(Math.sin(tt.step)),tt.z),Ce.rotation.set(tt.bank,tt.heading,_,"YZX"),Ce.position.y+=.58*(1-Math.cos(_))-.051*x+.014*h*Math.sin(3*c),Ce.position.addScaledVector(hs(Math.cos(tt.heading),0,-Math.sin(tt.heading)),.58*Math.sin(_)),s||tt.mode==="mantle"){let T=hs(0,1,0),S=T.clone().multiplyScalar(Math.cos(tt.gripAngle)).addScaledVector(hs(g.z,0,-g.x),Math.sin(tt.gripAngle)),p=new pn().setFromRotationMatrix(new Ut().makeBasis(S,g,S.clone().cross(g)));if(s){of.set(Ce.position,g.clone().negate()),of.far=.76;let v=of.intersectObjects(jm,!1)[0];Ce.position.addScaledVector(g,.03-(v?.distance??.76))}else p.slerp(Ce.quaternion,$t.smoothstep(tt.ledge.t,0,.68));Ce.quaternion.copy(p)}cf.userData.update(s||tt.mode==="mantle"?0:m,c,tt.bank);for(let[T,S,p,v]of lf){let b=tt.step+v,w=Math.max(0,Math.sin(b)),E=T.name.startsWith("f"),y=T.name[1]==="l"?1:-1,M=Math.sin(c*4.1+v+(E?0:1.4)),C=f*(1-h)*(1-d),A=h*(1-d),R=d*f;T.rotation.z=l*(.52*Math.cos(b)+.28*w)+C*(E?.74:-.65)+A*((E?.45:-.71)+.06*M+.17*tt.bank*y)+R*(E?.25:-.19)+x*(E?-.27:.31),S.rotation.z=-.65*l*w+C*(E?-.87:.72)+A*((E?-.49:.38)+.046*M)+x*(E?.52:-.55),T.rotation.x=-y*(.095*A+.043*C),p.rotation.z=-T.rotation.z-S.rotation.z-.49*C-.32*A+.11*A*M}tu.rotation.y=.14*Math.sin(c*.97)*(1-l)*(1-h)-.38*tt.bank,tu.rotation.z=.055*Math.sin(2*c)+.04*l*Math.cos(tt.step*2)-.67*_+.076*h-.095*x,eu.rotation.x=.25*Math.sin(3*c+tt.step*.5)*(1-.65*h)-.41*tt.bank,eu.rotation.z=h*(.36+.052*Math.sin(5*c))+.1*x,rf.rotation.x=.13*Math.sin(c*3)**9,Ce.userData.animate?.(c,l,h,x),Js.visible=!s&&tt.mode!=="mantle"&&tt.y-u<4,Js.position.set(tt.x,ai+u+.046,tt.z),Js.rotation.z=tt.heading,Fe.current&&(Ce.position.y-=ai,Js.position.y-=ai),Qm.position.set(tt.x,ai+tt.y,tt.z)}function i0(){let{yaw:i,mode:t}=tt,e=i+tt.orbit;if(t==="climb"){let n=Math.atan2(-tt.normal.x,tt.normal.z);e=n+co(Math.atan2(Math.sin(e-n),Math.cos(e-n)),-1.28,1.28)}return e}function ff(){if(!(tt.mode!=="walk"||qn)){if(An.riding){Ks=!0;return}yi=!yi,yi&&(tt.portraitAngle=tt.heading+.51)}}function df(){if(Fe.current){Fe.camera(rn,tt,yi);return}if(An.camera(rn,ma))return;if(yi&&tt.mode==="walk"){let v=tt.portraitAngle,b=Ce.localToWorld(hs(.19,.71,0)),w=hs(Math.cos(v),.145,-Math.sin(v)).normalize(),E=ds.cast(b.x,b.y-ai,b.z,w.x,w.y,w.z,2.27);rn.position.copy(b).addScaledVector(w,E?Math.max(.24,E.distance-.11):2.16),rn.lookAt(b),ma.position.copy(rn.position);return}let{pitch:i,x:t,y:e,z:n,zoom:s,mode:r}=tt,o=i0(),a=Math.sin(o),c=-Math.cos(o),l=r==="climb",u=ou.camera,h=$t.lerp(i,Math.max(.19,i),u),f=e+(l?.45:$t.lerp(1.16+Math.min(.24,s*.052),.72,u)),d=Math.max(0,-.07-h),x=(s+2.7*u)*Math.cos(Math.max(-.07,h)),_=x*Math.tan(Math.max(-.07,h))+(l?.52:$t.lerp(1.18-(f-e),.94,u)),m=hs(-a*x,_,-c*x),g=m.length();m.normalize();let T=ds.cast(t,f,n,m.x,m.y,m.z,g+.25),S=T?Math.max(.12,T.distance-.27):g;if(e<6)for(let[v,b,w]of Ma){let E=(v-t)*m.x+(b-n)*m.z;E>0&&E<S&&Math.hypot(t+E*m.x-v,n+E*m.z-b)<w+.17&&(S=Math.max(.25,E-w-.2))}let p=Math.max(0,2.25-S);rn.position.set(t+m.x*S,ai+Math.max(e+.38,f+m.y*S+p),n+m.z*S),rn.lookAt(t,ai+f-p*.45,n),d>0&&rn.rotateX(d),ma.position.copy(rn.position)}function s0(i,t){if(yi){tt.portraitAngle+=i;return}if(tt.yaw+=i,tt.mode==="climb"){let e=Math.atan2(-tt.normal.x,tt.normal.z);tt.yaw=e+co(Math.atan2(Math.sin(tt.yaw-e),Math.cos(tt.yaw-e)),-1.28,1.28)}tt.pitch=co(tt.pitch+t,-.48,1.04)}function js(){Ks=gi=zi=!1,su.clear(),ga=mi=null,ya=_a=0,ru=!1,oi=!0,Kt("#stick i").style.transform="",Kt("#dash").classList.remove("active")}function Zs(i){qn=i,js(),Kt("#menu").hidden=!qn,ao=0,qn||(lo=!0)}function pf(i){ki=i,Kt("nav").innerHTML=i?"<kbd>L</kbd>\u79FB\u52D5 <kbd>R</kbd>\u8996\u70B9 <kbd>\u25A1</kbd>\u30C0\u30C3\u30B7\u30E5 <kbd>\xD7</kbd>\u8DF3\u3076 <kbd>\u25B3</kbd>\u6ED1\u7A7A <kbd>\u25CB</kbd>\u96E2\u3059 <kbd>Create</kbd>\u79FB\u52D5\u5148":"<kbd>WASD</kbd>\u79FB\u52D5 <kbd>Shift</kbd>\u8D70\u308B <kbd>Space</kbd>\u8DF3\u3076\u30FB\u6ED1\u7A7A <kbd>C</kbd>\u96E2\u3059 <kbd>Esc</kbd>\u4F11\u61A9"}function r0(i){let t=Array.from(navigator.getGamepads?.()||[]).find(S=>S?.mapping==="standard"),e=S=>{let p=t?.axes[S]||0;return Math.sign(p)*Math.max(0,Math.abs(p)-.17)/.83},n=S=>t?.buttons[S]?.value||0,s=Array.from({length:16},(S,p)=>n(p)>.5),r=e(1)<-.55||e(0)<-.55?-1:e(1)>.55||e(0)>.55?1:0,o=r!==af[16]?r:0,a=s.map((S,p)=>S&&!af[p]);if(af=[...s,r],!uf||document.hidden)return;if(!e(0)&&!e(1)&&!e(2)&&!e(3)&&n(7)<.1&&!s.some(Boolean)&&(oi=!1),!oi&&(e(0)||e(1)||e(2)||e(3)||a.some(Boolean))&&!ki&&pf(!0),xi.active){if(!oi){let S=a[12]||a[14]?-1:a[13]||a[15]?1:o;xi.input(a[8]||a[9]?"cancel":a[1]?"back":S||(a[0]?"choose":0))}return}if(!oi&&a[8]){iu();return}if(!oi&&a[9]){Zs(!qn);return}if(qn)return;!oi&&a[11]&&ff(),oi||(gi||=tt.mode==="air"?a[3]:a[0],zi||=a[1]);let c=(...S)=>Number(S.some(p=>su.has(p))),l=S=>oi?0:e(S),u=ya+c("KeyD","ArrowRight")-c("KeyA","ArrowLeft")+l(0),h=_a+c("KeyW","ArrowUp")-c("KeyS","ArrowDown")-l(1);(u||h||gi||tt.mode!=="walk")&&(yi=!1),s0((c("KeyE")-c("KeyQ")+l(2))*i*2.1,-l(3)*i*1.35);let f=2.8+5.7*(ru||c("ShiftLeft","ShiftRight")?1:oi?0:Math.max(n(7),n(2),n(10))),{x:d,z:x,y:_}=tt,m=Ks||!oi&&a[4];if(Ks=!1,m&&(Fe.current||Ko(tt)||Vr(tt))){e0();return}if(Fe.current){if(Fe.current.timer>=1.65){ro(51);return}Fe.move(tt,i,u,h,f,gi),Ks=gi=zi=!1,fs.value+=i,$s(i,tt.x-d,tt.z-x);return}let g=An.update(tt,i,m,zi,u,h);if(Ks=!1,g){yi=!1,gi=zi=!1,fs.value+=i,$s(i,An.dx,An.dz,0);return}mf.update(i,u,h,f,gi,zi),Dp(tt,ds),bp(tt,d,x),An.separate(tt,d,x),gi=zi=!1;let T=tt.mode==="climb"?co((tt.y-1)*.14,0,1.05):0;tt.orbit=$t.damp(tt.orbit,T,5,i),fs.value+=i,$s(i,tt.x-d,tt.z-x,tt.y-_)}function o0(i){let t=ao?Math.min(.085,(i-ao)/1e3):0;ao=i,r0(t),(!qn&&!xi.active||lo)&&(df(),n0(),xa.render(Fe.current?.room||_n,rn),lo=!1),requestAnimationFrame(o0)}function kv(){pf(!1),Kt("#square").onclick=e0,Kt("#portrait")&&(so("portrait","M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Kt("#portrait").onclick=ff),so("home","M3 11L12 3l9 8M5 10v11h5v-7h4v7h5V10"),so("pause","M8 5v14M16 5v14"),so("sound","M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"),Kt("#home").onclick=iu,Kt("#sound").onclick=Km,Kt("#pause").onclick=()=>Zs(!0),Kt("#resume").onclick=()=>Zs(!1),Kt("#restart").onclick=iu,Kt("#jump").onpointerdown=()=>{gi=!0},Kt("#drop").onpointerdown=()=>{zi=!0},Kt("#dash").onclick=()=>{Kt("#dash").classList.toggle("active",ru=!ru)},window.onkeydown=t=>{if(!(t.metaKey||t.ctrlKey||t.altKey)){if(xi.active){let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Escape:"back",Enter:"choose",Space:"choose",KeyR:"cancel"}[t.code];e&&(t.preventDefault(),t.repeat||xi.input(e));return}if(t.code==="Escape"&&!t.repeat){Zs(!qn);return}if(!qn){if(ki&&pf(!1),t.code==="KeyV"&&!t.repeat){ff();return}if(t.code==="KeyF"&&!t.repeat){Ks=!0;return}if(t.code==="Space"){t.preventDefault(),t.repeat||(gi=!0);return}if(t.code==="KeyC"){t.repeat||(zi=!0);return}if(t.code==="KeyR"&&!t.repeat){iu();return}t.code.startsWith("Arrow")&&t.preventDefault(),t.repeat||su.add(t.code)}}},window.onkeyup=t=>su.delete(t.code),window.onblur=()=>{uf=!1,xi.active&&xi.input("cancel"),Zs(!0)},window.onfocus=()=>{uf=!0,js()},document.onvisibilitychange=()=>{document.hidden&&Zs(!0)},nu.onpointerdown=t=>{!qn&&t.button===0&&(mi={id:t.pointerId,x:t.clientX,y:t.clientY})},nu.onwheel=t=>{qn||(tt.zoom=co(tt.zoom+t.deltaY*.008,2.2,8))};function i(t){let e=Kt("#stick").getBoundingClientRect(),n=t.clientX-e.x-e.width/2,s=t.clientY-e.y-e.height/2,r=Math.max(30,Math.hypot(n,s));ya=n/r,_a=-s/r,Kt("#stick i").style.transform="translate("+ya*30+"px,"+-_a*30+"px)"}Kt("#stick").onpointerdown=t=>{ga=t.pointerId,i(t)},window.onpointermove=t=>{t.pointerId===ga&&i(t),mi?.id===t.pointerId&&(s0((t.clientX-mi.x)*.005,(mi.y-t.clientY)*.004),mi.x=t.clientX,mi.y=t.clientY)},window.onpointercancel=window.onpointerup=t=>{mi?.id===t.pointerId&&(mi=null),ga===t.pointerId&&(ga=null,ya=_a=0,Kt("#stick i").style.transform="")},nu.onpointerleave=t=>{t.pointerType==="mouse"&&(mi=null)},window.onresize=()=>{let t=Math.min(devicePixelRatio,1600/innerWidth,1e3/innerHeight,matchMedia("(pointer:coarse)").matches?1.35:2);xa.setSize(innerWidth*t,innerHeight*t,!1),rn.aspect=innerWidth/innerHeight,rn.fov=rn.aspect<1?68:61,rn.updateProjectionMatrix(),lo=!0},window.onresize()}async function Vv(){xa=new Xo({canvas:nu,antialias:!matchMedia("(pointer:coarse)").matches});let i=[];await Ym(zv,t=>{Ip(t),yp(t),t.index.count&&i.push(t)}),Kt("#loading").textContent="\u7DDA\u8DEF\u3068\u5EFA\u7269\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026",Lp(_n,i,ai,Un,oo);for(let t=0;t<Un.width;t++){let e=1024*(t/Un.width-.5),n=Gn(e),s=12.25*Math.hypot(1,(Gn(e+1)-Gn(e-1))*.5),r=t*Un.width+Un.width/2;oo.fill(0,Math.ceil(r+(n-s)*Un.width/1024),Math.ceil(r+(n+s)*Un.width/1024))}An=Np(_n,i,Un),wp(_n,i,fs),ds=Rm(i,ai),mf=Im(tt,ds,$m,va),cf=Pm(Ce);for(let[t,e]of[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]])lf.push([...["upper","lower","paw"].map(n=>Ce.getObjectByName(t+"_"+n)),e]);if(Fe=Ap(xa,_n,ma,Ce,Js,ai),kv(),ba(),$s(0,0,0),!va(tt.x,tt.z))throw Error("spawn obstructed");Kt("#loading").hidden=!0,typeof WALK_TEST<"u"&&(window.probe={tower:Fe,changeFloor:ro,rail:An,state:tt,clear:va,move:$m,cam:rn,legs:lf,reset:ba,controls:r0,camera:df,wall:hf,geo:ds,wings:cf,dog:Ce,draw:()=>{df(),n0(),xa.render(Fe.current?.room||_n,rn)}}),requestAnimationFrame(o0)}Vv().catch(i=>{console.error(i),Kt("#loading").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002WebGL 2 \u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"});})();
