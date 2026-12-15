(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ef=0,Su=1,Cf=2;var Tu=1,Rf=2,ii=3,In=0,Ke=1,we=2,Ai=0,cs=1,_s=2,wu=3,Au=4,If=5,Gi=100,Pf=101,Df=102,Lf=103,Uf=104,Nf=200,Ff=201,Bf=202,Of=203,Da=204,La=205,zf=206,kf=207,Vf=208,Gf=209,Hf=210,Wf=211,Xf=212,qf=213,Yf=214,hc=0,fc=1,dc=2,ls=3,pc=4,mc=5,gc=6,xc=7,Eu=0,Zf=1,Kf=2,Ei=0,Jf=1,$f=2,jf=3,Qf=4,td=5,ed=6,nd=7;var Cu=300,ys=301,vs=302,_c=303,yc=304,bo=306,Ua=1e3,Vi=1001,Na=1002,dn=1003,id=1004;var So=1005;var Hn=1006,vc=1007;var qi=1008;var Xn=1009,Ru=1010,Iu=1011,mr=1012,Mc=1013,Yi=1014,qn=1015,gr=1016,bc=1017,Sc=1018,xr=1020,Pu=35902,Du=35899,Lu=1021,Uu=1022,Un=1023,ir=1026,_r=1027,Tc=1028,wc=1029,Nu=1030,Ac=1031;var Ec=1033,To=33776,wo=33777,Ao=33778,Eo=33779,Cc=35840,Rc=35841,Ic=35842,Pc=35843,Dc=36196,Lc=37492,Uc=37496,Nc=37808,Fc=37809,Bc=37810,Oc=37811,zc=37812,kc=37813,Vc=37814,Gc=37815,Hc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,Kc=36492,Jc=36494,$c=36495,jc=36283,Qc=36284,tl=36285,el=36286;var io=2300,Fa=2301,Ia=2302,pu=2400,mu=2401,gu=2402;var sd=3200,rd=3201;var Fu=0,od=1,Ci="",ce="srgb",us="srgb-linear",so="linear",le="srgb";var as=7680;var xu=519,ad=512,cd=513,ld=514,Bu=515,ud=516,hd=517,fd=518,dd=519,Ba=35044;var Ou="300 es",Gn=2e3,ro=2001;var Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,Qr=Math.PI/180,sr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function Dm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lm(i,t,e){return i!==t?(e-i)/(t-i):0}function to(i,t,e){return(1-e)*i+e*t}function Um(i,t,e,n){return to(i,t,1-Math.exp(-e*n))}function Nm(i,t=1){return t-Math.abs(zu(i,t*2)-t)}function Fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zm(i,t){return i+Math.random()*(t-i)}function km(i){return i*(.5-Math.random())}function Vm(i){i!==void 0&&(jh=i);let t=jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gm(i){return i*Qr}function Hm(i){return i*sr}function Wm(i){return(i&i-1)===0&&i!==0}function Xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ym(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var re={DEG2RAD:Qr,RAD2DEG:sr,generateUUID:yi,clamp:Vt,euclideanModulo:zu,mapLinear:Dm,inverseLerp:Lm,lerp:to,damp:Um,pingpong:Nm,smoothstep:Fm,smootherstep:Bm,randInt:Om,randFloat:zm,randFloatSpread:km,seededRandom:Vm,degToRad:Gm,radToDeg:Hm,isPowerOfTwo:Wm,ceilPowerOfTwo:Xm,floorPowerOfTwo:qm,setQuaternionFromProperEuler:Ym,normalize:ae,denormalize:Vn},yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==x){let m=1-a,p=c*f+l*d+u*x+h*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),b=Math.atan2(T,p*v);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let g=a*v;if(c=c*m+f*g,l=l*m+d*g,u=u*m+x*g,h=h*m+_*g,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*d-l*f,t[e+1]=c*x+u*f+l*h-a*d,t[e+2]=l*x+u*d+a*f-c*h,t[e+3]=u*x-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new N,Qh=new Wn,Ht=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],g=s[7],T=s[2],b=s[5],w=s[8];return r[0]=o*_+a*v+c*T,r[3]=o*m+a*y+c*b,r[6]=o*p+a*g+c*w,r[1]=l*_+u*v+h*T,r[4]=l*m+u*y+h*b,r[7]=l*p+u*g+h*w,r[2]=f*_+d*v+x*T,r[5]=f*m+d*y+x*b,r[8]=f*p+d*g+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,x=e*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new Ht;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=rr("canvas");return i.style.display="block",i}var tf={};function or(i){i in tf||(tf[i]=!0,console.warn(i))}function md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ef=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:so,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ce},outputColorSpaceConfig:{drawingBufferColorSpace:ce}},[ce]:{primaries:t,whitePoint:n,transfer:le,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ce}}}),i}var Qt=Zm();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=rr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wl(s[o].image)):r.push(Wl(s[o]))}else r=Wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jm=0,Xl=new N,en=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Hn,o=qi,a=Un,c=Xn,l=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=yi(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Cu;en.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,g=(d+1)/2,T=(p+1)/2,b=(u+f)/4,w=(h+_)/4,R=(x+m)/4;return y>g&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=w/n):g>T?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=b/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Te=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),ca.subVectors(this.max,Yr),Vs.subVectors(t.a,Yr),Gs.subVectors(t.b,Yr),Hs.subVectors(t.c,Yr),Ni.subVectors(Gs,Vs),Fi.subVectors(Hs,Gs),is.subVectors(Vs,Hs);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return!ql(e,Vs,Gs,Hs,ca)||(e=[1,0,0,0,1,0,0,0,1],!ql(e,Vs,Gs,Hs,ca))?!1:(la.crossVectors(Ni,Fi),e=[la.x,la.y,la.z],ql(e,Vs,Gs,Hs,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new N,new N,new N,new N,new N,new N,new N,new N],On=new N,aa=new Te,Vs=new N,Gs=new N,Hs=new N,Ni=new N,Fi=new N,is=new N,Yr=new N,ca=new N,la=new N,ss=new N;function ql(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var $m=new Te,Zr=new N,Yl=new N,bi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Yl)),this.expandByPoint(Zr.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mi=new N,Zl=new N,ua=new N,Bi=new N,Kl=new N,ha=new N,Jl=new N,Hi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zl.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Zl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=Bi.dot(this.direction),c=-Bi.dot(ua),l=Bi.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zl).addScaledVector(ua,f),d}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){Kl.subVectors(e,t),ha.subVectors(n,t),Jl.crossVectors(Kl,ha);let o=this.direction.dot(Jl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(ha.crossVectors(Bi,ha));if(c<0)return null;let l=a*this.direction.dot(Kl.cross(Bi));if(l<0||c+l>o)return null;let u=-a*Bi.dot(Jl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,x=l*u,_=l*h;e[0]=f+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,x=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,_=a*h;e[0]=c*u,e[4]=x*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+x,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Oi.crossVectors(n,Mn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Oi.crossVectors(n,Mn)),Oi.normalize(),fa.crossVectors(Mn,Oi),s[0]=Oi.x,s[4]=fa.x,s[8]=Mn.x,s[1]=Oi.y,s[5]=fa.y,s[9]=Mn.y,s[2]=Oi.z,s[6]=fa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],g=n[11],T=n[15],b=s[0],w=s[4],R=s[8],M=s[12],S=s[1],C=s[5],E=s[9],L=s[13],A=s[2],U=s[6],P=s[10],B=s[14],O=s[3],V=s[7],X=s[11],K=s[15];return r[0]=o*b+a*S+c*A+l*O,r[4]=o*w+a*C+c*U+l*V,r[8]=o*R+a*E+c*P+l*X,r[12]=o*M+a*L+c*B+l*K,r[1]=u*b+h*S+f*A+d*O,r[5]=u*w+h*C+f*U+d*V,r[9]=u*R+h*E+f*P+d*X,r[13]=u*M+h*L+f*B+d*K,r[2]=x*b+_*S+m*A+p*O,r[6]=x*w+_*C+m*U+p*V,r[10]=x*R+_*E+m*P+p*X,r[14]=x*M+_*L+m*B+p*K,r[3]=v*b+y*S+g*A+T*O,r[7]=v*w+y*C+g*U+T*V,r[11]=v*R+y*E+g*P+T*X,r[15]=v*M+y*L+g*B+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],_=t[13],m=t[14],p=t[15],v=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,y=x*f*l-u*m*l-x*c*d+o*m*d+u*c*p-o*f*p,g=u*_*l-x*h*l+x*a*d-o*_*d-u*a*p+o*h*p,T=x*h*c-u*_*c-x*a*f+o*_*f+u*a*m-o*h*m,b=e*v+n*y+s*g+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(_*f*r-h*m*r-_*s*d+n*m*d+h*s*p-n*f*p)*w,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=y*w,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*p+e*f*p)*w,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=g*w,t[9]=(x*h*r-u*_*r-x*n*d+e*_*d+u*n*p-e*h*p)*w,t[10]=(o*_*r-x*a*r+x*n*l-e*_*l-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=T*w,t[13]=(u*_*s-x*h*s+x*n*f-e*_*f-u*n*m+e*h*m)*w,t[14]=(x*a*s-o*_*s-x*n*c+e*_*c+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,x=r*h,_=o*u,m=o*h,p=a*h,v=c*l,y=c*u,g=c*h,T=n.x,b=n.y,w=n.z;return s[0]=(1-(_+p))*T,s[1]=(d+g)*T,s[2]=(x-y)*T,s[3]=0,s[4]=(d-g)*b,s[5]=(1-(f+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(x+y)*w,s[9]=(m-v)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let l=1/r,u=1/o,h=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,_;if(c)x=r/(o-r),_=o*r/(o-r);else if(a===Gn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ro)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,_;if(c)x=1/(o-r),_=o/(o-r);else if(a===Gn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===ro)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new N,zn=new Bt,jm=new N(0,0,0),Qm=new N(1,1,1),Oi=new N,fa=new N,Mn=new N,sf=new Bt,rf=new Wn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,of=new N,Xs=new Wn,gi=new Bt,da=new N,Kr=new N,e0=new N,n0=new Wn,af=new N(1,0,0),cf=new N(0,1,0),lf=new N(0,0,1),uf={type:"added"},i0={type:"removed"},qs={type:"childadded",child:null},$l={type:"childremoved",child:null},Ze=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Sn,n=new Wn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Ht}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(af,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(af,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Kr,da,this.up):gi.lookAt(da,Kr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(gi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new N(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new N,xi=new N,jl=new N,_i=new N,Ys=new N,Zs=new N,hf=new N,Ql=new N,tu=new N,eu=new N,nu=new Ce,iu=new Ce,su=new Ce,tn=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),xi.subVectors(n,e),jl.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(xi),c=kn.dot(jl),l=xi.dot(xi),u=xi.dot(jl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(t,e),iu.fromBufferAttribute(t,n),su.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),xi.subVectors(t,e),kn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),kn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),Zs.subVectors(r,n),Ql.subVectors(t,n);let c=Ys.dot(Ql),l=Zs.dot(Ql);if(c<=0&&l<=0)return e.copy(n);tu.subVectors(t,s);let u=Ys.dot(tu),h=Zs.dot(tu);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ys,o);eu.subVectors(t,r);let d=Ys.dot(eu),x=Zs.dot(eu);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Zs,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return hf.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(hf,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function ru(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=zu(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ru(o,r,t+1/3),this.g=ru(o,r,t),this.b=ru(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ce){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ce){return Qt.workingToColorSpace(Qe.copy(this),t),Math.round(Vt(Qe.r*255,0,255))*65536+Math.round(Vt(Qe.g*255,0,255))*256+Math.round(Vt(Qe.b*255,0,255))}getHexString(t=ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=ce){Qt.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(pa);let n=to(zi.h,pa.h,e),s=to(zi.s,pa.s,e),r=to(zi.l,pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Dt;Dt.NAMES=gd;var s0=0,Si=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=cs,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jt=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new N,ma=new yt,r0=0,jt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ba,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ba&&(t.usage=this.usage),t}};var ao=class extends jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},o0=0,Rn=new Bt,ou=new Ze,Ks=new N,bn=new Te,Jr=new Te,Ge=new N,de=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?co:ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Te);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(bn.min,Jr.min),bn.expandByPoint(Ge),Ge.addVectors(bn.max,Jr.max),bn.expandByPoint(Ge)):(bn.expandByPoint(Jr.min),bn.expandByPoint(Jr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ge.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(t,l),Ge.add(Ks)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;let l=new N,u=new N,h=new N,f=new yt,d=new yt,x=new yt,_=new N,m=new N;function p(R,M,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),x.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(C),a[R].add(_),a[M].add(_),a[S].add(_),c[R].add(m),c[M].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,M=v.length;R<M;++R){let S=v[R],C=S.start,E=S.count;for(let L=C,A=C+E;L<A;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new N,g=new N,T=new N,b=new N;function w(R){T.fromBufferAttribute(s,R),b.copy(T);let M=a[R];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),g.crossVectors(b,M);let C=g.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,M=v.length;R<M;++R){let S=v[R],C=S.start,E=S.count;for(let L=C,A=C+E;L<A;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[x++]=l[d++]}return new jt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new Bt,rs=new Hi,ga=new bi,df=new N,xa=new N,_a=new N,ya=new N,au=new N,va=new N,pf=new N,Ma=new N,qt=class extends Ze{constructor(t=new de,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(au.fromBufferAttribute(h,t),o?va.addScaledVector(au,u):va.addScaledVector(au.sub(e),u))}e.add(va)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(ga.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ga,df)===null||rs.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(ff.copy(r).invert(),rs.copy(t.ray).applyMatrix4(ff),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=v,T=y;g<T;g+=3){let b=a.getX(g),w=a.getX(g+1),R=a.getX(g+2);s=ba(this,p,t,n,l,u,h,b,w,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),g=a.getX(m+2);s=ba(this,o,t,n,l,u,h,v,y,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let g=v,T=y;g<T;g+=3){let b=g,w=g+1,R=g+2;s=ba(this,p,t,n,l,u,h,b,w,R),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let v=m,y=m+1,g=m+2;s=ba(this,o,t,n,l,u,h,v,y,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function a0(i,t,e,n,s,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===In,a),c===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ma);return l<e.near||l>e.far?null:{distance:l,point:Ma.clone(),object:i}}function ba(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,xa),i.getVertexPosition(c,_a),i.getVertexPosition(l,ya);let u=a0(i,t,e,n,xa,_a,ya,pf);if(u){let h=new N;tn.getBarycoord(pf,xa,_a,ya,h),s&&(u.uv=tn.getInterpolatedAttribute(s,a,c,l,h,new yt)),r&&(u.uv1=tn.getInterpolatedAttribute(r,a,c,l,h,new yt)),o&&(u.normal=tn.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};tn.getNormal(xa,_a,ya,f.normal),u.face=f,u.barycoord=h}return u}var pe=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function x(_,m,p,v,y,g,T,b,w,R,M){let S=g/w,C=T/R,E=g/2,L=T/2,A=b/2,U=w+1,P=R+1,B=0,O=0,V=new N;for(let X=0;X<P;X++){let K=X*C-L;for(let at=0;at<U;at++){let ht=at*S-E;V[_]=ht*v,V[m]=K*y,V[p]=A,l.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[p]=b>0?1:-1,u.push(V.x,V.y,V.z),h.push(at/w),h.push(1-X/R),B+=1}}for(let X=0;X<R;X++)for(let K=0;K<w;K++){let at=f+K+U*X,ht=f+K+U*(X+1),gt=f+(K+1)+U*(X+1),xt=f+(K+1)+U*X;c.push(at,ht,xt),c.push(ht,gt,xt),O+=6}a.addGroup(d,O,M),d+=O,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function c0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var xd={clone:Ms,merge:sn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new N,mf=new yt,gf=new yt,He=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,mf,gf),e.subVectors(gf,mf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,$s=1,Va=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Js,$s,t,e);s.layers=this.layers,this.add(s);let r=new He(Js,$s,t,e);r.layers=this.layers,this.add(r);let o=new He(Js,$s,t,e);o.layers=this.layers,this.add(o);let a=new He(Js,$s,t,e);a.layers=this.layers,this.add(a);let c=new He(Js,$s,t,e);c.layers=this.layers,this.add(c);let l=new He(Js,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},uo=class extends en{constructor(t=[],e=ys,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Ai});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Hn),new Va(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ye=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var hs=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ur=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ba,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new N,fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ha=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,u=dn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=class extends jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new Bt,xf=new Bt,Sa=[],_f=new Te,f0=new Bt,$r=new qt,jr=new bi,ds=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,f0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Te),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),_f.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),jr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),xf.multiplyMatrices(n,js),$r.matrixWorld=xf,$r.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,Tc,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cu=new N,d0=new N,p0=new Ht,fn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cu.subVectors(n,e).cross(d0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p0.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new bi,m0=new yt(.5,.5),Ta=new N,fr=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],g=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,p-x,T-v).normalize(),s[1].setComponents(l+o,d+u,p+x,T+v).normalize(),s[2].setComponents(l+a,d+h,p+_,T+y).normalize(),s[3].setComponents(l-a,d-h,p-_,T-y).normalize(),n)s[4].setComponents(c,f,m,g).normalize(),s[5].setComponents(l-c,d-f,p-m,T-g).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-g).normalize(),e===Gn)s[5].setComponents(l+c,d+f,p+m,T+g).normalize();else if(e===ro)s[5].setComponents(c,f,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=m0.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wa=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yf=new Bt,_u=new Hi,wa=new bi,Aa=new N,ho=class extends Ze{constructor(t=new de,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;yf.copy(s).invert(),_u.copy(t.ray).applyMatrix4(yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,_=d;x<_;x++){let m=l.getX(x);Aa.fromBufferAttribute(h,m),vf(Aa,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,_=d;x<_;x++)Aa.fromBufferAttribute(h,x),vf(Aa,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vf(i,t,e,n,s,r,o){let a=_u.distanceSqToPoint(i);if(a<e){let c=new N;_u.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var We=class extends en{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fo=class extends en{constructor(t,e,n=Yi,s,r,o,a=dn,c=dn,l,u=ir,h=1){if(u!==ir&&u!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},po=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var nn=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,_=[],m=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function v(){let g=new N,T=new N,b=0,w=(e-t)/n;for(let R=0;R<=r;R++){let M=[],S=R/r,C=S*(e-t)+t;for(let E=0;E<=s;E++){let L=E/s,A=L*c+a,U=Math.sin(A),P=Math.cos(A);T.x=C*U,T.y=-S*n+m,T.z=C*P,h.push(T.x,T.y,T.z),g.set(U,w,P).normalize(),f.push(g.x,g.y,g.z),d.push(L,1-S),M.push(x++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let S=_[M][R],C=_[M+1][R],E=_[M+1][R+1],L=_[M][R+1];(t>0||M!==0)&&(u.push(S,C,L),b+=3),(e>0||M!==r-1)&&(u.push(C,E,L),b+=3)}l.addGroup(p,b,0),p+=b}function y(g){let T=x,b=new yt,w=new N,R=0,M=g===!0?t:e,S=g===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),x++;let C=x;for(let E=0;E<=s;E++){let A=E/s*c+a,U=Math.cos(A),P=Math.sin(A);w.x=M*P,w.y=m*S,w.z=M*U,h.push(w.x,w.y,w.z),f.push(0,S,0),b.x=U*.5+.5,b.y=P*.5*S+.5,d.push(b.x,b.y),x++}for(let E=0;E<s;E++){let L=T+E,A=C+E;g===!0?u.push(A,A+1,L):u.push(A+1,A,L),R+=3}l.addGroup(p,R,g===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xa=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new N,g=new N,T=new N;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],g),d(e[b+2],T),c(y,g,T,v)}function c(v,y,g,T){let b=T+1,w=[];for(let R=0;R<=b;R++){w[R]=[];let M=v.clone().lerp(g,R/b),S=y.clone().lerp(g,R/b),C=b-R;for(let E=0;E<=C;E++)E===0&&R===b?w[R][E]=M:w[R][E]=M.clone().lerp(S,E/C)}for(let R=0;R<b;R++)for(let M=0;M<2*(b-R)-1;M++){let S=Math.floor(M/2);M%2===0?(f(w[R][S+1]),f(w[R+1][S]),f(w[R][S])):(f(w[R][S+1]),f(w[R+1][S+1]),f(w[R+1][S]))}}function l(v){let y=new N;for(let g=0;g<r.length;g+=3)y.x=r[g+0],y.y=r[g+1],y.z=r[g+2],y.normalize().multiplyScalar(v),r[g+0]=y.x,r[g+1]=y.y,r[g+2]=y.z}function u(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let g=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(g,1-T)}x(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],g=o[v+2],T=o[v+4],b=Math.max(y,g,T),w=Math.min(y,g,T);b>.9&&w<.1&&(y<.2&&(o[v+0]+=1),g<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let g=v*3;y.x=t[g+0],y.y=t[g+1],y.z=t[g+2]}function x(){let v=new N,y=new N,g=new N,T=new N,b=new yt,w=new yt,R=new yt;for(let M=0,S=0;M<r.length;M+=9,S+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),g.set(r[M+6],r[M+7],r[M+8]),b.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),T.copy(v).add(y).add(g).divideScalar(3);let C=m(T);_(b,S+0,v,C),_(w,S+2,y,C),_(R,S+4,g,C)}}function _(v,y,g,T){T<0&&v.x===1&&(o[y]=v.x-1),g.x===0&&g.z===0&&(o[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new yt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Bt;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Vt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mo=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ea=new N,lu=new Gu,uu=new Gu,hu=new Gu,Ti=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ea.subVectors(s[0],s[1]).add(s[0]),l=Ea);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),lu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,_,m),uu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,_,m),hu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,_,m)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),uu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),hu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(lu.calc(c),uu.calc(c),hu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function g0(i,t){let e=1-i;return e*e*t}function x0(i,t){return 2*(1-i)*i*t}function _0(i,t){return i*i*t}function eo(i,t,e,n){return g0(i,t)+x0(i,e)+_0(i,n)}function y0(i,t){let e=1-i;return e*e*e*t}function v0(i,t){let e=1-i;return 3*e*e*i*t}function M0(i,t){return 3*(1-i)*i*i*t}function b0(i,t){return i*i*i*t}function no(i,t,e,n,s){return y0(i,t)+v0(i,e)+M0(i,n)+b0(i,s)}var Ya=class extends Dn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Dn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,s.x,r.x,o.x,a.x),no(t,s.y,r.y,o.y,a.y),no(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends Dn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Dn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Dn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ps=class extends Dn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,s.x,r.x,o.x),eo(t,s.y,r.y,o.y),eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Mf(a,c.x,l.x,u.x,h.x),Mf(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},S0=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:Ti,CubicBezierCurve:Ya,CubicBezierCurve3:Za,EllipseCurve:mo,LineCurve:Ka,LineCurve3:Ja,QuadraticBezierCurve:$a,QuadraticBezierCurve3:ps,SplineCurve:ja});var go=class i extends Xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var me=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],x=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let y=0;y<l;y++){let g=y*h-r;x.push(g,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,g=v+l*(p+1),T=v+1+l*(p+1),b=v+1+l*p;d.push(y,g,b),d.push(g,T,b)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ni=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let b=T/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(b+g,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=u[p][v+1],g=u[p][v],T=u[p+1][v],b=u[p+1][v+1];(p!==0||o>0)&&d.push(y,g,b),(p!==n-1||c<Math.PI)&&d.push(g,T,b)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dr=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let _=x/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,v=(s+1)*d+x;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ms=class i extends de{constructor(t=new ps(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new yt,u=new N,h=[],f=[],d=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),p()}function m(y){u=t.getPointAt(y/e,u);let g=o.normals[y],T=o.binormals[y];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,R=Math.sin(w),M=-Math.cos(w);c.x=M*g.x+R*T.x,c.y=M*g.y+R*T.y,c.z=M*g.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let g=1;g<=s;g++){let T=(s+1)*(y-1)+(g-1),b=(s+1)*y+(g-1),w=(s+1)*y+g,R=(s+1)*(y-1)+g;x.push(T,b,R),x.push(b,w,R)}}function v(){for(let y=0;y<=e;y++)for(let g=0;g<=s;g++)l.x=y/e,l.y=g/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new S0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var an=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xo=class extends an{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Qa=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function T0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:r=t,a=2*e-n;break;case gu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,c=2*n-e;break;case gu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),_=x*x,m=_*x,p=-f*m+2*f*_-f*x,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,y=(-1-d)*m+(1.5+d)*_+.5*x,g=d*m-d*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+v*o[l+T]+y*o[c+T]+g*o[h+T];return r}},nc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ic=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&T0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let _=e[h+x];if(_!==e[f+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Fa;var Wi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=io;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="color";var rc=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="number";var oc=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},_o=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=io;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},cc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_d=new cc,pr=class{constructor(t){this.manager=t!==void 0?t:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,lc=class extends pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Pa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Qs.get(o);h===void 0&&(h=[],Qs.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=rr("img");function c(){u(),e&&e(this);let h=Qs.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Qs.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),Pa.remove(`image:${t}`);let f=Qs.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}Qs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Ln=class extends pr{constructor(t){super(t)}load(t,e,n,s){let r=new en,o=new lc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},yo=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xs=class extends yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fu=new Bt,bf=new N,Sf=new N,yu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vo=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vu=class extends yu{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hu="\\[\\]\\.:\\/",w0=new RegExp("["+Hu+"]","g"),Wu="[^"+Hu+"]",A0="[^"+Hu.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Wu),C0=/(WCOD+)?/.source.replace("WCOD",A0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),P0=new RegExp("^"+E0+C0+R0+I0+"$"),D0=["material","materials","bones","map"],Mu=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=P0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Mu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var Tf=new Bt,Mo=class{constructor(t,e,n=0,s=1/0){this.ray=new Hi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(t,e=!0,n=[]){return bu(t,this,n,e),n.sort(wf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bu(t[s],this,n,e);return n.sort(wf),n}};function wf(i,t){return i.distance-t.distance}function bu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bu(r[o],t,e,!0)}}var Af=new N,Ra=new N,tr=new N,er=new N,du=new N,L0=new N,U0=new N,cn=class{constructor(t=new N,e=new N){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Af.subVectors(t,this.start),Ra.subVectors(this.end,this.start);let n=Ra.dot(Ra),r=Ra.dot(Af)/n;return e&&(r=Vt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=L0,n=U0){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;tr.subVectors(l,a),er.subVectors(u,c),du.subVectors(a,c);let h=tr.dot(tr),f=er.dot(er),d=er.dot(du);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Vt(o,0,1);else{let x=tr.dot(du);if(f<=s)o=0,r=Vt(-x/h,0,1);else{let _=tr.dot(er),m=h*f-_*_;m!==0?r=Vt((_*d-x*f)/m,0,1):r=0,o=(_*r+d)/f,o<0?(o=0,r=Vt(-x/h,0,1)):o>1&&(o=1,r=Vt((_-x)/h,0,1))}}return e.copy(a).add(tr.multiplyScalar(r)),n.copy(c).add(er.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Xu(i,t,e,n){let s=N0(n);switch(e){case Lu:return i*t;case Tc:return i*t/s.components*s.byteLength;case wc:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Ec:return i*t*4/s.components*s.byteLength;case To:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Pc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kc:case Jc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(i){switch(i){case Xn:case Ru:return{byteLength:1,components:1};case mr:case Iu:case gr:return{byteLength:2,components:1};case bc:case Sc:return{byteLength:2,components:4};case Yi:case Mc:case qn:return{byteLength:4,components:1};case Pu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function z0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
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
#endif`,Z0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,zg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,o1=`#define NORMAL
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
}`,a1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,l1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,f1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:k0,alphahash_pars_fragment:V0,alphamap_fragment:G0,alphamap_pars_fragment:H0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:q0,aomap_pars_fragment:Y0,batching_pars_vertex:Z0,batching_vertex:K0,begin_vertex:J0,beginnormal_vertex:$0,bsdfs:j0,iridescence_fragment:Q0,bumpmap_pars_fragment:tg,clipping_planes_fragment:eg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:og,color_pars_vertex:ag,color_vertex:cg,common:lg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:hg,displacementmap_pars_vertex:fg,displacementmap_vertex:dg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:xg,envmap_fragment:_g,envmap_common_pars_fragment:yg,envmap_pars_fragment:vg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:bg,fog_vertex:Sg,fog_pars_vertex:Tg,fog_fragment:wg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Bg,lights_physical_pars_fragment:Og,lights_fragment_begin:zg,lights_fragment_maps:kg,lights_fragment_end:Vg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:$g,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:tx,morphtarget_pars_vertex:ex,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ox,normal_vertex:ax,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:hx,iridescence_pars_fragment:fx,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:xx,dithering_pars_fragment:_x,roughnessmap_fragment:yx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:bx,shadowmap_vertex:Sx,shadowmask_pars_fragment:Tx,skinbase_vertex:wx,skinning_pars_vertex:Ax,skinning_vertex:Ex,skinnormal_vertex:Cx,specularmap_fragment:Rx,specularmap_pars_fragment:Ix,tonemapping_fragment:Px,tonemapping_pars_fragment:Dx,transmission_fragment:Lx,transmission_pars_fragment:Ux,uv_pars_fragment:Nx,uv_pars_vertex:Fx,uv_vertex:Bx,worldpos_vertex:Ox,background_vert:zx,background_frag:kx,backgroundCube_vert:Vx,backgroundCube_frag:Gx,cube_vert:Hx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distanceRGBA_vert:Yx,distanceRGBA_frag:Zx,equirect_vert:Kx,equirect_frag:Jx,linedashed_vert:$x,linedashed_frag:jx,meshbasic_vert:Qx,meshbasic_frag:t1,meshlambert_vert:e1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:o1,meshphong_vert:a1,meshphong_frag:c1,meshphysical_vert:l1,meshphysical_frag:u1,meshtoon_vert:h1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},ft={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},si={basic:{uniforms:sn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:sn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:sn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:sn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:sn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:sn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:sn([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:sn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:sn([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:sn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:sn([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:sn([ft.common,ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:sn([ft.lights,ft.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};si.physical={uniforms:sn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var nl={r:0,b:0,g:0},bs=new Sn,y1=new Bt;function v1(i,t,e,n,s,r,o){let a=new Dt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function x(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?e:t).get(g)),g}function _(y){let g=!1,T=x(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,g){let T=x(g);T&&(T.isCubeTexture||T.mapping===bo)?(u===void 0&&(u=new qt(new pe(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Ms(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bs.copy(g.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(bs)),u.material.toneMapped=Qt.getTransfer(T.colorSpace)!==le,(h!==T||f!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new qt(new me(2,2),new ve({name:"BackgroundMaterial",uniforms:Ms(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,g){y.getRGB(nl,Vu(i)),n.buffers.color.setClear(nl.r,nl.g,nl.b,g,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:v}}function M1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,C,E,L,A){let U=!1,P=h(L,E,C);r!==P&&(r=P,l(r.object)),U=d(S,L,E,A),U&&x(S,L,E,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,g(S,C,E,L),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,E){let L=E.wireframe===!0,A=n[S.id];A===void 0&&(A={},n[S.id]=A);let U=A[C.id];U===void 0&&(U={},A[C.id]=U);let P=U[L];return P===void 0&&(P=f(c()),U[L]=P),P}function f(S){let C=[],E=[],L=[];for(let A=0;A<e;A++)C[A]=0,E[A]=0,L[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,C,E,L){let A=r.attributes,U=C.attributes,P=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let X=A[O],K=U[O];if(K===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;P++}return r.attributesNum!==P||r.index!==L}function x(S,C,E,L){let A={},U=C.attributes,P=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let X=U[O];X===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(X=S.instanceColor));let K={};K.attribute=X,X&&X.data&&(K.data=X.data),A[O]=K,P++}r.attributes=A,r.attributesNum=P,r.index=L}function _(){let S=r.newAttributes;for(let C=0,E=S.length;C<E;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){let E=r.newAttributes,L=r.enabledAttributes,A=r.attributeDivisors;E[S]=1,L[S]===0&&(i.enableVertexAttribArray(S),L[S]=1),A[S]!==C&&(i.vertexAttribDivisor(S,C),A[S]=C)}function v(){let S=r.newAttributes,C=r.enabledAttributes;for(let E=0,L=C.length;E<L;E++)C[E]!==S[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function y(S,C,E,L,A,U,P){P===!0?i.vertexAttribIPointer(S,C,E,A,U):i.vertexAttribPointer(S,C,E,L,A,U)}function g(S,C,E,L){_();let A=L.attributes,U=E.getAttributes(),P=C.defaultAttributeValues;for(let B in U){let O=U[B];if(O.location>=0){let V=A[B];if(V===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){let X=V.normalized,K=V.itemSize,at=t.get(V);if(at===void 0)continue;let ht=at.buffer,gt=at.type,xt=at.bytesPerElement,Y=gt===i.INT||gt===i.UNSIGNED_INT||V.gpuType===Mc;if(V.isInterleavedBufferAttribute){let j=V.data,ut=j.stride,Ct=V.offset;if(j.isInstancedInterleavedBuffer){for(let st=0;st<O.locationSize;st++)p(O.location+st,j.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let st=0;st<O.locationSize;st++)m(O.location+st);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let st=0;st<O.locationSize;st++)y(O.location+st,K/O.locationSize,gt,X,ut*xt,(Ct+K/O.locationSize*st)*xt,Y)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)p(O.location+j,V.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<O.locationSize;j++)m(O.location+j);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let j=0;j<O.locationSize;j++)y(O.location+j,K/O.locationSize,gt,X,K*xt,K/O.locationSize*j*xt,Y)}}else if(P!==void 0){let X=P[B];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(O.location,X);break;case 3:i.vertexAttrib3fv(O.location,X);break;case 4:i.vertexAttrib4fv(O.location,X);break;default:i.vertexAttrib1fv(O.location,X)}}}}v()}function T(){R();for(let S in n){let C=n[S];for(let E in C){let L=C[E];for(let A in L)u(L[A].object),delete L[A];delete C[E]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let E in C){let L=C[E];for(let A in L)u(L[A].object),delete L[A];delete C[E]}delete n[S.id]}function w(S){for(let C in n){let E=n[C];if(E[S.id]===void 0)continue;let L=E[S.id];for(let A in L)u(L[A].object),delete L[A];delete E[S.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function b1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*f[_];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Xn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qn&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:T,maxSamples:b}}function T1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,y=v*4,g=p.clippingState||null;c.value=g,g=u(x,f,y,d);for(let T=0;T!==y;++T)g[T]=e[T];p.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,g=d;y!==_;++y,g+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function w1(i){let t=new WeakMap;function e(o,a){return a===_c?o.mapping=ys:a===yc&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===yc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ga(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vr=4,yd=[.125,.215,.35,.446,.526,.582],ws=20,qu=new vo,vd=new Dt,Yu=null,Zu=0,Ku=0,Ju=!1,Ts=(1+Math.sqrt(5))/2,yr=1/Ts,Md=[new N(-Ts,yr,0),new N(Ts,yr,0),new N(-yr,0,Ts),new N(yr,0,Ts),new N(0,Ts,-yr),new N(0,Ts,yr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],A1=new N,rl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=A1}=r;Yu=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yu,Zu,Ku),this._renderer.xr.enabled=Ju,t.scissorTest=!1,il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yu=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:gr,format:Un,colorSpace:us,depthBuffer:!1},s=bd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E1(r)),this._blurMaterial=C1(r,t,e)}return s}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,qu)}_sceneToCubeUV(t,e,n,s,r){let c=new He(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(vd),h.toneMapping=Ei,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Jt({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new qt(new pe,_),p=!1,v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(vd),p=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):g===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;il(s,g*T,y>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ys||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;il(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new qt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),_=r/x,m=isFinite(r)?1+Math.floor(u*_):ws;m>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let p=[],v=0;for(let w=0;w<ws;++w){let R=w/_,M=Math.exp(-R*R/2);p.push(M),w===0?v+=M:w<m&&(v+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-n;let g=this._sizeLods[s],T=3*g*(s>y-vr?s-y+vr:0),b=4*(this._cubeSize-g);il(e,T,b,3*g,2*g),c.setRenderTarget(e),c.render(h,qu)}};function E1(i){let t=[],e=[],n=[],s=i,r=i-vr+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vr?c=yd[o-i+vr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,_=3,m=2,p=1,v=new Float32Array(_*x*d),y=new Float32Array(m*x*d),g=new Float32Array(p*x*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,R=b>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(M,_*x*b),y.set(f,m*x*b);let S=[b,b,b,b,b,b];g.set(S,p*x*b)}let T=new de;T.setAttribute("position",new jt(v,_)),T.setAttribute("uv",new jt(y,m)),T.setAttribute("faceIndex",new jt(g,p)),t.push(T),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bd(i,t,e){let n=new Pn(i,t,e);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function il(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C1(i,t,e){let n=new Float32Array(ws),s=new N(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Sd(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Td(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function R1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_c||c===yc,u=c===ys||c===vs;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new rl(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new rl(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P1(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let y=0,g=v.length;y<g;y+=3){let T=v[y+0],b=v[y+1],w=v[y+2];f.push(T,b,b,w,w,T)}}else if(x!==void 0){let v=x.array;_=x.version;for(let y=0,g=v.length/3-1;y<g;y+=3){let T=y+0,b=y+1,w=y+2;f.push(T,b,b,w,w,T)}}else return;let m=new(ku(f)?co:ao)(f,1);m.version=_;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function D1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),e.update(d,n,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,n,1)}function h(f,d,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,x);let p=0;for(let v=0;v<x;v++)p+=d[v]*_[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function L1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let g=a.attributes.position.count*y,T=1;g>t.maxTextureSize&&(T=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let b=new Float32Array(g*T*4*h),w=new oo(b,g,T,h);w.type=qn,w.needsUpdate=!0;let R=y*4;for(let S=0;S<h;S++){let C=m[S],E=p[S],L=v[S],A=g*T*4*S;for(let U=0;U<C.count;U++){let P=U*R;d===!0&&(s.fromBufferAttribute(C,U),b[A+P+0]=s.x,b[A+P+1]=s.y,b[A+P+2]=s.z,b[A+P+3]=0),x===!0&&(s.fromBufferAttribute(E,U),b[A+P+4]=s.x,b[A+P+5]=s.y,b[A+P+6]=s.z,b[A+P+7]=0),_===!0&&(s.fromBufferAttribute(L,U),b[A+P+8]=s.x,b[A+P+9]=s.y,b[A+P+10]=s.z,b[A+P+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new yt(g,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function N1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Hd=new en,wd=new fo(1,1),Wd=new oo,Xd=new ka,qd=new uo,Ad=[],Ed=[],Cd=new Float32Array(16),Rd=new Float32Array(9),Id=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function al(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),ke(e,n)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),ke(e,n)}}function G1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),ke(e,n)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=Bu,r=wd):r=Hd,e.setTexture2D(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qd,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wd,s)}function e_(i){switch(i){case 5126:return F1;case 35664:return B1;case 35665:return O1;case 35666:return z1;case 35674:return k1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return H1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(i,t){i.uniform1fv(this.addr,t)}function i_(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function s_(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function r_(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a_(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function h_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function d_(i,t){i.uniform1uiv(this.addr,t)}function p_(i,t){i.uniform2uiv(this.addr,t)}function m_(i,t){i.uniform3uiv(this.addr,t)}function g_(i,t){i.uniform4uiv(this.addr,t)}function x_(i,t,e){let n=this.cache,s=t.length,r=al(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hd,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=al(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xd,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=al(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qd,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=al(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wd,r[o])}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return h_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}var ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},Qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M_(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$u=/(\w+)(\])?(\[|\.)?/g;function Pd(i,t){i.seq.push(t),i.map[t.id]=t}function b_(i,t,e){let n=i.name,s=n.length;for($u.lastIndex=0;;){let r=$u.exec(n),o=$u.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pd(e,l===void 0?new ju(a,i,t):new Qu(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new th(a),Pd(e,h)),e=h}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);b_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S_=37297,T_=0;function w_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ld=new Ht;function A_(i){Qt._getMatrix(Ld,Qt.workingColorSpace,i);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(t),a)}else return r}function E_(i,t){let e=A_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C_(i,t){let e;switch(t){case Jf:e="Linear";break;case $f:e="Reinhard";break;case jf:e="Cineon";break;case Qf:e="ACESFilmic";break;case ed:e="AgX";break;case nd:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sl=new N;function R_(){Qt.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function P_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Co(i){return i!==""}function Nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(L_,N_)}var U_=new Map;function N_(i,t){let e=Wt[t];if(e===void 0){let n=U_.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return eh(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(F_,B_)}function B_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function O_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function z_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case vs:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function V_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Zf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function G_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=O_(e),l=z_(e),u=k_(e),h=V_(e),f=G_(e),d=I_(e),x=P_(r),_=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Co).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?C_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),R_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),o=eh(o),o=Nd(o,e),o=Fd(o,e),a=eh(a),a=Nd(a,e),a=Fd(a,e),o=Bd(o),a=Bd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,g=v+p+a,T=Dd(s,s.VERTEX_SHADER,y),b=Dd(s,s.FRAGMENT_SHADER,g);s.attachShader(_,T),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",A=s.getShaderInfoLog(b)||"",U=E.trim(),P=L.trim(),B=A.trim(),O=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,b);else{let X=Ud(s,T,"vertex"),K=Ud(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+X+`
`+K)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:O,programLog:U,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(T),s.deleteShader(b),R=new Mr(s,_),M=D_(s,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,S_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}var W_=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ih(t),e.set(t,n)),n}},ih=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function X_(i,t,e,n,s,r,o){let a=new cr,c=new nh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,E,L){let A=E.fog,U=L.geometry,P=M.isMeshStandardMaterial?E.environment:null,B=(M.isMeshStandardMaterial?e:t).get(M.envMap||P),O=B&&B.mapping===bo?B.image.height:null,V=x[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=X!==void 0?X.length:0,at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let ht,gt,xt,Y;if(V){let se=si[V];ht=se.vertexShader,gt=se.fragmentShader}else ht=M.vertexShader,gt=M.fragmentShader,c.update(M),xt=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let j=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,st=L.isBatchedMesh===!0,kt=!!M.map,Me=!!M.matcap,z=!!B,ee=!!M.aoMap,zt=!!M.lightMap,Lt=!!M.bumpMap,_t=!!M.normalMap,oe=!!M.displacementMap,St=!!M.emissiveMap,Rt=!!M.metalnessMap,ie=!!M.roughnessMap,ue=M.anisotropy>0,F=M.clearcoat>0,I=M.dispersion>0,W=M.iridescence>0,$=M.sheen>0,et=M.transmission>0,J=ue&&!!M.anisotropyMap,Mt=F&&!!M.clearcoatMap,ct=F&&!!M.clearcoatNormalMap,Tt=F&&!!M.clearcoatRoughnessMap,wt=W&&!!M.iridescenceMap,nt=W&&!!M.iridescenceThicknessMap,mt=$&&!!M.sheenColorMap,Ft=$&&!!M.sheenRoughnessMap,It=!!M.specularMap,dt=!!M.specularColorMap,Xt=!!M.specularIntensityMap,k=et&&!!M.transmissionMap,ot=et&&!!M.thicknessMap,lt=!!M.gradientMap,bt=!!M.alphaMap,it=M.alphaTest>0,tt=!!M.alphaHash,Et=!!M.extensions,Gt=Ei;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let _e={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:ht,fragmentShader:gt,defines:M.defines,customVertexShaderID:xt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:st,batchingColor:st&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:kt,matcap:Me,envMap:z,envMapMode:z&&B.mapping,envMapCubeUVHeight:O,aoMap:ee,lightMap:zt,bumpMap:Lt,normalMap:_t,displacementMap:f&&oe,emissiveMap:St,normalMapObjectSpace:_t&&M.normalMapType===od,normalMapTangentSpace:_t&&M.normalMapType===Fu,metalnessMap:Rt,roughnessMap:ie,anisotropy:ue,anisotropyMap:J,clearcoat:F,clearcoatMap:Mt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Tt,dispersion:I,iridescence:W,iridescenceMap:wt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:It,specularColorMap:dt,specularIntensityMap:Xt,transmission:et,transmissionMap:k,thicknessMap:ot,gradientMap:lt,opaque:M.transparent===!1&&M.blending===cs&&M.alphaToCoverage===!1,alphaMap:bt,alphaTest:it,alphaHash:tt,combine:M.combine,mapUv:kt&&_(M.map.channel),aoMapUv:ee&&_(M.aoMap.channel),lightMapUv:zt&&_(M.lightMap.channel),bumpMapUv:Lt&&_(M.bumpMap.channel),normalMapUv:_t&&_(M.normalMap.channel),displacementMapUv:oe&&_(M.displacementMap.channel),emissiveMapUv:St&&_(M.emissiveMap.channel),metalnessMapUv:Rt&&_(M.metalnessMap.channel),roughnessMapUv:ie&&_(M.roughnessMap.channel),anisotropyMapUv:J&&_(M.anisotropyMap.channel),clearcoatMapUv:Mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(M.sheenRoughnessMap.channel),specularMapUv:It&&_(M.specularMap.channel),specularColorMapUv:dt&&_(M.specularColorMap.channel),specularIntensityMapUv:Xt&&_(M.specularIntensityMap.channel),transmissionMapUv:k&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:bt&&_(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_t||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(kt||bt),fog:!!A,useFog:M.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:at,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:kt&&M.map.isVideoTexture===!0&&Qt.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===we,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Et&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&M.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function g(M){let S=x[M.type],C;if(S){let E=si[S];C=xd.clone(E.uniforms)}else C=M.uniforms;return C}function T(M,S){let C;for(let E=0,L=u.length;E<L;E++){let A=u[E];if(A.cacheKey===S){C=A,++C.usedTimes;break}}return C===void 0&&(C=new H_(i,S,M,r),u.push(C)),C}function b(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:T,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:R}}function q_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,x,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,x,_,m){let p=o(h,f,d,x,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,x,_,m){let p=o(h,f,d,x,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Y_),n.length>1&&n.sort(f||zd),s.length>1&&s.sort(f||zd)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Z_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function K_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function J_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $_=0;function j_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q_(i){let t=new K_,e=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Bt,o=new Bt;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,x=0,_=0,m=0,p=0,v=0,y=0,g=0,T=0,b=0,w=0;l.sort(j_);for(let M=0,S=l.length;M<S;M++){let C=l[M],E=C.color,L=C.intensity,A=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=E.r*L,h+=E.g*L,f+=E.b*L;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],L);w++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,O=e.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=P,d++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(E).multiplyScalar(L),P.distance=A,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[_]=P;let B=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,B.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[_]=B.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=U,g++}_++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(E).multiplyScalar(L),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=P,m++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let B=C.shadow,O=e.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[x]=O,n.pointShadowMap[x]=U,n.pointShadowMatrix[x]=C.shadow.matrix,y++}n.point[x]=P,x++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(L),P.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==g||R.numSpotMaps!==T||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,R.directionalLength=d,R.pointLength=x,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=g,R.numSpotMaps=T,R.numLightProbes=w,n.version=$_++)}function c(l,u){let h=0,f=0,d=0,x=0,_=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),h++}else if(y.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let g=n.hemi[_];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Vd(i){let t=new Q_(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ty(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vd(i),t.set(s,[a])):r>=o.length?(a=new Vd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`;function iy(i,t,e){let n=new fr,s=new yt,r=new yt,o=new Ce,a=new Qa({depthPacking:rd}),c=new tc,l={},u=e.maxTextureSize,h={[In]:Ke,[Ke]:In,[we]:we},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ey,fragmentShader:ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new de;x.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let p=this.type;this.render=function(b,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Ai),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let L=p!==ii&&this.type===ii,A=p===ii&&this.type!==ii;for(let U=0,P=b.length;U<P;U++){let B=b[U],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null||L===!0||A===!0){let K=this.type!==ii?{minFilter:dn,magFilter:dn}:{};O.map!==null&&O.map.dispose(),O.map=new Pn(s.x,s.y,K),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let X=O.getViewportCount();for(let K=0;K<X;K++){let at=O.getViewport(K);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),E.viewport(o),O.updateMatrices(B,K),n=O.getFrustum(),g(w,R,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===ii&&v(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,C)};function v(b,w){let R=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Pn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,R,d,_,null)}function y(b,w,R,M){let S=null,C=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let E=S.uuid,L=w.uuid,A=l[E];A===void 0&&(A={},l[E]=A);let U=A[L];U===void 0&&(U=S.clone(),A[L]=U,w.addEventListener("dispose",T)),S=U}if(S.visible=w.visible,S.wireframe=w.wireframe,M===ii?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=i.properties.get(S);E.light=R}return S}function g(b,w,R,M,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let L=t.update(b),A=b.material;if(Array.isArray(A)){let U=L.groups;for(let P=0,B=U.length;P<B;P++){let O=U[P],V=A[O.materialIndex];if(V&&V.visible){let X=y(b,V,M,S);b.onBeforeShadow(i,b,w,R,L,X,O),i.renderBufferDirect(R,null,L,X,b,O),b.onAfterShadow(i,b,w,R,L,X,O)}}}else if(A.visible){let U=y(b,A,M,S);b.onBeforeShadow(i,b,w,R,L,U,null),i.renderBufferDirect(R,null,L,U,b,null),b.onAfterShadow(i,b,w,R,L,U,null)}}let E=b.children;for(let L=0,A=E.length;L<A;L++)g(E[L],w,R,M,S)}function T(b){b.target.removeEventListener("dispose",T);for(let R in l){let M=l[R],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var sy={[hc]:fc,[dc]:gc,[pc]:xc,[ls]:mc,[fc]:hc,[gc]:dc,[xc]:pc,[mc]:ls};function ry(i,t){function e(){let k=!1,ot=new Ce,lt=null,bt=new Ce(0,0,0,0);return{setMask:function(it){lt!==it&&!k&&(i.colorMask(it,it,it,it),lt=it)},setLocked:function(it){k=it},setClear:function(it,tt,Et,Gt,_e){_e===!0&&(it*=Gt,tt*=Gt,Et*=Gt),ot.set(it,tt,Et,Gt),bt.equals(ot)===!1&&(i.clearColor(it,tt,Et,Gt),bt.copy(ot))},reset:function(){k=!1,lt=null,bt.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,lt=null,bt=null,it=null;return{setReversed:function(tt){if(ot!==tt){let Et=t.get("EXT_clip_control");tt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;let Gt=it;it=null,this.setClear(Gt)}},getReversed:function(){return ot},setTest:function(tt){tt?j(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(tt){lt!==tt&&!k&&(i.depthMask(tt),lt=tt)},setFunc:function(tt){if(ot&&(tt=sy[tt]),bt!==tt){switch(tt){case hc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=tt}},setLocked:function(tt){k=tt},setClear:function(tt){it!==tt&&(ot&&(tt=1-tt),i.clearDepth(tt),it=tt)},reset:function(){k=!1,lt=null,bt=null,it=null,ot=!1}}}function s(){let k=!1,ot=null,lt=null,bt=null,it=null,tt=null,Et=null,Gt=null,_e=null;return{setTest:function(se){k||(se?j(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(se){ot!==se&&!k&&(i.stencilMask(se),ot=se)},setFunc:function(se,di,ei){(lt!==se||bt!==di||it!==ei)&&(i.stencilFunc(se,di,ei),lt=se,bt=di,it=ei)},setOp:function(se,di,ei){(tt!==se||Et!==di||Gt!==ei)&&(i.stencilOp(se,di,ei),tt=se,Et=di,Gt=ei)},setLocked:function(se){k=se},setClear:function(se){_e!==se&&(i.clearStencil(se),_e=se)},reset:function(){k=!1,ot=null,lt=null,bt=null,it=null,tt=null,Et=null,Gt=null,_e=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,p=null,v=null,y=null,g=null,T=null,b=null,w=new Dt(0,0,0),R=0,M=!1,S=null,C=null,E=null,L=null,A=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=B>=2);let V=null,X={},K=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),ht=new Ce().fromArray(K),gt=new Ce().fromArray(at);function xt(k,ot,lt,bt){let it=new Uint8Array(4),tt=i.createTexture();i.bindTexture(k,tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<lt;Et++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ot+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return tt}let Y={};Y[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ls),Lt(!1),_t(Su),j(i.CULL_FACE),ee(Ai);function j(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function ut(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ct(k,ot){return h[k]!==ot?(i.bindFramebuffer(k,ot),h[k]=ot,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function st(k,ot){let lt=d,bt=!1;if(k){lt=f.get(ot),lt===void 0&&(lt=[],f.set(ot,lt));let it=k.textures;if(lt.length!==it.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Et=it.length;tt<Et;tt++)lt[tt]=i.COLOR_ATTACHMENT0+tt;lt.length=it.length,bt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(lt)}function kt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let Me={[Gi]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Df]:i.FUNC_REVERSE_SUBTRACT};Me[Lf]=i.MIN,Me[Uf]=i.MAX;let z={[Nf]:i.ZERO,[Ff]:i.ONE,[Bf]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[zf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(k,ot,lt,bt,it,tt,Et,Gt,_e,se){if(k===Ai){_===!0&&(ut(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),k!==If){if(k!==m||se!==M){if((p!==Gi||g!==Gi)&&(i.blendEquation(i.FUNC_ADD),p=Gi,g=Gi),se)switch(k){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,T=null,b=null,w.set(0,0,0),R=0,m=k,M=se}return}it=it||ot,tt=tt||lt,Et=Et||bt,(ot!==p||it!==g)&&(i.blendEquationSeparate(Me[ot],Me[it]),p=ot,g=it),(lt!==v||bt!==y||tt!==T||Et!==b)&&(i.blendFuncSeparate(z[lt],z[bt],z[tt],z[Et]),v=lt,y=bt,T=tt,b=Et),(Gt.equals(w)===!1||_e!==R)&&(i.blendColor(Gt.r,Gt.g,Gt.b,_e),w.copy(Gt),R=_e),m=k,M=!1}function zt(k,ot){k.side===we?ut(i.CULL_FACE):j(i.CULL_FACE);let lt=k.side===Ke;ot&&(lt=!lt),Lt(lt),k.blending===cs&&k.transparent===!1?ee(Ai):ee(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let bt=k.stencilWrite;a.setTest(bt),bt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),St(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function _t(k){k!==Ef?(j(i.CULL_FACE),k!==C&&(k===Su?i.cullFace(i.BACK):k===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),C=k}function oe(k){k!==E&&(P&&i.lineWidth(k),E=k)}function St(k,ot,lt){k?(j(i.POLYGON_OFFSET_FILL),(L!==ot||A!==lt)&&(i.polygonOffset(ot,lt),L=ot,A=lt)):ut(i.POLYGON_OFFSET_FILL)}function Rt(k){k?j(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function ie(k){k===void 0&&(k=i.TEXTURE0+U-1),V!==k&&(i.activeTexture(k),V=k)}function ue(k,ot,lt){lt===void 0&&(V===null?lt=i.TEXTURE0+U-1:lt=V);let bt=X[lt];bt===void 0&&(bt={type:void 0,texture:void 0},X[lt]=bt),(bt.type!==k||bt.texture!==ot)&&(V!==lt&&(i.activeTexture(lt),V=lt),i.bindTexture(k,ot||Y[k]),bt.type=k,bt.texture=ot)}function F(){let k=X[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function I(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(k){ht.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ht.copy(k))}function Ft(k){gt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),gt.copy(k))}function It(k,ot){let lt=l.get(ot);lt===void 0&&(lt=new WeakMap,l.set(ot,lt));let bt=lt.get(k);bt===void 0&&(bt=i.getUniformBlockIndex(ot,k.name),lt.set(k,bt))}function dt(k,ot){let bt=l.get(ot).get(k);c.get(ot)!==bt&&(i.uniformBlockBinding(ot,bt,k.__bindingPointIndex),c.set(ot,bt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},V=null,X={},h={},f=new WeakMap,d=[],x=null,_=!1,m=null,p=null,v=null,y=null,g=null,T=null,b=null,w=new Dt(0,0,0),R=0,M=!1,S=null,C=null,E=null,L=null,A=null,ht.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ut,bindFramebuffer:Ct,drawBuffers:st,useProgram:kt,setBlending:ee,setMaterial:zt,setFlipSided:Lt,setCullFace:_t,setLineWidth:oe,setPolygonOffset:St,setScissorTest:Rt,activeTexture:ie,bindTexture:ue,unbindTexture:F,compressedTexImage2D:I,compressedTexImage3D:W,texImage2D:wt,texImage3D:nt,updateUBOMapping:It,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Tt,texSubImage2D:$,texSubImage3D:et,compressedTexSubImage2D:J,compressedTexSubImage3D:Mt,scissor:mt,viewport:Ft,reset:Xt}}function oy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,I){return d?new OffscreenCanvas(F,I):rr("canvas")}function _(F,I,W){let $=1,et=ue(F);if((et.width>W||et.height>W)&&($=W/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let J=Math.floor($*et.width),Mt=Math.floor($*et.height);h===void 0&&(h=x(J,Mt));let ct=I?x(J,Mt):h;return ct.width=J,ct.height=Mt,ct.getContext("2d").drawImage(F,0,0,J,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Mt+")."),ct}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,I,W,$,et=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let J=I;if(I===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),I===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),I===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),I===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),I===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),I===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),I===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),I===i.RGBA){let Mt=et?so:Qt.getTransfer($);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Mt===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(F,I){let W;return F?I===null||I===Yi||I===xr?W=i.DEPTH24_STENCIL8:I===qn?W=i.DEPTH32F_STENCIL8:I===mr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Yi||I===xr?W=i.DEPTH_COMPONENT24:I===qn?W=i.DEPTH_COMPONENT32F:I===mr&&(W=i.DEPTH_COMPONENT16),W}function T(F,I){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==dn&&F.minFilter!==Hn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function b(F){let I=F.target;I.removeEventListener("dispose",b),R(I),I.isVideoTexture&&u.delete(I)}function w(F){let I=F.target;I.removeEventListener("dispose",w),S(I)}function R(F){let I=n.get(F);if(I.__webglInit===void 0)return;let W=F.source,$=f.get(W);if($){let et=$[I.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(F),Object.keys($).length===0&&f.delete(W)}n.remove(F)}function M(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let W=F.source,$=f.get(W);delete $[I.__cacheKey],o.memory.textures--}function S(F){let I=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(I.__webglFramebuffer[$]))for(let et=0;et<I.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(I.__webglFramebuffer[$][et]);else i.deleteFramebuffer(I.__webglFramebuffer[$]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[$])}else{if(Array.isArray(I.__webglFramebuffer))for(let $=0;$<I.__webglFramebuffer.length;$++)i.deleteFramebuffer(I.__webglFramebuffer[$]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let $=0;$<I.__webglColorRenderbuffer.length;$++)I.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[$]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=F.textures;for(let $=0,et=W.length;$<et;$++){let J=n.get(W[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(F)}let C=0;function E(){C=0}function L(){let F=C;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),C+=1,F}function A(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function U(F,I){let W=n.get(F);if(F.isVideoTexture&&Rt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let $=F.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,F,I);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+I)}function P(F,I){let W=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Y(W,F,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+I)}function B(F,I){let W=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Y(W,F,I);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+I)}function O(F,I){let W=n.get(F);if(F.version>0&&W.__version!==F.version){j(W,F,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+I)}let V={[Ua]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},X={[dn]:i.NEAREST,[id]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},K={[ad]:i.NEVER,[dd]:i.ALWAYS,[cd]:i.LESS,[Bu]:i.LEQUAL,[ld]:i.EQUAL,[fd]:i.GEQUAL,[ud]:i.GREATER,[hd]:i.NOTEQUAL};function at(F,I){if(I.type===qn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Hn||I.magFilter===vc||I.magFilter===So||I.magFilter===qi||I.minFilter===Hn||I.minFilter===vc||I.minFilter===So||I.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,V[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,V[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,V[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,X[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,X[I.minFilter]),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,K[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===dn||I.minFilter!==So&&I.minFilter!==qi||I.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function ht(F,I){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",b));let $=I.source,et=f.get($);et===void 0&&(et={},f.set($,et));let J=A(I);if(J!==F.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),et[J].usedTimes++;let Mt=et[F.__cacheKey];Mt!==void 0&&(et[F.__cacheKey].usedTimes--,Mt.usedTimes===0&&M(I)),F.__cacheKey=J,F.__webglTexture=et[J].texture}return W}function gt(F,I,W){return Math.floor(Math.floor(F/W)/I)}function xt(F,I,W,$){let J=F.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,W,$,I.data);else{J.sort((nt,mt)=>nt.start-mt.start);let Mt=0;for(let nt=1;nt<J.length;nt++){let mt=J[Mt],Ft=J[nt],It=mt.start+mt.count,dt=gt(Ft.start,I.width,4),Xt=gt(mt.start,I.width,4);Ft.start<=It+1&&dt===Xt&&gt(Ft.start+Ft.count-1,I.width,4)===dt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++Mt,J[Mt]=Ft)}J.length=Mt+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let nt=0,mt=J.length;nt<mt;nt++){let Ft=J[nt],It=Math.floor(Ft.start/4),dt=Math.ceil(Ft.count/4),Xt=It%I.width,k=Math.floor(It/I.width),ot=dt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Xt,k,ot,lt,W,$,I.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function Y(F,I,W){let $=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&($=i.TEXTURE_3D);let et=ht(F,I),J=I.source;e.bindTexture($,F.__webglTexture,i.TEXTURE0+W);let Mt=n.get(J);if(J.version!==Mt.__version||et===!0){e.activeTexture(i.TEXTURE0+W);let ct=Qt.getPrimaries(Qt.workingColorSpace),Tt=I.colorSpace===Ci?null:Qt.getPrimaries(I.colorSpace),wt=I.colorSpace===Ci||ct===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let nt=_(I.image,!1,s.maxTextureSize);nt=ie(I,nt);let mt=r.convert(I.format,I.colorSpace),Ft=r.convert(I.type),It=y(I.internalFormat,mt,Ft,I.colorSpace,I.isVideoTexture);at($,I);let dt,Xt=I.mipmaps,k=I.isVideoTexture!==!0,ot=Mt.__version===void 0||et===!0,lt=J.dataReady,bt=T(I,nt);if(I.isDepthTexture)It=g(I.format===_r,I.type),ot&&(k?e.texStorage2D(i.TEXTURE_2D,1,It,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,It,nt.width,nt.height,0,mt,Ft,null));else if(I.isDataTexture)if(Xt.length>0){k&&ot&&e.texStorage2D(i.TEXTURE_2D,bt,It,Xt[0].width,Xt[0].height);for(let it=0,tt=Xt.length;it<tt;it++)dt=Xt[it],k?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,it,It,dt.width,dt.height,0,mt,Ft,dt.data);I.generateMipmaps=!1}else k?(ot&&e.texStorage2D(i.TEXTURE_2D,bt,It,nt.width,nt.height),lt&&xt(I,nt,mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,It,nt.width,nt.height,0,mt,Ft,nt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){k&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,It,Xt[0].width,Xt[0].height,nt.depth);for(let it=0,tt=Xt.length;it<tt;it++)if(dt=Xt[it],I.format!==Un)if(mt!==null)if(k){if(lt)if(I.layerUpdates.size>0){let Et=Xu(dt.width,dt.height,I.format,I.type);for(let Gt of I.layerUpdates){let _e=dt.data.subarray(Gt*Et/dt.data.BYTES_PER_ELEMENT,(Gt+1)*Et/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Gt,dt.width,dt.height,1,mt,_e)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,dt.width,dt.height,nt.depth,mt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,It,dt.width,dt.height,nt.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,dt.width,dt.height,nt.depth,mt,Ft,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,It,dt.width,dt.height,nt.depth,0,mt,Ft,dt.data)}else{k&&ot&&e.texStorage2D(i.TEXTURE_2D,bt,It,Xt[0].width,Xt[0].height);for(let it=0,tt=Xt.length;it<tt;it++)dt=Xt[it],I.format!==Un?mt!==null?k?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,dt.width,dt.height,mt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,It,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,dt.width,dt.height,mt,Ft,dt.data):e.texImage2D(i.TEXTURE_2D,it,It,dt.width,dt.height,0,mt,Ft,dt.data)}else if(I.isDataArrayTexture)if(k){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,It,nt.width,nt.height,nt.depth),lt)if(I.layerUpdates.size>0){let it=Xu(nt.width,nt.height,I.format,I.type);for(let tt of I.layerUpdates){let Et=nt.data.subarray(tt*it/nt.data.BYTES_PER_ELEMENT,(tt+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,mt,Ft,Et)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ft,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,nt.width,nt.height,nt.depth,0,mt,Ft,nt.data);else if(I.isData3DTexture)k?(ot&&e.texStorage3D(i.TEXTURE_3D,bt,It,nt.width,nt.height,nt.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ft,nt.data)):e.texImage3D(i.TEXTURE_3D,0,It,nt.width,nt.height,nt.depth,0,mt,Ft,nt.data);else if(I.isFramebufferTexture){if(ot)if(k)e.texStorage2D(i.TEXTURE_2D,bt,It,nt.width,nt.height);else{let it=nt.width,tt=nt.height;for(let Et=0;Et<bt;Et++)e.texImage2D(i.TEXTURE_2D,Et,It,it,tt,0,mt,Ft,null),it>>=1,tt>>=1}}else if(Xt.length>0){if(k&&ot){let it=ue(Xt[0]);e.texStorage2D(i.TEXTURE_2D,bt,It,it.width,it.height)}for(let it=0,tt=Xt.length;it<tt;it++)dt=Xt[it],k?lt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,mt,Ft,dt):e.texImage2D(i.TEXTURE_2D,it,It,mt,Ft,dt);I.generateMipmaps=!1}else if(k){if(ot){let it=ue(nt);e.texStorage2D(i.TEXTURE_2D,bt,It,it.width,it.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ft,nt)}else e.texImage2D(i.TEXTURE_2D,0,It,mt,Ft,nt);m(I)&&p($),Mt.__version=J.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function j(F,I,W){if(I.image.length!==6)return;let $=ht(F,I),et=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+W);let J=n.get(et);if(et.version!==J.__version||$===!0){e.activeTexture(i.TEXTURE0+W);let Mt=Qt.getPrimaries(Qt.workingColorSpace),ct=I.colorSpace===Ci?null:Qt.getPrimaries(I.colorSpace),Tt=I.colorSpace===Ci||Mt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let wt=I.isCompressedTexture||I.image[0].isCompressedTexture,nt=I.image[0]&&I.image[0].isDataTexture,mt=[];for(let tt=0;tt<6;tt++)!wt&&!nt?mt[tt]=_(I.image[tt],!0,s.maxCubemapSize):mt[tt]=nt?I.image[tt].image:I.image[tt],mt[tt]=ie(I,mt[tt]);let Ft=mt[0],It=r.convert(I.format,I.colorSpace),dt=r.convert(I.type),Xt=y(I.internalFormat,It,dt,I.colorSpace),k=I.isVideoTexture!==!0,ot=J.__version===void 0||$===!0,lt=et.dataReady,bt=T(I,Ft);at(i.TEXTURE_CUBE_MAP,I);let it;if(wt){k&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Xt,Ft.width,Ft.height);for(let tt=0;tt<6;tt++){it=mt[tt].mipmaps;for(let Et=0;Et<it.length;Et++){let Gt=it[Et];I.format!==Un?It!==null?k?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,Gt.width,Gt.height,It,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,Xt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,Gt.width,Gt.height,It,dt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,Xt,Gt.width,Gt.height,0,It,dt,Gt.data)}}}else{if(it=I.mipmaps,k&&ot){it.length>0&&bt++;let tt=ue(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Xt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,mt[tt].width,mt[tt].height,It,dt,mt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Xt,mt[tt].width,mt[tt].height,0,It,dt,mt[tt].data);for(let Et=0;Et<it.length;Et++){let _e=it[Et].image[tt].image;k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,_e.width,_e.height,It,dt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,Xt,_e.width,_e.height,0,It,dt,_e.data)}}else{k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It,dt,mt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Xt,It,dt,mt[tt]);for(let Et=0;Et<it.length;Et++){let Gt=it[Et];k?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,It,dt,Gt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,Xt,It,dt,Gt.image[tt])}}}m(I)&&p(i.TEXTURE_CUBE_MAP),J.__version=et.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function ut(F,I,W,$,et,J){let Mt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),Tt=y(W.internalFormat,Mt,ct,W.colorSpace),wt=n.get(I),nt=n.get(W);if(nt.__renderTarget=I,!wt.__hasExternalTextures){let mt=Math.max(1,I.width>>J),Ft=Math.max(1,I.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Tt,mt,Ft,I.depth,0,Mt,ct,null):e.texImage2D(et,J,Tt,mt,Ft,0,Mt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,nt.__webglTexture,0,oe(I)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,nt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(F,I,W){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer){let $=I.depthTexture,et=$&&$.isDepthTexture?$.type:null,J=g(I.stencilBuffer,et),Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=oe(I);St(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,J,I.width,I.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,J,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,J,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,F)}else{let $=I.textures;for(let et=0;et<$.length;et++){let J=$[et],Mt=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),Tt=y(J.internalFormat,Mt,ct,J.colorSpace),wt=oe(I);W&&St(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Tt,I.width,I.height):St(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Tt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(I.depthTexture);$.__renderTarget=I,(!$.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);let et=$.__webglTexture,J=oe(I);if(I.depthTexture.format===ir)St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(I.depthTexture.format===_r)St(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function kt(F){let I=n.get(F),W=F.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==F.depthTexture){let $=F.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),$){let et=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),I.__depthDisposeCallback=et}I.__boundDepthTexture=$}if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=F.texture.mipmaps;$&&$.length>0?st(I.__webglFramebuffer[0],F):st(I.__webglFramebuffer,F)}else if(W){I.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[$]),I.__webglDepthbuffer[$]===void 0)I.__webglDepthbuffer[$]=i.createRenderbuffer(),Ct(I.__webglDepthbuffer[$],F,!1);else{let et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=I.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else{let $=F.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Ct(I.__webglDepthbuffer,F,!1);else{let et=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(F,I,W){let $=n.get(F);I!==void 0&&ut($.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&kt(F)}function z(F){let I=F.texture,W=n.get(F),$=n.get(I);F.addEventListener("dispose",w);let et=F.textures,J=F.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=I.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let Tt=0;Tt<I.mipmaps.length;Tt++)W.__webglFramebuffer[ct][Tt]=i.createFramebuffer()}else W.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<I.mipmaps.length;ct++)W.__webglFramebuffer[ct]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ct=0,Tt=et.length;ct<Tt;ct++){let wt=n.get(et[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&St(F)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<et.length;ct++){let Tt=et[ct];W.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);let wt=r.convert(Tt.format,Tt.colorSpace),nt=r.convert(Tt.type),mt=y(Tt.internalFormat,wt,nt,Tt.colorSpace,F.isXRRenderTarget===!0),Ft=oe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),at(i.TEXTURE_CUBE_MAP,I);for(let ct=0;ct<6;ct++)if(I.mipmaps&&I.mipmaps.length>0)for(let Tt=0;Tt<I.mipmaps.length;Tt++)ut(W.__webglFramebuffer[ct][Tt],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt);else ut(W.__webglFramebuffer[ct],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(I)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ct=0,Tt=et.length;ct<Tt;ct++){let wt=et[ct],nt=n.get(wt),mt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(mt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),at(mt,wt),ut(W.__webglFramebuffer,F,wt,i.COLOR_ATTACHMENT0+ct,mt,0),m(wt)&&p(mt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ct=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),at(ct,I),I.mipmaps&&I.mipmaps.length>0)for(let Tt=0;Tt<I.mipmaps.length;Tt++)ut(W.__webglFramebuffer[Tt],F,I,i.COLOR_ATTACHMENT0,ct,Tt);else ut(W.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,ct,0);m(I)&&p(ct),e.unbindTexture()}F.depthBuffer&&kt(F)}function ee(F){let I=F.textures;for(let W=0,$=I.length;W<$;W++){let et=I[W];if(m(et)){let J=v(F),Mt=n.get(et).__webglTexture;e.bindTexture(J,Mt),p(J),e.unbindTexture()}}}let zt=[],Lt=[];function _t(F){if(F.samples>0){if(St(F)===!1){let I=F.textures,W=F.width,$=F.height,et=i.COLOR_BUFFER_BIT,J=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(F),ct=I.length>1;if(ct)for(let wt=0;wt<I.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let Tt=F.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let wt=0;wt<I.length;wt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let nt=n.get(I[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,et,i.NEAREST),c===!0&&(zt.length=0,Lt.length=0,zt.push(i.COLOR_ATTACHMENT0+wt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(zt.push(J),Lt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<I.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let nt=n.get(I[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let I=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function oe(F){return Math.min(s.maxSamples,F.samples)}function St(F){let I=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Rt(F){let I=o.render.frame;u.get(F)!==I&&(u.set(F,I),F.update())}function ie(F,I){let W=F.colorSpace,$=F.format,et=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==us&&W!==Ci&&(Qt.getTransfer(W)===le?($!==Un||et!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function ue(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=E,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=Me,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=St}function ay(i,t){function e(n,s=Ci){let r,o=Qt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Iu)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===gr)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Uu)return i.RGB;if(n===Un)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===To||n===wo||n===Ao||n===Eo)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Rc||n===Ic||n===Pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Lc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Lc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===Bc||n===Oc||n===zc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Jc||n===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===tl||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ve({vertexShader:cy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,_=typeof XRWebGLBinding<"u",m=new sh,p={},v=e.getContextAttributes(),y=null,g=null,T=[],b=[],w=new yt,R=null,M=new He;M.viewport=new Ce;let S=new He;S.viewport=new Ce;let C=[M,S],E=new uc,L=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=T[Y];return j===void 0&&(j=new lr,T[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=T[Y];return j===void 0&&(j=new lr,T[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=T[Y];return j===void 0&&(j=new lr,T[Y]=j),j.getHandSpace()};function U(Y){let j=b.indexOf(Y.inputSource);if(j===-1)return;let ut=T[j];ut!==void 0&&(ut.update(Y.inputSource,Y.frame,l||o),ut.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<T.length;Y++){let j=b[Y];j!==null&&(b[Y]=null,T[Y].disconnect(j))}L=null,A=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(y),d=null,f=null,h=null,s=null,g=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Ct=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?_r:ir,Ct=v.stencil?xr:Yi);let kt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),g=new Pn(f.textureWidth,f.textureHeight,{format:Un,type:Xn,depthTexture:new fo(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Y){for(let j=0;j<Y.removed.length;j++){let ut=Y.removed[j],Ct=b.indexOf(ut);Ct>=0&&(b[Ct]=null,T[Ct].disconnect(ut))}for(let j=0;j<Y.added.length;j++){let ut=Y.added[j],Ct=b.indexOf(ut);if(Ct===-1){for(let kt=0;kt<T.length;kt++)if(kt>=b.length){b.push(ut),Ct=kt;break}else if(b[kt]===null){b[kt]=ut,Ct=kt;break}if(Ct===-1)break}let st=T[Ct];st&&st.connect(ut)}}let O=new N,V=new N;function X(Y,j,ut){O.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(ut.matrixWorld);let Ct=O.distanceTo(V),st=j.projectionMatrix.elements,kt=ut.projectionMatrix.elements,Me=st[14]/(st[10]-1),z=st[14]/(st[10]+1),ee=(st[9]+1)/st[5],zt=(st[9]-1)/st[5],Lt=(st[8]-1)/st[0],_t=(kt[8]+1)/kt[0],oe=Me*Lt,St=Me*_t,Rt=Ct/(-Lt+_t),ie=Rt*-Lt;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),st[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ue=Me+Rt,F=z+Rt,I=oe-ie,W=St+(Ct-ie),$=ee*z/F*ue,et=zt*z/F*ue;Y.projectionMatrix.makePerspective(I,W,$,et,ue,F),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,ut=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),E.near=S.near=M.near=j,E.far=S.far=M.far=ut,(L!==E.near||A!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,A=E.far),E.layers.mask=Y.layers.mask|6,M.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let Ct=Y.parent,st=E.cameras;K(E,Ct);for(let kt=0;kt<st.length;kt++)K(st[kt],Ct);st.length===2?X(E,M,S):E.projectionMatrix.copy(M.projectionMatrix),at(Y,E,Ct)};function at(Y,j,ut){ut===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ut.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=sr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(Y){return p[Y]};let ht=null;function gt(Y,j){if(u=j.getViewerPose(l||o),x=j,u!==null){let ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let Ct=!1;ut.length!==E.cameras.length&&(E.cameras.length=0,Ct=!0);for(let z=0;z<ut.length;z++){let ee=ut[z],zt=null;if(d!==null)zt=d.getViewport(ee);else{let _t=h.getViewSubImage(f,ee);zt=_t.viewport,z===0&&(t.setRenderTargetTextures(g,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(g))}let Lt=C[z];Lt===void 0&&(Lt=new He,Lt.layers.enable(z),Lt.viewport=new Ce,C[z]=Lt),Lt.matrix.fromArray(ee.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(ee.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(zt.x,zt.y,zt.width,zt.height),z===0&&(E.matrix.copy(Lt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ct===!0&&E.cameras.push(Lt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let z=h.getDepthInformation(ut[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(st&&st.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<ut.length;z++){let ee=ut[z].camera;if(ee){let zt=p[ee];zt||(zt=new po,p[ee]=zt);let Lt=h.getCameraImage(ee);zt.sourceTexture=Lt}}}}for(let ut=0;ut<T.length;ut++){let Ct=b[ut],st=T[ut];Ct!==null&&st!==void 0&&st.update(Ct,j,l||o)}ht&&ht(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let xt=new Gd;xt.setAnimationLoop(gt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},Ss=new Sn,uy=new Bt;function hy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,g=v.envMapRotation;y&&(m.envMap.value=y,Ss.copy(g),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(Ss)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let g=y.program;n.uniformBlockBinding(v,g)}function l(v,y){let g=s[v.id];g===void 0&&(x(v),g=u(v),s[v.id]=g,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let b=t.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function u(v){let y=h();v.__bindingPointIndex=y;let g=i.createBuffer(),T=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],g=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,w=g.length;b<w;b++){let R=Array.isArray(g[b])?g[b]:[g[b]];for(let M=0,S=R.length;M<S;M++){let C=R[M];if(d(C,b,M,T)===!0){let E=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],A=0;for(let U=0;U<L.length;U++){let P=L[U],B=_(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,E+A,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,g,T){let b=v.value,w=y+"_"+g;if(T[w]===void 0)return typeof b=="number"||typeof b=="boolean"?T[w]=b:T[w]=b.clone(),!0;{let R=T[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[w]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function x(v){let y=v.uniforms,g=0,T=16;for(let w=0,R=y.length;w<R;w++){let M=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,C=M.length;S<C;S++){let E=M[S],L=Array.isArray(E.value)?E.value:[E.value];for(let A=0,U=L.length;A<U;A++){let P=L[A],B=_(P),O=g%T,V=O%B.boundary,X=O+V;g+=V,X!==0&&T-X<B.storage&&(g+=T-X),E.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=g,g+=B.storage}}}let b=g%T;return b>0&&(g+=T-b),v.__size=g,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let g=o.indexOf(y.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ro=class{constructor(t={}){let{canvas:e=pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,T=!1;this._outputColorSpace=ce;let b=0,w=0,R=null,M=-1,S=null,C=new Ce,E=new Ce,L=null,A=new Dt(0),U=0,P=e.width,B=e.height,O=1,V=null,X=null,K=new Ce(0,0,P,B),at=new Ce(0,0,P,B),ht=!1,gt=new fr,xt=!1,Y=!1,j=new Bt,ut=new N,Ct=new Ce,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Me(){return R===null?O:1}let z=n;function ee(D,G){return e.getContext(D,G)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",it,!1),z===null){let G="webgl2";if(z=ee(G,D),z===null)throw ee(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let zt,Lt,_t,oe,St,Rt,ie,ue,F,I,W,$,et,J,Mt,ct,Tt,wt,nt,mt,Ft,It,dt,Xt;function k(){zt=new I1(z),zt.init(),It=new ay(z,zt),Lt=new S1(z,zt,t,It),_t=new ry(z,zt),Lt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),oe=new L1(z),St=new q_,Rt=new oy(z,zt,_t,St,Lt,It,oe),ie=new w1(g),ue=new R1(g),F=new z0(z),dt=new M1(z,F),I=new P1(z,F,oe,dt),W=new N1(z,I,F,oe),nt=new U1(z,Lt,Rt),ct=new T1(St),$=new X_(g,ie,ue,zt,Lt,dt,ct),et=new hy(g,St),J=new Z_,Mt=new ty(zt),wt=new v1(g,ie,ue,_t,W,d,c),Tt=new iy(g,W,Lt),Xt=new fy(z,oe,Lt,_t),mt=new b1(z,zt,oe),Ft=new D1(z,zt,oe),oe.programs=$.programs,g.capabilities=Lt,g.extensions=zt,g.properties=St,g.renderLists=J,g.shadowMap=Tt,g.state=_t,g.info=oe}k();let ot=new rh(g,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let D=zt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=zt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(D){D!==void 0&&(O=D,this.setSize(P,B,!1))},this.getSize=function(D){return D.set(P,B)},this.setSize=function(D,G,q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,B=G,e.width=Math.floor(D*O),e.height=Math.floor(G*O),q===!0&&(e.style.width=D+"px",e.style.height=G+"px"),this.setViewport(0,0,D,G)},this.getDrawingBufferSize=function(D){return D.set(P*O,B*O).floor()},this.setDrawingBufferSize=function(D,G,q){P=D,B=G,O=q,e.width=Math.floor(D*q),e.height=Math.floor(G*q),this.setViewport(0,0,D,G)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(K)},this.setViewport=function(D,G,q,Z){D.isVector4?K.set(D.x,D.y,D.z,D.w):K.set(D,G,q,Z),_t.viewport(C.copy(K).multiplyScalar(O).round())},this.getScissor=function(D){return D.copy(at)},this.setScissor=function(D,G,q,Z){D.isVector4?at.set(D.x,D.y,D.z,D.w):at.set(D,G,q,Z),_t.scissor(E.copy(at).multiplyScalar(O).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(D){_t.setScissorTest(ht=D)},this.setOpaqueSort=function(D){V=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(D=!0,G=!0,q=!0){let Z=0;if(D){let H=!1;if(R!==null){let rt=R.texture.format;H=rt===Ec||rt===Ac||rt===wc}if(H){let rt=R.texture.type,pt=rt===Xn||rt===Yi||rt===mr||rt===xr||rt===bc||rt===Sc,At=wt.getClearColor(),vt=wt.getClearAlpha(),Nt=At.r,Ot=At.g,Pt=At.b;pt?(x[0]=Nt,x[1]=Ot,x[2]=Pt,x[3]=vt,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=Nt,_[1]=Ot,_[2]=Pt,_[3]=vt,z.clearBufferiv(z.COLOR,0,_))}else Z|=z.COLOR_BUFFER_BIT}G&&(Z|=z.DEPTH_BUFFER_BIT),q&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),wt.dispose(),J.dispose(),Mt.dispose(),St.dispose(),ie.dispose(),ue.dispose(),W.dispose(),dt.dispose(),Xt.dispose(),$.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",ei),ot.removeEventListener("sessionend",qh),es.stop()};function lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let D=oe.autoReset,G=Tt.enabled,q=Tt.autoUpdate,Z=Tt.needsUpdate,H=Tt.type;k(),oe.autoReset=D,Tt.enabled=G,Tt.autoUpdate=q,Tt.needsUpdate=Z,Tt.type=H}function it(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function tt(D){let G=D.target;G.removeEventListener("dispose",tt),Et(G)}function Et(D){Gt(D),St.remove(D)}function Gt(D){let G=St.get(D).programs;G!==void 0&&(G.forEach(function(q){$.releaseProgram(q)}),D.isShaderMaterial&&$.releaseShaderCache(D))}this.renderBufferDirect=function(D,G,q,Z,H,rt){G===null&&(G=st);let pt=H.isMesh&&H.matrixWorld.determinant()<0,At=Am(D,G,q,Z,H);_t.setMaterial(Z,pt);let vt=q.index,Nt=1;if(Z.wireframe===!0){if(vt=I.getWireframeAttribute(q),vt===void 0)return;Nt=2}let Ot=q.drawRange,Pt=q.attributes.position,Kt=Ot.start*Nt,he=(Ot.start+Ot.count)*Nt;rt!==null&&(Kt=Math.max(Kt,rt.start*Nt),he=Math.min(he,(rt.start+rt.count)*Nt)),vt!==null?(Kt=Math.max(Kt,0),he=Math.min(he,vt.count)):Pt!=null&&(Kt=Math.max(Kt,0),he=Math.min(he,Pt.count));let Pe=he-Kt;if(Pe<0||Pe===1/0)return;dt.setup(H,Z,At,q,vt);let be,fe=mt;if(vt!==null&&(be=F.get(vt),fe=Ft,fe.setIndex(be)),H.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*Me()),fe.setMode(z.LINES)):fe.setMode(z.TRIANGLES);else if(H.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),_t.setLineWidth(Ut*Me()),H.isLineSegments?fe.setMode(z.LINES):H.isLineLoop?fe.setMode(z.LINE_LOOP):fe.setMode(z.LINE_STRIP)}else H.isPoints?fe.setMode(z.POINTS):H.isSprite&&fe.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ut=H._multiDrawStarts,Ae=H._multiDrawCounts,ne=H._multiDrawCount,yn=vt?F.get(vt).bytesPerElement:1,zs=St.get(Z).currentProgram.getUniforms();for(let vn=0;vn<ne;vn++)zs.setValue(z,"_gl_DrawID",vn),fe.render(Ut[vn]/yn,Ae[vn])}else if(H.isInstancedMesh)fe.renderInstances(Kt,Pe,H.count);else if(q.isInstancedBufferGeometry){let Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ae=Math.min(q.instanceCount,Ut);fe.renderInstances(Kt,Pe,Ae)}else fe.render(Kt,Pe)};function _e(D,G,q){D.transparent===!0&&D.side===we&&D.forceSinglePass===!1?(D.side=Ke,D.needsUpdate=!0,oa(D,G,q),D.side=In,D.needsUpdate=!0,oa(D,G,q),D.side=we):oa(D,G,q)}this.compile=function(D,G,q=null){q===null&&(q=D),p=Mt.get(q),p.init(G),y.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),D!==q&&D.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return D.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let rt=H.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let At=rt[pt];_e(At,q,H),Z.add(At)}else _e(rt,q,H),Z.add(rt)}),p=y.pop(),Z},this.compileAsync=function(D,G,q=null){let Z=this.compile(D,G,q);return new Promise(H=>{function rt(){if(Z.forEach(function(pt){St.get(pt).currentProgram.isReady()&&Z.delete(pt)}),Z.size===0){H(D);return}setTimeout(rt,10)}zt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let se=null;function di(D){se&&se(D)}function ei(){es.stop()}function qh(){es.start()}let es=new Gd;es.setAnimationLoop(di),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(D){se=D,ot.setAnimationLoop(D),D===null?es.stop():es.start()},ot.addEventListener("sessionstart",ei),ot.addEventListener("sessionend",qh),this.render=function(D,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(G),G=ot.getCamera()),D.isScene===!0&&D.onBeforeRender(g,D,G,R),p=Mt.get(D,y.length),p.init(G),y.push(p),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),gt.setFromProjectionMatrix(j,Gn,G.reversedDepth),Y=this.localClippingEnabled,xt=ct.init(this.clippingPlanes,Y),m=J.get(D,v.length),m.init(),v.push(m),ot.enabled===!0&&ot.isPresenting===!0){let rt=g.xr.getDepthSensingMesh();rt!==null&&kl(rt,G,-1/0,g.sortObjects)}kl(D,G,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(V,X),kt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,kt&&wt.addToRenderList(m,D),this.info.render.frame++,xt===!0&&ct.beginShadows();let q=p.state.shadowsArray;Tt.render(q,D,G),xt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){let rt=G.cameras;if(H.length>0)for(let pt=0,At=rt.length;pt<At;pt++){let vt=rt[pt];Zh(Z,H,D,vt)}kt&&wt.render(D);for(let pt=0,At=rt.length;pt<At;pt++){let vt=rt[pt];Yh(m,D,vt,vt.viewport)}}else H.length>0&&Zh(Z,H,D,G),kt&&wt.render(D),Yh(m,D,G);R!==null&&w===0&&(Rt.updateMultisampleRenderTarget(R),Rt.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(g,D,G),dt.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],xt===!0&&ct.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function kl(D,G,q,Z){if(D.visible===!1)return;if(D.layers.test(G.layers)){if(D.isGroup)q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(G);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||gt.intersectsSprite(D)){Z&&Ct.setFromMatrixPosition(D.matrixWorld).applyMatrix4(j);let pt=W.update(D),At=D.material;At.visible&&m.push(D,pt,At,q,Ct.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||gt.intersectsObject(D))){let pt=W.update(D),At=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ct.copy(D.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ct.copy(pt.boundingSphere.center)),Ct.applyMatrix4(D.matrixWorld).applyMatrix4(j)),Array.isArray(At)){let vt=pt.groups;for(let Nt=0,Ot=vt.length;Nt<Ot;Nt++){let Pt=vt[Nt],Kt=At[Pt.materialIndex];Kt&&Kt.visible&&m.push(D,pt,Kt,q,Ct.z,Pt)}}else At.visible&&m.push(D,pt,At,q,Ct.z,null)}}let rt=D.children;for(let pt=0,At=rt.length;pt<At;pt++)kl(rt[pt],G,q,Z)}function Yh(D,G,q,Z){let H=D.opaque,rt=D.transmissive,pt=D.transparent;p.setupLightsView(q),xt===!0&&ct.setGlobalState(g.clippingPlanes,q),Z&&_t.viewport(C.copy(Z)),H.length>0&&ra(H,G,q),rt.length>0&&ra(rt,G,q),pt.length>0&&ra(pt,G,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Zh(D,G,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Pn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?gr:Xn,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let rt=p.state.transmissionRenderTarget[Z.id],pt=Z.viewport||C;rt.setSize(pt.z*g.transmissionResolutionScale,pt.w*g.transmissionResolutionScale);let At=g.getRenderTarget(),vt=g.getActiveCubeFace(),Nt=g.getActiveMipmapLevel();g.setRenderTarget(rt),g.getClearColor(A),U=g.getClearAlpha(),U<1&&g.setClearColor(16777215,.5),g.clear(),kt&&wt.render(q);let Ot=g.toneMapping;g.toneMapping=Ei;let Pt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),xt===!0&&ct.setGlobalState(g.clippingPlanes,Z),ra(D,q,Z),Rt.updateMultisampleRenderTarget(rt),Rt.updateRenderTargetMipmap(rt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let he=0,Pe=G.length;he<Pe;he++){let be=G[he],fe=be.object,Ut=be.geometry,Ae=be.material,ne=be.group;if(Ae.side===we&&fe.layers.test(Z.layers)){let yn=Ae.side;Ae.side=Ke,Ae.needsUpdate=!0,Kh(fe,q,Z,Ut,Ae,ne),Ae.side=yn,Ae.needsUpdate=!0,Kt=!0}}Kt===!0&&(Rt.updateMultisampleRenderTarget(rt),Rt.updateRenderTargetMipmap(rt))}g.setRenderTarget(At,vt,Nt),g.setClearColor(A,U),Pt!==void 0&&(Z.viewport=Pt),g.toneMapping=Ot}function ra(D,G,q){let Z=G.isScene===!0?G.overrideMaterial:null;for(let H=0,rt=D.length;H<rt;H++){let pt=D[H],At=pt.object,vt=pt.geometry,Nt=pt.group,Ot=pt.material;Ot.allowOverride===!0&&Z!==null&&(Ot=Z),At.layers.test(q.layers)&&Kh(At,G,q,vt,Ot,Nt)}}function Kh(D,G,q,Z,H,rt){D.onBeforeRender(g,G,q,Z,H,rt),D.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),H.onBeforeRender(g,G,q,Z,D,rt),H.transparent===!0&&H.side===we&&H.forceSinglePass===!1?(H.side=Ke,H.needsUpdate=!0,g.renderBufferDirect(q,G,Z,H,D,rt),H.side=In,H.needsUpdate=!0,g.renderBufferDirect(q,G,Z,H,D,rt),H.side=we):g.renderBufferDirect(q,G,Z,H,D,rt),D.onAfterRender(g,G,q,Z,H,rt)}function oa(D,G,q){G.isScene!==!0&&(G=st);let Z=St.get(D),H=p.state.lights,rt=p.state.shadowsArray,pt=H.state.version,At=$.getParameters(D,H.state,rt,G,q),vt=$.getProgramCacheKey(At),Nt=Z.programs;Z.environment=D.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(D.isMeshStandardMaterial?ue:ie).get(D.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&D.envMap===null?G.environmentRotation:D.envMapRotation,Nt===void 0&&(D.addEventListener("dispose",tt),Nt=new Map,Z.programs=Nt);let Ot=Nt.get(vt);if(Ot!==void 0){if(Z.currentProgram===Ot&&Z.lightsStateVersion===pt)return $h(D,At),Ot}else At.uniforms=$.getUniforms(D),D.onBeforeCompile(At,g),Ot=$.acquireProgram(At,vt),Nt.set(vt,Ot),Z.uniforms=At.uniforms;let Pt=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Pt.clippingPlanes=ct.uniform),$h(D,At),Z.needsLights=Cm(D),Z.lightsStateVersion=pt,Z.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.lightProbe.value=H.state.probe,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.directionalShadowMap.value=H.state.directionalShadowMap,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotShadowMap.value=H.state.spotShadowMap,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMap.value=H.state.pointShadowMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ot,Z.uniformsList=null,Ot}function Jh(D){if(D.uniformsList===null){let G=D.currentProgram.getUniforms();D.uniformsList=Mr.seqWithValue(G.seq,D.uniforms)}return D.uniformsList}function $h(D,G){let q=St.get(D);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Am(D,G,q,Z,H){G.isScene!==!0&&(G=st),Rt.resetTextureUnits();let rt=G.fog,pt=Z.isMeshStandardMaterial?G.environment:null,At=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:us,vt=(Z.isMeshStandardMaterial?ue:ie).get(Z.envMap||pt),Nt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ot=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pt=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,he=!!q.morphAttributes.color,Pe=Ei;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pe=g.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=be!==void 0?be.length:0,Ut=St.get(Z),Ae=p.state.lights;if(xt===!0&&(Y===!0||D!==S)){let rn=D===S&&Z.id===M;ct.setState(Z,D,rn)}let ne=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Ae.state.version||Ut.outputColorSpace!==At||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==vt||Z.fog===!0&&Ut.fog!==rt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==Nt||Ut.vertexTangents!==Ot||Ut.morphTargets!==Pt||Ut.morphNormals!==Kt||Ut.morphColors!==he||Ut.toneMapping!==Pe||Ut.morphTargetsCount!==fe)&&(ne=!0):(ne=!0,Ut.__version=Z.version);let yn=Ut.currentProgram;ne===!0&&(yn=oa(Z,G,H));let zs=!1,vn=!1,qr=!1,Ee=yn.getUniforms(),En=Ut.uniforms;if(_t.useProgram(yn.program)&&(zs=!0,vn=!0,qr=!0),Z.id!==M&&(M=Z.id,vn=!0),zs||S!==D){_t.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ee.setValue(z,"projectionMatrix",D.projectionMatrix),Ee.setValue(z,"viewMatrix",D.matrixWorldInverse);let hn=Ee.map.cameraPosition;hn!==void 0&&hn.setValue(z,ut.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&Ee.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ee.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,vn=!0,qr=!0)}if(H.isSkinnedMesh){Ee.setOptional(z,H,"bindMatrix"),Ee.setOptional(z,H,"bindMatrixInverse");let rn=H.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ee.setValue(z,"boneTexture",rn.boneTexture,Rt))}H.isBatchedMesh&&(Ee.setOptional(z,H,"batchingTexture"),Ee.setValue(z,"batchingTexture",H._matricesTexture,Rt),Ee.setOptional(z,H,"batchingIdTexture"),Ee.setValue(z,"batchingIdTexture",H._indirectTexture,Rt),Ee.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(z,"batchingColorTexture",H._colorsTexture,Rt));let Cn=q.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&nt.update(H,q,yn),(vn||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,Ee.setValue(z,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(En.envMap.value=vt,En.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(En.envMapIntensity.value=G.environmentIntensity),vn&&(Ee.setValue(z,"toneMappingExposure",g.toneMappingExposure),Ut.needsLights&&Em(En,qr),rt&&Z.fog===!0&&et.refreshFogUniforms(En,rt),et.refreshMaterialUniforms(En,Z,O,B,p.state.transmissionRenderTarget[D.id]),Mr.upload(z,Jh(Ut),En,Rt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mr.upload(z,Jh(Ut),En,Rt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ee.setValue(z,"center",H.center),Ee.setValue(z,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(z,"normalMatrix",H.normalMatrix),Ee.setValue(z,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let rn=Z.uniformsGroups;for(let hn=0,Vl=rn.length;hn<Vl;hn++){let ns=rn[hn];Xt.update(ns,yn),Xt.bind(ns,yn)}}return yn}function Em(D,G){D.ambientLightColor.needsUpdate=G,D.lightProbe.needsUpdate=G,D.directionalLights.needsUpdate=G,D.directionalLightShadows.needsUpdate=G,D.pointLights.needsUpdate=G,D.pointLightShadows.needsUpdate=G,D.spotLights.needsUpdate=G,D.spotLightShadows.needsUpdate=G,D.rectAreaLights.needsUpdate=G,D.hemisphereLights.needsUpdate=G}function Cm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,G,q){let Z=St.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),St.get(D.texture).__webglTexture=G,St.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,G){let q=St.get(D);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let Rm=z.createFramebuffer();this.setRenderTarget=function(D,G=0,q=0){R=D,b=G,w=q;let Z=!0,H=null,rt=!1,pt=!1;if(D){let vt=St.get(D);if(vt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1;else if(vt.__webglFramebuffer===void 0)Rt.setupRenderTarget(D);else if(vt.__hasExternalTextures)Rt.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Pt=D.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&St.has(Pt)&&(D.width!==Pt.image.width||D.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(D)}}let Nt=D.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let Ot=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ot[G])?H=Ot[G][q]:H=Ot[G],rt=!0):D.samples>0&&Rt.useMultisampledRTT(D)===!1?H=St.get(D).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[q]:H=Ot,C.copy(D.viewport),E.copy(D.scissor),L=D.scissorTest}else C.copy(K).multiplyScalar(O).floor(),E.copy(at).multiplyScalar(O).floor(),L=ht;if(q!==0&&(H=Rm),_t.bindFramebuffer(z.FRAMEBUFFER,H)&&Z&&_t.drawBuffers(D,H),_t.viewport(C),_t.scissor(E),_t.setScissorTest(L),rt){let vt=St.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,vt.__webglTexture,q)}else if(pt){let vt=G;for(let Nt=0;Nt<D.textures.length;Nt++){let Ot=St.get(D.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,q,vt)}}else if(D!==null&&q!==0){let vt=St.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(D,G,q,Z,H,rt,pt,At=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){_t.bindFramebuffer(z.FRAMEBUFFER,vt);try{let Nt=D.textures[At],Ot=Nt.format,Pt=Nt.type;if(!Lt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=D.width-Z&&q>=0&&q<=D.height-H&&(D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At),z.readPixels(G,q,Z,H,It.convert(Ot),It.convert(Pt),rt))}finally{let Nt=R!==null?St.get(R).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(D,G,q,Z,H,rt,pt,At=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt)if(G>=0&&G<=D.width-Z&&q>=0&&q<=D.height-H){_t.bindFramebuffer(z.FRAMEBUFFER,vt);let Nt=D.textures[At],Ot=Nt.format,Pt=Nt.type;if(!Lt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At),z.readPixels(G,q,Z,H,It.convert(Ot),It.convert(Pt),0);let he=R!==null?St.get(R).__webglFramebuffer:null;_t.bindFramebuffer(z.FRAMEBUFFER,he);let Pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await md(z,Pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Kt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(Kt),z.deleteSync(Pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,G=null,q=0){let Z=Math.pow(2,-q),H=Math.floor(D.image.width*Z),rt=Math.floor(D.image.height*Z),pt=G!==null?G.x:0,At=G!==null?G.y:0;Rt.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,pt,At,H,rt),_t.unbindTexture()};let Im=z.createFramebuffer(),Pm=z.createFramebuffer();this.copyTextureToTexture=function(D,G,q=null,Z=null,H=0,rt=null){rt===null&&(H!==0?(or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=H,H=0):rt=0);let pt,At,vt,Nt,Ot,Pt,Kt,he,Pe,be=D.isCompressedTexture?D.mipmaps[rt]:D.image;if(q!==null)pt=q.max.x-q.min.x,At=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,Ot=q.min.y,Pt=q.isBox3?q.min.z:0;else{let Cn=Math.pow(2,-H);pt=Math.floor(be.width*Cn),At=Math.floor(be.height*Cn),D.isDataArrayTexture?vt=be.depth:D.isData3DTexture?vt=Math.floor(be.depth*Cn):vt=1,Nt=0,Ot=0,Pt=0}Z!==null?(Kt=Z.x,he=Z.y,Pe=Z.z):(Kt=0,he=0,Pe=0);let fe=It.convert(G.format),Ut=It.convert(G.type),Ae;G.isData3DTexture?(Rt.setTexture3D(G,0),Ae=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Rt.setTexture2DArray(G,0),Ae=z.TEXTURE_2D_ARRAY):(Rt.setTexture2D(G,0),Ae=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let ne=z.getParameter(z.UNPACK_ROW_LENGTH),yn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),zs=z.getParameter(z.UNPACK_SKIP_PIXELS),vn=z.getParameter(z.UNPACK_SKIP_ROWS),qr=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Nt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ot),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pt);let Ee=D.isDataArrayTexture||D.isData3DTexture,En=G.isDataArrayTexture||G.isData3DTexture;if(D.isDepthTexture){let Cn=St.get(D),rn=St.get(G),hn=St.get(Cn.__renderTarget),Vl=St.get(rn.__renderTarget);_t.bindFramebuffer(z.READ_FRAMEBUFFER,hn.__webglFramebuffer),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vl.__webglFramebuffer);for(let ns=0;ns<vt;ns++)Ee&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(D).__webglTexture,H,Pt+ns),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.get(G).__webglTexture,rt,Pe+ns)),z.blitFramebuffer(Nt,Ot,pt,At,Kt,he,pt,At,z.DEPTH_BUFFER_BIT,z.NEAREST);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(H!==0||D.isRenderTargetTexture||St.has(D)){let Cn=St.get(D),rn=St.get(G);_t.bindFramebuffer(z.READ_FRAMEBUFFER,Im),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pm);for(let hn=0;hn<vt;hn++)Ee?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Cn.__webglTexture,H,Pt+hn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Cn.__webglTexture,H),En?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rn.__webglTexture,rt,Pe+hn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rn.__webglTexture,rt),H!==0?z.blitFramebuffer(Nt,Ot,pt,At,Kt,he,pt,At,z.COLOR_BUFFER_BIT,z.NEAREST):En?z.copyTexSubImage3D(Ae,rt,Kt,he,Pe+hn,Nt,Ot,pt,At):z.copyTexSubImage2D(Ae,rt,Kt,he,Nt,Ot,pt,At);_t.bindFramebuffer(z.READ_FRAMEBUFFER,null),_t.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else En?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Ae,rt,Kt,he,Pe,pt,At,vt,fe,Ut,be.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,rt,Kt,he,Pe,pt,At,vt,fe,be.data):z.texSubImage3D(Ae,rt,Kt,he,Pe,pt,At,vt,fe,Ut,be):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,rt,Kt,he,pt,At,fe,Ut,be.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,rt,Kt,he,be.width,be.height,fe,be.data):z.texSubImage2D(z.TEXTURE_2D,rt,Kt,he,pt,At,fe,Ut,be);z.pixelStorei(z.UNPACK_ROW_LENGTH,ne),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,zs),z.pixelStorei(z.UNPACK_SKIP_ROWS,vn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qr),rt===0&&G.generateMipmaps&&z.generateMipmap(Ae),_t.unbindTexture()},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&Rt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Rt.setTextureCube(D,0):D.isData3DTexture?Rt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Rt.setTexture2DArray(D,0):Rt.setTexture2D(D,0),_t.unbindTexture()},this.resetState=function(){b=0,w=0,R=null,_t.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};function pn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new de,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Yd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let x=Yd(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Yd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new jt(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let x=0;x<e;x++){let _=u.getComponent(f,x);a.setComponent(f+h,x,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var Kn=Math.PI,ln=1053473,Sr=9410206,Yn=14809087;function Zn(i,t,e,n,s,r,o,a=0,c=0){let l=new qt(new me(t,e),o);return l.position.set(n,s,r),l.rotation.set(c,a,0,"YXZ"),i.add(l),l}function ah(i,t){return new ve({uniforms:{time:t},side:we,vertexShader:`
 varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;uniform float time;
 void main(){
 vec2 p=q-.5;
 float w=sin(q.x*7.+time*.53)+cos(q.y*5.+time*.95);
 vec3 c=.55+.45*cos(vec3(3.2,4.5,5.9)+w+q.y*2.);
 `+{hall:"c=mix(c,vec3(.6,.87,1.),.25);c*=.88+.12*step(.011,min(fract(q.x*6.),fract(q.y*10.)));",pod:"float d=max(abs(p.x),abs(p.y));vec2 cell=floor(p*35./max(d,.02));float r=fract(log(d+.01)*2.-time*1.85);c=vec3(.1,.66,1.)*(.1+r*r)*(.6+.4*sin(dot(cell,vec2(.2,1.3))));",data:"float r=sin(q.x*33.+time+sin(p.y*4.));float a=abs(p.y-r*.21);c*=.04+exp(-7.*a)*1.85*step(.15,fract(q.x*115.))*step(.14,fract(q.y*46.));"}[i]+"gl_FragColor=vec4(c,1.);}"})}function Zd(i,t,e,n,s,r){let{box:o,light:a,round:c,ball:l,finish:u}=e,h={value:0},f=(p,v,y,g,T=ln,b=5.8)=>{o(p,b/2,v,y,b,g,T),s(p,v,y,g,b)},d=(p,v,y,g,T)=>n(t,p,v,y,g,T,.58,"#0d121f","#edfaff"),x=(p,v,y,g,T=0)=>Zn(t,v,5.8,y,2.88,g,new ve({uniforms:{city:{value:p}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D city;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}),T),_=14803678;o(0,5.94,0,36,.3,32,i===14?_:724504),o(0,2.9,15.84,36,5.8,.25,i===14?_:ln);for(let p=-12;p<12;p++)for(let v=-11;v<11;v++){let y=i===14&&v>=-2?14473680:i===46?2239040:1119783;o(p*1.5+.75,-.06,v*1.5+.75,1.494,.12,1.494,y)}if(i!==46){f(0,-15.57,36,.4);for(let p of[-1,1])f(p*17.85,0,.24,32,i===14?_:ln)}if(i===14){for(let v of[-1,1]){f(v*11,-3,13,.46,_),f(v*4.56,-9.3,.2,12.5),a(v*4.34,2.69,-3.27,.056,5.38,.06,Yn),f(v*2.04,.95,.59,2.26,Sr,1),a(v*2.04,1.02,1,.57,.038,2.18,6352351);for(let y=0;y<5;y++)c(v*(5+y*2.5),2.9,11,.5,5.8,.5,_),s(v*(5+y*2.5),11,.5,.5,5.8)}o(0,5,-2.98,9,1.63,.51,ln),d("SHIBUYA SKY     \u2191     SKY GATE",0,4.84,-2.69,7.5),d("TICKETS   /   \u30C1\u30B1\u30C3\u30C8\u30AB\u30A6\u30F3\u30BF\u30FC",10.6,3.33,-2.74,7.33),f(10.6,.02,10,1.64,_,1.18),a(10.6,1.19,.86,10,.06,.04,Yn);for(let v=0;v<4;v++){let y=7+v*2.38;o(y,1.51,0,.97,.54,.11,ln),a(y,1.5,.062,.91,.44,.019,4424877),n(t,"0"+(v+1),y,2.46,-2.73,1,.48);for(let g=0;g<4;g++)c(y,.54,3+g*1.68,.055,1.08,.055,Sr),c(y,.035,3+g*1.68,.43,.07,.43,Sr),g<3&&o(y,.9,3.84+g*1.68,.03,.12,1.67,2372437);s(y,5.52,.17,5.23,1.1)}let p=document.getElementById("sq-photo-14");if(p){let v=new Ln().load("data:image/webp;base64,"+p.textContent);v.colorSpace=ce,Zn(t,11.7,4.55,-10.86,2.35,-2.73,new Jt({map:v})),d("Photo: Wikipedia user -Wpcpey  /  2019",-11,.44,-2.7,6.5)}for(let v=-15;v<=15;v+=3)for(let y=0;y<=15;y+=3)a(v,5.77,y,.19,.04,.19,16777211);o(0,5.53,-9.32,9,.56,12.4,ln),Zn(t,7.85,11.85,0,5.16,-9.3,ah("hall",h),0,Kn/2);for(let v of[-3,0,3])o(v,1.98,-15.28,2.71,3.96,.16,2369593),a(v,2,-15.18,.028,4,.02,Yn),a(v,4,-15.18,2.7,.035,.03,Yn);d("TRANSITION POD    \u2191    45F",0,4.48,-15.18,5);for(let v of[-1,1])a(v*3.73,.015,-9,.038,.02,12,Yn)}if(i===45){for(let p of[-1,1]){f(p*10.65,0,14.1,31.5,1053210),a(p*1.86,.015,0,.037,.025,31.5,Yn);for(let v=0;v<9;v++){let y=13-v*3.17;a(p*3.42,2.85,y,.05,5.77,.05,Yn,0,p*.048*Math.sin(v*.81)),a(p*2.75,.019,y,1.6,.02,.044,Yn)}}for(let p=0;p<9;p++)a(0,5.62,13-p*3.17,7,.048,.05,Yn,0,.037*Math.sin(p));for(let p=0;p<23;p++)o(0,.073+p*.074,-6-p*.38,3.7,.145+p*.15,.39,4540759),a(0,.147+p*.15,-5.82-p*.38,3.7,.019,.032,8895966);for(let p of[-1,1])for(let v=0;v<22;v++)o(p*1.94,.68+v*.15,-6-v*.38,.18,1.36,.4,2500405);a(0,4.55,-15.21,6.51,2.24,.08,11198463),d("46F   \u2191   SKY GALLERY",0,4.52,-15.14,4)}if(i===46){x(r[0],36,0,-15.9);for(let b of[-1,1]){x(r[b<0?1:2],32,b*17.86,0,-b*Kn/2);for(let w=-7;w<=7;w++)o(b*17.69,2.89,w*2,.15,5.78,.115,1054246);o(b*17.7,.17,0,.3,.34,32,ln)}for(let b=-9;b<=9;b++)o(b*2,2.89,-15.75,.105,5.78,.15,ln);o(0,.18,-15.75,36,.36,.22,ln),f(-4.4,0,11.8,12,1185318),f(8.76,-.9,4.6,10.2,1185318);let p=document.createElement("canvas");p.width=1536,p.height=288;let v=p.getContext("2d"),y=new We(p);y.colorSpace=ce;let g=-1;t.onBeforeRender=()=>{let b=Math.floor(h.value*14);if(b===g)return;g=b,v.fillStyle="#121521",v.fillRect(0,0,1536,288),v.font="200 232px system-ui",v.textBaseline="middle";let w=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Tokyo",hour12:!1}),R=v.measureText(w+"   ").width;for(let M=-(b*4%R);M<1536;M+=R)v.fillStyle="#fed8aa",v.fillText(w,M,136),v.strokeStyle="#75ddfd",v.strokeText(w,M+9,144);y.needsUpdate=!0},Zn(t,11.6,2.22,-4.42,2.37,6.03,new Jt({map:y})),Zn(t,11.6,3.6,-4.42,2.4,-6.03,ah("data",h),Kn),d("TIME RIVER",-4,4.07,6.06,4.15),d("DATA SCAPE",-4,4.63,-6.05,4.15),d("SKY STAGE  \u2191  \u5C4B\u4E0A",4,4.5,4.3,4.89);for(let b=0;b<13;b++)for(let w=0;w<10;w++){let R=b*2.65-16,M=w*3.2-14.4,S=4.93+.37*Math.cos(w*.53+b*.78);c(R,(S+5.8)/2,M,.018,5.8-S,.018,ln),a(R,S,M,.104,.12,.104,[9560063,9662975,16757225,6261247][(b+w)%4])}for(let b of[-7,7]){s(b,-14,3.35,.24,4),o(b,2.4,-14,.08,4.8,.08,ln);for(let w=-1;w<=1;w++)for(let R=-1;R<=1;R++){let M=b+1.12*w,S=2.4+.74*R;o(M,S,-14,1.12,.71,.09,ln);let C=new Jt({map:r[0]}),L=Zn(t,1.03,.62,M,S,-13.94,C).geometry.attributes.uv;for(let A=0;A<L.count;A++)L.setXY(A,(L.getX(A)+1+w)/3,(L.getY(A)+1+R)/3)}d("PARALLEL WINDOWS",b,3.98,-13.95,4.6)}for(let b=0;b<7;b++)for(let w=0;w<6;w++)o(6.39,.56+w*.56,-4.6+b*1.23,.17,.54,1.19,4805217),a(6.27,.58+w*.56,-4.19+b*1.23,.05,.065,.055,10019311);d("LOCKERS",8.75,3.49,4.27,3),n(t,"SHIBUYA SKY   /   SOUVENIR SHOP",-10.33,3.63,-.25,8,.65,"#141c28","#ffffff",-Kn/2),s(-10.68,0,.9,10.8,3);for(let b=-2;b<=2;b++){o(-10.56,1.6,b*2.12,.46,3.15,2,9791556);for(let w=0;w<4;w++){let R=.33+.69*w;o(-10.82,R,b*2.12,.61,.08,2,14460012),a(-11.13,R,b*2.12,.03,.038,2,16768430);for(let M=-2;M<=2;M++)o(-10.92,R+.26,b*2.12+M*.35,.28,.41,.29,[3163245,14799551,10007778][(b+w+M+6)%3])}}f(10.9,11.86,8,1.35,8803889,1.18),a(10.9,1.19,11.18,8.1,.05,.1,16763e3),n(t,"Paradise Lounge",10.8,3.14,15.64,6,.8,"#2e1f27","#ffd295",Kn);for(let b=8;b<=14;b+=1.5)c(b,.51,10.21,.12,1,.12,Sr),c(b,1,10.21,.62,.13,.62,9987906),s(b,10.21,.6,.6,1);let T=document.getElementById("sq-photo-46");if(T){let b=new Ln().load("data:image/webp;base64,"+T.textContent);b.colorSpace=ce,Zn(t,10.8,4.24,-7,2.52,15.65,new Jt({map:b}),Kn)}}u();let m=new ye;return m.visible=!1,i===14&&(Zn(m,18,8,0,0,-2.44,ah("pod",h)),m.position.y=20,t.add(m)),{time:h,pod:m}}function Kd(i,t,e,n){let s=new ye,r=[];s.position.set(160.1,281.08,128.3),s.rotation.y=.393,s.updateMatrixWorld(),i.add(s);let{box:o,light:a,finish:c}=e(s),l=11766120,u=16768173;function h(m,p,v,y,g,T){o(m,p-.14,v,y,.28,g,T),r.push(new pe(y,.28,g).translate(m,p-.14,v).applyMatrix4(s.matrixWorld))}for(let m of[-1,1]){h(m*16.3,-.12,0,10.6,22,l),h(0,-.12,m*16.3,43.2,10.6,l);for(let p=0;p<4;p++){let v=-.08+p*.145;h(m*(14.65-p*.43),v,0,.44,21,l),h(0,v,m*(14.65-p*.43),21,.44,l),a(m*(14.84-p*.43),v+.005,0,.035,.022,21,u),a(0,v+.005,m*(14.84-p*.43),21,.022,.035,u)}h(m*12.04,.18,0,1.79,21,l),h(0,.18,m*12.04,21,1.79,l);for(let p=-53;p<=53;p++)o(p*.4,-.114,m*16.3,.012,.008,10.55,7819841),o(m*16.3,-.114,p*.2,10.5,.008,.014,8412484)}for(let m=0;m<9;m++){let p=6.8-m*.64;o(-20.95+p/2,-.083+m*.005,-20.95+p/2,p,.025,p,m%2?13290448:16117213)}let f=new xo({color:11394559,transparent:!0,opacity:.14,roughness:.14,side:we,depthWrite:!1});for(let m of[-1,1])for(let p=-10;p<10;p++){let v=p*2.1+1.05,y=m<0&&p<-7?1.36:2.38;for(let g of[0,1]){let T=g?21*m:v,b=g?v:21*m;Zn(s,2.09,y,T,y/2-.12,b,f,g*Kn/2),o(T,y-.12,b,g?.043:2.1,.035,g?2.1:.043,Sr),o(T-(g?0:1.04),y/2-.12,b-(g?1.04:0),.034,y,.034,Sr)}}for(let m=0;m<5;m++){let p=-9+m*3.7;for(let v=0;v<=22;v++){let y=-13.25-v*.158,g=.04+.0021*v*v;o(p,g,y,3.5,.035,.055,15196630),v===22&&o(p,g,y,3.7,.12,.14,l)}for(let v=0;v<31;v++)for(let y=0;y<4;y++){let g=-13.68-y*.87,T=.04+.0021*((y+.5)*5.5)**2;o(p-1.63+v*.108,T,g,.035,.024,.91,15658732,0,0,Math.atan(.146*(y+.5)))}for(let v=0;v<6;v++)r.push(new pe(3.54,.12,.59).translate(p,.0021*((v+.5)*3.7)**2-.02,-13.54-v*.58).applyMatrix4(s.matrixWorld))}let d=document.createElement("canvas");d.width=d.height=512;let x=d.getContext("2d");x.fillStyle="#edece9",x.fillRect(0,0,512,512),x.translate(256,256),x.fillStyle=x.strokeStyle="#234469",x.lineWidth=12,x.beginPath(),x.arc(0,0,188,0,2*Kn),x.stroke(),x.rotate(.393);for(let m of["N","E","S","W"])x.font="bold 46px sans-serif",x.textAlign="center",x.fillText(m,0,-204),x.beginPath(),x.moveTo(0,-175),x.lineTo(36,0),x.lineTo(-36,0),x.fill(),x.rotate(Kn/2);let _=new We(d);_.colorSpace=ce,h(-17.8,.06,12.7,5.6,5.6,l),Zn(s,5.22,5.22,-17.8,.074,12.7,new Jt({map:_}),0,-Kn/2),h(16.35,.03,11.93,5.8,9.5,ln);for(let m=0;m<21;m++){let p=7.7+m*.405;o(16.35,.06,p,5.3,.04,.38,6645625),a(16.35,.093,p-.18,5.3,.018,.024,Yn)}for(let m of[13.6,16.35,19.1])Zn(s,9.7,1.05,m,.59,11.95,f,Kn/2),o(m,1.15,11.95,.096,.12,9.75,ln);for(let m=0;m<2;m++)for(let p=0;p<7;p++){let v=m?17:-10+p*3,y=m?-10+p*3:17,g=new qt(new nn(.44,.035,1,10,1,!0),new ve({transparent:!0,depthWrite:!1,blending:_s,uniforms:{t:n,phase:{value:p*.24}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;uniform float t,phase;void main(){gl_FragColor=vec4(.43,.63,1.,(.12+.08*sin(t*.8+phase))*(1.-h));}"})),T=new N(m?-22:p*2-6,35,m?p*2-6:-22),b=new N(v,.16,y);g.position.lerpVectors(b,T,.5),g.scale.y=b.distanceTo(T),g.quaternion.setFromUnitVectors(new N(0,1,0),T.sub(b).normalize()),s.add(g),o(v,.01,y,.54,.27,.54,ln),a(v,.16,y,.34,.04,.34,Yn)}c(),t.push(pn(r))}function Jd(i){let t=i.attributes.position;for(let e=0;e<t.count;e++){if(t.getY(e)<280.88)continue;let n=t.getX(e)-160.1,s=t.getZ(e)-128.3,r=Math.max(Math.abs(.924*n-.383*s),Math.abs(.383*n+.924*s));r>11.14&&r<22.6&&t.setY(e,280.87)}}function $d(i,t,e){if(i.mode!=="walk"||i.y<228||i.y>231)return;let n=Math.cos(.393),s=Math.sin(.393),r=(f,d)=>[(f-160.1)*n-(d-128.3)*s,(f-160.1)*s+(d-128.3)*n],[o,a]=r(t,e),[c,l]=r(i.x,i.z);if(Math.max(Math.abs(o),Math.abs(a))>20.56)return;let u=re.clamp(c,-20.55,20.55),h=re.clamp(l,-20.55,20.55);u===c&&h===l||(i.x=160.1+n*u+s*h,i.z=128.3-s*u+n*h)}var dy={"-2":["TACO RICO|UP Noodle|YAKITORI STAND IPPON","JUICE STAND BUBBLES","PARIYA|PAPABUBBLE|GARGANTUA","bread -12 -7;fruit -5 -7;cake 2 -7;pot 10 -5;bread -5 0;fruit 3 0;cafe -12 6;cake 11 4"],"-1":["GOURMET MARKET","KINOKUNIYA","GOURMET MARKET","fruit -12 -4;fruit -12 2;bread -6 -7;bread -6 -2;bread -6 3;fruit 1 -7;fruit 1 -2;pot 8 -7;pot 8 -2;fruit 13 4"],1:["RAN'S DONUTS|EN VEDETTE|DEMEL","\u30A8\u30AD\u30E5\u30FC\u30C8 \u30A8\u30C7\u30A3\u30B7\u30E7\u30F3","FRAN\xC7AIS|\xC9CHIR\xC9","cake -13 4;cake -9 -4;bread -3 -4;cake 3 -4;cake 9 -4;cafe 13 5;bread -6 3;cake 6 3"],2:["NIKE|CONVERSE TOKYO","Calvin Klein","EYEVAN|A\u0113sop","shoes -12 -5;shoes -12 5;cloth -4 -6;bag 4 -6;dress -4 1;scent 5 1;scent 13 -2"],3:["sacai|GIVENCHY","BALENCIAGA     /     SAINT LAURENT","Maison Francis Kurkdjian","dress -13 -4;bag -12 6;bag -6 -4;dress 2 -4;cloth 9 -4;shoes -3 3;shoes 4 3;scent 13 4"],4:["TATRAS|BRITISH MADE|New Balance","THE TOKYO","SMITH TEAMAKER","cloth -12 -7;shoes -12 4;bag -5 -4;bag 1 -4;dress 7 -4;cafe 13 -7;cafe 13 0;scent -4 3;lamp 7 5"],5:["LONGCHAMP|kate spade|COACH","\uFF0BQ GOODS","ABC-MART SPORTS|MAKE ART YOUR ZOO","bag -12 -6;bag -12 0;bag -12 6;shoes -5 -6;shoes 1 -6;shoes 6 -6;bag -5 0;shoes 1 0;shoes 7 0;shoes 13 -4;bag 13 5"],6:["SUQQU|POLA|SK-II","\uFF0BQ BEAUTY","FANCL|ReFa|LANC\xD4ME","scent -13 -7;scent -7 -7;scent -1 -7;scent 5 -7;scent 12 -7;scent -13 -1;scent -7 -1;scent -1 -1;scent 5 -1;scent 12 -1;scent -13 5;scent -7 5;scent 6 5;scent 12 5"],7:["\xC9DIFICE et I\xC9NA|PUBLIC TOKYO|PUMA","TOMORROWLAND","ete bijoux","cloth -12 -6;dress -12 2;shoes -12 8;cloth -3 -4;dress 3 -4;bag 12 3;scent 12 9"],8:["JOURNAL STANDARD|KEY TREY","KURA CHIKA by PORTER","UNITED ARROWS","dress -12 -7;cloth -12 0;bag -12 7;bag -4 -6;cloth 3 -6;dress 12 -5;cloth 12 4"],9:["garage SHIBUYA","A&F COUNTRY","TULLY\u2019S COFFEE","plant -13 -7;plant -8 -5;plant -13 0;plant -8 2;plant -12 7;tent 0 -6;shoes 6 -6;cafe 12 1;cafe 12 7;cafe 5 5"],10:["HANDS","\u30CF\u30F3\u30BA    /    HANDS","ocha room ashita ITOEN","pot -13 -6;books -7 -6;lamp -13 0;books -7 0;pot -13 6;lamp -7 6;pot 0 -4;books 6 -4;cafe 13 -6;cafe 13 1;bag 8 6"],11:["\u4E2D\u5DDD\u653F\u4E03\u5546\u5E97","TSUTAYA BOOKSTORE    /    SHARE LOUNGE","\u571F\u5C4B\u9784\u88FD\u9020\u6240|Hori\u2019s Watch","pot -13 2;lamp -13 8;books -12 -8;books -6 -8;books 0 -8;books 6 -8;cafe 12 -8;books -4 -2;books 3 -2;bag 12 -1;sofa 6 6"],12:["TEPPANYAKI 10|\u3068\u308A\u3084\u5E78 NEO|\u3057\u3083\u3076\u3057\u3083\u3076\u3064\u304B\u3060","FOODIES SCRAMBLE     12","\u4E32\u306E\u574A|\u534A\u7B11","sushi -12 -8;cafe -12 -1;cafe -12 6;sushi -4 -4;sushi 3 -4;cafe 13 -5;pot 13 1;cafe 8 6"],13:["La Coquina|PASTA HOUSE|\u3059\u3057\u677E\u6804","FOODIES SCRAMBLE     13","\u3064\u308B\u3068\u3093\u305F\u3093|\u5929\u3077\u3089 \u5929\u5BC5","cafe -12 -7;cafe -12 0;sushi -12 7;plant -7 5;cafe -3 -4;cafe 4 -4;pot 12 -8;cafe 12 1;plant 8 6"],14:["Flying Tiger Copenhagen","SHIBUYA SKY    /    TICKETS","\u304A\u307F\u3084\u3052","pot -13 -6;lamp -13 1;bag -13 7;books -7 -7;gate 5 -7;gate 12 -7;city -5 5;bag 6 5"]};function jd(i,t,e,n,s,r){let o=i.n,a=dy[o];if(!a)return!1;let{box:c,round:l,light:u,ball:h}=e,f=2367780,d=11636829,x=16769702,_=16775921,m=9012612,p=8605493,v=[1,2,6,14].includes(o)?14999250:[4,9,11,13].includes(o)?p:f,y=o<2||o===12||o===13;c(0,5.64,0,36,.16,32,o===13?9460275:o===12?3485487:o===6?14801102:o===10?7819831:15394269);for(let M of[-1,1]){let S=a[M<0?0:2].split("|"),C=27/S.length;S.forEach((E,L)=>{let A=-14+C*(L+.5),U=-M*Math.PI/2;c(M*17.35,2.37,A,.43,4.74,C-.06,v);for(let B=0;B<Math.floor(C*2);B++)c(M*17.08,1.77,A-C/2+B*.5,.11,3.54,.07,d);if(n(t,E,M*17,3.95,A,Math.min(C-.6,7.8),.92,"#262326","#fff5da",U),u(M*17,3.34,A,.16,.06,C-.2,x),o===12||o===13){let B=o===12?3416874:8399653;for(let O=-2;O<=2;O++)c(M*16.86,2.67,A+O*.82,.12,1.22,.79,B);for(let O of[-1,1]){let V=A+O*2.38;l(M*16.77,2.46,V,.51,.94,.51,x);for(let X of[-.5,.5])l(M*16.77,2.46+X,V,.46,.12,.46,f)}return}let P=Math.floor(C/2);for(let B=0;B<P;B++){let O=A-C*.5+1.25+B*1.95;for(let V=0;V<3;V++){c(M*16.77,.59+V*.85,O,.61,.06,1.85,d);for(let X=-2;X<=2;X++)c(M*16.72,.84+V*.85,O+X*.34,.29,.37+.16*Math.sin(X+B+V),.27,[i.tint,_,f,d][(X+2+B+V)%4])}}}),s(M*17.25,0,1.56,29,5)}let T=document.getElementById("sq-photo-"+o),b=T?13:10;if(c(0,2.6,-14.88,35.9,5.2,.56,v),s(0,-15,36,1.1,5),T){let M=new Ln().load("data:image/webp;base64,"+T.textContent);M.colorSpace=ce;let S=new qt(new me(b,4.35),new Jt({map:M}));S.position.set(0,2.22,-14.54),t.add(S),n(t,"Photo: Wikipedia user -Wpcpey  /  2019",4.1,.28,-14.42,4.6,.39)}n(t,a[1],0,4.93,-14.4,b,1,"#211f23","#fff6dc");for(let M of[-1,1]){c(M*b*.5,2.53,-14.16,.28,5.06,.72,d);for(let S=0;S<22;S++)c(M*(7+S*.48),2.21,-14.43,.13,4.42,.24,d);n(t,o===1?"SWEETS":o===11?"BOOKS":o===14?"SKY GATE":i.label,M*11.8,2.6,-14.23,5,1.3)}for(let M of a[3].split(";")){let[S,C,E]=M.split(" "),L=+C,A=+E;if(o===6){let U=L<0?_:f;s(L,A,3.73,2.25,1.45),c(L,.52,A,3.7,1.04,2.2,U),u(L,.12,A,3.73,.055,2.24,x),c(L,1.09,A,3.84,.12,2.29,d);for(let P=-6;P<=6;P++){let B=L+P*.25;l(B,1.34,A+.77,.126,.38,.13,[16047326,_,9781843,f][(P+6)%4]),l(B,1.57,A+.77,.081,.09,.081,d)}for(let P of[-1,1])c(L+P*1.77,1.96,A-.66,.055,1.95,.07,d),l(L+P*.94,1.65,A-.26,.73,.055,.73,d),h(L+P*.94,1.98,A-.26,.76,.76,.068,14671599)}else r(S,L,A);if(y&&["cake","fruit","bread","sushi"].includes(S)){for(let P of[-1,1]){for(let B of[-1,1])c(L+P*1.73,1.59,A+B*1.27,.035,.86,.035,d);u(L,1.98,A+P*1.27,3.53,.042,.054,_)}let U=new qt(new pe(3.48,.83,2.54),new Jt({color:12446207,transparent:!0,opacity:.095,depthWrite:!1}));U.position.set(L,1.6,A),t.add(U)}if(o===6){let U=["BAUM","KANEBO","CLARINS","EST\xC9E LAUDER","ReFa","POLA","RMK","OSAJI","NARS","LANC\xD4ME","SK-II","SHISEIDO","Dior","YSL"][a[3].split(";").indexOf(M)];n(t,U,L,2.82,A-.66,3.47,.53),u(L,3.1,A-.66,3.6,.06,.36,_)}}let w=o===13||o===7?10:-10,R=12.25;if(![-1,1,2,5,6,9,10,11,14].includes(o)){let M=w,S=R;s(M,S,6.4,2.75,3.95);for(let C=0;C<18;C++){let E=.18+C*.187;c(M+C*.34-2.9,E/2,S,.35,E,2.6,m),c(M+C*.34-3.06,E,S,.038,.027,2.6,d)}for(let C of[-1.33,0,1.33])c(M,2.26,S+C,7.02,1,.09,11183522,0,.502),c(M,2.83,S+C,7.05,.1,.14,f,0,.502)}if(o===7||o===8){for(let M of[-1,1]){c(0,.68,5+M*1.83,9,.065,.09,m),c(4.5*M,.68,5,.09,.065,3.72,m);for(let S=-4;S<=4;S+=2)l(S,.35,5+M*1.83,.055,.7,.055,m)}if(s(0,5,9,3.68,1),c(0,.025,5,9,.04,3.6,2499632),o===7)for(let M=0;M<53;M++)h(4.1*Math.sin(M*2.4)-2.8,4.38+.39*Math.cos(M*4),3+1.07*Math.sin(M*3.8),1.46,1.34,1.4,M%3?11780060:14475775)}if(o===8||o===7)for(let M of[-1,1])for(let S=0;S<4;S++)c(4.38*M,.34,3.6+S*.91,.035,.64,.88,m),c(M*(S+.5)*1.08,.34,3.2,1.06,.64,.04,m);if(o===14)for(let M=0;M<3;M++)for(let S=0;S<5;S++)l(3+2.6*M,.53,-4.6+S*1.6,.085,1.06,.085,m),l(3+2.6*M,.06,-4.6+S*1.6,.49,.08,.49,m),S<4&&c(3+2.6*M,.94,-3.8+S*1.6,.04,.13,1.6,3552069);if(o===11)for(let M=-12;M<=12;M+=4){c(M,2,-14.15,3.93,4,.5,p);for(let S=0;S<6;S++){c(M,.36+S*.58,-13.85,3.9,.055,.39,d);for(let C=0;C<28;C++)c(M-1.83+C*.135,.62+S*.58,-13.8,.12,.44+.09*Math.sin(37*C+S),.3,[_,5595763,10048840,p,f][(S+C)%5])}}for(let M=-3;M<=3;M++)for(let S=-3;S<=3;S++)u(M*4.9,5.53,S*4.6,.21,.06,.21,_);if(o===12||o===13||o===-2)for(let M of[-7,0,7]){let S=o===12?2.25:1.18;for(let C=0;C<28;C++){let E=C*Math.PI/14;c(M+S*Math.cos(E),4.77,1+S*Math.sin(E),.12,.13,S*.25,f,-E),C%4===0&&(l(M+S*Math.cos(E),5,1+S*Math.sin(E),.026,1.16,.026,d),h(M+S*Math.cos(E),4.45,1+S*Math.sin(E),.22,.37,.22,x))}}else if(o===3||o===6||o===1)for(let M of[-10,0,10]){c(M,5.28,-2,8,.39,14,_);for(let S of[-1,1])u(M+3.85*S,5,-2,.18,.18,14,_);if(o===1)for(let S=-5;S<=5;S++)c(M,4.88,S-2,8,.1,.1,_,.16*(S%2))}else if(o===4||o===11||o===9)for(let M=-34;M<=34;M++)c(M*.5,5.33,0,.32,.32,31,p);return!0}var py=`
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
\u5915\u7A7A\u306E\u30D1\u30CE\u30E9\u30DE\u56DE\u5ECA|orbit|prism|sofa|\u5EAD|ce7c59`,cl=py.trim().split(`
`).map((i,t)=>{let[e,n,s,r,o,a]=i.split("|"),c=t<7?t-7:t-6;return{n:c,name:e,main:n,left:s,right:r,plan:o,tint:parseInt(a,16),label:(c<0?"B"+-c:c)+"F"}});var Ve=16771007,Ue=2433591,Ri=11233605,ri=14922856,Tr=16775660,my=(...i)=>new N(...i),gy={cake:"P\xC2TISSERIE",fruit:"FRESH MARKET",bread:"BAKERY",shoes:"SHOES",dress:"MAISON",cloth:"STUDIO",bag:"LEATHER",pot:"CERAMICS",desk:"WORKS",sushi:"\u9BA8  \xB7  SUSHI",cafe:"CAF\xC9",books:"BOOKS",plant:"BOTANICA",lamp:"LIGHTING",sofa:"LOUNGE",art:"GALLERY",screen:"CINEMA",scent:"PARFUM",city:"TOKYO",pool:"AQUA",prism:"PRISM",rock:"STONE",orbit:"COSMOS",vinyl:"SOUND"};function Jn(i,t,e,n,s,r,o,a="#252132",c="#ffdda0",l=0){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=a,h.fillRect(0,0,u.width,u.height),h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.57+"px system-ui",h.fillStyle=c,h.fillText(t,384,u.height*.49,714);let f=new We(u);f.colorSpace=ce;let d=new qt(new me(r,o),new Jt({map:f}));d.position.set(e,n,s),d.rotation.y=l,i.add(d)}function ch(i){let t=new Map;function e(s,r,o,a,c,l,u,h,f=0,d=0,x=0){t.has(s)||t.set(s,[]);let _=new Bt().makeRotationFromEuler(new Sn(x,f,d)).scale(my(c,l,u)).setPosition(r,o,a);t.get(s).push([_,new Dt(h)])}function n(){for(let[s,r]of t){let o=s==="round"?new nn(.5,.5,1,24):s==="ball"?new ni(.5,12,8):new pe,a=s==="light"?new Jt:new an({roughness:.66}),c=new ds(o,a,r.length);r.forEach(([l,u],h)=>{c.setMatrixAt(h,l),c.setColorAt(h,u)}),i.add(c)}}return{finish:n,box:e.bind(null,"box"),light:e.bind(null,"light"),round:e.bind(null,"round"),ball:e.bind(null,"ball")}}var Qd=(i,t,e)=>Kd(i,t,ch,e);function xy(i,t){let e=new ye;e.position.set(142,t,93.7),e.rotation.y=Math.PI+.394,i.add(e);let{box:n,light:s,finish:r}=ch(e);n(0,1.9,-.82,7,3.8,2,Ue);for(let o=-3;o<=3;o++)n(o,1.55,.2,.92,3.1,.1,Math.abs(o)<2?5256761:11039048),s(o+.46,1.5,.29,.025,3,.04,Ve);n(0,3.5,-.32,7.6,.16,3.28,Ue),s(0,3.43,1.32,7.5,.06,.03,Ve),Jn(e,"SHIBUYA  SCRAMBLE  SQUARE",0,3.82,1.32,7.5,.73),Jn(e,"1F   \u5165\u53E3   ENTER",0,1.72,.31,2.75,.54),r()}var Io=i=>i.mode==="walk"&&(i.y<.15&&Math.hypot(i.x-142,i.z-93.7)<9||i.y>218&&Math.hypot(i.x-160.1,i.z-128.3)<32),ll=cl.map(i=>[i.label+"\u3000"+i.name,0,0,0,i.n===1?"\u5165\u53E3":i.n===46?"\u5C55\u671B":""]);function _y(i,t,e){let n=cl[i],s=n.tint,r=new hs,o=[],{box:a,light:c,round:l,ball:u,finish:h}=ch(r),f=n.n>=17&&n.n<45,d=n.n>=45,x=n.n>=45||["orbit","screen","vinyl","prism"].includes(n.main),_=x?3419461:15390654,m=[s,14643801,Ve,5868422,15971673,8546451],p=new wi(16769477,1.65);p.position.set(-5,10,6),r.add(p,new xs(16774636,11902120,1.84)),r.background=new Dt(Ue);let v=(g,T,b,w,R)=>o.push({x:g,z:T,w:b/2,d:w/2,h:R});if([14,45,46].includes(n.n)){let g=Zd(n.n,r,{box:a,light:c,round:l,ball:u,finish:h},Jn,v,e);return{room:r,blocks:o,f:n,index:i,...g}}a(0,-.09,0,36,.16,32,Ue);for(let g=-9;g<9;g++)for(let T=-8;T<8;T++){let b=Math.abs(g+.5)<1.5;if(n.n>=-2&&n.n<=14){let M=[-2,2,3,6,7,14].includes(n.n)?15131613:13614505,S=[4,8,10,11,13].includes(n.n),E=n.n===-2&&(Math.abs(g+.5)===4.5||T===3)||n.n===6&&Math.abs(g+.5)===3.5?3946806:S&&!b?10051900:n.n===12?9666931:M,L=S?5:n.n===7||n.n===6?4:2;for(let A=0;A<L;A++)for(let U=0;U<(S?1:L);U++){let P=new Dt(E).multiplyScalar(.82+.18*Math.sin(g*33+T*4+A*5+U)**2);n.n===7&&(g*7+T+2*A+U)%5===0&&P.set(5656910),n.n===6&&(g*11+T*9+2*A+U)%13===0&&P.set(9537927),a(2*g+(A+.5)*2/L,-.05,2*T+(S?1:(U+.5)*2/L),2/L-.007,.1,S?1.992:2/L-.007,P)}continue}let w=new Dt(x?4801116:n.n<0?12562077:f?9535354:14600108);w.lerp(new Dt(s),b?.14:f?.35:.05).multiplyScalar(.87+.12*Math.sin(g*75+T*21)**2),a(2*g+1,-.05,2*T+1,1.99,.1,1.99,w)}for(let g of[-1,1]){a(g*18,3,0,.2,6,32,_),(n.n>14||n.n<-2)&&a(g*3,.008,0,.065,.012,32,ri);for(let T=-12;T<=12;T+=6)a(g*17.7,3,T,.52,6,.62,Ri),c(g*17.4,3,T,.06,5.9,.12,Ve)}if(a(0,6.06,0,36,.14,32,Ue),a(0,3,16,36,6,.22,_),f||d)for(let g=-15;g<=15;g+=3)a(0,5.89,g,36,.2,2.89,d?3420491:12168353),c(0,5.69,g,32,.04,.07,Ve);else for(let g=-35;g<=35;g++)a(g*.5,5.87,0,.25,.23,32,x?5457252:Ri);for(let g=-15;g<=15;g+=5)c(g,5.71,0,.13,.085,31.6,Tr);if(n.n>0){let g=new qt(new me(36,7),new ve({uniforms:{city:{value:t}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D city;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(city,v).rgb,1.);}"}));g.position.set(0,2.7,-16),r.add(g)}else{a(0,3,-16,36,6,.2,s);for(let g=-34;g<=34;g++)c(g*.5,3,-15.85,.08,2+2*Math.sin(g*.4)+1,.12,Ve)}for(let g=-18;g<=18;g+=3)a(g,3,-15.78,.1,6,.14,Ue);a(0,.29,-15.7,36,.58,.24,Ue),c(0,.61,-15.7,36,.05,.24,Ve);for(let g of[-5,0,5]){a(g,1.96,15.7,3.9,3.92,.46,Ue);for(let T of[-1,1])a(g+T*.78,1.62,15.44,1.54,3.24,.09,9666681);Jn(r,g===0?n.label+"  \uFF5C  "+n.name:"\u2195   ELEVATOR",g,3.58,15.42,3.65,.58,"#241e2a","#ffde89",Math.PI)}function y(g,T,b){let w=["stage","train","gate","screen","tent","desk","cloth","dress"].includes(g),R=w?4.6:3.6;v(T,b,R,2.85,3.6),a(T,.046,b,R+.48,.09,3.22,x?2696247:8413260),c(T,.113,b,R+.16,.05,2.99,Ve),a(T,.19,b,R+.18,.14,3,_);let M=(E,L,A,U,P,B,O,V=0,X=0)=>a(T+E,L,b+A,U,P,B,O,V,X),S=(E,L,A,U,P,B,O)=>l(T+E,L,b+A,U,P,B,O),C=(E,L,A,U,P,B,O)=>u(T+E,L,b+A,U,P,B,O);if(g==="plant"||g==="rock"||g==="pool"){S(0,.48,0,2.8,.46,2.8,g==="pool"?5027784:5524553);for(let E=0;E<8;E++){let L=Math.cos(E*2.4),A=Math.sin(E*2.4);if(g==="plant"){S(L*.4,1.35,A*.4,.09,1.65,.09,Ri);for(let U=0;U<4;U++)C(L*(.45+U*.18),2.87-U*.39,A*(.45+U*.18),1,.74,1,U%2?4290647:7972957)}else g==="pool"?S(L,1,A,.1,1.2+.6*L,.1,11069679):C(L*.78,1,A*.68,.97,1.4+L,1,E%2?6641766:8877687)}}else if(g==="cloth"||g==="dress"){for(let E of[-1.86,1.86])S(E,1.49,0,.06,2.48,.06,ri);M(0,2.72,0,3.8,.06,.07,ri);for(let E=0;E<7;E++){let L=(E-3)*.53,A=m[E%6];S(L,2.58,0,.045,.3,.045,Ue),M(L,1.96,0,.34,1,.65,A),M(L,2.23,0,.43,.33,1.02,A),g==="dress"&&S(L,1.23,0,.48,.78,.88,A)}}else if(g==="books"||g==="bag"||g==="shoes"||g==="pot"||g==="scent"){M(0,1.52,0,3.3,2.5,.19,Ri);for(let E=0;E<4;E++){let L=.39+E*.6;M(0,L,0,3.45,.08,1.42,Ri);for(let A=0;A<6;A++)for(let U of[-1,1]){let P=(A-2.5)*.54,B=m[(A+E)%6],O=U*.39;if(g==="books")for(let V=-1;V<=1;V++)M(P+V*.16,L+.26,O,.14,.38+.08*Math.sin(A+V),.42,m[(V+A+1)%6]);g==="bag"&&(M(P,L+.21,O,.45,.35,.29,B),S(P,L+.39,O,.2,.14,.14,ri)),g==="shoes"&&(C(P,L+.15,O,.46,.18,.24,B),M(P-.12,L+.23,O,.18,.2,.21,B)),g==="pot"&&(C(P,L+.27,O,.4,.39,.4,B),S(P,L+.48,O,.18,.12,.18,Tr)),g==="scent"&&(M(P,L+.22,O,.23,.33,.21,B),S(P,L+.43,O,.12,.1,.12,ri))}}}else if(["fruit","cake","bread","sushi"].includes(g)){M(0,.68,0,3.3,.86,2.4,s),M(0,1.14,0,3.56,.12,2.6,Ve);for(let E=-2;E<=2;E++)for(let L=-1;L<=1;L++){let A=E*.65,U=L*.78;if(S(A,1.23,U,.61,.05,.61,Tr),g==="cake"&&(S(A,1.43,U,.51,.36,.51,L?16771012:8535856),C(A,1.69,U,.16,.19,.16,13052225)),g==="bread"&&C(A,1.39,U,.44,.29,.64,12941617),g==="sushi"&&(M(A,1.32,U,.37,.14,.19,Tr),M(A,1.44,U,.43,.09,.24,E%2?16748363:13451831)),g==="fruit")for(let P=-1;P<=1;P++)C(A+P*.16,1.42,U+.12*P,.29,.29,.29,[15620167,16104505,8895825][L+1])}}else if(g==="cafe"||g==="desk"||g==="sofa"){for(let E of[-1,1]){let L=E*1.14;if(M(L,.64,0,.83,.64,2.28,s),M(L+E*.35,1.18,0,.22,1.07,2.31,s),g==="sofa")for(let A of[-.72,.72])M(L,1.19,A,.32,.47,.53,Ve)}if(S(0,.77,0,.16,1,.16,Ue),M(0,1.26,0,1.26,.11,2.36,Ri),g==="desk")M(0,1.71,0,.1,.72,1.3,Ue),M(0,1.71,0,.12,.59,1.19,7708113);else for(let E of[-.54,.54])S(0,1.46,E,.28,.3,.28,Tr)}else if(g==="train"){M(0,1.21,0,4.32,1.4,1.6,11385029),M(0,1,0,4.34,.24,1.66,s);for(let E=-3;E<=3;E++)M(E*.57,1.49,0,.43,.5,1.64,Ue);for(let E of[-1.5,1.5])C(E,.51,0,.59,.54,1.43,Ue)}else if(g==="orbit"||g==="vinyl"){C(0,1.89,0,1.93,1.93,1.93,g==="vinyl"?Ue:s);for(let E=0;E<36;E++){let L=E*Math.PI/18;C(1.62*Math.cos(L),1.9+.64*Math.cos(L),1.15*Math.sin(L),.15,.15,.15,ri)}g==="vinyl"&&C(0,1.89,0,.71,.71,2.1,15231573)}else if(g==="tent"){for(let E of[-1,1])M(E*.89,1.43,0,.13,3,2.55,s,0,E*.66);M(0,.46,0,2,.37,2.2,Ve)}else if(g==="city"||g==="prism"||g==="game")for(let E=-3;E<=3;E++)for(let L=-2;L<=2;L++){let A=g==="game"?.18+(E+L+5)%2*.27:.45+Math.cos(E*13+L*7)**2*2;M(E*.46,.26+A/2,L*.49,.41,A,.42,g==="city"?Ve:m[(E+L+5)%6])}else if(g==="bot"){M(0,1.75,0,1.2,1.2,.93,s),M(0,2.77,0,1.66,.76,1.11,Tr);for(let E of[-1,1])M(.38*E,.74,0,.42,.97,.54,Ue),C(.36*E,2.83,.55,.23,.24,.18,Ue),C(.94*E,1.79,0,.55,1.19,.47,ri)}else if(g==="lamp")for(let E=-1;E<=1;E++)S(E,1.33,0,.07,2.19,.07,Ue),S(E,2.23+E*.37,0,.94,.64,.94,Ve);else if(g==="gate")M(0,.92,0,4.38,1.29,1.38,Ri),M(0,1.63,0,4.54,.16,1.62,Ve),Jn(r,"INFORMATION",T,1,b+.71,3.53,.62);else if(M(0,1.87,0,w?4.26:3.3,2.67,.24,Ue),g==="screen"||g==="stage")Jn(r,g==="stage"?"SQUARE   /   TALK":"ON AIR",T,1.9,b+.13,4,1.9,"#462956","#ffdcb8");else for(let E=0;E<10;E++)C(Math.cos(E*4.1),1.85+Math.sin(E*2.4)*.81,.12,.71,.74,.14,m[E%6])}if(!jd(n,r,{box:a,round:l,light:c,ball:u},Jn,v,y)){if(n.n===15||n.n===46){let g=document.getElementById("sq-photo-"+n.n);if(g){let T=new Ln().load("data:image/webp;base64,"+g.textContent);T.colorSpace=ce;let b=new qt(new me(12,4.7),new Jt({map:T}));b.rotation.y=Math.PI/2,b.position.set(-17.2,2.55,0),r.add(b)}}if(f&&n.n!==17){let g=n.n%2?1:-1,T=n.n%5-2,b=g*(8.4+T*.58),w=8+n.n%4*1.45,R=T*1.28;v(b,R,4.3,w,2),a(b,.84,R,2.65,.16,w,Ri);for(let M=0;M<Math.floor(w/2);M++){let S=R-w/2+1+M*2;for(let C of[-1,1])a(b+C,.44,S,.13,.87,.13,Ue),a(b+C*1.79,.56,S,.61,.21,.79,s),a(b+C*2.04,1,S,.15,.91,.79,s),a(b+C*.52,1.44,S,.085,.72,1.23,Ue),a(b+C*.57,1.44,S,.028,.62,1.13,7706556)}for(let M of[-1,1])y(M===1?n.main:n.left,-g*(6+T*.6),M*5.3+T),y(M===1?n.right:"plant",-g*13,M*5.8-T),y(M===1?"sofa":n.main,g*12,M*10.9);a(-g*10,1.67,0,11,3.32,.25,s),v(-g*10,0,11,.25,3.32),Jn(r,n.name,-g*10,2.2,.16,6,.84)}else{let g={\u53CC\u5CF6:[[-4,0],[4,0]],\u5217:[[-5,4],[5,4],[-5,-5],[5,-5]],\u8ECC\u9053:[[0,-3],[-6,3],[6,3]],\u5EAD:[[0,-3]],\u5E02\u5834:[[-4,4],[4,4],[-4,-4],[4,-4]]};for(let[T,b]of g[n.plan])y(n.main,T,b);for(let T of[-1,1]){let b=12*T,w=T<0?n.left:n.right;for(let R of[-7,6]){let M=R===6?w:f?"desk":d?T<0?"sofa":"plant":T<0?n.left:n.right;y(M,b,R);let S=gy[M];if(f||d){d||(a(b,1.39,R-1.8,7,2.78,.13,s),v(b,R-1.8,7,.13,2.78),Jn(r,S||n.name,b,2,R-1.72,3,.57));continue}if(n.plan==="\u5E02\u5834"||n.n===12){for(let C=-8;C<=8;C++)a(b+.5*C,3.75,R+2.65,.499,.22,1.68,C%2?Ve:s);for(let C=-8;C<=8;C++)a(b+.5*C,3.54,R+3.46,.499,.4,.07,C%2?Ve:s)}a(b,4.51,R+2,9,.99,.42,s),Jn(r,S||n.name,b,4.51,R+2.23,6,.83,"#"+s.toString(16).padStart(6,"0"),"#ffffff");for(let C of[-4.33,4.33])a(b+C,2.25,R+2,.31,4.54,.45,Ri),v(b+C,R+2,.35,.45,4.5);c(b,3.96,R+2,8.5,.07,.41,Ve)}if(y(d?"sofa":n.n>15?"plant":n.n<2?"cafe":w,T*8,-11.6),(n.n===11||f||n.n===9)&&y("books",T*13.4,-11.6),(n.n===13||n.n===12||n.n===1)&&y("plant",T*7,11),d)for(let R=0;R<12;R++){let M=3.6+.75*Math.cos(R*.64);l(T*(6+.38*R),M,1,.027,2,.027,ri),u(T*(6+.38*R),M-1,1,.26,.26,.26,Ve)}}}}Jn(r,n.label+"     /     "+n.name,0,4.39,-6.9,8.6,1.08);for(let g of[-3.9,3.9])a(g,5.3,-6.95,.03,1.1,.03,ri);for(let g=-3;g<=3;g++){let T=4.08+.43*Math.sin(g*3.7+i);l(g*.88+6,T,2,.36,.25,.36,ri),u(g*.88+6,T-.2,2,.32,.34,.32,Ve),l(g*.88+6,(6+T)/2,2,.024,6-T,.024,Ue)}return h(),{room:r,blocks:o,f:n,index:i}}function tp(i,t,e,n,s,r){let o,a,c=[];xy(t,r);function l(){o&&(t.add(n,s),o.room.traverse(x=>{x.isInstancedMesh&&x.dispose(),x.geometry?.dispose(),x.material?.map&&x.material.map.dispose(),x.material?.dispose()}),c.forEach(x=>x.dispose()),c=[],a=null,o=null)}function u(x,_){l();let m=cl[x].n;if(m>0&&m!==14&&m!==45)for(let p of m===46?[0,-Math.PI/2,Math.PI/2]:[0]){let v=new Pn(1536,384);c.push(v),a=c[0];let y=new He(39,4,.2,3e3);if(y.position.set(126,r+m*4.72,87),y.lookAt(0,r+m*3.88,0),p){let T=p<0?-1:1;y.position.set(157+T*42,r+m*4.72,124-T*16),y.lookAt(157+T*180,r+m*3.23,124-T*70)}let g=e.position.clone();e.position.copy(y.position),i.setRenderTarget(v);try{i.render(t,y)}finally{i.setRenderTarget(null),e.position.copy(g)}}o=_y(x,a?.texture,c.map(p=>p.texture)),o.room.add(n,s),Object.assign(_,{x:m===46?4:0,z:10.8,y:0,yaw:0,pitch:.16,heading:Math.PI/2,mode:"walk",vy:0,vx:0,vz:0,pace:0,bank:0,orbit:0})}function h(x,_,m,p,v,y){if(o.time&&(o.time.value+=_),o.pod?.visible){o.timer+=_;return}let g=Math.cos(x.yaw),T=Math.sin(x.yaw),b=_*v/Math.max(1,Math.hypot(m,p)),w=(S,C)=>Math.abs(S)<17&&Math.abs(C)<14.6&&!o.blocks.some(E=>Math.abs(S-E.x)<E.w+.64&&Math.abs(C-E.z)<E.d+.64),R=x.x+(g*m+T*p)*b,M=x.z+(T*m-g*p)*b;if(w(R,x.z)&&(x.x=R),w(x.x,M)&&(x.z=M),o.f.n===45&&x.z<-5.7){x.z=Math.max(-14.2,x.z-_*.68),x.x=re.clamp(x.x,-1.62,1.62),x.y=Math.max(0,(-x.z-5.6)*.395),x.vy=0;return}y&&!x.y&&(x.vy=5.9),x.vy-=15*_,x.y=Math.max(0,x.y+x.vy*_),x.y||(x.vy=0)}function f(x,_,m){if(o.pod?.visible){x.position.set(0,20,0),x.lookAt(0,20,-1);return}let p=m?_.portraitAngle:_.yaw,v=m?Math.cos(p):-Math.sin(p),y=m?-Math.sin(p):Math.cos(p),g=m?.71:1.22+_.y,T=m?.16:re.clamp(_.pitch+.13,0,.74),b=m?2.1:Math.min(5.3,_.zoom);for(let w=.12;w<b;w+=.1){let R=_.x+v*w,M=_.z+y*w,S=g+w*T;if(Math.abs(R)>17.52||Math.abs(M)>15.03||S>5.35||o.blocks.some(C=>S<C.h&&Math.abs(R-C.x)<C.w+.14&&Math.abs(M-C.z)<C.d+.14)){b=Math.max(.26,w-.15);break}}x.position.set(_.x+v*b,g+b*T,_.z+y*b),x.lookAt(_.x,g,_.z)}function d(x,_){x.fillStyle="#221e32",x.fillRect(0,0,360,360),x.fillStyle="#52495d",x.fillRect(54,68,252,224),x.fillStyle="#d3a981";for(let{x:m,z:p,w:v,d:y}of o.blocks)x.fillRect(180+7*(m-v),180+7*(p-y),14*v,14*y);x.fillStyle="#ffe3ad",x.fillRect(136,281,88,9),x.save(),x.translate(180+_.x*7,180+_.z*7),x.rotate(_.yaw),x.fillStyle="white",x.beginPath(),x.moveTo(0,-19),x.lineTo(12,13),x.lineTo(0,8),x.lineTo(-12,13),x.fill(),x.restore()}return{enter:u,close:l,move:h,camera:f,mini:d,get current(){return o}}}var Po=[-43,-354],ul=[-8.5,-2.05,2.05,8.5],Do=[-5.275,5.275],Lo=["\u5C71\u624B\u7DDA","\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3"],yy=[9555505,15829798],hl=51.95,ep=i=>(i%(2*Zi)+2*Zi)%(2*Zi),As=9,uh=24,Zi=As+uh,Ne=1.35,$n=i=>69-.052*i-2.35*Math.exp(-(((i+113)/24)**2)),lh=i=>Math.atan(($n(i+1)-$n(i-1))/2),wr=(...i)=>new N(...i),oi=10065052,Es=2237236,vy=16762981;function Uo(i,t=!1){let e=[];function n(s,r,o,a,c,l,u,h=0){e.push([new Bt().makeRotationY(h).scale(wr(a,c,l)).setPosition(s,r,o),new Dt(u)])}return n.finish=()=>{let s=t?new Jt:new an({roughness:.62,metalness:.22}),r=new ds(new pe,s,e.length);return e.forEach(([o,a],c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),i.add(r),r},n}function fl(i,t,e,n,s,r,o,a,c="#fff6dc",l="#171c2b"){let u=document.createElement("canvas");u.width=768,u.height=Math.round(768*o/r);let h=u.getContext("2d");h.fillStyle=l,h.fillRect(0,0,768,u.height),h.fillStyle=c,h.textAlign="center",h.textBaseline="middle",h.font="bold "+u.height*.69+"px sans-serif",h.fillText(t,384,u.height*.51,730);let f=new We(u);f.colorSpace=ce,f.anisotropy=4;let d=new qt(new me(r,o),new Jt({map:f}));d.position.set(e,n,s),d.rotation.y=a,i.add(d)}function My(i,t,e){let n=new ye,s=Uo(n),r=Uo(n,!0),o=yy[i],a=[new ye,new ye];n.add(...a),n.userData.doors=a;let c=a.map(u=>Uo(u)),l=Ne;s(0,.98,0,2.79,.68,17.7,4342355),s(0,l-.04,0,2.86,.08,17.78,9074035),s(0,3.91,0,2.91,.2,17.84,12170431),s(0,3.79,0,2.78,.055,17.68,16773083);for(let u of[-5.3,5.3]){s(0,4.12,u,1.63,.29,3.15,oi),s(0,4.28,u,1.44,.04,2.86,Es);for(let h=-6;h<=6;h++)s(0,4.32,u+h*.21,1.32,.035,.065,oi);s(0,.65,u,2.08,.52,3.2,Es);for(let h of[-1,1])for(let f of[-1,1])s(f*.67,.53,u+h,.19,.63,.74,1381662)}for(let u of[-1,1]){let h=u*1.39;r(u*.65,3.745,0,.16,.05,17.4,16772538),s(u*.84,3.27,0,.04,.042,17.5,oi),s(h,3.61,0,.1,.46,17.77,12501965),r(u*1.448,3.68,0,.025,.115,17.76,o);for(let f of[-8.1,-4.4,0,4.4,8.1]){let d=Math.abs(f)>7?1.56:2.96;s(h,1.54,f,.1,1.17,d,13093840);for(let[x,_,m]of[[1.89,.28,o],[1.69,.115,i?2328417:o]])r(u*1.448,x,f,.025,_,d,m)}for(let f of[-6.6,-2.2,2.2,6.6]){for(let d of[-1,1]){let x=u===e?c[(d+1)/2]:s,_=f+d*.36;x(u*1.48,2.38,_,.052,2.06,.707,11251383),x(u*1.51,2.77,_,.022,.94,.54,Es),x(u*1.528,2.77,_,.012,.84,.45,5591652),x(u*1.51,1.89,_,.026,.26,.67,o),x(u*1.51,1.69,_,.026,.11,.67,i?2328417:o)}for(let d of[-1,1])s(h,2.72,f+d*.765,.13,1.24,.115,oi)}for(let f of[-4.4,0,4.4]){s(h,2.69,f,.08,1.24,.06,3354939),s(u*1.094,1.72,f,.54,.22,2.72,i?5465714:7510914),s(u*1.29,1.96,f,.12,.46,2.72,i?5994380:7577984);for(let d of[-1,1])s(u*.82,2.32,f+d*1.33,.044,1.86,.044,oi);for(let d=-2;d<=2;d++)s(u*.84,3.135,f+d*.5,.022,.26,.024,5392200),r(u*.84,2.993,f+d*.5,.048,.065,.16,vy)}for(let f of[-1,1])s(h,2.7,f*8.52,.12,1.28,.77,oi);fl(n,Lo[i],u*1.463,3.46,0,2.24,.34,u*Math.PI/2),u!==t&&(s(0,2.55,u*8.81,2.79,2.5,.12,9144722),s(0,2.43,u*8.89,1.08,2.1,.08,Es))}if(t){let u=t*8.91;s(0,2.51,u,2.81,2.78,.17,13553364),s(0,2.81,u+t*.103,2.66,1.84,.05,1448230);for(let h of[-1,1])s(h*.63,2.75,u+t*.137,1.18,1.08,.024,3685456),r(h*1.03,3.54,u+t*.145,.33,.11,.03,16775371),r(h*1.11,1.39,u+t*.114,.21,.1,.04,16602694);r(0,1.82,u+t*.132,2.77,.29,.038,o),i&&r(0,1.61,u+t*.132,2.77,.12,.037,1672023),fl(n,Lo[i],0,3.5,u+t*.16,1.57,.31,t>0?0:Math.PI,"#ffdf94")}return s.finish(),r.finish(),c.forEach(u=>u.finish()),n}function np(i,t,e){let n=new ye;n.position.y=hl,i.add(n);let s=Uo(n),r=Uo(n,!0),o=(A,U,P,B,O,V,X)=>s($n(P)+A,U,P,B,O,V,X,lh(P)),a=[],c=e.getContext("2d");for(let A=-470;A<4;A+=2){o(0,.015,A,21.3,.075,2.04,4801619);for(let U of ul){o(U,.073,A,3.18,.07,2.05,6051421);for(let P of[-.68,.68])o(U+P,.193,A,.095,.129,2.025,10000291);for(let P=0;P<3;P++)o(U,.125,A+(P-1)*.667,2.24,.07,.2,3682876);o(U,5.92,A,.033,.031,2.04,Es),c.fillStyle=U<0?"#a9d756":"#ff9e4b",c.fillRect(2048+4*($n(A)+U)-2,2048+4*A-4,4,9)}if((A+470)%30===0){for(let U of[-1,1])o(U*10.46,3.45,A,.19,6.9,.19,oi);for(let U of[6.21,6.89])o(0,U,A,21.16,.106,.11,oi);for(let U=-10;U<=10;U++)o(U,6.55,A,.054,.64,.08,oi);for(let U of ul)o(U,6.09,A,.086,.34,.086,Es)}}for(let A of ul){for(let U of[-1,1])o(A+.68*U,.67,1.5,.14,1.02,.27,Es);o(A,1.13,1.5,1.91,.28,.24,16248541);for(let U of[-1,0,1])o(A+.64*U,1.13,1.5,.32,.29,.25,12924725)}for(let[A,U]of Po.entries())for(let[P,B]of Do.entries()){let O=$n(U)+B,V=lh(U),X=3.46,K=62,at=new pe(X,Ne,K).rotateY(V).translate(O,hl+Ne/2,U);a.push(at),o(B,Ne/2,U,X,Ne,K,6643820),o(B,Ne-.016,U,X,.035,K,11378593);for(let ht of[-1,1])o(B+ht*1.35,Ne+.009,U,.21,.012,K,16627254),o(B+ht*1.687,Ne+.012,U,.065,.014,K,16773089);for(let ht=-30;ht<=30;ht+=2)o(B,Ne+.008,U+ht,X,.009,.02,6642791);for(let ht of[-21,21]){let gt=U+ht;o(B,5.49,gt,3.88,.25,16,4802652);for(let xt of[-1,1])o(B,3.37,gt+5*xt,.19,4.08,.19,oi),r($n(gt)+B+xt*1.46,5.32,gt,.1,.06,15.72,16768667,V),fl(n,A?"\u5317\u53E3\u3000NORTH":"\u6E0B \u8C37\u3000Shibuya",$n(gt)+B,4.49,gt+xt*.07,3.12,.68,V+(xt>0?0:Math.PI))}for(let ht of[-1,1]){let gt=U+30.6*ht;fl(n,Lo[P],$n(gt)+B,.82,gt+ht*.46,3.16,.68,V+(ht>0?0:Math.PI),"#fff",P?"#ae4f19":"#447429")}}t.push(pn(a)),s.finish(),r.finish();let l=ul.map((A,U)=>{let P=U>>1,B=[-1,0,1].map(O=>My(P,O,U%2?-1:1));return n.add(...B),{u:A,line:P,cars:B,offset:U%2*Zi+P*4}}),u=0,h=null,f=null,d=!1,x=!1;function _(A){u+=A;for(let U of l){h?.train===U&&h.stage!=="ride"&&U.left<1.1&&(U.offset-=A);let P=ep(u+U.offset),B=P<Zi?0:1,O=P%Zi,V=re.clamp((O-As)/uh,0,1);U.z=re.lerp(Po[B],Po[1-B],V*V*(3-2*V)),U.station=O<As?B:-1,U.from=B,U.left=As-O,U.cars.forEach((X,K)=>{let at=U.z+(K-1)*18.4,ht=.69*re.smoothstep(Math.min(O,U.left),0,.7);X.userData.doors.forEach((gt,xt)=>gt.position.z=xt?ht:-ht),X.position.set($n(at)+U.u,0,at),X.rotation.y=lh(at)})}}_(0);let m=document.getElementById("ride");m.onclick=()=>{x=!0};let p=A=>{if(A.mode!=="walk")return null;let U=Po.findIndex(O=>Math.abs(A.z-O)<47),P=A.x-$n(A.z),B=P<0?0:1;return U<0||Math.abs(P)>14||A.y>Ne+.2?null:{station:U,line:B,platform:Math.abs(P-Do[B])<1.8&&A.y>1}},v=({station:A,line:U})=>l.filter(P=>P.line===U).map(P=>{let B=ep(u+P.offset-A*Zi);return{train:P,wait:B<As-1.15?0:2*Zi-B}}).sort((P,B)=>P.wait-B.wait)[0];function y(A,{station:U,line:P}){A.z=Po[U],A.x=$n(A.z)+Do[P],A.y=Ne,A.yaw=U?Math.PI:.05,A.heading=Math.PI/2-A.yaw,A.pitch=.08,A.vx=A.vz=A.vy=A.pace=A.orbit=0,A.brake=!1}function g(){h=f=null,x=d=!1}let T=[-6.6,-2.2,2.2,6.6],b=A=>T.reduce((U,P)=>Math.abs(A-U)<Math.abs(A-P)?U:P),w=0,R=0;function M(A,U,P){let B=P.cars.reduce((K,at)=>Math.abs(K.position.z-A.z)<Math.abs(at.position.z-A.z)?K:at),O=Math.sign(Do[U.line]-P.u),V=B.worldToLocal(wr(A.x,hl+Ne,A.z)),X=b(V.z);h={...U,train:P,car:B,side:O,door:X,x:V.x,z:V.z,stage:"enter",route:[[V.x,X],[0,X]]},f=null,A.vx=A.vz=A.vy=A.pace=0}function S(A,U,P,B,O,V){w=R=0,_(U);let X=P||x;if(x=!1,h){let st=h;st.stage==="ride"&&(st.train.station===1-st.station||B&&st.train.station===st.station&&st.train.left>.85?(st.stage="exit",d=!1,st.door=b(st.z),st.route=[[0,st.z],[0,st.door],[st.side*3.22,st.door]]):X&&(d=!d))}else if(f){if(B||X)return g(),!0}else if(X){let st=p(A);if(!st)return!1;if(!st.platform)return y(A,st),!0;f=st,A.pace=0}if(f){let{train:st,wait:kt}=v(f);if(kt)return!0;M(A,f,st)}if(!h)return!1;let K=h,{car:at,train:ht,station:gt}=K,xt=gt?-1:1,Y=K.x,j=K.z;if(K.route.length){let[st,kt]=K.route[0],Me=Math.hypot(st-Y,kt-j);if(!(K.route.length===1)||ht.left<=As-.7){let ee=Me?Math.min(1,U*2.65/Me):1;K.x+=(st-Y)*ee,K.z+=(kt-j)*ee,ee===1&&K.route.shift()}}else{let st=U*2.1*xt/Math.max(1,Math.hypot(O,V));K.x=re.clamp(Y+st*O,-.43,.43),K.z=re.clamp(j-st*V,-6.65,6.65)}let ut=at.localToWorld(wr(K.x,Ne,K.z));A.x=ut.x,A.z=ut.z,A.y=Ne,A.yaw=(gt?Math.PI:0)-at.rotation.y;let Ct=wr(K.x-Y,0,K.z-j).applyQuaternion(at.quaternion);return w=Ct.x,R=Ct.z,!K.route.length&&K.stage==="exit"?(A.yaw=ht.station?Math.PI:.05,A.pitch=.08,A.orbit=0,A.brake=!1,g()):K.route.length||(K.stage="ride"),!0}function C(A,U){if(!h)return!1;let{car:P,station:B,stage:O,side:V,door:X,x:K,z:at,route:ht}=h,gt=B?-1:1,xt=(Y,j,ut)=>P.localToWorld(wr(Y,j,ut));return d?(A.position.copy(xt(4.4,10.6,gt*22)),A.lookAt(xt(0,2.6,-gt*6))):O!=="ride"&&ht.length===1?(A.position.copy(xt(-V*.88,Ne+1.14,X+gt*1.25)),A.lookAt(xt(V*Math.max(.12,Math.abs(K)*.66),Ne+.68,X))):O==="enter"?(A.position.copy(xt(V*3.3,Ne+1.52,at+gt*2.6)),A.lookAt(xt(V*2.25,Ne+.68,at))):(A.position.copy(xt(-.57,Ne+1.12,re.clamp(at+gt*2.48,-8.51,8.51))),A.lookAt(xt(K*.65,Ne+.66,at))),U.position.copy(A.position),!0}function E(A,U){let P=h||f||p(A);if(m.hidden=!P||!!h&&h.stage!=="ride",h&&h.stage!=="ride"){document.getElementById("hint").textContent=Lo[P.line]+(h.stage==="enter"?"\u3000\u4E57\u8ECA\u4E2D":"\u3000\u964D\u8ECA\u4E2D");return}if(!P)return;let B=!U&&matchMedia("(pointer:coarse)").matches,O=U?"L1":B?"":"F",V=Lo[P.line],X=P.station?"\u6E0B\u8C37":"\u5317\u53E3",K=Math.ceil(h?h.train.left+uh:v(P).wait);m.textContent=(O?O+"\u3000":"")+(h?d?"\u8ECA\u5185\u3092\u898B\u308B":"\u8ECA\u5916\u3092\u898B\u308B":f?"\u4E57\u8ECA\u5F85\u3061\u3092\u3084\u3081\u308B":P.platform?"\u4E57\u8ECA\u3059\u308B":"\u30DB\u30FC\u30E0\u3078"),document.getElementById("hint").textContent=V+"\u3000"+(h?X+"\u307E\u3067 "+K+"\u79D2\u3000"+(U?"\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF":B?"\u5DE6\u30D1\u30C3\u30C9":"WASD")+"\u3067\u8ECA\u5185\u79FB\u52D5":P.platform?K?"\u5230\u7740\u307E\u3067 "+K+"\u79D2"+(f?"\u30FB\u4E57\u8ECA\u5F85\u3061":""):X+"\u884C\u304D \u505C\u8ECA\u4E2D":P.station?"\u5317\u53E3\u30DB\u30FC\u30E0":"\u6E0B\u8C37\u99C5\u30DB\u30FC\u30E0")}function L(A,U,P){let B=p(A);if(B?.platform){let{train:O,wait:V}=v(B);if(!V&&O.left<As-.65)for(let X of O.cars){let K=X.worldToLocal(wr(A.x,hl+Ne,A.z)),at=(U-A.x-Math.tan(X.rotation.y)*(P-A.z))*Math.sign(Do[B.line]-O.u);if(Math.abs(K.x)<1.99&&Math.abs(K.z-b(K.z))<.51&&at>Math.max(.001,.12*Math.abs(P-A.z))){M(A,B,O);return}}}if(!(A.y>4.32||A.mode==="climb"||A.mode==="mantle"))for(let O of l){if(Math.abs(A.z-O.z)>28)continue;let V=O.cars[Math.max(0,Math.min(2,1+Math.round((A.z-O.z)/18.4)))],X=V.position.x+Math.tan(V.rotation.y)*(A.z-V.position.z);Math.abs(A.x-X)<1.81&&(A.x=X+(A.x<X?-1.81:1.81))}}return{update:S,camera:C,hud:E,reset:g,separate:L,get dx(){return w},get dz(){return R},get passenger(){return h},get riding(){return!!h},get waiting(){return!!f},get trains(){return l}}}var No=[["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9",6.3,14.2,-.23,"\u521D\u671F\u4F4D\u7F6E"],["\u30BB\u30F3\u30BF\u30FC\u8857\u5165\u53E3",-23,-27.5,-.785],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u4E2D\u592E",-91,-69,-1.32],["\u30BB\u30F3\u30BF\u30FC\u8857\u30FB\u5965",-220,-126,-1.1],["SHIBUYA109 \u524D",-45,-5,-1.55],["\u6E0B\u8C37\u30D5\u30AF\u30E9\u30B9\u524D",42,165,-2.14],["\u30B5\u30AF\u30E9\u30B9\u30C6\u30FC\u30B8\u524D",51,188,2.68],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2",156,122,2.56,"\u5C4B\u4E0A"],["\u6E0B\u8C37\u99C5\u30FB\u5C71\u624B\u7DDA",65.96,-43,.052,"\u30DB\u30FC\u30E0"],["\u6E0B\u8C37\u99C5\u30FB\u6E58\u5357\u65B0\u5BBF\u30E9\u30A4\u30F3",76.51,-43,.052,"\u30DB\u30FC\u30E0"],["\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2 \u5165\u53E3",139,87,2.748,"1F"]];function ip(i){let t=document.getElementById("travel"),e=t.querySelector("h2"),n=t.querySelector("section"),s=t.querySelector("p"),r=0,o=!1,a=[];function c(_){let m=a[(_+a.length)%a.length];m.focus({preventScroll:!0}),m.scrollIntoView({block:"nearest"})}function l(_,m,p){let v=document.createElement("button");if(v.textContent=_,v.type="button",v.onclick=m,p){let y=document.createElement("span");y.textContent=p,v.append(y)}n.append(v),a.push(v)}function u(){t.close(),i(null)}function h(_,m,p){o=!1,n.replaceChildren(),a=[],e.textContent="\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC\u3000"+_[m][0],s.textContent="\u30B2\u30FC\u30E0\u7528\u306B\u518D\u69CB\u6210\u3057\u305F\u9928\u5185\u3067\u3059";function v(y,g,T){l(y,()=>{t.close(),p(g)},T)}l("\u3053\u306E\u968E\u306B\u6B8B\u308B",u),v("1F\u304B\u3089\u5916\u3078",-1),v("\u5C4B\u4E0A\u3078",_.length),m+1<_.length&&v("\u2191 "+_[m+1][0],m+1,"\u4E0A\u306E\u968E"),m>0&&v("\u2193 "+_[m-1][0],m-1,"\u4E0B\u306E\u968E"),_.forEach(([y],g)=>v(y,g,m===g?"\u73FE\u5728\u968E":"")),t.classList.add("lift"),t.showModal(),c(0),t.scrollTop=0}function f(_){t.classList.remove("lift"),o=_,n.replaceChildren(),a=[];let m=No[r][0];e.textContent=_?r===0?"\u521D\u671F\u4F4D\u7F6E\u306B\u623B\u308A\u307E\u3059\u304B\uFF1F":m+(No[r][4]==="\u5C4B\u4E0A"?"\u306E\u5C4B\u4E0A":"")+"\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F":"\u3069\u3053\u306B\u79FB\u52D5\u3057\u307E\u3059\u304B\uFF1F",s.textContent=_&&r===0?"\u79FB\u52D5\u5148\u3000\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":matchMedia("(pointer:coarse)").matches?_?"\u79FB\u52D5\u5148\u3092\u78BA\u8A8D\u3057\u3066\u30BF\u30C3\u30D7":"\u884C\u304D\u5148\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304F\u3060\u3055\u3044":"\u65B9\u5411\u30AD\u30FC\u3067\u9078\u629E\u3000\xD7 \u6C7A\u5B9A\u3000\u25CB \u623B\u308B\u3000\uFF5C\u3000Enter / Esc",_?(l("\u9078\u3073\u76F4\u3059",()=>f(!1)),l("\u79FB\u52D5\u3059\u308B",()=>{t.close(),i(r)})):(No.forEach(([p,,,,v],y)=>l(p,()=>{r=y,f(!0)},v)),l("\u79FB\u52D5\u305B\u305A\u306B\u623B\u308B",u)),t.open||t.showModal(),c(_?0:r)}let d=()=>o?f(!1):u();t.oncancel=_=>{_.preventDefault(),d()};function x(_){let m=a.indexOf(document.activeElement);_==="back"?d():_==="cancel"?u():_==="choose"?a[m]?.click():_&&c(m+_)}return{elevator:h,open:()=>{r=0,f(!1)},input:x,get active(){return t.open}}}var sp=Math.pow(2,-24),dl=Symbol("SKIP_GENERATION");function by(i){return i.index?i.index.count:i.attributes.position.count}function mn(i){return by(i)/3}function Sy(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function rp(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Sy(e,n);i.setIndex(new jt(s,1));for(let r=0;r<e;r++)s[r]=r}}function hh(i,t){let e=mn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function fh(i,t){if(!i.groups||!i.groups.length)return hh(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function op(i,t){let e=mn(i),n=fh(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function pl(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,x=-1/0,_=-1/0,m=-1/0;for(let p=t*6,v=(t+e)*6;p<v;p+=6){let y=i[p+0],g=i[p+1],T=y-g,b=y+g;T<r&&(r=T),b>c&&(c=b),y<h&&(h=y),y>x&&(x=y);let w=i[p+2],R=i[p+3],M=w-R,S=w+R;M<o&&(o=M),S>l&&(l=S),w<f&&(f=w),w>_&&(_=w);let C=i[p+4],E=i[p+5],L=C-E,A=C+E;L<a&&(a=L),A>u&&(u=A),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=x,s[4]=_,s[5]=m}function ap(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=mn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let x=d*3,_=d*6,m=x+0,p=x+1,v=x+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let y=0;y<3;y++){let g,T,b;a?(g=s[f[y]](m),T=s[f[y]](p),b=s[f[y]](v)):(g=l[m+y],T=l[p+y],b=l[v+y]);let w=g;T<w&&(w=T),b<w&&(w=b);let R=g;T>R&&(R=T),b>R&&(R=b);let M=(R-w)/2,S=y*2;c[_+S+0]=w+M,c[_+S+1]=M+(Math.abs(w)+M)*sp}}return c}function ge(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function dh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function ph(i,t){t.set(i)}function mh(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Fo(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Ar(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var Ii=32,wy=(i,t)=>i.candidate-t.candidate,Ki=new Array(Ii).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),ml=new Float32Array(6);function up(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=dh(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=dh(i),o!==-1&&(a=Ay(e,n,s,o));else if(r===2){let c=Ar(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/Ii;if(s<Ii/4){let p=[...Ki];p.length=s;let v=0;for(let g=u;g<h;g+=6,v++){let T=p[v];T.candidate=e[g+2*f],T.count=0;let{bounds:b,leftCacheBounds:w,rightCacheBounds:R}=T;for(let M=0;M<3;M++)R[M]=1/0,R[M+3]=-1/0,w[M]=1/0,w[M+3]=-1/0,b[M]=1/0,b[M+3]=-1/0;Fo(g,e,b)}p.sort(wy);let y=s;for(let g=0;g<y;g++){let T=p[g];for(;g+1<y&&p[g+1].candidate===T.candidate;)p.splice(g+1,1),y--}for(let g=u;g<h;g+=6){let T=e[g+2*f];for(let b=0;b<y;b++){let w=p[b];T>=w.candidate?Fo(g,e,w.rightCacheBounds):(Fo(g,e,w.leftCacheBounds),w.count++)}}for(let g=0;g<y;g++){let T=p[g],b=T.count,w=s-T.count,R=T.leftCacheBounds,M=T.rightCacheBounds,S=0;b!==0&&(S=Ar(R)/c);let C=0;w!==0&&(C=Ar(M)/c);let E=1+1.25*(S*b+C*w);E<l&&(o=f,l=E,a=T.candidate)}}else{for(let y=0;y<Ii;y++){let g=Ki[y];g.count=0,g.candidate=d+m+y*m;let T=g.bounds;for(let b=0;b<3;b++)T[b]=1/0,T[b+3]=-1/0}for(let y=u;y<h;y+=6){let b=~~((e[y+2*f]-d)/m);b>=Ii&&(b=Ii-1);let w=Ki[b];w.count++,Fo(y,e,w.bounds)}let p=Ki[Ii-1];ph(p.bounds,p.rightCacheBounds);for(let y=Ii-2;y>=0;y--){let g=Ki[y],T=Ki[y+1];mh(g.bounds,T.rightCacheBounds,g.rightCacheBounds)}let v=0;for(let y=0;y<Ii-1;y++){let g=Ki[y],T=g.count,b=g.bounds,R=Ki[y+1].rightCacheBounds;T!==0&&(v===0?ph(b,ml):mh(b,ml,ml)),v+=T;let M=0,S=0;v!==0&&(M=Ar(ml)/c);let C=s-v;C!==0&&(S=Ar(R)/c);let E=1+1.25*(M*v+S*C);E<l&&(o=f,l=E,a=g.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Ay(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var Er=class{constructor(){this.boundingData=new Float32Array(6)}};function hp(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function fp(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function Re(i,t){return t[i+15]===65535}function Fe(i,t){return t[i+6]}function Oe(i,t){return t[i+14]}function Xe(i){return i+8}function qe(i,t){return t[i+6]}function gl(i,t){return t[i+7]}var dp,Bo,xl,pp,Ey=Math.pow(2,32);function _l(i){return"count"in i?1:1+_l(i.left)+_l(i.right)}function mp(i,t,e){return dp=new Float32Array(e),Bo=new Uint32Array(e),xl=new Uint16Array(e),pp=new Uint8Array(e),gh(i,t)}function gh(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)dp[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;pp.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;Re(l,xl)||(Bo[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Bo[e+6]=o,xl[n+14]=a,xl[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=gh(i+32,o),l/4>Ey)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Bo[e+6]=l/4,l=gh(l,a),Bo[e+7]=c,l}}function Cy(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function Ry(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,x=u?fp:hp,_=mn(f),m=new Float32Array(6),p=!1,v=new Er;return pl(t,e,n,v.boundingData,m),g(v,e,n,m),v;function y(T){l&&l(T/_)}function g(T,b,w,R=null,M=0){if(!p&&M>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||M>=r)return y(b+w),T.offset=b,T.count=w,T;let S=up(T.boundingData,R,t,b,w,c);if(S.axis===-1)return y(b+w),T.offset=b,T.count=w,T;let C=x(h,d,t,b,w,S);if(C===b||C===b+w)y(b+w),T.offset=b,T.count=w;else{T.splitAxis=S.axis;let E=new Er,L=b,A=C-b;T.left=E,pl(t,L,A,E.boundingData,m),g(E,L,A,m,M+1);let U=new Er,P=C,B=w-A;T.right=U,pl(t,P,B,U.boundingData,m),g(U,P,B,m,M+1)}return T}}function gp(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=Cy(e,t.useSharedArrayBuffer),op(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||rp(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=hh(e,t.range),r=ap(e,null,s[0].offset,s[0].count),o=t.indirect?s:fh(e,t.range);i._roots=o.map(a=>{let c=Ry(i,r,a.offset,a.count,t),l=_l(c),u=new n(32*l);return mp(0,c,u),u})}var gn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};gn.prototype.setFromBox=(function(){let i=new N;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var kS=(function(){let i=new gn;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})();var Iy=(function(){let i=new N,t=new N,e=new N;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(c),d=u.dot(u),x=e.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(h*f-x*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),zo=(function(){let i=new yt,t=new N,e=new N;return function(s,r,o,a){Iy(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),xp=(function(){let i=new N,t=new N,e=new fn,n=new cn;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let _=o.getPlane(e);if(Math.abs(_.distanceToPoint(c))<=a){let p=_.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var Py=["x","y","z"],Pi=1e-15,_p=Pi*Pi;function Nn(i){return Math.abs(i)<Pi}var Je=class extends tn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new gn),this.points=[this.a,this.b,this.c],this.plane=new fn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new cn,this.needsUpdate=!0}intersectsSphere(t){return xp(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],x=o[3];d.subVectors(n,t),x.setFromPoints(d,s);let _=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<Pi?m<Pi||p<Pi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<Pi?p<Pi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Pi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Je.prototype.closestPointToSegment=(function(){let i=new N,t=new N,e=new cn;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),zo(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();Je.prototype.intersectsTriangle=(function(){let i=new Je,t=new gn,e=new gn,n=new N,s=new N,r=new N,o=new N,a=new cn,c=new cn,l=new N,u=new yt,h=new yt;function f(y,g,T,b){let w=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?w.copy(y.plane.normal):w.copy(g.plane.normal);let R=y.satBounds,M=y.satAxes;for(let E=1;E<4;E++){let L=R[E],A=M[E];if(t.setFromPoints(A,g.points),L.isSeparated(t)||(o.copy(w).cross(A),t.setFromPoints(o,y.points),e.setFromPoints(o,g.points),t.isSeparated(e)))return!1}let S=g.satBounds,C=g.satAxes;for(let E=1;E<4;E++){let L=S[E],A=C[E];if(t.setFromPoints(A,y.points),L.isSeparated(t)||(o.crossVectors(w,A),t.setFromPoints(o,y.points),e.setFromPoints(o,g.points),t.isSeparated(e)))return!1}return T&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),T.start.set(0,0,0),T.end.set(0,0,0)),!0}function d(y,g,T,b,w,R,M,S,C,E,L){let A=M/(M-S);E.x=b+(w-b)*A,L.start.subVectors(g,y).multiplyScalar(A).add(y),A=M/(M-C),E.y=b+(R-b)*A,L.end.subVectors(T,y).multiplyScalar(A).add(y)}function x(y,g,T,b,w,R,M,S,C,E,L){if(w>0)d(y.c,y.a,y.b,b,g,T,C,M,S,E,L);else if(R>0)d(y.b,y.a,y.c,T,g,b,S,M,C,E,L);else if(S*C>0||M!=0)d(y.a,y.b,y.c,g,T,b,M,S,C,E,L);else if(S!=0)d(y.b,y.a,y.c,T,g,b,S,M,C,E,L);else if(C!=0)d(y.c,y.a,y.b,b,g,T,C,M,S,E,L);else return!0;return!1}function _(y,g,T,b){let w=g.degenerateSegment,R=y.plane.distanceToPoint(w.start),M=y.plane.distanceToPoint(w.end);return Nn(R)?Nn(M)?f(y,g,T,b):(T&&(T.start.copy(w.start),T.end.copy(w.start)),y.containsPoint(w.start)):Nn(M)?(T&&(T.start.copy(w.end),T.end.copy(w.end)),y.containsPoint(w.end)):y.plane.intersectLine(w,n)!=null?(T&&(T.start.copy(n),T.end.copy(n)),y.containsPoint(n)):!1}function m(y,g,T){let b=g.a;return Nn(y.plane.distanceToPoint(b))&&y.containsPoint(b)?(T&&(T.start.copy(b),T.end.copy(b)),!0):!1}function p(y,g,T){let b=y.degenerateSegment,w=g.a;return b.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<_p?(T&&(T.start.copy(w),T.end.copy(w)),!0):!1}function v(y,g,T,b){if(y.isDegenerateIntoSegment)if(g.isDegenerateIntoSegment){let w=y.degenerateSegment,R=g.degenerateSegment,M=s,S=r;w.delta(M),R.delta(S);let C=n.subVectors(R.start,w.start),E=M.x*S.y-M.y*S.x;if(Nn(E))return!1;let L=(C.x*S.y-C.y*S.x)/E,A=-(M.x*C.y-M.y*C.x)/E;if(L<0||L>1||A<0||A>1)return!1;let U=w.start.z+M.z*L,P=R.start.z+S.z*A;return Nn(U-P)?(T&&(T.start.copy(w.start).addScaledVector(M,L),T.end.copy(w.start).addScaledVector(M,L)),!0):!1}else return g.isDegenerateIntoPoint?p(y,g,T):_(g,y,T,b);else{if(y.isDegenerateIntoPoint)return g.isDegenerateIntoPoint?g.a.distanceToSquared(y.a)<_p?(T&&(T.start.copy(y.a),T.end.copy(y.a)),!0):!1:g.isDegenerateIntoSegment?p(g,y,T):m(g,y,T);if(g.isDegenerateIntoPoint)return m(y,g,T);if(g.isDegenerateIntoSegment)return _(y,g,T,b)}}return function(g,T=null,b=!1){this.needsUpdate&&this.update(),g.isExtendedTriangle?g.needsUpdate&&g.update():(i.copy(g),i.update(),g=i);let w=v(this,g,T,b);if(w!==void 0)return w;let R=this.plane,M=g.plane,S=M.distanceToPoint(this.a),C=M.distanceToPoint(this.b),E=M.distanceToPoint(this.c);Nn(S)&&(S=0),Nn(C)&&(C=0),Nn(E)&&(E=0);let L=S*C,A=S*E;if(L>0&&A>0)return!1;let U=R.distanceToPoint(g.a),P=R.distanceToPoint(g.b),B=R.distanceToPoint(g.c);Nn(U)&&(U=0),Nn(P)&&(P=0),Nn(B)&&(B=0);let O=U*P,V=U*B;if(O>0&&V>0)return!1;s.copy(R.normal),r.copy(M.normal);let X=s.cross(r),K=0,at=Math.abs(X.x),ht=Math.abs(X.y);ht>at&&(at=ht,K=1),Math.abs(X.z)>at&&(K=2);let xt=Py[K],Y=this.a[xt],j=this.b[xt],ut=this.c[xt],Ct=g.a[xt],st=g.b[xt],kt=g.c[xt];if(x(this,Y,j,ut,L,A,S,C,E,u,a))return f(this,g,T,b);if(x(g,Ct,st,kt,O,V,U,P,B,h,c))return f(this,g,T,b);if(u.y<u.x){let Me=u.y;u.y=u.x,u.x=Me,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let Me=h.y;h.y=h.x,h.x=Me,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(T&&(h.x>u.x?T.start.copy(c.start):T.start.copy(a.start),h.y<u.y?T.end.copy(c.end):T.end.copy(a.end)),!0)}})();Je.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Je.prototype.distanceToTriangle=(function(){let i=new N,t=new N,e=["a","b","c"],n=new cn,s=new cn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],x=o[d];this.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(x));let _=this[d];o.closestPointToPoint(_,i),f=_.distanceToSquared(i),f<u&&(u=f,a&&a.copy(_),c&&c.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let x=0;x<3;x++){let _=e[x],m=e[(x+1)%3];s.set(o[_],o[m]),zo(n,s,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var De=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Bt,this.invMatrix=new Bt,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new gn),this.alignedSatBounds=new Array(3).fill().map(()=>new gn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};De.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();De.prototype.intersectsBox=(function(){let i=new gn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();De.prototype.intersectsTriangle=(function(){let i=new Je,t=new Array(3),e=new gn,n=new gn,s=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],x=c[f];if(e.setFromPoints(x,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],x=u[f];if(e.setFromPoints(x,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let x=0;x<4;x++){let _=u[x];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();De.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();De.prototype.distanceToPoint=(function(){let i=new N;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();De.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new cn),e=new Array(12).fill().map(()=>new cn),n=new N,s=new N;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,x=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(h,f);let v=p.distanceToSquared(s);if(v<x&&(x=v,c&&c.copy(p),l&&l.copy(s),v<u))return Math.sqrt(v)}let _=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let y=(m+1)%3,g=(m+2)%3,T=p<<y|v<<g,b=1<<m|p<<y|v<<g,w=d[T],R=d[b];t[_].set(w,R);let S=i[m],C=i[y],E=i[g],L=e[_],A=L.start,U=L.end;A[S]=h[S],A[C]=p?h[C]:f[C],A[E]=v?h[E]:f[C],U[S]=f[S],U[C]=p?h[C]:f[C],U[E]=v?h[E]:f[C],_++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){s.x=m?f.x:h.x,s.y=p?f.y:h.y,s.z=v?f.z:h.z,this.closestPointToPoint(s,n);let y=s.distanceToSquared(n);if(y<x&&(x=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let y=e[v];zo(p,y,n,s);let g=n.distanceToSquared(s);if(g<x&&(x=g,c&&c.copy(n),l&&l.copy(s),g<u))return Math.sqrt(g)}}return Math.sqrt(x)}})();var Ji=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var xh=class extends Ji{constructor(){super(()=>new Je)}},un=new xh;var _h=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},te=new _h;var $i,Rr,Cr=[],vl=new Ji(()=>new Te);function yp(i,t,e,n,s,r){$i=vl.getPrimitive(),Rr=vl.getPrimitive(),Cr.push($i,Rr),te.setBuffer(i._roots[t]);let o=yh(0,i.geometry,e,n,s,r);te.clearBuffer(),vl.releasePrimitive($i),vl.releasePrimitive(Rr),Cr.pop(),Cr.pop();let a=Cr.length;return a>0&&(Rr=Cr[a-1],$i=Cr[a-2]),o}function yh(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=te,u=i*2;if(Re(u,c)){let f=Fe(i,l),d=Oe(u,c);return ge(i,a,$i),n(f,d,!1,o,r+i,$i)}else{let S=function(E){let{uint16Array:L,uint32Array:A}=te,U=E*2;for(;!Re(U,L);)E=Xe(E),U=E*2;return Fe(E,A)},C=function(E){let{uint16Array:L,uint32Array:A}=te,U=E*2;for(;!Re(U,L);)E=qe(E,A),U=E*2;return Fe(E,A)+Oe(U,L)},f=Xe(i),d=qe(i,l),x=f,_=d,m,p,v,y;if(s&&(v=$i,y=Rr,ge(x,a,v),ge(_,a,y),m=s(v),p=s(y),p<m)){x=d,_=f;let E=m;m=p,p=E,v=y}v||(v=$i,ge(x,a,v));let g=Re(x*2,c),T=e(v,g,m,o+1,r+x),b;if(T===2){let E=S(x),A=C(x)-E;b=n(E,A,!0,o+1,r+x,v)}else b=T&&yh(x,t,e,n,s,r,o+1);if(b)return!0;y=Rr,ge(_,a,y);let w=Re(_*2,c),R=e(y,w,p,o+1,r+_),M;if(R===2){let E=S(_),A=C(_)-E;M=n(E,A,!0,o+1,r+_,y)}else M=R&&yh(_,t,e,n,s,r,o+1);return!!M}}var ko=new N,Mh=new N;function vp(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(ko.copy(t).clamp(u.min,u.max),ko.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,ko);let f=t.distanceToSquared(ko);return f<a&&(Mh.copy(ko),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Mh):e.point=Mh.clone(),e.distance=l,e.faceIndex=c,e}var Ml=parseInt("180")>=169,Ly=parseInt("180")<=161,Cs=new N,Rs=new N,Is=new N,bl=new yt,Sl=new yt,Tl=new yt,Mp=new N,bp=new N,Sp=new N,Vo=new N;function Uy(i,t,e,n,s,r,o,a){let c;if(r===Ke?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==we,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function Ny(i,t,e,n,s,r,o,a,c,l,u){Cs.fromBufferAttribute(t,r),Rs.fromBufferAttribute(t,o),Is.fromBufferAttribute(t,a);let h=Uy(i,Cs,Rs,Is,Vo,c,l,u);if(h){if(n){bl.fromBufferAttribute(n,r),Sl.fromBufferAttribute(n,o),Tl.fromBufferAttribute(n,a),h.uv=new yt;let d=tn.getInterpolation(Vo,Cs,Rs,Is,bl,Sl,Tl,h.uv);Ml||(h.uv=d)}if(s){bl.fromBufferAttribute(s,r),Sl.fromBufferAttribute(s,o),Tl.fromBufferAttribute(s,a),h.uv1=new yt;let d=tn.getInterpolation(Vo,Cs,Rs,Is,bl,Sl,Tl,h.uv1);Ml||(h.uv1=d),Ly&&(h.uv2=h.uv1)}if(e){Mp.fromBufferAttribute(e,r),bp.fromBufferAttribute(e,o),Sp.fromBufferAttribute(e,a),h.normal=new N;let d=tn.getInterpolation(Vo,Cs,Rs,Is,Mp,bp,Sp,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),Ml||(h.normal=d)}let f={a:r,b:o,c:a,normal:new N,materialIndex:0};if(tn.getNormal(Cs,Rs,Is,f.normal),h.face=f,h.faceIndex=r,Ml){let d=new N;tn.getBarycoord(Vo,Cs,Rs,Is,d),h.barycoord=d}}return h}function Ir(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:x,uv1:_}=i.attributes,m=Ny(e,f,d,x,_,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function xe(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Tp(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)Ir(c,t,e,u,r,o,a)}function wp(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Ir(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Ap(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,xe(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Ep(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let _=f*2;if(a[_+15]===65535){let p=o[f+6],v=a[_+14],y=1/0,g=1/0,T=1/0,b=-1/0,w=-1/0,R=-1/0;for(let M=3*p,S=3*(p+v);M<S;M++){let C=n[M],E=s.getX(C),L=s.getY(C),A=s.getZ(C);E<y&&(y=E),E>b&&(b=E),L<g&&(g=L),L>w&&(w=L),A<T&&(T=A),A>R&&(R=A)}return c[f+0]!==y||c[f+1]!==g||c[f+2]!==T||c[f+3]!==b||c[f+4]!==w||c[f+5]!==R?(c[f+0]=y,c[f+1]=g,c[f+2]=T,c[f+3]=b,c[f+4]=w,c[f+5]=R,!0):!1}else{let p=f+8,v=o[f+6],y=p+d,g=v+d,T=x,b=!1,w=!1;t?T||(b=t.has(y),w=t.has(g),T=!b&&!w):(b=!0,w=!0);let R=T||b,M=T||w,S=!1;R&&(S=h(p,d,T));let C=!1;M&&(C=h(v,d,T));let E=S||C;if(E)for(let L=0;L<3;L++){let A=p+L,U=v+L,P=c[A],B=c[A+3],O=c[U],V=c[U+3];c[f+L]=P<O?P:O,c[f+L+3]=B>V?B:V}return E}}}function Fn(i,t,e,n,s){let r,o,a,c,l,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,x=e.origin.x,_=e.origin.y,m=e.origin.z,p=t[i],v=t[i+3],y=t[i+1],g=t[i+3+1],T=t[i+2],b=t[i+3+2];return h>=0?(r=(p-x)*h,o=(v-x)*h):(r=(v-x)*h,o=(p-x)*h),f>=0?(a=(y-_)*f,c=(g-_)*f):(a=(g-_)*f,c=(y-_)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(T-m)*d,u=(b-m)*d):(l=(b-m)*d,u=(T-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function Cp(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;Ir(c,t,e,f,r,o,a)}}function Rp(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=Ir(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Ip(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),xe(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Pp(i,t,e,n,s,r,o){te.setBuffer(i._roots[t]),bh(0,i,e,n,s,r,o),te.clearBuffer()}function bh(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=te,u=i*2;if(Re(u,c)){let f=Fe(i,l),d=Oe(u,c);Tp(t,e,n,f,d,s,r,o)}else{let f=Xe(i);Fn(f,a,n,r,o)&&bh(f,t,e,n,s,r,o);let d=qe(i,l);Fn(d,a,n,r,o)&&bh(d,t,e,n,s,r,o)}}var Fy=["x","y","z"];function Dp(i,t,e,n,s,r){te.setBuffer(i._roots[t]);let o=Sh(0,i,e,n,s,r);return te.clearBuffer(),o}function Sh(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=te,l=i*2;if(Re(l,a)){let h=Fe(i,c),f=Oe(l,a);return wp(t,e,n,h,f,s,r)}else{let h=gl(i,c),f=Fy[h],x=n.direction[f]>=0,_,m;x?(_=Xe(i),m=qe(i,c)):(_=qe(i,c),m=Xe(i));let v=Fn(_,o,n,s,r)?Sh(_,t,e,n,s,r):null;if(v){let T=v.point[f];if(x?T<=o[m+h]:T>=o[m+h+3])return v}let g=Fn(m,o,n,s,r)?Sh(m,t,e,n,s,r):null;return v&&g?v.distance<=g.distance?v:g:v||g||null}}var wl=new Te,Pr=new Je,Dr=new Je,Go=new Bt,Lp=new De,Al=new De;function Up(i,t,e,n){te.setBuffer(i._roots[t]);let s=Th(0,i,e,n);return te.clearBuffer(),s}function Th(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=te,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Lp.set(e.boundingBox.min,e.boundingBox.max,n),s=Lp),Re(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,_=Fe(i,a),m=Oe(c,o);if(Go.copy(n).invert(),e.boundsTree)return ge(i,r,Al),Al.matrix.copy(Go),Al.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Al.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=_*3,g=(m+_)*3;y<g;y+=3)if(xe(Dr,y,h,f),Dr.needsUpdate=!0,v.intersectsTriangle(Dr))return!0;return!1}});{let p=mn(e);for(let v=_*3,y=(m+_)*3;v<y;v+=3){xe(Pr,v,h,f),Pr.a.applyMatrix4(Go),Pr.b.applyMatrix4(Go),Pr.c.applyMatrix4(Go),Pr.needsUpdate=!0;for(let g=0,T=p*3;g<T;g+=3)if(xe(Dr,g,d,x),Dr.needsUpdate=!0,Pr.intersectsTriangle(Dr))return!0}}}else{let u=i+8,h=a[i+6];return ge(u,r,wl),!!(s.intersectsBox(wl)&&Th(u,t,e,n,s)||(ge(h,r,wl),s.intersectsBox(wl)&&Th(h,t,e,n,s)))}}var El=new Bt,wh=new De,Ho=new De,By=new N,Oy=new N,zy=new N,ky=new N;function Np(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),wh.set(t.boundingBox.min,t.boundingBox.max,e),wh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=un.getPrimitive(),d=un.getPrimitive(),x=By,_=Oy,m=null,p=null;s&&(m=zy,p=ky);let v=1/0,y=null,g=null;return El.copy(e).invert(),Ho.matrix.copy(El),i.shapecast({boundsTraverseOrder:T=>wh.distanceToBox(T),intersectsBounds:(T,b,w)=>w<v&&w<o?(b&&(Ho.min.copy(T.min),Ho.max.copy(T.max),Ho.needsUpdate=!0),!0):!1,intersectsRange:(T,b)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:R=>Ho.distanceToBox(R),intersectsBounds:(R,M,S)=>S<v&&S<o,intersectsRange:(R,M)=>{for(let S=R,C=R+M;S<C;S++){xe(d,3*S,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=T,L=T+b;E<L;E++){xe(f,3*E,l,c),f.needsUpdate=!0;let A=f.distanceToTriangle(d,x,m);if(A<v&&(_.copy(x),p&&p.copy(m),v=A,y=E,g=S),A<r)return!0}}}});{let w=mn(t);for(let R=0,M=w;R<M;R++){xe(d,3*R,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=T,C=T+b;S<C;S++){xe(f,3*S,l,c),f.needsUpdate=!0;let E=f.distanceToTriangle(d,x,m);if(E<v&&(_.copy(x),p&&p.copy(m),v=E,y=S,g=R),E<r)return!0}}}}}),un.releasePrimitive(f),un.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=v,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(El),_.applyMatrix4(El),s.distance=_.sub(s.point).length(),s.faceIndex=g),n)}function Fp(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,x=!1){let _=f*2;if(a[_+15]===65535){let p=o[f+6],v=a[_+14],y=1/0,g=1/0,T=1/0,b=-1/0,w=-1/0,R=-1/0;for(let M=p,S=p+v;M<S;M++){let C=3*i.resolveTriangleIndex(M);for(let E=0;E<3;E++){let L=C+E;L=n?n[L]:L;let A=s.getX(L),U=s.getY(L),P=s.getZ(L);A<y&&(y=A),A>b&&(b=A),U<g&&(g=U),U>w&&(w=U),P<T&&(T=P),P>R&&(R=P)}}return c[f+0]!==y||c[f+1]!==g||c[f+2]!==T||c[f+3]!==b||c[f+4]!==w||c[f+5]!==R?(c[f+0]=y,c[f+1]=g,c[f+2]=T,c[f+3]=b,c[f+4]=w,c[f+5]=R,!0):!1}else{let p=f+8,v=o[f+6],y=p+d,g=v+d,T=x,b=!1,w=!1;t?T||(b=t.has(y),w=t.has(g),T=!b&&!w):(b=!0,w=!0);let R=T||b,M=T||w,S=!1;R&&(S=h(p,d,T));let C=!1;M&&(C=h(v,d,T));let E=S||C;if(E)for(let L=0;L<3;L++){let A=p+L,U=v+L,P=c[A],B=c[A+3],O=c[U],V=c[U+3];c[f+L]=P<O?P:O,c[f+L+3]=B>V?B:V}return E}}}function Bp(i,t,e,n,s,r,o){te.setBuffer(i._roots[t]),Ah(0,i,e,n,s,r,o),te.clearBuffer()}function Ah(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=te,u=i*2;if(Re(u,c)){let f=Fe(i,l),d=Oe(u,c);Cp(t,e,n,f,d,s,r,o)}else{let f=Xe(i);Fn(f,a,n,r,o)&&Ah(f,t,e,n,s,r,o);let d=qe(i,l);Fn(d,a,n,r,o)&&Ah(d,t,e,n,s,r,o)}}var Vy=["x","y","z"];function Op(i,t,e,n,s,r){te.setBuffer(i._roots[t]);let o=Eh(0,i,e,n,s,r);return te.clearBuffer(),o}function Eh(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=te,l=i*2;if(Re(l,a)){let h=Fe(i,c),f=Oe(l,a);return Rp(t,e,n,h,f,s,r)}else{let h=gl(i,c),f=Vy[h],x=n.direction[f]>=0,_,m;x?(_=Xe(i),m=qe(i,c)):(_=qe(i,c),m=Xe(i));let v=Fn(_,o,n,s,r)?Eh(_,t,e,n,s,r):null;if(v){let T=v.point[f];if(x?T<=o[m+h]:T>=o[m+h+3])return v}let g=Fn(m,o,n,s,r)?Eh(m,t,e,n,s,r):null;return v&&g?v.distance<=g.distance?v:g:v||g||null}}var Cl=new Te,Lr=new Je,Ur=new Je,Wo=new Bt,zp=new De,Rl=new De;function kp(i,t,e,n){te.setBuffer(i._roots[t]);let s=Ch(0,i,e,n);return te.clearBuffer(),s}function Ch(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=te,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),zp.set(e.boundingBox.min,e.boundingBox.max,n),s=zp),Re(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,x=e.attributes.position,_=Fe(i,a),m=Oe(c,o);if(Wo.copy(n).invert(),e.boundsTree)return ge(i,r,Rl),Rl.matrix.copy(Wo),Rl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Rl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=_,g=m+_;y<g;y++)if(xe(Ur,3*t.resolveTriangleIndex(y),h,f),Ur.needsUpdate=!0,v.intersectsTriangle(Ur))return!0;return!1}});{let p=mn(e);for(let v=_,y=m+_;v<y;v++){let g=t.resolveTriangleIndex(v);xe(Lr,3*g,h,f),Lr.a.applyMatrix4(Wo),Lr.b.applyMatrix4(Wo),Lr.c.applyMatrix4(Wo),Lr.needsUpdate=!0;for(let T=0,b=p*3;T<b;T+=3)if(xe(Ur,T,d,x),Ur.needsUpdate=!0,Lr.intersectsTriangle(Ur))return!0}}}else{let u=i+8,h=a[i+6];return ge(u,r,Cl),!!(s.intersectsBox(Cl)&&Ch(u,t,e,n,s)||(ge(h,r,Cl),s.intersectsBox(Cl)&&Ch(h,t,e,n,s)))}}var Il=new Bt,Rh=new De,Xo=new De,Gy=new N,Hy=new N,Wy=new N,Xy=new N;function Vp(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Rh.set(t.boundingBox.min,t.boundingBox.max,e),Rh.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=un.getPrimitive(),d=un.getPrimitive(),x=Gy,_=Hy,m=null,p=null;s&&(m=Wy,p=Xy);let v=1/0,y=null,g=null;return Il.copy(e).invert(),Xo.matrix.copy(Il),i.shapecast({boundsTraverseOrder:T=>Rh.distanceToBox(T),intersectsBounds:(T,b,w)=>w<v&&w<o?(b&&(Xo.min.copy(T.min),Xo.max.copy(T.max),Xo.needsUpdate=!0),!0):!1,intersectsRange:(T,b)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:R=>Xo.distanceToBox(R),intersectsBounds:(R,M,S)=>S<v&&S<o,intersectsRange:(R,M)=>{for(let S=R,C=R+M;S<C;S++){let E=w.resolveTriangleIndex(S);xe(d,3*E,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let L=T,A=T+b;L<A;L++){let U=i.resolveTriangleIndex(L);xe(f,3*U,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,x,m);if(P<v&&(_.copy(x),p&&p.copy(m),v=P,y=L,g=S),P<r)return!0}}}})}else{let w=mn(t);for(let R=0,M=w;R<M;R++){xe(d,3*R,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let S=T,C=T+b;S<C;S++){let E=i.resolveTriangleIndex(S);xe(f,3*E,l,c),f.needsUpdate=!0;let L=f.distanceToTriangle(d,x,m);if(L<v&&(_.copy(x),p&&p.copy(m),v=L,y=S,g=R),L<r)return!0}}}}}),un.releasePrimitive(f),un.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=v,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Il),_.applyMatrix4(Il),s.distance=_.sub(s.point).length(),s.faceIndex=g),n)}function Gp(){return typeof SharedArrayBuffer<"u"}var qo=new te.constructor,Pl=new te.constructor,ji=new Ji(()=>new Te),Nr=new Te,Fr=new Te,Ih=new Te,Ph=new Te,Dh=!1;function Hp(i,t,e,n){if(Dh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Dh=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new Bt().copy(e).invert();for(let u=0,h=s.length;u<h;u++){qo.setBuffer(s[u]),c=0;let f=ji.getPrimitive();ge(0,qo.float32Array,f),f.applyMatrix4(l);for(let d=0,x=r.length;d<x&&(Pl.setBuffer(r[d]),o=jn(0,0,e,l,n,a,c,0,0,f),Pl.clearBuffer(),c+=r[d].length,!o);d++);if(ji.releasePrimitive(f),qo.clearBuffer(),a+=s[u].length,o)break}return Dh=!1,o}function jn(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Pl,f=qo):(h=qo,f=Pl);let d=h.float32Array,x=h.uint32Array,_=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,y=i*2,g=t*2,T=Re(y,_),b=Re(g,v),w=!1;if(b&&T)u?w=s(Fe(t,p),Oe(t*2,v),Fe(i,x),Oe(i*2,_),c,o+t,a,r+i):w=s(Fe(i,x),Oe(i*2,_),Fe(t,p),Oe(t*2,v),a,r+i,c,o+t);else if(b){let R=ji.getPrimitive();ge(t,m,R),R.applyMatrix4(e);let M=Xe(i),S=qe(i,x);ge(M,d,Nr),ge(S,d,Fr);let C=R.intersectsBox(Nr),E=R.intersectsBox(Fr);w=C&&jn(t,M,n,e,s,o,r,c,a+1,R,!u)||E&&jn(t,S,n,e,s,o,r,c,a+1,R,!u),ji.releasePrimitive(R)}else{let R=Xe(t),M=qe(t,p);ge(R,m,Ih),ge(M,m,Ph);let S=l.intersectsBox(Ih),C=l.intersectsBox(Ph);if(S&&C)w=jn(i,R,e,n,s,r,o,a,c+1,l,u)||jn(i,M,e,n,s,r,o,a,c+1,l,u);else if(S)if(T)w=jn(i,R,e,n,s,r,o,a,c+1,l,u);else{let E=ji.getPrimitive();E.copy(Ih).applyMatrix4(e);let L=Xe(i),A=qe(i,x);ge(L,d,Nr),ge(A,d,Fr);let U=E.intersectsBox(Nr),P=E.intersectsBox(Fr);w=U&&jn(R,L,n,e,s,o,r,c,a+1,E,!u)||P&&jn(R,A,n,e,s,o,r,c,a+1,E,!u),ji.releasePrimitive(E)}else if(C)if(T)w=jn(i,M,e,n,s,r,o,a,c+1,l,u);else{let E=ji.getPrimitive();E.copy(Ph).applyMatrix4(e);let L=Xe(i),A=qe(i,x);ge(L,d,Nr),ge(A,d,Fr);let U=E.intersectsBox(Nr),P=E.intersectsBox(Fr);w=U&&jn(M,L,n,e,s,o,r,c,a+1,E,!u)||P&&jn(M,A,n,e,s,o,r,c,a+1,E,!u),ji.releasePrimitive(E)}}return w}var Dl=new De,Wp=new Te,qy={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Yo=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[dl]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new jt(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...qy,[dl]:!1},e),e.useSharedArrayBuffer&&!Gp())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[dl]||(gp(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Te))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?Fp:Ep)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];t(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(t,e=In,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,h=c?e.side:e,f=this.indirect?Bp:Pp;for(let d=0,x=r.length;d<x;d++){let _=l?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,_,t,a,n,s),l){let p=u[d].materialIndex;for(let v=m,y=a.length;v<y;v++)a[v].face.materialIndex=p}}return a}raycastFirst(t,e=In,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,h=a?e.side:e,f=this.indirect?Op:Dp;for(let d=0,x=r.length;d<x;d++){let _=c?e[u[d].materialIndex].side:h,m=f(this,d,_,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?kp:Up;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=un.getPrimitive(),n=this.indirect?Ip:Ap,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,x,_,m)=>h(f,d,x,_,m)?!0:n(f,d,this,a,x,_,e)}else o||(a?o=(h,f,d,x)=>n(h,f,this,a,d,x,e):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=yp(this,h,r,o,s,l),c)break;l+=d.byteLength}return un.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=un.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?x=>{let _=this.resolveTriangleIndex(x);xe(o,_*3,a,c)}:x=>{xe(o,x*3,a,c)},u=un.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?x=>{let _=t.resolveTriangleIndex(x);xe(u,_*3,h,f)}:x=>{xe(u,x*3,h,f)};if(r){let x=(_,m,p,v,y,g,T,b)=>{for(let w=p,R=p+v;w<R;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let M=_,S=_+m;M<S;M++)if(l(M),o.needsUpdate=!0,r(o,u,M,w,y,g,T,b))return!0}return!1};if(s){let _=s;s=function(m,p,v,y,g,T,b,w){return _(m,p,v,y,g,T,b,w)?!0:x(m,p,v,y,g,T,b,w)}}else s=x}return Hp(this,t,e,s)}intersectsBox(t,e){return Dl.set(t.min,t.max,e),Dl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Dl.intersectsBox(n),intersectsTriangle:n=>Dl.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Vp:Np)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return vp(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ge(0,new Float32Array(n),Wp),t.union(Wp)}),t}};var Xp=`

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
`;var qp=`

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
`;var ew=`
	${Xp}
	${qp}
`;var Zy=(...i)=>new N(...i),Yp=i=>Math.atan2(Math.sin(i),Math.cos(i)),Zo=(i,t)=>i*i+t*t<449.9**2,Ps=.76;function Zp(i,t){let e=new Float32Array(3*i.reduce((f,d)=>f+d.attributes.position.count,0)),n=new Uint32Array(i.reduce((f,d)=>f+d.index.count,0)),s=0,r=0;for(let f of i){let d=f.attributes.position;for(let x=0;x<d.count;x++){let _=3*(s+x);e[_]=d.getX(x),e[_+1]=d.getY(x)-t,e[_+2]=d.getZ(x)}for(let x of f.index.array)n[r++]=s+x;s+=d.count}let o=new de;o.setAttribute("position",new jt(e,3)),o.setIndex(new jt(n,1));let a=new Yo(o),c=new Hi;function l(f,d,x,_,m,p,v){c.origin.set(f,d,x),c.direction.set(_,m,p).normalize();let y=a.raycastFirst(c,we,.001,v);return y&&y.face.normal.dot(c.direction)>0&&y.face.normal.negate(),y}function u(f,d,x){let _=l(f,x,d,0,-1,0,x+.1);return _&&_.face.normal.y>.58?Math.max(0,_.point.y):0}function h(f,d,x,_,m,p){let v=l(f,d,x,_,0,m,p);return!v||Math.abs(v.face.normal.y)>.62?null:(v.n=v.face.normal.clone().setY(0).normalize(),v)}return{cast:l,floor:u,facade:h}}function Kp(i,t,e,n){let{cast:s,floor:r,facade:o}=t;function a(){Object.assign(i,{mode:"walk",y:0,vy:0,vx:0,vz:0,lock:0,normal:Zy(),boost:0,brake:!1,gripAngle:0,ledge:null,bank:0})}function c(_){let m=_.n;return Zo(_.point.x+m.x*Ps,_.point.z+m.z*Ps)?(i.x=_.point.x+m.x*Ps,i.z=_.point.z+m.z*Ps,i.normal.copy(m),i.y=Math.max(.88,i.y+.48),i.vy=i.vx=i.vz=i.boost=i.gripAngle=0,i.mode="climb",i.yaw=Math.atan2(-m.x,m.z),i.pitch=.06,!0):!1}function l(_){let m=i.normal;i.mode="air",i.lock=.45,i.vy=_?5.3:0,i.vx=m.x*(_?6:1.9),i.vz=m.z*(_?6:1.9),i.yaw=Math.atan2(m.x,-m.z),i.y=Math.max(0,i.y-.42)}function u(_,m,p){if(m){i.mode==="climb"?l(!1):i.mode==="glide"&&(i.mode="air",i.vy=-2);return}_&&(i.mode==="walk"?(i.mode="air",i.vy=5.2):i.mode==="air"?(i.mode="glide",i.vy=Math.max(-1.65,i.vy),i.pitch=Math.max(.19,i.pitch)):i.mode==="climb"&&(p<-.35?l(!0):i.boost<=0&&(i.boost=.34)))}function h(_,m,p,v){let y=i.normal,g=y.z,T=-y.x,b=m*v*.68,w=p*v+(i.boost>0?9:0);if(i.boost=Math.max(0,i.boost-_),Math.abs(b)+Math.abs(w)<.01)return;let R=i.x+g*b*_,M=i.z+T*b*_,S=i.y+w*_;if(!Zo(R,M))return;if(w<0&&S<=.88){i.y=0,i.mode="walk",i.lock=.38;return}if(w<0){let E=r(R,M,i.y+.1);if(E>0&&S<E+.86){i.y=E,i.mode="walk",i.lock=.3;return}}let C=o(R,S,M,-y.x,-y.z,1.26);if(C&&y.dot(C.n)>.55){let E=C.point.x+C.n.x*Ps,L=C.point.z+C.n.z*Ps;if(!Zo(E,L))return;i.x=E,i.z=L,i.y=S,i.gripAngle+=Yp(Math.atan2(b,w)-i.gripAngle)*Math.min(1,_*11),i.yaw+=Yp(Math.atan2(-C.n.x,C.n.z)-Math.atan2(-y.x,y.z)),y.copy(C.n);return}if(!(w<=0))for(let E of[1.85,1.45,2.3,1.04,.92]){let L=i.x-y.x*E,A=i.z-y.z*E;if(!Zo(L,A))continue;let U=r(L,A,S+1.1);if(!(U<.5||Math.abs(U-S)>1.05)&&![-.25,.25].some(P=>Math.abs(r(L+P*g,A+P*T,U+.3)-U)>.35)&&!s(L,U+.05,A,0,1,0,1.15)){i.mode="mantle",i.ledge={x:i.x,y:i.y,z:i.z,px:L,pz:A,top:U,t:0},i.boost=0;return}}}function f(_){let m=i.ledge,p=m.t=Math.min(1,m.t+_/.53),v=re.smoothstep(p,.26,1);i.x=re.lerp(m.x,m.px,v),i.z=re.lerp(m.z,m.pz,v),i.y=re.lerp(m.y,m.top,p)+.86*Math.sin(Math.PI*p),i.heading=Math.atan2(i.normal.z,-i.normal.x),p>=1&&(i.mode="walk",i.pitch=.29,i.lock=.1,i.brake=!0,i.vx=i.vz=0)}function d(_,m,p,v){if(i.lock=Math.max(0,i.lock-_),i.mode==="mantle"){f(_);return}if(i.mode==="climb"){h(_,m,p,3.8+v*.61);return}if(i.brake&&i.mode==="walk"&&p>.15)return;i.brake=!1;let y=i.mode==="glide",g=i.mode==="walk";y&&(i.yaw+=m*_*1.65),i.bank=re.damp(i.bank,y?-m*.32:0,6,_);let T=Math.sin(i.yaw),b=Math.cos(i.yaw),w=y?T*(10.5+3*p):v*(m*b+p*T),R=y?-b*(10.5+3*p):v*(m*T-p*b),M=g?1:1-Math.exp(-_*(i.lock>0?1.6:y?7:9));i.vx+=(w-i.vx)*M,i.vz+=(R-i.vz)*M;let S=Math.hypot(i.vx,i.vz),C=i.vx*_,E=i.vz*_;if(S>.01){let P=i.vx/S,B=i.vz/S,O=o(i.x,i.y+.52,i.z,P,B,Ps+S*_+.23);if(O){let V=-(P*O.n.x+B*O.n.z);if(!i.lock&&V>.32&&(y||p>.12||g)&&c(O))return;V>0&&(C+=O.n.x*V*S*_,E+=O.n.z*V*S*_)}}if(g&&i.y===0){e(C,E);return}let L=i.x+C,A=i.z+E;Zo(L,A)&&(i.y>1.15||n(L,A,.34))&&(i.x=L,i.z=A),y?i.vy=Math.max(-1.65,i.vy-10.5*_):g||(i.vy=Math.max(-27,i.vy-10.5*_));let U=r(i.x,i.z,i.y+(g?.38:.08));if(g&&i.y-U>.44){i.mode="air",i.vy=0;return}!g&&i.vy>0&&s(i.x,i.y+.93,i.z,0,1,0,.14+i.vy*_)&&(i.vy=0),i.y+=i.vy*_,(g||i.y<=U&&i.vy<=0)&&(i.y=U,i.vy=0,i.mode="walk")}function x(_,m,p,v,y,g){let T=Math.max(1,Math.hypot(m,p));u(y,g,p);let b=Math.ceil(_*100);for(let w=0;w<b;w++)d(_/b,m/T,p/T,v)}return a(),{reset:a,update:x}}function Jp(i){let t=new ye,e=(...o)=>new N(...o),n=[16762752,14707015,16771001,2515310].map(o=>new an({color:o,side:we,roughness:.72,emissive:o,emissiveIntensity:.2})),s=new an({color:3285048});function r(o,a,c,l=s){let u=new qt(new nn(c,c,o.distanceTo(a),6),l);u.position.copy(o).lerp(a,.5),u.quaternion.setFromUnitVectors(e(0,1,0),a.clone().sub(o).normalize()),t.add(u)}for(let o of[-1,1]){let a=function(c,l){let u=c/8,h=l/4;return e(.73-.55*u-(1.35-.67*u)*h,1.55-.55*u*u+.15*Math.sin(h*Math.PI),o*2.24*u)};for(let c=0;c<8;c++){let l=[];for(let h=0;h<4;h++)for(let f of[a(c,h),a(c+1,h),a(c+1,h+1),a(c,h),a(c+1,h+1),a(c,h+1)])l.push(...f.toArray());let u=new de;u.setAttribute("position",new $t(l,3)),u.computeVertexNormals(),t.add(new qt(u,n[[1,0,2,0,0,1,2,3][c]])),r(a(c,0),a(c+1,0),.021,n[3]),c%2===0&&r(a(c,0),a(c,4),.012)}for(let c of[0,4])for(let l of[2,7])r(e(c?-.27:.26,.58,.14*o),a(l,c),.011)}return i.add(t),t.visible=!1,t}async function $p(){let i=await fetch("city-7af5f95487a4.bin");if(!i.ok)throw Error("city "+i.status);let t=new Uint8Array(12175261),e=i.body.getReader(),n=document.getElementById("loading"),s=0;for(;;){let{done:c,value:l}=await e.read();if(c)break;t.set(l,s),s+=l.length,n.textContent="\u6E0B\u8C37\u306E\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u3000"+Math.floor(100*s/t.length)+"%"}if(s!==t.length)throw Error("incomplete city");let r=new DataView(t.buffer);s=0;function o(){let c=r.getUint32(s,!0);s+=4;let l=s;if(s+=c,s>t.length)throw Error("bad tile");return c?t.subarray(l,s):null}let a=[];for(;s<t.length;)a.push([o(),o(),o()]);return[a,null,null,"ground.png"]}async function jp(i,t){let e=URL.createObjectURL(new Blob([t],{type:"image/webp"}));try{return await i.loadAsync(e)}finally{URL.revokeObjectURL(e)}}function Qp(){let i=(...P)=>new N(...P),t=P=>new Dt(P),e=new ye,n=[],s=new Map,r=(P,B,O,V,X)=>{let K=new ye;return K.position.set(O,V,X),K.name=B,P.add(K),K},o=r(e,"head",.389,.817,0),a=new an({vertexColors:!0,roughness:.94,side:we}),c=new an({vertexColors:!0,roughness:1,side:we});c.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <normal_fragment_begin>",Wt.normal_fragment_begin.replace("normal *= faceDirection;",""))};let l=(P,B=.65,O=0)=>new an({color:P,roughness:B,metalness:O}),u=l(1445655,.33),h=l(6762774,.23),f=l(2103581,.46),d=l(11343660),x=l(16166723,.3,.55),_=l(12477546),m=t(16772564),p=t(11162665),v=t(13533502),y=t(7943452),g=8231,T=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,b=(P,B,O)=>re.smoothstep(P,B,O);function w(P,B,O,V=0,X=0,K=0){let at=new qt(B,O);return at.position.set(V,X,K),P.add(at),at}function R(P,B,O,V,X,K,at,ht,gt=0){let xt=w(P,new ni(1,24,16),B,O,V,X);return xt.scale.set(K,at,ht),xt.rotation.z=gt,xt}function M(P,B,O,V){return w(P,new ms(new Ti(O.map(X=>i(...X))),24,V,8),B)}function S(P,B,O,V=.012,X=i(-1,-.5,0),K=1){let at=new Ti(B.map(([Rt,ie,,,ue=0])=>i(ie,Rt,ue)),!1,"catmullrom",.4),ht=new Ti(B.map(([,,Rt,ie])=>i(Rt,0,ie)),!1,"catmullrom",.4),gt=[],xt=[],Y=[],j=32,ut=B.length*4;for(let Rt=0;Rt<=ut;Rt++){let ie=at.getPoint(Rt/ut),ue=ht.getPoint(Rt/ut);for(let F=0;F<j;F++){let I=F*Math.PI*2/j,W=ie.x+Math.cos(I)*ue.x,$=ie.z+Math.sin(I)*ue.z;gt.push(W,ie.y,$);let et=(typeof O=="function"?O(W,ie.y,$):O).clone().multiplyScalar(.94+.12*T());if(xt.push(et.r,et.g,et.b),Rt<ut){let J=Rt*j+F,Mt=Rt*j+(F+1)%j;Y.push(J,J+j,Mt,Mt,J+j,Mt+j)}}}let Ct=new de;Ct.setIndex(Y),Ct.setAttribute("position",new $t(gt,3)),Ct.setAttribute("color",new $t(xt,3)),Ct.computeVertexNormals(),s.has(P)||s.set(P,{skin:[],v:[],n:[],c:[]});let st=s.get(P);if(st.skin.push(Ct),!V)return;let kt=Ct.attributes.position,Me=Ct.attributes.normal,z=i(),ee=i(),zt=i(),Lt=i(),_t=i(),oe=i(),St=i();for(let Rt=0;Rt<Y.length;Rt+=3){let ie=Y[Rt],ue=Y[Rt+1],F=Y[Rt+2];z.fromBufferAttribute(kt,ie),ee.fromBufferAttribute(kt,ue).sub(z),zt.fromBufferAttribute(kt,F).sub(z);let I=Math.floor(ee.clone().cross(zt).length()*5200*K+T());for(let W=0;W<I;W++){let $=T(),et=T();$+et>1&&($=1-$,et=1-et),Lt.copy(z).addScaledVector(ee,$).addScaledVector(zt,et),_t.fromBufferAttribute(Me,ie);let J=typeof X=="function"?X(Lt):X;oe.copy(J).addScaledVector(_t,-J.dot(_t)).normalize().multiplyScalar(.8).addScaledVector(_t,.48+T()*.52),St.crossVectors(_t,oe).normalize().multiplyScalar(.001+.0026*T()),oe.add(i(T()-.5,T()-.5,T()-.5).multiplyScalar(.5)).multiplyScalar(V*(.6+.86*T()));let Mt=new Dt().fromArray(xt,ie*3).multiplyScalar(.78+.39*T());for(let ct of[-1,1,0]){let Tt=ct===0,wt=Lt.clone().addScaledVector(St,ct).addScaledVector(oe,Tt?1:-.09);st.v.push(wt.x,wt.y,wt.z),st.n.push(_t.x,_t.y,_t.z);let nt=Tt?1.22:1;st.c.push(Mt.r*nt,Mt.g*nt,Mt.b*nt)}}}}function C(P,B,O,V,X,K,at,ht,gt=.009,xt){S(P,Array.from({length:9},(Y,j)=>{let ut=j*Math.PI/8;return[V-at*Math.cos(ut),O,K*Math.sin(ut),ht*Math.sin(ut),X]}),B,gt,xt)}S(e,[[.316,.203,.01,.01],[.36,.145,.23,.122],[.414,.032,.417,.159],[.5,-.01,.502,.198],[.635,-.006,.513,.205],[.73,-.01,.46,.172],[.77,.04,.32,.08],[.79,.21,.01,0]],(P,B,O)=>v.clone().lerp(p,b(B,.45,.7)).lerp(y,.48*b(B,.65,.78)).lerp(m,1-b(B,.41+.28*P,.485+.24*P)),.021),S(e,[[.35,.32,.03,.02],[.45,.3,.124,.126],[.62,.305,.185,.208],[.75,.316,.193,.211],[.87,.372,.17,.184],[.98,.425,.125,.144],[1.035,.46,.01,.01]],(P,B,O)=>v.clone().lerp(p,.55).lerp(m,b(P,.296+.31*(B-.6),.38+.33*(B-.6))),.029,i(-.4,-1,0)),S(o,[[-.055,.095,.024,.02],[-.026,.087,.123,.116],[.028,.084,.178,.189],[.098,.082,.197,.21],[.174,.075,.19,.197],[.237,.068,.155,.163],[.274,.064,.117,.126],[.298,.062,.012,.012]],(P,B,O)=>v.clone().lerp(p,.56*b(B,.055,.264)).lerp(m,(1-b(B,.035+.37*Math.abs(O),.078+.36*Math.abs(O)))*b(P,-.063,.094)),.016,P=>i(-.6,-.7,P.z*4),2);for(let P of[-1,1]){let B=r(o,P>0?"ear_l":"ear_r",.046,.202,P*.124);S(B,[[0,0,.074,.086],[.062,.001,.064,.079,.012*P],[.137,.014,.045,.056,.025*P],[.202,.035,.022,.025,.039*P],[.218,.039,.002,.002,.039*P]],(V,X,K)=>p.clone().lerp(y,b(X,.1,.22)*.82),.009,i(-.2,1,P*.35),2),S(B,[[.061,.063,.005,.035,.012*P],[.089,.062,.009,.049,.016*P],[.16,.054,.009,.025,.031*P],[.196,.053,.002,.002,.039*P]],t(7815223),.005,i(0,1,0));let O=r(o,"eye",.234,.147,.106*P);O.rotation.y=-P*.54,n.push(O),R(O,u,0,0,0,.023,.024,.036).rotation.x=-P*.22,R(O,h,.012,0,0,.014,.019,.023),R(O,u,.018,.002,0,.011,.017,.018),R(O,new Jt({color:16775662}),.028,.01,-.005,.005,.005,.005),C(o,m,.218,.193,P*.102,.022,.012,.031,.005),C(o,m,.273,.067,.046*P,.088,.057,.068,.006),M(o,u,[[.352,.046,0],[.34,.026,.062*P],[.301,.021,.098*P],[.25,.04,.119*P]],.005)}C(o,m,.288,.009,0,.071,.028,.084,.005),R(o,u,.317,.022,0,.043,.014,.072),R(o,_,.345,.009,0,.029,.012,.035,-.43),C(o,v,.266,.116,0,.072,.046,.06,.005),R(o,f,.35,.099,0,.044,.035,.057,-.14);for(let P of[-1,1])R(o,u,.387,.103,P*.024,.009,.009,.012);M(o,f,[[.382,.087,0],[.367,.066,0],[.356,.043,0]],.003);let E=r(e,"collar",.35,.784,0);E.rotation.z=-.38;for(let[P,B,O]of[[0,.032,d],[-.026,.008,x],[.026,.008,x]]){let V=w(E,new dr(.201,B,12,48),O,0,P,0);V.rotation.x=Math.PI/2,V.scale.x=.96}R(E,x,.21,-.054,0,.012,.05,.047);for(let P of[-1,1]){for(let B=0;B<3;B++)R(E,x,(B-1)*.067,0,P*(B===1?.231:.219),.009,.009,.007);for(let B=0;B<3;B++)M(o,l(7619368),[[.326,.074-B*.011,.088*P],[.305,.069-B*.014,.127*P],[.267,.06-B*.017,.162*P]],72e-5)}let L=w(E,new dr(.036,.004,6,24),d,.222,-.054,0);L.rotation.y=Math.PI/2;for(let P of[-1,1])for(let B of[!0,!1]){let O=(B?"f":"h")+(P>0?"l":"r"),V=r(e,O+"_upper",B?.297:-.326,.585,P*.127),X=r(V,O+"_lower",B?-.027:.038,-.265,0),K=r(X,O+"_paw",B?.034:-.076,-.263,0);S(V,B?[[-.306,-.025,.03,.031],[-.26,-.027,.062,.059],[-.162,-.043,.084,.075],[-.024,0,.123,.095],[.086,-.013,.101,.068],[.14,-.03,.01,.01]]:[[-.31,.03,.035,.04],[-.26,.038,.084,.066],[-.14,.013,.138,.097],[.005,-.012,.164,.112],[.102,-.008,.132,.084],[.17,0,.01,.01]],(ht,gt)=>v.clone().lerp(m,1-b(gt,-.27,-.155)).lerp(p,b(gt,-.08,.14)),.013,i(-.2,-1,0));let at=B?.034:-.076;S(X,[[-.29,at,.025,.024],[-.241,at,.045,.044],[-.142,B?.012:-.077,.047,.047],[-.105,B?.01:-.07,.051,.05],[-.03,0,.06,.057],[.044,0,.03,.03]],m,.008,i(0,-1,0)),C(K,m,.019,-.008,0,.079,.047,.061,.004);for(let ht=-1;ht<=1;ht++)R(K,l(16573630),.078-.012*Math.abs(ht),-.025,ht*.033,.04,.028,.022)}let A=r(e,"tail_01",-.392,.62,0),U=new Ti([i(0,0,0),i(-.146,.125,.022),i(-.129,.28,.085),i(-.026,.374,.142),i(.091,.345,.179),i(.146,.236,.208),i(.097,.168,.222),i(.036,.205,.231)]);for(let P=0;P<24;P++){let B=P/23,O=U.getPoint(B),V=(.071+.019*Math.sin(B*3.14))*(1-.55*b(B,.78,1));C(A,(X,K,at)=>v.clone().lerp(m,Math.max(b(B,.46,.93),1-b(X,O.x-.06,O.x+.02))),O.x,O.y,O.z,V,V,V*.88,.02,U.getTangent(B))}for(let[P,B]of s){if(w(P,pn(B.skin),a),!B.v.length)continue;let O=new de;for(let[V,X]of[["position",B.v],["color",B.c],["normal",B.n]])O.setAttribute(V,new $t(X,3));w(P,O,c)}return e.userData.animate=(P,B)=>{let O=1-.95*Math.pow(Math.max(0,Math.sin(P*1.77)),240);for(let V of n)V.scale.y=O;o.position.y=.817+.006*Math.sin(P*2.4)*(1-B),e.getObjectByName("ear_r").rotation.x=-.075*Math.sin(P*3+.62)**9},e}var Ky=[[-34.9,-30.6,-58.5,-53.8,20.9],[-36.7,-49.7,-31.3,-44.2,8.9],[-40.4,-51.9,-37.6,-48.7,10.3],[-52.7,-64.4,-41,-53.1,14.9],[-70.6,-58.5,-83.7,-61.5,11.7],[-73.2,-71.5,-69.6,-71,20.6],[-76.2,-72,-73.2,-71.5,17.5],[-79.7,-73.1,-76.5,-71.8,14.4],[-83.7,-61.4,-88,-62.1,7.4],[-84.9,-74.5,-80.2,-72.7,10.8],[-88,-62.3,-94.4,-63.8,15.7],[-95.3,-63.9,-101,-65.4,14.8],[-99.6,-75.1,-94.4,-74.1,14.5],[-101,-65.4,-104.2,-65.8,14.8],[-104.2,-65.8,-106.3,-65,14.8],[-105.2,-77.1,-99.5,-75.8,14.5],[-115.8,-69.7,-130.7,-75,16.8],[-127.3,-86.1,-120.3,-83.2,16.3],[-135.1,-77.7,-142.5,-81.3,15.5],[-138.3,-90.2,-127.8,-86,15.2],[-143.3,-81.4,-152.6,-85.5,15],[-148.4,-94.3,-138.5,-90.4,15.9],[-152.4,-96.6,-149,-95.2,4.7],[-157.1,-86.7,-170,-92.7,24.4],[-159.6,-99.9,-152.6,-97.1,15.1],[-164,-101.6,-160.6,-100.1,20.9],[-181,-108.4,-175.3,-110,7.9],[-182.9,-101.7,-194,-107.2,17.3],[-190.6,-113.1,-181,-108.4,7.9],[-196.1,-108.7,-202,-111.4,9.5],[-202.3,-118.9,-190.7,-113.2,10.5],[-208,-114,-218.4,-119,9],[-210.8,-123.5,-207.4,-123.9,7.6],[-219.4,-119.9,-244.3,-131.4,10.2],[-225.3,-132.6,-222.2,-131.2,9.5],[-256.1,-147.9,-251,-145.3,11.7],[-258.5,-149.1,-256.1,-147.9,10.1],[-240.1,-138.1,-226.2,-131.2,10.9],[-282.6,-159.2,-259.6,-148.3,9.2],[-290.7,-164.1,-284.9,-161.3,18.8],[-301.7,-169.3,-293.4,-165.7,16.2],[-300.8,-157.6,-313.5,-167.3,29.2],[-304,-171.5,-301.3,-170.3,16.2],[-320,-181.1,-306.8,-174.3,5.1],[-257,-135.9,-294.9,-153.7,17.2],[-218.9,-127.7,-210.8,-123.5,7.6]],Jy=[[0,"\u5927\u76DB\u5802\u66F8\u5E97",37],[1,"\u73C8\u7432"],[2,"\u8336\u623F"],[3,"THE SMASH",8],[4,"\u904A\u697D\u5834",10,28,10],[5,"\u5370\u5237"],[6,"\u6642\u8A08",38],[7,"\u7518\u5473"],[8,"\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u30B9\u30A4\u30FC\u30C4",3],[9,"\u548C\u98DF",4,13],[10,"\u53E4\u7740",35],[11,"\u58F1\u89D2\u5BB6",1],[12,"GOTCHA",2,5],[13,"\u82B1\u5C4B"],[14,"\u8336",39],[15,"\u6D0B\u54C1\u5E97",36],[16,"ABC MART",11,null,14],[17,"\u9774\u4E0B"],[18,"\u5929\u4E0B\u4E00\u54C1",9],[19,"\u30AB\u30E9\u30AA\u30B1",6,16,6],[20,"\u30EC\u30B3\u30FC\u30C9"],[21,"\u30DE\u30C4\u30E2\u30C8\u30AD\u30E8\u30B7",12,null,7],[22,"\u6642\u8A08\u4FEE\u7406"],[23,"McDonald\u2019s",0,null,6],[24,"\u5199\u771F\u9928"],[25,"\u4E3C",31],[26,"\u30B2\u30FC\u30E0"],[27,"\u697D\u5668",32,null,15],[28,"\u5C45\u9152\u5C4B",null,29],[29,"\u4F0D\u798F\u8ED2",7],[30,"\u96D1\u8CA8"],[31,"\u55AB\u8336\u5E97",34],[32,"\u5BFF\u53F8",30],[33,"\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3"],[34,"\u670D\u98FE"],[35,"\u548C\u725B",17],[36,"\u82B1"],[37,"\u9152\u5834",null,14],[38,"\u96D1\u8CA8",null,33],[39,"\u85AC\u5C40"],[40,"\u773C\u93E1",null,15],[41,"\u548C\u98DF",null,41],[42,"\u5BFF\u53F8\u51E6"],[43,"\u5546\u696D\u30D3\u30EB",null,40],[44,"\u767E\u8CA8\u5E97"],[45,"\u30EC\u30B9\u30C8\u30E9\u30F3"]];function tm(i,t,e){let n=document.createElement("canvas");n.width=3072,n.height=4096;let s=n.getContext("2d"),r=["#652835","#1a3d54","#26342f","#dc402e","#854222","#30234b","#286971","#9b234a","#172238"],o=[],a=[],c=[],l=[],u=(f,d)=>{let x=d%6*512,_=Math.floor(d/6)*256;s.fillStyle=r[d%r.length],s.fillRect(x,_,512,256),s.fillStyle=d%3?"#ffe9c4":"#fff",s.font="bold 88px sans-serif",s.textAlign="center",s.fillText(f,x+256,_+156,457);for(let m of[22,224])s.fillRect(x+14,_+m,484,4)};for(let[f,[d,x,_,m,p=4.25]]of Jy.entries()){let S=function(A,U,P,B,O,V,X){let K=new pe(A,U,P).translate(B,O,V).applyMatrix4(M),at=new Dt(X),ht=new Float32Array(K.attributes.position.count*3);for(let gt=0;gt<ht.length;gt+=3)at.toArray(ht,gt);K.setAttribute("color",new jt(ht,3)),l.push(K)},C=function(A,U,P,B,O,V,X=0,K=!1){let at=new me(A,U).rotateY(X*Math.PI/2).translate(P,B,O).applyMatrix4(M),ht=at.attributes.uv;for(let gt=0;gt<4;gt++)ht.setXY(gt,(V%6+.012+.976*ht.getX(gt))/6,(Math.floor(V/6)+.99-.98*ht.getY(gt))/(K?16:8));(K?c:o).push(at)},[v,y,g,T,b]=Ky[d],w=Math.hypot(g-v,T-y),R=-Math.atan2(T-y,g-v),M=new Bt().makeRotationY(R).setPosition((v+g)/2,51.95,(y+T)/2);u(x,f);let E=r[f%r.length],L=Math.min(b-.2,p);if(_!=null&&_!==37&&_!==10){let A=_===30||_===39?2.5:_===0?2.7:_===6||_===12?3.2:.06;C(w-.1,L-A,0,(L+A)/2,.105,_),S(w,.13,.27,0,L,.1,"#252333");for(let U of[-1,1])S(.09,L,.22,U*(w-.1)/2,L/2,.07,"#464252")}else{let A=Math.ceil(w/(5+f%4));for(let U=0;U<A;U++){let P=w/A,B=(U-(A-1)/2)*P;S(P-.03,3.08,.05,B,1.55,.08,f%2?"#211d2b":"#152430");let O=[[12,8,154,72],[144,85,285,147],[7,405,149,444],[166,548,289,583],[333,347,435,426],[445,349,531,427],[13,551,142,581],[43,167,184,222],[153,405,286,442],[311,476,382,578],[174,236,282,286]],[V,X,K,at]=O[(_===37?[2,8,3,5,1,0,7][U%7]:f*7+U*3)%O.length],ht=new me(P-.09,2.76).translate(B,1.44,.13).applyMatrix4(M),gt=ht.attributes.uv;for(let Y=0;Y<4;Y++)gt.setXY(Y,(V+(K-V)*gt.getX(Y))/600,(at-(at-X)*gt.getY(Y))/600);a.push(ht);let xt=2+f%4;for(let Y=0;Y<=xt;Y++)S(.07,2.8,.08,B+P*(Y/xt-.5),1.42,.17,"#292634");f%2&&S(P,.22,.08,B,.15,.19,E),f%3&&S(P,.045,.08,B,2.36,.17,"#483e42"),S(P-.03,.19,.62,B,2.93,.26,E),S(P-.04,.065,.09,B,2.82,.46,"#ffdf93")}S(w,1.15,.12,0,3.59,.1,E),_===10&&C(w-.25,6.2,0,7.05,.18,10),_===37?C(9,1.55,-10,3.73,.2,37):C(Math.min(w-.12,6.3),1.13,0,3.59,.19,f,0,!0)}if(m!=null||f%3===1&&x.length<=6){let A=w/2-.36,U=Math.min(4.8,b-3.45),P=3.25+U/2;S(.22,U+.12,.99,A,P,.56,E);for(let B of[-1,1])if(m!=null)C(.89,U,A+B*.116,P,.56,m,B);else{let O=f+48,V=O%6*512,X=Math.floor(O/6)*256;s.fillStyle=E,s.fillRect(V,X,512,256),s.fillStyle="#fff1d0";let K=Array.from(x).slice(0,6);s.font="bold 42px sans-serif",K.forEach((at,ht)=>{s.save(),s.translate(V+256,X+145+(ht-(K.length-1)/2)*38),s.scale(9,1),s.fillText(at,0,0),s.restore()}),C(.89,U,A+B*.116,P,.56,O,B,!0)}}}let h=new We(n);h.flipY=!1,h.anisotropy=4;for(let[f,d]of[[o,t],[a,e],[c,h],[l,null]]){let x=d?new ve({uniforms:{art:{value:d}},vertexShader:"varying vec2 st;varying float range;void main(){st=uv;range=distance(position,cameraPosition);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D art;varying vec2 st;varying float range;void main(){vec3 c=texture2D(art,st).rgb;vec3 tint=c*vec3(.96,.82,.86)+vec3(.026,.017,.062)+max(c-.62,0.)*.37;gl_FragColor=vec4(mix(tint,vec3(.55,.38,.55),1.-exp(-range*.0017)),1.);}"}):new Jt({vertexColors:!0});i.add(new qt(pn(f),x))}}var $y=[[157.8,123.8,-.394,59.4,65.3,0,222.2,18,19,4.3],[269,52,-.344,75,39,98.8,184.9,20,20,4.17],[270,54,-.344,87,53,0,99,21,21,5.9],[238,258,.734,51,39,33,181.6,22,23,4.1],[118,287,-.499,69,90,29,183.6,42,43,4.03],[118,287,-.499,76,92,0,32,47,47,5.4],[160,350,.759,66,36,35,94,24,24,3.95],[-28,203,-.403,52,55,39,86,25,25,4.25],[-28,203,-.403,53,56,0,40,44,44,5.5],[-76,96,-.373,63,22,32,100,27,27,4.6],[-85,351,-.36,33,33,80,164,26,26,3.6],[-222,170,-.341,120,33,25,112.4,27,27,4.2]].map(([i,t,e,n,s,r,o,a,c,l])=>({x:i,z:t,w:n,h:s,base:r,top:o,main:a,side:c,pitch:l,c:Math.cos(e),s:Math.sin(e)}));function em(i,t,e){let n=i.attributes.position,s=new N,r=s.clone(),o=s.clone(),a;for(let c=0;c<n.count;c+=3){s.fromBufferAttribute(n,c),r.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2);let l=(s.x+r.x+o.x)/3,u=(s.z+r.z+o.z)/3,h=(s.y+r.y+o.y)/3-51.95;if(u<10||l>335||l<-295||u>380||h<2)continue;let f=r.sub(s).cross(o.sub(s)).normalize();for(let d of $y){if(h<d.base-.4||h>d.top+(d.main===25?18:10)||Math.abs(l-d.x)>83||Math.abs(u-d.z)>75)continue;let x=(l-d.x)*d.c+(u-d.z)*d.s,_=(u-d.z)*d.c-(l-d.x)*d.s;if(Math.abs(x)>d.w/2+3||Math.abs(_)>d.h/2+3)continue;let m=Math.abs(f.y)>.72;if(m&&h<d.top-10)continue;let p=f.x*d.c+f.z*d.s,v=f.z*d.c-f.x*d.s,y=Math.abs(p)>Math.abs(v);a??=new Float32Array(n.count*4);for(let g=c;g<c+3;g++){let T=n.getX(g)-d.x,b=n.getZ(g)-d.z,w=T*d.c+b*d.s,R=b*d.c-T*d.s;a[4*g]=.5+(y?-Math.sign(p)*R/d.h:Math.sign(v)*w/d.w),a[4*g+1]=(n.getY(g)-51.95-d.base)/(d.top-d.base);let M=y?d.side:d.main;d.main===25&&h>84&&(M=46),a[4*g+2]=m?-d.main:M,a[4*g+3]=d.pitch}break}}a&&(i.setAttribute("towerUV",new jt(a,4)),t.uniforms.towerArt={value:e},t.vertexShader=`attribute vec4 towerUV;varying vec4 tower;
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
 float fog=1.`))}function nm(i){function t(r,o,a,c){let l=new ye,u=Math.hypot(a-r,c-o);l.position.set((r+a)/2,51.95,(o+c)/2),l.rotation.y=-Math.atan2(c-o,a-r),i.add(l);function h(d,x,_,m,p,v,y){let g=new qt(new pe(d,x,_),new Jt({color:y}));g.position.set(m,p,v),l.add(g)}function f(d,x,_,m,p,v,y){let g=document.createElement("canvas");g.width=1536,g.height=192;let T=g.getContext("2d");T.fillStyle=y,T.fillRect(0,0,1536,192),T.textAlign="center",T.textBaseline="middle",T.font="600 130px sans-serif",T.fillStyle=v,T.shadowBlur=12,T.shadowColor=v,T.fillText(d,768,100,1420);let b=new We(g);b.colorSpace=ce,b.anisotropy=8;let w=new qt(new me(x,_),new Jt({map:b}));w.position.set(m,p,.44),l.add(w)}return{beam:h,name:f,width:u}}let e=t(6.5,215.6,-13.1,169.5);e.name("S H I B U Y A   F U K U R A S",22,2.55,12,80.6,"#fffde4","#232639"),e.name("T O K Y U   P L A Z A",18,2.12,3,8.18,"#fff3dd","#282237"),e.beam(21,.42,2.1,3,6.86,1.02,4208201),e.beam(20.95,.115,.16,3,6.73,2.03,16767124);for(let r=-4;r<=4;r++)e.beam(.076,5.68,.13,3+2.25*r,3.55,.25,6378593);for(let r of[11,40,81.98])e.beam(e.width,.21,.32,0,r,.13,4671574);for(let r=-4;r<=4;r++)e.beam(.094,39,.16,r*5.46,60,.12,8749456);let n=t(126.7,231.4,66.8,264);n.name("Shibuya   Sakura   Stage",24,3.45,-11,31.9,"#ffdae8","#462742");for(let r of[33.8,37.4,182.8])n.beam(n.width,.18,.34,0,r,.14,r>100?16772585:16746935);for(let r of[-33.85,33.85])n.beam(.27,145,.3,r,110,.15,9212332);let s=t(104.2,240.9,65.4,257.1);s.name("S A K U R A    S T A G E",17,2.25,-3,8.15,"#ffebf2","#622f50");for(let r=0;r<3;r++)s.beam(s.width,.2,.46,0,6.45+.24*r,.21,[16758477,12477085,7096699][r])}var im=[[-15.6,-28.3,1.3,-30.3,52.13,2.4,0,[520,159,638,76,719,438,544,456]],[-30,-42.2,-15.6,-28.3,52.13,2.4,5,[403,104,478,16,477,397,398,416]],[1.3,-30.3,5.3,-49.1,52.13,2.4,0,[642,79,692,107,781,439,721,437]],[5.3,-49.1,14.2,-93.5,31.85,3.4,5,[817,219,898,328,906,482,839,470]],[-62,-22,-36.1,-24.9,31.3,2.5,1,[345,376,409,354,406,493,343,495]],[-36.1,-24.9,-34.9,-30.6,28,3,2,[622,184,684,167,717,327,645,347]],[-45.1,54.4,-38.4,20.6,31.4,1.75,2,[209,224,292,199,270,378,175,377]],[-38.4,20.6,-46.8,10.7,31.4,1.75,2,[296,204,413,209,398,379,277,379]],[-46.8,10.7,-62.5,10,31.4,1.75,2,[416,217,454,247,455,372,413,374]],[35.4,-65.2,25.7,-19.3,34.2,3.5,3,[184,339,552,233,545,595,173,539]],[25.7,-19.3,33.6,-11.3,34.2,1.2,3,[554,232,654,224,666,510,556,511]],[33.6,-11.3,49.3,-9.9,42.4,3.5,4,[193,82,404,124,454,562,163,538]],[-40.8,17.9,-46.5,11.2,48.92,31.22,1,[69,80,192,154,181,243,60,182]],[-40.4,30,-40.8,17.9,48.92,31.2,2,[233,149,299,118,287,194,217,219]],[-46.5,11.2,-50.1,14,48.92,31.18,1,[10,56,69,80,60,182,2,142]],[-34.9,-30.6,-42.5,-38.1,28,2,5,[194,236,310,249,304,506,183,497]],[0,0,0,0,49.8,1.7,6,[318,33,483,33,529,969,275,969]],[-172.4,14.6,-132.3,.8,32,1.6,7,[124,220,201,150,207,364,116,368]],[-129.7,-14.2,-135.5,-17,32,1.6,6,[594,403,654,465,718,942,648,917]],[-42.5,-38.1,-46.9,-42.4,20.9,1.4,8,[319,235,340,226,337,390,311,394]],[-46.9,-42.4,-58.5,-53.8,25.8,1.3,9,[2,29,138,174,125,371,2,379]],[-36.7,-49.7,-31.3,-44.2,8.9,1.1,8,[403,252,522,194,526,450,402,451]],[-73.2,-71.5,-69.6,-71,20.6,1,8,[208,276,254,278,249,441,206,441]],[0,0,0,0,1,0,8,[125,191,376,112,377,133,125,211]],[-122.1,-33.5,-108.6,-27.2,31,1.7,7,[439,145,477,53,487,358,452,366]],[-108.6,-27.2,-103.7,-24.9,34.2,1.7,7,[481,42,509,45,537,357,505,361]],[-101.4,-23.3,-96.6,-21.1,30,1.7,7,[514,15,554,13,598,367,553,361]],[-88.6,-22.8,-73,-20,31.3,1.7,7,[579,2,701,3,718,368,622,368]],[-69.6,-71,-66.7,-72.5,20.6,1.1,8,[255,278,285,281,277,443,249,441]],[-57.5,-68.7,-53,-64.3,15.1,1.3,8,[354,219,385,212,386,431,352,435]]],Ko=6,Lh=5;var Ds=im.map(([i,t,e,n,s,r,o],a)=>{let c=e-i,l=n-t,u=Math.hypot(c,l);return{x:i,z:t,top:s,base:r,source:o,i:a,len:u,ax:c/u,az:l/u}});Ds.push({...Ds[21],x:-52.6,z:-64.4,ax:.716,az:.698,len:16.2,top:15});function sm(i,t,e){let n=i.attributes.position,s=new Float32Array(n.count*4),r=new N,o=new N,a=new N,c=0;for(let l=0;l<n.count;l+=3){r.fromBufferAttribute(n,l),o.fromBufferAttribute(n,l+1),a.fromBufferAttribute(n,l+2);let u=(r.x+o.x+a.x)/3,h=(r.z+o.z+a.z)/3;if(u<-175||u>70||h>56||h<-96)continue;let f=o.sub(r).cross(a.sub(r)).normalize();if(Math.abs(f.y)>.24)continue;let d,x=1/0;for(let w of Ds){if(!w.len)continue;let R=Math.abs((u-w.x)*w.az-(h-w.z)*w.ax),M=(u-w.x)*w.ax+(h-w.z)*w.az,S=Math.abs(f.x*w.az-f.z*w.ax);M<-.3||M>w.len+.3||R>.48||S<.987||R>x||(d=w,x=R)}let _=(n.getY(l)+n.getY(l+1)+n.getY(l+2))/3-51.95;if(!d&&u>26&&u<33.6&&h>-18.3&&h<-11.3&&_<34.2&&(d=Ds[10]),u>-41.1&&u<-38.9&&h>17.9&&h<30.1&&_>31.4&&(d=Ds[13]),Math.abs(Math.hypot(u+134.85,h+7.25)-5.72)<.32&&_<50&&(d=Ds[16]),d&&[15,19,20].includes(d.i)&&(d=Ds[15]),!d)continue;let{i:m,ax:p,az:v,base:y,top:g,len:T,source:b}=d;for(let w=l;w<l+3;w++)s[4*w]=m===16?.5-Math.atan2(n.getZ(w)+7.25,n.getX(w)+134.85)/3.28:((n.getX(w)-d.x)*p+(n.getZ(w)-d.z)*v)/T,s[4*w+1]=(n.getY(w)-51.95-y)/(g-y),s[4*w+2]=m+1,s[4*w+3]=b===2||b===3?1:0;c++}c&&(i.setAttribute("streetUV",new jt(s,4)),t.uniforms.streetPhoto={value:e},t.vertexShader=`attribute vec4 streetUV; varying vec4 shot;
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
   vec2 grid=vec2(${Ko}.,${Lh}.);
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
 float fog=1.`))}function rm(i,t,e){let n=new ye;n.position.set(-30,51.95,-34.5),n.rotation.y=Math.PI/4,i.add(n);let s=new Jt({color:11184578}),r=new Jt({color:3747401});function o(h,f,d,x,_=0){let m=new qt(h,f);return m.position.set(d,x,_),n.add(m),m}for(let h of[-1,1]){let f=h*5.65;e?.push([-30+f*Math.SQRT1_2,-34.5-f*Math.SQRT1_2,.22]),o(new nn(.15,.22,4.3,20),s,f,2.15);for(let v of[.3,3.7,4.05,4.21])o(new nn(.28,.28,.12,20),r,f,v);let d=new ps(new N(f,4.25,0),new N(f,7.35,0),new N(h*3.1,7.35,0));o(new ms(d,32,.34,16,!1),s,0,0),o(new nn(.032,.032,1.1),r,h*3.2,6.8);let x=document.createElement("canvas");x.width=768,x.height=112;let _=x.getContext("2d");_.font="bold 92px sans-serif",_.fillStyle="#18213c",_.textAlign="center",_.fillText("\u6E0B\u8C37\u30BB\u30F3\u30BF\u30FC\u8857",384,93);let m=new me(3.68,.54,40,1),p=m.attributes.position;for(let v=0;v<p.count;v++){let y=h*p.getX(v)/3.68+.5,g=d.getPointAt(re.clamp(1-y,0,1)),T=d.getTangentAt(re.clamp(1-y,0,1)),b=p.getY(v)*h;p.setXYZ(v,g.x+T.y*b,g.y-T.x*b,.344)}o(m,new Jt({map:new We(x),transparent:!0}),0,0)}o(new pe(7.6,.64,.74),new Jt({color:9904202}),0,6);let a=new me(7.58,.63),c=a.attributes.uv,l=23;for(let h=0;h<c.count;h++)c.setXY(h,(l%Ko+.01+.98*c.getX(h))/Ko,(Math.floor(l/Ko)+.992-.984*c.getY(h))/Lh);let u=new ve({uniforms:{atlas:{value:t}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D atlas;void main(){vec3 c=texture2D(atlas,st).rgb;gl_FragColor=vec4(smoothstep(.18,.91,c)*vec3(1.,.94,.92),1.);}"});o(a,u,0,6,.372),o(a,u,0,6,-.372).rotation.y=Math.PI}function om(i,t,e){let n=i.toNonIndexed(),s=n.attributes.position,r=new Float32Array(s.count*3),o=new N,a=new N,c=new N;for(let l=0;l<s.count;l+=3){o.fromBufferAttribute(s,l),a.fromBufferAttribute(s,l+1).sub(o),c.fromBufferAttribute(s,l+2).sub(o);let u=a.cross(c),h=Math.hypot(u.x,u.z);if(h<1e-5||Math.abs(u.y)>h*.62)continue;let f=u.x/h,d=u.z/h,x=Math.round((o.x*f+o.z*d)*2),_=Math.abs(Math.sin(x*5.374+Math.round(f*24)*31.42)*491.37)%1;Math.abs(x+59)<3&&d>.95&&(_=.21);for(let m=l;m<l+3;m++)r[m*3]=s.getX(m)*d-s.getZ(m)*f,r[m*3+1]=s.getY(m)-51.95,r[m*3+2]=1+_}return n.setAttribute("facadeUV",new jt(r,3)),t.uniforms.facades={value:e},t.vertexShader=`attribute vec3 facadeUV;varying vec3 building;
`+t.vertexShader.replace("u=uv;","u=uv;building=facadeUV;"),t.fragmentShader=`uniform sampler2D facades;varying vec3 building;
`+t.fragmentShader,n}var am=`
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
`;var Qi=!0,Br,zr,Or,Qn=i=>document.querySelector(i),Ls=(...i)=>new N(...i),xn=new hs,$e=new He(48,1,.05,3300);var Ie,Ll,Uh,Nh,cm=23,Ye=()=>(cm=cm*16807%2147483647)/2147483647,ts={value:0},um={value:Ls(-1,.119,.08).normalize()};function An(i,t,e=0,n=0,s=0){let r=new qt(i,t);return r.position.set(e,n,s),xn.add(r),r}var jy=`
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*noise2(p)+.27*noise2(p*2.1)+.14*noise2(p*4.3)+.07*noise2(p*9.2)+.035*noise2(p*19.);}
`;function Di(i,t){return new ve({side:we,uniforms:{t:ts,sun:um,photo:{value:t}},vertexShader:`
 varying vec3 p;varying vec2 u;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float t;uniform vec3 sun;uniform sampler2D photo;varying vec3 p;varying vec2 u;
 ${jy}
 void main(){vec3 d=normalize(p-cameraPosition);float r=distance(d,sun);vec3 col;
 ${i}
 gl_FragColor=vec4(col,1.);}`})}var $o=An(new ni(2600,48,28),Di(`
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
`));function hm(i,t=!1){return Di(`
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
 ${t?"":am}
 float fog=1.-exp(-dist*.0022);
 vec3 haze=mix(vec3(.55,.38,.55),vec3(1.,.59,.41),exp(-2.6*r));
 col=mix(col,haze,fog*${t?".90":".78"});
 col+=vec3(1.,.51,.22)*exp(-5.*r)*.52;
 `,i)}async function lm(i){let t=Qi?i:Uint8Array.from(atob(i),e=>e.charCodeAt(0));return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function fm(i,t){let[e,n,s,r]=Qi?await $p():JSON.parse(Qn("#assets").textContent);Qn("#assets")?.remove();let o=new Ln;Or=await o.loadAsync(Qi?"facade.webp":"data:image/png;base64,"+Qn("#facadeData").textContent),Or.flipY=!1,Or.anisotropy=4,Qn("#facadeData")?.remove(),zr=await o.loadAsync(Qi?"street.webp":"data:image/webp;base64,"+Qn("#streetData").textContent),zr.flipY=!1,zr.anisotropy=8,Qn("#streetData")?.remove(),Br=await o.loadAsync(Qi?"detail.webp":"data:image/webp;base64,"+Qn("#detailData").textContent),Br.flipY=!1,Br.anisotropy=8,Qn("#detailData")?.remove(),tm(xn,Br,Or),nm(xn),i&&await i(await o.loadAsync(Qi?r:"data:image/png;base64,"+r));for(let c=0;c<e.length;c+=10)await Promise.all(e.slice(c,c+10).map(async([l,u,h])=>{Qi&&(Qn("#loading").textContent="\u8857\u4E26\u307F\u3092\u7D44\u307F\u7ACB\u3066\u3066\u3044\u307E\u3059\u3000"+Math.round(c/e.length*100)+"%");let f=new de,d=new ur(new Float32Array(await lm(l)),5);f.setAttribute("position",new fs(d,3,0)),f.setAttribute("uv",new fs(d,2,3)),f.setIndex(new jt(new Uint32Array(await lm(u)),1));let x=h?Qi?await jp(o,h):await o.loadAsync("data:image/webp;base64,"+h):null;x&&(x.flipY=!1),t?.(f);let _=hm(x),m=Or?om(f,_,Or):f;zr&&sm(m,_,zr),Br&&em(m,_,Br),An(m,_)}));{Ie=Qp();let c=new wi(16772306,1.12);c.position.set(3,5,4);let l=new wi(11258623,1.23);l.position.set(1,2,-4),xn.add(c,l)}xn.add(Ie),Ie.position.set(65,112.988,22),Ie.rotation.y=2.85,Ll=Ie.getObjectByName("head"),Uh=Ie.getObjectByName("tail_01"),Nh=Ie.getObjectByName("ear_l"),Ie.userData.animate||Ie.traverse(c=>{if(c.isMesh){if(c.material.side=we,c.material.roughness=.86,c.material.name==="M_Akita_Leather"&&(c.visible=!1),c.material.name==="M_Akita_Dark"){c.material.color.set(1511450),c.material.roughness=.48;return}c.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=.62;outgoingLight+=vec3(1.,.42,.105)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*.46;
 #include <opaque_fragment>`)}}});let a=new wi(16760180,4);a.position.copy(um.value).y=.45,xn.add(a,new xs(16768731,6377364,1.4))}function dm(i){let t=[];for(let o=0;o<3200;o++){let a=Ye()*6.283,c=(i?570:475)+Ye()*1100,l=14+Ye()**4*120+Ye()**24*90;t.push(new pe(12+Ye()*34,l,12+Ye()*30).translate(Math.sin(a)*c,48+l/2,Math.cos(a)*c))}An(pn(t),hm(null,!0)),An(new pe(3e3,.5,3e3),i||Di(`
 float glint=exp(-abs(d.z-.08)*6.)*fb(p.xz*vec2(1.6,.25));
 col=vec3(.095,.10,.18)+vec3(.56,.26,.12)*glint+noise2(p.xz*4.)*.045;
 col=mix(col,vec3(.65,.38,.44),1.-exp(-.002*length(p-cameraPosition)));
 `),0,51.7);let e=[];for(let[o,a,c,l,u]of[[.8,-.4,66.5,6,38],[-1.2,.9,-31.5,5.6,36],[8.3,-17.8,4,5.2,15],[26.7,3,94,5,15],[-7.6,18.5,8,6.2,16],[-27.5,-1.2,84,5.2,15]])for(let h=0;h<u;h++)e.push(new pe(.55,.015,l).translate((h-(u-1)/2)*1.1,0,0).rotateY(-c*Math.PI/180).translate(o,51.98,a));if(An(pn(e),Di("col=vec3(.66,.55,.56)*(.71+.29*noise2(p.xz*12.));")),i)return;An(new pe(14,1.6,20),Di(`
 float shadow=smoothstep(.19,.49,length((p.xz-vec2(65.,22.))*vec2(.54,1.)));
 col=(vec3(.135,.12,.19)+fb(p.xz*12.)*.12+noise2(p.xz*160.)*.04)*(.33+.67*shadow);
 col+=vec3(.38,.16,.06)*exp(-abs(p.x-64.)*2.);
 vec2 local=mat2(-.958,.287,-.287,-.958)*(p.xz-vec2(65.,22.));
 float pad=length(vec2(min(abs(local.x-.395),abs(local.x+.095))*.66,abs(abs(local.y)-.155)));
 col*=.15+.85*smoothstep(.01,.124,pad);
 `),71,112.2,22);let n=[];for(let o=0;o<5200;o++){let a=64+Ye()*5,c=16+Ye()*12,l=.04+Ye()**3*.38;Math.abs(c-22)<.6&&a<66||n.push(a,113,c,a+.017,113,c+.012,a-.14*l,113+l,c+Ye()*.15)}let s=new de;s.setAttribute("position",new $t(n,3));let r=Di("col=mix(vec3(.08,.07,.15),vec3(1.,.56,.20),smoothstep(113.,113.42,p.y));");r.vertexShader=r.vertexShader.replace("u=uv;","p.z+=.18*(p.y-113.)*sin(t*2.+p.x+p.z*3.);u=uv;").replace("varying vec3","uniform float t;varying vec3"),An(s,r)}var Qy=!0;var ai,Jo,kr=(i,t,e)=>{let n=Qn("#"+i);n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+t+'"/></svg>',e&&n.setAttribute("aria-label",e)};function pm(){if(!ai){ai=new AudioContext,Jo=ai.createGain(),Jo.gain.value=0,Jo.connect(ai.destination);for(let[t,e]of[110,164.81,220.4,246.94,329.63,440,493.88,659.25].entries()){let n=ai.createOscillator(),s=ai.createGain(),r=ai.createOscillator(),o=ai.createGain();n.frequency.value=e,r.frequency.value=(t+1)/48,o.gain.value=s.gain.value=.038/(1+t*.45),r.connect(o).connect(s.gain),n.connect(s).connect(Jo),r.start(),n.start()}}let i=Qn("#sound").getAttribute("aria-label")==="\u97F3\u3092\u51FA\u3059";Jo.gain.setTargetAtTime(i?.68:0,ai.currentTime,.3),Qy||ai.suspend(),kr("sound","M3 9h4l5-4v14l-5-4H3z "+(i?"M16 8q4 4 0 8M19 5q7 7 0 14":"M16 10l5 5m0-5-5 5"),i?"\u6D88\u97F3":"\u97F3\u3092\u51FA\u3059")}function mm(i,t){rm(xn,zr,i);let e=u=>new Jt({color:u});function n(u,h,f,d,x,_,m,p,v="#1f1e39",y=!1){let g=document.createElement("canvas");g.width=1024,g.height=512;let T=!y;T&&(g.height=Math.round(1024*_/x));let b=g.getContext("2d");if(b.fillStyle=v,b.fillRect(0,0,1024,g.height),y){let M=b.createLinearGradient(0,0,0,512);M.addColorStop(0,"#433476"),M.addColorStop(.67,"#f47787"),M.addColorStop(1,"#ffa55d"),b.fillStyle=M,b.fillRect(0,0,1024,512),b.fillStyle="#ffdc99",b.beginPath(),b.arc(520,323,186,0,7),b.fill(),b.fillStyle="#29254b";for(let S=0;S<1024;S+=16)b.fillRect(S,390-Ye()**4*150,17,300);for(let S=0;S<512;S+=5)b.fillStyle="#14143244",b.fillRect(0,S,1024,2)}if(b.textAlign="center",b.textBaseline="middle",b.fillStyle=p,b.font="bold "+(y?80:Math.min(370,1540/m.length))+"px sans-serif",T){let M=Math.min(g.height*.57,1600/m.length);b.font="600 "+M+"px sans-serif",b.shadowBlur=7,b.shadowColor=p,b.fillText(m,512,g.height*.53,944),b.shadowBlur=0,b.fillStyle="#ffefd44d",b.fillRect(0,1,1024,3),b.fillRect(0,g.height-4,1024,2)}else b.fillText(m,512,y?75:256,950);let w=new We(g);w.colorSpace=ce,T&&(w.anisotropy=4);let R=An(new me(x,_),new Jt({map:w}),u,h,f);R.rotation.y=d,t&&(R.updateMatrixWorld(),t.push(R))}let s=[],r=[],o=[];for(let[u,h]of[[-18,-19],[-11,-23],[21,-14],[30,-6],[30,12],[16,20],[8,26],[-21,15],[-34,6],[-32,-11],[-24,-18],[-35,18]]){s.push(new nn(.075,.14,6,8).translate(u,55,h)),o.push(new ni(.23,8,6).translate(u,58,h));let f=u*1.22,d=h*1.22;i?.push([u,h,.16],[f,d,.32]),s.push(new nn(.16,.32,5,7).translate(f,54.5,d));for(let x=0;x<24;x++)r.push(new go(.55+Ye(),1).translate(f+Ye()*3-1.5,56+Ye()*2,d+Ye()*3-1.5))}An(pn(r),Di("col=mix(vec3(.06,.065,.12),vec3(.36,.28,.19),smoothstep(55.,60.,p.y)*fb(p.xz*4.));")),An(pn(s),e(2957876)),An(pn(o),e(16765561));let a=[];for(let u=0;u<950;u++)a.push(Ye()*24-12,Ye()*11,Ye()*24-12);let c=new de;c.setAttribute("position",new $t(a,3));let l=new ho(c,new ve({uniforms:{t:ts},transparent:!0,depthWrite:!1,blending:_s,vertexShader:`uniform float t;varying float lum;void main(){
 vec3 p=position;lum=.46+.37*sin(t*1.7+p.x*44.);
 p.y=mod(p.y+.21*t,11.);p.z+=.55*sin(t*.7+p.x);p.x+=.22*cos(t+p.z);
 vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(35./(-q.z),2.,13.);}`,fragmentShader:"varying float lum;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.59,.2,lum*pow(max(0.,1.-r*2.),2.));}"}));return l.position.set(65,112,22),xn.add(l),l}var Le,_n,Ns=!1,fi=!1,Xh,Bs,Oh,li=!1,Li=!1,Zt=i=>document.querySelector(i),ia=re.clamp,Ul=Zt("#view"),xm=[],Fh=new Mo,Bl=new Set,sa=[],zh=[],tv=Array.from({length:20},(i,t)=>[Math.cos(t*Math.PI/10),Math.sin(t*Math.PI/10)]),Yt=Zt("#map").getContext("2d"),Gr=document.createElement("canvas"),Q={x:0,z:0,yaw:0,pitch:.22,zoom:4.4,heading:0,step:0,pace:0},Nl,Qo,Fs,_m,Bn=!1,Hr=0,Ol=!1,ci,jo,ta=0,ea=0,Bh=[],ti=!1,Ui=!1,kh=!0,Xr=!0,ui=51.95;function ev(i){let t=Gr.width=Gr.height=i.image.width,e=Gr.getContext("2d");e.drawImage(i.image,0,0);let n=e.getImageData(0,0,t,t);Nl=new Uint8Array(t*t);for(let r=0;r<Nl.length;r++){let o=r*4,a=n.data[o],c=n.data[o+1];Nl[r]=a,n.data[o]=a?95:c?30:54,n.data[o+1]=a?84:c?30:50,n.data[o+2]=a?118:c?59:84}e.putImageData(n,0,0),e.scale(t/4096,t/4096),i.flipY=!1;let s=Di(`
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
 `,i);dm(s),_m=mm(sa,xm);for(let[r,o,a]of sa)e.fillStyle="#e8a971",e.beginPath(),e.arc(2048+r*4,2048+o*4,3,0,7),e.fill();Fs=An(new me(2.2,1.12),new ve({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 a; void main(){a=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 a;void main(){gl_FragColor=vec4(.035,.02,.07,.72*(1.-smoothstep(.05,.49,length(a))));}"})),Fs.rotation.x=-Math.PI/2}function Vh(i,t){if(i*i+t*t>450*450)return!0;let e=Gr.width;if(Nl[Math.round(e*(.5+t/1024))*e+Math.round(e*(.5+i/1024))])return!0;for(let[n,s,r]of sa)if((n-i)**2+(s-t)**2<r*r)return!0;return!1}function na(i,t,e=.76){if(Vh(i,t))return!1;for(let[n,s]of tv)if(Vh(i+e*n,t+e*s))return!1;for(let[n,s,r]of sa)if((i-n)**2+(t-s)**2<(e+r)**2)return!1;return!0}function gm(i,t){let e=Math.ceil(Math.hypot(i,t)/.095);for(let n=0;n<e;n++)na(Q.x+i/e,Q.z)&&(Q.x+=i/e),na(Q.x,Q.z+t/e)&&(Q.z+=t/e)}function zl(i=0){if(Le?.close(),_n?.reset(),fi=!1,Object.assign(Q,{x:6.3,z:14.2,yaw:-.23,pitch:.065,zoom:4.7,heading:Math.PI/2+.37,step:0,pace:0}),Q.orbit=0,Xh.reset(),Os(),Xr=!0,i){let[,t,e,n,s]=No[i],r=s==="\u5C4B\u4E0A",o=s==="\u30DB\u30FC\u30E0";Object.assign(Q,{x:t,z:e,yaw:n,heading:Math.PI/2-n,pitch:r?.4:i===5||i===6?-.24:-.07,y:r||o?Bs.floor(t,e,270):0})}}var hi=ip(i=>{i!==null?(zl(i),Wr(0,0,0),Us(!1)):Os(),Hr=0});function Fl(){Os(),hi.open()}function Vr(i){i===-1||i===ll.length?zl(i===-1?10:7):(Os(),_n.reset(),fi=!1,Le.enter(i,Q)),Wr(0,0,0),Xr=!0,Hr=0}function ym(){let i=Le.current?.f.n;if(i===14&&Q.z<-8&&Math.abs(Q.x)<4)return"45F\u3078";if(i===45&&Q.z<-6)return"46F\u3078";if(i===46&&Q.z<-7)return"\u5C4B\u4E0A\u3078"}function vm(){if(!(Bn||hi.active||Le.current?.pod?.visible))if(Le.current){Os();let i=ym();if(i==="45F\u3078"){Le.current.timer=0,Le.current.pod.visible=!0;return}if(i==="46F\u3078"){Vr(52);return}if(i==="\u5C4B\u4E0A\u3078"){Vr(ll.length);return}hi.elevator(ll,Le.current.index,Vr)}else Io(Q)&&Vr(Q.y>218?52:7)}function Mm(){let i=Le.current,t=Zt("#square");t.hidden=!i&&!Io(Q),document.querySelector("main").classList.toggle("indoor",!!i);let e=Ui?"L1\u3000":matchMedia("(pointer:coarse)").matches?"":"F\u3000";if(i){Le.mini(Yt,Q),Zt("#where").textContent=i.f.label+"\u3000"+i.f.name,Zt("#ride").hidden=!0,Zt("#jump").hidden=!1,Zt("#jump").textContent="\u30B8\u30E3\u30F3\u30D7",Zt("#hint").textContent="",t.textContent=e+(ym()||"\u30A8\u30EC\u30D9\u30FC\u30BF\u30FC"),i.pod?.visible&&(t.hidden=!0,Zt("#hint").textContent="TRANSITION POD\u3000\u2191\u300045F");return}t.hidden||(t.textContent=e+(Q.y>218?"46F\u306B\u5165\u308B":"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u30B9\u30AF\u30A8\u30A2\u306B\u5165\u308B"));let{x:n,z:s}=Q;Yt.clearRect(0,0,360,360),Yt.save(),Yt.translate(180,180),Yt.scale(.69,.69),Yt.drawImage(Gr,-2048-n*4,-2048-s*4,4096,4096),Yt.lineWidth=3,Yt.strokeStyle="#ffd198",Yt.beginPath(),Yt.arc(-4*n,-4*s,14,0,Math.PI*2),Yt.stroke(),Yt.strokeStyle="#ffab82",Yt.beginPath(),Yt.arc(-4*n,-4*s,1800,0,Math.PI*2),Yt.stroke(),Yt.restore(),Yt.save(),Yt.translate(180,180),Yt.rotate(bm());let r=Yt.createLinearGradient(0,0,0,-140);r.addColorStop(0,"#ffbf7888"),r.addColorStop(1,"#ffbf7800"),Yt.fillStyle=r,Yt.beginPath(),Yt.moveTo(0,0),Yt.lineTo(-96,-140),Yt.lineTo(96,-140),Yt.fill(),Yt.fillStyle="#ffc28e",Yt.strokeStyle="#211b31",Yt.lineWidth=3,Yt.beginPath();for(let x of[[0,-24],[18,18],[0,12],[-18,18]])Yt.lineTo(...x);Yt.closePath(),Yt.fill(),Yt.stroke(),Yt.restore(),Yt.fillStyle="#fff",Yt.font="bold 25px system-ui",Yt.fillText("N",170,35);let o=Math.hypot(n,s);Zt("#where").textContent=o<24?"\u30B9\u30AF\u30E9\u30F3\u30D6\u30EB\u4EA4\u5DEE\u70B9":"\u4EA4\u5DEE\u70B9\u307E\u3067 "+Math.round(o)+" m";let a=Ui?"\xD7":"Space",c=Ui?"\u25CB":"C",l=window.matchMedia("(pointer:coarse),(max-width:720px)").matches&&!Ui,u=l?"\u30B8\u30E3\u30F3\u30D7":a,h=l?"\u96E2\u3059":c,f=Math.round(Q.y)+" m",d={climb:"\u58C1\u767B\u308A\u3000"+f+"\u3000"+u+" \u3067\u4E0A\u3078",mantle:"\u4E57\u308A\u8D8A\u3048\u4E2D",glide:"\u6ED1\u7A7A\u3000"+f+"\u3000"+(l?"\u5DE6\u53F3\u3067\u65CB\u56DE":h+" \u3067\u9589\u3058\u308B"),air:f+"\u3000"+(l?"\u6ED1\u7A7A\u30DC\u30BF\u30F3":Ui?"\u25B3":a)+" \u3067\u6ED1\u7A7A",walk:Q.y>.1?"\u5C4B\u4E0A\u3000"+f+(Q.brake?"\u3000\u79FB\u52D5\u3092\u4E00\u5EA6\u96E2\u3059":"\u3000\u7E01\u304B\u3089\u30B8\u30E3\u30F3\u30D7"):""};if(Zt("#hint").textContent=o>445?"\u6563\u6B69\u30A8\u30EA\u30A2\u306E\u7AEF\u3067\u3059":d[Q.mode],Io(Q)&&Q.y>218){let x=Q.x-160.1,_=Q.z-128.3,m=.924*x-.383*_,p=.383*x+.924*_;Zt("#hint").textContent=m<-14&&p<-14?"SKY EDGE":m<-14&&p>9?"GEO COMPASS":p<-12&&Math.abs(m)<11?"CLOUD HAMMOCK":"SKY STAGE\u3000\u5C4B\u4E0A 229 m"}_n.hud(Q,Ui),document.querySelector("main").classList.toggle("passenger",_n.riding||_n.waiting),Zt("#jump").hidden=Q.mode==="glide",Zt("#jump").textContent=Q.mode==="air"?"\u6ED1\u7A7A":Q.mode==="climb"?"\u4E0A\u3078":"\u30B8\u30E3\u30F3\u30D7",Zt("#drop").textContent=Q.mode==="glide"?"\u9589\u3058\u308B":"\u96E2\u3059"}function Wr(i,t,e,n=0){let s=Q.mode==="climb",r=Q.mode==="glide",o=Q.mode==="air",a=Math.hypot(t,e,s?n:0)/Math.max(1e-4,i);if(a>.05&&!s&&Q.mode!=="mantle"){let f=Math.atan2(-e,t)-Q.heading;Q.heading+=Math.atan2(Math.sin(f),Math.cos(f))*(1-Math.exp(-18*i))}Q.pace=re.damp(Q.pace,o||r?0:Math.min(a/2.6,1),15,i);let c=ts.value,l=Q.pace;Q.step+=i*(6.8+a*1.48)*l;let u=Q.normal;if(Ie.position.set(Q.x,ui+Q.y-.003+.024*l*Math.abs(Math.sin(Q.step)),Q.z),Ie.rotation.set(Q.bank,Q.heading,r?-.08:o?Math.atan(Q.vy*.04):0,"YZX"),s||Q.mode==="mantle"){let f=Ls(0,1,0),d=f.clone().multiplyScalar(Math.cos(Q.gripAngle)).addScaledVector(Ls(u.z,0,-u.x),Math.sin(Q.gripAngle)),x=new Wn().setFromRotationMatrix(new Bt().makeBasis(d,u,d.clone().cross(u)));if(s){Fh.set(Ie.position,u.clone().negate()),Fh.far=.76;let _=Fh.intersectObjects(xm,!1)[0];Ie.position.addScaledVector(u,.03-(_?.distance??.76))}else x.slerp(Ie.quaternion,re.smoothstep(Q.ledge.t,0,.68));Ie.quaternion.copy(x)}Oh.visible=r;for(let[f,d,x,_]of zh){let m=Q.step+_,p=Math.max(0,Math.sin(m));f.rotation.z=l*(.52*Math.cos(m)+.28*p),d.rotation.z=-.65*l*p,(o||r)&&(f.rotation.z=f.name.startsWith("f")?.68:-.72,d.rotation.z=r?-.18:-.46),x.rotation.z=-f.rotation.z-d.rotation.z}Ll.rotation.y=.14*Math.sin(c*.97)*(1-l),Ll.rotation.z=.055*Math.sin(2*c)+.04*l*Math.cos(Q.step*2),Uh.rotation.x=.25*Math.sin(3*c+Q.step*.5),Nh.rotation.x=.13*Math.sin(c*3)**9,Ie.userData.animate?.(c,l);let h=Le.current?0:_n.riding?Q.y:Bs.floor(Q.x,Q.z,Q.y+.18);Fs.visible=!s&&Q.mode!=="mantle"&&Q.y-h<4,Fs.position.set(Q.x,ui+h+.046,Q.z),Fs.rotation.z=Q.heading,Le.current&&(Ie.position.y-=ui,Fs.position.y-=ui),_m.position.set(Q.x,ui+Q.y,Q.z)}function bm(){let{yaw:i,mode:t}=Q,e=i+Q.orbit;if(t==="climb"){let n=Math.atan2(-Q.normal.x,Q.normal.z);e=n+ia(Math.atan2(Math.sin(e-n),Math.cos(e-n)),-1.28,1.28)}return e}function Gh(){if(!(Q.mode!=="walk"||Bn)){if(_n.riding){Ns=!0;return}fi=!fi,fi&&(Q.portraitAngle=Q.heading+.51)}}function Hh(){if(Le.current){Le.camera($e,Q,fi);return}if(_n.camera($e,$o))return;if(fi&&Q.mode==="walk"){let g=Q.portraitAngle,T=Ie.localToWorld(Ls(.19,.71,0)),b=Ls(Math.cos(g),.145,-Math.sin(g)).normalize(),w=Bs.cast(T.x,T.y-ui,T.z,b.x,b.y,b.z,2.27);$e.position.copy(T).addScaledVector(b,w?Math.max(.24,w.distance-.11):2.16),$e.lookAt(T),$o.position.copy($e.position);return}let{pitch:i,x:t,y:e,z:n,zoom:s,mode:r}=Q,o=bm(),a=Math.sin(o),c=-Math.cos(o),l=r==="climb",u=r==="glide",h=e+(l?.45:u?.72:1.16+Math.min(.24,s*.052)),f=Math.max(0,-.07-i),d=(s+(u?2.7:0))*Math.cos(Math.max(-.07,i)),x=d*Math.tan(Math.max(-.07,i))+(l?.52:u?.94:1.18-(h-e)),_=Ls(-a*d,x,-c*d),m=_.length();_.normalize();let p=Bs.cast(t,h,n,_.x,_.y,_.z,m+.25),v=p?Math.max(.12,p.distance-.27):m;if(e<6)for(let[g,T,b]of sa){let w=(g-t)*_.x+(T-n)*_.z;w>0&&w<v&&Math.hypot(t+w*_.x-g,n+w*_.z-T)<b+.17&&(v=Math.max(.25,w-b-.2))}let y=Math.max(0,2.25-v);$e.position.set(t+_.x*v,ui+Math.max(e+.38,h+_.y*v+y),n+_.z*v),$e.lookAt(t,ui+h-y*.45,n),f>0&&$e.rotateX(f),$o.position.copy($e.position)}function Sm(i,t){if(fi){Q.portraitAngle+=i;return}if(Q.yaw+=i,Q.mode==="climb"){let e=Math.atan2(-Q.normal.x,Q.normal.z);Q.yaw=e+ia(Math.atan2(Math.sin(Q.yaw-e),Math.cos(Q.yaw-e)),-1.28,1.28)}Q.pitch=ia(Q.pitch+t,-.48,1.04)}function Os(){Ns=li=Li=!1,Bl.clear(),jo=ci=null,ta=ea=0,Ol=!1,ti=!0,Zt("#stick i").style.transform="",Zt("#dash").classList.remove("active")}function Us(i){Bn=i,Os(),Zt("#menu").hidden=!Bn,Hr=0,Bn||(Xr=!0)}function Wh(i){Ui=i,Zt("nav").innerHTML=i?"<kbd>L</kbd>\u79FB\u52D5 <kbd>R</kbd>\u8996\u70B9 <kbd>\u25A1</kbd>\u30C0\u30C3\u30B7\u30E5 <kbd>\xD7</kbd>\u8DF3\u3076 <kbd>\u25B3</kbd>\u6ED1\u7A7A <kbd>\u25CB</kbd>\u96E2\u3059 <kbd>Create</kbd>\u79FB\u52D5\u5148":"<kbd>WASD</kbd>\u79FB\u52D5 <kbd>Shift</kbd>\u8D70\u308B <kbd>Space</kbd>\u8DF3\u3076\u30FB\u6ED1\u7A7A <kbd>C</kbd>\u96E2\u3059 <kbd>Esc</kbd>\u4F11\u61A9"}function Tm(i){let t=Array.from(navigator.getGamepads?.()||[]).find(y=>y?.mapping==="standard"),e=y=>{let g=t?.axes[y]||0;return Math.sign(g)*Math.max(0,Math.abs(g)-.17)/.83},n=y=>t?.buttons[y]?.value||0,s=Array.from({length:16},(y,g)=>n(g)>.5),r=e(1)<-.55||e(0)<-.55?-1:e(1)>.55||e(0)>.55?1:0,o=r!==Bh[16]?r:0,a=s.map((y,g)=>y&&!Bh[g]);if(Bh=[...s,r],!kh||document.hidden)return;if(!e(0)&&!e(1)&&!e(2)&&!e(3)&&n(7)<.1&&!s.some(Boolean)&&(ti=!1),!ti&&(e(0)||e(1)||e(2)||e(3)||a.some(Boolean))&&!Ui&&Wh(!0),hi.active){if(!ti){let y=a[12]||a[14]?-1:a[13]||a[15]?1:o;hi.input(a[8]||a[9]?"cancel":a[1]?"back":y||(a[0]?"choose":0))}return}if(!ti&&a[8]){Fl();return}if(!ti&&a[9]){Us(!Bn);return}if(Bn)return;!ti&&a[11]&&Gh(),ti||(li||=Q.mode==="air"?a[3]:a[0],Li||=a[1]);let c=(...y)=>Number(y.some(g=>Bl.has(g))),l=y=>ti?0:e(y),u=ta+c("KeyD","ArrowRight")-c("KeyA","ArrowLeft")+l(0),h=ea+c("KeyW","ArrowUp")-c("KeyS","ArrowDown")-l(1);(u||h||li||Q.mode!=="walk")&&(fi=!1),Sm((c("KeyE")-c("KeyQ")+l(2))*i*2.1,-l(3)*i*1.35);let f=2.8+5.7*(Ol||c("ShiftLeft","ShiftRight")?1:ti?0:Math.max(n(7),n(2),n(10))),{x:d,z:x,y:_}=Q,m=Ns||!ti&&a[4];if(Ns=!1,m&&(Le.current||Io(Q))){vm();return}if(Le.current){if(Le.current.timer>=1.65){Vr(51);return}Le.move(Q,i,u,h,f,li),Ns=li=Li=!1,ts.value+=i,Wr(i,Q.x-d,Q.z-x);return}let p=_n.update(Q,i,m,Li,u,h);if(Ns=!1,p){fi=!1,li=Li=!1,ts.value+=i,Wr(i,_n.dx,_n.dz,0);return}Xh.update(i,u,h,f,li,Li),$d(Q,d,x),_n.separate(Q,d,x),li=Li=!1;let v=Q.mode==="climb"?ia((Q.y-1)*.14,0,1.05):0;Q.orbit=re.damp(Q.orbit,v,5,i),ts.value+=i,Wr(i,Q.x-d,Q.z-x,Q.y-_)}function wm(i){let t=Hr?Math.min(.085,(i-Hr)/1e3):0;Hr=i,Tm(t),(!Bn&&!hi.active||Xr)&&(Hh(),Mm(),Qo.render(Le.current?.room||xn,$e),Xr=!1),requestAnimationFrame(wm)}function nv(){Wh(!1),Zt("#square").onclick=vm,Zt("#portrait")&&(kr("portrait","M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0"),Zt("#portrait").onclick=Gh),kr("home","M3 11L12 3l9 8M5 10v11h5v-7h4v7h5V10"),kr("pause","M8 5v14M16 5v14"),kr("sound","M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"),Zt("#home").onclick=Fl,Zt("#sound").onclick=pm,Zt("#pause").onclick=()=>Us(!0),Zt("#resume").onclick=()=>Us(!1),Zt("#restart").onclick=Fl,Zt("#jump").onpointerdown=()=>{li=!0},Zt("#drop").onpointerdown=()=>{Li=!0},Zt("#dash").onclick=()=>{Zt("#dash").classList.toggle("active",Ol=!Ol)},window.onkeydown=t=>{if(!(t.metaKey||t.ctrlKey||t.altKey)){if(hi.active){let e={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Escape:"back",Enter:"choose",Space:"choose",KeyR:"cancel"}[t.code];e&&(t.preventDefault(),t.repeat||hi.input(e));return}if(t.code==="Escape"&&!t.repeat){Us(!Bn);return}if(!Bn){if(Ui&&Wh(!1),t.code==="KeyV"&&!t.repeat){Gh();return}if(t.code==="KeyF"&&!t.repeat){Ns=!0;return}if(t.code==="Space"){t.preventDefault(),t.repeat||(li=!0);return}if(t.code==="KeyC"){t.repeat||(Li=!0);return}if(t.code==="KeyR"&&!t.repeat){Fl();return}t.code.startsWith("Arrow")&&t.preventDefault(),t.repeat||Bl.add(t.code)}}},window.onkeyup=t=>Bl.delete(t.code),window.onblur=()=>{kh=!1,hi.active&&hi.input("cancel"),Us(!0)},window.onfocus=()=>{kh=!0,Os()},document.onvisibilitychange=()=>{document.hidden&&Us(!0)},Ul.onpointerdown=t=>{!Bn&&t.button===0&&(ci={id:t.pointerId,x:t.clientX,y:t.clientY})},Ul.onwheel=t=>{Bn||(Q.zoom=ia(Q.zoom+t.deltaY*.008,2.2,8))};function i(t){let e=Zt("#stick").getBoundingClientRect(),n=t.clientX-e.x-e.width/2,s=t.clientY-e.y-e.height/2,r=Math.max(30,Math.hypot(n,s));ta=n/r,ea=-s/r,Zt("#stick i").style.transform="translate("+ta*30+"px,"+-ea*30+"px)"}Zt("#stick").onpointerdown=t=>{jo=t.pointerId,i(t)},window.onpointermove=t=>{t.pointerId===jo&&i(t),ci?.id===t.pointerId&&(Sm((t.clientX-ci.x)*.005,(ci.y-t.clientY)*.004),ci.x=t.clientX,ci.y=t.clientY)},window.onpointercancel=window.onpointerup=t=>{ci?.id===t.pointerId&&(ci=null),jo===t.pointerId&&(jo=null,ta=ea=0,Zt("#stick i").style.transform="")},Ul.onpointerleave=t=>{t.pointerType==="mouse"&&(ci=null)},window.onresize=()=>{let t=Math.min(devicePixelRatio,1600/innerWidth,1e3/innerHeight,matchMedia("(pointer:coarse)").matches?1.35:2);Qo.setSize(innerWidth*t,innerHeight*t,!1),$e.aspect=innerWidth/innerHeight,$e.fov=$e.aspect<1?68:61,$e.updateProjectionMatrix(),Xr=!0},window.onresize()}async function iv(){Qo=new Ro({canvas:Ul,antialias:!matchMedia("(pointer:coarse)").matches});let i=[];await fm(ev,t=>{Jd(t),i.push(t)}),Zt("#loading").textContent="\u7DDA\u8DEF\u3068\u5EFA\u7269\u3092\u6E96\u5099\u3057\u3066\u3044\u307E\u3059\u2026",_n=np(xn,i,Gr),Qd(xn,i,ts),Bs=Zp(i,ui),Xh=Kp(Q,Bs,gm,na),Oh=Jp(Ie);for(let[t,e]of[["fl",0],["fr",Math.PI],["hl",Math.PI],["hr",0]])zh.push([...["upper","lower","paw"].map(n=>Ie.getObjectByName(t+"_"+n)),e]);if(Le=tp(Qo,xn,$o,Ie,Fs,ui),nv(),zl(),Wr(0,0,0),!na(Q.x,Q.z))throw Error("spawn obstructed");Zt("#loading").hidden=!0,typeof WALK_TEST<"u"&&(window.probe={tower:Le,changeFloor:Vr,rail:_n,state:Q,clear:na,move:gm,cam:$e,legs:zh,reset:zl,controls:Tm,camera:Hh,wall:Vh,geo:Bs,wings:Oh,dog:Ie,draw:()=>{Hh(),Mm(),Qo.render(Le.current?.room||xn,$e)}}),requestAnimationFrame(wm)}iv().catch(i=>{console.error(i),Zt("#loading").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002WebGL 2 \u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"});})();
