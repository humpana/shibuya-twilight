(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Of=0,Du=1,zf=2;var Lu=1,kf=2,ri=3,Fn=0,Qe=1,ye=2,Ci=0,fs=1,bs=2,Uu=3,Nu=4,Vf=5,Wi=100,Gf=101,Hf=102,Wf=103,Xf=104,qf=200,Yf=201,Zf=202,Kf=203,Va=204,Ga=205,Jf=206,$f=207,jf=208,Qf=209,td=210,ed=211,nd=212,id=213,sd=214,vc=0,Mc=1,bc=2,ds=3,Sc=4,Tc=5,wc=6,Ac=7,Fu=0,rd=1,od=2,Ri=0,ad=1,cd=2,ld=3,ud=4,hd=5,fd=6,dd=7;var Bu=300,Ss=301,Ts=302,Ec=303,Cc=304,wo=306,Ha=1e3,Hi=1001,Wa=1002,xn=1003,pd=1004;var Ao=1005;var Kn=1006,Rc=1007;var Zi=1008;var Pn=1009,Ou=1010,zu=1011,Mr=1012,Ic=1013,Ki=1014,Jn=1015,Ji=1016,Pc=1017,Dc=1018,br=1020,ku=35902,Vu=35899,Gu=1021,Hu=1022,zn=1023,lr=1026,Sr=1027,Lc=1028,Uc=1029,Wu=1030,Nc=1031;var Fc=1033,Eo=33776,Co=33777,Ro=33778,Io=33779,Bc=35840,Oc=35841,zc=35842,kc=35843,Vc=36196,Gc=37492,Hc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,Jc=37814,$c=37815,jc=37816,Qc=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,cl=36284,ll=36285,ul=36286;var co=2300,Xa=2301,za=2302,Su=2400,Tu=2401,wu=2402;var md=3200,gd=3201;var Xu=0,xd=1,Ii="",de="srgb",ps="srgb-linear",lo="linear",me="srgb";var hs=7680;var Au=519,yd=512,_d=513,vd=514,qu=515,Md=516,bd=517,Sd=518,Td=519,qa=35044;var Yu="300 es",Zn=2e3,uo=2001;var bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,so=Math.PI/180,ur=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function Zu(i,t){return(i%t+t)%t}function Jm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $m(i,t,e){return i!==t?(e-i)/(t-i):0}function ro(i,t,e){return(1-e)*i+e*t}function jm(i,t,e,n){return ro(i,t,1-Math.exp(-e*n))}function Qm(i,t=1){return t-Math.abs(Zu(i,t*2)-t)}function t0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function e0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function n0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function i0(i,t){return i+Math.random()*(t-i)}function s0(i){return i*(.5-Math.random())}function r0(i){i!==void 0&&(uf=i);let t=uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function o0(i){return i*so}function a0(i){return i*ur}function c0(i){return(i&i-1)===0&&i!==0}function l0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function u0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var le={DEG2RAD:so,RAD2DEG:ur,generateUUID:vi,clamp:Gt,euclideanModulo:Zu,mapLinear:Jm,inverseLerp:$m,lerp:ro,damp:jm,pingpong:Qm,smoothstep:t0,smootherstep:e0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:o0,radToDeg:a0,isPowerOfTwo:c0,ceilPowerOfTwo:l0,floorPowerOfTwo:u0,setQuaternionFromProperEuler:h0,normalize:fe,denormalize:Yn},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=y;return}if(h!==y||c!==f||l!==d||u!==x){let m=1-a,g=c*f+l*d+u*x+h*y,S=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let _=Math.sqrt(M),T=Math.atan2(_,g*S);m=Math.sin(m*T)/_,a=Math.sin(a*T)/_}let p=a*S;if(c=c*m+f*p,l=l*m+d*p,u=u*m+x*p,h=h*m+y*p,m===1-a){let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*d-l*f,t[e+1]=c*x+u*f+l*h-a*d,t[e+2]=l*x+u*d+a*f-c*h,t[e+3]=u*x-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new N,hf=new Cn,Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],y=s[0],m=s[3],g=s[6],S=s[1],M=s[4],p=s[7],_=s[2],T=s[5],w=s[8];return r[0]=o*y+a*S+c*_,r[3]=o*m+a*M+c*T,r[6]=o*g+a*p+c*w,r[1]=l*y+u*S+h*_,r[4]=l*m+u*M+h*T,r[7]=l*g+u*p+h*w,r[2]=f*y+d*S+x*_,r[5]=f*m+d*M+x*T,r[8]=f*g+d*p+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,x=e*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=h*y,t[1]=(s*l-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jl.makeScale(t,e)),this}rotate(t){return this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Wt;function Ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=hr("canvas");return i.style.display="block",i}var ff={};function fr(i){i in ff||(ff[i]=!0,console.warn(i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var df=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:t,whitePoint:n,transfer:me,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:de}}}),i}var ee=f0();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qs,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=hr("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},d0=0,dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,tu=new N,ln=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Kn,o=Zi,a=zn,c=Pn,l=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=vi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Bu;ln.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,p=(d+1)/2,_=(g+1)/2,T=(u+f)/4,w=(h+y)/4,A=(x+m)/4;return M>p&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=w/n):p>_?p<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),n=T/s,r=A/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=w/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),xa.subVectors(this.max,jr),Ys.subVectors(t.a,jr),Zs.subVectors(t.b,jr),Ks.subVectors(t.c,jr),Bi.subVectors(Zs,Ys),Oi.subVectors(Ks,Zs),as.subVectors(Ys,Ks);let e=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-as.z,as.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,as.z,0,-as.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-as.y,as.x,0];return!eu(e,Ys,Zs,Ks,xa)||(e=[1,0,0,0,1,0,0,0,1],!eu(e,Ys,Zs,Ks,xa))?!1:(ya.crossVectors(Bi,Oi),e=[ya.x,ya.y,ya.z],eu(e,Ys,Zs,Ks,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new N,new N,new N,new N,new N,new N,new N,new N],Wn=new N,ga=new Ae,Ys=new N,Zs=new N,Ks=new N,Bi=new N,Oi=new N,as=new N,jr=new N,xa=new N,ya=new N,cs=new N;function eu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var m0=new Ae,Qr=new N,nu=new N,Si=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(nu)),this.expandByPoint(Qr.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gi=new N,iu=new N,_a=new N,zi=new N,su=new N,va=new N,ru=new N,Xi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){iu.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=zi.dot(this.direction),c=-zi.dot(_a),l=zi.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(iu).addScaledVector(_a,f),d}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){su.subVectors(e,t),va.subVectors(n,t),ru.crossVectors(su,va);let o=this.direction.dot(ru),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(va.crossVectors(zi,va));if(c<0)return null;let l=a*this.direction.dot(su.cross(zi));if(l<0||c+l>o)return null;let u=-a*zi.dot(ru);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,y,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,y=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,x=l*u,y=l*h;e[0]=f+y*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,x=l*u,y=l*h;e[0]=f-y*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,y=a*h;e[0]=c*u,e[4]=x*l-d,e[8]=f*l+y,e[1]=c*h,e[5]=y*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*u,e[4]=y-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+x,e[10]=f-y*h}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+y,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g0,t,x0)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),ki.crossVectors(n,An),ki.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ki.crossVectors(n,An)),ki.normalize(),Ma.crossVectors(An,ki),s[0]=ki.x,s[4]=Ma.x,s[8]=An.x,s[1]=ki.y,s[5]=Ma.y,s[9]=An.y,s[2]=ki.z,s[6]=Ma.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],y=n[6],m=n[10],g=n[14],S=n[3],M=n[7],p=n[11],_=n[15],T=s[0],w=s[4],A=s[8],v=s[12],b=s[1],C=s[5],E=s[9],L=s[13],R=s[2],U=s[6],I=s[10],O=s[14],z=s[3],W=s[7],J=s[11],F=s[15];return r[0]=o*T+a*b+c*R+l*z,r[4]=o*w+a*C+c*U+l*W,r[8]=o*A+a*E+c*I+l*J,r[12]=o*v+a*L+c*O+l*F,r[1]=u*T+h*b+f*R+d*z,r[5]=u*w+h*C+f*U+d*W,r[9]=u*A+h*E+f*I+d*J,r[13]=u*v+h*L+f*O+d*F,r[2]=x*T+y*b+m*R+g*z,r[6]=x*w+y*C+m*U+g*W,r[10]=x*A+y*E+m*I+g*J,r[14]=x*v+y*L+m*O+g*F,r[3]=S*T+M*b+p*R+_*z,r[7]=S*w+M*C+p*U+_*W,r[11]=S*A+M*E+p*I+_*J,r[15]=S*v+M*L+p*O+_*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],y=t[7],m=t[11],g=t[15];return x*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+y*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+g*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],y=t[13],m=t[14],g=t[15],S=h*m*l-y*f*l+y*c*d-a*m*d-h*c*g+a*f*g,M=x*f*l-u*m*l-x*c*d+o*m*d+u*c*g-o*f*g,p=u*y*l-x*h*l+x*a*d-o*y*d-u*a*g+o*h*g,_=x*h*c-u*y*c-x*a*f+o*y*f+u*a*m-o*h*m,T=e*S+n*M+s*p+r*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=S*w,t[1]=(y*f*r-h*m*r-y*s*d+n*m*d+h*s*g-n*f*g)*w,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*g+n*c*g)*w,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=M*w,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*g+e*f*g)*w,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*g-e*c*g)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=p*w,t[9]=(x*h*r-u*y*r-x*n*d+e*y*d+u*n*g-e*h*g)*w,t[10]=(o*y*r-x*a*r+x*n*l-e*y*l-o*n*g+e*a*g)*w,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=_*w,t[13]=(u*y*s-x*h*s+x*n*f-e*y*f-u*n*m+e*h*m)*w,t[14]=(x*a*s-o*y*s-x*n*c+e*y*c+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,x=r*h,y=o*u,m=o*h,g=a*h,S=c*l,M=c*u,p=c*h,_=n.x,T=n.y,w=n.z;return s[0]=(1-(y+g))*_,s[1]=(d+p)*_,s[2]=(x-M)*_,s[3]=0,s[4]=(d-p)*T,s[5]=(1-(f+g))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(x+M)*w,s[9]=(m-S)*w,s[10]=(1-(f+y))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,u=1/o,h=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===Zn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===uo)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===Zn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===uo)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new N,Xn=new Ft,g0=new N(0,0,0),x0=new N(1,1,1),ki=new N,Ma=new N,An=new N,mf=new Ft,gf=new Cn,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,xf=new N,$s=new Cn,xi=new Ft,ba=new N,to=new N,_0=new N,v0=new Cn,yf=new N(1,0,0),_f=new N(0,1,0),vf=new N(0,0,1),Mf={type:"added"},M0={type:"removed"},js={type:"childadded",child:null},ou={type:"childremoved",child:null},je=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Rn,n=new Cn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Wt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(to,ba,this.up):xi.lookAt(ba,to,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(xi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),js.child=t,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,v0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new N(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new N,yi=new N,au=new N,_i=new N,Qs=new N,tr=new N,bf=new N,cu=new N,lu=new N,uu=new N,hu=new Se,fu=new Se,du=new Se,cn=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),yi.subVectors(n,e),au.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(yi),c=qn.dot(au),l=yi.dot(yi),u=yi.dot(au),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return hu.setScalar(0),fu.setScalar(0),du.setScalar(0),hu.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,n),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hu,r.x),o.addScaledVector(fu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),yi.subVectors(t,e),qn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),tr.subVectors(r,n),cu.subVectors(t,n);let c=Qs.dot(cu),l=tr.dot(cu);if(c<=0&&l<=0)return e.copy(n);lu.subVectors(t,s);let u=Qs.dot(lu),h=tr.dot(lu);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Qs,o);uu.subVectors(t,r);let d=Qs.dot(uu),x=tr.dot(uu);if(x>=0&&d<=x)return e.copy(r);let y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(tr,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return bf.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(bf,a);let g=1/(m+y+f);return o=y*g,a=f*g,e.copy(n).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function pu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Zu(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pu(o,r,t+1/3),this.g=pu(o,r,t),this.b=pu(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return ee.workingToColorSpace(on.copy(this),t),Math.round(Gt(on.r*255,0,255))*65536+Math.round(Gt(on.g*255,0,255))*256+Math.round(Gt(on.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=de){ee.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Sa);let n=ro(Vi.h,Sa.h,e),s=ro(Vi.s,Sa.s,e),r=ro(Vi.l,Sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Lt;Lt.NAMES=Ed;var b0=0,Ti=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=fs,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jt=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new N,Ta=new vt,S0=0,te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qa,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qa&&(t.usage=this.usage),t}};var fo=class extends te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends te{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=0,Nn=new Ft,mu=new je,er=new N,En=new Ae,eo=new Ae,Xe=new N,he=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?po:fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(En.min,eo.min),En.expandByPoint(Xe),Xe.addVectors(En.max,eo.max),En.expandByPoint(Xe)):(En.expandByPoint(eo.min),En.expandByPoint(eo.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Xe.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(t,l),Xe.add(er)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new N,c[A]=new N;let l=new N,u=new N,h=new N,f=new vt,d=new vt,x=new vt,y=new N,m=new N;function g(A,v,b){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),x.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(C),a[A].add(y),a[v].add(y),a[b].add(y),c[A].add(m),c[v].add(m),c[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,v=S.length;A<v;++A){let b=S[A],C=b.start,E=b.count;for(let L=C,R=C+E;L<R;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new N,p=new N,_=new N,T=new N;function w(A){_.fromBufferAttribute(s,A),T.copy(_);let v=a[A];M.copy(v),M.sub(_.multiplyScalar(_.dot(v))).normalize(),p.crossVectors(T,v);let C=p.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,v=S.length;A<v;++A){let b=S[A],C=b.start,E=b.count;for(let L=C,R=C+E;L<R;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let g=0;g<u;g++)f[x++]=l[d++]}return new te(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new Ft,ls=new Xi,wa=new Si,Tf=new N,Aa=new N,Ea=new N,Ca=new N,gu=new N,Ra=new N,wf=new N,Ia=new N,zt=class extends je{constructor(t=new he,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gu.fromBufferAttribute(h,t),o?Ra.addScaledVector(gu,u):Ra.addScaledVector(gu.sub(e),u))}e.add(Ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(wa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(wa,Tf)===null||ls.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],g=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let p=S,_=M;p<_;p+=3){let T=a.getX(p),w=a.getX(p+1),A=a.getX(p+2);s=Pa(this,g,t,n,l,u,h,T,w,A),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=x,g=y;m<g;m+=3){let S=a.getX(m),M=a.getX(m+1),p=a.getX(m+2);s=Pa(this,o,t,n,l,u,h,S,M,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],g=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let p=S,_=M;p<_;p+=3){let T=p,w=p+1,A=p+2;s=Pa(this,g,t,n,l,u,h,T,w,A),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=x,g=y;m<g;m+=3){let S=m,M=m+1,p=m+2;s=Pa(this,o,t,n,l,u,h,S,M,p),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function w0(i,t,e,n,s,r,o,a){let c;if(t.side===Qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fn,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ia);return l<e.near||l>e.far?null:{distance:l,point:Ia.clone(),object:i}}function Pa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Aa),i.getVertexPosition(c,Ea),i.getVertexPosition(l,Ca);let u=w0(i,t,e,n,Aa,Ea,Ca,wf);if(u){let h=new N;cn.getBarycoord(wf,Aa,Ea,Ca,h),s&&(u.uv=cn.getInterpolatedAttribute(s,a,c,l,h,new vt)),r&&(u.uv1=cn.getInterpolatedAttribute(r,a,c,l,h,new vt)),o&&(u.normal=cn.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};cn.getNormal(Aa,Ea,Ca,f.normal),u.face=f,u.barycoord=h}return u}var ce=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function x(y,m,g,S,M,p,_,T,w,A,v){let b=p/w,C=_/A,E=p/2,L=_/2,R=T/2,U=w+1,I=A+1,O=0,z=0,W=new N;for(let J=0;J<I;J++){let F=J*C-L;for(let V=0;V<U;V++){let Z=V*b-E;W[y]=Z*S,W[m]=F*M,W[g]=R,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=T>0?1:-1,u.push(W.x,W.y,W.z),h.push(V/w),h.push(1-J/A),O+=1}}for(let J=0;J<A;J++)for(let F=0;F<w;F++){let V=f+F+U*J,Z=f+F+U*(J+1),Q=f+(F+1)+U*(J+1),nt=f+(F+1)+U*J;c.push(V,Z,nt),c.push(Z,Q,nt),z+=6}a.addGroup(d,z,v),d+=z,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function A0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var hl={clone:ws,merge:un},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new N,Af=new vt,Ef=new vt,ze=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Ef),e.subVectors(Ef,Af)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,Ja=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new ze(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new ze(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new ze(nr,ir,t,e);a.layers=this.layers,this.add(a);let c=new ze(nr,ir,t,e);c.layers=this.layers,this.add(c);let l=new ze(nr,ir,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},go=class extends ln{constructor(t=[],e=Ss,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ce(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Ci});r.uniforms.tEquirect.value=e;let o=new zt(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Kn),new Ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pe=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},R0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ms=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qa,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new N,gs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ja=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=xn,u=xn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Ft,Cf=new Ft,Da=[],Rf=new Ae,I0=new Ft,no=new zt,io=new Si,wi=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ae),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Rf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),io.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Cf.multiplyMatrices(n,sr),no.matrixWorld=Cf,no.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let c=Da[o];c.instanceId=r,c.object=this,e.push(c)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(s*this.count),s,this.count,Lc,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xu=new N,P0=new N,D0=new Wt,an=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||D0.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Si,L0=new vt(.5,.5),La=new N,yr=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,o=new an){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],y=r[9],m=r[10],g=r[11],S=r[12],M=r[13],p=r[14],_=r[15];if(s[0].setComponents(l-o,d-u,g-x,_-S).normalize(),s[1].setComponents(l+o,d+u,g+x,_+S).normalize(),s[2].setComponents(l+a,d+h,g+y,_+M).normalize(),s[3].setComponents(l-a,d-h,g-y,_-M).normalize(),n)s[4].setComponents(c,f,m,p).normalize(),s[5].setComponents(l-c,d-f,g-m,_-p).normalize();else if(s[4].setComponents(l-c,d-f,g-m,_-p).normalize(),e===Zn)s[5].setComponents(l+c,d+f,g+m,_+p).normalize();else if(e===uo)s[5].setComponents(c,f,m,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=L0.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qa=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},If=new Ft,Eu=new Xi,Ua=new Si,Na=new N,xo=class extends je{constructor(t=new he,e=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;If.copy(s).invert(),Eu.copy(t.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,y=d;x<y;x++){let m=l.getX(x);Na.fromBufferAttribute(h,m),Pf(Na,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,y=d;x<y;x++)Na.fromBufferAttribute(h,x),Pf(Na,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(i,t,e,n,s,r,o){let a=Eu.distanceSqToPoint(i);if(a<e){let c=new N;Eu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qe=class extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yo=class extends ln{constructor(t,e,n=Ki,s,r,o,a=xn,c=xn,l,u=lr,h=1){if(u!==lr&&u!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_o=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ye=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,y=[],m=n/2,g=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function S(){let p=new N,_=new N,T=0,w=(e-t)/n;for(let A=0;A<=r;A++){let v=[],b=A/r,C=b*(e-t)+t;for(let E=0;E<=s;E++){let L=E/s,R=L*c+a,U=Math.sin(R),I=Math.cos(R);_.x=C*U,_.y=-b*n+m,_.z=C*I,h.push(_.x,_.y,_.z),p.set(U,w,I).normalize(),f.push(p.x,p.y,p.z),d.push(L,1-b),v.push(x++)}y.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=y[v][A],C=y[v+1][A],E=y[v+1][A+1],L=y[v][A+1];(t>0||v!==0)&&(u.push(b,C,L),T+=3),(e>0||v!==r-1)&&(u.push(C,E,L),T+=3)}l.addGroup(g,T,0),g+=T}function M(p){let _=x,T=new vt,w=new N,A=0,v=p===!0?t:e,b=p===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),x++;let C=x;for(let E=0;E<=s;E++){let R=E/s*c+a,U=Math.cos(R),I=Math.sin(R);w.x=v*I,w.y=m*b,w.z=v*U,h.push(w.x,w.y,w.z),f.push(0,b,0),T.x=U*.5+.5,T.y=I*.5*b+.5,d.push(T.x,T.y),x++}for(let E=0;E<s;E++){let L=_+E,R=C+E;p===!0?u.push(R,R+1,L):u.push(R+1,R,L),A+=3}l.addGroup(g,A,p===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var tc=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new N,p=new N,_=new N;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],p),d(e[T+2],_),c(M,p,_,S)}function c(S,M,p,_){let T=_+1,w=[];for(let A=0;A<=T;A++){w[A]=[];let v=S.clone().lerp(p,A/T),b=M.clone().lerp(p,A/T),C=T-A;for(let E=0;E<=C;E++)E===0&&A===T?w[A][E]=v:w[A][E]=v.clone().lerp(b,E/C)}for(let A=0;A<T;A++)for(let v=0;v<2*(T-A)-1;v++){let b=Math.floor(v/2);v%2===0?(f(w[A][b+1]),f(w[A+1][b]),f(w[A][b])):(f(w[A][b+1]),f(w[A+1][b+1]),f(w[A+1][b]))}}function l(S){let M=new N;for(let p=0;p<r.length;p+=3)M.x=r[p+0],M.y=r[p+1],M.z=r[p+2],M.normalize().multiplyScalar(S),r[p+0]=M.x,r[p+1]=M.y,r[p+2]=M.z}function u(){let S=new N;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let p=m(S)/2/Math.PI+.5,_=g(S)/Math.PI+.5;o.push(p,1-_)}x(),h()}function h(){for(let S=0;S<o.length;S+=6){let M=o[S+0],p=o[S+2],_=o[S+4],T=Math.max(M,p,_),w=Math.min(M,p,_);T>.9&&w<.1&&(M<.2&&(o[S+0]+=1),p<.2&&(o[S+2]+=1),_<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,M){let p=S*3;M.x=t[p+0],M.y=t[p+1],M.z=t[p+2]}function x(){let S=new N,M=new N,p=new N,_=new N,T=new vt,w=new vt,A=new vt;for(let v=0,b=0;v<r.length;v+=9,b+=6){S.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),p.set(r[v+6],r[v+7],r[v+8]),T.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),_.copy(S).add(M).add(p).divideScalar(3);let C=m(_);y(T,b+0,S,C),y(w,b+2,M,C),y(A,b+4,p,C)}}function y(S,M,p,_){_<0&&S.x===1&&(o[M]=S.x-1),p.x===0&&p.z===0&&(o[M]=_/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Ft;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Gt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},vo=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ec=class extends vo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fa=new N,yu=new $u,_u=new $u,vu=new $u,Ai=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),l=Fa);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),yu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,y,m),_u.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,y,m),vu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),_u.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),vu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(yu.calc(c),_u.calc(c),vu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Df(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function U0(i,t){let e=1-i;return e*e*t}function N0(i,t){return 2*(1-i)*i*t}function F0(i,t){return i*i*t}function oo(i,t,e,n){return U0(i,t)+N0(i,e)+F0(i,n)}function B0(i,t){let e=1-i;return e*e*e*t}function O0(i,t){let e=1-i;return 3*e*e*i*t}function z0(i,t){return 3*(1-i)*i*i*t}function k0(i,t){return i*i*i*t}function ao(i,t,e,n,s){return B0(i,t)+O0(i,e)+z0(i,n)+k0(i,s)}var nc=class extends Bn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends Bn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Bn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Bn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Bn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xs=class extends Bn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Df(a,c.x,l.x,u.x,h.x),Df(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},V0=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:Ai,CubicBezierCurve:nc,CubicBezierCurve3:ic,EllipseCurve:vo,LineCurve:sc,LineCurve3:rc,QuadraticBezierCurve:oc,QuadraticBezierCurve3:xs,SplineCurve:ac});var ys=class i extends tc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var oe=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],x=[],y=[],m=[];for(let g=0;g<u;g++){let S=g*f-o;for(let M=0;M<l;M++){let p=M*h-r;x.push(p,-S,0),y.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<a;S++){let M=S+l*g,p=S+l*(g+1),_=S+1+l*(g+1),T=S+1+l*g;d.push(M,p,T),d.push(p,_,T)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var si=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],x=[],y=[],m=[];for(let g=0;g<=n;g++){let S=[],M=g/n,p=0;g===0&&o===0?p=.5/e:g===n&&c===Math.PI&&(p=-.5/e);for(let _=0;_<=e;_++){let T=_/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(T+p,1-M),S.push(l++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let M=u[g][S+1],p=u[g][S],_=u[g+1][S],T=u[g+1][S+1];(g!==0||o>0)&&d.push(M,p,T),(g!==n-1||c<Math.PI)&&d.push(p,_,T)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _r=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let y=x/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let y=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,g=(s+1)*(d-1)+x,S=(s+1)*d+x;o.push(y,m,S),o.push(m,g,S)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _s=class i extends he{constructor(t=new xs(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new vt,u=new N,h=[],f=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),S(),g()}function m(M){u=t.getPointAt(M/e,u);let p=o.normals[M],_=o.binormals[M];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,A=Math.sin(w),v=-Math.cos(w);c.x=v*p.x+A*_.x,c.y=v*p.y+A*_.y,c.z=v*p.z+A*_.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let p=1;p<=s;p++){let _=(s+1)*(M-1)+(p-1),T=(s+1)*M+(p-1),w=(s+1)*M+p,A=(s+1)*(M-1)+p;x.push(_,T,A),x.push(T,w,A)}}function S(){for(let M=0;M<=e;M++)for(let p=0;p<=s;p++)l.x=M/e,l.y=p/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new V0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ve=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cc=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lc=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ba(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uc=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,a=2*e-n;break;case wu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tu:o=t,c=2*n-e;break;case wu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,g=-f*m+2*f*y-f*x,S=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,M=(-1-d)*m+(1.5+d)*y+.5*x,p=d*m-d*y;for(let _=0;_!==a;++_)r[_]=g*o[u+_]+S*o[l+_]+M*o[c+_]+p*o[h+_];return r}},hc=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},fc=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ba(e,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ba(t.times,Array),values:Ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&G0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let y=e[h+x];if(y!==e[f+x]||y!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Xa;var qi=class extends In{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=co;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="color";var pc=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="number";var mc=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends In{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=co;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="vector";var ka={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cd=new xc,vr=class{constructor(t){this.manager=t!==void 0?t:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,yc=class extends vr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ka.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=rr.get(o);h===void 0&&(h=[],rr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=hr("img");function c(){u(),e&&e(this);let h=rr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}rr.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),ka.remove(`image:${t}`);let f=rr.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ka.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var On=class extends vr{constructor(t){super(t)}load(t,e,n,s){let r=new ln,o=new yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},bo=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ms=class extends bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Mu=new Ft,Lf=new N,Uf=new N,Cu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lf),Uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uf),e.updateMatrixWorld(),Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var So=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ru=class extends Cu{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Ru}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _c=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ju="\\[\\]\\.:\\/",H0=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",W0="[^"+ju.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",Qu),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),Z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),K0=new RegExp("^"+X0+q0+Y0+Z0+"$"),J0=["material","materials","bones","map"],Iu=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(t){let e=K0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Iu;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tv=new Float32Array(1);var Nf=new Ft,To=class{constructor(t,e,n=0,s=1/0){this.ray=new Xi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nf),this}intersectObject(t,e=!0,n=[]){return Pu(t,this,n,e),n.sort(Ff),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pu(t[s],this,n,e);return n.sort(Ff),n}};function Ff(i,t){return i.distance-t.distance}function Pu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Pu(r[o],t,e,!0)}}var Bf=new N,Oa=new N,or=new N,ar=new N,bu=new N,$0=new N,j0=new N,dn=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Bf.subVectors(t,this.start),Oa.subVectors(this.end,this.start);let n=Oa.dot(Oa),r=Oa.dot(Bf)/n;return e&&(r=Gt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=$0,n=j0){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;or.subVectors(l,a),ar.subVectors(u,c),bu.subVectors(a,c);let h=or.dot(or),f=ar.dot(ar),d=ar.dot(bu);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Gt(o,0,1);else{let x=or.dot(bu);if(f<=s)o=0,r=Gt(-x/h,0,1);else{let y=or.dot(ar),m=h*f-y*y;m!==0?r=Gt((y*d-x*f)/m,0,1):r=0,o=(y*r+d)/f,o<0?(o=0,r=Gt(-x/h,0,1)):o>1&&(o=1,r=Gt((y-x)/h,0,1))}}return e.copy(a).add(or.multiplyScalar(r)),n.copy(c).add(ar.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function th(i,t,e,n){let s=Q0(n);switch(e){case Gu:return i*t;case Lc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Wu:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case Hu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case kc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case zc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ll:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q0(i){switch(i){case Pn:case Ou:return{byteLength:1,components:1};case Mr:case zu:case Ji:return{byteLength:2,components:1};case Pc:case Dc:return{byteLength:2,components:4};case Ki:case Ic:case Jn:return{byteLength:4,components:1};case ku:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ig(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],y=h[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#endif`,Jg=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,nx=`struct PhysicalMaterial {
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
}`,ix=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,w1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,C1=`#define STANDARD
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
}`,R1=`#define TOON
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
}`,I1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,N1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:ug,aomap_pars_fragment:hg,batching_pars_vertex:fg,batching_vertex:dg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:yg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:bg,color_fragment:Sg,color_pars_fragment:Tg,color_pars_vertex:wg,color_vertex:Ag,common:Eg,cube_uv_reflection_fragment:Cg,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Pg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Lg,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:Fg,envmap_common_pars_fragment:Bg,envmap_pars_fragment:Og,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Jg,envmap_vertex:kg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Hg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Kg,lights_toon_fragment:$g,lights_toon_pars_fragment:jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:rx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:lx,map_fragment:ux,map_pars_fragment:hx,map_particle_fragment:fx,map_particle_pars_fragment:dx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:yx,morphtarget_pars_vertex:_x,morphtarget_vertex:vx,normal_fragment_begin:Mx,normal_fragment_maps:bx,normal_pars_fragment:Sx,normal_pars_vertex:Tx,normal_vertex:wx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Ix,opaque_fragment:Px,packing:Dx,premultiplied_alpha_fragment:Lx,project_vertex:Ux,dithering_fragment:Nx,dithering_pars_fragment:Fx,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:kx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Hx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:Zx,tonemapping_fragment:Kx,tonemapping_pars_fragment:Jx,transmission_fragment:$x,transmission_pars_fragment:jx,uv_pars_fragment:Qx,uv_pars_vertex:t1,uv_vertex:e1,worldpos_vertex:n1,background_vert:i1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:c1,depth_vert:l1,depth_frag:u1,distanceRGBA_vert:h1,distanceRGBA_frag:f1,equirect_vert:d1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:x1,meshbasic_frag:y1,meshlambert_vert:_1,meshlambert_frag:v1,meshmatcap_vert:M1,meshmatcap_frag:b1,meshnormal_vert:S1,meshnormal_frag:T1,meshphong_vert:w1,meshphong_frag:A1,meshphysical_vert:E1,meshphysical_frag:C1,meshtoon_vert:R1,meshtoon_frag:I1,points_vert:P1,points_frag:D1,shadow_vert:L1,shadow_frag:U1,sprite_vert:N1,sprite_frag:F1},gt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},oi={basic:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:un([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:un([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:un([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:un([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:un([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:un([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:un([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:un([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:un([gt.common,gt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:un([gt.lights,gt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};oi.physical={uniforms:un([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var fl={r:0,b:0,g:0},As=new Rn,B1=new Ft;function O1(i,t,e,n,s,r,o){let a=new Lt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function x(M){let p=M.isScene===!0?M.background:null;return p&&p.isTexture&&(p=(M.backgroundBlurriness>0?e:t).get(p)),p}function y(M){let p=!1,_=x(M);_===null?g(a,c):_&&_.isColor&&(g(_,1),p=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,p){let _=x(p);_&&(_.isCubeTexture||_.mapping===wo)?(u===void 0&&(u=new zt(new ce(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:ws(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),As.copy(p.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(As)),u.material.toneMapped=ee.getTransfer(_.colorSpace)!==me,(h!==_||f!==_.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new zt(new oe(2,2),new re({name:"BackgroundMaterial",uniforms:ws(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ee.getTransfer(_.colorSpace)!==me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,p){M.getRGB(fl,Ju(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,p,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,p=1){a.set(M),c=p,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,g(a,c)},render:y,addToRenderList:m,dispose:S}}function z1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,E,L,R){let U=!1,I=h(L,E,C);r!==I&&(r=I,l(r.object)),U=d(b,L,E,R),U&&x(b,L,E,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,p(b,C,E,L),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,E){let L=E.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let U=R[C.id];U===void 0&&(U={},R[C.id]=U);let I=U[L];return I===void 0&&(I=f(c()),U[L]=I),I}function f(b){let C=[],E=[],L=[];for(let R=0;R<e;R++)C[R]=0,E[R]=0,L[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,C,E,L){let R=r.attributes,U=C.attributes,I=0,O=E.getAttributes();for(let z in O)if(O[z].location>=0){let J=R[z],F=U[z];if(F===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),J===void 0||J.attribute!==F||F&&J.data!==F.data)return!0;I++}return r.attributesNum!==I||r.index!==L}function x(b,C,E,L){let R={},U=C.attributes,I=0,O=E.getAttributes();for(let z in O)if(O[z].location>=0){let J=U[z];J===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let F={};F.attribute=J,J&&J.data&&(F.data=J.data),R[z]=F,I++}r.attributes=R,r.attributesNum=I,r.index=L}function y(){let b=r.newAttributes;for(let C=0,E=b.length;C<E;C++)b[C]=0}function m(b){g(b,0)}function g(b,C){let E=r.newAttributes,L=r.enabledAttributes,R=r.attributeDivisors;E[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),R[b]!==C&&(i.vertexAttribDivisor(b,C),R[b]=C)}function S(){let b=r.newAttributes,C=r.enabledAttributes;for(let E=0,L=C.length;E<L;E++)C[E]!==b[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function M(b,C,E,L,R,U,I){I===!0?i.vertexAttribIPointer(b,C,E,R,U):i.vertexAttribPointer(b,C,E,L,R,U)}function p(b,C,E,L){y();let R=L.attributes,U=E.getAttributes(),I=C.defaultAttributeValues;for(let O in U){let z=U[O];if(z.location>=0){let W=R[O];if(W===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){let J=W.normalized,F=W.itemSize,V=t.get(W);if(V===void 0)continue;let Z=V.buffer,Q=V.type,nt=V.bytesPerElement,G=Q===i.INT||Q===i.UNSIGNED_INT||W.gpuType===Ic;if(W.isInterleavedBufferAttribute){let K=W.data,lt=K.stride,dt=W.offset;if(K.isInstancedInterleavedBuffer){for(let ot=0;ot<z.locationSize;ot++)g(z.location+ot,K.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<z.locationSize;ot++)m(z.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ot=0;ot<z.locationSize;ot++)M(z.location+ot,F/z.locationSize,Q,J,lt*nt,(dt+F/z.locationSize*ot)*nt,G)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)g(z.location+K,W.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let K=0;K<z.locationSize;K++)M(z.location+K,F/z.locationSize,Q,J,F*nt,F/z.locationSize*K*nt,G)}}else if(I!==void 0){let J=I[O];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}S()}function _(){A();for(let b in n){let C=n[b];for(let E in C){let L=C[E];for(let R in L)u(L[R].object),delete L[R];delete C[E]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let E in C){let L=C[E];for(let R in L)u(L[R].object),delete L[R];delete C[E]}delete n[b.id]}function w(b){for(let C in n){let E=n[C];if(E[b.id]===void 0)continue;let L=E[b.id];for(let R in L)u(L[R].object),delete L[R];delete E[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function k1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let x=0;for(let y=0;y<h;y++)x+=u[y]*f[y];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function V1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==zn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Pn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Jn&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),p=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:p,vertexTextures:_,maxSamples:T}}function G1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new an,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let S=r?0:n,M=S*4,p=g.clippingState||null;c.value=p,p=u(x,f,M,d);for(let _=0;_!==M;++_)p[_]=e[_];g.clippingState=p,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let g=d+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,p=d;M!==y;++M,p+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(m,p),m[p+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function H1(i){let t=new WeakMap;function e(o,a){return a===Ec?o.mapping=Ss:a===Cc&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ec||a===Cc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $a(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wr=4,Rd=[.125,.215,.35,.446,.526,.582],Rs=20,eh=new So,Id=new Lt,nh=null,ih=0,sh=0,rh=!1,Cs=(1+Math.sqrt(5))/2,Tr=1/Cs,Pd=[new N(-Cs,Tr,0),new N(Cs,Tr,0),new N(-Tr,0,Cs),new N(Tr,0,Cs),new N(0,Cs,-Tr),new N(0,Cs,Tr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],W1=new N,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=W1}=r;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nh,ih,sh),this._renderer.xr.enabled=rh,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Ji,format:zn,colorSpace:ps,depthBuffer:!1},s=Dd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X1(r)),this._blurMaterial=q1(r,t,e)}return s}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,eh)}_sceneToCubeUV(t,e,n,s,r){let c=new ze(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Id),h.toneMapping=Ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new Jt({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new zt(new ce,y),g=!1,S=t.background;S?S.isColor&&(y.color.copy(S),t.background=null,g=!0):(y.color.copy(Id),g=!0);for(let M=0;M<6;M++){let p=M%3;p===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):p===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let _=this._cubeSize;dl(s,p*_,M>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;dl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,eh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pd[(s-r-1)%Pd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new zt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),y=r/x,m=isFinite(r)?1+Math.floor(u*y):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let g=[],S=0;for(let w=0;w<Rs;++w){let A=w/y,v=Math.exp(-A*A/2);g.push(v),w===0?S+=v:w<m&&(S+=2*v)}for(let w=0;w<g.length;w++)g[w]=g[w]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-n;let p=this._sizeLods[s],_=3*p*(s>M-wr?s-M+wr:0),T=4*(this._cubeSize-p);dl(e,_,T,3*p,2*p),c.setRenderTarget(e),c.render(h,eh)}};function X1(i){let t=[],e=[],n=[],s=i,r=i-wr+1+Rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-wr?c=Rd[o-i+wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,y=3,m=2,g=1,S=new Float32Array(y*x*d),M=new Float32Array(m*x*d),p=new Float32Array(g*x*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,A=T>2?0:-1,v=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];S.set(v,y*x*T),M.set(f,m*x*T);let b=[T,T,T,T,T,T];p.set(b,g*x*T)}let _=new he;_.setAttribute("position",new te(S,y)),_.setAttribute("uv",new te(M,m)),_.setAttribute("faceIndex",new te(p,g)),t.push(_),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dd(i,t,e){let n=new yn(i,t,e);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function q1(i,t,e){let n=new Float32Array(Rs),s=new N(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ld(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ud(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function Y1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ec||c===Cc,u=c===Ss||c===Ts;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ml(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ml(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K1(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,y=0;if(d!==null){let S=d.array;y=d.version;for(let M=0,p=S.length;M<p;M+=3){let _=S[M+0],T=S[M+1],w=S[M+2];f.push(_,T,T,w,w,_)}}else if(x!==void 0){let S=x.array;y=x.version;for(let M=0,p=S.length/3-1;M<p;M+=3){let _=M+0,T=M+1,w=M+2;f.push(_,T,T,w,w,_)}}else return;let m=new(Ku(f)?po:fo)(f,1);m.version=y;let g=r.get(h);g&&t.remove(g),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function J1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),e.update(d,n,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let g=0;g<x;g++)m+=d[g];e.update(m,n,1)}function h(f,d,x,y){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,x);let g=0;for(let S=0;S<x;S++)g+=d[S]*y[S];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j1(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),y===!0&&(M=3);let p=a.attributes.position.count*M,_=1;p>t.maxTextureSize&&(_=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let T=new Float32Array(p*_*4*h),w=new ho(T,p,_,h);w.type=Jn,w.needsUpdate=!0;let A=M*4;for(let b=0;b<h;b++){let C=m[b],E=g[b],L=S[b],R=p*_*4*b;for(let U=0;U<C.count;U++){let I=U*A;d===!0&&(s.fromBufferAttribute(C,U),T[R+I+0]=s.x,T[R+I+1]=s.y,T[R+I+2]=s.z,T[R+I+3]=0),x===!0&&(s.fromBufferAttribute(E,U),T[R+I+4]=s.x,T[R+I+5]=s.y,T[R+I+6]=s.z,T[R+I+7]=0),y===!0&&(s.fromBufferAttribute(L,U),T[R+I+8]=s.x,T[R+I+9]=s.y,T[R+I+10]=s.z,T[R+I+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new vt(p,_)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Q1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qd=new ln,Nd=new yo(1,1),tp=new ho,ep=new Ka,np=new go,Fd=[],Bd=[],Od=new Float32Array(16),zd=new Float32Array(9),kd=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function sy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),He(e,n)}}function ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),He(e,n)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),He(e,n)}}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function hy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function my(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nd.compareFunction=qu,r=Nd):r=Qd,e.setTexture2D(t||r,s)}function gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ep,s)}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||np,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tp,s)}function _y(i){switch(i){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return uy;case 5125:return hy;case 36294:return fy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return yy}}function vy(i,t){i.uniform1fv(this.addr,t)}function My(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function by(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function Sy(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function Ty(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wy(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ay(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ey(i,t){i.uniform1iv(this.addr,t)}function Cy(i,t){i.uniform2iv(this.addr,t)}function Ry(i,t){i.uniform3iv(this.addr,t)}function Iy(i,t){i.uniform4iv(this.addr,t)}function Py(i,t){i.uniform1uiv(this.addr,t)}function Dy(i,t){i.uniform2uiv(this.addr,t)}function Ly(i,t){i.uniform3uiv(this.addr,t)}function Uy(i,t){i.uniform4uiv(this.addr,t)}function Ny(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qd,r[o])}function Fy(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function By(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||np,r[o])}function Oy(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function zy(i){switch(i){case 5126:return vy;case 35664:return My;case 35665:return by;case 35666:return Sy;case 35674:return Ty;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Iy;case 5125:return Py;case 36294:return Dy;case 36295:return Ly;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Oy}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_y(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zy(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function ky(i,t,e){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),o=oh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vd(e,l===void 0?new ah(a,i,t):new ch(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new lh(a),Vd(e,h)),e=h}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ky(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vy=37297,Gy=0;function Hy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hd=new Wt;function Wy(i){ee._getMatrix(Hd,ee.workingColorSpace,i);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Hy(i.getShaderSource(t),a)}else return r}function Xy(i,t){let e=Wy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qy(i,t){let e;switch(t){case ad:e="Linear";break;case cd:e="Reinhard";break;case ld:e="Cineon";break;case ud:e="ACESFilmic";break;case fd:e="AgX";break;case dd:e="Neutral";break;case hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new N;function Yy(){ee.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function Xd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace($y,Qy)}var jy=new Map;function Qy(i,t){let e=Xt[t];if(e===void 0){let n=jy.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uh(e)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(t_,e_)}function e_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function n_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function i_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Ts:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(t="ENVMAP_MODE_REFRACTION"),t}function r_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fu:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case od:t="ENVMAP_BLENDING_ADD";break}return t}function o_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function a_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=n_(e),l=i_(e),u=s_(e),h=r_(e),f=o_(e),d=Zy(e),x=Ky(r),y=s.createProgram(),m,g,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Po).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Po).join(`
`),g.length>0&&(g+=`
`)):(m=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Xy("linearToOutputTexel",e.outputColorSpace),Yy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=uh(o),o=Xd(o,e),o=qd(o,e),a=uh(a),a=Xd(a,e),a=qd(a,e),o=Yd(o),a=Yd(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=S+m+o,p=S+g+a,_=Gd(s,s.VERTEX_SHADER,M),T=Gd(s,s.FRAGMENT_SHADER,p);s.attachShader(y,_),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(y)||"",L=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(T)||"",U=E.trim(),I=L.trim(),O=R.trim(),z=!0,W=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,_,T);else{let J=Wd(s,_,"vertex"),F=Wd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+J+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||O==="")&&(W=!1);W&&(C.diagnostics={runnable:z,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:O,prefix:g}})}s.deleteShader(_),s.deleteShader(T),A=new Ar(s,y),v=Jy(s,y)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Vy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=T,this}var c_=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}};function l_(i,t,e,n,s,r,o){let a=new pr,c=new hh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,C,E,L){let R=E.fog,U=L.geometry,I=v.isMeshStandardMaterial?E.environment:null,O=(v.isMeshStandardMaterial?e:t).get(v.envMap||I),z=O&&O.mapping===wo?O.image.height:null,W=x[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=J!==void 0?J.length:0,V=0;U.morphAttributes.position!==void 0&&(V=1),U.morphAttributes.normal!==void 0&&(V=2),U.morphAttributes.color!==void 0&&(V=3);let Z,Q,nt,G;if(W){let ue=oi[W];Z=ue.vertexShader,Q=ue.fragmentShader}else Z=v.vertexShader,Q=v.fragmentShader,c.update(v),nt=c.getVertexShaderID(v),G=c.getFragmentShaderID(v);let K=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),dt=L.isInstancedMesh===!0,ot=L.isBatchedMesh===!0,St=!!v.map,Zt=!!v.matcap,k=!!O,qt=!!v.aoMap,Ut=!!v.lightMap,It=!!v.bumpMap,pt=!!v.normalMap,ie=!!v.displacementMap,Mt=!!v.emissiveMap,Pt=!!v.metalnessMap,ae=!!v.roughnessMap,ge=v.anisotropy>0,B=v.clearcoat>0,P=v.dispersion>0,Y=v.iridescence>0,et=v.sheen>0,rt=v.transmission>0,tt=ge&&!!v.anisotropyMap,Tt=B&&!!v.clearcoatMap,ft=B&&!!v.clearcoatNormalMap,At=B&&!!v.clearcoatRoughnessMap,Et=Y&&!!v.iridescenceMap,at=Y&&!!v.iridescenceThicknessMap,_t=et&&!!v.sheenColorMap,kt=et&&!!v.sheenRoughnessMap,Dt=!!v.specularMap,xt=!!v.specularColorMap,Yt=!!v.specularIntensityMap,H=rt&&!!v.transmissionMap,ht=rt&&!!v.thicknessMap,mt=!!v.gradientMap,wt=!!v.alphaMap,ct=v.alphaTest>0,st=!!v.alphaHash,Rt=!!v.extensions,Ht=Ri;v.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let be={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:Q,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:G,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:ot,batchingColor:ot&&L._colorsTexture!==null,instancing:dt,instancingColor:dt&&L.instanceColor!==null,instancingMorph:dt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ps,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:Zt,envMap:k,envMapMode:k&&O.mapping,envMapCubeUVHeight:z,aoMap:qt,lightMap:Ut,bumpMap:It,normalMap:pt,displacementMap:f&&ie,emissiveMap:Mt,normalMapObjectSpace:pt&&v.normalMapType===xd,normalMapTangentSpace:pt&&v.normalMapType===Xu,metalnessMap:Pt,roughnessMap:ae,anisotropy:ge,anisotropyMap:tt,clearcoat:B,clearcoatMap:Tt,clearcoatNormalMap:ft,clearcoatRoughnessMap:At,dispersion:P,iridescence:Y,iridescenceMap:Et,iridescenceThicknessMap:at,sheen:et,sheenColorMap:_t,sheenRoughnessMap:kt,specularMap:Dt,specularColorMap:xt,specularIntensityMap:Yt,transmission:rt,transmissionMap:H,thicknessMap:ht,gradientMap:mt,opaque:v.transparent===!1&&v.blending===fs&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:ct,alphaHash:st,combine:v.combine,mapUv:St&&y(v.map.channel),aoMapUv:qt&&y(v.aoMap.channel),lightMapUv:Ut&&y(v.lightMap.channel),bumpMapUv:It&&y(v.bumpMap.channel),normalMapUv:pt&&y(v.normalMap.channel),displacementMapUv:ie&&y(v.displacementMap.channel),emissiveMapUv:Mt&&y(v.emissiveMap.channel),metalnessMapUv:Pt&&y(v.metalnessMap.channel),roughnessMapUv:ae&&y(v.roughnessMap.channel),anisotropyMapUv:tt&&y(v.anisotropyMap.channel),clearcoatMapUv:Tt&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:ft&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:kt&&y(v.sheenRoughnessMap.channel),specularMapUv:Dt&&y(v.specularMap.channel),specularColorMapUv:xt&&y(v.specularColorMap.channel),specularIntensityMapUv:Yt&&y(v.specularIntensityMap.channel),transmissionMapUv:H&&y(v.transmissionMap.channel),thicknessMapUv:ht&&y(v.thicknessMap.channel),alphaMapUv:wt&&y(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||ge),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(St||wt),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:V,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:Mt&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ye,flipSided:v.side===Qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Rt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&v.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function g(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(S(b,v),M(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function M(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function p(v){let b=x[v.type],C;if(b){let E=oi[b];C=hl.clone(E.uniforms)}else C=v.uniforms;return C}function _(v,b){let C;for(let E=0,L=u.length;E<L;E++){let R=u[E];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new a_(i,b,v,r),u.push(C)),C}function T(v){if(--v.usedTimes===0){let b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),v.destroy()}}function w(v){c.remove(v)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:p,acquireProgram:_,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:A}}function u_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,x,y,m){let g=i[t];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},i[t]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=x,g.renderOrder=h.renderOrder,g.z=y,g.group=m),t++,g}function a(h,f,d,x,y,m){let g=o(h,f,d,x,y,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(h,f,d,x,y,m){let g=o(h,f,d,x,y,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(h,f){e.length>1&&e.sort(h||h_),n.length>1&&n.sort(f||Kd),s.length>1&&s.sort(f||Kd)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function f_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jd,i.set(n,[o])):s>=r.length?(o=new Jd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Lt};break;case"SpotLight":e={position:new N,direction:new N,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m_=0;function g_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x_(i){let t=new d_,e=p_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Ft,o=new Ft;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,x=0,y=0,m=0,g=0,S=0,M=0,p=0,_=0,T=0,w=0;l.sort(g_);for(let v=0,b=l.length;v<b;v++){let C=l[v],E=C.color,L=C.intensity,R=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=E.r*L,h+=E.g*L,f+=E.b*L;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],L);w++}else if(C.isDirectionalLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,z=e.get(C);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,S++}n.directional[d]=I,d++}else if(C.isSpotLight){let I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(E).multiplyScalar(L),I.distance=R,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[y]=I;let O=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,O.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[y]=O.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=U,p++}y++}else if(C.isRectAreaLight){let I=t.get(C);I.color.copy(E).multiplyScalar(L),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=I,m++}else if(C.isPointLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let O=C.shadow,z=e.get(C);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=C.shadow.matrix,M++}n.point[x]=I,x++}else if(C.isHemisphereLight){let I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(L),I.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[g]=I,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==x||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==p||A.numSpotMaps!==_||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=p+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,A.directionalLength=d,A.pointLength=x,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=p,A.numSpotMaps=_,A.numLightProbes=w,n.version=m_++)}function c(l,u){let h=0,f=0,d=0,x=0,y=0,m=u.matrixWorldInverse;for(let g=0,S=l.length;g<S;g++){let M=l[g];if(M.isDirectionalLight){let p=n.directional[h];p.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(m),h++}else if(M.isSpotLight){let p=n.spot[d];p.position.setFromMatrixPosition(M.matrixWorld),p.position.applyMatrix4(m),p.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),p.direction.sub(s),p.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let p=n.rectArea[x];p.position.setFromMatrixPosition(M.matrixWorld),p.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),p.halfWidth.set(M.width*.5,0,0),p.halfHeight.set(0,M.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let p=n.point[f];p.position.setFromMatrixPosition(M.matrixWorld),p.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let p=n.hemi[y];p.direction.setFromMatrixPosition(M.matrixWorld),p.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function $d(i){let t=new x_(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function y_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $d(i),t.set(s,[a])):r>=o.length?(a=new $d(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function M_(i,t,e){let n=new yr,s=new vt,r=new vt,o=new Se,a=new cc({depthPacking:gd}),c=new lc,l={},u=e.maxTextureSize,h={[Fn]:Qe,[Qe]:Fn,[ye]:ye},f=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:__,fragmentShader:v_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new he;x.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new zt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let g=this.type;this.render=function(T,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Ci),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let L=g!==ri&&this.type===ri,R=g===ri&&this.type!==ri;for(let U=0,I=T.length;U<I;U++){let O=T[U],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();if(s.multiply(W),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,z.mapSize.y=r.y)),z.map===null||L===!0||R===!0){let F=this.type!==ri?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new yn(s.x,s.y,F),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let J=z.getViewportCount();for(let F=0;F<J;F++){let V=z.getViewport(F);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),E.viewport(o),z.updateMatrices(O,F),n=z.getFrustum(),p(w,A,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===ri&&S(z,A),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(v,b,C)};function S(T,w){let A=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new yn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,A,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,A,d,y,null)}function M(T,w,A,v){let b=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let E=b.uuid,L=w.uuid,R=l[E];R===void 0&&(R={},l[E]=R);let U=R[L];U===void 0&&(U=b.clone(),R[L]=U,w.addEventListener("dispose",_)),b=U}if(b.visible=w.visible,b.wireframe=w.wireframe,v===ri?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:h[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let E=i.properties.get(b);E.light=A}return b}function p(T,w,A,v,b){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ri)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let L=t.update(T),R=T.material;if(Array.isArray(R)){let U=L.groups;for(let I=0,O=U.length;I<O;I++){let z=U[I],W=R[z.materialIndex];if(W&&W.visible){let J=M(T,W,v,b);T.onBeforeShadow(i,T,w,A,L,J,z),i.renderBufferDirect(A,null,L,J,T,z),T.onAfterShadow(i,T,w,A,L,J,z)}}}else if(R.visible){let U=M(T,R,v,b);T.onBeforeShadow(i,T,w,A,L,U,null),i.renderBufferDirect(A,null,L,U,T,null),T.onAfterShadow(i,T,w,A,L,U,null)}}let E=T.children;for(let L=0,R=E.length;L<R;L++)p(E[L],w,A,v,b)}function _(T){T.target.removeEventListener("dispose",_);for(let A in l){let v=l[A],b=T.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var b_={[vc]:Mc,[bc]:wc,[Sc]:Ac,[ds]:Tc,[Mc]:vc,[wc]:bc,[Ac]:Sc,[Tc]:ds};function S_(i,t){function e(){let H=!1,ht=new Se,mt=null,wt=new Se(0,0,0,0);return{setMask:function(ct){mt!==ct&&!H&&(i.colorMask(ct,ct,ct,ct),mt=ct)},setLocked:function(ct){H=ct},setClear:function(ct,st,Rt,Ht,be){be===!0&&(ct*=Ht,st*=Ht,Rt*=Ht),ht.set(ct,st,Rt,Ht),wt.equals(ht)===!1&&(i.clearColor(ct,st,Rt,Ht),wt.copy(ht))},reset:function(){H=!1,mt=null,wt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,mt=null,wt=null,ct=null;return{setReversed:function(st){if(ht!==st){let Rt=t.get("EXT_clip_control");st?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ht=st;let Ht=ct;ct=null,this.setClear(Ht)}},getReversed:function(){return ht},setTest:function(st){st?K(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(st){mt!==st&&!H&&(i.depthMask(st),mt=st)},setFunc:function(st){if(ht&&(st=b_[st]),wt!==st){switch(st){case vc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=st}},setLocked:function(st){H=st},setClear:function(st){ct!==st&&(ht&&(st=1-st),i.clearDepth(st),ct=st)},reset:function(){H=!1,mt=null,wt=null,ct=null,ht=!1}}}function s(){let H=!1,ht=null,mt=null,wt=null,ct=null,st=null,Rt=null,Ht=null,be=null;return{setTest:function(ue){H||(ue?K(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ue){ht!==ue&&!H&&(i.stencilMask(ue),ht=ue)},setFunc:function(ue,pi,ii){(mt!==ue||wt!==pi||ct!==ii)&&(i.stencilFunc(ue,pi,ii),mt=ue,wt=pi,ct=ii)},setOp:function(ue,pi,ii){(st!==ue||Rt!==pi||Ht!==ii)&&(i.stencilOp(ue,pi,ii),st=ue,Rt=pi,Ht=ii)},setLocked:function(ue){H=ue},setClear:function(ue){be!==ue&&(i.clearStencil(ue),be=ue)},reset:function(){H=!1,ht=null,mt=null,wt=null,ct=null,st=null,Rt=null,Ht=null,be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,y=!1,m=null,g=null,S=null,M=null,p=null,_=null,T=null,w=new Lt(0,0,0),A=0,v=!1,b=null,C=null,E=null,L=null,R=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,O=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=O>=2);let W=null,J={},F=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),Z=new Se().fromArray(F),Q=new Se().fromArray(V);function nt(H,ht,mt,wt){let ct=new Uint8Array(4),st=i.createTexture();i.bindTexture(H,st),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<mt;Rt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(ht+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return st}let G={};G[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(ds),It(!1),pt(Du),K(i.CULL_FACE),qt(Ci);function K(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function lt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function dt(H,ht){return h[H]!==ht?(i.bindFramebuffer(H,ht),h[H]=ht,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function ot(H,ht){let mt=d,wt=!1;if(H){mt=f.get(ht),mt===void 0&&(mt=[],f.set(ht,mt));let ct=H.textures;if(mt.length!==ct.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Rt=ct.length;st<Rt;st++)mt[st]=i.COLOR_ATTACHMENT0+st;mt.length=ct.length,wt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(mt)}function St(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let Zt={[Wi]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};Zt[Wf]=i.MIN,Zt[Xf]=i.MAX;let k={[qf]:i.ZERO,[Yf]:i.ONE,[Zf]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(H,ht,mt,wt,ct,st,Rt,Ht,be,ue){if(H===Ci){y===!0&&(lt(i.BLEND),y=!1);return}if(y===!1&&(K(i.BLEND),y=!0),H!==Vf){if(H!==m||ue!==v){if((g!==Wi||p!==Wi)&&(i.blendEquation(i.FUNC_ADD),g=Wi,p=Wi),ue)switch(H){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,M=null,_=null,T=null,w.set(0,0,0),A=0,m=H,v=ue}return}ct=ct||ht,st=st||mt,Rt=Rt||wt,(ht!==g||ct!==p)&&(i.blendEquationSeparate(Zt[ht],Zt[ct]),g=ht,p=ct),(mt!==S||wt!==M||st!==_||Rt!==T)&&(i.blendFuncSeparate(k[mt],k[wt],k[st],k[Rt]),S=mt,M=wt,_=st,T=Rt),(Ht.equals(w)===!1||be!==A)&&(i.blendColor(Ht.r,Ht.g,Ht.b,be),w.copy(Ht),A=be),m=H,v=!1}function Ut(H,ht){H.side===ye?lt(i.CULL_FACE):K(i.CULL_FACE);let mt=H.side===Qe;ht&&(mt=!mt),It(mt),H.blending===fs&&H.transparent===!1?qt(Ci):qt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let wt=H.stencilWrite;a.setTest(wt),wt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Mt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function pt(H){H!==Of?(K(i.CULL_FACE),H!==C&&(H===Du?i.cullFace(i.BACK):H===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),C=H}function ie(H){H!==E&&(I&&i.lineWidth(H),E=H)}function Mt(H,ht,mt){H?(K(i.POLYGON_OFFSET_FILL),(L!==ht||R!==mt)&&(i.polygonOffset(ht,mt),L=ht,R=mt)):lt(i.POLYGON_OFFSET_FILL)}function Pt(H){H?K(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function ae(H){H===void 0&&(H=i.TEXTURE0+U-1),W!==H&&(i.activeTexture(H),W=H)}function ge(H,ht,mt){mt===void 0&&(W===null?mt=i.TEXTURE0+U-1:mt=W);let wt=J[mt];wt===void 0&&(wt={type:void 0,texture:void 0},J[mt]=wt),(wt.type!==H||wt.texture!==ht)&&(W!==mt&&(i.activeTexture(mt),W=mt),i.bindTexture(H,ht||G[H]),wt.type=H,wt.texture=ht)}function B(){let H=J[W];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(H){Z.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Z.copy(H))}function kt(H){Q.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Q.copy(H))}function Dt(H,ht){let mt=l.get(ht);mt===void 0&&(mt=new WeakMap,l.set(ht,mt));let wt=mt.get(H);wt===void 0&&(wt=i.getUniformBlockIndex(ht,H.name),mt.set(H,wt))}function xt(H,ht){let wt=l.get(ht).get(H);c.get(ht)!==wt&&(i.uniformBlockBinding(ht,wt,H.__bindingPointIndex),c.set(ht,wt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,J={},h={},f=new WeakMap,d=[],x=null,y=!1,m=null,g=null,S=null,M=null,p=null,_=null,T=null,w=new Lt(0,0,0),A=0,v=!1,b=null,C=null,E=null,L=null,R=null,Z.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:lt,bindFramebuffer:dt,drawBuffers:ot,useProgram:St,setBlending:qt,setMaterial:Ut,setFlipSided:It,setCullFace:pt,setLineWidth:ie,setPolygonOffset:Mt,setScissorTest:Pt,activeTexture:ae,bindTexture:ge,unbindTexture:B,compressedTexImage2D:P,compressedTexImage3D:Y,texImage2D:Et,texImage3D:at,updateUBOMapping:Dt,uniformBlockBinding:xt,texStorage2D:ft,texStorage3D:At,texSubImage2D:et,texSubImage3D:rt,compressedTexSubImage2D:tt,compressedTexSubImage3D:Tt,scissor:_t,viewport:kt,reset:Yt}}function T_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,P){return d?new OffscreenCanvas(B,P):hr("canvas")}function y(B,P,Y){let et=1,rt=ge(B);if((rt.width>Y||rt.height>Y)&&(et=Y/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let tt=Math.floor(et*rt.width),Tt=Math.floor(et*rt.height);h===void 0&&(h=x(tt,Tt));let ft=P?x(tt,Tt):h;return ft.width=tt,ft.height=Tt,ft.getContext("2d").drawImage(B,0,0,tt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Tt+")."),ft}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),B;return B}function m(B){return B.generateMipmaps}function g(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(B,P,Y,et,rt=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let tt=P;if(P===i.RED&&(Y===i.FLOAT&&(tt=i.R32F),Y===i.HALF_FLOAT&&(tt=i.R16F),Y===i.UNSIGNED_BYTE&&(tt=i.R8)),P===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.R8UI),Y===i.UNSIGNED_SHORT&&(tt=i.R16UI),Y===i.UNSIGNED_INT&&(tt=i.R32UI),Y===i.BYTE&&(tt=i.R8I),Y===i.SHORT&&(tt=i.R16I),Y===i.INT&&(tt=i.R32I)),P===i.RG&&(Y===i.FLOAT&&(tt=i.RG32F),Y===i.HALF_FLOAT&&(tt=i.RG16F),Y===i.UNSIGNED_BYTE&&(tt=i.RG8)),P===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Y===i.UNSIGNED_INT&&(tt=i.RG32UI),Y===i.BYTE&&(tt=i.RG8I),Y===i.SHORT&&(tt=i.RG16I),Y===i.INT&&(tt=i.RG32I)),P===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Y===i.UNSIGNED_INT&&(tt=i.RGB32UI),Y===i.BYTE&&(tt=i.RGB8I),Y===i.SHORT&&(tt=i.RGB16I),Y===i.INT&&(tt=i.RGB32I)),P===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Y===i.BYTE&&(tt=i.RGBA8I),Y===i.SHORT&&(tt=i.RGBA16I),Y===i.INT&&(tt=i.RGBA32I)),P===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),P===i.RGBA){let Tt=rt?lo:ee.getTransfer(et);Y===i.FLOAT&&(tt=i.RGBA32F),Y===i.HALF_FLOAT&&(tt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(tt=Tt===me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function p(B,P){let Y;return B?P===null||P===Ki||P===br?Y=i.DEPTH24_STENCIL8:P===Jn?Y=i.DEPTH32F_STENCIL8:P===Mr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ki||P===br?Y=i.DEPTH_COMPONENT24:P===Jn?Y=i.DEPTH_COMPONENT32F:P===Mr&&(Y=i.DEPTH_COMPONENT16),Y}function _(B,P){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==xn&&B.minFilter!==Kn?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function T(B){let P=B.target;P.removeEventListener("dispose",T),A(P),P.isVideoTexture&&u.delete(P)}function w(B){let P=B.target;P.removeEventListener("dispose",w),b(P)}function A(B){let P=n.get(B);if(P.__webglInit===void 0)return;let Y=B.source,et=f.get(Y);if(et){let rt=et[P.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&v(B),Object.keys(et).length===0&&f.delete(Y)}n.remove(B)}function v(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let Y=B.source,et=f.get(Y);delete et[P.__cacheKey],o.memory.textures--}function b(B){let P=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(P.__webglFramebuffer[et]))for(let rt=0;rt<P.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(P.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(P.__webglFramebuffer[et]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[et])}else{if(Array.isArray(P.__webglFramebuffer))for(let et=0;et<P.__webglFramebuffer.length;et++)i.deleteFramebuffer(P.__webglFramebuffer[et]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let et=0;et<P.__webglColorRenderbuffer.length;et++)P.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[et]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Y=B.textures;for(let et=0,rt=Y.length;et<rt;et++){let tt=n.get(Y[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(Y[et])}n.remove(B)}let C=0;function E(){C=0}function L(){let B=C;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),C+=1,B}function R(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function U(B,P){let Y=n.get(B);if(B.isVideoTexture&&Pt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){let et=B.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Y,B,P);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+P)}function I(B,P){let Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){G(Y,B,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+P)}function O(B,P){let Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){G(Y,B,P);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+P)}function z(B,P){let Y=n.get(B);if(B.version>0&&Y.__version!==B.version){K(Y,B,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+P)}let W={[Ha]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},J={[xn]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},F={[yd]:i.NEVER,[Td]:i.ALWAYS,[_d]:i.LESS,[qu]:i.LEQUAL,[vd]:i.EQUAL,[Sd]:i.GEQUAL,[Md]:i.GREATER,[bd]:i.NOTEQUAL};function V(B,P){if(P.type===Jn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Kn||P.magFilter===Rc||P.magFilter===Ao||P.magFilter===Zi||P.minFilter===Kn||P.minFilter===Rc||P.minFilter===Ao||P.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,W[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,W[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,W[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,J[P.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,J[P.minFilter]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,F[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===xn||P.minFilter!==Ao&&P.minFilter!==Zi||P.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Z(B,P){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",T));let et=P.source,rt=f.get(et);rt===void 0&&(rt={},f.set(et,rt));let tt=R(P);if(tt!==B.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[tt].usedTimes++;let Tt=rt[B.__cacheKey];Tt!==void 0&&(rt[B.__cacheKey].usedTimes--,Tt.usedTimes===0&&v(P)),B.__cacheKey=tt,B.__webglTexture=rt[tt].texture}return Y}function Q(B,P,Y){return Math.floor(Math.floor(B/Y)/P)}function nt(B,P,Y,et){let tt=B.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Y,et,P.data);else{tt.sort((at,_t)=>at.start-_t.start);let Tt=0;for(let at=1;at<tt.length;at++){let _t=tt[Tt],kt=tt[at],Dt=_t.start+_t.count,xt=Q(kt.start,P.width,4),Yt=Q(_t.start,P.width,4);kt.start<=Dt+1&&xt===Yt&&Q(kt.start+kt.count-1,P.width,4)===xt?_t.count=Math.max(_t.count,kt.start+kt.count-_t.start):(++Tt,tt[Tt]=kt)}tt.length=Tt+1;let ft=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let at=0,_t=tt.length;at<_t;at++){let kt=tt[at],Dt=Math.floor(kt.start/4),xt=Math.ceil(kt.count/4),Yt=Dt%P.width,H=Math.floor(Dt/P.width),ht=xt,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Yt,H,ht,mt,Y,et,P.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function G(B,P,Y){let et=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(et=i.TEXTURE_3D);let rt=Z(B,P),tt=P.source;e.bindTexture(et,B.__webglTexture,i.TEXTURE0+Y);let Tt=n.get(tt);if(tt.version!==Tt.__version||rt===!0){e.activeTexture(i.TEXTURE0+Y);let ft=ee.getPrimaries(ee.workingColorSpace),At=P.colorSpace===Ii?null:ee.getPrimaries(P.colorSpace),Et=P.colorSpace===Ii||ft===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=y(P.image,!1,s.maxTextureSize);at=ae(P,at);let _t=r.convert(P.format,P.colorSpace),kt=r.convert(P.type),Dt=M(P.internalFormat,_t,kt,P.colorSpace,P.isVideoTexture);V(et,P);let xt,Yt=P.mipmaps,H=P.isVideoTexture!==!0,ht=Tt.__version===void 0||rt===!0,mt=tt.dataReady,wt=_(P,at);if(P.isDepthTexture)Dt=p(P.format===Sr,P.type),ht&&(H?e.texStorage2D(i.TEXTURE_2D,1,Dt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,_t,kt,null));else if(P.isDataTexture)if(Yt.length>0){H&&ht&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,Yt[0].width,Yt[0].height);for(let ct=0,st=Yt.length;ct<st;ct++)xt=Yt[ct],H?mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,_t,kt,xt.data):e.texImage2D(i.TEXTURE_2D,ct,Dt,xt.width,xt.height,0,_t,kt,xt.data);P.generateMipmaps=!1}else H?(ht&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,at.width,at.height),mt&&nt(P,at,_t,kt)):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,_t,kt,at.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){H&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Dt,Yt[0].width,Yt[0].height,at.depth);for(let ct=0,st=Yt.length;ct<st;ct++)if(xt=Yt[ct],P.format!==zn)if(_t!==null)if(H){if(mt)if(P.layerUpdates.size>0){let Rt=th(xt.width,xt.height,P.format,P.type);for(let Ht of P.layerUpdates){let be=xt.data.subarray(Ht*Rt/xt.data.BYTES_PER_ELEMENT,(Ht+1)*Rt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ht,xt.width,xt.height,1,_t,be)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,at.depth,_t,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Dt,xt.width,xt.height,at.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,at.depth,_t,kt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Dt,xt.width,xt.height,at.depth,0,_t,kt,xt.data)}else{H&&ht&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,Yt[0].width,Yt[0].height);for(let ct=0,st=Yt.length;ct<st;ct++)xt=Yt[ct],P.format!==zn?_t!==null?H?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,xt.width,xt.height,_t,kt,xt.data):e.texImage2D(i.TEXTURE_2D,ct,Dt,xt.width,xt.height,0,_t,kt,xt.data)}else if(P.isDataArrayTexture)if(H){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Dt,at.width,at.height,at.depth),mt)if(P.layerUpdates.size>0){let ct=th(at.width,at.height,P.format,P.type);for(let st of P.layerUpdates){let Rt=at.data.subarray(st*ct/at.data.BYTES_PER_ELEMENT,(st+1)*ct/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,at.width,at.height,1,_t,kt,Rt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,at.width,at.height,at.depth,0,_t,kt,at.data);else if(P.isData3DTexture)H?(ht&&e.texStorage3D(i.TEXTURE_3D,wt,Dt,at.width,at.height,at.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,at.width,at.height,at.depth,0,_t,kt,at.data);else if(P.isFramebufferTexture){if(ht)if(H)e.texStorage2D(i.TEXTURE_2D,wt,Dt,at.width,at.height);else{let ct=at.width,st=at.height;for(let Rt=0;Rt<wt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Dt,ct,st,0,_t,kt,null),ct>>=1,st>>=1}}else if(Yt.length>0){if(H&&ht){let ct=ge(Yt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Dt,ct.width,ct.height)}for(let ct=0,st=Yt.length;ct<st;ct++)xt=Yt[ct],H?mt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,_t,kt,xt):e.texImage2D(i.TEXTURE_2D,ct,Dt,_t,kt,xt);P.generateMipmaps=!1}else if(H){if(ht){let ct=ge(at);e.texStorage2D(i.TEXTURE_2D,wt,Dt,ct.width,ct.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,Dt,_t,kt,at);m(P)&&g(et),Tt.__version=tt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function K(B,P,Y){if(P.image.length!==6)return;let et=Z(B,P),rt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Y);let tt=n.get(rt);if(rt.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+Y);let Tt=ee.getPrimaries(ee.workingColorSpace),ft=P.colorSpace===Ii?null:ee.getPrimaries(P.colorSpace),At=P.colorSpace===Ii||Tt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Et=P.isCompressedTexture||P.image[0].isCompressedTexture,at=P.image[0]&&P.image[0].isDataTexture,_t=[];for(let st=0;st<6;st++)!Et&&!at?_t[st]=y(P.image[st],!0,s.maxCubemapSize):_t[st]=at?P.image[st].image:P.image[st],_t[st]=ae(P,_t[st]);let kt=_t[0],Dt=r.convert(P.format,P.colorSpace),xt=r.convert(P.type),Yt=M(P.internalFormat,Dt,xt,P.colorSpace),H=P.isVideoTexture!==!0,ht=tt.__version===void 0||et===!0,mt=rt.dataReady,wt=_(P,kt);V(i.TEXTURE_CUBE_MAP,P);let ct;if(Et){H&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Yt,kt.width,kt.height);for(let st=0;st<6;st++){ct=_t[st].mipmaps;for(let Rt=0;Rt<ct.length;Rt++){let Ht=ct[Rt];P.format!==zn?Dt!==null?H?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Ht.width,Ht.height,Dt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Yt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,0,0,Ht.width,Ht.height,Dt,xt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt,Yt,Ht.width,Ht.height,0,Dt,xt,Ht.data)}}}else{if(ct=P.mipmaps,H&&ht){ct.length>0&&wt++;let st=ge(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Yt,st.width,st.height)}for(let st=0;st<6;st++)if(at){H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,_t[st].width,_t[st].height,Dt,xt,_t[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Yt,_t[st].width,_t[st].height,0,Dt,xt,_t[st].data);for(let Rt=0;Rt<ct.length;Rt++){let be=ct[Rt].image[st].image;H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,be.width,be.height,Dt,xt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Yt,be.width,be.height,0,Dt,xt,be.data)}}else{H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Dt,xt,_t[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Yt,Dt,xt,_t[st]);for(let Rt=0;Rt<ct.length;Rt++){let Ht=ct[Rt];H?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,0,0,Dt,xt,Ht.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt+1,Yt,Dt,xt,Ht.image[st])}}}m(P)&&g(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function lt(B,P,Y,et,rt,tt){let Tt=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),At=M(Y.internalFormat,Tt,ft,Y.colorSpace),Et=n.get(P),at=n.get(Y);if(at.__renderTarget=P,!Et.__hasExternalTextures){let _t=Math.max(1,P.width>>tt),kt=Math.max(1,P.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,At,_t,kt,P.depth,0,Tt,ft,null):e.texImage2D(rt,tt,At,_t,kt,0,Tt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,at.__webglTexture,0,ie(P)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(B,P,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let et=P.depthTexture,rt=et&&et.isDepthTexture?et.type:null,tt=p(P.stencilBuffer,rt),Tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=ie(P);Mt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,tt,P.width,P.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,tt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,B)}else{let et=P.textures;for(let rt=0;rt<et.length;rt++){let tt=et[rt],Tt=r.convert(tt.format,tt.colorSpace),ft=r.convert(tt.type),At=M(tt.internalFormat,Tt,ft,tt.colorSpace),Et=ie(P);Y&&Mt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,At,P.width,P.height):Mt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,At,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,At,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(B,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(P.depthTexture);et.__renderTarget=P,(!et.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);let rt=et.__webglTexture,tt=ie(P);if(P.depthTexture.format===lr)Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(P.depthTexture.format===Sr)Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function St(B){let P=n.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let et=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),et){let rt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),P.__depthDisposeCallback=rt}P.__boundDepthTexture=et}if(B.depthTexture&&!P.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let et=B.texture.mipmaps;et&&et.length>0?ot(P.__webglFramebuffer[0],B):ot(P.__webglFramebuffer,B)}else if(Y){P.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[et]),P.__webglDepthbuffer[et]===void 0)P.__webglDepthbuffer[et]=i.createRenderbuffer(),dt(P.__webglDepthbuffer[et],B,!1);else{let rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=P.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else{let et=B.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),dt(P.__webglDepthbuffer,B,!1);else{let rt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(B,P,Y){let et=n.get(B);P!==void 0&&lt(et.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&St(B)}function k(B){let P=B.texture,Y=n.get(B),et=n.get(P);B.addEventListener("dispose",w);let rt=B.textures,tt=B.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=P.version,o.memory.textures++),tt){Y.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(P.mipmaps&&P.mipmaps.length>0){Y.__webglFramebuffer[ft]=[];for(let At=0;At<P.mipmaps.length;At++)Y.__webglFramebuffer[ft][At]=i.createFramebuffer()}else Y.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ft=0;ft<P.mipmaps.length;ft++)Y.__webglFramebuffer[ft]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ft=0,At=rt.length;ft<At;ft++){let Et=n.get(rt[ft]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Mt(B)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ft=0;ft<rt.length;ft++){let At=rt[ft];Y.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ft]);let Et=r.convert(At.format,At.colorSpace),at=r.convert(At.type),_t=M(At.internalFormat,Et,at,At.colorSpace,B.isXRRenderTarget===!0),kt=ie(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,_t,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(Y.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),V(i.TEXTURE_CUBE_MAP,P);for(let ft=0;ft<6;ft++)if(P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)lt(Y.__webglFramebuffer[ft][At],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At);else lt(Y.__webglFramebuffer[ft],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(P)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,At=rt.length;ft<At;ft++){let Et=rt[ft],at=n.get(Et),_t=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(_t=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,at.__webglTexture),V(_t,Et),lt(Y.__webglFramebuffer,B,Et,i.COLOR_ATTACHMENT0+ft,_t,0),m(Et)&&g(_t)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ft=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),V(ft,P),P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)lt(Y.__webglFramebuffer[At],B,P,i.COLOR_ATTACHMENT0,ft,At);else lt(Y.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,ft,0);m(P)&&g(ft),e.unbindTexture()}B.depthBuffer&&St(B)}function qt(B){let P=B.textures;for(let Y=0,et=P.length;Y<et;Y++){let rt=P[Y];if(m(rt)){let tt=S(B),Tt=n.get(rt).__webglTexture;e.bindTexture(tt,Tt),g(tt),e.unbindTexture()}}}let Ut=[],It=[];function pt(B){if(B.samples>0){if(Mt(B)===!1){let P=B.textures,Y=B.width,et=B.height,rt=i.COLOR_BUFFER_BIT,tt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(B),ft=P.length>1;if(ft)for(let Et=0;Et<P.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let At=B.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<P.length;Et++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let at=n.get(P[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,Y,et,0,0,Y,et,rt,i.NEAREST),c===!0&&(Ut.length=0,It.length=0,Ut.push(i.COLOR_ATTACHMENT0+Et),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ut.push(tt),It.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<P.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let at=n.get(P[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ie(B){return Math.min(s.maxSamples,B.samples)}function Mt(B){let P=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Pt(B){let P=o.render.frame;u.get(B)!==P&&(u.set(B,P),B.update())}function ae(B,P){let Y=B.colorSpace,et=B.format,rt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==ps&&Y!==Ii&&(ee.getTransfer(Y)===me?(et!==zn||rt!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),P}function ge(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=E,this.setTexture2D=U,this.setTexture2DArray=I,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Zt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Mt}function w_(i,t){function e(n,s=Ii){let r,o=ee.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===zu)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Hu)return i.RGB;if(n===zn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Wu)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===Eo||n===Co||n===Ro||n===Io)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Oc||n===zc||n===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Gc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===jc||n===Qc||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===cl||n===ll||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new re({vertexShader:A_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,y=typeof XRWebGLBinding<"u",m=new dh,g={},S=e.getContextAttributes(),M=null,p=null,_=[],T=[],w=new vt,A=null,v=new ze;v.viewport=new Se;let b=new ze;b.viewport=new Se;let C=[v,b],E=new _c,L=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=_[G];return K===void 0&&(K=new mr,_[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=_[G];return K===void 0&&(K=new mr,_[G]=K),K.getGripSpace()},this.getHand=function(G){let K=_[G];return K===void 0&&(K=new mr,_[G]=K),K.getHandSpace()};function U(G){let K=T.indexOf(G.inputSource);if(K===-1)return;let lt=_[K];lt!==void 0&&(lt.update(G.inputSource,G.frame,l||o),lt.dispatchEvent({type:G.type,data:G.inputSource}))}function I(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",O);for(let G=0;G<_.length;G++){let K=T[G];K!==null&&(T[G]=null,_[G].disconnect(K))}L=null,R=null,m.reset();for(let G in g)delete g[G];t.setRenderTarget(M),d=null,f=null,h=null,s=null,p=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",I),s.addEventListener("inputsourceschange",O),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,dt=null,ot=null;S.depth&&(ot=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=S.stencil?Sr:lr,dt=S.stencil?br:Ki);let St={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new yn(f.textureWidth,f.textureHeight,{format:zn,type:Pn,depthTexture:new yo(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new yn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(G){for(let K=0;K<G.removed.length;K++){let lt=G.removed[K],dt=T.indexOf(lt);dt>=0&&(T[dt]=null,_[dt].disconnect(lt))}for(let K=0;K<G.added.length;K++){let lt=G.added[K],dt=T.indexOf(lt);if(dt===-1){for(let St=0;St<_.length;St++)if(St>=T.length){T.push(lt),dt=St;break}else if(T[St]===null){T[St]=lt,dt=St;break}if(dt===-1)break}let ot=_[dt];ot&&ot.connect(lt)}}let z=new N,W=new N;function J(G,K,lt){z.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(lt.matrixWorld);let dt=z.distanceTo(W),ot=K.projectionMatrix.elements,St=lt.projectionMatrix.elements,Zt=ot[14]/(ot[10]-1),k=ot[14]/(ot[10]+1),qt=(ot[9]+1)/ot[5],Ut=(ot[9]-1)/ot[5],It=(ot[8]-1)/ot[0],pt=(St[8]+1)/St[0],ie=Zt*It,Mt=Zt*pt,Pt=dt/(-It+pt),ae=Pt*-It;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ae),G.translateZ(Pt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ot[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ge=Zt+Pt,B=k+Pt,P=ie-ae,Y=Mt+(dt-ae),et=qt*k/B*ge,rt=Ut*k/B*ge;G.projectionMatrix.makePerspective(P,Y,et,rt,ge,B),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function F(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,lt=G.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(lt=m.depthFar)),E.near=b.near=v.near=K,E.far=b.far=v.far=lt,(L!==E.near||R!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,R=E.far),E.layers.mask=G.layers.mask|6,v.layers.mask=E.layers.mask&3,b.layers.mask=E.layers.mask&5;let dt=G.parent,ot=E.cameras;F(E,dt);for(let St=0;St<ot.length;St++)F(ot[St],dt);ot.length===2?J(E,v,b):E.projectionMatrix.copy(v.projectionMatrix),V(G,E,dt)};function V(G,K,lt){lt===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(lt.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ur*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(G){return g[G]};let Z=null;function Q(G,K){if(u=K.getViewerPose(l||o),x=K,u!==null){let lt=u.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let dt=!1;lt.length!==E.cameras.length&&(E.cameras.length=0,dt=!0);for(let k=0;k<lt.length;k++){let qt=lt[k],Ut=null;if(d!==null)Ut=d.getViewport(qt);else{let pt=h.getViewSubImage(f,qt);Ut=pt.viewport,k===0&&(t.setRenderTargetTextures(p,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(p))}let It=C[k];It===void 0&&(It=new ze,It.layers.enable(k),It.viewport=new Se,C[k]=It),It.matrix.fromArray(qt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(qt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),k===0&&(E.matrix.copy(It.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),dt===!0&&E.cameras.push(It)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let k=h.getDepthInformation(lt[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(ot&&ot.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let k=0;k<lt.length;k++){let qt=lt[k].camera;if(qt){let Ut=g[qt];Ut||(Ut=new _o,g[qt]=Ut);let It=h.getCameraImage(qt);Ut.sourceTexture=It}}}}for(let lt=0;lt<_.length;lt++){let dt=T[lt],ot=_[lt];dt!==null&&ot!==void 0&&ot.update(dt,K,l||o)}Z&&Z(G,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let nt=new jd;nt.setAnimationLoop(Q),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}},Es=new Rn,C_=new Ft;function R_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ju(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,M,p){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,p)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,S,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),M=S.envMap,p=S.envMapRotation;M&&(m.envMap.value=M,Es.copy(p),Es.x*=-1,Es.y*=-1,Es.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Es)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let p=M.program;n.uniformBlockBinding(S,p)}function l(S,M){let p=s[S.id];p===void 0&&(x(S),p=u(S),s[S.id]=p,S.addEventListener("dispose",m));let _=M.program;n.updateUBOMapping(S,_);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function u(S){let M=h();S.__bindingPointIndex=M;let p=i.createBuffer(),_=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,p),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,p),p}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],p=S.uniforms,_=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,w=p.length;T<w;T++){let A=Array.isArray(p[T])?p[T]:[p[T]];for(let v=0,b=A.length;v<b;v++){let C=A[v];if(d(C,T,v,_)===!0){let E=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],R=0;for(let U=0;U<L.length;U++){let I=L[U],O=y(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,E+R,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,R),R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,p,_){let T=S.value,w=M+"_"+p;if(_[w]===void 0)return typeof T=="number"||typeof T=="boolean"?_[w]=T:_[w]=T.clone(),!0;{let A=_[w];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return _[w]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function x(S){let M=S.uniforms,p=0,_=16;for(let w=0,A=M.length;w<A;w++){let v=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,C=v.length;b<C;b++){let E=v[b],L=Array.isArray(E.value)?E.value:[E.value];for(let R=0,U=L.length;R<U;R++){let I=L[R],O=y(I),z=p%_,W=z%O.boundary,J=z+W;p+=W,J!==0&&_-J<O.storage&&(p+=_-J),E.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=p,p+=O.storage}}}let T=p%_;return T>0&&(p+=_-T),S.__size=p,S.__cache={},this}function y(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let p=o.indexOf(M.__bindingPointIndex);o.splice(p,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Do=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,g=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,_=!1;this._outputColorSpace=de;let T=0,w=0,A=null,v=-1,b=null,C=new Se,E=new Se,L=null,R=new Lt(0),U=0,I=e.width,O=e.height,z=1,W=null,J=null,F=new Se(0,0,I,O),V=new Se(0,0,I,O),Z=!1,Q=new yr,nt=!1,G=!1,K=new Ft,lt=new N,dt=new Se,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Zt(){return A===null?z:1}let k=n;function qt(D,X){return e.getContext(D,X)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),k===null){let X="webgl2";if(k=qt(X,D),k===null)throw qt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ut,It,pt,ie,Mt,Pt,ae,ge,B,P,Y,et,rt,tt,Tt,ft,At,Et,at,_t,kt,Dt,xt,Yt;function H(){Ut=new Z1(k),Ut.init(),Dt=new w_(k,Ut),It=new V1(k,Ut,t,Dt),pt=new S_(k,Ut),It.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),ie=new $1(k),Mt=new u_,Pt=new T_(k,Ut,pt,Mt,It,Dt,ie),ae=new H1(p),ge=new Y1(p),B=new ig(k),xt=new z1(k,B),P=new K1(k,B,ie,xt),Y=new Q1(k,P,B,ie),at=new j1(k,It,Pt),ft=new G1(Mt),et=new l_(p,ae,ge,Ut,It,xt,ft),rt=new R_(p,Mt),tt=new f_,Tt=new y_(Ut),Et=new O1(p,ae,ge,pt,Y,d,c),At=new M_(p,Y,It),Yt=new I_(k,ie,It,pt),_t=new k1(k,Ut,ie),kt=new J1(k,Ut,ie),ie.programs=et.programs,p.capabilities=It,p.extensions=Ut,p.properties=Mt,p.renderLists=tt,p.shadowMap=At,p.state=pt,p.info=ie}H();let ht=new ph(p,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let D=Ut.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ut.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(D){D!==void 0&&(z=D,this.setSize(I,O,!1))},this.getSize=function(D){return D.set(I,O)},this.setSize=function(D,X,$=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,O=X,e.width=Math.floor(D*z),e.height=Math.floor(X*z),$===!0&&(e.style.width=D+"px",e.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(I*z,O*z).floor()},this.setDrawingBufferSize=function(D,X,$){I=D,O=X,z=$,e.width=Math.floor(D*$),e.height=Math.floor(X*$),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(F)},this.setViewport=function(D,X,$,j){D.isVector4?F.set(D.x,D.y,D.z,D.w):F.set(D,X,$,j),pt.viewport(C.copy(F).multiplyScalar(z).round())},this.getScissor=function(D){return D.copy(V)},this.setScissor=function(D,X,$,j){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,X,$,j),pt.scissor(E.copy(V).multiplyScalar(z).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(D){pt.setScissorTest(Z=D)},this.setOpaqueSort=function(D){W=D},this.setTransparentSort=function(D){J=D},this.getClearColor=function(D){return D.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(D=!0,X=!0,$=!0){let j=0;if(D){let q=!1;if(A!==null){let ut=A.texture.format;q=ut===Fc||ut===Nc||ut===Uc}if(q){let ut=A.texture.type,yt=ut===Pn||ut===Ki||ut===Mr||ut===br||ut===Pc||ut===Dc,Ct=Et.getClearColor(),bt=Et.getClearAlpha(),Ot=Ct.r,Vt=Ct.g,Nt=Ct.b;yt?(x[0]=Ot,x[1]=Vt,x[2]=Nt,x[3]=bt,k.clearBufferuiv(k.COLOR,0,x)):(y[0]=Ot,y[1]=Vt,y[2]=Nt,y[3]=bt,k.clearBufferiv(k.COLOR,0,y))}else j|=k.COLOR_BUFFER_BIT}X&&(j|=k.DEPTH_BUFFER_BIT),$&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Et.dispose(),tt.dispose(),Tt.dispose(),Mt.dispose(),ae.dispose(),ge.dispose(),Y.dispose(),xt.dispose(),Yt.dispose(),et.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ii),ht.removeEventListener("sessionend",sf),rs.stop()};function mt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let D=ie.autoReset,X=At.enabled,$=At.autoUpdate,j=At.needsUpdate,q=At.type;H(),ie.autoReset=D,At.enabled=X,At.autoUpdate=$,At.needsUpdate=j,At.type=q}function ct(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function st(D){let X=D.target;X.removeEventListener("dispose",st),Rt(X)}function Rt(D){Ht(D),Mt.remove(D)}function Ht(D){let X=Mt.get(D).programs;X!==void 0&&(X.forEach(function($){et.releaseProgram($)}),D.isShaderMaterial&&et.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,$,j,q,ut){X===null&&(X=ot);let yt=q.isMesh&&q.matrixWorld.determinant()<0,Ct=Wm(D,X,$,j,q);pt.setMaterial(j,yt);let bt=$.index,Ot=1;if(j.wireframe===!0){if(bt=P.getWireframeAttribute($),bt===void 0)return;Ot=2}let Vt=$.drawRange,Nt=$.attributes.position,Qt=Vt.start*Ot,xe=(Vt.start+Vt.count)*Ot;ut!==null&&(Qt=Math.max(Qt,ut.start*Ot),xe=Math.min(xe,(ut.start+ut.count)*Ot)),bt!==null?(Qt=Math.max(Qt,0),xe=Math.min(xe,bt.count)):Nt!=null&&(Qt=Math.max(Qt,0),xe=Math.min(xe,Nt.count));let Pe=xe-Qt;if(Pe<0||Pe===1/0)return;xt.setup(q,j,Ct,$,bt);let Te,_e=_t;if(bt!==null&&(Te=B.get(bt),_e=kt,_e.setIndex(Te)),q.isMesh)j.wireframe===!0?(pt.setLineWidth(j.wireframeLinewidth*Zt()),_e.setMode(k.LINES)):_e.setMode(k.TRIANGLES);else if(q.isLine){let Bt=j.linewidth;Bt===void 0&&(Bt=1),pt.setLineWidth(Bt*Zt()),q.isLineSegments?_e.setMode(k.LINES):q.isLineLoop?_e.setMode(k.LINE_LOOP):_e.setMode(k.LINE_STRIP)}else q.isPoints?_e.setMode(k.POINTS):q.isSprite&&_e.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))_e.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Bt=q._multiDrawStarts,Ee=q._multiDrawCounts,se=q._multiDrawCount,Tn=bt?B.get(bt).bytesPerElement:1,Xs=Mt.get(j).currentProgram.getUniforms();for(let wn=0;wn<se;wn++)Xs.setValue(k,"_gl_DrawID",wn),_e.render(Bt[wn]/Tn,Ee[wn])}else if(q.isInstancedMesh)_e.renderInstances(Qt,Pe,q.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,Bt);_e.renderInstances(Qt,Pe,Ee)}else _e.render(Qt,Pe)};function be(D,X,$){D.transparent===!0&&D.side===ye&&D.forceSinglePass===!1?(D.side=Qe,D.needsUpdate=!0,ma(D,X,$),D.side=Fn,D.needsUpdate=!0,ma(D,X,$),D.side=ye):ma(D,X,$)}this.compile=function(D,X,$=null){$===null&&($=D),g=Tt.get($),g.init(X),M.push(g),$.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),D!==$&&D.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();let j=new Set;return D.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ut=q.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let Ct=ut[yt];be(Ct,$,q),j.add(Ct)}else be(ut,$,q),j.add(ut)}),g=M.pop(),j},this.compileAsync=function(D,X,$=null){let j=this.compile(D,X,$);return new Promise(q=>{function ut(){if(j.forEach(function(yt){Mt.get(yt).currentProgram.isReady()&&j.delete(yt)}),j.size===0){q(D);return}setTimeout(ut,10)}Ut.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ue=null;function pi(D){ue&&ue(D)}function ii(){rs.stop()}function sf(){rs.start()}let rs=new jd;rs.setAnimationLoop(pi),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(D){ue=D,ht.setAnimationLoop(D),D===null?rs.stop():rs.start()},ht.addEventListener("sessionstart",ii),ht.addEventListener("sessionend",sf),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(X),X=ht.getCamera()),D.isScene===!0&&D.onBeforeRender(p,D,X,A),g=Tt.get(D,M.length),g.init(X),M.push(g),K.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(K,Zn,X.reversedDepth),G=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,G),m=tt.get(D,S.length),m.init(),S.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ut=p.xr.getDepthSensingMesh();ut!==null&&Kl(ut,X,-1/0,p.sortObjects)}Kl(D,X,0,p.sortObjects),m.finish(),p.sortObjects===!0&&m.sort(W,J),St=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,St&&Et.addToRenderList(m,D),this.info.render.frame++,nt===!0&&ft.beginShadows();let $=g.state.shadowsArray;At.render($,D,X),nt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,q=m.transmissive;if(g.setupLights(),X.isArrayCamera){let ut=X.cameras;if(q.length>0)for(let yt=0,Ct=ut.length;yt<Ct;yt++){let bt=ut[yt];of(j,q,D,bt)}St&&Et.render(D);for(let yt=0,Ct=ut.length;yt<Ct;yt++){let bt=ut[yt];rf(m,D,bt,bt.viewport)}}else q.length>0&&of(j,q,D,X),St&&Et.render(D),rf(m,D,X);A!==null&&w===0&&(Pt.updateMultisampleRenderTarget(A),Pt.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(p,D,X),xt.resetDefaultState(),v=-1,b=null,M.pop(),M.length>0?(g=M[M.length-1],nt===!0&&ft.setGlobalState(p.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Kl(D,X,$,j){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)$=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Q.intersectsSprite(D)){j&&dt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(K);let yt=Y.update(D),Ct=D.material;Ct.visible&&m.push(D,yt,Ct,$,dt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Q.intersectsObject(D))){let yt=Y.update(D),Ct=D.material;if(j&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),dt.copy(D.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),dt.copy(yt.boundingSphere.center)),dt.applyMatrix4(D.matrixWorld).applyMatrix4(K)),Array.isArray(Ct)){let bt=yt.groups;for(let Ot=0,Vt=bt.length;Ot<Vt;Ot++){let Nt=bt[Ot],Qt=Ct[Nt.materialIndex];Qt&&Qt.visible&&m.push(D,yt,Qt,$,dt.z,Nt)}}else Ct.visible&&m.push(D,yt,Ct,$,dt.z,null)}}let ut=D.children;for(let yt=0,Ct=ut.length;yt<Ct;yt++)Kl(ut[yt],X,$,j)}function rf(D,X,$,j){let q=D.opaque,ut=D.transmissive,yt=D.transparent;g.setupLightsView($),nt===!0&&ft.setGlobalState(p.clippingPlanes,$),j&&pt.viewport(C.copy(j)),q.length>0&&pa(q,X,$),ut.length>0&&pa(ut,X,$),yt.length>0&&pa(yt,X,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function of(D,X,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new yn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Ji:Pn,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ut=g.state.transmissionRenderTarget[j.id],yt=j.viewport||C;ut.setSize(yt.z*p.transmissionResolutionScale,yt.w*p.transmissionResolutionScale);let Ct=p.getRenderTarget(),bt=p.getActiveCubeFace(),Ot=p.getActiveMipmapLevel();p.setRenderTarget(ut),p.getClearColor(R),U=p.getClearAlpha(),U<1&&p.setClearColor(16777215,.5),p.clear(),St&&Et.render($);let Vt=p.toneMapping;p.toneMapping=Ri;let Nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),nt===!0&&ft.setGlobalState(p.clippingPlanes,j),pa(D,$,j),Pt.updateMultisampleRenderTarget(ut),Pt.updateRenderTargetMipmap(ut),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let xe=0,Pe=X.length;xe<Pe;xe++){let Te=X[xe],_e=Te.object,Bt=Te.geometry,Ee=Te.material,se=Te.group;if(Ee.side===ye&&_e.layers.test(j.layers)){let Tn=Ee.side;Ee.side=Qe,Ee.needsUpdate=!0,af(_e,$,j,Bt,Ee,se),Ee.side=Tn,Ee.needsUpdate=!0,Qt=!0}}Qt===!0&&(Pt.updateMultisampleRenderTarget(ut),Pt.updateRenderTargetMipmap(ut))}p.setRenderTarget(Ct,bt,Ot),p.setClearColor(R,U),Nt!==void 0&&(j.viewport=Nt),p.toneMapping=Vt}function pa(D,X,$){let j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ut=D.length;q<ut;q++){let yt=D[q],Ct=yt.object,bt=yt.geometry,Ot=yt.group,Vt=yt.material;Vt.allowOverride===!0&&j!==null&&(Vt=j),Ct.layers.test($.layers)&&af(Ct,X,$,bt,Vt,Ot)}}function af(D,X,$,j,q,ut){D.onBeforeRender(p,X,$,j,q,ut),D.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(p,X,$,j,D,ut),q.transparent===!0&&q.side===ye&&q.forceSinglePass===!1?(q.side=Qe,q.needsUpdate=!0,p.renderBufferDirect($,X,j,q,D,ut),q.side=Fn,q.needsUpdate=!0,p.renderBufferDirect($,X,j,q,D,ut),q.side=ye):p.renderBufferDirect($,X,j,q,D,ut),D.onAfterRender(p,X,$,j,q,ut)}function ma(D,X,$){X.isScene!==!0&&(X=ot);let j=Mt.get(D),q=g.state.lights,ut=g.state.shadowsArray,yt=q.state.version,Ct=et.getParameters(D,q.state,ut,X,$),bt=et.getProgramCacheKey(Ct),Ot=j.programs;j.environment=D.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(D.isMeshStandardMaterial?ge:ae).get(D.envMap||j.environment),j.envMapRotation=j.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,Ot===void 0&&(D.addEventListener("dispose",st),Ot=new Map,j.programs=Ot);let Vt=Ot.get(bt);if(Vt!==void 0){if(j.currentProgram===Vt&&j.lightsStateVersion===yt)return lf(D,Ct),Vt}else Ct.uniforms=et.getUniforms(D),D.onBeforeCompile(Ct,p),Vt=et.acquireProgram(Ct,bt),Ot.set(bt,Vt),j.uniforms=Ct.uniforms;let Nt=j.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Nt.clippingPlanes=ft.uniform),lf(D,Ct),j.needsLights=qm(D),j.lightsStateVersion=yt,j.needsLights&&(Nt.ambientLightColor.value=q.state.ambient,Nt.lightProbe.value=q.state.probe,Nt.directionalLights.value=q.state.directional,Nt.directionalLightShadows.value=q.state.directionalShadow,Nt.spotLights.value=q.state.spot,Nt.spotLightShadows.value=q.state.spotShadow,Nt.rectAreaLights.value=q.state.rectArea,Nt.ltc_1.value=q.state.rectAreaLTC1,Nt.ltc_2.value=q.state.rectAreaLTC2,Nt.pointLights.value=q.state.point,Nt.pointLightShadows.value=q.state.pointShadow,Nt.hemisphereLights.value=q.state.hemi,Nt.directionalShadowMap.value=q.state.directionalShadowMap,Nt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Nt.spotShadowMap.value=q.state.spotShadowMap,Nt.spotLightMatrix.value=q.state.spotLightMatrix,Nt.spotLightMap.value=q.state.spotLightMap,Nt.pointShadowMap.value=q.state.pointShadowMap,Nt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=Vt,j.uniformsList=null,Vt}function cf(D){if(D.uniformsList===null){let X=D.currentProgram.getUniforms();D.uniformsList=Ar.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function lf(D,X){let $=Mt.get(D);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.batchingColor=X.batchingColor,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.instancingMorph=X.instancingMorph,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function Wm(D,X,$,j,q){X.isScene!==!0&&(X=ot),Pt.resetTextureUnits();let ut=X.fog,yt=j.isMeshStandardMaterial?X.environment:null,Ct=A===null?p.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ps,bt=(j.isMeshStandardMaterial?ge:ae).get(j.envMap||yt),Ot=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Vt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Nt=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,xe=!!$.morphAttributes.color,Pe=Ri;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=p.toneMapping);let Te=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_e=Te!==void 0?Te.length:0,Bt=Mt.get(j),Ee=g.state.lights;if(nt===!0&&(G===!0||D!==b)){let hn=D===b&&j.id===v;ft.setState(j,D,hn)}let se=!1;j.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ee.state.version||Bt.outputColorSpace!==Ct||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==bt||j.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ft.numPlanes||Bt.numIntersection!==ft.numIntersection)||Bt.vertexAlphas!==Ot||Bt.vertexTangents!==Vt||Bt.morphTargets!==Nt||Bt.morphNormals!==Qt||Bt.morphColors!==xe||Bt.toneMapping!==Pe||Bt.morphTargetsCount!==_e)&&(se=!0):(se=!0,Bt.__version=j.version);let Tn=Bt.currentProgram;se===!0&&(Tn=ma(j,X,q));let Xs=!1,wn=!1,$r=!1,Ce=Tn.getUniforms(),Ln=Bt.uniforms;if(pt.useProgram(Tn.program)&&(Xs=!0,wn=!0,$r=!0),j.id!==v&&(v=j.id,wn=!0),Xs||b!==D){pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ce.setValue(k,"projectionMatrix",D.projectionMatrix),Ce.setValue(k,"viewMatrix",D.matrixWorldInverse);let gn=Ce.map.cameraPosition;gn!==void 0&&gn.setValue(k,lt.setFromMatrixPosition(D.matrixWorld)),It.logarithmicDepthBuffer&&Ce.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ce.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,wn=!0,$r=!0)}if(q.isSkinnedMesh){Ce.setOptional(k,q,"bindMatrix"),Ce.setOptional(k,q,"bindMatrixInverse");let hn=q.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ce.setValue(k,"boneTexture",hn.boneTexture,Pt))}q.isBatchedMesh&&(Ce.setOptional(k,q,"batchingTexture"),Ce.setValue(k,"batchingTexture",q._matricesTexture,Pt),Ce.setOptional(k,q,"batchingIdTexture"),Ce.setValue(k,"batchingIdTexture",q._indirectTexture,Pt),Ce.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Ce.setValue(k,"batchingColorTexture",q._colorsTexture,Pt));let Un=$.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&at.update(q,$,Tn),(wn||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,Ce.setValue(k,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ln.envMap.value=bt,Ln.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(Ln.envMapIntensity.value=X.environmentIntensity),wn&&(Ce.setValue(k,"toneMappingExposure",p.toneMappingExposure),Bt.needsLights&&Xm(Ln,$r),ut&&j.fog===!0&&rt.refreshFogUniforms(Ln,ut),rt.refreshMaterialUniforms(Ln,j,z,O,g.state.transmissionRenderTarget[D.id]),Ar.upload(k,cf(Bt),Ln,Pt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ar.upload(k,cf(Bt),Ln,Pt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ce.setValue(k,"center",q.center),Ce.setValue(k,"modelViewMatrix",q.modelViewMatrix),Ce.setValue(k,"normalMatrix",q.normalMatrix),Ce.setValue(k,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let hn=j.uniformsGroups;for(let gn=0,Jl=hn.length;gn<Jl;gn++){let os=hn[gn];Yt.update(os,Tn),Yt.bind(os,Tn)}}return Tn}function Xm(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function qm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,X,$){let j=Mt.get(D);j.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Mt.get(D.texture).__webglTexture=X,Mt.get(D.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,X){let $=Mt.get(D);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0};let Ym=k.createFramebuffer();this.setRenderTarget=function(D,X=0,$=0){A=D,T=X,w=$;let j=!0,q=null,ut=!1,yt=!1;if(D){let bt=Mt.get(D);if(bt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)Pt.setupRenderTarget(D);else if(bt.__hasExternalTextures)Pt.rebindTextures(D,Mt.get(D.texture).__webglTexture,Mt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Nt=D.depthTexture;if(bt.__boundDepthTexture!==Nt){if(Nt!==null&&Mt.has(Nt)&&(D.width!==Nt.image.width||D.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(D)}}let Ot=D.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(yt=!0);let Vt=Mt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Vt[X])?q=Vt[X][$]:q=Vt[X],ut=!0):D.samples>0&&Pt.useMultisampledRTT(D)===!1?q=Mt.get(D).__webglMultisampledFramebuffer:Array.isArray(Vt)?q=Vt[$]:q=Vt,C.copy(D.viewport),E.copy(D.scissor),L=D.scissorTest}else C.copy(F).multiplyScalar(z).floor(),E.copy(V).multiplyScalar(z).floor(),L=Z;if($!==0&&(q=Ym),pt.bindFramebuffer(k.FRAMEBUFFER,q)&&j&&pt.drawBuffers(D,q),pt.viewport(C),pt.scissor(E),pt.setScissorTest(L),ut){let bt=Mt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,bt.__webglTexture,$)}else if(yt){let bt=X;for(let Ot=0;Ot<D.textures.length;Ot++){let Vt=Mt.get(D.textures[Ot]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,$,bt)}}else if(D!==null&&$!==0){let bt=Mt.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,$)}v=-1},this.readRenderTargetPixels=function(D,X,$,j,q,ut,yt,Ct=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&yt!==void 0&&(bt=bt[yt]),bt){pt.bindFramebuffer(k.FRAMEBUFFER,bt);try{let Ot=D.textures[Ct],Vt=Ot.format,Nt=Ot.type;if(!It.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-j&&$>=0&&$<=D.height-q&&(D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ct),k.readPixels(X,$,j,q,Dt.convert(Vt),Dt.convert(Nt),ut))}finally{let Ot=A!==null?Mt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(D,X,$,j,q,ut,yt,Ct=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&yt!==void 0&&(bt=bt[yt]),bt)if(X>=0&&X<=D.width-j&&$>=0&&$<=D.height-q){pt.bindFramebuffer(k.FRAMEBUFFER,bt);let Ot=D.textures[Ct],Vt=Ot.format,Nt=Ot.type;if(!It.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ct),k.readPixels(X,$,j,q,Dt.convert(Vt),Dt.convert(Nt),0);let xe=A!==null?Mt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,xe);let Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ad(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.deleteBuffer(Qt),k.deleteSync(Pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,X=null,$=0){let j=Math.pow(2,-$),q=Math.floor(D.image.width*j),ut=Math.floor(D.image.height*j),yt=X!==null?X.x:0,Ct=X!==null?X.y:0;Pt.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,yt,Ct,q,ut),pt.unbindTexture()};let Zm=k.createFramebuffer(),Km=k.createFramebuffer();this.copyTextureToTexture=function(D,X,$=null,j=null,q=0,ut=null){ut===null&&(q!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=q,q=0):ut=0);let yt,Ct,bt,Ot,Vt,Nt,Qt,xe,Pe,Te=D.isCompressedTexture?D.mipmaps[ut]:D.image;if($!==null)yt=$.max.x-$.min.x,Ct=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,Vt=$.min.y,Nt=$.isBox3?$.min.z:0;else{let Un=Math.pow(2,-q);yt=Math.floor(Te.width*Un),Ct=Math.floor(Te.height*Un),D.isDataArrayTexture?bt=Te.depth:D.isData3DTexture?bt=Math.floor(Te.depth*Un):bt=1,Ot=0,Vt=0,Nt=0}j!==null?(Qt=j.x,xe=j.y,Pe=j.z):(Qt=0,xe=0,Pe=0);let _e=Dt.convert(X.format),Bt=Dt.convert(X.type),Ee;X.isData3DTexture?(Pt.setTexture3D(X,0),Ee=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Pt.setTexture2DArray(X,0),Ee=k.TEXTURE_2D_ARRAY):(Pt.setTexture2D(X,0),Ee=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let se=k.getParameter(k.UNPACK_ROW_LENGTH),Tn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Xs=k.getParameter(k.UNPACK_SKIP_PIXELS),wn=k.getParameter(k.UNPACK_SKIP_ROWS),$r=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ot),k.pixelStorei(k.UNPACK_SKIP_ROWS,Vt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Nt);let Ce=D.isDataArrayTexture||D.isData3DTexture,Ln=X.isDataArrayTexture||X.isData3DTexture;if(D.isDepthTexture){let Un=Mt.get(D),hn=Mt.get(X),gn=Mt.get(Un.__renderTarget),Jl=Mt.get(hn.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,gn.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jl.__webglFramebuffer);for(let os=0;os<bt;os++)Ce&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(D).__webglTexture,q,Nt+os),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(X).__webglTexture,ut,Pe+os)),k.blitFramebuffer(Ot,Vt,yt,Ct,Qt,xe,yt,Ct,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||D.isRenderTargetTexture||Mt.has(D)){let Un=Mt.get(D),hn=Mt.get(X);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Zm),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Km);for(let gn=0;gn<bt;gn++)Ce?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Un.__webglTexture,q,Nt+gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Un.__webglTexture,q),Ln?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,hn.__webglTexture,ut,Pe+gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,hn.__webglTexture,ut),q!==0?k.blitFramebuffer(Ot,Vt,yt,Ct,Qt,xe,yt,Ct,k.COLOR_BUFFER_BIT,k.NEAREST):Ln?k.copyTexSubImage3D(Ee,ut,Qt,xe,Pe+gn,Ot,Vt,yt,Ct):k.copyTexSubImage2D(Ee,ut,Qt,xe,Ot,Vt,yt,Ct);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ln?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(Ee,ut,Qt,xe,Pe,yt,Ct,bt,_e,Bt,Te.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Ee,ut,Qt,xe,Pe,yt,Ct,bt,_e,Te.data):k.texSubImage3D(Ee,ut,Qt,xe,Pe,yt,Ct,bt,_e,Bt,Te):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ut,Qt,xe,yt,Ct,_e,Bt,Te.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ut,Qt,xe,Te.width,Te.height,_e,Te.data):k.texSubImage2D(k.TEXTURE_2D,ut,Qt,xe,yt,Ct,_e,Bt,Te);k.pixelStorei(k.UNPACK_ROW_LENGTH,se),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Tn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xs),k.pixelStorei(k.UNPACK_SKIP_ROWS,wn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,$r),ut===0&&X.generateMipmaps&&k.generateMipmap(Ee),pt.unbindTexture()},this.initRenderTarget=function(D){Mt.get(D).__webglFramebuffer===void 0&&Pt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Pt.setTextureCube(D,0):D.isData3DTexture?Pt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Pt.setTexture2DArray(D,0):Pt.setTexture2D(D,0),pt.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,pt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};function tn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new he,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=ip(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][f]);let x=ip(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function ip(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new te(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<e;x++){let y=u.getComponent(f,x);a.setComponent(f+h,x,y)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Lo=class i extends zt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ze;let n=this,s=e.color!==void 0?new Lt(e.color):new Lt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new an,h=new N,f=new N,d=new N,x=new Ft,y=new N(0,0,-1),m=new Se,g=new N,S=new N,M=new Se,p=new Ft,_=this.camera,T=new yn(r,o,{samples:l,type:Ji}),w=new re({name:c.name!==void 0?c.name:"unspecified",uniforms:hl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=T.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=p,this.material=w,this.onBeforeRender=function(A,v,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),x.extractRotation(b.matrixWorld),y.set(0,0,-1),y.applyMatrix4(x),y.add(d),S.subVectors(f,y),S.reflect(h).negate(),S.add(f),_.position.copy(g),_.up.set(0,1,0),_.up.applyMatrix4(x),_.up.reflect(h),_.lookAt(S),_.far=b.far,_.updateMatrixWorld(),_.projectionMatrix.copy(b.projectionMatrix),p.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),p.multiply(_.projectionMatrix),p.multiply(_.matrixWorldInverse),p.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(_.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let E=_.projectionMatrix;M.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(M)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let L=A.getRenderTarget(),R=A.xr.enabled,U=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(T),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(v,_),A.xr.enabled=R,A.shadowMap.autoUpdate=U,A.setRenderTarget(L);let I=b.viewport;I!==void 0&&A.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Lo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var kn=Math.PI,Ze=1053473,Is=9410206,vn=14809087;function $n(i,t,e,n,s,r,o,a=0,c=0){let l=new zt(new oe(t,e),o);return l.position.set(n,s,r),l.rotation.set(c,a,0,"YXZ"),i.add(l),l}function gh(i,t){return new re({uniforms:{time:t},side:ye,vertexShader:`
 varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float time;
 void main(){
 vec2 p=q-.5;
 float w=sin(q.x*7.+time*.53)+cos(q.y*5.+time*.95);
 vec3 c=.55+.45*cos(vec3(3.2,4.5,5.9)+w+q.y*2.);
 `+{hall:"c=mix(c,vec3(.6,.87,1.),.25);c*=.88+.12*step(.011,min(fract(q.x*6.),fract(q.y*10.)));",pod:"float d=max(abs(p.x),abs(p.y));vec2 cell=floor(p*35./max(d,.02));float r=fract(log(d+.01)*2.-time*1.85);c=vec3(.1,.66,1.)*(.1+r*r)*(.6+.4*sin(dot(cell,vec2(.2,1.3))));",data:"float r=sin(q.x*33.+time+sin(p.y*4.));float a=abs(p.y-r*.21);c*=.04+exp(-7.*a)*1.85*step(.15,fract(q.x*115.))*step(.14,fract(q.y*46.));"}[i]+"gl_FragColor=vec4(c,1.);}"})}function sp(i,t,e,n,s,r){let{box:o,light:a,round:c,ball:l,finish:u}=e,h={value:0},f=(M,p,_,T,w=Ze,A=5.8)=>{o(M,A/2,p,_,A,T,w),s(M,p,_,T,A)},d=(M,p,_,T,w)=>n(t,M,p,_,T,w,.58,"#0d121f","#edfaff"),x=(M,p,_,T,w=0)=>$n(t,p,5.8,_,2.88,T,new re({uniforms:{city:{value:M}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D city;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}),w),y=new Lo(new oe(36,32),{textureWidth:512,textureHeight:320,multisample:0,clipBias:.001});y.getRenderTarget().texture.type=Pn,y.rotation.x=-kn/2,y.position.y=.004;let m=y.material;m.transparent=!0,m.depthWrite=!1,m.uniforms.strength={value:i===45?.47:i===46?.19:.135},m.fragmentShader=`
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
 }`,t.add(y);let g=14803678;o(0,5.94,0,36,.3,32,i===14?g:724504),o(0,2.9,15.84,36,5.8,.25,i===14?g:Ze);for(let M=-12;M<12;M++)for(let p=-11;p<11;p++){let _=i===14&&p>=-2?14473680:i===46?2239040:1119783;o(M*1.5+.75,-.06,p*1.5+.75,1.488,.12,1.488,new Lt(_).multiplyScalar(.87+.13*Math.sin(M*81+p*17)**2))}if(i!==46){f(0,-15.57,36,.4);for(let M of[-1,1])f(M*17.85,0,.24,32,i===14?g:Ze)}if(i===14){for(let p of[-1,1]){f(p*11,-3,13,.46,g),f(p*4.56,-9.3,.2,12.5),a(p*4.34,2.69,-3.27,.056,5.38,.06,vn),f(p*2.04,.95,.59,2.26,Is,1),a(p*2.04,1.02,1,.57,.038,2.18,6352351);for(let _=0;_<5;_++)c(p*(5+_*2.5),2.9,11,.5,5.8,.5,g),s(p*(5+_*2.5),11,.5,.5,5.8)}for(let p=0;p<31;p++)o(0,5.69,-2.5+p*.58,35.6,.14,.063,10526622);for(let p of[-1,1]){for(let _=0;_<6;_++)o(p*(4.47+_*.09),2.06,-2.68+_*.09,.065,4.12,.11,2698553),o(0,4.12+_*.09,-2.68+_*.09,9+_*.18,.065,.11,2698553);o(p*2.04,1.09,1.63,.48,.14,.62,Ze,0,0,.23),a(p*2.04,1.17,1.63,.31,.02,.32,9688045,0,0,.23),o(p*2.04,.5,2.1,.54,.95,.08,Ze),n(t,"\u2191",p*2.04,.58,2.149,.35,.36,"#091822","#75ffde");for(let _=0;_<10;_++){let T=-3.8-_*1.16;o(p*4.43,2.44,T,.046,4.88,1.13,1712693),a(p*4.388,4.43,T,.023,.047,1.1,9296383)}}for(let p=0;p<80;p++)o(5.68+p*.124,.57,.865,.062,1.12,.085,10787207);o(10.6,1.175,.02,10.25,.084,1.95,4605527),a(10.6,1.12,1,10,.034,.018,16772552),o(0,5,-2.98,9,1.63,.51,Ze),d("SHIBUYA SKY     \u2191     SKY GATE",0,4.84,-2.69,7.5),d("TICKETS   /   \u30C1\u30B1\u30C3\u30C8\u30AB\u30A6\u30F3\u30BF\u30FC",10.6,3.33,-2.74,7.33),f(10.6,.02,10,1.64,g,1.18),a(10.6,1.19,.86,10,.06,.04,vn);for(let p=0;p<4;p++){let _=7+p*2.38;o(_,1.51,0,.97,.54,.11,Ze),a(_,1.5,.062,.91,.44,.019,4424877),o(_,1.28,0,.12,.22,.18,Is);for(let T=0;T<4;T++)a(_-.13,1.59-T*.055,.079,.48-T*.05,.022,.01,vn);o(_+.72,1.29,.65,.38,.19,.34,Ze,0,0,.29),n(t,"0"+(p+1),_,2.46,-2.73,1,.48);for(let T=0;T<4;T++)c(_,.54,3+T*1.68,.055,1.08,.055,Is),c(_,.035,3+T*1.68,.43,.07,.43,Is),T<3&&o(_,.9,3.84+T*1.68,.03,.12,1.67,2372437);s(_,5.52,.17,5.23,1.1)}let M=document.getElementById("sq-photo-14");if(M){let p=new On().load("data:image/webp;base64,"+M.textContent);p.colorSpace=de,$n(t,11.7,4.55,-10.86,2.35,-2.73,new Jt({map:p})),d("Photo: Wikipedia user -Wpcpey  /  2019",-11,.44,-2.7,6.5)}for(let p=-15;p<=15;p+=3)for(let _=0;_<=15;_+=3)a(p,5.77,_,.19,.04,.19,16777211);o(0,5.53,-9.32,9,.56,12.4,Ze),$n(t,7.85,11.85,0,5.16,-9.3,gh("hall",h),0,kn/2);for(let p of[-3,0,3])o(p,1.98,-15.28,2.71,3.96,.16,2369593),a(p,2,-15.18,.028,4,.02,vn),a(p,4,-15.18,2.7,.035,.03,vn);d("TRANSITION POD    \u2191    45F",0,4.48,-15.18,5);for(let p of[-1,1])a(p*3.73,.015,-9,.038,.02,12,vn)}if(i===45){let M=function(p,_,T,w,A){let v=Math.hypot(p-T,_-w),b=Math.atan2(w-_,T-p);o((p+T)/2,(_+w)/2,A,v,.087,.079,3420730,0,b);for(let C of[-1,1])a((p+T)/2,(_+w)/2,A+C*.044,v,.03,.016,16774631,0,b)};for(let p of[-1,1]){f(p*10.65,0,14.1,31.5,1053210);for(let _=0;_<18;_++)o(p*3.57,2.9,14.8-_*1.72,.03,5.74,1.706,_%2?1448483:1251110);for(let[_,T,w,A]of[[2.36,.19,1.07,4014931],[2.95,.18,.085,Ze],[2.86,.196,.035,vn]])(A===vn?a:o)(p*1.94,_,-10.16,T,w,9.68,A,0,0,.376);for(let _=0;_<23;_++)a(p*1.69,.159+_*.15,-6-_*.38,.035,.013,.355,16766883)}for(let p=0;p<9;p++){let _=13-p*3.17,T=.83*Math.sin(p*1.32),w=.37*Math.cos(p*1.32),A=-3.53+Math.max(T,0),v=3.53+Math.min(T,0);M(-3.5,.02,A,5.22+w,_),M(A,5.22+w,v,5.22-w,_),M(v,5.22-w,3.5,.02,_),p<6&&a(0,.014,_,7,.012,.022,vn)}for(let p=0;p<23;p++)o(0,.073+p*.074,-6-p*.38,3.7,.145+p*.15,.39,4540759),a(0,.147+p*.15,-5.82-p*.38,3.7,.019,.032,8895966);for(let p=0;p<23;p++)for(let _=0;_<36;_++)o(_*.089-1.56,.149+p*.149,-6-p*.38,.023,.012,.366,2896192);for(let p of[-1,1])a(p*2.7,3.75,-15.13,.054,3.9,.04,vn);a(0,4.55,-15.21,6.51,2.24,.08,11198463),d("46F   \u2191   SKY GALLERY",0,4.52,-15.14,4)}if(i===46){x(r[0],36,0,-15.9);for(let A of[-1,1]){x(r[A<0?1:2],32,A*17.86,0,-A*kn/2);for(let v=-7;v<=7;v++)o(A*17.69,2.89,v*2,.15,5.78,.115,1054246);o(A*17.7,.17,0,.3,.34,32,Ze)}for(let A=-9;A<=9;A++)o(A*2,2.89,-15.75,.105,5.78,.15,Ze);o(0,.18,-15.75,36,.36,.22,Ze),f(-4.4,0,11.8,12,1185318),f(8.76,-.9,4.6,10.2,1185318);for(let A=-8;A<=8;A++){o(A*2.04,5.53,0,.074,.16,31.5,2500663);for(let v=-3;v<=3;v++)c(A*2.04,5.31,v*4.22,.17,.29,.17,3158588)}for(let A of[-1,1]){for(let v=0;v<4;v++){let b=-10.2+6.7*v;o(A*16.76,.25,b,.93,.49,3.83,1908266),o(A*16.76,.53,b,1.08,.08,3.99,9400928),a(A*16.28,.13,b,.024,.027,3.71,16565924),s(A*16.76,b,1.08,4,.57)}for(let v=0;v<12;v++)o(A*17.36,5.35,v*2.57-14,.6,.57,2.55,2500151),a(A*17.32,5.05,v*2.57-14,.058,.018,2.51,11521017);for(let v=0;v<30;v++){let b=A<0?1.54:6.43;o(b,2.68,4.12-v*.34,.06,5.36,.057,4805217)}a(A<0?1.59:6.22,.18,-.91,.053,.036,10.26,9360366)}for(let A of[-6.05,6.05])o(-4.4,.56,A,11.78,1.12,.12,2303026),a(-4.4,.16,A*1.012,11.68,.024,.016,7983103);let M=document.createElement("canvas");M.width=1536,M.height=288;let p=M.getContext("2d"),_=new qe(M);_.colorSpace=de;let T=-1;t.onBeforeRender=()=>{let A=Math.floor(h.value*14);if(A===T)return;T=A,p.fillStyle="#121521",p.fillRect(0,0,1536,288),p.font="200 232px system-ui",p.textBaseline="middle";let v=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Tokyo",hour12:!1}),b=p.measureText(v+"   ").width;for(let C=-(A*4%b);C<1536;C+=b)p.fillStyle="#fed8aa",p.fillText(v,C,136),p.strokeStyle="#75ddfd",p.strokeText(v,C+9,144);_.needsUpdate=!0},$n(t,11.6,2.22,-4.42,2.37,6.03,new Jt({map:_})),$n(t,11.6,3.6,-4.42,2.4,-6.03,gh("data",h),kn),d("TIME RIVER",-4,4.07,6.06,4.15),d("DATA SCAPE",-4,4.63,-6.05,4.15),d("SKY STAGE  \u2191  \u5C4B\u4E0A",4,4.5,4.3,4.89);for(let A=0;A<22;A++)for(let v=0;v<16;v++){let b=A*1.54-16,C=v*1.86-14.4,E=4.44+.57*Math.cos(v*.53+A*.78);c(b,(E+5.8)/2,C,.018,5.8-E,.018,Ze),a(b,E,C,.104,.12,.104,[9560063,9662975,16757225,6261247][(A+v)%4])}for(let A of[-7,7]){s(A,-14,3.35,.24,4),o(A,2.4,-14,.08,4.8,.08,Ze);for(let v=-1;v<=1;v++)for(let b=-1;b<=1;b++){let C=A+1.12*v,E=2.4+.74*b+.155*Math.sin(v*3.9+b*.6);b===0&&o(C,2.4,-14.06,.034,2.42,.039,Is),o(C,E,-14,1.12,.71,.09,Ze);let L=new Jt({map:r[0]});L.color.setHSL(.55+.06*b,.32,.75+.1*v);let U=$n(t,1.03,.62,C,E,-13.94,L).geometry.attributes.uv;for(let I=0;I<U.count;I++)U.setXY(I,(U.getX(I)+1+v)/3,(U.getY(I)+1+b)/3)}d("PARALLEL WINDOWS",A,3.98,-13.95,4.6)}for(let A=0;A<7;A++)for(let v=0;v<6;v++)o(6.39,.56+v*.56,-4.6+A*1.23,.17,.54,1.19,4805217),a(6.27,.58+v*.56,-4.19+A*1.23,.05,.065,.055,10019311);d("LOCKERS",8.75,3.49,4.27,3),n(t,"SHIBUYA SKY   /   SOUVENIR SHOP",-10.33,3.63,-.25,8,.65,"#141c28","#ffffff",-kn/2),s(-10.68,0,.9,10.8,3);for(let A=-2;A<=2;A++){o(-10.56,1.6,A*2.12,.46,3.15,2,9791556);for(let v=0;v<4;v++){let b=.33+.69*v;o(-10.82,b,A*2.12,.61,.08,2,14460012),a(-11.13,b,A*2.12,.03,.038,2,16768430);for(let C=-2;C<=2;C++)o(-10.92,b+.26,A*2.12+C*.35,.28,.41,.29,[3163245,14799551,10007778][(A+v+C+6)%3])}}f(10.9,11.86,8,1.35,8803889,1.18),a(10.9,1.19,11.18,8.1,.05,.1,16763e3),n(t,"Paradise Lounge",10.8,3.14,15.64,6,.8,"#2e1f27","#ffd295",kn);for(let A=8;A<=14;A+=1.5)c(A,.51,10.21,.12,1,.12,Is),c(A,1,10.21,.62,.13,.62,9987906),s(A,10.21,.6,.6,1);let w=document.getElementById("sq-photo-46");if(w){let A=new On().load("data:image/webp;base64,"+w.textContent);A.colorSpace=de,$n(t,10.8,4.24,-7,2.52,15.65,new Jt({map:A}),kn)}}u();let S=new pe;return S.visible=!1,i===14&&($n(S,18,8,0,0,-2.44,gh("pod",h)),S.position.y=20,t.add(S)),{time:h,pod:S}}var xh=[[-11.507,-13.972],[-6.813,-18.765],[-3.37,-18.755],[-1.343,-16.695],[5.086,-16.618],[12.64,-24.194],[16.399,-20.735],[13.041,-17.541],[13.305,12.005],[12.399,12.761],[-9.025,12.728],[-14.883,6.961],[-14.92,3.294],[-11.471,-.194]],yh=xh.map(([i,t],e)=>{let[n,s]=xh[(e+1)%xh.length],r=Math.hypot(n-i,s-t);return{x:i,z:t,length:r,u:(n-i)/r,v:(s-t)/r}}),_h=Math.atan2(.383,.924),Cr=Math.cos(_h),Rr=Math.sin(_h);function rp(i,t,e){if(i.mode!=="walk"||i.y<228||i.y>231)return;let n=(t-160.1)*Cr-(e-128.3)*Rr,s=(t-160.1)*Rr+(e-128.3)*Cr,r=(i.x-160.1)*Cr-(i.z-128.3)*Rr,o=(i.x-160.1)*Rr+(i.z-128.3)*Cr;for(let a of yh){let{x:c,z:l,u,v:h,length:f}=a;if((s-l)*u-(n-c)*h<0)continue;let d=le.clamp((r-c)*u+(o-l)*h,0,f),x=r-c-d*u,y=o-l-d*h,m=Math.hypot(x,y);if(m>=.48)continue;let g=m>0&&y*u>=x*h?x/m:-h,S=m>0&&y*u>=x*h?y/m:u;r=c+d*u+.48*g,o=l+d*h+.48*S}i.x=160.1+Cr*r+Rr*o,i.z=128.3-Rr*r+Cr*o}function op(i,t,e,n){let s=new pe,r=[];s.position.set(160.1,280.987,128.3),s.rotation.y=_h,s.updateMatrixWorld(),i.add(s);let{box:o,light:a,finish:c}=e(s),l=10516822,u=16769722,h=new Jt({color:10213631,transparent:!0,opacity:.115,side:ye,depthWrite:!1});for(let[S,{x:M,z:p,length:_,u:T,v:w}]of yh.entries()){let A=-Math.atan2(w,T),v=S===0?1.22:2.12,b=Math.ceil(_/1.74),C=M+_*T/2,E=p+_*w/2;$n(s,_,v,C,v/2,E,h,A),o(C,.074,E,_,.148,.105,5265253,A),o(C,v,E,_,.024,.036,11781323,A),a(C-w*.08,.09,E+T*.08,_,.019,.026,u,A);for(let L=0;L<b;L++){let R=L*_/b;o(M+R*T,v/2,p+R*w,.019,v,.043,8824752,A),o(M+R*T,.11,p+R*w,.09,.22,.15,Is,A)}}for(let S=0;S<3;S++){let M=10.89+S*.159;for(let p of[-1,1])if(o(p*M,.017,0,.15,.032,2*M,l),o(0,.017,p*M,2*M,.032,.15,l),S===2)for(let _=-5;_<=5;_++)a(p*M,.035,_*2,.045,.009,.48,u),a(_*2,.035,p*M,.48,.009,.045,u)}let f=yh[0];for(let S=0;S<8;S++){let M=.22+S*.392,p=f.x+f.u*3.33-f.v*M,_=f.z+f.v*3.33+f.u*M,T=-Math.atan2(f.v,f.u),w=5.92-S*.28,A=.32-.039*S;o(p,A/2,_,w,A,.394,14606050,T),a(p-.194*f.v,A-.013,_+.194*f.u,w,.023,.025,vn,T),r.push(new ce(w,A,.394).rotateY(T).translate(p,A/2,_).applyMatrix4(s.matrixWorld))}for(let S=0;S<4;S++){let M=-.2+S*2.31;for(let p=0;p<=18;p++){let _=-11.3-p*.158,T=.045+.0028*p*p;o(M,T,_,2.27,.026,.042,15327184),p===18&&o(M,T,_,2.33,.12,.16,l)}for(let p=0;p<6;p++){let _=.045+.0028*((p+.5)*3)**2,T=-11.537-p*.474,w=Math.atan(.1063*(p+.5));for(let A=-10;A<=10;A++)o(M+A*.101,_,T,.031,.025,.48/Math.cos(w),16775407,0,0,w);for(let A of[-1,1])o(M+A*1.11,_-.018,T,.087,.12,.48/Math.cos(w),l,0,0,w);r.push(new ce(2.3,.065,.48/Math.cos(w)).rotateX(w).translate(M,_-.03,T).applyMatrix4(s.matrixWorld))}}let d=document.createElement("canvas");d.width=d.height=512;let x=d.getContext("2d");x.fillStyle="#edece9",x.fillRect(0,0,512,512),x.translate(256,256),x.fillStyle=x.strokeStyle="#234469",x.lineWidth=12,x.beginPath(),x.arc(0,0,188,0,2*kn),x.stroke(),x.rotate(.393);for(let S of["N","E","S","W"])x.font="bold 46px sans-serif",x.textAlign="center",x.fillText(S,0,-204),x.beginPath(),x.moveTo(0,-175),x.lineTo(36,0),x.lineTo(-36,0),x.fill(),x.rotate(kn/2);let y=new qe(d);y.colorSpace=de;for(let S=0;S<3;S++){let M=4.3-S*.32,p=.097*(S+1);o(-12.36,p/2,5.16,M,p,M,l),r.push(new ce(M,p,M).translate(-12.36,p/2,5.16).applyMatrix4(s.matrixWorld))}$n(s,3.55,3.55,-12.36,.296,5.16,new Jt({map:y}),0,-kn/2);let m=new pe;m.position.set(11.25,0,-19.12),m.rotation.y=-kn/4,s.add(m);let g=e(m);for(let S=0;S<19;S++)g.box(0,.016,-2.94+S*.32,4.2,.03,.31,4737369),g.light(0,.035,-2.8+S*.32,4.2,.01,.017,vn);for(let S of[-2.1,0,2.1])$n(m,6.05,1.03,S,.55,0,h,kn/2),g.box(S,1.08,0,.099,.096,6.05,Ze),g.light(S,.99,0,.068,.039,6.05,vn);g.finish();for(let S=0;S<2;S++)for(let M=0;M<7;M++){let p=S?12.38:-8+M*3,_=S?-10+M*3:11.98,T=new zt(new Ye(.44,.035,1,10,1,!0),new re({transparent:!0,depthWrite:!1,blending:bs,uniforms:{t:n,phase:{value:M*.24}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;uniform float t,phase;void main(){gl_FragColor=vec4(.43,.63,1.,(.12+.08*sin(t*.8+phase))*(1.-h));}"})),w=new N(S?-13:M*1.6-8,32,S?M*1.6-8:-13),A=new N(p,.16,_);T.position.lerpVectors(A,w,.5),T.scale.y=A.distanceTo(w),T.quaternion.setFromUnitVectors(new N(0,1,0),w.sub(A).normalize()),s.add(T),o(p,.01,_,.54,.27,.54,Ze),a(p,.16,_,.34,.04,.34,vn)}c(),t.push(tn(r))}var P_={"-2":["TACO RICO|UP Noodle|YAKITORI STAND IPPON","JUICE STAND BUBBLES","PARIYA|PAPABUBBLE|GARGANTUA","bread -12 -7;fruit -5 -7;cake 2 -7;pot 10 -5;bread -5 0;fruit 3 0;cafe -12 6;cake 11 4"],"-1":["GOURMET MARKET","KINOKUNIYA","GOURMET MARKET","fruit -12 -4;fruit -12 2;bread -6 -7;bread -6 -2;bread -6 3;fruit 1 -7;fruit 1 -2;pot 8 -7;pot 8 -2;fruit 13 4"],1:["RAN'S DONUTS|EN VEDETTE|DEMEL","\u30A8\u30AD\u30E5\u30FC\u30C8 \u30A8\u30C7\u30A3\u30B7\u30E7\u30F3","FRAN\xC7AIS|\xC9CHIR\xC9","cake -13 4;cake -9 -4;bread -3 -4;cake 3 -4;cake 9 -4;cafe 13 5;bread -6 3;cake 6 3"],2:["NIKE|CONVERSE TOKYO","Calvin Klein","EYEVAN|A\u0113sop","shoes -12 -5;shoes -12 5;cloth -4 -6;bag 4 -6;dress -4 1;scent 5 1;scent 13 -2"],3:["sacai|GIVENCHY","BALENCIAGA     /     SAINT LAURENT","Maison Francis Kurkdjian","dress -13 -4;bag -12 6;bag -6 -4;dress 2 -4;cloth 9 -4;shoes -3 3;shoes 4 3;scent 13 4"],4:["TATRAS|BRITISH MADE|New Balance","THE TOKYO","SMITH TEAMAKER","cloth -12 -7;shoes -12 4;bag -5 -4;bag 1 -4;dress 7 -4;cafe 13 -7;cafe 13 0;scent -4 3;lamp 7 5"],5:["LONGCHAMP|kate spade|COACH","\uFF0BQ GOODS","ABC-MART SPORTS|MAKE ART YOUR ZOO","bag -12 -6;bag -12 0;bag -12 6;shoes -5 -6;shoes 1 -6;shoes 6 -6;bag -5 0;shoes 1 0;shoes 7 0;shoes 13 -4;bag 13 5"],6:["SUQQU|POLA|SK-II","\uFF0BQ BEAUTY","FANCL|ReFa|LANC\xD4ME","scent -13 -7;scent -7 -7;scent -1 -7;scent 5 -7;scent 12 -7;scent -13 -1;scent -7 -1;scent -1 -1;scent 5 -1;scent 12 -1;scent -13 5;scent -7 5;scent 6 5;scent 12 5"],7:["\xC9DIFICE et I\xC9NA|PUBLIC TOKYO|PUMA","TOMORROWLAND","ete bijoux","cloth -12 -6;dress -12 2;shoes -12 8;cloth -3 -4;dress 3 -4;bag 12 3;scent 12 9"],8:["JOURNAL STANDARD|KEY TREY","KURA CHIKA by PORTER","UNITED ARROWS","dress -12 -7;cloth -12 0;bag -12 7;bag -4 -6;cloth 3 -6;dress 12 -5;cloth 12 4"],9:["garage SHIBUYA","A&F COUNTRY","TULLY\u2019S COFFEE","plant -13 -7;plant -8 -5;plant -13 0;plant -8 2;plant -12 7;tent 0 -6;shoes 6 -6;cafe 12 1;cafe 12 7;cafe 5 5"],10:["HANDS","\u30CF\u30F3\u30BA    /    HANDS","ocha room ashita ITOEN","pot -13 -6;books -7 -6;lamp -13 0;books -7 0;pot -13 6;lamp -7 6;pot 0 -4;books 6 -4;cafe 13 -6;cafe 13 1;bag 8 6"],11:["\u4E2D\u5DDD\u653F\u4E03\u5546\u5E97","TSUTAYA BOOKSTORE    /    SHARE LOUNGE","\u571F\u5C4B\u9784\u88FD\u9020\u6240|Hori\u2019s Watch","pot -13 2;lamp -13 8;books -12 -8;books -6 -8;books 0 -8;books 6 -8;cafe 12 -8;books -4 -2;books 3 -2;bag 12 -1;sofa 6 6"],12:["TEPPANYAKI 10|\u3068\u308A\u3084\u5E78 NEO|\u3057\u3083\u3076\u3057\u3083\u3076\u3064\u304B\u3060","FOODIES SCRAMBLE     12","\u4E32\u306E\u574A|\u534A\u7B11","sushi -12 -8;cafe -12 -1;cafe -12 6;sushi -4 -4;sushi 3 -4;cafe 13 -5;pot 13 1;cafe 8 6"],13:["La Coquina|PASTA HOUSE|\u3059\u3057\u677E\u6804","FOODIES SCRAMBLE     13","\u3064\u308B\u3068\u3093\u305F\u3093|\u5929\u3077\u3089 \u5929\u5BC5","cafe -12 -7;cafe -12 0;sushi -12 7;plant -7 5;cafe -3 -4;cafe 4 -4;pot 12 -8;cafe 12 1;plant 8 6"],14:["Flying Tiger Copenhagen","SHIBUYA SKY    /    TICKETS","\u304A\u307F\u3084\u3052","pot -13 -6;lamp -13 1;bag -13 7;books -7 -7;gate 5 -7;gate 12 -7;city -5 5;bag 6 5"]};function ap(i,t,e,n,s,r){let o=i.n,a=P_[o];if(!a)return!1;let{box:c,round:l,light:u,ball:h}=e,f=2367780,d=11636829,x=16769702,y=16775921,m=9012612,g=8605493,S=[1,2,6,14].includes(o)?14999250:[4,9,11,13].includes(o)?g:f,M=o<2||o===12||o===13;c(0,5.64,0,36,.16,32,o===13?9460275:o===12?3485487:o===6?14801102:o===10?7819831:15394269);for(let v of[-1,1]){let b=a[v<0?0:2].split("|"),C=27/b.length;b.forEach((E,L)=>{let R=-14+C*(L+.5),U=-v*Math.PI/2;c(v*17.35,2.37,R,.43,4.74,C-.06,S);for(let O=0;O<Math.floor(C*2);O++)c(v*17.08,1.77,R-C/2+O*.5,.11,3.54,.07,d);if(n(t,E,v*17,3.95,R,Math.min(C-.6,7.8),.92,"#262326","#fff5da",U),u(v*17,3.34,R,.16,.06,C-.2,x),o===12||o===13){let O=o===12?3416874:8399653;for(let z=-2;z<=2;z++)c(v*16.86,2.67,R+z*.82,.12,1.22,.79,O);for(let z of[-1,1]){let W=R+z*2.38;l(v*16.77,2.46,W,.51,.94,.51,x);for(let J of[-.5,.5])l(v*16.77,2.46+J,W,.46,.12,.46,f)}return}let I=Math.floor(C/2);for(let O=0;O<I;O++){let z=R-C*.5+1.25+O*1.95;for(let W=0;W<3;W++){c(v*16.77,.59+W*.85,z,.61,.06,1.85,d);for(let J=-2;J<=2;J++)c(v*16.72,.84+W*.85,z+J*.34,.29,.37+.16*Math.sin(J+O+W),.27,[i.tint,y,f,d][(J+2+O+W)%4])}}}),s(v*17.25,0,1.56,29,5)}let _=document.getElementById("sq-photo-"+o),T=_?13:10;if(c(0,2.6,-14.88,35.9,5.2,.56,S),s(0,-15,36,1.1,5),_){let v=new On().load("data:image/webp;base64,"+_.textContent);v.colorSpace=de;let b=new zt(new oe(T,4.35),new Jt({map:v}));b.position.set(0,2.22,-14.54),t.add(b),n(t,"Photo: Wikipedia user -Wpcpey  /  2019",4.1,.28,-14.42,4.6,.39)}n(t,a[1],0,4.93,-14.4,T,1,"#211f23","#fff6dc");for(let v of[-1,1]){c(v*T*.5,2.53,-14.16,.28,5.06,.72,d);for(let b=0;b<22;b++)c(v*(7+b*.48),2.21,-14.43,.13,4.42,.24,d);n(t,o===1?"SWEETS":o===11?"BOOKS":o===14?"SKY GATE":i.label,v*11.8,2.6,-14.23,5,1.3)}for(let v of a[3].split(";")){let[b,C,E]=v.split(" "),L=+C,R=+E;if(o===6){let U=L<0?y:f;s(L,R,3.73,2.25,1.45),c(L,.52,R,3.7,1.04,2.2,U),u(L,.12,R,3.73,.055,2.24,x),c(L,1.09,R,3.84,.12,2.29,d);for(let I=-6;I<=6;I++){let O=L+I*.25;l(O,1.34,R+.77,.126,.38,.13,[16047326,y,9781843,f][(I+6)%4]),l(O,1.57,R+.77,.081,.09,.081,d)}for(let I of[-1,1])c(L+I*1.77,1.96,R-.66,.055,1.95,.07,d),l(L+I*.94,1.65,R-.26,.73,.055,.73,d),h(L+I*.94,1.98,R-.26,.76,.76,.068,14671599)}else r(b,L,R);if(M&&["cake","fruit","bread","sushi"].includes(b)){for(let I of[-1,1]){for(let O of[-1,1])c(L+I*1.73,1.59,R+O*1.27,.035,.86,.035,d);u(L,1.98,R+I*1.27,3.53,.042,.054,y)}let U=new zt(new ce(3.48,.83,2.54),new Jt({color:12446207,transparent:!0,opacity:.095,depthWrite:!1}));U.position.set(L,1.6,R),t.add(U)}if(o===6){let U=["BAUM","KANEBO","CLARINS","EST\xC9E LAUDER","ReFa","POLA","RMK","OSAJI","NARS","LANC\xD4ME","SK-II","SHISEIDO","Dior","YSL"][a[3].split(";").indexOf(v)];n(t,U,L,2.82,R-.66,3.47,.53),u(L,3.1,R-.66,3.6,.06,.36,y)}}let w=o===13||o===7?10:-10,A=12.25;if(![-1,1,2,5,6,9,10,11,14].includes(o)){let v=w,b=A;s(v,b,6.4,2.75,3.95);for(let C=0;C<18;C++){let E=.18+C*.187;c(v+C*.34-2.9,E/2,b,.35,E,2.6,m),c(v+C*.34-3.06,E,b,.038,.027,2.6,d)}for(let C of[-1.33,0,1.33])c(v,2.26,b+C,7.02,1,.09,11183522,0,.502),c(v,2.83,b+C,7.05,.1,.14,f,0,.502)}if(o===7||o===8){for(let v of[-1,1]){c(0,.68,5+v*1.83,9,.065,.09,m),c(4.5*v,.68,5,.09,.065,3.72,m);for(let b=-4;b<=4;b+=2)l(b,.35,5+v*1.83,.055,.7,.055,m)}if(s(0,5,9,3.68,1),c(0,.025,5,9,.04,3.6,2499632),o===7)for(let v=0;v<53;v++)h(4.1*Math.sin(v*2.4)-2.8,4.38+.39*Math.cos(v*4),3+1.07*Math.sin(v*3.8),1.46,1.34,1.4,v%3?11780060:14475775)}if(o===8||o===7)for(let v of[-1,1])for(let b=0;b<4;b++)c(4.38*v,.34,3.6+b*.91,.035,.64,.88,m),c(v*(b+.5)*1.08,.34,3.2,1.06,.64,.04,m);if(o===14)for(let v=0;v<3;v++)for(let b=0;b<5;b++)l(3+2.6*v,.53,-4.6+b*1.6,.085,1.06,.085,m),l(3+2.6*v,.06,-4.6+b*1.6,.49,.08,.49,m),b<4&&c(3+2.6*v,.94,-3.8+b*1.6,.04,.13,1.6,3552069);if(o===11)for(let v=-12;v<=12;v+=4){c(v,2,-14.15,3.93,4,.5,g);for(let b=0;b<6;b++){c(v,.36+b*.58,-13.85,3.9,.055,.39,d);for(let C=0;C<28;C++)c(v-1.83+C*.135,.62+b*.58,-13.8,.12,.44+.09*Math.sin(37*C+b),.3,[y,5595763,10048840,g,f][(b+C)%5])}}for(let v=-3;v<=3;v++)for(let b=-3;b<=3;b++)u(v*4.9,5.53,b*4.6,.21,.06,.21,y);if(o===12||o===13||o===-2)for(let v of[-7,0,7]){let b=o===12?2.25:1.18;for(let C=0;C<28;C++){let E=C*Math.PI/14;c(v+b*Math.cos(E),4.77,1+b*Math.sin(E),.12,.13,b*.25,f,-E),C%4===0&&(l(v+b*Math.cos(E),5,1+b*Math.sin(E),.026,1.16,.026,d),h(v+b*Math.cos(E),4.45,1+b*Math.sin(E),.22,.37,.22,x))}}else if(o===3||o===6||o===1)for(let v of[-10,0,10]){c(v,5.28,-2,8,.39,14,y);for(let b of[-1,1])u(v+3.85*b,5,-2,.18,.18,14,y);if(o===1)for(let b=-5;b<=5;b++)c(v,4.88,b-2,8,.1,.1,y,.16*(b%2))}else if(o===4||o===11||o===9)for(let v=-34;v<=34;v++)c(v*.5,5.33,0,.32,.32,31,g);return!0}var D_=`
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
\u5915\u7A7A\u306E\u30D1\u30CE\u30E9\u30DE\u56DE\u5ECA|orbit|prism|sofa|\u5EAD|ce7c59`,yl=D_.trim().split(`
`).map((i,t)=>{let[e,n,s,r,o,a]=i.split("|"),c=t<7?t-7:t-6;return{n:c,name:e,main:n,left:s,right:r,plan:o,tint:parseInt(a,16),label:(c<0?"B"+-c:c)+"F"}});var We=16771007,Ne=2433591,Pi=11233605,ai=14922856,Ir=16775660,L_=(...i)=>new N(...i),U_={cake:"P\xC2TISSERIE",fruit:"FRESH MARKET",bread:"BAKERY",shoes:"SHOES",dress:"MAISON",cloth:"STUDIO",bag:"LEATHER",pot:"CERAMICS",desk:"WORKS",sushi:"\u9BA8  \xB7  SUSHI",cafe:"CAF\xC9",books:"BOOKS",plant:"BOTANICA",lamp:"LIGHTING",sofa:"LOUNGE",art:"GALLERY",screen:"CINEMA",scent:"PARFUM",city:"TOKYO",pool:"AQUA",prism:"PRISM",rock:"STONE",orbit:"COSMOS",vinyl:"SOUND"};function en(i,t,e,n,s,r,o,a="#252132",c="#ffdda0",l=0){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=a,h.fillRect(0,0,u.width,u.height),h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.57+"px system-ui",h.fillStyle=c,h.fillText(t,384,u.height*.49,714);let f=new qe(u);f.colorSpace=de;let d=new zt(new oe(r,o),new Jt({map:f}));d.position.set(e,n,s),d.rotation.y=l,i.add(d)}function Uo(i){let t=new Map;function e(s,r,o,a,c,l,u,h,f=0,d=0,x=0){t.has(s)||t.set(s,[]);let y=new Ft().makeRotationFromEuler(new Rn(x,f,d)).scale(L_(c,l,u)).setPosition(r,o,a);t.get(s).push([y,new Lt(h)])}function n(){for(let[s,r]of t){let o=s==="round"?new Ye(.5,.5,1,24):s==="ball"?new si(.5,12,8):new ce,a=s==="light"?new Jt:new Ve({roughness:.66}),c=new wi(o,a,r.length);r.forEach(([l,u],h)=>{c.setMatrixAt(h,l),c.setColorAt(h,u)}),i.add(c)}}return{finish:n,box:e.bind(null,"box"),light:e.bind(null,"light"),round:e.bind(null,"round"),ball:e.bind(null,"ball")}}var cp=(i,t,e)=>op(i,t,Uo,e);function N_(i,t){let e=new pe;e.position.set(142,t,93.7),e.rotation.y=Math.PI+.394,i.add(e);let{box:n,light:s,finish:r}=Uo(e);n(0,1.9,-.82,7,3.8,2,Ne);for(let o=-3;o<=3;o++)n(o,1.55,.2,.92,3.1,.1,Math.abs(o)<2?5256761:11039048),s(o+.46,1.5,.29,.025,3,.04,We);n(0,3.5,-.32,7.6,.16,3.28,Ne),s(0,3.43,1.32,7.5,.06,.03,We),en(e,"SHIBUYA  SCRAMBLE  SQUARE",0,3.82,1.32,7.5,.73),en(e,"1F   \u5165\u53E3   ENTER",0,1.72,.31,2.75,.54),r()}var No=i=>i.mode==="walk"&&(i.y<.15&&Math.hypot(i.x-142,i.z-93.7)<9||i.y>218&&Math.hypot(i.x-160.1,i.z-128.3)<32),_l=yl.map(i=>[i.label+"\u3000"+i.name,0,0,0,i.n===1?"\u5165\u53E3":i.n===46?"\u5C55\u671B":""]);function F_(i,t,e){let n=yl[i],s=n.tint,r=new ms,o=[],{box:a,light:c,round:l,ball:u,finish:h}=Uo(r),f=n.n>=17&&n.n<45,d=n.n>=45,x=n.n>=45||["orbit","screen","vinyl","prism"].includes(n.main),y=x?3419461:15390654,m=[s,14643801,We,5868422,15971673,8546451],g=new Ei(16769477,1.65);g.position.set(-5,10,6),r.add(g,new Ms(16774636,11902120,1.84)),r.background=new Lt(Ne);let S=(p,_,T,w,A)=>o.push({x:p,z:_,w:T/2,d:w/2,h:A});if([14,45,46].includes(n.n)){let p=sp(n.n,r,{box:a,light:c,round:l,ball:u,finish:h},en,S,e);return{room:r,blocks:o,f:n,index:i,...p}}a(0,-.09,0,36,.16,32,Ne);for(let p=-9;p<9;p++)for(let _=-8;_<8;_++){let T=Math.abs(p+.5)<1.5;if(n.n>=-2&&n.n<=14){let v=[-2,2,3,6,7,14].includes(n.n)?15131613:13614505,b=[4,8,10,11,13].includes(n.n),E=n.n===-2&&(Math.abs(p+.5)===4.5||_===3)||n.n===6&&Math.abs(p+.5)===3.5?3946806:b&&!T?10051900:n.n===12?9666931:v,L=b?5:n.n===7||n.n===6?4:2;for(let R=0;R<L;R++)for(let U=0;U<(b?1:L);U++){let I=new Lt(E).multiplyScalar(.82+.18*Math.sin(p*33+_*4+R*5+U)**2);n.n===7&&(p*7+_+2*R+U)%5===0&&I.set(5656910),n.n===6&&(p*11+_*9+2*R+U)%13===0&&I.set(9537927),a(2*p+(R+.5)*2/L,-.05,2*_+(b?1:(U+.5)*2/L),2/L-.007,.1,b?1.992:2/L-.007,I)}continue}let w=new Lt(x?4801116:n.n<0?12562077:f?9535354:14600108);w.lerp(new Lt(s),T?.14:f?.35:.05).multiplyScalar(.87+.12*Math.sin(p*75+_*21)**2),a(2*p+1,-.05,2*_+1,1.99,.1,1.99,w)}for(let p of[-1,1]){a(p*18,3,0,.2,6,32,y),(n.n>14||n.n<-2)&&a(p*3,.008,0,.065,.012,32,ai);for(let _=-12;_<=12;_+=6)a(p*17.7,3,_,.52,6,.62,Pi),c(p*17.4,3,_,.06,5.9,.12,We)}if(a(0,6.06,0,36,.14,32,Ne),a(0,3,16,36,6,.22,y),f||d)for(let p=-15;p<=15;p+=3)a(0,5.89,p,36,.2,2.89,d?3420491:12168353),c(0,5.69,p,32,.04,.07,We);else for(let p=-35;p<=35;p++)a(p*.5,5.87,0,.25,.23,32,x?5457252:Pi);for(let p=-15;p<=15;p+=5)c(p,5.71,0,.13,.085,31.6,Ir);if(n.n>0){let p=new zt(new oe(36,7),new re({uniforms:{city:{value:t}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D city;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}));p.position.set(0,2.7,-16),r.add(p)}else{a(0,3,-16,36,6,.2,s);for(let p=-34;p<=34;p++)c(p*.5,3,-15.85,.08,2+2*Math.sin(p*.4)+1,.12,We)}for(let p=-18;p<=18;p+=3)a(p,3,-15.78,.1,6,.14,Ne);a(0,.29,-15.7,36,.58,.24,Ne),c(0,.61,-15.7,36,.05,.24,We);for(let p of[-5,0,5]){a(p,1.96,15.7,3.9,3.92,.46,Ne);for(let _ of[-1,1])a(p+_*.78,1.62,15.44,1.54,3.24,.09,9666681);en(r,p===0?n.label+"  \uFF5C  "+n.name:"\u2195   ELEVATOR",p,3.58,15.42,3.65,.58,"#241e2a","#ffde89",Math.PI)}function M(p,_,T){let w=["stage","train","gate","screen","tent","desk","cloth","dress"].includes(p),A=w?4.6:3.6;S(_,T,A,2.85,3.6),a(_,.046,T,A+.48,.09,3.22,x?2696247:8413260),c(_,.113,T,A+.16,.05,2.99,We),a(_,.19,T,A+.18,.14,3,y);let v=(E,L,R,U,I,O,z,W=0,J=0)=>a(_+E,L,T+R,U,I,O,z,W,J),b=(E,L,R,U,I,O,z)=>l(_+E,L,T+R,U,I,O,z),C=(E,L,R,U,I,O,z)=>u(_+E,L,T+R,U,I,O,z);if(p==="plant"||p==="rock"||p==="pool"){b(0,.48,0,2.8,.46,2.8,p==="pool"?5027784:5524553);for(let E=0;E<8;E++){let L=Math.cos(E*2.4),R=Math.sin(E*2.4);if(p==="plant"){b(L*.4,1.35,R*.4,.09,1.65,.09,Pi);for(let U=0;U<4;U++)C(L*(.45+U*.18),2.87-U*.39,R*(.45+U*.18),1,.74,1,U%2?4290647:7972957)}else p==="pool"?b(L,1,R,.1,1.2+.6*L,.1,11069679):C(L*.78,1,R*.68,.97,1.4+L,1,E%2?6641766:8877687)}}else if(p==="cloth"||p==="dress"){for(let E of[-1.86,1.86])b(E,1.49,0,.06,2.48,.06,ai);v(0,2.72,0,3.8,.06,.07,ai);for(let E=0;E<7;E++){let L=(E-3)*.53,R=m[E%6];b(L,2.58,0,.045,.3,.045,Ne),v(L,1.96,0,.34,1,.65,R),v(L,2.23,0,.43,.33,1.02,R),p==="dress"&&b(L,1.23,0,.48,.78,.88,R)}}else if(p==="books"||p==="bag"||p==="shoes"||p==="pot"||p==="scent"){v(0,1.52,0,3.3,2.5,.19,Pi);for(let E=0;E<4;E++){let L=.39+E*.6;v(0,L,0,3.45,.08,1.42,Pi);for(let R=0;R<6;R++)for(let U of[-1,1]){let I=(R-2.5)*.54,O=m[(R+E)%6],z=U*.39;if(p==="books")for(let W=-1;W<=1;W++)v(I+W*.16,L+.26,z,.14,.38+.08*Math.sin(R+W),.42,m[(W+R+1)%6]);p==="bag"&&(v(I,L+.21,z,.45,.35,.29,O),b(I,L+.39,z,.2,.14,.14,ai)),p==="shoes"&&(C(I,L+.15,z,.46,.18,.24,O),v(I-.12,L+.23,z,.18,.2,.21,O)),p==="pot"&&(C(I,L+.27,z,.4,.39,.4,O),b(I,L+.48,z,.18,.12,.18,Ir)),p==="scent"&&(v(I,L+.22,z,.23,.33,.21,O),b(I,L+.43,z,.12,.1,.12,ai))}}}else if(["fruit","cake","bread","sushi"].includes(p)){v(0,.68,0,3.3,.86,2.4,s),v(0,1.14,0,3.56,.12,2.6,We);for(let E=-2;E<=2;E++)for(let L=-1;L<=1;L++){let R=E*.65,U=L*.78;if(b(R,1.23,U,.61,.05,.61,Ir),p==="cake"&&(b(R,1.43,U,.51,.36,.51,L?16771012:8535856),C(R,1.69,U,.16,.19,.16,13052225)),p==="bread"&&C(R,1.39,U,.44,.29,.64,12941617),p==="sushi"&&(v(R,1.32,U,.37,.14,.19,Ir),v(R,1.44,U,.43,.09,.24,E%2?16748363:13451831)),p==="fruit")for(let I=-1;I<=1;I++)C(R+I*.16,1.42,U+.12*I,.29,.29,.29,[15620167,16104505,8895825][L+1])}}else if(p==="cafe"||p==="desk"||p==="sofa"){for(let E of[-1,1]){let L=E*1.14;if(v(L,.64,0,.83,.64,2.28,s),v(L+E*.35,1.18,0,.22,1.07,2.31,s),p==="sofa")for(let R of[-.72,.72])v(L,1.19,R,.32,.47,.53,We)}if(b(0,.77,0,.16,1,.16,Ne),v(0,1.26,0,1.26,.11,2.36,Pi),p==="desk")v(0,1.71,0,.1,.72,1.3,Ne),v(0,1.71,0,.12,.59,1.19,7708113);else for(let E of[-.54,.54])b(0,1.46,E,.28,.3,.28,Ir)}else if(p==="train"){v(0,1.21,0,4.32,1.4,1.6,11385029),v(0,1,0,4.34,.24,1.66,s);for(let E=-3;E<=3;E++)v(E*.57,1.49,0,.43,.5,1.64,Ne);for(let E of[-1.5,1.5])C(E,.51,0,.59,.54,1.43,Ne)}else if(p==="orbit"||p==="vinyl"){C(0,1.89,0,1.93,1.93,1.93,p==="vinyl"?Ne:s);for(let E=0;E<36;E++){let L=E*Math.PI/18;C(1.62*Math.cos(L),1.9+.64*Math.cos(L),1.15*Math.sin(L),.15,.15,.15,ai)}p==="vinyl"&&C(0,1.89,0,.71,.71,2.1,15231573)}else if(p==="tent"){for(let E of[-1,1])v(E*.89,1.43,0,.13,3,2.55,s,0,E*.66);v(0,.46,0,2,.37,2.2,We)}else if(p==="city"||p==="prism"||p==="game")for(let E=-3;E<=3;E++)for(let L=-2;L<=2;L++){let R=p==="game"?.18+(E+L+5)%2*.27:.45+Math.cos(E*13+L*7)**2*2;v(E*.46,.26+R/2,L*.49,.41,R,.42,p==="city"?We:m[(E+L+5)%6])}else if(p==="bot"){v(0,1.75,0,1.2,1.2,.93,s),v(0,2.77,0,1.66,.76,1.11,Ir);for(let E of[-1,1])v(.38*E,.74,0,.42,.97,.54,Ne),C(.36*E,2.83,.55,.23,.24,.18,Ne),C(.94*E,1.79,0,.55,1.19,.47,ai)}else if(p==="lamp")for(let E=-1;E<=1;E++)b(E,1.33,0,.07,2.19,.07,Ne),b(E,2.23+E*.37,0,.94,.64,.94,We);else if(p==="gate")v(0,.92,0,4.38,1.29,1.38,Pi),v(0,1.63,0,4.54,.16,1.62,We),en(r,"INFORMATION",_,1,T+.71,3.53,.62);else if(v(0,1.87,0,w?4.26:3.3,2.67,.24,Ne),p==="screen"||p==="stage")en(r,p==="stage"?"SQUARE   /   TALK":"ON AIR",_,1.9,T+.13,4,1.9,"#462956","#ffdcb8");else for(let E=0;E<10;E++)C(Math.cos(E*4.1),1.85+Math.sin(E*2.4)*.81,.12,.71,.74,.14,m[E%6])}if(!ap(n,r,{box:a,round:l,light:c,ball:u},en,S,M)){if(n.n===15||n.n===46){let p=document.getElementById("sq-photo-"+n.n);if(p){let _=new On().load("data:image/webp;base64,"+p.textContent);_.colorSpace=de;let T=new zt(new oe(12,4.7),new Jt({map:_}));T.rotation.y=Math.PI/2,T.position.set(-17.2,2.55,0),r.add(T)}}if(f&&n.n!==17){let p=n.n%2?1:-1,_=n.n%5-2,T=p*(8.4+_*.58),w=8+n.n%4*1.45,A=_*1.28;S(T,A,4.3,w,2),a(T,.84,A,2.65,.16,w,Pi);for(let v=0;v<Math.floor(w/2);v++){let b=A-w/2+1+v*2;for(let C of[-1,1])a(T+C,.44,b,.13,.87,.13,Ne),a(T+C*1.79,.56,b,.61,.21,.79,s),a(T+C*2.04,1,b,.15,.91,.79,s),a(T+C*.52,1.44,b,.085,.72,1.23,Ne),a(T+C*.57,1.44,b,.028,.62,1.13,7706556)}for(let v of[-1,1])M(v===1?n.main:n.left,-p*(6+_*.6),v*5.3+_),M(v===1?n.right:"plant",-p*13,v*5.8-_),M(v===1?"sofa":n.main,p*12,v*10.9);a(-p*10,1.67,0,11,3.32,.25,s),S(-p*10,0,11,.25,3.32),en(r,n.name,-p*10,2.2,.16,6,.84)}else{let p={\u53CC\u5CF6:[[-4,0],[4,0]],\u5217:[[-5,4],[5,4],[-5,-5],[5,-5]],\u8ECC\u9053:[[0,-3],[-6,3],[6,3]],\u5EAD:[[0,-3]],\u5E02\u5834:[[-4,4],[4,4],[-4,-4],[4,-4]]};for(let[_,T]of p[n.plan])M(n.main,_,T);for(let _ of[-1,1]){let T=12*_,w=_<0?n.left:n.right;for(let A of[-7,6]){let v=A===6?w:f?"desk":d?_<0?"sofa":"plant":_<0?n.left:n.right;M(v,T,A);let b=U_[v];if(f||d){d||(a(T,1.39,A-1.8,7,2.78,.13,s),S(T,A-1.8,7,.13,2.78),en(r,b||n.name,T,2,A-1.72,3,.57));continue}if(n.plan==="\u5E02\u5834"||n.n===12){for(let C=-8;C<=8;C++)a(T+.5*C,3.75,A+2.65,.499,.22,1.68,C%2?We:s);for(let C=-8;C<=8;C++)a(T+.5*C,3.54,A+3.46,.499,.4,.07,C%2?We:s)}a(T,4.51,A+2,9,.99,.42,s),en(r,b||n.name,T,4.51,A+2.23,6,.83,"#"+s.toString(16).padStart(6,"0"),"#ffffff");for(let C of[-4.33,4.33])a(T+C,2.25,A+2,.31,4.54,.45,Pi),S(T+C,A+2,.35,.45,4.5);c(T,3.96,A+2,8.5,.07,.41,We)}if(M(d?"sofa":n.n>15?"plant":n.n<2?"cafe":w,_*8,-11.6),(n.n===11||f||n.n===9)&&M("books",_*13.4,-11.6),(n.n===13||n.n===12||n.n===1)&&M("plant",_*7,11),d)for(let A=0;A<12;A++){let v=3.6+.75*Math.cos(A*.64);l(_*(6+.38*A),v,1,.027,2,.027,ai),u(_*(6+.38*A),v-1,1,.26,.26,.26,We)}}}}en(r,n.label+"     /     "+n.name,0,4.39,-6.9,8.6,1.08);for(let p of[-3.9,3.9])a(p,5.3,-6.95,.03,1.1,.03,ai);for(let p=-3;p<=3;p++){let _=4.08+.43*Math.sin(p*3.7+i);l(p*.88+6,_,2,.36,.25,.36,ai),u(p*.88+6,_-.2,2,.32,.34,.32,We),l(p*.88+6,(6+_)/2,2,.024,6-_,.024,Ne)}return h(),{room:r,blocks:o,f:n,index:i}}function lp(i,t,e,n,s,r){let o,a,c=[];N_(t,r);function l(){o&&(t.add(n,s),o.room.traverse(x=>{x.isInstancedMesh&&x.dispose(),x.isReflector&&x.getRenderTarget().dispose(),x.geometry?.dispose(),x.material?.map&&x.material.map.dispose(),x.material?.dispose()}),c.forEach(x=>x.dispose()),c=[],a=null,o=null)}function u(x,y){l();let m=yl[x].n;if(m>0&&m!==14&&m!==45)for(let g of m===46?[0,-Math.PI/2,Math.PI/2]:[0]){let S=new yn(1536,384);c.push(S),a=c[0];let M=new ze(39,4,.2,3e3);if(M.position.set(126,r+m*4.72,87),M.lookAt(0,r+m*3.88,0),g){let _=g<0?-1:1;M.position.set(157+_*42,r+m*4.72,124-_*16),M.lookAt(157+_*180,r+m*3.23,124-_*70)}let p=e.position.clone();e.position.copy(M.position),i.setRenderTarget(S);try{i.render(t,M)}finally{i.setRenderTarget(null),e.position.copy(p)}}o=F_(x,a?.texture,c.map(g=>g.texture)),o.room.add(n,s),Object.assign(y,{x:m===46?4:0,z:10.8,y:0,yaw:0,pitch:.16,heading:Math.PI/2,mode:"walk",vy:0,vx:0,vz:0,pace:0,bank:0,orbit:0})}function h(x,y,m,g,S,M){if(o.time&&(o.time.value+=y),o.pod?.visible){o.timer+=y;return}let p=Math.cos(x.yaw),_=Math.sin(x.yaw),T=y*S/Math.max(1,Math.hypot(m,g)),w=(b,C)=>Math.abs(b)<17&&Math.abs(C)<14.6&&!o.blocks.some(E=>Math.abs(b-E.x)<E.w+.64&&Math.abs(C-E.z)<E.d+.64),A=x.x+(p*m+_*g)*T,v=x.z+(_*m-p*g)*T;if(w(A,x.z)&&(x.x=A),w(x.x,v)&&(x.z=v),o.f.n===45&&x.z<-5.7){x.z=Math.max(-14.2,x.z-y*.68),x.x=le.clamp(x.x,-1.62,1.62),x.y=Math.max(0,(-x.z-5.6)*.395),x.vy=0;return}M&&!x.y&&(x.vy=5.9),x.vy-=15*y,x.y=Math.max(0,x.y+x.vy*y),x.y||(x.vy=0)}function f(x,y,m){if(o.pod?.visible){x.position.set(0,20,0),x.lookAt(0,20,-1);return}let g=m?y.portraitAngle:y.yaw,S=m?Math.cos(g):-Math.sin(g),M=m?-Math.sin(g):Math.cos(g),p=m?.71:1.22+y.y,_=m?.16:le.clamp(y.pitch+.13,0,.74),T=m?2.1:Math.min(5.3,y.zoom);for(let w=.12;w<T;w+=.1){let A=y.x+S*w,v=y.z+M*w,b=p+w*_;if(Math.abs(A)>17.52||Math.abs(v)>15.03||b>5.35||o.blocks.some(C=>b<C.h&&Math.abs(A-C.x)<C.w+.14&&Math.abs(v-C.z)<C.d+.14)){T=Math.max(.26,w-.15);break}}x.position.set(y.x+S*T,p+T*_,y.z+M*T),x.lookAt(y.x,p,y.z)}function d(x,y){x.fillStyle="#221e32",x.fillRect(0,0,360,360),x.fillStyle="#52495d",x.fillRect(54,68,252,224),x.fillStyle="#d3a981";for(let{x:m,z:g,w:S,d:M}of o.blocks)x.fillRect(180+7*(m-S),180+7*(g-M),14*S,14*M);x.fillStyle="#ffe3ad",x.fillRect(136,281,88,9),x.save(),x.translate(180+y.x*7,180+y.z*7),x.rotate(y.yaw),x.fillStyle="white",x.beginPath(),x.moveTo(0,-19),x.lineTo(12,13),x.lineTo(0,8),x.lineTo(-12,13),x.fill(),x.restore()}return{enter:u,close:l,move:h,camera:f,mini:d,get current(){return o}}}var vl=.394,up=Math.cos(vl),hp=Math.sin(vl),De=Math.PI,Fo=(i,t)=>[(i-160.1)*up-(t-128.3)*hp,(i-160.1)*hp+(t-128.3)*up];function Pr(i){if(i.mode!=="walk")return null;let[t,e]=Fo(i.x,i.z);if(Math.abs(i.y-22)<.2&&Math.hypot(t+52,e+31)<14)return[14,"\u4E2D\u592E\u68DF 10F\u3078"];if(Math.abs(i.y-52)<.2&&Math.hypot(t+52,e-22)<17)return[13,"\u4E2D\u592E\u68DF 4F\u3078"];if(Math.abs(i.y-14)<.2&&Math.hypot(t+100,e+31)<14)return[15,"\u897F\u68DF \u5C4B\u4E0A\u3078"];if(Math.abs(i.y-76)<.2&&Math.hypot(t+100,e-22)<16)return[12,"\u897F\u53E3\u30C7\u30C3\u30AD\u3078"]}function fp(i,t){return i>-123&&i<-70&&t>-131&&t<-29||i>=-70&&i<-33&&t>-112&&t<-29}function dp(i){let t=i.attributes.position,e=i.index.array,n=0;for(let s=0;s<e.length;s+=3){let r=e[s],o=e[s+1],a=e[s+2],c=(t.getX(r)+t.getX(o)+t.getX(a))/3;if(c>-12&&c<140&&Math.max(t.getY(r),t.getY(o),t.getY(a))<79){let l=(t.getZ(r)+t.getZ(o)+t.getZ(a))/3;if(fp(...Fo(c,l)))continue}e[n++]=r,e[n++]=o,e[n++]=a}n!==e.length&&i.setIndex(new te(e.slice(0,n),1))}function pp(i){if(i.mode!=="walk")return"";let[t,e]=Fo(i.x,i.z),n=i.y;return e>-133&&e<-95&&t>-121&&t<-71&&n<.1?"\u30CF\u30C1\u516C\u5E83\u5834\u3000\u5B8C\u6210\u4E88\u60F3":t>-126&&t<-70&&e>-30&&e<32&&Math.abs(n-76)<.2?"\u897F\u68DF\u3000\u5C4B\u4E0A\u5EAD\u5712":t>-71&&t<-30&&e>-30&&e<32&&Math.abs(n-52)<.2?"\u4E2D\u592E\u68DF\u300010F\u5E83\u5834":e<-30&&e>-113&&t>-72&&t<59&&Math.abs(n-22)<.2?"4F\u3000\u30B9\u30AB\u30A4\u30A6\u30A7\u30A4":e<-30&&e>-77&&t>-130&&t<-70&&Math.abs(n-14)<.2?"\u897F\u53E3\u30003F\u4E0A\u7A7A\u30C7\u30C3\u30AD":Math.abs(Math.hypot(t+66,e+99)-46)<6&&t<-66&&e>-99&&n<22?"\u30A2\u30FC\u30D0\u30F3\u30FB\u30B3\u30A2":""}function mp(i,t){if(i.mode!=="walk"||i.y!==0)return;let[e,n]=Fo(i.x,i.z);e>-118&&e<-106&&n>=-99&&n<-98&&(i.y=t.floor(i.x,i.z,.42))}function B_(i,t,e){return new re({uniforms:{size:{value:new vt(i,t)},rows:{value:e}},vertexShader:`varying vec2 st; varying vec3 pos;varying vec3 norm;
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
  }`})}function gp(i,t,e,n,s){let r=new pe;r.position.set(160.1,e,128.3),r.rotation.y=vl,i.add(r),r.updateMatrixWorld();let{box:o,light:a,round:c,finish:l}=Uo(r),u=[],h=8552333,f=11708322,d=16769195,x=2631742,y=(F,V,Z,Q,nt,G)=>u.push(new ce(Q,nt,G).translate(F,V,Z)),m=n.getContext("2d"),g=n.width;for(let F=Math.floor(.5*g);F<g*.72;F++)for(let V=Math.floor(.48*g);V<g*.67;V++){let[Z,Q]=Fo((V/g-.5)*1024,(F/g-.5)*1024);fp(Z,Q)&&(s[F*g+V]=0)}m.save(),m.translate(2048+4*160.1,2048+4*128.3),m.rotate(-vl),m.scale(4,4),m.fillStyle="#433e57",m.fillRect(-123,-131,53,101),m.fillRect(-70,-112,37,82),m.fillStyle="#797682",m.fillRect(-71,-111,38,81),m.fillRect(-128,-56,57,26),m.fillStyle="#89738b",m.fillRect(-123,-30,93,61),m.strokeStyle="#ffd2ab",m.lineWidth=3,m.beginPath(),m.arc(-66,-99,46,De/2,De),m.stroke(),m.restore();let S=new re({vertexShader:`varying vec2 v; void main(){vec4 p=modelMatrix*vec4(position,1.);v=p.xz;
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
   }`});function M(F,V,Z,Q,nt){let G=new zt(new oe(Q,nt),S);G.rotation.x=-De/2,G.position.set(F,V+.019,Z),r.add(G)}M(-97,0,-110,51,49),M(-7,0,-95,49,31);function p(F,V,Z,Q,nt,G=1.4){o(F,V-G/2,Z,Q,G,nt,f),y(F,V-G/2,Z,Q,G,nt),M(F,V,Z,Q,nt)}function _(F,V,Z,Q,nt,G,K){let lt=new zt(new oe(Q,nt),B_(Q,nt,G));lt.position.set(F,V+nt/2,Z),lt.rotation.y=K,r.add(lt)}function T(F,V,Z,Q,nt){let G=(F+V)/2,K=V-F,lt=Z/Q;y(G,Z/2,0,K,Z,60);for(let dt of[-1,1])_(G,0,30*dt,K,Z,Q,dt<0?De:0),_(G+dt*K/2,0,0,60,Z,Q,dt*De/2);for(let dt=0;dt<=Q;dt++){let ot=dt*lt;o(G,ot-.32,0,K+.52,.62,60.52,nt?10065568:h);for(let St of[-1,1])a(G,ot-.58,St*30.28,K,.04,.06,dt%3?9603994:d),a(G+St*(K/2+.28),ot-.58,0,.05,.04,60,11975370)}for(let dt=0;dt<=5;dt++)o(F+K*dt/5,Z/2,-30.16,.24,Z,.35,h);if(nt)for(let dt=0;dt<=40;dt++)o(F-.23,Z/2,30-dt*1.5,.45,Z,.095,12105408);p(G,Z,0,K,60,.21),en(r,nt?"S H I B U Y A   S C R A M B L E   S Q U A R E":"C E N T R A L",G,nt?17.3:24.7,-30.43,nt?31:14,1.34,"#252435","#fff5de",De)}T(-123,-71,76,13,!0),T(-71,-30,52,9,!1),p(-52,22,-70.5,38,81,2),p(11,22,-72,88,11,1.1),p(-99.5,14,-42,57,24),p(-80,14,-64,18,20),p(-91,14,-55.5,4,3);for(let F of[-69,-36])for(let V of[-106,-81,-58,-35])c(F,10,V,1.6,20,1.6,h),y(F,10,V,1.25,20,1.25);for(let F of[-124,-98,-76])for(let V of[-51,-33])c(F,6.3,V,1.14,12.6,1.14,h),y(F,6.3,V,1,12.6,1);for(let F=0;F<15;F++)o(-52,19.48,-32-F*5.45,38,.96,.34,h),a(-52,18.99,-32-F*5.45,36,.045,.13,d);for(let F of[-1,1])o(11,22.6,-72+F*5.38,88,1.2,.13,h),a(11,23.22,-72+F*5.38,88,.05,.15,d);for(let F of[-24,-1,23,46]){for(let V of[-1,1])c(F,10.48,-72+V*4,.91,20.96,.91,h),y(F,10.48,-72+V*4,.88,20.96,.88),a(F,23.9,-72+V*5.2,.084,1.65,.084,d);o(F,20.56,-72,1.1,.8,10.9,h)}for(let[F,V]of[[-120,-102],[-102,-126],[-83,-101],[-77,-126]])c(F,2.59,V,.16,5.18,.16,x),c(F,5.23,V,1.01,.14,1.01,h),a(F,5.09,V,.68,.15,.68,d);for(let F=0;F<10;F++){let V=-120.4+F*5.2;o(V,15.86,-30.47,5.09,3.66,.15,x);for(let Z of[-1,1]){o(V+1.26*Z,15.76,-30.56,2.43,3.41,.08,4407636);for(let Q=0;Q<3;Q++)a(V+1.26*Z,14.68+Q*.93,-30.62,2.36,.034,.08,d);for(let Q=-2;Q<=2;Q++)o(V+1.26*Z+Q*.41,14.98,-30.66,.32,.57,.11,[9925992,14797747,5790326][(Q+2+F)%3])}}o(-97,18.44,-32.26,52,.23,4.4,h),a(-97,18.3,-34.44,51.8,.06,.06,d),_(-52,3.9,-105,30,14.4,3,De);for(let F of[-1,1])_(-52+F*15,3.9,-68,74,14.4,3,F*De/2);y(-52,11.1,-68,30,14.4,74);for(let F=0;F<17;F++)o(-67+F*1.875,11,-105.18,.105,14.33,.18,h),F%2===0&&(o(-67+F*1.875,1.95,-105,.32,3.9,.44,h),a(-67+F*1.875,3.76,-105.4,3.47,.072,.12,d));for(let F of[4,8.7,13.5,18.2]){o(-52,F,-105.2,30.4,.34,.36,h);for(let V of[-1,1])o(-52+V*15.13,F,-68,.32,.34,74,h)}for(let[F,V,Z,Q,nt]of[[-52,22,-30.6,-1,"10F   SKY PLAZA"],[-100,14,-30.6,-1,"13F   WEST"],[-52,52,24,1,"4F   SKYWAY"],[-100,76,24,1,"3F   WEST DECK"]]){let G=Q<0?Z-.48:Z-1.53;o(F,V+2,Z,7,4,Q<0?.9:3,x),y(F,V+2,Z,7,4,Q<0?.9:3);for(let K of[-1,1])o(F+K*.86,V+1.56,G,1.66,3.12,.08,h),a(F+K*1.84,V+1.57,G-.06,.048,3.14,.05,d);en(r,nt,F,V+3.56,G-.1,5,.64,"#171a2b","#fff4cf",De),Q===1&&en(r,nt,F,V+2.4,Z+1.54,5,.64,"#171a2b","#fff4cf")}let w=[],A=[],v=F=>F<.48?22-8*le.clamp((F-.14)/.34,0,1):14*Math.min(1,(De/2-F)/(De/2-.66)),b=(F,V)=>[-66-V*Math.sin(F),v(F),-99+V*Math.cos(F)],C=(F,V,Z)=>{let[Q,nt,G]=b(F,V);return new N(Q,nt+Z,G)};function E(F,V,Z,Q=!1){let nt=F.clone().lerp(V,.5),G=V.clone().sub(F),K=new ce(Z,Z,G.length());K.applyQuaternion(new Cn().setFromUnitVectors(new N(0,0,1),G.normalize())),K.translate(...nt.toArray()),(Q?R:L).push(K)}let L=[],R=[];for(let F=0;F<=48;F++){let V=F*De/96,Z=F*2;for(let nt of[41,51])w.push(...b(V,nt));if(F===48)break;let Q=V+De/96;if(F%8===4&&F<39){let[nt,G,K]=b(V,46);F>20&&c(nt,G/2-.2,K,1.26,G-.4,1.26,h)}A.push(Z,Z+1,Z+2,Z+2,Z+1,Z+3);for(let nt of[41,51])F<=3||F>=15&&F<=19||(E(C(V,nt,.65),C(Q,nt,.65),1.24),E(C(V,nt,1.29),C(Q,nt,1.29),.079,!0));if(E(C(V,41,.034),C(V,51,.034),.039,F%4===0),F%2===0)for(let nt=0;nt<12;nt++){let G=K=>C(V,46+5.7*Math.cos(K),1+5.65*Math.sin(K));E(G(nt*De/12),G((nt+1)*De/12),.135)}for(let nt=1;nt<8;nt++){let G=nt*De/8;E(C(V,46+5.7*Math.cos(G),1+5.65*Math.sin(G)),C(Q,46+5.7*Math.cos(G),1+5.65*Math.sin(G)),.076,nt===4)}}let U=new he;U.setAttribute("position",new $t(w,3)),U.setIndex(A),U.computeVertexNormals(),r.add(new zt(U,new Ve({color:11182241,side:ye}))),u.push(U.clone());for(let F=0;F<48;F++){let V=-110+F*1.66;for(let Z of[-70.94,-33.06])o(Z,21,V,.27,1.97,.135,12958122),a(Z,20.23,V,.31,.057,1.63,d)}for(let F=0;F<24;F++){let V=-109+F*3.15;for(let Z of[-70.82,-33.18])Z<-50&&Math.abs(V+53)<6||Z>-50&&Math.abs(V+72)<6||(o(Z,22.6,V,.055,1.2,.055,h),o(Z,23.2,V,.058,.058,3.16,h))}function I(F,V,Z,Q,nt,G,K){let lt=[],dt=[];for(let St=0;St<=64;St++){let Zt=St*De/32,k=K?Math.sin(Zt*3+.4):.12*Math.cos(2*Zt),qt=F+Q*Math.cos(Zt)*(1+k*.15),Ut=Z+nt*Math.sin(Zt)*(1+k*.15),It=V+G-1.4+1.35*k;lt.push(qt,It,Ut,qt,It-.48,Ut,F,V+G-1.18,Z);let pt=St*3;if(St<64&&dt.push(pt,pt+2,pt+3,pt,pt+3,pt+1,pt+1,pt+3,pt+4,pt+1,pt+4,pt+2),St%4===0&&St!==48){let ie=F+.84*(qt-F),Mt=Z+.84*(Ut-Z);c(ie,(It+V)/2-.16,Mt,.17,It-V-.32,.17,h),a(ie,V+.15,Mt,.21,.23,.21,d)}}let ot=new he;ot.setAttribute("position",new $t(lt,3)),ot.setIndex(dt),ot.computeVertexNormals(),r.add(new zt(ot,new Ve({color:14802392,side:ye}))),u.push(ot.clone()),c(F,V+.044,Z,Q*1.3,.04,nt*1.25,11900022);for(let St=0;St<60;St++){let Zt=De*(St/59-.5)*1.23,k=F+Q*.62*Math.sin(Zt),qt=Z+nt*.62*Math.cos(Zt);o(k,V+2.18,qt,.58,4.32,.14,x,Zt),St%2===0&&y(k,V+2.18,qt,.86,4.32,.86);for(let Ut=0;Ut<8;Ut++){let It=new Lt().setHSL(.56+.095*Math.sin(St*.12+Ut*.35),.56,.35+.18*Math.cos(Ut*.68-St*.22));a(k-.1*Math.sin(Zt),V+.45+Ut*.49,qt-.1*Math.cos(Zt),.35,.455,.05,It,Zt)}St%2===0&&o(k+.17*Math.sin(Zt),V+2.18,qt+.17*Math.cos(Zt),.12,4.36,.15,11437155,Zt)}}I(-52,22,-95,12,12,7,!0),I(-51,52,16,14,9,9,!1);let O=[],z=new re({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.06,.04,.12,.49*(1.-smoothstep(.12,.5,length(v))));}"});function W(F,V,Z,Q){let nt=new zt(new oe(11,9),z);nt.rotation.x=-De/2,nt.position.set(F+.54,V+.032,Z+.51),r.add(nt),c(F,V+.21,Z,Q*2,.42,Q*2,12161137),u.push(new Ye(Q,Q,.34,20).translate(F,V+.17,Z)),c(F,V+.44,Z,Q*1.86,.05,Q*1.86,4277816),c(F,V+2,Z,.25,4,.25,5915969),y(F,V+1.5,Z,.44,3,.44);for(let G=0;G<154;G++){let K=G*2.4,lt=2.55*Math.sqrt(G/154),dt=5.42-lt*.74+.64*Math.sin(G*45+F),ot=new Lt().setHSL(.19+.075*Math.cos(G*3),.31,.14+.14*Math.sin(G*67)**2+.045*(dt-4));O.push([new Ft().makeRotationY(K).scale(new N(.52,.33+.19*Math.sin(G),.59)).setPosition(F+lt*Math.cos(K),V+dt,Z+lt*Math.sin(K)),ot])}for(let G=0;G<6;G++){let K=G*De/3;o(F+.7*Math.cos(K),V+2.87,Z+.7*Math.sin(K),.11,2.49,.11,5456960,-K,-.64)}for(let G of[-1,1])a(F+G*Q*.92,V+.48,Z,.19,.08,.19,d)}for(let F of[-115,-79])for(let V of[-23,-10,3,16,25])W(F,76,V,2.8);for(let F=0;F<18;F++)o(-97,76.027,-16+F*2,23,.026,2,F%2?4348227:4546375);for(let F of[-65,-37])for(let V of[-22,-8,5])W(F,52,V,2.55);for(let F of[-78,-66,-39])for(let V of[-64,-40])W(V,22,F,2.38);for(let F of[-121,-106,-79])W(F,14,-49,2.62);for(let F of[-118,-96,-80])for(let V of[-124,-108])W(F,0,V,2.75);for(let F of[-90,-104])for(let V of[-23,9])W(V,0,F,2.4);let J=new wi(new ys(1,0),new Ve({flatShading:!0}),O.length);O.forEach(([F,V],Z)=>{J.setMatrixAt(Z,F),J.setColorAt(Z,V)}),r.add(J);for(let[F,V,Z]of[[-114,14,-36],[-105,14,-36],[-85,14,-39],[-60,22,-70],[-44,22,-70],[-59,52,-17],[-43,52,-17],[-103,0,-116],[-86,0,-116]]){for(let Q=0;Q<7;Q++)o(F,V+.48,Z+Q*.12,4.8,.095,.105,12026708);for(let Q of[-1,1])o(F+Q*1.76,V+.23,Z+.36,.19,.46,.68,x);a(F,V+.34,Z,4.69,.029,.045,d),y(F,V+.25,Z+.36,4.8,.5,.82)}for(let[F,V,Z,Q]of[[-97,76,-30,52],[-50.5,52,-30,41],[-52,22,-111,38],[-110,14,-54,36]]){o(F,V+.13,Z,Q,.26,.19,h),a(F,V+1.24,Z,Q,.045,.058,d);for(let nt=0;nt<=Q;nt+=2)o(F-Q/2+nt,V+.62,Z,.047,1.24,.05,h)}en(r,"\u6E0B\u8C37\u99C5     SHIBUYA STATION",-52,20.76,-111.08,23,1.82,"#21283d","#fff8ee",De),en(r,"4F    SKYWAY    \u2192",-64,23.5,-57,5,.83,"#202539","#ffefd1",De);for(let[F,V]of[[L,new Ve({color:11909059})],[R,new Jt({color:16768691})]])r.add(new zt(tn(F),V));l(),t.push(tn(u.map(F=>(F.deleteAttribute("uv"),F.deleteAttribute("normal"),F))).applyMatrix4(r.matrixWorld))}var Bo=[-43,-354],Ml=[-8.5,-2.05,2.05,8.5],Oo=[-5.275,5.275],zo=["\u5C71\u624B\u7DDA","\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3"],O_=[9555505,15829798],bl=51.95,xp=i=>(i%(2*$i)+2*$i)%(2*$i),Ps=9,Mh=24,$i=Ps+Mh,Fe=1.35,jn=i=>69-.052*i-2.35*Math.exp(-(((i+113)/24)**2)),vh=i=>Math.atan((jn(i+1)-jn(i-1))/2),Dr=(...i)=>new N(...i),ci=10065052,Ds=2237236,z_=16762981;function ko(i,t=!1){let e=[];function n(s,r,o,a,c,l,u,h=0){e.push([new Ft().makeRotationY(h).scale(Dr(a,c,l)).setPosition(s,r,o),new Lt(u)])}return n.finish=()=>{let s=t?new Jt:new Ve({roughness:.62,metalness:.22}),r=new wi(new ce,s,e.length);return e.forEach(([o,a],c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),i.add(r),r},n}function Sl(i,t,e,n,s,r,o,a,c="#fff6dc",l="#171c2b"){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=l,h.fillRect(0,0,768,u.height),h.fillStyle=c,h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.69+"px sans-serif",h.fillText(t,384,u.height*.51,730);let f=new qe(u);f.colorSpace=de,f.anisotropy=4;let d=new zt(new oe(r,o),new Jt({map:f}));d.position.set(e,n,s),d.rotation.y=a,i.add(d)}function k_(i,t,e){let n=new pe,s=ko(n),r=ko(n,!0),o=O_[i],a=[new pe,new pe];n.add(...a),n.userData.doors=a;let c=a.map(u=>ko(u)),l=Fe;s(0,.98,0,2.79,.68,17.7,4342355),s(0,l-.04,0,2.86,.08,17.78,9074035),s(0,3.91,0,2.91,.2,17.84,12170431),s(0,3.79,0,2.78,.055,17.68,16773083);for(let u of[-5.3,5.3]){s(0,4.12,u,1.63,.29,3.15,ci),s(0,4.28,u,1.44,.04,2.86,Ds);for(let h=-6;h<=6;h++)s(0,4.32,u+h*.21,1.32,.035,.065,ci);s(0,.65,u,2.08,.52,3.2,Ds);for(let h of[-1,1])for(let f of[-1,1])s(f*.67,.53,u+h,.19,.63,.74,1381662)}for(let u of[-1,1]){let h=u*1.39;r(u*.65,3.745,0,.16,.05,17.4,16772538),s(u*.84,3.27,0,.04,.042,17.5,ci),s(h,3.61,0,.1,.46,17.77,12501965),r(u*1.448,3.68,0,.025,.115,17.76,o);for(let f of[-8.1,-4.4,0,4.4,8.1]){let d=Math.abs(f)>7?1.56:2.96;s(h,1.54,f,.1,1.17,d,13093840);for(let[x,y,m]of[[1.89,.28,o],[1.69,.115,i?2328417:o]])r(u*1.448,x,f,.025,y,d,m)}for(let f of[-6.6,-2.2,2.2,6.6]){for(let d of[-1,1]){let x=u===e?c[(d+1)/2]:s,y=f+d*.36;x(u*1.48,2.38,y,.052,2.06,.707,11251383),x(u*1.51,2.77,y,.022,.94,.54,Ds),x(u*1.528,2.77,y,.012,.84,.45,5591652),x(u*1.51,1.89,y,.026,.26,.67,o),x(u*1.51,1.69,y,.026,.11,.67,i?2328417:o)}for(let d of[-1,1])s(h,2.72,f+d*.765,.13,1.24,.115,ci)}for(let f of[-4.4,0,4.4]){s(h,2.69,f,.08,1.24,.06,3354939),s(u*1.094,1.72,f,.54,.22,2.72,i?5465714:7510914),s(u*1.29,1.96,f,.12,.46,2.72,i?5994380:7577984);for(let d of[-1,1])s(u*.82,2.32,f+d*1.33,.044,1.86,.044,ci);for(let d=-2;d<=2;d++)s(u*.84,3.135,f+d*.5,.022,.26,.024,5392200),r(u*.84,2.993,f+d*.5,.048,.065,.16,z_)}for(let f of[-1,1])s(h,2.7,f*8.52,.12,1.28,.77,ci);Sl(n,zo[i],u*1.463,3.46,0,2.24,.34,u*Math.PI/2),u!==t&&(s(0,2.55,u*8.81,2.79,2.5,.12,9144722),s(0,2.43,u*8.89,1.08,2.1,.08,Ds))}if(t){let u=t*8.91;s(0,2.51,u,2.81,2.78,.17,13553364),s(0,2.81,u+t*.103,2.66,1.84,.05,1448230);for(let h of[-1,1])s(h*.63,2.75,u+t*.137,1.18,1.08,.024,3685456),r(h*1.03,3.54,u+t*.145,.33,.11,.03,16775371),r(h*1.11,1.39,u+t*.114,.21,.1,.04,16602694);r(0,1.82,u+t*.132,2.77,.29,.038,o),i&&r(0,1.61,u+t*.132,2.77,.12,.037,1672023),Sl(n,zo[i],0,3.5,u+t*.16,1.57,.31,t>0?0:Math.PI,"#ffdf94")}return s.finish(),r.finish(),c.forEach(u=>u.finish()),n}function yp(i,t,e){let n=new pe;n.position.y=bl,i.add(n);let s=ko(n),r=ko(n,!0),o=(R,U,I,O,z,W,J)=>s(jn(I)+R,U,I,O,z,W,J,vh(I)),a=[],c=e.getContext("2d");for(let R=-470;R<4;R+=2){o(0,.015,R,21.3,.075,2.04,4801619);for(let U of Ml){o(U,.073,R,3.18,.07,2.05,6051421);for(let I of[-.68,.68])o(U+I,.193,R,.095,.129,2.025,10000291);for(let I=0;I<3;I++)o(U,.125,R+(I-1)*.667,2.24,.07,.2,3682876);o(U,5.92,R,.033,.031,2.04,Ds),c.fillStyle=U<0?"#a9d756":"#ff9e4b",c.fillRect(2048+4*(jn(R)+U)-2,2048+4*R-4,4,9)}if((R+470)%30===0){for(let U of[-1,1])o(U*10.46,3.45,R,.19,6.9,.19,ci);for(let U of[6.21,6.89])o(0,U,R,21.16,.106,.11,ci);for(let U=-10;U<=10;U++)o(U,6.55,R,.054,.64,.08,ci);for(let U of Ml)o(U,6.09,R,.086,.34,.086,Ds)}}for(let R of Ml){for(let U of[-1,1])o(R+.68*U,.67,1.5,.14,1.02,.27,Ds);o(R,1.13,1.5,1.91,.28,.24,16248541);for(let U of[-1,0,1])o(R+.64*U,1.13,1.5,.32,.29,.25,12924725)}for(let[R,U]of Bo.entries())for(let[I,O]of Oo.entries()){let z=jn(U)+O,W=vh(U),J=3.46,F=62,V=new ce(J,Fe,F).rotateY(W).translate(z,bl+Fe/2,U);a.push(V),o(O,Fe/2,U,J,Fe,F,6643820),o(O,Fe-.016,U,J,.035,F,11378593);for(let Z of[-1,1])o(O+Z*1.35,Fe+.009,U,.21,.012,F,16627254),o(O+Z*1.687,Fe+.012,U,.065,.014,F,16773089);for(let Z=-30;Z<=30;Z+=2)o(O,Fe+.008,U+Z,J,.009,.02,6642791);for(let Z of[-21,21]){let Q=U+Z;o(O,5.49,Q,3.88,.25,16,4802652);for(let nt of[-1,1])o(O,3.37,Q+5*nt,.19,4.08,.19,ci),r(jn(Q)+O+nt*1.46,5.32,Q,.1,.06,15.72,16768667,W),Sl(n,R?"\u5317\u53E3\u3000NORTH":"\u6E0B \u8C37\u3000Shibuya",jn(Q)+O,4.49,Q+nt*.07,3.12,.68,W+(nt>0?0:Math.PI))}for(let Z of[-1,1]){let Q=U+30.6*Z;Sl(n,zo[I],jn(Q)+O,.82,Q+Z*.46,3.16,.68,W+(Z>0?0:Math.PI),"#fff",I?"#ae4f19":"#447429")}}t.push(tn(a)),s.finish(),r.finish();let l=Ml.map((R,U)=>{let I=U>>1,O=[-1,0,1].map(z=>k_(I,z,U%2?-1:1));return n.add(...O),{u:R,line:I,cars:O,offset:U%2*$i+I*4}}),u=0,h=null,f=null,d=!1,x=!1;function y(R){u+=R;for(let U of l){h?.train===U&&h.stage!=="ride"&&U.left<1.1&&(U.offset-=R);let I=xp(u+U.offset),O=I<$i?0:1,z=I%$i,W=le.clamp((z-Ps)/Mh,0,1);U.z=le.lerp(Bo[O],Bo[1-O],W*W*(3-2*W)),U.station=z<Ps?O:-1,U.from=O,U.left=Ps-z,U.cars.forEach((J,F)=>{let V=U.z+(F-1)*18.4,Z=.69*le.smoothstep(Math.min(z,U.left),0,.7);J.userData.doors.forEach((Q,nt)=>Q.position.z=nt?Z:-Z),J.position.set(jn(V)+U.u,0,V),J.rotation.y=vh(V)})}}y(0);let m=document.getElementById("ride");m.onclick=()=>{x=!0};let g=R=>{if(R.mode!=="walk")return null;let U=Bo.findIndex(z=>Math.abs(R.z-z)<47),I=R.x-jn(R.z),O=I<0?0:1;return U<0||Math.abs(I)>14||R.y>Fe+.2?null:{station:U,line:O,platform:Math.abs(I-Oo[O])<1.8&&R.y>1}},S=({station:R,line:U})=>l.filter(I=>I.line===U).map(I=>{let O=xp(u+I.offset-R*$i);return{train:I,wait:O<Ps-1.15?0:2*$i-O}}).sort((I,O)=>I.wait-O.wait)[0];function M(R,{station:U,line:I}){R.z=Bo[U],R.x=jn(R.z)+Oo[I],R.y=Fe,R.yaw=U?Math.PI:.05,R.heading=Math.PI/2-R.yaw,R.pitch=.08,R.vx=R.vz=R.vy=R.pace=R.orbit=0,R.brake=!1}function p(){h=f=null,x=d=!1}let _=[-6.6,-2.2,2.2,6.6],T=R=>_.reduce((U,I)=>Math.abs(R-U)<Math.abs(R-I)?U:I),w=0,A=0;function v(R,U,I){let O=I.cars.reduce((F,V)=>Math.abs(F.position.z-R.z)<Math.abs(V.position.z-R.z)?F:V),z=Math.sign(Oo[U.line]-I.u),W=O.worldToLocal(Dr(R.x,bl+Fe,R.z)),J=T(W.z);h={...U,train:I,car:O,side:z,door:J,x:W.x,z:W.z,stage:"enter",route:[[W.x,J],[0,J]]},f=null,R.vx=R.vz=R.vy=R.pace=0}function b(R,U,I,O,z,W){w=A=0,y(U);let J=I||x;if(x=!1,h){let ot=h;ot.stage==="ride"&&(ot.train.station===1-ot.station||O&&ot.train.station===ot.station&&ot.train.left>.85?(ot.stage="exit",d=!1,ot.door=T(ot.z),ot.route=[[0,ot.z],[0,ot.door],[ot.side*3.22,ot.door]]):J&&(d=!d))}else if(f){if(O||J)return p(),!0}else if(J){let ot=g(R);if(!ot)return!1;if(!ot.platform)return M(R,ot),!0;f=ot,R.pace=0}if(f){let{train:ot,wait:St}=S(f);if(St)return!0;v(R,f,ot)}if(!h)return!1;let F=h,{car:V,train:Z,station:Q}=F,nt=Q?-1:1,G=F.x,K=F.z;if(F.route.length){let[ot,St]=F.route[0],Zt=Math.hypot(ot-G,St-K);if(!(F.route.length===1)||Z.left<=Ps-.7){let qt=Zt?Math.min(1,U*2.65/Zt):1;F.x+=(ot-G)*qt,F.z+=(St-K)*qt,qt===1&&F.route.shift()}}else{let ot=U*2.1*nt/Math.max(1,Math.hypot(z,W));F.x=le.clamp(G+ot*z,-.43,.43),F.z=le.clamp(K-ot*W,-6.65,6.65)}let lt=V.localToWorld(Dr(F.x,Fe,F.z));R.x=lt.x,R.z=lt.z,R.y=Fe,R.yaw=(Q?Math.PI:0)-V.rotation.y;let dt=Dr(F.x-G,0,F.z-K).applyQuaternion(V.quaternion);return w=dt.x,A=dt.z,!F.route.length&&F.stage==="exit"?(R.yaw=Z.station?Math.PI:.05,R.pitch=.08,R.orbit=0,R.brake=!1,p()):F.route.length||(F.stage="ride"),!0}function C(R,U){if(!h)return!1;let{car:I,station:O,stage:z,side:W,door:J,x:F,z:V,route:Z}=h,Q=O?-1:1,nt=(G,K,lt)=>I.localToWorld(Dr(G,K,lt));return d?(R.position.copy(nt(4.4,10.6,Q*22)),R.lookAt(nt(0,2.6,-Q*6))):z!=="ride"&&Z.length===1?(R.position.copy(nt(-W*.88,Fe+1.14,J+Q*1.25)),R.lookAt(nt(W*Math.max(.12,Math.abs(F)*.66),Fe+.68,J))):z==="enter"?(R.position.copy(nt(W*3.3,Fe+1.52,V+Q*2.6)),R.lookAt(nt(W*2.25,Fe+.68,V))):(R.position.copy(nt(-.57,Fe+1.12,le.clamp(V+Q*2.48,-8.51,8.51))),R.lookAt(nt(F*.65,Fe+.66,V))),U.position.copy(R.position),!0}function E(R,U){let I=h||f||g(R);if(m.hidden=!I||!!h&&h.stage!=="ride",h&&h.stage!=="ride"){document.getElementById("hint").textContent=zo[I.line]+(h.stage==="enter"?"\u3000\u4E57\u8ECA\u4E2D":"\u3000\u964D\u8ECA\u4E2D");return}if(!I)return;let O=!U&&matchMedia("(pointer:coarse)").matches,z=U?"L1":O?"":"F",W=zo[I.line],J=I.station?"\u6E0B\u8C37":"\u5317\u53E3",F=Math.ceil(h?h.train.left+Mh:S(I).wait);m.textContent=(z?z+"\u3000":"")+(h?d?"\u8ECA\u5185\u3092\u898B\u308B":"\u8ECA\u5916\u3092\u898B\u308B":f?"\u4E57\u8ECA\u5F85\u3061\u3092\u3084\u3081\u308B":I.platform?"\u4E57\u8ECA\u3059\u308B":"\u30DB\u30FC\u30E0\u3078"),document.getElementById("hint").textContent=W+"\u3000"+(h?J+"\u307E\u3067 "+F+"\u79D2\u3000"+(U?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF":O?"\u5DE6\u30D1\u30C3\u30C9":"WASD")+"\u3067\u8ECA\u5185\u79FB\u52D5":I.platform?F?"\u5230\u7740\u307E\u3067 "+F+"\u79D2"+(f?"\u30FB\u4E57\u8ECA\u5F85\u3061":""):J+"\u884C\u304D \u505C\u8ECA\u4E2D":I.station?"\u5317\u53E3\u30DB\u30FC\u30E0":"\u6E0B\u8C37\u99C5\u30DB\u30FC\u30E0")}function L(R,U,I){let O=g(R);if(O?.platform){let{train:z,wait:W}=S(O);if(!W&&z.left<Ps-.65)for(let J of z.cars){let F=J.worldToLocal(Dr(R.x,bl+Fe,R.z)),V=(U-R.x-Math.tan(J.rotation.y)*(I-R.z))*Math.sign(Oo[O.line]-z.u);if(Math.abs(F.x)<1.99&&Math.abs(F.z-T(F.z))<.51&&V>Math.max(.001,.12*Math.abs(I-R.z))){v(R,O,z);return}}}if(!(R.y>4.32||R.mode==="climb"||R.mode==="mantle"))for(let z of l){if(Math.abs(R.z-z.z)>28)continue;let W=z.cars[Math.max(0,Math.min(2,1+Math.round((R.z-z.z)/18.4)))],J=W.position.x+Math.tan(W.rotation.y)*(R.z-W.position.z);Math.abs(R.x-J)<1.81&&(R.x=J+(R.x<J?-1.81:1.81))}}return{update:b,camera:C,hud:E,reset:p,separate:L,get dx(){return w},get dz(){return A},get passenger(){return h},get riding(){return!!h},get waiting(){return!!f},get trains(){return l}}}var _p=Math.cos(.394),vp=Math.sin(.394),Vo=(i,t,e,n,s,r)=>[i,160.1+_p*t+vp*e,128.3-vp*t+_p*e,s-.394,r,n],V_=[Vo("\u30CF\u30C1\u516C\u5E83\u5834\u30FB\u5B8C\u6210\u4E88\u60F3",-111,-126,0,2.67,"2034"),Vo("\u897F\u53E3\u4E0A\u7A7A\u30C7\u30C3\u30AD",-115,-43,14,1.27,"\u897F\u68DF 3F"),Vo("\u4E2D\u592E\u68DF\u30FB\u30B9\u30AB\u30A4\u30A6\u30A7\u30A4",-50,-48,22,-.12,"4F"),Vo("\u4E2D\u592E\u68DF\u30FB\u5C4B\u4E0A\u5E83\u5834",-50,7,52,-.09,"10F"),Vo("\u897F\u68DF\u30FB\u5C4B\u4E0A\u5EAD\u5712",-99,8,76,.83,"13F")],Go=[["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9",6.3,14.2,-.23,"\u521D\u671F\u4F4D\u7F6E"],["\u30BB\u30F3\u30BF\u30FC\u8857\u5165\u53E3",-23,-27.5,-.785],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u4E2D\u592E",-91,-69,-1.32],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u5965",-220,-126,-1.1],["SHIBUYA109 \u524D",-45,-5,-1.55],["\u6E0B\u8C37\u30D5\u30AF\u30E9\u30B9\u524D",42,165,-2.14],["\u30B5\u30AF\u30E9\u30B9\u30C6\u30FC\u30B8\u524D",51,188,2.68],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2",156,122,2.56,"\u5C4B\u4E0A"],["\u6E0B\u8C37\u99C5\u30FB\u5C71\u624B\u7DDA",65.96,-43,.052,"\u30DB\u30FC\u30E0"],["\u6E0B\u8C37\u99C5\u30FB\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3",76.51,-43,.052,"\u30DB\u30FC\u30E0"],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2 \u5165\u53E3",139,87,2.748,"1F"],...V_];function Mp(i){let t=document.getElementById("travel"),e=t.querySelector("h2"),n=t.querySelector("section"),s=t.querySelector("p"),r=0,o=!1,a=[];function c(y){let m=a[(y+a.length)%a.length];m.focus({preventScroll:!0}),m.scrollIntoView({block:"nearest"})}function l(y,m,g){let S=document.createElement("button");if(S.textContent=y,S.type="button",S.onclick=m,g){let M=document.createElement("span");M.textContent=g,S.append(M)}n.append(S),a.push(S)}function u(){t.close(),i(null)}function h(y,m,g){o=!1,n.replaceChildren(),a=[],e.textContent="\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3000"+y[m][0],s.textContent="\u30B2\u30FC\u30E0\u7528\u306B\u518D\u69CB\u6210\u3057\u305F\u9928\u5185\u3067\u3059";function S(M,p,_){l(M,()=>{t.close(),g(p)},_)}l("\u3053\u306E\u968E\u306B\u6B8B\u308B",u),S("1F\u304B\u3089\u5916\u3078",-1),S("\u5C4B\u4E0A\u3078",y.length),m+1<y.length&&S("\u2191 "+y[m+1][0],m+1,"\u4E0A\u306E\u968E"),m>0&&S("\u2193 "+y[m-1][0],m-1,"\u4E0B\u306E\u968E"),y.forEach(([M],p)=>S(M,p,m===p?"\u73FE\u5728\u968E":"")),t.classList.add("lift"),t.showModal(),c(0),t.scrollTop=0}function f(y){t.classList.remove("lift"),o=y,n.replaceChildren(),a=[];let m=Go[r][0];e.textContent=y?r===0?"\u521D\u671F\u4F4D\u7F6E\u306B\u623B\u308A\u307E\u3059\u304B\uFF1F":m+(Go[r][4]==="\u5C4B\u4E0A"?"\u306E\u5C4B\u4E0A":"")+"\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F":"\u3069\u3053\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F",s.textContent=y&&r===0?"\u79FB\u52D5\u5148\u3000\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":matchMedia("(pointer:coarse)").matches?y?"\u79FB\u52D5\u5148\u3092\u78BA\u8A8D\u3057\u3066\u30BF\u30C3\u30D7":"\u884C\u304D\u5148\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304F\u3060\u3055\u3044":"\u65B9\u5411\u30AD\u30FC\u3067\u9078\u629E\u3000\xD7 \u6C7A\u5B9A\u3000\u25CB \u623B\u308B\u3000\uFF5C\u3000Enter / Esc",y?(l("\u9078\u3073\u76F4\u3059",()=>f(!1)),l("\u79FB\u52D5\u3059\u308B",()=>{t.close(),i(r)})):(Go.forEach(([g,,,,S],M)=>l(g,()=>{r=M,f(!0)},S)),l("\u79FB\u52D5\u305B\u305A\u306B\u623B\u308B",u)),t.open||t.showModal(),c(y?0:r)}let d=()=>o?f(!1):u();t.oncancel=y=>{y.preventDefault(),d()};function x(y){let m=a.indexOf(document.activeElement);y==="back"?d():y==="cancel"?u():y==="choose"?a[m]?.click():y&&c(m+y)}return{elevator:h,open:()=>{r=0,f(!1)},input:x,get active(){return t.open}}}var bp=Math.pow(2,-24),Tl=Symbol("SKIP_GENERATION");function G_(i){return i.index?i.index.count:i.attributes.position.count}function Mn(i){return G_(i)/3}function H_(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Sp(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=H_(e,n);i.setIndex(new te(s,1));for(let r=0;r<e;r++)s[r]=r}}function bh(i,t){let e=Mn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Sh(i,t){if(!i.groups||!i.groups.length)return bh(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function Tp(i,t){let e=Mn(i),n=Sh(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function wl(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,x=-1/0,y=-1/0,m=-1/0;for(let g=t*6,S=(t+e)*6;g<S;g+=6){let M=i[g+0],p=i[g+1],_=M-p,T=M+p;_<r&&(r=_),T>c&&(c=T),M<h&&(h=M),M>x&&(x=M);let w=i[g+2],A=i[g+3],v=w-A,b=w+A;v<o&&(o=v),b>l&&(l=b),w<f&&(f=w),w>y&&(y=w);let C=i[g+4],E=i[g+5],L=C-E,R=C+E;L<a&&(a=L),R>u&&(u=R),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=x,s[4]=y,s[5]=m}function wp(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Mn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let x=d*3,y=d*6,m=x+0,g=x+1,S=x+2;r&&(m=r[m],g=r[g],S=r[S]),a||(m=m*h+u,g=g*h+u,S=S*h+u);for(let M=0;M<3;M++){let p,_,T;a?(p=s[f[M]](m),_=s[f[M]](g),T=s[f[M]](S)):(p=l[m+M],_=l[g+M],T=l[S+M]);let w=p;_<w&&(w=_),T<w&&(w=T);let A=p;_>A&&(A=_),T>A&&(A=T);let v=(A-w)/2,b=M*2;c[y+b+0]=w+v,c[y+b+1]=v+(Math.abs(w)+v)*bp}}return c}function ve(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Th(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function wh(i,t){t.set(i)}function Ah(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Ho(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Lr(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Di=32,X_=(i,t)=>i.candidate-t.candidate,ji=new Array(Di).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Al=new Float32Array(6);function Cp(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=Th(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=Th(i),o!==-1&&(a=q_(e,n,s,o));else if(r===2){let c=Lr(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/Di;if(s<Di/4){let g=[...ji];g.length=s;let S=0;for(let p=u;p<h;p+=6,S++){let _=g[S];_.candidate=e[p+2*f],_.count=0;let{bounds:T,leftCacheBounds:w,rightCacheBounds:A}=_;for(let v=0;v<3;v++)A[v]=1/0,A[v+3]=-1/0,w[v]=1/0,w[v+3]=-1/0,T[v]=1/0,T[v+3]=-1/0;Ho(p,e,T)}g.sort(X_);let M=s;for(let p=0;p<M;p++){let _=g[p];for(;p+1<M&&g[p+1].candidate===_.candidate;)g.splice(p+1,1),M--}for(let p=u;p<h;p+=6){let _=e[p+2*f];for(let T=0;T<M;T++){let w=g[T];_>=w.candidate?Ho(p,e,w.rightCacheBounds):(Ho(p,e,w.leftCacheBounds),w.count++)}}for(let p=0;p<M;p++){let _=g[p],T=_.count,w=s-_.count,A=_.leftCacheBounds,v=_.rightCacheBounds,b=0;T!==0&&(b=Lr(A)/c);let C=0;w!==0&&(C=Lr(v)/c);let E=1+1.25*(b*T+C*w);E<l&&(o=f,l=E,a=_.candidate)}}else{for(let M=0;M<Di;M++){let p=ji[M];p.count=0,p.candidate=d+m+M*m;let _=p.bounds;for(let T=0;T<3;T++)_[T]=1/0,_[T+3]=-1/0}for(let M=u;M<h;M+=6){let T=~~((e[M+2*f]-d)/m);T>=Di&&(T=Di-1);let w=ji[T];w.count++,Ho(M,e,w.bounds)}let g=ji[Di-1];wh(g.bounds,g.rightCacheBounds);for(let M=Di-2;M>=0;M--){let p=ji[M],_=ji[M+1];Ah(p.bounds,_.rightCacheBounds,p.rightCacheBounds)}let S=0;for(let M=0;M<Di-1;M++){let p=ji[M],_=p.count,T=p.bounds,A=ji[M+1].rightCacheBounds;_!==0&&(S===0?wh(T,Al):Ah(T,Al,Al)),S+=_;let v=0,b=0;S!==0&&(v=Lr(Al)/c);let C=s-S;C!==0&&(b=Lr(A)/c);let E=1+1.25*(v*S+b*C);E<l&&(o=f,l=E,a=p.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function q_(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var Ur=class{constructor(){this.boundingData=new Float32Array(6)}};function Rp(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function Ip(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function Re(i,t){return t[i+15]===65535}function Be(i,t){return t[i+6]}function ke(i,t){return t[i+14]}function Ke(i){return i+8}function Je(i,t){return t[i+6]}function El(i,t){return t[i+7]}var Pp,Wo,Cl,Dp,Y_=Math.pow(2,32);function Rl(i){return"count"in i?1:1+Rl(i.left)+Rl(i.right)}function Lp(i,t,e){return Pp=new Float32Array(e),Wo=new Uint32Array(e),Cl=new Uint16Array(e),Dp=new Uint8Array(e),Eh(i,t)}function Eh(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)Pp[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;Dp.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Re(l,Cl)||(Wo[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Wo[e+6]=o,Cl[n+14]=a,Cl[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=Eh(i+32,o),l/4>Y_)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Wo[e+6]=l/4,l=Eh(l,a),Wo[e+7]=c,l}}function Z_(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function K_(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,x=u?Ip:Rp,y=Mn(f),m=new Float32Array(6),g=!1,S=new Ur;return wl(t,e,n,S.boundingData,m),p(S,e,n,m),S;function M(_){l&&l(_/y)}function p(_,T,w,A=null,v=0){if(!g&&v>=r&&(g=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||v>=r)return M(T+w),_.offset=T,_.count=w,_;let b=Cp(_.boundingData,A,t,T,w,c);if(b.axis===-1)return M(T+w),_.offset=T,_.count=w,_;let C=x(h,d,t,T,w,b);if(C===T||C===T+w)M(T+w),_.offset=T,_.count=w;else{_.splitAxis=b.axis;let E=new Ur,L=T,R=C-T;_.left=E,wl(t,L,R,E.boundingData,m),p(E,L,R,m,v+1);let U=new Ur,I=C,O=w-R;_.right=U,wl(t,I,O,U.boundingData,m),p(U,I,O,m,v+1)}return _}}function Up(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=Z_(e,t.useSharedArrayBuffer),Tp(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||Sp(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=bh(e,t.range),r=wp(e,null,s[0].offset,s[0].count),o=t.indirect?s:Sh(e,t.range);i._roots=o.map(a=>{let c=K_(i,r,a.offset,a.count,t),l=Rl(c),u=new n(32*l);return Lp(0,c,u),u})}var bn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};bn.prototype.setFromBox=(function(){let i=new N;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var dS=(function(){let i=new bn;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})();var J_=(function(){let i=new N,t=new N,e=new N;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(c),d=u.dot(u),x=e.dot(c),m=c.dot(c)*d-f*f,g,S;m!==0?g=(h*f-x*d)/m:g=0,S=(h+g*f)/d,o.x=g,o.y=S}})(),qo=(function(){let i=new vt,t=new N,e=new N;return function(s,r,o,a){J_(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),Np=(function(){let i=new N,t=new N,e=new an,n=new dn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let y=o.getPlane(e);if(Math.abs(y.distanceToPoint(c))<=a){let g=y.projectPoint(c,t);if(o.containsPoint(g))return!0}return!1}})();var $_=["x","y","z"],Li=1e-15,Fp=Li*Li;function Vn(i){return Math.abs(i)<Li}var nn=class extends cn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new bn),this.points=[this.a,this.b,this.c],this.plane=new an,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new dn,this.needsUpdate=!0}intersectsSphere(t){return Np(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],x=o[3];d.subVectors(n,t),x.setFromPoints(d,s);let y=l.length(),m=h.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<Li?m<Li||g<Li?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<Li?g<Li?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<Li&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};nn.prototype.closestPointToSegment=(function(){let i=new N,t=new N,e=new dn;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),qo(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();nn.prototype.intersectsTriangle=(function(){let i=new nn,t=new bn,e=new bn,n=new N,s=new N,r=new N,o=new N,a=new dn,c=new dn,l=new N,u=new vt,h=new vt;function f(M,p,_,T){let w=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?w.copy(M.plane.normal):w.copy(p.plane.normal);let A=M.satBounds,v=M.satAxes;for(let E=1;E<4;E++){let L=A[E],R=v[E];if(t.setFromPoints(R,p.points),L.isSeparated(t)||(o.copy(w).cross(R),t.setFromPoints(o,M.points),e.setFromPoints(o,p.points),t.isSeparated(e)))return!1}let b=p.satBounds,C=p.satAxes;for(let E=1;E<4;E++){let L=b[E],R=C[E];if(t.setFromPoints(R,M.points),L.isSeparated(t)||(o.crossVectors(w,R),t.setFromPoints(o,M.points),e.setFromPoints(o,p.points),t.isSeparated(e)))return!1}return _&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),_.start.set(0,0,0),_.end.set(0,0,0)),!0}function d(M,p,_,T,w,A,v,b,C,E,L){let R=v/(v-b);E.x=T+(w-T)*R,L.start.subVectors(p,M).multiplyScalar(R).add(M),R=v/(v-C),E.y=T+(A-T)*R,L.end.subVectors(_,M).multiplyScalar(R).add(M)}function x(M,p,_,T,w,A,v,b,C,E,L){if(w>0)d(M.c,M.a,M.b,T,p,_,C,v,b,E,L);else if(A>0)d(M.b,M.a,M.c,_,p,T,b,v,C,E,L);else if(b*C>0||v!=0)d(M.a,M.b,M.c,p,_,T,v,b,C,E,L);else if(b!=0)d(M.b,M.a,M.c,_,p,T,b,v,C,E,L);else if(C!=0)d(M.c,M.a,M.b,T,p,_,C,v,b,E,L);else return!0;return!1}function y(M,p,_,T){let w=p.degenerateSegment,A=M.plane.distanceToPoint(w.start),v=M.plane.distanceToPoint(w.end);return Vn(A)?Vn(v)?f(M,p,_,T):(_&&(_.start.copy(w.start),_.end.copy(w.start)),M.containsPoint(w.start)):Vn(v)?(_&&(_.start.copy(w.end),_.end.copy(w.end)),M.containsPoint(w.end)):M.plane.intersectLine(w,n)!=null?(_&&(_.start.copy(n),_.end.copy(n)),M.containsPoint(n)):!1}function m(M,p,_){let T=p.a;return Vn(M.plane.distanceToPoint(T))&&M.containsPoint(T)?(_&&(_.start.copy(T),_.end.copy(T)),!0):!1}function g(M,p,_){let T=M.degenerateSegment,w=p.a;return T.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<Fp?(_&&(_.start.copy(w),_.end.copy(w)),!0):!1}function S(M,p,_,T){if(M.isDegenerateIntoSegment)if(p.isDegenerateIntoSegment){let w=M.degenerateSegment,A=p.degenerateSegment,v=s,b=r;w.delta(v),A.delta(b);let C=n.subVectors(A.start,w.start),E=v.x*b.y-v.y*b.x;if(Vn(E))return!1;let L=(C.x*b.y-C.y*b.x)/E,R=-(v.x*C.y-v.y*C.x)/E;if(L<0||L>1||R<0||R>1)return!1;let U=w.start.z+v.z*L,I=A.start.z+b.z*R;return Vn(U-I)?(_&&(_.start.copy(w.start).addScaledVector(v,L),_.end.copy(w.start).addScaledVector(v,L)),!0):!1}else return p.isDegenerateIntoPoint?g(M,p,_):y(p,M,_,T);else{if(M.isDegenerateIntoPoint)return p.isDegenerateIntoPoint?p.a.distanceToSquared(M.a)<Fp?(_&&(_.start.copy(M.a),_.end.copy(M.a)),!0):!1:p.isDegenerateIntoSegment?g(p,M,_):m(p,M,_);if(p.isDegenerateIntoPoint)return m(M,p,_);if(p.isDegenerateIntoSegment)return y(M,p,_,T)}}return function(p,_=null,T=!1){this.needsUpdate&&this.update(),p.isExtendedTriangle?p.needsUpdate&&p.update():(i.copy(p),i.update(),p=i);let w=S(this,p,_,T);if(w!==void 0)return w;let A=this.plane,v=p.plane,b=v.distanceToPoint(this.a),C=v.distanceToPoint(this.b),E=v.distanceToPoint(this.c);Vn(b)&&(b=0),Vn(C)&&(C=0),Vn(E)&&(E=0);let L=b*C,R=b*E;if(L>0&&R>0)return!1;let U=A.distanceToPoint(p.a),I=A.distanceToPoint(p.b),O=A.distanceToPoint(p.c);Vn(U)&&(U=0),Vn(I)&&(I=0),Vn(O)&&(O=0);let z=U*I,W=U*O;if(z>0&&W>0)return!1;s.copy(A.normal),r.copy(v.normal);let J=s.cross(r),F=0,V=Math.abs(J.x),Z=Math.abs(J.y);Z>V&&(V=Z,F=1),Math.abs(J.z)>V&&(F=2);let nt=$_[F],G=this.a[nt],K=this.b[nt],lt=this.c[nt],dt=p.a[nt],ot=p.b[nt],St=p.c[nt];if(x(this,G,K,lt,L,R,b,C,E,u,a))return f(this,p,_,T);if(x(p,dt,ot,St,z,W,U,I,O,h,c))return f(this,p,_,T);if(u.y<u.x){let Zt=u.y;u.y=u.x,u.x=Zt,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let Zt=h.y;h.y=h.x,h.x=Zt,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(_&&(h.x>u.x?_.start.copy(c.start):_.start.copy(a.start),h.y<u.y?_.end.copy(c.end):_.end.copy(a.end)),!0)}})();nn.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();nn.prototype.distanceToTriangle=(function(){let i=new N,t=new N,e=["a","b","c"],n=new dn,s=new dn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],x=o[d];this.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(x));let y=this[d];o.closestPointToPoint(y,i),f=y.distanceToSquared(i),f<u&&(u=f,a&&a.copy(y),c&&c.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let x=0;x<3;x++){let y=e[x],m=e[(x+1)%3];s.set(o[y],o[m]),qo(n,s,i,t);let g=i.distanceToSquared(t);g<u&&(u=g,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var Le=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Ft,this.invMatrix=new Ft,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new bn),this.alignedSatBounds=new Array(3).fill().map(()=>new bn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Le.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Le.prototype.intersectsBox=(function(){let i=new bn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();Le.prototype.intersectsTriangle=(function(){let i=new nn,t=new Array(3),e=new bn,n=new bn,s=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],x=c[f];if(e.setFromPoints(x,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],x=u[f];if(e.setFromPoints(x,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let x=0;x<4;x++){let y=u[x];if(s.crossVectors(d,y),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();Le.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Le.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Le.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new dn),e=new Array(12).fill().map(()=>new dn),n=new N,s=new N;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,x=1/0;for(let m=0;m<8;m++){let g=d[m];s.copy(g).clamp(h,f);let S=g.distanceToSquared(s);if(S<x&&(x=S,c&&c.copy(g),l&&l.copy(s),S<u))return Math.sqrt(S)}let y=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let S=0;S<=1;S++){let M=(m+1)%3,p=(m+2)%3,_=g<<M|S<<p,T=1<<m|g<<M|S<<p,w=d[_],A=d[T];t[y].set(w,A);let b=i[m],C=i[M],E=i[p],L=e[y],R=L.start,U=L.end;R[b]=h[b],R[C]=g?h[C]:f[C],R[E]=S?h[E]:f[C],U[b]=f[b],U[C]=g?h[C]:f[C],U[E]=S?h[E]:f[C],y++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let S=0;S<=1;S++){s.x=m?f.x:h.x,s.y=g?f.y:h.y,s.z=S?f.z:h.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<x&&(x=M,c&&c.copy(n),l&&l.copy(s),M<u))return Math.sqrt(M)}for(let m=0;m<12;m++){let g=t[m];for(let S=0;S<12;S++){let M=e[S];qo(g,M,n,s);let p=n.distanceToSquared(s);if(p<x&&(x=p,c&&c.copy(n),l&&l.copy(s),p<u))return Math.sqrt(p)}}return Math.sqrt(x)}})();var Qi=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Ch=class extends Qi{constructor(){super(()=>new nn)}},pn=new Ch;var Rh=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ne=new Rh;var ts,Fr,Nr=[],Pl=new Qi(()=>new Ae);function Bp(i,t,e,n,s,r){ts=Pl.getPrimitive(),Fr=Pl.getPrimitive(),Nr.push(ts,Fr),ne.setBuffer(i._roots[t]);let o=Ih(0,i.geometry,e,n,s,r);ne.clearBuffer(),Pl.releasePrimitive(ts),Pl.releasePrimitive(Fr),Nr.pop(),Nr.pop();let a=Nr.length;return a>0&&(Fr=Nr[a-1],ts=Nr[a-2]),o}function Ih(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=ne,u=i*2;if(Re(u,c)){let f=Be(i,l),d=ke(u,c);return ve(i,a,ts),n(f,d,!1,o,r+i,ts)}else{let b=function(E){let{uint16Array:L,uint32Array:R}=ne,U=E*2;for(;!Re(U,L);)E=Ke(E),U=E*2;return Be(E,R)},C=function(E){let{uint16Array:L,uint32Array:R}=ne,U=E*2;for(;!Re(U,L);)E=Je(E,R),U=E*2;return Be(E,R)+ke(U,L)},f=Ke(i),d=Je(i,l),x=f,y=d,m,g,S,M;if(s&&(S=ts,M=Fr,ve(x,a,S),ve(y,a,M),m=s(S),g=s(M),g<m)){x=d,y=f;let E=m;m=g,g=E,S=M}S||(S=ts,ve(x,a,S));let p=Re(x*2,c),_=e(S,p,m,o+1,r+x),T;if(_===2){let E=b(x),R=C(x)-E;T=n(E,R,!0,o+1,r+x,S)}else T=_&&Ih(x,t,e,n,s,r,o+1);if(T)return!0;M=Fr,ve(y,a,M);let w=Re(y*2,c),A=e(M,w,g,o+1,r+y),v;if(A===2){let E=b(y),R=C(y)-E;v=n(E,R,!0,o+1,r+y,M)}else v=A&&Ih(y,t,e,n,s,r,o+1);return!!v}}var Yo=new N,Dh=new N;function Op(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Yo.copy(t).clamp(u.min,u.max),Yo.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,Yo);let f=t.distanceToSquared(Yo);return f<a&&(Dh.copy(Yo),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Dh):e.point=Dh.clone(),e.distance=l,e.faceIndex=c,e}var Dl=parseInt("180")>=169,Q_=parseInt("180")<=161,Ls=new N,Us=new N,Ns=new N,Ll=new vt,Ul=new vt,Nl=new vt,zp=new N,kp=new N,Vp=new N,Zo=new N;function tv(i,t,e,n,s,r,o,a){let c;if(r===Qe?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==ye,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function ev(i,t,e,n,s,r,o,a,c,l,u){Ls.fromBufferAttribute(t,r),Us.fromBufferAttribute(t,o),Ns.fromBufferAttribute(t,a);let h=tv(i,Ls,Us,Ns,Zo,c,l,u);if(h){if(n){Ll.fromBufferAttribute(n,r),Ul.fromBufferAttribute(n,o),Nl.fromBufferAttribute(n,a),h.uv=new vt;let d=cn.getInterpolation(Zo,Ls,Us,Ns,Ll,Ul,Nl,h.uv);Dl||(h.uv=d)}if(s){Ll.fromBufferAttribute(s,r),Ul.fromBufferAttribute(s,o),Nl.fromBufferAttribute(s,a),h.uv1=new vt;let d=cn.getInterpolation(Zo,Ls,Us,Ns,Ll,Ul,Nl,h.uv1);Dl||(h.uv1=d),Q_&&(h.uv2=h.uv1)}if(e){zp.fromBufferAttribute(e,r),kp.fromBufferAttribute(e,o),Vp.fromBufferAttribute(e,a),h.normal=new N;let d=cn.getInterpolation(Zo,Ls,Us,Ns,zp,kp,Vp,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),Dl||(h.normal=d)}let f={a:r,b:o,c:a,normal:new N,materialIndex:0};if(cn.getNormal(Ls,Us,Ns,f.normal),h.face=f,h.faceIndex=r,Dl){let d=new N;cn.getBarycoord(Zo,Ls,Us,Ns,d),h.barycoord=d}}return h}function Br(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:x,uv1:y}=i.attributes,m=ev(e,f,d,x,y,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Me(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Gp(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)Br(c,t,e,u,r,o,a)}function Hp(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Br(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Wp(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,Me(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Xp(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let y=f*2;if(a[y+15]===65535){let g=o[f+6],S=a[y+14],M=1/0,p=1/0,_=1/0,T=-1/0,w=-1/0,A=-1/0;for(let v=3*g,b=3*(g+S);v<b;v++){let C=n[v],E=s.getX(C),L=s.getY(C),R=s.getZ(C);E<M&&(M=E),E>T&&(T=E),L<p&&(p=L),L>w&&(w=L),R<_&&(_=R),R>A&&(A=R)}return c[f+0]!==M||c[f+1]!==p||c[f+2]!==_||c[f+3]!==T||c[f+4]!==w||c[f+5]!==A?(c[f+0]=M,c[f+1]=p,c[f+2]=_,c[f+3]=T,c[f+4]=w,c[f+5]=A,!0):!1}else{let g=f+8,S=o[f+6],M=g+d,p=S+d,_=x,T=!1,w=!1;t?_||(T=t.has(M),w=t.has(p),_=!T&&!w):(T=!0,w=!0);let A=_||T,v=_||w,b=!1;A&&(b=h(g,d,_));let C=!1;v&&(C=h(S,d,_));let E=b||C;if(E)for(let L=0;L<3;L++){let R=g+L,U=S+L,I=c[R],O=c[R+3],z=c[U],W=c[U+3];c[f+L]=I<z?I:z,c[f+L+3]=O>W?O:W}return E}}}function Gn(i,t,e,n,s){let r,o,a,c,l,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,x=e.origin.x,y=e.origin.y,m=e.origin.z,g=t[i],S=t[i+3],M=t[i+1],p=t[i+3+1],_=t[i+2],T=t[i+3+2];return h>=0?(r=(g-x)*h,o=(S-x)*h):(r=(S-x)*h,o=(g-x)*h),f>=0?(a=(M-y)*f,c=(p-y)*f):(a=(p-y)*f,c=(M-y)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(_-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(_-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function qp(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;Br(c,t,e,f,r,o,a)}}function Yp(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Br(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Zp(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),Me(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Kp(i,t,e,n,s,r,o){ne.setBuffer(i._roots[t]),Lh(0,i,e,n,s,r,o),ne.clearBuffer()}function Lh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ne,u=i*2;if(Re(u,c)){let f=Be(i,l),d=ke(u,c);Gp(t,e,n,f,d,s,r,o)}else{let f=Ke(i);Gn(f,a,n,r,o)&&Lh(f,t,e,n,s,r,o);let d=Je(i,l);Gn(d,a,n,r,o)&&Lh(d,t,e,n,s,r,o)}}var nv=["x","y","z"];function Jp(i,t,e,n,s,r){ne.setBuffer(i._roots[t]);let o=Uh(0,i,e,n,s,r);return ne.clearBuffer(),o}function Uh(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=ne,l=i*2;if(Re(l,a)){let h=Be(i,c),f=ke(l,a);return Hp(t,e,n,h,f,s,r)}else{let h=El(i,c),f=nv[h],x=n.direction[f]>=0,y,m;x?(y=Ke(i),m=Je(i,c)):(y=Je(i,c),m=Ke(i));let S=Gn(y,o,n,s,r)?Uh(y,t,e,n,s,r):null;if(S){let _=S.point[f];if(x?_<=o[m+h]:_>=o[m+h+3])return S}let p=Gn(m,o,n,s,r)?Uh(m,t,e,n,s,r):null;return S&&p?S.distance<=p.distance?S:p:S||p||null}}var Fl=new Ae,Or=new nn,zr=new nn,Ko=new Ft,$p=new Le,Bl=new Le;function jp(i,t,e,n){ne.setBuffer(i._roots[t]);let s=Nh(0,i,e,n);return ne.clearBuffer(),s}function Nh(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ne,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),$p.set(e.boundingBox.min,e.boundingBox.max,n),s=$p),Re(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,y=Be(i,a),m=ke(c,o);if(Ko.copy(n).invert(),e.boundsTree)return ve(i,r,Bl),Bl.matrix.copy(Ko),Bl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>Bl.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let M=y*3,p=(m+y)*3;M<p;M+=3)if(Me(zr,M,h,f),zr.needsUpdate=!0,S.intersectsTriangle(zr))return!0;return!1}});{let g=Mn(e);for(let S=y*3,M=(m+y)*3;S<M;S+=3){Me(Or,S,h,f),Or.a.applyMatrix4(Ko),Or.b.applyMatrix4(Ko),Or.c.applyMatrix4(Ko),Or.needsUpdate=!0;for(let p=0,_=g*3;p<_;p+=3)if(Me(zr,p,d,x),zr.needsUpdate=!0,Or.intersectsTriangle(zr))return!0}}}else{let u=i+8,h=a[i+6];return ve(u,r,Fl),!!(s.intersectsBox(Fl)&&Nh(u,t,e,n,s)||(ve(h,r,Fl),s.intersectsBox(Fl)&&Nh(h,t,e,n,s)))}}var Ol=new Ft,Fh=new Le,Jo=new Le,iv=new N,sv=new N,rv=new N,ov=new N;function Qp(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Fh.set(t.boundingBox.min,t.boundingBox.max,e),Fh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=pn.getPrimitive(),d=pn.getPrimitive(),x=iv,y=sv,m=null,g=null;s&&(m=rv,g=ov);let S=1/0,M=null,p=null;return Ol.copy(e).invert(),Jo.matrix.copy(Ol),i.shapecast({boundsTraverseOrder:_=>Fh.distanceToBox(_),intersectsBounds:(_,T,w)=>w<S&&w<o?(T&&(Jo.min.copy(_.min),Jo.max.copy(_.max),Jo.needsUpdate=!0),!0):!1,intersectsRange:(_,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:A=>Jo.distanceToBox(A),intersectsBounds:(A,v,b)=>b<S&&b<o,intersectsRange:(A,v)=>{for(let b=A,C=A+v;b<C;b++){Me(d,3*b,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=_,L=_+T;E<L;E++){Me(f,3*E,l,c),f.needsUpdate=!0;let R=f.distanceToTriangle(d,x,m);if(R<S&&(y.copy(x),g&&g.copy(m),S=R,M=E,p=b),R<r)return!0}}}});{let w=Mn(t);for(let A=0,v=w;A<v;A++){Me(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=_,C=_+T;b<C;b++){Me(f,3*b,l,c),f.needsUpdate=!0;let E=f.distanceToTriangle(d,x,m);if(E<S&&(y.copy(x),g&&g.copy(m),S=E,M=b,p=A),E<r)return!0}}}}}),pn.releasePrimitive(f),pn.releasePrimitive(d),S===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=S,n.faceIndex=M,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(Ol),y.applyMatrix4(Ol),s.distance=y.sub(s.point).length(),s.faceIndex=p),n)}function tm(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let y=f*2;if(a[y+15]===65535){let g=o[f+6],S=a[y+14],M=1/0,p=1/0,_=1/0,T=-1/0,w=-1/0,A=-1/0;for(let v=g,b=g+S;v<b;v++){let C=3*i.resolveTriangleIndex(v);for(let E=0;E<3;E++){let L=C+E;L=n?n[L]:L;let R=s.getX(L),U=s.getY(L),I=s.getZ(L);R<M&&(M=R),R>T&&(T=R),U<p&&(p=U),U>w&&(w=U),I<_&&(_=I),I>A&&(A=I)}}return c[f+0]!==M||c[f+1]!==p||c[f+2]!==_||c[f+3]!==T||c[f+4]!==w||c[f+5]!==A?(c[f+0]=M,c[f+1]=p,c[f+2]=_,c[f+3]=T,c[f+4]=w,c[f+5]=A,!0):!1}else{let g=f+8,S=o[f+6],M=g+d,p=S+d,_=x,T=!1,w=!1;t?_||(T=t.has(M),w=t.has(p),_=!T&&!w):(T=!0,w=!0);let A=_||T,v=_||w,b=!1;A&&(b=h(g,d,_));let C=!1;v&&(C=h(S,d,_));let E=b||C;if(E)for(let L=0;L<3;L++){let R=g+L,U=S+L,I=c[R],O=c[R+3],z=c[U],W=c[U+3];c[f+L]=I<z?I:z,c[f+L+3]=O>W?O:W}return E}}}function em(i,t,e,n,s,r,o){ne.setBuffer(i._roots[t]),Bh(0,i,e,n,s,r,o),ne.clearBuffer()}function Bh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=ne,u=i*2;if(Re(u,c)){let f=Be(i,l),d=ke(u,c);qp(t,e,n,f,d,s,r,o)}else{let f=Ke(i);Gn(f,a,n,r,o)&&Bh(f,t,e,n,s,r,o);let d=Je(i,l);Gn(d,a,n,r,o)&&Bh(d,t,e,n,s,r,o)}}var av=["x","y","z"];function nm(i,t,e,n,s,r){ne.setBuffer(i._roots[t]);let o=Oh(0,i,e,n,s,r);return ne.clearBuffer(),o}function Oh(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=ne,l=i*2;if(Re(l,a)){let h=Be(i,c),f=ke(l,a);return Yp(t,e,n,h,f,s,r)}else{let h=El(i,c),f=av[h],x=n.direction[f]>=0,y,m;x?(y=Ke(i),m=Je(i,c)):(y=Je(i,c),m=Ke(i));let S=Gn(y,o,n,s,r)?Oh(y,t,e,n,s,r):null;if(S){let _=S.point[f];if(x?_<=o[m+h]:_>=o[m+h+3])return S}let p=Gn(m,o,n,s,r)?Oh(m,t,e,n,s,r):null;return S&&p?S.distance<=p.distance?S:p:S||p||null}}var zl=new Ae,kr=new nn,Vr=new nn,$o=new Ft,im=new Le,kl=new Le;function sm(i,t,e,n){ne.setBuffer(i._roots[t]);let s=zh(0,i,e,n);return ne.clearBuffer(),s}function zh(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ne,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),im.set(e.boundingBox.min,e.boundingBox.max,n),s=im),Re(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,y=Be(i,a),m=ke(c,o);if($o.copy(n).invert(),e.boundsTree)return ve(i,r,kl),kl.matrix.copy($o),kl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:S=>kl.intersectsBox(S),intersectsTriangle:S=>{S.a.applyMatrix4(n),S.b.applyMatrix4(n),S.c.applyMatrix4(n),S.needsUpdate=!0;for(let M=y,p=m+y;M<p;M++)if(Me(Vr,3*t.resolveTriangleIndex(M),h,f),Vr.needsUpdate=!0,S.intersectsTriangle(Vr))return!0;return!1}});{let g=Mn(e);for(let S=y,M=m+y;S<M;S++){let p=t.resolveTriangleIndex(S);Me(kr,3*p,h,f),kr.a.applyMatrix4($o),kr.b.applyMatrix4($o),kr.c.applyMatrix4($o),kr.needsUpdate=!0;for(let _=0,T=g*3;_<T;_+=3)if(Me(Vr,_,d,x),Vr.needsUpdate=!0,kr.intersectsTriangle(Vr))return!0}}}else{let u=i+8,h=a[i+6];return ve(u,r,zl),!!(s.intersectsBox(zl)&&zh(u,t,e,n,s)||(ve(h,r,zl),s.intersectsBox(zl)&&zh(h,t,e,n,s)))}}var Vl=new Ft,kh=new Le,jo=new Le,cv=new N,lv=new N,uv=new N,hv=new N;function rm(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),kh.set(t.boundingBox.min,t.boundingBox.max,e),kh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=pn.getPrimitive(),d=pn.getPrimitive(),x=cv,y=lv,m=null,g=null;s&&(m=uv,g=hv);let S=1/0,M=null,p=null;return Vl.copy(e).invert(),jo.matrix.copy(Vl),i.shapecast({boundsTraverseOrder:_=>kh.distanceToBox(_),intersectsBounds:(_,T,w)=>w<S&&w<o?(T&&(jo.min.copy(_.min),jo.max.copy(_.max),jo.needsUpdate=!0),!0):!1,intersectsRange:(_,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:A=>jo.distanceToBox(A),intersectsBounds:(A,v,b)=>b<S&&b<o,intersectsRange:(A,v)=>{for(let b=A,C=A+v;b<C;b++){let E=w.resolveTriangleIndex(b);Me(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=_,R=_+T;L<R;L++){let U=i.resolveTriangleIndex(L);Me(f,3*U,l,c),f.needsUpdate=!0;let I=f.distanceToTriangle(d,x,m);if(I<S&&(y.copy(x),g&&g.copy(m),S=I,M=L,p=b),I<r)return!0}}}})}else{let w=Mn(t);for(let A=0,v=w;A<v;A++){Me(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=_,C=_+T;b<C;b++){let E=i.resolveTriangleIndex(b);Me(f,3*E,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,x,m);if(L<S&&(y.copy(x),g&&g.copy(m),S=L,M=b,p=A),L<r)return!0}}}}}),pn.releasePrimitive(f),pn.releasePrimitive(d),S===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=S,n.faceIndex=M,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(Vl),y.applyMatrix4(Vl),s.distance=y.sub(s.point).length(),s.faceIndex=p),n)}function om(){return typeof SharedArrayBuffer<"u"}var Qo=new ne.constructor,Gl=new ne.constructor,es=new Qi(()=>new Ae),Gr=new Ae,Hr=new Ae,Vh=new Ae,Gh=new Ae,Hh=!1;function am(i,t,e,n){if(Hh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Hh=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new Ft().copy(e).invert();for(let u=0,h=s.length;u<h;u++){Qo.setBuffer(s[u]),c=0;let f=es.getPrimitive();ve(0,Qo.float32Array,f),f.applyMatrix4(l);for(let d=0,x=r.length;d<x&&(Gl.setBuffer(r[d]),o=Qn(0,0,e,l,n,a,c,0,0,f),Gl.clearBuffer(),c+=r[d].length,!o);d++);if(es.releasePrimitive(f),Qo.clearBuffer(),a+=s[u].length,o)break}return Hh=!1,o}function Qn(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Gl,f=Qo):(h=Qo,f=Gl);let d=h.float32Array,x=h.uint32Array,y=h.uint16Array,m=f.float32Array,g=f.uint32Array,S=f.uint16Array,M=i*2,p=t*2,_=Re(M,y),T=Re(p,S),w=!1;if(T&&_)u?w=s(Be(t,g),ke(t*2,S),Be(i,x),ke(i*2,y),c,o+t,a,r+i):w=s(Be(i,x),ke(i*2,y),Be(t,g),ke(t*2,S),a,r+i,c,o+t);else if(T){let A=es.getPrimitive();ve(t,m,A),A.applyMatrix4(e);let v=Ke(i),b=Je(i,x);ve(v,d,Gr),ve(b,d,Hr);let C=A.intersectsBox(Gr),E=A.intersectsBox(Hr);w=C&&Qn(t,v,n,e,s,o,r,c,a+1,A,!u)||E&&Qn(t,b,n,e,s,o,r,c,a+1,A,!u),es.releasePrimitive(A)}else{let A=Ke(t),v=Je(t,g);ve(A,m,Vh),ve(v,m,Gh);let b=l.intersectsBox(Vh),C=l.intersectsBox(Gh);if(b&&C)w=Qn(i,A,e,n,s,r,o,a,c+1,l,u)||Qn(i,v,e,n,s,r,o,a,c+1,l,u);else if(b)if(_)w=Qn(i,A,e,n,s,r,o,a,c+1,l,u);else{let E=es.getPrimitive();E.copy(Vh).applyMatrix4(e);let L=Ke(i),R=Je(i,x);ve(L,d,Gr),ve(R,d,Hr);let U=E.intersectsBox(Gr),I=E.intersectsBox(Hr);w=U&&Qn(A,L,n,e,s,o,r,c,a+1,E,!u)||I&&Qn(A,R,n,e,s,o,r,c,a+1,E,!u),es.releasePrimitive(E)}else if(C)if(_)w=Qn(i,v,e,n,s,r,o,a,c+1,l,u);else{let E=es.getPrimitive();E.copy(Gh).applyMatrix4(e);let L=Ke(i),R=Je(i,x);ve(L,d,Gr),ve(R,d,Hr);let U=E.intersectsBox(Gr),I=E.intersectsBox(Hr);w=U&&Qn(v,L,n,e,s,o,r,c,a+1,E,!u)||I&&Qn(v,R,n,e,s,o,r,c,a+1,E,!u),es.releasePrimitive(E)}}return w}var Hl=new Le,cm=new Ae,fv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ta=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[Tl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new te(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...fv,[Tl]:!1},e),e.useSharedArrayBuffer&&!om())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[Tl]||(Up(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ae))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?tm:Xp)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];t(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(t,e=Fn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,h=c?e.side:e,f=this.indirect?em:Kp;for(let d=0,x=r.length;d<x;d++){let y=l?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,y,t,a,n,s),l){let g=u[d].materialIndex;for(let S=m,M=a.length;S<M;S++)a[S].face.materialIndex=g}}return a}raycastFirst(t,e=Fn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,h=a?e.side:e,f=this.indirect?nm:Jp;for(let d=0,x=r.length;d<x;d++){let y=c?e[u[d].materialIndex].side:h,m=f(this,d,y,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?sm:jp;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=pn.getPrimitive(),n=this.indirect?Zp:Wp,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,x,y,m)=>h(f,d,x,y,m)?!0:n(f,d,this,a,x,y,e)}else o||(a?o=(h,f,d,x)=>n(h,f,this,a,d,x,e):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=Bp(this,h,r,o,s,l),c)break;l+=d.byteLength}return pn.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=pn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?x=>{let y=this.resolveTriangleIndex(x);Me(o,y*3,a,c)}:x=>{Me(o,x*3,a,c)},u=pn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?x=>{let y=t.resolveTriangleIndex(x);Me(u,y*3,h,f)}:x=>{Me(u,x*3,h,f)};if(r){let x=(y,m,g,S,M,p,_,T)=>{for(let w=g,A=g+S;w<A;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let v=y,b=y+m;v<b;v++)if(l(v),o.needsUpdate=!0,r(o,u,v,w,M,p,_,T))return!0}return!1};if(s){let y=s;s=function(m,g,S,M,p,_,T,w){return y(m,g,S,M,p,_,T,w)?!0:x(m,g,S,M,p,_,T,w)}}else s=x}return am(this,t,e,s)}intersectsBox(t,e){return Hl.set(t.min,t.max,e),Hl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Hl.intersectsBox(n),intersectsTriangle:n=>Hl.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?rm:Qp)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return Op(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ve(0,new Float32Array(n),cm),t.union(cm)}),t}};var lm=`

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
`;var um=`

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
`;var Cw=`
	${lm}
	${um}
`;var pv=(...i)=>new N(...i),hm=i=>Math.atan2(Math.sin(i),Math.cos(i)),ea=(i,t)=>i*i+t*t<449.9**2,Fs=.76;function fm(i,t){let e=new Float32Array(3*i.reduce((f,d)=>f+d.attributes.position.count,0)),n=new Uint32Array(i.reduce((f,d)=>f+d.index.count,0)),s=0,r=0;for(let f of i){let d=f.attributes.position;for(let x=0;x<d.count;x++){let y=3*(s+x);e[y]=d.getX(x),e[y+1]=d.getY(x)-t,e[y+2]=d.getZ(x)}for(let x of f.index.array)n[r++]=s+x;s+=d.count}let o=new he;o.setAttribute("position",new te(e,3)),o.setIndex(new te(n,1));let a=new ta(o),c=new Xi;function l(f,d,x,y,m,g,S){c.origin.set(f,d,x),c.direction.set(y,m,g).normalize();let M=a.raycastFirst(c,ye,.001,S);return M&&M.face.normal.dot(c.direction)>0&&M.face.normal.negate(),M}function u(f,d,x){let y=l(f,x,d,0,-1,0,x+.1);return y&&y.face.normal.y>.58?Math.max(0,y.point.y):0}function h(f,d,x,y,m,g){let S=l(f,d,x,y,0,m,g);return!S||Math.abs(S.face.normal.y)>.62?null:(S.n=S.face.normal.clone().setY(0).normalize(),S)}return{cast:l,floor:u,facade:h}}function dm(i,t,e,n){let{cast:s,floor:r,facade:o}=t;function a(){Object.assign(i,{mode:"walk",y:0,vy:0,vx:0,vz:0,lock:0,normal:pv(),boost:0,brake:!1,gripAngle:0,ledge:null,bank:0})}function c(y){let m=y.n;return ea(y.point.x+m.x*Fs,y.point.z+m.z*Fs)?(i.x=y.point.x+m.x*Fs,i.z=y.point.z+m.z*Fs,i.normal.copy(m),i.y=Math.max(.88,i.y+.48),i.vy=i.vx=i.vz=i.boost=i.gripAngle=0,i.mode="climb",i.yaw=Math.atan2(-m.x,m.z),i.pitch=.06,!0):!1}function l(y){let m=i.normal;i.mode="air",i.lock=.45,i.vy=y?5.3:0,i.vx=m.x*(y?6:1.9),i.vz=m.z*(y?6:1.9),i.yaw=Math.atan2(m.x,-m.z),i.y=Math.max(0,i.y-.42)}function u(y,m,g){if(m){i.mode==="climb"?l(!1):i.mode==="glide"&&(i.mode="air",i.vy=-2);return}y&&(i.mode==="walk"?(i.mode="air",i.vy=5.2):i.mode==="air"?(i.mode="glide",i.vy=Math.max(-1.65,i.vy),i.pitch=Math.max(.19,i.pitch)):i.mode==="climb"&&(g<-.35?l(!0):i.boost<=0&&(i.boost=.34)))}function h(y,m,g,S){let M=i.normal,p=M.z,_=-M.x,T=m*S*.68,w=g*S+(i.boost>0?9:0);if(i.boost=Math.max(0,i.boost-y),Math.abs(T)+Math.abs(w)<.01)return;let A=i.x+p*T*y,v=i.z+_*T*y,b=i.y+w*y;if(!ea(A,v))return;if(w<0&&b<=.88){i.y=0,i.mode="walk",i.lock=.38;return}if(w<0){let E=r(A,v,i.y+.1);if(E>0&&b<E+.86){i.y=E,i.mode="walk",i.lock=.3;return}}let C=o(A,b,v,-M.x,-M.z,1.26);if(C&&M.dot(C.n)>.55){let E=C.point.x+C.n.x*Fs,L=C.point.z+C.n.z*Fs;if(!ea(E,L))return;i.x=E,i.z=L,i.y=b,i.gripAngle+=hm(Math.atan2(T,w)-i.gripAngle)*Math.min(1,y*11),i.yaw+=hm(Math.atan2(-C.n.x,C.n.z)-Math.atan2(-M.x,M.z)),M.copy(C.n);return}if(!(w<=0))for(let E of[1.85,1.45,2.3,1.04,.92]){let L=i.x-M.x*E,R=i.z-M.z*E;if(!ea(L,R))continue;let U=r(L,R,b+1.1);if(!(U<.5||Math.abs(U-b)>1.05)&&![-.25,.25].some(I=>Math.abs(r(L+I*p,R+I*_,U+.3)-U)>.35)&&!s(L,U+.05,R,0,1,0,1.15)){i.mode="mantle",i.ledge={x:i.x,y:i.y,z:i.z,px:L,pz:R,top:U,t:0},i.boost=0;return}}}function f(y){let m=i.ledge,g=m.t=Math.min(1,m.t+y/.53),S=le.smoothstep(g,.26,1);i.x=le.lerp(m.x,m.px,S),i.z=le.lerp(m.z,m.pz,S),i.y=le.lerp(m.y,m.top,g)+.86*Math.sin(Math.PI*g),i.heading=Math.atan2(i.normal.z,-i.normal.x),g>=1&&(i.mode="walk",i.pitch=.29,i.lock=.1,i.brake=!0,i.vx=i.vz=0)}function d(y,m,g,S){if(i.lock=Math.max(0,i.lock-y),i.mode==="mantle"){f(y);return}if(i.mode==="climb"){h(y,m,g,3.8+S*.61);return}if(i.brake&&i.mode==="walk"&&g>.15)return;i.brake=!1;let M=i.mode==="glide",p=i.mode==="walk";M&&(i.yaw+=m*y*1.65),i.bank=le.damp(i.bank,M?-m*.32:0,6,y);let _=Math.sin(i.yaw),T=Math.cos(i.yaw),w=M?_*(10.5+3*g):S*(m*T+g*_),A=M?-T*(10.5+3*g):S*(m*_-g*T),v=p?1:1-Math.exp(-y*(i.lock>0?1.6:M?7:9));i.vx+=(w-i.vx)*v,i.vz+=(A-i.vz)*v;let b=Math.hypot(i.vx,i.vz),C=i.vx*y,E=i.vz*y;if(b>.01){let I=i.vx/b,O=i.vz/b,z=o(i.x,i.y+.52,i.z,I,O,Fs+b*y+.23);if(z){let W=-(I*z.n.x+O*z.n.z);if(!i.lock&&W>.32&&(M||g>.12||p)&&c(z))return;W>0&&(C+=z.n.x*W*b*y,E+=z.n.z*W*b*y)}}if(p&&i.y===0){e(C,E);return}let L=i.x+C,R=i.z+E;ea(L,R)&&(i.y>1.15||n(L,R,.34))&&(i.x=L,i.z=R),M?i.vy=Math.max(-1.65,i.vy-10.5*y):p||(i.vy=Math.max(-27,i.vy-10.5*y));let U=r(i.x,i.z,i.y+(p?.38:.08));if(p&&i.y-U>.44){i.mode="air",i.vy=0;return}!p&&i.vy>0&&s(i.x,i.y+.93,i.z,0,1,0,.14+i.vy*y)&&(i.vy=0),i.y+=i.vy*y,(p||i.y<=U&&i.vy<=0)&&(i.y=U,i.vy=0,i.mode="walk")}function x(y,m,g,S,M,p){let _=Math.max(1,Math.hypot(m,g));u(M,p,g);let T=Math.ceil(y*100);for(let w=0;w<T;w++)d(y/T,m/_,g/_,S)}return a(),{reset:a,update:x}}function pm(i){let t=new pe,e=(...o)=>new N(...o),n=[16762752,14707015,16771001,2515310].map(o=>new Ve({color:o,side:ye,roughness:.72,emissive:o,emissiveIntensity:.2})),s=new Ve({color:3285048});function r(o,a,c,l=s){let u=new zt(new Ye(c,c,o.distanceTo(a),6),l);u.position.copy(o).lerp(a,.5),u.quaternion.setFromUnitVectors(e(0,1,0),a.clone().sub(o).normalize()),t.add(u)}for(let o of[-1,1]){let a=function(c,l){let u=c/8,h=l/4;return e(.73-.55*u-(1.35-.67*u)*h,1.55-.55*u*u+.15*Math.sin(h*Math.PI),o*2.24*u)};for(let c=0;c<8;c++){let l=[];for(let h=0;h<4;h++)for(let f of[a(c,h),a(c+1,h),a(c+1,h+1),a(c,h),a(c+1,h+1),a(c,h+1)])l.push(...f.toArray());let u=new he;u.setAttribute("position",new $t(l,3)),u.computeVertexNormals(),t.add(new zt(u,n[[1,0,2,0,0,1,2,3][c]])),r(a(c,0),a(c+1,0),.021,n[3]),c%2===0&&r(a(c,0),a(c,4),.012)}for(let c of[0,4])for(let l of[2,7])r(e(c?-.27:.26,.58,.14*o),a(l,c),.011)}return i.add(t),t.visible=!1,t}async function mm(){let i=await fetch("city-7af5f95487a4.bin");if(!i.ok)throw Error("city "+i.status);let t=new Uint8Array(12175261),e=i.body.getReader(),n=document.getElementById("loading"),s=0;for(;;){let{done:c,value:l}=await e.read();if(c)break;t.set(l,s),s+=l.length,n.textContent="\u6E0B\u8C37\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u3000"+Math.floor(100*s/t.length)+"%"}if(s!==t.length)throw Error("incomplete city");let r=new DataView(t.buffer);s=0;function o(){let c=r.getUint32(s,!0);s+=4;let l=s;if(s+=c,s>t.length)throw Error("bad tile");return c?t.subarray(l,s):null}let a=[];for(;s<t.length;)a.push([o(),o(),o()]);return[a,null,null,"ground.png"]}async function gm(i,t){let e=URL.createObjectURL(new Blob([t],{type:"image/webp"}));try{return await i.loadAsync(e)}finally{URL.revokeObjectURL(e)}}function xm(){let i=(...I)=>new N(...I),t=I=>new Lt(I),e=new pe,n=[],s=new Map,r=(I,O,z,W,J)=>{let F=new pe;return F.position.set(z,W,J),F.name=O,I.add(F),F},o=r(e,"head",.389,.817,0),a=new Ve({vertexColors:!0,roughness:.94,side:ye}),c=new Ve({vertexColors:!0,roughness:1,side:ye});c.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <normal_fragment_begin>",Xt.normal_fragment_begin.replace("normal *= faceDirection;",""))};let l=(I,O=.65,z=0)=>new Ve({color:I,roughness:O,metalness:z}),u=l(1445655,.33),h=l(6762774,.23),f=l(2103581,.46),d=l(11343660),x=l(16166723,.3,.55),y=l(12477546),m=t(16772564),g=t(11162665),S=t(13533502),M=t(7943452),p=8231,_=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,T=(I,O,z)=>le.smoothstep(I,O,z);function w(I,O,z,W=0,J=0,F=0){let V=new zt(O,z);return V.position.set(W,J,F),I.add(V),V}function A(I,O,z,W,J,F,V,Z,Q=0){let nt=w(I,new si(1,24,16),O,z,W,J);return nt.scale.set(F,V,Z),nt.rotation.z=Q,nt}function v(I,O,z,W){return w(I,new _s(new Ai(z.map(J=>i(...J))),24,W,8),O)}function b(I,O,z,W=.012,J=i(-1,-.5,0),F=1){let V=new Ai(O.map(([Pt,ae,,,ge=0])=>i(ae,Pt,ge)),!1,"catmullrom",.4),Z=new Ai(O.map(([,,Pt,ae])=>i(Pt,0,ae)),!1,"catmullrom",.4),Q=[],nt=[],G=[],K=32,lt=O.length*4;for(let Pt=0;Pt<=lt;Pt++){let ae=V.getPoint(Pt/lt),ge=Z.getPoint(Pt/lt);for(let B=0;B<K;B++){let P=B*Math.PI*2/K,Y=ae.x+Math.cos(P)*ge.x,et=ae.z+Math.sin(P)*ge.z;Q.push(Y,ae.y,et);let rt=(typeof z=="function"?z(Y,ae.y,et):z).clone().multiplyScalar(.94+.12*_());if(nt.push(rt.r,rt.g,rt.b),Pt<lt){let tt=Pt*K+B,Tt=Pt*K+(B+1)%K;G.push(tt,tt+K,Tt,Tt,tt+K,Tt+K)}}}let dt=new he;dt.setIndex(G),dt.setAttribute("position",new $t(Q,3)),dt.setAttribute("color",new $t(nt,3)),dt.computeVertexNormals(),s.has(I)||s.set(I,{skin:[],v:[],n:[],c:[]});let ot=s.get(I);if(ot.skin.push(dt),!W)return;let St=dt.attributes.position,Zt=dt.attributes.normal,k=i(),qt=i(),Ut=i(),It=i(),pt=i(),ie=i(),Mt=i();for(let Pt=0;Pt<G.length;Pt+=3){let ae=G[Pt],ge=G[Pt+1],B=G[Pt+2];k.fromBufferAttribute(St,ae),qt.fromBufferAttribute(St,ge).sub(k),Ut.fromBufferAttribute(St,B).sub(k);let P=Math.floor(qt.clone().cross(Ut).length()*5200*F+_());for(let Y=0;Y<P;Y++){let et=_(),rt=_();et+rt>1&&(et=1-et,rt=1-rt),It.copy(k).addScaledVector(qt,et).addScaledVector(Ut,rt),pt.fromBufferAttribute(Zt,ae);let tt=typeof J=="function"?J(It):J;ie.copy(tt).addScaledVector(pt,-tt.dot(pt)).normalize().multiplyScalar(.8).addScaledVector(pt,.48+_()*.52),Mt.crossVectors(pt,ie).normalize().multiplyScalar(.001+.0026*_()),ie.add(i(_()-.5,_()-.5,_()-.5).multiplyScalar(.5)).multiplyScalar(W*(.6+.86*_()));let Tt=new Lt().fromArray(nt,ae*3).multiplyScalar(.78+.39*_());for(let ft of[-1,1,0]){let At=ft===0,Et=It.clone().addScaledVector(Mt,ft).addScaledVector(ie,At?1:-.09);ot.v.push(Et.x,Et.y,Et.z),ot.n.push(pt.x,pt.y,pt.z);let at=At?1.22:1;ot.c.push(Tt.r*at,Tt.g*at,Tt.b*at)}}}}function C(I,O,z,W,J,F,V,Z,Q=.009,nt){b(I,Array.from({length:9},(G,K)=>{let lt=K*Math.PI/8;return[W-V*Math.cos(lt),z,F*Math.sin(lt),Z*Math.sin(lt),J]}),O,Q,nt)}b(e,[[.316,.203,.01,.01],[.36,.145,.23,.122],[.414,.032,.417,.159],[.5,-.01,.502,.198],[.635,-.006,.513,.205],[.73,-.01,.46,.172],[.77,.04,.32,.08],[.79,.21,.01,0]],(I,O,z)=>S.clone().lerp(g,T(O,.45,.7)).lerp(M,.48*T(O,.65,.78)).lerp(m,1-T(O,.41+.28*I,.485+.24*I)),.021),b(e,[[.35,.32,.03,.02],[.45,.3,.124,.126],[.62,.305,.185,.208],[.75,.316,.193,.211],[.87,.372,.17,.184],[.98,.425,.125,.144],[1.035,.46,.01,.01]],(I,O,z)=>S.clone().lerp(g,.55).lerp(m,T(I,.296+.31*(O-.6),.38+.33*(O-.6))),.029,i(-.4,-1,0)),b(o,[[-.055,.095,.024,.02],[-.026,.087,.123,.116],[.028,.084,.178,.189],[.098,.082,.197,.21],[.174,.075,.19,.197],[.237,.068,.155,.163],[.274,.064,.117,.126],[.298,.062,.012,.012]],(I,O,z)=>S.clone().lerp(g,.56*T(O,.055,.264)).lerp(m,(1-T(O,.035+.37*Math.abs(z),.078+.36*Math.abs(z)))*T(I,-.063,.094)),.016,I=>i(-.6,-.7,I.z*4),2);for(let I of[-1,1]){let O=r(o,I>0?"ear_l":"ear_r",.046,.202,I*.124);b(O,[[0,0,.074,.086],[.062,.001,.064,.079,.012*I],[.137,.014,.045,.056,.025*I],[.202,.035,.022,.025,.039*I],[.218,.039,.002,.002,.039*I]],(W,J,F)=>g.clone().lerp(M,T(J,.1,.22)*.82),.009,i(-.2,1,I*.35),2),b(O,[[.061,.063,.005,.035,.012*I],[.089,.062,.009,.049,.016*I],[.16,.054,.009,.025,.031*I],[.196,.053,.002,.002,.039*I]],t(7815223),.005,i(0,1,0));let z=r(o,"eye",.234,.147,.106*I);z.rotation.y=-I*.54,n.push(z),A(z,u,0,0,0,.023,.024,.036).rotation.x=-I*.22,A(z,h,.012,0,0,.014,.019,.023),A(z,u,.018,.002,0,.011,.017,.018),A(z,new Jt({color:16775662}),.028,.01,-.005,.005,.005,.005),C(o,m,.218,.193,I*.102,.022,.012,.031,.005),C(o,m,.273,.067,.046*I,.088,.057,.068,.006),v(o,u,[[.352,.046,0],[.34,.026,.062*I],[.301,.021,.098*I],[.25,.04,.119*I]],.005)}C(o,m,.288,.009,0,.071,.028,.084,.005),A(o,u,.317,.022,0,.043,.014,.072),A(o,y,.345,.009,0,.029,.012,.035,-.43),C(o,S,.266,.116,0,.072,.046,.06,.005),A(o,f,.35,.099,0,.044,.035,.057,-.14);for(let I of[-1,1])A(o,u,.387,.103,I*.024,.009,.009,.012);v(o,f,[[.382,.087,0],[.367,.066,0],[.356,.043,0]],.003);let E=r(e,"collar",.35,.784,0);E.rotation.z=-.38;for(let[I,O,z]of[[0,.032,d],[-.026,.008,x],[.026,.008,x]]){let W=w(E,new _r(.201,O,12,48),z,0,I,0);W.rotation.x=Math.PI/2,W.scale.x=.96}A(E,x,.21,-.054,0,.012,.05,.047);for(let I of[-1,1]){for(let O=0;O<3;O++)A(E,x,(O-1)*.067,0,I*(O===1?.231:.219),.009,.009,.007);for(let O=0;O<3;O++)v(o,l(7619368),[[.326,.074-O*.011,.088*I],[.305,.069-O*.014,.127*I],[.267,.06-O*.017,.162*I]],72e-5)}let L=w(E,new _r(.036,.004,6,24),d,.222,-.054,0);L.rotation.y=Math.PI/2;for(let I of[-1,1])for(let O of[!0,!1]){let z=(O?"f":"h")+(I>0?"l":"r"),W=r(e,z+"_upper",O?.297:-.326,.585,I*.127),J=r(W,z+"_lower",O?-.027:.038,-.265,0),F=r(J,z+"_paw",O?.034:-.076,-.263,0);b(W,O?[[-.306,-.025,.03,.031],[-.26,-.027,.062,.059],[-.162,-.043,.084,.075],[-.024,0,.123,.095],[.086,-.013,.101,.068],[.14,-.03,.01,.01]]:[[-.31,.03,.035,.04],[-.26,.038,.084,.066],[-.14,.013,.138,.097],[.005,-.012,.164,.112],[.102,-.008,.132,.084],[.17,0,.01,.01]],(Z,Q)=>S.clone().lerp(m,1-T(Q,-.27,-.155)).lerp(g,T(Q,-.08,.14)),.013,i(-.2,-1,0));let V=O?.034:-.076;b(J,[[-.29,V,.025,.024],[-.241,V,.045,.044],[-.142,O?.012:-.077,.047,.047],[-.105,O?.01:-.07,.051,.05],[-.03,0,.06,.057],[.044,0,.03,.03]],m,.008,i(0,-1,0)),C(F,m,.019,-.008,0,.079,.047,.061,.004);for(let Z=-1;Z<=1;Z++)A(F,l(16573630),.078-.012*Math.abs(Z),-.025,Z*.033,.04,.028,.022)}let R=r(e,"tail_01",-.392,.62,0),U=new Ai([i(0,0,0),i(-.146,.125,.022),i(-.129,.28,.085),i(-.026,.374,.142),i(.091,.345,.179),i(.146,.236,.208),i(.097,.168,.222),i(.036,.205,.231)]);for(let I=0;I<24;I++){let O=I/23,z=U.getPoint(O),W=(.071+.019*Math.sin(O*3.14))*(1-.55*T(O,.78,1));C(R,(J,F,V)=>S.clone().lerp(m,Math.max(T(O,.46,.93),1-T(J,z.x-.06,z.x+.02))),z.x,z.y,z.z,W,W,W*.88,.02,U.getTangent(O))}for(let[I,O]of s){if(w(I,tn(O.skin),a),!O.v.length)continue;let z=new he;for(let[W,J]of[["position",O.v],["color",O.c],["normal",O.n]])z.setAttribute(W,new $t(J,3));w(I,z,c)}return e.userData.animate=(I,O)=>{let z=1-.95*Math.pow(Math.max(0,Math.sin(I*1.77)),240);for(let W of n)W.scale.y=z;o.position.y=.817+.006*Math.sin(I*2.4)*(1-O),e.getObjectByName("ear_r").rotation.x=-.075*Math.sin(I*3+.62)**9},e}var mv=[[-34.9,-30.6,-58.5,-53.8,20.9],[-36.7,-49.7,-31.3,-44.2,8.9],[-40.4,-51.9,-37.6,-48.7,10.3],[-52.7,-64.4,-41,-53.1,14.9],[-70.6,-58.5,-83.7,-61.5,11.7],[-73.2,-71.5,-69.6,-71,20.6],[-76.2,-72,-73.2,-71.5,17.5],[-79.7,-73.1,-76.5,-71.8,14.4],[-83.7,-61.4,-88,-62.1,7.4],[-84.9,-74.5,-80.2,-72.7,10.8],[-88,-62.3,-94.4,-63.8,15.7],[-95.3,-63.9,-101,-65.4,14.8],[-99.6,-75.1,-94.4,-74.1,14.5],[-101,-65.4,-104.2,-65.8,14.8],[-104.2,-65.8,-106.3,-65,14.8],[-105.2,-77.1,-99.5,-75.8,14.5],[-115.8,-69.7,-130.7,-75,16.8],[-127.3,-86.1,-120.3,-83.2,16.3],[-135.1,-77.7,-142.5,-81.3,15.5],[-138.3,-90.2,-127.8,-86,15.2],[-143.3,-81.4,-152.6,-85.5,15],[-148.4,-94.3,-138.5,-90.4,15.9],[-152.4,-96.6,-149,-95.2,4.7],[-157.1,-86.7,-170,-92.7,24.4],[-159.6,-99.9,-152.6,-97.1,15.1],[-164,-101.6,-160.6,-100.1,20.9],[-181,-108.4,-175.3,-110,7.9],[-182.9,-101.7,-194,-107.2,17.3],[-190.6,-113.1,-181,-108.4,7.9],[-196.1,-108.7,-202,-111.4,9.5],[-202.3,-118.9,-190.7,-113.2,10.5],[-208,-114,-218.4,-119,9],[-210.8,-123.5,-207.4,-123.9,7.6],[-219.4,-119.9,-244.3,-131.4,10.2],[-225.3,-132.6,-222.2,-131.2,9.5],[-256.1,-147.9,-251,-145.3,11.7],[-258.5,-149.1,-256.1,-147.9,10.1],[-240.1,-138.1,-226.2,-131.2,10.9],[-282.6,-159.2,-259.6,-148.3,9.2],[-290.7,-164.1,-284.9,-161.3,18.8],[-301.7,-169.3,-293.4,-165.7,16.2],[-300.8,-157.6,-313.5,-167.3,29.2],[-304,-171.5,-301.3,-170.3,16.2],[-320,-181.1,-306.8,-174.3,5.1],[-257,-135.9,-294.9,-153.7,17.2],[-218.9,-127.7,-210.8,-123.5,7.6]],gv=[[0,"\u5927\u76DB\u5802\u66F8\u5E97",37],[1,"\u73C8\u7432"],[2,"\u8336\u623F"],[3,"THE SMASH",8],[4,"\u904A\u697D\u5834",10,28,10],[5,"\u5370\u5237"],[6,"\u6642\u8A08",38],[7,"\u7518\u5473"],[8,"\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u30B9\u30A4\u30FC\u30C4",3],[9,"\u548C\u98DF",4,13],[10,"\u53E4\u7740",35],[11,"\u58F1\u89D2\u5BB6",1],[12,"GOTCHA",2,5],[13,"\u82B1\u5C4B"],[14,"\u8336",39],[15,"\u6D0B\u54C1\u5E97",36],[16,"ABC MART",11,null,14],[17,"\u9774\u4E0B"],[18,"\u5929\u4E0B\u4E00\u54C1",9],[19,"\u30AB\u30E9\u30AA\u30B1",6,16,6],[20,"\u30EC\u30B3\u30FC\u30C9"],[21,"\u30DE\u30C4\u30E2\u30C8\u30AD\u30E8\u30B7",12,null,7],[22,"\u6642\u8A08\u4FEE\u7406"],[23,"McDonald\u2019s",0,null,6],[24,"\u5199\u771F\u9928"],[25,"\u4E3C",31],[26,"\u30B2\u30FC\u30E0"],[27,"\u697D\u5668",32,null,15],[28,"\u5C45\u9152\u5C4B",null,29],[29,"\u4F0D\u798F\u8ED2",7],[30,"\u96D1\u8CA8"],[31,"\u55AB\u8336\u5E97",34],[32,"\u5BFF\u53F8",30],[33,"\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3"],[34,"\u670D\u98FE"],[35,"\u548C\u725B",17],[36,"\u82B1"],[37,"\u9152\u5834",null,14],[38,"\u96D1\u8CA8",null,33],[39,"\u85AC\u5C40"],[40,"\u773C\u93E1",null,15],[41,"\u548C\u98DF",null,41],[42,"\u5BFF\u53F8\u51E6"],[43,"\u5546\u696D\u30D3\u30EB",null,40],[44,"\u767E\u8CA8\u5E97"],[45,"\u30EC\u30B9\u30C8\u30E9\u30F3"]];function ym(i,t,e){let n=document.createElement("canvas");n.width=3072,n.height=4096;let s=n.getContext("2d"),r=["#652835","#1a3d54","#26342f","#dc402e","#854222","#30234b","#286971","#9b234a","#172238"],o=[],a=[],c=[],l=[],u=(f,d)=>{let x=d%6*512,y=Math.floor(d/6)*256;s.fillStyle=r[d%r.length],s.fillRect(x,y,512,256),s.fillStyle=d%3?"#ffe9c4":"#fff",s.font="bold 88px sans-serif",s.textAlign="center",s.fillText(f,x+256,y+156,457);for(let m of[22,224])s.fillRect(x+14,y+m,484,4)};for(let[f,[d,x,y,m,g=4.25]]of gv.entries()){let b=function(R,U,I,O,z,W,J){let F=new ce(R,U,I).translate(O,z,W).applyMatrix4(v),V=new Lt(J),Z=new Float32Array(F.attributes.position.count*3);for(let Q=0;Q<Z.length;Q+=3)V.toArray(Z,Q);F.setAttribute("color",new te(Z,3)),l.push(F)},C=function(R,U,I,O,z,W,J=0,F=!1){let V=new oe(R,U).rotateY(J*Math.PI/2).translate(I,O,z).applyMatrix4(v),Z=V.attributes.uv;for(let Q=0;Q<4;Q++)Z.setXY(Q,(W%6+.012+.976*Z.getX(Q))/6,(Math.floor(W/6)+.99-.98*Z.getY(Q))/(F?16:8));(F?c:o).push(V)},[S,M,p,_,T]=mv[d],w=Math.hypot(p-S,_-M),A=-Math.atan2(_-M,p-S),v=new Ft().makeRotationY(A).setPosition((S+p)/2,51.95,(M+_)/2);u(x,f);let E=r[f%r.length],L=Math.min(T-.2,g);if(y!=null&&y!==37&&y!==10){let R=y===30||y===39?2.5:y===0?2.7:y===6||y===12?3.2:.06;C(w-.1,L-R,0,(L+R)/2,.105,y),b(w,.13,.27,0,L,.1,"#252333");for(let U of[-1,1])b(.09,L,.22,U*(w-.1)/2,L/2,.07,"#464252")}else{let R=Math.ceil(w/(5+f%4));for(let U=0;U<R;U++){let I=w/R,O=(U-(R-1)/2)*I;b(I-.03,3.08,.05,O,1.55,.08,f%2?"#211d2b":"#152430");let z=[[12,8,154,72],[144,85,285,147],[7,405,149,444],[166,548,289,583],[333,347,435,426],[445,349,531,427],[13,551,142,581],[43,167,184,222],[153,405,286,442],[311,476,382,578],[174,236,282,286]],[W,J,F,V]=z[(y===37?[2,8,3,5,1,0,7][U%7]:f*7+U*3)%z.length],Z=new oe(I-.09,2.76).translate(O,1.44,.13).applyMatrix4(v),Q=Z.attributes.uv;for(let G=0;G<4;G++)Q.setXY(G,(W+(F-W)*Q.getX(G))/600,(V-(V-J)*Q.getY(G))/600);a.push(Z);let nt=2+f%4;for(let G=0;G<=nt;G++)b(.07,2.8,.08,O+I*(G/nt-.5),1.42,.17,"#292634");f%2&&b(I,.22,.08,O,.15,.19,E),f%3&&b(I,.045,.08,O,2.36,.17,"#483e42"),b(I-.03,.19,.62,O,2.93,.26,E),b(I-.04,.065,.09,O,2.82,.46,"#ffdf93")}b(w,1.15,.12,0,3.59,.1,E),y===10&&C(w-.25,6.2,0,7.05,.18,10),y===37?C(9,1.55,-10,3.73,.2,37):C(Math.min(w-.12,6.3),1.13,0,3.59,.19,f,0,!0)}if(m!=null||f%3===1&&x.length<=6){let R=w/2-.36,U=Math.min(4.8,T-3.45),I=3.25+U/2;b(.22,U+.12,.99,R,I,.56,E);for(let O of[-1,1])if(m!=null)C(.89,U,R+O*.116,I,.56,m,O);else{let z=f+48,W=z%6*512,J=Math.floor(z/6)*256;s.fillStyle=E,s.fillRect(W,J,512,256),s.fillStyle="#fff1d0";let F=Array.from(x).slice(0,6);s.font="bold 42px sans-serif",F.forEach((V,Z)=>{s.save(),s.translate(W+256,J+145+(Z-(F.length-1)/2)*38),s.scale(9,1),s.fillText(V,0,0),s.restore()}),C(.89,U,R+O*.116,I,.56,z,O,!0)}}}let h=new qe(n);h.flipY=!1,h.anisotropy=4;for(let[f,d]of[[o,t],[a,e],[c,h],[l,null]]){let x=d?new re({uniforms:{art:{value:d}},vertexShader:"varying vec2 st;varying float range;void main(){st=uv;range=distance(position,cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D art;varying vec2 st;varying float range;void main(){vec3 c=texture2D(art,st).rgb;vec3 tint=c*vec3(.96,.82,.86)+vec3(.026,.017,.062)+max(c-.62,0.)*.37;gl_FragColor=vec4(mix(tint,vec3(.55,.38,.55),1.-exp(-range*.0017)),1.);}"}):new Jt({vertexColors:!0});i.add(new zt(tn(f),x))}}var xv=[[157.8,123.8,-.394,59.4,65.3,0,222.2,18,19,4.3],[269,52,-.344,75,39,98.8,184.9,20,20,4.17],[270,54,-.344,87,53,0,99,21,21,5.9],[238,258,.734,51,39,33,181.6,22,23,4.1],[118,287,-.499,69,90,29,183.6,42,43,4.03],[118,287,-.499,76,92,0,32,47,47,5.4],[160,350,.759,66,36,35,94,24,24,3.95],[-28,203,-.403,52,55,39,86,25,25,4.25],[-28,203,-.403,53,56,0,40,44,44,5.5],[-76,96,-.373,63,22,32,100,27,27,4.6],[-85,351,-.36,33,33,80,164,26,26,3.6],[-222,170,-.341,120,33,25,112.4,27,27,4.2]].map(([i,t,e,n,s,r,o,a,c,l])=>({x:i,z:t,w:n,h:s,base:r,top:o,main:a,side:c,pitch:l,c:Math.cos(e),s:Math.sin(e)}));function _m(i,t,e){let n=i.attributes.position,s=new N,r=s.clone(),o=s.clone(),a;for(let c=0;c<n.count;c+=3){s.fromBufferAttribute(n,c),r.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2);let l=(s.x+r.x+o.x)/3,u=(s.z+r.z+o.z)/3,h=(s.y+r.y+o.y)/3-51.95;if(u<10||l>335||l<-295||u>380||h<2)continue;let f=r.sub(s).cross(o.sub(s)).normalize();for(let d of xv){if(h<d.base-.4||h>d.top+(d.main===25?18:10)||Math.abs(l-d.x)>83||Math.abs(u-d.z)>75)continue;let x=(l-d.x)*d.c+(u-d.z)*d.s,y=(u-d.z)*d.c-(l-d.x)*d.s;if(Math.abs(x)>d.w/2+3||Math.abs(y)>d.h/2+3)continue;let m=Math.abs(f.y)>.72;if(m&&h<d.top-10)continue;let g=f.x*d.c+f.z*d.s,S=f.z*d.c-f.x*d.s,M=Math.abs(g)>Math.abs(S);a??=new Float32Array(n.count*4);for(let p=c;p<c+3;p++){let _=n.getX(p)-d.x,T=n.getZ(p)-d.z,w=_*d.c+T*d.s,A=T*d.c-_*d.s;a[4*p]=.5+(M?-Math.sign(g)*A/d.h:Math.sign(S)*w/d.w),a[4*p+1]=(n.getY(p)-51.95-d.base)/(d.top-d.base);let v=M?d.side:d.main;d.main===25&&h>84&&(v=46),a[4*p+2]=m?-d.main:v,a[4*p+3]=d.pitch}break}}a&&(i.setAttribute("towerUV",new te(a,4)),t.uniforms.towerArt={value:e},t.vertexShader=`attribute vec4 towerUV;varying vec4 tower;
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
 float fog=1.`))}function vm(i){function t(r,o,a,c){let l=new pe,u=Math.hypot(a-r,c-o);l.position.set((r+a)/2,51.95,(o+c)/2),l.rotation.y=-Math.atan2(c-o,a-r),i.add(l);function h(d,x,y,m,g,S,M){let p=new zt(new ce(d,x,y),new Jt({color:M}));p.position.set(m,g,S),l.add(p)}function f(d,x,y,m,g,S,M){let p=document.createElement("canvas");p.width=1536,p.height=192;let _=p.getContext("2d");_.fillStyle=M,_.fillRect(0,0,1536,192),_.textAlign="center",_.textBaseline="middle",_.font="600 130px sans-serif",_.fillStyle=S,_.shadowBlur=12,_.shadowColor=S,_.fillText(d,768,100,1420);let T=new qe(p);T.colorSpace=de,T.anisotropy=8;let w=new zt(new oe(x,y),new Jt({map:T}));w.position.set(m,g,.44),l.add(w)}return{beam:h,name:f,width:u}}let e=t(6.5,215.6,-13.1,169.5);e.name("S H I B U Y A   F U K U R A S",22,2.55,12,80.6,"#fffde4","#232639"),e.name("T O K Y U   P L A Z A",18,2.12,3,8.18,"#fff3dd","#282237"),e.beam(21,.42,2.1,3,6.86,1.02,4208201),e.beam(20.95,.115,.16,3,6.73,2.03,16767124);for(let r=-4;r<=4;r++)e.beam(.076,5.68,.13,3+2.25*r,3.55,.25,6378593);for(let r of[11,40,81.98])e.beam(e.width,.21,.32,0,r,.13,4671574);for(let r=-4;r<=4;r++)e.beam(.094,39,.16,r*5.46,60,.12,8749456);let n=t(126.7,231.4,66.8,264);n.name("Shibuya   Sakura   Stage",24,3.45,-11,31.9,"#ffdae8","#462742");for(let r of[33.8,37.4,182.8])n.beam(n.width,.18,.34,0,r,.14,r>100?16772585:16746935);for(let r of[-33.85,33.85])n.beam(.27,145,.3,r,110,.15,9212332);let s=t(104.2,240.9,65.4,257.1);s.name("S A K U R A    S T A G E",17,2.25,-3,8.15,"#ffebf2","#622f50");for(let r=0;r<3;r++)s.beam(s.width,.2,.46,0,6.45+.24*r,.21,[16758477,12477085,7096699][r])}var Mm=[[-15.6,-28.3,1.3,-30.3,52.13,2.4,0,[520,159,638,76,719,438,544,456]],[-30,-42.2,-15.6,-28.3,52.13,2.4,5,[403,104,478,16,477,397,398,416]],[1.3,-30.3,5.3,-49.1,52.13,2.4,0,[642,79,692,107,781,439,721,437]],[5.3,-49.1,14.2,-93.5,31.85,3.4,5,[817,219,898,328,906,482,839,470]],[-62,-22,-36.1,-24.9,31.3,2.5,1,[345,376,409,354,406,493,343,495]],[-36.1,-24.9,-34.9,-30.6,28,3,2,[622,184,684,167,717,327,645,347]],[-45.1,54.4,-38.4,20.6,31.4,1.75,2,[209,224,292,199,270,378,175,377]],[-38.4,20.6,-46.8,10.7,31.4,1.75,2,[296,204,413,209,398,379,277,379]],[-46.8,10.7,-62.5,10,31.4,1.75,2,[416,217,454,247,455,372,413,374]],[35.4,-65.2,25.7,-19.3,34.2,3.5,3,[184,339,552,233,545,595,173,539]],[25.7,-19.3,33.6,-11.3,34.2,1.2,3,[554,232,654,224,666,510,556,511]],[33.6,-11.3,49.3,-9.9,42.4,3.5,4,[193,82,404,124,454,562,163,538]],[-40.8,17.9,-46.5,11.2,48.92,31.22,1,[69,80,192,154,181,243,60,182]],[-40.4,30,-40.8,17.9,48.92,31.2,2,[233,149,299,118,287,194,217,219]],[-46.5,11.2,-50.1,14,48.92,31.18,1,[10,56,69,80,60,182,2,142]],[-34.9,-30.6,-42.5,-38.1,28,2,5,[194,236,310,249,304,506,183,497]],[0,0,0,0,49.8,1.7,6,[318,33,483,33,529,969,275,969]],[-172.4,14.6,-132.3,.8,32,1.6,7,[124,220,201,150,207,364,116,368]],[-129.7,-14.2,-135.5,-17,32,1.6,6,[594,403,654,465,718,942,648,917]],[-42.5,-38.1,-46.9,-42.4,20.9,1.4,8,[319,235,340,226,337,390,311,394]],[-46.9,-42.4,-58.5,-53.8,25.8,1.3,9,[2,29,138,174,125,371,2,379]],[-36.7,-49.7,-31.3,-44.2,8.9,1.1,8,[403,252,522,194,526,450,402,451]],[-73.2,-71.5,-69.6,-71,20.6,1,8,[208,276,254,278,249,441,206,441]],[0,0,0,0,1,0,8,[125,191,376,112,377,133,125,211]],[-122.1,-33.5,-108.6,-27.2,31,1.7,7,[439,145,477,53,487,358,452,366]],[-108.6,-27.2,-103.7,-24.9,34.2,1.7,7,[481,42,509,45,537,357,505,361]],[-101.4,-23.3,-96.6,-21.1,30,1.7,7,[514,15,554,13,598,367,553,361]],[-88.6,-22.8,-73,-20,31.3,1.7,7,[579,2,701,3,718,368,622,368]],[-69.6,-71,-66.7,-72.5,20.6,1.1,8,[255,278,285,281,277,443,249,441]],[-57.5,-68.7,-53,-64.3,15.1,1.3,8,[354,219,385,212,386,431,352,435]]],na=6,Wh=5;var Bs=Mm.map(([i,t,e,n,s,r,o],a)=>{let c=e-i,l=n-t,u=Math.hypot(c,l);return{x:i,z:t,top:s,base:r,source:o,i:a,len:u,ax:c/u,az:l/u}});Bs.push({...Bs[21],x:-52.6,z:-64.4,ax:.716,az:.698,len:16.2,top:15});function bm(i,t,e){let n=i.attributes.position,s=new Float32Array(n.count*4),r=new N,o=new N,a=new N,c=0;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1),a.fromBufferAttribute(n,l+2);let u=(r.x+o.x+a.x)/3,h=(r.z+o.z+a.z)/3;if(u<-175||u>70||h>56||h<-96)continue;let f=o.sub(r).cross(a.sub(r)).normalize();if(Math.abs(f.y)>.24)continue;let d,x=1/0;for(let w of Bs){if(!w.len)continue;let A=Math.abs((u-w.x)*w.az-(h-w.z)*w.ax),v=(u-w.x)*w.ax+(h-w.z)*w.az,b=Math.abs(f.x*w.az-f.z*w.ax);v<-.3||v>w.len+.3||A>.48||b<.987||A>x||(d=w,x=A)}let y=(n.getY(l)+n.getY(l+1)+n.getY(l+2))/3-51.95;if(!d&&u>26&&u<33.6&&h>-18.3&&h<-11.3&&y<34.2&&(d=Bs[10]),u>-41.1&&u<-38.9&&h>17.9&&h<30.1&&y>31.4&&(d=Bs[13]),Math.abs(Math.hypot(u+134.85,h+7.25)-5.72)<.32&&y<50&&(d=Bs[16]),d&&[15,19,20].includes(d.i)&&(d=Bs[15]),!d)continue;let{i:m,ax:g,az:S,base:M,top:p,len:_,source:T}=d;for(let w=l;w<l+3;w++)s[4*w]=m===16?.5-Math.atan2(n.getZ(w)+7.25,n.getX(w)+134.85)/3.28:((n.getX(w)-d.x)*g+(n.getZ(w)-d.z)*S)/_,s[4*w+1]=(n.getY(w)-51.95-M)/(p-M),s[4*w+2]=m+1,s[4*w+3]=T===2||T===3?1:0;c++}c&&(i.setAttribute("streetUV",new te(s,4)),t.uniforms.streetPhoto={value:e},t.vertexShader=`attribute vec4 streetUV; varying vec4 shot;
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
   vec2 grid=vec2(${na}.,${Wh}.);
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
 float fog=1.`))}function Sm(i,t,e){let n=new pe;n.position.set(-30,51.95,-34.5),n.rotation.y=Math.PI/4,i.add(n);let s=new Jt({color:11184578}),r=new Jt({color:3747401});function o(h,f,d,x,y=0){let m=new zt(h,f);return m.position.set(d,x,y),n.add(m),m}for(let h of[-1,1]){let f=h*5.65;e?.push([-30+f*Math.SQRT1_2,-34.5-f*Math.SQRT1_2,.22]),o(new Ye(.15,.22,4.3,20),s,f,2.15);for(let S of[.3,3.7,4.05,4.21])o(new Ye(.28,.28,.12,20),r,f,S);let d=new xs(new N(f,4.25,0),new N(f,7.35,0),new N(h*3.1,7.35,0));o(new _s(d,32,.34,16,!1),s,0,0),o(new Ye(.032,.032,1.1),r,h*3.2,6.8);let x=document.createElement("canvas");x.width=768,x.height=112;let y=x.getContext("2d");y.font="bold 92px sans-serif",y.fillStyle="#18213c",y.textAlign="center",y.fillText("\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u8857",384,93);let m=new oe(3.68,.54,40,1),g=m.attributes.position;for(let S=0;S<g.count;S++){let M=h*g.getX(S)/3.68+.5,p=d.getPointAt(le.clamp(1-M,0,1)),_=d.getTangentAt(le.clamp(1-M,0,1)),T=g.getY(S)*h;g.setXYZ(S,p.x+_.y*T,p.y-_.x*T,.344)}o(m,new Jt({map:new qe(x),transparent:!0}),0,0)}o(new ce(7.6,.64,.74),new Jt({color:9904202}),0,6);let a=new oe(7.58,.63),c=a.attributes.uv,l=23;for(let h=0;h<c.count;h++)c.setXY(h,(l%na+.01+.98*c.getX(h))/na,(Math.floor(l/na)+.992-.984*c.getY(h))/Wh);let u=new re({uniforms:{atlas:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D atlas;void main(){vec3 c=texture2D(atlas,st).rgb;gl_FragColor=vec4(smoothstep(.18,.91,c)*vec3(1.,.94,.92),1.);}"});o(a,u,0,6,.372),o(a,u,0,6,-.372).rotation.y=Math.PI}function Tm(i,t,e){let n=i.toNonIndexed(),s=n.attributes.position,r=new Float32Array(s.count*3),o=new N,a=new N,c=new N;for(let l=0;l<s.count;l+=3){o.fromBufferAttribute(s,l),a.fromBufferAttribute(s,l+1).sub(o),c.fromBufferAttribute(s,l+2).sub(o);let u=a.cross(c),h=Math.hypot(u.x,u.z);if(h<1e-5||Math.abs(u.y)>h*.62)continue;let f=u.x/h,d=u.z/h,x=Math.round((o.x*f+o.z*d)*2),y=Math.abs(Math.sin(x*5.374+Math.round(f*24)*31.42)*491.37)%1;Math.abs(x+59)<3&&d>.95&&(y=.21);for(let m=l;m<l+3;m++)r[m*3]=s.getX(m)*d-s.getZ(m)*f,r[m*3+1]=s.getY(m)-51.95,r[m*3+2]=1+y}return n.setAttribute("facadeUV",new te(r,3)),t.uniforms.facades={value:e},t.vertexShader=`attribute vec3 facadeUV;varying vec3 building;
`+t.vertexShader.replace("u=uv;","u=uv;building=facadeUV;"),t.fragmentShader=`uniform sampler2D facades;varying vec3 building;
`+t.fragmentShader,n}var wm=`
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
`;var ns=!0,Wr,qr,Xr,ti=i=>document.querySelector(i),Os=(...i)=>new N(...i),mn=new ms,sn=new ze(48,1,.05,3300);var Ie,Wl,Xh,qh,Am=23,$e=()=>(Am=Am*16807%2147483647)/2147483647,is={value:0},Cm={value:Os(-1,.119,.08).normalize()};function Dn(i,t,e=0,n=0,s=0){let r=new zt(i,t);return r.position.set(e,n,s),mn.add(r),r}var yv=`
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*noise2(p)+.27*noise2(p*2.1)+.14*noise2(p*4.3)+.07*noise2(p*9.2)+.035*noise2(p*19.);}
`;function Ui(i,t){return new re({side:ye,uniforms:{t:is,sun:Cm,photo:{value:t}},vertexShader:`
 varying vec3 p;varying vec2 u;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float t;uniform vec3 sun;uniform sampler2D photo;varying vec3 p;varying vec2 u;
 ${yv}
 void main(){vec3 d=normalize(p-cameraPosition);float r=distance(d,sun);vec3 col;
 ${i}
 gl_FragColor=vec4(col,1.);}`})}var sa=Dn(new si(2600,48,28),Ui(`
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
`));function Rm(i,t=!1){return Ui(`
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
 ${t?"":wm}
 float fog=1.-exp(-dist*.0022);
 vec3 haze=mix(vec3(.55,.38,.55),vec3(1.,.59,.41),exp(-2.6*r));
 col=mix(col,haze,fog*${t?".90":".78"});
 col+=vec3(1.,.51,.22)*exp(-5.*r)*.52;
 `,i)}async function Em(i){let t=ns?i:Uint8Array.from(atob(i),e=>e.charCodeAt(0));return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function Im(i,t){let[e,n,s,r]=ns?await mm():JSON.parse(ti("#assets").textContent);ti("#assets")?.remove();let o=new On;Xr=await o.loadAsync(ns?"facade.webp":"data:image/png;base64,"+ti("#facadeData").textContent),Xr.flipY=!1,Xr.anisotropy=4,ti("#facadeData")?.remove(),qr=await o.loadAsync(ns?"street.webp":"data:image/webp;base64,"+ti("#streetData").textContent),qr.flipY=!1,qr.anisotropy=8,ti("#streetData")?.remove(),Wr=await o.loadAsync(ns?"detail.webp":"data:image/webp;base64,"+ti("#detailData").textContent),Wr.flipY=!1,Wr.anisotropy=8,ti("#detailData")?.remove(),ym(mn,Wr,Xr),vm(mn),i&&await i(await o.loadAsync(ns?r:"data:image/png;base64,"+r));for(let c=0;c<e.length;c+=10)await Promise.all(e.slice(c,c+10).map(async([l,u,h])=>{ns&&(ti("#loading").textContent="\u8857\u4E26\u307F\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u3000"+Math.round(c/e.length*100)+"%");let f=new he,d=new gr(new Float32Array(await Em(l)),5);f.setAttribute("position",new gs(d,3,0)),f.setAttribute("uv",new gs(d,2,3)),f.setIndex(new te(new Uint32Array(await Em(u)),1));let x=h?ns?await gm(o,h):await o.loadAsync("data:image/webp;base64,"+h):null;x&&(x.flipY=!1),t?.(f);let y=Rm(x),m=Xr?Tm(f,y,Xr):f;qr&&bm(m,y,qr),Wr&&_m(m,y,Wr),Dn(m,y)}));{Ie=xm();let c=new Ei(16772306,1.12);c.position.set(3,5,4);let l=new Ei(11258623,1.23);l.position.set(1,2,-4),mn.add(c,l)}mn.add(Ie),Ie.position.set(65,112.988,22),Ie.rotation.y=2.85,Wl=Ie.getObjectByName("head"),Xh=Ie.getObjectByName("tail_01"),qh=Ie.getObjectByName("ear_l"),Ie.userData.animate||Ie.traverse(c=>{if(c.isMesh){if(c.material.side=ye,c.material.roughness=.86,c.material.name==="M_Akita_Leather"&&(c.visible=!1),c.material.name==="M_Akita_Dark"){c.material.color.set(1511450),c.material.roughness=.48;return}c.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.62;outgoingLight+=vec3(1.,.42,.105)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*.46;
 #include <opaque_fragment>`)}}});let a=new Ei(16760180,4);a.position.copy(Cm.value).y=.45,mn.add(a,new Ms(16768731,6377364,1.4))}function Pm(i){let t=[];for(let o=0;o<3200;o++){let a=$e()*6.283,c=(i?570:475)+$e()*1100,l=14+$e()**4*120+$e()**24*90;t.push(new ce(12+$e()*34,l,12+$e()*30).translate(Math.sin(a)*c,48+l/2,Math.cos(a)*c))}Dn(tn(t),Rm(null,!0)),Dn(new ce(3e3,.5,3e3),i||Ui(`
 float glint=exp(-abs(d.z-.08)*6.)*fb(p.xz*vec2(1.6,.25));
 col=vec3(.095,.10,.18)+vec3(.56,.26,.12)*glint+noise2(p.xz*4.)*.045;
 col=mix(col,vec3(.65,.38,.44),1.-exp(-.002*length(p-cameraPosition)));
 `),0,51.7);let e=[];for(let[o,a,c,l,u]of[[.8,-.4,66.5,6,38],[-1.2,.9,-31.5,5.6,36],[8.3,-17.8,4,5.2,15],[26.7,3,94,5,15],[-7.6,18.5,8,6.2,16],[-27.5,-1.2,84,5.2,15]])for(let h=0;h<u;h++)e.push(new ce(.55,.015,l).translate((h-(u-1)/2)*1.1,0,0).rotateY(-c*Math.PI/180).translate(o,51.98,a));if(Dn(tn(e),Ui("col=vec3(.66,.55,.56)*(.71+.29*noise2(p.xz*12.));")),i)return;Dn(new ce(14,1.6,20),Ui(`
 float shadow=smoothstep(.19,.49,length((p.xz-vec2(65.,22.))*vec2(.54,1.)));
 col=(vec3(.135,.12,.19)+fb(p.xz*12.)*.12+noise2(p.xz*160.)*.04)*(.33+.67*shadow);
 col+=vec3(.38,.16,.06)*exp(-abs(p.x-64.)*2.);
 vec2 local=mat2(-.958,.287,-.287,-.958)*(p.xz-vec2(65.,22.));
 float pad=length(vec2(min(abs(local.x-.395),abs(local.x+.095))*.66,abs(abs(local.y)-.155)));
 col*=.15+.85*smoothstep(.01,.124,pad);
 `),71,112.2,22);let n=[];for(let o=0;o<5200;o++){let a=64+$e()*5,c=16+$e()*12,l=.04+$e()**3*.38;Math.abs(c-22)<.6&&a<66||n.push(a,113,c,a+.017,113,c+.012,a-.14*l,113+l,c+$e()*.15)}let s=new he;s.setAttribute("position",new $t(n,3));let r=Ui("col=mix(vec3(.08,.07,.15),vec3(1.,.56,.20),smoothstep(113.,113.42,p.y));");r.vertexShader=r.vertexShader.replace("u=uv;","p.z+=.18*(p.y-113.)*sin(t*2.+p.x+p.z*3.);u=uv;").replace("varying vec3","uniform float t;varying vec3"),Dn(s,r)}var _v=!0;var li,ia,Yr=(i,t,e)=>{let n=ti("#"+i);n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+t+'"/></svg>',e&&n.setAttribute("aria-label",e)};function Dm(){if(!li){li=new AudioContext,ia=li.createGain(),ia.gain.value=0,ia.connect(li.destination);for(let[t,e]of[110,164.81,220.4,246.94,329.63,440,493.88,659.25].entries()){let n=li.createOscillator(),s=li.createGain(),r=li.createOscillator(),o=li.createGain();n.frequency.value=e,r.frequency.value=(t+1)/48,o.gain.value=s.gain.value=.038/(1+t*.45),r.connect(o).connect(s.gain),n.connect(s).connect(ia),r.start(),n.start()}}let i=ti("#sound").getAttribute("aria-label")==="\u97F3\u3092\u51FA\u3059";ia.gain.setTargetAtTime(i?.68:0,li.currentTime,.3),_v||li.suspend(),Yr("sound","M3 9h4l5-4v14l-5-4H3z "+(i?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 10l5 5m0-5-5 5"),i?"\u6D88\u97F3":"\u97F3\u3092\u51FA\u3059")}function Lm(i,t){Sm(mn,qr,i);let e=u=>new Jt({color:u});function n(u,h,f,d,x,y,m,g,S="#1f1e39",M=!1){let p=document.createElement("canvas");p.width=1024,p.height=512;let _=!M;_&&(p.height=Math.round(1024*y/x));let T=p.getContext("2d");if(T.fillStyle=S,T.fillRect(0,0,1024,p.height),M){let v=T.createLinearGradient(0,0,0,512);v.addColorStop(0,"#433476"),v.addColorStop(.67,"#f47787"),v.addColorStop(1,"#ffa55d"),T.fillStyle=v,T.fillRect(0,0,1024,512),T.fillStyle="#ffdc99",T.beginPath(),T.arc(520,323,186,0,7),T.fill(),T.fillStyle="#29254b";for(let b=0;b<1024;b+=16)T.fillRect(b,390-$e()**4*150,17,300);for(let b=0;b<512;b+=5)T.fillStyle="#14143244",T.fillRect(0,b,1024,2)}if(T.textAlign="center",T.textBaseline="middle",T.fillStyle=g,T.font="bold "+(M?80:Math.min(370,1540/m.length))+"px sans-serif",_){let v=Math.min(p.height*.57,1600/m.length);T.font="600 "+v+"px sans-serif",T.shadowBlur=7,T.shadowColor=g,T.fillText(m,512,p.height*.53,944),T.shadowBlur=0,T.fillStyle="#ffefd44d",T.fillRect(0,1,1024,3),T.fillRect(0,p.height-4,1024,2)}else T.fillText(m,512,M?75:256,950);let w=new qe(p);w.colorSpace=de,_&&(w.anisotropy=4);let A=Dn(new oe(x,y),new Jt({map:w}),u,h,f);A.rotation.y=d,t&&(A.updateMatrixWorld(),t.push(A))}let s=[],r=[],o=[];for(let[u,h]of[[-18,-19],[-11,-23],[21,-14],[30,-6],[30,12],[16,20],[8,26],[-21,15],[-34,6],[-32,-11],[-24,-18],[-35,18]]){s.push(new Ye(.075,.14,6,8).translate(u,55,h)),o.push(new si(.23,8,6).translate(u,58,h));let f=u*1.22,d=h*1.22;i?.push([u,h,.16],[f,d,.32]),s.push(new Ye(.16,.32,5,7).translate(f,54.5,d));for(let x=0;x<24;x++)r.push(new ys(.55+$e(),1).translate(f+$e()*3-1.5,56+$e()*2,d+$e()*3-1.5))}Dn(tn(r),Ui("col=mix(vec3(.06,.065,.12),vec3(.36,.28,.19),smoothstep(55.,60.,p.y)*fb(p.xz*4.));")),Dn(tn(s),e(2957876)),Dn(tn(o),e(16765561));let a=[];for(let u=0;u<950;u++)a.push($e()*24-12,$e()*11,$e()*24-12);let c=new he;c.setAttribute("position",new $t(a,3));let l=new xo(c,new re({uniforms:{t:is},transparent:!0,depthWrite:!1,blending:bs,vertexShader:`uniform float t;varying float lum;void main(){
 vec3 p=position;lum=.46+.37*sin(t*1.7+p.x*44.);
 p.y=mod(p.y+.21*t,11.);p.z+=.55*sin(t*.7+p.x);p.x+=.22*cos(t+p.z);
 vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(35./(-q.z),2.,13.);}`,fragmentShader:"varying float lum;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.59,.2,lum*pow(max(0.,1.-r*2.),2.));}"}));return l.position.set(65,112,22),mn.add(l),l}var Ue,Sn,ks=!1,di=!1,nf,ss,Kh,hi=!1,Ni=!1,Kt=i=>document.querySelector(i),ha=le.clamp,Xl=Kt("#view"),Nm=[],Yh=new To,Yl=new Set,fa=[],Jh=[],vv=Array.from({length:20},(i,t)=>[Math.cos(t*Math.PI/10),Math.sin(t*Math.PI/10)]),jt=Kt("#map").getContext("2d"),Gs=document.createElement("canvas"),it={x:0,z:0,yaw:0,pitch:.22,zoom:4.4,heading:0,step:0,pace:0},oa,aa,Vs,Fm,Hn=!1,Kr=0,Zl=!1,ui,ra,ca=0,la=0,Zh=[],ei=!1,Fi=!1,$h=!0,Jr=!0,ni=51.95;function Mv(i){let t=Gs.width=Gs.height=i.image.width,e=Gs.getContext("2d");e.drawImage(i.image,0,0);let n=e.getImageData(0,0,t,t);oa=new Uint8Array(t*t);for(let r=0;r<oa.length;r++){let o=r*4,a=n.data[o],c=n.data[o+1];oa[r]=a,n.data[o]=a?95:c?30:54,n.data[o+1]=a?84:c?30:50,n.data[o+2]=a?118:c?59:84}e.putImageData(n,0,0),e.scale(t/4096,t/4096),i.flipY=!1;let s=Ui(`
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
 `,i);Pm(s),Fm=Lm(fa,Nm);for(let[r,o,a]of fa)e.fillStyle="#e8a971",e.beginPath(),e.arc(2048+r*4,2048+o*4,3,0,7),e.fill();Vs=Dn(new oe(2.2,1.12),new re({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 a; void main(){a=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 a;void main(){gl_FragColor=vec4(.035,.02,.07,.72*(1.-smoothstep(.05,.49,length(a))));}"})),Vs.rotation.x=-Math.PI/2}function jh(i,t){if(i*i+t*t>450*450)return!0;let e=Gs.width;if(oa[Math.round(e*(.5+t/1024))*e+Math.round(e*(.5+i/1024))])return!0;for(let[n,s,r]of fa)if((n-i)**2+(s-t)**2<r*r)return!0;return!1}function ua(i,t,e=.76){if(jh(i,t))return!1;for(let[n,s]of vv)if(jh(i+e*n,t+e*s))return!1;for(let[n,s,r]of fa)if((i-n)**2+(t-s)**2<(e+r)**2)return!1;return!0}function Um(i,t){let e=Math.ceil(Math.hypot(i,t)/.095);for(let n=0;n<e;n++)ua(it.x+i/e,it.z)&&(it.x+=i/e),ua(it.x,it.z+t/e)&&(it.z+=t/e)}function da(i=0){if(Ue?.close(),Sn?.reset(),di=!1,Object.assign(it,{x:6.3,z:14.2,yaw:-.23,pitch:.065,zoom:4.7,heading:Math.PI/2+.37,step:0,pace:0}),it.orbit=0,nf.reset(),Ws(),Jr=!0,i){let[,t,e,n,s,r]=Go[i],o=s==="\u5C4B\u4E0A",a=s==="\u30DB\u30FC\u30E0";Object.assign(it,{x:t,z:e,yaw:n,heading:Math.PI/2-n,pitch:r?.13:o?.4:i===5||i===6?-.24:-.07,y:r??(o||a?ss.floor(t,e,270):0)})}}var fi=Mp(i=>{i!==null?(da(i),Hs(0,0,0),zs(!1)):Ws(),Kr=0});function ql(){Ws(),fi.open()}function Zr(i){i===-1||i===_l.length?da(i===-1?10:7):(Ws(),Sn.reset(),di=!1,Ue.enter(i,it)),Hs(0,0,0),Jr=!0,Kr=0}function Bm(){let i=Ue.current?.f.n;if(i===14&&it.z<-8&&Math.abs(it.x)<4)return"45F\u3078";if(i===45&&it.z<-6)return"46F\u3078";if(i===46&&it.z<-7)return"\u5C4B\u4E0A\u3078"}function Om(){if(!(Hn||fi.active||Ue.current?.pod?.visible))if(Ue.current){Ws();let i=Bm();if(i==="45F\u3078"){Ue.current.timer=0,Ue.current.pod.visible=!0;return}if(i==="46F\u3078"){Zr(52);return}if(i==="\u5C4B\u4E0A\u3078"){Zr(_l.length);return}fi.elevator(_l,Ue.current.index,Zr)}else Pr(it)?(da(Pr(it)[0]),Hs(0,0,0)):No(it)&&Zr(it.y>218?52:7)}function zm(){let i=Ue.current,t=Kt("#square");t.hidden=!i&&!No(it)&&!Pr(it),document.querySelector("main").classList.toggle("indoor",!!i);let e=Fi?"L1\u3000":matchMedia("(pointer:coarse)").matches?"":"F\u3000";if(i){Ue.mini(jt,it),Kt("#where").textContent=i.f.label+"\u3000"+i.f.name,Kt("#ride").hidden=!0,Kt("#jump").hidden=!1,Kt("#jump").textContent="\u30B8\u30E3\u30F3\u30D7",Kt("#hint").textContent="",t.textContent=e+(Bm()||"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC"),i.pod?.visible&&(t.hidden=!0,Kt("#hint").textContent="TRANSITION POD\u3000\u2191\u300045F");return}t.hidden||(t.textContent=e+(Pr(it)?.[1]??(it.y>218?"46F\u306B\u5165\u308B":"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2\u306B\u5165\u308B")));let{x:n,z:s}=it;jt.clearRect(0,0,360,360),jt.save(),jt.translate(180,180),jt.scale(.69,.69),jt.drawImage(Gs,-2048-n*4,-2048-s*4,4096,4096),jt.lineWidth=3,jt.strokeStyle="#ffd198",jt.beginPath(),jt.arc(-4*n,-4*s,14,0,Math.PI*2),jt.stroke(),jt.strokeStyle="#ffab82",jt.beginPath(),jt.arc(-4*n,-4*s,1800,0,Math.PI*2),jt.stroke(),jt.restore(),jt.save(),jt.translate(180,180),jt.rotate(km());let r=jt.createLinearGradient(0,0,0,-140);r.addColorStop(0,"#ffbf7888"),r.addColorStop(1,"#ffbf7800"),jt.fillStyle=r,jt.beginPath(),jt.moveTo(0,0),jt.lineTo(-96,-140),jt.lineTo(96,-140),jt.fill(),jt.fillStyle="#ffc28e",jt.strokeStyle="#211b31",jt.lineWidth=3,jt.beginPath();for(let y of[[0,-24],[18,18],[0,12],[-18,18]])jt.lineTo(...y);jt.closePath(),jt.fill(),jt.stroke(),jt.restore(),jt.fillStyle="#fff",jt.font="bold 25px system-ui",jt.fillText("N",170,35);let o=Math.hypot(n,s);Kt("#where").textContent=o<24?"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":"\u4EA4\u5DEE\u70B9\u307E\u3067 "+Math.round(o)+" m";let a=Fi?"\xD7":"Space",c=Fi?"\u25CB":"C",l=window.matchMedia("(pointer:coarse),(max-width:720px)").matches&&!Fi,u=l?"\u30B8\u30E3\u30F3\u30D7":a,h=l?"\u96E2\u3059":c,f=Math.round(it.y)+" m",d={climb:"\u58C1\u767B\u308A\u3000"+f+"\u3000"+u+" \u3067\u4E0A\u3078",mantle:"\u4E57\u308A\u8D8A\u3048\u4E2D",glide:"\u6ED1\u7A7A\u3000"+f+"\u3000"+(l?"\u5DE6\u53F3\u3067\u65CB\u56DE":h+" \u3067\u9589\u3058\u308B"),air:f+"\u3000"+(l?"\u6ED1\u7A7A\u30DC\u30BF\u30F3":Fi?"\u25B3":a)+" \u3067\u6ED1\u7A7A",walk:it.y>.1?"\u5C4B\u4E0A\u3000"+f+(it.brake?"\u3000\u79FB\u52D5\u3092\u4E00\u5EA6\u96E2\u3059":"\u3000\u7E01\u304B\u3089\u30B8\u30E3\u30F3\u30D7"):""};if(Kt("#hint").textContent=o>445?"\u6563\u6B69\u30A8\u30EA\u30A2\u306E\u7AEF\u3067\u3059":d[it.mode],No(it)&&it.y>218){let y=it.x-160.1,m=it.z-128.3,g=.924*y-.383*m,S=.383*y+.924*m;Kt("#hint").textContent=g<-6&&S<-12?"SKY EDGE":g<-10&&S>2?"GEO COMPASS":S<-11&&S>-15&&g>-1.6&&g<8.3?"CLOUD HAMMOCK":"SKY STAGE\u3000\u5C4B\u4E0A 229 m"}let x=pp(it);x&&(Kt("#where").textContent=x,Kt("#hint").textContent="\u7B2C\u2161\u671F\u3000\u5B8C\u6210\u4E88\u60F3"+(it.y>0?"\u3000"+f:"")),Sn.hud(it,Fi),document.querySelector("main").classList.toggle("passenger",Sn.riding||Sn.waiting),Kt("#jump").hidden=it.mode==="glide",Kt("#jump").textContent=it.mode==="air"?"\u6ED1\u7A7A":it.mode==="climb"?"\u4E0A\u3078":"\u30B8\u30E3\u30F3\u30D7",Kt("#drop").textContent=it.mode==="glide"?"\u9589\u3058\u308B":"\u96E2\u3059"}function Hs(i,t,e,n=0){let s=it.mode==="climb",r=it.mode==="glide",o=it.mode==="air",a=Math.hypot(t,e,s?n:0)/Math.max(1e-4,i);if(a>.05&&!s&&it.mode!=="mantle"){let f=Math.atan2(-e,t)-it.heading;it.heading+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-18*i))}it.pace=le.damp(it.pace,o||r?0:Math.min(a/2.6,1),15,i);let c=is.value,l=it.pace;it.step+=i*(6.8+a*1.48)*l;let u=it.normal;if(Ie.position.set(it.x,ni+it.y-.003+.024*l*Math.abs(Math.sin(it.step)),it.z),Ie.rotation.set(it.bank,it.heading,r?-.08:o?Math.atan(it.vy*.04):0,"YZX"),s||it.mode==="mantle"){let f=Os(0,1,0),d=f.clone().multiplyScalar(Math.cos(it.gripAngle)).addScaledVector(Os(u.z,0,-u.x),Math.sin(it.gripAngle)),x=new Cn().setFromRotationMatrix(new Ft().makeBasis(d,u,d.clone().cross(u)));if(s){Yh.set(Ie.position,u.clone().negate()),Yh.far=.76;let y=Yh.intersectObjects(Nm,!1)[0];Ie.position.addScaledVector(u,.03-(y?.distance??.76))}else x.slerp(Ie.quaternion,le.smoothstep(it.ledge.t,0,.68));Ie.quaternion.copy(x)}Kh.visible=r;for(let[f,d,x,y]of Jh){let m=it.step+y,g=Math.max(0,Math.sin(m));f.rotation.z=l*(.52*Math.cos(m)+.28*g),d.rotation.z=-.65*l*g,(o||r)&&(f.rotation.z=f.name.startsWith("f")?.68:-.72,d.rotation.z=r?-.18:-.46),x.rotation.z=-f.rotation.z-d.rotation.z}Wl.rotation.y=.14*Math.sin(c*.97)*(1-l),Wl.rotation.z=.055*Math.sin(2*c)+.04*l*Math.cos(it.step*2),Xh.rotation.x=.25*Math.sin(3*c+it.step*.5),qh.rotation.x=.13*Math.sin(c*3)**9,Ie.userData.animate?.(c,l);let h=Ue.current?0:Sn.riding?it.y:ss.floor(it.x,it.z,it.y+.18);Vs.visible=!s&&it.mode!=="mantle"&&it.y-h<4,Vs.position.set(it.x,ni+h+.046,it.z),Vs.rotation.z=it.heading,Ue.current&&(Ie.position.y-=ni,Vs.position.y-=ni),Fm.position.set(it.x,ni+it.y,it.z)}function km(){let{yaw:i,mode:t}=it,e=i+it.orbit;if(t==="climb"){let n=Math.atan2(-it.normal.x,it.normal.z);e=n+ha(Math.atan2(Math.sin(e-n),Math.cos(e-n)),-1.28,1.28)}return e}function Qh(){if(!(it.mode!=="walk"||Hn)){if(Sn.riding){ks=!0;return}di=!di,di&&(it.portraitAngle=it.heading+.51)}}function tf(){if(Ue.current){Ue.camera(sn,it,di);return}if(Sn.camera(sn,sa))return;if(di&&it.mode==="walk"){let p=it.portraitAngle,_=Ie.localToWorld(Os(.19,.71,0)),T=Os(Math.cos(p),.145,-Math.sin(p)).normalize(),w=ss.cast(_.x,_.y-ni,_.z,T.x,T.y,T.z,2.27);sn.position.copy(_).addScaledVector(T,w?Math.max(.24,w.distance-.11):2.16),sn.lookAt(_),sa.position.copy(sn.position);return}let{pitch:i,x:t,y:e,z:n,zoom:s,mode:r}=it,o=km(),a=Math.sin(o),c=-Math.cos(o),l=r==="climb",u=r==="glide",h=e+(l?.45:u?.72:1.16+Math.min(.24,s*.052)),f=Math.max(0,-.07-i),d=(s+(u?2.7:0))*Math.cos(Math.max(-.07,i)),x=d*Math.tan(Math.max(-.07,i))+(l?.52:u?.94:1.18-(h-e)),y=Os(-a*d,x,-c*d),m=y.length();y.normalize();let g=ss.cast(t,h,n,y.x,y.y,y.z,m+.25),S=g?Math.max(.12,g.distance-.27):m;if(e<6)for(let[p,_,T]of fa){let w=(p-t)*y.x+(_-n)*y.z;w>0&&w<S&&Math.hypot(t+w*y.x-p,n+w*y.z-_)<T+.17&&(S=Math.max(.25,w-T-.2))}let M=Math.max(0,2.25-S);sn.position.set(t+y.x*S,ni+Math.max(e+.38,h+y.y*S+M),n+y.z*S),sn.lookAt(t,ni+h-M*.45,n),f>0&&sn.rotateX(f),sa.position.copy(sn.position)}function Vm(i,t){if(di){it.portraitAngle+=i;return}if(it.yaw+=i,it.mode==="climb"){let e=Math.atan2(-it.normal.x,it.normal.z);it.yaw=e+ha(Math.atan2(Math.sin(it.yaw-e),Math.cos(it.yaw-e)),-1.28,1.28)}it.pitch=ha(it.pitch+t,-.48,1.04)}function Ws(){ks=hi=Ni=!1,Yl.clear(),ra=ui=null,ca=la=0,Zl=!1,ei=!0,Kt("#stick i").style.transform="",Kt("#dash").classList.remove("active")}function zs(i){Hn=i,Ws(),Kt("#menu").hidden=!Hn,Kr=0,Hn||(Jr=!0)}function ef(i){Fi=i,Kt("nav").innerHTML=i?"<kbd>L</kbd>\u79FB\u52D5 <kbd>R</kbd>\u8996\u70B9 <kbd>\u25A1</kbd>\u30C0\u30C3\u30B7\u30E5 <kbd>\xD7</kbd>\u8DF3\u3076 <kbd>\u25B3</kbd>\u6ED1\u7A7A <kbd>\u25CB</kbd>\u96E2\u3059 <kbd>Create</kbd>\u79FB\u52D5\u5148":"<kbd>WASD</kbd>\u79FB\u52D5 <kbd>Shift</kbd>\u8D70\u308B <kbd>Space</kbd>\u8DF3\u3076\u30FB\u6ED1\u7A7A <kbd>C</kbd>\u96E2\u3059 <kbd>Esc</kbd>\u4F11\u61A9"}function Gm(i){let t=Array.from(navigator.getGamepads?.()||[]).find(M=>M?.mapping==="standard"),e=M=>{let p=t?.axes[M]||0;return Math.sign(p)*Math.max(0,Math.abs(p)-.17)/.83},n=M=>t?.buttons[M]?.value||0,s=Array.from({length:16},(M,p)=>n(p)>.5),r=e(1)<-.55||e(0)<-.55?-1:e(1)>.55||e(0)>.55?1:0,o=r!==Zh[16]?r:0,a=s.map((M,p)=>M&&!Zh[p]);if(Zh=[...s,r],!$h||document.hidden)return;if(!e(0)&&!e(1)&&!e(2)&&!e(3)&&n(7)<.1&&!s.some(Boolean)&&(ei=!1),!ei&&(e(0)||e(1)||e(2)||e(3)||a.some(Boolean))&&!Fi&&ef(!0),fi.active){if(!ei){let M=a[12]||a[14]?-1:a[13]||a[15]?1:o;fi.input(a[8]||a[9]?"cancel":a[1]?"back":M||(a[0]?"choose":0))}return}if(!ei&&a[8]){ql();return}if(!ei&&a[9]){zs(!Hn);return}if(Hn)return;!ei&&a[11]&&Qh(),ei||(hi||=it.mode==="air"?a[3]:a[0],Ni||=a[1]);let c=(...M)=>Number(M.some(p=>Yl.has(p))),l=M=>ei?0:e(M),u=ca+c("KeyD","ArrowRight")-c("KeyA","ArrowLeft")+l(0),h=la+c("KeyW","ArrowUp")-c("KeyS","ArrowDown")-l(1);(u||h||hi||it.mode!=="walk")&&(di=!1),Vm((c("KeyE")-c("KeyQ")+l(2))*i*2.1,-l(3)*i*1.35);let f=2.8+5.7*(Zl||c("ShiftLeft","ShiftRight")?1:ei?0:Math.max(n(7),n(2),n(10))),{x:d,z:x,y}=it,m=ks||!ei&&a[4];if(ks=!1,m&&(Ue.current||No(it)||Pr(it))){Om();return}if(Ue.current){if(Ue.current.timer>=1.65){Zr(51);return}Ue.move(it,i,u,h,f,hi),ks=hi=Ni=!1,is.value+=i,Hs(i,it.x-d,it.z-x);return}let g=Sn.update(it,i,m,Ni,u,h);if(ks=!1,g){di=!1,hi=Ni=!1,is.value+=i,Hs(i,Sn.dx,Sn.dz,0);return}nf.update(i,u,h,f,hi,Ni),mp(it,ss),rp(it,d,x),Sn.separate(it,d,x),hi=Ni=!1;let S=it.mode==="climb"?ha((it.y-1)*.14,0,1.05):0;it.orbit=le.damp(it.orbit,S,5,i),is.value+=i,Hs(i,it.x-d,it.z-x,it.y-y)}function Hm(i){let t=Kr?Math.min(.085,(i-Kr)/1e3):0;Kr=i,Gm(t),(!Hn&&!fi.active||Jr)&&(tf(),zm(),aa.render(Ue.current?.room||mn,sn),Jr=!1),requestAnimationFrame(Hm)}function bv(){ef(!1),Kt("#square").onclick=Om,Kt("#portrait")&&(Yr("portrait","M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Kt("#portrait").onclick=Qh),Yr("home","M3 11L12 3l9 8M5 10v11h5v-7h4v7h5V10"),Yr("pause","M8 5v14M16 5v14"),Yr("sound","M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"),Kt("#home").onclick=ql,Kt("#sound").onclick=Dm,Kt("#pause").onclick=()=>zs(!0),Kt("#resume").onclick=()=>zs(!1),Kt("#restart").onclick=ql,Kt("#jump").onpointerdown=()=>{hi=!0},Kt("#drop").onpointerdown=()=>{Ni=!0},Kt("#dash").onclick=()=>{Kt("#dash").classList.toggle("active",Zl=!Zl)},window.onkeydown=t=>{if(!(t.metaKey||t.ctrlKey||t.altKey)){if(fi.active){let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Escape:"back",Enter:"choose",Space:"choose",KeyR:"cancel"}[t.code];e&&(t.preventDefault(),t.repeat||fi.input(e));return}if(t.code==="Escape"&&!t.repeat){zs(!Hn);return}if(!Hn){if(Fi&&ef(!1),t.code==="KeyV"&&!t.repeat){Qh();return}if(t.code==="KeyF"&&!t.repeat){ks=!0;return}if(t.code==="Space"){t.preventDefault(),t.repeat||(hi=!0);return}if(t.code==="KeyC"){t.repeat||(Ni=!0);return}if(t.code==="KeyR"&&!t.repeat){ql();return}t.code.startsWith("Arrow")&&t.preventDefault(),t.repeat||Yl.add(t.code)}}},window.onkeyup=t=>Yl.delete(t.code),window.onblur=()=>{$h=!1,fi.active&&fi.input("cancel"),zs(!0)},window.onfocus=()=>{$h=!0,Ws()},document.onvisibilitychange=()=>{document.hidden&&zs(!0)},Xl.onpointerdown=t=>{!Hn&&t.button===0&&(ui={id:t.pointerId,x:t.clientX,y:t.clientY})},Xl.onwheel=t=>{Hn||(it.zoom=ha(it.zoom+t.deltaY*.008,2.2,8))};function i(t){let e=Kt("#stick").getBoundingClientRect(),n=t.clientX-e.x-e.width/2,s=t.clientY-e.y-e.height/2,r=Math.max(30,Math.hypot(n,s));ca=n/r,la=-s/r,Kt("#stick i").style.transform="translate("+ca*30+"px,"+-la*30+"px)"}Kt("#stick").onpointerdown=t=>{ra=t.pointerId,i(t)},window.onpointermove=t=>{t.pointerId===ra&&i(t),ui?.id===t.pointerId&&(Vm((t.clientX-ui.x)*.005,(ui.y-t.clientY)*.004),ui.x=t.clientX,ui.y=t.clientY)},window.onpointercancel=window.onpointerup=t=>{ui?.id===t.pointerId&&(ui=null),ra===t.pointerId&&(ra=null,ca=la=0,Kt("#stick i").style.transform="")},Xl.onpointerleave=t=>{t.pointerType==="mouse"&&(ui=null)},window.onresize=()=>{let t=Math.min(devicePixelRatio,1600/innerWidth,1e3/innerHeight,matchMedia("(pointer:coarse)").matches?1.35:2);aa.setSize(innerWidth*t,innerHeight*t,!1),sn.aspect=innerWidth/innerHeight,sn.fov=sn.aspect<1?68:61,sn.updateProjectionMatrix(),Jr=!0},window.onresize()}async function Sv(){aa=new Do({canvas:Xl,antialias:!matchMedia("(pointer:coarse)").matches});let i=[];await Im(Mv,t=>{dp(t),i.push(t)}),Kt("#loading").textContent="\u7DDA\u8DEF\u3068\u5EFA\u7269\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026",Sn=yp(mn,i,Gs),gp(mn,i,ni,Gs,oa),cp(mn,i,is),ss=fm(i,ni),nf=dm(it,ss,Um,ua),Kh=pm(Ie);for(let[t,e]of[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]])Jh.push([...["upper","lower","paw"].map(n=>Ie.getObjectByName(t+"_"+n)),e]);if(Ue=lp(aa,mn,sa,Ie,Vs,ni),bv(),da(),Hs(0,0,0),!ua(it.x,it.z))throw Error("spawn obstructed");Kt("#loading").hidden=!0,typeof WALK_TEST<"u"&&(window.probe={tower:Ue,changeFloor:Zr,rail:Sn,state:it,clear:ua,move:Um,cam:sn,legs:Jh,reset:da,controls:Gm,camera:tf,wall:jh,geo:ss,wings:Kh,dog:Ie,draw:()=>{tf(),zm(),aa.render(Ue.current?.room||mn,sn)}}),requestAnimationFrame(Hm)}Sv().catch(i=>{console.error(i),Kt("#loading").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002WebGL 2 \u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"});})();
