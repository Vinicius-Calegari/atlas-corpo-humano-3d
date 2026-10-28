var rr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$n={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wf=0,ku=1,qf=2;var Lo=1,Xf=2,Ms=3,mn=0,Kt=1,xn=2,di=0,Cr=1,zu=2,Vu=3,Gu=4,Yf=5;var Yi=100,Zf=101,Kf=102,Jf=103,jf=104,$f=200,Qf=201,ep=202,tp=203,ka=204,za=205,np=206,ip=207,rp=208,sp=209,op=210,ap=211,cp=212,lp=213,up=214,Va=0,Ga=1,Wa=2,Rr=3,qa=4,Xa=5,Ya=6,Za=7,Wu=0,hp=1,dp=2,Qn=0,qu=1,Xu=2,Yu=3,Do=4,Zu=5,Ku=6,Ju=7,Tu="attached",fp="detached",ju=300,sr=301,Ur=302,gc=303,_c=304,No=306,Zi=1e3,Dn=1001,us=1002,Ct=1003,yc=1004;var Or=1005;var Rt=1006,Ss=1007;var ei=1008;var vn=1009,$u=1010,Qu=1011,ws=1012,xc=1013,On=1014,ln=1015,fi=1016,vc=1017,bc=1018,Ts=1020,eh=35902,th=35899,nh=1021,ih=1022,un=1023,li=1026,or=1027,Mc=1028,Fo=1029,ar=1030,Sc=1031;var wc=1033,Uo=33776,Oo=33777,Bo=33778,Ho=33779,Tc=35840,Ec=35841,Ac=35842,Cc=35843,Rc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,ko=37490,Nc=37491,Fc=37808,Uc=37809,Oc=37810,Bc=37811,Hc=37812,kc=37813,zc=37814,Vc=37815,Gc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,Zc=37821,Kc=36492,Jc=36494,jc=36495,$c=36283,Qc=36284,zo=36285,el=36286;var Pr=2300,Ir=2301,Ha=2302,Eu=2303,Au=2400,Cu=2401,Ru=2402,pp=2500;var rh=0,Vo=1,Es=2,mp=3200;var tl=0,gp=1,Di="",yt="srgb",Zt="srgb-linear",co="linear",et="srgb";var Er=7680;var Pu=519,_p=512,yp=513,xp=514,nl=515,vp=516,bp=517,il=518,Mp=519,Ka=35044;var sh="300 es",Nn=2e3,hs=2001;function S0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=ds("canvas");return i.style.display="block",i}var nf={},fs=null;function lo(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function wp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=wp(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=wp(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ar(...i){let e=i.join(" ");e in nf||(nf[e]=!0,be(...i))}function Tp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ep={[Va]:Ga,[Wa]:Ya,[qa]:Za,[Rr]:Xa,[Ga]:Va,[Ya]:Wa,[Za]:qa,[Xa]:Rr},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rf=1234567,oo=Math.PI/180,Lr=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function De(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function T0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function E0(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function A0(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function C0(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function P0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function I0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function L0(i,e){return i+Math.random()*(e-i)}function D0(i){return i*(.5-Math.random())}function N0(i){i!==void 0&&(rf=i);let e=rf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(i){return i*oo}function U0(i){return i*Lr}function O0(i){return(i&i-1)===0&&i!==0}function B0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function H0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function k0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*d,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Bn={DEG2RAD:oo,RAD2DEG:Lr,generateUUID:Kn,clamp:De,euclideanModulo:oh,mapLinear:T0,inverseLerp:E0,lerp:ao,damp:A0,pingpong:C0,smoothstep:R0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:N0,degToRad:F0,radToDeg:U0,isPowerOfTwo:O0,ceilPowerOfTwo:B0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:k0,normalize:it,denormalize:Yn},hh=class hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=De(this.x,e.x,t.x),this.y=De(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=De(this.x,e,t),this.y=De(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(De(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;var ye=hh,rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*x;p<0&&(h=-h,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,c=c*m+h*a,l=l*m+f*a,u=u*m+g*a,d=d*m+x*a}else{c=c*m+h*a,l=l*m+f*a,u=u*m+g*a,d=d*m+x*a;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(De(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=De(this.x,e.x,t.x),this.y=De(this.y,e.y,t.y),this.z=De(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=De(this.x,e,t),this.y=De(this.y,e,t),this.z=De(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(De(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;var I=dh,Jl=new I,sf=new rn,fh=class fh{constructor(e,t,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=r[0],p=r[3],m=r[6],v=r[1],S=r[4],_=r[7],M=r[2],w=r[5],E=r[8];return s[0]=o*x+a*v+c*M,s[3]=o*p+a*S+c*w,s[6]=o*m+a*_+c*E,s[1]=l*x+u*v+d*M,s[4]=l*p+u*S+d*w,s[7]=l*m+u*_+d*E,s[2]=h*x+f*v+g*M,s[5]=h*p+f*S+g*w,s[8]=h*m+f*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,g=t*d+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*l-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var Ne=fh,jl=new Ne,of=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let i={enabled:!0,workingColorSpace:Zt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===et&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===et&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ar("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ar("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zt]:{primaries:e,whitePoint:n,transfer:co,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var Be=z0();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yr===void 0&&(Yr=ds("canvas")),Yr.width=e.width,Yr.height=e.height;let r=Yr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Si(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($l(r[o].image)):s.push($l(r[o]))}else s=$l(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var G0=0,Ql=new I,qt=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,r=Dn,s=Rt,o=ei,a=un,c=vn,l=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Kn(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){be(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case us:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case us:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=ju;qt.DEFAULT_ANISOTROPY=1;var ph=class ph{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(f+1)/2,M=(m+1)/2,w=(u+h)/4,E=(d+x)/4,y=(g+p)/4;return S>_&&S>M?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=w/n,s=E/n):_>M?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=w/r,s=y/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=E/s,r=y/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=De(this.x,e.x,t.x),this.y=De(this.y,e.y,t.y),this.z=De(this.z,e.z,t.z),this.w=De(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=De(this.x,e,t),this.y=De(this.y,e,t),this.z=De(this.z,e,t),this.w=De(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ph.prototype.isVector4=!0;var st=ph,ja=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new qt(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mc=class mc{constructor(e,t,n,r,s,o,a,c,l,u,d,h,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,d,h,f,g,x,p)}set(e,t,n,r,s,o,a,c,l,u,d,h,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),s=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,q0)}lookAt(e,t,n){let r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),zi.crossVectors(n,wn),zi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),zi.crossVectors(n,wn)),zi.normalize(),ua.crossVectors(wn,zi),r[0]=zi.x,r[4]=ua.x,r[8]=wn.x,r[1]=zi.y,r[5]=ua.y,r[9]=wn.y,r[2]=zi.z,r[6]=ua.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],S=n[7],_=n[11],M=n[15],w=r[0],E=r[4],y=r[8],A=r[12],C=r[1],R=r[5],P=r[9],D=r[13],B=r[2],N=r[6],G=r[10],q=r[14],j=r[3],Q=r[7],re=r[11],le=r[15];return s[0]=o*w+a*C+c*B+l*j,s[4]=o*E+a*R+c*N+l*Q,s[8]=o*y+a*P+c*G+l*re,s[12]=o*A+a*D+c*q+l*le,s[1]=u*w+d*C+h*B+f*j,s[5]=u*E+d*R+h*N+f*Q,s[9]=u*y+d*P+h*G+f*re,s[13]=u*A+d*D+h*q+f*le,s[2]=g*w+x*C+p*B+m*j,s[6]=g*E+x*R+p*N+m*Q,s[10]=g*y+x*P+p*G+m*re,s[14]=g*A+x*D+p*q+m*le,s[3]=v*w+S*C+_*B+M*j,s[7]=v*E+S*R+_*N+M*Q,s[11]=v*y+S*P+_*G+M*re,s[15]=v*A+S*D+_*q+M*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=c*f-l*h,S=a*f-l*d,_=a*h-c*d,M=o*f-l*u,w=o*h-c*u,E=o*d-a*u;return t*(x*v-p*S+m*_)-n*(g*v-p*M+m*w)+r*(g*S-x*M+m*E)-s*(g*_-x*w+p*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*a-n*o,S=t*c-r*o,_=t*l-s*o,M=n*c-r*a,w=n*l-s*a,E=r*l-s*c,y=u*x-d*g,A=u*p-h*g,C=u*m-f*g,R=d*p-h*x,P=d*m-f*x,D=h*m-f*p,B=v*D-S*P+_*R+M*C-w*A+E*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/B;return e[0]=(a*D-c*P+l*R)*N,e[1]=(r*P-n*D-s*R)*N,e[2]=(x*E-p*w+m*M)*N,e[3]=(h*w-d*E-f*M)*N,e[4]=(c*C-o*D-l*A)*N,e[5]=(t*D-r*C+s*A)*N,e[6]=(p*_-g*E-m*S)*N,e[7]=(u*E-h*_+f*S)*N,e[8]=(o*P-a*C+l*y)*N,e[9]=(n*C-t*P-s*y)*N,e[10]=(g*w-x*_+m*v)*N,e[11]=(d*_-u*w-f*v)*N,e[12]=(a*A-o*R-c*y)*N,e[13]=(t*R-n*A+r*y)*N,e[14]=(x*S-g*M-p*v)*N,e[15]=(u*M-d*S+h*v)*N,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,g=s*d,x=o*u,p=o*d,m=a*d,v=c*l,S=c*u,_=c*d,M=n.x,w=n.y,E=n.z;return r[0]=(1-(x+m))*M,r[1]=(f+_)*M,r[2]=(g-S)*M,r[3]=0,r[4]=(f-_)*w,r[5]=(1-(h+m))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(g+S)*E,r[9]=(p-v)*E,r[10]=(1-(h+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Zr.set(r[0],r[1],r[2]).length(),a=Zr.set(r[4],r[5],r[6]).length(),c=Zr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Wn.copy(this);let l=1/o,u=1/a,d=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,r,s,o,a=Nn,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Nn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===hs)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Nn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Nn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===hs)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mc.prototype.isMatrix4=!0;var Me=mc,Zr=new I,Wn=new Me,W0=new I(0,0,0),q0=new I(1,1,1),zi=new I,ua=new I,wn=new I,cf=new Me,lf=new rn,Ti=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X0=0,uf=new I,Kr=new rn,_i=new Me,ha=new I,js=new I,Y0=new I,Z0=new rn,hf=new I(1,0,0),df=new I(0,1,0),ff=new I(0,0,1),pf={type:"added"},K0={type:"removed"},Jr={type:"childadded",child:null},eu={type:"childremoved",child:null},vt=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ti,n=new rn,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ne}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(df,e)}rotateZ(e){return this.rotateOnAxis(ff,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(df,e)}translateZ(e){return this.translateOnAxis(ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(js,ha,this.up):_i.lookAt(ha,js,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Kr.setFromRotationMatrix(_i),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};vt.DEFAULT_UP=new I(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},da={h:0,s:0,l:0};function tu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Be.workingColorSpace){return this.r=e,this.g=t,this.b=n,Be.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Be.workingColorSpace){if(e=oh(e,1),t=De(t,0,1),n=De(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=tu(o,s,e+1/3),this.g=tu(o,s,e),this.b=tu(o,s,e-1/3)}return Be.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Be.workingToColorSpace(en.copy(this),e),Math.round(De(en.r*255,0,255))*65536+Math.round(De(en.g*255,0,255))*256+Math.round(De(en.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.workingToColorSpace(en.copy(this),t);let n=en.r,r=en.g,s=en.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Be.workingColorSpace){return Be.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=yt){Be.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,r=en.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(da);let n=ao(Vi.h,da.h,t),r=ao(Vi.s,da.s,t),s=ao(Vi.l,da.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ae;Ae.NAMES=Ap;var ho=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new I,yi=new I,nu=new I,xi=new I,jr=new I,$r=new I,mf=new I,iu=new I,ru=new I,su=new I,ou=new st,au=new st,cu=new st,Wt=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qn.subVectors(r,t),yi.subVectors(n,t),nu.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(yi),c=qn.dot(nu),l=yi.dot(yi),u=yi.dot(nu),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ou.setScalar(0),au.setScalar(0),cu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ou,s.x),o.addScaledVector(au,s.y),o.addScaledVector(cu,s.z),o}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),yi.subVectors(e,t),qn.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;jr.subVectors(r,n),$r.subVectors(s,n),iu.subVectors(e,n);let c=jr.dot(iu),l=$r.dot(iu);if(c<=0&&l<=0)return t.copy(n);ru.subVectors(e,r);let u=jr.dot(ru),d=$r.dot(ru);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(jr,o);su.subVectors(e,s);let f=jr.dot(su),g=$r.dot(su);if(g>=0&&f<=g)return t.copy(s);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector($r,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return mf.subVectors(s,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(mf,a);let m=1/(p+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(jr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ze=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(s,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),pa.subVectors(this.max,$s),Qr.subVectors(e.a,$s),es.subVectors(e.b,$s),ts.subVectors(e.c,$s),Gi.subVectors(es,Qr),Wi.subVectors(ts,es),vr.subVectors(Qr,ts);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-vr.z,vr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,vr.z,0,-vr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-vr.y,vr.x,0];return!lu(t,Qr,es,ts,pa)||(t=[1,0,0,0,1,0,0,0,1],!lu(t,Qr,es,ts,pa))?!1:(ma.crossVectors(Gi,Wi),t=[ma.x,ma.y,ma.z],lu(t,Qr,es,ts,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,fa=new ze,Qr=new I,es=new I,ts=new I,Gi=new I,Wi=new I,vr=new I,$s=new I,pa=new I,ma=new I,br=new I;function lu(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){br.fromArray(i,s);let a=r.x*Math.abs(br.x)+r.y*Math.abs(br.y)+r.z*Math.abs(br.z),c=e.dot(br),l=t.dot(br),u=n.dot(br);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Nt=new I,ga=new ye,j0=0,rt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ka,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),r=it(r,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ka&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var fo=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var cn=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$0=new ze,Qs=new I,uu=new I,Ut=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Qs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(uu)),this.expandByPoint(Qs.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q0=0,Ln=new Me,hu=new vt,ns=new I,Tn=new ze,eo=new ze,Gt=new I,Pt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S0(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ne().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(Tn.min,eo.min),Tn.expandByPoint(Gt),Gt.addVectors(Tn.max,eo.max),Tn.expandByPoint(Gt)):(Tn.expandByPoint(eo.min),Tn.expandByPoint(eo.max))}Tn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Gt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Gt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Gt.fromBufferAttribute(a,l),c&&(ns.fromBufferAttribute(e,l),Gt.add(ns)),r=Math.max(r,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<n.count;y++)a[y]=new I,c[y]=new I;let l=new I,u=new I,d=new I,h=new ye,f=new ye,g=new ye,x=new I,p=new I;function m(y,A,C){l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),h.fromBufferAttribute(s,y),f.fromBufferAttribute(s,A),g.fromBufferAttribute(s,C),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[y].add(x),a[A].add(x),a[C].add(x),c[y].add(p),c[A].add(p),c[C].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,A=v.length;y<A;++y){let C=v[y],R=C.start,P=C.count;for(let D=R,B=R+P;D<B;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new I,_=new I,M=new I,w=new I;function E(y){M.fromBufferAttribute(r,y),w.copy(M);let A=a[y];S.copy(A),S.sub(M.multiplyScalar(M.dot(A))).normalize(),_.crossVectors(w,A);let R=_.dot(c[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,R)}for(let y=0,A=v.length;y<A;++y){let C=v[y],R=C.start,P=C.count;for(let D=R,B=R+P;D<B;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new rt(h,u,d)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new I,Ji=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),r=it(r,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},eg=0,gn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Cr,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=za,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){be(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new I,du=new I,_a=new I,qi=new I,fu=new I,ya=new I,pu=new I,Fn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){du.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(du);let s=e.distanceTo(t)*.5,o=-this.direction.dot(_a),a=qi.dot(this.direction),c=-qi.dot(_a),l=qi.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=s*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(du).addScaledVector(_a,h),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,s){fu.subVectors(t,e),ya.subVectors(n,e),pu.crossVectors(fu,ya);let o=this.direction.dot(pu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,e);let c=a*this.direction.dot(ya.crossVectors(qi,ya));if(c<0)return null;let l=a*this.direction.dot(fu.cross(qi));if(l<0||c+l>o)return null;let u=-a*qi.dot(pu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gf=new Me,Mr=new Fn,xa=new Ut,_f=new I,va=new I,ba=new I,Ma=new I,mu=new I,Sa=new I,yf=new I,wa=new I,xt=class extends vt{constructor(e=new Pt,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Sa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(mu.fromBufferAttribute(d,e),o?Sa.addScaledVector(mu,u):Sa.addScaledVector(mu.sub(t),u))}t.add(Sa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),Mr.copy(e.ray).recast(e.near),!(xa.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(xa,_f)===null||Mr.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(gf.copy(s).invert(),Mr.copy(e.ray).applyMatrix4(gf),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,M=S;_<M;_+=3){let w=a.getX(_),E=a.getX(_+1),y=a.getX(_+2);r=Ta(this,m,e,n,l,u,d,w,E,y),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);r=Ta(this,o,e,n,l,u,d,v,S,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,M=S;_<M;_+=3){let w=_,E=_+1,y=_+2;r=Ta(this,m,e,n,l,u,d,w,E,y),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,S=p+1,_=p+2;r=Ta(this,o,e,n,l,u,d,v,S,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function tg(i,e,t,n,r,s,o,a){let c;if(e.side===Kt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===mn,a),c===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wa);return l<t.near||l>t.far?null:{distance:l,point:wa.clone(),object:i}}function Ta(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,va),i.getVertexPosition(c,ba),i.getVertexPosition(l,Ma);let u=tg(i,e,t,n,va,ba,Ma,yf);if(u){let d=new I;Wt.getBarycoord(yf,va,ba,Ma,d),r&&(u.uv=Wt.getInterpolatedAttribute(r,a,c,l,d,new ye)),s&&(u.uv1=Wt.getInterpolatedAttribute(s,a,c,l,d,new ye)),o&&(u.normal=Wt.getInterpolatedAttribute(o,a,c,l,d,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new I,materialIndex:0};Wt.getNormal(va,ba,Ma,h.normal),u.face=h,u.barycoord=d}return u}var to=new st,xf=new st,vf=new st,ng=new st,bf=new Me,Ea=new I,gu=new Ut,Mf=new Me,_u=new Fn,mo=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ze),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ut),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(r),e.ray.intersectsSphere(gu)!==!1&&(Mf.copy(r).invert(),_u.copy(e.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xf.fromBufferAttribute(r.attributes.skinIndex,e),vf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(to.copy(t),t.set(0,0,0,0)):(to.set(...t,1),t.set(0,0,0)),to.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=vf.getComponent(s);if(o!==0){let a=xf.getComponent(s);bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ng.copy(to).applyMatrix4(bf),o)}}return t.isVector4&&(t.w=to.w),t.applyMatrix4(this.bindMatrixInverse)}},_s=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wi=class extends qt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Ct,u=Ct,d,h){super(null,o,a,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new Me,ig=new Me,go=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Me;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ig;Sf.multiplyMatrices(a,t[s]),Sf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wi(t,e,e,un,ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(be("Skeleton: No bone found with UUID:",s),o=new _s),this.bones.push(o),this.boneInverses.push(new Me().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ji=class extends rt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},is=new Me,wf=new Me,Aa=[],Tf=new ze,rg=new Me,no=new xt,io=new Ut,_o=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ze),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),Tf.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ut),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),io.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,is),wf.multiplyMatrices(n,is),no.matrixWorld=wf,no.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let c=Aa[o];c.instanceId=s,c.object=this,t.push(c)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(r*this.count),r,this.count,Mc,ln));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yu=new I,sg=new I,og=new Ne,nn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yu.subVectors(n,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||og.getNormalMatrix(e),r=this.coplanarPoint(yu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Ut,ag=new ye(.5,.5),Ca=new I,Ei=class{constructor(e=new nn,t=new nn,n=new nn,r=new nn,s=new nn,o=new nn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],x=s[9],p=s[10],m=s[11],v=s[12],S=s[13],_=s[14],M=s[15];if(r[0].setComponents(l-o,f-u,m-g,M-v).normalize(),r[1].setComponents(l+o,f+u,m+g,M+v).normalize(),r[2].setComponents(l+a,f+d,m+x,M+S).normalize(),r[3].setComponents(l-a,f-d,m-x,M-S).normalize(),n)r[4].setComponents(c,h,p,_).normalize(),r[5].setComponents(l-c,f-h,m-p,M-_).normalize();else if(r[4].setComponents(l-c,f-h,m-p,M-_).normalize(),t===Nn)r[5].setComponents(l+c,f+h,m+p,M+_).normalize();else if(t===hs)r[5].setComponents(c,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=ag.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ca.x=r.normal.x>0?e.max.x:e.min.x,Ca.y=r.normal.y>0?e.max.y:e.min.y,Ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new Me,Qa=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ef.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ei),n[r].setFromProjectionMatrix(Ef,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ei),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};function xu(i,e){return i-e}function cg(i,e){return i.z-e.z}function lg(i,e){return e.z-i.z}var Iu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},pn=new Me,ug=new Ae(1,1,1),hg=new Ei,dg=new Qa,Ra=new ze,wr=new Ut,ro=new I,Af=new I,fg=new I,vu=new Iu,tn=new xt,Pa=[];function pg(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,i.getComponent(s,o))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Tr(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var yo=class extends xt{constructor(e,t,n=t*2,r){super(new Pt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new wi(t,e,e,un,ln);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new wi(t,e,e,Fo,On);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new wi(t,e,e,un,ln);n.colorSpace=Be.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),d=new rt(u,c,l);t.setAttribute(s,d)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new rt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),s=t.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,pn),this.getBoundingBoxAt(s,Ra).applyMatrix4(pn),e.union(Ra)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ut);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,pn),this.getBoundingSphereAt(s,wr).applyMatrix4(pn),e.union(wr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(xu),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;pn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(ug.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?o.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(xu),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let d=t.getAttribute(u),h=n.getAttribute(u);pg(d,h,c);let f=d.itemSize;for(let g=d.count,x=l;g<x;g++){let p=c+g;for(let m=0;m<f;m++)h.setComponent(p,m,0)}h.needsUpdate=!0,h.addUpdateRange(c*f,l*f)}if(r){let u=a.indexStart,d=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)s.setX(u+h,c+o.getX(h));for(let h=o.count,f=d;h<f;h++)s.setX(u+h,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let r=0,s=n.length;r<s;r++)n[r].active&&n[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=r[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:d,reservedIndexCount:h}=l,f=s.index,g=f.array,x=e-d;for(let p=u;p<u+h;p++)g[p]=g[p]+x;f.array.copyWithin(t,u,u+h),f.addUpdateRange(t,h),f.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:d}=l,h=s.attributes;for(let f in h){let g=h[f],{array:x,itemSize:p}=g;x.copyWithin(e*p,u*p,(u+d)*p),g.addUpdateRange(e*p,d*p),g.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new ze,o=n.index,a=n.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(ro.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Ut;this.getBoundingBoxAt(e,Ra),Ra.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let d=l;o&&(d=o.getX(d)),ro.fromBufferAttribute(a,d),c=Math.max(c,s.center.distanceToSquared(ro))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(xu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Tr(this._multiDrawCounts,r),Tr(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Tr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Tr(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Tr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Pt,this._initializeGeometry(s));let o=this.geometry;s.index&&Tr(s.index.array,o.index.array);for(let a in s.attributes)Tr(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;tn.material=this.material,tn.geometry.index=o.index,tn.geometry.attributes=o.attributes,tn.geometry.boundingBox===null&&(tn.geometry.boundingBox=new ze),tn.geometry.boundingSphere===null&&(tn.geometry.boundingSphere=new Ut);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=r[l];tn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,tn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,tn.geometry.boundingBox),this.getBoundingSphereAt(l,tn.geometry.boundingSphere),tn.raycast(e,Pa);for(let d=0,h=Pa.length;d<h;d++){let f=Pa[d];f.object=this,f.batchId=a,t.push(f)}Pa.length=0}tn.material=null,tn.geometry.index=null,tn.geometry.attributes={},tn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=1;s.wireframe&&(c=2,a=r.attributes.position.count>65535?4:2);let l=this._instanceInfo,u=this._multiDrawStarts,d=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,g=this._indirectTexture,x=g.image.data,p=n.isArrayCamera?dg:hg;f&&(n.isArrayCamera?p.setFromArrayCamera(n):(pn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),p.setFromProjectionMatrix(pn,n.coordinateSystem,n.reversedDepth)));let m=0;if(this.sortObjects){pn.copy(this.matrixWorld).invert(),ro.setFromMatrixPosition(n.matrixWorld).applyMatrix4(pn),Af.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(pn);for(let _=0,M=l.length;_<M;_++)if(l[_].visible&&l[_].active){let w=l[_].geometryIndex;this.getMatrixAt(_,pn),this.getBoundingSphereAt(w,wr).applyMatrix4(pn);let E=!1;if(f&&(E=!p.intersectsSphere(wr)),!E){let y=h[w],A=fg.subVectors(wr.center,ro).dot(Af);vu.push(y.start,y.count,A,_)}}let v=vu.list,S=this.customSort;S===null?v.sort(s.transparent?lg:cg):S.call(this,v,n);for(let _=0,M=v.length;_<M;_++){let w=v[_];u[m]=w.start*a*c,d[m]=w.count*c,x[m]=w.index,m++}vu.reset()}else for(let v=0,S=l.length;v<S;v++)if(l[v].visible&&l[v].active){let _=l[v].geometryIndex,M=!1;if(f&&(this.getMatrixAt(v,pn),this.getBoundingSphereAt(_,wr).applyMatrix4(pn),M=!p.intersectsSphere(wr)),!M){let w=h[_];u[m]=w.start*a*c,d[m]=w.count*c,x[m]=v,m++}}g.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,s,o){this.onBeforeRender(e,null,r,s,o)}},ys=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new I,tc=new I,Cf=new Me,so=new Fn,Ia=new Ut,bu=new I,Rf=new I,ui=class extends vt{constructor(e=new Pt,t=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ec.fromBufferAttribute(t,r-1),tc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new cn(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Ia.radius+=s,e.ray.intersectsSphere(Ia)===!1)return;Cf.copy(r).invert(),so.copy(e.ray).applyMatrix4(Cf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){let m=u.getX(x),v=u.getX(x+1),S=La(this,e,so,c,m,v,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(f),m=La(this,e,so,c,x,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){let m=La(this,e,so,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=La(this,e,so,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function La(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ec.fromBufferAttribute(a,r),tc.fromBufferAttribute(a,s),t.distanceSqToSegment(ec,tc,bu,Rf)>n)return;bu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bu);if(!(l<e.near||l>e.far))return{distance:l,point:Rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pf=new I,If=new I,$i=class extends ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Pf.fromBufferAttribute(t,r),If.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Pf.distanceTo(If);e.setAttribute("lineDistance",new cn(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qi=class extends ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xs=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new Me,Lu=new Fn,Da=new Ut,Na=new I,er=class extends vt{constructor(e=new Pt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Da.radius+=s,e.ray.intersectsSphere(Da)===!1)return;Lf.copy(r).invert(),Lu.copy(e.ray).applyMatrix4(Lf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let p=l.getX(g);Na.fromBufferAttribute(d,p),Df(Na,p,c,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,x=f;g<x;g++)Na.fromBufferAttribute(d,g),Df(Na,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Df(i,e,t,n,r,s,o){let a=Lu.distanceSqToPoint(i);if(a<t){let c=new I;Lu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends qt{constructor(e=[],t=sr,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ai=class extends qt{constructor(e,t,n=On,r,s,o,a=Ct,c=Ct,l,u=li,d=1){if(u!==li&&u!==or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nc=class extends Ai{constructor(e,t=On,n=sr,r,s,o=Ct,a=Ct,c,l=li){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class i extends Pt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new cn(l,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(d,2));function g(x,p,m,v,S,_,M,w,E,y,A){let C=_/E,R=M/y,P=_/2,D=M/2,B=w/2,N=E+1,G=y+1,q=0,j=0,Q=new I;for(let re=0;re<G;re++){let le=re*R-D;for(let me=0;me<N;me++){let Xe=me*C-P;Q[x]=Xe*v,Q[p]=le*S,Q[m]=B,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[p]=0,Q[m]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(me/E),d.push(1-re/y),q+=1}}for(let re=0;re<y;re++)for(let le=0;le<E;le++){let me=h+le+N*re,Xe=h+le+N*(re+1),bt=h+(le+1)+N*(re+1),Ve=h+(le+1)+N*re;c.push(me,Xe,Ve),c.push(Xe,bt,Ve),j+=6}a.addGroup(f,j,A),f+=j,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bo=class i extends Pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*h-o;for(let S=0;S<l;S++){let _=S*d-s;g.push(_,-v,0),x.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let S=v+l*m,_=v+l*(m+1),M=v+1+l*(m+1),w=v+1+l*m;f.push(S,_,w),f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(x,3)),this.setAttribute("uv",new cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Nf(r))r.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Nf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Br(i[t]);for(let r in n)e[r]=n[r]}return e}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Be.workingColorSpace}var Cp={clone:Br,merge:sn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(r.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[n].value=new I().fromArray(r.value);break;case"v4":this.uniforms[n].value=new st().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ic=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rc=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yg(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Ff(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function xg(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var hi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends hi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:s=e,a=2*t-n;break;case Ru:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,c=2*n-t;break;case Ru:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let M=0;M!==a;++M)s[M]=m*o[u+M]+v*o[l+M]+S*o[c+M]+_*o[d+M];return s}},ac=class extends hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},cc=class extends hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends hi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(r-t),x=1-g;for(let p=0;p!==a;++p)s[p]=o[l+p]*x+o[c+p]*g;return s}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[c+g],m=f*h+g*2,v=d[m],S=d[m+1],_=e*h+g*2,M=u[_],w=u[_+1],E=(n-t)/(r-t),y,A,C,R,P;for(let D=0;D<8;D++){y=E*E,A=y*E,C=1-E,R=C*C,P=R*C;let N=P*t+3*R*E*v+3*C*y*M+A*r-n;if(Math.abs(N)<1e-10)break;let G=3*R*(v-t)+6*C*E*(M-v)+3*y*(r-M);if(Math.abs(G)<1e-10)break;E=E-N/G,E=Math.max(0,Math.min(1,E))}s[g]=P*x+3*R*E*S+3*C*y*w+A*p}return s}},yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case Eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ie("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ie("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&w0(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Ie("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ha,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ir;var Ci=class extends yn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Pr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};Mo.prototype.ValueTypeName="color";var Ri=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};Ri.prototype.ValueTypeName="number";var uc=class extends hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)rn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Pi=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends yn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Pr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};tr.prototype.ValueTypeName="vector";var So=class{constructor(e="",t=-1,n=[],r=pp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bg(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(yn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=yg(c);c=Ff(c,1,u),l=Ff(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let d=u[1],h=r[d];h||(r[d]=h=[]),h.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function vg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return Mo;case"quaternion":return Pi;case"bool":case"boolean":return Ci;case"string":return Ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vg(i.type);if(i.times===void 0){let t=[],n=[];xg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Uf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Uf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Uf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rp=new hc,Un=class{constructor(e){this.manager=e!==void 0?e:Rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Un.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Du=class extends Error{constructor(e,t){super(e),this.response=t}},Li=class extends Un{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ci.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:r});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Mi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,p=new ReadableStream({start(m){v();function v(){d.read().then(({done:S,value:_})=>{if(S)m.close();else{x+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,E=u.length;w<E;w++){let y=u[w];y.onProgress&&y.onProgress(M)}m.enqueue(_),v()}},S=>{m.error(S)})}}});return new Response(p)}else throw new Du(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ci.add(`file:${e}`,l);let u=Mi[e];delete Mi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Mi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rs=new WeakMap,dc=class extends Un{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=rs.get(o);d===void 0&&(d=[],rs.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=ds("img");function c(){u(),t&&t(this);let d=rs.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}rs.delete(this),s.manager.itemEnd(e)}function l(d){u(),r&&r(d),ci.remove(`image:${e}`);let h=rs.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}rs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var wo=class extends Un{constructor(e){super(e)}load(e,t,n,r){let s=new qt,o=new dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Nr=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},To=class extends Nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mu=new Me,Of=new I,Bf=new I,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),Mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===hs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ua=new I,Oa=new rn,ai=new I,Ao=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,Oa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Oa,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ua,Oa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Oa,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new I,Hf=new ye,kf=new ye,Ft=class extends Ao{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Hf,kf),t.subVectors(kf,Hf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nu=class extends Eo{constructor(){super(new Ft(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Lr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends Nr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fu=class extends Eo{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends Nr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends Ao{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uu=class extends Eo{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends Nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Su=new WeakMap,Po=class extends Un{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{Su.has(o)===!0?(r&&r(Su.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){ci.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),Su.set(c,l),ci.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ss=-90,os=1,fc=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(ss,os,e,t);r.layers=this.layers,this.add(r);let s=new Ft(ss,os,e,t);s.layers=this.layers,this.add(s);let o=new Ft(ss,os,e,t);o.layers=this.layers,this.add(o);let a=new Ft(ss,os,e,t);a.layers=this.layers,this.add(a);let c=new Ft(ss,os,e,t);c.layers=this.layers,this.add(c);let l=new Ft(ss,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ch="\\[\\]\\.:\\/",Mg=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",Sg="[^"+ch.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",lh),Tg=/(WCOD+)?/.source.replace("WCOD",Sg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Cg=new RegExp("^"+wg+Tg+Eg+Ag+"$"),Rg=["material","materials","bones","map"],Ou=class{constructor(e,t,n){let r=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Ou;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FM=new Float32Array(1);var zf=new Me,Fr=class{constructor(e,t,n=0,r=1/0){this.ray=new Fn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ie("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(e,t=!0,n=[]){return Bu(e,this,n,t),n.sort(Vf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Bu(e[r],this,n,t);return n.sort(Vf),n}};function Vf(i,e){return i.distance-e.distance}function Bu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Bu(s[o],e,t,!0)}}var bs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=De(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(De(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mh=class mh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};mh.prototype.isMatrix2=!0;var Hu=mh;var Gf=new I,Ba=new I,as=new I,cs=new I,wu=new I,Pg=new I,Ig=new I,hn=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Gf.subVectors(e,this.start),Ba.subVectors(this.end,this.start);let n=Ba.dot(Ba);if(n===0)return 0;let s=Ba.dot(Gf)/n;return t&&(s=De(s,0,1)),s}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Pg,n=Ig){let r=10000000000000001e-32,s,o,a=this.start,c=e.start,l=this.end,u=e.end;as.subVectors(l,a),cs.subVectors(u,c),wu.subVectors(a,c);let d=as.dot(as),h=cs.dot(cs),f=cs.dot(wu);if(d<=r&&h<=r)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(d<=r)s=0,o=f/h,o=De(o,0,1);else{let g=as.dot(wu);if(h<=r)o=0,s=De(-g/d,0,1);else{let x=as.dot(cs),p=d*h-x*x;p!==0?s=De((x*f-g*h)/p,0,1):s=0,o=(x*s+f)/h,o<0?(o=0,s=De(-g/d,0,1)):o>1&&(o=1,s=De((x-g)/d,0,1))}}return t.copy(a).addScaledVector(as,s),n.copy(c).addScaledVector(cs,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Io=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){be("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function uh(i,e,t,n){let r=Lg(n);switch(t){case nh:return i*e;case Mc:return i*e/r.components*r.byteLength;case Fo:return i*e/r.components*r.byteLength;case ar:return i*e*2/r.components*r.byteLength;case Sc:return i*e*2/r.components*r.byteLength;case ih:return i*e*3/r.components*r.byteLength;case un:return i*e*4/r.components*r.byteLength;case wc:return i*e*4/r.components*r.byteLength;case Uo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Pc:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case ko:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Jc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $c:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(i){switch(i){case vn:case $u:return{byteLength:1,components:1};case ws:case Qu:case fi:return{byteLength:2,components:1};case vc:case bc:return{byteLength:2,components:4};case On:case xc:case ln:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function $p(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",h_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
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
}`,M_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,E_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,A_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,L_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,D_=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,F_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W_=`#if defined( USE_POINTS_UV )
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
#endif`,q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,j_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,xy=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Jy=`#define LAMBERT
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
}`,jy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$y=`#define MATCAP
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
}`,Qy=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,tx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rx=`#define STANDARD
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
}`,sx=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ox=`#define TOON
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
}`,ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,cx=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,hx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,dx=`uniform float rotation;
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
}`,fx=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Ng,alphahash_pars_fragment:Fg,alphamap_fragment:Ug,alphamap_pars_fragment:Og,alphatest_fragment:Bg,alphatest_pars_fragment:Hg,aomap_fragment:kg,aomap_pars_fragment:zg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Wg,beginnormal_vertex:qg,bsdfs:Xg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:$g,color_fragment:Qg,color_pars_fragment:e_,color_pars_vertex:t_,color_vertex:n_,common:i_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:s_,displacementmap_pars_vertex:o_,displacementmap_vertex:a_,emissivemap_fragment:c_,emissivemap_pars_fragment:l_,colorspace_fragment:u_,colorspace_pars_fragment:h_,envmap_fragment:d_,envmap_common_pars_fragment:f_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:E_,envmap_vertex:g_,fog_vertex:__,fog_pars_vertex:y_,fog_fragment:x_,fog_pars_fragment:v_,gradientmap_pars_fragment:b_,lightmap_pars_fragment:M_,lights_lambert_fragment:S_,lights_lambert_pars_fragment:w_,lights_pars_begin:T_,lights_toon_fragment:A_,lights_toon_pars_fragment:C_,lights_phong_fragment:R_,lights_phong_pars_fragment:P_,lights_physical_fragment:I_,lights_physical_pars_fragment:L_,lights_fragment_begin:D_,lights_fragment_maps:N_,lights_fragment_end:F_,lightprobes_pars_fragment:U_,logdepthbuf_fragment:O_,logdepthbuf_pars_fragment:B_,logdepthbuf_pars_vertex:H_,logdepthbuf_vertex:k_,map_fragment:z_,map_pars_fragment:V_,map_particle_fragment:G_,map_particle_pars_fragment:W_,metalnessmap_fragment:q_,metalnessmap_pars_fragment:X_,morphinstance_vertex:Y_,morphcolor_vertex:Z_,morphnormal_vertex:K_,morphtarget_pars_vertex:J_,morphtarget_vertex:j_,normal_fragment_begin:$_,normal_fragment_maps:Q_,normal_pars_fragment:ey,normal_pars_vertex:ty,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ay,opaque_fragment:cy,packing:ly,premultiplied_alpha_fragment:uy,project_vertex:hy,dithering_fragment:dy,dithering_pars_fragment:fy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:_y,shadowmap_vertex:yy,shadowmask_pars_fragment:xy,skinbase_vertex:vy,skinning_pars_vertex:by,skinning_vertex:My,skinnormal_vertex:Sy,specularmap_fragment:wy,specularmap_pars_fragment:Ty,tonemapping_fragment:Ey,tonemapping_pars_fragment:Ay,transmission_fragment:Cy,transmission_pars_fragment:Ry,uv_pars_fragment:Py,uv_pars_vertex:Iy,uv_vertex:Ly,worldpos_vertex:Dy,background_vert:Ny,background_frag:Fy,backgroundCube_vert:Uy,backgroundCube_frag:Oy,cube_vert:By,cube_frag:Hy,depth_vert:ky,depth_frag:zy,distance_vert:Vy,distance_frag:Gy,equirect_vert:Wy,equirect_frag:qy,linedashed_vert:Xy,linedashed_frag:Yy,meshbasic_vert:Zy,meshbasic_frag:Ky,meshlambert_vert:Jy,meshlambert_frag:jy,meshmatcap_vert:$y,meshmatcap_frag:Qy,meshnormal_vert:ex,meshnormal_frag:tx,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:rx,meshphysical_frag:sx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:cx,points_frag:lx,shadow_vert:ux,shadow_frag:hx,sprite_vert:dx,sprite_frag:fx},he={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},mi={basic:{uniforms:sn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:sn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:sn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:sn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:sn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ae(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:sn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:sn([he.points,he.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:sn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:sn([he.common,he.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:sn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:sn([he.sprite,he.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:sn([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:sn([he.lights,he.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};mi.physical={uniforms:sn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var rl={r:0,b:0,g:0},px=new Me,Qp=new Ne;Qp.set(-1,0,0,0,1,0,0,0,1);function mx(i,e,t,n,r,s){let o=new Ae(0),a=r===!0?0:1,c,l,u=null,d=0,h=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function g(v){let S=!1,_=f(v);_===null?p(o,a):_&&_.isColor&&(p(_,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,S){let _=f(S);_&&(_.isCubeTexture||_.mapping===No)?(l===void 0&&(l=new xt(new vs(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Br(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qp),l.material.toneMapped=Be.getTransfer(_.colorSpace)!==et,(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new xt(new bo(2,2),new An({name:"BackgroundMaterial",uniforms:Br(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Be.getTransfer(_.colorSpace)!==et,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,S){v.getRGB(rl,ah(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,S,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function gx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(R,P,D,B,N){let G=!1,q=d(R,B,D,P);s!==q&&(s=q,l(s.object)),G=f(R,B,D,N),G&&g(R,B,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(R,P,D,B),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,P,D,B){let N=B.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let q=R.isInstancedMesh===!0?R.id:0,j=G[q];j===void 0&&(j={},G[q]=j);let Q=j[D.id];Q===void 0&&(Q={},j[D.id]=Q);let re=Q[N];return re===void 0&&(re=h(c()),Q[N]=re),re}function h(R){let P=[],D=[],B=[];for(let N=0;N<t;N++)P[N]=0,D[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:B,object:R,attributes:{},index:null}}function f(R,P,D,B){let N=s.attributes,G=P.attributes,q=0,j=D.getAttributes();for(let Q in j)if(j[Q].location>=0){let le=N[Q],me=G[Q];if(me===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(me=R.instanceColor)),le===void 0||le.attribute!==me||me&&le.data!==me.data)return!0;q++}return s.attributesNum!==q||s.index!==B}function g(R,P,D,B){let N={},G=P.attributes,q=0,j=D.getAttributes();for(let Q in j)if(j[Q].location>=0){let le=G[Q];le===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(le=R.instanceColor));let me={};me.attribute=le,le&&le.data&&(me.data=le.data),N[Q]=me,q++}s.attributes=N,s.attributesNum=q,s.index=B}function x(){let R=s.newAttributes;for(let P=0,D=R.length;P<D;P++)R[P]=0}function p(R){m(R,0)}function m(R,P){let D=s.newAttributes,B=s.enabledAttributes,N=s.attributeDivisors;D[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),N[R]!==P&&(i.vertexAttribDivisor(R,P),N[R]=P)}function v(){let R=s.newAttributes,P=s.enabledAttributes;for(let D=0,B=P.length;D<B;D++)P[D]!==R[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function S(R,P,D,B,N,G,q){q===!0?i.vertexAttribIPointer(R,P,D,N,G):i.vertexAttribPointer(R,P,D,B,N,G)}function _(R,P,D,B){x();let N=B.attributes,G=D.getAttributes(),q=P.defaultAttributeValues;for(let j in G){let Q=G[j];if(Q.location>=0){let re=N[j];if(re===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(re=R.instanceColor)),re!==void 0){let le=re.normalized,me=re.itemSize,Xe=e.get(re);if(Xe===void 0)continue;let bt=Xe.buffer,Ve=Xe.type,K=Xe.bytesPerElement,ne=Ve===i.INT||Ve===i.UNSIGNED_INT||re.gpuType===xc;if(re.isInterleavedBufferAttribute){let ee=re.data,Le=ee.stride,Fe=re.offset;if(ee.isInstancedInterleavedBuffer){for(let Re=0;Re<Q.locationSize;Re++)m(Q.location+Re,ee.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Re=0;Re<Q.locationSize;Re++)p(Q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Re=0;Re<Q.locationSize;Re++)S(Q.location+Re,me/Q.locationSize,Ve,le,Le*K,(Fe+me/Q.locationSize*Re)*K,ne)}else{if(re.isInstancedBufferAttribute){for(let ee=0;ee<Q.locationSize;ee++)m(Q.location+ee,re.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ee=0;ee<Q.locationSize;ee++)p(Q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let ee=0;ee<Q.locationSize;ee++)S(Q.location+ee,me/Q.locationSize,Ve,le,me*K,me/Q.locationSize*ee*K,ne)}}else if(q!==void 0){let le=q[j];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(Q.location,le);break;case 3:i.vertexAttrib3fv(Q.location,le);break;case 4:i.vertexAttrib4fv(Q.location,le);break;default:i.vertexAttrib1fv(Q.location,le)}}}}v()}function M(){A();for(let R in n){let P=n[R];for(let D in P){let B=P[D];for(let N in B){let G=B[N];for(let q in G)u(G[q].object),delete G[q];delete B[N]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let D in P){let B=P[D];for(let N in B){let G=B[N];for(let q in G)u(G[q].object),delete G[q];delete B[N]}}delete n[R.id]}function E(R){for(let P in n){let D=n[P];for(let B in D){let N=D[B];if(N[R.id]===void 0)continue;let G=N[R.id];for(let q in G)u(G[q].object),delete G[q];delete N[R.id]}}}function y(R){for(let P in n){let D=n[P],B=R.isInstancedMesh===!0?R.id:0,N=D[B];if(N!==void 0){for(let G in N){let q=N[G];for(let j in q)u(q[j].object),delete q[j];delete N[G]}delete D[B],Object.keys(D).length===0&&delete n[P]}}}function A(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function _x(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function yx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==un&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let y=E===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ln&&!y)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(be("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:M,samples:w}}function xx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new nn,a=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{let v=s?0:n,S=v*4,_=m.clippingState||null;c.value=_,_=u(g,h,S,f);for(let M=0;M!==S;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,_=f;S!==x;++S,_+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var cr=4,Pp=[.125,.215,.35,.446,.526,.582],Hr=20,vx=256,Go=new nr,Ip=new Ae,gh=null,_h=0,yh=0,xh=!1,bx=new I,ol=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=bx}=s;gh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,_h,yh),this._renderer.xr.enabled=xh,e.scissorTest=!1,As(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:fi,format:un,colorSpace:Zt,depthBuffer:!1},r=Lp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lp(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Mx(s)),this._blurMaterial=wx(s,e,t),this._ggxMaterial=Sx(s,e,t)}return r}_compileMaterial(e){let t=new xt(new Pt,e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,r,s){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Ip),d.toneMapping=Qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new vs,new jn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(Ip),m=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[S],s.y,s.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[S]));let M=this._cubeSize;As(r,_*M,S>2?M:0,M,M),d.setRenderTarget(r),m&&d.render(x,c),d.render(e,c)}d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===sr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;As(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,f=d*h,{_lodMax:g}=this,x=this._sizeLods[n],p=3*x*(n>g-cr?n-g+cr:0),m=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,As(s,p,m,3*x,2*x),r.setRenderTarget(s),r.render(a,Go),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,As(e,p,m,3*x,2*x),r.setRenderTarget(e),r.render(a,Go)}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ie("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[r];d.material=l;let h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Hr-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Hr;p>Hr&&be(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hr}`);let m=[],v=0;for(let E=0;E<Hr;++E){let y=E/x,A=Math.exp(-y*y/2);m.push(A),E===0?v+=A:E<p&&(v+=2*A)}for(let E=0;E<m.length;E++)m[E]=m[E]/v;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-n;let _=this._sizeLods[r],M=3*_*(r>S-cr?r-S+cr:0),w=4*(this._cubeSize-_);As(t,M,w,3*_,2*_),c.setRenderTarget(t),c.render(d,Go)}};function Mx(i){let e=[],t=[],n=[],r=i,s=i-cr+1+Pp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-cr?c=Pp[o-i+cr-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*f),S=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,y=w>2?0:-1,A=[E,y,0,E+2/3,y,0,E+2/3,y+1,0,E,y,0,E+2/3,y+1,0,E,y+1,0];v.set(A,x*g*w),S.set(h,p*g*w);let C=[w,w,w,w,w,w];_.set(C,m*g*w)}let M=new Pt;M.setAttribute("position",new rt(v,x)),M.setAttribute("uv",new rt(S,p)),M.setAttribute("faceIndex",new rt(_,m)),n.push(new xt(M,null)),r>cr&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Lp(i,e,t){let n=new En(i,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Sx(i,e,t){return new An({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ll(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function wx(i,e,t){let n=new Float32Array(Hr),r=new I(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ll(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Dp(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Np(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}var al=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vs(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:di});s.uniforms.tEquirect.value=t;let o=new xt(r,s),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=Rt),new fc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};function Tx(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===gc||f===_c)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new al(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let f=h.mapping,g=f===gc||f===_c,x=f===sr||f===Ur;if(g||x){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ol(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new ol(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===gc?h.mapping=sr:f===_c&&(h.mapping=Ur),h}function c(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Ex(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ar("WebGLRenderer: "+n+" extension not supported."),r}}}function Ax(i,e,t,n){let r={},s=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let v=f.array;x=f.version;for(let S=0,_=v.length;S<_;S+=3){let M=v[S+0],w=v[S+1],E=v[S+2];h.push(M,w,w,E,E,M)}}else{let v=g.array;x=g.version;for(let S=0,_=v.length/3-1;S<_;S+=3){let M=S+0,w=S+1,E=S+2;h.push(M,w,w,E,E,M)}}let p=new(g.count>=65535?po:fo)(h,1);p.version=x;let m=s.get(d);m&&e.remove(m),s.set(d,p)}function u(d){let h=s.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Cx(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,s,d*o),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,s,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];t.update(x,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Rx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Ie("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Px(i,e,t){let n=new WeakMap,r=new st;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let A=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*M*4*d),E=new uo(w,_,M,d);E.type=ln,E.needsUpdate=!0;let y=S*4;for(let C=0;C<d;C++){let R=p[C],P=m[C],D=v[C],B=_*M*4*C;for(let N=0;N<R.count;N++){let G=N*y;f===!0&&(r.fromBufferAttribute(R,N),w[B+G+0]=r.x,w[B+G+1]=r.y,w[B+G+2]=r.z,w[B+G+3]=0),g===!0&&(r.fromBufferAttribute(P,N),w[B+G+4]=r.x,w[B+G+5]=r.y,w[B+G+6]=r.z,w[B+G+7]=0),x===!0&&(r.fromBufferAttribute(D,N),w[B+G+8]=r.x,w[B+G+9]=r.y,w[B+G+10]=r.z,w[B+G+11]=D.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new ye(_,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Ix(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Lx={[qu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Do]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function Dx(i,e,t,n,r,s){let o=new En(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,depthTexture:r?new Ai(e,t):void 0}),a=new En(e,t,{type:fi,depthBuffer:!1,stencilBuffer:!1}),c=new Pt;c.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new cn([0,2,0,0,2,0],2));let l=new ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new xt(c,l),d=new nr(-1,1,1,-1,0,1),h=null,f=null,g=!1,x,p=null,m=[],v=!1;this.setSize=function(S,_){o.setSize(S,_),a.setSize(S,_);for(let M=0;M<m.length;M++){let w=m[M];w.setSize&&w.setSize(S,_)}},this.setEffects=function(S){m=S,v=m.length>0&&m[0].isRenderPass===!0;let _=o.width,M=o.height;for(let w=0;w<m.length;w++){let E=m[w];E.setSize&&E.setSize(_,M)}},this.begin=function(S,_){if(g||S.toneMapping===Qn&&m.length===0)return!1;if(p=_,_!==null){let M=_.width,w=_.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return v===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(S,_){S.toneMapping=x,g=!0;let M=o,w=a;for(let E=0;E<m.length;E++){let y=m[E];if(y.enabled!==!1&&(y.render(S,w,M,_),y.needsSwap!==!1)){let A=M;M=w,w=A}}if(h!==S.outputColorSpace||f!==S.toneMapping){h=S.outputColorSpace,f=S.toneMapping,l.defines={},Be.getTransfer(h)===et&&(l.defines.SRGB_TRANSFER="");let E=Lx[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(p),S.render(u,d),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),l.dispose()}}var em=new qt,Mh=new Ai(1,1),tm=new uo,nm=new $a,im=new xo,Fp=[],Up=[],Op=new Float32Array(16),Bp=new Float32Array(9),Hp=new Float32Array(4);function Ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Fp[r];if(s===void 0&&(s=new Float32Array(r),Fp[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=Up[e];t===void 0&&(t=new Int32Array(e),Up[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,n))return;Hp.set(n),i.uniformMatrix2fv(this.addr,!1,Hp),kt(t,n)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,n))return;Bp.set(n),i.uniformMatrix3fv(this.addr,!1,Bp),kt(t,n)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ht(t,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),kt(t,n)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=t.isReversedDepthBuffer()?il:nl,s=Mh):s=em,t.setTexture2D(e||s,r)}function Jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||nm,r)}function jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||im,r)}function $x(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||tm,r)}function Qx(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ux;case 35666:return Ox;case 35674:return Bx;case 35675:return Hx;case 35676:return kx;case 5124:case 35670:return zx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Wx;case 5125:return qx;case 36294:return Xx;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return $x}}function ev(i,e){i.uniform1fv(this.addr,e)}function tv(i,e){let t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function nv(i,e){let t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function iv(i,e){let t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function rv(i,e){let t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sv(i,e){let t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ov(i,e){let t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function av(i,e){i.uniform1iv(this.addr,e)}function cv(i,e){i.uniform2iv(this.addr,e)}function lv(i,e){i.uniform3iv(this.addr,e)}function uv(i,e){i.uniform4iv(this.addr,e)}function hv(i,e){i.uniform1uiv(this.addr,e)}function dv(i,e){i.uniform2uiv(this.addr,e)}function fv(i,e){i.uniform3uiv(this.addr,e)}function pv(i,e){i.uniform4uiv(this.addr,e)}function mv(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mh:o=em;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function gv(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||nm,s[o])}function _v(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||im,s[o])}function yv(i,e,t){let n=this.cache,r=e.length,s=ul(t,r);Ht(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||tm,s[o])}function xv(i){switch(i){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return rv;case 35675:return sv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return uv;case 5125:return hv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return yv}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qx(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function kp(i,e){i.seq.push(e),i.map[e.id]=e}function vv(i,e,t){let n=i.name,r=n.length;for(vh.lastIndex=0;;){let s=vh.exec(n),o=vh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){kp(t,l===void 0?new Sh(a,i,e):new wh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Th(a),kp(t,d)),t=d}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);vv(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bv=37297,Mv=0;function Sv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vp=new Ne;function wv(i){Be._getMatrix(Vp,Be.workingColorSpace,i);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(Be.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Sv(i.getShaderSource(e),a)}else return s}function Tv(i,e){let t=wv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Ev={[qu]:"Linear",[Xu]:"Reinhard",[Yu]:"Cineon",[Do]:"ACESFilmic",[Ku]:"AgX",[Ju]:"Neutral",[Zu]:"Custom"};function Av(i,e){let t=Ev[e];return t===void 0?(be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new I;function Cv(){Be.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function Pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qo(i){return i!==""}function Wp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(Lv,Nv)}var Dv=new Map;function Nv(i,e){let t=He[e];if(t===void 0){let n=Dv.get(e);if(n!==void 0)t=He[n],be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Eh(t)}var Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(i){return i.replace(Fv,Uv)}function Uv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ov={[Lo]:"SHADOWMAP_TYPE_PCF",[Ms]:"SHADOWMAP_TYPE_VSM"};function Bv(i){return Ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[sr]:"ENVMAP_TYPE_CUBE",[Ur]:"ENVMAP_TYPE_CUBE",[No]:"ENVMAP_TYPE_CUBE_UV"};function kv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Hv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var zv={[Ur]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function qv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Xv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Bv(t),l=kv(t),u=Vv(t),d=Wv(t),h=qv(t),f=Rv(t),g=Pv(s),x=r.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(p=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?He.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Tv("linearToOutputTexel",t.outputColorSpace),Cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=Eh(o),o=Wp(o,t),o=qp(o,t),a=Eh(a),a=Wp(a,t),a=qp(a,t),o=Xp(o),a=Xp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=v+p+o,_=v+m+a,M=zp(r,r.VERTEX_SHADER,S),w=zp(r,r.FRAGMENT_SHADER,_);r.attachShader(x,M),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(w)||"",N=P.trim(),G=D.trim(),q=B.trim(),j=!0,Q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,M,w);else{let re=Gp(r,M,"vertex"),le=Gp(r,w,"fragment");Ie("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+re+`
`+le)}else N!==""?be("WebGLProgram: Program Info Log:",N):(G===""||q==="")&&(Q=!1);Q&&(R.diagnostics={runnable:j,programLog:N,vertexShader:{log:G,prefix:p},fragmentShader:{log:q,prefix:m}})}r.deleteShader(M),r.deleteShader(w),y=new Cs(r,x),A=Iv(r,x)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(x,bv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Yv=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}};function Zv(i){return i===ar||i===ko||i===zo}function Kv(i,e,t,n,r,s){let o=new ms,a=new Ah,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,A,C,R,P,D){let B=R.fog,N=P.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=e.get(y.envMap||G,q),Q=j&&j.mapping===No?j.image.height:null,re=f[y.type];y.precision!==null&&(h=n.getMaxPrecision(y.precision),h!==y.precision&&be("WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let le=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,me=le!==void 0?le.length:0,Xe=0;N.morphAttributes.position!==void 0&&(Xe=1),N.morphAttributes.normal!==void 0&&(Xe=2),N.morphAttributes.color!==void 0&&(Xe=3);let bt,Ve,K,ne;if(re){let xe=mi[re];bt=xe.vertexShader,Ve=xe.fragmentShader}else{bt=y.vertexShader,Ve=y.fragmentShader;let xe=a.getVertexShaderStage(y),St=a.getFragmentShaderStage(y);a.update(y,xe,St),K=xe.id,ne=St.id}let ee=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,_t=!!y.map,We=!!y.matcap,lt=!!j,je=!!y.aoMap,Ze=!!y.lightMap,Lt=!!y.bumpMap&&y.wireframe===!1,Bt=!!y.normalMap,Vt=!!y.displacementMap,Yt=!!y.emissiveMap,Mt=!!y.metalnessMap,Dt=!!y.roughnessMap,U=y.anisotropy>0,fn=y.clearcoat>0,nt=y.dispersion>0,L=y.iridescence>0,b=y.sheen>0,H=y.transmission>0,V=U&&!!y.anisotropyMap,X=fn&&!!y.clearcoatMap,te=fn&&!!y.clearcoatNormalMap,se=fn&&!!y.clearcoatRoughnessMap,Y=L&&!!y.iridescenceMap,J=L&&!!y.iridescenceThicknessMap,oe=b&&!!y.sheenColorMap,we=b&&!!y.sheenRoughnessMap,ue=!!y.specularMap,ae=!!y.specularColorMap,Ce=!!y.specularIntensityMap,Pe=H&&!!y.transmissionMap,Ue=H&&!!y.thicknessMap,F=!!y.gradientMap,ie=!!y.alphaMap,Z=y.alphaTest>0,ce=!!y.alphaHash,pe=!!y.extensions,$=Qn;y.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&($=i.toneMapping);let Se={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:bt,fragmentShader:Ve,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:_t,matcap:We,envMap:lt,envMapMode:lt&&j.mapping,envMapCubeUVHeight:Q,aoMap:je,lightMap:Ze,bumpMap:Lt,normalMap:Bt,displacementMap:Vt,emissiveMap:Yt,normalMapObjectSpace:Bt&&y.normalMapType===gp,normalMapTangentSpace:Bt&&y.normalMapType===tl,packedNormalMap:Bt&&y.normalMapType===tl&&Zv(y.normalMap.format),metalnessMap:Mt,roughnessMap:Dt,anisotropy:U,anisotropyMap:V,clearcoat:fn,clearcoatMap:X,clearcoatNormalMap:te,clearcoatRoughnessMap:se,dispersion:nt,iridescence:L,iridescenceMap:Y,iridescenceThicknessMap:J,sheen:b,sheenColorMap:oe,sheenRoughnessMap:we,specularMap:ue,specularColorMap:ae,specularIntensityMap:Ce,transmission:H,transmissionMap:Pe,thicknessMap:Ue,gradientMap:F,opaque:y.transparent===!1&&y.blending===Cr&&y.alphaToCoverage===!1,alphaMap:ie,alphaTest:Z,alphaHash:ce,combine:y.combine,mapUv:_t&&g(y.map.channel),aoMapUv:je&&g(y.aoMap.channel),lightMapUv:Ze&&g(y.lightMap.channel),bumpMapUv:Lt&&g(y.bumpMap.channel),normalMapUv:Bt&&g(y.normalMap.channel),displacementMapUv:Vt&&g(y.displacementMap.channel),emissiveMapUv:Yt&&g(y.emissiveMap.channel),metalnessMapUv:Mt&&g(y.metalnessMap.channel),roughnessMapUv:Dt&&g(y.roughnessMap.channel),anisotropyMapUv:V&&g(y.anisotropyMap.channel),clearcoatMapUv:X&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:J&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(y.sheenRoughnessMap.channel),specularMapUv:ue&&g(y.specularMap.channel),specularColorMapUv:ae&&g(y.specularColorMap.channel),specularIntensityMapUv:Ce&&g(y.specularIntensityMap.channel),transmissionMapUv:Pe&&g(y.transmissionMap.channel),thicknessMapUv:Ue&&g(y.thicknessMap.channel),alphaMapUv:ie&&g(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Bt||U),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(_t||ie),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Bt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Xe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:_t&&y.map.isVideoTexture===!0&&Be.getTransfer(y.map.colorSpace)===et,decodeVideoTextureEmissive:Yt&&y.emissiveMap.isVideoTexture===!0&&Be.getTransfer(y.emissiveMap.colorSpace)===et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)A.push(C),A.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(A,y),v(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function m(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function v(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let A=f[y.type],C;if(A){let R=mi[A];C=Cp.clone(R.uniforms)}else C=y.uniforms;return C}function _(y,A){let C=u.get(A);return C!==void 0?++C.usedTimes:(C=new Xv(i,A,y,r),l.push(C),u.set(A,C)),C}function M(y){if(--y.usedTimes===0){let A=l.indexOf(y);l[A]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:S,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:E}}function Jv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,x,p,m){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=m),e++,v}function c(h,f,g,x,p,m){let v=a(h,f,g,x,p,m);g.transmission>0?n.push(v):g.transparent===!0?r.push(v):t.push(v)}function l(h,f,g,x,p,m){let v=a(h,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,f,g){t.length>1&&t.sort(h||jv),n.length>1&&n.sort(f||Zp),r.length>1&&r.sort(f||Zp),g&&(t.reverse(),n.reverse(),r.reverse())}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function $v(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Kp,i.set(n,[o])):r>=s.length?(o=new Kp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function eb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tb=0;function nb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ib(i){let e=new Qv,t=eb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let r=new I,s=new Me,o=new Me;function a(l){let u=0,d=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,S=0,_=0,M=0,w=0,E=0;l.sort(nb);for(let A=0,C=l.length;A<C;A++){let R=l[A],P=R.color,D=R.intensity,B=R.distance,N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ar?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*D,d+=P.g*D,h+=P.b*D;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],D);E++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,j=t.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=G,f++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(P).multiplyScalar(D),G.distance=B,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[x]=G;let q=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,q.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=q.matrix,R.castShadow){let j=t.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=N,_++}x++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(P).multiplyScalar(D),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=G,p++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let q=R.shadow,j=t.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(D),G.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let y=n.hash;(y.directionalLength!==f||y.pointLength!==g||y.spotLength!==x||y.rectAreaLength!==p||y.hemiLength!==m||y.numDirectionalShadows!==v||y.numPointShadows!==S||y.numSpotShadows!==_||y.numSpotMaps!==M||y.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,y.directionalLength=f,y.pointLength=g,y.spotLength=x,y.rectAreaLength=p,y.hemiLength=m,y.numDirectionalShadows=v,y.numPointShadows=S,y.numSpotShadows=_,y.numSpotMaps=M,y.numLightProbes=E,n.version=tb++)}function c(l,u){let d=0,h=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let S=l[m];if(S.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),d++}else if(S.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),f++}else if(S.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(p),h++}else if(S.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Jp(i){let e=new ib(i),t=[],n=[],r=[];function s(h){d.camera=h,t.length=0,n.length=0,r.length=0}function o(h){t.push(h)}function a(h){n.push(h)}function c(h){r.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function rb(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Jp(i),e.set(r,[a])):s>=o.length?(a=new Jp(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ab=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],cb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],jp=new Me,Wo=new I,bh=new I;function lb(i,e,t){let n=new Ei,r=new ye,s=new ye,o=new st,a=new rc,c=new sc,l={},u=t.maxTextureSize,d={[mn]:Kt,[Kt]:mn,[xn]:xn},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:sb,fragmentShader:ob}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let m=this.type;this.render=function(w,E,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Xf&&(be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Lo);let A=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=m!==this.type;D&&E.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(N=>N.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,N=w.length;B<N;B++){let G=w[B],q=G.shadow;if(q===void 0){be("WebGLShadowMap:",G,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let j=q.getFrameExtents();r.multiply(j),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,q.mapSize.y=s.y));let Q=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||D===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ms){if(G.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new En(r.x,r.y,{format:ar,type:fi,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),q.map.texture.name=G.name+".shadowMap",q.map.depthTexture=new Ai(r.x,r.y,ln),q.map.depthTexture.name=G.name+".shadowMapDepth",q.map.depthTexture.format=li,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ct,q.map.depthTexture.magFilter=Ct}else G.isPointLight?(q.map=new al(r.x),q.map.depthTexture=new nc(r.x,On)):(q.map=new En(r.x,r.y),q.map.depthTexture=new Ai(r.x,r.y,On)),q.map.depthTexture.name=G.name+".shadowMap",q.map.depthTexture.format=li,this.type===Lo?(q.map.depthTexture.compareFunction=Q?il:nl,q.map.depthTexture.minFilter=Rt,q.map.depthTexture.magFilter=Rt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ct,q.map.depthTexture.magFilter=Ct);q.camera.updateProjectionMatrix()}let re=q.map.isWebGLCubeRenderTarget?6:1;for(let le=0;le<re;le++){if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,le),i.clear();else{le===0&&(i.setRenderTarget(q.map),i.clear());let me=q.getViewport(le);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),P.viewport(o)}if(G.isPointLight){let me=q.camera,Xe=q.matrix,bt=G.distance||me.far;bt!==me.far&&(me.far=bt,me.updateProjectionMatrix()),Wo.setFromMatrixPosition(G.matrixWorld),me.position.copy(Wo),bh.copy(me.position),bh.add(ab[le]),me.up.copy(cb[le]),me.lookAt(bh),me.updateMatrixWorld(),Xe.makeTranslation(-Wo.x,-Wo.y,-Wo.z),jp.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),q._frustum.setFromProjectionMatrix(jp,me.coordinateSystem,me.reversedDepth)}else q.updateMatrices(G);n=q.getFrustum(),_(E,y,q.camera,G,this.type)}q.isPointLightShadow!==!0&&this.type===Ms&&v(q,y),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,C,R)};function v(w,E){let y=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(r.x,r.y,{format:ar,type:fi})),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,y,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,y,f,x,null)}function S(w,E,y,A){let C=null,R=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)C=R;else if(C=y.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=C.uuid,D=E.uuid,B=l[P];B===void 0&&(B={},l[P]=B);let N=B[D];N===void 0&&(N=C.clone(),B[D]=N,E.addEventListener("dispose",M)),C=N}if(C.visible=E.visible,C.wireframe=E.wireframe,A===Ms?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:d[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=i.properties.get(C);P.light=y}return C}function _(w,E,y,A,C){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ms)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let D=e.update(w),B=w.material;if(Array.isArray(B)){let N=D.groups;for(let G=0,q=N.length;G<q;G++){let j=N[G],Q=B[j.materialIndex];if(Q&&Q.visible){let re=S(w,Q,A,C);w.onBeforeShadow(i,w,E,y,D,re,j),i.renderBufferDirect(y,null,D,re,w,j),w.onAfterShadow(i,w,E,y,D,re,j)}}}else if(B.visible){let N=S(w,B,A,C);w.onBeforeShadow(i,w,E,y,D,N,null),i.renderBufferDirect(y,null,D,N,w,null),w.onAfterShadow(i,w,E,y,D,N,null)}}let P=w.children;for(let D=0,B=P.length;D<B;D++)_(P[D],E,y,A,C)}function M(w){w.target.removeEventListener("dispose",M);for(let y in l){let A=l[y],C=w.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function ub(i,e){function t(){let F=!1,ie=new st,Z=null,ce=new st(0,0,0,0);return{setMask:function(pe){Z!==pe&&!F&&(i.colorMask(pe,pe,pe,pe),Z=pe)},setLocked:function(pe){F=pe},setClear:function(pe,$,Se,xe,St){St===!0&&(pe*=xe,$*=xe,Se*=xe),ie.set(pe,$,Se,xe),ce.equals(ie)===!1&&(i.clearColor(pe,$,Se,xe),ce.copy(ie))},reset:function(){F=!1,Z=null,ce.set(-1,0,0,0)}}}function n(){let F=!1,ie=!1,Z=null,ce=null,pe=null;return{setReversed:function($){if(ie!==$){let Se=e.get("EXT_clip_control");$?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ie=$;let xe=pe;pe=null,this.setClear(xe)}},getReversed:function(){return ie},setTest:function($){$?ee(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function($){Z!==$&&!F&&(i.depthMask($),Z=$)},setFunc:function($){if(ie&&($=Ep[$]),ce!==$){switch($){case Va:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=$}},setLocked:function($){F=$},setClear:function($){pe!==$&&(pe=$,ie&&($=1-$),i.clearDepth($))},reset:function(){F=!1,Z=null,ce=null,pe=null,ie=!1}}}function r(){let F=!1,ie=null,Z=null,ce=null,pe=null,$=null,Se=null,xe=null,St=null;return{setTest:function(mt){F||(mt?ee(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(mt){ie!==mt&&!F&&(i.stencilMask(mt),ie=mt)},setFunc:function(mt,ri,si){(Z!==mt||ce!==ri||pe!==si)&&(i.stencilFunc(mt,ri,si),Z=mt,ce=ri,pe=si)},setOp:function(mt,ri,si){($!==mt||Se!==ri||xe!==si)&&(i.stencilOp(mt,ri,si),$=mt,Se=ri,xe=si)},setLocked:function(mt){F=mt},setClear:function(mt){St!==mt&&(i.clearStencil(mt),St=mt)},reset:function(){F=!1,ie=null,Z=null,ce=null,pe=null,$=null,Se=null,xe=null,St=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,S=null,_=null,M=null,w=null,E=null,y=new Ae(0,0,0),A=0,C=!1,R=null,P=null,D=null,B=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=j>=1):Q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=j>=2);let re=null,le={},me=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),bt=new st().fromArray(me),Ve=new st().fromArray(Xe);function K(F,ie,Z,ce){let pe=new Uint8Array(4),$=i.createTexture();i.bindTexture(F,$),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<Z;Se++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ie+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return $}let ne={};ne[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Rr),Lt(!1),Bt(ku),ee(i.CULL_FACE),je(di);function ee(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Le(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Fe(F,ie){return h[F]!==ie?(i.bindFramebuffer(F,ie),h[F]=ie,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Re(F,ie){let Z=g,ce=!1;if(F){Z=f.get(ie),Z===void 0&&(Z=[],f.set(ie,Z));let pe=F.textures;if(Z.length!==pe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Se=pe.length;$<Se;$++)Z[$]=i.COLOR_ATTACHMENT0+$;Z.length=pe.length,ce=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ce=!0);ce&&i.drawBuffers(Z)}function _t(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let We={[Yi]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};We[Jf]=i.MIN,We[jf]=i.MAX;let lt={[$f]:i.ZERO,[Qf]:i.ONE,[ep]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[np]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function je(F,ie,Z,ce,pe,$,Se,xe,St,mt){if(F===di){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(ee(i.BLEND),p=!0),F!==Yf){if(F!==m||mt!==C){if((v!==Yi||M!==Yi)&&(i.blendEquation(i.FUNC_ADD),v=Yi,M=Yi),mt)switch(F){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zu:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",F);break}else switch(F){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",F);break}S=null,_=null,w=null,E=null,y.set(0,0,0),A=0,m=F,C=mt}return}pe=pe||ie,$=$||Z,Se=Se||ce,(ie!==v||pe!==M)&&(i.blendEquationSeparate(We[ie],We[pe]),v=ie,M=pe),(Z!==S||ce!==_||$!==w||Se!==E)&&(i.blendFuncSeparate(lt[Z],lt[ce],lt[$],lt[Se]),S=Z,_=ce,w=$,E=Se),(xe.equals(y)===!1||St!==A)&&(i.blendColor(xe.r,xe.g,xe.b,St),y.copy(xe),A=St),m=F,C=!1}function Ze(F,ie){F.side===xn?Le(i.CULL_FACE):ee(i.CULL_FACE);let Z=F.side===Kt;ie&&(Z=!Z),Lt(Z),F.blending===Cr&&F.transparent===!1?je(di):je(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let ce=F.stencilWrite;a.setTest(ce),ce&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Bt(F){F!==Wf?(ee(i.CULL_FACE),F!==P&&(F===ku?i.cullFace(i.BACK):F===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),P=F}function Vt(F){F!==D&&(q&&i.lineWidth(F),D=F)}function Yt(F,ie,Z){F?(ee(i.POLYGON_OFFSET_FILL),(B!==ie||N!==Z)&&(B=ie,N=Z,o.getReversed()&&(ie=-ie),i.polygonOffset(ie,Z))):Le(i.POLYGON_OFFSET_FILL)}function Mt(F){F?ee(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Dt(F){F===void 0&&(F=i.TEXTURE0+G-1),re!==F&&(i.activeTexture(F),re=F)}function U(F,ie,Z){Z===void 0&&(re===null?Z=i.TEXTURE0+G-1:Z=re);let ce=le[Z];ce===void 0&&(ce={type:void 0,texture:void 0},le[Z]=ce),(ce.type!==F||ce.texture!==ie)&&(re!==Z&&(i.activeTexture(Z),re=Z),i.bindTexture(F,ie||ne[F]),ce.type=F,ce.texture=ie)}function fn(){let F=le[re];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(F){Ie("WebGLState:",F)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(F){Ie("WebGLState:",F)}}function b(){try{i.texSubImage2D(...arguments)}catch(F){Ie("WebGLState:",F)}}function H(){try{i.texSubImage3D(...arguments)}catch(F){Ie("WebGLState:",F)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ie("WebGLState:",F)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ie("WebGLState:",F)}}function te(){try{i.texStorage2D(...arguments)}catch(F){Ie("WebGLState:",F)}}function se(){try{i.texStorage3D(...arguments)}catch(F){Ie("WebGLState:",F)}}function Y(){try{i.texImage2D(...arguments)}catch(F){Ie("WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){Ie("WebGLState:",F)}}function oe(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function we(F,ie){d[F]!==ie&&(i.pixelStorei(F,ie),d[F]=ie)}function ue(F){bt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),bt.copy(F))}function ae(F){Ve.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ve.copy(F))}function Ce(F,ie){let Z=l.get(ie);Z===void 0&&(Z=new WeakMap,l.set(ie,Z));let ce=Z.get(F);ce===void 0&&(ce=i.getUniformBlockIndex(ie,F.name),Z.set(F,ce))}function Pe(F,ie){let ce=l.get(ie).get(F);c.get(ie)!==ce&&(i.uniformBlockBinding(ie,ce,F.__bindingPointIndex),c.set(ie,ce))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,le={},h={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,S=null,_=null,M=null,w=null,E=null,y=new Ae(0,0,0),A=0,C=!1,R=null,P=null,D=null,B=null,N=null,bt.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:Le,bindFramebuffer:Fe,drawBuffers:Re,useProgram:_t,setBlending:je,setMaterial:Ze,setFlipSided:Lt,setCullFace:Bt,setLineWidth:Vt,setPolygonOffset:Yt,setScissorTest:Mt,activeTexture:Dt,bindTexture:U,unbindTexture:fn,compressedTexImage2D:nt,compressedTexImage3D:L,texImage2D:Y,texImage3D:J,pixelStorei:we,getParameter:oe,updateUBOMapping:Ce,uniformBlockBinding:Pe,texStorage2D:te,texStorage3D:se,texSubImage2D:b,texSubImage3D:H,compressedTexSubImage2D:V,compressedTexSubImage3D:X,scissor:ue,viewport:ae,reset:Ue}}function hb(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,u=new WeakMap,d=new Set,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return g?new OffscreenCanvas(L,b):ds("canvas")}function p(L,b,H){let V=1,X=nt(L);if((X.width>H||X.height>H)&&(V=H/Math.max(X.width,X.height)),V<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let te=Math.floor(V*X.width),se=Math.floor(V*X.height);h===void 0&&(h=x(te,se));let Y=b?x(te,se):h;return Y.width=te,Y.height=se,Y.getContext("2d").drawImage(L,0,0,te,se),be("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+te+"x"+se+")."),Y}else return"data"in L&&be("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),L;return L}function m(L){return L.generateMipmaps}function v(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,b,H,V,X,te=!1){if(L!==null){if(i[L]!==void 0)return i[L];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se;V&&(se=e.get("EXT_texture_norm16"),se||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8),H===i.UNSIGNED_SHORT&&se&&(Y=se.R16_EXT),H===i.SHORT&&se&&(Y=se.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),b===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8),H===i.UNSIGNED_SHORT&&se&&(Y=se.RG16_EXT),H===i.SHORT&&se&&(Y=se.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&se&&(Y=se.RGB16_EXT),H===i.SHORT&&se&&(Y=se.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),b===i.RGBA){let J=te?co:Be.getTransfer(X);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=J===et?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&se&&(Y=se.RGBA16_EXT),H===i.SHORT&&se&&(Y=se.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(L,b){let H;return L?b===null||b===On||b===Ts?H=i.DEPTH24_STENCIL8:b===ln?H=i.DEPTH32F_STENCIL8:b===ws&&(H=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===On||b===Ts?H=i.DEPTH_COMPONENT24:b===ln?H=i.DEPTH_COMPONENT32F:b===ws&&(H=i.DEPTH_COMPONENT16),H}function w(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ct&&L.minFilter!==Rt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function E(L){let b=L.target;b.removeEventListener("dispose",E),A(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function y(L){let b=L.target;b.removeEventListener("dispose",y),R(b)}function A(L){let b=n.get(L);if(b.__webglInit===void 0)return;let H=L.source,V=f.get(H);if(V){let X=V[b.__cacheKey];X.usedTimes--,X.usedTimes===0&&C(L),Object.keys(V).length===0&&f.delete(H)}n.remove(L)}function C(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let H=L.source,V=f.get(H);delete V[b.__cacheKey],o.memory.textures--}function R(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(b.__webglFramebuffer[V]))for(let X=0;X<b.__webglFramebuffer[V].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[V][X]);else i.deleteFramebuffer(b.__webglFramebuffer[V]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[V])}else{if(Array.isArray(b.__webglFramebuffer))for(let V=0;V<b.__webglFramebuffer.length;V++)i.deleteFramebuffer(b.__webglFramebuffer[V]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let V=0;V<b.__webglColorRenderbuffer.length;V++)b.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[V]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=L.textures;for(let V=0,X=H.length;V<X;V++){let te=n.get(H[V]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(H[V])}n.remove(L)}let P=0;function D(){P=0}function B(){return P}function N(L){P=L}function G(){let L=P;return L>=r.maxTextures&&be("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),P+=1,L}function q(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function j(L,b){let H=n.get(L);if(L.isVideoTexture&&U(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let V=L.image;if(V===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(H,L,b);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function Q(L,b){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Le(H,L,b);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function re(L,b){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Le(H,L,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function le(L,b){let H=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){Fe(H,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let me={[Zi]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[us]:i.MIRRORED_REPEAT},Xe={[Ct]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Ss]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},bt={[_p]:i.NEVER,[Mp]:i.ALWAYS,[yp]:i.LESS,[nl]:i.LEQUAL,[xp]:i.EQUAL,[il]:i.GEQUAL,[vp]:i.GREATER,[bp]:i.NOTEQUAL};function Ve(L,b){if(b.type===ln&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Rt||b.magFilter===Ss||b.magFilter===Or||b.magFilter===ei||b.minFilter===Rt||b.minFilter===Ss||b.minFilter===Or||b.minFilter===ei)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,me[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,me[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,me[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Xe[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Xe[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,bt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ct||b.minFilter!==Or&&b.minFilter!==ei||b.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function K(L,b){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",E));let V=b.source,X=f.get(V);X===void 0&&(X={},f.set(V,X));let te=q(b);if(te!==L.__cacheKey){X[te]===void 0&&(X[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),X[te].usedTimes++;let se=X[L.__cacheKey];se!==void 0&&(X[L.__cacheKey].usedTimes--,se.usedTimes===0&&C(b)),L.__cacheKey=te,L.__webglTexture=X[te].texture}return H}function ne(L,b,H){return Math.floor(Math.floor(L/H)/b)}function ee(L,b,H,V){let te=L.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,V,b.data);else{te.sort((we,ue)=>we.start-ue.start);let se=0;for(let we=1;we<te.length;we++){let ue=te[se],ae=te[we],Ce=ue.start+ue.count,Pe=ne(ae.start,b.width,4),Ue=ne(ue.start,b.width,4);ae.start<=Ce+1&&Pe===Ue&&ne(ae.start+ae.count-1,b.width,4)===Pe?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++se,te[se]=ae)}te.length=se+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let we=0,ue=te.length;we<ue;we++){let ae=te[we],Ce=Math.floor(ae.start/4),Pe=Math.ceil(ae.count/4),Ue=Ce%b.width,F=Math.floor(Ce/b.width),ie=Pe,Z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Ue,F,ie,Z,H,V,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Le(L,b,H){let V=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(V=i.TEXTURE_3D);let X=K(L,b),te=b.source;t.bindTexture(V,L.__webglTexture,i.TEXTURE0+H);let se=n.get(te);if(te.version!==se.__version||X===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Z=Be.getPrimaries(Be.workingColorSpace),ce=b.colorSpace===Di?null:Be.getPrimaries(b.colorSpace),pe=b.colorSpace===Di||Z===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=p(b.image,!1,r.maxTextureSize);J=fn(b,J);let oe=s.convert(b.format,b.colorSpace),we=s.convert(b.type),ue=_(b.internalFormat,oe,we,b.normalized,b.colorSpace,b.isVideoTexture);Ve(V,b);let ae,Ce=b.mipmaps,Pe=b.isVideoTexture!==!0,Ue=se.__version===void 0||X===!0,F=te.dataReady,ie=w(b,J);if(b.isDepthTexture)ue=M(b.format===or,b.type),Ue&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,ue,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,ue,J.width,J.height,0,oe,we,null));else if(b.isDataTexture)if(Ce.length>0){Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ie,ue,Ce[0].width,Ce[0].height);for(let Z=0,ce=Ce.length;Z<ce;Z++)ae=Ce[Z],Pe?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ae.width,ae.height,oe,we,ae.data):t.texImage2D(i.TEXTURE_2D,Z,ue,ae.width,ae.height,0,oe,we,ae.data);b.generateMipmaps=!1}else Pe?(Ue&&t.texStorage2D(i.TEXTURE_2D,ie,ue,J.width,J.height),F&&ee(b,J,oe,we)):t.texImage2D(i.TEXTURE_2D,0,ue,J.width,J.height,0,oe,we,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Pe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,ue,Ce[0].width,Ce[0].height,J.depth);for(let Z=0,ce=Ce.length;Z<ce;Z++)if(ae=Ce[Z],b.format!==un)if(oe!==null)if(Pe){if(F)if(b.layerUpdates.size>0){let pe=uh(ae.width,ae.height,b.format,b.type);for(let $ of b.layerUpdates){let Se=ae.data.subarray($*pe/ae.data.BYTES_PER_ELEMENT,($+1)*pe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,$,ae.width,ae.height,1,oe,Se)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,J.depth,oe,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,ue,ae.width,ae.height,J.depth,0,ae.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,J.depth,oe,we,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,ue,ae.width,ae.height,J.depth,0,oe,we,ae.data)}else{Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,ie,ue,Ce[0].width,Ce[0].height);for(let Z=0,ce=Ce.length;Z<ce;Z++)ae=Ce[Z],b.format!==un?oe!==null?Pe?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,ae.width,ae.height,oe,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,ue,ae.width,ae.height,0,ae.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ae.width,ae.height,oe,we,ae.data):t.texImage2D(i.TEXTURE_2D,Z,ue,ae.width,ae.height,0,oe,we,ae.data)}else if(b.isDataArrayTexture)if(Pe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,ue,J.width,J.height,J.depth),F)if(b.layerUpdates.size>0){let Z=uh(J.width,J.height,b.format,b.type);for(let ce of b.layerUpdates){let pe=J.data.subarray(ce*Z/J.data.BYTES_PER_ELEMENT,(ce+1)*Z/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,J.width,J.height,1,oe,we,pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,we,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,J.width,J.height,J.depth,0,oe,we,J.data);else if(b.isData3DTexture)Pe?(Ue&&t.texStorage3D(i.TEXTURE_3D,ie,ue,J.width,J.height,J.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,we,J.data)):t.texImage3D(i.TEXTURE_3D,0,ue,J.width,J.height,J.depth,0,oe,we,J.data);else if(b.isFramebufferTexture){if(Ue)if(Pe)t.texStorage2D(i.TEXTURE_2D,ie,ue,J.width,J.height);else{let Z=J.width,ce=J.height;for(let pe=0;pe<ie;pe++)t.texImage2D(i.TEXTURE_2D,pe,ue,Z,ce,0,oe,we,null),Z>>=1,ce>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Z=i.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),J.parentNode!==Z){Z.appendChild(J),d.add(b),Z.onpaint=ce=>{let pe=ce.changedElements;for(let $ of d)pe.includes($.image)&&($.needsUpdate=!0)},Z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let pe=i.RGBA,$=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,$,Se,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Pe&&Ue){let Z=nt(Ce[0]);t.texStorage2D(i.TEXTURE_2D,ie,ue,Z.width,Z.height)}for(let Z=0,ce=Ce.length;Z<ce;Z++)ae=Ce[Z],Pe?F&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,oe,we,ae):t.texImage2D(i.TEXTURE_2D,Z,ue,oe,we,ae);b.generateMipmaps=!1}else if(Pe){if(Ue){let Z=nt(J);t.texStorage2D(i.TEXTURE_2D,ie,ue,Z.width,Z.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,we,J)}else t.texImage2D(i.TEXTURE_2D,0,ue,oe,we,J);m(b)&&v(V),se.__version=te.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Fe(L,b,H){if(b.image.length!==6)return;let V=K(L,b),X=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let te=n.get(X);if(X.version!==te.__version||V===!0){t.activeTexture(i.TEXTURE0+H);let se=Be.getPrimaries(Be.workingColorSpace),Y=b.colorSpace===Di?null:Be.getPrimaries(b.colorSpace),J=b.colorSpace===Di||se===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let oe=b.isCompressedTexture||b.image[0].isCompressedTexture,we=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!oe&&!we?ue[$]=p(b.image[$],!0,r.maxCubemapSize):ue[$]=we?b.image[$].image:b.image[$],ue[$]=fn(b,ue[$]);let ae=ue[0],Ce=s.convert(b.format,b.colorSpace),Pe=s.convert(b.type),Ue=_(b.internalFormat,Ce,Pe,b.normalized,b.colorSpace),F=b.isVideoTexture!==!0,ie=te.__version===void 0||V===!0,Z=X.dataReady,ce=w(b,ae);Ve(i.TEXTURE_CUBE_MAP,b);let pe;if(oe){F&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ue,ae.width,ae.height);for(let $=0;$<6;$++){pe=ue[$].mipmaps;for(let Se=0;Se<pe.length;Se++){let xe=pe[Se];b.format!==un?Ce!==null?F?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,xe.width,xe.height,Ce,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,Ue,xe.width,xe.height,0,xe.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,xe.width,xe.height,Ce,Pe,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,Ue,xe.width,xe.height,0,Ce,Pe,xe.data)}}}else{if(pe=b.mipmaps,F&&ie){pe.length>0&&ce++;let $=nt(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ue,$.width,$.height)}for(let $=0;$<6;$++)if(we){F?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Ce,Pe,ue[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ue,ue[$].width,ue[$].height,0,Ce,Pe,ue[$].data);for(let Se=0;Se<pe.length;Se++){let St=pe[Se].image[$].image;F?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,St.width,St.height,Ce,Pe,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,Ue,St.width,St.height,0,Ce,Pe,St.data)}}else{F?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,Pe,ue[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ue,Ce,Pe,ue[$]);for(let Se=0;Se<pe.length;Se++){let xe=pe[Se];F?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,Ce,Pe,xe.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,Ue,Ce,Pe,xe.image[$])}}}m(b)&&v(i.TEXTURE_CUBE_MAP),te.__version=X.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Re(L,b,H,V,X,te){let se=s.convert(H.format,H.colorSpace),Y=s.convert(H.type),J=_(H.internalFormat,se,Y,H.normalized,H.colorSpace),oe=n.get(b),we=n.get(H);if(we.__renderTarget=b,!oe.__hasExternalTextures){let ue=Math.max(1,b.width>>te),ae=Math.max(1,b.height>>te);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,te,J,ue,ae,b.depth,0,se,Y,null):t.texImage2D(X,te,J,ue,ae,0,se,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Dt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,X,we.__webglTexture,0,Mt(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,X,we.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(L,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let V=b.depthTexture,X=V&&V.isDepthTexture?V.type:null,te=M(b.stencilBuffer,X),se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Dt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(b),te,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,L)}else{let V=b.textures;for(let X=0;X<V.length;X++){let te=V[X],se=s.convert(te.format,te.colorSpace),Y=s.convert(te.type),J=_(te.internalFormat,se,Y,te.normalized,te.colorSpace);Dt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(b),J,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(L,b,H){let V=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(b.depthTexture);if(X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V){if(X.__webglInit===void 0&&(X.__webglInit=!0,b.depthTexture.addEventListener("dispose",E)),X.__webglTexture===void 0){X.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,b.depthTexture);let oe=s.convert(b.depthTexture.format),we=s.convert(b.depthTexture.type),ue;b.depthTexture.format===li?ue=i.DEPTH_COMPONENT24:b.depthTexture.format===or&&(ue=i.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ue,b.width,b.height,0,oe,we,null)}}else j(b.depthTexture,0);let te=X.__webglTexture,se=Mt(b),Y=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,J=b.depthTexture.format===or?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===li)Dt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Y,te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,J,Y,te,0);else if(b.depthTexture.format===or)Dt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Y,te,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,J,Y,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(L){let b=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let V=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),V){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,V.removeEventListener("dispose",X)};V.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=V}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let V=0;V<6;V++)We(b.__webglFramebuffer[V],L,V);else{let V=L.texture.mipmaps;V&&V.length>0?We(b.__webglFramebuffer[0],L,0):We(b.__webglFramebuffer,L,0)}else if(H){b.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[V]),b.__webglDepthbuffer[V]===void 0)b.__webglDepthbuffer[V]=i.createRenderbuffer(),_t(b.__webglDepthbuffer[V],L,!1);else{let X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,te)}}else{let V=L.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_t(b.__webglDepthbuffer,L,!1);else{let X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(L,b,H){let V=n.get(L);b!==void 0&&Re(V.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&lt(L)}function Ze(L){let b=L.texture,H=n.get(L),V=n.get(b);L.addEventListener("dispose",y);let X=L.textures,te=L.isWebGLCubeRenderTarget===!0,se=X.length>1;if(se||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=b.version,o.memory.textures++),te){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[Y][J]=i.createFramebuffer()}else H.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)H.__webglFramebuffer[Y]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(se)for(let Y=0,J=X.length;Y<J;Y++){let oe=n.get(X[Y]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Dt(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<X.length;Y++){let J=X[Y];H.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let oe=s.convert(J.format,J.colorSpace),we=s.convert(J.type),ue=_(J.internalFormat,oe,we,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),ae=Mt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ue,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps&&b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Re(H.__webglFramebuffer[Y][J],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Re(H.__webglFramebuffer[Y],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(b)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let Y=0,J=X.length;Y<J;Y++){let oe=X[Y],we=n.get(oe),ue=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,we.__webglTexture),Ve(ue,oe),Re(H.__webglFramebuffer,L,oe,i.COLOR_ATTACHMENT0+Y,ue,0),m(oe)&&v(ue)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,V.__webglTexture),Ve(Y,b),b.mipmaps&&b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)Re(H.__webglFramebuffer[J],L,b,i.COLOR_ATTACHMENT0,Y,J);else Re(H.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,Y,0);m(b)&&v(Y),t.unbindTexture()}L.depthBuffer&&lt(L)}function Lt(L){let b=L.textures;for(let H=0,V=b.length;H<V;H++){let X=b[H];if(m(X)){let te=S(L),se=n.get(X).__webglTexture;t.bindTexture(te,se),v(te),t.unbindTexture()}}}let Bt=[],Vt=[];function Yt(L){if(L.samples>0){if(Dt(L)===!1){let b=L.textures,H=L.width,V=L.height,X=i.COLOR_BUFFER_BIT,te=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(L),Y=b.length>1;if(Y)for(let oe=0;oe<b.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer);let J=L.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let oe=0;oe<b.length;oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[oe]);let we=n.get(b[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,H,V,0,0,H,V,X,i.NEAREST),c===!0&&(Bt.length=0,Vt.length=0,Bt.push(i.COLOR_ATTACHMENT0+oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Bt.push(te),Vt.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<b.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,se.__webglColorRenderbuffer[oe]);let we=n.get(b[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Mt(L){return Math.min(r.maxSamples,L.samples)}function Dt(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function U(L){let b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function fn(L,b){let H=L.colorSpace,V=L.format,X=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Zt&&H!==Di&&(Be.getTransfer(H)===et?(V!==un||X!==vn)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",H)),b}function nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=D,this.getTextureUnits=B,this.setTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=Q,this.setTexture3D=re,this.setTextureCube=le,this.rebindTextures=je,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Dt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function db(i,e){function t(n,r=Di){let s,o=Be.getTransfer(r);if(n===vn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===Qu)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===un)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===ar)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Uo||n===Oo||n===Bo||n===Ho)if(o===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ec||n===Ac||n===Cc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===ko||n===Nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Rc||n===Pc)return o===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return s.COMPRESSED_R11_EAC;if(n===Dc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ko)return s.COMPRESSED_RG11_EAC;if(n===Nc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Uc||n===Oc||n===Bc||n===Hc||n===kc||n===zc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Jc||n===jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kc)return o===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Qc||n===zo||n===el)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===$c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:fb,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Rh,m={},v=t.getContextAttributes(),S=null,_=null,M=[],w=[],E=new ye,y=null,A=new Ft;A.viewport=new st;let C=new Ft;C.viewport=new st;let R=[A,C],P=new pc,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=M[K];return ne===void 0&&(ne=new gs,M[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=M[K];return ne===void 0&&(ne=new gs,M[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=M[K];return ne===void 0&&(ne=new gs,M[K]=ne),ne.getHandSpace()};function N(K){let ne=w.indexOf(K.inputSource);if(ne===-1)return;let ee=M[ne];ee!==void 0&&(ee.update(K.inputSource,K.frame,l||o),ee.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",q);for(let K=0;K<M.length;K++){let ne=w[K];ne!==null&&(w[K]=null,M[K].disconnect(ne))}D=null,B=null,p.reset();for(let K in m)delete m[K];e.setRenderTarget(S),f=null,h=null,d=null,r=null,_=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",G),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Le=null,Fe=null;v.depth&&(Fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?or:li,Le=v.stencil?Ts:On);let Re={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Re),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new En(h.textureWidth,h.textureHeight,{format:un,type:vn,depthTexture:new Ai(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new En(f.framebufferWidth,f.framebufferHeight,{format:un,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(K){for(let ne=0;ne<K.removed.length;ne++){let ee=K.removed[ne],Le=w.indexOf(ee);Le>=0&&(w[Le]=null,M[Le].disconnect(ee))}for(let ne=0;ne<K.added.length;ne++){let ee=K.added[ne],Le=w.indexOf(ee);if(Le===-1){for(let Re=0;Re<M.length;Re++)if(Re>=w.length){w.push(ee),Le=Re;break}else if(w[Re]===null){w[Re]=ee,Le=Re;break}if(Le===-1)break}let Fe=M[Le];Fe&&Fe.connect(ee)}}let j=new I,Q=new I;function re(K,ne,ee){j.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(ee.matrixWorld);let Le=j.distanceTo(Q),Fe=ne.projectionMatrix.elements,Re=ee.projectionMatrix.elements,_t=Fe[14]/(Fe[10]-1),We=Fe[14]/(Fe[10]+1),lt=(Fe[9]+1)/Fe[5],je=(Fe[9]-1)/Fe[5],Ze=(Fe[8]-1)/Fe[0],Lt=(Re[8]+1)/Re[0],Bt=_t*Ze,Vt=_t*Lt,Yt=Le/(-Ze+Lt),Mt=Yt*-Ze;if(ne.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Mt),K.translateZ(Yt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Fe[10]===-1)K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Dt=_t+Yt,U=We+Yt,fn=Bt-Mt,nt=Vt+(Le-Mt),L=lt*We/U*Dt,b=je*We/U*Dt;K.projectionMatrix.makePerspective(fn,nt,L,b,Dt,U),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function le(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ne=K.near,ee=K.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(ee=p.depthFar)),P.near=C.near=A.near=ne,P.far=C.far=A.far=ee,(D!==P.near||B!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,B=P.far),P.layers.mask=K.layers.mask|6,A.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Le=K.parent,Fe=P.cameras;le(P,Le);for(let Re=0;Re<Fe.length;Re++)le(Fe[Re],Le);Fe.length===2?re(P,A,C):P.projectionMatrix.copy(A.projectionMatrix),me(K,P,Le)};function me(K,ne,ee){ee===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(K){return m[K]};let Xe=null;function bt(K,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){let ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Le=!1;ee.length!==P.cameras.length&&(P.cameras.length=0,Le=!0);for(let We=0;We<ee.length;We++){let lt=ee[We],je=null;if(f!==null)je=f.getViewport(lt);else{let Lt=d.getViewSubImage(h,lt);je=Lt.viewport,We===0&&(e.setRenderTargetTextures(_,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(_))}let Ze=R[We];Ze===void 0&&(Ze=new Ft,Ze.layers.enable(We),Ze.viewport=new st,R[We]=Ze),Ze.matrix.fromArray(lt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(lt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(je.x,je.y,je.width,je.height),We===0&&(P.matrix.copy(Ze.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Le===!0&&P.cameras.push(Ze)}let Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let We=d.getDepthInformation(ee[0]);We&&We.isValid&&We.texture&&p.init(We,r.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<ee.length;We++){let lt=ee[We].camera;if(lt){let je=m[lt];je||(je=new vo,m[lt]=je);let Ze=d.getCameraImage(lt);je.sourceTexture=Ze}}}}for(let ee=0;ee<M.length;ee++){let Le=w[ee],Fe=M[ee];Le!==null&&Fe!==void 0&&Fe.update(Le,ne,l||o)}Xe&&Xe(K,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ve=new $p;Ve.setAnimationLoop(bt),this.setAnimationLoop=function(K){Xe=K},this.dispose=function(){}}},mb=new Me,rm=new Ne;rm.set(-1,0,0,0,1,0,0,0,1);function gb(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ah(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,_=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _b(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let w=M.program;n.uniformBlockBinding(_,w)}function l(_,M){let w=r[_.id];w===void 0&&(p(_),w=u(_),r[_.id]=w,_.addEventListener("dispose",v));let E=M.program;n.updateUBOMapping(_,E);let y=e.render.frame;s[_.id]!==y&&(h(_),s[_.id]=y)}function u(_){let M=d();_.__bindingPointIndex=M;let w=i.createBuffer(),E=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,w),w}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let M=r[_.id],w=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,A=w.length;y<A;y++){let C=w[y];if(Array.isArray(C))for(let R=0,P=C.length;R<P;R++)f(C[R],y,R,E);else f(C,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,M,w,E){if(x(_,M,w,E)===!0){let y=_.__offset,A=_.value;if(Array.isArray(A)){let C=0;for(let R=0;R<A.length;R++){let P=A[R],D=m(P);g(P,_.__data,C),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(C+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function g(_,M,w){typeof _=="number"||typeof _=="boolean"?M[0]=_:_.isMatrix3?(M[0]=_.elements[0],M[1]=_.elements[1],M[2]=_.elements[2],M[3]=0,M[4]=_.elements[3],M[5]=_.elements[4],M[6]=_.elements[5],M[7]=0,M[8]=_.elements[6],M[9]=_.elements[7],M[10]=_.elements[8],M[11]=0):ArrayBuffer.isView(_)?M.set(new _.constructor(_.buffer,_.byteOffset,M.length)):_.toArray(M,w)}function x(_,M,w,E){let y=_.value,A=M+"_"+w;if(E[A]===void 0)return typeof y=="number"||typeof y=="boolean"?E[A]=y:ArrayBuffer.isView(y)?E[A]=y.slice():E[A]=y.clone(),!0;{let C=E[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return E[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(_){let M=_.uniforms,w=0,E=16;for(let A=0,C=M.length;A<C;A++){let R=Array.isArray(M[A])?M[A]:[M[A]];for(let P=0,D=R.length;P<D;P++){let B=R[P],N=Array.isArray(B.value)?B.value:[B.value];for(let G=0,q=N.length;G<q;G++){let j=N[G],Q=m(j),re=w%E,le=re%Q.boundary,me=re+le;w+=le,me!==0&&E-me<Q.storage&&(w+=E-me),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=Q.storage}}}let y=w%E;return y>0&&(w+=E-y),_.__size=w,_.__cache={},this}function m(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):be("WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){let M=_.target;M.removeEventListener("dispose",v);let w=o.indexOf(M.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function S(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:S}}var yb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function xb(){return pi===null&&(pi=new wi(yb,16,16,ar,fi),pi.name="DFG_LUT",pi.minFilter=Rt,pi.magFilter=Rt,pi.wrapS=Dn,pi.wrapT=Dn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var cl=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,p=new Set([wc,Sc,Fo]),m=new Set([vn,On,ws,Ts,vc,bc]),v=new Uint32Array(4),S=new Int32Array(4),_=new I,M=null,w=null,E=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,P=null,D=null,B=null,N=null;this._outputColorSpace=yt;let G=0,q=0,j=null,Q=-1,re=null,le=new st,me=new st,Xe=null,bt=new Ae(0),Ve=0,K=t.width,ne=t.height,ee=1,Le=null,Fe=null,Re=new st(0,0,K,ne),_t=new st(0,0,K,ne),We=!1,lt=new Ei,je=!1,Ze=!1,Lt=new Me,Bt=new I,Vt=new st,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Dt(){return j===null?ee:1}let U=n;function fn(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",St,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",ri,!1),U===null){let O="webgl2";if(U=fn(O,T),U===null)throw fn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(T){throw Ie("WebGLRenderer: "+T.message),T}let nt,L,b,H,V,X,te,se,Y,J,oe,we,ue,ae,Ce,Pe,Ue,F,ie,Z,ce,pe,$;function Se(){nt=new Ex(U),nt.init(),ce=new db(U,nt),L=new yx(U,nt,e,ce),b=new ub(U,nt),L.reversedDepthBuffer&&h&&b.buffers.depth.setReversed(!0),D=U.createFramebuffer(),B=U.createFramebuffer(),N=U.createFramebuffer(),H=new Rx(U),V=new Jv,X=new hb(U,nt,b,V,L,ce,H),te=new Tx(C),se=new Dg(U),pe=new gx(U,se),Y=new Ax(U,se,H,pe),J=new Ix(U,Y,se,pe,H),F=new Px(U,L,X),Ce=new xx(V),oe=new Kv(C,te,nt,L,pe,Ce),we=new gb(C,V),ue=new $v,ae=new rb(nt),Ue=new mx(C,te,b,J,g,c),Pe=new lb(C,J,L),$=new _b(U,H,L,b),ie=new _x(U,nt,H),Z=new Cx(U,nt,H),H.programs=oe.programs,C.capabilities=L,C.extensions=nt,C.properties=V,C.renderLists=ue,C.shadowMap=Pe,C.state=b,C.info=H}Se(),x!==vn&&(A=new Dx(x,t.width,t.height,a,r,s));let xe=new Ph(C,U);this.xr=xe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(K,ne,!1))},this.getSize=function(T){return T.set(K,ne)},this.setSize=function(T,O,W=!0){if(xe.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}K=T,ne=O,t.width=Math.floor(T*ee),t.height=Math.floor(O*ee),W===!0&&(t.style.width=T+"px",t.style.height=O+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(K*ee,ne*ee).floor()},this.setDrawingBufferSize=function(T,O,W){K=T,ne=O,ee=W,t.width=Math.floor(T*W),t.height=Math.floor(O*W),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===vn){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(le)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,O,W,k){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,W,k),b.viewport(le.copy(Re).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,O,W,k){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,O,W,k),b.scissor(me.copy(_t).multiplyScalar(ee).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(T){b.setScissorTest(We=T)},this.setOpaqueSort=function(T){Le=T},this.setTransparentSort=function(T){Fe=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,W=!0){let k=0;if(T){let z=!1;if(j!==null){let fe=j.texture.format;z=p.has(fe)}if(z){let fe=j.texture.type,_e=m.has(fe),de=Ue.getClearColor(),ve=Ue.getClearAlpha(),Te=de.r,Oe=de.g,ke=de.b;_e?(v[0]=Te,v[1]=Oe,v[2]=ke,v[3]=ve,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=Te,S[1]=Oe,S[2]=ke,S[3]=ve,U.clearBufferiv(U.COLOR,0,S))}else k|=U.COLOR_BUFFER_BIT}O&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",St,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",ri,!1),Ue.dispose(),ue.dispose(),ae.dispose(),V.dispose(),te.dispose(),J.dispose(),pe.dispose(),$.dispose(),oe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Zd),xe.removeEventListener("sessionend",Kd),xr.stop()};function St(T){T.preventDefault(),lo("WebGLRenderer: Context Lost."),R=!0}function mt(){lo("WebGLRenderer: Context Restored."),R=!1;let T=H.autoReset,O=Pe.enabled,W=Pe.autoUpdate,k=Pe.needsUpdate,z=Pe.type;Se(),H.autoReset=T,Pe.enabled=O,Pe.autoUpdate=W,Pe.needsUpdate=k,Pe.type=z}function ri(T){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function si(T){let O=T.target;O.removeEventListener("dispose",si),g0(O)}function g0(T){_0(T),V.remove(T)}function _0(T){let O=V.get(T).programs;O!==void 0&&(O.forEach(function(W){oe.releaseProgram(W)}),T.isShaderMaterial&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,W,k,z,fe){O===null&&(O=Yt);let _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=v0(T,O,W,k,z);b.setMaterial(k,_e);let ve=W.index,Te=1;if(k.wireframe===!0){if(ve=Y.getWireframeAttribute(W),ve===void 0)return;Te=2}let Oe=W.drawRange,ke=W.attributes.position,Ee=Oe.start*Te,ot=(Oe.start+Oe.count)*Te;fe!==null&&(Ee=Math.max(Ee,fe.start*Te),ot=Math.min(ot,(fe.start+fe.count)*Te)),ve!==null?(Ee=Math.max(Ee,0),ot=Math.min(ot,ve.count)):ke!=null&&(Ee=Math.max(Ee,0),ot=Math.min(ot,ke.count));let Et=ot-Ee;if(Et<0||Et===1/0)return;pe.setup(z,k,de,W,ve);let wt,ut=ie;if(ve!==null&&(wt=se.get(ve),ut=Z,ut.setIndex(wt)),z.isMesh)k.wireframe===!0?(b.setLineWidth(k.wireframeLinewidth*Dt()),ut.setMode(U.LINES)):ut.setMode(U.TRIANGLES);else if(z.isLine){let $t=k.linewidth;$t===void 0&&($t=1),b.setLineWidth($t*Dt()),z.isLineSegments?ut.setMode(U.LINES):z.isLineLoop?ut.setMode(U.LINE_LOOP):ut.setMode(U.LINE_STRIP)}else z.isPoints?ut.setMode(U.POINTS):z.isSprite&&ut.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))ut.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let $t=z._multiDrawStarts,ge=z._multiDrawCounts,Sn=z._multiDrawCount,Ke=ve?se.get(ve).bytesPerElement:1,In=V.get(k).currentProgram.getUniforms();for(let oi=0;oi<Sn;oi++)In.setValue(U,"_gl_DrawID",oi),ut.render($t[oi]/Ke,ge[oi])}else if(z.isInstancedMesh)ut.renderInstances(Ee,Et,z.count);else if(W.isInstancedBufferGeometry){let $t=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ge=Math.min(W.instanceCount,$t);ut.renderInstances(Ee,Et,ge)}else ut.render(Ee,Et)};function Yd(T,O,W){T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,la(T,O,W),T.side=mn,T.needsUpdate=!0,la(T,O,W),T.side=xn):la(T,O,W)}this.compile=function(T,O,W=null){W===null&&(W=T),w=ae.get(W),w.init(O),y.push(w),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),T!==W&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights();let k=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let fe=z.material;if(fe)if(Array.isArray(fe))for(let _e=0;_e<fe.length;_e++){let de=fe[_e];Yd(de,W,z),k.add(de)}else Yd(fe,W,z),k.add(fe)}),w=y.pop(),k},this.compileAsync=function(T,O,W=null){let k=this.compile(T,O,W);return new Promise(z=>{function fe(){if(k.forEach(function(_e){V.get(_e).currentProgram.isReady()&&k.delete(_e)}),k.size===0){z(T);return}setTimeout(fe,10)}nt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Zl=null;function y0(T){Zl&&Zl(T)}function Zd(){xr.stop()}function Kd(){xr.start()}let xr=new $p;xr.setAnimationLoop(y0),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(T){Zl=T,xe.setAnimationLoop(T),T===null?xr.stop():xr.start()},xe.addEventListener("sessionstart",Zd),xe.addEventListener("sessionend",Kd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(T,O);let W=xe.enabled===!0&&xe.isPresenting===!0,k=A!==null&&(j===null||W)&&A.begin(C,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(O),O=xe.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,j),w=ae.get(T,y.length),w.init(O),w.state.textureUnits=X.getTextureUnits(),y.push(w),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),lt.setFromProjectionMatrix(Lt,Nn,O.reversedDepth),Ze=this.localClippingEnabled,je=Ce.init(this.clippingPlanes,Ze),M=ue.get(T,E.length),M.init(),E.push(M),xe.enabled===!0&&xe.isPresenting===!0){let _e=C.xr.getDepthSensingMesh();_e!==null&&Kl(_e,O,-1/0,C.sortObjects)}Kl(T,O,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(Le,Fe,O.reversedDepth),Mt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Mt&&Ue.addToRenderList(M,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),je===!0&&Ce.beginShadows();let z=w.state.shadowsArray;if(Pe.render(z,T,O),je===!0&&Ce.endShadows(),(k&&A.hasRenderPass())===!1){let _e=M.opaque,de=M.transmissive;if(w.setupLights(),O.isArrayCamera){let ve=O.cameras;if(de.length>0)for(let Te=0,Oe=ve.length;Te<Oe;Te++){let ke=ve[Te];jd(_e,de,T,ke)}Mt&&Ue.render(T);for(let Te=0,Oe=ve.length;Te<Oe;Te++){let ke=ve[Te];Jd(M,T,ke,ke.viewport)}}else de.length>0&&jd(_e,de,T,O),Mt&&Ue.render(T),Jd(M,T,O)}j!==null&&q===0&&(X.updateMultisampleRenderTarget(j),X.updateRenderTargetMipmap(j)),k&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),pe.resetDefaultState(),Q=-1,re=null,y.pop(),y.length>0?(w=y[y.length-1],X.setTextureUnits(w.state.textureUnits),je===!0&&Ce.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?M=E[E.length-1]:M=null,P!==null&&P.renderEnd()};function Kl(T,O,W,k){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)w.pushLightProbeGrid(T);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||lt.intersectsSprite(T)){k&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);let _e=J.update(T),de=T.material;de.visible&&M.push(T,_e,de,W,Vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||lt.intersectsObject(T))){let _e=J.update(T),de=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Vt.copy(_e.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(de)){let ve=_e.groups;for(let Te=0,Oe=ve.length;Te<Oe;Te++){let ke=ve[Te],Ee=de[ke.materialIndex];Ee&&Ee.visible&&M.push(T,_e,Ee,W,Vt.z,ke)}}else de.visible&&M.push(T,_e,de,W,Vt.z,null)}}let fe=T.children;for(let _e=0,de=fe.length;_e<de;_e++)Kl(fe[_e],O,W,k)}function Jd(T,O,W,k){let{opaque:z,transmissive:fe,transparent:_e}=T;w.setupLightsView(W),je===!0&&Ce.setGlobalState(C.clippingPlanes,W),k&&b.viewport(le.copy(k)),z.length>0&&ca(z,O,W),fe.length>0&&ca(fe,O,W),_e.length>0&&ca(_e,O,W),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function jd(T,O,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Ee=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new En(1,1,{generateMipmaps:!0,type:Ee?fi:vn,minFilter:ei,samples:Math.max(4,L.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let fe=w.state.transmissionRenderTarget[k.id],_e=k.viewport||le;fe.setSize(_e.z*C.transmissionResolutionScale,_e.w*C.transmissionResolutionScale);let de=C.getRenderTarget(),ve=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor(bt),Ve=C.getClearAlpha(),Ve<1&&C.setClearColor(16777215,.5),C.clear(),Mt&&Ue.render(W);let Oe=C.toneMapping;C.toneMapping=Qn;let ke=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),je===!0&&Ce.setGlobalState(C.clippingPlanes,k),ca(T,W,k),X.updateMultisampleRenderTarget(fe),X.updateRenderTargetMipmap(fe),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let ot=0,Et=O.length;ot<Et;ot++){let wt=O[ot],{object:ut,geometry:$t,material:ge,group:Sn}=wt;if(ge.side===xn&&ut.layers.test(k.layers)){let Ke=ge.side;ge.side=Kt,ge.needsUpdate=!0,$d(ut,W,k,$t,ge,Sn),ge.side=Ke,ge.needsUpdate=!0,Ee=!0}}Ee===!0&&(X.updateMultisampleRenderTarget(fe),X.updateRenderTargetMipmap(fe))}C.setRenderTarget(de,ve,Te),C.setClearColor(bt,Ve),ke!==void 0&&(k.viewport=ke),C.toneMapping=Oe}function ca(T,O,W){let k=O.isScene===!0?O.overrideMaterial:null;for(let z=0,fe=T.length;z<fe;z++){let _e=T[z],{object:de,geometry:ve,group:Te}=_e,Oe=_e.material;Oe.allowOverride===!0&&k!==null&&(Oe=k),de.layers.test(W.layers)&&$d(de,O,W,ve,Oe,Te)}}function $d(T,O,W,k,z,fe){T.onBeforeRender(C,O,W,k,z,fe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(C,O,W,k,T,fe),z.transparent===!0&&z.side===xn&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,C.renderBufferDirect(W,O,k,z,T,fe),z.side=mn,z.needsUpdate=!0,C.renderBufferDirect(W,O,k,z,T,fe),z.side=xn):C.renderBufferDirect(W,O,k,z,T,fe),T.onAfterRender(C,O,W,k,z,fe)}function la(T,O,W){O.isScene!==!0&&(O=Yt);let k=V.get(T),z=w.state.lights,fe=w.state.shadowsArray,_e=z.state.version,de=oe.getParameters(T,z.state,fe,O,W,w.state.lightProbeGridArray),ve=oe.getProgramCacheKey(de),Te=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,k.fog=O.fog;let Oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=te.get(T.envMap||k.environment,Oe),k.envMapRotation=k.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Te===void 0&&(T.addEventListener("dispose",si),Te=new Map,k.programs=Te);let ke=Te.get(ve);if(ke!==void 0){if(k.currentProgram===ke&&k.lightsStateVersion===_e)return ef(T,de),ke}else de.uniforms=oe.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,W,de),T.onBeforeCompile(de,C),ke=oe.acquireProgram(de,ve),Te.set(ve,ke),k.uniforms=de.uniforms;let Ee=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=Ce.uniform),ef(T,de),k.needsLights=M0(T),k.lightsStateVersion=_e,k.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),k.lightProbeGrid=w.state.lightProbeGridArray.length>0,k.currentProgram=ke,k.uniformsList=null,ke}function Qd(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Cs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ef(T,O){let W=V.get(T);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function x0(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;_.setFromMatrixPosition(O.matrixWorld);for(let W=0,k=T.length;W<k;W++){let z=T[W];if(z.texture!==null&&z.boundingBox.containsPoint(_))return z}return null}function v0(T,O,W,k,z){O.isScene!==!0&&(O=Yt),X.resetTextureUnits();let fe=O.fog,_e=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?O.environment:null,de=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Be.workingColorSpace,ve=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Te=te.get(k.envMap||_e,ve),Oe=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!W.morphAttributes.position,ot=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color,wt=Qn;k.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(wt=C.toneMapping);let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$t=ut!==void 0?ut.length:0,ge=V.get(k),Sn=w.state.lights;if(je===!0&&(Ze===!0||T!==re)){let gt=T===re&&k.id===Q;Ce.setState(k,T,gt)}let Ke=!1;k.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Sn.state.version||ge.outputColorSpace!==de||z.isBatchedMesh&&ge.batching===!1||!z.isBatchedMesh&&ge.batching===!0||z.isBatchedMesh&&ge.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ge.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ge.instancing===!1||!z.isInstancedMesh&&ge.instancing===!0||z.isSkinnedMesh&&ge.skinning===!1||!z.isSkinnedMesh&&ge.skinning===!0||z.isInstancedMesh&&ge.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ge.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ge.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ge.instancingMorph===!1&&z.morphTexture!==null||ge.envMap!==Te||k.fog===!0&&ge.fog!==fe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==Ce.numPlanes||ge.numIntersection!==Ce.numIntersection)||ge.vertexAlphas!==Oe||ge.vertexTangents!==ke||ge.morphTargets!==Ee||ge.morphNormals!==ot||ge.morphColors!==Et||ge.toneMapping!==wt||ge.morphTargetsCount!==$t||!!ge.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Ke=!0):(Ke=!0,ge.__version=k.version);let In=ge.currentProgram;Ke===!0&&(In=la(k,O,z),P&&k.isNodeMaterial&&P.onUpdateProgram(k,In,ge));let oi=!1,Bi=!1,qr=!1,ht=In.getUniforms(),At=ge.uniforms;if(b.useProgram(In.program)&&(oi=!0,Bi=!0,qr=!0),k.id!==Q&&(Q=k.id,Bi=!0),ge.needsLights){let gt=x0(w.state.lightProbeGridArray,z);ge.lightProbeGrid!==gt&&(ge.lightProbeGrid=gt,Bi=!0)}if(oi||re!==T){b.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ht.setValue(U,"projectionMatrix",T.projectionMatrix),ht.setValue(U,"viewMatrix",T.matrixWorldInverse);let ki=ht.map.cameraPosition;ki!==void 0&&ki.setValue(U,Bt.setFromMatrixPosition(T.matrixWorld)),L.logarithmicDepthBuffer&&ht.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ht.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),re!==T&&(re=T,Bi=!0,qr=!0)}if(ge.needsLights&&(Sn.state.directionalShadowMap.length>0&&ht.setValue(U,"directionalShadowMap",Sn.state.directionalShadowMap,X),Sn.state.spotShadowMap.length>0&&ht.setValue(U,"spotShadowMap",Sn.state.spotShadowMap,X),Sn.state.pointShadowMap.length>0&&ht.setValue(U,"pointShadowMap",Sn.state.pointShadowMap,X)),z.isSkinnedMesh){ht.setOptional(U,z,"bindMatrix"),ht.setOptional(U,z,"bindMatrixInverse");let gt=z.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),ht.setValue(U,"boneTexture",gt.boneTexture,X))}z.isBatchedMesh&&(ht.setOptional(U,z,"batchingTexture"),ht.setValue(U,"batchingTexture",z._matricesTexture,X),ht.setOptional(U,z,"batchingIdTexture"),ht.setValue(U,"batchingIdTexture",z._indirectTexture,X),ht.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&ht.setValue(U,"batchingColorTexture",z._colorsTexture,X));let Hi=W.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&F.update(z,W,In),(Bi||ge.receiveShadow!==z.receiveShadow)&&(ge.receiveShadow=z.receiveShadow,ht.setValue(U,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&O.environment!==null&&(At.envMapIntensity.value=O.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=xb()),Bi){if(ht.setValue(U,"toneMappingExposure",C.toneMappingExposure),ge.needsLights&&b0(At,qr),fe&&k.fog===!0&&we.refreshFogUniforms(At,fe),we.refreshMaterialUniforms(At,k,ee,ne,w.state.transmissionRenderTarget[T.id]),ge.needsLights&&ge.lightProbeGrid){let gt=ge.lightProbeGrid;At.probesSH.value=gt.texture,At.probesMin.value.copy(gt.boundingBox.min),At.probesMax.value.copy(gt.boundingBox.max),At.probesResolution.value.copy(gt.resolution)}Cs.upload(U,Qd(ge),At,X)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Cs.upload(U,Qd(ge),At,X),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ht.setValue(U,"center",z.center),ht.setValue(U,"modelViewMatrix",z.modelViewMatrix),ht.setValue(U,"normalMatrix",z.normalMatrix),ht.setValue(U,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let gt=k.uniformsGroups;for(let ki=0,Xr=gt.length;ki<Xr;ki++){let tf=gt[ki];$.update(tf,In),$.bind(tf,In)}}return In}function b0(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function M0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,O,W){let k=V.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),V.get(T.texture).__webglTexture=O,V.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let W=V.get(T);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,W=0){j=T,G=O,q=W;let k=null,z=!1,fe=!1;if(T){let de=V.get(T);if(de.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),le.copy(T.viewport),me.copy(T.scissor),Xe=T.scissorTest,b.viewport(le),b.scissor(me),b.setScissorTest(Xe),Q=-1;return}else if(de.__webglFramebuffer===void 0)X.setupRenderTarget(T);else if(de.__hasExternalTextures)X.rebindTextures(T,V.get(T.texture).__webglTexture,V.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(de.__boundDepthTexture!==Oe){if(Oe!==null&&V.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(fe=!0);let Te=V.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Te[O])?k=Te[O][W]:k=Te[O],z=!0):T.samples>0&&X.useMultisampledRTT(T)===!1?k=V.get(T).__webglMultisampledFramebuffer:Array.isArray(Te)?k=Te[W]:k=Te,le.copy(T.viewport),me.copy(T.scissor),Xe=T.scissorTest}else le.copy(Re).multiplyScalar(ee).floor(),me.copy(_t).multiplyScalar(ee).floor(),Xe=We;if(W!==0&&(k=D),b.bindFramebuffer(U.FRAMEBUFFER,k)&&b.drawBuffers(T,k),b.viewport(le),b.scissor(me),b.setScissorTest(Xe),z){let de=V.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,W)}else if(fe){let de=O;for(let ve=0;ve<T.textures.length;ve++){let Te=V.get(T.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Te.__webglTexture,W,de)}}else if(T!==null&&W!==0){let de=V.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,W)}Q=-1},this.readRenderTargetPixels=function(T,O,W,k,z,fe,_e,de=0){if(!(T&&T.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e]),ve){b.bindFramebuffer(U.FRAMEBUFFER,ve);try{let Te=T.textures[de],Oe=Te.format,ke=Te.type;if(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de),!L.textureFormatReadable(Oe)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(ke)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-k&&W>=0&&W<=T.height-z&&U.readPixels(O,W,k,z,ce.convert(Oe),ce.convert(ke),fe)}finally{let Te=j!==null?V.get(j).__webglFramebuffer:null;b.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(T,O,W,k,z,fe,_e,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e]),ve)if(O>=0&&O<=T.width-k&&W>=0&&W<=T.height-z){b.bindFramebuffer(U.FRAMEBUFFER,ve);let Te=T.textures[de],Oe=Te.format,ke=Te.type;if(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de),!L.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(O,W,k,z,ce.convert(Oe),ce.convert(ke),0);let ot=j!==null?V.get(j).__webglFramebuffer:null;b.bindFramebuffer(U.FRAMEBUFFER,ot);let Et=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Tp(U,Et,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.deleteBuffer(Ee),U.deleteSync(Et),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,W=0){let k=Math.pow(2,-W),z=Math.floor(T.image.width*k),fe=Math.floor(T.image.height*k),_e=O!==null?O.x:0,de=O!==null?O.y:0;X.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,_e,de,z,fe),b.unbindTexture()},this.copyTextureToTexture=function(T,O,W=null,k=null,z=0,fe=0){let _e,de,ve,Te,Oe,ke,Ee,ot,Et,wt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(W!==null)_e=W.max.x-W.min.x,de=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,Oe=W.min.y,ke=W.isBox3?W.min.z:0;else{let At=Math.pow(2,-z);_e=Math.floor(wt.width*At),de=Math.floor(wt.height*At),T.isDataArrayTexture?ve=wt.depth:T.isData3DTexture?ve=Math.floor(wt.depth*At):ve=1,Te=0,Oe=0,ke=0}k!==null?(Ee=k.x,ot=k.y,Et=k.z):(Ee=0,ot=0,Et=0);let ut=ce.convert(O.format),$t=ce.convert(O.type),ge;O.isData3DTexture?(X.setTexture3D(O,0),ge=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(X.setTexture2DArray(O,0),ge=U.TEXTURE_2D_ARRAY):(X.setTexture2D(O,0),ge=U.TEXTURE_2D),b.activeTexture(U.TEXTURE0),b.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),b.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),b.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let Sn=b.getParameter(U.UNPACK_ROW_LENGTH),Ke=b.getParameter(U.UNPACK_IMAGE_HEIGHT),In=b.getParameter(U.UNPACK_SKIP_PIXELS),oi=b.getParameter(U.UNPACK_SKIP_ROWS),Bi=b.getParameter(U.UNPACK_SKIP_IMAGES);b.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),b.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),b.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),b.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),b.pixelStorei(U.UNPACK_SKIP_IMAGES,ke);let qr=T.isDataArrayTexture||T.isData3DTexture,ht=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let At=V.get(T),Hi=V.get(O),gt=V.get(At.__renderTarget),ki=V.get(Hi.__renderTarget);b.bindFramebuffer(U.READ_FRAMEBUFFER,gt.__webglFramebuffer),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Xr=0;Xr<ve;Xr++)qr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,V.get(T).__webglTexture,z,ke+Xr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,V.get(O).__webglTexture,fe,Et+Xr)),U.blitFramebuffer(Te,Oe,_e,de,Ee,ot,_e,de,U.DEPTH_BUFFER_BIT,U.NEAREST);b.bindFramebuffer(U.READ_FRAMEBUFFER,null),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||V.has(T)){let At=V.get(T),Hi=V.get(O);b.bindFramebuffer(U.READ_FRAMEBUFFER,B),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let gt=0;gt<ve;gt++)qr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,z,ke+gt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,z),ht?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Hi.__webglTexture,fe,Et+gt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Hi.__webglTexture,fe),z!==0?U.blitFramebuffer(Te,Oe,_e,de,Ee,ot,_e,de,U.COLOR_BUFFER_BIT,U.NEAREST):ht?U.copyTexSubImage3D(ge,fe,Ee,ot,Et+gt,Te,Oe,_e,de):U.copyTexSubImage2D(ge,fe,Ee,ot,Te,Oe,_e,de);b.bindFramebuffer(U.READ_FRAMEBUFFER,null),b.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ht?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(ge,fe,Ee,ot,Et,_e,de,ve,ut,$t,wt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(ge,fe,Ee,ot,Et,_e,de,ve,ut,wt.data):U.texSubImage3D(ge,fe,Ee,ot,Et,_e,de,ve,ut,$t,wt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,Ee,ot,_e,de,ut,$t,wt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,Ee,ot,wt.width,wt.height,ut,wt.data):U.texSubImage2D(U.TEXTURE_2D,fe,Ee,ot,_e,de,ut,$t,wt);b.pixelStorei(U.UNPACK_ROW_LENGTH,Sn),b.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ke),b.pixelStorei(U.UNPACK_SKIP_PIXELS,In),b.pixelStorei(U.UNPACK_SKIP_ROWS,oi),b.pixelStorei(U.UNPACK_SKIP_IMAGES,Bi),fe===0&&O.generateMipmaps&&U.generateMipmap(ge),b.unbindTexture()},this.initRenderTarget=function(T){V.get(T).__webglFramebuffer===void 0&&X.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?X.setTextureCube(T,0):T.isData3DTexture?X.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?X.setTexture2DArray(T,0):X.setTexture2D(T,0),b.unbindTexture()},this.resetState=function(){G=0,q=0,j=null,b.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(e),t.unpackColorSpace=Be._getUnpackColorSpace()}};var om={type:"change"},Lh={type:"start"},cm={type:"end"},hl=new Fn,am=new nn,vb=Math.cos(70*Bn.DEG2RAD),zt=new I,bn=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ih=1e-6,dl=class extends Io{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rr.ROTATE,MIDDLE:rr.DOLLY,RIGHT:rr.PAN},this.touches={ONE:$n.ROTATE,TWO:$n.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new rn,this._lastTargetPosition=new I,this._quat=new rn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bs,this._sphericalDelta=new bs,this._scale=1,this._panOffset=new I,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new I,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mb.bind(this),this._onPointerDown=bb.bind(this),this._onPointerUp=Sb.bind(this),this._onContextMenu=Pb.bind(this),this._onMouseWheel=Eb.bind(this),this._onKeyDown=Ab.bind(this),this._onTouchStart=Cb.bind(this),this._onTouchMove=Rb.bind(this),this._onMouseDown=wb.bind(this),this._onMouseMove=Tb.bind(this),this._interceptControlDown=Ib.bind(this),this._interceptControlUp=Lb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(om),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=bn:n>Math.PI&&(n-=bn),r<-Math.PI?r+=bn:r>Math.PI&&(r-=bn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hl.origin.copy(this.object.position),hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hl.direction))<vb?this.object.lookAt(this.target):(am.setFromNormalAndCoplanarPoint(this.object.up,this.target),hl.intersectPlane(am,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ih||this._lastTargetPosition.distanceToSquared(this.target)>Ih?(this.dispatchEvent(om),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?bn/60*this.autoRotateSpeed*e:bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cm),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=at.DOLLY;break;case rr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}break;case rr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Lh)}function Tb(i){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Eb(i){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(i.preventDefault(),this.dispatchEvent(Lh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cm))}function Ab(i){this.enabled!==!1&&this._handleKeyDown(i)}function Cb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $n.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=at.TOUCH_ROTATE;break;case $n.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case $n.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=at.TOUCH_DOLLY_PAN;break;case $n.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Lh)}function Rb(i){switch(this._trackPointer(i),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=at.NONE}}function Pb(i){this.enabled!==!1&&i.preventDefault()}function Ib(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dh(i,e){if(e===rh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Es||e===Vo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Es)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function lm(i){let e=new Map,t=new Map,n=i.clone();return um(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function um(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)um(i.children[n],e.children[n],t)}var fl=class extends Un{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new pl(t,Ge.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pl(t,Ge.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Cn.extractUrlBase(e);o=Cn.resolveURL(l,this.path)}else o=Cn.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Li(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===mm){try{o[Ge.KHR_BINARY_GLTF]=new ed(e)}catch(d){r&&r(d);return}s=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ad(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let d=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(d){case Ge.KHR_MATERIALS_UNLIT:o[d]=new Bh;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[d]=new td(s,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[d]=new nd;break;case Ge.KHR_MESH_QUANTIZATION:o[d]=new id;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Db(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function It(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Oh=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ae(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Zt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ir(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ro(u),l.distance=d;break;case"spot":l=new Co(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Bh=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return jn}extendParams(e,t,n){let r=[];e.color=new Ae(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Zt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,yt))}return Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},kh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(s,s)}return Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Zt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(s[0],s[1],s[2],Zt),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(s[0],s[1],s[2],Zt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,yt)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},jh=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},$h=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},pl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}},Qh=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let x=new Me,p=new I,m=new rn,v=new I(1,1,1),S=new _o(g.geometry,g.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,x.compose(p,m,v));for(let _ in c)if(_==="_COLOR_0"){let M=c[_];S.instanceColor=new ji(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);vt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},mm="glTF",Xo=12,hm={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Xo,s=new DataView(e,Xo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===hm.JSON){let l=new Uint8Array(e,Xo+o,a);this.content=n.decode(l)}else if(c===hm.BIN){let l=Xo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=sd[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=sd[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Is[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}d(f)},a,l,Zt,h)})})}},nd=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},id=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},ml=class extends hi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,x=g-l,p=-2*f+3*h,m=f-h,v=1-p,S=m-h+d;for(let _=0;_!==a;_++){let M=o[x+_+a],w=o[x+_+c]*u,E=o[g+_+a],y=o[g+_]*u;s[_]=v*M+S*w+p*E+m*y}return s}},Nb=new rn,rd=class extends ml{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Nb.fromArray(s).normalize().toArray(s),s}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dm={9728:Ct,9729:Rt,9984:yc,9985:Ss,9986:Or,9987:ei},fm={33071:Dn,33648:us,10497:Zi},Nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fb={CUBICSPLINE:void 0,LINEAR:Ir,STEP:Pr},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ub(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Dr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),i.DefaultMaterial}function kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ob(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(h)}if(r){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(h)}if(s){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Bb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hb(i){let e,t=i.extensions&&i.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uh(t.attributes):e=i.indices+":"+Uh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Uh(i.targets[n]);return e}function Uh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function od(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zb=new Me,ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Db,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new wo(this.options.manager):this.textureLoader=new Po(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Li(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return kr(s,a,r),gi(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Cn.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Nh[r.type],a=Is[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new rt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Nh[r.type],l=Is[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(f&&f!==d){let m=Math.floor(h/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,S=t.cache.get(v);S||(x=new l(a,m*f,r.count*f/u),S=new Ki(x,f/u),t.cache.add(v,S)),p=new Ji(S,c,h%f/u,g)}else a===null?x=new l(r.count*c):x=new l(a,h,r.count*c),p=new rt(x,c,g);if(r.sparse!==void 0){let m=Nh.SCALAR,v=Is[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,M=new v(o[1],S,r.sparse.count*m),w=new l(o[2],_,r.sparse.count*c);a!==null&&(p=new rt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,y=M.length;E<y;E++){let A=M[E];if(p.setX(A,w[E*c]),c>=2&&p.setY(A,w[E*c+1]),c>=3&&p.setZ(A,w[E*c+2]),c>=4&&p.setW(A,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=dm[h.magFilter]||Rt,u.minFilter=dm[h.minFilter]||ei,u.wrapS=fm[h.wrapS]||Zi,u.wrapT=fm[h.wrapT]||Zi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ct&&u.minFilter!==Rt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let p=new qt(x);p.needsUpdate=!0,h(p)}),t.load(Cn.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),gi(d,o),d.userData.mimeType=o.mimeType||kb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xs,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ys,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Dr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Ge.KHR_MATERIALS_UNLIT]){let d=r[Ge.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Zt),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,yt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=xn);let u=s.alphaMode||Fh.OPAQUE;if(u===Fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==jn&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==jn&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==jn){let d=s.emissiveFactor;a.emissive=new Ae().setRGB(d[0],d[1],d[2],Zt)}return s.emissiveTexture!==void 0&&o!==jn&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,yt)),Promise.all(l).then(function(){let d=new o(a);return s.name&&(d.name=s.name),gi(d,s),t.associations.set(d,{materials:e}),s.extensions&&kr(r,d,s),d})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return pm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Hb(l),d=r[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=pm(new Pt,l,t),r[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Ub(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],p=o[f],m,v=l[f];if(p.mode===Hn.TRIANGLES||p.mode===Hn.TRIANGLE_STRIP||p.mode===Hn.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new mo(x,v):new xt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Hn.TRIANGLE_STRIP?m.geometry=Dh(m.geometry,Vo):p.mode===Hn.TRIANGLE_FAN&&(m.geometry=Dh(m.geometry,Es));else if(p.mode===Hn.LINES)m=new $i(x,v);else if(p.mode===Hn.LINE_STRIP)m=new ui(x,v);else if(p.mode===Hn.LINE_LOOP)m=new Qi(x,v);else if(p.mode===Hn.POINTS)m=new er(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Bb(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),gi(m,s),p.extensions&&kr(r,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&kr(r,d[0],s),d[0];let h=new Zn;s.extensions&&kr(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ft(Bn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new nr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let h=new Me;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new go(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){let f=r.channels[d],g=r.samplers[f.sampler],x=f.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],x=d[3],p=d[4],m=[];for(let S=0,_=h.length;S<_;S++){let M=h[S],w=f[S],E=g[S],y=x[S],A=p[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=n._createAnimationTracks(M,w,E,y,A);if(C)for(let R=0;R<C.length;R++)m.push(C[R])}let v=new So(s,void 0,m);return gi(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,zb)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new _s:l.length>1?u=new Zn:l.length===1?u=l[0]:u=new vt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(s.name&&(u.userData.name=s.name,u.name=o),gi(u,s),s.extensions&&kr(n,u,s),s.matrix!==void 0){let d=new Me;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let d=r.associations.get(u);r.associations.set(u,{...d})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Zn;n.name&&(s.name=r.createUniqueName(n.name)),gi(s,n),n.extensions&&kr(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?s.add(lm(h)):s.add(h)}let l=u=>{let d=new Map;for(let[h,f]of r.associations)(h instanceof gn||h instanceof qt)&&d.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}lr[s.path]===lr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(lr[s.path]){case lr.weights:u=Ri;break;case lr.rotation:u=Pi;break;case lr.translation:case lr.scale:u=tr;break;default:switch(n.itemSize){case 1:u=Ri;break;case 2:case 3:default:u=tr;break}break}let d=r.interpolation!==void 0?Fb[r.interpolation]:Ir,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let x=new u(c[f]+"."+lr[s.path],t.array,h,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=od(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Pi?rd:ml;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Vb(i,e,t){let n=e.attributes,r=new ze;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=od(Is[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,u=s.length;l<u;l++){let d=s[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=od(Is[h.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Ut;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function pm(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=sd[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Be.workingColorSpace!==Zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Be.workingColorSpace}" not supported.`),gi(i,e),Vb(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ob(i,e.targets,t):i})}var cd=new WeakMap,Gb=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),Wb=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),qb=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),qT={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},gl=class extends Un{constructor(e){super(e),this.decoderPaths={js:Wb,wasm:Gb,dep_js:qb},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Cn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Cn.resolveURL("draco_decoder.wasm",e),t.dep_js=Cn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let s=new Li(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,o=>{this.parse(o,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,yt,n).catch(n)}decodeDracoFile(e,t,n,r,s=Zt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(cd.has(e)){let c=cd.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,s=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(s,o).then(c=>(r=c,new Promise((l,u)=>{r._callbacks[s]={resolve:l,reject:u},r.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{r&&s&&this._releaseTask(r,s)}),cd.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Pt;e.index&&t.setIndex(new rt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:s,itemSize:o,stride:a,vertexColorSpace:c}=e.attributes[n],l;if(o===a)l=new rt(s,o);else{let u=new Ki(s,a);l=new Ji(u,o,0)}r==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(s instanceof Float32Array)),t.setAttribute(r,l)}return t}_assignVertexColorSpace(e,t){if(t!==yt)return;let n=new Ae;for(let r=0,s=e.count;r<s;r++)n.fromBufferAttribute(e,r),Be.colorSpaceToWorking(n,yt),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Li(this.manager);return n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,s)=>{n.load(e,r,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(r=>{let s=r[0];e||(this.decoderConfig.wasmBinary=r[1]);let o=Xb.toString(),a=["/* draco decoder */",s,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(s){let o=s.data;switch(o.type){case"decode":r._callbacks[o.id].resolve(o);break;case"error":r._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,s){return r._taskLoad>s._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function Xb(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(d){u({draco:d})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let d=u.draco,h=new d.Decoder;try{let f=t(d,h,new Int8Array(c),l),g=f.attributes.map(x=>x.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{d.destroy(h)}});break}};function t(o,a,c,l){let u=l.attributeIDs,d=l.attributeTypes,h,f,g=a.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)h=new o.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,h);else if(g===o.POINT_CLOUD)h=new o.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let p in u){let m=self[d[p]],v,S;if(l.useUniqueIDs)S=u[p],v=a.GetAttributeByUniqueId(h,S);else{if(S=a.GetAttributeId(h,o[u[p]]),S===-1)continue;v=a.GetAttribute(h,S)}let _=r(o,a,h,p,m,v);p==="color"&&(_.vertexColorSpace=l.vertexColorSpace),x.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(x.index=n(o,a,h)),o.destroy(h),x}function n(o,a,c){let u=c.num_faces()*3,d=u*4,h=o._malloc(d);a.GetTrianglesUInt32Array(c,d,h);let f=new Uint32Array(o.HEAPF32.buffer,h,u).slice();return o._free(h),{array:f,itemSize:1}}function r(o,a,c,l,u,d){let h=c.num_points(),f=d.num_components(),g=s(o,u),x=f*u.BYTES_PER_ELEMENT,p=Math.ceil(x/4)*4,m=p/u.BYTES_PER_ELEMENT,v=h*x,S=h*p,_=o._malloc(v);a.GetAttributeDataArrayForAllPoints(c,d,g,v,_);let M=new u(o.HEAPF32.buffer,_,v/u.BYTES_PER_ELEMENT),w;if(x===p)w=M.slice();else{w=new u(S/u.BYTES_PER_ELEMENT);let E=0;for(let y=0,A=M.length;y<A;y++){for(let C=0;C<f;C++)w[E+C]=M[y*f+C];E+=m}}return o._free(_),{name:l,count:h,itemSize:f,array:w,stride:m}}function s(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Ls=Math.pow(2,-24),Yo=Symbol("SKIP_GENERATION"),_l={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Yo]:!1};function ft(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function Zo(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>t&&(t=r,e=n)}return e}function ld(i,e){e.set(i)}function ud(i,e,t){let n,r;for(let s=0;s<3;s++){let o=s+3;n=i[s],r=e[s],t[s]=n<r?n:r,n=i[o],r=e[o],t[o]=n>r?n:r}}function Ko(i,e,t){for(let n=0;n<3;n++){let r=e[i+2*n],s=e[i+2*n+1],o=r-s,a=r+s;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Ds(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}function Ye(i,e){return e[i+15]===65535}function tt(i,e){return e[i+6]}function ct(i,e){return e[i+14]}function $e(i){return i+8}function Qe(i,e){let t=e[i+6];return i+t*8}function Ns(i,e){return e[i+7]}function yl(i,e,t,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,h=1/0,f=1/0,g=-1/0,x=-1/0,p=-1/0,m=i.offset||0;for(let v=(e-m)*6,S=(e+t-m)*6;v<S;v+=6){let _=i[v+0],M=i[v+1],w=_-M,E=_+M;w<s&&(s=w),E>c&&(c=E),_<d&&(d=_),_>g&&(g=_);let y=i[v+2],A=i[v+3],C=y-A,R=y+A;C<o&&(o=C),R>l&&(l=R),y<h&&(h=y),y>x&&(x=y);let P=i[v+4],D=i[v+5],B=P-D,N=P+D;B<a&&(a=B),N>u&&(u=N),P<f&&(f=P),P>p&&(p=P)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,r[0]=d,r[1]=h,r[2]=f,r[3]=g,r[4]=x,r[5]=p}var Ni=32,Kb=(i,e)=>i.candidate-e.candidate,ur=new Array(Ni).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),xl=new Float32Array(6);function _m(i,e,t,n,r,s){let o=-1,a=0;if(s===0)o=Zo(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=Zo(i),o!==-1&&(a=Jb(t,n,r,o));else if(s===2){let c=Ds(i),l=1.25*r,u=t.offset||0,d=(n-u)*6,h=(n+r-u)*6;for(let f=0;f<3;f++){let g=e[f],m=(e[f+3]-g)/Ni;if(r<Ni/4){let v=[...ur];v.length=r;let S=0;for(let M=d;M<h;M+=6,S++){let w=v[S];w.candidate=t[M+2*f],w.count=0;let{bounds:E,leftCacheBounds:y,rightCacheBounds:A}=w;for(let C=0;C<3;C++)A[C]=1/0,A[C+3]=-1/0,y[C]=1/0,y[C+3]=-1/0,E[C]=1/0,E[C+3]=-1/0;Ko(M,t,E)}v.sort(Kb);let _=r;for(let M=0;M<_;M++){let w=v[M];for(;M+1<_&&v[M+1].candidate===w.candidate;)v.splice(M+1,1),_--}for(let M=d;M<h;M+=6){let w=t[M+2*f];for(let E=0;E<_;E++){let y=v[E];w>=y.candidate?Ko(M,t,y.rightCacheBounds):(Ko(M,t,y.leftCacheBounds),y.count++)}}for(let M=0;M<_;M++){let w=v[M],E=w.count,y=r-w.count,A=w.leftCacheBounds,C=w.rightCacheBounds,R=0;E!==0&&(R=Ds(A)/c);let P=0;y!==0&&(P=Ds(C)/c);let D=1+1.25*(R*E+P*y);D<l&&(o=f,l=D,a=w.candidate)}}else{for(let _=0;_<Ni;_++){let M=ur[_];M.count=0,M.candidate=g+m+_*m;let w=M.bounds;for(let E=0;E<3;E++)w[E]=1/0,w[E+3]=-1/0}for(let _=d;_<h;_+=6){let E=~~((t[_+2*f]-g)/m);E>=Ni&&(E=Ni-1);let y=ur[E];y.count++,Ko(_,t,y.bounds)}let v=ur[Ni-1];ld(v.bounds,v.rightCacheBounds);for(let _=Ni-2;_>=0;_--){let M=ur[_],w=ur[_+1];ud(M.bounds,w.rightCacheBounds,M.rightCacheBounds)}let S=0;for(let _=0;_<Ni-1;_++){let M=ur[_],w=M.count,E=M.bounds,A=ur[_+1].rightCacheBounds;w!==0&&(S===0?ld(E,xl):ud(E,xl,xl)),S+=w;let C=0,R=0;S!==0&&(C=Ds(xl)/c);let P=r-S;P!==0&&(R=Ds(A)/c);let D=1+1.25*(C*S+R*P);D<l&&(o=f,l=D,a=M.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Jb(i,e,t,n){let r=0,s=i.offset;for(let o=e,a=e+t;o<a;o++)r+=i[(o-s)*6+n*2];return r/t}var Fs=class{constructor(){this.boundingData=new Float32Array(6)}};function ym(i,e,t,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+l]<c;)o++;for(;o<=a&&t[(a-u)*6+l]>=c;)a--;if(o<a){for(let d=0;d<e;d++){let h=i[o*e+d];i[o*e+d]=i[a*e+d],i[a*e+d]=h}for(let d=0;d<6;d++){let h=o-u,f=a-u,g=t[h*6+d];t[h*6+d]=t[f*6+d],t[f*6+d]=g}o++,a--}else return o}}var xm,vl,hd,vm,jb=Math.pow(2,32);function bl(i){return"count"in i?1:1+bl(i.left)+bl(i.right)}function bm(i,e,t){return xm=new Float32Array(t),vl=new Uint32Array(t),hd=new Uint16Array(t),vm=new Uint8Array(t),dd(i,e)}function dd(i,e){let t=i/4,n=i/2,r="count"in e,s=e.boundingData;for(let o=0;o<6;o++)xm[t+o]=s[o];if(r)return e.buffer?(vm.set(new Uint8Array(e.buffer),i),i+e.buffer.byteLength):(vl[t+6]=e.offset,hd[n+14]=e.count,hd[n+15]=65535,i+32);{let{left:o,right:a,splitAxis:c}=e,l=i+32,u=dd(l,o),d=i/32,f=u/32-d;if(f>jb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");return vl[t+6]=f,vl[t+7]=c,dd(u,a)}}function $b(i,e,t,n,r,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d}=r,h=i.primitiveBuffer,f=i.primitiveBufferStride,g=new Float32Array(6),x=!1,p=new Fs;return yl(e,t,n,p.boundingData,g),v(p,t,n,g),p;function m(S){d&&d((S-s.offset)/s.count)}function v(S,_,M,w=null,E=0){!x&&E>=o&&(x=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let y=M>l;if(M<=c&&!y||E>=o)return m(_+M),S.offset=_,S.count=M,S;let A=_m(S.boundingData,w,e,_,M,u),C=A.axis===-1?-1:ym(h,f,e,_,M,A);if(A.axis===-1||C===_||C===_+M){if(!y)return m(_+M),S.offset=_,S.count=M,S;A.axis=Math.max(0,Zo(S.boundingData)),C=_+Math.max(1,Math.floor(M/2))}S.splitAxis=A.axis;let R=new Fs,P=_,D=C-_;S.left=R,yl(e,P,D,R.boundingData,g),v(R,P,D,g,E+1);let B=new Fs,N=C,G=M-D;return S.right=B,yl(e,N,G,B.boundingData,g),v(B,N,G,g,E+1),S}}function Mm(i,e){let t=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,n=i.getRootRanges(e.range),r=n[0],s=n[n.length-1],o={offset:r.offset,count:s.offset+s.count-r.offset},a=new Float32Array(6*o.count);a.offset=o.offset,i.computePrimitiveBounds(o.offset,o.count,a),i._roots=n.map(c=>{let l=$b(i,a,c.offset,c.count,e,o),u=bl(l),d=new t(32*u);return bm(0,l,d),d})}var hr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var fd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Je=new fd;var dr,Os,Us=[],Ml=new hr(()=>new ze);function Sm(i,e,t,n,r,s){dr=Ml.getPrimitive(),Os=Ml.getPrimitive(),Us.push(dr,Os),Je.setBuffer(i._roots[e]);let o=pd(0,i.geometry,t,n,r,s);Je.clearBuffer(),Ml.releasePrimitive(dr),Ml.releasePrimitive(Os),Us.pop(),Us.pop();let a=Us.length;return a>0&&(Os=Us[a-1],dr=Us[a-2]),o}function pd(i,e,t,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=Je,u=i*2;if(Ye(u,c)){let h=tt(i,l),f=ct(u,c);return ft(i,a,dr),n(h,f,!1,o,s+i/8,dr)}else{let C=function(P){let{uint16Array:D,uint32Array:B}=Je,N=P*2;for(;!Ye(N,D);)P=$e(P),N=P*2;return tt(P,B)},R=function(P){let{uint16Array:D,uint32Array:B}=Je,N=P*2;for(;!Ye(N,D);)P=Qe(P,B),N=P*2;return tt(P,B)+ct(N,D)},h=$e(i),f=Qe(i,l),g=h,x=f,p,m,v,S;if(r&&(v=dr,S=Os,ft(g,a,v),ft(x,a,S),p=r(v),m=r(S),m<p)){g=f,x=h;let P=p;p=m,m=P,v=S}v||(v=dr,ft(g,a,v));let _=Ye(g*2,c),M=t(v,_,p,o+1,s+g/8),w;if(M===2){let P=C(g),B=R(g)-P;w=n(P,B,!0,o+1,s+g/8,v)}else w=M&&pd(g,e,t,n,r,s,o+1);if(w)return!0;S=Os,ft(x,a,S);let E=Ye(x*2,c),y=t(S,E,m,o+1,s+x/8),A;if(y===2){let P=C(x),B=R(x)-P;A=n(P,B,!0,o+1,s+x/8,S)}else A=y&&pd(x,e,t,n,r,s,o+1);return!!A}}var Jo=new Je.constructor,Sl=new Je.constructor,fr=new hr(()=>new ze),Bs=new ze,Hs=new ze,gd=new ze,_d=new ze,yd=!1;function wm(i,e,t,n){if(yd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");yd=!0;let r=i._roots,s=e._roots,o,a=0,c=0,l=new Me().copy(t).invert();for(let u=0,d=r.length;u<d;u++){Jo.setBuffer(r[u]),c=0;let h=fr.getPrimitive();ft(0,Jo.float32Array,h),h.applyMatrix4(l);for(let f=0,g=s.length;f<g&&(Sl.setBuffer(s[f]),o=ti(0,0,t,l,n,a,c,0,0,h),Sl.clearBuffer(),c+=s[f].byteLength/32,!o);f++);if(fr.releasePrimitive(h),Jo.clearBuffer(),a+=r[u].byteLength/32,o)break}return yd=!1,o}function ti(i,e,t,n,r,s=0,o=0,a=0,c=0,l=null,u=!1){let d,h;u?(d=Sl,h=Jo):(d=Jo,h=Sl);let f=d.float32Array,g=d.uint32Array,x=d.uint16Array,p=h.float32Array,m=h.uint32Array,v=h.uint16Array,S=i*2,_=e*2,M=Ye(S,x),w=Ye(_,v),E=!1;if(w&&M)u?E=r(tt(e,m),ct(e*2,v),tt(i,g),ct(i*2,x),c,o+e/8,a,s+i/8):E=r(tt(i,g),ct(i*2,x),tt(e,m),ct(e*2,v),a,s+i/8,c,o+e/8);else if(w){let y=fr.getPrimitive();ft(e,p,y),y.applyMatrix4(t);let A=$e(i),C=Qe(i,g);ft(A,f,Bs),ft(C,f,Hs);let R=y.intersectsBox(Bs),P=y.intersectsBox(Hs);E=R&&ti(e,A,n,t,r,o,s,c,a+1,y,!u)||P&&ti(e,C,n,t,r,o,s,c,a+1,y,!u),fr.releasePrimitive(y)}else{let y=$e(e),A=Qe(e,m);ft(y,p,gd),ft(A,p,_d);let C=l.intersectsBox(gd),R=l.intersectsBox(_d);if(C&&R)E=ti(i,y,t,n,r,s,o,a,c+1,l,u)||ti(i,A,t,n,r,s,o,a,c+1,l,u);else if(C)if(M)E=ti(i,y,t,n,r,s,o,a,c+1,l,u);else{let P=fr.getPrimitive();P.copy(gd).applyMatrix4(t);let D=$e(i),B=Qe(i,g);ft(D,f,Bs),ft(B,f,Hs);let N=P.intersectsBox(Bs),G=P.intersectsBox(Hs);E=N&&ti(y,D,n,t,r,o,s,c,a+1,P,!u)||G&&ti(y,B,n,t,r,o,s,c,a+1,P,!u),fr.releasePrimitive(P)}else if(R)if(M)E=ti(i,A,t,n,r,s,o,a,c+1,l,u);else{let P=fr.getPrimitive();P.copy(_d).applyMatrix4(t);let D=$e(i),B=Qe(i,g);ft(D,f,Bs),ft(B,f,Hs);let N=P.intersectsBox(Bs),G=P.intersectsBox(Hs);E=N&&ti(A,D,n,t,r,o,s,c,a+1,P,!u)||G&&ti(A,B,n,t,r,o,s,c,a+1,P,!u),fr.releasePrimitive(P)}}return E}var wl=new class{constructor(){let i=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=s._roots[o],this.uint16Array=t=new Uint16Array(i),this.uint32Array=e=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=s=>{let o=s*2;for(;!Ye(o,t);)s=$e(s),o=s*2;return tt(s,e)},this.getRangeEnd=s=>{let o=s*2;for(;!Ye(o,t);)s=Qe(s,e),o=s*2;return tt(s,e)+ct(o,t)};let r=(s,o,a)=>{let c=o*2,l=Ye(c,t);if(!s(a,l,o)&&!l){let d=$e(o),h=Qe(o,e);r(s,d,a+1),r(s,h,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{r(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,u=e[c+6],d=t[l+14];return s(o,a,new Float32Array(i,c*4,6),u,d)}else{let l=Ns(c,e);return s(o,a,new Float32Array(i,c*4,6),l)}})}}};var Tm=new ze,ks=new Float32Array(6),Tl=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={..._l,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),Mm(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0;for(let d=e,h=e+t;d<h;d++){this.writePrimitiveBounds(d,ks,0);let[f,g,x,p,m,v]=ks;f<s&&(s=f),p>c&&(c=p),g<o&&(o=g),m>l&&(l=m),x<a&&(a=x),v>u&&(u=v)}return n[r+0]=s,n[r+1]=o,n[r+2]=a,n[r+3]=c,n[r+4]=l,n[r+5]=u,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let s=e,o=e+t;s<o;s++){this.writePrimitiveBounds(s,ks,0);let[a,c,l,u,d,h]=ks,f=(a+u)/2,g=(c+d)/2,x=(l+h)/2,p=(u-a)/2,m=(d-c)/2,v=(h-l)/2,S=(s-r)*6;n[S+0]=f,n[S+1]=p+(Math.abs(f)+p)*Ls,n[S+2]=g,n[S+3]=m+(Math.abs(g)+m)*Ls,n[S+4]=x,n[S+5]=v+(Math.abs(x)+v)*Ls}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,r=t.length;n<r;n++)t[n]+=e;else{let n=this._roots;for(let r=0;r<n.length;r++){let s=n[r],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let u=8*l,d=2*u;Ye(d,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){wl.setBVH(this,t),wl.traverse(e),wl.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let r=e[t],s=new Uint32Array(r),o=new Uint16Array(r),a=new Float32Array(r),c=r.byteLength/32;for(let l=c-1;l>=0;l--){let u=l*8,d=u*2;if(Ye(d,o)){let f=tt(u,s),g=ct(d,o);this.writePrimitiveRangeBounds(f,g,ks,0),a.set(ks,u)}else{let f=$e(u),g=Qe(u,s);for(let x=0;x<3;x++){let p=a[f+x],m=a[f+x+3],v=a[g+x],S=a[g+x+3];a[u+x]=p<v?p:v,a[u+x+3]=m>S?m:S}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{ft(0,new Float32Array(n),Tm),e.union(Tm)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=e;if(r&&s){let d=r;r=(h,f,g,x,p)=>d(h,f,g,x,p)?!0:a(h,f,this,s,g,x,o)}else r||(s?r=(d,h,f,g)=>a(d,h,this,s,f,g,o):r=(d,h,f)=>f);let c=!1,l=0,u=this._roots;for(let d=0,h=u.length;d<h;d++){let f=u[d];if(c=Sm(this,d,n,r,t,l),c)break;l+=f.byteLength/32}return c}bvhcast(e,t,n){let{intersectsRanges:r}=n;return wm(this,e,t,r)}};function Em(){return typeof SharedArrayBuffer<"u"}function xd(i){return i.index?i.index.count:i.attributes.position.count}function pr(i){return xd(i)/3}function eM(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function Am(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=eM(t,n);i.setIndex(new rt(r,1));for(let s=0;s<t;s++)r[s]=s}}function tM(i,e,t){let n=xd(i)/t,r=e||i.drawRange,s=r.start/t,o=(r.start+r.count)/t,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function nM(i,e){return i.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function vd(i,e,t){let n=tM(i,e,t),r=nM(i,t);if(!r.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=xd(i)/t,l=[];for(let h of r){let{offset:f,count:g}=h,x=f,p=isFinite(g)?g:c-f,m=f+p;x<a&&m>o&&(l.push({pos:Math.max(o,x),isStart:!0}),l.push({pos:Math.min(a,m),isStart:!1}))}l.sort((h,f)=>h.pos!==f.pos?h.pos-f.pos:h.type==="end"?-1:1);let u=0,d=null;for(let h of l){let f=h.pos;u!==0&&f!==d&&s.push({offset:d,count:f-d}),u+=h.isStart?1:-1,d=f}return s}function iM(i,e){let t=i[i.length-1],n=t.offset+t.count>2**16,r=i.reduce((l,u)=>l+u.count,0),s=n?4:2,o=e?new SharedArrayBuffer(r*s):new ArrayBuffer(r*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<i.length;l++){let{offset:u,count:d}=i[l];for(let h=0;h<d;h++)a[c+h]=u+h;c+=d}return a}var El=class extends Tl{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!Em())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={..._l,...t},t[Yo]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=vd(t,e.range,n),s=iM(r,e.useSharedArrayBuffer);this._indirectBuffer=s}else Am(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ze))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:vd(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Rn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let c=e[s][t];n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],c=e.dot(a);n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Rn.prototype.setFromBox=(function(){let i=new I;return function(t,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=r.x*c+s.x*(1-c),i.y=r.y*l+s.y*(1-l),i.z=r.z*u+s.z*(1-u);let d=t.dot(i);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var rM=(function(){let i=new I,e=new I,t=new I;return function(r,s,o){let a=r.start,c=i,l=s.start,u=e;t.subVectors(a,l),i.subVectors(r.end,r.start),e.subVectors(s.end,s.start);let d=t.dot(u),h=u.dot(c),f=u.dot(u),g=t.dot(c),p=c.dot(c)*f-h*h,m,v;p!==0?m=(d*h-g*f)/p:m=0,v=(d+m*h)/f,o.x=m,o.y=v}})(),jo=(function(){let i=new ye,e=new I,t=new I;return function(r,s,o,a){rM(r,s,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=r.start:u=r.end;let d;l<0?d=s.start:d=s.end;let h=e,f=t;if(r.closestPointToPoint(d,!0,e),s.closestPointToPoint(u,!0,t),h.distanceToSquared(d)<=f.distanceToSquared(u)){o.copy(h),a.copy(d);return}else{o.copy(u),a.copy(f);return}}}})(),Cm=(function(){let i=new I,e=new I,t=new nn,n=new hn;return function(s,o){let{radius:a,center:c}=s,{a:l,b:u,c:d}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(c))<=a){let m=x.projectPoint(c,e);if(o.containsPoint(m))return!0}return!1}})();var sM=["x","y","z"],Fi=1e-15,Rm=Fi*Fi;function kn(i){return Math.abs(i)<Fi}var Jt=class extends Wt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new Rn),this.points=[this.a,this.b,this.c],this.plane=new nn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new hn,this.needsUpdate=!0}intersectsSphere(e){return Cm(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,r);let d=s[2],h=o[2];d.subVectors(t,n),h.setFromPoints(d,r);let f=s[3],g=o[3];f.subVectors(n,e),g.setFromPoints(f,r);let x=l.length(),p=d.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<Fi?p<Fi||m<Fi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):p<Fi?m<Fi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):m<Fi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};Jt.prototype.closestPointToSegment=(function(){let i=new I,e=new I,t=new hn;return function(r,s=null,o=null){let{start:a,end:c}=r,l=this.points,u,d=1/0;for(let h=0;h<3;h++){let f=(h+1)%3;t.start.copy(l[h]),t.end.copy(l[f]),jo(t,r,i,e),u=i.distanceToSquared(e),u<d&&(d=u,s&&s.copy(i),o&&o.copy(e))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<d&&(d=u,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<d&&(d=u,s&&s.copy(i),o&&o.copy(c)),Math.sqrt(d)}})();Jt.prototype.intersectsTriangle=(function(){let i=new Jt,e=new Rn,t=new Rn,n=new I,r=new I,s=new I,o=new I,a=new hn,c=new hn,l=new I,u=new ye,d=new ye;function h(S,_,M,w){let E=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?E.copy(S.plane.normal):E.copy(_.plane.normal);let y=S.satBounds,A=S.satAxes;for(let P=1;P<4;P++){let D=y[P],B=A[P];if(e.setFromPoints(B,_.points),D.isSeparated(e)||(o.copy(E).cross(B),e.setFromPoints(o,S.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}let C=_.satBounds,R=_.satAxes;for(let P=1;P<4;P++){let D=C[P],B=R[P];if(e.setFromPoints(B,S.points),D.isSeparated(e)||(o.crossVectors(E,B),e.setFromPoints(o,S.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}return M&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function f(S,_,M,w,E,y,A,C,R,P,D){let B=A/(A-C);P.x=w+(E-w)*B,D.start.subVectors(_,S).multiplyScalar(B).add(S),B=A/(A-R),P.y=w+(y-w)*B,D.end.subVectors(M,S).multiplyScalar(B).add(S)}function g(S,_,M,w,E,y,A,C,R,P,D){if(E>0)f(S.c,S.a,S.b,w,_,M,R,A,C,P,D);else if(y>0)f(S.b,S.a,S.c,M,_,w,C,A,R,P,D);else if(C*R>0||A!=0)f(S.a,S.b,S.c,_,M,w,A,C,R,P,D);else if(C!=0)f(S.b,S.a,S.c,M,_,w,C,A,R,P,D);else if(R!=0)f(S.c,S.a,S.b,w,_,M,R,A,C,P,D);else return!0;return!1}function x(S,_,M,w){let E=_.degenerateSegment,y=S.plane.distanceToPoint(E.start),A=S.plane.distanceToPoint(E.end);return kn(y)?kn(A)?h(S,_,M,w):(M&&(M.start.copy(E.start),M.end.copy(E.start)),S.containsPoint(E.start)):kn(A)?(M&&(M.start.copy(E.end),M.end.copy(E.end)),S.containsPoint(E.end)):S.plane.intersectLine(E,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),S.containsPoint(n)):!1}function p(S,_,M){let w=_.a;return kn(S.plane.distanceToPoint(w))&&S.containsPoint(w)?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function m(S,_,M){let w=S.degenerateSegment,E=_.a;return w.closestPointToPoint(E,!0,n),E.distanceToSquared(n)<Rm?(M&&(M.start.copy(E),M.end.copy(E)),!0):!1}function v(S,_,M,w){if(S.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let E=S.degenerateSegment,y=_.degenerateSegment,A=r,C=s;E.delta(A),y.delta(C);let R=n.subVectors(y.start,E.start),P=A.x*C.y-A.y*C.x;if(kn(P))return!1;let D=(R.x*C.y-R.y*C.x)/P,B=-(A.x*R.y-A.y*R.x)/P;if(D<0||D>1||B<0||B>1)return!1;let N=E.start.z+A.z*D,G=y.start.z+C.z*B;return kn(N-G)?(M&&(M.start.copy(E.start).addScaledVector(A,D),M.end.copy(E.start).addScaledVector(A,D)),!0):!1}else return _.isDegenerateIntoPoint?m(S,_,M):x(_,S,M,w);else{if(S.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(S.a)<Rm?(M&&(M.start.copy(S.a),M.end.copy(S.a)),!0):!1:_.isDegenerateIntoSegment?m(_,S,M):p(_,S,M);if(_.isDegenerateIntoPoint)return p(S,_,M);if(_.isDegenerateIntoSegment)return x(S,_,M,w)}}return function(_,M=null,w=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(i.copy(_),i.update(),_=i);let E=v(this,_,M,w);if(E!==void 0)return E;let y=this.plane,A=_.plane,C=A.distanceToPoint(this.a),R=A.distanceToPoint(this.b),P=A.distanceToPoint(this.c);kn(C)&&(C=0),kn(R)&&(R=0),kn(P)&&(P=0);let D=C*R,B=C*P;if(D>0&&B>0)return!1;let N=y.distanceToPoint(_.a),G=y.distanceToPoint(_.b),q=y.distanceToPoint(_.c);kn(N)&&(N=0),kn(G)&&(G=0),kn(q)&&(q=0);let j=N*G,Q=N*q;if(j>0&&Q>0)return!1;r.copy(y.normal),s.copy(A.normal);let re=r.cross(s),le=0,me=Math.abs(re.x),Xe=Math.abs(re.y);Xe>me&&(me=Xe,le=1),Math.abs(re.z)>me&&(le=2);let Ve=sM[le],K=this.a[Ve],ne=this.b[Ve],ee=this.c[Ve],Le=_.a[Ve],Fe=_.b[Ve],Re=_.c[Ve];if(g(this,K,ne,ee,D,B,C,R,P,u,a))return h(this,_,M,w);if(g(_,Le,Fe,Re,j,Q,N,G,q,d,c))return h(this,_,M,w);if(u.y<u.x){let _t=u.y;u.y=u.x,u.x=_t,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(d.y<d.x){let _t=d.y;d.y=d.x,d.x=_t,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(M&&(d.x>u.x?M.start.copy(c.start):M.start.copy(a.start),d.y<u.y?M.end.copy(c.end):M.end.copy(a.end)),!0)}})();Jt.prototype.distanceToPoint=(function(){let i=new I;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Jt.prototype.distanceToTriangle=(function(){let i=new I,e=new I,t=["a","b","c"],n=new hn,r=new hn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let d=0;d<3;d++){let h,f=t[d],g=o[f];this.closestPointToPoint(g,i),h=g.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),c&&c.copy(g));let x=this[f];o.closestPointToPoint(x,i),h=x.distanceToSquared(i),h<u&&(u=h,a&&a.copy(x),c&&c.copy(i))}for(let d=0;d<3;d++){let h=t[d],f=t[(d+1)%3];n.set(this[h],this[f]);for(let g=0;g<3;g++){let x=t[g],p=t[(g+1)%3];r.set(o[x],o[p]),jo(n,r,i,e);let m=i.distanceToSquared(e);m<u&&(u=m,a&&a.copy(i),c&&c.copy(e))}}return Math.sqrt(u)}})();var Tt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new Me,this.invMatrix=new Me,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new Rn),this.alignedSatBounds=new Array(3).fill().map(()=>new Rn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Tt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let d=0;d<=1;d++){let h=1*l|2*u|4*d,f=r[h];f.x=l?n.x:t.x,f.y=u?n.y:t.y,f.z=d?n.z:t.z,f.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let u=o[l],d=s[l],h=1<<l,f=r[h];u.subVectors(a,f),d.setFromPoints(u,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Tt.prototype.intersectsBox=(function(){let i=new Rn;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=s[c];if(i.setFromBox(l,t),u.isSeparated(i))return!1}return!0}})();Tt.prototype.intersectsTriangle=(function(){let i=new Jt,e=new Array(3),t=new Rn,n=new Rn,r=new I;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){let f=a[h],g=c[h];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,d=this.points;for(let h=0;h<3;h++){let f=l[h],g=u[h];if(t.setFromPoints(g,d),f.isSeparated(t))return!1}for(let h=0;h<3;h++){let f=c[h];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(f,x),t.setFromPoints(r,e),n.setFromPoints(r,d),t.isSeparated(n))return!1}}return!0}})();Tt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Tt.prototype.distanceToPoint=(function(){let i=new I;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Tt.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new hn),t=new Array(12).fill().map(()=>new hn),n=new I,r=new I;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.closestPointToPoint(n,r),c&&c.copy(n),l&&l.copy(r)),0;let u=a*a,d=o.min,h=o.max,f=this.points,g=1/0;for(let p=0;p<8;p++){let m=f[p];r.copy(m).clamp(d,h);let v=m.distanceToSquared(r);if(v<g&&(g=v,c&&c.copy(m),l&&l.copy(r),v<u))return Math.sqrt(v)}let x=0;for(let p=0;p<3;p++)for(let m=0;m<=1;m++)for(let v=0;v<=1;v++){let S=(p+1)%3,_=(p+2)%3,M=m<<S|v<<_,w=1<<p|m<<S|v<<_,E=f[M],y=f[w];e[x].set(E,y);let C=i[p],R=i[S],P=i[_],D=t[x],B=D.start,N=D.end;B[C]=d[C],B[R]=m?d[R]:h[R],B[P]=v?d[P]:h[R],N[C]=h[C],N[R]=m?d[R]:h[R],N[P]=v?d[P]:h[R],x++}for(let p=0;p<=1;p++)for(let m=0;m<=1;m++)for(let v=0;v<=1;v++){r.x=p?h.x:d.x,r.y=m?h.y:d.y,r.z=v?h.z:d.z,this.closestPointToPoint(r,n);let S=r.distanceToSquared(n);if(S<g&&(g=S,c&&c.copy(n),l&&l.copy(r),S<u))return Math.sqrt(S)}for(let p=0;p<12;p++){let m=e[p];for(let v=0;v<12;v++){let S=t[v];jo(m,S,n,r);let _=n.distanceToSquared(r);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(r),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}})();var bd=class extends hr{constructor(){super(()=>new Jt)}},dn=new bd;var $o=new I,Md=new I;function Pm(i,e,t={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>($o.copy(e).clamp(u.min,u.max),$o.distanceToSquared(e)),intersectsBounds:(u,d,h)=>h<a&&h<o,intersectsTriangle:(u,d)=>{u.closestPointToPoint(e,$o);let h=e.distanceToSquared($o);return h<a&&(Md.copy($o),a=h,c=d),h<s}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(Md):t.point=Md.clone(),t.distance=l,t.faceIndex=c,t}var Al=parseInt("185")>=169,oM=parseInt("185")<=161,zr=new I,Vr=new I,Gr=new I,Cl=new ye,Rl=new ye,Pl=new ye,Im=new I,Lm=new I,Dm=new I,Qo=new I;function aM(i,e,t,n,r,s,o,a){let c;if(s===Kt?c=i.intersectTriangle(n,t,e,!0,r):c=i.intersectTriangle(e,t,n,s!==xn,r),c===null)return null;let l=i.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function Nm(i,e,t,n,r,s,o,a,c,l,u){zr.fromBufferAttribute(e,s),Vr.fromBufferAttribute(e,o),Gr.fromBufferAttribute(e,a);let d=aM(i,zr,Vr,Gr,Qo,c,l,u);if(d){if(n){Cl.fromBufferAttribute(n,s),Rl.fromBufferAttribute(n,o),Pl.fromBufferAttribute(n,a),d.uv=new ye;let f=Wt.getInterpolation(Qo,zr,Vr,Gr,Cl,Rl,Pl,d.uv);Al||(d.uv=f)}if(r){Cl.fromBufferAttribute(r,s),Rl.fromBufferAttribute(r,o),Pl.fromBufferAttribute(r,a),d.uv1=new ye;let f=Wt.getInterpolation(Qo,zr,Vr,Gr,Cl,Rl,Pl,d.uv1);Al||(d.uv1=f),oM&&(d.uv2=d.uv1)}if(t){Im.fromBufferAttribute(t,s),Lm.fromBufferAttribute(t,o),Dm.fromBufferAttribute(t,a),d.normal=new I;let f=Wt.getInterpolation(Qo,zr,Vr,Gr,Im,Lm,Dm,d.normal);d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1),Al||(d.normal=f)}let h={a:s,b:o,c:a,normal:new I,materialIndex:0};if(Wt.getNormal(zr,Vr,Gr,h.normal),d.face=h,d.faceIndex=s,Al){let f=new I;Wt.getBarycoord(Qo,zr,Vr,Gr,f),d.barycoord=f}}return d}function Fm(i){return i&&i.isMaterial?i.side:i}function zs(i,e,t,n,r,s,o){let a=n*3,c=a+0,l=a+1,u=a+2,{index:d,groups:h}=i;i.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:f,normal:g,uv:x,uv1:p}=i.attributes;if(Array.isArray(e)){let m=n*3;for(let v=0,S=h.length;v<S;v++){let{start:_,count:M,materialIndex:w}=h[v];if(m>=_&&m<_+M){let E=Fm(e[w]),y=Nm(t,f,g,x,p,c,l,u,E,s,o);if(y)if(y.faceIndex=n,y.face.materialIndex=w,r)r.push(y);else return y}}}else{let m=Fm(e),v=Nm(t,f,g,x,p,c,l,u,m,s,o);if(v)if(v.faceIndex=n,v.face.materialIndex=0,r)r.push(v);else return v}return null}function pt(i,e,t,n){let r=i.a,s=i.b,o=i.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function Um(i,e,t,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,d=n+r;u<d;u++)zs(c,e,t,u,s,o,a)}function Om(i,e,t,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let d=n,h=n+r;d<h;d++){let f;f=zs(a,e,t,d,null,s,o),f&&f.distance<l&&(u=f,l=f.distance)}return u}function Bm(i,e,t,n,r,s,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=i,d=e+i;u<d;u++){let h;if(h=u,pt(o,h*3,c,l),o.needsUpdate=!0,n(o,h,r,s))return!0}return!1}function Hm(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,r=t.attributes.position,s,o,a,c,l=0,u=i._roots;for(let h=0,f=u.length;h<f;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(h,f,g=!1){let x=h*2;if(Ye(x,a)){let p=tt(h,o),m=ct(x,a),v=1/0,S=1/0,_=1/0,M=-1/0,w=-1/0,E=-1/0;for(let y=3*p,A=3*(p+m);y<A;y++){let C=n[y],R=r.getX(C),P=r.getY(C),D=r.getZ(C);R<v&&(v=R),R>M&&(M=R),P<S&&(S=P),P>w&&(w=P),D<_&&(_=D),D>E&&(E=D)}return c[h+0]!==v||c[h+1]!==S||c[h+2]!==_||c[h+3]!==M||c[h+4]!==w||c[h+5]!==E?(c[h+0]=v,c[h+1]=S,c[h+2]=_,c[h+3]=M,c[h+4]=w,c[h+5]=E,!0):!1}else{let p=$e(h),m=Qe(h,o),v=g,S=!1,_=!1;if(e){if(!v){let C=p/8+f/32,R=m/8+f/32;S=e.has(C),_=e.has(R),v=!S&&!_}}else S=!0,_=!0;let M=v||S,w=v||_,E=!1;M&&(E=d(p,f,v));let y=!1;w&&(y=d(m,f,v));let A=E||y;if(A)for(let C=0;C<3;C++){let R=p+C,P=m+C,D=c[R],B=c[R+3],N=c[P],G=c[P+3];c[h+C]=D<N?D:N,c[h+C+3]=B>G?B:G}return A}}}function zn(i,e,t,n,r){let s,o,a,c,l,u,d=1/t.direction.x,h=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,x=t.origin.y,p=t.origin.z,m=e[i],v=e[i+3],S=e[i+1],_=e[i+3+1],M=e[i+2],w=e[i+3+2];return d>=0?(s=(m-g)*d,o=(v-g)*d):(s=(v-g)*d,o=(m-g)*d),h>=0?(a=(S-x)*h,c=(_-x)*h):(a=(_-x)*h,c=(S-x)*h),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),f>=0?(l=(M-p)*f,u=(w-p)*f):(l=(w-p)*f,u=(M-p)*f),s>u||l>o)?!1:((l>s||s!==s)&&(s=l),(u<o||o!==o)&&(o=u),s<=r&&o>=n)}function km(i,e,t,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,d=n+r;u<d;u++){let h=l?l[u]:u;zs(c,e,t,h,s,o,a)}}function zm(i,e,t,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let d=n,h=n+r;d<h;d++){let f;f=zs(a,e,t,c?c[d]:d,null,s,o),f&&f.distance<l&&(u=f,l=f.distance)}return u}function Vm(i,e,t,n,r,s,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=i,d=e+i;u<d;u++){let h;if(h=t.resolveTriangleIndex(u),pt(o,h*3,c,l),o.needsUpdate=!0,n(o,h,r,s))return!0}return!1}function Gm(i,e,t,n,r,s,o){Je.setBuffer(i._roots[e]),Sd(0,i,t,n,r,s,o),Je.clearBuffer()}function Sd(i,e,t,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Je,u=i*2;if(Ye(u,c)){let h=tt(i,l),f=ct(u,c);Um(e,t,n,h,f,r,s,o)}else{let h=$e(i);zn(h,a,n,s,o)&&Sd(h,e,t,n,r,s,o);let f=Qe(i,l);zn(f,a,n,s,o)&&Sd(f,e,t,n,r,s,o)}}var cM=["x","y","z"];function Wm(i,e,t,n,r,s){Je.setBuffer(i._roots[e]);let o=wd(0,i,t,n,r,s);return Je.clearBuffer(),o}function wd(i,e,t,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=Je,l=i*2;if(Ye(l,a)){let d=tt(i,c),h=ct(l,a);return Om(e,t,n,d,h,r,s)}else{let d=Ns(i,c),h=cM[d],g=n.direction[h]>=0,x,p;g?(x=$e(i),p=Qe(i,c)):(x=Qe(i,c),p=$e(i));let v=zn(x,o,n,r,s)?wd(x,e,t,n,r,s):null;if(v){let M=v.point[h];if(g?M<=o[p+d]:M>=o[p+d+3])return v}let _=zn(p,o,n,r,s)?wd(p,e,t,n,r,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Il=new ze,Vs=new Jt,Gs=new Jt,ea=new Me,qm=new Tt,Ll=new Tt;function Xm(i,e,t,n){Je.setBuffer(i._roots[e]);let r=Td(0,i,t,n);return Je.clearBuffer(),r}function Td(i,e,t,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=Je,c=i*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),qm.set(t.boundingBox.min,t.boundingBox.max,n),r=qm),Ye(c,o)){let u=e.geometry,d=u.index,h=u.attributes.position,f=t.index,g=t.attributes.position,x=tt(i,a),p=ct(c,o);if(ea.copy(n).invert(),t.boundsTree)return ft(i,s,Ll),Ll.matrix.copy(ea),Ll.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Ll.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let S=x*3,_=(p+x)*3;S<_;S+=3)if(pt(Gs,S,d,h),Gs.needsUpdate=!0,v.intersectsTriangle(Gs))return!0;return!1}});{let m=pr(t);for(let v=x*3,S=(p+x)*3;v<S;v+=3){pt(Vs,v,d,h),Vs.a.applyMatrix4(ea),Vs.b.applyMatrix4(ea),Vs.c.applyMatrix4(ea),Vs.needsUpdate=!0;for(let _=0,M=m*3;_<M;_+=3)if(pt(Gs,_,f,g),Gs.needsUpdate=!0,Vs.intersectsTriangle(Gs))return!0}}}else{let u=$e(i),d=Qe(i,a);return ft(u,s,Il),!!(r.intersectsBox(Il)&&Td(u,e,t,n,r)||(ft(d,s,Il),r.intersectsBox(Il)&&Td(d,e,t,n,r)))}}var Dl=new Me,Ed=new Tt,ta=new Tt,lM=new I,uM=new I,hM=new I,dM=new I;function Ym(i,e,t,n={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Ed.set(e.boundingBox.min,e.boundingBox.max,t),Ed.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,d=e.index,h=dn.getPrimitive(),f=dn.getPrimitive(),g=lM,x=uM,p=null,m=null;r&&(p=hM,m=dM);let v=1/0,S=null,_=null;return Dl.copy(t).invert(),ta.matrix.copy(Dl),i.shapecast({boundsTraverseOrder:M=>Ed.distanceToBox(M),intersectsBounds:(M,w,E)=>E<v&&E<o?(w&&(ta.min.copy(M.min),ta.max.copy(M.max),ta.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:y=>ta.distanceToBox(y),intersectsBounds:(y,A,C)=>C<v&&C<o,intersectsRange:(y,A)=>{for(let C=y,R=y+A;C<R;C++){pt(f,3*C,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let P=M,D=M+w;P<D;P++){pt(h,3*P,l,c),h.needsUpdate=!0;let B=h.distanceToTriangle(f,g,p);if(B<v&&(x.copy(g),m&&m.copy(p),v=B,S=P,_=C),B<s)return!0}}}});{let E=pr(e);for(let y=0,A=E;y<A;y++){pt(f,3*y,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let C=M,R=M+w;C<R;C++){pt(h,3*C,l,c),h.needsUpdate=!0;let P=h.distanceToTriangle(f,g,p);if(P<v&&(x.copy(g),m&&m.copy(p),v=P,S=C,_=y),P<s)return!0}}}}}),dn.releasePrimitive(h),dn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=S,r&&(r.point?r.point.copy(m):r.point=m.clone(),r.point.applyMatrix4(Dl),x.applyMatrix4(Dl),r.distance=x.sub(r.point).length(),r.faceIndex=_),n)}function Zm(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,r=t.attributes.position,s,o,a,c,l=0,u=i._roots;for(let h=0,f=u.length;h<f;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(h,f,g=!1){let x=h*2;if(Ye(x,a)){let p=tt(h,o),m=ct(x,a),v=1/0,S=1/0,_=1/0,M=-1/0,w=-1/0,E=-1/0;for(let y=p,A=p+m;y<A;y++){let C=3*i.resolveTriangleIndex(y);for(let R=0;R<3;R++){let P=C+R;P=n?n[P]:P;let D=r.getX(P),B=r.getY(P),N=r.getZ(P);D<v&&(v=D),D>M&&(M=D),B<S&&(S=B),B>w&&(w=B),N<_&&(_=N),N>E&&(E=N)}}return c[h+0]!==v||c[h+1]!==S||c[h+2]!==_||c[h+3]!==M||c[h+4]!==w||c[h+5]!==E?(c[h+0]=v,c[h+1]=S,c[h+2]=_,c[h+3]=M,c[h+4]=w,c[h+5]=E,!0):!1}else{let p=$e(h),m=Qe(h,o),v=g,S=!1,_=!1;if(e){if(!v){let C=p/8+f/32,R=m/8+f/32;S=e.has(C),_=e.has(R),v=!S&&!_}}else S=!0,_=!0;let M=v||S,w=v||_,E=!1;M&&(E=d(p,f,v));let y=!1;w&&(y=d(m,f,v));let A=E||y;if(A)for(let C=0;C<3;C++){let R=p+C,P=m+C,D=c[R],B=c[R+3],N=c[P],G=c[P+3];c[h+C]=D<N?D:N,c[h+C+3]=B>G?B:G}return A}}}function Km(i,e,t,n,r,s,o){Je.setBuffer(i._roots[e]),Ad(0,i,t,n,r,s,o),Je.clearBuffer()}function Ad(i,e,t,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=Je,u=i*2;if(Ye(u,c)){let h=tt(i,l),f=ct(u,c);km(e,t,n,h,f,r,s,o)}else{let h=$e(i);zn(h,a,n,s,o)&&Ad(h,e,t,n,r,s,o);let f=Qe(i,l);zn(f,a,n,s,o)&&Ad(f,e,t,n,r,s,o)}}var fM=["x","y","z"];function Jm(i,e,t,n,r,s){Je.setBuffer(i._roots[e]);let o=Cd(0,i,t,n,r,s);return Je.clearBuffer(),o}function Cd(i,e,t,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=Je,l=i*2;if(Ye(l,a)){let d=tt(i,c),h=ct(l,a);return zm(e,t,n,d,h,r,s)}else{let d=Ns(i,c),h=fM[d],g=n.direction[h]>=0,x,p;g?(x=$e(i),p=Qe(i,c)):(x=Qe(i,c),p=$e(i));let v=zn(x,o,n,r,s)?Cd(x,e,t,n,r,s):null;if(v){let M=v.point[h];if(g?M<=o[p+d]:M>=o[p+d+3])return v}let _=zn(p,o,n,r,s)?Cd(p,e,t,n,r,s):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Nl=new ze,Ws=new Jt,qs=new Jt,na=new Me,jm=new Tt,Fl=new Tt;function $m(i,e,t,n){Je.setBuffer(i._roots[e]);let r=Rd(0,i,t,n);return Je.clearBuffer(),r}function Rd(i,e,t,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=Je,c=i*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),jm.set(t.boundingBox.min,t.boundingBox.max,n),r=jm),Ye(c,o)){let u=e.geometry,d=u.index,h=u.attributes.position,f=t.index,g=t.attributes.position,x=tt(i,a),p=ct(c,o);if(na.copy(n).invert(),t.boundsTree)return ft(i,s,Fl),Fl.matrix.copy(na),Fl.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Fl.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let S=x,_=p+x;S<_;S++)if(pt(qs,3*e.resolveTriangleIndex(S),d,h),qs.needsUpdate=!0,v.intersectsTriangle(qs))return!0;return!1}});{let m=pr(t);for(let v=x,S=p+x;v<S;v++){let _=e.resolveTriangleIndex(v);pt(Ws,3*_,d,h),Ws.a.applyMatrix4(na),Ws.b.applyMatrix4(na),Ws.c.applyMatrix4(na),Ws.needsUpdate=!0;for(let M=0,w=m*3;M<w;M+=3)if(pt(qs,M,f,g),qs.needsUpdate=!0,Ws.intersectsTriangle(qs))return!0}}}else{let u=$e(i),d=Qe(i,a);return ft(u,s,Nl),!!(r.intersectsBox(Nl)&&Rd(u,e,t,n,r)||(ft(d,s,Nl),r.intersectsBox(Nl)&&Rd(d,e,t,n,r)))}}var Ul=new Me,Pd=new Tt,ia=new Tt,pM=new I,mM=new I,gM=new I,_M=new I;function Qm(i,e,t,n={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Pd.set(e.boundingBox.min,e.boundingBox.max,t),Pd.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,d=e.index,h=dn.getPrimitive(),f=dn.getPrimitive(),g=pM,x=mM,p=null,m=null;r&&(p=gM,m=_M);let v=1/0,S=null,_=null;return Ul.copy(t).invert(),ia.matrix.copy(Ul),i.shapecast({boundsTraverseOrder:M=>Pd.distanceToBox(M),intersectsBounds:(M,w,E)=>E<v&&E<o?(w&&(ia.min.copy(M.min),ia.max.copy(M.max),ia.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(e.boundsTree){let E=e.boundsTree;return E.shapecast({boundsTraverseOrder:y=>ia.distanceToBox(y),intersectsBounds:(y,A,C)=>C<v&&C<o,intersectsRange:(y,A)=>{for(let C=y,R=y+A;C<R;C++){let P=E.resolveTriangleIndex(C);pt(f,3*P,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=M,B=M+w;D<B;D++){let N=i.resolveTriangleIndex(D);pt(h,3*N,l,c),h.needsUpdate=!0;let G=h.distanceToTriangle(f,g,p);if(G<v&&(x.copy(g),m&&m.copy(p),v=G,S=D,_=C),G<s)return!0}}}})}else{let E=pr(e);for(let y=0,A=E;y<A;y++){pt(f,3*y,d,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let C=M,R=M+w;C<R;C++){let P=i.resolveTriangleIndex(C);pt(h,3*P,l,c),h.needsUpdate=!0;let D=h.distanceToTriangle(f,g,p);if(D<v&&(x.copy(g),m&&m.copy(p),v=D,S=C,_=y),D<s)return!0}}}}}),dn.releasePrimitive(h),dn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=S,r&&(r.point?r.point.copy(m):r.point=m.clone(),r.point.applyMatrix4(Ul),x.applyMatrix4(Ul),r.distance=x.sub(r.point).length(),r.faceIndex=_),n)}function Id(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var Ol=new Tt,Bl=new Fn,e0=new I,t0=new Me,n0=new I,Ld=["getX","getY","getZ"],Hl=class i extends El{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,s=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=r.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=r,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new i(t,{...n,[Yo]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=t.getIndex();if(l===null){let u=new rt(e.index,1,!1);t.setIndex(u)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a;function c(l){for(let u=0;u<l.length;u++){let d=l[u],h=new Uint32Array(d),f=new Uint16Array(d);for(let g=0,x=d.byteLength/32;g<x;g++){let p=8*g,m=2*p;Ye(m,f)||(h[p+6]=h[p+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,l=(s?s[e]:e)*3,u=l+0,d=l+1,h=l+2;a&&(u=a[u],d=a[d],h=a[h]);for(let f=0;f<3;f++){let g=o[Ld[f]](u),x=o[Ld[f]](d),p=o[Ld[f]](h),m=g;x<m&&(m=x),p<m&&(m=p);let v=g;x>v&&(v=x),p>v&&(v=p),t[n+f]=m,t[n+f+3]=v}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,c=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,u=o.offset||0,d=3;o.isInterleavedBufferAttribute&&(d=o.data.stride);let h=["getX","getY","getZ"],f=n.offset;for(let g=e,x=e+t;g<x;g++){let m=(s?s[g]:g)*3,v=(g-f)*6,S=m+0,_=m+1,M=m+2;a&&(S=a[S],_=a[_],M=a[M]),c||(S=S*d+u,_=_*d+u,M=M*d+u);for(let w=0;w<3;w++){let E,y,A;c?(E=o[h[w]](S),y=o[h[w]](_),A=o[h[w]](M)):(E=l[S+w],y=l[_+w],A=l[M+w]);let C=E;y<C&&(C=y),A<C&&(C=A);let R=E;y>R&&(R=y),A>R&&(R=A);let P=(R-C)/2,D=w*2;n[v+D+0]=C+P,n[v+D+1]=P+(Math.abs(C)+P)*Ls}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;t0.copy(e.matrixWorld).invert(),Bl.copy(t.ray).applyMatrix4(t0),n0.setFromMatrixScale(e.matrixWorld),e0.copy(Bl.direction).multiply(n0);let s=e0.length(),o=t.near/s,a=t.far/s;if(t.firstHitOnly===!0){let c=this.raycastFirst(Bl,r,o,a);c=Id(c,e,t),c&&n.push(c)}else{let c=this.raycast(Bl,r,o,a);for(let l=0,u=c.length;l<u;l++){let d=Id(c[l],e,t);d&&n.push(d)}}return n}refit(e=null){return(this.indirect?Zm:Hm)(this,e)}raycast(e,t=mn,n=0,r=1/0){let s=this._roots,o=[],a=this.indirect?Km:Gm;for(let c=0,l=s.length;c<l;c++)a(this,c,t,e,o,n,r);return o}raycastFirst(e,t=mn,n=0,r=1/0){let s=this._roots,o=null,a=this.indirect?Jm:Wm;for(let c=0,l=s.length;c<l;c++){let u=a(this,c,t,e,n,r);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let n=!1,r=this._roots,s=this.indirect?$m:Xm;for(let o=0,a=r.length;o<a&&(n=s(this,o,e,t),!n);o++);return n}shapecast(e){let t=dn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Vm:Bm});return dn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=dn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);pt(o,x*3,a,c)}:g=>{pt(o,g*3,a,c)},u=dn.getPrimitive(),d=e.geometry.index,h=e.geometry.attributes.position,f=e.indirect?g=>{let x=e.resolveTriangleIndex(g);pt(u,x*3,d,h)}:g=>{pt(u,g*3,d,h)};if(s){if(!(e instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(x,p,m,v,S,_,M,w)=>{for(let E=m,y=m+v;E<y;E++){f(E),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let A=x,C=x+p;A<C;A++)if(l(A),o.needsUpdate=!0,s(o,u,A,E,S,_,M,w))return!0}return!1};if(r){let x=r;r=function(p,m,v,S,_,M,w,E){return x(p,m,v,S,_,M,w,E)?!0:g(p,m,v,S,_,M,w,E)}}else r=g}return super.bvhcast(e,t,{intersectsRanges:r})}intersectsBox(e,t){return Ol.set(e.min,e.max,t),Ol.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ol.intersectsBox(n),intersectsTriangle:n=>Ol.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},s=0,o=1/0){return(this.indirect?Qm:Ym)(this,e,t,n,r,s,o)}closestPointToPoint(e,t={},n=0,r=1/0){return Pm(this,e,t,n,r)}};var XA=parseInt("185")>=166,Xs={Mesh:xt.prototype.raycast,Line:ui.prototype.raycast,LineSegments:$i.prototype.raycast,LineLoop:Qi.prototype.raycast,Points:er.prototype.raycast,BatchedMesh:yo.prototype.raycast},jt=new xt,kl=[];function i0(i,e){if(this.isBatchedMesh)yM.call(this,i,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,i,e);else{let n;if(this instanceof xt)n=Xs.Mesh;else if(this instanceof $i)n=Xs.LineSegments;else if(this instanceof Qi)n=Xs.LineLoop;else if(this instanceof ui)n=Xs.Line;else if(this instanceof er)n=Xs.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,e)}}}function yM(i,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;jt.material=this.material,jt.geometry=this.geometry;let o=jt.geometry.boundsTree,a=jt.geometry.drawRange;jt.geometry.boundingSphere===null&&(jt.geometry.boundingSphere=new Ut);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(jt.geometry.boundsTree=t[u],this.getMatrixAt(c,jt.matrixWorld).premultiply(s),!jt.geometry.boundsTree){this.getBoundingBoxAt(u,jt.geometry.boundingBox),this.getBoundingSphereAt(u,jt.geometry.boundingSphere);let d=r[u];jt.geometry.setDrawRange(d.start,d.count)}jt.raycast(i,kl);for(let d=0,h=kl.length;d<h;d++){let f=kl[d];f.object=this,f.batchId=c,e.push(f)}kl.length=0}jt.geometry.boundsTree=o,jt.geometry.drawRange=a,jt.material=null,jt.geometry=null}else Xs.BatchedMesh.call(this,i,e)}function r0(i={}){let{type:e=Hl}=i;return this.boundsTree=new e(this,i),this.boundsTree}var zl={version:"4.6.0",coordinateSystem:"world-bounds; +Y superior, +Z anterior, +X anatomical left",scope:"Acidentes e regi\xF5es macrosc\xF3picas identific\xE1veis nas malhas de refer\xEAncia. Posicionamento de estudo; n\xE3o delimita fixa\xE7\xF5es completas.",profiles:{Femur:{mirror:!0,landmarks:[{id:"cabeca-do-femur",name:"Cabe\xE7a do f\xEAmur",u:[.544546,.955714,.991902],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput femoris"},{id:"colo-do-femur",name:"Colo do f\xEAmur",u:[.332953,.901429,.816059],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum femoris"},{id:"trocanter-maior",name:"Troc\xE2nter maior",u:[.104656,.895714,.776128],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Trochanter major"},{id:"trocanter-menor",name:"Troc\xE2nter menor",u:[.438749,.804286,.349598],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Trochanter minor"},{id:"linha-intertrocanterica",name:"Linha intertrocant\xE9rica",u:[.24943,.87,.791913],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Linea intertrochanterica"},{id:"crista-intertrocanterica",name:"Crista intertrocant\xE9rica",u:[.299544,.86,.292817],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Crista intertrochanterica"},{id:"tuberosidade-glutea",name:"Tuberosidade gl\xFAtea",u:[.282839,.741429,.462922],type:"surface",viewHint:"back",confidence:"macroscopic region"},{id:"linha-aspera",name:"Linha \xE1spera",u:[.377499,.535714,.567677],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Linea aspera"},{id:"condilo-lateral-do-femur",name:"C\xF4ndilo lateral do f\xEAmur",u:[.40534,.058571,.804744],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus lateralis"},{id:"condilo-medial-do-femur",name:"C\xF4ndilo medial do f\xEAmur",u:[.817389,.052857,.705582],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus medialis"},{id:"epicondilo-lateral-do-femur",name:"Epic\xF4ndilo lateral do f\xEAmur",u:[.327385,.097143,.495891],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus lateralis"},{id:"epicondilo-medial-do-femur",name:"Epic\xF4ndilo medial do f\xEAmur",u:[.889776,.09,.605413],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus medialis"},{id:"fossa-intercondilar-do-femur",name:"Fossa intercondilar do f\xEAmur",u:[.65591,.065714,.270766],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa intercondylaris"},{id:"face-patelar-do-femur",name:"Face patelar do f\xEAmur",u:[.59466,.058571,.745787],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},Tibia:{mirror:!0,landmarks:[{id:"condilo-lateral-da-tibia",name:"C\xF4ndilo lateral da t\xEDbia",u:[.180554,.962857,.80668],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus lateralis"},{id:"condilo-medial-da-tibia",name:"C\xF4ndilo medial da t\xEDbia",u:[.78033,.96,.775921],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus medialis"},{id:"eminencia-intercondilar",name:"Emin\xEAncia intercondilar",u:[.473923,.988571,.508228],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Eminentia intercondylaris"},{id:"tuberosidade-da-tibia",name:"Tuberosidade da t\xEDbia",u:[.337018,.882857,.964731],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas tibiae"},{id:"margem-anterior-da-tibia",name:"Margem anterior da t\xEDbia",u:[.350056,.54,.807524],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo anterior"},{id:"linha-do-musculo-soleo",name:"Linha do m\xFAsculo s\xF3leo",u:[.467404,.848571,.359911],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Linea musculi solei"},{id:"maleolo-medial",name:"Mal\xE9olo medial",u:[.728175,.028571,.55735],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Malleolus medialis"},{id:"incisura-fibular-da-tibia",name:"Incisura fibular da t\xEDbia",u:[.323979,.061429,.081361],type:"surface",viewHint:"back",confidence:"macroscopic region"},{id:"margem-interossea-da-tibia",name:"Margem inter\xF3ssea da t\xEDbia",u:[.323979,.532857,.489397],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Margo interosseus"}]},Fibula:{mirror:!0,landmarks:[{id:"cabeca-da-fibula",name:"Cabe\xE7a da f\xEDbula",u:[.35701,.957143,.988192],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput fibulae"},{id:"apice-da-cabeca-da-fibula",name:"\xC1pice da cabe\xE7a da f\xEDbula",u:[.471402,.991429,.476056],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Apex capitis fibulae"},{id:"colo-da-fibula",name:"Colo da f\xEDbula",u:[.428505,.888571,.679578],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum fibulae"},{id:"maleolo-lateral",name:"Mal\xE9olo lateral",u:[.714484,.058571,.78474],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Malleolus lateralis"}]},Humerus:{mirror:!0,landmarks:[{id:"cabeca-do-umero",name:"Cabe\xE7a do \xFAmero",u:[.804716,.948571,.914768],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput humeri"},{id:"colo-anatomico-do-umero",name:"Colo anat\xF4mico do \xFAmero",u:[.848247,.898571,.782876],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum anatomicum"},{id:"tuberculo-maior",name:"Tub\xE9rculo maior",u:[.587062,.965714,.782899],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberculum majus"},{id:"tuberculo-menor",name:"Tub\xE9rculo menor",u:[.717655,.924286,.973183],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberculum minus"},{id:"sulco-intertubercular",name:"Sulco intertubercular",u:[.643652,.901429,.791759],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Sulcus intertubercularis"},{id:"colo-cirurgico-do-umero",name:"Colo cir\xFArgico do \xFAmero",u:[.678477,.858571,.779836],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum chirurgicum"},{id:"tuberosidade-deltoidea",name:"Tuberosidade deltoidea",u:[.513059,.665714,.699349],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas deltoidea"},{id:"troclea-do-umero",name:"Tr\xF3clea do \xFAmero",u:[.347642,.041429,.580555],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Trochlea humeri"},{id:"capitulo-do-umero",name:"Cap\xEDtulo do \xFAmero",u:[.103869,.062857,.50816],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Capitulum humeri"},{id:"epicondilo-medial-do-umero",name:"Epic\xF4ndilo medial do \xFAmero",u:[.526119,.061429,.460238],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus medialis"},{id:"epicondilo-lateral-do-umero",name:"Epic\xF4ndilo lateral do \xFAmero",u:[.042925,.095714,.274354],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus lateralis"},{id:"fossa-do-olecrano",name:"Fossa do ol\xE9crano",u:[.343289,.082857,.285199],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa olecrani"},{id:"fossa-coronoidea",name:"Fossa coronoidea",u:[.356348,.095714,.420405],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Fossa coronoidea"},{id:"fossa-radial",name:"Fossa radial",u:[.173518,.097143,.324475],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Fossa radialis"}]},Radius:{mirror:!0,landmarks:[{id:"cabeca-do-radio",name:"Cabe\xE7a do r\xE1dio",u:[.812348,.977143,.311953],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput radii"},{id:"colo-do-radio",name:"Colo do r\xE1dio",u:[.773989,.927143,.316674],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum radii"},{id:"tuberosidade-do-radio",name:"Tuberosidade do r\xE1dio",u:[.790428,.872857,.420985],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas radii"},{id:"processo-estiloide-do-radio",name:"Processo estiloide do r\xE1dio",u:[.083537,.022857,.914176],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus styloideus radii"},{id:"tuberculo-dorsal-do-radio",name:"Tub\xE9rculo dorsal do r\xE1dio",u:[.138334,.072857,.70168],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Tuberculum dorsale"},{id:"incisura-ulnar-do-radio",name:"Incisura ulnar do r\xE1dio",u:[.467121,.042857,.982743],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura ulnaris"}]},Ulna:{mirror:!0,landmarks:[{id:"olecrano",name:"Ol\xE9crano",u:[.764682,.962857,.030965],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Olecranon"},{id:"processo-coronoide-da-ulna",name:"Processo coronoide da ulna",u:[.771647,.89,.425052],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus coronoideus"},{id:"incisura-troclear",name:"Incisura troclear",u:[.785578,.93,.202881],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura trochlearis"},{id:"incisura-radial-da-ulna",name:"Incisura radial da ulna",u:[.525259,.878571,.302738],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Incisura radialis"},{id:"tuberosidade-da-ulna",name:"Tuberosidade da ulna",u:[.60448,.817143,.366333],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas ulnae"},{id:"cabeca-da-ulna",name:"Cabe\xE7a da ulna",u:[.130838,.045714,.995745],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput ulnae"},{id:"processo-estiloide-da-ulna",name:"Processo estiloide da ulna",u:[.207457,.011429,.880042],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus styloideus ulnae"}]},Scapula:{mirror:!0,landmarks:[{id:"acromio",name:"Acr\xF4mio",u:[.1,.945584,.69977],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Acromion"},{id:"processo-coracoide",name:"Processo coracoide",u:[.387097,.860923,.975936],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus coracoideus"},{id:"cavidade-glenoidal",name:"Cavidade glenoidal",u:[.256224,.767723,.667742],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Cavitas glenoidalis"},{id:"espinha-da-escapula",name:"Espinha da esc\xE1pula",u:[.512903,.785174,.313161],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Spina scapulae"},{id:"fossa-supraespinal",name:"Fossa supraespinal",u:[.76129,.834188,.328833],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa supraspinata"},{id:"fossa-infraespinal",name:"Fossa infraespinal",u:[.693548,.468809,.175779],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa infraspinata"},{id:"fossa-subescapular",name:"Fossa subescapular",u:[.709677,.5,.208336],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Fossa subscapularis"},{id:"angulo-inferior-da-escapula",name:"\xC2ngulo inferior da esc\xE1pula",u:[.680645,.047732,.130326],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Angulus inferior"},{id:"margem-medial-da-escapula",name:"Margem medial da esc\xE1pula",u:[.932258,.491088,.110173],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo medialis"},{id:"margem-lateral-da-escapula",name:"Margem lateral da esc\xE1pula",u:[.419355,.473265,.465574],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo lateralis"},{id:"angulo-superior-da-escapula",name:"\xC2ngulo superior da esc\xE1pula",u:[.819355,.914393,.327907],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Angulus superior"},{id:"margem-superior-da-escapula",name:"Margem superior da esc\xE1pula",u:[.667742,.834188,.455552],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo superior"}]},Clavicle:{mirror:!0,landmarks:[{id:"extremidade-esternal-da-clavicula",name:"Extremidade esternal da clav\xEDcula",u:[.906452,.410487,.995898],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Extremitas sternalis"},{id:"extremidade-acromial-da-clavicula",name:"Extremidade acromial da clav\xEDcula",u:[.067742,.845266,.267629],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Extremitas acromialis"},{id:"tuberculo-conoide",name:"Tub\xE9rculo conoide",u:[.290323,.639076,.185547],type:"surface",viewHint:"surface",confidence:"regional",latin:"Tuberculum conoideum"},{id:"sulco-do-musculo-subclavio",name:"Sulco do m\xFAsculo subcl\xE1vio",u:[.477419,.579732,.482031],type:"surface",viewHint:"surface",confidence:"regional",latin:"Sulcus musculi subclavii"}]},"Hip bone":{mirror:!0,landmarks:[{id:"crista-iliaca",name:"Crista il\xEDaca",u:[.161997,.968113,.496774],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Crista iliaca"},{id:"espinha-iliaca-anterossuperior",name:"Espinha il\xEDaca anterossuperior",u:[.06557,.736204,.935484],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca anterior superior"},{id:"espinha-iliaca-anteroinferior",name:"Espinha il\xEDaca anteroinferior",u:[.212676,.519326,.774194],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca anterior inferior"},{id:"espinha-iliaca-posterossuperior",name:"Espinha il\xEDaca posterossuperior",u:[.538492,.740498,.090323],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca posterior superior"},{id:"espinha-iliaca-posteroinferior",name:"Espinha il\xEDaca posteroinferior",u:[.579362,.55583,.245161],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca posterior inferior"},{id:"incisura-isquiatica-maior",name:"Incisura isqui\xE1tica maior",u:[.417212,.454907,.367742],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Incisura ischiadica major"},{id:"espinha-isquiatica",name:"Espinha isqui\xE1tica",u:[.644308,.338952,.270968],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina ischiadica"},{id:"tuber-isquiatico",name:"T\xFAber isqui\xE1tico",u:[.50328,.076981,.351613],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"acetabulo",name:"Acet\xE1bulo",u:[.600243,.289564,.509677],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Acetabulum"},{id:"fossa-iliaca",name:"Fossa il\xEDaca",u:[.244942,.693257,.651613],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Fossa iliaca"},{id:"face-auricular-do-ilio",name:"Face auricular do \xEDlio",u:[.684949,.596629,.293548],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Facies auricularis ossis ilium"},{id:"forame-obturador",name:"Forame obturador",u:[.74,.16,.577],type:"opening",viewHint:"surface",confidence:"reviewed"}]},"Body of sternum":{mirror:!1,landmarks:[{id:"articulacao-manubrioesternal",name:"Articula\xE7\xE3o manubrioesternal",u:[.49309,.978571,.359538],type:"surface",viewHint:"front",confidence:"macroscopic region"},{id:"incisura-costal-da-segunda-costela-direita",name:"Incisura costal da segunda costela \u2014 direita",u:[.215115,.912857,.171254],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-terceira-costela-direita",name:"Incisura costal da terceira costela \u2014 direita",u:[.179026,.704286,.381176],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quarta-costela-direita",name:"Incisura costal da quarta costela \u2014 direita",u:[.16236,.477143,.484157],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quinta-costela-direita",name:"Incisura costal da quinta costela \u2014 direita",u:[.017641,.255714,.602981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-sexta-costela-direita",name:"Incisura costal da sexta costela \u2014 direita",u:[.119603,.09,.713883],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-setima-costela-direita",name:"Incisura costal da s\xE9tima costela \u2014 direita",u:[.332969,.02,.804981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-segunda-costela-esquerda",name:"Incisura costal da segunda costela \u2014 esquerda",u:[.784884,.912857,.171254],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-terceira-costela-esquerda",name:"Incisura costal da terceira costela \u2014 esquerda",u:[.820999,.704286,.381176],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quarta-costela-esquerda",name:"Incisura costal da quarta costela \u2014 esquerda",u:[.837598,.477143,.484157],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quinta-costela-esquerda",name:"Incisura costal da quinta costela \u2014 esquerda",u:[.982221,.255714,.602981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-sexta-costela-esquerda",name:"Incisura costal da sexta costela \u2014 esquerda",u:[.880397,.09,.713883],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-setima-costela-esquerda",name:"Incisura costal da s\xE9tima costela \u2014 esquerda",u:[.666989,.02,.804981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"articulacao-xifoesternal",name:"Articula\xE7\xE3o xifoesternal",u:[.48618,.021429,.951068],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},"Manubrium of sternum":{mirror:!1,landmarks:[{id:"incisura-jugular",name:"Incisura jugular",u:[.493548,.915941,.303057],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura jugularis"},{id:"incisura-clavicular-direita",name:"Incisura clavicular direita",u:[.119355,.782976,.354962],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura clavicularis"},{id:"incisura-clavicular-esquerda",name:"Incisura clavicular esquerda",u:[.874194,.772748,.361316],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura clavicularis"},{id:"incisura-da-primeira-costela-direita",name:"Incisura da primeira costela \u2014 direita",u:[.120057,.6342,.141935],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-da-primeira-costela-esquerda",name:"Incisura da primeira costela \u2014 esquerda",u:[.87949,.6342,.141935],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"margem-da-articulacao-manubrioesternal",name:"Margem da articula\xE7\xE3o manubrioesternal",u:[.493548,.111334,.972513],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},"Xiphoid process":{mirror:!1,landmarks:[{id:"base-do-processo-xifoide",name:"Base do processo xifoide",u:[.493548,.932029,.838444],type:"surface",viewHint:"front",confidence:"macroscopic region"},{id:"apice-do-processo-xifoide",name:"\xC1pice do processo xifoide",u:[.496774,.074143,.588907],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},"Atlas (C1)":{mirror:!1,landmarks:[{id:"arco-anterior",name:"Arco anterior",u:[.50003,.38312,.99989],type:"surface",viewHint:"front",confidence:"high"},{id:"arco-posterior",name:"Arco posterior",u:[.47763,.34649,.02869],type:"surface",viewHint:"back",confidence:"high"},{id:"massa-lateral-direito",name:"Massa lateral direita",u:[.20112,.56786,.66413],type:"surface",viewHint:"front",confidence:"high"},{id:"massa-lateral-esquerdo",name:"Massa lateral esquerda",u:[.79888,.56786,.66413],type:"surface",viewHint:"front",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.24771,.84383,.66845],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.75229,.84383,.66845],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.20949,.05481,.67902],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.79051,.05481,.67902],type:"surface",viewHint:"inferior",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.0202,.36494,.71585],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.9798,.36494,.71585],type:"surface",viewHint:"front",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.15354,.42,.65063],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.84503,.42,.65063],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.45,.50904],type:"opening",viewHint:"superior",confidence:"high"}]},"Axis (C2)":{mirror:!1,landmarks:[{id:"dente-do-axis",name:"Dente do \xE1xis",u:[.49997,.92192,.91396],type:"surface",viewHint:"front",confidence:"high"},{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49997,.3377,1],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49997,.14213,.02078],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02033,.2334,.78319],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97967,.2334,.78319],type:"surface",viewHint:"front",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.09539,.5659,.7733],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.90461,.5659,.7733],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.21396,.23439,.54647],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.78604,.23439,.54647],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49927,.47,.54527],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C3":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.52475,.60194,.99669],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49997,.06188,.00287],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00769,.50693,.77299],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99231,.50693,.77299],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.10556,.9422,.61559],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.89444,.9422,.61559],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.16047,.38175,.51758],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.83953,.38175,.51758],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.65,.57282],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.18835,.59,.77713],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.81022,.59,.77713],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C7":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.54129,.2879,.97242],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.51846,.33457,.02486],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01605,.56598,.74944],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98395,.56598,.74944],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.21565,.88413,.7539],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.78435,.88413,.7539],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.25807,.30174,.51231],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.74193,.30174,.51231],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.4993,.45,.64752],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.2056,.56,.77706],type:"opening",viewHint:"superior",confidence:"medium"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.79297,.56,.77706],type:"opening",viewHint:"superior",confidence:"medium"}]},"Vertebra T1":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.26936,.97622],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.16781,.01498],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00482,.78851,.6214],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99518,.78851,.6214],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.30637,.89865,.67786],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.69363,.89865,.67786],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.28479,.3601,.53437],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.71521,.3601,.53437],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.5,.61492],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T7":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49997,.6346,.97957],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.51877,.06518,.07104],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00892,.67533,.22437],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99108,.67533,.22437],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.32833,.95786,.2991],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.67167,.95786,.2991],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.30339,.3325,.29297],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.69661,.3325,.29297],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.62,.39779],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T11":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49996,.77792,.94946],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49996,.08929,.09772],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.05778,.65677,.25063],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.94213,.65677,.25063],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.34248,.86109,.28102],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.65744,.86109,.28102],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.25081,.24639,.32528],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.74919,.24639,.32528],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49927,.62,.40625],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T12":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49995,.6815,.95849],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52802,.10646,.01154],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02554,.62098,.24953],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97436,.62098,.24953],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.27066,.89888,.28926],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.72934,.89888,.28926],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.29102,.19378,.27632],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.70898,.19378,.27632],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.59,.43507],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L1":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.74207,.95489],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5354,.08718,.055],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02617,.65746,.31728],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97383,.65746,.31728],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.26848,.78664,.24892],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.73152,.78664,.24892],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.36157,.23184,.42904],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.63843,.23184,.42904],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.58,.46135],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L5":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.54611,.32996,.93775],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48599,.52012,.02304],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02472,.64646,.4588],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97528,.64646,.4588],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.24122,.91178,.33757],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.75877,.91178,.33757],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.38015,.31586,.48848],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.61985,.31586,.48848],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.52,.39519],type:"opening",viewHint:"superior",confidence:"high"}]},Sacrum:{mirror:!1,landmarks:[{id:"promontorio-sacral",name:"Promont\xF3rio sacral",u:[.50003,.72505,.96989],type:"surface",viewHint:"front",confidence:"high"},{id:"crista-sacral-mediana",name:"Crista sacral mediana",u:[.50003,.51861,.14521],type:"surface",viewHint:"back",confidence:"high"},{id:"apice-do-sacro",name:"\xC1pice do sacro",u:[.50003,.0045,.21002],type:"surface",viewHint:"inferior",confidence:"high"},{id:"asa-do-sacro-direito",name:"Asa do sacro direito",u:[.06514,.8223,.68431],type:"surface",viewHint:"superior",confidence:"high"},{id:"asa-do-sacro-esquerdo",name:"Asa do sacro esquerdo",u:[.93486,.8223,.68431],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-auricular-direito",name:"Face auricular direito",u:[.08344,.66761,.58708],type:"surface",viewHint:"lateral",confidence:"high"},{id:"face-auricular-esquerdo",name:"Face auricular esquerdo",u:[.91656,.66761,.58708],type:"surface",viewHint:"lateral",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.33999,.96937,.62591],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.66001,.96937,.62591],type:"surface",viewHint:"superior",confidence:"high"},{id:"1o-forame-sacral-anterior-direito",name:"1\xBA forame sacral anterior direito",u:[.28,.585,.74],type:"opening",viewHint:"front",confidence:"medium"},{id:"1o-forame-sacral-anterior-esquerdo",name:"1\xBA forame sacral anterior esquerdo",u:[.72,.585,.74],type:"opening",viewHint:"front",confidence:"medium"},{id:"2o-forame-sacral-anterior-direito",name:"2\xBA forame sacral anterior direito",u:[.29,.465,.55],type:"opening",viewHint:"front",confidence:"medium"},{id:"2o-forame-sacral-anterior-esquerdo",name:"2\xBA forame sacral anterior esquerdo",u:[.71,.465,.55],type:"opening",viewHint:"front",confidence:"medium"},{id:"3o-forame-sacral-anterior-direito",name:"3\xBA forame sacral anterior direito",u:[.36,.37,.33],type:"opening",viewHint:"front",confidence:"medium"},{id:"3o-forame-sacral-anterior-esquerdo",name:"3\xBA forame sacral anterior esquerdo",u:[.64,.37,.33],type:"opening",viewHint:"front",confidence:"medium"},{id:"4o-forame-sacral-anterior-direito",name:"4\xBA forame sacral anterior direito",u:[.37,.195,.22],type:"opening",viewHint:"front",confidence:"medium"},{id:"4o-forame-sacral-anterior-esquerdo",name:"4\xBA forame sacral anterior esquerdo",u:[.63,.195,.22],type:"opening",viewHint:"front",confidence:"medium"},{id:"1o-forame-sacral-posterior-direito",name:"1\xBA forame sacral posterior direito",u:[.28,.685,.27],type:"opening",viewHint:"back",confidence:"medium"},{id:"1o-forame-sacral-posterior-esquerdo",name:"1\xBA forame sacral posterior esquerdo",u:[.72,.685,.27],type:"opening",viewHint:"back",confidence:"medium"},{id:"2o-forame-sacral-posterior-direito",name:"2\xBA forame sacral posterior direito",u:[.35,.55,.2],type:"opening",viewHint:"back",confidence:"medium"},{id:"2o-forame-sacral-posterior-esquerdo",name:"2\xBA forame sacral posterior esquerdo",u:[.65,.55,.2],type:"opening",viewHint:"back",confidence:"medium"},{id:"3o-forame-sacral-posterior-direito",name:"3\xBA forame sacral posterior direito",u:[.36,.37,.1],type:"opening",viewHint:"back",confidence:"medium"},{id:"3o-forame-sacral-posterior-esquerdo",name:"3\xBA forame sacral posterior esquerdo",u:[.64,.37,.1],type:"opening",viewHint:"back",confidence:"medium"},{id:"4o-forame-sacral-posterior-direito",name:"4\xBA forame sacral posterior direito",u:[.37,.195,.11],type:"opening",viewHint:"back",confidence:"medium"},{id:"4o-forame-sacral-posterior-esquerdo",name:"4\xBA forame sacral posterior esquerdo",u:[.63,.195,.11],type:"opening",viewHint:"back",confidence:"medium"}]},Coccyx:{mirror:!1,landmarks:[{id:"base-do-coccix",name:"Base do c\xF3ccix",u:[.50003,.99914,.58922],type:"surface",viewHint:"superior",confidence:"high"},{id:"apice-do-coccix",name:"\xC1pice do c\xF3ccix",u:[.50003,.03098,.85951],type:"surface",viewHint:"inferior",confidence:"high"}]},"First rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.97156,.84086,.09772],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.87088,.8529,.06387],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.62845,.98886,.03467],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0822,.42522,.45122],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.36493,.07268,.98041],type:"surface",viewHint:"front",confidence:"high"}]},"Second rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99244,.87853,.1001],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.84191,.88441,.04718],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.72215,.96077,.02472],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.50277,.84856,.03632],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0784,.50105,.43905],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.09629,.42581,.43966],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.67737,.0749,.98234],type:"surface",viewHint:"front",confidence:"high"}]},"Third rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99251,.9334,.13093],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.88653,.93725,.07227],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.76917,.97646,.03131],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.45897,.86141,.04065],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0468,.51153,.47867],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.07964,.49659,.41085],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.58337,.08669,.97326],type:"surface",viewHint:"front",confidence:"high"}]},"Eighth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99927,.94378,.20118],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86084,.87215,.10583],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.72637,.84418,.03614],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.48995,.7436,.06855],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.08453,.41854,.39773],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.19699,.55026,.2035],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.14267,.07346,.99402],type:"surface",viewHint:"front",confidence:"high"}]},"Eleventh rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99152,.9505,.44282],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.26162,.43997,.36023],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.61899,.73143,.08249],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.05691,.06336,.9728],type:"surface",viewHint:"front",confidence:"high"}]},"Twelfth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.9211,.94873,.96009],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.39411,.47909,.15856],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.04553,.09034,.67609],type:"surface",viewHint:"front",confidence:"high"}]},"Vertebra C4":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.46256,.99601],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48941,.07502,.00459],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03076,.46991,.76417],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96924,.46991,.76417],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.57,.56775],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.1931,.49,.794],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.80547,.49,.79401],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C5":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.45765,.99894],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.23149,.07913],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01813,.40082,.77722],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98187,.40082,.77722],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.46,.6261],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.19246,.45,.79175],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.80611,.45,.79175],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C6":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.33955,.98596],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50805,.28194,.02234],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00913,.34445,.78514],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99087,.34445,.78514],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.4993,.48,.65039],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.15805,.43,.81103],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.84049,.43,.81097],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T2":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.27556,.9679],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.11415,.00873],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.0218,.75991,.55492],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.9782,.75991,.55492],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.51,.58869],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T3":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.4304,.99695],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.51811,.1194,.01386],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01008,.72635,.47662],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98992,.72631,.47659],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49928,.56,.57427],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T4":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.43633,.98682],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.08399,.00714],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.0243,.70021,.44539],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97568,.70021,.44539],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.62,.53684],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T5":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.52144,.97551],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.09984,0],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00268,.70646,.29378],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99732,.70646,.29378],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.61,.47717],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T6":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.61786,.9841],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.53165,.0616,.03506],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03314,.70268,.26475],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96686,.70268,.26475],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.64,.44162],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T8":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.76578,.95624],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52272,.05691,.05219],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02987,.70155,.2477],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97013,.70155,.2477],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.62,.41711],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T9":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.74898,.95269],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.07992,.10242],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[0,.61605,.22249],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[1,.61605,.22249],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.6,.40841],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T10":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.71288,.96075],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.08107,.08967],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03058,.6366,.2184],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96942,.6366,.2184],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.64,.40757],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L2":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.61698,.96355],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.46585,.08519,.10608],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03375,.68241,.33904],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96625,.68241,.33904],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.58,.46391],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L3":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49997,.53224,.98999],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52644,.15878,.01691],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02616,.72675,.36983],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97378,.72675,.36983],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49914,.58,.48501],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L4":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.33182,.95594],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52072,.28028,.07097],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01093,.65884,.41583],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98907,.65884,.41583],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.6,.44519],type:"opening",viewHint:"superior",confidence:"high"}]},"Seventh rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.96068,.95553,.19539],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86929,.90869,.08619],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.77418,.89671,.06989],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.48096,.75708,.06073],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0697,.35274,.5007],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.24248,.07953,.98673],type:"surface",viewHint:"front",confidence:"high"}]},"Ninth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.96548,.94757,.34485],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.88182,.90386,.24086],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.76742,.81481,.08718],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.46466,.68052,.01752],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.06912,.32271,.46328],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.05095,.06318,.98133],type:"surface",viewHint:"front",confidence:"high"}]},"Tenth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.95493,.95139,.38307],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86225,.8954,.258],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.78279,.83562,.10714],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.44697,.68739,.03638],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.07413,.35904,.47],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.05189,.05824,.98364],type:"surface",viewHint:"front",confidence:"high"}]},"Fourth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.98156,.93405,.16133],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86229,.94786,.08045],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.79873,.98061,.03552],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.4851,.89581,.01813],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.05656,.52147,.44412],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.51915,.09365,.99591],type:"surface",viewHint:"front",confidence:"high"}]},"Fifth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.97163,.93817,.19313],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.89719,.93991,.10474],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.80708,.95698,.05542],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.48357,.82891,.06415],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.05828,.39822,.48355],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.41113,.09293,.99042],type:"surface",viewHint:"front",confidence:"high"}]},"Sixth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.98541,.93675,.1584],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.87477,.90046,.094],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.78311,.92673,.06183],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.51572,.7718,.05738],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.04982,.37855,.49179],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.35332,.0877,.99524],type:"surface",viewHint:"front",confidence:"high"}]},"Ethmoid bone":{mirror:!1,landmarks:[{id:"crista-galli",name:"Crista galli",u:[.5,.91,.7997],type:"surface",viewHint:"front",confidence:"high"},{id:"perpendicular-plate",name:"L\xE2mina perpendicular",u:[.5324,.25,.45],type:"surface",viewHint:"right",confidence:"high"},{id:"cribriform-plate-r",name:"L\xE2mina crivosa direita",u:[.4,.7661,.65],type:"surface",viewHint:"top",confidence:"high"},{id:"cribriform-plate-l",name:"L\xE2mina crivosa esquerda",u:[.6,.7662,.65],type:"surface",viewHint:"top",confidence:"high"}]},"Frontal bone":{mirror:!1,landmarks:[{id:"squama",name:"Escama frontal",u:[.5,.6,.9019],type:"surface",viewHint:"front",confidence:"high"},{id:"glabella",name:"Glabela",u:[.5,.15,.9586],type:"surface",viewHint:"front",confidence:"high"},{id:"supraorbital-margin-r",name:"Margem supraorbital direita",u:[.25,.2,.8761],type:"surface",viewHint:"front",confidence:"high"},{id:"supraorbital-margin-l",name:"Margem supraorbital esquerda",u:[.75,.2,.8761],type:"surface",viewHint:"front",confidence:"high"},{id:"orbital-part-r",name:"Parte orbital direita",u:[.28,.1922,.53],type:"surface",viewHint:"bottom",confidence:"high"},{id:"orbital-part-l",name:"Parte orbital esquerda",u:[.72,.1922,.53],type:"surface",viewHint:"bottom",confidence:"high"}]},Maxilla:{mirror:!0,landmarks:[{id:"frontal-process",name:"Processo frontal da maxila",u:[.81,.83,.7816],type:"surface",viewHint:"front",confidence:"high"},{id:"zygomatic-process",name:"Processo zigom\xE1tico da maxila",u:[.17,.46,.443],type:"surface",viewHint:"front",confidence:"high"},{id:"alveolar-process",name:"Processo alveolar da maxila",u:[.62,.075,.7108],type:"surface",viewHint:"front",confidence:"high"},{id:"palatine-process",name:"Processo palatino da maxila",u:[.86,.1515,.53],type:"surface",viewHint:"bottom",confidence:"high"},{id:"orbital-surface",name:"Face orbital da maxila",u:[.47,.5351,.47],type:"surface",viewHint:"top",confidence:"high"},{id:"infraorbital-foramen",name:"Forame infraorbital",u:[.409,.418,.59],type:"opening",viewHint:"front",confidence:"high"}]},"Nasal bone":{mirror:!0,landmarks:[{id:"external-face",name:"Face externa do osso nasal",u:[.63,.55,.547],type:"surface",viewHint:"front",confidence:"high"}]},"Occipital bone":{mirror:!1,landmarks:[{id:"squama",name:"Escama occipital",u:[.5,.67,9e-4],type:"surface",viewHint:"back",confidence:"high"},{id:"external-protuberance",name:"Protuber\xE2ncia occipital externa",u:[.5,.36,.0608],type:"surface",viewHint:"back",confidence:"high"},{id:"condyle-r",name:"C\xF4ndilo occipital direito",u:[.34,.0121,.68],type:"surface",viewHint:"bottom",confidence:"high"},{id:"condyle-l",name:"C\xF4ndilo occipital esquerdo",u:[.66,.0121,.68],type:"surface",viewHint:"bottom",confidence:"high"},{id:"foramen-magnum",name:"Forame magno",u:[.5,.12,.67],type:"opening",viewHint:"front",confidence:"high"},{id:"basilar-part",name:"Parte basilar",u:[.5,.1775,.94],type:"surface",viewHint:"bottom",confidence:"high"}]},"Palatine bone":{mirror:!0,landmarks:[{id:"horizontal-plate",name:"L\xE2mina horizontal",u:[.77,.1215,.7],type:"surface",viewHint:"bottom",confidence:"high"},{id:"perpendicular-plate",name:"L\xE2mina perpendicular",u:[.5505,.48,.56],type:"surface",viewHint:"left",confidence:"high"}]},"Sphenoid bone":{mirror:!1,landmarks:[{id:"body",name:"Corpo do esfenoide",u:[.5,.63,.7388],type:"surface",viewHint:"front",confidence:"high"},{id:"greater-wing-r",name:"Asa maior direita",u:[.16,.66,.8877],type:"surface",viewHint:"front",confidence:"high"},{id:"greater-wing-l",name:"Asa maior esquerda",u:[.84,.66,.8877],type:"surface",viewHint:"front",confidence:"high"},{id:"lesser-wing-r",name:"Asa menor direita",u:[.31,.8292,.69],type:"surface",viewHint:"top",confidence:"high"},{id:"lesser-wing-l",name:"Asa menor esquerda",u:[.69,.8292,.69],type:"surface",viewHint:"top",confidence:"high"},{id:"sella-turcica",name:"Sela t\xFArcica",u:[.5,.7548,.43],type:"surface",viewHint:"top",confidence:"high"},{id:"lateral-pterygoid-r",name:"L\xE2mina lateral do processo pterig\xF3ideo direito",u:[.29,.18,.6],type:"surface",viewHint:"front",confidence:"high"},{id:"lateral-pterygoid-l",name:"L\xE2mina lateral do processo pterig\xF3ideo esquerdo",u:[.71,.18,.6],type:"surface",viewHint:"front",confidence:"high"},{id:"medial-pterygoid-r",name:"L\xE2mina medial do processo pterig\xF3ideo direito",u:[.375,.16,.6434],type:"surface",viewHint:"front",confidence:"high"},{id:"medial-pterygoid-l",name:"L\xE2mina medial do processo pterig\xF3ideo esquerdo",u:[.625,.16,.6434],type:"surface",viewHint:"front",confidence:"high"}]},"Temporal bone":{mirror:!0,landmarks:[{id:"squamous-part",name:"Parte escamosa",u:[.1909,.76,.68],type:"surface",viewHint:"right",confidence:"high"},{id:"mastoid-process",name:"Processo mastoide",u:[.339,.22,.24],type:"surface",viewHint:"right",confidence:"high"},{id:"styloid-process",name:"Processo estiloide",u:[.5114,.1,.53],type:"surface",viewHint:"right",confidence:"high"},{id:"zygomatic-process",name:"Processo zigom\xE1tico",u:[.1568,.37,.83],type:"surface",viewHint:"right",confidence:"high"},{id:"petrous-part",name:"Parte petrosa",u:[.6097,.48,.37],type:"surface",viewHint:"left",confidence:"high"},{id:"external-acoustic-meatus",name:"Meato ac\xFAstico externo",u:[.25,.415,.475],type:"opening",viewHint:"front",confidence:"high"}]},"Zygomatic bone":{mirror:!0,landmarks:[{id:"frontal-process",name:"Processo frontal do zigom\xE1tico",u:[.38,.85,.7562],type:"surface",viewHint:"front",confidence:"high"},{id:"temporal-process",name:"Processo temporal do zigom\xE1tico",u:[.0099,.34,.14],type:"surface",viewHint:"right",confidence:"high"},{id:"maxillary-process",name:"Processo maxilar do zigom\xE1tico",u:[.86,.285,.977],type:"surface",viewHint:"front",confidence:"high"},{id:"lateral-face",name:"Face lateral do zigom\xE1tico",u:[.334,.29,.6],type:"surface",viewHint:"right",confidence:"high"}]},"Hyoid bone":{mirror:!1,landmarks:[{id:"body",name:"Corpo do hioide",u:[.5,.24,.9588],type:"surface",viewHint:"front",confidence:"high"},{id:"greater-horn-r",name:"Corno maior direito",u:[.06,.9177,.16],type:"surface",viewHint:"top",confidence:"high"},{id:"greater-horn-l",name:"Corno maior esquerdo",u:[.94,.9177,.16],type:"surface",viewHint:"top",confidence:"high"},{id:"lesser-horn-r",name:"Corno menor direito",u:[.18,.59,.8536],type:"surface",viewHint:"front",confidence:"high"},{id:"lesser-horn-l",name:"Corno menor esquerdo",u:[.82,.59,.8536],type:"surface",viewHint:"front",confidence:"high"}]},Mandible:{mirror:!1,landmarks:[{id:"body",name:"Corpo da mand\xEDbula",u:[.35,.13,.8747],type:"surface",viewHint:"front",confidence:"high"},{id:"mental-protuberance",name:"Protuber\xE2ncia mentual",u:[.5,.06,.9724],type:"surface",viewHint:"front",confidence:"high"},{id:"ramus-r",name:"Ramo direito",u:[.0743,.55,.3],type:"surface",viewHint:"right",confidence:"high"},{id:"angle-r",name:"\xC2ngulo da mand\xEDbula direito",u:[.1323,.35,.14],type:"surface",viewHint:"right",confidence:"high"},{id:"condyle-r",name:"Cabe\xE7a da mand\xEDbula direita",u:[.0184,.94,.07],type:"surface",viewHint:"right",confidence:"high"},{id:"coronoid-r",name:"Processo coronoide direito",u:[.0789,.79,.51],type:"surface",viewHint:"right",confidence:"high"},{id:"alveolar-part",name:"Parte alveolar da mand\xEDbula",u:[.39,.265,.9647],type:"surface",viewHint:"front",confidence:"high"},{id:"ramus-l",name:"Ramo esquerdo",u:[.9257,.55,.3],type:"surface",viewHint:"right",confidence:"high"},{id:"angle-l",name:"\xC2ngulo da mand\xEDbula esquerdo",u:[.8677,.35,.14],type:"surface",viewHint:"right",confidence:"high"},{id:"condyle-l",name:"Cabe\xE7a da mand\xEDbula esquerda",u:[.9816,.94,.07],type:"surface",viewHint:"right",confidence:"high"},{id:"coronoid-l",name:"Processo coronoide esquerdo",u:[.9211,.79,.51],type:"surface",viewHint:"right",confidence:"high"},{id:"mental-foramen-r",name:"Forame mentual direito",u:[.29,.172,.815],type:"opening",viewHint:"front",confidence:"high"},{id:"mental-foramen-l",name:"Forame mentual esquerdo",u:[.71,.172,.815],type:"opening",viewHint:"front",confidence:"high"}]},Incus:{mirror:!0,landmarks:[{id:"body",name:"Corpo da bigorna",u:[.35,.75,.8721],type:"surface",viewHint:"front",confidence:"high"},{id:"short-crus",name:"Ramo curto da bigorna",u:[.2425,.54,.1],type:"surface",viewHint:"right",confidence:"high"},{id:"long-crus",name:"Ramo longo da bigorna",u:[.75,.25,.8424],type:"surface",viewHint:"front",confidence:"high"},{id:"lenticular-process",name:"Processo lenticular da bigorna",u:[.87,.07,.9358],type:"surface",viewHint:"front",confidence:"high"}]},Malleus:{mirror:!0,landmarks:[{id:"head",name:"Cabe\xE7a do martelo",u:[.43,.81,.7834],type:"surface",viewHint:"front",confidence:"high"},{id:"neck",name:"Colo do martelo",u:[.34,.445,.6154],type:"surface",viewHint:"front",confidence:"high"},{id:"manubrium",name:"Man\xFAbrio do martelo",u:[.76,.16,.7613],type:"surface",viewHint:"front",confidence:"high"},{id:"lateral-process",name:"Processo lateral do martelo",u:[.1,.35,.4448],type:"surface",viewHint:"front",confidence:"high"}]},Stapes:{mirror:!0,landmarks:[{id:"head",name:"Cabe\xE7a do estribo",u:[.095,.15,.4059],type:"surface",viewHint:"front",confidence:"high"},{id:"base",name:"Base do estribo",u:[.8942,.68,.5],type:"surface",viewHint:"left",confidence:"high"},{id:"anterior-crus",name:"Ramo anterior do estribo",u:[.49,.4439,.74],type:"surface",viewHint:"top",confidence:"high"},{id:"posterior-crus",name:"Ramo posterior do estribo",u:[.49,.2674,.13],type:"surface",viewHint:"top",confidence:"high"}]},"Inferior nasal concha bone":{mirror:!0,landmarks:[{id:"medial-face",name:"Face medial da concha nasal inferior",u:[.8793,.43,.48],type:"surface",viewHint:"left",confidence:"high"}]},"Lacrimal bone":{mirror:!0,landmarks:[{id:"orbital-face",name:"Face orbital do osso lacrimal",u:[.3477,.59,.31],type:"surface",viewHint:"right",confidence:"high"}]},"Parietal bone":{mirror:!0,landmarks:[{id:"external-face",name:"Face externa do parietal",u:[.0485,.62,.5],type:"surface",viewHint:"right",confidence:"high"},{id:"frontal-angle",name:"\xC2ngulo frontal do parietal",u:[.935,.9108,.892],type:"surface",viewHint:"top",confidence:"high"},{id:"occipital-angle",name:"\xC2ngulo occipital do parietal",u:[.965,.7683,.147],type:"surface",viewHint:"top",confidence:"high"},{id:"sphenoidal-angle",name:"\xC2ngulo esfenoidal do parietal",u:[.1631,.29,.94],type:"surface",viewHint:"right",confidence:"high"}]},Vomer:{mirror:!1,landmarks:[{id:"lamina",name:"L\xE2mina do v\xF4mer",u:[.3464,.36,.45],type:"surface",viewHint:"right",confidence:"high"}]},Patella:{mirror:!0,landmarks:[{id:"base-da-patela",name:"Base da patela",u:[.5,.98,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"apice-da-patela",name:"\xC1pice da patela",u:[.4,.02,.4],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-anterior",name:"Face anterior",u:[.5,.5,.98],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-posterior",name:"Face articular posterior",u:[.5,.55,.02],type:"surface",viewHint:"back",confidence:"regional"}]},Calcaneus:{mirror:!0,landmarks:[{id:"tuberosidade-do-calcaneo",name:"Tuberosidade do calc\xE2neo",u:[.55,.4,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"sustentaculo-do-talus",name:"Sustent\xE1culo do t\xE1lus",u:[.97,.79,.67],type:"surface",viewHint:"medial",confidence:"regional"},{id:"face-articular-posterior-para-o-talus",name:"Face articular posterior para o t\xE1lus",u:[.45,.96,.62],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-articular-para-o-cuboide",name:"Face articular para o cuboide",u:[.5,.64,.97],type:"surface",viewHint:"front",confidence:"regional"}]},Talus:{mirror:!0,landmarks:[{id:"cabeca-do-talus",name:"Cabe\xE7a do t\xE1lus",u:[.45,.45,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"colo-do-talus",name:"Colo do t\xE1lus",u:[.5,.6,.8],type:"surface",viewHint:"superior",confidence:"regional"},{id:"troclea-do-talus",name:"Tr\xF3clea do t\xE1lus",u:[.5,.98,.4],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-maleolar-lateral",name:"Face maleolar lateral",u:[.02,.6,.4],type:"surface",viewHint:"lateral",confidence:"regional"},{id:"face-maleolar-medial",name:"Face maleolar medial",u:[.98,.5,.4],type:"surface",viewHint:"medial",confidence:"regional"}]},"Navicular bone":{mirror:!0,landmarks:[{id:"tuberosidade-do-navicular",name:"Tuberosidade do navicular",u:[.97,.26,.48],type:"surface",viewHint:"medial",confidence:"regional"},{id:"face-articular-para-o-talus",name:"Face articular para o t\xE1lus",u:[.55,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"faces-articulares-distais",name:"Faces articulares distais",u:[.4,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Cuboid bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-calcaneo",name:"Face articular para o calc\xE2neo",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"faces-articulares-para-os-metatarsais",name:"Faces articulares para os metatarsais",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-plantar-do-cuboide",name:"Face plantar do cuboide",u:[.5,.03,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Medial cuneiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-navicular",name:"Face articular para o navicular",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"face-articular-para-o-i-metatarsal",name:"Face articular para o I metatarsal",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Intermediate cuneiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-navicular",name:"Face articular para o navicular",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"face-articular-para-o-ii-metatarsal",name:"Face articular para o II metatarsal",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Lateral cuneiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-navicular",name:"Face articular para o navicular",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"face-articular-para-o-iii-metatarsal",name:"Face articular para o III metatarsal",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Scaphoid bone":{mirror:!0,landmarks:[{id:"tuberculo-do-escafoide",name:"Tub\xE9rculo do escafoide",u:[.28,.14,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-proximal",name:"Face articular proximal",u:[.6,.96,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"faces-articulares-distais",name:"Faces articulares distais",u:[.5,.27,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Lunate bone":{mirror:!0,landmarks:[{id:"face-articular-proximal",name:"Face articular proximal",u:[.5,.97,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-articular-distal",name:"Face articular distal",u:[.5,.05,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Triquetrum bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-pisiforme",name:"Face articular para o pisiforme",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-proximal",name:"Face articular proximal",u:[.5,.97,.5],type:"surface",viewHint:"superior",confidence:"regional"}]},"Pisiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-piramidal",name:"Face articular para o piramidal",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"}]},"Trapezium bone":{mirror:!0,landmarks:[{id:"tuberculo-do-trapezio",name:"Tub\xE9rculo do trap\xE9zio",u:[.5,.28,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-para-o-i-metacarpal",name:"Face articular para o I metacarpal",u:[.5,.04,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Trapezoid bone":{mirror:!0,landmarks:[{id:"face-articular-proximal",name:"Face articular proximal",u:[.5,.97,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-articular-para-o-ii-metacarpal",name:"Face articular para o II metacarpal",u:[.5,.03,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Capitate bone":{mirror:!0,landmarks:[{id:"cabeca-do-capitato",name:"Cabe\xE7a do capitato",u:[.5,.94,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"colo-do-capitato",name:"Colo do capitato",u:[.5,.66,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"corpo-do-capitato",name:"Corpo do capitato",u:[.5,.27,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Hamate bone":{mirror:!0,landmarks:[{id:"hamulo-do-hamato",name:"H\xE2mulo do hamato",u:[.5,.53,.98],type:"surface",viewHint:"front",confidence:"regional"},{id:"corpo-do-hamato",name:"Corpo do hamato",u:[.5,.65,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"faces-articulares-distais",name:"Faces articulares distais",u:[.5,.03,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]}},overrides:{VH_F_cervical_vertebra_1:{mirror:!1,landmarks:[{id:"arco-anterior-do-atlas",name:"Arco anterior do atlas",u:[.53,.762158,.94],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"arco-posterior-do-atlas",name:"Arco posterior do atlas",u:[.5,.38,.006375],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"massa-lateral-direita-do-atlas",name:"Massa lateral direita do atlas",u:[.25,.682604,.55],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"massa-lateral-esquerda-do-atlas",name:"Massa lateral esquerda do atlas",u:[.8,.711063,.55],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-direito-do-atlas",name:"Processo transverso direito do atlas",u:[.055,.38,.780576],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo-do-atlas",name:"Processo transverso esquerdo do atlas",u:[.95,.37,.689315],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_2:{mirror:!1,landmarks:[{id:"dente-do-axis",name:"Dente do \xE1xis",u:[.52,.82,.880586],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"corpo-do-axis",name:"Corpo do \xE1xis",u:[.53,.25,.992146],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso-do-axis",name:"Processo espinhoso do \xE1xis",u:[.53,.24,.01152],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito-do-axis",name:"Processo transverso direito do \xE1xis",u:[.055,.18,.805814],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo-do-axis",name:"Processo transverso esquerdo do \xE1xis",u:[.945,.19,.744875],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_3:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.52,.35,.971647],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.47,.59,.001842],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.15,.591036,.86],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.84,.739222,.8],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_4:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49,.35,.988294],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.58,312e-6],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.15,.48525,.85],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.85,.573242,.8],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_5:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49,.28,.951126],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49,.66,.044144],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.14,.380758,.87],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.87,.512899,.82],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_6:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.53,.3,.980543],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.66,.088451],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.15,.379958,.85],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.84,.438637,.84],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_7:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.32,.985706],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48,.73,46e-5],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.22,.502389,.84],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.83,.5173,.8],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_1:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.25,.963117],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.53,.56,.00877],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.07,.72,.730164],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.79,.678309],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_2:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.25,.959966],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.58,.004666],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.78,.59457],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.8,.507786],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_3:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.27,.956122],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.49,.008897],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.7,.447909],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.76,.434161],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_4:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.47,.95276],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.12,.009559],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.79,.440398],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.82,.375308],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_5:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.52,.47,.958974],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.505,.12,.002218],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.74,.371269],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.75,.332555],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_6:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.54,.939056],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49,.12,409e-6],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.72,.345163],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.71,.332278],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_7:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.6,.98335],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49,.1,.001174],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.7,.35332],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.75,.319103],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_8:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.6,.986564],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.54,.09,.020826],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.71,.357957],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.72,.318611],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_9:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.59,.980788],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.54,.08,.009265],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.68,.3062],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.925,.67,.330781],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_10:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.52,.961542],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.525,.125,274e-6],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.69,.362191],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.7,.367685],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_11:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.49,.982014],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.535,.17,.003523],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.64,.398832],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.64,.380272],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_12:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49,.47,.972939],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.515,.25,.001216],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.94,.59,.412751],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_1:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.57,.959032],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.525,.4,.010003],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.53,.478657],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.6,.40807],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_2:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.64,.893263],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.505,.42,.005533],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.64,.393615],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.68,.335805],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_3:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.68,.940483],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.515,.47,.015108],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.7,.402294],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.7,.338708],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_4:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.6,.955329],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.36,.018766],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.625,.455788],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.64,.409041],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_5:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.49,.968392],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48,.35,.005168],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.61,.475433],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.585,.436856],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_6:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.4,.97261],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.505,.46,.025427],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.59,.569709],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.59,.529878],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_sacrum:{mirror:!1,landmarks:[{id:"promontorio-do-sacro",name:"Promont\xF3rio do sacro",u:[.51,.67,.953358],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"crista-sacral-mediana",name:"Crista sacral mediana",u:[.49,.66,.206404],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"apice-do-sacro",name:"\xC1pice do sacro",u:[.49,.035,.127938],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"forame-sacral-anterior-direito-abertura-inferior",name:"Forame sacral anterior direito \u2014 abertura inferior",u:[.335,.23,.174747],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"forame-sacral-anterior-esquerdo-abertura-inferior",name:"Forame sacral anterior esquerdo \u2014 abertura inferior",u:[.65,.23,.190423],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_coccyx:{mirror:!1,landmarks:[{id:"base-do-coccix",name:"Base do c\xF3ccix",u:[.54,.85,.384556],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"apice-do-coccix",name:"\xC1pice do c\xF3ccix",u:[.48,.08,.949446],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_ilium_compact_bone_R:{mirror:!1,landmarks:[{id:"crista-iliaca-direita",name:"Crista il\xEDaca direita",u:[.271287,.98,.5],type:"surface",viewHint:"right",confidence:"reviewed-female"},{id:"espinha-iliaca-anterossuperior-direita",name:"Espinha il\xEDaca anterossuperior direita",u:[.121312,.43,.98],type:"surface",viewHint:"right",confidence:"reviewed-female"},{id:"fossa-iliaca-direita",name:"Fossa il\xEDaca direita",u:[.276936,.65,.69],type:"surface",viewHint:"left",confidence:"reviewed-female"},{id:"face-auricular-do-ilio-direito",name:"Face auricular do \xEDlio direito",u:[.861236,.515,.29],type:"surface",viewHint:"left",confidence:"reviewed-female"}]},VH_F_ilium_compact_bone_L:{mirror:!1,landmarks:[{id:"crista-iliaca-esquerda",name:"Crista il\xEDaca esquerda",u:[.781607,.98,.49],type:"surface",viewHint:"left",confidence:"reviewed-female"},{id:"espinha-iliaca-anterossuperior-esquerda",name:"Espinha il\xEDaca anterossuperior esquerda",u:[.801434,.43,.98],type:"surface",viewHint:"left",confidence:"reviewed-female"},{id:"fossa-iliaca-esquerda",name:"Fossa il\xEDaca esquerda",u:[.722261,.63,.7],type:"surface",viewHint:"right",confidence:"reviewed-female"},{id:"face-auricular-do-ilio-esquerdo",name:"Face auricular do \xEDlio esquerdo",u:[.144741,.505,.29],type:"surface",viewHint:"right",confidence:"reviewed-female"}]},VH_F_ischium_compact_bone_R:{mirror:!1,landmarks:[{id:"tuberosidade-isquiatica-direita",name:"Tuberosidade isqui\xE1tica direita",u:[.615,.17,.172056],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"espinha-isquiatica-direita",name:"Espinha isqui\xE1tica direita",u:[.675,.72,.062075],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"ramo-do-isquio-direito",name:"Ramo do \xEDsquio direito",u:[.85,.155,.823591],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"corpo-do-isquio-direito",name:"Corpo do \xEDsquio direito",u:[.35,.72,.63121],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_ischium_compact_bone_L:{mirror:!1,landmarks:[{id:"tuberosidade-isquiatica-esquerda",name:"Tuberosidade isqui\xE1tica esquerda",u:[.375,.165,.185428],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"espinha-isquiatica-esquerda",name:"Espinha isqui\xE1tica esquerda",u:[.29,.715,.089561],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"ramo-do-isquio-esquerdo",name:"Ramo do \xEDsquio esquerdo",u:[.15,.16,.895541],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"corpo-do-isquio-esquerdo",name:"Corpo do \xEDsquio esquerdo",u:[.65,.72,.666508],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_pubis_compact_bone_R:{mirror:!1,landmarks:[{id:"corpo-do-pubis-direito",name:"Corpo do p\xFAbis direito",u:[.865,.29,.901489],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-superior-do-pubis-direito",name:"Ramo superior do p\xFAbis direito",u:[.5,.535,.766697],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-inferior-do-pubis-direito",name:"Ramo inferior do p\xFAbis direito",u:[.635,.12,.347075],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"face-sinfisial-do-pubis-direito",name:"Face sinfisial do p\xFAbis direito",u:[.970212,.3,.85],type:"surface",viewHint:"left",confidence:"reviewed-female"}]},VH_F_pubis_compact_bone_L:{mirror:!1,landmarks:[{id:"corpo-do-pubis-esquerdo",name:"Corpo do p\xFAbis esquerdo",u:[.13,.285,.927904],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-superior-do-pubis-esquerdo",name:"Ramo superior do p\xFAbis esquerdo",u:[.5,.54,.794565],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-inferior-do-pubis-esquerdo",name:"Ramo inferior do p\xFAbis esquerdo",u:[.365,.115,.383165],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"face-sinfisial-do-pubis-esquerdo",name:"Face sinfisial do p\xFAbis esquerdo",u:[.036792,.315,.86],type:"surface",viewHint:"right",confidence:"reviewed-female"}]}},families:[{pattern:"^Distal phalanx of .*finger of (hand|foot)$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Tuberosidade da falange distal",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]},{pattern:"^(Proximal|Middle) phalanx of .*finger of (hand|foot)$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Cabe\xE7a",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]},{pattern:"metacarpal bone$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Cabe\xE7a",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]},{pattern:"metatarsal bone$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Cabe\xE7a",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]}],references:{"openstax-upper":{title:"OpenStax \u2014 ossos do membro superior",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb"},"openstax-lower":{title:"OpenStax \u2014 ossos do membro inferior",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb"},"vertebral-column":{title:"OpenStax A&P 2e \u2014 The Vertebral Column",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column"},pelvis:{title:"OpenStax A&P 2e \u2014 The Pelvic Girdle and Pelvis",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis"},nomenclature:{title:"FIPAT \u2014 Terminologia Anatomica, Part II, Second Edition",url:"https://cdn.dal.ca/content/dam/dalhousie/pdf/library/FIPAT/TA2/FIPAT-TA2-Part-2.pdf"},"openstax-skull":{title:"OpenStax Anatomy and Physiology 2e, 7.2 The Skull",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull"},"uams-head-neck":{title:"University of Arkansas for Medical Sciences, Department of Neuroscience: Bones and Cartilages of the Head and Neck",url:"https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/bone-tables/bones-and-cartilages-of-the-head-and-neck/"},"openstax-ribs":{title:"OpenStax A&P 2e \u2014 The Thoracic Cage",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage"},"uams-thorax":{title:"UAMS \u2014 Bones of the Thorax",url:"https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/bone-tables/bones-of-the-thorax/"}},excluded:[{id:"VH_F_ilium_spongy_bone_L",base:"Ilium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_ilium_spongy_bone_R",base:"Ilium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_ischium_spongy_bone_L",base:"Ischium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_ischium_spongy_bone_R",base:"Ischium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_pubis_spongy_bone_L",base:"Pubis, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_pubis_spongy_bone_R",base:"Pubis, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."}],geometrySources:{skeletal:{path:"dist/models/skeletal.glb",sha256:"c2b70b31ddec4062cbc5ba969fc24ecfed61d00397a0bca795e2701d997200f8"},skeletal_female:{path:"dist/models/skeletal_female.glb",sha256:"be7a2d4866a9fe96a6870ed4e70faafaff963c4c2954891ff73002575c1b9747"}}};function vM(i){let e=i?.base||"";return zl.overrides?.[i?.id]||zl.profiles[e]||zl.families.find(t=>new RegExp(t.pattern).test(e))||null}function bM(i){return/\.l$|_L$/.test(i.id)||/lado esquerdo/i.test(i.name)}var s0=new WeakMap;function o0(i){i.updateWorldMatrix(!0,!1);let e=i.matrixWorld.elements.join(","),t=s0.get(i);if(t?.signature===e)return t;let n=i.geometry.attributes.position,r=i.geometry.index,s=[],o=new ze,a=new I,c=Array.from({length:n.count},(d,h)=>(a.fromBufferAttribute(n,h).applyMatrix4(i.matrixWorld),o.expandByPoint(a),a.clone())),l=r?r.count:n.count,u=i.matrixWorld.determinant()<0;for(let d=0;d<l;d+=3){let h=r?r.getX(d):d,f=r?r.getX(d+1):d+1,g=r?r.getX(d+2):d+2,x=new Wt(c[h],c[f],c[g]),p=x.getNormal(new I);u&&p.negate(),s.push({triangle:x,normal:p})}return t={signature:e,triangles:s,box:o,points:c},s0.set(i,t),t}function MM(i,e){let t=null,n=1/0,r=new I(0,0,1),s=new I;for(let o of i)for(let a of o0(o).triangles){a.triangle.closestPointToPoint(e,s);let c=s.distanceToSquared(e);c<n&&(n=c,t=s.clone(),r.copy(a.normal))}return t?{point:t,normal:r,distance:Math.sqrt(n)}:null}function SM(i,e,t,n){let r=i.flatMap(f=>f.points),s=e.getCenter(new I),o=Array(9).fill(0),a=new I;for(let f of r){a.copy(f).sub(s);let g=a.toArray();for(let x=0;x<3;x++)for(let p=0;p<3;p++)o[x*3+p]+=g[x]*g[p]}let c=new I(.5,1,.3).normalize();for(let f=0;f<30;f++){let g=c.toArray();c.set(...[0,1,2].map(x=>o[x*3]*g[0]+o[x*3+1]*g[1]+o[x*3+2]*g[2])).normalize()}(/foot|metatarsal/.test(t.base)?c.z<0:c.y>0)&&c.negate();let u=r.map(f=>a.copy(f).sub(s).dot(c)),d=Math.min(...u),h=Math.max(...u);return s.clone().addScaledVector(c,d+(h-d)*n.along)}function wM(i,e,t=vM(i)){if(!t||!e.length)return[];let n=e.map(o0),r=new ze;if(n.forEach(c=>r.union(c.box)),r.isEmpty())return[];let s=r.getSize(new I),o=Math.max(s.x,s.y,s.z),a=bM(i);return t.landmarks.map((c,l)=>{let u=c.u||[.5,.5,.5],d=a&&t.mirror!==!1?1-u[0]:u[0],h=c.along!==void 0?SM(n,r,i,c):new I(r.min.x+d*s.x,r.min.y+u[1]*s.y,r.min.z+u[2]*s.z),f=c.type==="opening"?{point:h,normal:new I(0,0,1),distance:0}:MM(e,h);return f?{...c,id:c.id||"point-"+l,partId:i.id,boneName:i.name,point:f.point,normal:f.normal,scale:o,seedDistance:f.distance,meshOwner:e}:null}).filter(Boolean)}function TM(i,e,t){let n=[],r=[[0,0],[-25,0],[25,0],[0,-25],[0,25],[-25,-25],[25,-25],[-25,25],[25,25],[-45,0],[45,0],[0,-45],[0,45]];for(let s of i){let o=null,a=-1/0;for(let[c,l]of r){let u=Bn.clamp(s.x+c,18,e-18),d=Bn.clamp(s.y+l,18,t-18),h=n.length?Math.min(...n.map(f=>Math.hypot(f.x-u,f.y-d))):100;if(h>a&&(a=h,o={...s,x:u,y:d}),h>=28){o={...s,x:u,y:d};break}}n.push(o)}return n}var Vl=class{constructor(e,t){this.viewport=e,this.onSelect=t,this.enabled=!0,this.anchors=[],this.selected=null,this.buttons=new Map,this.ray=new Fr,this.ray.firstHitOnly=!0;let n=document.createElement("style");n.textContent=".landmarkLayer{position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden}.landmarkLayer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.landmarkPin{position:absolute;pointer-events:auto;width:34px;height:34px;border:0!important;border-radius:50%!important;padding:0!important;background:transparent!important;transform:translate(-50%,-50%);display:grid;place-items:center;touch-action:manipulation;cursor:pointer}.landmarkPin::after{content:'';width:13px;height:13px;border:2px solid #f5d65a;border-radius:50%;background:#102126a8;box-shadow:0 0 0 2px #0713178f,0 1px 5px #000}.landmarkPin[aria-pressed=true]::after{border-color:#fff;background:#f5d65a;box-shadow:0 0 0 4px #f5d65a35}.landmarkPin:focus-visible{outline:2px solid #fff!important;outline-offset:-2px}.landmarkLabel{position:absolute;z-index:6;left:50%;top:70px;transform:translateX(-50%);width:min(420px,calc(100% - 28px));padding:12px 42px 12px 16px;background:#122129f2;border:1px solid #a69649;border-radius:9px;pointer-events:auto;box-shadow:0 8px 28px #0005}.landmarkLabel strong{font-size:17px;line-height:1.35;display:block;color:#f2e9c7}.landmarkLabel small{display:block;font-size:11px;color:#bbcbc8;margin-top:4px}.landmarkLabel button{position:absolute;right:9px;top:9px;border:0;background:transparent;font-size:20px;padding:2px 6px;line-height:1;color:#dce7e1}.landmarkSelect{width:100%;font:inherit;max-width:100%;border:1px solid #496a66;background:#14272c;color:#e6efeb;border-radius:7px;padding:9px;margin-top:6px}.landmarkPanel{margin-top:15px;padding:12px;border:1px solid #486259;border-radius:9px;background:#143029}.landmarkPanel label{font-size:12px;color:#d1e4d7}.landmarkPanel p{font-size:11px;color:#b4c8c0;line-height:1.5;margin:8px 0 0}.landmarkPanel button{margin-top:9px}#landmarkToggle[aria-pressed=true]{border-color:#ac974e;color:#f3d46a} @media(max-width:780px){.landmarkPin{width:42px;height:42px}.landmarkLabel strong{font-size:15px}.landmarkLabel{padding:10px 40px 10px 12px}}.landmarkLayer[hidden],.landmarkLayer [hidden]{display:none!important}",document.head.append(n),this.element=document.createElement("div"),this.element.className="landmarkLayer",this.element.setAttribute("aria-label","Pontos dos acidentes anat\xF4micos"),this.lines=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.lines.setAttribute("aria-hidden","true"),this.element.append(this.lines),this.label=document.createElement("div"),this.label.className="landmarkLabel",this.label.hidden=!0,this.label.setAttribute("role","status"),this.label.setAttribute("aria-live","polite"),this.labelTitle=document.createElement("strong"),this.labelBone=document.createElement("small"),this.label.append(this.labelTitle,this.labelBone);let r=document.createElement("button");r.type="button",r.textContent="\xD7",r.setAttribute("aria-label","Fechar nome do acidente anat\xF4mico"),r.onclick=()=>this.select(null),this.label.append(r),this.element.append(this.label),e.append(this.element)}setPart(e,t){this.selected=null,this.label.hidden=!0,this.anchors=e?wM(e,t):[];for(let n of this.buttons.values())n.remove();this.buttons.clear(),this.lines.replaceChildren();for(let n of this.anchors){let r=document.createElement("button");r.type="button",r.className="landmarkPin",r.hidden=!0,r.setAttribute("aria-label",n.name+" \u2014 "+n.boneName),r.setAttribute("aria-pressed","false"),r.title=n.name,r.onclick=()=>this.select(n.id),this.element.append(r),this.buttons.set(n.id,r)}return this.anchors}select(e){this.selected=e;let t=this.anchors.find(n=>n.id===e);this.label.hidden=!t||!this.enabled,t&&(this.labelTitle.textContent=t.name,this.labelBone.textContent=(t.latin?t.latin+" \xB7 ":"")+t.boneName);for(let[n,r]of this.buttons)r.setAttribute("aria-pressed",String(n===e));this.onSelect?.(t||null)}setEnabled(e){this.enabled=e,this.element.hidden=!e,this.label.hidden=!e||!this.selected}update(e){if(!this.enabled||!this.anchors.length)return;let t=this.viewport.getBoundingClientRect(),n=[],r=this.viewport.querySelector(".toolbar");r&&(this.label.style.top=Math.max(14,r.getBoundingClientRect().bottom-t.top+10)+"px");for(let s of this.anchors){let o=this.buttons.get(s.id);if(o.hidden=!0,!s.meshOwner.some(d=>d.visible))continue;let a=s.point.clone();s.type!=="opening"&&a.addScaledVector(s.normal,s.scale*.009);let c=a.clone().project(e);if(c.z<-1||c.z>1||Math.abs(c.x)>1.06||Math.abs(c.y)>1.06)continue;let l=a.clone().sub(e.position),u=l.length();this.ray.set(e.position,l.normalize()),this.ray.near=Math.max(e.near,1e-4),this.ray.far=Math.max(1e-4,u-s.scale*.014),!this.ray.intersectObjects(s.meshOwner.filter(d=>d.visible),!1).length&&n.push({id:s.id,x:(c.x+1)*t.width/2,y:(1-c.y)*t.height/2,anchorX:(c.x+1)*t.width/2,anchorY:(1-c.y)*t.height/2})}n.sort((s,o)=>(o.id===this.selected)-(s.id===this.selected)),this.lines.replaceChildren();for(let s of TM(n,t.width,t.height)){let o=this.buttons.get(s.id);if(o.hidden=!1,o.style.left=s.x+"px",o.style.top=s.y+"px",Math.hypot(s.x-s.anchorX,s.y-s.anchorY)>2){let a=document.createElementNS("http://www.w3.org/2000/svg","line");for(let[c,l]of Object.entries({x1:s.anchorX,y1:s.anchorY,x2:s.x,y2:s.y}))a.setAttribute(c,String(l));a.setAttribute("stroke","#efcf6899"),a.setAttribute("stroke-width","1.1"),this.lines.append(a)}}}};var qe=i=>document.getElementById(i),ni=qe("dentalCanvas"),l0=qe("dentalData");if(!ni||!l0)throw Error("Elementos do Atlas Odontol\xF3gico ausentes.");var EM=JSON.parse(l0.textContent),Js=EM.parts,sa=new Map(Js.map(i=>[i.id,i])),AM=new Map(Js.filter(i=>i.fdi).map(i=>[i.fdi,i])),Fd=new Map([[18,"Terceiro molar superior direito"],[28,"Terceiro molar superior esquerdo"],[38,"Terceiro molar inferior esquerdo"],[48,"Terceiro molar inferior direito"]]),u0=[["face","Face e regi\xF5es externas","#cba486"],["teeth","Dentes permanentes","#f2e4c8"],["bones","Ossos da face e cr\xE2nio","#dad3c2"],["atm","Articula\xE7\xE3o temporomandibular","#75c6c8"],["muscles","M\xFAsculos craniofaciais","#d98e85"],["nerves","Nervos cranianos e odontol\xF3gicos","#e7ca7d"],["vessels","Art\xE9rias e veias","#cf7891"],["glands","Gl\xE2ndulas e l\xEDngua","#b8a4d3"]],zd=new Map(u0.map(([i,e,t])=>[i,{label:e,color:t}])),Ys=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),h0=i=>String(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ui=new Set(["face","teeth"]),ii=new Set,Oi=null,Zs=null,oa=null,Vn=null,Ud="",Od="all",ra=55,d0=1,aa=.95,Bd=0,Dd=!1,CM="",Mn,Xt,mr,Wr,gr=null,a0,RM=new ze(new I(-.13,1.38,-.18),new I(.13,1.8,.14)),Nd=new Map,Gl=new Map,Vd=[],Ks=new Map,Hd=new Fr;Hd.firstHitOnly=!0;xt.prototype.raycast=i0;Pt.prototype.computeBoundsTree=r0;function Gn(i,e=!1){CM=i;let t=qe("dentalStatus");t&&(t.textContent=i,t.classList.toggle("error",e),t.hidden=!i)}function PM(i){let e=i.fact||{};return[["Fun\xE7\xE3o",e.function],["Localiza\xE7\xE3o",e.location],["Rela\xE7\xF5es anat\xF4micas",e.relations],["Origem",e.origin||e.neuralOrigin],["Inser\xE7\xE3o",e.insertion],["Trajeto",e.course],["Inerva\xE7\xE3o",e.innervation],["Vasculariza\xE7\xE3o",e.bloodSupply],["Territ\xF3rio",e.territory],["Componentes",e.components],["Drenagem",e.drainage],["Fixa\xE7\xF5es",e.attachments]].filter(([,n])=>typeof n=="string"&&n.trim()&&n.length<2400)}function yr(){let i=qe("dentalInfo");if(!i)return;if(!Oi){if(Fd.has(Zs)){let n=Fd.get(Zs);i.innerHTML='<div class="eyebrow">Odontograma FDI \xB7 Ficha te\xF3rica</div><h3>'+Ys(n)+"</h3><p><strong>Dente "+Zs+'</strong> \xB7 Terceiro molar permanente (siso).</p><p>Os terceiros molares apresentam grande variabilidade de coroas, ra\xEDzes, canais e posi\xE7\xE3o de erup\xE7\xE3o, podendo estar ausentes ou inclusos.</p><p class="dental-no-model"><strong>Sem malha 3D nesta base:</strong> a ficha est\xE1 dispon\xEDvel para estudo. N\xE3o foi colocado um modelo gen\xE9rico no lugar de um dente real.</p>'}else i.innerHTML='<h3>Selecione uma estrutura</h3><p class="muted">Clique diretamente na cabe\xE7a 3D ou em uma estrutura da lista. \xC9 poss\xEDvel isolar, ocultar, alterar a transpar\xEAncia e explorar nervos, m\xFAsculos e dentes.</p><p class="muted">Modelos macrosc\xF3picos reais de Z-Anatomy / BodyParts3D. N\xE3o s\xE3o tomografias de pacientes.</p>';return}let e=sa.get(Oi);if(!e)return;let t=PM(e);i.innerHTML='<div class="eyebrow">Ficha anat\xF4mica \xB7 '+Ys(zd.get(e.category)?.label||"")+"</div><h3>"+Ys(e.name)+'</h3><p class="muted">'+Ys(e.latin||e.base)+"</p>"+(e.fdi?"<p><strong>Numera\xE7\xE3o FDI:</strong> "+e.fdi+"</p>":"")+'<div class="dental-actions"><button id="dentalIsolate" type="button">'+(Vn?"Sair do isolamento":"Isolar")+'</button><button id="dentalHide" type="button">'+(ii.has(e.id)?"Mostrar":"Ocultar")+'</button><button id="dentalFocus" type="button">Aproximar</button></div>'+(t.length?t.map(([n,r])=>'<div class="dental-fact"><strong>'+Ys(n)+"</strong><p>"+Ys(r)+"</p></div>").join(""):'<p class="muted">Sem ficha individual revisada nesta estrutura. Consulte as refer\xEAncias para aprofundamento.</p>')+'<p class="muted dental-source">Geometria: Z-Anatomy / BodyParts3D. Descri\xE7\xF5es did\xE1ticas; sem revis\xE3o odontol\xF3gica independente.</p>',qe("dentalIsolate").onclick=()=>{Vn=Vn===e.id?null:e.id,ii.delete(e.id),Pn(),yr(),_r()},qe("dentalHide").onclick=()=>{ii.has(e.id)?ii.delete(e.id):ii.add(e.id),Vn===e.id&&(Vn=null),Pn(),yr(),_r()},qe("dentalFocus").onclick=()=>m0(e.id)}function ql(){let i=qe("dentalCategoryChecks");i.replaceChildren();for(let[e,t,n]of u0){let r=document.createElement("label");r.className="dental-category";let s=document.createElement("input");s.type="checkbox",s.checked=Ui.has(e),s.dataset.category=e,s.addEventListener("change",async()=>{s.checked?Ui.add(e):Ui.delete(e),Vn=null,Pn();try{await Gd()}catch(l){Gn("Uma camada n\xE3o p\xF4de ser carregada: "+l.message,!0)}Pn(),ql(),_r(),yr()});let o=document.createElement("span");o.className="dental-dot",o.style.background=n;let a=document.createElement("span");a.textContent=t;let c=document.createElement("small");c.textContent=Js.filter(l=>l.category===e).length,r.append(s,o,a,c),i.append(r)}}function _r(){let i=qe("dentalStructureList");if(!i)return;let e=Js.filter(r=>(Od==="all"||Od===r.category)&&(!Ud||h0(r.name+" "+r.id+" "+(r.fdi||"")).includes(Ud))),t=qe("dentalResultCount");t&&(t.textContent=e.length+" estruturas encontradas"),i.replaceChildren();for(let r of e.slice(0,ra)){let s=document.createElement("button");s.type="button",s.className="dental-structure"+(Oi===r.id?" selected":"")+(ii.has(r.id)?" hidden-part":"");let o=document.createElement("span");o.textContent=r.name;let a=document.createElement("small");a.textContent=(r.fdi?"FDI "+r.fdi+" \xB7 ":"")+zd.get(r.category).label+(ii.has(r.id)?" \xB7 Oculta":""),s.append(o,a),s.onclick=()=>kd(r.id,!0),i.append(s)}let n=qe("dentalMore");n.hidden=e.length<=ra}function IM(i){return i.sourceSystem}var Xl=new gl;Xl.setWorkerLimit(2);Xl.setDecoderPath(new URL("draco/",document.baseURI).href);var f0=new fl;f0.setDRACOLoader(Xl);async function p0(i){if(Nd.has(i))return Nd.get(i);if(Gl.has(i))return Gl.get(i);let e=(async()=>{Gn("Carregando malha anat\xF4mica real: "+i+"\u2026");let t;try{let r=(await Promise.race([f0.loadAsync(new URL("models/"+i+".glb",document.baseURI).href),new Promise((a,c)=>{t=setTimeout(()=>c(new Error("Tempo de carregamento excedido para "+i)),55e3)})])).scene;r.updateMatrixWorld(!0);let s=new WeakMap;r.traverse(a=>{let c=a.userData?.za_name||a.userData?.name||a.name;sa.has(c)&&s.set(a,c)});let o=0;return r.traverse(a=>{if(!a.isMesh)return;let c=a,l=null;for(;c&&!l;)l=s.get(c)||null,c=c.parent;if(!l){a.visible=!1;return}if(a.userData.dentalId=l,!sa.get(l))return;let d=Array.isArray(a.material)?a.material:[a.material];a.userData.dentalBaseMaterials=d,a.material=Array.isArray(a.material)?d.map(h=>h.clone()):d[0].clone(),a.userData.dentalMaterials=Array.isArray(a.material)?a.material:[a.material],a.geometry&&!a.geometry.boundsTree&&a.geometry.getAttribute("position")&&a.geometry.computeBoundsTree({maxLeafSize:16}),Vd.push(a),Ks.has(l)||Ks.set(l,[]),Ks.get(l).push(a),o++}),Wr.add(r),Nd.set(i,r),Gn(""),r}finally{clearTimeout(t)}})().catch(t=>{throw console.error(t),Gn("Falha em "+i+": "+t.message,!0),t}).finally(()=>Gl.delete(i));return Gl.set(i,e),e}async function Gd(){let i=new Set(Js.filter(n=>Ui.has(n.category)).map(IM)),t=(await Promise.allSettled([...i].map(async n=>{await p0(n),Pn()}))).find(n=>n.status==="rejected");if(t)throw t.reason}function LM(i,e,t,n){let r=i.userData.dentalMaterials,s=i.userData.dentalBaseMaterials;for(let o=0;o<r.length;o++){let a=r[o],c=s[o],l=t*(c.opacity??1);a.opacity=l,a.transparent=l<.995||c.transparent,a.depthWrite=l>.75,a.color&&c.color&&a.color.copy(c.color),a.emissive&&(n?(a.emissive.setHex(3767380),a.emissiveIntensity=.9):c.emissive&&(a.emissive.copy(c.emissive),a.emissiveIntensity=c.emissiveIntensity??1)),e.category==="face"&&a.color&&a.color.lerp(new Ae("#cda583"),.2)}}function Pn(){for(let i of Vd){let e=i.userData.dentalId,t=sa.get(e),n=Vn?Vn===e:Ui.has(t.category);i.visible=n&&!ii.has(e);let r=d0*(t.category==="face"?aa:1),s=Oi===e;s&&(r=Math.max(r,.65)),LM(i,t,r,s)}_r(),Wd()}function Wl(){oa=null;let i=qe("dentalCallout");i&&(i.hidden=!0)}function DM(i){let e=qd([i.id]);if(e.isEmpty()){Wl();return}oa=e.getCenter(new I),oa.y=e.max.y,qe("dentalCalloutName").textContent=i.name,qe("dentalCalloutDetail").textContent=i.fdi?"FDI "+i.fdi:zd.get(i.category)?.label||"Anatomia",qe("dentalCallout").hidden=!1,Wd()}function Wd(){let i=qe("dentalCallout");if(!i||!oa||!Oi||!Xt){i&&(i.hidden=!0);return}if(!(Ks.get(Oi)||[]).some(o=>o.visible)){i.hidden=!0;return}let e=oa.clone().project(Xt);if(e.z<-1||e.z>1||Math.abs(e.x)>1.06||Math.abs(e.y)>1.06){i.hidden=!0;return}let t=ni.getBoundingClientRect(),n=qe("dentalStage").getBoundingClientRect();if(!t.width||!t.height){i.hidden=!0;return}let r=t.left-n.left+(e.x+1)*t.width/2,s=t.top-n.top+(1-e.y)*t.height/2;i.hidden=!1,i.style.left=Bn.clamp(r,Math.min(85,n.width/2),Math.max(n.width-85,n.width/2))+"px",i.style.top=Bn.clamp(s,Math.min(105,n.height/2),Math.max(n.height-40,n.height/2))+"px"}function qd(i){let e=new ze;for(let t of i)for(let n of Ks.get(t)||[])n.updateWorldMatrix(!0,!1),n.geometry.boundingBox||n.geometry.computeBoundingBox(),e.union(n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld));return e}function Xd(){let i=Js.filter(t=>["bones","teeth","face"].includes(t.category)),e=qd(i.map(t=>t.id));return e.isEmpty()?RM:e}function Yl(i,e=new I(0,0,1)){if(!Xt||i.isEmpty())return;let t=i.getSize(new I),n=i.getCenter(new I),r=Math.max(t.y,t.x/Math.max(Xt.aspect,.35),t.z,.02),s=Math.max(.08,r/(2*Math.tan(Bn.degToRad(Xt.fov)/2))*1.5),o=n.clone().addScaledVector(e.normalize(),s);Mn.target.copy(n),Xt.position.copy(o),Mn.minDistance=.008,Mn.maxDistance=8,Xt.near=Math.max(1e-4,s/800),Xt.far=50,Xt.updateProjectionMatrix(),Mn.update()}function m0(i){let e=qd([i]);e.isEmpty()||Yl(e,Xt.position.clone().sub(Mn.target).normalize())}async function kd(i,e=!0){let t=sa.get(i);if(!t)return;let n=++Bd;try{await p0(t.sourceSystem)}catch{return}n===Bd&&(Oi=i,Zs=null,ii.delete(i),Vn=null,Ui.add(t.category),t.category!=="face"&&Ui.has("face")&&(aa=.12,qe("dentalFaceOpacity").value="12",qe("dentalFaceOpacityLabel").textContent="12%"),Pn(),ql(),gr&&gr.setPart(t.category==="bones"?t:null,Ks.get(i)||[]),DM(t),Gn(""),yr(),e&&m0(i),t.fdi&&window.dispatchEvent(new CustomEvent("dental:select",{detail:{tooth:t.fdi}})))}function c0(i){Vn=null,Oi=null,Zs=null,ii.clear(),Wl(),gr?.setPart(null,[]),Ui.clear();let e={face:["face","teeth"],bones:["bones","teeth"],teeth:["teeth","bones"],nerves:["nerves","bones"],muscles:["muscles","bones"],atm:["atm","bones","muscles"],all:["face","teeth","bones","atm","muscles","nerves","vessels","glands"]};for(let t of e[i]||e.face)Ui.add(t);aa=i==="face"?.95:.22,qe("dentalFaceOpacity")&&(qe("dentalFaceOpacity").value=String(Math.round(aa*100))),Pn(),ql(),yr(),Gd().then(()=>{Pn(),Yl(Xd())}).catch(t=>Gn(t.message,!0))}function NM(){try{mr=new cl({canvas:ni,antialias:!0,powerPreference:"high-performance"})}catch{return Gn("WebGL indispon\xEDvel. Habilite acelera\xE7\xE3o gr\xE1fica do navegador.",!0),!1}Wr=new ho,Wr.background=new Ae("#101719"),gr=new Vl(qe("dentalStage"),()=>{}),Xt=new Ft(39,1,1e-4,50),Xt.position.set(0,1.62,.65),Mn=new dl(Xt,ni),Mn.target.set(0,1.62,0),Mn.enableDamping=!0,Mn.dampingFactor=.08,Mn.minDistance=.008,Mn.maxDistance=8,Mn.enablePan=!0,Mn.touches={ONE:$n.ROTATE,TWO:$n.DOLLY_PAN},mr.outputColorSpace=yt,mr.toneMapping=Do,mr.toneMappingExposure=1.12,Wr.add(new To(15003642,6050889,2.2));let i=new ir(16772831,2.3);i.position.set(2,3,4),Wr.add(i);let e=new ir(14085375,1.25);e.position.set(-3,2,1),Wr.add(e);let t=()=>{let a=ni.clientWidth,c=ni.clientHeight;a<2||c<2||(Xt.aspect=a/c,Xt.updateProjectionMatrix(),mr.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),mr.setSize(a,c,!1))};new ResizeObserver(t).observe(ni),t();let n=0,r=0;ni.addEventListener("pointerdown",a=>{n=a.clientX,r=a.clientY,Dd=!1}),ni.addEventListener("pointermove",a=>{Math.abs(a.clientX-n)+Math.abs(a.clientY-r)>5&&(Dd=!0)}),ni.addEventListener("pointerup",a=>{if(Dd)return;let c=ni.getBoundingClientRect(),l=new ye((a.clientX-c.left)*2/c.width-1,-(a.clientY-c.top)*2/c.height+1);Hd.setFromCamera(l,Xt);let u=Hd.intersectObjects(Vd.filter(d=>d.visible),!1).find(d=>d.object.userData.dentalId);u&&kd(u.object.userData.dentalId,!1)});let s=0;function o(){a0=requestAnimationFrame(o),Mn.update(),mr.render(Wr,Xt),Wd(),++s%3===0&&gr?.update(Xt)}return o(),ql(),_r(),yr(),qe("dentalSearch").addEventListener("input",a=>{Ud=h0(a.target.value.trim()),ra=55,_r()}),qe("dentalFilter").addEventListener("change",a=>{Od=a.target.value,ra=55,_r()}),qe("dentalMore").addEventListener("click",()=>{ra+=75,_r()}),qe("dentalRestore").addEventListener("click",()=>c0("face")),qe("dentalUnhide").addEventListener("click",()=>{ii.clear(),Vn=null,Pn(),yr()}),qe("dentalOpacity").addEventListener("input",a=>{d0=Number(a.target.value)/100,qe("dentalOpacityLabel").textContent=a.target.value+"%",Pn()}),qe("dentalFaceOpacity").addEventListener("input",a=>{aa=Number(a.target.value)/100,qe("dentalFaceOpacityLabel").textContent=a.target.value+"%",Pn()}),document.querySelectorAll("[data-dental-preset]").forEach(a=>a.addEventListener("click",()=>c0(a.dataset.dentalPreset))),document.querySelectorAll("[data-dental-view]").forEach(a=>a.addEventListener("click",()=>{let c={front:[0,0,1],back:[0,0,-1],left:[1,0,0],right:[-1,0,0],top:[0,1,.01]};Yl(Xd(),new I(...c[a.dataset.dentalView]))})),qe("dentalLandmarks").addEventListener("click",()=>{let a=!gr.enabled;gr.setEnabled(a),qe("dentalLandmarks").setAttribute("aria-pressed",String(a))}),qe("dentalCalloutClose").addEventListener("click",Wl),qe("dentalFullscreen").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await qe("dentalStage").requestFullscreen()}catch{Gn("Tela cheia indispon\xEDvel no navegador.",!0)}}),window.addEventListener("dental:focus",a=>{let c=Number(a.detail?.tooth),l=AM.get(c);if(l){kd(l.id,!0);return}Fd.has(c)&&(Bd++,Oi=null,Vn=null,Zs=c,Wl(),gr?.setPart(null,[]),Pn(),yr(),Gn(""))}),window.addEventListener("pagehide",()=>{cancelAnimationFrame(a0),Xl.dispose(),mr.dispose()},{once:!0}),!0}NM()&&(Gn("Preparando cabe\xE7a e denti\xE7\xE3o anat\xF4mica\u2026"),Gd().then(()=>{Pn(),Yl(Xd()),Gn("")}).catch(i=>Gn("N\xE3o foi poss\xEDvel carregar todos os modelos: "+i.message,!0)));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
