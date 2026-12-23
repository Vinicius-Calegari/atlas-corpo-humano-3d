var Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,Hd=1,Op=2;var rr=1,Bp=2,Kr=3,Pi=0,Jt=1,yi=2,zt=0,Zs=1,kd=2,zd=3,Vd=4,nl=5;var Bi=100,Hp=101,kp=102,zp=103,Vp=104,or=200,Gp=201,Wp=202,qp=203,Cc=204,Rc=205,la=206,Xp=207,ua=208,Yp=209,Zp=210,Kp=211,jp=212,Jp=213,$p=214,Pc=0,Ic=1,Lc=2,Ks=3,Dc=4,Nc=5,Fc=6,Uc=7,sl=0,Qp=1,em=2,pn=0,da=1,ha=2,fa=3,pa=4,ma=5,ga=6,ar=7,wd="attached",tm="detached",Gd=300,Ss=301,cr=302,rl=303,ol=304,_a=306,Ii=1e3,Yi=1001,Br=1002,Et=1003,al=1004;var lr=1005;var kt=1006,jr=1007;var mn=1008;var bi=1009,Wd=1010,qd=1011,Jr=1012,cl=1013,$i=1014,Ti=1015,li=1016,ll=1017,ul=1018,ws=1020,Xd=35902,Yd=35899,Zd=1021,Kd=1022,ai=1023,Sn=1026,Cn=1027,dl=1028,va=1029,Ts=1030,hl=1031;var fl=1033,xa=33776,ya=33777,ba=33778,Ma=33779,pl=35840,ml=35841,gl=35842,_l=35843,vl=36196,xl=37492,yl=37496,bl=37488,Ml=37489,Sa=37490,Sl=37491,wl=37808,Tl=37809,El=37810,Al=37811,Cl=37812,Rl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Nl=37818,Fl=37819,Ul=37820,Ol=37821,Bl=36492,Hl=36494,kl=36495,zl=36283,Vl=36284,wa=36285,Gl=36286;var js=2300,Js=2301,Ac=2302,Td=2303,Ed=2400,Ad=2401,Cd=2402,im=2500;var jd=0,Ta=1,$r=2,nm=3200;var Qr=0,sm=1,Jn="",_t="srgb",ci="srgb-linear",ko="linear",tt="srgb";var Xs=7680;var Rd=519,rm=512,om=513,am=514,Wl=515,cm=516,lm=517,ql=518,um=519,Oc=35044;var Jd="300 es",Zi=2e3,Hr=2001;function wg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dm(){let n=kr("canvas");return n.style.display="block",n}var Kf={},zr=null;function zo(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function hm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Te(...n){n=hm(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=hm(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ys(...n){let e=n.join(" ");e in Kf||(Kf[e]=!0,Te(...n))}function fm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var pm={[Pc]:Ic,[Lc]:Fc,[Dc]:Uc,[Ks]:Nc,[Ic]:Pc,[Fc]:Lc,[Uc]:Dc,[Nc]:Ks},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=1234567,Bo=Math.PI/180,$s=180/Math.PI;function un(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[e&255]+fi[e>>8&255]+"-"+fi[e>>16&15|64]+fi[e>>24&255]+"-"+fi[t&63|128]+fi[t>>8&255]+"-"+fi[t>>16&255]+fi[t>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function Oe(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function Eg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ag(n,e,t){return n!==e?(t-n)/(e-n):0}function Ho(n,e,t){return(1-t)*n+t*e}function Cg(n,e,t,i){return Ho(n,e,1-Math.exp(-t*i))}function Rg(n,e=1){return e-Math.abs($d(n,e*2)-e)}function Pg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dg(n,e){return n+Math.random()*(e-n)}function Ng(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(jf=n);let e=jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ug(n){return n*Bo}function Og(n){return n*$s}function Bg(n){return(n&n-1)===0&&n!==0}function Hg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var zi={DEG2RAD:Bo,RAD2DEG:$s,generateUUID:un,clamp:Oe,euclideanModulo:$d,mapLinear:Eg,inverseLerp:Ag,lerp:Ho,damp:Cg,pingpong:Rg,smoothstep:Pg,smootherstep:Ig,randInt:Lg,randFloat:Dg,randFloatSpread:Ng,seededRandom:Fg,degToRad:Ug,radToDeg:Og,isPowerOfTwo:Bg,ceilPowerOfTwo:Hg,floorPowerOfTwo:kg,setQuaternionFromProperEuler:zg,normalize:ct,denormalize:cn},nh=class nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Oe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nh.prototype.isVector2=!0;var fe=nh,_i=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(h!==v||c!==d||l!==f||u!==g){let p=c*d+l*f+u*g+h*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+v*a}else{c=c*m+d*a,l=l*m+f*a,u=u*m+g*a,h=h*m+v*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ku.copy(this).projectOnVector(e),this.sub(Ku)}reflect(e){return this.sub(Ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Oe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var I=sh,Ku=new I,Jf=new _i,rh=class rh{constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],y=s[1],M=s[4],_=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*v+a*y+c*b,r[3]=o*p+a*M+c*w,r[6]=o*m+a*_+c*E,r[1]=l*v+u*y+h*b,r[4]=l*p+u*M+h*w,r[7]=l*m+u*_+h*E,r[2]=d*v+f*y+g*b,r[5]=d*p+f*M+g*w,r[8]=d*m+f*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rh.prototype.isMatrix3=!0;var Ue=rh,ju=new Ue,$f=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let n={enabled:!0,workingColorSpace:ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ci]:{primaries:e,whitePoint:i,transfer:ko,toXYZ:$f,fromXYZ:Qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:$f,fromXYZ:Qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),n}var Be=Vg();function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,Bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=kr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gg=0,Vr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ju(s[o].image)):r.push(Ju(s[o]))}else r=Ju(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ju(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Wg=0,$u=new I,jt=class n extends dn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=kt,o=mn,a=ai,c=bi,l=n.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=un(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Gd;jt.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(f+1)/2,b=(m+1)/2,w=(u+d)/4,E=(h+v)/4,x=(g+p)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=E/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=x/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=E/r,s=x/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var lt=oh,Hc=class extends dn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new jt(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends Hc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vo=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var il=class il{constructor(e,t,i,s,r,o,a,c,l,u,h,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,f,g,v,p)}set(e,t,i,s,r,o,a,c,l,u,h,d,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qg,e,Xg)}lookAt(e,t,i){let s=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),as.crossVectors(i,Fi),as.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),as.crossVectors(i,Fi)),as.normalize(),$a.crossVectors(Fi,as),s[0]=as.x,s[4]=$a.x,s[8]=Fi.x,s[1]=as.y,s[5]=$a.y,s[9]=Fi.y,s[2]=as.z,s[6]=$a.z,s[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],M=i[7],_=i[11],b=i[15],w=s[0],E=s[4],x=s[8],T=s[12],C=s[1],R=s[5],P=s[9],D=s[13],O=s[2],N=s[6],z=s[10],q=s[14],J=s[3],$=s[7],ne=s[11],se=s[15];return r[0]=o*w+a*C+c*O+l*J,r[4]=o*E+a*R+c*N+l*$,r[8]=o*x+a*P+c*z+l*ne,r[12]=o*T+a*D+c*q+l*se,r[1]=u*w+h*C+d*O+f*J,r[5]=u*E+h*R+d*N+f*$,r[9]=u*x+h*P+d*z+f*ne,r[13]=u*T+h*D+d*q+f*se,r[2]=g*w+v*C+p*O+m*J,r[6]=g*E+v*R+p*N+m*$,r[10]=g*x+v*P+p*z+m*ne,r[14]=g*T+v*D+p*q+m*se,r[3]=y*w+M*C+_*O+b*J,r[7]=y*E+M*R+_*N+b*$,r[11]=y*x+M*P+_*z+b*ne,r[15]=y*T+M*D+_*q+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],y=c*f-l*d,M=a*f-l*h,_=a*d-c*h,b=o*f-l*u,w=o*d-c*u,E=o*h-a*u;return t*(v*y-p*M+m*_)-i*(g*y-p*b+m*w)+s*(g*M-v*b+m*E)-r*(g*_-v*w+p*E)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=t*a-i*o,M=t*c-s*o,_=t*l-r*o,b=i*c-s*a,w=i*l-r*a,E=s*l-r*c,x=u*v-h*g,T=u*p-d*g,C=u*m-f*g,R=h*p-d*v,P=h*m-f*v,D=d*m-f*p,O=y*D-M*P+_*R+b*C-w*T+E*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/O;return e[0]=(a*D-c*P+l*R)*N,e[1]=(s*P-i*D-r*R)*N,e[2]=(v*E-p*w+m*b)*N,e[3]=(d*w-h*E-f*b)*N,e[4]=(c*C-o*D-l*T)*N,e[5]=(t*D-s*C+r*T)*N,e[6]=(p*_-g*E-m*M)*N,e[7]=(u*E-d*_+f*M)*N,e[8]=(o*P-a*C+l*x)*N,e[9]=(i*C-t*P-r*x)*N,e[10]=(g*w-v*_+m*y)*N,e[11]=(h*_-u*w-f*y)*N,e[12]=(a*T-o*R-c*x)*N,e[13]=(t*R-i*T+s*x)*N,e[14]=(v*M-g*b-p*y)*N,e[15]=(u*b-h*M+d*y)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,v=o*u,p=o*h,m=a*h,y=c*l,M=c*u,_=c*h,b=i.x,w=i.y,E=i.z;return s[0]=(1-(v+m))*b,s[1]=(f+_)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+M)*E,s[9]=(p-y)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),c=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),rn.copy(this);let l=1/o,u=1/a,h=1/c;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,t.setFromRotationMatrix(rn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Zi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Zi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Hr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Zi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Hr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};il.prototype.isMatrix4=!0;var ye=il,Mr=new I,rn=new ye,qg=new I(0,0,0),Xg=new I(1,1,1),as=new I,$a=new I,Fi=new I,ep=new ye,tp=new _i,wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ep,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tp.setFromEuler(this),this.setFromQuaternion(tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yg=0,ip=new I,Sr=new _i,On=new ye,Qa=new I,Ro=new I,Zg=new I,Kg=new _i,np=new I(1,0,0),sp=new I(0,1,0),rp=new I(0,0,1),op={type:"added"},jg={type:"removed"},wr={type:"childadded",child:null},Qu={type:"childremoved",child:null},St=class n extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new wn,i=new _i,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Ue}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(sp,e)}rotateZ(e){return this.rotateOnAxis(rp,e)}translateOnAxis(e,t){return ip.copy(e).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(sp,e)}translateZ(e){return this.translateOnAxis(rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qa.copy(e):Qa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ro,Qa,this.up):On.lookAt(Qa,Ro,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(On),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),wr.child=e,this.dispatchEvent(wr),wr.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,Kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};St.DEFAULT_UP=new I(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ec={h:0,s:0,l:0};function ed(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Be.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Be.workingColorSpace){return this.r=e,this.g=t,this.b=i,Be.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Be.workingColorSpace){if(e=$d(e,1),t=Oe(t,0,1),i=Oe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ed(o,r,e+1/3),this.g=ed(o,r,e),this.b=ed(o,r,e-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(e,t=_t){function i(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let i=mm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Be.workingToColorSpace(pi.copy(this),e),Math.round(Oe(pi.r*255,0,255))*65536+Math.round(Oe(pi.g*255,0,255))*256+Math.round(Oe(pi.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.workingToColorSpace(pi.copy(this),t);let i=pi.r,s=pi.g,r=pi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Be.workingColorSpace){return Be.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=_t){Be.workingToColorSpace(pi.copy(this),e);let t=pi.r,i=pi.g,s=pi.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(ec);let i=Ho(cs.h,ec.h,t),s=Ho(cs.s,ec.s,t),r=Ho(cs.l,ec.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new be;be.NAMES=mm;var Qs=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},on=new I,Bn=new I,td=new I,Hn=new I,Tr=new I,Er=new I,ap=new I,id=new I,nd=new I,sd=new I,rd=new lt,od=new lt,ad=new lt,ri=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){on.subVectors(s,t),Bn.subVectors(i,t),td.subVectors(e,t);let o=on.dot(on),a=on.dot(Bn),c=on.dot(td),l=Bn.dot(Bn),u=Bn.dot(td),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(a,Hn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return rd.setScalar(0),od.setScalar(0),ad.setScalar(0),rd.fromBufferAttribute(e,t),od.fromBufferAttribute(e,i),ad.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rd,r.x),o.addScaledVector(od,r.y),o.addScaledVector(ad,r.z),o}static isFrontFacing(e,t,i,s){return on.subVectors(i,t),Bn.subVectors(e,t),on.cross(Bn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),on.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,i),Er.subVectors(r,i),id.subVectors(e,i);let c=Tr.dot(id),l=Er.dot(id);if(c<=0&&l<=0)return t.copy(i);nd.subVectors(e,s);let u=Tr.dot(nd),h=Er.dot(nd);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Tr,o);sd.subVectors(e,r);let f=Tr.dot(sd),g=Er.dot(sd);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Er,a);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return ap.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(ap,a);let m=1/(p+v+d);return o=v*m,a=d*m,t.copy(i).addScaledVector(Tr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qe=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tc.copy(i.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),ic.subVectors(this.max,Po),Ar.subVectors(e.a,Po),Cr.subVectors(e.b,Po),Rr.subVectors(e.c,Po),ls.subVectors(Cr,Ar),us.subVectors(Rr,Cr),ks.subVectors(Ar,Rr);let t=[0,-ls.z,ls.y,0,-us.z,us.y,0,-ks.z,ks.y,ls.z,0,-ls.x,us.z,0,-us.x,ks.z,0,-ks.x,-ls.y,ls.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return!cd(t,Ar,Cr,Rr,ic)||(t=[1,0,0,0,1,0,0,0,1],!cd(t,Ar,Cr,Rr,ic))?!1:(nc.crossVectors(ls,us),t=[nc.x,nc.y,nc.z],cd(t,Ar,Cr,Rr,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,tc=new qe,Ar=new I,Cr=new I,Rr=new I,ls=new I,us=new I,ks=new I,Po=new I,ic=new I,nc=new I,zs=new I;function cd(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=i.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Gt=new I,sc=new fe,$g=0,nt=class extends dn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oc,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Go=class extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wo=class extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var oi=class extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qg=new qe,Io=new I,ld=new I,qt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Io,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(ld)),this.expandByPoint(Io.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e_=0,Xi=new ye,ud=new St,Pr=new I,Ui=new qe,Lo=new qe,si=new I,Rt=class n extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?Wo:Go)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ue().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return ud.lookAt(e),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(si.addVectors(Ui.min,Lo.min),Ui.expandByPoint(si),si.addVectors(Ui.max,Lo.max),Ui.expandByPoint(si)):(Ui.expandByPoint(Lo.min),Ui.expandByPoint(Lo.max))}Ui.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)si.fromBufferAttribute(a,l),c&&(Pr.fromBufferAttribute(e,l),si.add(Pr)),s=Math.max(s,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let x=0;x<i.count;x++)a[x]=new I,c[x]=new I;let l=new I,u=new I,h=new I,d=new fe,f=new fe,g=new fe,v=new I,p=new I;function m(x,T,C){l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,C),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[x].add(v),a[T].add(v),a[C].add(v),c[x].add(p),c[T].add(p),c[C].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,T=y.length;x<T;++x){let C=y[x],R=C.start,P=C.count;for(let D=R,O=R+P;D<O;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new I,_=new I,b=new I,w=new I;function E(x){b.fromBufferAttribute(s,x),w.copy(b);let T=a[x];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),_.crossVectors(w,T);let R=_.dot(c[x])<0?-1:1;o.setXYZW(x,M.x,M.y,M.z,R)}for(let x=0,T=y.length;x<T;++x){let C=y[x],R=C.start,P=C.count;for(let D=R,O=R+P;D<O;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new nt(d,u,h)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wi=new I,ps=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},t_=0,vi=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=un(),this.name="",this.type="Material",this.blending=Zs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Rc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cc&&(i.blendSrc=this.blendSrc),this.blendDst!==Rc&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zn=new I,dd=new I,rc=new I,ds=new I,hd=new I,oc=new I,fd=new I,Ki=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dd.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(dd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rc),a=ds.dot(this.direction),c=-ds.dot(rc),l=ds.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dd).addScaledVector(rc,d),f}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let i=zn.dot(this.direction),s=zn.dot(zn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,i,s,r){hd.subVectors(t,e),oc.subVectors(i,e),fd.crossVectors(hd,oc);let o=this.direction.dot(fd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let c=a*this.direction.dot(oc.crossVectors(ds,oc));if(c<0)return null;let l=a*this.direction.dot(hd.cross(ds));if(l<0||c+l>o)return null;let u=-a*ds.dot(fd);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cp=new ye,Vs=new Ki,ac=new qt,lp=new I,cc=new I,lc=new I,uc=new I,pd=new I,dc=new I,up=new I,hc=new I,Ze=class extends St{constructor(e=new Rt,t=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(pd.fromBufferAttribute(h,e),o?dc.addScaledVector(pd,u):dc.addScaledVector(pd.sub(t),u))}t.add(dc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(ac.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(ac,lp)===null||Vs.origin.distanceToSquared(lp)>(e.far-e.near)**2))&&(cp.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(cp),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let w=a.getX(_),E=a.getX(_+1),x=a.getX(_+2);s=fc(this,m,e,i,l,u,h,w,E,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=fc(this,o,e,i,l,u,h,y,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=y,b=M;_<b;_+=3){let w=_,E=_+1,x=_+2;s=fc(this,m,e,i,l,u,h,w,E,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let y=p,M=p+1,_=p+2;s=fc(this,o,e,i,l,u,h,y,M,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function i_(n,e,t,i,s,r,o,a){let c;if(e.side===Jt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Pi,a),c===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(hc);return l<t.near||l>t.far?null:{distance:l,point:hc.clone(),object:n}}function fc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,cc),n.getVertexPosition(c,lc),n.getVertexPosition(l,uc);let u=i_(n,e,t,i,cc,lc,uc,up);if(u){let h=new I;ri.getBarycoord(up,cc,lc,uc,h),s&&(u.uv=ri.getInterpolatedAttribute(s,a,c,l,h,new fe)),r&&(u.uv1=ri.getInterpolatedAttribute(r,a,c,l,h,new fe)),o&&(u.normal=ri.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};ri.getNormal(cc,lc,uc,d.normal),u.face=d,u.barycoord=h}return u}var Do=new lt,dp=new lt,hp=new lt,n_=new lt,fp=new ye,pc=new I,md=new qt,pp=new ye,gd=new Ki,qo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wd,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),md.copy(this.boundingSphere),md.applyMatrix4(s),e.ray.intersectsSphere(md)!==!1&&(pp.copy(s).invert(),gd.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;dp.fromBufferAttribute(s.attributes.skinIndex,e),hp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Do.copy(t),t.set(0,0,0,0)):(Do.set(...t,1),t.set(0,0,0)),Do.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=hp.getComponent(r);if(o!==0){let a=dp.getComponent(r);fp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(n_.copy(Do).applyMatrix4(fp),o)}}return t.isVector4&&(t.w=Do.w),t.applyMatrix4(this.bindMatrixInverse)}},qr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends jt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Et,u=Et,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new ye,s_=new ye,Xo=class n{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ye;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:s_;mp.multiplyMatrices(a,t[r]),mp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Oi(t,e,e,ai,Ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Te("Skeleton: No bone found with UUID:",r),o=new qr),this.bones.push(o),this.boneInverses.push(new ye().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ms=class extends nt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new ye,gp=new ye,mc=[],_p=new qe,r_=new ye,No=new Ze,Fo=new qt,er=class extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,r_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qe),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),_p.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(_p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ir),Fo.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),gp.multiplyMatrices(i,Ir),No.matrixWorld=gp,No.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let c=mc[o];c.instanceId=r,c.object=this,t.push(c)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,dl,Ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_d=new I,o_=new I,a_=new Ue,gi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=_d.subVectors(i,t).cross(o_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(_d),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a_.getNormalMatrix(e),s=this.coplanarPoint(_d).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new qt,c_=new fe(.5,.5),gc=new I,Wn=class{constructor(e=new gi,t=new gi,i=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,f-u,m-g,b-y).normalize(),s[1].setComponents(l+o,f+u,m+g,b+y).normalize(),s[2].setComponents(l+a,f+h,m+v,b+M).normalize(),s[3].setComponents(l-a,f-h,m-v,b-M).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,f-d,m-p,b-_).normalize();else if(s[4].setComponents(l-c,f-d,m-p,b-_).normalize(),t===Zi)s[5].setComponents(l+c,f+d,m+p,b+_).normalize();else if(t===Hr)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=c_.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vp=new ye,zc=class n{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wn),i[s].setFromProjectionMatrix(vp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};function vd(n,e){return n-e}function l_(n,e){return n.z-e.z}function u_(n,e){return e.z-n.z}var Pd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=s}reset(){this.list.length=0,this.index=0}},Ri=new ye,d_=new be(1,1,1),h_=new Wn,f_=new zc,_c=new qe,Ws=new qt,Uo=new I,xp=new I,p_=new I,xd=new Pd,mi=new Ze,vc=[];function m_(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)e.setComponent(r+t,o,n.getComponent(r,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function qs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Yo=class extends Ze{constructor(e,t,i=t*2,s){super(new Rt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Oi(t,e,e,ai,Ti);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Oi(t,e,e,va,$i);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Oi(t,e,e,ai,Ti);i.colorSpace=Be.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(i*c),h=new nt(u,c,l);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new nt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Ri),this.getBoundingBoxAt(r,_c).applyMatrix4(Ri),e.union(_c)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;let r=t[i].geometryIndex;this.getMatrixAt(i,Ri),this.getBoundingSphereAt(r,Ws).applyMatrix4(Ri),e.union(Ws)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(vd),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;Ri.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(d_.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(vd),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(s&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let h=t.getAttribute(u),d=i.getAttribute(u);m_(h,d,c);let f=h.itemSize;for(let g=h.count,v=l;g<v;g++){let p=c+g;for(let m=0;m<f;m++)d.setComponent(p,m,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(s){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(u+d,c+o.getX(d));for(let d=o.count,f=h;d<f;d++)r.setX(u+d,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,s=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),r=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=s[o],l=i[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:d}=l,f=r.index,g=f.array,v=e-h;for(let p=u;p<u+d;p++)g[p]=g[p]+v;f.array.copyWithin(t,u,u+d),f.addUpdateRange(t,d),f.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=l,d=r.attributes;for(let f in d){let g=d[f],{array:v,itemSize:p}=g;v.copyWithin(e*p,u*p,(u+h)*p),g.addUpdateRange(e*p,h*p),g.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new qe,o=i.index,a=i.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(Uo.fromBufferAttribute(a,u))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new qt;this.getBoundingBoxAt(e,_c),_c.getCenter(r.center);let o=i.index,a=i.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let h=l;o&&(h=o.getX(h)),Uo.fromBufferAttribute(a,h),c=Math.max(c,r.center.distanceToSquared(Uo))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(vd);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);qs(this._multiDrawCounts,s),qs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),qs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),qs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),qs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Rt,this._initializeGeometry(r));let o=this.geometry;r.index&&qs(r.index.array,o.index.array);for(let a in r.attributes)qs(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;mi.material=this.material,mi.geometry.index=o.index,mi.geometry.attributes=o.attributes,mi.geometry.boundingBox===null&&(mi.geometry.boundingBox=new qe),mi.geometry.boundingSphere===null&&(mi.geometry.boundingSphere=new qt);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,u=s[l];mi.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,mi.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,mi.geometry.boundingBox),this.getBoundingSphereAt(l,mi.geometry.boundingSphere),mi.raycast(e,vc);for(let h=0,d=vc.length;h<d;h++){let f=vc[h];f.object=this,f.batchId=a,t.push(f)}vc.length=0}mi.material=null,mi.geometry.index=null,mi.geometry.attributes={},mi.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=1;r.wireframe&&(c=2,a=s.attributes.position.count>65535?4:2);let l=this._instanceInfo,u=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,f=this.perObjectFrustumCulled,g=this._indirectTexture,v=g.image.data,p=i.isArrayCamera?f_:h_;f&&(i.isArrayCamera?p.setFromArrayCamera(i):(Ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),p.setFromProjectionMatrix(Ri,i.coordinateSystem,i.reversedDepth)));let m=0;if(this.sortObjects){Ri.copy(this.matrixWorld).invert(),Uo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Ri),xp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Ri);for(let _=0,b=l.length;_<b;_++)if(l[_].visible&&l[_].active){let w=l[_].geometryIndex;this.getMatrixAt(_,Ri),this.getBoundingSphereAt(w,Ws).applyMatrix4(Ri);let E=!1;if(f&&(E=!p.intersectsSphere(Ws)),!E){let x=d[w],T=p_.subVectors(Ws.center,Uo).dot(xp);xd.push(x.start,x.count,T,_)}}let y=xd.list,M=this.customSort;M===null?y.sort(r.transparent?u_:l_):M.call(this,y,i);for(let _=0,b=y.length;_<b;_++){let w=y[_];u[m]=w.start*a*c,h[m]=w.count*c,v[m]=w.index,m++}xd.reset()}else for(let y=0,M=l.length;y<M;y++)if(l[y].visible&&l[y].active){let _=l[y].geometryIndex,b=!1;if(f&&(this.getMatrixAt(y,Ri),this.getBoundingSphereAt(_,Ws).applyMatrix4(Ri),b=!p.intersectsSphere(Ws)),!b){let w=d[_];u[m]=w.start*a*c,h[m]=w.count*c,v[m]=y,m++}}g.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,s,r,o){this.onBeforeRender(e,null,s,r,o)}},Xr=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new I,Gc=new I,yp=new ye,Oo=new Ki,xc=new qt,yd=new I,bp=new I,Tn=class extends St{constructor(e=new Rt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Vc.fromBufferAttribute(t,s-1),Gc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Vc.distanceTo(Gc);e.setAttribute("lineDistance",new oi(i,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;yp.copy(s).invert(),Oo.copy(e.ray).applyMatrix4(yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){let m=u.getX(v),y=u.getX(v+1),M=yc(this,e,Oo,c,m,y,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(f),m=yc(this,e,Oo,c,v,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){let m=yc(this,e,Oo,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=yc(this,e,Oo,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Vc.fromBufferAttribute(a,s),Gc.fromBufferAttribute(a,r),t.distanceSqToSegment(Vc,Gc,yd,bp)>i)return;yd.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(yd);if(!(l<e.near||l>e.far))return{distance:l,point:bp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Mp=new I,Sp=new I,gs=class extends Tn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new oi(i,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_s=class extends Tn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new ye,Id=new Ki,bc=new qt,Mc=new I,vs=class extends St{constructor(e=new Rt,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;wp.copy(s).invert(),Id.copy(e.ray).applyMatrix4(wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let p=l.getX(g);Mc.fromBufferAttribute(h,p),Tp(Mc,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Mc.fromBufferAttribute(h,g),Tp(Mc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tp(n,e,t,i,s,r,o){let a=Id.distanceSqToPoint(n);if(a<t){let c=new I;Id.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends jt{constructor(e=[],t=Ss,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends jt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hn=class extends jt{constructor(e,t,i=$i,s,r,o,a=Et,c=Et,l,u=Sn,h=1){if(u!==Sn&&u!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wc=class extends hn{constructor(e,t=$i,i=Ss,s,r,o=Et,a=Et,c,l=Sn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xs=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new oi(l,3)),this.setAttribute("normal",new oi(u,3)),this.setAttribute("uv",new oi(h,2));function g(v,p,m,y,M,_,b,w,E,x,T){let C=_/E,R=b/x,P=_/2,D=b/2,O=w/2,N=E+1,z=x+1,q=0,J=0,$=new I;for(let ne=0;ne<z;ne++){let se=ne*R-D;for(let he=0;he<N;he++){let Ge=he*C-P;$[v]=Ge*y,$[p]=se*M,$[m]=O,l.push($.x,$.y,$.z),$[v]=0,$[p]=0,$[m]=w>0?1:-1,u.push($.x,$.y,$.z),h.push(he/E),h.push(1-ne/x),q+=1}}for(let ne=0;ne<x;ne++)for(let se=0;se<E;se++){let he=d+se+N*ne,Ge=d+se+N*(ne+1),ut=d+(se+1)+N*(ne+1),He=d+(se+1)+N*ne;c.push(he,Ge,He),c.push(Ge,ut,He),J+=6}a.addGroup(f,J,T),f+=J,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tr=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let y=m*d-o;for(let M=0;M<l;M++){let _=M*h-r;g.push(_,-y,0),v.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let M=y+l*m,_=y+l*(m+1),b=y+1+l*(m+1),w=y+1+l*m;f.push(M,_,w),f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new oi(g,3)),this.setAttribute("normal",new oi(v,3)),this.setAttribute("uv",new oi(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ep(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mi(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Be.workingColorSpace}var Qi={clone:ur,merge:Mi},__=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=__,this.fragmentShader=v_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=g_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(s.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zr=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jo=class extends vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},$o=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qc=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xc=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function x_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Ap(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function y_(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var En=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends En{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ed,endingEnd:Ed}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ad:r=e,a=2*t-i;break;case Cd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ad:o=e,c=2*i-t;break;case Cd:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+y*o[l+b]+M*o[c+b]+_*o[h+b];return r}},Zc=class extends En{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Kc=class extends En{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends En{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=f*d+g*2,y=h[m],M=h[m+1],_=e*d+g*2,b=u[_],w=u[_+1],E=(i-t)/(s-t),x,T,C,R,P;for(let D=0;D<8;D++){x=E*E,T=x*E,C=1-E,R=C*C,P=R*C;let N=P*t+3*R*E*y+3*C*x*b+T*s-i;if(Math.abs(N)<1e-10)break;let z=3*R*(y-t)+6*C*E*(b-y)+3*x*(s-b);if(Math.abs(z)<1e-10)break;E=E-N/z,E=Math.max(0,Math.min(1,E))}r[g]=P*v+3*R*E*M+3*C*x*w+T*p}return r}},Li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sc(t,this.TimeBufferType),this.values=Sc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sc(e.times,Array),values:Sc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth;break;case Td:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Te("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return Td}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ne("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Tg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ac,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Js;var qn=class extends Li{constructor(e,t,i){super(e,t,i)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=js;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};Qo.prototype.ValueTypeName="color";var Xn=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};Xn.prototype.ValueTypeName="number";var Jc=class extends En{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)_i.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yn=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Zn=class extends Li{constructor(e,t,i){super(e,t,i)}};Zn.prototype.ValueTypeName="string";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=js;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}};ys.prototype.ValueTypeName="vector";var ea=class{constructor(e="",t=-1,i=[],s=im){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(M_(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Li.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=x_(c);c=Ap(c,1,u),l=Ap(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Xn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xn;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return Qo;case"quaternion":return Yn;case"bool":case"boolean":return qn;case"string":return Zn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function M_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=b_(n.type);if(n.times===void 0){let t=[],i=[];y_(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Mn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Cp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Cp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Cp(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $c=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new $c,Ji=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vn={},Ld=class extends Error{constructor(e,t){super(e),this.response=t}},Kn=class extends Ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vn[e]!==void 0){Vn[e].push({onLoad:t,onProgress:i,onError:s});return}Vn[e]=[],Vn[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Vn[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,v=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:M,value:_})=>{if(M)m.close();else{v+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let w=0,E=u.length;w<E;w++){let x=u[w];x.onProgress&&x.onProgress(b)}m.enqueue(_),y()}},M=>{m.error(M)})}}});return new Response(p)}else throw new Ld(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Mn.add(`file:${e}`,l);let u=Vn[e];delete Vn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Vn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Vn[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=new WeakMap,Qc=class extends Ji{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Lr.get(o);h===void 0&&(h=[],Lr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=kr("img");function c(){u(),t&&t(this);let h=Lr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Lr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Mn.remove(`image:${e}`);let d=Lr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ta=class extends Ji{constructor(e){super(e)}load(e,t,i,s){let r=new jt,o=new Qc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ir=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ia=class extends ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bd=new ye,Rp=new I,Pp=new I,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rp),Pp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pp),t.updateMatrixWorld(),bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Hr||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wc=new I,Tc=new _i,bn=new I,sa=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wc,Tc,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(wc,Tc,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new I,Ip=new fe,Lp=new fe,Wt=class extends sa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Ip,Lp),t.subVectors(Lp,Ip)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dd=class extends na{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ra=class extends ir{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nd=class extends na{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},nr=class extends ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},An=class extends sa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends na{constructor(){super(new An(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Md=new WeakMap,oa=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Md.has(o)===!0?(s&&s(Md.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){Mn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e)}).catch(function(l){s&&s(l),Md.set(c,l),Mn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Nr=1,el=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Dr,Nr,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Dr,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},tl=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},aa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=S_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function S_(){this._document.hidden===!1&&this.reset()}var eh="\\[\\]\\.:\\/",w_=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",T_="[^"+eh.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",th),A_=/(WCOD+)?/.source.replace("WCOD",T_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),R_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),P_=new RegExp("^"+E_+A_+C_+R_+"$"),I_=["material","materials","bones","map"],Ud=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w_,"")}static parseTrackName(e){let t=P_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);I_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Ud;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QS=new Float32Array(1);var Dp=new ye,sr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ki(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(e,t=!0,i=[]){return Od(e,this,i,t),i.sort(Np),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Od(e[s],this,i,t);return i.sort(Np),i}};function Np(n,e){return n.distance-e.distance}function Od(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Od(r[o],e,t,!0)}}var bs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Oe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ah=class ah{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ah.prototype.isMatrix2=!0;var Bd=ah;var Fp=new I,Ec=new I,Fr=new I,Ur=new I,Sd=new I,L_=new I,D_=new I,Ei=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Fp.subVectors(e,this.start),Ec.subVectors(this.end,this.start);let i=Ec.dot(Ec);if(i===0)return 0;let r=Ec.dot(Fp)/i;return t&&(r=Oe(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=L_,i=D_){let s=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;Fr.subVectors(l,a),Ur.subVectors(u,c),Sd.subVectors(a,c);let h=Fr.dot(Fr),d=Ur.dot(Ur),f=Ur.dot(Sd);if(h<=s&&d<=s)return t.copy(a),i.copy(c),t.sub(i),t.dot(t);if(h<=s)r=0,o=f/d,o=Oe(o,0,1);else{let g=Fr.dot(Sd);if(d<=s)o=0,r=Oe(-g/h,0,1);else{let v=Fr.dot(Ur),p=h*d-v*v;p!==0?r=Oe((v*f-g*d)/p,0,1):r=0,o=(v*r+f)/d,o<0?(o=0,r=Oe(-g/h,0,1)):o>1&&(o=1,r=Oe((v-g)/h,0,1))}}return t.copy(a).addScaledVector(Fr,r),i.copy(c).addScaledVector(Ur,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ca=class extends dn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Te("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ih(n,e,t,i){let s=N_(i);switch(t){case Zd:return n*e;case dl:return n*e/s.components*s.byteLength;case va:return n*e/s.components*s.byteLength;case Ts:return n*e*2/s.components*s.byteLength;case hl:return n*e*2/s.components*s.byteLength;case Kd:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case fl:return n*e*4/s.components*s.byteLength;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:case _l:return Math.max(n,16)*Math.max(e,8)/4;case pl:case gl:return Math.max(n,8)*Math.max(e,8)/2;case vl:case xl:case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yl:case Sa:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bl:case Hl:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wa:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N_(n){switch(n){case bi:case Wd:return{byteLength:1,components:1};case Jr:case qd:case li:return{byteLength:2,components:1};case ll:case ul:return{byteLength:2,components:4};case $i:case cl:case Ti:return{byteLength:4,components:1};case Xd:case Yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Hm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function F_(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var U_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O_=`#ifdef USE_ALPHAHASH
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
#endif`,B_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V_=`#ifdef USE_AOMAP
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
#endif`,G_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W_=`#ifdef USE_BATCHING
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
#endif`,q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K_=`#ifdef USE_IRIDESCENCE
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
#endif`,j_=`#ifdef USE_BUMPMAP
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
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rv=`#define PI 3.141592653589793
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
} // validated`,ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Nv=`uniform sampler2D dfgLUT;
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
}`,Fv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,ny=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,ly=`#define TOON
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
}`,uy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:U_,alphahash_pars_fragment:O_,alphamap_fragment:B_,alphamap_pars_fragment:H_,alphatest_fragment:k_,alphatest_pars_fragment:z_,aomap_fragment:V_,aomap_pars_fragment:G_,batching_pars_vertex:W_,batching_vertex:q_,begin_vertex:X_,beginnormal_vertex:Y_,bsdfs:Z_,iridescence_fragment:K_,bumpmap_pars_fragment:j_,clipping_planes_fragment:J_,clipping_planes_pars_fragment:$_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:ev,color_fragment:tv,color_pars_fragment:iv,color_pars_vertex:nv,color_vertex:sv,common:rv,cube_uv_reflection_fragment:ov,defaultnormal_vertex:av,displacementmap_pars_vertex:cv,displacementmap_vertex:lv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:hv,colorspace_pars_fragment:fv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Cv,envmap_vertex:vv,fog_vertex:xv,fog_pars_vertex:yv,fog_fragment:bv,fog_pars_fragment:Mv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:wv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Av,lights_toon_fragment:Rv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Fv,lights_fragment_maps:Uv,lights_fragment_end:Ov,lightprobes_pars_fragment:Bv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Vv,map_fragment:Gv,map_pars_fragment:Wv,map_particle_fragment:qv,map_particle_pars_fragment:Xv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Kv,morphcolor_vertex:jv,morphnormal_vertex:Jv,morphtarget_pars_vertex:$v,morphtarget_vertex:Qv,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:ix,normal_pars_vertex:nx,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:cx,iridescence_pars_fragment:lx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:hx,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:xx,shadowmap_vertex:yx,shadowmask_pars_fragment:bx,skinbase_vertex:Mx,skinning_pars_vertex:Sx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ex,specularmap_pars_fragment:Ax,tonemapping_fragment:Cx,tonemapping_pars_fragment:Rx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Fx,background_vert:Ux,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:Hx,cube_vert:kx,cube_frag:zx,depth_vert:Vx,depth_frag:Gx,distance_vert:Wx,distance_frag:qx,equirect_vert:Xx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:Kx,meshbasic_vert:jx,meshbasic_frag:Jx,meshlambert_vert:$x,meshlambert_frag:Qx,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:iy,meshnormal_frag:ny,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:oy,meshphysical_frag:ay,meshtoon_vert:cy,meshtoon_frag:ly,points_vert:uy,points_frag:dy,shadow_vert:hy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},pe={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Pn={basic:{uniforms:Mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Mi([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Mi([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new be(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Mi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Mi([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Mi([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Mi([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Mi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Mi([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Mi([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Mi([pe.lights,pe.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Pn.physical={uniforms:Mi([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Xl={r:0,b:0,g:0},gy=new ye,km=new Ue;km.set(-1,0,0,0,1,0,0,0,1);function _y(n,e,t,i,s,r){let o=new be(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(y){let M=!1,_=f(y);_===null?p(o,a):_&&_.isColor&&(p(_,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,M){let _=f(M);_&&(_.isCubeTexture||_.mapping===_a)?(l===void 0&&(l=new Ze(new xs(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:ur(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(km),l.material.toneMapped=Be.getTransfer(_.colorSpace)!==tt,(u!==_||h!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ze(new tr(2,2),new Dt({name:"BackgroundMaterial",uniforms:ur(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Be.getTransfer(_.colorSpace)!==tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(Xl,Qd(n)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:g,addToRenderList:v,dispose:m}}function vy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(R,P,D,O,N){let z=!1,q=h(R,O,D,P);r!==q&&(r=q,l(r.object)),z=f(R,O,D,N),z&&g(R,O,D,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(R,P,D,O),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function h(R,P,D,O){let N=O.wireframe===!0,z=i[P.id];z===void 0&&(z={},i[P.id]=z);let q=R.isInstancedMesh===!0?R.id:0,J=z[q];J===void 0&&(J={},z[q]=J);let $=J[D.id];$===void 0&&($={},J[D.id]=$);let ne=$[N];return ne===void 0&&(ne=d(c()),$[N]=ne),ne}function d(R){let P=[],D=[],O=[];for(let N=0;N<t;N++)P[N]=0,D[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:O,object:R,attributes:{},index:null}}function f(R,P,D,O){let N=r.attributes,z=P.attributes,q=0,J=D.getAttributes();for(let $ in J)if(J[$].location>=0){let se=N[$],he=z[$];if(he===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),se===void 0||se.attribute!==he||he&&se.data!==he.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(R,P,D,O){let N={},z=P.attributes,q=0,J=D.getAttributes();for(let $ in J)if(J[$].location>=0){let se=z[$];se===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(se=R.instanceColor));let he={};he.attribute=se,se&&se.data&&(he.data=se.data),N[$]=he,q++}r.attributes=N,r.attributesNum=q,r.index=O}function v(){let R=r.newAttributes;for(let P=0,D=R.length;P<D;P++)R[P]=0}function p(R){m(R,0)}function m(R,P){let D=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;D[R]=1,O[R]===0&&(n.enableVertexAttribArray(R),O[R]=1),N[R]!==P&&(n.vertexAttribDivisor(R,P),N[R]=P)}function y(){let R=r.newAttributes,P=r.enabledAttributes;for(let D=0,O=P.length;D<O;D++)P[D]!==R[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function M(R,P,D,O,N,z,q){q===!0?n.vertexAttribIPointer(R,P,D,N,z):n.vertexAttribPointer(R,P,D,O,N,z)}function _(R,P,D,O){v();let N=O.attributes,z=D.getAttributes(),q=P.defaultAttributeValues;for(let J in z){let $=z[J];if($.location>=0){let ne=N[J];if(ne===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor)),ne!==void 0){let se=ne.normalized,he=ne.itemSize,Ge=e.get(ne);if(Ge===void 0)continue;let ut=Ge.buffer,He=Ge.type,Z=Ge.bytesPerElement,ie=He===n.INT||He===n.UNSIGNED_INT||ne.gpuType===cl;if(ne.isInterleavedBufferAttribute){let ee=ne.data,Ce=ee.stride,De=ne.offset;if(ee.isInstancedInterleavedBuffer){for(let Le=0;Le<$.locationSize;Le++)m($.location+Le,ee.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Le=0;Le<$.locationSize;Le++)p($.location+Le);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Le=0;Le<$.locationSize;Le++)M($.location+Le,he/$.locationSize,He,se,Ce*Z,(De+he/$.locationSize*Le)*Z,ie)}else{if(ne.isInstancedBufferAttribute){for(let ee=0;ee<$.locationSize;ee++)m($.location+ee,ne.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ee=0;ee<$.locationSize;ee++)p($.location+ee);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let ee=0;ee<$.locationSize;ee++)M($.location+ee,he/$.locationSize,He,se,he*Z,he/$.locationSize*ee*Z,ie)}}else if(q!==void 0){let se=q[J];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv($.location,se);break;case 3:n.vertexAttrib3fv($.location,se);break;case 4:n.vertexAttrib4fv($.location,se);break;default:n.vertexAttrib1fv($.location,se)}}}}y()}function b(){T();for(let R in i){let P=i[R];for(let D in P){let O=P[D];for(let N in O){let z=O[N];for(let q in z)u(z[q].object),delete z[q];delete O[N]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let D in P){let O=P[D];for(let N in O){let z=O[N];for(let q in z)u(z[q].object),delete z[q];delete O[N]}}delete i[R.id]}function E(R){for(let P in i){let D=i[P];for(let O in D){let N=D[O];if(N[R.id]===void 0)continue;let z=N[R.id];for(let q in z)u(z[q].object),delete z[q];delete N[R.id]}}}function x(R){for(let P in i){let D=i[P],O=R.isInstancedMesh===!0?R.id:0,N=D[O];if(N!==void 0){for(let z in N){let q=N[z];for(let J in q)u(q[J].object),delete q[J];delete N[z]}delete D[O],Object.keys(D).length===0&&delete i[P]}}}function T(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function xy(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ai&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let x=E===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==bi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ti&&!x)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Te("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function by(n){let e=this,t=null,i=0,s=!1,r=!1,o=new gi,a=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let y=r?0:i,M=y*4,_=m.clippingState||null;c.value=_,_=u(g,d,M,f);for(let b=0;b!==M;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Es=4,_m=[.125,.215,.35,.446,.526,.582],dr=20,My=256,Ea=new An,vm=new be,ch=null,lh=0,uh=0,dh=!1,Sy=new I,io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Sy}=r;ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,lh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:li,format:ai,colorSpace:ci,depthBuffer:!1},s=xm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xm(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wy(r)),this._blurMaterial=Ey(r,e,t),this._ggxMaterial=Ty(r,e,t)}return s}_compileMaterial(e){let t=new Ze(new Rt,e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,s,r){let c=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(vm),h.toneMapping=pn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new xs,new Hi({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,p=v.material,m=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(vm),m=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let b=this._cubeSize;eo(s,_*b,M>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(v,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ss||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ym());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;eo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ea)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=0+l*1.25,f=h*d,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-Es?i-g+Es:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,eo(r,p,m,3*v,2*v),s.setRenderTarget(r),s.render(a,Ea),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,eo(e,p,m,3*v,2*v),s.setRenderTarget(e),s.render(a,Ea)}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=l;let d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):dr;p>dr&&Te(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${dr}`);let m=[],y=0;for(let E=0;E<dr;++E){let x=E/v,T=Math.exp(-x*x/2);m.push(T),E===0?y+=T:E<p&&(y+=2*T)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let _=this._sizeLods[s],b=3*_*(s>M-Es?s-M+Es:0),w=4*(this._cubeSize-_);eo(t,b,w,3*_,2*_),c.setRenderTarget(t),c.render(h,Ea)}};function wy(n){let e=[],t=[],i=[],s=n,r=n-Es+1+_m.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Es?c=_m[o-n+Es-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,x=w>2?0:-1,T=[E,x,0,E+2/3,x,0,E+2/3,x+1,0,E,x,0,E+2/3,x+1,0,E,x+1,0];y.set(T,v*g*w),M.set(d,p*g*w);let C=[w,w,w,w,w,w];_.set(C,m*g*w)}let b=new Rt;b.setAttribute("position",new nt(y,v)),b.setAttribute("uv",new nt(M,p)),b.setAttribute("faceIndex",new nt(_,m)),i.push(new Ze(b,null)),s>Es&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function xm(n,e,t){let i=new Xt(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ty(n,e,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:My,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:jl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Ey(n,e,t){let i=new Float32Array(dr),s=new I(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function ym(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function bm(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zt,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}var Zl=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:zt});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===mn&&(t.minFilter=kt),new el(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function Ay(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===rl||f===ol)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Zl(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",l),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,g=f===rl||f===ol,v=f===Ss||f===cr;if(g||v){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new io(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new io(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,f){return f===rl?d.mapping=Ss:f===ol&&(d.mapping=cr),d}function c(d){let f=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Cy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ys("WebGLRenderer: "+i+" extension not supported."),s}}}function Ry(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,v=0;if(g===void 0)return;if(f!==null){let y=f.array;v=f.version;for(let M=0,_=y.length;M<_;M+=3){let b=y[M+0],w=y[M+1],E=y[M+2];d.push(b,w,w,E,E,b)}}else{let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let b=M+0,w=M+1,E=M+2;d.push(b,w,w,E,E,b)}}let p=new(g.count>=65535?Wo:Go)(d,1);p.version=v;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Py(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*o,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Iy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ly(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let T=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*b*4*h),E=new Vo(w,_,b,h);E.type=Ti,E.needsUpdate=!0;let x=M*4;for(let C=0;C<h;C++){let R=p[C],P=m[C],D=y[C],O=_*b*4*C;for(let N=0;N<R.count;N++){let z=N*x;f===!0&&(s.fromBufferAttribute(R,N),w[O+z+0]=s.x,w[O+z+1]=s.y,w[O+z+2]=s.z,w[O+z+3]=0),g===!0&&(s.fromBufferAttribute(P,N),w[O+z+4]=s.x,w[O+z+5]=s.y,w[O+z+6]=s.z,w[O+z+7]=0),v===!0&&(s.fromBufferAttribute(D,N),w[O+z+8]=s.x,w[O+z+9]=s.y,w[O+z+10]=s.z,w[O+z+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new fe(_,b)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Dy(n,e,t,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ny={[da]:"LINEAR_TONE_MAPPING",[ha]:"REINHARD_TONE_MAPPING",[fa]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[ga]:"AGX_TONE_MAPPING",[ar]:"NEUTRAL_TONE_MAPPING",[ma]:"CUSTOM_TONE_MAPPING"};function Fy(n,e,t,i,s,r){let o=new Xt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new hn(e,t):void 0}),a=new Xt(e,t,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new Rt;c.setAttribute("position",new oi([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new oi([0,2,0,0,2,0],2));let l=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ze(c,l),h=new An(-1,1,1,-1,0,1),d=null,f=null,g=!1,v,p=null,m=[],y=!1;this.setSize=function(M,_){o.setSize(M,_),a.setSize(M,_);for(let b=0;b<m.length;b++){let w=m[b];w.setSize&&w.setSize(M,_)}},this.setEffects=function(M){m=M,y=m.length>0&&m[0].isRenderPass===!0;let _=o.width,b=o.height;for(let w=0;w<m.length;w++){let E=m[w];E.setSize&&E.setSize(_,b)}},this.begin=function(M,_){if(g||M.toneMapping===pn&&m.length===0)return!1;if(p=_,_!==null){let b=_.width,w=_.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return y===!1&&M.setRenderTarget(o),v=M.toneMapping,M.toneMapping=pn,!0},this.hasRenderPass=function(){return y},this.end=function(M,_){M.toneMapping=v,g=!0;let b=o,w=a;for(let E=0;E<m.length;E++){let x=m[E];if(x.enabled!==!1&&(x.render(M,w,b,_),x.needsSwap!==!1)){let T=b;b=w,w=T}}if(d!==M.outputColorSpace||f!==M.toneMapping){d=M.outputColorSpace,f=M.toneMapping,l.defines={},Be.getTransfer(d)===tt&&(l.defines.SRGB_TRANSFER="");let E=Ny[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(p),M.render(u,h),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),l.dispose()}}var zm=new jt,ph=new hn(1,1),Vm=new Vo,Gm=new kc,Wm=new Zo,Mm=[],Sm=[],wm=new Float32Array(16),Tm=new Float32Array(9),Em=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jl(n,e){let t=Sm[e];t===void 0&&(t=new Int32Array(e),Sm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Em.set(i),n.uniformMatrix2fv(this.addr,!1,Em),Qt(t,i)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Tm.set(i),n.uniformMatrix3fv(this.addr,!1,Tm),Qt(t,i)}}function Vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;wm.set(i),n.uniformMatrix4fv(this.addr,!1,wm),Qt(t,i)}}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function Yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=t.isReversedDepthBuffer()?ql:Wl,r=ph):r=zm,t.setTexture2D(e||r,s)}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gm,s)}function Qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wm,s)}function eb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vm,s)}function tb(n){switch(n){case 5126:return Uy;case 35664:return Oy;case 35665:return By;case 35666:return Hy;case 35674:return ky;case 35675:return zy;case 35676:return Vy;case 5124:case 35670:return Gy;case 35667:case 35671:return Wy;case 35668:case 35672:return qy;case 35669:case 35673:return Xy;case 5125:return Yy;case 36294:return Zy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return eb}}function ib(n,e){n.uniform1fv(this.addr,e)}function nb(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function sb(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function rb(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function ob(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ab(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cb(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lb(n,e){n.uniform1iv(this.addr,e)}function ub(n,e){n.uniform2iv(this.addr,e)}function db(n,e){n.uniform3iv(this.addr,e)}function hb(n,e){n.uniform4iv(this.addr,e)}function fb(n,e){n.uniform1uiv(this.addr,e)}function pb(n,e){n.uniform2uiv(this.addr,e)}function mb(n,e){n.uniform3uiv(this.addr,e)}function gb(n,e){n.uniform4uiv(this.addr,e)}function _b(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ph:o=zm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function vb(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gm,r[o])}function xb(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wm,r[o])}function yb(n,e,t){let i=this.cache,s=e.length,r=Jl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vm,r[o])}function bb(n){switch(n){case 5126:return ib;case 35664:return nb;case 35665:return sb;case 35666:return rb;case 35674:return ob;case 35675:return ab;case 35676:return cb;case 5124:case 35670:return lb;case 35667:case 35671:return ub;case 35668:case 35672:return db;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return yb}}var mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tb(t.type)}},gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bb(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Am(n,e){n.seq.push(e),n.map[e.id]=e}function Mb(n,e,t){let i=n.name,s=i.length;for(hh.lastIndex=0;;){let r=hh.exec(i),o=hh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Am(t,l===void 0?new mh(a,n,e):new gh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new _h(a),Am(t,h)),t=h}}}var to=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Mb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Sb=37297,wb=0;function Tb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Rm=new Ue;function Eb(n){Be._getMatrix(Rm,Be.workingColorSpace,n);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(Be.getTransfer(n)){case ko:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tb(n.getShaderSource(e),a)}else return r}function Ab(n,e){let t=Eb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Cb={[da]:"Linear",[ha]:"Reinhard",[fa]:"Cineon",[pa]:"ACESFilmic",[ga]:"AgX",[ar]:"Neutral",[ma]:"Custom"};function Rb(n,e){let t=Cb[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new I;function Pb(){Be.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Lb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Db(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ca(n){return n!==""}function Im(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(Nb,Ub)}var Fb=new Map;function Ub(n,e){let t=Ve[e];if(t===void 0){let i=Fb.get(e);if(i!==void 0)t=Ve[i],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vh(t)}var Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(n){return n.replace(Ob,Bb)}function Bb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nm(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Hb={[rr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function kb(n){return Hb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zb={[Ss]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"};function Vb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":zb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Gb={[cr]:"ENVMAP_MODE_REFRACTION"};function Wb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qb={[sl]:"ENVMAP_BLENDING_MULTIPLY",[Qp]:"ENVMAP_BLENDING_MIX",[em]:"ENVMAP_BLENDING_ADD"};function Xb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qb[n.combine]||"ENVMAP_BLENDING_NONE"}function Yb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Zb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kb(t),l=Vb(t),u=Wb(t),h=Xb(t),d=Yb(t),f=Ib(t),g=Lb(r),v=s.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ca).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ca).join(`
`),m.length>0&&(m+=`
`)):(p=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),m=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==pn?Rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),o=vh(o),o=Im(o,t),o=Lm(o,t),a=vh(a),a=Im(a,t),a=Lm(a,t),o=Dm(o),a=Dm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+p+o,_=y+m+a,b=Cm(s,s.VERTEX_SHADER,M),w=Cm(s,s.FRAGMENT_SHADER,_);s.attachShader(v,b),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(w)||"",N=P.trim(),z=D.trim(),q=O.trim(),J=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,w);else{let ne=Pm(s,b,"vertex"),se=Pm(s,w,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+ne+`
`+se)}else N!==""?Te("WebGLProgram: Program Info Log:",N):(z===""||q==="")&&($=!1);$&&(R.diagnostics={runnable:J,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(w),x=new to(s,v),T=Db(s,v)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,Sb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var Kb=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=Kb++,this.code=e,this.usedTimes=0}};function jb(n){return n===Ts||n===Sa||n===wa}function Jb(n,e,t,i,s,r){let o=new Gr,a=new xh,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,T,C,R,P,D){let O=R.fog,N=P.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||z,q),$=J&&J.mapping===_a?J.image.height:null,ne=f[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Te("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let se=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,he=se!==void 0?se.length:0,Ge=0;N.morphAttributes.position!==void 0&&(Ge=1),N.morphAttributes.normal!==void 0&&(Ge=2),N.morphAttributes.color!==void 0&&(Ge=3);let ut,He,Z,ie;if(ne){let Me=Pn[ne];ut=Me.vertexShader,He=Me.fragmentShader}else{ut=x.vertexShader,He=x.fragmentShader;let Me=a.getVertexShaderStage(x),It=a.getFragmentShaderStage(x);a.update(x,Me,It),Z=Me.id,ie=It.id}let ee=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),De=P.isInstancedMesh===!0,Le=P.isBatchedMesh===!0,at=!!x.map,ze=!!x.matcap,it=!!J,je=!!x.aoMap,Ye=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,Ct=!!x.normalMap,Pt=!!x.displacementMap,Ot=!!x.emissiveMap,yt=!!x.metalnessMap,Tt=!!x.roughnessMap,U=x.anisotropy>0,ni=x.clearcoat>0,$e=x.dispersion>0,L=x.iridescence>0,S=x.sheen>0,H=x.transmission>0,k=U&&!!x.anisotropyMap,X=ni&&!!x.clearcoatMap,te=ni&&!!x.clearcoatNormalMap,ce=ni&&!!x.clearcoatRoughnessMap,Y=L&&!!x.iridescenceMap,K=L&&!!x.iridescenceThicknessMap,le=S&&!!x.sheenColorMap,Ee=S&&!!x.sheenRoughnessMap,ae=!!x.specularMap,re=!!x.specularColorMap,Se=!!x.specularIntensityMap,Pe=H&&!!x.transmissionMap,Fe=H&&!!x.thicknessMap,F=!!x.gradientMap,ue=!!x.alphaMap,j=x.alphaTest>0,de=!!x.alphaHash,_e=!!x.extensions,Q=pn;x.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Q=n.toneMapping);let Ae={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:He,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Le,batchingColor:Le&&P._colorsTexture!==null,instancing:De,instancingColor:De&&P.instanceColor!==null,instancingMorph:De&&P.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:at,matcap:ze,envMap:it,envMapMode:it&&J.mapping,envMapCubeUVHeight:$,aoMap:je,lightMap:Ye,bumpMap:wt,normalMap:Ct,displacementMap:Pt,emissiveMap:Ot,normalMapObjectSpace:Ct&&x.normalMapType===sm,normalMapTangentSpace:Ct&&x.normalMapType===Qr,packedNormalMap:Ct&&x.normalMapType===Qr&&jb(x.normalMap.format),metalnessMap:yt,roughnessMap:Tt,anisotropy:U,anisotropyMap:k,clearcoat:ni,clearcoatMap:X,clearcoatNormalMap:te,clearcoatRoughnessMap:ce,dispersion:$e,iridescence:L,iridescenceMap:Y,iridescenceThicknessMap:K,sheen:S,sheenColorMap:le,sheenRoughnessMap:Ee,specularMap:ae,specularColorMap:re,specularIntensityMap:Se,transmission:H,transmissionMap:Pe,thicknessMap:Fe,gradientMap:F,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:j,alphaHash:de,combine:x.combine,mapUv:at&&g(x.map.channel),aoMapUv:je&&g(x.aoMap.channel),lightMapUv:Ye&&g(x.lightMap.channel),bumpMapUv:wt&&g(x.bumpMap.channel),normalMapUv:Ct&&g(x.normalMap.channel),displacementMapUv:Pt&&g(x.displacementMap.channel),emissiveMapUv:Ot&&g(x.emissiveMap.channel),metalnessMapUv:yt&&g(x.metalnessMap.channel),roughnessMapUv:Tt&&g(x.roughnessMap.channel),anisotropyMapUv:k&&g(x.anisotropyMap.channel),clearcoatMapUv:X&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:te&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(x.sheenRoughnessMap.channel),specularMapUv:ae&&g(x.specularMap.channel),specularColorMapUv:re&&g(x.specularColorMap.channel),specularIntensityMapUv:Se&&g(x.specularIntensityMap.channel),transmissionMapUv:Pe&&g(x.transmissionMap.channel),thicknessMapUv:Fe&&g(x.thicknessMap.channel),alphaMapUv:ue&&g(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ct||U),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(at||ue),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ce,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ge,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:at&&x.map.isVideoTexture===!0&&Be.getTransfer(x.map.colorSpace)===tt,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&Be.getTransfer(x.emissiveMap.colorSpace)===tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yi,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&x.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(T,x),y(T,x),T.push(n.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function y(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let T=f[x.type],C;if(T){let R=Pn[T];C=Qi.clone(R.uniforms)}else C=x.uniforms;return C}function _(x,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new Zb(n,T,x,s),l.push(C),u.set(T,C)),C}function b(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:M,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:E}}function $b(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Um(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,v,p,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=m),e++,y}function c(d,f,g,v,p,m){let y=a(d,f,g,v,p,m);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function l(d,f,g,v,p,m){let y=a(d,f,g,v,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f,g){t.length>1&&t.sort(d||Qb),i.length>1&&i.sort(f||Fm),s.length>1&&s.sort(f||Fm),g&&(t.reverse(),i.reverse(),s.reverse())}function h(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function eM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Um,n.set(i,[o])):s>=r.length?(o=new Um,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function tM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new be};break;case"SpotLight":t={position:new I,direction:new I,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function iM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var nM=0;function sM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rM(n){let e=new tM,t=iM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new ye,o=new ye;function a(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,M=0,_=0,b=0,w=0,E=0;l.sort(sM);for(let T=0,C=l.length;T<C;T++){let R=l[T],P=R.color,D=R.intensity,O=R.distance,N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ts?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*D,h+=P.g*D,d+=P.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],D);E++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[f]=J,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=R.shadow.matrix,y++}i.directional[f]=z,f++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(P).multiplyScalar(D),z.distance=O,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[v]=z;let q=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,q.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=q.matrix,R.castShadow){let J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=N,_++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(P).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=z,p++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let q=R.shadow,J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=z,g++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[m]=z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let x=i.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==v||x.rectAreaLength!==p||x.hemiLength!==m||x.numDirectionalShadows!==y||x.numPointShadows!==M||x.numSpotShadows!==_||x.numSpotMaps!==b||x.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,x.directionalLength=f,x.pointLength=g,x.spotLength=v,x.rectAreaLength=p,x.hemiLength=m,x.numDirectionalShadows=y,x.numPointShadows=M,x.numSpotShadows=_,x.numSpotMaps=b,x.numLightProbes=E,i.version=nM++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0,p=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let M=l[m];if(M.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(M.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function Om(n){let e=new rM(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function o(d){t.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function oM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Om(n),e.set(s,[a])):r>=o.length?(a=new Om(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`,lM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],uM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Bm=new ye,Aa=new I,fh=new I;function dM(n,e,t){let i=new Wn,s=new fe,r=new fe,o=new lt,a=new qc,c=new Xc,l={},u=t.maxTextureSize,h={[Pi]:Jt,[Jt]:Pi,[yi]:yi},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:aM,fragmentShader:cM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(w,E,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Bp&&(Te("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=rr);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(zt),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=m!==this.type;D&&E.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(N=>N.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,N=w.length;O<N;O++){let z=w[O],q=z.shadow;if(q===void 0){Te("WebGLShadowMap:",z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let J=q.getFrameExtents();s.multiply(J),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,q.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=$,q.map===null||D===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Kr){if(z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Xt(s.x,s.y,{format:Ts,type:li,minFilter:kt,magFilter:kt,generateMipmaps:!1}),q.map.texture.name=z.name+".shadowMap",q.map.depthTexture=new hn(s.x,s.y,Ti),q.map.depthTexture.name=z.name+".shadowMapDepth",q.map.depthTexture.format=Sn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et}else z.isPointLight?(q.map=new Zl(s.x),q.map.depthTexture=new Wc(s.x,$i)):(q.map=new Xt(s.x,s.y),q.map.depthTexture=new hn(s.x,s.y,$i)),q.map.depthTexture.name=z.name+".shadowMap",q.map.depthTexture.format=Sn,this.type===rr?(q.map.depthTexture.compareFunction=$?ql:Wl,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et);q.camera.updateProjectionMatrix()}let ne=q.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<ne;se++){if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,se),n.clear();else{se===0&&(n.setRenderTarget(q.map),n.clear());let he=q.getViewport(se);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),P.viewport(o)}if(z.isPointLight){let he=q.camera,Ge=q.matrix,ut=z.distance||he.far;ut!==he.far&&(he.far=ut,he.updateProjectionMatrix()),Aa.setFromMatrixPosition(z.matrixWorld),he.position.copy(Aa),fh.copy(he.position),fh.add(lM[se]),he.up.copy(uM[se]),he.lookAt(fh),he.updateMatrixWorld(),Ge.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Bm.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Bm,he.coordinateSystem,he.reversedDepth)}else q.updateMatrices(z);i=q.getFrustum(),_(E,x,q.camera,z,this.type)}q.isPointLightShadow!==!0&&this.type===Kr&&y(q,x),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,C,R)};function y(w,E){let x=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xt(s.x,s.y,{format:Ts,type:li})),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,x,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,x,f,v,null)}function M(w,E,x,T){let C=null,R=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)C=R;else if(C=x.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=C.uuid,D=E.uuid,O=l[P];O===void 0&&(O={},l[P]=O);let N=O[D];N===void 0&&(N=C.clone(),O[D]=N,E.addEventListener("dispose",b)),C=N}if(C.visible=E.visible,C.wireframe=E.wireframe,T===Kr?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:h[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=x}return C}function _(w,E,x,T,C){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Kr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let D=e.update(w),O=w.material;if(Array.isArray(O)){let N=D.groups;for(let z=0,q=N.length;z<q;z++){let J=N[z],$=O[J.materialIndex];if($&&$.visible){let ne=M(w,$,T,C);w.onBeforeShadow(n,w,E,x,D,ne,J),n.renderBufferDirect(x,null,D,ne,w,J),w.onAfterShadow(n,w,E,x,D,ne,J)}}}else if(O.visible){let N=M(w,O,T,C);w.onBeforeShadow(n,w,E,x,D,N,null),n.renderBufferDirect(x,null,D,N,w,null),w.onAfterShadow(n,w,E,x,D,N,null)}}let P=w.children;for(let D=0,O=P.length;D<O;D++)_(P[D],E,x,T,C)}function b(w){w.target.removeEventListener("dispose",b);for(let x in l){let T=l[x],C=w.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function hM(n,e){function t(){let F=!1,ue=new lt,j=null,de=new lt(0,0,0,0);return{setMask:function(_e){j!==_e&&!F&&(n.colorMask(_e,_e,_e,_e),j=_e)},setLocked:function(_e){F=_e},setClear:function(_e,Q,Ae,Me,It){It===!0&&(_e*=Me,Q*=Me,Ae*=Me),ue.set(_e,Q,Ae,Me),de.equals(ue)===!1&&(n.clearColor(_e,Q,Ae,Me),de.copy(ue))},reset:function(){F=!1,j=null,de.set(-1,0,0,0)}}}function i(){let F=!1,ue=!1,j=null,de=null,_e=null;return{setReversed:function(Q){if(ue!==Q){let Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ue=Q;let Me=_e;_e=null,this.setClear(Me)}},getReversed:function(){return ue},setTest:function(Q){Q?ee(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(Q){j!==Q&&!F&&(n.depthMask(Q),j=Q)},setFunc:function(Q){if(ue&&(Q=pm[Q]),de!==Q){switch(Q){case Pc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Q}},setLocked:function(Q){F=Q},setClear:function(Q){_e!==Q&&(_e=Q,ue&&(Q=1-Q),n.clearDepth(Q))},reset:function(){F=!1,j=null,de=null,_e=null,ue=!1}}}function s(){let F=!1,ue=null,j=null,de=null,_e=null,Q=null,Ae=null,Me=null,It=null;return{setTest:function(bt){F||(bt?ee(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(bt){ue!==bt&&!F&&(n.stencilMask(bt),ue=bt)},setFunc:function(bt,vn,xn){(j!==bt||de!==vn||_e!==xn)&&(n.stencilFunc(bt,vn,xn),j=bt,de=vn,_e=xn)},setOp:function(bt,vn,xn){(Q!==bt||Ae!==vn||Me!==xn)&&(n.stencilOp(bt,vn,xn),Q=bt,Ae=vn,Me=xn)},setLocked:function(bt){F=bt},setClear:function(bt){It!==bt&&(n.clearStencil(bt),It=bt)},reset:function(){F=!1,ue=null,j=null,de=null,_e=null,Q=null,Ae=null,Me=null,It=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,M=null,_=null,b=null,w=null,E=null,x=new be(0,0,0),T=0,C=!1,R=null,P=null,D=null,O=null,N=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,J=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),q=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=J>=2);let ne=null,se={},he=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),ut=new lt().fromArray(he),He=new lt().fromArray(Ge);function Z(F,ue,j,de){let _e=new Uint8Array(4),Q=n.createTexture();n.bindTexture(F,Q),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<j;Ae++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(ue+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Q}let ie={};ie[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Ks),wt(!1),Ct(Hd),ee(n.CULL_FACE),je(zt);function ee(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ce(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function De(F,ue){return d[F]!==ue?(n.bindFramebuffer(F,ue),d[F]=ue,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Le(F,ue){let j=g,de=!1;if(F){j=f.get(ue),j===void 0&&(j=[],f.set(ue,j));let _e=F.textures;if(j.length!==_e.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ae=_e.length;Q<Ae;Q++)j[Q]=n.COLOR_ATTACHMENT0+Q;j.length=_e.length,de=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,de=!0);de&&n.drawBuffers(j)}function at(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let ze={[Bi]:n.FUNC_ADD,[Hp]:n.FUNC_SUBTRACT,[kp]:n.FUNC_REVERSE_SUBTRACT};ze[zp]=n.MIN,ze[Vp]=n.MAX;let it={[or]:n.ZERO,[Gp]:n.ONE,[Wp]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[ua]:n.DST_COLOR,[la]:n.DST_ALPHA,[qp]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[Yp]:n.ONE_MINUS_DST_COLOR,[Xp]:n.ONE_MINUS_DST_ALPHA,[Kp]:n.CONSTANT_COLOR,[jp]:n.ONE_MINUS_CONSTANT_COLOR,[Jp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function je(F,ue,j,de,_e,Q,Ae,Me,It,bt){if(F===zt){p===!0&&(Ce(n.BLEND),p=!1);return}if(p===!1&&(ee(n.BLEND),p=!0),F!==nl){if(F!==m||bt!==C){if((y!==Bi||b!==Bi)&&(n.blendEquation(n.FUNC_ADD),y=Bi,b=Bi),bt)switch(F){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kd:n.blendFunc(n.ONE,n.ONE);break;case zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",F);break}else switch(F){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zd:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",F);break}M=null,_=null,w=null,E=null,x.set(0,0,0),T=0,m=F,C=bt}return}_e=_e||ue,Q=Q||j,Ae=Ae||de,(ue!==y||_e!==b)&&(n.blendEquationSeparate(ze[ue],ze[_e]),y=ue,b=_e),(j!==M||de!==_||Q!==w||Ae!==E)&&(n.blendFuncSeparate(it[j],it[de],it[Q],it[Ae]),M=j,_=de,w=Q,E=Ae),(Me.equals(x)===!1||It!==T)&&(n.blendColor(Me.r,Me.g,Me.b,It),x.copy(Me),T=It),m=F,C=!1}function Ye(F,ue){F.side===yi?Ce(n.CULL_FACE):ee(n.CULL_FACE);let j=F.side===Jt;ue&&(j=!j),wt(j),F.blending===Zs&&F.transparent===!1?je(zt):je(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let de=F.stencilWrite;a.setTest(de),de&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function Ct(F){F!==Up?(ee(n.CULL_FACE),F!==P&&(F===Hd?n.cullFace(n.BACK):F===Op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),P=F}function Pt(F){F!==D&&(q&&n.lineWidth(F),D=F)}function Ot(F,ue,j){F?(ee(n.POLYGON_OFFSET_FILL),(O!==ue||N!==j)&&(O=ue,N=j,o.getReversed()&&(ue=-ue),n.polygonOffset(ue,j))):Ce(n.POLYGON_OFFSET_FILL)}function yt(F){F?ee(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Tt(F){F===void 0&&(F=n.TEXTURE0+z-1),ne!==F&&(n.activeTexture(F),ne=F)}function U(F,ue,j){j===void 0&&(ne===null?j=n.TEXTURE0+z-1:j=ne);let de=se[j];de===void 0&&(de={type:void 0,texture:void 0},se[j]=de),(de.type!==F||de.texture!==ue)&&(ne!==j&&(n.activeTexture(j),ne=j),n.bindTexture(F,ue||ie[F]),de.type=F,de.texture=ue)}function ni(){let F=se[ne];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $e(){try{n.compressedTexImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function S(){try{n.texSubImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function H(){try{n.texSubImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function k(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function X(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function te(){try{n.texStorage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function ce(){try{n.texStorage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function Y(){try{n.texImage2D(...arguments)}catch(F){Ne("WebGLState:",F)}}function K(){try{n.texImage3D(...arguments)}catch(F){Ne("WebGLState:",F)}}function le(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function Ee(F,ue){h[F]!==ue&&(n.pixelStorei(F,ue),h[F]=ue)}function ae(F){ut.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ut.copy(F))}function re(F){He.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),He.copy(F))}function Se(F,ue){let j=l.get(ue);j===void 0&&(j=new WeakMap,l.set(ue,j));let de=j.get(F);de===void 0&&(de=n.getUniformBlockIndex(ue,F.name),j.set(F,de))}function Pe(F,ue){let de=l.get(ue).get(F);c.get(ue)!==de&&(n.uniformBlockBinding(ue,de,F.__bindingPointIndex),c.set(ue,de))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,se={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,y=null,M=null,_=null,b=null,w=null,E=null,x=new be(0,0,0),T=0,C=!1,R=null,P=null,D=null,O=null,N=null,ut.set(0,0,n.canvas.width,n.canvas.height),He.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:Ce,bindFramebuffer:De,drawBuffers:Le,useProgram:at,setBlending:je,setMaterial:Ye,setFlipSided:wt,setCullFace:Ct,setLineWidth:Pt,setPolygonOffset:Ot,setScissorTest:yt,activeTexture:Tt,bindTexture:U,unbindTexture:ni,compressedTexImage2D:$e,compressedTexImage3D:L,texImage2D:Y,texImage3D:K,pixelStorei:Ee,getParameter:le,updateUBOMapping:Se,uniformBlockBinding:Pe,texStorage2D:te,texStorage3D:ce,texSubImage2D:S,texSubImage3D:H,compressedTexSubImage2D:k,compressedTexSubImage3D:X,scissor:ae,viewport:re,reset:Fe}}function fM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,u=new WeakMap,h=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,S){return g?new OffscreenCanvas(L,S):kr("canvas")}function p(L,S,H){let k=1,X=$e(L);if((X.width>H||X.height>H)&&(k=H/Math.max(X.width,X.height)),k<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let te=Math.floor(k*X.width),ce=Math.floor(k*X.height);d===void 0&&(d=v(te,ce));let Y=S?v(te,ce):d;return Y.width=te,Y.height=ce,Y.getContext("2d").drawImage(L,0,0,te,ce),Te("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+te+"x"+ce+")."),Y}else return"data"in L&&Te("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),L;return L}function m(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,S,H,k,X,te=!1){if(L!==null){if(n[L]!==void 0)return n[L];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ce;k&&(ce=e.get("EXT_texture_norm16"),ce||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),H===n.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),S===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),H===n.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),H===n.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let K=te?ko:Be.getTransfer(X);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=K===tt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),H===n.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(L,S){let H;return L?S===null||S===$i||S===ws?H=n.DEPTH24_STENCIL8:S===Ti?H=n.DEPTH32F_STENCIL8:S===Jr&&(H=n.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===ws?H=n.DEPTH_COMPONENT24:S===Ti?H=n.DEPTH_COMPONENT32F:S===Jr&&(H=n.DEPTH_COMPONENT16),H}function w(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Et&&L.minFilter!==kt?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function E(L){let S=L.target;S.removeEventListener("dispose",E),T(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&h.delete(S)}function x(L){let S=L.target;S.removeEventListener("dispose",x),R(S)}function T(L){let S=i.get(L);if(S.__webglInit===void 0)return;let H=L.source,k=f.get(H);if(k){let X=k[S.__cacheKey];X.usedTimes--,X.usedTimes===0&&C(L),Object.keys(k).length===0&&f.delete(H)}i.remove(L)}function C(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let H=L.source,k=f.get(H);delete k[S.__cacheKey],o.memory.textures--}function R(L){let S=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(S.__webglFramebuffer[k]))for(let X=0;X<S.__webglFramebuffer[k].length;X++)n.deleteFramebuffer(S.__webglFramebuffer[k][X]);else n.deleteFramebuffer(S.__webglFramebuffer[k]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[k])}else{if(Array.isArray(S.__webglFramebuffer))for(let k=0;k<S.__webglFramebuffer.length;k++)n.deleteFramebuffer(S.__webglFramebuffer[k]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let k=0;k<S.__webglColorRenderbuffer.length;k++)S.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[k]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=L.textures;for(let k=0,X=H.length;k<X;k++){let te=i.get(H[k]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(H[k])}i.remove(L)}let P=0;function D(){P=0}function O(){return P}function N(L){P=L}function z(){let L=P;return L>=s.maxTextures&&Te("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function q(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function J(L,S){let H=i.get(L);if(L.isVideoTexture&&U(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let k=L.image;if(k===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(H,L,S);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function $(L,S){let H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Ce(H,L,S);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function ne(L,S){let H=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Ce(H,L,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function se(L,S){let H=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){De(H,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let he={[Ii]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Br]:n.MIRRORED_REPEAT},Ge={[Et]:n.NEAREST,[al]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[jr]:n.LINEAR_MIPMAP_NEAREST,[mn]:n.LINEAR_MIPMAP_LINEAR},ut={[rm]:n.NEVER,[um]:n.ALWAYS,[om]:n.LESS,[Wl]:n.LEQUAL,[am]:n.EQUAL,[ql]:n.GEQUAL,[cm]:n.GREATER,[lm]:n.NOTEQUAL};function He(L,S){if(S.type===Ti&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===kt||S.magFilter===jr||S.magFilter===lr||S.magFilter===mn||S.minFilter===kt||S.minFilter===jr||S.minFilter===lr||S.minFilter===mn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,he[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,he[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,he[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ge[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ge[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Et||S.minFilter!==lr&&S.minFilter!==mn||S.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Z(L,S){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",E));let k=S.source,X=f.get(k);X===void 0&&(X={},f.set(k,X));let te=q(S);if(te!==L.__cacheKey){X[te]===void 0&&(X[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),X[te].usedTimes++;let ce=X[L.__cacheKey];ce!==void 0&&(X[L.__cacheKey].usedTimes--,ce.usedTimes===0&&C(S)),L.__cacheKey=te,L.__webglTexture=X[te].texture}return H}function ie(L,S,H){return Math.floor(Math.floor(L/H)/S)}function ee(L,S,H,k){let te=L.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,k,S.data);else{te.sort((Ee,ae)=>Ee.start-ae.start);let ce=0;for(let Ee=1;Ee<te.length;Ee++){let ae=te[ce],re=te[Ee],Se=ae.start+ae.count,Pe=ie(re.start,S.width,4),Fe=ie(ae.start,S.width,4);re.start<=Se+1&&Pe===Fe&&ie(re.start+re.count-1,S.width,4)===Pe?ae.count=Math.max(ae.count,re.start+re.count-ae.start):(++ce,te[ce]=re)}te.length=ce+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ee=0,ae=te.length;Ee<ae;Ee++){let re=te[Ee],Se=Math.floor(re.start/4),Pe=Math.ceil(re.count/4),Fe=Se%S.width,F=Math.floor(Se/S.width),ue=Pe,j=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Fe,F,ue,j,H,k,S.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Ce(L,S,H){let k=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(k=n.TEXTURE_3D);let X=Z(L,S),te=S.source;t.bindTexture(k,L.__webglTexture,n.TEXTURE0+H);let ce=i.get(te);if(te.version!==ce.__version||X===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let j=Be.getPrimaries(Be.workingColorSpace),de=S.colorSpace===Jn?null:Be.getPrimaries(S.colorSpace),_e=S.colorSpace===Jn||j===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let K=p(S.image,!1,s.maxTextureSize);K=ni(S,K);let le=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),ae=_(S.internalFormat,le,Ee,S.normalized,S.colorSpace,S.isVideoTexture);He(k,S);let re,Se=S.mipmaps,Pe=S.isVideoTexture!==!0,Fe=ce.__version===void 0||X===!0,F=te.dataReady,ue=w(S,K);if(S.isDepthTexture)ae=b(S.format===Cn,S.type),Fe&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,ae,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,ae,K.width,K.height,0,le,Ee,null));else if(S.isDataTexture)if(Se.length>0){Pe&&Fe&&t.texStorage2D(n.TEXTURE_2D,ue,ae,Se[0].width,Se[0].height);for(let j=0,de=Se.length;j<de;j++)re=Se[j],Pe?F&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,re.width,re.height,le,Ee,re.data):t.texImage2D(n.TEXTURE_2D,j,ae,re.width,re.height,0,le,Ee,re.data);S.generateMipmaps=!1}else Pe?(Fe&&t.texStorage2D(n.TEXTURE_2D,ue,ae,K.width,K.height),F&&ee(S,K,le,Ee)):t.texImage2D(n.TEXTURE_2D,0,ae,K.width,K.height,0,le,Ee,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Pe&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,ae,Se[0].width,Se[0].height,K.depth);for(let j=0,de=Se.length;j<de;j++)if(re=Se[j],S.format!==ai)if(le!==null)if(Pe){if(F)if(S.layerUpdates.size>0){let _e=ih(re.width,re.height,S.format,S.type);for(let Q of S.layerUpdates){let Ae=re.data.subarray(Q*_e/re.data.BYTES_PER_ELEMENT,(Q+1)*_e/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Q,re.width,re.height,1,le,Ae)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,re.width,re.height,K.depth,le,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,ae,re.width,re.height,K.depth,0,re.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,re.width,re.height,K.depth,le,Ee,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,ae,re.width,re.height,K.depth,0,le,Ee,re.data)}else{Pe&&Fe&&t.texStorage2D(n.TEXTURE_2D,ue,ae,Se[0].width,Se[0].height);for(let j=0,de=Se.length;j<de;j++)re=Se[j],S.format!==ai?le!==null?Pe?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,re.width,re.height,le,re.data):t.compressedTexImage2D(n.TEXTURE_2D,j,ae,re.width,re.height,0,re.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?F&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,re.width,re.height,le,Ee,re.data):t.texImage2D(n.TEXTURE_2D,j,ae,re.width,re.height,0,le,Ee,re.data)}else if(S.isDataArrayTexture)if(Pe){if(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,ae,K.width,K.height,K.depth),F)if(S.layerUpdates.size>0){let j=ih(K.width,K.height,S.format,S.type);for(let de of S.layerUpdates){let _e=K.data.subarray(de*j/K.data.BYTES_PER_ELEMENT,(de+1)*j/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,K.width,K.height,1,le,Ee,_e)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,Ee,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,K.width,K.height,K.depth,0,le,Ee,K.data);else if(S.isData3DTexture)Pe?(Fe&&t.texStorage3D(n.TEXTURE_3D,ue,ae,K.width,K.height,K.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,Ee,K.data)):t.texImage3D(n.TEXTURE_3D,0,ae,K.width,K.height,K.depth,0,le,Ee,K.data);else if(S.isFramebufferTexture){if(Fe)if(Pe)t.texStorage2D(n.TEXTURE_2D,ue,ae,K.width,K.height);else{let j=K.width,de=K.height;for(let _e=0;_e<ue;_e++)t.texImage2D(n.TEXTURE_2D,_e,ae,j,de,0,le,Ee,null),j>>=1,de>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let j=n.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),K.parentNode!==j){j.appendChild(K),h.add(S),j.onpaint=de=>{let _e=de.changedElements;for(let Q of h)_e.includes(Q.image)&&(Q.needsUpdate=!0)},j.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let _e=n.RGBA,Q=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,_e,Q,Ae,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Pe&&Fe){let j=$e(Se[0]);t.texStorage2D(n.TEXTURE_2D,ue,ae,j.width,j.height)}for(let j=0,de=Se.length;j<de;j++)re=Se[j],Pe?F&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,le,Ee,re):t.texImage2D(n.TEXTURE_2D,j,ae,le,Ee,re);S.generateMipmaps=!1}else if(Pe){if(Fe){let j=$e(K);t.texStorage2D(n.TEXTURE_2D,ue,ae,j.width,j.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ee,K)}else t.texImage2D(n.TEXTURE_2D,0,ae,le,Ee,K);m(S)&&y(k),ce.__version=te.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function De(L,S,H){if(S.image.length!==6)return;let k=Z(L,S),X=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+H);let te=i.get(X);if(X.version!==te.__version||k===!0){t.activeTexture(n.TEXTURE0+H);let ce=Be.getPrimaries(Be.workingColorSpace),Y=S.colorSpace===Jn?null:Be.getPrimaries(S.colorSpace),K=S.colorSpace===Jn||ce===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,Ee=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let Q=0;Q<6;Q++)!le&&!Ee?ae[Q]=p(S.image[Q],!0,s.maxCubemapSize):ae[Q]=Ee?S.image[Q].image:S.image[Q],ae[Q]=ni(S,ae[Q]);let re=ae[0],Se=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),Fe=_(S.internalFormat,Se,Pe,S.normalized,S.colorSpace),F=S.isVideoTexture!==!0,ue=te.__version===void 0||k===!0,j=X.dataReady,de=w(S,re);He(n.TEXTURE_CUBE_MAP,S);let _e;if(le){F&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,Fe,re.width,re.height);for(let Q=0;Q<6;Q++){_e=ae[Q].mipmaps;for(let Ae=0;Ae<_e.length;Ae++){let Me=_e[Ae];S.format!==ai?Se!==null?F?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Me.width,Me.height,Se,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Fe,Me.width,Me.height,0,Me.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,Me.width,Me.height,Se,Pe,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Fe,Me.width,Me.height,0,Se,Pe,Me.data)}}}else{if(_e=S.mipmaps,F&&ue){_e.length>0&&de++;let Q=$e(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,Fe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Ee){F?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ae[Q].width,ae[Q].height,Se,Pe,ae[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Fe,ae[Q].width,ae[Q].height,0,Se,Pe,ae[Q].data);for(let Ae=0;Ae<_e.length;Ae++){let It=_e[Ae].image[Q].image;F?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,It.width,It.height,Se,Pe,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Fe,It.width,It.height,0,Se,Pe,It.data)}}else{F?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Se,Pe,ae[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Fe,Se,Pe,ae[Q]);for(let Ae=0;Ae<_e.length;Ae++){let Me=_e[Ae];F?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Se,Pe,Me.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Fe,Se,Pe,Me.image[Q])}}}m(S)&&y(n.TEXTURE_CUBE_MAP),te.__version=X.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Le(L,S,H,k,X,te){let ce=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),K=_(H.internalFormat,ce,Y,H.normalized,H.colorSpace),le=i.get(S),Ee=i.get(H);if(Ee.__renderTarget=S,!le.__hasExternalTextures){let ae=Math.max(1,S.width>>te),re=Math.max(1,S.height>>te);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,te,K,ae,re,S.depth,0,ce,Y,null):t.texImage2D(X,te,K,ae,re,0,ce,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,X,Ee.__webglTexture,0,yt(S)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,X,Ee.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(L,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let k=S.depthTexture,X=k&&k.isDepthTexture?k.type:null,te=b(S.stencilBuffer,X),ce=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(S),te,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(S),te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,te,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,L)}else{let k=S.textures;for(let X=0;X<k.length;X++){let te=k[X],ce=r.convert(te.format,te.colorSpace),Y=r.convert(te.type),K=_(te.internalFormat,ce,Y,te.normalized,te.colorSpace);Tt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(S),K,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(S),K,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,K,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(L,S,H){let k=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(S.depthTexture);if(X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k){if(X.__webglInit===void 0&&(X.__webglInit=!0,S.depthTexture.addEventListener("dispose",E)),X.__webglTexture===void 0){X.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),He(n.TEXTURE_CUBE_MAP,S.depthTexture);let le=r.convert(S.depthTexture.format),Ee=r.convert(S.depthTexture.type),ae;S.depthTexture.format===Sn?ae=n.DEPTH_COMPONENT24:S.depthTexture.format===Cn&&(ae=n.DEPTH24_STENCIL8);for(let re=0;re<6;re++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ae,S.width,S.height,0,le,Ee,null)}}else J(S.depthTexture,0);let te=X.__webglTexture,ce=yt(S),Y=k?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,K=S.depthTexture.format===Cn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Sn)Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Y,te,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,K,Y,te,0);else if(S.depthTexture.format===Cn)Tt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Y,te,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,K,Y,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(L){let S=i.get(L),H=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let k=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),k){let X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,k.removeEventListener("dispose",X)};k.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=k}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let k=0;k<6;k++)ze(S.__webglFramebuffer[k],L,k);else{let k=L.texture.mipmaps;k&&k.length>0?ze(S.__webglFramebuffer[0],L,0):ze(S.__webglFramebuffer,L,0)}else if(H){S.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[k]),S.__webglDepthbuffer[k]===void 0)S.__webglDepthbuffer[k]=n.createRenderbuffer(),at(S.__webglDepthbuffer[k],L,!1);else{let X=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,te)}}else{let k=L.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),at(S.__webglDepthbuffer,L,!1);else{let X=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(L,S,H){let k=i.get(L);S!==void 0&&Le(k.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&it(L)}function Ye(L){let S=L.texture,H=i.get(L),k=i.get(S);L.addEventListener("dispose",x);let X=L.textures,te=L.isWebGLCubeRenderTarget===!0,ce=X.length>1;if(ce||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=S.version,o.memory.textures++),te){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[Y][K]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Y=0,K=X.length;Y<K;Y++){let le=i.get(X[Y]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<X.length;Y++){let K=X[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let le=r.convert(K.format,K.colorSpace),Ee=r.convert(K.type),ae=_(K.internalFormat,le,Ee,K.normalized,K.colorSpace,L.isXRRenderTarget===!0),re=yt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ae,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),at(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),He(n.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps&&S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Le(H.__webglFramebuffer[Y][K],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Le(H.__webglFramebuffer[Y],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(S)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let Y=0,K=X.length;Y<K;Y++){let le=X[Y],Ee=i.get(le),ae=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,Ee.__webglTexture),He(ae,le),Le(H.__webglFramebuffer,L,le,n.COLOR_ATTACHMENT0+Y,ae,0),m(le)&&y(ae)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,k.__webglTexture),He(Y,S),S.mipmaps&&S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Le(H.__webglFramebuffer[K],L,S,n.COLOR_ATTACHMENT0,Y,K);else Le(H.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,Y,0);m(S)&&y(Y),t.unbindTexture()}L.depthBuffer&&it(L)}function wt(L){let S=L.textures;for(let H=0,k=S.length;H<k;H++){let X=S[H];if(m(X)){let te=M(L),ce=i.get(X).__webglTexture;t.bindTexture(te,ce),y(te),t.unbindTexture()}}}let Ct=[],Pt=[];function Ot(L){if(L.samples>0){if(Tt(L)===!1){let S=L.textures,H=L.width,k=L.height,X=n.COLOR_BUFFER_BIT,te=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(L),Y=S.length>1;if(Y)for(let le=0;le<S.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let K=L.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<S.length;le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);let Ee=i.get(S[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,H,k,0,0,H,k,X,n.NEAREST),c===!0&&(Ct.length=0,Pt.length=0,Ct.push(n.COLOR_ATTACHMENT0+le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ct.push(te),Pt.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<S.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);let Ee=i.get(S[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function yt(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function U(L){let S=o.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function ni(L,S){let H=L.colorSpace,k=L.format,X=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ci&&H!==Jn&&(Be.getTransfer(H)===tt?(k!==ai||X!==bi)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",H)),S}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=ne,this.setTextureCube=se,this.rebindTextures=je,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Tt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function pM(n,e){function t(i,s=Jn){let r,o=Be.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wd)return n.BYTE;if(i===qd)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===cl)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===Zd)return n.ALPHA;if(i===Kd)return n.RGB;if(i===ai)return n.RGBA;if(i===Sn)return n.DEPTH_COMPONENT;if(i===Cn)return n.DEPTH_STENCIL;if(i===dl)return n.RED;if(i===va)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===fl)return n.RGBA_INTEGER;if(i===xa||i===ya||i===ba||i===Ma)if(o===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===gl||i===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vl||i===xl||i===yl||i===bl||i===Ml||i===Sa||i===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vl||i===xl)return o===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bl)return r.COMPRESSED_R11_EAC;if(i===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sa)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===Hl||i===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return o===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===Vl||i===wa||i===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dt({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends dn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new bh,m={},y=t.getContextAttributes(),M=null,_=null,b=[],w=[],E=new fe,x=null,T=new Wt;T.viewport=new lt;let C=new Wt;C.viewport=new lt;let R=[T,C],P=new tl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=b[Z];return ie===void 0&&(ie=new Wr,b[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=b[Z];return ie===void 0&&(ie=new Wr,b[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=b[Z];return ie===void 0&&(ie=new Wr,b[Z]=ie),ie.getHandSpace()};function N(Z){let ie=w.indexOf(Z.inputSource);if(ie===-1)return;let ee=b[ie];ee!==void 0&&(ee.update(Z.inputSource,Z.frame,l||o),ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<b.length;Z++){let ie=w[Z];ie!==null&&(w[Z]=null,b[Z].disconnect(ie))}D=null,O=null,p.reset();for(let Z in m)delete m[Z];e.setRenderTarget(M),f=null,d=null,h=null,s=null,_=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Ce=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?Cn:Sn,Ce=y.stencil?ws:$i);let Le={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Xt(d.textureWidth,d.textureHeight,{format:ai,type:bi,depthTexture:new hn(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Xt(f.framebufferWidth,f.framebufferHeight,{format:ai,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(Z){for(let ie=0;ie<Z.removed.length;ie++){let ee=Z.removed[ie],Ce=w.indexOf(ee);Ce>=0&&(w[Ce]=null,b[Ce].disconnect(ee))}for(let ie=0;ie<Z.added.length;ie++){let ee=Z.added[ie],Ce=w.indexOf(ee);if(Ce===-1){for(let Le=0;Le<b.length;Le++)if(Le>=w.length){w.push(ee),Ce=Le;break}else if(w[Le]===null){w[Le]=ee,Ce=Le;break}if(Ce===-1)break}let De=b[Ce];De&&De.connect(ee)}}let J=new I,$=new I;function ne(Z,ie,ee){J.setFromMatrixPosition(ie.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);let Ce=J.distanceTo($),De=ie.projectionMatrix.elements,Le=ee.projectionMatrix.elements,at=De[14]/(De[10]-1),ze=De[14]/(De[10]+1),it=(De[9]+1)/De[5],je=(De[9]-1)/De[5],Ye=(De[8]-1)/De[0],wt=(Le[8]+1)/Le[0],Ct=at*Ye,Pt=at*wt,Ot=Ce/(-Ye+wt),yt=Ot*-Ye;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(yt),Z.translateZ(Ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),De[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Tt=at+Ot,U=ze+Ot,ni=Ct-yt,$e=Pt+(Ce-yt),L=it*ze/U*Tt,S=je*ze/U*Tt;Z.projectionMatrix.makePerspective(ni,$e,L,S,Tt,U),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function se(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,ee=Z.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(ee=p.depthFar)),P.near=C.near=T.near=ie,P.far=C.far=T.far=ee,(D!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,O=P.far),P.layers.mask=Z.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ce=Z.parent,De=P.cameras;se(P,Ce);for(let Le=0;Le<De.length;Le++)se(De[Le],Ce);De.length===2?ne(P,T,C):P.projectionMatrix.copy(T.projectionMatrix),he(Z,P,Ce)};function he(Z,ie,ee){ee===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=$s*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let Ge=null;function ut(Z,ie){if(u=ie.getViewerPose(l||o),g=ie,u!==null){let ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ce=!1;ee.length!==P.cameras.length&&(P.cameras.length=0,Ce=!0);for(let ze=0;ze<ee.length;ze++){let it=ee[ze],je=null;if(f!==null)je=f.getViewport(it);else{let wt=h.getViewSubImage(d,it);je=wt.viewport,ze===0&&(e.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(_))}let Ye=R[ze];Ye===void 0&&(Ye=new Wt,Ye.layers.enable(ze),Ye.viewport=new lt,R[ze]=Ye),Ye.matrix.fromArray(it.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(it.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(je.x,je.y,je.width,je.height),ze===0&&(P.matrix.copy(Ye.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ce===!0&&P.cameras.push(Ye)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let ze=h.getDepthInformation(ee[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(De&&De.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ze=0;ze<ee.length;ze++){let it=ee[ze].camera;if(it){let je=m[it];je||(je=new jo,m[it]=je);let Ye=h.getCameraImage(it);je.sourceTexture=Ye}}}}for(let ee=0;ee<b.length;ee++){let Ce=w[ee],De=b[ee];Ce!==null&&De!==void 0&&De.update(Ce,ie,l||o)}Ge&&Ge(Z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let He=new Hm;He.setAnimationLoop(ut),this.setAnimationLoop=function(Z){Ge=Z},this.dispose=function(){}}},_M=new ye,qm=new Ue;qm.set(-1,0,0,0,1,0,0,0,1);function vM(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Qd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,_=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xM(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let w=b.program;i.uniformBlockBinding(_,w)}function l(_,b){let w=s[_.id];w===void 0&&(p(_),w=u(_),s[_.id]=w,_.addEventListener("dispose",y));let E=b.program;i.updateUBOMapping(_,E);let x=e.render.frame;r[_.id]!==x&&(d(_),r[_.id]=x)}function u(_){let b=h();_.__bindingPointIndex=b;let w=n.createBuffer(),E=_.__size,x=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],w=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let x=0,T=w.length;x<T;x++){let C=w[x];if(Array.isArray(C))for(let R=0,P=C.length;R<P;R++)f(C[R],x,R,E);else f(C,x,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,w,E){if(v(_,b,w,E)===!0){let x=_.__offset,T=_.value;if(Array.isArray(T)){let C=0;for(let R=0;R<T.length;R++){let P=T[R],D=m(P);g(P,_.__data,C),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(C+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,_.__data)}}function g(_,b,w){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,w)}function v(_,b,w,E){let x=_.value,T=b+"_"+w;if(E[T]===void 0)return typeof x=="number"||typeof x=="boolean"?E[T]=x:ArrayBuffer.isView(x)?E[T]=x.slice():E[T]=x.clone(),!0;{let C=E[T];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return E[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function p(_){let b=_.uniforms,w=0,E=16;for(let T=0,C=b.length;T<C;T++){let R=Array.isArray(b[T])?b[T]:[b[T]];for(let P=0,D=R.length;P<D;P++){let O=R[P],N=Array.isArray(O.value)?O.value:[O.value];for(let z=0,q=N.length;z<q;z++){let J=N[z],$=m(J),ne=w%E,se=ne%$.boundary,he=ne+se;w+=se,he!==0&&E-he<$.storage&&(w+=E-he),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=w,w+=$.storage}}}let x=w%E;return x>0&&(w+=E-x),_.__size=w,_.__cache={},this}function m(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",_),b}function y(_){let b=_.target;b.removeEventListener("dispose",y);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function M(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:M}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function bM(){return Rn===null&&(Rn=new Oi(yM,16,16,Ts,li),Rn.name="DFG_LUT",Rn.minFilter=kt,Rn.magFilter=kt,Rn.wrapS=Yi,Rn.wrapT=Yi,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var Kl=class{constructor(e={}){let{canvas:t=dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=f,p=new Set([fl,hl,va]),m=new Set([bi,$i,Jr,ws,ll,ul]),y=new Uint32Array(4),M=new Int32Array(4),_=new I,b=null,w=null,E=[],x=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,P=null,D=null,O=null,N=null;this._outputColorSpace=_t;let z=0,q=0,J=null,$=-1,ne=null,se=new lt,he=new lt,Ge=null,ut=new be(0),He=0,Z=t.width,ie=t.height,ee=1,Ce=null,De=null,Le=new lt(0,0,Z,ie),at=new lt(0,0,Z,ie),ze=!1,it=new Wn,je=!1,Ye=!1,wt=new ye,Ct=new I,Pt=new lt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Tt(){return J===null?ee:1}let U=i;function ni(A,B){return t.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",vn,!1),U===null){let B="webgl2";if(U=ni(B,A),U===null)throw ni(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw Ne("WebGLRenderer: "+A.message),A}let $e,L,S,H,k,X,te,ce,Y,K,le,Ee,ae,re,Se,Pe,Fe,F,ue,j,de,_e,Q;function Ae(){$e=new Cy(U),$e.init(),de=new pM(U,$e),L=new yy(U,$e,e,de),S=new hM(U,$e),L.reversedDepthBuffer&&d&&S.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),N=U.createFramebuffer(),H=new Iy(U),k=new $b,X=new fM(U,$e,S,k,L,de,H),te=new Ay(C),ce=new F_(U),_e=new vy(U,ce),Y=new Ry(U,ce,H,_e),K=new Dy(U,Y,ce,_e,H),F=new Ly(U,L,X),Se=new by(k),le=new Jb(C,te,$e,L,_e,Se),Ee=new vM(C,k),ae=new eM,re=new oM($e),Fe=new _y(C,te,S,K,g,c),Pe=new dM(C,K,L),Q=new xM(U,H,L,S),ue=new xy(U,$e,H),j=new Py(U,$e,H),H.programs=le.programs,C.capabilities=L,C.extensions=$e,C.properties=k,C.renderLists=ae,C.shadowMap=Pe,C.state=S,C.info=H}Ae(),v!==bi&&(T=new Fy(v,t.width,t.height,a,s,r));let Me=new Mh(C,U);this.xr=Me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(A){A!==void 0&&(ee=A,this.setSize(Z,ie,!1))},this.getSize=function(A){return A.set(Z,ie)},this.setSize=function(A,B,W=!0){if(Me.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,ie=B,t.width=Math.floor(A*ee),t.height=Math.floor(B*ee),W===!0&&(t.style.width=A+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Z*ee,ie*ee).floor()},this.setDrawingBufferSize=function(A,B,W){Z=A,ie=B,ee=W,t.width=Math.floor(A*W),t.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===bi){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,B,W,V){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,B,W,V),S.viewport(se.copy(Le).multiplyScalar(ee).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,B,W,V){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,B,W,V),S.scissor(he.copy(at).multiplyScalar(ee).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){S.setScissorTest(ze=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){De=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,W=!0){let V=0;if(A){let G=!1;if(J!==null){let ge=J.texture.format;G=p.has(ge)}if(G){let ge=J.texture.type,xe=m.has(ge),me=Fe.getClearColor(),we=Fe.getClearAlpha(),Re=me.r,ke=me.g,We=me.b;xe?(y[0]=Re,y[1]=ke,y[2]=We,y[3]=we,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=Re,M[1]=ke,M[2]=We,M[3]=we,U.clearBufferiv(U.COLOR,0,M))}else V|=U.COLOR_BUFFER_BIT}B&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",vn,!1),Fe.dispose(),ae.dispose(),re.dispose(),k.dispose(),te.dispose(),K.dispose(),_e.dispose(),Q.dispose(),le.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",zf),Me.removeEventListener("sessionend",Vf),Hs.stop()};function It(A){A.preventDefault(),zo("WebGLRenderer: Context Lost."),R=!0}function bt(){zo("WebGLRenderer: Context Restored."),R=!1;let A=H.autoReset,B=Pe.enabled,W=Pe.autoUpdate,V=Pe.needsUpdate,G=Pe.type;Ae(),H.autoReset=A,Pe.enabled=B,Pe.autoUpdate=W,Pe.needsUpdate=V,Pe.type=G}function vn(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xn(A){let B=A.target;B.removeEventListener("dispose",xn),_g(B)}function _g(A){vg(A),k.remove(A)}function vg(A){let B=k.get(A).programs;B!==void 0&&(B.forEach(function(W){le.releaseProgram(W)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,V,G,ge){B===null&&(B=Ot);let xe=G.isMesh&&G.matrixWorld.determinantAffine()<0,me=bg(A,B,W,V,G);S.setMaterial(V,xe);let we=W.index,Re=1;if(V.wireframe===!0){if(we=Y.getWireframeAttribute(W),we===void 0)return;Re=2}let ke=W.drawRange,We=W.attributes.position,Ie=ke.start*Re,dt=(ke.start+ke.count)*Re;ge!==null&&(Ie=Math.max(Ie,ge.start*Re),dt=Math.min(dt,(ge.start+ge.count)*Re)),we!==null?(Ie=Math.max(Ie,0),dt=Math.min(dt,we.count)):We!=null&&(Ie=Math.max(Ie,0),dt=Math.min(dt,We.count));let Bt=dt-Ie;if(Bt<0||Bt===1/0)return;_e.setup(G,V,me,W,we);let Lt,pt=ue;if(we!==null&&(Lt=ce.get(we),pt=j,pt.setIndex(Lt)),G.isMesh)V.wireframe===!0?(S.setLineWidth(V.wireframeLinewidth*Tt()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(G.isLine){let hi=V.linewidth;hi===void 0&&(hi=1),S.setLineWidth(hi*Tt()),G.isLineSegments?pt.setMode(U.LINES):G.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else G.isPoints?pt.setMode(U.POINTS):G.isSprite&&pt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if($e.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hi=G._multiDrawStarts,ve=G._multiDrawCounts,Ni=G._multiDrawCount,Qe=we?ce.get(we).bytesPerElement:1,qi=k.get(V).currentProgram.getUniforms();for(let yn=0;yn<Ni;yn++)qi.setValue(U,"_gl_DrawID",yn),pt.render(hi[yn]/Qe,ve[yn])}else if(G.isInstancedMesh)pt.renderInstances(Ie,Bt,G.count);else if(W.isInstancedBufferGeometry){let hi=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ve=Math.min(W.instanceCount,hi);pt.renderInstances(Ie,Bt,ve)}else pt.render(Ie,Bt)};function kf(A,B,W){A.transparent===!0&&A.side===yi&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,Ja(A,B,W),A.side=Pi,A.needsUpdate=!0,Ja(A,B,W),A.side=yi):Ja(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),w=re.get(W),w.init(B),x.push(w),W.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights();let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ge=G.material;if(ge)if(Array.isArray(ge))for(let xe=0;xe<ge.length;xe++){let me=ge[xe];kf(me,W,G),V.add(me)}else kf(ge,W,G),V.add(ge)}),w=x.pop(),V},this.compileAsync=function(A,B,W=null){let V=this.compile(A,B,W);return new Promise(G=>{function ge(){if(V.forEach(function(xe){k.get(xe).currentProgram.isReady()&&V.delete(xe)}),V.size===0){G(A);return}setTimeout(ge,10)}$e.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Yu=null;function xg(A){Yu&&Yu(A)}function zf(){Hs.stop()}function Vf(){Hs.start()}let Hs=new Hm;Hs.setAnimationLoop(xg),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(A){Yu=A,Me.setAnimationLoop(A),A===null?Hs.stop():Hs.start()},Me.addEventListener("sessionstart",zf),Me.addEventListener("sessionend",Vf),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(A,B);let W=Me.enabled===!0&&Me.isPresenting===!0,V=T!==null&&(J===null||W)&&T.begin(C,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(B),B=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,J),w=re.get(A,x.length),w.init(B),w.state.textureUnits=X.getTextureUnits(),x.push(w),wt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),it.setFromProjectionMatrix(wt,Zi,B.reversedDepth),Ye=this.localClippingEnabled,je=Se.init(this.clippingPlanes,Ye),b=ae.get(A,E.length),b.init(),E.push(b),Me.enabled===!0&&Me.isPresenting===!0){let xe=C.xr.getDepthSensingMesh();xe!==null&&Zu(xe,B,-1/0,C.sortObjects)}Zu(A,B,0,C.sortObjects),b.finish(),C.sortObjects===!0&&b.sort(Ce,De,B.reversedDepth),yt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,yt&&Fe.addToRenderList(b,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),je===!0&&Se.beginShadows();let G=w.state.shadowsArray;if(Pe.render(G,A,B),je===!0&&Se.endShadows(),(V&&T.hasRenderPass())===!1){let xe=b.opaque,me=b.transmissive;if(w.setupLights(),B.isArrayCamera){let we=B.cameras;if(me.length>0)for(let Re=0,ke=we.length;Re<ke;Re++){let We=we[Re];Wf(xe,me,A,We)}yt&&Fe.render(A);for(let Re=0,ke=we.length;Re<ke;Re++){let We=we[Re];Gf(b,A,We,We.viewport)}}else me.length>0&&Wf(xe,me,A,B),yt&&Fe.render(A),Gf(b,A,B)}J!==null&&q===0&&(X.updateMultisampleRenderTarget(J),X.updateRenderTargetMipmap(J)),V&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),_e.resetDefaultState(),$=-1,ne=null,x.pop(),x.length>0?(w=x[x.length-1],X.setTextureUnits(w.state.textureUnits),je===!0&&Se.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,P!==null&&P.renderEnd()};function Zu(A,B,W,V){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLightProbeGrid)w.pushLightProbeGrid(A);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||it.intersectsSprite(A)){V&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let xe=K.update(A),me=A.material;me.visible&&b.push(A,xe,me,W,Pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||it.intersectsObject(A))){let xe=K.update(A),me=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pt.copy(xe.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(me)){let we=xe.groups;for(let Re=0,ke=we.length;Re<ke;Re++){let We=we[Re],Ie=me[We.materialIndex];Ie&&Ie.visible&&b.push(A,xe,Ie,W,Pt.z,We)}}else me.visible&&b.push(A,xe,me,W,Pt.z,null)}}let ge=A.children;for(let xe=0,me=ge.length;xe<me;xe++)Zu(ge[xe],B,W,V)}function Gf(A,B,W,V){let{opaque:G,transmissive:ge,transparent:xe}=A;w.setupLightsView(W),je===!0&&Se.setGlobalState(C.clippingPlanes,W),V&&S.viewport(se.copy(V)),G.length>0&&ja(G,B,W),ge.length>0&&ja(ge,B,W),xe.length>0&&ja(xe,B,W),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Wf(A,B,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Ie=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Xt(1,1,{generateMipmaps:!0,type:Ie?li:bi,minFilter:mn,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let ge=w.state.transmissionRenderTarget[V.id],xe=V.viewport||se;ge.setSize(xe.z*C.transmissionResolutionScale,xe.w*C.transmissionResolutionScale);let me=C.getRenderTarget(),we=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(ut),He=C.getClearAlpha(),He<1&&C.setClearColor(16777215,.5),C.clear(),yt&&Fe.render(W);let ke=C.toneMapping;C.toneMapping=pn;let We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),je===!0&&Se.setGlobalState(C.clippingPlanes,V),ja(A,W,V),X.updateMultisampleRenderTarget(ge),X.updateRenderTargetMipmap(ge),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let dt=0,Bt=B.length;dt<Bt;dt++){let Lt=B[dt],{object:pt,geometry:hi,material:ve,group:Ni}=Lt;if(ve.side===yi&&pt.layers.test(V.layers)){let Qe=ve.side;ve.side=Jt,ve.needsUpdate=!0,qf(pt,W,V,hi,ve,Ni),ve.side=Qe,ve.needsUpdate=!0,Ie=!0}}Ie===!0&&(X.updateMultisampleRenderTarget(ge),X.updateRenderTargetMipmap(ge))}C.setRenderTarget(me,we,Re),C.setClearColor(ut,He),We!==void 0&&(V.viewport=We),C.toneMapping=ke}function ja(A,B,W){let V=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ge=A.length;G<ge;G++){let xe=A[G],{object:me,geometry:we,group:Re}=xe,ke=xe.material;ke.allowOverride===!0&&V!==null&&(ke=V),me.layers.test(W.layers)&&qf(me,B,W,we,ke,Re)}}function qf(A,B,W,V,G,ge){A.onBeforeRender(C,B,W,V,G,ge),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(C,B,W,V,A,ge),G.transparent===!0&&G.side===yi&&G.forceSinglePass===!1?(G.side=Jt,G.needsUpdate=!0,C.renderBufferDirect(W,B,V,G,A,ge),G.side=Pi,G.needsUpdate=!0,C.renderBufferDirect(W,B,V,G,A,ge),G.side=yi):C.renderBufferDirect(W,B,V,G,A,ge),A.onAfterRender(C,B,W,V,G,ge)}function Ja(A,B,W){B.isScene!==!0&&(B=Ot);let V=k.get(A),G=w.state.lights,ge=w.state.shadowsArray,xe=G.state.version,me=le.getParameters(A,G.state,ge,B,W,w.state.lightProbeGridArray),we=le.getProgramCacheKey(me),Re=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=te.get(A.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Re===void 0&&(A.addEventListener("dispose",xn),Re=new Map,V.programs=Re);let We=Re.get(we);if(We!==void 0){if(V.currentProgram===We&&V.lightsStateVersion===xe)return Yf(A,me),We}else me.uniforms=le.getUniforms(A),P!==null&&A.isNodeMaterial&&P.build(A,W,me),A.onBeforeCompile(me,C),We=le.acquireProgram(me,we),Re.set(we,We),V.uniforms=me.uniforms;let Ie=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=Se.uniform),Yf(A,me),V.needsLights=Sg(A),V.lightsStateVersion=xe,V.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=We,V.uniformsList=null,We}function Xf(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=to.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Yf(A,B){let W=k.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function yg(A,B){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;_.setFromMatrixPosition(B.matrixWorld);for(let W=0,V=A.length;W<V;W++){let G=A[W];if(G.texture!==null&&G.boundingBox.containsPoint(_))return G}return null}function bg(A,B,W,V,G){B.isScene!==!0&&(B=Ot),X.resetTextureUnits();let ge=B.fog,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,me=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Be.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Re=te.get(V.envMap||xe,we),ke=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,We=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!W.morphAttributes.position,dt=!!W.morphAttributes.normal,Bt=!!W.morphAttributes.color,Lt=pn;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Lt=C.toneMapping);let pt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,hi=pt!==void 0?pt.length:0,ve=k.get(V),Ni=w.state.lights;if(je===!0&&(Ye===!0||A!==ne)){let Mt=A===ne&&V.id===$;Se.setState(V,A,Mt)}let Qe=!1;V.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==Ni.state.version||ve.outputColorSpace!==me||G.isBatchedMesh&&ve.batching===!1||!G.isBatchedMesh&&ve.batching===!0||G.isBatchedMesh&&ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ve.instancing===!1||!G.isInstancedMesh&&ve.instancing===!0||G.isSkinnedMesh&&ve.skinning===!1||!G.isSkinnedMesh&&ve.skinning===!0||G.isInstancedMesh&&ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ve.instancingMorph===!1&&G.morphTexture!==null||ve.envMap!==Re||V.fog===!0&&ve.fog!==ge||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Se.numPlanes||ve.numIntersection!==Se.numIntersection)||ve.vertexAlphas!==ke||ve.vertexTangents!==We||ve.morphTargets!==Ie||ve.morphNormals!==dt||ve.morphColors!==Bt||ve.toneMapping!==Lt||ve.morphTargetsCount!==hi||!!ve.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Qe=!0):(Qe=!0,ve.__version=V.version);let qi=ve.currentProgram;Qe===!0&&(qi=Ja(V,B,G),P&&V.isNodeMaterial&&P.onUpdateProgram(V,qi,ve));let yn=!1,ss=!1,xr=!1,mt=qi.getUniforms(),Ht=ve.uniforms;if(S.useProgram(qi.program)&&(yn=!0,ss=!0,xr=!0),V.id!==$&&($=V.id,ss=!0),ve.needsLights){let Mt=yg(w.state.lightProbeGridArray,G);ve.lightProbeGrid!==Mt&&(ve.lightProbeGrid=Mt,ss=!0)}if(yn||ne!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),mt.setValue(U,"projectionMatrix",A.projectionMatrix),mt.setValue(U,"viewMatrix",A.matrixWorldInverse);let os=mt.map.cameraPosition;os!==void 0&&os.setValue(U,Ct.setFromMatrixPosition(A.matrixWorld)),L.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&mt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),ne!==A&&(ne=A,ss=!0,xr=!0)}if(ve.needsLights&&(Ni.state.directionalShadowMap.length>0&&mt.setValue(U,"directionalShadowMap",Ni.state.directionalShadowMap,X),Ni.state.spotShadowMap.length>0&&mt.setValue(U,"spotShadowMap",Ni.state.spotShadowMap,X),Ni.state.pointShadowMap.length>0&&mt.setValue(U,"pointShadowMap",Ni.state.pointShadowMap,X)),G.isSkinnedMesh){mt.setOptional(U,G,"bindMatrix"),mt.setOptional(U,G,"bindMatrixInverse");let Mt=G.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),mt.setValue(U,"boneTexture",Mt.boneTexture,X))}G.isBatchedMesh&&(mt.setOptional(U,G,"batchingTexture"),mt.setValue(U,"batchingTexture",G._matricesTexture,X),mt.setOptional(U,G,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",G._indirectTexture,X),mt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",G._colorsTexture,X));let rs=W.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&F.update(G,W,qi),(ss||ve.receiveShadow!==G.receiveShadow)&&(ve.receiveShadow=G.receiveShadow,mt.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Ht.envMapIntensity.value=B.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=bM()),ss){if(mt.setValue(U,"toneMappingExposure",C.toneMappingExposure),ve.needsLights&&Mg(Ht,xr),ge&&V.fog===!0&&Ee.refreshFogUniforms(Ht,ge),Ee.refreshMaterialUniforms(Ht,V,ee,ie,w.state.transmissionRenderTarget[A.id]),ve.needsLights&&ve.lightProbeGrid){let Mt=ve.lightProbeGrid;Ht.probesSH.value=Mt.texture,Ht.probesMin.value.copy(Mt.boundingBox.min),Ht.probesMax.value.copy(Mt.boundingBox.max),Ht.probesResolution.value.copy(Mt.resolution)}to.upload(U,Xf(ve),Ht,X)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(to.upload(U,Xf(ve),Ht,X),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&mt.setValue(U,"center",G.center),mt.setValue(U,"modelViewMatrix",G.modelViewMatrix),mt.setValue(U,"normalMatrix",G.normalMatrix),mt.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let os=0,yr=Mt.length;os<yr;os++){let Zf=Mt[os];Q.update(Zf,qi),Q.bind(Zf,qi)}}return qi}function Mg(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Sg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,B,W){let V=k.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),k.get(A.texture).__webglTexture=B,k.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let W=k.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,W=0){J=A,z=B,q=W;let V=null,G=!1,ge=!1;if(A){let me=k.get(A);if(me.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),se.copy(A.viewport),he.copy(A.scissor),Ge=A.scissorTest,S.viewport(se),S.scissor(he),S.setScissorTest(Ge),$=-1;return}else if(me.__webglFramebuffer===void 0)X.setupRenderTarget(A);else if(me.__hasExternalTextures)X.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(me.__boundDepthTexture!==ke){if(ke!==null&&k.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Re=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Re[B])?V=Re[B][W]:V=Re[B],G=!0):A.samples>0&&X.useMultisampledRTT(A)===!1?V=k.get(A).__webglMultisampledFramebuffer:Array.isArray(Re)?V=Re[W]:V=Re,se.copy(A.viewport),he.copy(A.scissor),Ge=A.scissorTest}else se.copy(Le).multiplyScalar(ee).floor(),he.copy(at).multiplyScalar(ee).floor(),Ge=ze;if(W!==0&&(V=D),S.bindFramebuffer(U.FRAMEBUFFER,V)&&S.drawBuffers(A,V),S.viewport(se),S.scissor(he),S.setScissorTest(Ge),G){let me=k.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,me.__webglTexture,W)}else if(ge){let me=B;for(let we=0;we<A.textures.length;we++){let Re=k.get(A.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,Re.__webglTexture,W,me)}}else if(A!==null&&W!==0){let me=k.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,W)}$=-1},this.readRenderTargetPixels=function(A,B,W,V,G,ge,xe,me=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){S.bindFramebuffer(U.FRAMEBUFFER,we);try{let Re=A.textures[me],ke=Re.format,We=Re.type;if(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me),!L.textureFormatReadable(ke)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(We)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-V&&W>=0&&W<=A.height-G&&U.readPixels(B,W,V,G,de.convert(ke),de.convert(We),ge)}finally{let Re=J!==null?k.get(J).__webglFramebuffer:null;S.bindFramebuffer(U.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,V,G,ge,xe,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we)if(B>=0&&B<=A.width-V&&W>=0&&W<=A.height-G){S.bindFramebuffer(U.FRAMEBUFFER,we);let Re=A.textures[me],ke=Re.format,We=Re.type;if(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me),!L.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),U.readPixels(B,W,V,G,de.convert(ke),de.convert(We),0);let dt=J!==null?k.get(J).__webglFramebuffer:null;S.bindFramebuffer(U.FRAMEBUFFER,dt);let Bt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fm(U,Bt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.deleteBuffer(Ie),U.deleteSync(Bt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,W=0){let V=Math.pow(2,-W),G=Math.floor(A.image.width*V),ge=Math.floor(A.image.height*V),xe=B!==null?B.x:0,me=B!==null?B.y:0;X.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,xe,me,G,ge),S.unbindTexture()},this.copyTextureToTexture=function(A,B,W=null,V=null,G=0,ge=0){let xe,me,we,Re,ke,We,Ie,dt,Bt,Lt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(W!==null)xe=W.max.x-W.min.x,me=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,ke=W.min.y,We=W.isBox3?W.min.z:0;else{let Ht=Math.pow(2,-G);xe=Math.floor(Lt.width*Ht),me=Math.floor(Lt.height*Ht),A.isDataArrayTexture?we=Lt.depth:A.isData3DTexture?we=Math.floor(Lt.depth*Ht):we=1,Re=0,ke=0,We=0}V!==null?(Ie=V.x,dt=V.y,Bt=V.z):(Ie=0,dt=0,Bt=0);let pt=de.convert(B.format),hi=de.convert(B.type),ve;B.isData3DTexture?(X.setTexture3D(B,0),ve=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(X.setTexture2DArray(B,0),ve=U.TEXTURE_2D_ARRAY):(X.setTexture2D(B,0),ve=U.TEXTURE_2D),S.activeTexture(U.TEXTURE0),S.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),S.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),S.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Ni=S.getParameter(U.UNPACK_ROW_LENGTH),Qe=S.getParameter(U.UNPACK_IMAGE_HEIGHT),qi=S.getParameter(U.UNPACK_SKIP_PIXELS),yn=S.getParameter(U.UNPACK_SKIP_ROWS),ss=S.getParameter(U.UNPACK_SKIP_IMAGES);S.pixelStorei(U.UNPACK_ROW_LENGTH,Lt.width),S.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt.height),S.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),S.pixelStorei(U.UNPACK_SKIP_ROWS,ke),S.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let xr=A.isDataArrayTexture||A.isData3DTexture,mt=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Ht=k.get(A),rs=k.get(B),Mt=k.get(Ht.__renderTarget),os=k.get(rs.__renderTarget);S.bindFramebuffer(U.READ_FRAMEBUFFER,Mt.__webglFramebuffer),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let yr=0;yr<we;yr++)xr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,k.get(A).__webglTexture,G,We+yr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,k.get(B).__webglTexture,ge,Bt+yr)),U.blitFramebuffer(Re,ke,xe,me,Ie,dt,xe,me,U.DEPTH_BUFFER_BIT,U.NEAREST);S.bindFramebuffer(U.READ_FRAMEBUFFER,null),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||k.has(A)){let Ht=k.get(A),rs=k.get(B);S.bindFramebuffer(U.READ_FRAMEBUFFER,O),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let Mt=0;Mt<we;Mt++)xr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,G,We+Mt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ht.__webglTexture,G),mt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rs.__webglTexture,ge,Bt+Mt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,rs.__webglTexture,ge),G!==0?U.blitFramebuffer(Re,ke,xe,me,Ie,dt,xe,me,U.COLOR_BUFFER_BIT,U.NEAREST):mt?U.copyTexSubImage3D(ve,ge,Ie,dt,Bt+Mt,Re,ke,xe,me):U.copyTexSubImage2D(ve,ge,Ie,dt,Re,ke,xe,me);S.bindFramebuffer(U.READ_FRAMEBUFFER,null),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mt?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(ve,ge,Ie,dt,Bt,xe,me,we,pt,hi,Lt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(ve,ge,Ie,dt,Bt,xe,me,we,pt,Lt.data):U.texSubImage3D(ve,ge,Ie,dt,Bt,xe,me,we,pt,hi,Lt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,Ie,dt,xe,me,pt,hi,Lt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,Ie,dt,Lt.width,Lt.height,pt,Lt.data):U.texSubImage2D(U.TEXTURE_2D,ge,Ie,dt,xe,me,pt,hi,Lt);S.pixelStorei(U.UNPACK_ROW_LENGTH,Ni),S.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),S.pixelStorei(U.UNPACK_SKIP_PIXELS,qi),S.pixelStorei(U.UNPACK_SKIP_ROWS,yn),S.pixelStorei(U.UNPACK_SKIP_IMAGES,ss),ge===0&&B.generateMipmaps&&U.generateMipmap(ve),S.unbindTexture()},this.initRenderTarget=function(A){k.get(A).__webglFramebuffer===void 0&&X.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?X.setTextureCube(A,0):A.isData3DTexture?X.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?X.setTexture2DArray(A,0):X.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){z=0,q=0,J=null,S.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(e),t.unpackColorSpace=Be._getUnpackColorSpace()}};var Xm={type:"change"},wh={type:"start"},Zm={type:"end"},Ql=new Ki,Ym=new gi,MM=Math.cos(70*zi.DEG2RAD),ei=new I,Di=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sh=1e-6,eu=class extends ca{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new _i,this._lastTargetPosition=new I,this._quat=new _i().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bs,this._sphericalDelta=new bs,this._scale=1,this._panOffset=new I,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new I,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wM.bind(this),this._onPointerDown=SM.bind(this),this._onPointerUp=TM.bind(this),this._onContextMenu=LM.bind(this),this._onMouseWheel=CM.bind(this),this._onKeyDown=RM.bind(this),this._onTouchStart=PM.bind(this),this._onTouchMove=IM.bind(this),this._onMouseDown=EM.bind(this),this._onMouseMove=AM.bind(this),this._interceptControlDown=DM.bind(this),this._interceptControlUp=NM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xm),this.update(),this.state=ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ei.copy(t).sub(this.target),ei.applyQuaternion(this._quat),this._spherical.setFromVector3(ei),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Di:i>Math.PI&&(i-=Di),s<-Math.PI?s+=Di:s>Math.PI&&(s-=Di),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ei.setFromSpherical(this._spherical),ei.applyQuaternion(this._quatInverse),t.copy(this.target).add(ei),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ei.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=ei.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<MM?this.object.lookAt(this.target):(Ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(Ym,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sh||this._lastTargetPosition.distanceToSquared(this.target)>Sh?(this.dispatchEvent(Xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Di/60*this.autoRotateSpeed*e:Di/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ei.setFromMatrixColumn(t,0),ei.multiplyScalar(-e),this._panOffset.add(ei)}_panUp(e,t){this.screenSpacePanning===!0?ei.setFromMatrixColumn(t,1):(ei.setFromMatrixColumn(t,0),ei.crossVectors(this.object.up,ei)),ei.multiplyScalar(e),this._panOffset.add(ei)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ei.copy(s).sub(this.target);let r=ei.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Di*this._rotateDelta.x/t.clientHeight),this._rotateUp(Di*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Di*this._rotateDelta.x/t.clientHeight),this._rotateUp(Di*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function SM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function TM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zm),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function EM(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ht.DOLLY;break;case Ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}break;case Ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(wh)}function AM(n){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function CM(n){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(n.preventDefault(),this.dispatchEvent(wh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zm))}function RM(n){this.enabled!==!1&&this._handleKeyDown(n)}function PM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case fn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ht.TOUCH_ROTATE;break;case fn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case fn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ht.TOUCH_DOLLY_PAN;break;case fn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(wh)}function IM(n){switch(this._trackPointer(n),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ht.NONE}}function LM(n){this.enabled!==!1&&n.preventDefault()}function DM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function NM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Th(n,e){if(e===jd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===$r||e===Ta){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===$r)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Km(n){let e=new Map,t=new Map,i=n.clone();return jm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function jm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)jm(n.children[i],e.children[i],t)}var tu=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new iu(t,Xe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new iu(t,Xe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new qh(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ki.extractUrlBase(e);o=ki.resolveURL(l,this.path)}else o=ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kn(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===t0){try{o[Xe.KHR_BINARY_GLTF]=new Xh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Xe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Xe.KHR_MATERIALS_UNLIT:o[h]=new Ph;break;case Xe.KHR_DRACO_MESH_COMPRESSION:o[h]=new Yh(r,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:o[h]=new Zh;break;case Xe.KHR_MESH_QUANTIZATION:o[h]=new Kh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function FM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Vt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rh=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ci);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new jn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new nr(u),l.distance=h;break;case"spot":l=new ra(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),In(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Ph=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return Hi}extendParams(e,t,i){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ci),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(r,r)}return Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ci)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,_t)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(r[0],r[1],r[2],ci),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(r[0],r[1],r[2],ci),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,_t)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Wh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},iu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},qh=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==en.TRIANGLES&&l.mode!==en.TRIANGLE_STRIP&&l.mode!==en.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let v=new ye,p=new I,m=new _i,y=new I(1,1,1),M=new er(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,v.compose(p,m,y));for(let _ in c)if(_==="_COLOR_0"){let b=c[_];M.instanceColor=new ms(b.array,b.itemSize,b.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);St.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},t0="glTF",Ra=12,Jm={JSON:1313821514,BIN:5130562},Xh=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ra),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==t0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ra,r=new DataView(e,Ra),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Jm.JSON){let l=new Uint8Array(e,Ra+o,a);this.content=i.decode(l)}else if(c===Jm.BIN){let l=Ra+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Jh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Jh[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],f=ro[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],p=c[g];p!==void 0&&(v.normalized=p)}h(f)},a,l,ci,d)})})}},Zh=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kh=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},nu=class extends En{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,g=e*l,v=g-l,p=-2*f+3*d,m=f-d,y=1-p,M=m-d+h;for(let _=0;_!==a;_++){let b=o[v+_+a],w=o[v+_+c]*u,E=o[g+_+a],x=o[g+_]*u;r[_]=y*b+M*w+p*E+m*x}return r}},UM=new _i,jh=class extends nu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return UM.fromArray(r).normalize().toArray(r),r}},en={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:Et,9729:kt,9984:al,9985:jr,9986:lr,9987:mn},Qm={33071:Yi,33648:Br,10497:Ii},Eh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OM={CUBICSPLINE:void 0,LINEAR:Js,STEP:js},Ah={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function BM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ji({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),n.DefaultMaterial}function hr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function In(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function HM(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function kM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zM(n){let e,t=n.extensions&&n.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=n.indices+":"+Ch(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ch(n.targets[i]);return e}function Ch(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function $h(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function VM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var GM=new ye,Qh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new ta(this.options.manager):this.textureLoader=new oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return hr(r,a,s),In(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(ki.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Eh[s.type],a=ro[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new nt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Eh[s.type],l=ro[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,p;if(f&&f!==h){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(y);M||(v=new l(a,m*f,s.count*f/u),M=new fs(v,f/u),t.cache.add(y,M)),p=new ps(M,c,d%f/u,g)}else a===null?v=new l(s.count*c):v=new l(a,d,s.count*c),p=new nt(v,c,g);if(s.sparse!==void 0){let m=Eh.SCALAR,y=ro[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,b=new y(o[1],M,s.sparse.count*m),w=new l(o[2],_,s.sparse.count*c);a!==null&&(p=new nt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,x=b.length;E<x;E++){let T=b[E];if(p.setX(T,w[E*c]),c>=2&&p.setY(T,w[E*c+1]),c>=3&&p.setZ(T,w[E*c+2]),c>=4&&p.setW(T,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=$m[d.magFilter]||kt,u.minFilter=$m[d.minFilter]||mn,u.wrapS=Qm[d.wrapS]||Ii,u.wrapT=Qm[d.wrapT]||Ii,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Et&&u.minFilter!==kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let p=new jt(v);p.needsUpdate=!0,d(p)}),t.load(ki.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),In(h,o),h.userData.mimeType=o.mimeType||VM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Yr,vi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Xr,vi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ji}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Xe.KHR_MATERIALS_UNLIT]){let h=s[Xe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],ci),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,_t)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yi);let u=r.alphaMode||Ah.OPAQUE;if(u===Ah.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ah.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Hi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Hi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Hi){let h=r.emissiveFactor;a.emissive=new be().setRGB(h[0],h[1],h[2],ci)}return r.emissiveTexture!==void 0&&o!==Hi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_t)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),In(h,r),t.associations.set(h,{materials:e}),r.extensions&&hr(s,h,r),h})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return e0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=zM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=e0(new Rt,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?BM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],p=o[f],m,y=l[f];if(p.mode===en.TRIANGLES||p.mode===en.TRIANGLE_STRIP||p.mode===en.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new qo(v,y):new Ze(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===en.TRIANGLE_STRIP?m.geometry=Th(m.geometry,Ta):p.mode===en.TRIANGLE_FAN&&(m.geometry=Th(m.geometry,$r));else if(p.mode===en.LINES)m=new gs(v,y);else if(p.mode===en.LINE_STRIP)m=new Tn(v,y);else if(p.mode===en.LINE_LOOP)m=new _s(v,y);else if(p.mode===en.POINTS)m=new vs(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&kM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),In(m,r),p.extensions&&hr(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&hr(s,h[0],r),h[0];let d=new ln;r.extensions&&hr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Wt(zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new An(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),In(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ye;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xo(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],v=f.target,p=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],v=h[3],p=h[4],m=[];for(let M=0,_=d.length;M<_;M++){let b=d[M],w=f[M],E=g[M],x=v[M],T=p[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let C=i._createAnimationTracks(b,w,E,x,T);if(C)for(let R=0;R<C.length;R++)m.push(C[R])}let y=new ea(r,void 0,m);return In(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,GM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new qr:l.length>1?u=new ln:l.length===1?u=l[0]:u=new St,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),In(u,r),r.extensions&&hr(i,u,r),r.matrix!==void 0){let h=new ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ln;i.name&&(r.name=s.createUniqueName(i.name)),In(r,i),i.extensions&&hr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Km(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof vi||d instanceof jt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}As[r.path]===As.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(As[r.path]){case As.weights:u=Xn;break;case As.rotation:u=Yn;break;case As.translation:case As.scale:u=ys;break;default:switch(i.itemSize){case 1:u=Xn;break;case 2:case 3:default:u=ys;break}break}let h=s.interpolation!==void 0?OM[s.interpolation]:Js,d=this._getArrayFromAccessor(i);for(let f=0,g=c.length;f<g;f++){let v=new u(c[f]+"."+As[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=$h(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Yn?jh:nu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function WM(n,e,t){let i=e.attributes,s=new qe;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=$h(ro[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=$h(ro[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new qt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function e0(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Jh[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return Be.workingColorSpace!==ci&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Be.workingColorSpace}" not supported.`),In(n,e),WM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?HM(n,e.targets,t):n})}var ef=new WeakMap,qM=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),XM=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),YM=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),rE={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},su=class extends Ji{constructor(e){super(e),this.decoderPaths={js:XM,wasm:qM,dep_js:YM},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ki.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ki.resolveURL("draco_decoder.wasm",e),t.dep_js=ki.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,i,s){let r=new Kn(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},i,s)}parse(e,t,i=()=>{}){this.decodeDracoFile(e,t,null,null,_t,i).catch(i)}decodeDracoFile(e,t,i,s,r=ci,o=()=>{}){let a={attributeIDs:i||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!i,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let i=JSON.stringify(t);if(ef.has(e)){let c=ef.get(e);if(c.key===i)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(s=c,new Promise((l,u)=>{s._callbacks[r]={resolve:l,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),ef.set(e,{key:i,promise:a}),a}_createGeometry(e){let t=new Rt;e.index&&t.setIndex(new nt(e.index.array,1));for(let i=0;i<e.attributes.length;i++){let{name:s,array:r,itemSize:o,stride:a,vertexColorSpace:c}=e.attributes[i],l;if(o===a)l=new nt(r,o);else{let u=new fs(r,a);l=new ps(u,o,0)}s==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==_t)return;let i=new be;for(let s=0,r=e.count;s<r;s++)i.fromBufferAttribute(e,s),Be.colorSpaceToWorking(i,_t),e.setXYZ(s,i.r,i.g,i.b)}_loadLibrary(e,t){let i=new Kn(this.manager);return i.setResponseType(t),i.setWithCredentials(this.withCredentials),new Promise((s,r)=>{i.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:i}=this;if(e){if(i.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(i.dep_js,"text"))}else t.push(this._loadLibrary(i.js,"text")),t.push(this._loadLibrary(i.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let o=ZM.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let i=this.workerPool[this.workerPool.length-1];return i._taskCosts[e]=t,i._taskLoad+=t,i})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function ZM(){let n,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":n=a.decoderConfig,e=new Promise(function(u){n.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(n)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(c),l),g=f.attributes.map(v=>v.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,c,l){let u=l.attributeIDs,h=l.attributeTypes,d,f,g=a.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let v={index:null,attributes:[]};for(let p in u){let m=self[h[p]],y,M;if(l.useUniqueIDs)M=u[p],y=a.GetAttributeByUniqueId(d,M);else{if(M=a.GetAttributeId(d,o[u[p]]),M===-1)continue;y=a.GetAttribute(d,M)}let _=s(o,a,d,p,m,y);p==="color"&&(_.vertexColorSpace=l.vertexColorSpace),v.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(v.index=i(o,a,d)),o.destroy(d),v}function i(o,a,c){let u=c.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(c,h,d);let f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function s(o,a,c,l,u,h){let d=c.num_points(),f=h.num_components(),g=r(o,u),v=f*u.BYTES_PER_ELEMENT,p=Math.ceil(v/4)*4,m=p/u.BYTES_PER_ELEMENT,y=d*v,M=d*p,_=o._malloc(y);a.GetAttributeDataArrayForAllPoints(c,h,g,y,_);let b=new u(o.HEAPF32.buffer,_,y/u.BYTES_PER_ELEMENT),w;if(v===p)w=b.slice();else{w=new u(M/u.BYTES_PER_ELEMENT);let E=0;for(let x=0,T=b.length;x<T;x++){for(let C=0;C<f;C++)w[E+C]=b[x*f+C];E+=m}}return o._free(_),{name:l,count:d,itemSize:f,array:w,stride:m}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var oo=Math.pow(2,-24),Pa=Symbol("SKIP_GENERATION"),ru={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Pa]:!1};function vt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function Ia(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function tf(n,e){e.set(n)}function nf(n,e,t){let i,s;for(let r=0;r<3;r++){let o=r+3;i=n[r],s=e[r],t[r]=i<s?i:s,i=n[o],s=e[o],t[o]=i>s?i:s}}function La(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function ao(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}function Je(n,e){return e[n+15]===65535}function ot(n,e){return e[n+6]}function ft(n,e){return e[n+14]}function st(n){return n+8}function rt(n,e){let t=e[n+6];return n+t*8}function co(n,e){return e[n+7]}function ou(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,d=1/0,f=1/0,g=-1/0,v=-1/0,p=-1/0,m=n.offset||0;for(let y=(e-m)*6,M=(e+t-m)*6;y<M;y+=6){let _=n[y+0],b=n[y+1],w=_-b,E=_+b;w<r&&(r=w),E>c&&(c=E),_<h&&(h=_),_>g&&(g=_);let x=n[y+2],T=n[y+3],C=x-T,R=x+T;C<o&&(o=C),R>l&&(l=R),x<d&&(d=x),x>v&&(v=x);let P=n[y+4],D=n[y+5],O=P-D,N=P+D;O<a&&(a=O),N>u&&(u=N),P<f&&(f=P),P>p&&(p=P)}i[0]=r,i[1]=o,i[2]=a,i[3]=c,i[4]=l,i[5]=u,s[0]=h,s[1]=d,s[2]=f,s[3]=g,s[4]=v,s[5]=p}var $n=32,JM=(n,e)=>n.candidate-e.candidate,Cs=new Array($n).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),au=new Float32Array(6);function n0(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=Ia(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Ia(n),o!==-1&&(a=$M(t,i,s,o));else if(r===2){let c=ao(n),l=1.25*s,u=t.offset||0,h=(i-u)*6,d=(i+s-u)*6;for(let f=0;f<3;f++){let g=e[f],m=(e[f+3]-g)/$n;if(s<$n/4){let y=[...Cs];y.length=s;let M=0;for(let b=h;b<d;b+=6,M++){let w=y[M];w.candidate=t[b+2*f],w.count=0;let{bounds:E,leftCacheBounds:x,rightCacheBounds:T}=w;for(let C=0;C<3;C++)T[C]=1/0,T[C+3]=-1/0,x[C]=1/0,x[C+3]=-1/0,E[C]=1/0,E[C+3]=-1/0;La(b,t,E)}y.sort(JM);let _=s;for(let b=0;b<_;b++){let w=y[b];for(;b+1<_&&y[b+1].candidate===w.candidate;)y.splice(b+1,1),_--}for(let b=h;b<d;b+=6){let w=t[b+2*f];for(let E=0;E<_;E++){let x=y[E];w>=x.candidate?La(b,t,x.rightCacheBounds):(La(b,t,x.leftCacheBounds),x.count++)}}for(let b=0;b<_;b++){let w=y[b],E=w.count,x=s-w.count,T=w.leftCacheBounds,C=w.rightCacheBounds,R=0;E!==0&&(R=ao(T)/c);let P=0;x!==0&&(P=ao(C)/c);let D=1+1.25*(R*E+P*x);D<l&&(o=f,l=D,a=w.candidate)}}else{for(let _=0;_<$n;_++){let b=Cs[_];b.count=0,b.candidate=g+m+_*m;let w=b.bounds;for(let E=0;E<3;E++)w[E]=1/0,w[E+3]=-1/0}for(let _=h;_<d;_+=6){let E=~~((t[_+2*f]-g)/m);E>=$n&&(E=$n-1);let x=Cs[E];x.count++,La(_,t,x.bounds)}let y=Cs[$n-1];tf(y.bounds,y.rightCacheBounds);for(let _=$n-2;_>=0;_--){let b=Cs[_],w=Cs[_+1];nf(b.bounds,w.rightCacheBounds,b.rightCacheBounds)}let M=0;for(let _=0;_<$n-1;_++){let b=Cs[_],w=b.count,E=b.bounds,T=Cs[_+1].rightCacheBounds;w!==0&&(M===0?tf(E,au):nf(E,au,au)),M+=w;let C=0,R=0;M!==0&&(C=ao(au)/c);let P=s-M;P!==0&&(R=ao(T)/c);let D=1+1.25*(C*M+R*P);D<l&&(o=f,l=D,a=b.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function $M(n,e,t,i){let s=0,r=n.offset;for(let o=e,a=e+t;o<a;o++)s+=n[(o-r)*6+i*2];return s/t}var lo=class{constructor(){this.boundingData=new Float32Array(6)}};function s0(n,e,t,i,s,r){let o=i,a=i+s-1,c=r.pos,l=r.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+l]<c;)o++;for(;o<=a&&t[(a-u)*6+l]>=c;)a--;if(o<a){for(let h=0;h<e;h++){let d=n[o*e+h];n[o*e+h]=n[a*e+h],n[a*e+h]=d}for(let h=0;h<6;h++){let d=o-u,f=a-u,g=t[d*6+h];t[d*6+h]=t[f*6+h],t[f*6+h]=g}o++,a--}else return o}}var r0,cu,sf,o0,QM=Math.pow(2,32);function lu(n){return"count"in n?1:1+lu(n.left)+lu(n.right)}function a0(n,e,t){return r0=new Float32Array(t),cu=new Uint32Array(t),sf=new Uint16Array(t),o0=new Uint8Array(t),rf(n,e)}function rf(n,e){let t=n/4,i=n/2,s="count"in e,r=e.boundingData;for(let o=0;o<6;o++)r0[t+o]=r[o];if(s)return e.buffer?(o0.set(new Uint8Array(e.buffer),n),n+e.buffer.byteLength):(cu[t+6]=e.offset,sf[i+14]=e.count,sf[i+15]=65535,n+32);{let{left:o,right:a,splitAxis:c}=e,l=n+32,u=rf(l,o),h=n/32,f=u/32-h;if(f>QM)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");return cu[t+6]=f,cu[t+7]=c,rf(u,a)}}function eS(n,e,t,i,s,r){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:h}=s,d=n.primitiveBuffer,f=n.primitiveBufferStride,g=new Float32Array(6),v=!1,p=new lo;return ou(e,t,i,p.boundingData,g),y(p,t,i,g),p;function m(M){h&&h((M-r.offset)/r.count)}function y(M,_,b,w=null,E=0){!v&&E>=o&&(v=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let x=b>l;if(b<=c&&!x||E>=o)return m(_+b),M.offset=_,M.count=b,M;let T=n0(M.boundingData,w,e,_,b,u),C=T.axis===-1?-1:s0(d,f,e,_,b,T);if(T.axis===-1||C===_||C===_+b){if(!x)return m(_+b),M.offset=_,M.count=b,M;T.axis=Math.max(0,Ia(M.boundingData)),C=_+Math.max(1,Math.floor(b/2))}M.splitAxis=T.axis;let R=new lo,P=_,D=C-_;M.left=R,ou(e,P,D,R.boundingData,g),y(R,P,D,g,E+1);let O=new lo,N=C,z=b-D;return M.right=O,ou(e,N,z,O.boundingData,g),y(O,N,z,g,E+1),M}}function c0(n,e){let t=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=n.getRootRanges(e.range),s=i[0],r=i[i.length-1],o={offset:s.offset,count:r.offset+r.count-s.offset},a=new Float32Array(6*o.count);a.offset=o.offset,n.computePrimitiveBounds(o.offset,o.count,a),n._roots=i.map(c=>{let l=eS(n,a,c.offset,c.count,e,o),u=lu(l),h=new t(32*u);return a0(0,l,h),h})}var Rs=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var of=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},et=new of;var Ps,ho,uo=[],uu=new Rs(()=>new qe);function l0(n,e,t,i,s,r){Ps=uu.getPrimitive(),ho=uu.getPrimitive(),uo.push(Ps,ho),et.setBuffer(n._roots[e]);let o=af(0,n.geometry,t,i,s,r);et.clearBuffer(),uu.releasePrimitive(Ps),uu.releasePrimitive(ho),uo.pop(),uo.pop();let a=uo.length;return a>0&&(ho=uo[a-1],Ps=uo[a-2]),o}function af(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=et,u=n*2;if(Je(u,c)){let d=ot(n,l),f=ft(u,c);return vt(n,a,Ps),i(d,f,!1,o,r+n/8,Ps)}else{let C=function(P){let{uint16Array:D,uint32Array:O}=et,N=P*2;for(;!Je(N,D);)P=st(P),N=P*2;return ot(P,O)},R=function(P){let{uint16Array:D,uint32Array:O}=et,N=P*2;for(;!Je(N,D);)P=rt(P,O),N=P*2;return ot(P,O)+ft(N,D)},d=st(n),f=rt(n,l),g=d,v=f,p,m,y,M;if(s&&(y=Ps,M=ho,vt(g,a,y),vt(v,a,M),p=s(y),m=s(M),m<p)){g=f,v=d;let P=p;p=m,m=P,y=M}y||(y=Ps,vt(g,a,y));let _=Je(g*2,c),b=t(y,_,p,o+1,r+g/8),w;if(b===2){let P=C(g),O=R(g)-P;w=i(P,O,!0,o+1,r+g/8,y)}else w=b&&af(g,e,t,i,s,r,o+1);if(w)return!0;M=ho,vt(v,a,M);let E=Je(v*2,c),x=t(M,E,m,o+1,r+v/8),T;if(x===2){let P=C(v),O=R(v)-P;T=i(P,O,!0,o+1,r+v/8,M)}else T=x&&af(v,e,t,i,s,r,o+1);return!!T}}var Da=new et.constructor,du=new et.constructor,Is=new Rs(()=>new qe),fo=new qe,po=new qe,lf=new qe,uf=new qe,df=!1;function u0(n,e,t,i){if(df)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");df=!0;let s=n._roots,r=e._roots,o,a=0,c=0,l=new ye().copy(t).invert();for(let u=0,h=s.length;u<h;u++){Da.setBuffer(s[u]),c=0;let d=Is.getPrimitive();vt(0,Da.float32Array,d),d.applyMatrix4(l);for(let f=0,g=r.length;f<g&&(du.setBuffer(r[f]),o=gn(0,0,t,l,i,a,c,0,0,d),du.clearBuffer(),c+=r[f].byteLength/32,!o);f++);if(Is.releasePrimitive(d),Da.clearBuffer(),a+=s[u].byteLength/32,o)break}return df=!1,o}function gn(n,e,t,i,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,d;u?(h=du,d=Da):(h=Da,d=du);let f=h.float32Array,g=h.uint32Array,v=h.uint16Array,p=d.float32Array,m=d.uint32Array,y=d.uint16Array,M=n*2,_=e*2,b=Je(M,v),w=Je(_,y),E=!1;if(w&&b)u?E=s(ot(e,m),ft(e*2,y),ot(n,g),ft(n*2,v),c,o+e/8,a,r+n/8):E=s(ot(n,g),ft(n*2,v),ot(e,m),ft(e*2,y),a,r+n/8,c,o+e/8);else if(w){let x=Is.getPrimitive();vt(e,p,x),x.applyMatrix4(t);let T=st(n),C=rt(n,g);vt(T,f,fo),vt(C,f,po);let R=x.intersectsBox(fo),P=x.intersectsBox(po);E=R&&gn(e,T,i,t,s,o,r,c,a+1,x,!u)||P&&gn(e,C,i,t,s,o,r,c,a+1,x,!u),Is.releasePrimitive(x)}else{let x=st(e),T=rt(e,m);vt(x,p,lf),vt(T,p,uf);let C=l.intersectsBox(lf),R=l.intersectsBox(uf);if(C&&R)E=gn(n,x,t,i,s,r,o,a,c+1,l,u)||gn(n,T,t,i,s,r,o,a,c+1,l,u);else if(C)if(b)E=gn(n,x,t,i,s,r,o,a,c+1,l,u);else{let P=Is.getPrimitive();P.copy(lf).applyMatrix4(t);let D=st(n),O=rt(n,g);vt(D,f,fo),vt(O,f,po);let N=P.intersectsBox(fo),z=P.intersectsBox(po);E=N&&gn(x,D,i,t,s,o,r,c,a+1,P,!u)||z&&gn(x,O,i,t,s,o,r,c,a+1,P,!u),Is.releasePrimitive(P)}else if(R)if(b)E=gn(n,T,t,i,s,r,o,a,c+1,l,u);else{let P=Is.getPrimitive();P.copy(uf).applyMatrix4(t);let D=st(n),O=rt(n,g);vt(D,f,fo),vt(O,f,po);let N=P.intersectsBox(fo),z=P.intersectsBox(po);E=N&&gn(T,D,i,t,s,o,r,c,a+1,P,!u)||z&&gn(T,O,i,t,s,o,r,c,a+1,P,!u),Is.releasePrimitive(P)}}return E}var hu=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=n=r._roots[o],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!Je(o,t);)r=st(r),o=r*2;return ot(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!Je(o,t);)r=rt(r,e),o=r*2;return ot(r,e)+ft(o,t)};let s=(r,o,a)=>{let c=o*2,l=Je(c,t);if(!r(a,l,o)&&!l){let h=st(o),d=rt(o,e);s(r,h,a+1),s(r,d,a+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,u=e[c+6],h=t[l+14];return r(o,a,new Float32Array(n,c*4,6),u,h)}else{let l=co(c,e);return r(o,a,new Float32Array(n,c*4,6),l)}})}}};var d0=new qe,mo=new Float32Array(6),fu=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...ru,...e},"maxLeafSize"in e&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafSize}),c0(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0;for(let h=e,d=e+t;h<d;h++){this.writePrimitiveBounds(h,mo,0);let[f,g,v,p,m,y]=mo;f<r&&(r=f),p>c&&(c=p),g<o&&(o=g),m>l&&(l=m),v<a&&(a=v),y>u&&(u=y)}return i[s+0]=r,i[s+1]=o,i[s+2]=a,i[s+3]=c,i[s+4]=l,i[s+5]=u,i}computePrimitiveBounds(e,t,i){let s=i.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,mo,0);let[a,c,l,u,h,d]=mo,f=(a+u)/2,g=(c+h)/2,v=(l+d)/2,p=(u-a)/2,m=(h-c)/2,y=(d-l)/2,M=(r-s)*6;i[M+0]=f,i[M+1]=p+(Math.abs(f)+p)*oo,i[M+2]=g,i[M+3]=m+(Math.abs(g)+m)*oo,i[M+4]=v,i[M+5]=y+(Math.abs(v)+y)*oo}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let i=0,s=t.length;i<s;i++)t[i]+=e;else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),c=r.byteLength/32;for(let l=0;l<c;l++){let u=8*l,h=2*u;Je(h,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){hu.setBVH(this,t),hu.traverse(e),hu.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),c=s.byteLength/32;for(let l=c-1;l>=0;l--){let u=l*8,h=u*2;if(Je(h,o)){let f=ot(u,r),g=ft(h,o);this.writePrimitiveRangeBounds(f,g,mo,0),a.set(mo,u)}else{let f=st(u),g=rt(u,r);for(let v=0;v<3;v++){let p=a[f+v],m=a[f+v+3],y=a[g+v],M=a[g+v+3];a[u+v]=p<y?p:y,a[u+v+3]=m>M?m:M}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{vt(0,new Float32Array(i),d0),e.union(d0)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let h=s;s=(d,f,g,v,p)=>h(d,f,g,v,p)?!0:a(d,f,this,r,g,v,o)}else s||(r?s=(h,d,f,g)=>a(h,d,this,r,f,g,o):s=(h,d,f)=>f);let c=!1,l=0,u=this._roots;for(let h=0,d=u.length;h<d;h++){let f=u[h];if(c=l0(this,h,i,s,t,l),c)break;l+=f.byteLength/32}return c}bvhcast(e,t,i){let{intersectsRanges:s}=i;return u0(this,e,t,s)}};function h0(){return typeof SharedArrayBuffer<"u"}function hf(n){return n.index?n.index.count:n.attributes.position.count}function Ls(n){return hf(n)/3}function iS(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function f0(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=iS(t,i);n.setIndex(new nt(s,1));for(let r=0;r<t;r++)s[r]=r}}function nS(n,e,t){let i=hf(n)/t,s=e||n.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),c=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function sS(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function ff(n,e,t){let i=nS(n,e,t),s=sS(n,t);if(!s.length)return[i];let r=[],o=i.offset,a=i.offset+i.count,c=hf(n)/t,l=[];for(let d of s){let{offset:f,count:g}=d,v=f,p=isFinite(g)?g:c-f,m=f+p;v<a&&m>o&&(l.push({pos:Math.max(o,v),isStart:!0}),l.push({pos:Math.min(a,m),isStart:!1}))}l.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let u=0,h=null;for(let d of l){let f=d.pos;u!==0&&f!==h&&r.push({offset:h,count:f-h}),u+=d.isStart?1:-1,h=f}return r}function rS(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,s=n.reduce((l,u)=>l+u.count,0),r=i?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<n.length;l++){let{offset:u,count:h}=n[l];for(let d=0;d<h;d++)a[c+d]=u+d;c+=h}return a}var pu=class extends fu{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!h0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...ru,...t},t[Pa]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let s=ff(t,e.range,i),r=rS(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else f0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new qe))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:ff(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Vi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let c=e[r][t];i=c<i?c:i,s=c>s?c:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],c=e.dot(a);i=c<i?c:i,s=c>s?c:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};Vi.prototype.setFromBox=(function(){let n=new I;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){n.x=s.x*c+r.x*(1-c),n.y=s.y*l+r.y*(1-l),n.z=s.z*u+r.z*(1-u);let h=t.dot(n);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var oS=(function(){let n=new I,e=new I,t=new I;return function(s,r,o){let a=s.start,c=n,l=r.start,u=e;t.subVectors(a,l),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let h=t.dot(u),d=u.dot(c),f=u.dot(u),g=t.dot(c),p=c.dot(c)*f-d*d,m,y;p!==0?m=(h*d-g*f)/p:m=0,y=(h+m*d)/f,o.x=m,o.y=y}})(),Na=(function(){let n=new fe,e=new I,t=new I;return function(s,r,o,a){oS(s,r,n);let c=n.x,l=n.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let d=e,f=t;if(s.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),d.distanceToSquared(h)<=f.distanceToSquared(u)){o.copy(d),a.copy(h);return}else{o.copy(u),a.copy(f);return}}}})(),p0=(function(){let n=new I,e=new I,t=new gi,i=new Ei;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(i.start=l,i.end=u,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a||(i.start=l,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a)||(i.start=u,i.end=h,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a))return!0;let v=o.getPlane(t);if(Math.abs(v.distanceToPoint(c))<=a){let m=v.projectPoint(c,e);if(o.containsPoint(m))return!0}return!1}})();var aS=["x","y","z"],Qn=1e-15,m0=Qn*Qn;function tn(n){return Math.abs(n)<Qn}var ui=class extends ri{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new Vi),this.points=[this.a,this.b,this.c],this.plane=new gi,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ei,this.needsUpdate=!0}intersectsSphere(e){return p0(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(e,t),u.setFromPoints(l,s);let h=r[2],d=o[2];h.subVectors(t,i),d.setFromPoints(h,s);let f=r[3],g=o[3];f.subVectors(i,e),g.setFromPoints(f,s);let v=l.length(),p=h.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,v<Qn?p<Qn||m<Qn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):p<Qn?m<Qn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):m<Qn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};ui.prototype.closestPointToSegment=(function(){let n=new I,e=new I,t=new Ei;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let d=0;d<3;d++){let f=(d+1)%3;t.start.copy(l[d]),t.end.copy(l[f]),Na(t,s,n,e),u=n.distanceToSquared(e),u<h&&(h=u,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<h&&(h=u,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(c,n),u=c.distanceToSquared(n),u<h&&(h=u,r&&r.copy(n),o&&o.copy(c)),Math.sqrt(h)}})();ui.prototype.intersectsTriangle=(function(){let n=new ui,e=new Vi,t=new Vi,i=new I,s=new I,r=new I,o=new I,a=new Ei,c=new Ei,l=new I,u=new fe,h=new fe;function d(M,_,b,w){let E=i;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?E.copy(M.plane.normal):E.copy(_.plane.normal);let x=M.satBounds,T=M.satAxes;for(let P=1;P<4;P++){let D=x[P],O=T[P];if(e.setFromPoints(O,_.points),D.isSeparated(e)||(o.copy(E).cross(O),e.setFromPoints(o,M.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}let C=_.satBounds,R=_.satAxes;for(let P=1;P<4;P++){let D=C[P],O=R[P];if(e.setFromPoints(O,M.points),D.isSeparated(e)||(o.crossVectors(E,O),e.setFromPoints(o,M.points),t.setFromPoints(o,_.points),e.isSeparated(t)))return!1}return b&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function f(M,_,b,w,E,x,T,C,R,P,D){let O=T/(T-C);P.x=w+(E-w)*O,D.start.subVectors(_,M).multiplyScalar(O).add(M),O=T/(T-R),P.y=w+(x-w)*O,D.end.subVectors(b,M).multiplyScalar(O).add(M)}function g(M,_,b,w,E,x,T,C,R,P,D){if(E>0)f(M.c,M.a,M.b,w,_,b,R,T,C,P,D);else if(x>0)f(M.b,M.a,M.c,b,_,w,C,T,R,P,D);else if(C*R>0||T!=0)f(M.a,M.b,M.c,_,b,w,T,C,R,P,D);else if(C!=0)f(M.b,M.a,M.c,b,_,w,C,T,R,P,D);else if(R!=0)f(M.c,M.a,M.b,w,_,b,R,T,C,P,D);else return!0;return!1}function v(M,_,b,w){let E=_.degenerateSegment,x=M.plane.distanceToPoint(E.start),T=M.plane.distanceToPoint(E.end);return tn(x)?tn(T)?d(M,_,b,w):(b&&(b.start.copy(E.start),b.end.copy(E.start)),M.containsPoint(E.start)):tn(T)?(b&&(b.start.copy(E.end),b.end.copy(E.end)),M.containsPoint(E.end)):M.plane.intersectLine(E,i)!=null?(b&&(b.start.copy(i),b.end.copy(i)),M.containsPoint(i)):!1}function p(M,_,b){let w=_.a;return tn(M.plane.distanceToPoint(w))&&M.containsPoint(w)?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function m(M,_,b){let w=M.degenerateSegment,E=_.a;return w.closestPointToPoint(E,!0,i),E.distanceToSquared(i)<m0?(b&&(b.start.copy(E),b.end.copy(E)),!0):!1}function y(M,_,b,w){if(M.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let E=M.degenerateSegment,x=_.degenerateSegment,T=s,C=r;E.delta(T),x.delta(C);let R=i.subVectors(x.start,E.start),P=T.x*C.y-T.y*C.x;if(tn(P))return!1;let D=(R.x*C.y-R.y*C.x)/P,O=-(T.x*R.y-T.y*R.x)/P;if(D<0||D>1||O<0||O>1)return!1;let N=E.start.z+T.z*D,z=x.start.z+C.z*O;return tn(N-z)?(b&&(b.start.copy(E.start).addScaledVector(T,D),b.end.copy(E.start).addScaledVector(T,D)),!0):!1}else return _.isDegenerateIntoPoint?m(M,_,b):v(_,M,b,w);else{if(M.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(M.a)<m0?(b&&(b.start.copy(M.a),b.end.copy(M.a)),!0):!1:_.isDegenerateIntoSegment?m(_,M,b):p(_,M,b);if(_.isDegenerateIntoPoint)return p(M,_,b);if(_.isDegenerateIntoSegment)return v(M,_,b,w)}}return function(_,b=null,w=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(n.copy(_),n.update(),_=n);let E=y(this,_,b,w);if(E!==void 0)return E;let x=this.plane,T=_.plane,C=T.distanceToPoint(this.a),R=T.distanceToPoint(this.b),P=T.distanceToPoint(this.c);tn(C)&&(C=0),tn(R)&&(R=0),tn(P)&&(P=0);let D=C*R,O=C*P;if(D>0&&O>0)return!1;let N=x.distanceToPoint(_.a),z=x.distanceToPoint(_.b),q=x.distanceToPoint(_.c);tn(N)&&(N=0),tn(z)&&(z=0),tn(q)&&(q=0);let J=N*z,$=N*q;if(J>0&&$>0)return!1;s.copy(x.normal),r.copy(T.normal);let ne=s.cross(r),se=0,he=Math.abs(ne.x),Ge=Math.abs(ne.y);Ge>he&&(he=Ge,se=1),Math.abs(ne.z)>he&&(se=2);let He=aS[se],Z=this.a[He],ie=this.b[He],ee=this.c[He],Ce=_.a[He],De=_.b[He],Le=_.c[He];if(g(this,Z,ie,ee,D,O,C,R,P,u,a))return d(this,_,b,w);if(g(_,Ce,De,Le,J,$,N,z,q,h,c))return d(this,_,b,w);if(u.y<u.x){let at=u.y;u.y=u.x,u.x=at,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let at=h.y;h.y=h.x,h.x=at,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(c.start):b.start.copy(a.start),h.y<u.y?b.end.copy(c.end):b.end.copy(a.end)),!0)}})();ui.prototype.distanceToPoint=(function(){let n=new I;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();ui.prototype.distanceToTriangle=(function(){let n=new I,e=new I,t=["a","b","c"],i=new Ei,s=new Ei;return function(o,a=null,c=null){let l=a||c?i:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let d,f=t[h],g=o[f];this.closestPointToPoint(g,n),d=g.distanceToSquared(n),d<u&&(u=d,a&&a.copy(n),c&&c.copy(g));let v=this[f];o.closestPointToPoint(v,n),d=v.distanceToSquared(n),d<u&&(u=d,a&&a.copy(v),c&&c.copy(n))}for(let h=0;h<3;h++){let d=t[h],f=t[(h+1)%3];i.set(this[d],this[f]);for(let g=0;g<3;g++){let v=t[g],p=t[(g+1)%3];s.set(o[v],o[p]),Na(i,s,n,e);let m=n.distanceToSquared(e);m<u&&(u=m,a&&a.copy(n),c&&c.copy(e))}}return Math.sqrt(u)}})();var Nt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new ye,this.invMatrix=new ye,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new Vi),this.alignedSatBounds=new Array(3).fill().map(()=>new Vi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Nt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let d=1*l|2*u|4*h,f=s[d];f.x=l?i.x:t.x,f.y=u?i.y:t.y,f.z=h?i.z:t.z,f.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],d=1<<l,f=s[d];u.subVectors(a,f),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Nt.prototype.intersectsBox=(function(){let n=new Vi;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(n.setFromBox(l,t),u.isSeparated(n))return!1}return!0}})();Nt.prototype.intersectsTriangle=(function(){let n=new ui,e=new Array(3),t=new Vi,i=new Vi,s=new I;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let d=0;d<3;d++){let f=a[d],g=c[d];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let d=0;d<3;d++){let f=l[d],g=u[d];if(t.setFromPoints(g,h),f.isSeparated(t))return!1}for(let d=0;d<3;d++){let f=c[d];for(let g=0;g<4;g++){let v=u[g];if(s.crossVectors(f,v),t.setFromPoints(s,e),i.setFromPoints(s,h),t.isSeparated(i))return!1}}return!0}})();Nt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Nt.prototype.distanceToPoint=(function(){let n=new I;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Nt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new Ei),t=new Array(12).fill().map(()=>new Ei),i=new I,s=new I;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.closestPointToPoint(i,s),c&&c.copy(i),l&&l.copy(s)),0;let u=a*a,h=o.min,d=o.max,f=this.points,g=1/0;for(let p=0;p<8;p++){let m=f[p];s.copy(m).clamp(h,d);let y=m.distanceToSquared(s);if(y<g&&(g=y,c&&c.copy(m),l&&l.copy(s),y<u))return Math.sqrt(y)}let v=0;for(let p=0;p<3;p++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){let M=(p+1)%3,_=(p+2)%3,b=m<<M|y<<_,w=1<<p|m<<M|y<<_,E=f[b],x=f[w];e[v].set(E,x);let C=n[p],R=n[M],P=n[_],D=t[v],O=D.start,N=D.end;O[C]=h[C],O[R]=m?h[R]:d[R],O[P]=y?h[P]:d[R],N[C]=d[C],N[R]=m?h[R]:d[R],N[P]=y?h[P]:d[R],v++}for(let p=0;p<=1;p++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){s.x=p?d.x:h.x,s.y=m?d.y:h.y,s.z=y?d.z:h.z,this.closestPointToPoint(s,i);let M=s.distanceToSquared(i);if(M<g&&(g=M,c&&c.copy(i),l&&l.copy(s),M<u))return Math.sqrt(M)}for(let p=0;p<12;p++){let m=e[p];for(let y=0;y<12;y++){let M=t[y];Na(m,M,i,s);let _=i.distanceToSquared(s);if(_<g&&(g=_,c&&c.copy(i),l&&l.copy(s),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}})();var pf=class extends Rs{constructor(){super(()=>new ui)}},Ai=new pf;var Fa=new I,mf=new I;function g0(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,c=null;if(n.shapecast({boundsTraverseOrder:u=>(Fa.copy(e).clamp(u.min,u.max),Fa.distanceToSquared(e)),intersectsBounds:(u,h,d)=>d<a&&d<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Fa);let d=e.distanceToSquared(Fa);return d<a&&(mf.copy(Fa),a=d,c=h),d<r}}),a===1/0)return null;let l=Math.sqrt(a);return t.point?t.point.copy(mf):t.point=mf.clone(),t.distance=l,t.faceIndex=c,t}var mu=parseInt("185")>=169,cS=parseInt("185")<=161,fr=new I,pr=new I,mr=new I,gu=new fe,_u=new fe,vu=new fe,_0=new I,v0=new I,x0=new I,Ua=new I;function lS(n,e,t,i,s,r,o,a){let c;if(r===Jt?c=n.intersectTriangle(i,t,e,!0,s):c=n.intersectTriangle(e,t,i,r!==yi,s),c===null)return null;let l=n.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function y0(n,e,t,i,s,r,o,a,c,l,u){fr.fromBufferAttribute(e,r),pr.fromBufferAttribute(e,o),mr.fromBufferAttribute(e,a);let h=lS(n,fr,pr,mr,Ua,c,l,u);if(h){if(i){gu.fromBufferAttribute(i,r),_u.fromBufferAttribute(i,o),vu.fromBufferAttribute(i,a),h.uv=new fe;let f=ri.getInterpolation(Ua,fr,pr,mr,gu,_u,vu,h.uv);mu||(h.uv=f)}if(s){gu.fromBufferAttribute(s,r),_u.fromBufferAttribute(s,o),vu.fromBufferAttribute(s,a),h.uv1=new fe;let f=ri.getInterpolation(Ua,fr,pr,mr,gu,_u,vu,h.uv1);mu||(h.uv1=f),cS&&(h.uv2=h.uv1)}if(t){_0.fromBufferAttribute(t,r),v0.fromBufferAttribute(t,o),x0.fromBufferAttribute(t,a),h.normal=new I;let f=ri.getInterpolation(Ua,fr,pr,mr,_0,v0,x0,h.normal);h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1),mu||(h.normal=f)}let d={a:r,b:o,c:a,normal:new I,materialIndex:0};if(ri.getNormal(fr,pr,mr,d.normal),h.face=d,h.faceIndex=r,mu){let f=new I;ri.getBarycoord(Ua,fr,pr,mr,f),h.barycoord=f}}return h}function b0(n){return n&&n.isMaterial?n.side:n}function go(n,e,t,i,s,r,o){let a=i*3,c=a+0,l=a+1,u=a+2,{index:h,groups:d}=n;n.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:g,uv:v,uv1:p}=n.attributes;if(Array.isArray(e)){let m=i*3;for(let y=0,M=d.length;y<M;y++){let{start:_,count:b,materialIndex:w}=d[y];if(m>=_&&m<_+b){let E=b0(e[w]),x=y0(t,f,g,v,p,c,l,u,E,r,o);if(x)if(x.faceIndex=i,x.face.materialIndex=w,s)s.push(x);else return x}}}else{let m=b0(e),y=y0(t,f,g,v,p,c,l,u,m,r,o);if(y)if(y.faceIndex=i,y.face.materialIndex=0,s)s.push(y);else return y}return null}function xt(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,c=e+1,l=e+2;t&&(a=t.getX(a),c=t.getX(c),l=t.getX(l)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(c),r.y=i.getY(c),r.z=i.getZ(c),o.x=i.getX(l),o.y=i.getY(l),o.z=i.getZ(l)}function M0(n,e,t,i,s,r,o,a){let{geometry:c,_indirectBuffer:l}=n;for(let u=i,h=i+s;u<h;u++)go(c,e,t,u,r,o,a)}function S0(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:c}=n,l=1/0,u=null;for(let h=i,d=i+s;h<d;h++){let f;f=go(a,e,t,h,null,r,o),f&&f.distance<l&&(u=f,l=f.distance)}return u}function w0(n,e,t,i,s,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let d;if(d=u,xt(o,d*3,c,l),o.needsUpdate=!0,i(o,d,s,r))return!0}return!1}function T0(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,c,l=0,u=n._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(d,f,g=!1){let v=d*2;if(Je(v,a)){let p=ot(d,o),m=ft(v,a),y=1/0,M=1/0,_=1/0,b=-1/0,w=-1/0,E=-1/0;for(let x=3*p,T=3*(p+m);x<T;x++){let C=i[x],R=s.getX(C),P=s.getY(C),D=s.getZ(C);R<y&&(y=R),R>b&&(b=R),P<M&&(M=P),P>w&&(w=P),D<_&&(_=D),D>E&&(E=D)}return c[d+0]!==y||c[d+1]!==M||c[d+2]!==_||c[d+3]!==b||c[d+4]!==w||c[d+5]!==E?(c[d+0]=y,c[d+1]=M,c[d+2]=_,c[d+3]=b,c[d+4]=w,c[d+5]=E,!0):!1}else{let p=st(d),m=rt(d,o),y=g,M=!1,_=!1;if(e){if(!y){let C=p/8+f/32,R=m/8+f/32;M=e.has(C),_=e.has(R),y=!M&&!_}}else M=!0,_=!0;let b=y||M,w=y||_,E=!1;b&&(E=h(p,f,y));let x=!1;w&&(x=h(m,f,y));let T=E||x;if(T)for(let C=0;C<3;C++){let R=p+C,P=m+C,D=c[R],O=c[R+3],N=c[P],z=c[P+3];c[d+C]=D<N?D:N,c[d+C+3]=O>z?O:z}return T}}}function nn(n,e,t,i,s){let r,o,a,c,l,u,h=1/t.direction.x,d=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,v=t.origin.y,p=t.origin.z,m=e[n],y=e[n+3],M=e[n+1],_=e[n+3+1],b=e[n+2],w=e[n+3+2];return h>=0?(r=(m-g)*h,o=(y-g)*h):(r=(y-g)*h,o=(m-g)*h),d>=0?(a=(M-v)*d,c=(_-v)*d):(a=(_-v)*d,c=(M-v)*d),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),f>=0?(l=(b-p)*f,u=(w-p)*f):(l=(w-p)*f,u=(b-p)*f),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=i)}function E0(n,e,t,i,s,r,o,a){let{geometry:c,_indirectBuffer:l}=n;for(let u=i,h=i+s;u<h;u++){let d=l?l[u]:u;go(c,e,t,d,r,o,a)}}function A0(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:c}=n,l=1/0,u=null;for(let h=i,d=i+s;h<d;h++){let f;f=go(a,e,t,c?c[h]:h,null,r,o),f&&f.distance<l&&(u=f,l=f.distance)}return u}function C0(n,e,t,i,s,r,o){let{geometry:a}=t,{index:c}=a,l=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let d;if(d=t.resolveTriangleIndex(u),xt(o,d*3,c,l),o.needsUpdate=!0,i(o,d,s,r))return!0}return!1}function R0(n,e,t,i,s,r,o){et.setBuffer(n._roots[e]),gf(0,n,t,i,s,r,o),et.clearBuffer()}function gf(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=et,u=n*2;if(Je(u,c)){let d=ot(n,l),f=ft(u,c);M0(e,t,i,d,f,s,r,o)}else{let d=st(n);nn(d,a,i,r,o)&&gf(d,e,t,i,s,r,o);let f=rt(n,l);nn(f,a,i,r,o)&&gf(f,e,t,i,s,r,o)}}var uS=["x","y","z"];function P0(n,e,t,i,s,r){et.setBuffer(n._roots[e]);let o=_f(0,n,t,i,s,r);return et.clearBuffer(),o}function _f(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=et,l=n*2;if(Je(l,a)){let h=ot(n,c),d=ft(l,a);return S0(e,t,i,h,d,s,r)}else{let h=co(n,c),d=uS[h],g=i.direction[d]>=0,v,p;g?(v=st(n),p=rt(n,c)):(v=rt(n,c),p=st(n));let y=nn(v,o,i,s,r)?_f(v,e,t,i,s,r):null;if(y){let b=y.point[d];if(g?b<=o[p+h]:b>=o[p+h+3])return y}let _=nn(p,o,i,s,r)?_f(p,e,t,i,s,r):null;return y&&_?y.distance<=_.distance?y:_:y||_||null}}var xu=new qe,_o=new ui,vo=new ui,Oa=new ye,I0=new Nt,yu=new Nt;function L0(n,e,t,i){et.setBuffer(n._roots[e]);let s=vf(0,n,t,i);return et.clearBuffer(),s}function vf(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=et,c=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),I0.set(t.boundingBox.min,t.boundingBox.max,i),s=I0),Je(c,o)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,v=ot(n,a),p=ft(c,o);if(Oa.copy(i).invert(),t.boundsTree)return vt(n,r,yu),yu.matrix.copy(Oa),yu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>yu.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let M=v*3,_=(p+v)*3;M<_;M+=3)if(xt(vo,M,h,d),vo.needsUpdate=!0,y.intersectsTriangle(vo))return!0;return!1}});{let m=Ls(t);for(let y=v*3,M=(p+v)*3;y<M;y+=3){xt(_o,y,h,d),_o.a.applyMatrix4(Oa),_o.b.applyMatrix4(Oa),_o.c.applyMatrix4(Oa),_o.needsUpdate=!0;for(let _=0,b=m*3;_<b;_+=3)if(xt(vo,_,f,g),vo.needsUpdate=!0,_o.intersectsTriangle(vo))return!0}}}else{let u=st(n),h=rt(n,a);return vt(u,r,xu),!!(s.intersectsBox(xu)&&vf(u,e,t,i,s)||(vt(h,r,xu),s.intersectsBox(xu)&&vf(h,e,t,i,s)))}}var bu=new ye,xf=new Nt,Ba=new Nt,dS=new I,hS=new I,fS=new I,pS=new I;function D0(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),xf.set(e.boundingBox.min,e.boundingBox.max,t),xf.needsUpdate=!0;let a=n.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,d=Ai.getPrimitive(),f=Ai.getPrimitive(),g=dS,v=hS,p=null,m=null;s&&(p=fS,m=pS);let y=1/0,M=null,_=null;return bu.copy(t).invert(),Ba.matrix.copy(bu),n.shapecast({boundsTraverseOrder:b=>xf.distanceToBox(b),intersectsBounds:(b,w,E)=>E<y&&E<o?(w&&(Ba.min.copy(b.min),Ba.max.copy(b.max),Ba.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:x=>Ba.distanceToBox(x),intersectsBounds:(x,T,C)=>C<y&&C<o,intersectsRange:(x,T)=>{for(let C=x,R=x+T;C<R;C++){xt(f,3*C,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let P=b,D=b+w;P<D;P++){xt(d,3*P,l,c),d.needsUpdate=!0;let O=d.distanceToTriangle(f,g,p);if(O<y&&(v.copy(g),m&&m.copy(p),y=O,M=P,_=C),O<r)return!0}}}});{let E=Ls(e);for(let x=0,T=E;x<T;x++){xt(f,3*x,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let C=b,R=b+w;C<R;C++){xt(d,3*C,l,c),d.needsUpdate=!0;let P=d.distanceToTriangle(f,g,p);if(P<y&&(v.copy(g),m&&m.copy(p),y=P,M=C,_=x),P<r)return!0}}}}}),Ai.releasePrimitive(d),Ai.releasePrimitive(f),y===1/0?null:(i.point?i.point.copy(v):i.point=v.clone(),i.distance=y,i.faceIndex=M,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(bu),v.applyMatrix4(bu),s.distance=v.sub(s.point).length(),s.faceIndex=_),i)}function N0(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,c,l=0,u=n._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(d,f,g=!1){let v=d*2;if(Je(v,a)){let p=ot(d,o),m=ft(v,a),y=1/0,M=1/0,_=1/0,b=-1/0,w=-1/0,E=-1/0;for(let x=p,T=p+m;x<T;x++){let C=3*n.resolveTriangleIndex(x);for(let R=0;R<3;R++){let P=C+R;P=i?i[P]:P;let D=s.getX(P),O=s.getY(P),N=s.getZ(P);D<y&&(y=D),D>b&&(b=D),O<M&&(M=O),O>w&&(w=O),N<_&&(_=N),N>E&&(E=N)}}return c[d+0]!==y||c[d+1]!==M||c[d+2]!==_||c[d+3]!==b||c[d+4]!==w||c[d+5]!==E?(c[d+0]=y,c[d+1]=M,c[d+2]=_,c[d+3]=b,c[d+4]=w,c[d+5]=E,!0):!1}else{let p=st(d),m=rt(d,o),y=g,M=!1,_=!1;if(e){if(!y){let C=p/8+f/32,R=m/8+f/32;M=e.has(C),_=e.has(R),y=!M&&!_}}else M=!0,_=!0;let b=y||M,w=y||_,E=!1;b&&(E=h(p,f,y));let x=!1;w&&(x=h(m,f,y));let T=E||x;if(T)for(let C=0;C<3;C++){let R=p+C,P=m+C,D=c[R],O=c[R+3],N=c[P],z=c[P+3];c[d+C]=D<N?D:N,c[d+C+3]=O>z?O:z}return T}}}function F0(n,e,t,i,s,r,o){et.setBuffer(n._roots[e]),yf(0,n,t,i,s,r,o),et.clearBuffer()}function yf(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=et,u=n*2;if(Je(u,c)){let d=ot(n,l),f=ft(u,c);E0(e,t,i,d,f,s,r,o)}else{let d=st(n);nn(d,a,i,r,o)&&yf(d,e,t,i,s,r,o);let f=rt(n,l);nn(f,a,i,r,o)&&yf(f,e,t,i,s,r,o)}}var mS=["x","y","z"];function U0(n,e,t,i,s,r){et.setBuffer(n._roots[e]);let o=bf(0,n,t,i,s,r);return et.clearBuffer(),o}function bf(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=et,l=n*2;if(Je(l,a)){let h=ot(n,c),d=ft(l,a);return A0(e,t,i,h,d,s,r)}else{let h=co(n,c),d=mS[h],g=i.direction[d]>=0,v,p;g?(v=st(n),p=rt(n,c)):(v=rt(n,c),p=st(n));let y=nn(v,o,i,s,r)?bf(v,e,t,i,s,r):null;if(y){let b=y.point[d];if(g?b<=o[p+h]:b>=o[p+h+3])return y}let _=nn(p,o,i,s,r)?bf(p,e,t,i,s,r):null;return y&&_?y.distance<=_.distance?y:_:y||_||null}}var Mu=new qe,xo=new ui,yo=new ui,Ha=new ye,O0=new Nt,Su=new Nt;function B0(n,e,t,i){et.setBuffer(n._roots[e]);let s=Mf(0,n,t,i);return et.clearBuffer(),s}function Mf(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=et,c=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),O0.set(t.boundingBox.min,t.boundingBox.max,i),s=O0),Je(c,o)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,v=ot(n,a),p=ft(c,o);if(Ha.copy(i).invert(),t.boundsTree)return vt(n,r,Su),Su.matrix.copy(Ha),Su.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Su.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let M=v,_=p+v;M<_;M++)if(xt(yo,3*e.resolveTriangleIndex(M),h,d),yo.needsUpdate=!0,y.intersectsTriangle(yo))return!0;return!1}});{let m=Ls(t);for(let y=v,M=p+v;y<M;y++){let _=e.resolveTriangleIndex(y);xt(xo,3*_,h,d),xo.a.applyMatrix4(Ha),xo.b.applyMatrix4(Ha),xo.c.applyMatrix4(Ha),xo.needsUpdate=!0;for(let b=0,w=m*3;b<w;b+=3)if(xt(yo,b,f,g),yo.needsUpdate=!0,xo.intersectsTriangle(yo))return!0}}}else{let u=st(n),h=rt(n,a);return vt(u,r,Mu),!!(s.intersectsBox(Mu)&&Mf(u,e,t,i,s)||(vt(h,r,Mu),s.intersectsBox(Mu)&&Mf(h,e,t,i,s)))}}var wu=new ye,Sf=new Nt,ka=new Nt,gS=new I,_S=new I,vS=new I,xS=new I;function H0(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Sf.set(e.boundingBox.min,e.boundingBox.max,t),Sf.needsUpdate=!0;let a=n.geometry,c=a.attributes.position,l=a.index,u=e.attributes.position,h=e.index,d=Ai.getPrimitive(),f=Ai.getPrimitive(),g=gS,v=_S,p=null,m=null;s&&(p=vS,m=xS);let y=1/0,M=null,_=null;return wu.copy(t).invert(),ka.matrix.copy(wu),n.shapecast({boundsTraverseOrder:b=>Sf.distanceToBox(b),intersectsBounds:(b,w,E)=>E<y&&E<o?(w&&(ka.min.copy(b.min),ka.max.copy(b.max),ka.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(e.boundsTree){let E=e.boundsTree;return E.shapecast({boundsTraverseOrder:x=>ka.distanceToBox(x),intersectsBounds:(x,T,C)=>C<y&&C<o,intersectsRange:(x,T)=>{for(let C=x,R=x+T;C<R;C++){let P=E.resolveTriangleIndex(C);xt(f,3*P,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=b,O=b+w;D<O;D++){let N=n.resolveTriangleIndex(D);xt(d,3*N,l,c),d.needsUpdate=!0;let z=d.distanceToTriangle(f,g,p);if(z<y&&(v.copy(g),m&&m.copy(p),y=z,M=D,_=C),z<r)return!0}}}})}else{let E=Ls(e);for(let x=0,T=E;x<T;x++){xt(f,3*x,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let C=b,R=b+w;C<R;C++){let P=n.resolveTriangleIndex(C);xt(d,3*P,l,c),d.needsUpdate=!0;let D=d.distanceToTriangle(f,g,p);if(D<y&&(v.copy(g),m&&m.copy(p),y=D,M=C,_=x),D<r)return!0}}}}}),Ai.releasePrimitive(d),Ai.releasePrimitive(f),y===1/0?null:(i.point?i.point.copy(v):i.point=v.clone(),i.distance=y,i.faceIndex=M,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(wu),v.applyMatrix4(wu),s.distance=v.sub(s.point).length(),s.faceIndex=_),i)}function wf(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var Tu=new Nt,Eu=new Ki,k0=new I,z0=new ye,V0=new I,Tf=["getX","getY","getZ"],Au=class n extends pu{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));let a=new n(t,{...i,[Pa]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let l=t.getIndex();if(l===null){let u=new nt(e.index,1,!1);t.setIndex(u)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return a;function c(l){for(let u=0;u<l.length;u++){let h=l[u],d=new Uint32Array(h),f=new Uint16Array(h);for(let g=0,v=h.byteLength/32;g<v;g++){let p=8*g,m=2*p;Je(m,f)||(d[p+6]=d[p+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=(r?r[e]:e)*3,u=l+0,h=l+1,d=l+2;a&&(u=a[u],h=a[h],d=a[d]);for(let f=0;f<3;f++){let g=o[Tf[f]](u),v=o[Tf[f]](h),p=o[Tf[f]](d),m=g;v<m&&(m=v),p<m&&(m=p);let y=g;v>y&&(y=v),p>y&&(y=p),t[i+f]=m,t[i+f+3]=y}return t}computePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=o.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,u=o.offset||0,h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);let d=["getX","getY","getZ"],f=i.offset;for(let g=e,v=e+t;g<v;g++){let m=(r?r[g]:g)*3,y=(g-f)*6,M=m+0,_=m+1,b=m+2;a&&(M=a[M],_=a[_],b=a[b]),c||(M=M*h+u,_=_*h+u,b=b*h+u);for(let w=0;w<3;w++){let E,x,T;c?(E=o[d[w]](M),x=o[d[w]](_),T=o[d[w]](b)):(E=l[M+w],x=l[_+w],T=l[b+w]);let C=E;x<C&&(C=x),T<C&&(C=T);let R=E;x>R&&(R=x),T>R&&(R=T);let P=(R-C)/2,D=w*2;i[y+D+0]=C+P,i[y+D+1]=P+(Math.abs(C)+P)*oo}}return i}raycastObject3D(e,t,i=[]){let{material:s}=e;if(s===void 0)return;z0.copy(e.matrixWorld).invert(),Eu.copy(t.ray).applyMatrix4(z0),V0.setFromMatrixScale(e.matrixWorld),k0.copy(Eu.direction).multiply(V0);let r=k0.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let c=this.raycastFirst(Eu,s,o,a);c=wf(c,e,t),c&&i.push(c)}else{let c=this.raycast(Eu,s,o,a);for(let l=0,u=c.length;l<u;l++){let h=wf(c[l],e,t);h&&i.push(h)}}return i}refit(e=null){return(this.indirect?N0:T0)(this,e)}raycast(e,t=Pi,i=0,s=1/0){let r=this._roots,o=[],a=this.indirect?F0:R0;for(let c=0,l=r.length;c<l;c++)a(this,c,t,e,o,i,s);return o}raycastFirst(e,t=Pi,i=0,s=1/0){let r=this._roots,o=null,a=this.indirect?U0:P0;for(let c=0,l=r.length;c<l;c++){let u=a(this,c,t,e,i,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?B0:L0;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=Ai.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?C0:w0});return Ai.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=Ai.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let v=this.resolveTriangleIndex(g);xt(o,v*3,a,c)}:g=>{xt(o,g*3,a,c)},u=Ai.getPrimitive(),h=e.geometry.index,d=e.geometry.attributes.position,f=e.indirect?g=>{let v=e.resolveTriangleIndex(g);xt(u,v*3,h,d)}:g=>{xt(u,g*3,h,d)};if(r){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let g=(v,p,m,y,M,_,b,w)=>{for(let E=m,x=m+y;E<x;E++){f(E),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let T=v,C=v+p;T<C;T++)if(l(T),o.needsUpdate=!0,r(o,u,T,E,M,_,b,w))return!0}return!1};if(s){let v=s;s=function(p,m,y,M,_,b,w,E){return v(p,m,y,M,_,b,w,E)?!0:g(p,m,y,M,_,b,w,E)}}else s=g}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return Tu.set(e.min,e.max,t),Tu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Tu.intersectsBox(i),intersectsTriangle:i=>Tu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?H0:D0)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return g0(this,e,t,i,s)}};var oR=parseInt("185")>=166,bo={Mesh:Ze.prototype.raycast,Line:Tn.prototype.raycast,LineSegments:gs.prototype.raycast,LineLoop:_s.prototype.raycast,Points:vs.prototype.raycast,BatchedMesh:Yo.prototype.raycast},di=new Ze,Cu=[];function G0(n,e){if(this.isBatchedMesh)yS.call(this,n,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,n,e);else{let i;if(this instanceof Ze)i=bo.Mesh;else if(this instanceof gs)i=bo.LineSegments;else if(this instanceof _s)i=bo.LineLoop;else if(this instanceof Tn)i=bo.Line;else if(this instanceof vs)i=bo.Points;else throw new Error("BVH: Fallback raycast function not found.");i.call(this,n,e)}}}function yS(n,e){if(this.boundsTrees){let t=this.boundsTrees,i=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;di.material=this.material,di.geometry=this.geometry;let o=di.geometry.boundsTree,a=di.geometry.drawRange;di.geometry.boundingSphere===null&&(di.geometry.boundingSphere=new qt);for(let c=0,l=i.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=i[c].geometryIndex;if(di.geometry.boundsTree=t[u],this.getMatrixAt(c,di.matrixWorld).premultiply(r),!di.geometry.boundsTree){this.getBoundingBoxAt(u,di.geometry.boundingBox),this.getBoundingSphereAt(u,di.geometry.boundingSphere);let h=s[u];di.geometry.setDrawRange(h.start,h.count)}di.raycast(n,Cu);for(let h=0,d=Cu.length;h<d;h++){let f=Cu[h];f.object=this,f.batchId=c,e.push(f)}Cu.length=0}di.geometry.boundsTree=o,di.geometry.drawRange=a,di.material=null,di.geometry=null}else bo.BatchedMesh.call(this,n,e)}function W0(n={}){let{type:e=Au}=n;return this.boundsTree=new e(this,n),this.boundsTree}var bS=new Set(["de","da","do","das","dos","e","of","the","a","o","os","as"]),MS=[["patela","patella","rotula"],["ulna","cubito"],["fibula","peronio"],["escapula","scapula","omoplata"],["femur","osso da coxa"],["rim","rins","kidney"],["pulmao","pulmoes","lung","lungs"],["tuba uterina","uterine tube","trompa de falopio","trompas de falopio","trompa uterina","trompas uterinas"],["esquerdo","esquerda","esq","left"],["direito","direita","dir","right"]];function Mo(n){return String(n??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")}var Ef=n=>Mo(n).split(" ").filter(e=>e&&!bS.has(e)),q0=(n,e)=>(" "+n+" ").includes(" "+e+" ");function X0(n,e,t){if(Math.abs(n.length-e.length)>t)return t+1;let i=null,s=Array.from({length:e.length+1},(r,o)=>o);for(let r=1;r<=n.length;r++){let o=[r],a=r;for(let c=1;c<=e.length;c++){let l=Math.min(o[c-1]+1,s[c]+1,s[c-1]+(n[r-1]===e[c-1]?0:1));r>1&&c>1&&n[r-1]===e[c-2]&&n[r-2]===e[c-1]&&(l=Math.min(l,i[c-2]+1)),o[c]=l,a=Math.min(a,l)}if(a>t)return t+1;i=s,s=o}return s[e.length]}function SS(n,e){if(n===e)return 0;if(e.startsWith(n))return .14+.08*(e.length-n.length)/e.length;if(n.length>=3&&e.includes(n))return .42;if(n.length<4)return 1/0;let t=n.length>=7?2:1,i=X0(n,e,t);return i<=t?.65+i/Math.max(n.length,e.length):e.length>n.length&&(i=X0(n,e.slice(0,n.length),t),i<=t)?.84+i/n.length:1/0}function Y0(n){let e=n.map(i=>{let s=Mo(i.name),r=Mo(i.base),o=Mo(i.latin),a=Mo(i.id),c=s.replace(/\b(lado|esquerdo|direito)\b/g," ").trim().replace(/\s+/g," "),l=new Map,u=(d,f)=>{for(let g of Ef(d))l.set(g,Math.min(f,l.get(g)??1/0))};u(s,0),u(o,.22),u(r,.26),u(a,.34);let h=[];for(let d of MS){if(!d.some(g=>[s,r,o].some(v=>q0(v,g))))continue;let f=d.some(g=>c===g||r===g||o===g);for(let g of d)u(g,f?.1:.32),h.push({text:g,whole:f})}return{part:i,name:s,primary:c,latin:o,base:r,words:[...l],aliases:h}}).sort((i,s)=>i.part.name.localeCompare(s.part.name,"pt-BR")),t=new Map;return function(s,r="all"){let o=Mo(s),a=r+"\0"+o;if(String(s??"").trim()&&!o)return[];if(t.has(a))return t.get(a);let c=[...new Set(Ef(o))];o&&!c.length&&!o.includes(" ")&&c.push(o);let l=new Map,u=[];for(let h of e){if(r!=="all"&&h.part.system!==r)continue;if(!o){u.push({part:h.part,score:0});continue}if(!c.length)continue;let d=0,f=!0;for(let p of c){let m=1/0;for(let[y,M]of h.words){let _=p+"\0"+y;if(l.has(_)||l.set(_,SS(p,y)),m=Math.min(m,l.get(_)+M),m===0)break}if(!Number.isFinite(m)){f=!1;break}d+=m}if(!f)continue;let g=0;o===h.name||o===h.primary?g=35:h.name.startsWith(o)?g=20:q0(h.name,o)?g=12:o===h.latin||o===h.base?g=18:h.aliases.some(p=>p.text===o&&p.whole)&&(g=22);let v=100-45*d/c.length+g-.12*Ef(h.name).length;u.push({part:h.part,score:v})}return o&&u.sort((h,d)=>d.score-h.score||h.part.name.localeCompare(d.part.name,"pt-BR")),t.size>=20&&t.delete(t.keys().next().value),t.set(a,u),u}}var Z0=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function K0({input:n,listbox:e,onQueryChange:t,onSelect:i,categoryText:s}){let r=[],o=-1,a=null,c=!1,l=()=>{e.hidden=!0,n.setAttribute("aria-expanded","false"),n.removeAttribute("aria-activedescendant")},u=()=>{!r.length||!n.value.trim()||c||n.ownerDocument.activeElement!==n||(e.hidden=!1,n.setAttribute("aria-expanded","true"))},h=()=>{a!==null&&(clearTimeout(a),a=null,t())},d=v=>{let p=r[v];p&&(n.value=p.name,c=!0,o=-1,t(),l(),i(p.id))},f=v=>{r=v.slice(0,6).map(p=>p.part),o=-1,n.removeAttribute("aria-activedescendant"),e.innerHTML=r.map((p,m)=>'<button type="button" role="option" aria-selected="false" tabindex="-1" id="search-option-'+m+'" data-suggestion="'+m+'">'+Z0(p.name)+"<small>"+Z0(s(p))+"</small></button>").join(""),l(),u()},g=v=>{v?.isComposing||(c=!1,l(),clearTimeout(a),a=setTimeout(()=>{a=null,t()},90))};return n.addEventListener("input",g),n.addEventListener("compositionend",g),n.addEventListener("focus",()=>{c=!1,u()}),n.addEventListener("blur",l),n.addEventListener("keydown",v=>{if(v.isComposing)return;if(v.key==="Escape"){h(),c=!0,l();return}if(!["ArrowDown","ArrowUp","Enter"].includes(v.key)||(h(),!r.length||!n.value.trim()))return;if(v.key==="Enter"){if(e.hidden)return;v.preventDefault(),d(o<0?0:o);return}v.preventDefault(),c=!1,u(),o=v.key==="ArrowDown"?(o+1)%r.length:o<0?r.length-1:(o-1+r.length)%r.length,[...e.children].forEach((m,y)=>m.setAttribute("aria-selected",String(y===o)));let p=e.children[o];n.setAttribute("aria-activedescendant",p.id),p.scrollIntoView?.({block:"nearest"})}),e.addEventListener("pointerdown",v=>{v.target.closest("[data-suggestion]")&&v.preventDefault()}),e.addEventListener("click",v=>{let p=v.target.closest("[data-suggestion]");p&&d(Number(p.dataset.suggestion))}),{update:f,close:l}}var Ru={version:"4.6.0",coordinateSystem:"world-bounds; +Y superior, +Z anterior, +X anatomical left",scope:"Acidentes e regi\xF5es macrosc\xF3picas identific\xE1veis nas malhas de refer\xEAncia. Posicionamento de estudo; n\xE3o delimita fixa\xE7\xF5es completas.",profiles:{Femur:{mirror:!0,landmarks:[{id:"cabeca-do-femur",name:"Cabe\xE7a do f\xEAmur",u:[.544546,.955714,.991902],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput femoris"},{id:"colo-do-femur",name:"Colo do f\xEAmur",u:[.332953,.901429,.816059],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum femoris"},{id:"trocanter-maior",name:"Troc\xE2nter maior",u:[.104656,.895714,.776128],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Trochanter major"},{id:"trocanter-menor",name:"Troc\xE2nter menor",u:[.438749,.804286,.349598],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Trochanter minor"},{id:"linha-intertrocanterica",name:"Linha intertrocant\xE9rica",u:[.24943,.87,.791913],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Linea intertrochanterica"},{id:"crista-intertrocanterica",name:"Crista intertrocant\xE9rica",u:[.299544,.86,.292817],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Crista intertrochanterica"},{id:"tuberosidade-glutea",name:"Tuberosidade gl\xFAtea",u:[.282839,.741429,.462922],type:"surface",viewHint:"back",confidence:"macroscopic region"},{id:"linha-aspera",name:"Linha \xE1spera",u:[.377499,.535714,.567677],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Linea aspera"},{id:"condilo-lateral-do-femur",name:"C\xF4ndilo lateral do f\xEAmur",u:[.40534,.058571,.804744],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus lateralis"},{id:"condilo-medial-do-femur",name:"C\xF4ndilo medial do f\xEAmur",u:[.817389,.052857,.705582],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus medialis"},{id:"epicondilo-lateral-do-femur",name:"Epic\xF4ndilo lateral do f\xEAmur",u:[.327385,.097143,.495891],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus lateralis"},{id:"epicondilo-medial-do-femur",name:"Epic\xF4ndilo medial do f\xEAmur",u:[.889776,.09,.605413],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus medialis"},{id:"fossa-intercondilar-do-femur",name:"Fossa intercondilar do f\xEAmur",u:[.65591,.065714,.270766],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa intercondylaris"},{id:"face-patelar-do-femur",name:"Face patelar do f\xEAmur",u:[.59466,.058571,.745787],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},Tibia:{mirror:!0,landmarks:[{id:"condilo-lateral-da-tibia",name:"C\xF4ndilo lateral da t\xEDbia",u:[.180554,.962857,.80668],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus lateralis"},{id:"condilo-medial-da-tibia",name:"C\xF4ndilo medial da t\xEDbia",u:[.78033,.96,.775921],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Condylus medialis"},{id:"eminencia-intercondilar",name:"Emin\xEAncia intercondilar",u:[.473923,.988571,.508228],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Eminentia intercondylaris"},{id:"tuberosidade-da-tibia",name:"Tuberosidade da t\xEDbia",u:[.337018,.882857,.964731],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas tibiae"},{id:"margem-anterior-da-tibia",name:"Margem anterior da t\xEDbia",u:[.350056,.54,.807524],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo anterior"},{id:"linha-do-musculo-soleo",name:"Linha do m\xFAsculo s\xF3leo",u:[.467404,.848571,.359911],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Linea musculi solei"},{id:"maleolo-medial",name:"Mal\xE9olo medial",u:[.728175,.028571,.55735],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Malleolus medialis"},{id:"incisura-fibular-da-tibia",name:"Incisura fibular da t\xEDbia",u:[.323979,.061429,.081361],type:"surface",viewHint:"back",confidence:"macroscopic region"},{id:"margem-interossea-da-tibia",name:"Margem inter\xF3ssea da t\xEDbia",u:[.323979,.532857,.489397],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Margo interosseus"}]},Fibula:{mirror:!0,landmarks:[{id:"cabeca-da-fibula",name:"Cabe\xE7a da f\xEDbula",u:[.35701,.957143,.988192],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput fibulae"},{id:"apice-da-cabeca-da-fibula",name:"\xC1pice da cabe\xE7a da f\xEDbula",u:[.471402,.991429,.476056],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Apex capitis fibulae"},{id:"colo-da-fibula",name:"Colo da f\xEDbula",u:[.428505,.888571,.679578],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum fibulae"},{id:"maleolo-lateral",name:"Mal\xE9olo lateral",u:[.714484,.058571,.78474],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Malleolus lateralis"}]},Humerus:{mirror:!0,landmarks:[{id:"cabeca-do-umero",name:"Cabe\xE7a do \xFAmero",u:[.804716,.948571,.914768],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput humeri"},{id:"colo-anatomico-do-umero",name:"Colo anat\xF4mico do \xFAmero",u:[.848247,.898571,.782876],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum anatomicum"},{id:"tuberculo-maior",name:"Tub\xE9rculo maior",u:[.587062,.965714,.782899],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberculum majus"},{id:"tuberculo-menor",name:"Tub\xE9rculo menor",u:[.717655,.924286,.973183],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberculum minus"},{id:"sulco-intertubercular",name:"Sulco intertubercular",u:[.643652,.901429,.791759],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Sulcus intertubercularis"},{id:"colo-cirurgico-do-umero",name:"Colo cir\xFArgico do \xFAmero",u:[.678477,.858571,.779836],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum chirurgicum"},{id:"tuberosidade-deltoidea",name:"Tuberosidade deltoidea",u:[.513059,.665714,.699349],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas deltoidea"},{id:"troclea-do-umero",name:"Tr\xF3clea do \xFAmero",u:[.347642,.041429,.580555],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Trochlea humeri"},{id:"capitulo-do-umero",name:"Cap\xEDtulo do \xFAmero",u:[.103869,.062857,.50816],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Capitulum humeri"},{id:"epicondilo-medial-do-umero",name:"Epic\xF4ndilo medial do \xFAmero",u:[.526119,.061429,.460238],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus medialis"},{id:"epicondilo-lateral-do-umero",name:"Epic\xF4ndilo lateral do \xFAmero",u:[.042925,.095714,.274354],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Epicondylus lateralis"},{id:"fossa-do-olecrano",name:"Fossa do ol\xE9crano",u:[.343289,.082857,.285199],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa olecrani"},{id:"fossa-coronoidea",name:"Fossa coronoidea",u:[.356348,.095714,.420405],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Fossa coronoidea"},{id:"fossa-radial",name:"Fossa radial",u:[.173518,.097143,.324475],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Fossa radialis"}]},Radius:{mirror:!0,landmarks:[{id:"cabeca-do-radio",name:"Cabe\xE7a do r\xE1dio",u:[.812348,.977143,.311953],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput radii"},{id:"colo-do-radio",name:"Colo do r\xE1dio",u:[.773989,.927143,.316674],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Collum radii"},{id:"tuberosidade-do-radio",name:"Tuberosidade do r\xE1dio",u:[.790428,.872857,.420985],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas radii"},{id:"processo-estiloide-do-radio",name:"Processo estiloide do r\xE1dio",u:[.083537,.022857,.914176],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus styloideus radii"},{id:"tuberculo-dorsal-do-radio",name:"Tub\xE9rculo dorsal do r\xE1dio",u:[.138334,.072857,.70168],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Tuberculum dorsale"},{id:"incisura-ulnar-do-radio",name:"Incisura ulnar do r\xE1dio",u:[.467121,.042857,.982743],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura ulnaris"}]},Ulna:{mirror:!0,landmarks:[{id:"olecrano",name:"Ol\xE9crano",u:[.764682,.962857,.030965],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Olecranon"},{id:"processo-coronoide-da-ulna",name:"Processo coronoide da ulna",u:[.771647,.89,.425052],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus coronoideus"},{id:"incisura-troclear",name:"Incisura troclear",u:[.785578,.93,.202881],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura trochlearis"},{id:"incisura-radial-da-ulna",name:"Incisura radial da ulna",u:[.525259,.878571,.302738],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Incisura radialis"},{id:"tuberosidade-da-ulna",name:"Tuberosidade da ulna",u:[.60448,.817143,.366333],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Tuberositas ulnae"},{id:"cabeca-da-ulna",name:"Cabe\xE7a da ulna",u:[.130838,.045714,.995745],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Caput ulnae"},{id:"processo-estiloide-da-ulna",name:"Processo estiloide da ulna",u:[.207457,.011429,.880042],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus styloideus ulnae"}]},Scapula:{mirror:!0,landmarks:[{id:"acromio",name:"Acr\xF4mio",u:[.1,.945584,.69977],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Acromion"},{id:"processo-coracoide",name:"Processo coracoide",u:[.387097,.860923,.975936],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Processus coracoideus"},{id:"cavidade-glenoidal",name:"Cavidade glenoidal",u:[.256224,.767723,.667742],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Cavitas glenoidalis"},{id:"espinha-da-escapula",name:"Espinha da esc\xE1pula",u:[.512903,.785174,.313161],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Spina scapulae"},{id:"fossa-supraespinal",name:"Fossa supraespinal",u:[.76129,.834188,.328833],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa supraspinata"},{id:"fossa-infraespinal",name:"Fossa infraespinal",u:[.693548,.468809,.175779],type:"surface",viewHint:"back",confidence:"macroscopic region",latin:"Fossa infraspinata"},{id:"fossa-subescapular",name:"Fossa subescapular",u:[.709677,.5,.208336],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Fossa subscapularis"},{id:"angulo-inferior-da-escapula",name:"\xC2ngulo inferior da esc\xE1pula",u:[.680645,.047732,.130326],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Angulus inferior"},{id:"margem-medial-da-escapula",name:"Margem medial da esc\xE1pula",u:[.932258,.491088,.110173],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo medialis"},{id:"margem-lateral-da-escapula",name:"Margem lateral da esc\xE1pula",u:[.419355,.473265,.465574],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo lateralis"},{id:"angulo-superior-da-escapula",name:"\xC2ngulo superior da esc\xE1pula",u:[.819355,.914393,.327907],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Angulus superior"},{id:"margem-superior-da-escapula",name:"Margem superior da esc\xE1pula",u:[.667742,.834188,.455552],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Margo superior"}]},Clavicle:{mirror:!0,landmarks:[{id:"extremidade-esternal-da-clavicula",name:"Extremidade esternal da clav\xEDcula",u:[.906452,.410487,.995898],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Extremitas sternalis"},{id:"extremidade-acromial-da-clavicula",name:"Extremidade acromial da clav\xEDcula",u:[.067742,.845266,.267629],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Extremitas acromialis"},{id:"tuberculo-conoide",name:"Tub\xE9rculo conoide",u:[.290323,.639076,.185547],type:"surface",viewHint:"surface",confidence:"regional",latin:"Tuberculum conoideum"},{id:"sulco-do-musculo-subclavio",name:"Sulco do m\xFAsculo subcl\xE1vio",u:[.477419,.579732,.482031],type:"surface",viewHint:"surface",confidence:"regional",latin:"Sulcus musculi subclavii"}]},"Hip bone":{mirror:!0,landmarks:[{id:"crista-iliaca",name:"Crista il\xEDaca",u:[.161997,.968113,.496774],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Crista iliaca"},{id:"espinha-iliaca-anterossuperior",name:"Espinha il\xEDaca anterossuperior",u:[.06557,.736204,.935484],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca anterior superior"},{id:"espinha-iliaca-anteroinferior",name:"Espinha il\xEDaca anteroinferior",u:[.212676,.519326,.774194],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca anterior inferior"},{id:"espinha-iliaca-posterossuperior",name:"Espinha il\xEDaca posterossuperior",u:[.538492,.740498,.090323],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca posterior superior"},{id:"espinha-iliaca-posteroinferior",name:"Espinha il\xEDaca posteroinferior",u:[.579362,.55583,.245161],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina iliaca posterior inferior"},{id:"incisura-isquiatica-maior",name:"Incisura isqui\xE1tica maior",u:[.417212,.454907,.367742],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Incisura ischiadica major"},{id:"espinha-isquiatica",name:"Espinha isqui\xE1tica",u:[.644308,.338952,.270968],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Spina ischiadica"},{id:"tuber-isquiatico",name:"T\xFAber isqui\xE1tico",u:[.50328,.076981,.351613],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"acetabulo",name:"Acet\xE1bulo",u:[.600243,.289564,.509677],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Acetabulum"},{id:"fossa-iliaca",name:"Fossa il\xEDaca",u:[.244942,.693257,.651613],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Fossa iliaca"},{id:"face-auricular-do-ilio",name:"Face auricular do \xEDlio",u:[.684949,.596629,.293548],type:"surface",viewHint:"surface",confidence:"macroscopic region",latin:"Facies auricularis ossis ilium"},{id:"forame-obturador",name:"Forame obturador",u:[.74,.16,.577],type:"opening",viewHint:"surface",confidence:"reviewed"}]},"Body of sternum":{mirror:!1,landmarks:[{id:"articulacao-manubrioesternal",name:"Articula\xE7\xE3o manubrioesternal",u:[.49309,.978571,.359538],type:"surface",viewHint:"front",confidence:"macroscopic region"},{id:"incisura-costal-da-segunda-costela-direita",name:"Incisura costal da segunda costela \u2014 direita",u:[.215115,.912857,.171254],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-terceira-costela-direita",name:"Incisura costal da terceira costela \u2014 direita",u:[.179026,.704286,.381176],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quarta-costela-direita",name:"Incisura costal da quarta costela \u2014 direita",u:[.16236,.477143,.484157],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quinta-costela-direita",name:"Incisura costal da quinta costela \u2014 direita",u:[.017641,.255714,.602981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-sexta-costela-direita",name:"Incisura costal da sexta costela \u2014 direita",u:[.119603,.09,.713883],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-setima-costela-direita",name:"Incisura costal da s\xE9tima costela \u2014 direita",u:[.332969,.02,.804981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-segunda-costela-esquerda",name:"Incisura costal da segunda costela \u2014 esquerda",u:[.784884,.912857,.171254],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-terceira-costela-esquerda",name:"Incisura costal da terceira costela \u2014 esquerda",u:[.820999,.704286,.381176],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quarta-costela-esquerda",name:"Incisura costal da quarta costela \u2014 esquerda",u:[.837598,.477143,.484157],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-quinta-costela-esquerda",name:"Incisura costal da quinta costela \u2014 esquerda",u:[.982221,.255714,.602981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-sexta-costela-esquerda",name:"Incisura costal da sexta costela \u2014 esquerda",u:[.880397,.09,.713883],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-costal-da-setima-costela-esquerda",name:"Incisura costal da s\xE9tima costela \u2014 esquerda",u:[.666989,.02,.804981],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"articulacao-xifoesternal",name:"Articula\xE7\xE3o xifoesternal",u:[.48618,.021429,.951068],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},"Manubrium of sternum":{mirror:!1,landmarks:[{id:"incisura-jugular",name:"Incisura jugular",u:[.493548,.915941,.303057],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura jugularis"},{id:"incisura-clavicular-direita",name:"Incisura clavicular direita",u:[.119355,.782976,.354962],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura clavicularis"},{id:"incisura-clavicular-esquerda",name:"Incisura clavicular esquerda",u:[.874194,.772748,.361316],type:"surface",viewHint:"front",confidence:"macroscopic region",latin:"Incisura clavicularis"},{id:"incisura-da-primeira-costela-direita",name:"Incisura da primeira costela \u2014 direita",u:[.120057,.6342,.141935],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"incisura-da-primeira-costela-esquerda",name:"Incisura da primeira costela \u2014 esquerda",u:[.87949,.6342,.141935],type:"surface",viewHint:"surface",confidence:"macroscopic region"},{id:"margem-da-articulacao-manubrioesternal",name:"Margem da articula\xE7\xE3o manubrioesternal",u:[.493548,.111334,.972513],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},"Xiphoid process":{mirror:!1,landmarks:[{id:"base-do-processo-xifoide",name:"Base do processo xifoide",u:[.493548,.932029,.838444],type:"surface",viewHint:"front",confidence:"macroscopic region"},{id:"apice-do-processo-xifoide",name:"\xC1pice do processo xifoide",u:[.496774,.074143,.588907],type:"surface",viewHint:"front",confidence:"macroscopic region"}]},"Atlas (C1)":{mirror:!1,landmarks:[{id:"arco-anterior",name:"Arco anterior",u:[.50003,.38312,.99989],type:"surface",viewHint:"front",confidence:"high"},{id:"arco-posterior",name:"Arco posterior",u:[.47763,.34649,.02869],type:"surface",viewHint:"back",confidence:"high"},{id:"massa-lateral-direito",name:"Massa lateral direita",u:[.20112,.56786,.66413],type:"surface",viewHint:"front",confidence:"high"},{id:"massa-lateral-esquerdo",name:"Massa lateral esquerda",u:[.79888,.56786,.66413],type:"surface",viewHint:"front",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.24771,.84383,.66845],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.75229,.84383,.66845],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.20949,.05481,.67902],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.79051,.05481,.67902],type:"surface",viewHint:"inferior",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.0202,.36494,.71585],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.9798,.36494,.71585],type:"surface",viewHint:"front",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.15354,.42,.65063],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.84503,.42,.65063],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.45,.50904],type:"opening",viewHint:"superior",confidence:"high"}]},"Axis (C2)":{mirror:!1,landmarks:[{id:"dente-do-axis",name:"Dente do \xE1xis",u:[.49997,.92192,.91396],type:"surface",viewHint:"front",confidence:"high"},{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49997,.3377,1],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49997,.14213,.02078],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02033,.2334,.78319],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97967,.2334,.78319],type:"surface",viewHint:"front",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.09539,.5659,.7733],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.90461,.5659,.7733],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.21396,.23439,.54647],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.78604,.23439,.54647],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49927,.47,.54527],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C3":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.52475,.60194,.99669],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49997,.06188,.00287],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00769,.50693,.77299],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99231,.50693,.77299],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.10556,.9422,.61559],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.89444,.9422,.61559],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.16047,.38175,.51758],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.83953,.38175,.51758],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.65,.57282],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.18835,.59,.77713],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.81022,.59,.77713],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C7":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.54129,.2879,.97242],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.51846,.33457,.02486],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01605,.56598,.74944],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98395,.56598,.74944],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.21565,.88413,.7539],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.78435,.88413,.7539],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.25807,.30174,.51231],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.74193,.30174,.51231],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.4993,.45,.64752],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.2056,.56,.77706],type:"opening",viewHint:"superior",confidence:"medium"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.79297,.56,.77706],type:"opening",viewHint:"superior",confidence:"medium"}]},"Vertebra T1":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.26936,.97622],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.16781,.01498],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00482,.78851,.6214],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99518,.78851,.6214],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.30637,.89865,.67786],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.69363,.89865,.67786],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.28479,.3601,.53437],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.71521,.3601,.53437],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.5,.61492],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T7":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49997,.6346,.97957],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.51877,.06518,.07104],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00892,.67533,.22437],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99108,.67533,.22437],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.32833,.95786,.2991],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.67167,.95786,.2991],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.30339,.3325,.29297],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.69661,.3325,.29297],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.62,.39779],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T11":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49996,.77792,.94946],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49996,.08929,.09772],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.05778,.65677,.25063],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.94213,.65677,.25063],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.34248,.86109,.28102],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.65744,.86109,.28102],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.25081,.24639,.32528],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.74919,.24639,.32528],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49927,.62,.40625],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T12":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49995,.6815,.95849],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52802,.10646,.01154],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02554,.62098,.24953],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97436,.62098,.24953],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.27066,.89888,.28926],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.72934,.89888,.28926],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.29102,.19378,.27632],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.70898,.19378,.27632],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.59,.43507],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L1":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.74207,.95489],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5354,.08718,.055],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02617,.65746,.31728],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97383,.65746,.31728],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.26848,.78664,.24892],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.73152,.78664,.24892],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.36157,.23184,.42904],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.63843,.23184,.42904],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.58,.46135],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L5":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.54611,.32996,.93775],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48599,.52012,.02304],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02472,.64646,.4588],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97528,.64646,.4588],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.24122,.91178,.33757],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.75877,.91178,.33757],type:"surface",viewHint:"back",confidence:"high"},{id:"face-articular-inferior-direito",name:"Face articular inferior direita",u:[.38015,.31586,.48848],type:"surface",viewHint:"inferior",confidence:"high"},{id:"face-articular-inferior-esquerdo",name:"Face articular inferior esquerda",u:[.61985,.31586,.48848],type:"surface",viewHint:"inferior",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.52,.39519],type:"opening",viewHint:"superior",confidence:"high"}]},Sacrum:{mirror:!1,landmarks:[{id:"promontorio-sacral",name:"Promont\xF3rio sacral",u:[.50003,.72505,.96989],type:"surface",viewHint:"front",confidence:"high"},{id:"crista-sacral-mediana",name:"Crista sacral mediana",u:[.50003,.51861,.14521],type:"surface",viewHint:"back",confidence:"high"},{id:"apice-do-sacro",name:"\xC1pice do sacro",u:[.50003,.0045,.21002],type:"surface",viewHint:"inferior",confidence:"high"},{id:"asa-do-sacro-direito",name:"Asa do sacro direito",u:[.06514,.8223,.68431],type:"surface",viewHint:"superior",confidence:"high"},{id:"asa-do-sacro-esquerdo",name:"Asa do sacro esquerdo",u:[.93486,.8223,.68431],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-auricular-direito",name:"Face auricular direito",u:[.08344,.66761,.58708],type:"surface",viewHint:"lateral",confidence:"high"},{id:"face-auricular-esquerdo",name:"Face auricular esquerdo",u:[.91656,.66761,.58708],type:"surface",viewHint:"lateral",confidence:"high"},{id:"face-articular-superior-direito",name:"Face articular superior direita",u:[.33999,.96937,.62591],type:"surface",viewHint:"superior",confidence:"high"},{id:"face-articular-superior-esquerdo",name:"Face articular superior esquerda",u:[.66001,.96937,.62591],type:"surface",viewHint:"superior",confidence:"high"},{id:"1o-forame-sacral-anterior-direito",name:"1\xBA forame sacral anterior direito",u:[.28,.585,.74],type:"opening",viewHint:"front",confidence:"medium"},{id:"1o-forame-sacral-anterior-esquerdo",name:"1\xBA forame sacral anterior esquerdo",u:[.72,.585,.74],type:"opening",viewHint:"front",confidence:"medium"},{id:"2o-forame-sacral-anterior-direito",name:"2\xBA forame sacral anterior direito",u:[.29,.465,.55],type:"opening",viewHint:"front",confidence:"medium"},{id:"2o-forame-sacral-anterior-esquerdo",name:"2\xBA forame sacral anterior esquerdo",u:[.71,.465,.55],type:"opening",viewHint:"front",confidence:"medium"},{id:"3o-forame-sacral-anterior-direito",name:"3\xBA forame sacral anterior direito",u:[.36,.37,.33],type:"opening",viewHint:"front",confidence:"medium"},{id:"3o-forame-sacral-anterior-esquerdo",name:"3\xBA forame sacral anterior esquerdo",u:[.64,.37,.33],type:"opening",viewHint:"front",confidence:"medium"},{id:"4o-forame-sacral-anterior-direito",name:"4\xBA forame sacral anterior direito",u:[.37,.195,.22],type:"opening",viewHint:"front",confidence:"medium"},{id:"4o-forame-sacral-anterior-esquerdo",name:"4\xBA forame sacral anterior esquerdo",u:[.63,.195,.22],type:"opening",viewHint:"front",confidence:"medium"},{id:"1o-forame-sacral-posterior-direito",name:"1\xBA forame sacral posterior direito",u:[.28,.685,.27],type:"opening",viewHint:"back",confidence:"medium"},{id:"1o-forame-sacral-posterior-esquerdo",name:"1\xBA forame sacral posterior esquerdo",u:[.72,.685,.27],type:"opening",viewHint:"back",confidence:"medium"},{id:"2o-forame-sacral-posterior-direito",name:"2\xBA forame sacral posterior direito",u:[.35,.55,.2],type:"opening",viewHint:"back",confidence:"medium"},{id:"2o-forame-sacral-posterior-esquerdo",name:"2\xBA forame sacral posterior esquerdo",u:[.65,.55,.2],type:"opening",viewHint:"back",confidence:"medium"},{id:"3o-forame-sacral-posterior-direito",name:"3\xBA forame sacral posterior direito",u:[.36,.37,.1],type:"opening",viewHint:"back",confidence:"medium"},{id:"3o-forame-sacral-posterior-esquerdo",name:"3\xBA forame sacral posterior esquerdo",u:[.64,.37,.1],type:"opening",viewHint:"back",confidence:"medium"},{id:"4o-forame-sacral-posterior-direito",name:"4\xBA forame sacral posterior direito",u:[.37,.195,.11],type:"opening",viewHint:"back",confidence:"medium"},{id:"4o-forame-sacral-posterior-esquerdo",name:"4\xBA forame sacral posterior esquerdo",u:[.63,.195,.11],type:"opening",viewHint:"back",confidence:"medium"}]},Coccyx:{mirror:!1,landmarks:[{id:"base-do-coccix",name:"Base do c\xF3ccix",u:[.50003,.99914,.58922],type:"surface",viewHint:"superior",confidence:"high"},{id:"apice-do-coccix",name:"\xC1pice do c\xF3ccix",u:[.50003,.03098,.85951],type:"surface",viewHint:"inferior",confidence:"high"}]},"First rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.97156,.84086,.09772],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.87088,.8529,.06387],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.62845,.98886,.03467],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0822,.42522,.45122],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.36493,.07268,.98041],type:"surface",viewHint:"front",confidence:"high"}]},"Second rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99244,.87853,.1001],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.84191,.88441,.04718],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.72215,.96077,.02472],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.50277,.84856,.03632],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0784,.50105,.43905],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.09629,.42581,.43966],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.67737,.0749,.98234],type:"surface",viewHint:"front",confidence:"high"}]},"Third rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99251,.9334,.13093],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.88653,.93725,.07227],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.76917,.97646,.03131],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.45897,.86141,.04065],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0468,.51153,.47867],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.07964,.49659,.41085],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.58337,.08669,.97326],type:"surface",viewHint:"front",confidence:"high"}]},"Eighth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99927,.94378,.20118],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86084,.87215,.10583],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.72637,.84418,.03614],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.48995,.7436,.06855],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.08453,.41854,.39773],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.19699,.55026,.2035],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.14267,.07346,.99402],type:"surface",viewHint:"front",confidence:"high"}]},"Eleventh rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.99152,.9505,.44282],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.26162,.43997,.36023],type:"surface",viewHint:"front",confidence:"high"},{id:"sulco-costal",name:"Sulco costal",u:[.61899,.73143,.08249],type:"surface",viewHint:"medial",confidence:"medium"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.05691,.06336,.9728],type:"surface",viewHint:"front",confidence:"high"}]},"Twelfth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.9211,.94873,.96009],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.39411,.47909,.15856],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.04553,.09034,.67609],type:"surface",viewHint:"front",confidence:"high"}]},"Vertebra C4":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.46256,.99601],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48941,.07502,.00459],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03076,.46991,.76417],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96924,.46991,.76417],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.57,.56775],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.1931,.49,.794],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.80547,.49,.79401],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C5":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.45765,.99894],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.23149,.07913],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01813,.40082,.77722],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98187,.40082,.77722],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.46,.6261],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.19246,.45,.79175],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.80611,.45,.79175],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra C6":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.33955,.98596],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50805,.28194,.02234],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00913,.34445,.78514],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99087,.34445,.78514],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.4993,.48,.65039],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-direito",name:"Forame transvers\xE1rio direito",u:[.15805,.43,.81103],type:"opening",viewHint:"superior",confidence:"high"},{id:"forame-transversario-esquerdo",name:"Forame transvers\xE1rio esquerdo",u:[.84049,.43,.81097],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T2":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.27556,.9679],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.11415,.00873],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.0218,.75991,.55492],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.9782,.75991,.55492],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.51,.58869],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T3":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.4304,.99695],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.51811,.1194,.01386],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01008,.72635,.47662],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98992,.72631,.47659],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49928,.56,.57427],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T4":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.43633,.98682],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.08399,.00714],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.0243,.70021,.44539],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97568,.70021,.44539],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.62,.53684],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T5":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.52144,.97551],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.50003,.09984,0],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.00268,.70646,.29378],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.99732,.70646,.29378],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.61,.47717],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T6":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.61786,.9841],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.53165,.0616,.03506],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03314,.70268,.26475],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96686,.70268,.26475],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.64,.44162],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T8":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.76578,.95624],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52272,.05691,.05219],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02987,.70155,.2477],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97013,.70155,.2477],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.62,.41711],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T9":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.74898,.95269],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.07992,.10242],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[0,.61605,.22249],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[1,.61605,.22249],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.6,.40841],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra T10":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.71288,.96075],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.08107,.08967],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03058,.6366,.2184],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96942,.6366,.2184],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.64,.40757],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L2":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.61698,.96355],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.46585,.08519,.10608],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.03375,.68241,.33904],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.96625,.68241,.33904],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.58,.46391],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L3":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49997,.53224,.98999],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52644,.15878,.01691],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.02616,.72675,.36983],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.97378,.72675,.36983],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49914,.58,.48501],type:"opening",viewHint:"superior",confidence:"high"}]},"Vertebra L4":{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.50003,.33182,.95594],type:"surface",viewHint:"front",confidence:"high"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.52072,.28028,.07097],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.01093,.65884,.41583],type:"surface",viewHint:"back",confidence:"high"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.98907,.65884,.41583],type:"surface",viewHint:"back",confidence:"high"},{id:"forame-vertebral",name:"Forame vertebral",u:[.49929,.6,.44519],type:"opening",viewHint:"superior",confidence:"high"}]},"Seventh rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.96068,.95553,.19539],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86929,.90869,.08619],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.77418,.89671,.06989],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.48096,.75708,.06073],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.0697,.35274,.5007],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.24248,.07953,.98673],type:"surface",viewHint:"front",confidence:"high"}]},"Ninth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.96548,.94757,.34485],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.88182,.90386,.24086],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.76742,.81481,.08718],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.46466,.68052,.01752],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.06912,.32271,.46328],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.05095,.06318,.98133],type:"surface",viewHint:"front",confidence:"high"}]},"Tenth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.95493,.95139,.38307],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86225,.8954,.258],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.78279,.83562,.10714],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.44697,.68739,.03638],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.07413,.35904,.47],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.05189,.05824,.98364],type:"surface",viewHint:"front",confidence:"high"}]},"Fourth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.98156,.93405,.16133],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.86229,.94786,.08045],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.79873,.98061,.03552],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.4851,.89581,.01813],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.05656,.52147,.44412],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.51915,.09365,.99591],type:"surface",viewHint:"front",confidence:"high"}]},"Fifth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.97163,.93817,.19313],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.89719,.93991,.10474],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.80708,.95698,.05542],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.48357,.82891,.06415],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.05828,.39822,.48355],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.41113,.09293,.99042],type:"surface",viewHint:"front",confidence:"high"}]},"Sixth rib":{mirror:!0,landmarks:[{id:"cabeca-da-costela",name:"Cabe\xE7a da costela",u:[.98541,.93675,.1584],type:"surface",viewHint:"back",confidence:"high"},{id:"colo-da-costela",name:"Colo da costela",u:[.87477,.90046,.094],type:"surface",viewHint:"back",confidence:"high"},{id:"tuberculo-da-costela",name:"Tub\xE9rculo da costela",u:[.78311,.92673,.06183],type:"surface",viewHint:"back",confidence:"high"},{id:"angulo-da-costela",name:"\xC2ngulo da costela",u:[.51572,.7718,.05738],type:"surface",viewHint:"back",confidence:"high"},{id:"corpo-da-costela",name:"Corpo da costela",u:[.04982,.37855,.49179],type:"surface",viewHint:"front",confidence:"high"},{id:"extremidade-anterior-da-costela",name:"Extremidade anterior da costela",u:[.35332,.0877,.99524],type:"surface",viewHint:"front",confidence:"high"}]},"Ethmoid bone":{mirror:!1,landmarks:[{id:"crista-galli",name:"Crista galli",u:[.5,.91,.7997],type:"surface",viewHint:"front",confidence:"high"},{id:"perpendicular-plate",name:"L\xE2mina perpendicular",u:[.5324,.25,.45],type:"surface",viewHint:"right",confidence:"high"},{id:"cribriform-plate-r",name:"L\xE2mina crivosa direita",u:[.4,.7661,.65],type:"surface",viewHint:"top",confidence:"high"},{id:"cribriform-plate-l",name:"L\xE2mina crivosa esquerda",u:[.6,.7662,.65],type:"surface",viewHint:"top",confidence:"high"}]},"Frontal bone":{mirror:!1,landmarks:[{id:"squama",name:"Escama frontal",u:[.5,.6,.9019],type:"surface",viewHint:"front",confidence:"high"},{id:"glabella",name:"Glabela",u:[.5,.15,.9586],type:"surface",viewHint:"front",confidence:"high"},{id:"supraorbital-margin-r",name:"Margem supraorbital direita",u:[.25,.2,.8761],type:"surface",viewHint:"front",confidence:"high"},{id:"supraorbital-margin-l",name:"Margem supraorbital esquerda",u:[.75,.2,.8761],type:"surface",viewHint:"front",confidence:"high"},{id:"orbital-part-r",name:"Parte orbital direita",u:[.28,.1922,.53],type:"surface",viewHint:"bottom",confidence:"high"},{id:"orbital-part-l",name:"Parte orbital esquerda",u:[.72,.1922,.53],type:"surface",viewHint:"bottom",confidence:"high"}]},Maxilla:{mirror:!0,landmarks:[{id:"frontal-process",name:"Processo frontal da maxila",u:[.81,.83,.7816],type:"surface",viewHint:"front",confidence:"high"},{id:"zygomatic-process",name:"Processo zigom\xE1tico da maxila",u:[.17,.46,.443],type:"surface",viewHint:"front",confidence:"high"},{id:"alveolar-process",name:"Processo alveolar da maxila",u:[.62,.075,.7108],type:"surface",viewHint:"front",confidence:"high"},{id:"palatine-process",name:"Processo palatino da maxila",u:[.86,.1515,.53],type:"surface",viewHint:"bottom",confidence:"high"},{id:"orbital-surface",name:"Face orbital da maxila",u:[.47,.5351,.47],type:"surface",viewHint:"top",confidence:"high"},{id:"infraorbital-foramen",name:"Forame infraorbital",u:[.409,.418,.59],type:"opening",viewHint:"front",confidence:"high"}]},"Nasal bone":{mirror:!0,landmarks:[{id:"external-face",name:"Face externa do osso nasal",u:[.63,.55,.547],type:"surface",viewHint:"front",confidence:"high"}]},"Occipital bone":{mirror:!1,landmarks:[{id:"squama",name:"Escama occipital",u:[.5,.67,9e-4],type:"surface",viewHint:"back",confidence:"high"},{id:"external-protuberance",name:"Protuber\xE2ncia occipital externa",u:[.5,.36,.0608],type:"surface",viewHint:"back",confidence:"high"},{id:"condyle-r",name:"C\xF4ndilo occipital direito",u:[.34,.0121,.68],type:"surface",viewHint:"bottom",confidence:"high"},{id:"condyle-l",name:"C\xF4ndilo occipital esquerdo",u:[.66,.0121,.68],type:"surface",viewHint:"bottom",confidence:"high"},{id:"foramen-magnum",name:"Forame magno",u:[.5,.12,.67],type:"opening",viewHint:"front",confidence:"high"},{id:"basilar-part",name:"Parte basilar",u:[.5,.1775,.94],type:"surface",viewHint:"bottom",confidence:"high"}]},"Palatine bone":{mirror:!0,landmarks:[{id:"horizontal-plate",name:"L\xE2mina horizontal",u:[.77,.1215,.7],type:"surface",viewHint:"bottom",confidence:"high"},{id:"perpendicular-plate",name:"L\xE2mina perpendicular",u:[.5505,.48,.56],type:"surface",viewHint:"left",confidence:"high"}]},"Sphenoid bone":{mirror:!1,landmarks:[{id:"body",name:"Corpo do esfenoide",u:[.5,.63,.7388],type:"surface",viewHint:"front",confidence:"high"},{id:"greater-wing-r",name:"Asa maior direita",u:[.16,.66,.8877],type:"surface",viewHint:"front",confidence:"high"},{id:"greater-wing-l",name:"Asa maior esquerda",u:[.84,.66,.8877],type:"surface",viewHint:"front",confidence:"high"},{id:"lesser-wing-r",name:"Asa menor direita",u:[.31,.8292,.69],type:"surface",viewHint:"top",confidence:"high"},{id:"lesser-wing-l",name:"Asa menor esquerda",u:[.69,.8292,.69],type:"surface",viewHint:"top",confidence:"high"},{id:"sella-turcica",name:"Sela t\xFArcica",u:[.5,.7548,.43],type:"surface",viewHint:"top",confidence:"high"},{id:"lateral-pterygoid-r",name:"L\xE2mina lateral do processo pterig\xF3ideo direito",u:[.29,.18,.6],type:"surface",viewHint:"front",confidence:"high"},{id:"lateral-pterygoid-l",name:"L\xE2mina lateral do processo pterig\xF3ideo esquerdo",u:[.71,.18,.6],type:"surface",viewHint:"front",confidence:"high"},{id:"medial-pterygoid-r",name:"L\xE2mina medial do processo pterig\xF3ideo direito",u:[.375,.16,.6434],type:"surface",viewHint:"front",confidence:"high"},{id:"medial-pterygoid-l",name:"L\xE2mina medial do processo pterig\xF3ideo esquerdo",u:[.625,.16,.6434],type:"surface",viewHint:"front",confidence:"high"}]},"Temporal bone":{mirror:!0,landmarks:[{id:"squamous-part",name:"Parte escamosa",u:[.1909,.76,.68],type:"surface",viewHint:"right",confidence:"high"},{id:"mastoid-process",name:"Processo mastoide",u:[.339,.22,.24],type:"surface",viewHint:"right",confidence:"high"},{id:"styloid-process",name:"Processo estiloide",u:[.5114,.1,.53],type:"surface",viewHint:"right",confidence:"high"},{id:"zygomatic-process",name:"Processo zigom\xE1tico",u:[.1568,.37,.83],type:"surface",viewHint:"right",confidence:"high"},{id:"petrous-part",name:"Parte petrosa",u:[.6097,.48,.37],type:"surface",viewHint:"left",confidence:"high"},{id:"external-acoustic-meatus",name:"Meato ac\xFAstico externo",u:[.25,.415,.475],type:"opening",viewHint:"front",confidence:"high"}]},"Zygomatic bone":{mirror:!0,landmarks:[{id:"frontal-process",name:"Processo frontal do zigom\xE1tico",u:[.38,.85,.7562],type:"surface",viewHint:"front",confidence:"high"},{id:"temporal-process",name:"Processo temporal do zigom\xE1tico",u:[.0099,.34,.14],type:"surface",viewHint:"right",confidence:"high"},{id:"maxillary-process",name:"Processo maxilar do zigom\xE1tico",u:[.86,.285,.977],type:"surface",viewHint:"front",confidence:"high"},{id:"lateral-face",name:"Face lateral do zigom\xE1tico",u:[.334,.29,.6],type:"surface",viewHint:"right",confidence:"high"}]},"Hyoid bone":{mirror:!1,landmarks:[{id:"body",name:"Corpo do hioide",u:[.5,.24,.9588],type:"surface",viewHint:"front",confidence:"high"},{id:"greater-horn-r",name:"Corno maior direito",u:[.06,.9177,.16],type:"surface",viewHint:"top",confidence:"high"},{id:"greater-horn-l",name:"Corno maior esquerdo",u:[.94,.9177,.16],type:"surface",viewHint:"top",confidence:"high"},{id:"lesser-horn-r",name:"Corno menor direito",u:[.18,.59,.8536],type:"surface",viewHint:"front",confidence:"high"},{id:"lesser-horn-l",name:"Corno menor esquerdo",u:[.82,.59,.8536],type:"surface",viewHint:"front",confidence:"high"}]},Mandible:{mirror:!1,landmarks:[{id:"body",name:"Corpo da mand\xEDbula",u:[.35,.13,.8747],type:"surface",viewHint:"front",confidence:"high"},{id:"mental-protuberance",name:"Protuber\xE2ncia mentual",u:[.5,.06,.9724],type:"surface",viewHint:"front",confidence:"high"},{id:"ramus-r",name:"Ramo direito",u:[.0743,.55,.3],type:"surface",viewHint:"right",confidence:"high"},{id:"angle-r",name:"\xC2ngulo da mand\xEDbula direito",u:[.1323,.35,.14],type:"surface",viewHint:"right",confidence:"high"},{id:"condyle-r",name:"Cabe\xE7a da mand\xEDbula direita",u:[.0184,.94,.07],type:"surface",viewHint:"right",confidence:"high"},{id:"coronoid-r",name:"Processo coronoide direito",u:[.0789,.79,.51],type:"surface",viewHint:"right",confidence:"high"},{id:"alveolar-part",name:"Parte alveolar da mand\xEDbula",u:[.39,.265,.9647],type:"surface",viewHint:"front",confidence:"high"},{id:"ramus-l",name:"Ramo esquerdo",u:[.9257,.55,.3],type:"surface",viewHint:"right",confidence:"high"},{id:"angle-l",name:"\xC2ngulo da mand\xEDbula esquerdo",u:[.8677,.35,.14],type:"surface",viewHint:"right",confidence:"high"},{id:"condyle-l",name:"Cabe\xE7a da mand\xEDbula esquerda",u:[.9816,.94,.07],type:"surface",viewHint:"right",confidence:"high"},{id:"coronoid-l",name:"Processo coronoide esquerdo",u:[.9211,.79,.51],type:"surface",viewHint:"right",confidence:"high"},{id:"mental-foramen-r",name:"Forame mentual direito",u:[.29,.172,.815],type:"opening",viewHint:"front",confidence:"high"},{id:"mental-foramen-l",name:"Forame mentual esquerdo",u:[.71,.172,.815],type:"opening",viewHint:"front",confidence:"high"}]},Incus:{mirror:!0,landmarks:[{id:"body",name:"Corpo da bigorna",u:[.35,.75,.8721],type:"surface",viewHint:"front",confidence:"high"},{id:"short-crus",name:"Ramo curto da bigorna",u:[.2425,.54,.1],type:"surface",viewHint:"right",confidence:"high"},{id:"long-crus",name:"Ramo longo da bigorna",u:[.75,.25,.8424],type:"surface",viewHint:"front",confidence:"high"},{id:"lenticular-process",name:"Processo lenticular da bigorna",u:[.87,.07,.9358],type:"surface",viewHint:"front",confidence:"high"}]},Malleus:{mirror:!0,landmarks:[{id:"head",name:"Cabe\xE7a do martelo",u:[.43,.81,.7834],type:"surface",viewHint:"front",confidence:"high"},{id:"neck",name:"Colo do martelo",u:[.34,.445,.6154],type:"surface",viewHint:"front",confidence:"high"},{id:"manubrium",name:"Man\xFAbrio do martelo",u:[.76,.16,.7613],type:"surface",viewHint:"front",confidence:"high"},{id:"lateral-process",name:"Processo lateral do martelo",u:[.1,.35,.4448],type:"surface",viewHint:"front",confidence:"high"}]},Stapes:{mirror:!0,landmarks:[{id:"head",name:"Cabe\xE7a do estribo",u:[.095,.15,.4059],type:"surface",viewHint:"front",confidence:"high"},{id:"base",name:"Base do estribo",u:[.8942,.68,.5],type:"surface",viewHint:"left",confidence:"high"},{id:"anterior-crus",name:"Ramo anterior do estribo",u:[.49,.4439,.74],type:"surface",viewHint:"top",confidence:"high"},{id:"posterior-crus",name:"Ramo posterior do estribo",u:[.49,.2674,.13],type:"surface",viewHint:"top",confidence:"high"}]},"Inferior nasal concha bone":{mirror:!0,landmarks:[{id:"medial-face",name:"Face medial da concha nasal inferior",u:[.8793,.43,.48],type:"surface",viewHint:"left",confidence:"high"}]},"Lacrimal bone":{mirror:!0,landmarks:[{id:"orbital-face",name:"Face orbital do osso lacrimal",u:[.3477,.59,.31],type:"surface",viewHint:"right",confidence:"high"}]},"Parietal bone":{mirror:!0,landmarks:[{id:"external-face",name:"Face externa do parietal",u:[.0485,.62,.5],type:"surface",viewHint:"right",confidence:"high"},{id:"frontal-angle",name:"\xC2ngulo frontal do parietal",u:[.935,.9108,.892],type:"surface",viewHint:"top",confidence:"high"},{id:"occipital-angle",name:"\xC2ngulo occipital do parietal",u:[.965,.7683,.147],type:"surface",viewHint:"top",confidence:"high"},{id:"sphenoidal-angle",name:"\xC2ngulo esfenoidal do parietal",u:[.1631,.29,.94],type:"surface",viewHint:"right",confidence:"high"}]},Vomer:{mirror:!1,landmarks:[{id:"lamina",name:"L\xE2mina do v\xF4mer",u:[.3464,.36,.45],type:"surface",viewHint:"right",confidence:"high"}]},Patella:{mirror:!0,landmarks:[{id:"base-da-patela",name:"Base da patela",u:[.5,.98,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"apice-da-patela",name:"\xC1pice da patela",u:[.4,.02,.4],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-anterior",name:"Face anterior",u:[.5,.5,.98],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-posterior",name:"Face articular posterior",u:[.5,.55,.02],type:"surface",viewHint:"back",confidence:"regional"}]},Calcaneus:{mirror:!0,landmarks:[{id:"tuberosidade-do-calcaneo",name:"Tuberosidade do calc\xE2neo",u:[.55,.4,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"sustentaculo-do-talus",name:"Sustent\xE1culo do t\xE1lus",u:[.97,.79,.67],type:"surface",viewHint:"medial",confidence:"regional"},{id:"face-articular-posterior-para-o-talus",name:"Face articular posterior para o t\xE1lus",u:[.45,.96,.62],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-articular-para-o-cuboide",name:"Face articular para o cuboide",u:[.5,.64,.97],type:"surface",viewHint:"front",confidence:"regional"}]},Talus:{mirror:!0,landmarks:[{id:"cabeca-do-talus",name:"Cabe\xE7a do t\xE1lus",u:[.45,.45,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"colo-do-talus",name:"Colo do t\xE1lus",u:[.5,.6,.8],type:"surface",viewHint:"superior",confidence:"regional"},{id:"troclea-do-talus",name:"Tr\xF3clea do t\xE1lus",u:[.5,.98,.4],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-maleolar-lateral",name:"Face maleolar lateral",u:[.02,.6,.4],type:"surface",viewHint:"lateral",confidence:"regional"},{id:"face-maleolar-medial",name:"Face maleolar medial",u:[.98,.5,.4],type:"surface",viewHint:"medial",confidence:"regional"}]},"Navicular bone":{mirror:!0,landmarks:[{id:"tuberosidade-do-navicular",name:"Tuberosidade do navicular",u:[.97,.26,.48],type:"surface",viewHint:"medial",confidence:"regional"},{id:"face-articular-para-o-talus",name:"Face articular para o t\xE1lus",u:[.55,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"faces-articulares-distais",name:"Faces articulares distais",u:[.4,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Cuboid bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-calcaneo",name:"Face articular para o calc\xE2neo",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"faces-articulares-para-os-metatarsais",name:"Faces articulares para os metatarsais",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-plantar-do-cuboide",name:"Face plantar do cuboide",u:[.5,.03,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Medial cuneiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-navicular",name:"Face articular para o navicular",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"face-articular-para-o-i-metatarsal",name:"Face articular para o I metatarsal",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Intermediate cuneiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-navicular",name:"Face articular para o navicular",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"face-articular-para-o-ii-metatarsal",name:"Face articular para o II metatarsal",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Lateral cuneiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-navicular",name:"Face articular para o navicular",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"face-articular-para-o-iii-metatarsal",name:"Face articular para o III metatarsal",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Scaphoid bone":{mirror:!0,landmarks:[{id:"tuberculo-do-escafoide",name:"Tub\xE9rculo do escafoide",u:[.28,.14,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-proximal",name:"Face articular proximal",u:[.6,.96,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"faces-articulares-distais",name:"Faces articulares distais",u:[.5,.27,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Lunate bone":{mirror:!0,landmarks:[{id:"face-articular-proximal",name:"Face articular proximal",u:[.5,.97,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-articular-distal",name:"Face articular distal",u:[.5,.05,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Triquetrum bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-pisiforme",name:"Face articular para o pisiforme",u:[.5,.5,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-proximal",name:"Face articular proximal",u:[.5,.97,.5],type:"surface",viewHint:"superior",confidence:"regional"}]},"Pisiform bone":{mirror:!0,landmarks:[{id:"face-articular-para-o-piramidal",name:"Face articular para o piramidal",u:[.5,.5,.03],type:"surface",viewHint:"back",confidence:"regional"}]},"Trapezium bone":{mirror:!0,landmarks:[{id:"tuberculo-do-trapezio",name:"Tub\xE9rculo do trap\xE9zio",u:[.5,.28,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"face-articular-para-o-i-metacarpal",name:"Face articular para o I metacarpal",u:[.5,.04,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Trapezoid bone":{mirror:!0,landmarks:[{id:"face-articular-proximal",name:"Face articular proximal",u:[.5,.97,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"face-articular-para-o-ii-metacarpal",name:"Face articular para o II metacarpal",u:[.5,.03,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]},"Capitate bone":{mirror:!0,landmarks:[{id:"cabeca-do-capitato",name:"Cabe\xE7a do capitato",u:[.5,.94,.5],type:"surface",viewHint:"superior",confidence:"regional"},{id:"colo-do-capitato",name:"Colo do capitato",u:[.5,.66,.97],type:"surface",viewHint:"front",confidence:"regional"},{id:"corpo-do-capitato",name:"Corpo do capitato",u:[.5,.27,.97],type:"surface",viewHint:"front",confidence:"regional"}]},"Hamate bone":{mirror:!0,landmarks:[{id:"hamulo-do-hamato",name:"H\xE2mulo do hamato",u:[.5,.53,.98],type:"surface",viewHint:"front",confidence:"regional"},{id:"corpo-do-hamato",name:"Corpo do hamato",u:[.5,.65,.03],type:"surface",viewHint:"back",confidence:"regional"},{id:"faces-articulares-distais",name:"Faces articulares distais",u:[.5,.03,.5],type:"surface",viewHint:"inferior",confidence:"regional"}]}},overrides:{VH_F_cervical_vertebra_1:{mirror:!1,landmarks:[{id:"arco-anterior-do-atlas",name:"Arco anterior do atlas",u:[.53,.762158,.94],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"arco-posterior-do-atlas",name:"Arco posterior do atlas",u:[.5,.38,.006375],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"massa-lateral-direita-do-atlas",name:"Massa lateral direita do atlas",u:[.25,.682604,.55],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"massa-lateral-esquerda-do-atlas",name:"Massa lateral esquerda do atlas",u:[.8,.711063,.55],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-direito-do-atlas",name:"Processo transverso direito do atlas",u:[.055,.38,.780576],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo-do-atlas",name:"Processo transverso esquerdo do atlas",u:[.95,.37,.689315],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_2:{mirror:!1,landmarks:[{id:"dente-do-axis",name:"Dente do \xE1xis",u:[.52,.82,.880586],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"corpo-do-axis",name:"Corpo do \xE1xis",u:[.53,.25,.992146],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso-do-axis",name:"Processo espinhoso do \xE1xis",u:[.53,.24,.01152],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito-do-axis",name:"Processo transverso direito do \xE1xis",u:[.055,.18,.805814],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo-do-axis",name:"Processo transverso esquerdo do \xE1xis",u:[.945,.19,.744875],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_3:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.52,.35,.971647],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.47,.59,.001842],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.15,.591036,.86],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.84,.739222,.8],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_4:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49,.35,.988294],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.58,312e-6],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.15,.48525,.85],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.85,.573242,.8],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_5:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49,.28,.951126],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49,.66,.044144],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.14,.380758,.87],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.87,.512899,.82],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_6:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.53,.3,.980543],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.66,.088451],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.15,.379958,.85],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.84,.438637,.84],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_cervical_vertebra_7:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.32,.985706],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48,.73,46e-5],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.22,.502389,.84],type:"surface",viewHint:"top",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.83,.5173,.8],type:"surface",viewHint:"top",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_1:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.25,.963117],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.53,.56,.00877],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.07,.72,.730164],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.79,.678309],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_2:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.25,.959966],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.58,.004666],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.78,.59457],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.8,.507786],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_3:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.27,.956122],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.49,.008897],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.7,.447909],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.76,.434161],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_4:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.51,.47,.95276],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.12,.009559],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.79,.440398],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.82,.375308],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_5:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.52,.47,.958974],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.505,.12,.002218],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.74,.371269],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.75,.332555],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_6:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.54,.939056],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49,.12,409e-6],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.72,.345163],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.71,.332278],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_7:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.6,.98335],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.49,.1,.001174],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.7,.35332],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.75,.319103],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_8:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.6,.986564],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.54,.09,.020826],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.71,.357957],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.72,.318611],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_9:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.59,.980788],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.54,.08,.009265],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.68,.3062],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.925,.67,.330781],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_10:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.52,.961542],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.525,.125,274e-6],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.69,.362191],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.7,.367685],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_11:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.49,.982014],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.535,.17,.003523],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.64,.398832],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.64,.380272],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_thoracic_vertebra_12:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.49,.47,.972939],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.515,.25,.001216],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.94,.59,.412751],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_1:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.57,.959032],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.525,.4,.010003],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.53,.478657],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.6,.40807],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_2:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.64,.893263],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.505,.42,.005533],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.64,.393615],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.68,.335805],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_3:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.68,.940483],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.515,.47,.015108],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.7,.402294],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.7,.338708],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_4:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.6,.955329],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.5,.36,.018766],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.625,.455788],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.64,.409041],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_5:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.49,.968392],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.48,.35,.005168],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.61,.475433],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.585,.436856],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_lumbar_vertebra_6:{mirror:!1,landmarks:[{id:"corpo-vertebral",name:"Corpo vertebral",u:[.5,.4,.97261],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-espinhoso",name:"Processo espinhoso",u:[.505,.46,.025427],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"processo-transverso-direito",name:"Processo transverso direito",u:[.065,.59,.569709],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"processo-transverso-esquerdo",name:"Processo transverso esquerdo",u:[.945,.59,.529878],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_sacrum:{mirror:!1,landmarks:[{id:"promontorio-do-sacro",name:"Promont\xF3rio do sacro",u:[.51,.67,.953358],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"crista-sacral-mediana",name:"Crista sacral mediana",u:[.49,.66,.206404],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"apice-do-sacro",name:"\xC1pice do sacro",u:[.49,.035,.127938],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"forame-sacral-anterior-direito-abertura-inferior",name:"Forame sacral anterior direito \u2014 abertura inferior",u:[.335,.23,.174747],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"forame-sacral-anterior-esquerdo-abertura-inferior",name:"Forame sacral anterior esquerdo \u2014 abertura inferior",u:[.65,.23,.190423],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_coccyx:{mirror:!1,landmarks:[{id:"base-do-coccix",name:"Base do c\xF3ccix",u:[.54,.85,.384556],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"apice-do-coccix",name:"\xC1pice do c\xF3ccix",u:[.48,.08,.949446],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_ilium_compact_bone_R:{mirror:!1,landmarks:[{id:"crista-iliaca-direita",name:"Crista il\xEDaca direita",u:[.271287,.98,.5],type:"surface",viewHint:"right",confidence:"reviewed-female"},{id:"espinha-iliaca-anterossuperior-direita",name:"Espinha il\xEDaca anterossuperior direita",u:[.121312,.43,.98],type:"surface",viewHint:"right",confidence:"reviewed-female"},{id:"fossa-iliaca-direita",name:"Fossa il\xEDaca direita",u:[.276936,.65,.69],type:"surface",viewHint:"left",confidence:"reviewed-female"},{id:"face-auricular-do-ilio-direito",name:"Face auricular do \xEDlio direito",u:[.861236,.515,.29],type:"surface",viewHint:"left",confidence:"reviewed-female"}]},VH_F_ilium_compact_bone_L:{mirror:!1,landmarks:[{id:"crista-iliaca-esquerda",name:"Crista il\xEDaca esquerda",u:[.781607,.98,.49],type:"surface",viewHint:"left",confidence:"reviewed-female"},{id:"espinha-iliaca-anterossuperior-esquerda",name:"Espinha il\xEDaca anterossuperior esquerda",u:[.801434,.43,.98],type:"surface",viewHint:"left",confidence:"reviewed-female"},{id:"fossa-iliaca-esquerda",name:"Fossa il\xEDaca esquerda",u:[.722261,.63,.7],type:"surface",viewHint:"right",confidence:"reviewed-female"},{id:"face-auricular-do-ilio-esquerdo",name:"Face auricular do \xEDlio esquerdo",u:[.144741,.505,.29],type:"surface",viewHint:"right",confidence:"reviewed-female"}]},VH_F_ischium_compact_bone_R:{mirror:!1,landmarks:[{id:"tuberosidade-isquiatica-direita",name:"Tuberosidade isqui\xE1tica direita",u:[.615,.17,.172056],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"espinha-isquiatica-direita",name:"Espinha isqui\xE1tica direita",u:[.675,.72,.062075],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"ramo-do-isquio-direito",name:"Ramo do \xEDsquio direito",u:[.85,.155,.823591],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"corpo-do-isquio-direito",name:"Corpo do \xEDsquio direito",u:[.35,.72,.63121],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_ischium_compact_bone_L:{mirror:!1,landmarks:[{id:"tuberosidade-isquiatica-esquerda",name:"Tuberosidade isqui\xE1tica esquerda",u:[.375,.165,.185428],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"espinha-isquiatica-esquerda",name:"Espinha isqui\xE1tica esquerda",u:[.29,.715,.089561],type:"surface",viewHint:"back",confidence:"reviewed-female"},{id:"ramo-do-isquio-esquerdo",name:"Ramo do \xEDsquio esquerdo",u:[.15,.16,.895541],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"corpo-do-isquio-esquerdo",name:"Corpo do \xEDsquio esquerdo",u:[.65,.72,.666508],type:"surface",viewHint:"front",confidence:"reviewed-female"}]},VH_F_pubis_compact_bone_R:{mirror:!1,landmarks:[{id:"corpo-do-pubis-direito",name:"Corpo do p\xFAbis direito",u:[.865,.29,.901489],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-superior-do-pubis-direito",name:"Ramo superior do p\xFAbis direito",u:[.5,.535,.766697],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-inferior-do-pubis-direito",name:"Ramo inferior do p\xFAbis direito",u:[.635,.12,.347075],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"face-sinfisial-do-pubis-direito",name:"Face sinfisial do p\xFAbis direito",u:[.970212,.3,.85],type:"surface",viewHint:"left",confidence:"reviewed-female"}]},VH_F_pubis_compact_bone_L:{mirror:!1,landmarks:[{id:"corpo-do-pubis-esquerdo",name:"Corpo do p\xFAbis esquerdo",u:[.13,.285,.927904],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-superior-do-pubis-esquerdo",name:"Ramo superior do p\xFAbis esquerdo",u:[.5,.54,.794565],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"ramo-inferior-do-pubis-esquerdo",name:"Ramo inferior do p\xFAbis esquerdo",u:[.365,.115,.383165],type:"surface",viewHint:"front",confidence:"reviewed-female"},{id:"face-sinfisial-do-pubis-esquerdo",name:"Face sinfisial do p\xFAbis esquerdo",u:[.036792,.315,.86],type:"surface",viewHint:"right",confidence:"reviewed-female"}]}},families:[{pattern:"^Distal phalanx of .*finger of (hand|foot)$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Tuberosidade da falange distal",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]},{pattern:"^(Proximal|Middle) phalanx of .*finger of (hand|foot)$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Cabe\xE7a",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]},{pattern:"metacarpal bone$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Cabe\xE7a",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]},{pattern:"metatarsal bone$",landmarks:[{id:"base",name:"Base",along:.07,type:"surface",viewHint:"surface",confidence:"region"},{id:"body",name:"Corpo",along:.5,type:"surface",viewHint:"surface",confidence:"region"},{id:"end",name:"Cabe\xE7a",along:.94,type:"surface",viewHint:"surface",confidence:"region"}]}],references:{"openstax-upper":{title:"OpenStax \u2014 ossos do membro superior",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb"},"openstax-lower":{title:"OpenStax \u2014 ossos do membro inferior",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/8-4-bones-of-the-lower-limb"},"vertebral-column":{title:"OpenStax A&P 2e \u2014 The Vertebral Column",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column"},pelvis:{title:"OpenStax A&P 2e \u2014 The Pelvic Girdle and Pelvis",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis"},nomenclature:{title:"FIPAT \u2014 Terminologia Anatomica, Part II, Second Edition",url:"https://cdn.dal.ca/content/dam/dalhousie/pdf/library/FIPAT/TA2/FIPAT-TA2-Part-2.pdf"},"openstax-skull":{title:"OpenStax Anatomy and Physiology 2e, 7.2 The Skull",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull"},"uams-head-neck":{title:"University of Arkansas for Medical Sciences, Department of Neuroscience: Bones and Cartilages of the Head and Neck",url:"https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/bone-tables/bones-and-cartilages-of-the-head-and-neck/"},"openstax-ribs":{title:"OpenStax A&P 2e \u2014 The Thoracic Cage",url:"https://openstax.org/books/anatomy-and-physiology-2e/pages/7-4-the-thoracic-cage"},"uams-thorax":{title:"UAMS \u2014 Bones of the Thorax",url:"https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/bone-tables/bones-of-the-thorax/"}},excluded:[{id:"VH_F_ilium_spongy_bone_L",base:"Ilium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_ilium_spongy_bone_R",base:"Ilium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_ischium_spongy_bone_L",base:"Ischium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_ischium_spongy_bone_R",base:"Ischium, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_pubis_spongy_bone_L",base:"Pubis, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."},{id:"VH_F_pubis_spongy_bone_R",base:"Pubis, spongy bone",reason:"A malha representa tecido esponjoso interno; acidentes externos pertencem \xE0 superf\xEDcie compacta correspondente e n\xE3o devem ser duplicados no interior."}],geometrySources:{skeletal:{path:"dist/models/skeletal.glb",sha256:"c2b70b31ddec4062cbc5ba969fc24ecfed61d00397a0bca795e2701d997200f8"},skeletal_female:{path:"dist/models/skeletal_female.glb",sha256:"be7a2d4866a9fe96a6870ed4e70faafaff963c4c2954891ff73002575c1b9747"}}};function TS(n){let e=n?.base||"";return Ru.overrides?.[n?.id]||Ru.profiles[e]||Ru.families.find(t=>new RegExp(t.pattern).test(e))||null}function J0(n){return/\.l$|_L$/.test(n.id)||/lado esquerdo/i.test(n.name)}function $0(n,e){let t=e.viewHint||e.face||"front",i=J0(n),s={front:[0,0,1],anterior:[0,0,1],back:[0,0,-1],posterior:[0,0,-1],top:[0,1,.01],superior:[0,1,.01],bottom:[0,-1,.01],inferior:[0,-1,.01],left:[1,0,0],right:[-1,0,0],medial:[i?-1:1,0,0],lateral:[i?1:-1,0,0]};return new I(...s[t]||e.normal?.toArray()||s.front).normalize()}var j0=new WeakMap;function Q0(n){n.updateWorldMatrix(!0,!1);let e=n.matrixWorld.elements.join(","),t=j0.get(n);if(t?.signature===e)return t;let i=n.geometry.attributes.position,s=n.geometry.index,r=[],o=new qe,a=new I,c=Array.from({length:i.count},(h,d)=>(a.fromBufferAttribute(i,d).applyMatrix4(n.matrixWorld),o.expandByPoint(a),a.clone())),l=s?s.count:i.count,u=n.matrixWorld.determinant()<0;for(let h=0;h<l;h+=3){let d=s?s.getX(h):h,f=s?s.getX(h+1):h+1,g=s?s.getX(h+2):h+2,v=new ri(c[d],c[f],c[g]),p=v.getNormal(new I);u&&p.negate(),r.push({triangle:v,normal:p})}return t={signature:e,triangles:r,box:o,points:c},j0.set(n,t),t}function ES(n,e){let t=null,i=1/0,s=new I(0,0,1),r=new I;for(let o of n)for(let a of Q0(o).triangles){a.triangle.closestPointToPoint(e,r);let c=r.distanceToSquared(e);c<i&&(i=c,t=r.clone(),s.copy(a.normal))}return t?{point:t,normal:s,distance:Math.sqrt(i)}:null}function AS(n,e,t,i){let s=n.flatMap(f=>f.points),r=e.getCenter(new I),o=Array(9).fill(0),a=new I;for(let f of s){a.copy(f).sub(r);let g=a.toArray();for(let v=0;v<3;v++)for(let p=0;p<3;p++)o[v*3+p]+=g[v]*g[p]}let c=new I(.5,1,.3).normalize();for(let f=0;f<30;f++){let g=c.toArray();c.set(...[0,1,2].map(v=>o[v*3]*g[0]+o[v*3+1]*g[1]+o[v*3+2]*g[2])).normalize()}(/foot|metatarsal/.test(t.base)?c.z<0:c.y>0)&&c.negate();let u=s.map(f=>a.copy(f).sub(r).dot(c)),h=Math.min(...u),d=Math.max(...u);return r.clone().addScaledVector(c,h+(d-h)*i.along)}function CS(n,e,t=TS(n)){if(!t||!e.length)return[];let i=e.map(Q0),s=new qe;if(i.forEach(c=>s.union(c.box)),s.isEmpty())return[];let r=s.getSize(new I),o=Math.max(r.x,r.y,r.z),a=J0(n);return t.landmarks.map((c,l)=>{let u=c.u||[.5,.5,.5],h=a&&t.mirror!==!1?1-u[0]:u[0],d=c.along!==void 0?AS(i,s,n,c):new I(s.min.x+h*r.x,s.min.y+u[1]*r.y,s.min.z+u[2]*r.z),f=c.type==="opening"?{point:d,normal:new I(0,0,1),distance:0}:ES(e,d);return f?{...c,id:c.id||"point-"+l,partId:n.id,boneName:n.name,point:f.point,normal:f.normal,scale:o,seedDistance:f.distance,meshOwner:e}:null}).filter(Boolean)}function RS(n,e,t){let i=[],s=[[0,0],[-25,0],[25,0],[0,-25],[0,25],[-25,-25],[25,-25],[-25,25],[25,25],[-45,0],[45,0],[0,-45],[0,45]];for(let r of n){let o=null,a=-1/0;for(let[c,l]of s){let u=zi.clamp(r.x+c,18,e-18),h=zi.clamp(r.y+l,18,t-18),d=i.length?Math.min(...i.map(f=>Math.hypot(f.x-u,f.y-h))):100;if(d>a&&(a=d,o={...r,x:u,y:h}),d>=28){o={...r,x:u,y:h};break}}i.push(o)}return i}var Pu=class{constructor(e,t){this.viewport=e,this.onSelect=t,this.enabled=!0,this.anchors=[],this.selected=null,this.buttons=new Map,this.ray=new sr,this.ray.firstHitOnly=!0;let i=document.createElement("style");i.textContent=".landmarkLayer{position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden}.landmarkLayer svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.landmarkPin{position:absolute;pointer-events:auto;width:34px;height:34px;border:0!important;border-radius:50%!important;padding:0!important;background:transparent!important;transform:translate(-50%,-50%);display:grid;place-items:center;touch-action:manipulation;cursor:pointer}.landmarkPin::after{content:'';width:13px;height:13px;border:2px solid #f5d65a;border-radius:50%;background:#102126a8;box-shadow:0 0 0 2px #0713178f,0 1px 5px #000}.landmarkPin[aria-pressed=true]::after{border-color:#fff;background:#f5d65a;box-shadow:0 0 0 4px #f5d65a35}.landmarkPin:focus-visible{outline:2px solid #fff!important;outline-offset:-2px}.landmarkLabel{position:absolute;z-index:6;left:50%;top:70px;transform:translateX(-50%);width:min(420px,calc(100% - 28px));padding:12px 42px 12px 16px;background:#122129f2;border:1px solid #a69649;border-radius:9px;pointer-events:auto;box-shadow:0 8px 28px #0005}.landmarkLabel strong{font-size:17px;line-height:1.35;display:block;color:#f2e9c7}.landmarkLabel small{display:block;font-size:11px;color:#bbcbc8;margin-top:4px}.landmarkLabel button{position:absolute;right:9px;top:9px;border:0;background:transparent;font-size:20px;padding:2px 6px;line-height:1;color:#dce7e1}.landmarkSelect{width:100%;font:inherit;max-width:100%;border:1px solid #496a66;background:#14272c;color:#e6efeb;border-radius:7px;padding:9px;margin-top:6px}.landmarkPanel{margin-top:15px;padding:12px;border:1px solid #486259;border-radius:9px;background:#143029}.landmarkPanel label{font-size:12px;color:#d1e4d7}.landmarkPanel p{font-size:11px;color:#b4c8c0;line-height:1.5;margin:8px 0 0}.landmarkPanel button{margin-top:9px}#landmarkToggle[aria-pressed=true]{border-color:#ac974e;color:#f3d46a} @media(max-width:780px){.landmarkPin{width:42px;height:42px}.landmarkLabel strong{font-size:15px}.landmarkLabel{padding:10px 40px 10px 12px}}.landmarkLayer[hidden],.landmarkLayer [hidden]{display:none!important}",document.head.append(i),this.element=document.createElement("div"),this.element.className="landmarkLayer",this.element.setAttribute("aria-label","Pontos dos acidentes anat\xF4micos"),this.lines=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.lines.setAttribute("aria-hidden","true"),this.element.append(this.lines),this.label=document.createElement("div"),this.label.className="landmarkLabel",this.label.hidden=!0,this.label.setAttribute("role","status"),this.label.setAttribute("aria-live","polite"),this.labelTitle=document.createElement("strong"),this.labelBone=document.createElement("small"),this.label.append(this.labelTitle,this.labelBone);let s=document.createElement("button");s.type="button",s.textContent="\xD7",s.setAttribute("aria-label","Fechar nome do acidente anat\xF4mico"),s.onclick=()=>this.select(null),this.label.append(s),this.element.append(this.label),e.append(this.element)}setPart(e,t){this.selected=null,this.label.hidden=!0,this.anchors=e?CS(e,t):[];for(let i of this.buttons.values())i.remove();this.buttons.clear(),this.lines.replaceChildren();for(let i of this.anchors){let s=document.createElement("button");s.type="button",s.className="landmarkPin",s.hidden=!0,s.setAttribute("aria-label",i.name+" \u2014 "+i.boneName),s.setAttribute("aria-pressed","false"),s.title=i.name,s.onclick=()=>this.select(i.id),this.element.append(s),this.buttons.set(i.id,s)}return this.anchors}select(e){this.selected=e;let t=this.anchors.find(i=>i.id===e);this.label.hidden=!t||!this.enabled,t&&(this.labelTitle.textContent=t.name,this.labelBone.textContent=(t.latin?t.latin+" \xB7 ":"")+t.boneName);for(let[i,s]of this.buttons)s.setAttribute("aria-pressed",String(i===e));this.onSelect?.(t||null)}setEnabled(e){this.enabled=e,this.element.hidden=!e,this.label.hidden=!e||!this.selected}update(e){if(!this.enabled||!this.anchors.length)return;let t=this.viewport.getBoundingClientRect(),i=[],s=this.viewport.querySelector(".toolbar");s&&(this.label.style.top=Math.max(14,s.getBoundingClientRect().bottom-t.top+10)+"px");for(let r of this.anchors){let o=this.buttons.get(r.id);if(o.hidden=!0,!r.meshOwner.some(h=>h.visible))continue;let a=r.point.clone();r.type!=="opening"&&a.addScaledVector(r.normal,r.scale*.009);let c=a.clone().project(e);if(c.z<-1||c.z>1||Math.abs(c.x)>1.06||Math.abs(c.y)>1.06)continue;let l=a.clone().sub(e.position),u=l.length();this.ray.set(e.position,l.normalize()),this.ray.near=Math.max(e.near,1e-4),this.ray.far=Math.max(1e-4,u-r.scale*.014),!this.ray.intersectObjects(r.meshOwner.filter(h=>h.visible),!1).length&&i.push({id:r.id,x:(c.x+1)*t.width/2,y:(1-c.y)*t.height/2,anchorX:(c.x+1)*t.width/2,anchorY:(1-c.y)*t.height/2})}i.sort((r,o)=>(o.id===this.selected)-(r.id===this.selected)),this.lines.replaceChildren();for(let r of RS(i,t.width,t.height)){let o=this.buttons.get(r.id);if(o.hidden=!1,o.style.left=r.x+"px",o.style.top=r.y+"px",Math.hypot(r.x-r.anchorX,r.y-r.anchorY)>2){let a=document.createElementNS("http://www.w3.org/2000/svg","line");for(let[c,l]of Object.entries({x1:r.anchorX,y1:r.anchorY,x2:r.x,y2:r.y}))a.setAttribute(c,String(l));a.setAttribute("stroke","#efcf6899"),a.setAttribute("stroke-width","1.1"),this.lines.append(a)}}}};var Iu=class extends Qs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xs;e.deleteAttribute("uv");let t=new ji({side:Jt}),i=new ji,s=new nr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ze(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new er(e,i,6),a=new St;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ze(e,So(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ze(e,So(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ze(e,So(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ze(e,So(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Ze(e,So(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ze(e,So(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function So(n){return new $o({color:0,emissive:16777215,emissiveIntensity:n})}var tg=1549216,Ke=(n,e,t={})=>({color:n,tone:e,roughness:.55,clearcoat:0,clearcoatRoughness:.4,freq:300,fibre:0,mix:.45,bump:.35,rim:.05,opacity:1,...t}),wo={muscle:Ke("#8c2b25","#c2625a",{roughness:.5,clearcoat:.25,freq:520,fibre:1,mix:.7,bump:.8,rim:.09}),tendon:Ke("#d9cdb4","#f4eee0",{roughness:.36,clearcoat:.45,freq:800,fibre:1,mix:.8,bump:.5}),fascia:Ke("#cfc4b6","#f1ebe1",{roughness:.4,clearcoat:.4,freq:300,fibre:1,mix:.7,bump:.3,opacity:.3}),ligament:Ke("#cfc4a6","#efe9d6",{roughness:.4,clearcoat:.35,freq:650,fibre:1,mix:.75,bump:.6}),capsule:Ke("#b7a0a2","#d8cbc4",{roughness:.45,clearcoat:.35,freq:260,bump:.3}),bursa:Ke("#98b8ba","#cfe0dc",{roughness:.2,clearcoat:.8,freq:120,bump:.1,opacity:.72}),cartilage:Ke("#aebdb8","#d5dfd8",{roughness:.3,clearcoat:.6,freq:180,mix:.35,bump:.12}),bone:Ke("#d2bd93","#a98d63",{roughness:.6,clearcoat:.08,freq:420,mix:.5,bump:.22,rim:.03}),suture:Ke("#86745b","#b7a382",{roughness:.7,freq:600}),enamel:Ke("#ece6d3","#d8cdb0",{roughness:.2,clearcoat:.9,clearcoatRoughness:.15,freq:250,mix:.3,bump:.08}),dentin:Ke("#d2b584","#b8975f",{roughness:.48,freq:300,bump:.2}),artery:Ke("#9c1c1a","#c4403a",{roughness:.3,clearcoat:.7,clearcoatRoughness:.22,freq:260,mix:.35,bump:.15,rim:.1}),vein:Ke("#27397f","#45589f",{roughness:.32,clearcoat:.65,clearcoatRoughness:.24,freq:260,mix:.35,bump:.15,rim:.1}),pulmonaryArtery:Ke("#453788","#6355a8",{roughness:.32,clearcoat:.65,freq:260,mix:.35,bump:.15}),pulmonaryVein:Ke("#9a2b36","#bd4b55",{roughness:.32,clearcoat:.65,freq:260,mix:.35,bump:.15}),nerve:Ke("#d5ad58","#f0d794",{roughness:.45,clearcoat:.35,freq:900,fibre:1,mix:.65,bump:.45}),brain:Ke("#bd827b","#94565a",{roughness:.4,clearcoat:.55,freq:190,mix:.45,bump:.4,rim:.08}),whiteMatter:Ke("#ddd0bf","#c3b19c",{roughness:.45,clearcoat:.4,freq:200}),cerebellum:Ke("#9c655c","#754641",{roughness:.45,clearcoat:.45,freq:420,bump:.6}),lung:Ke("#b06a70","#7a4552",{roughness:.52,clearcoat:.3,freq:230,mix:.7,bump:.7,rim:.08}),gland:Ke("#b98a5c","#d9b283",{roughness:.42,clearcoat:.45,freq:200,mix:.65,bump:.8}),mucosa:Ke("#a94a55","#c97178",{roughness:.3,clearcoat:.75,freq:220,bump:.35,rim:.1}),intestine:Ke("#b86b61","#d5968a",{roughness:.34,clearcoat:.65,freq:200,bump:.3,rim:.1}),liver:Ke("#571f17","#7a3424",{roughness:.3,clearcoat:.7,freq:320,mix:.4,bump:.2,rim:.08}),gallbladder:Ke("#39531f","#5c7430",{roughness:.26,clearcoat:.8,freq:200,bump:.15}),peritoneum:Ke("#bd8458","#dcb08a",{roughness:.3,clearcoat:.7,freq:180,bump:.2,opacity:.6}),fat:Ke("#d3ac52","#f0d58c",{roughness:.4,clearcoat:.45,freq:150,mix:.7,bump:1}),ductus:Ke("#cbbdac","#e7dccd",{roughness:.4,clearcoat:.4,freq:300}),bronchus:Ke("#b9a0a4","#dbcac6",{roughness:.4,clearcoat:.45,freq:240,bump:.4}),skin:Ke("#bd8a70","#a56d5a",{roughness:.52,clearcoat:.12,clearcoatRoughness:.55,freq:760,mix:.55,bump:.3,rim:.12}),hair:Ke("#2e211a","#5a4231",{roughness:.62,freq:900,fibre:1,mix:.8,bump:.7}),kidney:Ke("#7e352b","#9d5044",{roughness:.34,clearcoat:.6,freq:340,mix:.45,bump:.25,rim:.08}),spleen:Ke("#62263a","#80394a",{roughness:.34,clearcoat:.6,freq:300,bump:.3,rim:.08}),uterus:Ke("#a9555c","#c47b7c",{roughness:.38,clearcoat:.55,freq:280,bump:.35,rim:.1}),ovary:Ke("#cfaea0","#b0857c",{roughness:.45,clearcoat:.4,freq:260,mix:.6,bump:.8}),areola:Ke("#96594a","#7c463a",{roughness:.55,freq:900,mix:.55,bump:.5}),generic:Ke(null,null,{roughness:.45,clearcoat:.3,freq:240,mix:.3,bump:.2})},PS=[[/^(internal rotator|trapezius|diaphragm)/i,"muscle"],[/^tendon/i,"tendon"],[/^fascia/i,"fascia"],[/^ligament/i,"ligament"],[/^articular capsule/i,"capsule"],[/^bursa/i,"bursa"],[/^cartilage/i,"cartilage"],[/^bone/i,"bone"],[/^suture/i,"suture"],[/^teeth-roots/i,"dentin"],[/^teeth/i,"enamel"],[/^pulmonary artery/i,"pulmonaryArtery"],[/^pulmonary vein/i,"pulmonaryVein"],[/^artery/i,"artery"],[/^vein/i,"vein"],[/^nerve/i,"nerve"],[/^(frontal lobe|brain)/i,"brain"],[/^white matter/i,"whiteMatter"],[/^cerebellum/i,"cerebellum"],[/^lung/i,"lung"],[/^gland\b/i,"gland"],[/^mucosa/i,"mucosa"],[/^intestine/i,"intestine"],[/^organ/i,"liver"],[/^gallbladder/i,"gallbladder"],[/^peritoneum/i,"peritoneum"],[/^fat/i,"fat"],[/^ductus/i,"ductus"],[/^bronch/i,"bronchus"]];function ig(n,e,t=""){let i=n?.name||"";for(let[s,r]of PS)if(s.test(i))return r;if(e==="skeletal")return/tooth|canine|premolar|incisor|molar/i.test(t)?"enamel":"bone";if(e==="muscular")return"muscle";if(e==="nervous")return"nerve";if(e==="cardiovascular")return/vein|venous|vena|sinus|veia/i.test(t)?"vein":"artery";if(e==="integumentary"||e==="regional"){if(/hair|cabelo|pêlo|sobrancelha|cílio/i.test(t))return"hair";let s=n?.color;return i===""&&s&&!eg(s)&&(s.r<.3||s.b>.6)?"generic":/areola|nipple/i.test(t)?"areola":/fat/i.test(t)?"fat":/duct|sinus/i.test(t)?"ductus":/ligament/i.test(t)?"ligament":/lobe|gland/i.test(t)?"gland":"skin"}if(!i&&n?.color&&eg(n.color)){if(/ligament/i.test(t))return"ligament";if(e==="reproductive")return/ovar/i.test(t)?"ovary":"uterus";if(e==="urinary")return/bladder|ureter|urethra/i.test(t)?"mucosa":"kidney";if(e==="lymphatic")return"spleen";if(e==="digestive")return/gall|bile|cystic/i.test(t)?"gallbladder":/pancrea/i.test(t)?"gland":/liver|hepat/i.test(t)?"liver":/intestin|colon|col[io]c|caec|cecum|rect|ile|jejun|duoden|append|anal/i.test(t)?"intestine":"mucosa"}return"generic"}var eg=n=>n.r>.92&&n.g>.92&&n.b>.92,IS=`attribute vec3 aAxis;
varying vec3 vTissuePos;
varying vec3 vTissueAxis;
`,LS=`#include <begin_vertex>
vTissuePos=(modelMatrix*vec4(transformed,1.)).xyz;
vec3 ax=mat3(modelMatrix)*aAxis;
vTissueAxis=dot(ax,ax)>1e-12?normalize(ax):vec3(0.,1.,0.);`,DS=`varying vec3 vTissuePos;
varying vec3 vTissueAxis;
uniform vec3 uTone;
uniform float uFreq,uFibre,uMix,uBump,uRim;
float tHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float tNoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(tHash(i),tHash(i+vec3(1,0,0)),f.x),mix(tHash(i+vec3(0,1,0)),tHash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(tHash(i+vec3(0,0,1)),tHash(i+vec3(1,0,1)),f.x),mix(tHash(i+vec3(0,1,1)),tHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float tissueHeight=0.;
`,NS=`#include <color_fragment>
{
 vec3 p=vTissuePos;
 p-=uFibre*.93*vTissueAxis*dot(p,vTissueAxis);
 vec3 q=p*uFreq;
 float px=length(fwidth(q));
 float near=1.-smoothstep(.5,1.6,px);
 float fine=mix(.5,tNoise(q),near);
 float finer=mix(.5,tNoise(q*2.3+7.1),1.-smoothstep(.25,.8,px));
 float broad=tNoise(vTissuePos*uFreq*.085+3.7);
 float h=fine*.65+finer*.35;
 tissueHeight=h*near;
 diffuseColor.rgb=mix(diffuseColor.rgb,uTone,clamp((h-.45)*2.2+(broad-.5)*1.3,0.,1.)*uMix);
 diffuseColor.rgb*=.9+.2*broad;
}`,FS=`#include <normal_fragment_maps>
{
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
 float fp=max(length(sx),length(sy));
 vec2 dh=vec2(dFdx(tissueHeight),dFdy(tissueHeight))*uBump/uFreq*.9;
 vec3 r1=cross(sy,normal),r2=cross(normal,sx);
 float det=dot(sx,r1)*(gl_FrontFacing?1.:-1.);
 vec3 grad=sign(det)*(dh.x*r1+dh.y*r2);
 if(fp>0.)normal=normalize(abs(det)*normal-grad);
}`,US=`float tFacing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
outgoingLight+=diffuseColor.rgb*uRim*4.*tFacing*tFacing*tFacing;
#include <opaque_fragment>`;function ng(n){let e=wo[n.userData.tissue];if(!e)return n;let t=new be(e.tone||"#ffffff");return e.tone||t.copy(n.color).lerp(new be("#ffffff"),.18),n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uTone:{value:t},uFreq:{value:e.freq},uFibre:{value:e.fibre},uMix:{value:e.mix},uBump:{value:e.bump},uRim:{value:e.rim}}),i.vertexShader=IS+i.vertexShader.replace("#include <begin_vertex>",LS),i.fragmentShader=DS+i.fragmentShader.replace("#include <color_fragment>",NS).replace("#include <normal_fragment_maps>",FS).replace("#include <opaque_fragment>",US)},n.customProgramCacheKey=()=>"atlas-tissue",n}function Af(n){return ng(n.clone())}function sg(n,e){let t=wo[e]||wo.generic,i=new xi({name:n.name,color:t.color?new be(t.color):n.color.clone(),roughness:t.roughness,metalness:0,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,side:n.side,opacity:t.opacity,transparent:t.opacity<1,depthWrite:t.opacity>=1});return i.userData.tissue=e in wo?e:"generic",ng(i)}function rg(n){if(n.attributes.aAxis||!n.attributes.position)return;let e=n.attributes.position,t=e.count,i=Math.max(1,Math.floor(t/600)),s=0,r=0,o=0,a=0;for(let _=0;_<t;_+=i)s+=e.getX(_),r+=e.getY(_),o+=e.getZ(_),a++;s/=a,r/=a,o/=a;let c=0,l=0,u=0,h=0,d=0,f=0;for(let _=0;_<t;_+=i){let b=e.getX(_)-s,w=e.getY(_)-r,E=e.getZ(_)-o;c+=b*b,l+=b*w,u+=b*E,h+=w*w,d+=w*E,f+=E*E}let g=new I(.3,1,.2),v=new Ue().set(c,l,u,l,h,d,u,d,f);for(let _=0;_<14;_++){if(g.applyMatrix3(v),g.lengthSq()===0){g.set(0,1,0);break}g.normalize()}let p=new Int8Array(t*3),m=Math.round(g.x*127),y=Math.round(g.y*127),M=Math.round(g.z*127);for(let _=0;_<t;_++)p[_*3]=m,p[_*3+1]=y,p[_*3+2]=M;n.setAttribute("aAxis",new nt(p,3,!0))}function og(n,e){n.toneMapping=ar,n.toneMappingExposure=1;let t=new io(n),i=new Iu;e.environment=t.fromScene(i,.04).texture,e.environmentIntensity=.42,i.dispose(),t.dispose(),e.add(new ia(14674160,3811874,.45));let s=new jn(16773343,2.5);s.position.set(1.8,3.6,2.6);let r=new jn(12835054,.55);r.position.set(-3,1.4,1.8);let o=new jn(14478591,1.9);return o.position.set(-1.6,2.2,-2.8),e.add(s,r,o),s}function ag(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(0,0,0,.62)"),t.addColorStop(.45,"rgba(0,0,0,.28)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new Ko(n);i.colorSpace=_t;let s=new Ze(new tr(1,.62),new Hi({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));return s.rotation.x=-Math.PI/2,s.name="chao",s}var To={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},OS=new An(-1,1,1,-1,0,1),Cf=class extends Rt{constructor(){super(),this.setAttribute("position",new oi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oi([0,2,0,0,2,0],2))}},BS=new Cf,Ds=class{constructor(e){this._mesh=new Ze(BS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Lu=class extends Gi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qi.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ds(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var za=class extends Gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Du=class extends Gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new fe);this._width=i.width,this._height=i.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lu(To),this.copyPass.material.blending=zt,this.timer=new aa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}za!==void 0&&(o instanceof za?i=!0:o instanceof Du&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fu=class extends Gi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new be}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Va={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ye},cameraProjectionMatrixInverse:{value:new ye},cameraWorldMatrix:{value:new ye},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ga={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Uu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function cg(n=5){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=HS(e),i=t.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=t[o],c=2*Math.PI*a/i,l=new I(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Oi(s,e,e);return r.wrapS=Ii,r.wrapT=Ii,r.needsUpdate=!0,r}function HS(n){let e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=o++;r++,s--}return i}var Wa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Rf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraProjectionMatrixInverse:{value:new ye},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Rf(n,e,t){let i=kS(n,e,t),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function kS(n,e,t){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*e*s/n,o=Math.pow(s/(n-1),t);i.push(new I(Math.cos(r),Math.sin(r),o))}return i}var Ou=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,c=Math.floor(e+a),l=Math.floor(t+a),u=(3-Math.sqrt(3))/6,h=(c+l)*u,d=c-h,f=l-h,g=e-d,v=t-f,p,m;g>v?(p=1,m=0):(p=0,m=1);let y=g-p+u,M=v-m+u,_=g-1+2*u,b=v-1+2*u,w=c&255,E=l&255,x=this.perm[w+this.perm[E]]%12,T=this.perm[w+p+this.perm[E+m]]%12,C=this.perm[w+1+this.perm[E+1]]%12,R=.5-g*g-v*v;R<0?i=0:(R*=R,i=R*R*this._dot(this.grad3[x],g,v));let P=.5-y*y-M*M;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[T],y,M));let D=.5-_*_-b*b;return D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[C],_,b)),70*(i+s+r)}noise3d(e,t,i){let s,r,o,a,l=(e+t+i)*.3333333333333333,u=Math.floor(e+l),h=Math.floor(t+l),d=Math.floor(i+l),f=1/6,g=(u+h+d)*f,v=u-g,p=h-g,m=d-g,y=e-v,M=t-p,_=i-m,b,w,E,x,T,C;y>=M?M>=_?(b=1,w=0,E=0,x=1,T=1,C=0):y>=_?(b=1,w=0,E=0,x=1,T=0,C=1):(b=0,w=0,E=1,x=1,T=0,C=1):M<_?(b=0,w=0,E=1,x=0,T=1,C=1):y<_?(b=0,w=1,E=0,x=0,T=1,C=1):(b=0,w=1,E=0,x=1,T=1,C=0);let R=y-b+f,P=M-w+f,D=_-E+f,O=y-x+2*f,N=M-T+2*f,z=_-C+2*f,q=y-1+3*f,J=M-1+3*f,$=_-1+3*f,ne=u&255,se=h&255,he=d&255,Ge=this.perm[ne+this.perm[se+this.perm[he]]]%12,ut=this.perm[ne+b+this.perm[se+w+this.perm[he+E]]]%12,He=this.perm[ne+x+this.perm[se+T+this.perm[he+C]]]%12,Z=this.perm[ne+1+this.perm[se+1+this.perm[he+1]]]%12,ie=.6-y*y-M*M-_*_;ie<0?s=0:(ie*=ie,s=ie*ie*this._dot3(this.grad3[Ge],y,M,_));let ee=.6-R*R-P*P-D*D;ee<0?r=0:(ee*=ee,r=ee*ee*this._dot3(this.grad3[ut],R,P,D));let Ce=.6-O*O-N*N-z*z;Ce<0?o=0:(Ce*=Ce,o=Ce*Ce*this._dot3(this.grad3[He],O,N,z));let De=.6-q*q-J*J-$*$;return De<0?a=0:(De*=De,a=De*De*this._dot3(this.grad3[Z],q,J,$)),32*(s+r+o+a)}noise4d(e,t,i,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,h,d,f,g,v=(e+t+i+s)*c,p=Math.floor(e+v),m=Math.floor(t+v),y=Math.floor(i+v),M=Math.floor(s+v),_=(p+m+y+M)*l,b=p-_,w=m-_,E=y-_,x=M-_,T=e-b,C=t-w,R=i-E,P=s-x,D=T>C?32:0,O=T>R?16:0,N=C>R?8:0,z=T>P?4:0,q=C>P?2:0,J=R>P?1:0,$=D+O+N+z+q+J,ne=o[$][0]>=3?1:0,se=o[$][1]>=3?1:0,he=o[$][2]>=3?1:0,Ge=o[$][3]>=3?1:0,ut=o[$][0]>=2?1:0,He=o[$][1]>=2?1:0,Z=o[$][2]>=2?1:0,ie=o[$][3]>=2?1:0,ee=o[$][0]>=1?1:0,Ce=o[$][1]>=1?1:0,De=o[$][2]>=1?1:0,Le=o[$][3]>=1?1:0,at=T-ne+l,ze=C-se+l,it=R-he+l,je=P-Ge+l,Ye=T-ut+2*l,wt=C-He+2*l,Ct=R-Z+2*l,Pt=P-ie+2*l,Ot=T-ee+3*l,yt=C-Ce+3*l,Tt=R-De+3*l,U=P-Le+3*l,ni=T-1+4*l,$e=C-1+4*l,L=R-1+4*l,S=P-1+4*l,H=p&255,k=m&255,X=y&255,te=M&255,ce=a[H+a[k+a[X+a[te]]]]%32,Y=a[H+ne+a[k+se+a[X+he+a[te+Ge]]]]%32,K=a[H+ut+a[k+He+a[X+Z+a[te+ie]]]]%32,le=a[H+ee+a[k+Ce+a[X+De+a[te+Le]]]]%32,Ee=a[H+1+a[k+1+a[X+1+a[te+1]]]]%32,ae=.6-T*T-C*C-R*R-P*P;ae<0?u=0:(ae*=ae,u=ae*ae*this._dot4(r[ce],T,C,R,P));let re=.6-at*at-ze*ze-it*it-je*je;re<0?h=0:(re*=re,h=re*re*this._dot4(r[Y],at,ze,it,je));let Se=.6-Ye*Ye-wt*wt-Ct*Ct-Pt*Pt;Se<0?d=0:(Se*=Se,d=Se*Se*this._dot4(r[K],Ye,wt,Ct,Pt));let Pe=.6-Ot*Ot-yt*yt-Tt*Tt-U*U;Pe<0?f=0:(Pe*=Pe,f=Pe*Pe*this._dot4(r[le],Ot,yt,Tt,U));let Fe=.6-ni*ni-$e*$e-L*L-S*S;return Fe<0?g=0:(Fe*=Fe,g=Fe*Fe*this._dot4(r[Ee],ni,$e,L,S)),27*(u+h+d+f+g)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}};var qa=class n extends Gi{constructor(e,t,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=cg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xt(this.width,this.height,{type:li}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Dt({defines:Object.assign({},Va.defines),uniforms:Qi.clone(Va.uniforms),vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader,blending:zt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Jo,this.normalMaterial.blending=zt,this.pdMaterial=new Dt({defines:Object.assign({},Wa.defines),uniforms:Qi.clone(Wa.uniforms),vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Dt({defines:Object.assign({},Ga.defines),uniforms:Qi.clone(Ga.uniforms),vertexShader:Ga.vertexShader,fragmentShader:Ga.fragmentShader,blending:zt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Dt({uniforms:Qi.clone(To.uniforms),vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ua,blendDst:or,blendEquation:Bi,blendSrcAlpha:la,blendDstAlpha:or,blendEquationAlpha:Bi}),this.blendMaterial=new Dt({uniforms:Qi.clone(Uu.uniforms),vertexShader:Uu.vertexShader,fragmentShader:Uu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:nl,blendSrc:ua,blendDst:or,blendEquation:Bi,blendSrcAlpha:la,blendDstAlpha:or,blendEquationAlpha:Bi}),this._fsQuad=new Ds(null),this._originalClearColor=new be,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new hn,this.depthTexture.format=Cn,this.depthTexture.type=ws,this.normalRenderTarget=new Xt(this.width,this.height,{minFilter:Et,magFilter:Et,type:li,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Rf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ou,i=e*e*4,s=new Uint8Array(i);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let c=o,l=a;s[(o*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let r=new Oi(s,e,e,ai,bi);return r.wrapS=Ii,r.wrapT=Ii,r.needsUpdate=!0,r}};qa.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Xa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Bu=class extends Gi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qi.clone(Xa.uniforms),this.material=new Zr({name:Xa.name,uniforms:this.uniforms,vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader}),this._fsQuad=new Ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===da?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Pf(n,e,t){let i=n.getSize(new fe),s=new Xt(Math.max(1,i.x),Math.max(1,i.y),{type:li,samples:4}),r=new Nu(n,s),o=new qa(e,t,i.x,i.y);o.updateGtaoMaterial({radius:.035,thickness:.03,distanceExponent:1.4,scale:1.2,samples:12}),o.updatePdMaterial({radius:6,samples:12}),o.blendIntensity=.95;let a=o.render.bind(o);return o.render=(...c)=>{let l=[];e.traverseVisible(u=>{u.isMesh&&u.material?.transparent&&l.push(u)}),l.forEach(u=>{u.visible=!1}),a(...c),l.forEach(u=>{u.visible=!0})},r.setPixelRatio(n.getPixelRatio()),r.addPass(new Fu(e,t)),r.addPass(o),r.addPass(new Bu),{setSize(c,l){r.setPixelRatio(n.getPixelRatio()),r.setSize(c,l)},render(){r.render()}}}window.__atlasBootStarted=!0;clearTimeout(window.__atlasStartupTimer);var Kt=JSON.parse(document.getElementById("payload").textContent),Ut=Kt.sex==="female",oe=n=>document.getElementById(n),At=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),zS=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Us={skeletal:["Esquel\xE9tico","#e7dec7"],muscular:["Muscular","#ce776b"],joints:["Articular","#82c5c0"],cardiovascular:["Cardiovascular","#d86d73"],lymphatic:["Linf\xE1tico / imune","#98b982"],nervous:["Nervoso","#e2c97f"],sensory:["\xD3rg\xE3os dos sentidos","#96b4de"],digestive:["Digest\xF3rio","#bf9174"],respiratory:["Respirat\xF3rio","#a6b7d0"],urinary:["Urin\xE1rio","#c2999e"],endocrine:["End\xF3crino","#bb97c5"],reproductive:["Reprodutor masculino","#c99cab"],integumentary:["Tegumentar / regi\xF5es","#d5aa89"]},Ln=new Map(Kt.parts.map(n=>[n.id,n]));if(Ut){Us.reproductive[0]="Reprodutor feminino",Us.integumentary[0]="Superf\xEDcie corporal / mamas";for(let n of Object.keys(Us))Kt.counts.systems[n]||delete Us[n];document.querySelector("header p").textContent="Portugu\xEAs \u2022 corpo feminino NIH HRA \u2022 \xF3rg\xE3os e vistas de detalhe",oe("sample").textContent="Explorar o \xFAtero"}var VS=Y0(Kt.parts),sn=new Set(Ut?["integumentary"]:["muscular"]),ii=null,Ci=null,Os=new Set,es=1,gr=!1,_r="body",Vu=1,Co=n=>n.atlasSpace||"body";function Ff(n){_r=n,Ut&&(oe("detailNote").hidden=n==="body",oe("bodyOpacity").disabled=n!=="body")}function Gu(n){Vu=n,Ut&&(oe("bodyOpacity").value=Math.round(n*100),oe("bodyOpacityValue").textContent=Math.round(n*100)+"%")}var Eo=45,vr=0,_n=null,fg=!1,Fs=new Map,If=new Map,Hu=new Map,Uf=[],lg=new WeakMap;function GS(n,e,t){let i=ig(n,e,t),s=lg.get(n);return s||lg.set(n,s=new Map),s.has(i)||s.set(i,sg(n,i)),s.get(i)}var Ns,Ft,ti,Zt,zu=!0,Ya=0,Ao=null,Za=null,ku=0,Nn=new Pu(oe("viewport"),n=>{let e=oe("landmarkChooser");e&&(e.value=n?.id||""),n&&(oe("callout").hidden=!0),Un()}),Nf=new sr;Nf.firstHitOnly=!0;var Ka=new qe(new I(-.48,0,-.18),new I(.48,1.76,.22)),WS={skeletal:"O sistema esquel\xE9tico oferece sustenta\xE7\xE3o, prote\xE7\xE3o e alavancas para o movimento, al\xE9m de armazenar minerais e abrigar medula \xF3ssea.",muscular:"O sistema muscular participa do movimento, da postura e da produ\xE7\xE3o de calor. Este conjunto tamb\xE9m cont\xE9m f\xE1scias, tend\xF5es e bolsas sinoviais.",joints:"O sistema articular conecta componentes do esqueleto. Ligamentos, c\xE1psulas e outras estruturas ajudam a orientar e limitar movimentos.",cardiovascular:"O sistema cardiovascular transporta sangue, gases, nutrientes e produtos do metabolismo entre cora\xE7\xE3o e tecidos.",lymphatic:"O sistema linf\xE1tico drena l\xEDquido intersticial e participa da vigil\xE2ncia e das respostas imunol\xF3gicas.",nervous:"O sistema nervoso recebe, processa e transmite informa\xE7\xF5es; integra percep\xE7\xE3o, movimento e controle das fun\xE7\xF5es corporais.",sensory:"Os \xF3rg\xE3os dos sentidos captam e transformam est\xEDmulos em informa\xE7\xF5es utilizadas pelo sistema nervoso.",digestive:"O sistema digest\xF3rio participa da ingest\xE3o, digest\xE3o, absor\xE7\xE3o de nutrientes e elimina\xE7\xE3o de res\xEDduos.",respiratory:"O sistema respirat\xF3rio conduz o ar e realiza trocas gasosas. A hematose ocorre principalmente nas unidades alveolares, que n\xE3o est\xE3o individualizadas neste modelo.",urinary:"O sistema urin\xE1rio participa da forma\xE7\xE3o, do transporte, do armazenamento e da elimina\xE7\xE3o da urina.",endocrine:"O sistema end\xF3crino produz e libera horm\xF4nios que regulam fun\xE7\xF5es corporais.",reproductive:"O modelo mostra estruturas do sistema reprodutor masculino, relacionadas \xE0 produ\xE7\xE3o, matura\xE7\xE3o e transporte de espermatozoides e \xE0 composi\xE7\xE3o do s\xEAmen.",integumentary:"Esta camada mostra a superf\xEDcie e regi\xF5es externas. A pele contribui para barreira protetora, sensibilidade e termorregula\xE7\xE3o; suas camadas microsc\xF3picas n\xE3o foram individualizadas."};function qS(n){let e=n.factKey&&Kt.facts[n.factKey];if(e)return{...e,specific:!0};let t=n.base;if(n.system==="skeletal"){let i=null;if(/rib$/.test(t)?i="Esta costela integra a caixa tor\xE1cica, ajuda a proteger \xF3rg\xE3os e participa da mec\xE2nica respirat\xF3ria.":/Costal cartilage/.test(t)?i="Esta cartilagem contribui para a conex\xE3o anterior das costelas e para a elasticidade da parede tor\xE1cica.":/phalanx/.test(t)?i="Esta falange oferece sustenta\xE7\xE3o e alavanca para os movimentos do dedo, com participa\xE7\xE3o de tend\xF5es e articula\xE7\xF5es.":/metacarpal/.test(t)?i="Este metacarpal forma parte da palma da m\xE3o e participa da sustenta\xE7\xE3o e dos movimentos do dedo correspondente.":/metatarsal/.test(t)?i="Este metatarsal participa dos arcos, da distribui\xE7\xE3o de carga e da propuls\xE3o do p\xE9.":/vertebra/.test(t)?i="Esta v\xE9rtebra participa da sustenta\xE7\xE3o da coluna, da prote\xE7\xE3o do conte\xFAdo do canal vertebral e dos movimentos entre segmentos.":/cuneiform/.test(t)?i="Este cuneiforme participa dos arcos e da transmiss\xE3o de carga na parte anterior do tarso.":/tooth|canine|premolar|incisor/.test(t)&&(i="Este dente participa do corte ou da tritura\xE7\xE3o do alimento, conforme seu formato e posi\xE7\xE3o."),i)return{function:i,specific:!1,status:"Explica\xE7\xE3o da fam\xEDlia anat\xF4mica; sem ficha individual completa"}}return/bursa/i.test(t)?{function:"Bolsas sinoviais reduzem atrito entre tecidos em regi\xF5es de deslizamento. A rela\xE7\xE3o exata desta bolsa com estruturas vizinhas n\xE3o foi detalhada nesta ficha.",specific:!1,status:"Contexto geral: bolsa sinovial"}:/fascia/i.test(t)?{function:"F\xE1scias s\xE3o l\xE2minas de tecido conjuntivo que envolvem, conectam ou separam estruturas; podem transmitir for\xE7as. N\xE3o h\xE1 descri\xE7\xE3o individual completa desta f\xE1scia.",specific:!1,status:"Contexto geral: f\xE1scia"}:/ligament/i.test(t)?{function:"Ligamentos s\xE3o faixas de tecido conjuntivo que conectam e sustentam estruturas. As fixa\xE7\xF5es e a fun\xE7\xE3o espec\xEDfica desta pe\xE7a n\xE3o foram cadastradas.",specific:!1,status:"Contexto geral: ligamento"}:/tendon|aponeurosis/i.test(t)?{function:"Tend\xF5es e aponeuroses transmitem for\xE7a muscular \xE0s estruturas de fixa\xE7\xE3o. As fixa\xE7\xF5es particulares desta pe\xE7a n\xE3o foram detalhadas.",specific:!1,status:"Contexto geral: tend\xE3o ou aponeurose"}:/artery|arteries/i.test(t)?{function:"Art\xE9rias conduzem sangue para fora do cora\xE7\xE3o, em dire\xE7\xE3o a seus territ\xF3rios. O territ\xF3rio e as rela\xE7\xF5es deste vaso n\xE3o foram individualizados nesta ficha.",specific:!1,status:"Contexto geral: art\xE9ria"}:/vein|veins/i.test(t)?{function:"Veias conduzem o sangue de volta ao cora\xE7\xE3o. As tribut\xE1rias e o territ\xF3rio espec\xEDfico desta veia n\xE3o foram individualizados nesta ficha.",specific:!1,status:"Contexto geral: veia"}:/nerve/i.test(t)?{function:"Nervos conduzem sinais entre estruturas do sistema nervoso e seus territ\xF3rios. A composi\xE7\xE3o sensitiva, motora ou auton\xF4mica e o territ\xF3rio espec\xEDfico desta pe\xE7a ainda n\xE3o foram detalhados.",specific:!1,status:"Contexto geral: nervo; ficha territorial indispon\xEDvel"}:/node|nodes/i.test(t)&&n.system==="lymphatic"?{function:"Linfonodos filtram linfa e participam de respostas imunol\xF3gicas. O territ\xF3rio de drenagem deste grupo n\xE3o foi cadastrado.",specific:!1,status:"Contexto geral: linfonodo"}:/lobe of .*lung/.test(t)?{function:"Este lobo cont\xE9m vias e unidades respirat\xF3rias que participam da ventila\xE7\xE3o e das trocas gasosas.",specific:!1,status:"Explica\xE7\xE3o por fam\xEDlia: lobo pulmonar"}:/bronchus/i.test(t)?{function:"Este br\xF4nquio conduz ar para uma regi\xE3o pulmonar. A geometria exibe sua posi\xE7\xE3o; uma ficha segmentar completa ainda n\xE3o est\xE1 dispon\xEDvel.",specific:!1,status:"Explica\xE7\xE3o por fam\xEDlia: br\xF4nquio"}:{function:Ut&&n.system==="reproductive"?"Esta base cont\xE9m estruturas do sistema reprodutor feminino.":WS[n.system],specific:!1,status:"Contexto geral do sistema; ficha individual indispon\xEDvel"}}function is(n,e=!1){oe("status").textContent=n,oe("status").hidden=!n,oe("status").classList.toggle("error",e)}function Un(n=2){zu=!0,Ya=Math.max(Ya,n)}var Of=new su;Of.setWorkerLimit(2);Of.setDecoderPath(new URL("draco/",document.baseURI).href);var pg=new tu;pg.setDRACOLoader(Of);Rt.prototype.computeBoundsTree=W0;Ze.prototype.raycast=G0;var XS=()=>new Promise(n=>setTimeout(n,0));async function Wu(n){if(If.has(n))return If.get(n);if(Hu.has(n))return Hu.get(n);let e=(async()=>{is("Carregando anatomia: "+(n==="regional"?"superf\xEDcie corporal":Us[n]?.[0]||"\xF3rg\xE3os internos")+"\u2026");let t,i;try{i=await Promise.race([pg.loadAsync(new URL("models/"+n+".glb",document.baseURI).href),new Promise((a,c)=>{t=setTimeout(()=>c(new Error("O carregamento do modelo 3D excedeu o tempo limite. Verifique a conex\xE3o e recarregue a p\xE1gina.")),45e3)})])}finally{clearTimeout(t)}let s=i.scene;s.updateMatrixWorld(!0);let r=[];s.traverse(a=>{let c=a.userData.za_name||a.userData.name||a.name;Ln.has(c)&&(a.userData.partId=c,r.push(a))});for(let a of r){let c=a.parent,l=null;for(;c;){if(c.userData.partId){l=c.userData.partId;break}c=c.parent}Fs.set(a.userData.partId,{node:a,parentId:l,children:[],meshes:[]})}for(let a of r){let c=Fs.get(a.userData.partId);c.parentId&&Fs.has(c.parentId)&&Fs.get(c.parentId).children.push(a.userData.partId)}for(let a of r)s.attach(a);let o=[];s.traverse(a=>{if(!a.isMesh)return;let c=a;for(;c&&!c.userData.partId;)c=c.parent;let l=c?.userData.partId;if(!l)return;a.userData.owner=l,n==="regional"&&(a.material=new ji({color:12950909,roughness:.7,side:yi}));let{system:u,base:h}=Ln.get(l),d=f=>GS(f,u,l+" "+h);a.material=Array.isArray(a.material)?a.material.map(d):d(a.material),(Array.isArray(a.material)?a.material:[a.material]).some(f=>wo[f.userData.tissue]?.fibre)&&rg(a.geometry),a.userData.originalMaterial=a.material,a.frustumCulled=!0,a.castShadow=!0,a.receiveShadow=!0,Fs.get(l).meshes.push(a),o.push(a),Uf.push(a)});for(let a=0;a<o.length;a++){let c=o[a];c.geometry&&!c.geometry.boundsTree&&c.geometry.computeBoundsTree({maxLeafSize:12}),a%40===0&&await XS()}return Ns.add(s),If.set(n,s),s.updateMatrixWorld(!0),Wi(),Un(),is(""),s})().catch(t=>{throw console.error(t),is(t.message||"N\xE3o foi poss\xEDvel carregar este modelo 3D. Verifique a conex\xE3o e tente novamente.",!0),t}).finally(()=>Hu.delete(n));return Hu.set(n,e),e}function Dn(n){let e=new Set;function t(i){e.has(i)||(e.add(i),Fs.get(i)?.children.forEach(t))}return t(n),e}function YS(){return ii?Dn(ii):new Set}function Wi(){let n=YS();for(let e of Uf){let t=e.userData.owner,i=Ln.get(t),s=Ci?Ci.has(t):sn.has(i.system);s=s&&!Os.has(t),s=s&&Co(i)===_r,e.visible=s;let r=n.has(t),o=r?es:gr&&ii&&!Ci?.12:1;Ut&&i.id==="VH_F_skin"&&(o*=Vu);let a=r||o<1;if(e.castShadow=o>.5,a){if(!e.userData.modified){let c=e.userData.originalMaterial;e.material=Array.isArray(c)?c.map(Af):Af(c),e.userData.modified=!0}(Array.isArray(e.material)?e.material:[e.material]).forEach((c,l)=>{let u=Array.isArray(e.userData.originalMaterial)?e.userData.originalMaterial[l]:e.userData.originalMaterial;if(c.opacity=o*(r?1:u.opacity??1),c.transparent=c.opacity<1,c.depthWrite=c.opacity>.8,c.isMeshPhysicalMaterial){let h=!r&&o<1;c.clearcoat=h?0:u.clearcoat,c.specularIntensity=h?.1:1}r&&c.emissive?(c.emissive.setHex(tg),c.emissiveIntensity=.42):c.emissive&&(c.emissive.copy(u.emissive),c.emissiveIntensity=u.emissiveIntensity??1),c.needsUpdate=!0})}else{if(e.userData.modified){let c=e.material;(Array.isArray(c)?c:[c]).forEach(l=>l.dispose()),e.userData.modified=!1}e.material=e.userData.originalMaterial}}!ii&&Nn.anchors.length&&Nn.setPart(null,[]),Un()}function Fn(n){let e=new qe;for(let t of n)for(let i of Fs.get(t)?.meshes||[])i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),e.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld));return e}function ts(n,e=null,t=!0){if(n.isEmpty())return;let i=n.getCenter(new I),s=n.getSize(new I),r=e?e.clone():Ft.position.clone().sub(Zt.target).normalize();r.length()<.1&&r.set(0,0,1),r.normalize();let o=Nn.anchors.length?.0035:.035,a=Math.max(s.x/Math.max(Ft.aspect,.2),s.y,s.z,o),c=a/(2*Math.tan(zi.degToRad(Ft.fov/2)))*1.35+s.z*.3,l=i.clone().addScaledVector(r,c);Ft.near=Math.max(5e-5,Math.min(.01,c/100)),Zt.minDistance=Nn.anchors.length?Math.min(.015,Math.max(.0015,a*.03)):.015,Ft.updateProjectionMatrix(),t&&!matchMedia("(prefers-reduced-motion: reduce)").matches?_n={start:performance.now(),from:Ft.position.clone(),to:l,targetFrom:Zt.target.clone(),targetTo:i}:(Ft.position.copy(l),Zt.target.copy(i),Zt.update(),_n=null),Un(35)}function qu(n=new I(0,0,1)){let e=_r==="body"?Ka:Fn(new Set(Kt.parts.filter(t=>Co(t)===_r).map(t=>t.id)));ts(e,n),oe("orient").textContent=_r==="body"?"VISTA DO CORPO":"VISTA DE DETALHE"}function Bf(n){return Us[n.system][0]}function mg(){for(let n of document.querySelectorAll("[data-system]"))n.checked=sn.has(n.dataset.system)}async function Hf(n,{context:e=!1,focusSystems:t=null,hideSupport:i=!1}={}){if(Ff("body"),Gu(e?.12:1),sn=new Set(n.filter(o=>Us[o])),Ut&&e&&sn.add("integumentary"),Ci=null,Os.clear(),i)for(let o of Kt.parts)Kt.facts[o.factKey]?.kind==="ligament"&&o.system==="reproductive"&&Os.add(o.id);gr=!1,ii=null,es=1;let s=++vr;mg(),oe("callout").hidden=!0,Wi(),Xu();let r=[...new Set(Kt.parts.filter(o=>Co(o)==="body"&&sn.has(o.system)).map(o=>o.sourceSystem))];for(let o of r)if(await Wu(o),s!==vr)return;t?(ts(Fn(new Set(Kt.parts.filter(o=>Co(o)==="body"&&t.includes(o.system)&&!Os.has(o.id)).map(o=>o.id))),new I(0,0,1)),oe("orient").textContent="VISTA DO SISTEMA"):qu(),ns()}function Xu(){oe("inspector").innerHTML='<div class="eyebrow">Ficha anat\xF4mica</div><h2 style="margin-top:12px">Toque em uma estrutura</h2><p class="infoempty">A parte selecionada ser\xE1 destacada e aproximada. Voc\xEA tamb\xE9m pode selecionar pelo \xEDndice.</p><div class="note">Use o bot\xE3o \u201CS\xF3\u201D ao lado de um sistema para examinar apenas essa camada.</div><button class="primary" id="sample">'+(Ut?"Explorar o \xFAtero":"Explorar um f\xEAmur")+"</button>",oe("sample").onclick=()=>Bs(Ut?"VH_F_body_of_uterus":"Femur.l")}function Lf(n,e){return'<div class="field"><h3>'+n+"</h3><p>"+At(e)+"</p></div>"}function ug(n,e){return e.kind==="organ"?"organ":e.kind==="muscle"||n.system==="muscular"&&!/bursa|fascia|tendon|tendinous|retinacul|ligament|aponeurosis|tarsus|septum|tract|Linea|sheath|arch|Trochlea/i.test(n.base)?"muscle":e.kind==="nerve"||/nerve/i.test(n.base)?"nerve":e.kind==="artery"||/artery|arteries|aorta|arterial/i.test(n.base)?"artery":e.kind==="vein"||/vein|venous|sinus/i.test(n.base)&&n.system==="cardiovascular"?"vein":e.kind==="bone"||n.system==="skeletal"&&!/cartilage|cells|sinus|tooth|canine|premolar|incisor/i.test(n.base)?"bone":e.kind==="ligament"||e.kind==="fibrocartilage"||/ligament|tendon|aponeurosis|membrane|capsul|meniscus|labrum/i.test(n.base)?"connection":n.system==="lymphatic"&&/node|nodes/i.test(n.base)?"node":e.kind==="organ"?"organ":n.system==="integumentary"?"region":"organ"}function dg(n){return{muscle:[["origin","Origem muscular"],["insertion","Inser\xE7\xE3o muscular"],["innervation","Inerva\xE7\xE3o"]],bone:[["location","Localiza\xE7\xE3o"],["landmarks","Acidentes anat\xF4micos"],["articulations","Articula\xE7\xF5es"],["attachments","Fixa\xE7\xF5es musculares e ligamentares"]],nerve:[["neuralOrigin","Origem neural / ra\xEDzes"],["course","Trajeto"],["territory","Territ\xF3rio de inerva\xE7\xE3o"]],artery:[["vesselOrigin","Origem vascular"],["course","Trajeto"],["territory","Territ\xF3rio irrigado"]],vein:[["territory","Territ\xF3rio drenado"],["course","Trajeto"],["drainage","Destino da drenagem"]],connection:[["attachments","Pontos de fixa\xE7\xE3o / rela\xE7\xF5es"],["location","Localiza\xE7\xE3o"],["components","Partes e composi\xE7\xE3o"]],node:[["location","Localiza\xE7\xE3o"],["territory","Territ\xF3rio de drenagem"],["drainage","Via de sa\xEDda da linfa"]],region:[["location","Localiza\xE7\xE3o"],["relations","Limites e rela\xE7\xF5es"]],organ:[["location","Localiza\xE7\xE3o"],["components","Partes e composi\xE7\xE3o"],["relations","Rela\xE7\xF5es anat\xF4micas"]]}[n]}function ZS(n){return{muscle:"Origem e inser\xE7\xE3o descrevem as fixa\xE7\xF5es musculares. Em m\xFAsculos com v\xE1rios fasc\xEDculos, as fixa\xE7\xF5es podem variar entre eles.",bone:"O osso n\xE3o tem origem e inser\xE7\xE3o musculares pr\xF3prias: recebe fixa\xE7\xF5es de m\xFAsculos e ligamentos.",nerve:"Origem neural, trajeto e territ\xF3rio descrevem o nervo. O campo \u201Cinser\xE7\xE3o muscular\u201D n\xE3o se aplica.",artery:"A origem \xE9 vascular. O territ\xF3rio irrigado substitui uma suposta \u201Cinser\xE7\xE3o muscular\u201D.",vein:"As tribut\xE1rias convergem para uma via de drenagem; origem e inser\xE7\xE3o musculares n\xE3o se aplicam.",connection:"Para ligamentos, tend\xF5es e c\xE1psulas, s\xE3o descritas fixa\xE7\xF5es ou rela\xE7\xF5es. N\xE3o s\xE3o todos m\xFAsculos.",node:"Linfonodos recebem e drenam linfa; n\xE3o possuem origem e inser\xE7\xE3o musculares.",region:"Regi\xE3o de superf\xEDcie do corpo; n\xE3o \xE9 um m\xFAsculo e n\xE3o possui origem e inser\xE7\xE3o musculares.",organ:"\xD3rg\xE3os s\xE3o descritos por localiza\xE7\xE3o, componentes, rela\xE7\xF5es e fun\xE7\xE3o. Origem embrion\xE1ria \xE9 outro conceito."}[n]}function KS(n,e){if(!e.origin&&!e.insertion)return[];let t=zS((e.origin||"")+" "+(e.insertion||"")),i={Femur:"femur",Tibia:"tibia",Fibula:"fibula",Humerus:"umero",Radius:"radio",Ulna:"ulna",Scapula:"escapula",Clavicle:"clavicula",Patella:"patela",Sacrum:"sacro",Coccyx:"coccix",Mandible:"mandibula",Maxilla:"maxila",Calcaneus:"calcaneo","Hyoid bone":"hioide","Temporal bone":"temporal","Occipital bone":"occipital"},s=n.id.endsWith(".l")?".l":n.id.endsWith(".r")?".r":"",r=[];for(let[o,a]of Object.entries(i))if(new RegExp("(?:^|[^a-z])"+a+"(?:$|[^a-z])").test(t)){let c=Kt.parts.find(l=>l.base===o&&l.id.endsWith(s))||Kt.parts.find(l=>l.base===o);c&&r.push(c)}return r}function jS(n){let e=qS(n),t=Fs.get(n.id),i=t?.children||[],s=Nn.setPart(n,t?.meshes||[]),r='<div class="eyebrow">'+At(Bf(n))+'</div><h2 class="partTitle">'+At(n.name)+'</h2><p class="latin"><strong>Nome cient\xEDfico (latim):</strong> '+At(n.latin||"n\xE3o informado")+'</p><div class="actions"><button class="primary" id="isolate">Isolar</button><button id="focus">Aproximar</button><button id="hidePart">Ocultar</button><button id="hear">Ouvir explica\xE7\xE3o</button></div><label class="opacitylabel" for="opacity"><span>Opacidade da sele\xE7\xE3o</span><span id="opacityValue">'+Math.round(es*100)+'%</span></label><input id="opacity" type="range" min="8" max="100" value="'+Math.round(es*100)+'"><label class="contextcheck"><input id="ghost" type="checkbox" '+(gr?"checked":"")+'> Tornar as outras pe\xE7as transparentes</label><div class="note '+(e.specific?"":"warning")+'">'+At(e.status)+"</div>";r+=Lf(e.specific?"Fun\xE7\xE3o / a\xE7\xE3o":"Contexto geral do sistema",e.function),s.length&&(r+='<section class="landmarkPanel"><label for="landmarkChooser">'+s.length+' acidentes anat\xF4micos com pontos 3D</label><select id="landmarkChooser" class="landmarkSelect"><option value="">Toque em um ponto ou escolha aqui</option>'+s.map(l=>'<option value="'+At(l.id)+'">'+At(l.name)+"</option>").join("")+'</select><button id="showLandmarks" class="primary">Ver os pontos no osso isolado</button><p>Os marcadores acompanham o osso ao girar e aproximar. Os pontos da face oposta aparecem ao virar o modelo.</p></section>');let o=ug(n,e),a=dg(o);r+='<div class="note">'+At(ZS(o))+"</div>";for(let[l,u]of a)r+=Lf(u,e[l]||"Ainda n\xE3o cadastrado nesta ficha.");e.attachmentScope&&(r+=Lf("Abrang\xEAncia das fixa\xE7\xF5es",e.attachmentScope));let c=KS(n,e);c.length&&(r+='<h3>Ossos mencionados nas fixa\xE7\xF5es</h3><div class="related">'+c.map(l=>'<button data-rel="'+At(l.id)+'">'+At(l.name)+"</button>").join("")+'</div><p class="footerNote">Estes bot\xF5es aproximam o osso inteiro. Os pontos exatos de fixa\xE7\xE3o n\xE3o est\xE3o marcados na malha.</p>'),e.references?.length&&(r+='<h3>Refer\xEAncias para consulta</h3><div class="detailsSource">'+e.references.map(l=>'<a href="'+At(l.url)+'" target="_blank" rel="noopener">'+At(l.title)+" \u2197</a>").join("<br>")+'</div><p class="footerNote">Links para aprofundamento; a presen\xE7a da refer\xEAncia n\xE3o representa revis\xE3o profissional de cada frase.</p>'),t?.parentId&&Ln.has(t.parentId)&&(r+='<h3>Estrutura relacionada na base</h3><button class="result" data-rel="'+At(t.parentId)+'">'+At(Ln.get(t.parentId).name)+"</button>"),i.length&&(r+="<h3>Partes relacionadas ("+i.length+')</h3><div class="related">'+i.slice(0,30).map(l=>'<button data-rel="'+At(l)+'">'+At(Ln.get(l)?.name||"Estrutura")+"</button>").join("")+"</div>"),n.reference&&(r+='<div class="detailsSource"><a href="'+At(n.reference)+'" target="_blank" rel="noopener">Refer\xEAncia associada ao nome na base original \u2197</a><br>A ficha acima \xE9 um resumo desta adapta\xE7\xE3o.</div>'),e.relatedIds?.length&&(r+='<h3>Estruturas para comparar</h3><div class="related">'+e.relatedIds.filter(l=>Ln.has(l)).map(l=>'<button data-rel="'+At(l)+'">'+At(Ln.get(l).name)+"</button>").join("")+"</div>"),n.viewNote&&(r+='<div class="note">'+At(n.viewNote)+"</div>"),r+='<div class="footerNote">'+At(n.geometryCredit||(Ut?"Geometria: NIH Human Reference Atlas / Visible Human Female, CC BY 4.0.":"Nome: Z-Anatomy, tradu\xE7\xE3o em portugu\xEAs. Geometria: Z-Anatomy / BodyParts3D e fontes creditadas."))+" "+(s.length?"Marcadores indicam regi\xF5es dos acidentes reconhec\xEDveis na malha de refer\xEAncia; n\xE3o delimitam toda a \xE1rea de fixa\xE7\xE3o muscular.":"As fixa\xE7\xF5es s\xE3o descritas em texto; esta estrutura n\xE3o possui pontos anat\xF4micos cadastrados.")+"</div>",oe("inspector").innerHTML=r,oe("isolate").onclick=()=>{Ci=Dn(ii),Wi(),ts(Fn(Ci))},oe("focus").onclick=()=>ts(Fn(Dn(ii))),oe("showLandmarks")&&(oe("showLandmarks").onclick=()=>{Ci=Dn(ii),es=1,Nn.setEnabled(!0),oe("landmarkToggle").setAttribute("aria-pressed","true"),Wi(),ts(Fn(Ci))}),oe("landmarkChooser")&&(oe("landmarkChooser").onchange=l=>{let u=s.find(h=>h.id===l.target.value);Nn.setEnabled(!0),oe("landmarkToggle").setAttribute("aria-pressed","true"),Nn.select(u?.id||null),u&&(Ci=Dn(ii),es=1,Wi(),ts(Fn(Ci),$0(n,u)))}),oe("hidePart").onclick=()=>{Dn(ii).forEach(l=>Os.add(l)),ii=null,Ci=null,gr=!1,oe("callout").hidden=!0,Wi(),Xu()},oe("opacity").oninput=l=>{es=Number(l.target.value)/100,oe("opacityValue").textContent=l.target.value+"%",Wi()},oe("ghost").onchange=l=>{gr=l.target.checked,Wi()},oe("hear").onclick=()=>{if(!("speechSynthesis"in window)){is("Este navegador n\xE3o oferece leitura em voz alta.",!0);return}speechSynthesis.cancel();let l=n.name+". "+e.function+". "+dg(ug(n,e)).filter(([d])=>e[d]).map(([d,f])=>f+": "+e[d]).join(". "),u=new SpeechSynthesisUtterance(l);u.lang="pt-BR",u.rate=.94;let h=speechSynthesis.getVoices().find(d=>/^pt[-_]BR/i.test(d.lang))||speechSynthesis.getVoices().find(d=>/^pt/i.test(d.lang));h&&(u.voice=h),speechSynthesis.speak(u)},document.querySelectorAll("[data-rel]").forEach(l=>l.onclick=()=>Bs(l.dataset.rel))}async function Bs(n){let e=Ln.get(n);if(!e||!fg)return;let t=++vr;try{await Wu(e.sourceSystem)}catch{return}t===vr&&(Ff(Co(e)),Ut&&_r==="body"&&e.system!=="integumentary"&&Gu(.12),ii=n,Ci=null,es=1,sn.add(e.system),Os.delete(n),Dn(n).forEach(i=>Os.delete(i)),mg(),Wi(),jS(e),ts(Fn(Dn(n)),new I(0,0,1)),ns(),oe("callout").textContent=e.name,oe("callout").hidden=!1)}var hg=K0({input:oe("search"),listbox:oe("searchSuggestions"),onQueryChange:()=>{Eo=45,ns()},onSelect:Bs,categoryText:Bf});function ns(){let n=oe("search").value.trim(),e=VS(n,oe("filter").value),t=e.map(i=>i.part);oe("resultCount").textContent=t.length.toLocaleString("pt-BR")+" resultados"+(n?" por proximidade":"")+" \u2022 exibindo "+Math.min(Eo,t.length),oe("results").innerHTML=t.slice(0,Eo).map(i=>'<button class="result '+(i.id===ii?"selected":"")+'" data-id="'+At(i.id)+'">'+At(i.name)+"<small>"+At(Bf(i))+"</small></button>").join("")||'<p class="small">Nenhuma estrutura encontrada. Tente um nome mais curto ou escolha outro sistema.</p>',document.querySelectorAll("[data-id]").forEach(i=>i.onclick=()=>{hg.close(),Bs(i.dataset.id)}),oe("more").hidden=Eo>=t.length,hg.update(e)}for(let[n,[e,t]]of Object.entries(Us))oe("systems").insertAdjacentHTML("beforeend",'<div class="systemrow"><label><input type="checkbox" data-system="'+n+'" '+(sn.has(n)?"checked":"")+'><span class="dot" style="background:'+t+'"></span><span>'+e+' <span class="count">'+Kt.counts.systems[n]+'</span></span></label><button class="only" data-only="'+n+'" aria-label="Mostrar somente '+e+'">S\xF3</button></div>'),oe("filter").insertAdjacentHTML("beforeend",'<option value="'+n+'">'+e+"</option>");oe("systems").querySelectorAll("[data-system]").forEach(n=>n.onchange=async()=>{Ff("body");let e=n.dataset.system;if(Ci=null,ii=null,gr=!1,oe("callout").hidden=!0,Xu(),n.checked){sn.add(e),Ut&&e!=="integumentary"&&Gu(.12);for(let t of new Set(Kt.parts.filter(i=>Co(i)==="body"&&i.system===e).map(i=>i.sourceSystem)))try{await Wu(t)}catch{sn.delete(e),n.checked=!1}}else sn.delete(e);Wi(),qu(),ns()});oe("systems").querySelectorAll("[data-only]").forEach(n=>n.onclick=()=>Hf([n.dataset.only]).catch(()=>{}));oe("filter").onchange=()=>{Eo=45,ns()};oe("more").onclick=()=>{Eo+=60,ns()};document.querySelectorAll("[data-preset]").forEach(n=>n.onclick=()=>{let e=n.dataset.preset;if(e==="vulva"||e==="clitoris"){Bs(e==="vulva"?"EDU_F_vulva":"EDU_F_clitoris");return}let t={bones:["skeletal"],muscles:["muscular"],organs:["digestive","respiratory","urinary","endocrine","reproductive"],skin:["integumentary"],reproductive:["reproductive"]},i=e==="reproductive"?{context:Ut,focusSystems:["reproductive"],hideSupport:Ut}:e==="organs"&&Ut?{context:!0,focusSystems:t.organs}:{};Hf(t[e],i).catch(()=>{})});Ut&&(oe("bodyOpacity").oninput=n=>{Gu(Number(n.target.value)/100),Wi()});oe("aboutBtn").onclick=()=>oe("about").showModal();oe("closeAbout").onclick=()=>oe("about").close();oe("about").onclick=n=>{n.target===oe("about")&&oe("about").close()};oe("coverageText").textContent=Kt.counts.parts.toLocaleString("pt-BR")+" estruturas selecion\xE1veis em "+Object.keys(Kt.counts.systems).length+" sistemas e grupos. "+Kt.counts.withProfiles+" estruturas est\xE3o vinculadas a resumos individuais ou regionais; isso n\xE3o significa ficha completa. "+Kt.counts.expandedProfiles+" t\xEAm fichas ampliadas. "+Kt.counts.missingProfiles+" ainda possuem somente contexto geral. Os campos pendentes aparecem como n\xE3o cadastrados.";oe("credits").textContent=Kt.credits;oe("sample").onclick=()=>Bs(Ut?"VH_F_body_of_uterus":"Femur.l");oe("full").onclick=()=>qu();oe("restore").onclick=()=>{if(Ut){Hf(["integumentary"]).catch(()=>{});return}Ci=null,Os.clear(),ii=null,gr=!1,es=1,vr++,oe("callout").hidden=!0,Wi(),Xu(),qu(),ns()};oe("landmarkToggle").onclick=()=>{let n=oe("landmarkToggle").getAttribute("aria-pressed")!=="true";Nn.setEnabled(n),oe("landmarkToggle").setAttribute("aria-pressed",String(n)),Un()};oe("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await oe("viewport").requestFullscreen()}catch{is("Tela cheia n\xE3o dispon\xEDvel neste navegador. Use a rota\xE7\xE3o horizontal do aparelho.",!0)}};document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>{let e={front:new I(0,0,1),back:new I(0,0,-1),left:new I(1,0,0),right:new I(-1,0,0)};ts(ii?Fn(Dn(ii)):Ka,e[n.dataset.view]),oe("orient").textContent={front:"VISTA ANTERIOR",back:"VISTA POSTERIOR",left:"LADO ESQUERDO DO CORPO",right:"LADO DIREITO DO CORPO"}[n.dataset.view]});function Df(){if(!ti)return;let n=oe("viewport").getBoundingClientRect();Ft.aspect=n.width/n.height,Ft.updateProjectionMatrix(),ti.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),ti.setSize(n.width,n.height,!1),Ao?.setSize(n.width,n.height),Un()}function gg(n){if(requestAnimationFrame(gg),!!ti){if(_n){let e=Math.min(1,(n-_n.start)/350),t=e*e*(3-2*e);Ft.position.lerpVectors(_n.from,_n.to,t),Zt.target.lerpVectors(_n.targetFrom,_n.targetTo,t),zu=!0,e===1&&(_n=null)}Zt.update()&&Un(3),zu||Ya>0?(Za.position.y=Ka.min.y+.001,Za.visible=_r==="body"&&!Ci&&Ft.position.y>Za.position.y&&(Ut?sn.has("integumentary")&&Vu>=.95:["muscular","skeletal","integumentary"].some(e=>sn.has(e))),ti.render(Ns,Ft),zu=!1,Ya=Math.max(0,Ya-1),JS(),Nn.update(Ft),ku=n+180):ku&&n>ku&&(ku=0,Ao&&ti.shadowMap.enabled&&Ao.render())}}function JS(){if(!ii||oe("callout").hidden)return;let n=Fn(Dn(ii));if(n.isEmpty())return;let e=n.getCenter(new I).project(Ft),t=oe("viewport").getBoundingClientRect();oe("callout").style.left=zi.clamp((e.x+1)*t.width/2,110,t.width-110)+"px",oe("callout").style.top=zi.clamp((1-e.y)*t.height/2-22,90,t.height-55)+"px",oe("callout").style.visibility=Math.abs(e.x)>1.3||Math.abs(e.y)>1.3||e.z>1?"hidden":"visible"}async function $S(){try{ti=new Kl({canvas:oe("canvas"),antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{is("",!0);let a=document.createElement("div");a.className="screenError",a.textContent="N\xE3o foi poss\xEDvel criar o contexto WebGL necess\xE1rio para o 3D. Ative a acelera\xE7\xE3o gr\xE1fica nas configura\xE7\xF5es do navegador e reinicie-o.",oe("viewport").append(a);return}Ns=new Qs,Ft=new Wt(40,1,.001,50),Ft.position.set(0,.9,3),Zt=new eu(Ft,oe("canvas")),Zt.enableDamping=!0,Zt.dampingFactor=.09,Zt.minDistance=.015,Zt.maxDistance=12,Zt.touches={ONE:fn.ROTATE,TWO:fn.DOLLY_PAN},Zt.target.set(0,.88,0),ti.outputColorSpace=_t,ti.shadowMap.enabled=!matchMedia("(pointer: coarse)").matches,ti.shadowMap.type=rr;let n=og(ti,Ns);n.target.position.set(0,.9,0),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.left=-1,n.shadow.camera.right=1,n.shadow.camera.top=1.9,n.shadow.camera.bottom=-1,n.shadow.camera.near=.1,n.shadow.camera.far=10,n.shadow.bias=-2e-4,n.shadow.normalBias=.002,Ns.add(n.target),Za=ag(),Ns.add(Za),ti.shadowMap.enabled&&(Ao=Pf(ti,Ns,Ft));let e=document.createElement("button");e.id="quality",e.textContent=ti.shadowMap.enabled?"Sombras: ligadas":"Sombras: desligadas",e.onclick=()=>{ti.shadowMap.enabled=!ti.shadowMap.enabled,ti.shadowMap.enabled&&!Ao&&(Ao=Pf(ti,Ns,Ft)),e.textContent=ti.shadowMap.enabled?"Sombras: ligadas":"Sombras: desligadas",Un()},document.querySelector(".headerRight").append(e),Zt.addEventListener("change",()=>Un(5)),Zt.addEventListener("start",()=>{_n=null}),new ResizeObserver(Df).observe(oe("viewport")),window.addEventListener("resize",Df),Df(),requestAnimationFrame(gg);let t=null,i=new Set,s=!1;oe("canvas").addEventListener("pointerdown",o=>{i.add(o.pointerId),i.size>1&&(s=!0),t={x:o.clientX,y:o.clientY,t:performance.now(),id:o.pointerId}}),oe("canvas").addEventListener("pointerup",o=>{let a=t;t=null;let c=s;if(i.delete(o.pointerId),i.size||(s=!1),c||!a||a.id!==o.pointerId||Math.hypot(o.clientX-a.x,o.clientY-a.y)>7||performance.now()-a.t>700||o.button>0)return;let l=oe("canvas").getBoundingClientRect();Nf.setFromCamera(new fe((o.clientX-l.left)/l.width*2-1,-(o.clientY-l.top)/l.height*2+1),Ft);let u=Nf.intersectObjects(Uf.filter(h=>h.visible&&(!Ut||h.userData.owner!=="VH_F_skin"||Vu>=.95)),!1)[0];u&&Bs(u.object.userData.owner)}),oe("canvas").addEventListener("pointercancel",o=>{t=null,i.delete(o.pointerId),i.size||(s=!1)}),oe("canvas").addEventListener("keydown",o=>{let a=Ft.position.clone().sub(Zt.target),c=new bs().setFromVector3(a);if(o.key==="ArrowLeft")c.theta+=.12;else if(o.key==="ArrowRight")c.theta-=.12;else if(o.key==="ArrowUp")c.phi-=.12;else if(o.key==="ArrowDown")c.phi+=.12;else if(o.key==="+"||o.key==="=")c.radius*=.88;else if(o.key==="-")c.radius*=1.14;else return;o.preventDefault(),_n=null,c.makeSafe(),c.radius=zi.clamp(c.radius,Zt.minDistance,12),Ft.position.copy(Zt.target).add(new I().setFromSpherical(c)),Zt.update(),Un()}),oe("canvas").addEventListener("webglcontextlost",o=>{o.preventDefault(),is("O navegador interrompeu a renderiza\xE7\xE3o. Reabra o arquivo e ative menos sistemas ao mesmo tempo.",!0)});let r=vr;if(fg=!0,ns(),await Wu(Ut?"surface_female":"muscular"),Ut&&(Ka=Fn(new Set(["VH_F_skin"])),Wi()),r===vr){ts(Ka,new I(0,0,1),!1),is("");let o=new URLSearchParams(location.search).get("part");o&&Ln.has(o)&&await Bs(o)}}ns();$S().catch(n=>{console.error(n),is(n.message||"N\xE3o foi poss\xEDvel iniciar o atlas. Recarregue a p\xE1gina e informe a mensagem de erro se persistir.",!0)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
