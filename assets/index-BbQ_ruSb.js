(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ao="187",yh=0,sl=1,Eh=2,vr=1,bh=2,Cs=3,Bi=0,un=1,ln=2,Ui=0,Is=1,rl=2,al=3,Aa=4,wh=5,as=100,Th=101,Ah=102,Rh=103,Ch=104,Ph=200,Lh=201,Dh=202,Ih=203,_c=204,vc=205,Uh=206,Nh=207,Fh=208,Oh=209,Bh=210,zh=211,kh=212,Hh=213,Gh=214,Ra=0,Ca=1,Pa=2,Ns=3,La=4,Da=5,Ia=6,Ua=7,xc=0,Vh=1,Wh=2,ei=0,Mc=1,Sc=2,yc=3,Ec=4,bc=5,wc=6,Tc=7,Ac=300,ds=301,Fs=302,Xr=303,qr=304,Na=1e3,jn=1001,Fa=1002,Kt=1003,Xh=1004,Ys=1005,zt=1006,Yr=1007,Ln=1008,bn=1009,Rc=1010,Cc=1011,Os=1012,Ro=1013,Nn=1014,Vn=1015,qn=1016,Co=1017,Po=1018,ps=1020,Pc=35902,Lc=35899,Dc=1021,Ic=1022,Wn=1023,Mi=1026,vi=1027,Lo=1028,Do=1029,ni=1030,Io=1031,Uo=1033,xr=33776,Mr=33777,Sr=33778,yr=33779,Oa=35840,Ba=35841,za=35842,ka=35843,Ha=36196,Ga=37492,Va=37496,Wa=37488,Xa=37489,Tr=37490,qa=37491,Ya=37808,Ka=37809,Za=37810,$a=37811,Ja=37812,Qa=37813,ja=37814,eo=37815,to=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,fo=36284,Ar=36285,uo=36286,qh=3200,ol=0,Yh=1,gi="",yn="srgb",Rr="srgb-linear",Cr="linear",pt="srgb",Kr=7680,Kh=519,Zh=512,$h=513,Jh=514,Uc=515,Qh=516,jh=517,Nc=518,Fc=519,ef=35044,ll="300 es",Dn=2e3,Pr=2001;function tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){const i=Bs("canvas");return i.style.display="block",i}const cl={};function hl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Oc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Oc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Er(...i){const e=i.join(" ");e in cl||(cl[e]=!0,He(...i))}function sf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const rf={[Ra]:Ra,[Pa]:Ia,[La]:La,[Ns]:Da,[Ca]:Ca,[Ia]:Pa,[Ua]:Ua,[Da]:Ns};class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zr=Math.PI/180,po=180/Math.PI;function ks(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function af(i,e){return(i%e+e)%e}function $r(i,e,t){return(1-t)*i+t*e}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function No(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(i,e){if(e.constructor===Float32Array)return i;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cf(i,e){if(e.constructor===Float32Array)return i;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}class je{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],_=r[a+2],v=r[a+3];if(u!==v||l!==h||c!==d||f!==_){let p=l*h+c*d+f*_+u*v;p<0&&(h=-h,d=-d,_=-_,v=-v,p=-p);let m=1-o;if(p<.9995){const S=Math.acos(p),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,l=l*m+h*o,c=c*m+d*o,f=f*m+_*o,u=u*m+v*o}else{l=l*m+h*o,c=c*m+d*o,f=f*m+_*o,u=u*m+v*o;const S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+f*u+l*d-c*h,e[t+1]=l*_+f*h+c*u-o*d,e[t+2]=c*_+f*d+o*h-l*u,e[t+3]=f*_-o*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*_,this._y=c*d*u-h*f*_,this._z=c*f*_+h*d*u,this._w=c*f*u-h*d*_;break;case"YXZ":this._x=h*f*u+c*d*_,this._y=c*d*u-h*f*_,this._z=c*f*_-h*d*u,this._w=c*f*u+h*d*_;break;case"ZXY":this._x=h*f*u-c*d*_,this._y=c*d*u+h*f*_,this._z=c*f*_+h*d*u,this._w=c*f*u-h*d*_;break;case"ZYX":this._x=h*f*u-c*d*_,this._y=c*d*u+h*f*_,this._z=c*f*_-h*d*u,this._w=c*f*u+h*d*_;break;case"YZX":this._x=h*f*u+c*d*_,this._y=c*d*u+h*f*_,this._z=c*f*_-h*d*u,this._w=c*f*u-h*d*_;break;case"XZY":this._x=h*f*u-c*d*_,this._y=c*d*u-h*f*_,this._z=c*f*_+h*d*u,this._w=c*f*u+h*d*_;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new H,fl=new vs;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],_=n[8],v=s[0],p=s[3],m=s[6],S=s[1],T=s[4],E=s[7],A=s[2],w=s[5],g=s[8];return r[0]=a*v+o*S+l*A,r[3]=a*p+o*T+l*w,r[6]=a*m+o*E+l*g,r[1]=c*v+f*S+u*A,r[4]=c*p+f*T+u*w,r[7]=c*m+f*E+u*g,r[2]=h*v+d*S+_*A,r[5]=h*p+d*T+_*w,r[8]=h*m+d*E+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,_=t*u+n*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=u*v,e[1]=(s*c-f*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(f*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qr.makeScale(e,t)),this}rotate(e){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qr.makeRotation(-e)),this}translate(e,t){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qr=new We,ul=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hf(){const i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}const rt=hf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class ff{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=Bs("canvas")),Wi.width=e.width,Wi.height=e.height;const s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uf=0;class Fo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jr(s[a].image)):r.push(jr(s[a]))}else r=jr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let df=0;const ea=new H;class Zt extends Gi{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=jn,s=jn,r=zt,a=Ln,o=Wn,l=bn,c=Zt.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ks(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Ac;Zt.DEFAULT_ANISOTROPY=1;class Bt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],_=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,E=(d+1)/2,A=(m+1)/2,w=(f+h)/4,g=(u+v)/4,y=(_+p)/4;return T>E&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=g/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(u-v)/S,this.z=(h-f)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pf extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends pf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bc extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mf extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class St{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,f,u,h,d,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,f,u,h,d,_,v,p)}set(e,t,n,s,r,a,o,l,c,f,u,h,d,_,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=_,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=a*f,d=a*u,_=o*f,v=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+_*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*f,d=l*u,_=c*f,v=c*u;t[0]=h+v*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-_,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*f,d=l*u,_=c*f,v=c*u;t[0]=h-v*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*f,d=a*u,_=o*f,v=o*u;t[0]=l*f,t[4]=_*c-d,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,_=o*l,v=o*c;t[0]=l*f,t[4]=v-h*u,t[8]=_*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=d*u+_,t[10]=h-v*u}else if(e.order==="XZY"){const h=a*l,d=a*c,_=o*l,v=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+v,t[5]=a*f,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gf,e,_f)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ai.crossVectors(n,dn),ai.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ai.crossVectors(n,dn)),ai.normalize(),Ks.crossVectors(dn,ai),s[0]=ai.x,s[4]=Ks.x,s[8]=dn.x,s[1]=ai.y,s[5]=Ks.y,s[9]=dn.y,s[2]=ai.z,s[6]=Ks.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],_=n[2],v=n[6],p=n[10],m=n[14],S=n[3],T=n[7],E=n[11],A=n[15],w=s[0],g=s[4],y=s[8],U=s[12],P=s[1],D=s[5],F=s[9],G=s[13],C=s[2],k=s[6],X=s[10],z=s[14],j=s[3],W=s[7],Q=s[11],ee=s[15];return r[0]=a*w+o*P+l*C+c*j,r[4]=a*g+o*D+l*k+c*W,r[8]=a*y+o*F+l*X+c*Q,r[12]=a*U+o*G+l*z+c*ee,r[1]=f*w+u*P+h*C+d*j,r[5]=f*g+u*D+h*k+d*W,r[9]=f*y+u*F+h*X+d*Q,r[13]=f*U+u*G+h*z+d*ee,r[2]=_*w+v*P+p*C+m*j,r[6]=_*g+v*D+p*k+m*W,r[10]=_*y+v*F+p*X+m*Q,r[14]=_*U+v*G+p*z+m*ee,r[3]=S*w+T*P+E*C+A*j,r[7]=S*g+T*D+E*k+A*W,r[11]=S*y+T*F+E*X+A*Q,r[15]=S*U+T*G+E*z+A*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],_=e[3],v=e[7],p=e[11],m=e[15],S=l*d-c*h,T=o*d-c*u,E=o*h-l*u,A=a*d-c*f,w=a*h-l*f,g=a*u-o*f;return t*(v*S-p*T+m*E)-n*(_*S-p*A+m*w)+s*(_*T-v*A+m*g)-r*(_*E-v*w+p*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],_=e[12],v=e[13],p=e[14],m=e[15],S=t*o-n*a,T=t*l-s*a,E=t*c-r*a,A=n*l-s*o,w=n*c-r*o,g=s*c-r*l,y=f*v-u*_,U=f*p-h*_,P=f*m-d*_,D=u*p-h*v,F=u*m-d*v,G=h*m-d*p,C=S*G-T*F+E*D+A*P-w*U+g*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/C;return e[0]=(o*G-l*F+c*D)*k,e[1]=(s*F-n*G-r*D)*k,e[2]=(v*g-p*w+m*A)*k,e[3]=(h*w-u*g-d*A)*k,e[4]=(l*P-a*G-c*U)*k,e[5]=(t*G-s*P+r*U)*k,e[6]=(p*E-_*g-m*T)*k,e[7]=(f*g-h*E+d*T)*k,e[8]=(a*F-o*P+c*y)*k,e[9]=(n*P-t*F-r*y)*k,e[10]=(_*w-v*E+m*S)*k,e[11]=(u*E-f*w-d*S)*k,e[12]=(o*U-a*D-l*y)*k,e[13]=(t*D-n*U+s*y)*k,e[14]=(v*T-_*A-p*S)*k,e[15]=(f*A-u*T+h*S)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,_=r*u,v=a*f,p=a*u,m=o*u,S=l*c,T=l*f,E=l*u,A=n.x,w=n.y,g=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+E)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(d-E)*w,s[5]=(1-(h+m))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(_+T)*g,s[9]=(p-S)*g,s[10]=(1-(h+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xi.set(s[0],s[1],s[2]).length();const o=Xi.set(s[4],s[5],s[6]).length(),l=Xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);const c=1/a,f=1/o,u=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){const c=this.elements,f=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let _,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Dn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Pr)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){const c=this.elements,f=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let _,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Dn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Pr)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xi=new H,Tn=new St,gf=new H(0,0,0),_f=new H(1,1,1),ai=new H,Ks=new H,dn=new H,pl=new St,ml=new vs;class zi{constructor(e=0,t=0,n=0,s=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ml.setFromEuler(this),this.setFromQuaternion(ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Oo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vf=0;const gl=new H,qi=new vs,Kn=new St,Zs=new H,ys=new H,xf=new H,Mf=new vs,_l=new H(1,0,0),vl=new H(0,1,0),xl=new H(0,0,1),Ml={type:"added"},Sf={type:"removed"},Yi={type:"childadded",child:null},ta={type:"childremoved",child:null};class vn extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new H,t=new zi,n=new vs,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new We}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(_l,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(xl,e)}translateOnAxis(e,t){return gl.copy(e).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_l,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ys,Zs,this.up):Kn.lookAt(Zs,ys,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Kn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ml),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sf),ta.child=e,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ml),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vn.DEFAULT_UP=new H(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class cn extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yf={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=af(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ia(a,r,e+1/3),this.g=ia(a,r,e),this.b=ia(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=zc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return rt.workingToColorSpace(tn.copy(this),e),Math.round(at(tn.r*255,0,255))*65536+Math.round(at(tn.g*255,0,255))*256+Math.round(at(tn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=yn){rt.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL($s);const n=$r(oi.h,$s.h,t),s=$r(oi.s,$s.s,t),r=$r(oi.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new ft;ft.NAMES=zc;class Lr extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new H,Zn=new H,sa=new H,$n=new H,Ki=new H,Zi=new H,Sl=new H,ra=new H,aa=new H,oa=new H,la=new Bt,ca=new Bt,ha=new Bt;class Cn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Zn.subVectors(n,t),sa.subVectors(e,t);const a=An.dot(An),o=An.dot(Zn),l=An.dot(sa),c=Zn.dot(Zn),f=Zn.dot(sa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(c*l-o*f)*h,_=(a*f-o*l)*h;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return la.setScalar(0),ca.setScalar(0),ha.setScalar(0),la.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(la,r.x),a.addScaledVector(ca,r.y),a.addScaledVector(ha,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Zn.subVectors(e,t),An.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ki.subVectors(s,n),Zi.subVectors(r,n),ra.subVectors(e,n);const l=Ki.dot(ra),c=Zi.dot(ra);if(l<=0&&c<=0)return t.copy(n);aa.subVectors(e,s);const f=Ki.dot(aa),u=Zi.dot(aa);if(f>=0&&u<=f)return t.copy(s);const h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(n).addScaledVector(Ki,a);oa.subVectors(e,r);const d=Ki.dot(oa),_=Zi.dot(oa);if(_>=0&&d<=_)return t.copy(r);const v=d*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Zi,o);const p=f*_-d*u;if(p<=0&&u-f>=0&&d-_>=0)return Sl.subVectors(r,s),o=(u-f)/(u-f+(d-_)),t.copy(s).addScaledVector(Sl,o);const m=1/(p+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(Ki,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Qs.subVectors(this.max,Es),$i.subVectors(e.a,Es),Ji.subVectors(e.b,Es),Qi.subVectors(e.c,Es),li.subVectors(Ji,$i),ci.subVectors(Qi,Ji),wi.subVectors($i,Qi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-wi.z,wi.y,li.z,0,-li.x,ci.z,0,-ci.x,wi.z,0,-wi.x,-li.y,li.x,0,-ci.y,ci.x,0,-wi.y,wi.x,0];return!fa(t,$i,Ji,Qi,Qs)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,$i,Ji,Qi,Qs))?!1:(js.crossVectors(li,ci),t=[js.x,js.y,js.z],fa(t,$i,Ji,Qi,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Jn=[new H,new H,new H,new H,new H,new H,new H,new H],Rn=new H,Js=new Vi,$i=new H,Ji=new H,Qi=new H,li=new H,ci=new H,wi=new H,Es=new H,Qs=new H,js=new H,Ti=new H;function fa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),f=n.dot(Ti);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Ft=new H,er=new je;let Ef=0;class Ni extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?No(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.array)}}class kc extends Ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hc extends Ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends Ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bf=new Vi,bs=new H,ua=new H;class Or{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(ua)),this.expandByPoint(bs.copy(e.center).sub(ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wf=0;const Mn=new St,da=new vn,ji=new H,pn=new Vi,ws=new Vi,Xt=new H;class xn extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?Hc:kc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(pn.min,ws.min),pn.expandByPoint(Xt),Xt.addVectors(pn.max,ws.max),pn.expandByPoint(Xt)):(pn.expandByPoint(ws.min),pn.expandByPoint(ws.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Xt.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(e,c),Xt.add(ji)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new H,l[U]=new H;const f=new H,u=new H,h=new H,d=new je,_=new je,v=new je,p=new H,m=new H;function S(U,P,D){c[U]=c[P]=c[D]=1,f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,U),_.fromBufferAttribute(r,P),v.fromBufferAttribute(r,D),u.sub(f),h.sub(f),_.sub(d),v.sub(d);const F=1/(_.x*v.y-v.x*_.y);isFinite(F)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(F),m.copy(h).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(F),o[U].add(p),o[P].add(p),o[D].add(p),l[U].add(m),l[P].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,P=T.length;U<P;++U){const D=T[U],F=D.start,G=D.count;for(let C=F,k=F+G;C<k;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const E=new H,A=new H,w=new H,g=new H;function y(U){w.fromBufferAttribute(s,U),g.copy(w);const P=o[U];E.copy(P),E.sub(w.multiplyScalar(w.dot(P))).normalize(),A.crossVectors(g,P);const F=A.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,F)}for(let U=0,P=n.count;U<P;++U)c[U]&&y(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,f=new H,u=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){const _=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(f),l.add(f),c.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f);let d=0,_=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let m=0;m<f;m++)h[_++]=c[d++]}return new Ni(h,f,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){const h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){const d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const r=e.morphAttributes;for(const c in r){const f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pa=new H,Tf=new H,Af=new We;class mi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=pa.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(pa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Af.getNormalMatrix(e),s=this.coplanarPoint(pa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Rf=0;class Br extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Is,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qn=new H,ma=new H,tr=new H,nr=new H;class Gc{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ma.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(ma);const r=e.distanceTo(t)*.5,a=-this.direction.dot(tr),o=nr.dot(this.direction),l=-nr.dot(tr),c=nr.lengthSq(),f=Math.abs(1-a*a);let u,h,d,_;if(f>0)if(u=a*l-o,h=a*o-l,_=r*f,u>=0)if(h>=-_)if(h<=_){const v=1/f;u*=v,h*=v,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-_?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=_?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ma).addScaledVector(tr,h),d}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,d=e.z-a.z,_=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,S=n.y-a.y,T=n.z-a.z,E=Math.abs(l),A=Math.abs(c),w=Math.abs(f);let g,y,U,P,D,F,G,C,k,X,z,j;if(E>=A&&E>=w?(U=l,F=u,k=_,j=m,l>=0?(g=c,y=f,P=h,D=d,G=v,C=p,X=S,z=T):(g=f,y=c,P=d,D=h,G=p,C=v,X=T,z=S)):A>=w?(U=c,F=h,k=v,j=S,c>=0?(g=f,y=l,P=d,D=u,G=p,C=_,X=T,z=m):(g=l,y=f,P=u,D=d,G=_,C=p,X=m,z=T)):(U=f,F=d,k=p,j=T,f>=0?(g=l,y=c,P=u,D=h,G=_,C=v,X=m,z=S):(g=c,y=l,P=h,D=u,G=v,C=_,X=S,z=m)),U===0)return null;const W=g/U,Q=y/U,ee=1/U,we=P-W*F,ze=D-Q*F,Z=G-W*k,fe=C-Q*k,Te=X-W*j,Ae=z-Q*j,_e=Te*fe-Ae*Z,ke=we*Ae-ze*Te,wt=Z*ze-fe*we;if(s){if(_e<0||ke<0||wt<0)return null}else if((_e<0||ke<0||wt<0)&&(_e>0||ke>0||wt>0))return null;const Ue=_e+ke+wt;if(Ue===0)return null;const qe=ee*(_e*F+ke*k+wt*j);return(Ue>0?qe<0:qe>0)?null:this.at(qe/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cf extends Br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yl=new St,Ai=new Gc,ir=new Or,El=new H,sr=new H,rr=new H,ar=new H,ga=new H,or=new H,bl=new H,lr=new H;class Ut extends vn{constructor(e=new xn,t=new Cf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const f=o[l],u=r[l];f!==0&&(ga.fromBufferAttribute(u,e),a?or.addScaledVector(ga,f):or.addScaledVector(ga.sub(t),f))}t.add(or)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(ir.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(ir,El)===null||Ai.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(yl.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(yl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const p=h[_],m=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let E=S,A=T;E<A;E+=3){const w=o.getX(E),g=o.getX(E+1),y=o.getX(E+2);s=cr(this,m,e,n,c,f,u,w,g,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=_,m=v;p<m;p+=3){const S=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);s=cr(this,a,e,n,c,f,u,S,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const p=h[_],m=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let E=S,A=T;E<A;E+=3){const w=E,g=E+1,y=E+2;s=cr(this,m,e,n,c,f,u,w,g,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=_,m=v;p<m;p+=3){const S=p,T=p+1,E=p+2;s=cr(this,a,e,n,c,f,u,S,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Pf(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;lr.copy(o),lr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(lr);return c<t.near||c>t.far?null:{distance:c,point:lr.clone(),object:i}}function cr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sr),i.getVertexPosition(l,rr),i.getVertexPosition(c,ar);const f=Pf(i,e,t,n,sr,rr,ar,bl);if(f){const u=new H;Cn.getBarycoord(bl,sr,rr,ar,u),s&&(f.uv=Cn.getInterpolatedAttribute(s,o,l,c,u,new je)),r&&(f.uv1=Cn.getInterpolatedAttribute(r,o,l,c,u,new je)),a&&(f.normal=Cn.getInterpolatedAttribute(a,o,l,c,u,new H),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new H,materialIndex:0};Cn.getNormal(sr,rr,ar,h.normal),f.face=h,f.barycoord=u}return f}class Bo extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,f=Kt,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ri=new Or,Lf=new je(.5,.5),hr=new H;class zs{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],_=r[8],v=r[9],p=r[10],m=r[11],S=r[12],T=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,d-f,m-_,A-S).normalize(),s[1].setComponents(c+a,d+f,m+_,A+S).normalize(),s[2].setComponents(c+o,d+u,m+v,A+T).normalize(),s[3].setComponents(c-o,d-u,m-v,A-T).normalize(),n)s[4].setComponents(l,h,p,E).normalize(),s[5].setComponents(c-l,d-h,m-p,A-E).normalize();else if(s[4].setComponents(c-l,d-h,m-p,A-E).normalize(),t===Dn)s[5].setComponents(c+l,d+h,m+p,A+E).normalize();else if(t===Pr)s[5].setComponents(l,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);const t=Lf.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(hr.x=s.normal.x>0?e.max.x:e.min.x,hr.y=s.normal.y>0?e.max.y:e.min.y,hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wl=new St;class zo{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(wl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new zo().copy(this)}}class Vc extends Zt{constructor(e=[],t=ds,n,s,r,a,o,l,c,f){super(e,t,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Df extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki extends Zt{constructor(e,t,n=Nn,s,r,a,o=Kt,l=Kt,c,f=Mi,u=1){if(f!==Mi&&f!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wc extends ki{constructor(e,t=Nn,n=ds,s,r,a=Kt,o=Kt,l,c=Mi){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xc extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hs extends xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],f=[],u=[];let h=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(u,2));function _(v,p,m,S,T,E,A,w,g,y,U){const P=E/g,D=A/y,F=E/2,G=A/2,C=w/2,k=g+1,X=y+1;let z=0,j=0;const W=new H;for(let Q=0;Q<X;Q++){const ee=Q*D-G;for(let we=0;we<k;we++){const ze=we*P-F;W[v]=ze*S,W[p]=ee*T,W[m]=C,c.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[m]=w>0?1:-1,f.push(W.x,W.y,W.z),u.push(we/g),u.push(1-Q/y),z+=1}}for(let Q=0;Q<y;Q++)for(let ee=0;ee<g;ee++){const we=h+ee+k*Q,ze=h+ee+k*(Q+1),Z=h+(ee+1)+k*(Q+1),fe=h+(ee+1)+k*Q;l.push(we,ze,fe),l.push(ze,Z,fe),j+=6}o.addGroup(d,j,U),d+=j,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ii extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=e/o,h=t/l,d=[],_=[],v=[],p=[];for(let m=0;m<f;m++){const S=m*h-a;for(let T=0;T<c;T++){const E=T*u-r;_.push(E,-S,0),v.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const T=S+c*m,E=S+c*(m+1),A=S+1+c*(m+1),w=S+1+c*m;d.push(T,E,w),d.push(E,A,w)}this.setIndex(d),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}function ms(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Tl(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=ms(i[t]);for(const s in n)e[s]=n[s]}return e}function Tl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function If(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Uf={clone:ms,merge:on};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qt extends Br{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new St().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Of extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bf extends Br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zf extends Br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _a={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Al(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Al(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Al(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class kf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){const d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Hf=new kf;class ko{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ko.DEFAULT_MATERIAL_NAME="__DEFAULT";const es=new WeakMap;class Gf extends ko{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=_a.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=es.get(a);u===void 0&&(u=[],es.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Bs("img");function l(){f(),t&&t(this);const u=es.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}es.delete(this),r.manager.itemEnd(e)}function c(u){f(),s&&s(u),_a.remove(`image:${e}`);const h=es.get(this)||[];for(let d=0;d<h.length;d++){const _=h[d];_.onError&&_.onError(u)}es.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Yc extends ko{constructor(e){super(e)}load(e,t,n,s){const r=new Zt,a=new Gf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}const fr=new H,ur=new vs,Fn=new H;class Kc extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fr,ur,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,ur,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fr,ur,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,ur,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hi=new H,Rl=new je,Cl=new je;class gn extends Kc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Rl,Cl),t.subVectors(Cl,Rl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Zc extends Kc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ts=-90,ns=1;class mo extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(ts,ns,e,t);s.layers=this.layers,this.add(s);const r=new gn(ts,ns,e,t);r.layers=this.layers,this.add(r);const a=new gn(ts,ns,e,t);a.layers=this.layers,this.add(a);const o=new gn(ts,ns,e,t);o.layers=this.layers,this.add(o);const l=new gn(ts,ns,e,t);l.layers=this.layers,this.add(l);const c=new gn(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Vf extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Pl=new St;class Wf{constructor(e,t,n=0,s=1/0){this.ray=new Gc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pl),this}intersectObject(e,t=!0,n=[]){return go(e,this,n,t),n.sort(Ll),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)go(e[s],this,n,t);return n.sort(Ll),n}}function Ll(i,e){return i.distance-e.distance}function go(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)go(r[a],e,t,!0)}}function Dl(i,e,t,n){const s=Xf(n);switch(t){case Dc:return i*e;case Lo:return i*e/s.components*s.byteLength;case Do:return i*e/s.components*s.byteLength;case ni:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case Ic:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Uo:return i*e*4/s.components*s.byteLength;case xr:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:case ka:return Math.max(i,16)*Math.max(e,8)/4;case Oa:case za:return Math.max(i,8)*Math.max(e,8)/2;case Ha:case Ga:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Tr:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ho:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ar:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xf(i){switch(i){case bn:case Rc:return{byteLength:1,components:1};case Os:case Cc:case qn:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Nn:case Ro:case Vn:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ao}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ao);function $c(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qf(i){const e=new WeakMap;function t(o,l){const c=o.array,f=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<u.length;d++){const _=u[h],v=u[d];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,_=u.length;d<_;d++){const v=u[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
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
#endif`,eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tu=`#ifdef USE_BATCHING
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
#endif`,nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,au=`#ifdef USE_IRIDESCENCE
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
#endif`,ou=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gu=`#define PI 3.141592653589793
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
} // validated`,_u=`vec3 transformedNormal = objectNormal;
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
#endif`,vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iu=`#ifdef USE_GRADIENTMAP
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
}`,Uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ou=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,Bu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Wu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Xu=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ku=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,Zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ju=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nd=`#if defined( USE_POINTS_UV )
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
#endif`,id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ad=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`#ifdef USE_MORPHTARGETS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,md=`#ifdef USE_NORMALMAP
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
#endif`,gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Td=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Ld=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yd=`uniform sampler2D t2D;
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`#include <common>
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
}`,jd=`#if DEPTH_PACKING == 3200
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
}`,ep=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define LAMBERT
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
}`,hp=`#define MATCAP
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
}`,fp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,mp=`#define PHONG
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
}`,gp=`#define STANDARD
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
}`,_p=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,vp=`#define TOON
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
}`,xp=`#define TOON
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
}`,Mp=`uniform float size;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Ep=`uniform vec3 color;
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
}`,bp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Yf,alphahash_pars_fragment:Kf,alphamap_fragment:Zf,alphamap_pars_fragment:$f,alphatest_fragment:Jf,alphatest_pars_fragment:Qf,aomap_fragment:jf,aomap_pars_fragment:eu,batching_pars_vertex:tu,batching_vertex:nu,begin_vertex:iu,beginnormal_vertex:su,bsdfs:ru,iridescence_fragment:au,bumpmap_pars_fragment:ou,clipping_planes_fragment:lu,clipping_planes_pars_fragment:cu,clipping_planes_pars_vertex:hu,clipping_planes_vertex:fu,color_fragment:uu,color_pars_fragment:du,color_pars_vertex:pu,color_vertex:mu,common:gu,defaultnormal_vertex:_u,displacementmap_pars_vertex:vu,displacementmap_vertex:xu,emissivemap_fragment:Mu,emissivemap_pars_fragment:Su,colorspace_fragment:yu,colorspace_pars_fragment:Eu,envmap_fragment:bu,envmap_common_pars_fragment:wu,envmap_pars_fragment:Tu,envmap_pars_vertex:Au,envmap_physical_pars_fragment:Bu,envmap_vertex:Ru,fog_vertex:Cu,fog_pars_vertex:Pu,fog_fragment:Lu,fog_pars_fragment:Du,gradientmap_pars_fragment:Iu,lightmap_pars_fragment:Uu,lights_lambert_fragment:Nu,lights_lambert_pars_fragment:Fu,lights_pars_begin:Ou,lights_toon_fragment:zu,lights_toon_pars_fragment:ku,lights_phong_fragment:Hu,lights_phong_pars_fragment:Gu,lights_physical_fragment:Vu,lights_physical_pars_fragment:Wu,lights_fragment_begin:Xu,lights_fragment_maps:qu,lights_fragment_end:Yu,lightprobes_pars_fragment:Ku,logdepthbuf_fragment:Zu,logdepthbuf_pars_fragment:$u,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:Qu,map_fragment:ju,map_pars_fragment:ed,map_particle_fragment:td,map_particle_pars_fragment:nd,metalnessmap_fragment:id,metalnessmap_pars_fragment:sd,morphinstance_vertex:rd,morphcolor_vertex:ad,morphnormal_vertex:od,morphtarget_pars_vertex:ld,morphtarget_vertex:cd,normal_fragment_begin:hd,normal_fragment_maps:fd,normal_pars_fragment:ud,normal_pars_vertex:dd,normal_vertex:pd,normalmap_pars_fragment:md,clearcoat_normal_fragment_begin:gd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:vd,iridescence_pars_fragment:xd,opaque_fragment:Md,packing:Sd,premultiplied_alpha_fragment:yd,project_vertex:Ed,dithering_fragment:bd,dithering_pars_fragment:wd,roughnessmap_fragment:Td,roughnessmap_pars_fragment:Ad,shadowmap_pars_fragment:Rd,shadowmap_pars_vertex:Cd,shadowmap_vertex:Pd,shadowmask_pars_fragment:Ld,skinbase_vertex:Dd,skinning_pars_vertex:Id,skinning_vertex:Ud,skinnormal_vertex:Nd,specularmap_fragment:Fd,specularmap_pars_fragment:Od,tonemapping_fragment:Bd,tonemapping_pars_fragment:zd,transmission_fragment:kd,transmission_pars_fragment:Hd,uv_pars_fragment:Gd,uv_pars_vertex:Vd,uv_vertex:Wd,worldpos_vertex:Xd,background_vert:qd,background_frag:Yd,backgroundCube_vert:Kd,backgroundCube_frag:Zd,cube_vert:$d,cube_frag:Jd,depth_vert:Qd,depth_frag:jd,distance_vert:ep,distance_frag:tp,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:ap,meshbasic_frag:op,meshlambert_vert:lp,meshlambert_frag:cp,meshmatcap_vert:hp,meshmatcap_frag:fp,meshnormal_vert:up,meshnormal_frag:dp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:_p,meshtoon_vert:vp,meshtoon_frag:xp,points_vert:Mp,points_frag:Sp,shadow_vert:yp,shadow_frag:Ep,sprite_vert:bp,sprite_frag:wp},xe={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Bn={basic:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:on([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:on([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:on([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ft(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:on([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:on([xe.points,xe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:on([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:on([xe.common,xe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:on([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:on([xe.sprite,xe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:on([xe.common,xe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:on([xe.lights,xe.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Bn.physical={uniforms:on([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const dr={r:0,b:0,g:0},Tp=new St,Jc=new We;Jc.set(-1,0,0,0,1,0,0,0,1);function Ap(i,e,t,n,s,r){const a=new ft(0);let o=s===!0?0:1,l,c,f=null,u=0,h=null;function d(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){const E=S.backgroundBlurriness>0;T=e.get(T,E)}return T}function _(S){let T=!1;const E=d(S);E===null?p(a,o):E&&E.isColor&&(p(E,1),T=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,T){const E=d(T);E&&E.isCubeTexture?(c===void 0&&(c=new Ut(new Hs(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:ms(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jc),c.material.toneMapped=rt.getTransfer(E.colorSpace)!==pt,(f!==E||u!==E.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,u=E.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ut(new ii(2,2),new qt({name:"BackgroundMaterial",uniforms:ms(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=rt.getTransfer(E.colorSpace)!==pt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||u!==E.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,u=E.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,T){S.getRGB(dr,qc(i)),t.buffers.color.setClear(dr.r,dr.g,dr.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:_,addToRenderList:v,dispose:m}}function Rp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(D,F,G,C,k){let X=!1;const z=u(D,C,G,F);r!==z&&(r=z,c(r.object)),X=d(D,C,G,k),X&&_(D,C,G,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(D,F,G,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function u(D,F,G,C){const k=C.wireframe===!0;let X=n[F.id];X===void 0&&(X={},n[F.id]=X);const z=D.isInstancedMesh===!0?D.id:0;let j=X[z];j===void 0&&(j={},X[z]=j);let W=j[G.id];W===void 0&&(W={},j[G.id]=W);let Q=W[k];return Q===void 0&&(Q=h(l()),W[k]=Q),Q}function h(D){const F=[],G=[],C=[];for(let k=0;k<t;k++)F[k]=0,G[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,F,G,C){const k=r.attributes,X=F.attributes;let z=0;const j=G.getAttributes();for(const W in j)if(j[W].location>=0){const ee=k[W];let we=X[W];if(we===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(we=D.instanceColor)),ee===void 0||ee.attribute!==we||we&&ee.data!==we.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function _(D,F,G,C){const k={},X=F.attributes;let z=0;const j=G.getAttributes();for(const W in j)if(j[W].location>=0){let ee=X[W];ee===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));const we={};we.attribute=ee,ee&&ee.data&&(we.data=ee.data),k[W]=we,z++}r.attributes=k,r.attributesNum=z,r.index=C}function v(){const D=r.newAttributes;for(let F=0,G=D.length;F<G;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){const G=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;G[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),k[D]!==F&&(i.vertexAttribDivisor(D,F),k[D]=F)}function S(){const D=r.newAttributes,F=r.enabledAttributes;for(let G=0,C=F.length;G<C;G++)F[G]!==D[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function T(D,F,G,C,k,X,z){z===!0?i.vertexAttribIPointer(D,F,G,k,X):i.vertexAttribPointer(D,F,G,C,k,X)}function E(D,F,G,C){v();const k=C.attributes,X=G.getAttributes(),z=F.defaultAttributeValues;for(const j in X){const W=X[j];if(W.location>=0){let Q=k[j];if(Q===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){const ee=Q.normalized,we=Q.itemSize,ze=e.get(Q);if(ze===void 0)continue;const Z=ze.buffer,fe=ze.type,Te=ze.bytesPerElement,Ae=fe===i.INT||fe===i.UNSIGNED_INT||Q.gpuType===Ro;if(Q.isInterleavedBufferAttribute){const _e=Q.data,ke=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,wt=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ue=0;Ue<W.locationSize;Ue++)m(W.location+Ue,_e.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)p(W.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ue=0;Ue<W.locationSize;Ue++)T(W.location+Ue,we/W.locationSize,fe,ee,ke*Te,(wt+we/W.locationSize*Ue)*Te,Ae)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)m(W.location+_e,Q.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<W.locationSize;_e++)p(W.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<W.locationSize;_e++)T(W.location+_e,we/W.locationSize,fe,ee,we*Te,we/W.locationSize*_e*Te,Ae)}}else if(z!==void 0){const ee=z[j];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(W.location,ee);break;case 3:i.vertexAttrib3fv(W.location,ee);break;case 4:i.vertexAttrib4fv(W.location,ee);break;default:i.vertexAttrib1fv(W.location,ee)}}}}S()}function A(){U();for(const D in n){const F=n[D];for(const G in F){const C=F[G];for(const k in C){const X=C[k];for(const z in X)f(X[z].object),delete X[z];delete C[k]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;const F=n[D.id];for(const G in F){const C=F[G];for(const k in C){const X=C[k];for(const z in X)f(X[z].object),delete X[z];delete C[k]}}delete n[D.id]}function g(D){for(const F in n){const G=n[F];for(const C in G){const k=G[C];if(k[D.id]===void 0)continue;const X=k[D.id];for(const z in X)f(X[z].object),delete X[z];delete k[D.id]}}}function y(D){for(const F in n){const G=n[F],C=D.isInstancedMesh===!0?D.id:0,k=G[C];if(k!==void 0){for(const X in k){const z=k[X];for(const j in z)f(z[j].object),delete z[j];delete k[X]}delete G[C],Object.keys(G).length===0&&delete n[F]}}}function U(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function Cp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==bn&&g!==Vn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(He("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:A,samples:w}}function Lp(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new mi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){const _=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?f(null):c();else{const S=r?0:n,T=S*4;let E=m.clippingState||null;l.value=E,E=f(_,h,T,d);for(let A=0;A!==T;++A)E[A]=t[A];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,_){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const m=d+v*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,E=d;T!==v;++T,E+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Ho extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hs(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ui});r.uniforms.tEquirect.value=t;const a=new Ut(s,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=zt),new mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Il=256,Dp=3,Ip=20,Qc=256,jc=16,Up=3,Np=new H,Fp=new ft;class Dr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new Ut(new Hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Np}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Fp));const p=new mo(n,s,f);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=_,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Il,of(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Fs?this._setSize(e.image.length===0?Il:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ul(e,!1,!1),n=Math.log2(e)-Dp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Op(),this._integrationMaterial=Bp());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jc);for(let a=0;a<=n;a++){const o=Dr.lodToRoughness(a,n);if(a>n-Up)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Qc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zp());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Ul(i,e,t){return new Ho(i,{minFilter:Ln,generateMipmaps:e,type:qn,colorSpace:Rr,depthBuffer:t})}function Gs(i,e,t){return new qt({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:un,blending:Ui,depthTest:!1,depthWrite:!1})}function Op(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bp(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zp(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ip}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nl(){return Gs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fl(){return Gs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Xr||d===qr)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new Ho(_.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,_=d===Xr||d===qr,v=d===ds||d===Fs;if(_||v){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Dr(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return _&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Dr(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function o(h,d){return d===Xr?h.mapping=ds:d===qr&&(h.mapping=Fs),h}function l(h){let d=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&d++;return d===_}function c(h){const d=h.target;d.removeEventListener("dispose",c);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function f(h){const d=h.target;d.removeEventListener("dispose",f);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Hp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function Gp(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function f(_){const v=_.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(_){const v=_.index,p=_.attributes.position;let m=0;if(p===void 0)return;const S=v!==null?v.array.length:p.array.length/3-1,T=p.count>=65535?Hc:kc,E=new T(Math.ceil(S/3)*6,1),A=E.array;if(v!==null){const g=v.array;m=v.version;for(let y=0,U=0;y<S;y+=3){const P=g[y+0],D=g[y+1],F=g[y+2];A[U++]=P,A[U++]=D,A[U++]=D,A[U++]=F,A[U++]=F,A[U++]=P}}else{m=p.version;for(let g=0,y=0;g<S;g+=3){const U=g+0,P=g+1,D=g+2;A[y++]=U,A[y++]=P,A[y++]=P,A[y++]=D,A[y++]=D,A[y++]=U}}E.version=m;const w=r.get(_);w&&e.remove(w),r.set(_,E)}function h(_){const v=r.get(_);if(v){const p=_.index;p!==null&&v.version<p.version&&u(_)}else u(_);return r.get(_)}function d(){for(const _ in s){const v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function Vp(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),t.update(h,n,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=h[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Wp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,e,t){const n=new WeakMap,s=new Bt;function r(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),_===!0&&(T=2),v===!0&&(T=3);let E=o.attributes.position.count*T,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const w=new Float32Array(E*A*4*u),g=new Bc(w,E,A,u);g.type=Vn,g.needsUpdate=!0;const y=T*4;for(let P=0;P<u;P++){const D=p[P],F=m[P],G=S[P],C=E*A*4*P;for(let k=0;k<D.count;k++){const X=k*y;d===!0&&(s.fromBufferAttribute(D,k),w[C+X+0]=s.x,w[C+X+1]=s.y,w[C+X+2]=s.z,w[C+X+3]=0),_===!0&&(s.fromBufferAttribute(F,k),w[C+X+4]=s.x,w[C+X+5]=s.y,w[C+X+6]=s.z,w[C+X+7]=0),v===!0&&(s.fromBufferAttribute(G,k),w[C+X+8]=s.x,w[C+X+9]=s.y,w[C+X+10]=s.z,w[C+X+11]=G.itemSize===4?s.w:1)}}h={count:u,texture:g,size:new je(E,A)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qp(i,e,t,n,s){let r=new WeakMap;function a(c){const f=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const Yp={[Mc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[wc]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function Kp(i,e,t,n,s,r){const a=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new xn;f.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new bt([0,2,0,0,2,0],2));const u=new Of({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ut(f,u),d=new Zc(-1,1,1,-1,0,1);let _=null,v=null,p=!1,m,S=null,T=[],E=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let g=0;g<T.length;g++){const y=T[g];y.setSize&&y.setSize(A,w)}},this.setEffects=function(A){T=A,E=T.length>0&&T[0].isRenderPass===!0;const w=a.width,g=a.height;T.length>0&&o===null&&(o=new fn(w,g,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(w,g,{type:qn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&T.some(U=>U.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ki(w,g),r===!0&&(c.format=vi,c.type=ps)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let U=0;U<T.length;U++){const P=T[U];P.setSize&&P.setSize(w,g),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,w){if(p||A.toneMapping===ei&&T.length===0)return!1;if(S=w,w!==null){const g=w.width,y=w.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return E===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ei,!0},this.hasRenderPass=function(){return E},this.end=function(A,w){A.toneMapping=m,p=!0;let g=a,y=o;for(let U=0;U<T.length;U++){const P=T[U];P.enabled!==!1&&(P.render(A,y,g,w),P.needsSwap!==!1&&(g=y,y=y===o?l:o))}if(_!==A.outputColorSpace||v!==A.toneMapping){_=A.outputColorSpace,v=A.toneMapping,u.defines={},rt.getTransfer(_)===pt&&(u.defines.SRGB_TRANSFER="");const U=Yp[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(S),A.render(h,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}const eh=new Zt,th=new ki(1,1),nh=new Wc(1),ih=new Bc,sh=new mf,rh=new Vc,Ol=[],Bl=[],zl=new Float32Array(16),kl=new Float32Array(9),Hl=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ol[s];if(r===void 0&&(r=new Float32Array(s),Ol[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zr(i,e){let t=Bl[e];t===void 0&&(t=new Int32Array(e),Bl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function jp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Hl.set(n),i.uniformMatrix2fv(this.addr,!1,Hl),Gt(t,n)}}function e0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;kl.set(n),i.uniformMatrix3fv(this.addr,!1,kl),Gt(t,n)}}function t0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;zl.set(n),i.uniformMatrix4fv(this.addr,!1,zl),Gt(t,n)}}function n0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function s0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function a0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function kr(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function h0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kr(th):r=eh,t.setTexture2D(e||r,s)}function f0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sh,s)}function u0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kr(nh):r=rh,t.setTextureCube(e||r,s)}function d0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ih,s)}function p0(i){switch(i){case 5126:return Zp;case 35664:return $p;case 35665:return Jp;case 35666:return Qp;case 35674:return jp;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}function m0(i,e){i.uniform1fv(this.addr,e)}function g0(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function _0(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function v0(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function x0(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M0(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S0(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y0(i,e){i.uniform1iv(this.addr,e)}function E0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function w0(i,e){i.uniform4iv(this.addr,e)}function T0(i,e){i.uniform1uiv(this.addr,e)}function A0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function C0(i,e){i.uniform4uiv(this.addr,e)}function P0(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kr(th):a=eh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function L0(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sh,r[a])}function D0(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kr(nh):a=rh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function I0(i,e,t){const n=this.cache,s=e.length,r=zr(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ih,r[a])}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return v0;case 35674:return x0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return y0;case 35667:case 35671:return E0;case 35668:case 35672:return b0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return I0}}class N0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U0(t.type)}}class O0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Gl(i,e){i.seq.push(e),i.map[e.id]=e}function B0(i,e,t){const n=i.name,s=n.length;for(va.lastIndex=0;;){const r=va.exec(n),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gl(t,c===void 0?new N0(o,i,e):new F0(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new O0(o),Gl(t,u)),t=u}}}class br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);B0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Vl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const z0=37297;let k0=0;function H0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Wl=new We;function G0(i){rt._getMatrix(Wl,rt.workingColorSpace,i);const e=`mat3( ${Wl.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+H0(i.getShaderSource(e),o)}else return r}function V0(i,e){const t=G0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const W0={[Mc]:"Linear",[Sc]:"Reinhard",[yc]:"Cineon",[Ec]:"ACESFilmic",[wc]:"AgX",[Tc]:"Neutral",[bc]:"Custom"};function X0(i,e){const t=W0[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pr=new H;function q0(){rt.getLuminanceCoefficients(pr);const i=pr.x.toFixed(4),e=pr.y.toFixed(4),t=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function K0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ps(i){return i!==""}function ql(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _o(i){return i.replace($0,J0)}function J0(i,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _o(t)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(i){return i.replace(Q0,j0)}function j0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const em={[vr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function tm(i){return em[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const nm={[Fs]:"ENVMAP_MODE_REFRACTION"};function im(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sm={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Vh]:"ENVMAP_BLENDING_MIX",[Wh]:"ENVMAP_BLENDING_ADD"};function rm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sm[i.combine]||"ENVMAP_BLENDING_NONE"}function am(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=tm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=im(t),u=rm(t),h=Y0(t),d=K0(r),_=s.createProgram();let v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ps).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(v=[Zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[Zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?$e.tonemapping_pars_fragment:"",t.toneMapping!==ei?X0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,V0("linearToOutputTexel",t.outputColorSpace),q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=_o(a),a=ql(a,t),a=Yl(a,t),o=_o(o),o=ql(o,t),o=Yl(o,t),a=Kl(a),o=Kl(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=m+v+a,T=m+p+o,E=Vl(s,s.VERTEX_SHADER,S),A=Vl(s,s.FRAGMENT_SHADER,T);s.attachShader(_,E),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(P){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(A)||"",C=D.trim(),k=F.trim(),X=G.trim();let z=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,A);else{const W=Xl(s,E,"vertex"),Q=Xl(s,A,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+W+`
`+Q)}else C!==""?He("WebGLProgram: Program Info Log:",C):(k===""||X==="")&&(j=!1);j&&(P.diagnostics={runnable:z,programLog:C,vertexShader:{log:k,prefix:v},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(A),g=new br(s,_),y=Z0(s,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,z0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let om=0;class lm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new cm(e),t.set(e,n)),n}}class cm{constructor(e){this.id=om++,this.code=e,this.usedTimes=0}}function hm(i){return i===ni||i===Tr||i===Ar}function fm(i,e,t,n,s,r){const a=new Oo,o=new lm,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,U,P,D,F){const G=P.fog,C=D.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||k,X),j=h[g.type];let W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&He("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));const Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=Q!==void 0?Q.length:0;let we=0;C.morphAttributes.position!==void 0&&(we=1),C.morphAttributes.normal!==void 0&&(we=2),C.morphAttributes.color!==void 0&&(we=3);let ze,Z,fe,Te;if(j){const ve=Bn[j];ze=ve.vertexShader,Z=ve.fragmentShader}else{ze=g.vertexShader,Z=g.fragmentShader;const ve=o.getVertexShaderStage(g),ut=o.getFragmentShaderStage(g);o.update(g,ve,ut),fe=ve.id,Te=ut.id}const Ae=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,Ue=!!g.map,qe=!!g.matcap,lt=!!z,et=lt&&z.isPMREMTexture===!0,kt=!!g.aoMap,Ct=!!g.lightMap,Pt=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,$t=!!g.displacementMap,Tt=!!g.emissiveMap,hn=!!g.metalnessMap,sn=!!g.roughnessMap,Jt=g.anisotropy>0,I=g.clearcoat>0,rn=g.diffuseRoughness>0,_t=g.dispersion>0,xt=g.retroreflectivity>0,ge=g.iridescence>0,ne=g.sheen>0,ie=g.transmission>0,ye=Jt&&!!g.anisotropyMap,b=I&&!!g.clearcoatMap,x=I&&!!g.clearcoatNormalMap,N=I&&!!g.clearcoatRoughnessMap,te=rn&&!!g.diffuseRoughnessMap,Y=ge&&!!g.iridescenceMap,se=ge&&!!g.iridescenceThicknessMap,le=ne&&!!g.sheenColorMap,K=ne&&!!g.sheenRoughnessMap,$=!!g.specularMap,ce=!!g.specularColorMap,R=!!g.specularIntensityMap,J=ie&&!!g.transmissionMap,q=ie&&!!g.thicknessMap,he=!!g.gradientMap,ae=!!g.alphaMap,oe=g.alphaTest>0,Ie=!!g.alphaHash,Ze=!!g.extensions;let re=ei;g.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(re=i.toneMapping);const Ne=et?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ye={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:ze,fragmentShader:Z,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:qe,envMap:lt,envMapMode:lt&&z.mapping,envMapPMREM:et,envMapMaxLod:et?Ne.length-1:null,envMapSize:et?Ne[0].width:null,aoMap:kt,lightMap:Ct,bumpMap:Pt,normalMap:gt,displacementMap:$t,emissiveMap:Tt,normalMapObjectSpace:gt&&g.normalMapType===Yh,normalMapTangentSpace:gt&&g.normalMapType===ol,packedNormalMap:gt&&g.normalMapType===ol&&hm(g.normalMap.format),metalnessMap:hn,roughnessMap:sn,anisotropy:Jt,anisotropyMap:ye,clearcoat:I,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:N,diffuseRoughness:rn,diffuseRoughnessMap:te,dispersion:_t,retroreflection:xt,iridescence:ge,iridescenceMap:Y,iridescenceThicknessMap:se,sheen:ne,sheenColorMap:le,sheenRoughnessMap:K,specularMap:$,specularColorMap:ce,specularIntensityMap:R,transmission:ie,transmissionMap:J,thicknessMap:q,gradientMap:he,opaque:g.transparent===!1&&g.blending===Is&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:Ie,combine:g.combine,mapUv:Ue&&d(g.map.channel),aoMapUv:kt&&d(g.aoMap.channel),lightMapUv:Ct&&d(g.lightMap.channel),bumpMapUv:Pt&&d(g.bumpMap.channel),normalMapUv:gt&&d(g.normalMap.channel),displacementMapUv:$t&&d(g.displacementMap.channel),emissiveMapUv:Tt&&d(g.emissiveMap.channel),metalnessMapUv:hn&&d(g.metalnessMap.channel),roughnessMapUv:sn&&d(g.roughnessMap.channel),anisotropyMapUv:ye&&d(g.anisotropyMap.channel),clearcoatMapUv:b&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:le&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(g.sheenRoughnessMap.channel),specularMapUv:$&&d(g.specularMap.channel),specularColorMapUv:ce&&d(g.specularColorMap.channel),specularIntensityMapUv:R&&d(g.specularIntensityMap.channel),transmissionMapUv:J&&d(g.transmissionMap.channel),thicknessMapUv:q&&d(g.thicknessMap.channel),alphaMapUv:ae&&d(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(gt||Jt),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ue||ae),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:we,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===pt,decodeVideoTextureEmissive:Tt&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ln,flipSided:g.side===un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&g.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const U in g.defines)y.push(U),y.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(y,g),m(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const y=h[g.type];let U;if(y){const P=Bn[y];U=Uf.clone(P.uniforms)}else U=g.uniforms;return U}function T(g,y){let U=f.get(y);return U!==void 0?++U.usedTimes:(U=new am(i,y,g,s),c.push(U),f.set(y,U)),U}function E(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:w}}function um(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $l(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,_,v,p,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:_,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=_,S.materialVariant=a(h),S.groupOrder=v,S.renderOrder=h.renderOrder,S.z=p,S.group=m),e++,S}function l(h,d,_,v,p,m,S){S.reversedDepth===!0&&(p=-p);const T=o(h,d,_,v,p,m);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(h,d,_,v,p,m){const S=o(h,d,_,v,p,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function f(h,d){t.length>1&&t.sort(h||dm),n.length>1&&n.sort(d||$l),s.length>1&&s.sort(d||$l)}function u(){for(let h=e,d=i.length;h<d;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function pm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Jl,i.set(n,[a])):s>=r.length?(a=new Jl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ft};break;case"SpotLight":t={position:new H,direction:new H,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function gm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _m=0;function vm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xm(i){const e=new mm,t=gm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new St,a=new St;function o(c){let f=0,u=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,_=0,v=0,p=0,m=0,S=0,T=0,E=0,A=0,w=0,g=0,y=0,U=0,P=0;c.sort(vm);for(let F=0,G=c.length;F<G;F++){const C=c[F],k=C.color,X=C.intensity,z=C.distance;let j=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ni?j=C.shadow.map.texture:j=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=k.r*X,u+=k.g*X,h+=k.b*X;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],X);P++}else if(C.isSunLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=ee,n.sunShadowMap[_]=j;const we=Q.getViewportCount();for(let ze=0;ze<we;ze++)n.sunShadowMatrix[v+ze]=Q.getMatrix(ze),n.sunShadowCascade[v+ze]=Q._cascadeData[ze];v+=we,_++}n.sun[d]=W,d++}else if(C.isDirectionalLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=C.shadow.matrix,A++}n.directional[p]=W,p++}else if(C.isSpotLight){const W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(k).multiplyScalar(X),W.distance=z,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[S]=W;const Q=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,Q.updateMatrices(C),C.castShadow&&U++),n.spotLightMatrix[S]=Q.matrix,C.castShadow){const ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=j,g++}S++}else if(C.isRectAreaLight){const W=e.get(C);W.color.copy(k).multiplyScalar(X),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=W,T++}else if(C.isPointLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const Q=C.shadow,ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=W,m++}else if(C.isHemisphereLight){const W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(X),W.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[E]=W,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;const D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==S||D.rectAreaLength!==T||D.hemiLength!==E||D.numSunShadows!==_||D.numDirectionalShadows!==A||D.numPointShadows!==w||D.numSpotShadows!==g||D.numSpotMaps!==y||D.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=T,n.point.length=m,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=S,D.rectAreaLength=T,D.hemiLength=E,D.numSunShadows=_,D.numDirectionalShadows=A,D.numPointShadows=w,D.numSpotShadows=g,D.numSpotMaps=y,D.numLightProbes=P,n.version=_m++)}function l(c,f){let u=0,h=0,d=0,_=0,v=0,p=0;const m=f.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){const E=c[S];if(E.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),u++}else if(E.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(E.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(E.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Ql(i){const e=new xm(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ql(i),e.set(s,[o])):r>=a.length?(o=new Ql(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ym=`uniform sampler2D shadow_pass;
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
}`,Em=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],bm=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],jl=new St,Ts=new H,xa=new H;function wm(i,e,t){let n=new zs;const s=new je,r=new je,a=new Bt,o=new Bf,l=new zf,c={},f=t.maxTextureSize,u={[Bi]:un,[un]:Bi,[ln]:ln},h=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Sm,fragmentShader:ym}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const _=new xn;_.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let m=this.type;this.render=function(w,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===bh&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);const U=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const G=m!==this.type;G&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=w.length;C<k;C++){const X=w[C],z=X.shadow;if(z===void 0){He("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Cs){if(X.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(s.x,s.y,{format:ni,type:qn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new ki(s.x,s.y,Vn),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Mi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt}else X.isPointLight?(z.map=new Ho(s.x),z.map.depthTexture=new Wc(s.x,Nn)):(z.map=new fn(s.x,s.y),z.map.depthTexture=new ki(s.x,s.y,Nn)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Mi,this.type===vr?(z.map.depthTexture.compareFunction=W?Nc:Uc,z.map.depthTexture.minFilter=zt,z.map.depthTexture.magFilter=zt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,y);const ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let we=0;we<Q;we++){const ze=z.getCamera(we);if(X.isPointLight){const Z=z.camera,fe=z.matrix,Te=X.distance||Z.far;Te!==Z.far&&(Z.far=Te,Z.updateProjectionMatrix()),Ts.setFromMatrixPosition(X.matrixWorld),Z.position.copy(Ts),xa.copy(Z.position),xa.add(Em[we]),Z.up.copy(bm[we]),Z.lookAt(xa),Z.updateMatrixWorld(),fe.makeTranslation(-Ts.x,-Ts.y,-Ts.z),jl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jl,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,we),i.clear();else{we===0&&(i.setRenderTarget(z.map),i.clear());const Z=z.getViewport(we);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=z.getFrustum(we),E(g,y,ze,X,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Cs&&S(z,y),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,P,D)};function S(w,g){const y=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:ni,type:qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,y,h,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,y,d,v,null)}function T(w,g,y,U){let P=null;const D=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)P=D;else if(P=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=P.uuid,G=g.uuid;let C=c[F];C===void 0&&(C={},c[F]=C);let k=C[G];k===void 0&&(k=P.clone(),C[G]=k,g.addEventListener("dispose",A)),P=k}if(P.visible=g.visible,P.wireframe=g.wireframe,U===Cs?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:u[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const F=i.properties.get(P);F.light=y}return P}function E(w,g,y,U,P,D){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Cs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const C=e.update(w),k=w.material;if(Array.isArray(k)){const X=C.groups;for(let z=0,j=X.length;z<j;z++){const W=X[z],Q=k[W.materialIndex];if(Q&&Q.visible){const ee=T(w,Q,U,D);w.onBeforeShadow(i,w,g,y,C,ee,W),i.renderBufferDirect(y,null,C,ee,w,W),w.onAfterShadow(i,w,g,y,C,ee,W)}}}else if(k.visible){const X=T(w,k,U,D);w.onBeforeShadow(i,w,g,y,C,X,null),i.renderBufferDirect(y,null,C,X,w,null),w.onAfterShadow(i,w,g,y,C,X,null)}}const G=w.children;for(let C=0,k=G.length;C<k;C++)E(G[C],g,y,U,P,D)}function A(w){w.target.removeEventListener("dispose",A);for(const y in c){const U=c[y],P=w.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function Tm(i,e){function t(){let R=!1;const J=new Bt;let q=null;const he=new Bt(0,0,0,0);return{setMask:function(ae){q!==ae&&!R&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){R=ae},setClear:function(ae,oe,Ie,Ze,re){re===!0&&(ae*=Ze,oe*=Ze,Ie*=Ze),J.set(ae,oe,Ie,Ze),he.equals(J)===!1&&(i.clearColor(ae,oe,Ie,Ze),he.copy(J))},reset:function(){R=!1,q=null,he.set(-1,0,0,0)}}}function n(){let R=!1,J=!1,q=null,he=null,ae=null;return{setReversed:function(oe){if(J!==oe){const Ie=e.get("EXT_clip_control");oe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),J=oe;const Ze=ae;ae=null,this.setClear(Ze)}},getReversed:function(){return J},setTest:function(oe){oe?_e(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(oe){q!==oe&&!R&&(i.depthMask(oe),q=oe)},setFunc:function(oe){if(J&&(oe=rf[oe]),he!==oe){switch(oe){case Ra:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=oe}},setLocked:function(oe){R=oe},setClear:function(oe){ae!==oe&&(ae=oe,J&&(oe=1-oe),i.clearDepth(oe))},reset:function(){R=!1,q=null,he=null,ae=null,J=!1}}}function s(){let R=!1,J=null,q=null,he=null,ae=null,oe=null,Ie=null,Ze=null,re=null;return{setTest:function(Ne){R||(Ne?_e(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!R&&(i.stencilMask(Ne),J=Ne)},setFunc:function(Ne,Ye,ve){(q!==Ne||he!==Ye||ae!==ve)&&(i.stencilFunc(Ne,Ye,ve),q=Ne,he=Ye,ae=ve)},setOp:function(Ne,Ye,ve){(oe!==Ne||Ie!==Ye||Ze!==ve)&&(i.stencilOp(Ne,Ye,ve),oe=Ne,Ie=Ye,Ze=ve)},setLocked:function(Ne){R=Ne},setClear:function(Ne){re!==Ne&&(i.clearStencil(Ne),re=Ne)},reset:function(){R=!1,J=null,q=null,he=null,ae=null,oe=null,Ie=null,Ze=null,re=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let f={},u={},h={},d=new WeakMap,_=[],v=null,p=!1,m=null,S=null,T=null,E=null,A=null,w=null,g=null,y=new ft(0,0,0),U=0,P=!1,D=null,F=null,G=null,C=null,k=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=j>=2);let Q=null,ee={};const we=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Z=new Bt().fromArray(we),fe=new Bt().fromArray(ze);function Te(R,J,q,he){const ae=new Uint8Array(4),oe=i.createTexture();i.bindTexture(R,oe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<q;Ie++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(J+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return oe}const Ae={};Ae[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Ns),Pt(!1),gt(sl),_e(i.CULL_FACE),kt(Ui);function _e(R){f[R]!==!0&&(i.enable(R),f[R]=!0)}function ke(R){f[R]!==!1&&(i.disable(R),f[R]=!1)}function wt(R,J){return h[R]!==J?(i.bindFramebuffer(R,J),h[R]=J,R===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),R===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ue(R,J){let q=_,he=!1;if(R){q=d.get(J),q===void 0&&(q=[],d.set(J,q));const ae=R.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ie=ae.length;oe<Ie;oe++)q[oe]=i.COLOR_ATTACHMENT0+oe;q.length=ae.length,he=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,he=!0);he&&i.drawBuffers(q)}function qe(R){return v!==R?(i.useProgram(R),v=R,!0):!1}const lt={[as]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};lt[Rh]=i.MIN,lt[Ch]=i.MAX;const et={[Ph]:i.ZERO,[Lh]:i.ONE,[Dh]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Fh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[zh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(R,J,q,he,ae,oe,Ie,Ze,re,Ne){if(R===Ui){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),R!==wh){if(R!==m||Ne!==P){if((S!==as||A!==as)&&(i.blendEquation(i.FUNC_ADD),S=as,A=as),Ne)switch(R){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Aa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",R);break}else switch(R){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Aa:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",R);break}T=null,E=null,w=null,g=null,y.set(0,0,0),U=0,m=R,P=Ne}return}ae=ae||J,oe=oe||q,Ie=Ie||he,(J!==S||ae!==A)&&(i.blendEquationSeparate(lt[J],lt[ae]),S=J,A=ae),(q!==T||he!==E||oe!==w||Ie!==g)&&(i.blendFuncSeparate(et[q],et[he],et[oe],et[Ie]),T=q,E=he,w=oe,g=Ie),(Ze.equals(y)===!1||re!==U)&&(i.blendColor(Ze.r,Ze.g,Ze.b,re),y.copy(Ze),U=re),m=R,P=!1}function Ct(R,J){R.side===ln?ke(i.CULL_FACE):_e(i.CULL_FACE);let q=R.side===un;J&&(q=!q),Pt(q),R.blending===Is&&R.transparent===!1?kt(Ui):kt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);const he=R.stencilWrite;o.setTest(he),he&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Tt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(R){D!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),D=R)}function gt(R){R!==yh?(_e(i.CULL_FACE),R!==F&&(R===sl?i.cullFace(i.BACK):R===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),F=R}function $t(R){R!==G&&(z&&i.lineWidth(R),G=R)}function Tt(R,J,q){R?(_e(i.POLYGON_OFFSET_FILL),(C!==J||k!==q)&&(C=J,k=q,a.getReversed()&&(J=-J,q=-q),i.polygonOffset(J,q))):ke(i.POLYGON_OFFSET_FILL)}function hn(R){R?_e(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function sn(R){R===void 0&&(R=i.TEXTURE0+X-1),Q!==R&&(i.activeTexture(R),Q=R)}function Jt(R,J,q){q===void 0&&(Q===null?q=i.TEXTURE0+X-1:q=Q);let he=ee[q];he===void 0&&(he={type:void 0,texture:void 0},ee[q]=he),(he.type!==R||he.texture!==J)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(R,J||Ae[R]),he.type=R,he.texture=J)}function I(){const R=ee[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function rn(){try{i.compressedTexImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function xt(){try{i.texSubImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function ge(){try{i.texSubImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function ye(){try{i.texStorage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function b(){try{i.texStorage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){ct("WebGLState:",R)}}function N(){try{i.texImage3D(...arguments)}catch(R){ct("WebGLState:",R)}}function te(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function Y(R,J){u[R]!==J&&(i.pixelStorei(R,J),u[R]=J)}function se(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function le(R){fe.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),fe.copy(R))}function K(R,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let he=q.get(R);he===void 0&&(he=i.getUniformBlockIndex(J,R.name),i.uniformBlockBinding(J,he,he),q.set(R,he))}function $(R,J,q){const ae=c.get(J).get(R);l[ae]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,q),l[ae]=q)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},Q=null,ee={},h={},l={},d=new WeakMap,_=[],v=null,p=!1,m=null,S=null,T=null,E=null,A=null,w=null,g=null,y=new ft(0,0,0),U=0,P=!1,D=null,F=null,G=null,C=null,k=null,Z.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:ke,bindFramebuffer:wt,drawBuffers:Ue,useProgram:qe,setBlending:kt,setMaterial:Ct,setFlipSided:Pt,setCullFace:gt,setLineWidth:$t,setPolygonOffset:Tt,setScissorTest:hn,activeTexture:sn,bindTexture:Jt,unbindTexture:I,compressedTexImage2D:rn,compressedTexImage3D:_t,texImage2D:x,texImage3D:N,pixelStorei:Y,getParameter:te,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:ye,texStorage3D:b,texSubImage2D:xt,texSubImage3D:ge,compressedTexSubImage2D:ne,compressedTexSubImage3D:ie,scissor:se,viewport:le,reset:ce}}function Am(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,f=new WeakMap,u=new Set;let h;const d=new WeakMap,_=new Set,v=new FinalizationRegistry(b=>_.delete(b));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return p?new OffscreenCanvas(b,x):Bs("canvas")}function S(b,x,N){let te=1;const Y=ye(b);if((Y.width>N||Y.height>N)&&(te=N/Math.max(Y.width,Y.height)),te<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const se=Math.floor(te*Y.width),le=Math.floor(te*Y.height);h===void 0&&(h=m(se,le));const K=x?m(se,le):h;return K.width=se,K.height=le,K.getContext("2d").drawImage(b,0,0,se,le),He("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+se+"x"+le+")."),K}else return"data"in b&&He("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function T(b){return b.generateMipmaps}function E(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,x,N,te,Y,se=!1){if(b!==null){if(i[b]!==void 0)return i[b];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;te&&(le=e.get("EXT_texture_norm16"),le||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8),N===i.UNSIGNED_SHORT&&le&&(K=le.R16_EXT),N===i.SHORT&&le&&(K=le.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),x===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8),N===i.UNSIGNED_SHORT&&le&&(K=le.RG16_EXT),N===i.SHORT&&le&&(K=le.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&le&&(K=le.RGB16_EXT),N===i.SHORT&&le&&(K=le.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){const $=se?Cr:rt.getTransfer(Y);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=$===pt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&le&&(K=le.RGBA16_EXT),N===i.SHORT&&le&&(K=le.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(b,x){let N;return b?x===null||x===Nn||x===ps?N=i.DEPTH24_STENCIL8:x===Vn?N=i.DEPTH32F_STENCIL8:x===Os&&(N=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===ps?N=i.DEPTH_COMPONENT24:x===Vn?N=i.DEPTH_COMPONENT32F:x===Os&&(N=i.DEPTH_COMPONENT16),N}function y(b,x){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Kt&&b.minFilter!==zt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function U(b){const x=new WeakRef(b);n.get(b).__ref=x,_.add(x),v.register(b,x,x)}function P(b){const x=n.get(b).__ref;x!==void 0&&(_.delete(x),v.unregister(x))}function D(b){G(b.target)}function F(b){C(b.target)}function G(b){b.removeEventListener("dispose",D),P(b),X(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&u.delete(b)}function C(b){b.removeEventListener("dispose",F),P(b),j(b)}function k(){for(const b of _){const x=b.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):G(x))}_.clear(),u.clear()}function X(b){const x=n.get(b);if(x.__webglInit===void 0)return;const N=b.source,te=d.get(N);if(te){const Y=te[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&z(b),Object.keys(te).length===0&&d.delete(N)}n.remove(b)}function z(b){const x=n.get(b);i.deleteTexture(x.__webglTexture);const N=b.source,te=d.get(N);delete te[x.__cacheKey],a.memory.textures--}function j(b){const x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();const N=b.depthTexture;if(N&&N.renderTarget===b&&G(N),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let se=0;se<x.__webglFramebuffer[Y].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[Y][se]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const te=b.textures;for(let Y=0,se=te.length;Y<se;Y++){const le=n.get(te[Y]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(te[Y])}n.remove(b)}let W=0;function Q(){W=0}function ee(){return W}function we(b){W=b}function ze(){const b=W;return b>=s.maxTextures&&He("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,b}function Z(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function fe(b,x){const N=n.get(b);if(b.isVideoTexture&&ne(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){const te=b.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(N,b,x);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function Te(b,x){const N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Ct(N,b,x);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function Ae(b,x){const N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Ct(N,b,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function _e(b,x){const N=n.get(b);if(b.version>0&&N.__version!==b.version){Pt(N,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const ke={[Na]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},wt={[Kt]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Ue={[Zh]:i.NEVER,[Fc]:i.ALWAYS,[$h]:i.LESS,[Uc]:i.LEQUAL,[Jh]:i.EQUAL,[Nc]:i.GEQUAL,[Qh]:i.GREATER,[jh]:i.NOTEQUAL};function qe(b,x){if(x.type===Vn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===zt||x.magFilter===Yr||x.magFilter===Ys||x.magFilter===Ln||x.minFilter===zt||x.minFilter===Yr||x.minFilter===Ys||x.minFilter===Ln)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ke[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ke[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ke[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,wt[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,wt[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ue[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Kt||x.minFilter!==Ys&&x.minFilter!==Ln||x.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function lt(b,x){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",D),U(x));const te=x.source;let Y=d.get(te);Y===void 0&&(Y={},d.set(te,Y));const se=Z(x);if(se!==b.__cacheKey){Y[se]===void 0&&(Y[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Y[se].usedTimes++;const le=Y[b.__cacheKey];le!==void 0&&(Y[b.__cacheKey].usedTimes--,le.usedTimes===0&&z(x)),b.__cacheKey=se,b.__webglTexture=Y[se].texture}return N}function et(b,x,N){return Math.floor(Math.floor(b/N)/x)}function kt(b,x,N,te){const se=b.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,te,x.data);else{se.sort((R,J)=>R.start-J.start);let le=0;for(let R=1;R<se.length;R++){const J=se[le],q=se[R],he=J.start+J.count,ae=et(q.start,x.width,4),oe=et(J.start,x.width,4);q.start<=he+1&&ae===oe&&et(q.start+q.count-1,x.width,4)===ae?J.count=Math.max(J.count,q.start+q.count-J.start):(++le,se[le]=q)}se.length=le+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,J=se.length;R<J;R++){const q=se[R],he=Math.floor(q.start/4),ae=Math.ceil(q.count/4),oe=he%x.width,Ie=Math.floor(he/x.width),Ze=ae,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,oe,Ie,Ze,re,N,te,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Ct(b,x,N){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);const Y=lt(b,x),se=x.source;t.bindTexture(te,b.__webglTexture,i.TEXTURE0+N);const le=n.get(se);if(se.version!==le.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const re=rt.getPrimaries(rt.workingColorSpace),Ne=x.colorSpace===gi?null:rt.getPrimaries(x.colorSpace),Ye=x.colorSpace===gi||re===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=S(x.image,!1,s.maxTextureSize);$=ie(x,$);const ce=r.convert(x.format,x.colorSpace),R=r.convert(x.type);let J=w(x.internalFormat,ce,R,x.normalized,x.colorSpace,x.isVideoTexture);qe(te,x);let q;const he=x.mipmaps,ae=x.isVideoTexture!==!0,oe=le.__version===void 0||Y===!0,Ie=se.dataReady,Ze=y(x,$);if(x.isDepthTexture)J=g(x.format===vi,x.type),oe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,ce,R,null));else if(x.isDataTexture)if(he.length>0){ae&&oe&&t.texStorage2D(i.TEXTURE_2D,Ze,J,he[0].width,he[0].height);for(let re=0,Ne=he.length;re<Ne;re++)q=he[re],ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,ce,R,q.data):t.texImage2D(i.TEXTURE_2D,re,J,q.width,q.height,0,ce,R,q.data);x.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(i.TEXTURE_2D,Ze,J,$.width,$.height),Ie&&kt(x,$,ce,R)):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,ce,R,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,J,he[0].width,he[0].height,$.depth);for(let re=0,Ne=he.length;re<Ne;re++)if(q=he[re],x.format!==Wn)if(ce!==null)if(ae){if(Ie)if(x.layerUpdates.size>0){const Ye=Dl(q.width,q.height,x.format,x.type);for(const ve of x.layerUpdates){const ut=q.data.subarray(ve*Ye/q.data.BYTES_PER_ELEMENT,(ve+1)*Ye/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ve,q.width,q.height,1,ce,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,$.depth,ce,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,J,q.width,q.height,$.depth,0,q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,$.depth,ce,R,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,J,q.width,q.height,$.depth,0,ce,R,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(i.TEXTURE_2D,Ze,J,he[0].width,he[0].height);for(let re=0,Ne=he.length;re<Ne;re++)q=he[re],x.format!==Wn?ce!==null?ae?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(i.TEXTURE_2D,re,J,q.width,q.height,0,q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,q.width,q.height,ce,R,q.data):t.texImage2D(i.TEXTURE_2D,re,J,q.width,q.height,0,ce,R,q.data)}else if(x.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,J,$.width,$.height,$.depth),Ie)if(x.layerUpdates.size>0){const re=Dl($.width,$.height,x.format,x.type);for(const Ne of x.layerUpdates){const Ye=$.data.subarray(Ne*re/$.data.BYTES_PER_ELEMENT,(Ne+1)*re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,$.width,$.height,1,ce,R,Ye)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ce,R,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,ce,R,$.data);else if(x.isData3DTexture)ae?(oe&&t.texStorage3D(i.TEXTURE_3D,Ze,J,$.width,$.height,$.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ce,R,$.data)):t.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,ce,R,$.data);else if(x.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(i.TEXTURE_2D,Ze,J,$.width,$.height);else{let re=$.width,Ne=$.height;for(let Ye=0;Ye<Ze;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,J,re,Ne,0,ce,R,null),re>>=1,Ne>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),$.parentNode!==re){re.appendChild($),u.add(x),re.onpaint=Ne=>{const Ye=Ne.changedElements;for(const ve of u)Ye.includes(ve.image)&&(ve.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const Ye=i.RGBA,ve=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,ve,ut,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&oe){const re=ye(he[0]);t.texStorage2D(i.TEXTURE_2D,Ze,J,re.width,re.height)}for(let re=0,Ne=he.length;re<Ne;re++)q=he[re],ae?Ie&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,R,q):t.texImage2D(i.TEXTURE_2D,re,J,ce,R,q);x.generateMipmaps=!1}else if(ae){if(oe){const re=ye($);t.texStorage2D(i.TEXTURE_2D,Ze,J,re.width,re.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,R,$)}else t.texImage2D(i.TEXTURE_2D,0,J,ce,R,$);T(x)&&x.mipmapsAutoUpdate===!0&&E(te),le.__version=se.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Pt(b,x,N){if(x.image.length!==6)return;const te=lt(b,x),Y=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);const se=n.get(Y);if(Y.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+N);const le=rt.getPrimaries(rt.workingColorSpace),K=x.colorSpace===gi?null:rt.getPrimaries(x.colorSpace),$=x.colorSpace===gi||le===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const ce=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,J=[];for(let ve=0;ve<6;ve++)!ce&&!R?J[ve]=S(x.image[ve],!0,s.maxCubemapSize):J[ve]=R?x.image[ve].image:x.image[ve],J[ve]=ie(x,J[ve]);const q=J[0],he=r.convert(x.format,x.colorSpace),ae=r.convert(x.type);let oe=w(x.internalFormat,he,ae,x.normalized,x.colorSpace);const Ie=x.isVideoTexture!==!0,Ze=se.__version===void 0||te===!0,re=Y.dataReady;let Ne=y(x,q);qe(i.TEXTURE_CUBE_MAP,x);let Ye;if(x.isDepthTexture){if(oe=g(x.format===vi,x.type),Ze)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,q.width,q.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,oe,q.width,q.height,0,he,ae,null)}else if(ce){Ie&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,oe,q.width,q.height);for(let ve=0;ve<6;ve++){Ye=J[ve].mipmaps;for(let ut=0;ut<Ye.length;ut++){const Vt=Ye[ut];x.format!==Wn?he!==null?Ie?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,0,0,Vt.width,Vt.height,he,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,oe,Vt.width,Vt.height,0,Vt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,0,0,Vt.width,Vt.height,he,ae,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,oe,Vt.width,Vt.height,0,he,ae,Vt.data)}}}else{if(Ye=x.mipmaps,Ie&&Ze){Ye.length>0&&Ne++;const ve=ye(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,oe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(R){Ie?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,J[ve].width,J[ve].height,he,ae,J[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,oe,J[ve].width,J[ve].height,0,he,ae,J[ve].data);for(let ut=0;ut<Ye.length;ut++){const si=Ye[ut].image[ve].image;Ie?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,0,0,si.width,si.height,he,ae,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,oe,si.width,si.height,0,he,ae,si.data)}}else{Ie?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,he,ae,J[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,oe,he,ae,J[ve]);for(let ut=0;ut<Ye.length;ut++){const Vt=Ye[ut];Ie?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,0,0,he,ae,Vt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,oe,he,ae,Vt.image[ve])}}}T(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),se.__version=Y.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function gt(b,x,N,te,Y,se){const le=r.convert(N.format,N.colorSpace),K=r.convert(N.type),$=w(N.internalFormat,le,K,N.normalized,N.colorSpace),ce=n.get(x),R=n.get(N);if(R.__renderTarget=x,!ce.__hasExternalTextures){const J=Math.max(1,x.width>>se),q=Math.max(1,x.height>>se);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,se,$,J,q,x.depth,0,le,K,null):t.texImage2D(Y,se,$,J,q,0,le,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Y,R.__webglTexture,0,xt(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Y,R.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(b,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){const te=x.depthTexture,Y=te&&te.isDepthTexture?te.type:null,se=g(x.stencilBuffer,Y),le=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(x),se,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,b)}else{const te=x.textures;for(let Y=0;Y<te.length;Y++){const se=te[Y],le=r.convert(se.format,se.colorSpace),K=r.convert(se.type),$=w(se.internalFormat,le,K,se.normalized,se.colorSpace);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(x),$,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(b,x,N){const te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=n.get(x.depthTexture);Y.__renderTarget=x;const se=te?x.depthTexture.image[0]:x.depthTexture.image;(!Y.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),te?_e(x.depthTexture,0):fe(x.depthTexture,0);const le=Y.__webglTexture,K=xt(x),$=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ce=x.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Mi)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,le,0);else if(x.depthTexture.format===vi)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,$,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,$,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(b){const x=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const te=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){const Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",Y)};te.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=te}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let te=0;te<6;te++)Tt(x.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?Tt(x.__webglFramebuffer[0],b,0):Tt(x.__webglFramebuffer,b,0);else if(N){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),$t(x.__webglDepthbuffer[te],b,!1);else{const Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,se)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),$t(x.__webglDepthbuffer,b,!1);else{const Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(b,x,N){const te=n.get(b);x!==void 0&&gt(te.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&hn(b)}function Jt(b){const x=b.texture,N=n.get(b),te=n.get(x);b.addEventListener("dispose",F),U(b);const Y=b.textures,se=b.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),se){N.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){N.__webglFramebuffer[K]=[];for(let $=0;$<x.mipmaps.length;$++)N.__webglFramebuffer[K][$]=i.createFramebuffer()}else N.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){N.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)N.__webglFramebuffer[K]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(le)for(let K=0,$=Y.length;K<$;K++){const ce=n.get(Y[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ge(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let K=0;K<Y.length;K++){const $=Y[K];N.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[K]);const ce=r.convert($.format,$.colorSpace),R=r.convert($.type),J=w($.internalFormat,ce,R,$.normalized,$.colorSpace,b.isXRRenderTarget===!0),q=xt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,N.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),qe(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)gt(N.__webglFramebuffer[K][$],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else gt(N.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(le){for(let K=0,$=Y.length;K<$;K++){const ce=Y[K],R=n.get(ce);let J=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,R.__webglTexture),qe(J,ce),gt(N.__webglFramebuffer,b,ce,i.COLOR_ATTACHMENT0+K,J,0),T(ce)&&E(J)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(K=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),qe(K,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)gt(N.__webglFramebuffer[$],b,x,i.COLOR_ATTACHMENT0,K,$);else gt(N.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,K,0);T(x)?E(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&hn(b)}function I(b){const x=b.textures;for(let N=0,te=x.length;N<te;N++){const Y=x[N];if(T(Y)&&Y.mipmapsAutoUpdate===!0){const se=A(b),le=n.get(Y).__webglTexture;t.bindTexture(se,le),E(se),t.unbindTexture()}}}const rn=[];function _t(b){if(b.samples>0){if(ge(b)===!1){const x=b.textures,N=b.width,te=b.height;let Y=i.COLOR_BUFFER_BIT;const se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(b),K=x.length>1;if(K)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const R=n.get(x[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,N,te,0,0,N,te,Y,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+ce),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&rn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);const R=n.get(x[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function xt(b){return Math.min(s.maxSamples,b.samples)}function ge(b){const x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ne(b){const x=a.render.frame;f.get(b)!==x&&(f.set(b,x),b.update())}function ie(b,x){const N=b.colorSpace,te=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Rr&&N!==gi&&(rt.getTransfer(N)===pt?(te!==Wn||Y!==bn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",N)),x}function ye(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=we,this.setTexture2D=fe,this.setTexture2DArray=Te,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=sn,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ge,this.dispose=k}function Rm(i,e){function t(n,s=gi){let r;const a=rt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===Wn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===xr||n===Mr||n===Sr||n===yr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===Tr||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===Ka||n===Za||n===$a||n===Ja||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===fo||n===Ar||n===uo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Cm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pm=`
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

}`;class Lm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qt({vertexShader:Cm,fragmentShader:Pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dm extends Gi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,_=null;const v=typeof XRWebGLBinding<"u",p=new Lm,m={},S=t.getContextAttributes();let T=null,E=null;const A=[],w=[],g=new je;let y=null,U=null;const P=new gn;P.viewport=new Bt;const D=new gn;D.viewport=new Bt;const F=[P,D],G=new Vf;let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=A[Z];return fe===void 0&&(fe=new na,A[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=A[Z];return fe===void 0&&(fe=new na,A[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=A[Z];return fe===void 0&&(fe=new na,A[Z]=fe),fe.getHandSpace()};function X(Z){const fe=w.indexOf(Z.inputSource);if(fe===-1)return;const Te=A[fe];Te!==void 0&&(Te.update(Z.inputSource,Z.frame,c||a),Te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){const fe=w[Z];fe!==null&&(w[Z]=null,A[Z].disconnect(fe))}C=null,k=null,p.reset();for(const Z in m)delete m[Z];if(e.setRenderTarget(T),d=null,h=null,u=null,s=null,E=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),U!==null){const Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ae=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=S.stencil?vi:Mi,Ae=S.stencil?ps:Nn);const ke={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ke),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new fn(h.textureWidth,h.textureHeight,{format:Wn,type:bn,depthTexture:new ki(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new fn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Z){for(let fe=0;fe<Z.removed.length;fe++){const Te=Z.removed[fe],Ae=w.indexOf(Te);Ae>=0&&(w[Ae]=null,A[Ae].disconnect(Te))}for(let fe=0;fe<Z.added.length;fe++){const Te=Z.added[fe];let Ae=w.indexOf(Te);if(Ae===-1){for(let ke=0;ke<A.length;ke++)if(ke>=w.length){w.push(Te),Ae=ke;break}else if(w[ke]===null){w[ke]=Te,Ae=ke;break}if(Ae===-1)break}const _e=A[Ae];_e&&_e.connect(Te)}}function W(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let fe=Z.near,Te=Z.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),G.near=D.near=P.near=fe,G.far=D.far=P.far=Te,(C!==G.near||k!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,k=G.far),G.layers.mask=Z.layers.mask|6,P.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;const Ae=Z.parent,_e=G.cameras;W(G,Ae);for(let ke=0;ke<_e.length;ke++)W(_e[ke],Ae);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,G,Ae)};function Q(Z,fe,Te){Te===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Te.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=po*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Z){return m[Z]};let ee=null;function we(Z,fe){if(f=fe.getViewerPose(c||a),_=fe,f!==null){const Te=f.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Ae=!1;Te.length!==G.cameras.length&&(G.cameras.length=0,Ae=!0);for(let Ue=0;Ue<Te.length;Ue++){const qe=Te[Ue];let lt=null;if(d!==null)lt=d.getViewport(qe);else{const kt=u.getViewSubImage(h,qe);lt=kt.viewport,Ue===0&&(e.setRenderTargetTextures(E,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(E))}let et=F[Ue];et===void 0&&(et=new gn,et.layers.enable(Ue),et.viewport=new Bt,F[Ue]=et),et.matrix.fromArray(qe.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(qe.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(lt.x,lt.y,lt.width,lt.height),Ue===0&&(G.matrix.copy(et.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ae===!0&&G.cameras.push(et)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Ue=u.getDepthInformation(Te[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ue=0;Ue<Te.length;Ue++){const qe=Te[Ue].camera;if(qe){let lt=m[qe];lt||(lt=new Xc,m[qe]=lt);const et=u.getCameraImage(qe);lt.sourceTexture=et}}}}for(let Te=0;Te<A.length;Te++){const Ae=w[Te],_e=A[Te];Ae!==null&&_e!==void 0&&_e.update(Ae,fe,c||a)}ee&&ee(Z,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}const ze=new $c;ze.setAnimationLoop(we),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}}const Im=new St,ah=new We;ah.set(-1,0,0,0,1,0,0,0,1);function Um(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),T=S.envMap,E=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ah),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nm(i,e,t,n){let s={},r={};function a(S,T){const E=T.program;n.uniformBlockBinding(S,E,s[S.id])}function o(S,T){let E=s[S.id];E===void 0&&(_(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",p));const A=T.program;n.updateUBOMapping(S,A);const w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){const T=i.createBuffer(),E=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){const T=s[S.id],E=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,g=E.length;w<g;w++){const y=E[w];if(Array.isArray(y))for(let U=0,P=y.length;U<P;U++)f(y[U],w,U,A);else f(y,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,T,E,A){if(h(S,T,E,A)===!0){const w=S.__offset,g=S.value;if(Array.isArray(g)){let y=0;for(let U=0;U<g.length;U++){const P=g[U],D=v(P,!0);u(P,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function u(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function h(S,T,E,A){const w=S.value,g=T+"_"+E;if(Array.isArray(w)){A[g]===void 0&&(A[g]=[]);const y=A[g];let U=!1;for(let P=0;P<w.length;P++)d(w[P],y,P)===!0&&(U=!0);return U}return d(w,A,g)}function d(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{const A=T[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){const T=S.uniforms;let E=0;const A=16;for(let g=0,y=T.length;g<y;g++){const U=Array.isArray(T[g])?T[g]:[T[g]];for(let P=0,D=U.length;P<D;P++){const F=U[P],G=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(T[g])||Array.isArray(F.value);let k=E;for(let z=0,j=G.length;z<j;z++){const W=G[z],Q=v(W,C),ee=E%A,we=ee%Q.boundary,ze=ee+we;E+=we,ze!==0&&A-ze<Q.storage&&(E+=A-ze),z===0&&(k=E),E+=Q.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((E-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}const w=E%A;return w>0&&(E+=A-w),S.__size=E,S.__cache={},this}function v(S,T){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):He("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(S){const T=S.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}const Fm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function Om(){return On===null&&(On=new Bo(Fm,16,16,ni,qn),On.name="DFG_LUT",On.minFilter=zt,On.magFilter=zt,On.wrapS=jn,On.wrapT=jn,On.generateMipmaps=!1,On.needsUpdate=!0),On}class Bm{constructor(e={}){const{canvas:t=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const v=d,p=new Set([Uo,Io,Do]),m=new Set([bn,Nn,Os,ps,Co,Po]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let A=null,w=null;const g=[],y=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let D=!1,F=null,G=null,C=null,k=null;this._outputColorSpace=yn;let X=0,z=0,j=null,W=-1,Q=null;const ee=new Bt,we=new Bt;let ze=null;const Z=new ft(0);let fe=0,Te=t.width,Ae=t.height,_e=1,ke=null,wt=null;const Ue=new Bt(0,0,Te,Ae),qe=new Bt(0,0,Te,Ae);let lt=!1;const et=new zs,kt=new zo;let Ct=!1,Pt=!1;const gt=new St,$t=new H,Tt=new Bt,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let sn=!1;function Jt(){return j===null?_e:1}let I=n;function rn(M,L){return t.getContext(M,L)}let _t,xt,ge,ne,ie,ye,b,x,N,te,Y,se,le,K,$,ce,R,J,q,he,ae,oe,Ie;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ao}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),I===null){const L="webgl2";if(I=rn(L,M),I===null)throw rn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ct("WebGLRenderer: "+M.message),M}function Ze(){_t=new Hp(I),_t.init(),ae=new Rm(I,_t),xt=new Pp(I,_t,e,ae),ge=new Tm(I,_t),xt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),G=I.createFramebuffer(),C=I.createFramebuffer(),k=I.createFramebuffer(),ne=new Wp(I),ie=new um,ye=new Am(I,_t,ge,ie,xt,ae,ne),b=new kp(P),x=new qf(I),oe=new Rp(I,x),N=new Gp(I,x,ne,oe),te=new qp(I,N,x,oe,ne),J=new Xp(I,xt,ye),$=new Lp(ie),Y=new fm(P,b,_t,xt,oe,$),se=new Um(P,ie),le=new pm,K=new Mm(_t),R=new Ap(P,b,ge,te,_,l),ce=new wm(P,te,xt),Ie=new Nm(I,ne,xt,ge),q=new Cp(I,_t,ne),he=new Vp(I,_t,ne),ne.programs=Y.programs,P.capabilities=xt,P.extensions=_t,P.properties=ie,P.renderLists=le,P.shadowMap=ce,P.state=ge,P.info=ne}v!==bn&&(U=new Kp(v,t.width,t.height,o,s,r));const re=new Dm(P,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=_t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=_t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(M){M!==void 0&&(_e=M,this.setSize(Te,Ae,!1))},this.getSize=function(M){return M.set(Te,Ae)},this.setSize=function(M,L,V=!0){if(re.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=M,Ae=L,t.width=Math.floor(M*_e),t.height=Math.floor(L*_e),V===!0&&(t.style.width=M+"px",t.style.height=L+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Te*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(M,L,V){Te=M,Ae=L,_e=V,t.width=Math.floor(M*V),t.height=Math.floor(L*V),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(v===bn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ee)},this.getViewport=function(M){return M.copy(Ue)},this.setViewport=function(M,L,V,O){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,L,V,O),ge.viewport(ee.copy(Ue).multiplyScalar(Jt()).round())},this.getScissor=function(M){return M.copy(qe)},this.setScissor=function(M,L,V,O){M.isVector4?qe.set(M.x,M.y,M.z,M.w):qe.set(M,L,V,O),ge.scissor(we.copy(qe).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(M){ge.setScissorTest(lt=M)},this.setOpaqueSort=function(M){ke=M},this.setTransparentSort=function(M){wt=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let O=0;if(M){let B=!1;if(j!==null){const pe=j.texture.format;B=p.has(pe)}if(B){const pe=j.texture.type,Re=m.has(pe),ue=R.getClearColor(),Me=R.getClearAlpha(),Le=ue.r,Ge=ue.g,tt=ue.b;Re?(S[0]=Le,S[1]=Ge,S[2]=tt,S[3]=Me,I.clearBufferuiv(I.COLOR,0,S)):(T[0]=Le,T[1]=Ge,T[2]=tt,T[3]=Me,I.clearBufferiv(I.COLOR,0,T))}else O|=I.COLOR_BUFFER_BIT}L&&(O|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&I.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),R.dispose(),le.dispose(),K.dispose(),ye.dispose(),ie.dispose(),b.dispose(),te.dispose(),N.dispose(),oe.dispose(),Ie.dispose(),Y.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ko),re.removeEventListener("sessionend",Zo),yi.stop()};function Ne(M){M.preventDefault(),hl("WebGLRenderer: Context Lost."),D=!0}function Ye(){hl("WebGLRenderer: Context Restored."),D=!1;const M=ne.autoReset,L=ce.enabled,V=ce.autoUpdate,O=ce.needsUpdate,B=ce.type;Ze(),ne.autoReset=M,ce.enabled=L,ce.autoUpdate=V,ce.needsUpdate=O,ce.type=B}function ve(M){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ut(M){const L=M.target;L.removeEventListener("dispose",ut),Vt(L)}function Vt(M){si(M),ie.remove(M)}function si(M){const L=ie.get(M).programs;L!==void 0&&(L.forEach(function(V){Y.releaseProgram(V)}),M.isShaderMaterial&&Y.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,V,O,B,pe){L===null&&(L=hn);const Re=B.isMesh&&B.matrixWorld.determinantAffine()<0,ue=xh(M,L,V,O,B);ge.setMaterial(O,Re);let Me=V.index,Le=1;if(O.wireframe===!0){if(Me=N.getWireframeAttribute(V),Me===void 0)return;Le=2}const Ge=V.drawRange,tt=V.attributes.position;let Ce=Ge.start*Le,nt=(Ge.start+Ge.count)*Le;pe!==null&&(Ce=Math.max(Ce,pe.start*Le),nt=Math.min(nt,(pe.start+pe.count)*Le)),Me!==null?(Ce=Math.max(Ce,0),nt=Math.min(nt,Me.count)):tt!=null&&(Ce=Math.max(Ce,0),nt=Math.min(nt,tt.count));const Nt=nt-Ce;if(Nt<0||Nt===1/0)return;oe.setup(B,O,ue,V,Me);let Mt,vt=q;if(Me!==null&&(Mt=x.get(Me),vt=he,vt.setIndex(Mt)),B.isMesh)O.wireframe===!0?(ge.setLineWidth(O.wireframeLinewidth*Jt()),vt.setMode(I.LINES)):vt.setMode(I.TRIANGLES);else if(B.isLine){let Qt=O.linewidth;Qt===void 0&&(Qt=1),ge.setLineWidth(Qt*Jt()),B.isLineSegments?vt.setMode(I.LINES):B.isLineLoop?vt.setMode(I.LINE_LOOP):vt.setMode(I.LINE_STRIP)}else B.isPoints?vt.setMode(I.POINTS):B.isSprite&&vt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Qt=B._multiDrawStarts,Pe=B._multiDrawCounts,an=B._multiDrawCount,ht=Me?x.get(Me).bytesPerElement:1,Ei=ie.get(O).currentProgram.getUniforms();for(let jt=0;jt<an;jt++)Ei.setValue(I,"_gl_DrawID",jt),vt.render(Qt[jt]/ht,Pe[jt])}else if(B.isInstancedMesh)vt.renderInstances(Ce,Nt,B.count);else if(V.isInstancedBufferGeometry){const Qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pe=Math.min(V.instanceCount,Qt);vt.renderInstances(Ce,Nt,Pe)}else vt.render(Ce,Nt)};function Yo(M,L,V,O){F!==null&&M.isNodeMaterial&&F.setObject(O,M),Ct===!0&&$.setState(M,V,!1),M.transparent===!0&&M.side===ln&&M.forceSinglePass===!1?(M.side=un,M.needsUpdate=!0,Ss(M,L,O),M.side=Bi,M.needsUpdate=!0,Ss(M,L,O),M.side=ln):Ss(M,L,O)}this.compile=function(M,L,V=null){V===null&&(V=M),F!==null&&F.renderStart(M,L,V),w=K.get(V),w.init(L),y.push(w),V.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),M!==V&&M.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,Ct=$.init(this.clippingPlanes,Pt),Ct===!0&&$.setGlobalState(this.clippingPlanes,L),F!==null&&ce.render(w.state.shadowsArray,V,L);const O=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const pe=B.material;if(pe)if(Array.isArray(pe))for(let Re=0;Re<pe.length;Re++){const ue=pe[Re];Yo(ue,V,L,B),O.add(ue)}else Yo(pe,V,L,B),O.add(pe)}),w=y.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(M,L,V=null){const O=this.compile(M,L,V);return new Promise(B=>{function pe(){if(O.forEach(function(Re){const Me=ie.get(Re).currentProgram;(Me===void 0||Me.isReady())&&O.delete(Re)}),O.size===0){B(M);return}setTimeout(pe,10)}_t.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Vr=null;function _h(M){Vr&&Vr(M)}function Ko(){yi.stop()}function Zo(){yi.start()}const yi=new $c;yi.setAnimationLoop(_h),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(M){Vr=M,re.setAnimationLoop(M),M===null?yi.stop():yi.start()},re.addEventListener("sessionstart",Ko),re.addEventListener("sessionend",Zo),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(M,L);const V=re.enabled===!0&&re.isPresenting===!0,O=U!==null&&(j===null||V)&&U.begin(P,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,L,j),w=K.get(M,y.length),w.init(L),w.state.textureUnits=ye.getTextureUnits(),y.push(w),gt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?kt.setFromArrayCamera(L):et.setFromProjectionMatrix(gt,Dn,L.reversedDepth),Pt=this.localClippingEnabled,Ct=$.init(this.clippingPlanes,Pt),A=le.get(M,g.length),A.init(),g.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const Re=P.xr.getDepthSensingMesh();Re!==null&&Wr(Re,L,-1/0,P.sortObjects)}Wr(M,L,0,P.sortObjects),A.finish(),F!==null&&F.updateLights(w.state.lightsArray),P.sortObjects===!0&&A.sort(ke,wt),sn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,sn&&R.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&$.beginShadows();const B=w.state.shadowsArray;if(ce.render(B,M,L),Ct===!0&&$.endShadows(),(O&&U.hasRenderPass())===!1){const Re=A.opaque,ue=A.transmissive;if(w.setupLights(),L.isArrayCamera){const Me=L.cameras;if(ue.length>0)for(let Le=0,Ge=Me.length;Le<Ge;Le++){const tt=Me[Le];Jo(Re,ue,M,tt)}sn&&R.render(M);for(let Le=0,Ge=Me.length;Le<Ge;Le++){const tt=Me[Le];$o(A,M,tt,tt.viewport)}}else ue.length>0&&Jo(Re,ue,M,L),sn&&R.render(M),$o(A,M,L)}j!==null&&z===0&&(ye.updateMultisampleRenderTarget(j),ye.updateRenderTargetMipmap(j)),O&&U.end(P),M.isScene===!0&&M.onAfterRender(P,M,L),oe.resetDefaultState(),W=-1,Q=null,y.pop(),y.length>0?(w=y[y.length-1],ye.setTextureUnits(w.state.textureUnits),Ct===!0&&$.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,F!==null&&F.renderEnd()};function Wr(M,L,V,O){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){const Re=L.isArrayCamera?kt:et;if(!M.frustumCulled||M.intersectsFrustum(Re)){O&&Tt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(gt);const ue=te.update(M),Me=M.material;Me.visible&&A.push(M,ue,Me,V,Tt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){const Re=L.isArrayCamera?kt:et;if(!M.frustumCulled||M.intersectsFrustum(Re)){const ue=te.update(M),Me=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Tt.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Tt.copy(ue.boundingSphere.center)),Tt.applyMatrix4(M.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){const Le=ue.groups;for(let Ge=0,tt=Le.length;Ge<tt;Ge++){const Ce=Le[Ge],nt=Me[Ce.materialIndex];nt&&nt.visible&&A.push(M,ue,nt,V,Tt.z,Ce,L)}}else Me.visible&&A.push(M,ue,Me,V,Tt.z,null,L)}}}const pe=M.children;for(let Re=0,ue=pe.length;Re<ue;Re++)Wr(pe[Re],L,V,O)}function $o(M,L,V,O){const{opaque:B,transmissive:pe,transparent:Re}=M;w.setupLightsView(V),Ct===!0&&$.setGlobalState(P.clippingPlanes,V),O&&ge.viewport(ee.copy(O)),B.length>0&&Xs(B,L,V),pe.length>0&&Xs(pe,L,V),Re.length>0&&Xs(Re,L,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Jo(M,L,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){const Ce=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new fn(1,1,{generateMipmaps:!0,type:Ce?qn:bn,minFilter:Ln,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const pe=w.state.transmissionRenderTarget[O.id],Re=O.viewport||ee;pe.setSize(Re.z*P.transmissionResolutionScale,Re.w*P.transmissionResolutionScale);const ue=P.getRenderTarget(),Me=P.getActiveCubeFace(),Le=P.getActiveMipmapLevel();P.setRenderTarget(pe),P.getClearColor(Z),fe=P.getClearAlpha(),fe<1&&P.setClearColor(16777215,.5),P.clear(),sn&&R.render(V);const Ge=P.toneMapping;P.toneMapping=ei;const tt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),Ct===!0&&$.setGlobalState(P.clippingPlanes,O),Xs(M,V,O),ye.updateMultisampleRenderTarget(pe),ye.updateRenderTargetMipmap(pe),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let nt=0,Nt=L.length;nt<Nt;nt++){const Mt=L[nt],{object:vt,geometry:Qt,material:Pe,group:an}=Mt;if(Pe.side===ln&&vt.layers.test(O.layers)){const ht=Pe.side;Pe.side=un,Pe.needsUpdate=!0,Qo(vt,V,O,Qt,Pe,an),Pe.side=ht,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(ye.updateMultisampleRenderTarget(pe),ye.updateRenderTargetMipmap(pe))}P.setRenderTarget(ue,Me,Le),P.setClearColor(Z,fe),tt!==void 0&&(O.viewport=tt),P.toneMapping=Ge}function Xs(M,L,V){const O=L.isScene===!0?L.overrideMaterial:null;for(let B=0,pe=M.length;B<pe;B++){const Re=M[B],{object:ue,geometry:Me,group:Le}=Re;let Ge=Re.material;Ge.allowOverride===!0&&O!==null&&(Ge=O),ue.layers.test(V.layers)&&Qo(ue,L,V,Me,Ge,Le)}}function Qo(M,L,V,O,B,pe){F!==null&&B.isNodeMaterial&&F.setObject(M,B),M.onBeforeRender(P,L,V,O,B,pe),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(P,L,V,O,M,pe),B.transparent===!0&&B.side===ln&&B.forceSinglePass===!1?(B.side=un,B.needsUpdate=!0,P.renderBufferDirect(V,L,O,B,M,pe),B.side=Bi,B.needsUpdate=!0,P.renderBufferDirect(V,L,O,B,M,pe),B.side=ln):P.renderBufferDirect(V,L,O,B,M,pe),M.onAfterRender(P,L,V,O,B,pe)}function jo(M){let L=0;for(const V of M)V.texture!==null&&L++;return L}function Ss(M,L,V){L.isScene!==!0&&(L=hn);const O=ie.get(M),B=w.state.lights,pe=w.state.shadowsArray,Re=B.state.version,ue=Y.getParameters(M,B.state,pe,L,V,w.state.lightProbeGridArray),Me=Y.getProgramCacheKey(ue);let Le=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;const Ge=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=b.get(M.envMap||O.environment,Ge),O.envMapRotation=O.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Le===void 0&&(M.addEventListener("dispose",ut),Le=new Map,O.programs=Le,O.programVariants=new Map);let tt=Le.get(Me);if(tt!==void 0){if(O.currentProgram===tt&&O.lightsStateVersion===Re)return tl(M,ue),tt}else ue.uniforms=Y.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,V,ue),M.onBeforeCompile(ue,P),tt=Y.acquireProgram(ue,Me),Le.set(Me,tt),O.uniforms=ue.uniforms;const Ce=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ce.clippingPlanes=$.uniform),tl(M,ue),O.needsLights=Sh(M),O.lightsStateVersion=Re,O.needsLights&&(Ce.ambientLightColor.value=B.state.ambient,Ce.lightProbe.value=B.state.probe,Ce.sunLights.value=B.state.sun,Ce.sunLightShadows.value=B.state.sunShadow,Ce.directionalLights.value=B.state.directional,Ce.directionalLightShadows.value=B.state.directionalShadow,Ce.spotLights.value=B.state.spot,Ce.spotLightShadows.value=B.state.spotShadow,Ce.rectAreaLights.value=B.state.rectArea,Ce.ltc_1.value=B.state.rectAreaLTC1,Ce.ltc_2.value=B.state.rectAreaLTC2,Ce.pointLights.value=B.state.point,Ce.pointLightShadows.value=B.state.pointShadow,Ce.hemisphereLights.value=B.state.hemi,Ce.sunShadowMatrix.value=B.state.sunShadowMatrix,Ce.sunShadowCascade.value=B.state.sunShadowCascade,Ce.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ce.spotLightMatrix.value=B.state.spotLightMatrix,Ce.spotLightMap.value=B.state.spotLightMap,Ce.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=jo(w.state.lightProbeGridArray),O.currentProgram=tt,O.uniformsList=null,tt}function vh(M,L,V,O,B){const pe=ie.get(M),Re=pe.currentProgram.id+","+O+","+B;let ue=pe.programVariants.get(Re);return ue===void 0?(ue=Ss(M,L,V),pe.programVariants.set(Re,ue)):(pe.currentProgram=ue,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=B),ue}function el(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=br.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function tl(M,L){const V=ie.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function xh(M,L,V,O,B){L.isScene!==!0&&(L=hn),ye.resetTextureUnits();const pe=L.fog,Re=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,ue=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rt.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Le=b.get(O.envMap||Re,Me),Ge=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,tt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ce=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,Nt=!!V.morphAttributes.color;let Mt=ei;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Mt=P.toneMapping);const vt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Qt=vt!==void 0?vt.length:0,Pe=ie.get(O),an=w.state.lights;if(Ct===!0&&(Pt===!0||M!==Q)){const At=M===Q&&O.id===W;$.setState(O,M,At)}let ht=!1,Ei=!1;O.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==an.state.version||B.isBatchedMesh&&Pe.batching===!1||!B.isBatchedMesh&&Pe.batching===!0||B.isBatchedMesh&&Pe.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Pe.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Pe.instancing===!1||!B.isInstancedMesh&&Pe.instancing===!0||B.isSkinnedMesh&&Pe.skinning===!1||!B.isSkinnedMesh&&Pe.skinning===!0||B.isInstancedMesh&&Pe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pe.instancingMorph===!1&&B.morphTexture!==null||Pe.envMap!==Le||O.fog===!0&&Pe.fog!==pe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==$.numPlanes||Pe.numIntersection!==$.numIntersection)||Pe.vertexAlphas!==Ge||Pe.vertexTangents!==tt||Pe.morphTargets!==Ce||Pe.morphNormals!==nt||Pe.morphColors!==Nt||Pe.morphTargetsCount!==Qt||Pe.numLightProbeGrids!==jo(w.state.lightProbeGridArray)?ht=!0:(Pe.outputColorSpace!==ue||Pe.toneMapping!==Mt)&&(Ei=!0):(ht=!0,Pe.__version=O.version);let jt=Pe.currentProgram;(ht===!0||Ei===!0)&&(jt=Ei===!0?vh(O,L,B,ue,Mt):Ss(O,L,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,jt,Pe));let qs=!1,ri=!1,bi=!1;const ot=jt.getUniforms(),Yt=Pe.uniforms;if(ge.useProgram(jt.program)&&(qs=!0,ri=!0,bi=!0),O.id!==W&&(W=O.id,ri=!0),qs||Q!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ot.setValue(I,"projectionMatrix",M.projectionMatrix),ot.setValue(I,"viewMatrix",M.matrixWorldInverse);const Wt=ot.map.cameraPosition;Wt!==void 0&&Wt.setValue(I,$t.setFromMatrixPosition(M.matrixWorld)),xt.logarithmicDepthBuffer&&ot.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ot.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,ri=!0,bi=!0)}if(Pe.needsLights&&(an.state.sunShadowMap.length>0&&ot.setValue(I,"sunShadowMap",an.state.sunShadowMap,ye),an.state.directionalShadowMap.length>0&&ot.setValue(I,"directionalShadowMap",an.state.directionalShadowMap,ye),an.state.spotShadowMap.length>0&&ot.setValue(I,"spotShadowMap",an.state.spotShadowMap,ye),an.state.pointShadowMap.length>0&&ot.setValue(I,"pointShadowMap",an.state.pointShadowMap,ye)),B.isSkinnedMesh){ot.setOptional(I,B,"bindMatrix"),ot.setOptional(I,B,"bindMatrixInverse");const At=B.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ot.setValue(I,"boneTexture",At.boneTexture,ye))}B.isBatchedMesh&&(ot.setOptional(I,B,"batchingTexture"),ot.setValue(I,"batchingTexture",B._matricesTexture,ye),ot.setOptional(I,B,"batchingIdTexture"),ot.setValue(I,"batchingIdTexture",B._indirectTexture,ye),ot.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ot.setValue(I,"batchingColorTexture",B._colorsTexture,ye));const wn=V.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&J.update(B,V,jt),(ri||Pe.receiveShadow!==B.receiveShadow)&&(Pe.receiveShadow=B.receiveShadow,ot.setValue(I,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(Yt.envMapIntensity.value=L.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Om()),ri){if(ot.setValue(I,"toneMappingExposure",P.toneMappingExposure),Pe.needsLights&&Mh(Yt,bi),pe&&O.fog===!0&&se.refreshFogUniforms(Yt,pe),se.refreshMaterialUniforms(Yt,O,_e,Ae,w.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const At=E;let Wt=0;for(const Yn of w.state.lightProbeGridArray)Yn.texture!==null&&(At.textures[Wt]=Yn.texture,At.min[Wt]=Yn.boundingBox.min,At.max[Wt]=Yn.boundingBox.max,At.resolution[Wt]=Yn.resolution,Wt++);for(const Yn in At)At[Yn].length=Wt;Yt.probesSH.value=At.textures,Yt.probesMin.value=At.min,Yt.probesMax.value=At.max,Yt.probesResolution.value=At.resolution}br.upload(I,el(Pe),Yt,ye)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(br.upload(I,el(Pe),Yt,ye),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ot.setValue(I,"center",B.center),ot.setValue(I,"modelViewMatrix",B.modelViewMatrix),ot.setValue(I,"normalMatrix",B.normalMatrix),ot.setValue(I,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){const At=O.uniformsGroups;for(let Wt=0,Yn=At.length;Wt<Yn;Wt++){const il=At[Wt];Ie.update(il,jt),Ie.bind(il,jt)}}return jt}function Mh(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Sh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,L,V){const O=ie.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ie.get(M.texture).__webglTexture=L,ie.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){const V=ie.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){j=M,X=L,z=V;let O=null,B=!1,pe=!1;if(M){const ue=ie.get(M);if(ue.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(I.FRAMEBUFFER,ue.__webglFramebuffer),ee.copy(M.viewport),we.copy(M.scissor),ze=M.scissorTest,ge.viewport(ee),ge.scissor(we),ge.setScissorTest(ze),W=-1;return}else if(ue.__webglFramebuffer===void 0)ye.setupRenderTarget(M);else if(ue.__hasExternalTextures)ye.rebindTextures(M,ie.get(M.texture).__webglTexture,ie.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ge=M.depthTexture;if(ue.__boundDepthTexture!==Ge){if(Ge!==null&&ie.has(Ge)&&(M.width!==Ge.image.width||M.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(M)}}const Me=M.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);const Le=ie.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[L])?O=Le[L][V]:O=Le[L],B=!0):M.samples>0&&ye.useMultisampledRTT(M)===!1?O=ie.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?O=Le[V]:O=Le,ee.copy(M.viewport),we.copy(M.scissor),ze=M.scissorTest}else ee.copy(Ue).multiplyScalar(_e).floor(),we.copy(qe).multiplyScalar(_e).floor(),ze=lt;if(V!==0&&(O=G),ge.bindFramebuffer(I.FRAMEBUFFER,O)&&ge.drawBuffers(M,O),ge.viewport(ee),ge.scissor(we),ge.setScissorTest(ze),B){const ue=ie.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,V)}else if(pe){const ue=L;for(let Me=0;Me<M.textures.length;Me++){const Le=ie.get(M.textures[Me]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Me,Le.__webglTexture,V,ue)}}else if(M!==null&&V!==0){const ue=ie.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ue.__webglTexture,V)}W=-1};function nl(M){const L=ie.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=xt.textureFormatReadable(M.format),L.__typeReadable=xt.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,V,O,B,pe,Re,ue=0){if(!(M&&M.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Re!==void 0&&(Me=Me[Re],Array.isArray(Me)&&(Me=Me[0])),Me){ge.bindFramebuffer(I.FRAMEBUFFER,Me);try{const Le=M.textures[ue],Ge=Le.format,tt=Le.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ue);const Ce=nl(Le);if(Ce.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-O&&V>=0&&V<=M.height-B&&I.readPixels(L,V,O,B,ae.convert(Ge),ae.convert(tt),pe)}finally{const Le=j!==null?ie.get(j).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,O,B,pe,Re,ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Re!==void 0&&(Me=Me[Re],Array.isArray(Me)&&(Me=Me[0])),Me)if(L>=0&&L<=M.width-O&&V>=0&&V<=M.height-B){ge.bindFramebuffer(I.FRAMEBUFFER,Me);const Le=M.textures[ue],Ge=Le.format,tt=Le.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ue);const Ce=nl(Le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),I.readPixels(L,V,O,B,ae.convert(Ge),ae.convert(tt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const Nt=j!==null?ie.get(j).__webglFramebuffer:null;ge.bindFramebuffer(I.FRAMEBUFFER,Nt);const Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sf(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(nt),I.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){const O=Math.pow(2,-V),B=Math.floor(M.image.width*O),pe=Math.floor(M.image.height*O),Re=L!==null?L.x:0,ue=L!==null?L.y:0;ye.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,Re,ue,B,pe),ge.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,O=null,B=0,pe=0){let Re,ue,Me,Le,Ge,tt,Ce,nt,Nt;const Mt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(V!==null)Re=V.max.x-V.min.x,ue=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,Ge=V.min.y,tt=V.isBox3?V.min.z:0;else{const ot=Math.pow(2,-B);Re=Math.floor(Mt.width*ot),ue=Math.floor(Mt.height*ot),M.isDataArrayTexture?Me=Mt.depth:M.isData3DTexture?Me=Math.floor(Mt.depth*ot):Me=1,Le=0,Ge=0,tt=0}O!==null?(Ce=O.x,nt=O.y,Nt=O.z):(Ce=0,nt=0,Nt=0);const vt=ae.convert(L.format),Qt=ae.convert(L.type);let Pe;L.isData3DTexture?(ye.setTexture3D(L,0),Pe=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ye.setTexture2DArray(L,0),Pe=I.TEXTURE_2D_ARRAY):(ye.setTexture2D(L,0),Pe=I.TEXTURE_2D),ge.activeTexture(I.TEXTURE0),ge.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),ge.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ge.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);const an=ge.getParameter(I.UNPACK_ROW_LENGTH),ht=ge.getParameter(I.UNPACK_IMAGE_HEIGHT),Ei=ge.getParameter(I.UNPACK_SKIP_PIXELS),jt=ge.getParameter(I.UNPACK_SKIP_ROWS),qs=ge.getParameter(I.UNPACK_SKIP_IMAGES);ge.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),ge.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),ge.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),ge.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),ge.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);const ri=M.isDataArrayTexture||M.isData3DTexture,bi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const ot=ie.get(M),Yt=ie.get(L),wn=ie.get(ot.__renderTarget),At=ie.get(Yt.__renderTarget);ge.bindFramebuffer(I.READ_FRAMEBUFFER,wn.__webglFramebuffer),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Wt=0;Wt<Me;Wt++)ri&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ie.get(M).__webglTexture,B,tt+Wt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ie.get(L).__webglTexture,pe,Nt+Wt)),I.blitFramebuffer(Le,Ge,Le+Re,Ge+ue,Ce,nt,Ce+Re,nt+ue,I.DEPTH_BUFFER_BIT,I.NEAREST);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||ie.has(M)){const ot=ie.get(M),Yt=ie.get(L);ge.bindFramebuffer(I.READ_FRAMEBUFFER,C),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,k);for(let wn=0;wn<Me;wn++)ri?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.__webglTexture,B,tt+wn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ot.__webglTexture,B),bi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,pe,Nt+wn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,pe),B!==0?I.blitFramebuffer(Le,Ge,Le+Re,Ge+ue,Ce,nt,Ce+Re,nt+ue,I.COLOR_BUFFER_BIT,I.NEAREST):bi?I.copyTexSubImage3D(Pe,pe,Ce,nt,Nt+wn,Le,Ge,Re,ue):I.copyTexSubImage2D(Pe,pe,Ce,nt,Le,Ge,Re,ue);ge.bindFramebuffer(I.READ_FRAMEBUFFER,null),ge.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else bi?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Pe,pe,Ce,nt,Nt,Re,ue,Me,vt,Qt,Mt.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(Pe,pe,Ce,nt,Nt,Re,ue,Me,vt,Mt.data):I.texSubImage3D(Pe,pe,Ce,nt,Nt,Re,ue,Me,vt,Qt,Mt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,Ce,nt,Re,ue,vt,Qt,Mt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,Ce,nt,Mt.width,Mt.height,vt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,pe,Ce,nt,Re,ue,vt,Qt,Mt);ge.pixelStorei(I.UNPACK_ROW_LENGTH,an),ge.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht),ge.pixelStorei(I.UNPACK_SKIP_PIXELS,Ei),ge.pixelStorei(I.UNPACK_SKIP_ROWS,jt),ge.pixelStorei(I.UNPACK_SKIP_IMAGES,qs),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&I.generateMipmap(Pe),ge.unbindTexture()},this.initRenderTarget=function(M){ie.get(M).__webglFramebuffer===void 0&&ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ye.setTextureCube(M,0):M.isData3DTexture?ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ye.setTexture2DArray(M,0):ye.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){X=0,z=0,j=null,ge.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}const Qe={floor:1,wall:2,ceiling:3,concrete:4,terrazzo:5,print:6,lamp:7,steel:8,track:9,edge:10,warning:11,glass:12,tread:13,board:14,pillar:15,header:16,upper:17,cab:18,aluminium:19},it=(i,e=1)=>({kind:i,tone:e}),zm=(i,e=1)=>({kind:Qe.print,tone:e,tile:i});function yt(i,e,t=1){return[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t]}const is=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]];function ss(i){const e=1/(Math.hypot(...i)||1);return[i[0]*e,i[1]*e,i[2]*e]}const rs=[0,1,0],km=[1,0,0],Ma=[0,0,1],Hm=[0,0,-1],Gm=[0,-1,0],Vm=[-1,0,0];class Xn{positions=[];normals=[];paint=[];coords=[];indices=[];origin=[0,0,0];s=0;c=1;get indexCount(){return this.indices.length}at(e,t,n,s,r){const{origin:a,s:o,c:l}=this;this.origin=this.world([e,t,n]),this.s=o*Math.cos(s)+l*Math.sin(s),this.c=l*Math.cos(s)-o*Math.sin(s),r(),this.origin=a,this.s=o,this.c=l}world([e,t,n]){return[this.origin[0]+e*this.c+n*this.s,this.origin[1]+t,this.origin[2]+n*this.c-e*this.s]}vertex(e,t,n,s=0,r=0){const{c:a,s:o,origin:l}=this;if(this.positions.push(l[0]+a*e[0]+o*e[2],l[1]+e[1],l[2]+a*e[2]-o*e[0]),this.normals.push(a*t[0]+o*t[2],t[1],a*t[2]-o*t[0]),typeof n=="number")this.paint.push(n,0);else{this.paint.push(n.tone,n.kind);const c=n.tile;c&&(s=c[0]+s*c[2],r=c[1]+(1-r)*c[3])}this.coords.push(s,r)}quad(e,t,n,s,r,a){const o=a??ss(is(yt(t,e,-1),yt(s,e,-1)));this.smooth(e,t,n,s,r,o,o,o,o)}smooth(e,t,n,s,r,a,o,l,c,f=0,u=1,h=0,d=1){const _=this.positions.length/3;this.vertex(e,a,r,f,h),this.vertex(t,o,r,u,h),this.vertex(n,l,r,u,d),this.vertex(s,c,r,f,d),this.indices.push(_,_+1,_+2,_,_+2,_+3)}tri(e,t,n,s){const r=ss(is(yt(t,e,-1),yt(n,e,-1))),a=this.positions.length/3;this.vertex(e,r,s),this.vertex(t,r,s),this.vertex(n,r,s),this.indices.push(a,a+1,a+2)}panel(e,t,n,s,r,a,o=0){const l=s/2*Math.cos(o),c=-s/2*Math.sin(o);this.quad([e-l,t-r/2,n-c],[e+l,t-r/2,n+c],[e+l,t+r/2,n+c],[e-l,t+r/2,n-c],a)}plane(e,t,n,s,r,a){const o=e-s/2,l=e+s/2,c=n-r/2,f=n+r/2;this.quad([o,t,f],[l,t,f],[l,t,c],[o,t,c],a,rs)}box(e,t,n,s,r,a,o){const l=e-s/2,c=e+s/2,f=t-r/2,u=t+r/2,h=n-a/2,d=n+a/2,_=[l,f,d],v=[c,f,d],p=[c,u,d],m=[l,u,d],S=[l,f,h],T=[c,f,h],E=[c,u,h],A=[l,u,h];this.quad(_,v,p,m,o,Ma),this.quad(T,S,A,E,o,Hm),this.quad(S,_,m,A,o,Vm),this.quad(v,T,E,p,o,km),this.quad(m,p,E,A,o,rs),this.quad(S,T,v,_,o,Gm)}beam(e,t,n,s,r){const a=ss(yt(t,e,-1)),o=ss(is(Math.abs(a[1])>.999?Ma:rs,a)),l=is(a,o),c=yt(yt(e,o,-n/2),l,-s/2),f=yt(c,o,n),u=yt(f,l,s),h=yt(c,l,s),d=yt(t,e,-1),_=yt(c,d),v=yt(f,d),p=yt(u,d),m=yt(h,d);this.quad(f,c,h,u,r),this.quad(_,v,p,m,r),this.quad(c,_,m,h,r),this.quad(v,f,u,p,r),this.quad(m,p,u,h,r),this.quad(c,f,v,_,r)}rod(e,t,n,s,r=8,a=!0,o=n){const l=ss(yt(t,e,-1)),c=ss(is(Math.abs(l[1])>.998?Ma:rs,l)),f=is(l,c);let u=c,h=yt(e,c,n),d=yt(t,c,o);for(let _=1;_<=r;_++){const v=Math.PI*2*_/r,p=Math.cos(v),m=Math.sin(v),S=[c[0]*p+f[0]*m,c[1]*p+f[1]*m,c[2]*p+f[2]*m],T=yt(e,S,n),E=yt(t,S,o);this.smooth(h,T,E,d,s,u,S,S,u),a&&(this.tri(e,T,h,s),this.tri(t,d,E,s)),h=T,d=E,u=S}}pipe(e,t,n,s=8){for(let r=1;r<e.length;r++)this.rod(e[r-1],e[r],t,n,s,!1)}wrap(e,t,n,s,r,a,o,l,c=14){const f=u=>[Math.sin(o+(u/c-.5)*r/s),0,Math.cos(o+(u/c-.5)*r/s)];for(let u=0;u<c;u++){const h=f(u),d=f(u+1),_=yt([e,t-a/2,n],h,s),v=yt([e,t-a/2,n],d,s);this.smooth(_,v,yt(v,rs,a),yt(_,rs,a),l,h,d,d,h,u/c,(u+1)/c)}}build(e,t,n){const s=new xn;s.setAttribute("position",new bt(this.positions,3)),s.setAttribute("normal",new bt(this.normals,3)),s.setAttribute("ink",new bt(this.paint,2)),s.setAttribute("uv",new bt(this.coords,2)),s.setIndex(this.indices);const r=new Vi().setFromBufferAttribute(s.getAttribute("position"));s.boundingBox=r,s.boundingSphere=r.getBoundingSphere(new Or(new H));const a=new Ut(s,t);return a.name=n,e.add(a),a}}const Wm=""+new URL("posters-CcgZprFu.webp",import.meta.url).href,Fe=10.4,me=Fe/2,st=60,Dt=3.04,Ke=4.32,Je=13.2,_n=8.64,mt=Je+_n,Ot=27.6,It=3.04,xi=4.62,zn=3.62,Ls=.405,Xe=Math.PI,Ve=[-1,1],Hr=[-54,-48,-42,-36,-30,-24,-12,-6,0,6,12,24,30,36,42,48,54],Vs=[-51,-45,-33,-27,-9,-3,9,27,33,45,51],Go=[-37.95,1.55,37.95],Oe=(i,e,t)=>Math.max(e,Math.min(t,i)),Xm=(i,e)=>(i%e+e)%e,Li=i=>i*i*(3-2*i),Gn=i=>i==="appeal"||i==="attention",qm=3,oh=["10","11","12","15","16","22","24","25","44","30"],Et=[{panel:"10",title:"Magazine",mode:"opening",zone:"platform",x:1.82,z:4.925,yaw:.092,pitch:-.084,height:1.495,fov:48,portrait:[.096,-.175,65]},{panel:"11",title:"Waiting",mode:"opening",zone:"platform",x:1.82,z:4.925,yaw:.064,pitch:-.108,height:1.495,fov:44,portrait:[.087,-.134,50]},{panel:"12",title:"Directions",mode:"directions",zone:"platform",x:1.51,z:3.32,yaw:.58,pitch:-.334,height:2.062,fov:42,portrait:[.573,-.412,73]},{panel:"15",title:"Platform 2",mode:"wait",zone:"platform",x:1.214,z:5.32,yaw:.053,pitch:-.093,height:1.68,fov:51,portrait:[.175,-.147,71]},{panel:"16",title:"Old friends",mode:"friends",zone:"platform",x:.164,z:1.188,yaw:1.54,pitch:-.067,height:1.526,fov:48,portrait:[1.522,-.18,85]},{panel:"22",title:"Track level",mode:"appeal",zone:"tracks",x:-2.56,z:-9.17,yaw:2.96,pitch:-.105,height:1.95,fov:51,portrait:[2.917,-.168,72],platformView:{title:"Platform edge",zone:"platform",x:.66,z:4.24,yaw:.061,pitch:-.132,height:1.565,fov:55,portrait:[.094,-.172,88],minHorizontalFov:50}},{panel:"24",title:"Kato’s call",mode:"appeal",zone:"tracks",x:-.32,z:-4.03,yaw:-1.247,pitch:-.237,height:1.295,fov:51,portrait:[-1.249,-.301,70],platformView:{title:"From above",zone:"platform",x:1.05,z:-6.16,yaw:-2.205,pitch:-.548,height:1.59,fov:34,portrait:[-2.111,-.555,49]}},{panel:"25",title:"The onlookers",mode:"attention",zone:"platform",x:.863,z:3.45,yaw:.211,pitch:-.072,height:1.568,fov:35,portrait:[.241,-.19,83]},{panel:"30",title:"Express",mode:"express",zone:"platform",x:2.6,z:4.91,yaw:-.665,pitch:-.073,height:1.37,fov:58,portrait:[-.84,-.134,85],portraitOrigin:[4.06,5.08,1.62],minHorizontalFov:46},{panel:"44",title:"Aftermath",mode:"after",zone:"platform",x:1.73,z:5.56,yaw:.022,pitch:-.066,height:1.474,fov:48,portrait:[-.009,-.132,65]}];function Vo(i,e){return i<0?e:Fe-e}function fs(i){return i.zone==="steps"&&Vo(i.z,i.x)<xi}function kn(i){return i.zone==="hall"?Ke:i.zone==="tracks"?-1.16:i.zone==="steps"?Oe((Math.abs(i.z)-Je)/_n,0,1)*Ke:0}function Ym(i){if(i.zone==="steps")return fs(i)?["エスカレーター","Escalator"]:["階段","Stairs"];if(i.zone==="hall")return["改札口","Concourse"];const e=i.x>me?"1":"2";return i.zone==="tracks"?["線路","Track "+e]:["ホーム","Platform "+e]}const Ci=(i,e,t,n,s=!1)=>({x:i,z:e,halfW:t/2,halfL:n/2,radius:0,person:!1,hall:s}),Us=(i,e,t,n=!1,s=!1)=>({x:i,z:e,halfW:0,halfL:0,radius:t,person:n,hall:s});function Km(){const i=[];for(const e of Hr)i.push(Us(me,e,Ls));for(const e of Vs)i.push(Ci(me,e,1.48,2.56));for(const e of Go)i.push(Ci(me,e,1.04,1.62));for(const e of Ve){const t=e*(Je+mt)/2;for(const n of[It,xi,Fe-It])i.push(Ci(Vo(e,n),t,.205,_n));i.push(Ci(me,e*(mt+.135),Fe-2*It+.21,.27));for(const n of[It,Fe-It])i.push(Ci(n,e*(Je+_n/2),.15,_n,!0));i.push(Ci(me,e*(Je-.045),Fe-2*It+.15,.09,!0));for(const n of[1.45,Fe-1.45])i.push(Us(n,e*8.65,.34,!1,!0));i.push(Ci(me,e*(Ot-1.1),5.8,2.2,!0))}for(const e of[1.45,Fe-1.45])i.push(Us(e,0,.34,!1,!0));return i}const vo=1040,xo=420,fi="#fff",mr="#090909",ec="#999";function lh(i,e){const t=vo/2,n=164,s=348,r=7.34;function a(f,u,h,d=23,_=mr){i.textAlign="center",i.textBaseline="middle",i.fillStyle=_,i.font="bold "+d+"px Arial,sans-serif",i.fillText(f,u,h)}function o(f,u,h,d,_=mr){i.fillStyle=_,i.fillRect(f-h/2,u-d/2,h,d)}function l(f,u,h,d=mr){i.fillStyle=d,i.beginPath(),i.arc(f,u,h,0,Math.PI*2),i.fill()}function c(f,u){const h=(mt-Je)*r;o(f,u,h,36);for(let d=-3;d<=3;d++)o(f+d*7.73,u,3,26,fi)}i.save(),o(t,xo/2,vo,xo,fi),o(t,n,884,120),o(t,n,878,114,fi);for(const f of Hr)l(t+f*r,n,4.1);for(const f of Vs)for(const u of Ve)o(t+f*r,n+u*10,15,6,ec);for(const f of Ve){const u=n+f*88;for(let d=-1;d<=1;d+=2)o(t,u+d*6,911,3);for(let d=-30;d<=30;d++)o(t+d*14.68,u,4,22,ec);o(42,u,42,42),a(f===-1?"2":"1",42,u+2,32,fi);for(let d=-54;d<=54;d+=.88)o(t+r*d,n+f*42,3,3);const h=t+f*(Je+mt)*r/2;for(let d=0;d<12;d++)o(h,n+28+d*10.4,2.4,5);c(h,n)}a("Platform 2",t,31,29),a("Platform 1",t,293,28),o(t,s,2*Ot*r,76),o(t,s,2*Ot*r-6,70,fi);for(const f of Ve){c(t+f*(Je+mt)*r/2,s);const u=t+f*(Ot-1.71)*r;for(let h=-2;h<=2;h++)o(u,s+h*11,18,6);a("Gates",u+f*70,s,25)}a("Concourse",t,s,26);for(const f of Ve)o(t+f*280,n,91,33,fi),a("Stairs",t+f*280,n,25),o(t+f*211,n,56,4),l(t+f*180,n,6);if(e){const f=t+Math.min(st,Math.max(-st,e.z))*r,u=e.zone==="hall"?s+(e.x-me)*5.3:e.zone==="tracks"?n+Math.sign(e.x-me)*88:n+(e.x-me)*98/Fe;i.save(),i.translate(f,u),i.rotate(-Math.PI/2-e.yaw),l(0,0,29,fi),l(0,0,24,mr),i.fillStyle=fi,i.beginPath(),i.moveTo(0,-17),i.lineTo(12,12),i.lineTo(0,6),i.lineTo(-12,12),i.fill(),i.restore()}i.restore()}function Zm(i,e){i.width=vo,i.height=xo,lh(i.getContext("2d"),e)}const be="#070707",Ee="#ffffff",Gr='Station, "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';function Be(i,e,t,n,s,r=be,a=700,o="left",l=8192,c=Gr){i.font=a+" "+s+"px "+c,i.fillStyle=r,i.textBaseline="middle",i.textAlign=o,i.fillText(e,t,n,l)}function de(i,e,t,n,s,r,a=0){i.fillStyle=e,a?(i.beginPath(),i.roundRect(t,n,s,r,a),i.fill()):i.fillRect(t,n,s,r)}function In(i,e,t,...n){i.strokeStyle=e,i.lineWidth=t,i.beginPath(),i.moveTo(n[0],n[1]);for(let s=2;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function gs(i,e,t,n,s){i.beginPath(),i.arc(t,n,s,0,Math.PI*2),i.fillStyle=e,i.fill()}function ch(i,e,t,n,s=0,r=be){i.save(),i.translate(e,t),i.rotate(s),In(i,r,n*.33,-n,0,n,0),In(i,r,n*.33,n*.09,-n*.8,n*.88,0,n*.09,n*.8),i.restore()}function Wo(i){let e=i;return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function Si(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d",{alpha:!1,willReadFrequently:!0});if(!n)throw new Error("Canvas 2D is unavailable");return n}function $m(i){const e=new Df(i.canvas);return e.flipY=!1,e.generateMipmaps=!0,e.minFilter=Ln,e.magFilter=zt,e.anisotropy=8,e}function Ms(i,e=!1,t=!1){const{width:n,height:s}=i.canvas,r=new Uint8Array(n*s*(e?2:1));let a=0;for(let l=0;l<s;l+=256){const c=Math.min(s-l,256),f=i.getImageData(0,l,n,c).data;for(let u=0;u<f.length;u+=4)r[a++]=f[u],e&&(r[a++]=f[u+3])}i.canvas.width=i.canvas.height=0;const o=new Bo(r,n,s,e?ni:Lo);return o.flipY=t,o.generateMipmaps=!0,o.minFilter=Ln,o.magFilter=zt,o.anisotropy=matchMedia("(pointer:coarse)").matches?4:8,o.needsUpdate=!0,o}function Jm(i,e){const t=[];let n=0;const s=i.map(r=>{const a=r.w+16,o=r.h+16;let l=t.find(f=>f.end+a<=e);l||(l={y:n,h:o,end:0},n+=o,t.push(l));const c={...r,x:l.end,y:l.y};return l.end+=a,c});return{width:e,height:n,cells:s}}class Qm{tiles={};pending=[];pen;add(e,t,n,s){this.pending.push({name:e,w:t,h:n,draw:s})}compose(){const e=this.pending.sort((a,o)=>o.h-a.h||o.w-a.w),{width:t,height:n,cells:s}=[2048,2176,2304,2432,2560,2688,2816,2944,3072].map(a=>Jm(e,a)).sort((a,o)=>a.width*a.height-o.width*o.height)[0],r=this.pen=Si(t,n);for(const{name:a,w:o,h:l,x:c,y:f,draw:u}of s)r.save(),r.translate(c+8,f+8),de(r,Ee,-8,-8,o+16,l+16),r.beginPath(),r.rect(0,0,o,l),r.clip(),u(r,o,l),r.restore(),this.tiles[a]=[(c+8.5)/t,(f+8.5)/n,(o-1)/t,(l-1)/n];this.pending=[]}uv(e){if(!this.tiles[e])throw new Error("Missing print "+e);return this.tiles[e]}get(e,t=1){return zm(this.uv(e),t)}print(){return Ms(this.pen)}}function jm(i,e){de(i,be,0,0,1080,240,20),de(i,Ee,6,6,1068,228,15),de(i,be,42,27,204,186,15),Be(i,String(e),143,127,191,Ee,900,"center",164,"Arial, sans-serif");const t=e===2;Be(i,t?"杉池・愛塚町・日暮谷":"桜橋・小内町・西杉坂",284,57,54,be,750,"left",750),Be(i,t?"麦家町・羽織　方面":"東提町・西杉坂　方面",284,121,54,be,750,"left",750),de(i,be,285,157,739,4),Be(i,t?"for Sugiike & Haori":"for Sakurabashi & Nishi-Sugisaka",285,192,41,be,650,"left",740,"Arial, sans-serif")}function tc(i,e,t){de(i,be,0,0,1024,220),de(i,Ee,6,6,1012,208),Be(i,String(e),88,95,147,be,900,"center",128,"Arial, sans-serif"),Be(i,"のりば",88,178,33,be,700,"center",145),de(i,be,169,13,839,194),de(i,Ee,460,13,7,194),de(i,Ee,466,105,546,7),Be(i,"まもなく",313,63,53,t?Ee:"#333",600,"center"),Be(i,"来ます",313,148,54,t?Ee:"#333",600,"center");for(let n=0;n<2;n++){const s=n*94+56;Be(i,n?"つぎ":"こんど",495,s,40,Ee,600),n===0&&de(i,"#fafafa",645,25,105,65),Be(i,n?"普通":"急行",696,s,43,n?Ee:be,700,"center"),Be(i,e===2?"杉 池 行":"桜 橋 行",871,s,47,Ee,700,"center",210)}for(let n=172;n<1006;n+=5)de(i,"#121212b0",n,14,1,190);for(let n=13;n<205;n+=5)de(i,"#090909b8",170,n,837,1)}function eg(i,e){const t=e/2;de(i,be,0,0,e,e),de(i,Ee,7,7,e-14,e-14,4);for(let n=0;n<60;n++)i.save(),i.translate(t,t),i.rotate(n*Math.PI/30),de(i,be,n%5===0?-2:-1,-t+18,n%5===0?4:2,n%5===0?9:4),i.restore();for(let n=1;n<=12;n++){const s=Math.PI*n/6;Be(i,String(n),t+Math.sin(s)*(t-49),t-Math.cos(s)*(t-49),32,be,700,"center",66,"Arial, sans-serif")}for(const[n,s,r]of[[6+50/60,77,15],[10,108,10]]){const a=Math.PI*n/6;In(i,be,r,t-Math.sin(a)*9,t+Math.cos(a)*9,t+Math.sin(a)*s,t-Math.cos(a)*s)}gs(i,be,t,t,10),gs(i,Ee,t,t,3.5)}function tg(i,e,t){de(i,be,0,0,e,t),de(i,Ee,4,4,e-8,t-8),de(i,be,14,13,e-28,e-28,10),de(i,Ee,49,158,104,11),de(i,Ee,157,158,8,11),In(i,Ee,5,157,148,157,136,148,127,149,109,135,97,135,78),In(i,Ee,5,170,148,170,132,156,113,157,101,146,90,146,59),In(i,be,20,48,185,184,50),In(i,Ee,10,48,185,184,50),Be(i,"終日禁煙",e/2,242,43,be,800,"center"),Be(i,"駅構内は禁煙です",e/2,285,19,be,600,"center"),de(i,be,12,308,e-24,45),Be(i,"No Smoking",e/2,332,29,Ee,700,"center",e-33,"Arial, sans-serif")}function ng(i,e,t){de(i,be,0,0,e,t),de(i,Ee,3,3,e-6,t-6),de(i,be,9,9,e-18,81),Be(i,"発車時刻表",25,39,33,Ee),Be(i,"TIMETABLE",26,72,16,Ee),Be(i,"杉池・羽織 方面",e-18,49,21,Ee,700,"right",135);const n=Wo(52);Be(i,"平　日　/　WEEKDAYS",10,112,15);for(let s=0;s<20;s++){const r=130+s*21.7;de(i,s%2?"#fff":"#ccc",10,r,e-20,22),de(i,be,10,r,36,21),Be(i,String((s+5)%24),29,r+11,15,Ee,800,"center");for(let a=0;a<12;a++)s==0&&a<4||s>16&&a>10||Be(i,String(a*5+Math.floor(n()*4)).padStart(2,"0"),57+a*21,r+11,12,be,700,"left",18,"Arial, sans-serif")}de(i,be,11,t-54,e-21,2),Be(i,"急行　　普通　　最終列車",14,t-28,16)}function ig(i,e,t,n){if(de(i,be,0,0,e,t),de(i,Ee,3,3,e-6,t-6),Be(i,["新聞・雑誌","カン・ビン","その他のごみ"][n],16,45,39,be,700,"left",235),Be(i,["Newspapers","Cans","Other waste"][n],16,91,23),Be(i,["Magazines","Bottles",""][n],16,120,23),de(i,be,e-135,12,122,t-24,4),i.save(),i.translate(e-73,t/2),n===0){i.rotate(-.64),de(i,Ee,-31,-43,65,86),de(i,be,-27,-41,3,81);for(let s=0;s<4;s++)de(i,be,-17,-26+s*7,39,3)}else if(n===1)i.rotate(.52),de(i,Ee,2,-17,30,58,5),de(i,Ee,10,-44,13,30),de(i,Ee,8,-44,17,5),de(i,Ee,-34,-4,31,45,3),de(i,Ee,-32,-9,27,3);else{de(i,Ee,-27,-26,55,62,8),de(i,Ee,-33,-35,67,6,1),de(i,Ee,-11,-43,23,8);for(let s=-1;s<=1;s++)de(i,be,s*14-2,-20,4,47)}i.restore()}async function sg(){const i=new Image;i.src=Wm,await i.decode();const e=new Qm;for(const t of[2,1])e.add("platform"+t,1080,240,n=>jm(n,t)),e.add("board"+t,1024,220,n=>tc(n,t,!1)),e.add("arrival"+t,1024,220,n=>tc(n,t,!0));e.add("clock",320,320,eg),e.add("smoking",232,366,tg),e.add("times",320,632,ng);for(let t=0;t<3;t++)e.add("bin"+t,400,155,(n,s,r)=>ig(n,s,r,t));for(const[t,n,s,r]of[["toilet","お手洗","TOILET",1],["exit","出口","Exit",0],["transfer","のりば","Platforms",0],["gates","改札口","Ticket gates",0],["south","南口","South exit",-1],["north","北口","North exit",1]])e.add(t,535,165,(a,o,l)=>{de(a,be,0,0,o,l),de(a,Ee,3,3,o-6,l-6),ch(a,76,82,47,-Math.PI/2*(1-r)),Be(a,n,158,58,76,be,800),Be(a,s,161,127,35,be,700,"left",341,"Arial, sans-serif")});e.add("end",550,138,(t,n,s)=>{de(t,be,0,0,n,s),Be(t,"こ の 先　立 入 禁 止",n/2,46,50,Ee,700,"center",510),Be(t,"STAFF ONLY",n/2,107,30,Ee,700,"center")}),e.add("front",340,124,(t,n,s)=>{de(t,be,0,0,n,s),Be(t,"急 行　杉 池",n/2,48,53,Ee,700,"center"),Be(t,"EXPRESS    SUGIIKE",n/2,98,22,Ee,700,"center")}),e.add("car",240,122,t=>Be(t,"6041",120,62,93,be,700,"center",218,"Arial, sans-serif")),e.add("route",1e3,270,rg),e.add("directory",1040,420,t=>lh(t));for(let t=0;t<6;t++)e.add("print"+t,315,440,(n,s,r)=>{n.drawImage(i,t%3*432+3,t<3?2:609,426,601,0,0,s,r)});return e.compose(),e}function rg(i,e,t){de(i,be,0,0,e,t),de(i,Ee,5,5,e-10,t-10),de(i,be,13,13,e-26,59),Be(i,"路 線 案 内",36,44,34,Ee),Be(i,"LINE GUIDE",e-40,48,24,Ee,600,"right");const n=["桜橋","小内町","西杉坂","提町","愛塚町","麦家町","日暮谷","羽織","杉池"];In(i,be,9,54,145,e-54,145),ch(i,e-39,145,12);for(let s=0;s<n.length;s++){const r=67+106*s;gs(i,be,r,145,s===3?19:14),gs(i,Ee,r,145,s===3?7:8),Be(i,n[s],r,188,24,be,700,"center"),Be(i,String(s+1).padStart(2,"0"),r,227,19,be,700,"center")}In(i,be,4,491,133,491,106,703,106,703,130)}function ag(){const i=Si(256,2048);i.scale(.5,.5),i.fillStyle="white",i.fillRect(0,0,512,4096),i.translate(256-me*32,2048),i.scale(32,32),i.globalCompositeOperation="multiply";function e(r,a,o,l,c,f="#00ffff"){i.save(),i.translate(r,a),i.scale(o,l);const u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,f),u.addColorStop(.38,f+"a0"),u.addColorStop(1,f+"00"),i.fillStyle=u,i.globalAlpha=c,i.fillRect(-1,-1,2,2),i.restore()}for(const r of Hr)e(me,r,1.6,1.65,.27),e(me,r,.62,.62,.84);for(const r of Go){e(me,r,1.45,2.2,.27);for(let a=-1;a<=1;a++)e(me,r+a*.56,.77,.69,.91)}for(const r of Vs){e(me,r,1.3,2.25,.44);for(const a of Ve){for(let o=-2;o<=2;o++)e(me+a*.45,r+o*.48,.59,.62,.47);for(const o of Ve)e(me+a*.42,r+o*.93,.39,.14,.87)}}for(const r of Ve){for(let a=0;a<7;a++)e(me,r*(13.75+a*1.33),2.93,1.93,.6);for(const a of[1.45,Fe-1.45])for(const o of[-8.65,0,8.65])e(a,o,1.08,1.08,.53,"#ffff00");for(let a=-3;a<=3;a++)e(me+a*.9,r*26.28,.57,1.34,.73,"#ffff00")}const t=Si(i.canvas.width,i.canvas.height);t.drawImage(i.canvas,0,0);const n=$m(i);function s(r){i.save(),i.resetTransform(),i.globalCompositeOperation="copy",i.drawImage(t.canvas,0,0),i.restore();for(const{x:a,z:o,seated:l,facing:c,height:f,role:u}of r){const h=a+(l?Math.sign(a-me)*.403:0),d=h<me?.42:Fe-.42,_=Oe((h-d)*.25,-.94,.94)*f/1.75,v=Math.sin(o*1.04)*.187;if(u==="pair"){e(h,o,.96,.828,.62,"#ff00ff"),e(h+.234,o,.764,.4,.84,"#ff00ff"),e(.473,1.07,.62,.405,.88,"#ff00ff");continue}e(h+_*.64,o+v,.71+Math.abs(_)*.73,.49,.265,"#ff00ff"),e(h,o,.48,.331,.39,"#ff00ff"),i.save(),i.translate(h,o),i.rotate(-c);for(const p of Ve){const m=.102*p;e(m,.048,.104,.211,.98,"#ff00ff"),e(m,-.022,.081,.108,.76,"#ff00ff")}i.restore()}n.needsUpdate=!0}return{map:n,paint:s}}const og=`
attribute vec2 ink;
varying vec3 pos, norm;
varying vec2 paper, printed;
void main(){
  vec4 world = modelMatrix * vec4(position,1.);
  pos=world.xyz;
  norm=mat3(modelMatrix)*normal;
  paper=ink;
  printed=uv;
  gl_Position=projectionMatrix*viewMatrix*world;
}
`,lg=`
uniform sampler2D labels, contacts, interior, glaze, driver;
uniform float castVisible, arrival, trainZ, trainOn, mirror, reflectivity;
uniform vec2 dimensions;
uniform vec2 boardShift;
varying vec3 pos, norm;
varying vec2 paper, printed;
float rand(vec2 p) {
  vec3 v=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float line(float u,float hw,float pixel,float width){
  float d=abs(fract(u+.5)-.5);
  pixel=max(.0001,pixel);
  float r=max(hw,pixel*width*.5);
  return (1.0-smoothstep(r-pixel*.51,r+pixel*.51,d))*(1.-smoothstep(.18,.66,pixel));
}
float seam(float u,float hw,float width){
  return line(u,hw,fwidth(u),width);
}
float stipple(vec2 p,float scale){
  float fade=1.-smoothstep(.44,1.25,length(fwidth(p))*scale);
  float speck=rand(floor(p*scale));
  return fade*(smoothstep(.963,.99,speck)+.094*(speck-.5));
}
float slab(vec2 p) {
  vec2 q=p/.32;
  float a=seam(q.x,.0045,.9);
  float b=seam(q.y,.0045,.86);
  vec2 inner=fract(q);
  float scuff=rand(floor(vec2(p.x*56.+p.y*5.2,p.y*.78)));
  float use=smoothstep(.954,.995,scuff)*(1.-smoothstep(.42,1.,length(fwidth(p))*56.));
  float worn=smoothstep(.86,1.,rand(floor(q*.5)));
  return .987-.054*rand(floor(q))-.53*max(a,b)-.46*stipple(p,203.)-.14*stipple(p,71.)
    -.052*worn*use-.013*inner.y;
}
// A shallow, broken reflection on glazed porcelain. Keep it much softer
// than the printed linework, with a slightly different polish on each slab.
float porcelain(vec2 p,float original,float edge){
  vec2 uv=gl_FragCoord.xy/dimensions;
  vec2 tile=floor(p/.32);
  vec2 offset=vec2(rand(tile),rand(tile.yx+.74))-.5;
  float scratch=rand(floor(p*vec2(34.,102.)));
  float distanceToEye=length(cameraPosition-pos);
  float roughness=.0014+.0053*smoothstep(.0,7.,distanceToEye);
  uv+=vec2(offset.x*.002,offset.y*.005+(scratch-.5)*.005);
  vec2 dy=vec2(.002,1.)*roughness;
  vec2 dx=vec2(.46,0.)*roughness;
  float reflected=.46*texture2D(glaze,uv).r+
    .27*(texture2D(glaze,uv+dy*1.67+dx).r+texture2D(glaze,uv-dy*1.67-dx).r);
  float angle=1.-abs(normalize(cameraPosition-pos).y);
  float mixAmount=(.083+.164*angle)*(.85+offset.x*.31+.15*scratch);
  float line=smoothstep(.25,.88,reflected);
  float lum=original*(1.-mixAmount*(1.-line))+.055*line;
  return mix(original,lum,reflectivity*edge);
}
float masonry(vec2 q) {
  vec2 uv=q/vec2(.215,.102);
  vec2 dw=fwidth(uv);
  uv.x+=.5*mod(floor(uv.y),2.);
  float h=line(uv.y,.022,dw.y,1.09);
  float v=line(uv.x,.009,dw.x,1.0);
  float base=.96-.145*rand(floor(uv))-.16*stipple(q,87.);
  float rim=line(uv.y-.062,.012,dw.y,.5);
  return mix(base+.05*rim,.032,max(h,v));
}
float edgeTiles(vec2 q){
  vec2 a=q/vec2(.112,.073);
  vec2 grid=abs(fract(a)-.5);
  float groove=max(seam(a.y,.036,.56),seam(a.x,.019,.67));
  float ridge=1.-smoothstep(.22,.25,grid.y);
  float trim=1.-smoothstep(.34,.43,grid.x);
  float vis=1.-smoothstep(.15,.67,max(fwidth(a.x),fwidth(a.y)));
  float shade=(.64+trim*ridge*.16+.14*sign(fract(a.y)-.5)*step(.18,grid.y)*trim)*vis+.6*(1.-vis);
  return shade-.4*groove-.27*seam(q.y/.292,.012,1.)-.18*seam(q.x/.28,.009,.9);
}
float studs(vec2 q) {
  float sz=.064;
  vec2 c=fract(q/sz)-.5;
  float d=length(c);
  float f=clamp(length(fwidth(q/sz))*.53,.035,.43);
  float shape=1.-smoothstep(.31-f,.31+f,d);
  float rim=1.-smoothstep(.024,.038+f,abs(d-.30));
  return .83 + (shape*(.1+c.x*.47+c.y*.77)-rim*.44)*(1.-smoothstep(.22,.49,f))
    -.32*seam(q.y/.32,.005,.82)-.32*seam(q.x/.32,.005,.82);
}
float shadow(vec3 p,bool hall){
  vec2 uv=vec2((p.x-5.2)/16.+.5,p.z/128.+.5);
  vec3 mask=texture2D(contacts,uv).rgb;
  return hall?mask.b:mask.r*mix(1.,mask.g,castVisible);
}
float vignetteWorld(vec3 p) {
  return smoothstep(20.,105.,length(p-cameraPosition));
}
float glass(vec3 n) {
  vec3 sight=normalize(pos-cameraPosition);
  float facing=max(.08,abs(dot(sight,n)));
  vec3 ray=reflect(sight,n);
  float u=pos.z-trainZ+sight.z/facing*.91;
  float v=1.-(pos.y-.735+sight.y/facing*.77)*.89;
  float lit=texture2D(interior,vec2(fract(u/9.175),clamp(v,.025,.99))).r;
  float end=step(.7,n.z);
  lit=mix(.074+.67*lit,.67+.23*printed.y-.26*smoothstep(.63,1.,printed.y),end);
  if(paper.y>17.5){
    vec2 cab=vec2(printed.x+.22*sight.x/facing,1.-printed.y-.32*sight.y/facing);
    float interiorInk=texture2D(driver,clamp(cab,.004,.996)).r;
    float cloud=smoothstep(.05,.48,facing);
    lit=mix(lit,.135+interiorInk*.72,cloud*.93);
  }
  float glare=smoothstep(.01,.09,fract((printed.x+printed.y*.58)*.786)-.39);
  lit+=end*.087*glare;
  float pillarX=pos.z+ray.z/max(.01,ray.x)*(5.2-pos.x);
  float pillar=1.-smoothstep(.021,.073,abs(fract(pillarX/6.+.5)-.5));
  float reflectY=pos.y+ray.y/facing*2.35;
  float light=1.-smoothstep(.104,.183,abs(reflectY-2.948));
  float bar=1.-smoothstep(.012,.020,abs(fract((u+pos.y*.68)*.63)-.3));
  float top=smoothstep(.85,1.,printed.y);
  float rim=smoothstep(.0,.05,min(printed.x,1.-printed.x));
  return clamp(lit*.94 + .24*light+.135*pillar*(1.-end)+.055*bar
      -.24*top-.14*(1.-rim)+.14*pow(1.-facing,2.),.0,1.);
}
void main(){
  vec3 n=normalize(norm);
  int k=int(paper.y+.5);
  float t=paper.x;
  if(mirror>.5){
    if(pos.y>-.012||pos.y< -3.52)discard;
    if(k==6||k==14)t*=texture2D(labels,printed).r;
    else if(k==12)t=.33;
    else if(k==7)t=1.;
    else t*=.848;
    gl_FragColor=vec4(vec3(t),1.);
    return;
  }
  float edgeX=min(pos.x,10.4-pos.x);
  float gap=abs(pos.z);
  float nearGround=smoothstep(-.035,.55,pos.y);
  vec2 wallUV=vec2(abs(n.z)>.7?pos.x:pos.z,pos.y);
  if(k==1||k==10||k==11||k==17){
    vec2 floorUV=vec2(edgeX,pos.z);
    if(k==1||k==17)t*=slab(floorUV);
    else if(k==10)t*=edgeTiles(floorUV);
    else t*=studs(floorUV);
    if(k!=17&&reflectivity>.001)t=porcelain(floorUV,t,k==1?1.:.33);
    t*=shadow(pos,k==17);
    t*=.92+.08*smoothstep(0.,.48,edgeX);
    if(k==17)t*=.83+.17*smoothstep(.4,1.3,edgeX);
  }else if(k==2){
    float height = pos.y;
    float sky = smoothstep(-.9,1.28,height)*(1.-smoothstep(2.32,3.3,height)*.32);
    t*=masonry(wallUV)*(.58+sky*.42);
    t*=.93+.05*cos(wallUV.x*1.04);
  }else if(k==3){
    t*=.99-.54*seam(pos.z/.13333,.009,.97)-.26*seam(pos.x/2.,.0014,.85);
    t+=.115*(1.-smoothstep(.22,1.56,abs(edgeX-.42)));
  }else if(k==4){
    t*=.96-.065*stipple(wallUV,54.)-.35*seam(wallUV.x/1.8,.0012,.58);
  }else if(k==5){
    vec2 uv=abs(n.y)>.8?pos.xz:wallUV;
    t*=.62+rand(floor(uv*129.))*.31-.46*stipple(uv,90.)-.39*stipple(uv,170.);
  }else if(k==6||k==14){
    vec2 u=printed;
    if(k==14 && arrival>.5)u+=boardShift;
    t*=texture2D(labels,u).r;
  }else if(k==7){
    t*=1.12;
  }else if(k==8){
    float f=dot(normalize(cameraPosition-pos),n);
    t*=.86+.31*cos(n.x*8.+n.y*6.+n.z*5.+f*2.)+.21*step(.70,cos(f*14.+n.y));
  }else if(k==9){
    t*=.65+.275*rand(floor(pos.xz*40.))-.4*stipple(pos.xz,48.);
    t*=shadow(pos,false);
  }else if(k==12||k==18){
    t*=glass(n);
  }else if(k==19){
    vec3 v=normalize(cameraPosition-pos);
    vec3 reflection=reflect(-v,n);
    float polish=exp(-11.*abs(reflection.y-.23));
    float grain=(rand(floor(pos.xy*vec2(127.,467.)))-.5);
    float windowY=pos.y+reflection.y*2.;
    float stripe=pow(max(cos(windowY*3.2),0.),10.);
    t*=.845+.14*polish+.08*stripe+.056*grain-.06*(1.-smoothstep(0.,1.,pos.y));
  }else if(k==13){
    t*=.79-.55*seam(pos.x/.019,.058,.57);
  }else if(k==15){
    t*=.934+.073*max(-n.x,0.)+.06*pow(abs(n.z),5.)-.105*smoothstep(2.42,3.1,pos.y);
    t-=.06*stipple(wallUV,138.);
  }else if(k==16){
    t*=1.-.36*seam(wallUV.x/.89,.0017,.86)-.3*seam(pos.y/.92,.002,.94);
  }
  if(k==0||k==8||k==16||k==4||k==13){
    float diffuse=dot(n,normalize(vec3(-.47,.87,.31)));
    float lighting=.79+.215*diffuse;
    if (n.y<-.6)lighting*=.82;
    t*=lighting;
    if(k!=4)t*=.75+.25*nearGround;
  }
  if(k==0||k==15||k==8||k==16)t*=.81+.19*nearGround;
  if(k==2||k==4||k==5||k==9)t*=1.-.97*smoothstep(57.,64.,gap);
  if(trainOn>.5 && pos.x<3.8){
    float head=exp(-.14*abs(pos.z-trainZ-2.))*smoothstep(.37,1.4,pos.z-trainZ);
    t+=head*.25*(1.-smoothstep(-.1,3.7,pos.x));
  }
  float fade=vignetteWorld(pos);
  t=mix(t,.35,fade*.36);
  gl_FragColor=vec4(clamp(t,0.,1.),n*.5+.5);
}
`,nc="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",cg=`
varying vec2 vUv;
uniform sampler2D source;
uniform vec2 axis;
void main(){
  vec4 center=texture2D(source,vUv);
  float sum=center.r*.227027;
  sum+=.316216*(texture2D(source,vUv+axis*1.384615).r+texture2D(source,vUv-axis*1.384615).r);
  sum+=.070270*(texture2D(source,vUv+axis*3.230769).r+texture2D(source,vUv-axis*3.230769).r);
  gl_FragColor=vec4(vec3(sum),1.);
}
`,hg=`
varying vec2 vUv;
uniform sampler2D page, depthBuffer, wash;
uniform vec2 resolution;
uniform float penWidth, dots, pitch, plane, lens, macro;
uniform vec3 leftLamp,rightLamp;
float zview(vec2 u){
  float z=texture2D(depthBuffer,u).x;
  return .045/(1.-z*(1.-.045/170.));
}
float rand(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float screenTone(float t,vec2 xy){
  vec2 tp=mat2(.843391,.5373,-.5373,.843391)*(xy+.1)/pitch;
  float light=step(.5,t);
  float radius=sqrt(min(t,1.-t)*.31831);
  float dst=length(fract(tp+light*.5)-.5);
  float mark=1.-smoothstep(radius-.103,radius+.103,dst);
  float value=mix(mark,1.-mark,light);
  float grain=smoothstep(.014,.15,min(t,1.-t));
  return mix(t,value,dots*(.43+.57*grain));
}
float glint(vec3 lamp,float z){
  if(lamp.z<.3)return 0.;
  vec2 d=(vUv-lamp.xy)*resolution/resolution.y*lamp.z;
  float v=length(d);
  float glow=exp(-v*4.6)*1.11+.39*exp(-abs(d.y)*56.-abs(d.x)*2.);
  return glow*smoothstep(lamp.z-.55,lamp.z-.21,z);
}
void main(){
  vec2 s=vec2(1.)/resolution;
  // Depth is point-sampled. One full texel keeps outlines stable at
  // fractional DPR while the ink weight remains continuously adjustable.
  vec2 d=s*max(1.,penWidth);
  vec2 right=vec2(d.x,0.),up=vec2(0.,d.y);
  vec4 center=texture2D(page,vUv);
  vec4 a=texture2D(page,vUv+right), b=texture2D(page,vUv-right);
  vec4 c=texture2D(page,vUv+up), e=texture2D(page,vUv-up);
  float z=zview(vUv);
  vec4 nearZ=vec4(zview(vUv+right),zview(vUv-right),zview(vUv+up),zview(vUv-up));
  // Use opposing depth differences to distinguish creases from a sloping floor.
  vec2 curvature=abs(nearZ.xz+nearZ.yw-2.*z);
  float largest=max(curvature.x,curvature.y)/max(.31,z);
  float edge=smoothstep(.007,.031,largest);
  vec3 dx=abs(a.gba-b.gba),dy=abs(c.gba-e.gba);
  float normalEdge=smoothstep(.055,.218,max(dot(dx,dx),dot(dy,dy)));
  float darken=max(normalEdge*.93,edge);
  if(length(center.gba-vec3(.5))<.09)darken=normalEdge*.79;
  darken*=1.-.80*smoothstep(8.,38.,z);
  // A small coverage correction on diagonals, using the existing four
  // samples. Keep printed dots and flat fills sharp.
  vec2 gradient=abs(vec2(a.r-b.r,c.r-e.r));
  float diagonal=smoothstep(.10,.64,min(gradient.x,gradient.y));
  float base=mix(center.r,(a.r+b.r+c.r+e.r)*.25,diagonal*.32);
  base=mix(base,min(base,.017),clamp(darken*.91*min(1.,.47+.53*penWidth),0.,1.));
  float falloff=0.;
  if(lens>0.001){
    float defocus=abs(z-plane)/max(plane,.1);
    falloff=mix(.88*smoothstep(.145,.85,defocus),1.,macro)*lens;
    float blurred=texture2D(wash,vUv).r;
    base=mix(base,blurred,falloff);
    base=mix(base,base*.57+.054,macro*lens);
  }
  vec2 margin=abs(vUv-.5)*2.;
  float corners=smoothstep(.41,1.92,dot(margin,margin));
  base*=1.-corners*(.045+.23*lens);
  float t=clamp((base-.5)*1.095+.52,0.,1.);
  float detail=smoothstep(.025,.3,max(abs(a.r-b.r),abs(c.r-e.r)));
  float tone=mix(screenTone(t,gl_FragCoord.xy),t,max(.8*detail,.72*falloff));
  if(leftLamp.z>0.){
    tone+=glint(leftLamp,z)+glint(rightLamp,z);
  }
  float fibre=(rand(gl_FragCoord.xy)-.5)*.025;
  gl_FragColor=vec4(vec3(clamp(.006+.986*tone+fibre,0.,1.)),1.);
}
`;class fg{gl;buffer;finish=new Lr;paperCamera=new Zc(-1,1,1,-1,0,1);paper;lensPass=new Lr;horizontal=new fn(1,1,{depthBuffer:!1});soft=new fn(1,1,{depthBuffer:!1});filter=new qt({vertexShader:nc,fragmentShader:cg,depthTest:!1,depthWrite:!1,uniforms:{source:{value:null},axis:{value:new je}}});power=0;plane=2;macro=0;readingBackdrop=!1;lastBackground=0;lastReadingView=new St;reuseBackdrop(e,t,n){if(!t||this.macro<.999)return this.readingBackdrop=!1,!1;const s=e.matrixWorld.elements,r=this.lastReadingView.elements;return!this.readingBackdrop||n-this.lastBackground>.16||Math.abs(s[8]-r[8])+Math.abs(s[9]-r[9])>.004?(this.lastBackground=n,this.lastReadingView.copy(e.matrixWorld),this.readingBackdrop=!0,!1):(this.gl.info.reset(),this.gl.setRenderTarget(null),this.gl.render(this.finish,this.paperCamera),!0)}mirror=new fn(1,1,{depthBuffer:!0,minFilter:zt});touch=matchMedia("(pointer:coarse)").matches;lastPose=new St;lastProjection=new St;lastTrain=-100;lastWarning=-1;reflectivity=1;dirty=!0;invalidate(){this.readingBackdrop=!1,this.dirty=!0}get focusing(){return this.power>.001&&this.power<.999}ink;constructor(e,t,n,s,r){const a=this.gl=new Bm({canvas:e,antialias:!1,alpha:!1,powerPreference:"default"});a.setClearColor(new ft(0,0,0),1),a.info.autoReset=!1;const o=t.uv("arrival2"),l=t.uv("board2");this.ink=new qt({vertexShader:og,fragmentShader:lg,blending:Ui,uniforms:{labels:{value:t.print()},contacts:{value:n},interior:{value:s},driver:{value:r},mirror:{value:0},glaze:{value:null},reflectivity:{value:0},dimensions:{value:new je(1,1)},castVisible:{value:1},boardShift:{value:new je(o[0]-l[0],o[1]-l[1])},arrival:{value:0},trainZ:{value:0},trainOn:{value:0}}}),this.buffer=new fn(1,1,{depthTexture:new ki(1,1,Nn),depthBuffer:!0,stencilBuffer:!1,samples:0,minFilter:zt,magFilter:zt});const c=this.paper=new qt({depthTest:!1,depthWrite:!1,uniforms:{page:{value:this.buffer.texture},depthBuffer:{value:this.buffer.depthTexture},wash:{value:this.soft.texture},lens:{value:0},macro:{value:0},plane:{value:2},leftLamp:{value:new H},rightLamp:{value:new H},resolution:{value:new je(1,1)},penWidth:{value:1},dots:{value:.49},pitch:{value:4.4}},vertexShader:nc,fragmentShader:hg});this.finish.add(new Ut(new ii(2,2),c)),this.lensPass.add(new Ut(new ii(2,2),this.filter))}get dots(){return this.paper.uniforms.dots.value}focus(e,t,n,s=!1){const r=s?1:1-Math.exp(-n*11);e>0&&(this.plane=e),this.power+=((t||e>0?1:0)-this.power)*r,this.macro+=((t?1:0)-this.macro)*r}setDots(e){this.paper.uniforms.dots.value=e}resize(e,t,n=1,s=!1,r=!1){const a=this.touch?26e5:499e4,o=Math.min(this.touch?1.75:1.85,devicePixelRatio||1),l=this.touch?103e4:224e4,c=s?Math.min(2880/Math.max(e,t),Math.sqrt(a/(e*t))):Math.min(o,Math.sqrt(l/(e*t)))*n;this.reflectivity=s||n>=.7?1:0;const f=Math.max(1,Math.round(c*e)),u=Math.max(1,Math.round(c*t));if(!r&&this.buffer.width===f&&this.buffer.height===u)return;this.invalidate(),this.gl.setSize(f,u,!1),this.buffer.setSize(f,u),this.mirror.setSize(Math.ceil(f/3),Math.ceil(u/3)),this.ink.uniforms.dimensions.value.set(f,u),this.horizontal.setSize(Math.ceil(f/3),Math.ceil(u/2)),this.soft.setSize(Math.ceil(f/3),Math.ceil(u/3)),this.paper.uniforms.resolution.value.set(f,u);const h=s?Math.min(2.13,Math.max(1.25,Math.sqrt(f*u/117e4))):c;this.paper.uniforms.pitch.value=Math.max(3.35,3.24*h**.65),this.paper.uniforms.penWidth.value=Math.max(.69,h*.66)}render(e,t){const n=this.gl;n.info.reset();const s=this.ink.uniforms,a=t.position.y>.01&&t.position.y<3.08&&t.position.x>=0&&t.position.x<=Fe&&-t.matrixWorld.elements[9]<.55&&this.macro<.9?this.reflectivity:0,o=s.trainOn.value?s.trainZ.value:-100;a>.001&&(this.dirty||!this.lastPose.equals(t.matrixWorld)||!this.lastProjection.equals(t.projectionMatrix)||this.lastTrain!==o||this.lastWarning!==s.arrival.value)&&(this.dirty=!1,this.lastTrain=o,this.lastWarning=s.arrival.value,this.lastPose.copy(t.matrixWorld),this.lastProjection.copy(t.projectionMatrix),s.glaze.value=null,s.mirror.value=1,e.scale.y=-1,n.setRenderTarget(this.mirror),n.setClearColor(14803425,1),n.render(e,t),n.setClearColor(0,1),e.scale.y=1,s.mirror.value=0,s.glaze.value=this.mirror.texture),s.reflectivity.value=a,n.setRenderTarget(this.buffer),n.render(e,t);const l=this.power;if(this.paper.uniforms.lens.value=l,this.paper.uniforms.plane.value=this.plane,this.paper.uniforms.macro.value=this.macro,l>.001){const u=(.00225+.00144*this.macro)*2.35,{width:h,height:d}=this.buffer,_=this.filter.uniforms.source,v=this.filter.uniforms.axis.value;_.value=this.buffer.texture,v.set(u*d/h,0),n.setRenderTarget(this.horizontal),n.render(this.lensPass,this.paperCamera),_.value=this.horizontal.texture,v.set(0,u),n.setRenderTarget(this.soft),n.render(this.lensPass,this.paperCamera)}const c=this.ink.uniforms.trainZ.value+.27,f=this.ink.uniforms.trainOn.value>0&&t.position.z>c&&c>-67;for(const u of Ve){const h=this.paper.uniforms[u<0?"leftLamp":"rightLamp"].value;if(h.z=-1,f){h.set(-1.71+u*1.279,.66,c).applyMatrix4(t.matrixWorldInverse);const d=-h.z;if(d<=.15){h.z=-1;continue}h.applyMatrix4(t.projectionMatrix),h.set(h.x*.5+.5,h.y*.5+.5,d)}}n.setRenderTarget(null),n.render(this.finish,this.paperCamera)}}const Hi=it(Qe.steel,.94),Sa=it(Qe.lamp),ug=it(Qe.concrete,.74),dg=it(Qe.wall),pg=it(Qe.ceiling,.83);function ic(i,e,t,n,s,r,a){i.quad([e,r,n],[t,r,n],[t,r,s],[e,r,s],a)}function mg(i,e,t){const n=(a,o,l,c)=>{i.plane((a+o)/2,l,e,o-a,t,c)};n(0,.56,0,it(Qe.edge)),n(.56,.88,0,it(Qe.floor)),n(.88,1.2,0,it(Qe.warning)),n(1.2,me,0,it(Qe.floor)),i.box(.028,-.063,e,.056,.123,t,.76),i.box(.281,-.106,e,.48,.196,t,.18),i.box(.53,-.765,e,.12,1.2,t,.09);for(const a of[-.365,-.74,-.83])i.rod([.347,a,e-t/2],[.347,a,e+t/2],.035,Hi,8,!1);for(let a=0;a<t;a+=1.5){const o=e-t/2+a+.09;i.box(.19,-.72,o,.33,1.125,.143,.13),i.box(.006,-.719,o,.04,1.13,.23,.18),i.box(.232,-.323,o,.39,.355,.158,.21),i.box(.324,-.584,o+.72,.05,.6,.027,.37)}const s=-zn;i.panel(s,1.24,e,t,3.42,dg,Xe/2),i.panel(s,-.715,e,t,.49,ug,Xe/2),i.box(s+.105,-1.116,e,.21,.46,t,it(Qe.terrazzo,.63)),i.box(s+.012,-.45,e,.022,.065,t,.35),i.box(s+.021,2.47,e,.042,.034,t,.19),i.box(s+.047,2.39,e,.088,.067,t,.3),i.box(s+.065,2.38,e,.072,.022,t,.71),i.panel(s,3.21,e,t,.56,it(Qe.concrete,.48),Xe/2),i.rod([s+.286,-1.098,e-t/2],[s+.286,-1.098,e+t/2],.075,.37,10,!1);for(let a=0;a<t;a+=1.5){const o=e-t/2+a+.5;i.rod([s+.286,-1.098,o],[s+.286,-1.098,o+.04],.089,Hi,8,!1),i.box(s+.116,-.931,o,.23,.185,.052,.39)}ic(i,s,0,e-t/2,e+t/2,3.46,it(Qe.concrete,.756)),i.box(.026,3.252,e,.056,.41,t,.46),i.box(-.057,3.08,e,.14,.067,t,.23);const r=[e-t/2,...[-mt-.28,-Je,Je,mt+.28].filter(a=>Math.abs(a-e)<t/2),e+t/2];for(let a=0;a<r.length-1;a++){const o=r[a],l=r[a+1],c=Math.abs((o+l)/2),f=c>Je&&c<mt+.28;ic(i,0,f?It:me,o,l,Dt,pg),f||(i.box(3.93,Dt-.051,(o+l)/2,.145,.084,l-o,.62),i.box(3.93,Dt-.098,(o+l)/2,.131,.015,l-o,Sa))}for(let a=0;a<t;a+=1.5){const o=e-t/2+a+.75;i.box(.42,Dt-.037,o,.27,.073,1.498,.134),i.box(.42,Dt-.095,o,.248,.052,1.484,Sa)}for(const a of[e-3,e+3]){i.box(1.12,Dt-.055,a,.24,.111,.25,.55),i.box(1.12,Dt-.112,a,.208,.014,.22,.085),i.plane(1.12,Dt-.12,a,.2,.2,.41);for(let o=-3;o<=3;o++)i.box(1.12,Dt-.125,a+o*.025,.165,.019,.01,.66);i.box(2.49,Dt-.012,a,.15,.025,.15,.33),i.rod([2.49,Dt-.015,a],[2.49,Dt-.055,a],.057,Sa,12)}}function gg(i,e,t){i.plane(-1.586,-1.313,e,4.04,t,it(Qe.track,.165));for(const s of[-1.71-.59,-1.71+.59])i.box(s,-1.21,e,.158,.034,t,.178),i.box(s,-1.16,e,.036,.106,t,.32),i.box(s,-1.093,e,.078,.046,t,Hi),i.plane(s,-1.068,e,.062,t,.981),i.plane(s+.029,-1.0675,e,.007,t,.31);for(let s=0;s<t&&!(s>t-.1);s+=.6){const r=e-t/2+.3+s;i.box(-1.71,-1.273,r,2.18,.098,.225,.335);for(const a of Ve){const o=-1.71+a*.59;i.box(o,-1.216,r,.441,.033,.192,.51)}}}function _g(i,e,t){for(let n=0;n<t-.1;n+=.6){const s=e-t/2+.3+n;for(const r of Ve){const a=-1.71+r*.59;for(const o of Ve)i.box(a+.113*o,-1.182,s,.08,.045,.122,.54),i.rod([a+.112*o,-1.17,s],[a+.112*o,-1.122,s],.031,Hi,6)}}}function vg(i,e,t){i.rod([-1.71,2.6,e-t/2],[-1.71,2.6,e+t/2],.011,.05,6,!1),i.rod([-1.71,2.66,e-t/2],[-1.71,2.66,e+t/2],.007,.09,6,!1);for(let s=0;s<t;s+=4){const r=e-t/2+s+1;i.rod([-1.71,3.46,r],[-1.71,3.42,r],.218,.967,16),i.rod([-1.71,3.42,r],[-1.71,2.63,r],.02,.18);for(let a=0;a<4;a++)i.rod([-1.71,3.2-a*.059,r],[-1.71,3.225-a*.059,r],.067,Hi,8);i.box(-1.71,2.624,r,.082,.078,.112,.095),i.box(-zn+.15,2.86,r,.258,.07,.09,.143),i.rod([-zn+.16,2.87,r],[-1.71,2.633,r],.014,.06),i.rod([-zn+.142,2.48,r],[-zn+.142,2.904,r],.02,.1),i.rod([-zn+.068,2.465,r],[-zn+.146,2.469,r],.037,.1)}}function As(i,e,t,n,s,r,a){i.at(-zn+.019,n,t,Xe/2,()=>{i.box(0,0,0,s+.036,r+.039,.036,.131),i.box(0,0,.019,s+.023,r+.025,.009,Hi),i.panel(0,0,.025,s,r,e.get(a,.93))})}function xg(i,e){i.box(me,.04,-st-.19,Fe,.24,.38,.48),i.box(me,1.62,-st-2.31,Fe,3.75,.35,it(Qe.concrete,.29)),i.box(me,2.82,-st-1.08,Fe,.58,2.26,.42),i.box(me,1.46,-st-.93,3.3,2.95,1.78,it(Qe.header,.77)),i.box(me,1.1,-st-.037,1.27,2.2,.136,.175),i.box(me,1.086,-st+.035,1.198,2.12,.01,.69),i.panel(me,1.595,-st+.043,.66,.165,e.get("end")),i.box(me-.47,1.02,-st+.062,.072,.19,.052,.28),i.rod([me-.462,1.03,-st+.092],[me-.331,1.03,-st+.092],.02,Hi);for(const t of Ve){const n=me+t*3.425;for(const s of[.25,.624,.979])i.box(n,s,-st+.08,3.5,.038,.05,.19);for(let s=-5;s<=5;s++)i.box(n+s*.334,.51,-st+.08,.026,1,.032,.22);i.panel(n,1.04,-st+.111,.52,.13,e.get("end"))}for(const t of[0,1]){const n=t===0?-1.71:Fe+1.71;i.panel(n,1.1,-st-15.81,4.49,5.05,.003);for(const s of Ve)i.box(n+s*1.833,1.14,-st-7.88,.12,5.3,15.76,it(Qe.concrete,.21)),i.box(n+s*1.757,1.11,-st,.23,4.8,.28,.17);i.box(n,3.23,-st-7.88,4,.46,15.76,.085),i.plane(n,-1.32,-st-7.88,3.83,15.76,.021);for(const s of Ve)i.box(n+s*.59,-1.154,-st-7.88,.075,.15,15.76,.234);for(let s=0;s<9;s++){const r=-st-1.6*s;for(const a of Ve)i.box(n+a*1.69,.96,r,.125,4.6,.082,.048);i.box(n,2.86,r,3.48,.21,.082,.056)}}}function Mg(i,e,t){for(let n=0;n<2;n++)for(let s=0;s<10;s++){const r=-st+6+s*12,a=new Xn;a.at(n?Fe:0,0,0,n?Xe:0,()=>{mg(a,r,12),vg(a,r,12);const u=(n*3+s)%6;As(a,t,r-4.8,1.48,.724,1.024,"print"+u),As(a,t,r-2.49,1.52,1.59,.43,"route"),As(a,t,r+.09,1.48,.724,1.024,"print"+(u+3)%6),As(a,t,r+2.03,1.48,.724,1.024,"print"+(u+1)%6),As(a,t,r+4.59,1.49,1.36,.338,s%2?"platform"+(2-n):"route")});const o=a.indexCount;a.at(n?Fe:0,0,0,n?Xe:0,()=>gg(a,r,12));const l=a.indexCount,c=n?-r:r;a.at(n?Fe:0,0,0,n?Xe:0,()=>_g(a,r,12));const f=a.build(i,e,"Platform "+(2-n)+" bay "+s);f.onBeforeRender=(u,h,d,_)=>{const{x:v,y:p,z:m}=d.position,S=n?Fe-v:v,T=p>.1&&v>=0&&v<=Fe&&Math.abs(m)<st&&S>p*zn/1.06+.1;_.setDrawRange(0,h.scale.y<0||T?o:Math.abs(c-m)>20?l:1/0)},f.onAfterRender=()=>f.geometry.setDrawRange(0,1/0)}for(const n of Ve){const s=new Xn;s.at(n===-1?0:Fe,0,0,n===-1?0:Xe,()=>xg(s,t)),s.build(i,e,"Tunnel "+n)}}const Mo=it(Qe.steel,.955),Sg=it(Qe.pillar,.985),So=it(Qe.steel,.61),yg=it(Qe.steel,.31);function Di(i,e,t,n,s,r,a,o,l=o,c=Dt,f=!1){for(const u of f?[0]:Ve){const h=e+u*s*.356,d=t+r*.5;i.rod([h,d,n],[h,c,n],.022,.175,8,!1),i.box(h,c-.015,n,.17,.032,.09,.35),i.box(h,d+.016,n,.095,.032,.083,.19)}i.box(e,t,n,s+.063,r+.073,a,.071),i.box(e,t,n,s+.05,r+.05,a+.008,Mo),i.box(e,t,n,s+.016,r+.019,a+.012,.078),i.panel(e,t,n+a/2+.007,s,r,o),l&&i.panel(e,t,n-a/2-.007,s,r,l,Xe)}function Eg(i,e){const t=[[.306,.405],[.307,.434],[.294,.455],[.263,.461],[.173,.457],[.082,.446],[-.022,.437],[-.096,.443],[-.143,.464],[-.178,.499],[-.197,.555],[-.214,.638],[-.237,.738],[-.253,.789],[-.271,.821],[-.291,.832],[-.305,.818],[-.291,.782],[-.269,.718],[-.231,.551],[-.202,.475],[-.153,.427],[-.071,.408],[.066,.423],[.184,.431],[.272,.433],[.29,.4],[.306,.405]],n=e?[-1,-.76,0,.76,1]:[-1,-.97,-.85,-.57,0,.57,.85,.97,1],s=n.map(a=>t.map(([o,l])=>{const c=Math.abs(a)**3;return[a*.246,l+c*(l<.68?.029:0)-Math.max(0,l-.77)*c*.94,o+c*(l>.54?.032:0)-Math.max(0,o-.21)*c*.41]}));for(let a=1;a<s.length;a++){const o=s[a-1],l=s[a];for(let c=1;c<t.length;c++)i.quad(o[c-1],l[c-1],l[c],o[c],c<=16?1:.69)}const r=[[0,1,26],[1,2,26],[2,3,26],[3,25,26],[3,4,25],[4,24,25],[4,5,24],[5,23,24],[5,6,23],[6,22,23],[6,7,22],[7,21,22],[7,8,21],[8,20,21],[8,9,20],[9,19,20],[9,10,19],[10,11,19],[11,18,19],[11,12,18],[12,17,18],[12,13,17],[13,16,17],[13,14,16],[14,15,16]];for(const a of Ve){const o=s[a<0?0:n.length-1];for(const[l,c,f]of r)i.tri(o[l],o[a<0?f:c],o[a<0?c:f],.881)}}function bg(i,e){for(const t of[-.142,.127])i.box(0,.353,t,2.52,.066,.062,yg);for(const t of[-.933,.933]){if(e)for(const n of[.228,-.238])i.box(t,.17,n,.052,.334,.052,So);else i.pipe([[t,.024,.228],[t,.288,.228],[t,.321,.204],[t,.329,.172],[t,.329,-.179],[t,.312,-.22],[t,.27,-.238],[t,.012,-.238]],.026,So);i.box(t,.098,0,.035,.032,.436,.23);for(const n of[.23,-.238])i.box(t,.017,n,.086,.033,.116,.067)}for(let t=-2;t<=2;t++)i.box(t*.51,.397,0,.259,.046,.34,.255),i.at(t*.51,0,0,0,()=>Eg(i,e))}function wg(i,e,t){i.box(0,.037,0,.476,.074,.438,.127),i.box(0,.359,0,.522,.599,.485,.52),i.box(0,.672,0,.533,.037,.501,.215),i.box(0,.695,0,.529,.012,.495,Mo),i.panel(0,.511,.243,.42,.163,e.get("bin"+t));const n=.26,s=.7,r=.246,a=-.246,o=.938,l=.056;for(const h of Ve){const d=h*n,_=[[d,s,r],[d,o,l],[d,o,a],[d,s,a]];h>0&&_.reverse(),i.quad(_[0],_[1],_[2],_[3],.465),i.beam([d,s,r],[d,o,l],.017,.025,So),i.box(d,o-.005,(a+l)/2,.016,.02,l-a,.265)}i.panel(0,(s+o)*.5,a,.52,o-s,.46,Xe),i.plane(0,o,(l+a)/2,.52,l-a,Mo);const c=.52,f=(h,d,_=0)=>[h,s+(o-s)*d+_,r*(1-d)+l*d+_];i.quad(f(-n,0),f(n,0),f(n,1),f(-n,1),.78);const u=(h,d,_,v,p)=>{i.quad(f(h-_,d-v,.003),f(h+_,d-v,.003),f(h+_,d+v,.003),f(h-_,d+v,.003),p)};if(t===0&&u(0,.5,c*.361,.123,.036),t===1)for(const h of[-.096,.096]){const d=f(h,.5,.002);i.rod(d,[h,d[1]+.005,d[2]+.007],.073,.071,18)}t===2&&u(0,.51,.177,.28,.047)}function Tg(i,e,t,n){i.rod([me,0,t],[me,Dt,t],Ls,Sg,36,!1),i.rod([me,.001,t],[me,.083,t],Ls+.008,.12,36),i.rod([me,Dt-.023,t],[me,Dt,t],Ls+.012,.31,36);const s=(r,a,o,l)=>{i.wrap(me,a,t,Ls+.003,...r,o,e.get(l))};for(const r of Ve)n%4===0?s([.68,.213],1.56,r*Xe/2,"toilet"):n%4===1?s([.27,.427],1.695,r*Xe/2,"smoking"):s([.412,.814],1.405,r*Xe/2,"times"),n%3!==0&&s([.26,.41],1.694,r>0?0:Xe,"smoking")}function Ag(i,e,t){for(const[l,c]of Hr.entries()){const f=new Xn;if(Tg(f,t,c,l),Math.abs(c)===6||Math.abs(c)===42||Math.abs(c)===24)for(const u of Ve){const d=(u===-1?2:1)===2?{tone:1,kind:Qe.board,tile:t.uv("board2")}:t.get("board1");Di(f,me+u*3.88,2.551,c-.633,2.51,.537,.141,d)}if(c===0||Math.abs(c)===30||Math.abs(c)===48)for(const u of Ve){const h=u===-1?2:1;Di(f,me+u*2.88,2.56,c+.24,2.32,.516,.151,t.get("platform"+h)),(c!==0||u===-1)&&Di(f,me+u*1.04,2.458,c-.191,.512,.512,.178,t.get("clock"),void 0,Dt,!0)}Math.abs(c)===54&&Di(f,me,2.533,c+(c<0?1.13:-1.13),1.42,.438,.105,t.get("exit")),f.build(i,e,"Column "+c)}const n=new cn,s=[!1,!0].map(l=>{const c=new Xn;for(const f of Ve)c.at(me+f*.382,0,0,f*Xe/2,()=>bg(c,l));return c.build(n,e,"Waiting seats")}),r=s[0];for(const l of Vs){const c=r.clone();c.name="Waiting seats "+l,c.position.z=l,c.userData.alternate=s[1].geometry,c.userData.original=c.geometry,i.add(c)}const a=new Xn;for(const l of Ve)for(let c=0;c<3;c++)a.at(me+l*.269,0,-l*(c-1)*.546,l*Xe/2,()=>wg(a,t,c));const o=a.build(n,e,"Recycling");for(const l of Go){const c=o.clone();c.position.z=l,c.name="Recycling "+l,i.add(c)}}const cs=it(Qe.steel,.95),Ds=it(Qe.steel,.7),Xo=it(Qe.lamp),os=it(Qe.header,.985),hh=it(Qe.tread),ls=_n/24,wr=Ke/24;function Rg(i,e){const t=It,n=Fe-It,s=-35.04/2;for(const o of[t,n])i.box(o,Ke*.5,s,.148,Ke,_n,os),i.box(o,Ke+.51,s,.142,1.02,_n,os),i.box(o,Ke+1.04,s,.167,.042,_n,cs),i.box(o,1.48,-Je,.223,2.96,.276,os),i.box(o,.063,-Je,.228,.126,.284,.122),i.panel(o,1.574,-Je+.139,.192,.303,e.get("smoking"));i.box(me,Ke/2,-mt-.128,Fe-2*t+.14,Ke,.256,os),i.box(me,(Ke+Dt+1.02)*.5,-Je+.02,Fe-2*t+.15,Ke-Dt+1.02,.13,os),i.box(me,Ke+1.04,-Je+.02,Fe-2*t+.19,.046,.156,cs),i.box(me,1.635,-mt-.274,2.079,.864,.03,.155),i.panel(me,1.635,-mt-.292,2.032,.82,e.get("directory"),Xe),i.panel(me,Ke-.64,-Je-.048,1.12,.346,e.get("transfer"),Xe),i.box(me,Dt-.072,-Je+.214,Fe-2*t,.14,.204,.922),i.box(me,Dt-.15,-Je+.217,Fe-2*t-.124,.026,.143,Xo),Di(i,me,2.52,-Je+1.88,1.47,.454,.14,e.get("gates"));const r=n-xi-.177,a=(n+xi)/2;for(let o=0;o<27;o++){const l=(o+1)*Ke/27,c=-Je-o*_n/27;i.box(a,l-.087,c-.16,r,.174,.32,.83),i.plane(a,l+.001,c-.158,r,.313,.806),i.box(a,l-.006,c+.007,r,.021,.05,.096),i.plane(a,l+.003,c-.035,r,.02,.98);for(const f of Ve)i.box(a+f*(r/2-.036),l-.012,c-.16,.053,.046,.32,.37)}for(const o of Ve){const l=a+o*(r*.5-.106),c=[[l,.69,-Je+.243],[l,.854,-Je+.243],[l,.93,-Je+.177],[l,.93,-Je],[l,Ke+.93,-mt],[l,Ke+.93,-mt-.15],[l,Ke+.875,-mt-.21],[l,Ke+.76,-mt-.21]];i.pipe(c,.031,cs);for(let f=0;f<8;f++){const u=f/7,h=-Je-_n*u,d=.88+Ke*u;i.rod([l,d-.145,h],[l,d+.05,h],.018,Ds),i.rod([l,d-.145,h],[l+o*.13,d-.145,h],.018,Ds)}}for(const o of[t+.136,xi-.04]){i.beam([o,.46,-Je],[o,Ke+.46,-mt],.186,1.102,Ds),i.beam([o,.34,-Je],[o,Ke+.34,-mt],.192,.37,.503),i.beam([o,.204,-Je],[o,Ke+.204,-mt],.204,.088,.117);const l=[];for(let c=0;c<=12;c++){const f=-Xe/2-c*Xe/12;l.push([o,.548+.43*Math.sin(f),-Je+.147-.33*Math.cos(f)])}l.push([o,.978,-Je]),l.push([o,Ke+.978,-mt]);for(let c=0;c<=12;c++){const f=Xe*.5-c*Xe/12;l.push([o,Ke+.548+.43*Math.sin(f),-mt-.148-.33*Math.cos(f)])}i.pipe(l,.056,.052,10);for(const c of[0,1]){const f=c===0?-Je:-mt,u=c*Ke;i.box(o,u+.431,f+(c===0?.13:-.13),.182,.83,.26,Ds),i.rod([o-.087,u+.543,f+(c===0?.14:-.14)],[o+.087,u+.543,f+(c===0?.14:-.14)],.332,cs,20)}}for(const o of[0,1]){const l=(t+xi+.096)/2,c=o?-mt-.48:-Je+.48,f=Ke*o;i.box(l,f+.014,c,1.137,.034,.953,hh);for(const u of Ve)i.box(l,f+.026,c+u*.445,1.156,.018,.035,.145)}}function Cg(i){const e=(It+xi+.096)/2;for(let t=-1;t<24;t++){const n=t*wr,s=-Je-t*ls;i.box(e,n-wr/2,s-ls/2,1.151,wr,ls,.25),i.plane(e,n+8e-4,s-ls/2,1.146,ls-.001,hh),i.box(e,n-.006,s-.008,1.147,.018,.02,.08),i.box(e,n-.008,s-.031,1.147,.02,.015,.96)}}function Pg(i){i.box(0,.42,0,.287,.82,1.73,cs),i.box(0,.865,0,.294,.128,1.705,.123),i.box(0,.906,-.345,.302,.082,1.01,.325),i.box(0,.953,.421,.287,.154,.655,Ds),i.box(0,1.043,.369,.198,.032,.222,.064),i.box(0,.48,.877,.177,.17,.017,.048),i.box(0,.785,.877,.161,.071,.029,.084),i.box(0,.805,.901,.14,.009,.018,.948),i.box(0,.421,.895,.028,.097,.007,.965);for(const e of Ve)i.beam([e*.055,.46,.895],[0,.52,.895],.012,.024,Xo),i.box(e*.275,.456,-.15,.31,.5,.027,.166),i.box(e*.246,.259,-.13,.184,.048,.014,cs)}function Lg(i,e){const t=it(Qe.upper),n=Ke+2.85;i.plane(me,Ke,0,Fe-.8,Je*2,t);for(const s of Ve){i.plane(me,Ke,s*(mt+Ot)/2,Fe-.8,Ot-mt,t);for(const a of[(.4+It)/2,Fe-(.4+It)/2])i.plane(a,Ke,s*(mt+Je)/2,It-.4,_n,t);const r=s>0?Fe-.4:.4;i.box(r,Ke+1.43,0,.132,2.87,Ot*2,it(Qe.wall)),i.box(r,Ke+.073,0,.159,.146,Ot*2,.113),i.box(r,Ke+2.33,0,.156,.073,Ot*2,.112);for(const a of[-8.65,0,8.65]){const o=s<0?1.45:Fe-1.45;i.rod([o,Ke,a],[o,n,a],.34,it(Qe.pillar),24,!1),i.rod([o,Ke,a],[o,Ke+.092,a],.355,.109,24),i.wrap(o,Ke+1.675,a,.343,.267,.422,-s*Xe/2,e.get("smoking"))}for(const[a,o]of[-24,-18,-12,-6,0,6,12,18,24].entries())a%2?i.panel(r-s*.076,Ke+1.525,o,.825,1.16,e.get("print"+a%6),-s*Xe/2):i.panel(r-s*.076,Ke+1.54,o,2.1,.567,e.get("route"),-s*Xe/2);i.plane(s<0?2.27:Fe-2.27,Ke+.003,0,.323,Ot*2,it(Qe.warning,.945)),i.at(s===-1?0:Fe,Ke,0,s===-1?0:Xe,()=>{i.box(me,1.44,-Ot-.106,Fe-.7,2.89,.22,os),i.box(me,1.46,-Ot+.035,5.58,2.87,.12,.225);for(let a=-2;a<=2;a++)i.at(me+a*1.038,0,-Ot+1.268,0,()=>Pg(i));for(let a=0;a<26;a++)i.box(me,.072+a*.088,-Ot+.114,5.58,.075,.02,.547);for(const a of Ve)i.box(me+a*2.827,1.375,-Ot+1.08,.17,2.75,2.172,.759),i.box(me+a*3.72,1.053,-Ot+.024,1.11,2.089,.139,.304),i.panel(me+a*3.72,1.593,-Ot+.102,.63,.158,e.get("end"));Di(i,me,2.452,-Ot+2.147,1.74,.536,.161,e.get(s<0?"north":"south"),void 0,2.85),Di(i,me,2.406,-10,1.438,.447,.15,e.get("gates"),e.get("transfer"),2.85)})}i.box(me,n+.04,0,Fe,.08,2*Ot,it(Qe.ceiling,.817));for(const s of[2.14,4.15,6.25,Fe-2.14])for(let r=-11;r<=11;r++){const a=r*2.4;i.box(s,n-.04,a,.218,.073,1.85,.22),i.box(s,n-.087,a,.198,.036,1.829,Xo)}}function Dg(i,e,t){const n=new cn;n.name="Upper landing";const s=new Xn;Lg(s,t),s.build(n,e,"Passage"),i.add(n);const r=Ve.map(a=>{const o=new Xn,l=new Xn;return o.at(a===-1?0:Fe,0,0,a===-1?0:Xe,()=>Rg(o,t)),l.at(a===-1?0:Fe,0,0,a===-1?0:Xe,()=>Cg(l)),o.build(i,e,"Stairway"),l.build(i,e,"Escalator")});return a=>{const o=a*1.34%1;for(let l=0;l<2;l++)r[l].position.y=wr*o,r[l].position.z=Ve[l]*ls*o}}const fh=""+new URL("jolt1-fiLoj8Yg.webp",import.meta.url).href,yo=""+new URL("jolt2-BS36xPh6.webp",import.meta.url).href,uh=""+new URL("kato-BRY-wwOl.webp",import.meta.url).href,dh=""+new URL("rescue-BZ976-Cd.webp",import.meta.url).href,ph=""+new URL("rescue-angles-YNKFlYP_.webp",import.meta.url).href,Ir=""+new URL("attention-DVO78VUO.webp",import.meta.url).href,Eo=""+new URL("stationstaff-BPC6Oa_D.webp",import.meta.url).href,bo=""+new URL("jolt3-BNhjgLfm.webp",import.meta.url).href,sc=""+new URL("passengers-1-Dc4B3UBT.webp",import.meta.url).href,rc=""+new URL("passengers-2-DJy62LM1.webp",import.meta.url).href,ac=""+new URL("passengers-3-qECKS1Pt.webp",import.meta.url).href,oc=""+new URL("passengers-4-BV8d8MxE.webp",import.meta.url).href,Ur={crouched:{uri:Eo,height:1.134,frames:[[39,381,21,547,203],[417,816,24,536,612],[866,1216,12,550,1044]]},reacting:{uri:Ir,height:1.768,frames:[[31,255,15,671,137],[292,504,14,670,381],[546,740,14,671,624],[785,963,15,670,871],[1010,1225,15,671,1124]]},kneeling:{uri:Ir,height:1.134,frames:[[119,575,695,1246,354],[686,1147,687,1245,905]]},attendant:{uri:Eo,height:1.717,frames:[[30,372,573,1243,198],[484,688,573,1244,616],[870,1219,574,1243,1044]]},reader:{uri:fh,height:1.68,frames:[[96,354,27,863,222],[423,703,26,863,581],[727,1006,27,864,916],[1055,1337,27,863,1250],[1430,1685,26,862,1547]]},readerReverse:{uri:yo,height:1.68,frames:[[79,323,16,720,185],[449,665,15,714,499],[745,994,16,716,833]]},witnessReverse:{uri:yo,height:1.68,frames:[[77,281,741,1437,183],[431,591,740,1432,498],[749,941,741,1436,833]]},friend:{uri:uh,height:1.87,frames:[[79,348,17,857,212],[451,689,18,861,566],[815,991,17,857,902],[1118,1350,18,858,1239],[1430,1697,18,857,1558]]},witness:{uri:bo,height:1.68,frames:[[65,260,588,1151,164],[336,530,589,1152,441],[617,758,589,1151,695],[838,1004,589,1149,943],[1114,1291,590,1151,1194]]},stranger:{uri:bo,height:1.695,frames:[[67,268,13,557,160],[355,527,12,559,445],[613,752,12,560,689],[849,1008,12,558,941],[1087,1286,13,558,1193]]},pair:{uri:dh,height:1.497,pair:!0,frames:[[35,556,18,856,299],[581,1202,22,854,967],[1262,1746,17,851,1507]]},pairAngles:{uri:ph,height:1.497,pair:!0,frames:[[110,717,13,836,486],[817,1482,12,834,1230]]},raincoat:{uri:sc,height:1.722,frames:[[50,233,26,604,137],[313,487,26,604,404],[561,703,25,603,644],[794,952,25,604,876],[1020,1202,25,604,1114]]},clerk:{uri:sc,height:1.628,frames:[[57,212,649,1232,140],[319,481,649,1233,391],[561,693,648,1231,635],[791,924,647,1231,872],[1048,1199,648,1232,1116]]},glasses:{uri:rc,height:1.746,frames:[[47,227,16,585,140],[289,482,16,586,396],[554,694,16,585,644],[812,952,14,584,890],[1036,1211,15,584,1116]]},headphones:{uri:rc,height:1.768,frames:[[42,240,624,1228,130],[300,481,625,1227,380],[564,719,624,1227,630],[808,945,623,1226,886],[1032,1224,624,1226,1125]]},elderly:{uri:ac,height:1.47,frames:[[59,210,17,599,135],[303,458,16,601,384],[546,706,18,601,641],[792,960,16,600,895],[1049,1211,16,598,1133]]},phone:{uri:ac,height:1.614,frames:[[38,222,637,1240,128],[301,482,637,1241,386],[530,729,637,1238,636],[791,970,636,1241,885],[1037,1223,636,1240,1133]]},newspaper:{uri:oc,height:1.282,seated:!0,frames:[[75,281,14,455,178],[383,619,14,455,515],[666,927,15,455,849],[989,1247,14,454,1156],[1334,1543,13,453,1438]]},seated:{uri:oc,height:1.231,seated:!0,frames:[[89,278,486,967,178],[383,600,487,967,511],[657,916,486,967,836],[977,1238,487,966,1149],[1349,1532,486,966,1438]]}};function De(i,e,t,n,s=1){const r=Ur[i==="observer"?"crouched":i];return{role:i,x:e,z:t,facing:n*Xe/180,height:r.height*s,seated:!!r.seated,foot:r.pair?-1.219:0}}function mh(i){if(i==="empty")return[];const e=i==="express"?[De("headphones",1.11,.491,-94),De("raincoat",1.43,-1.7,-67),De("clerk",1.98,-2.5,-75),De("glasses",1.87,-5.22,-127),De("phone",2.67,-7.3,-119),De("seated",4.746,-8.5,-90),De("elderly",3.7,-.198,-70)]:i==="after"?[De("attendant",2.83,-.16,-87),De("crouched",.464,-4.15,-92),De("raincoat",1.496,1.243,131),De("glasses",1.966,-1.415,45),De("headphones",1.265,-3.63,82),De("phone",4.085,-.532,98),De("clerk",2.23,-9.698,161)]:Gn(i)?[De("witness",2.046,1.36,-118),De("pair",-1.804,-4.54,83),De("observer",.564,-5.027,-82),De("raincoat",.597,-1.93,i==="attention"?21:-124),De("glasses",1.599,-2.51,i==="attention"?12:-102),De("clerk",1.482,.09,i==="attention"?26:-88),De(i==="attention"?"reacting":"headphones",.824,-.653,i==="attention"?38:-99),De("phone",.697,-6.753,-49),De("elderly",2.88,-1.65,-89),De("newspaper",4.746,-2.5,-90),De("clerk",2.88,-8.57,-43,.966),De("glasses",1.806,-9.59,-23,.974),De("headphones",1.677,-10.61,-27,.982),De("raincoat",.843,10.73,-169,1.04),De("phone",1.238,8.355,-153,1.03)]:[De(i==="friends"?"witness":"reader",2.22,1.55,i==="opening"?-90:-77),De("raincoat",.767,-3.27,-111),De("glasses",1.04,-4.28,-88),De("clerk",1.41,-7.37,-107),De("headphones",i==="opening"?3.37:2.656,-4.46,163),De("phone",3.99,-.48,-165),De("glasses",3.933,-2.057,-154,.974),De("stranger",.657,-11.26,-91),De("newspaper",4.746,-2.5,-90)];return e.push(De("seated",me+.454,9,90),De("phone",8.93,i==="friends"?7.92:3.86,115),De("raincoat",8.59,-5.39,83,1.028),De("clerk",9.26,-6.62,77,.972),De("glasses",7.07,12.66,-21,.948),De("seated",me-.454,26.49,-90),De("headphones",8.75,-22.65,84,.97),De("clerk",2.66,17.82,7,1.04),De("phone",1.42,-22.95,-92,.95),De("raincoat",1.25,-28.6,-157,1.036),De("seated",me-.454,-32.5,-90),De("glasses",8.4,30.74,96),De("clerk",1.92,-42.24,-74),De("headphones",1.47,39.57,-54),De("raincoat",8.98,-50.43,81),De("phone",9.28,49.79,87,1.024)),(i==="wait"||i==="friends")&&e.push(De("friend",1.656,.782,-92)),(i==="opening"||i==="directions")&&e.push(De("clerk",3.954,-5.81,165,1.035)),i==="friends"&&e.push(De("raincoat",3.53,1.189,178,1.018)),(i==="wait"||i==="directions")&&e.push(De("elderly",i==="wait"?3.66:3.09,1.007,-77)),Gn(i)||e.push(De("clerk",1.242,8.88,-90,1.02),De("headphones",3.52,10.106,175)),e}function Ig(i,e){const t=i.map(n=>{const s=n.x+(n.seated?Math.sign(n.x-me)*.507:0);return Us(s,n.z,n.role==="pair"?.496:n.seated?.24:.28,!0)});return(Gn(e)||e==="express")&&t.push(Us(.473,1.07,.246,!0)),t}function Ug(i,e){const t=new Xn;return t.at(.473,0,1.07,Xe/2+.08,()=>{t.box(0,.116,0,.48,.203,.225,.357),t.rod([-.239,.191,0],[.239,.191,0],.112,.419,16),t.box(0,.303,0,.455,.012,.018,.107),t.box(.172,.31,0,.035,.014,.016,it(Qe.steel));for(const n of[-.129,.129])t.box(n,.123,0,.032,.23,.24,.164),t.rod([n-.016,.192,0],[n+.016,.192,0],.12,.146,18);for(const n of[-.109,.109])t.pipe([[-.129,.22,n],[-.129,.326,n],[-.111,.374,n],[-.068,.391,n],[.071,.391,n],[.11,.379,n],[.131,.32,n],[.131,.22,n]],.016,.194)}),t.build(i,e,"Shoulder bag")}function Ng(i,e,t){const[n,s,r,a,o]=e,l=a-r+1,c=[];for(let u=0;u<=t;u++){let h=s,d=n;const _=Math.round(a-(a-r)*u/t);for(let v=-2;v<=2;v++){const p=(_+v)*i.width*4+3;for(let m=n;m<=s;m++)i.data[p+m*4]>126&&(h=Math.min(m,h),d=Math.max(m,d))}c.push({mid:((h+d)*.5-o)/l,radius:Math.max((d-h)*.5/l,.012)})}return c.map((u,h)=>{let d=0,_=0;for(let v=-2;v<=2;v++){const p=c[Oe(h+v,0,t)],m=(3-Math.abs(v))/9;d+=p.mid*m,_+=p.radius*m}return{mid:d,radius:_}})}function Fg(i,e){const t=i.uri===fh||i.uri===yo||i.uri===uh||i.uri===bo||i.uri===Ir,n=i.pair?30:t?17:10,s=i.pair?48:t?45:28,r=i.frames.map(o=>Ng(e,o,s)),a=i.frames.length-1;return i.frames.map(([o,l,c,f,u],h)=>{const d=new xn,_=[],v=[],p=[],m=f-c+1,S=h+(a===1?1:a/2),T=r[S>a?2*a-S:S],E=[0,0],A=[];if(!i.seated&&!i.pair)for(const w of[0,1]){const g=w?u+3:o,y=w?l:u-3;let U=g,P=y;for(let D=0;D<m*.04;D++){let F=0;for(let G=g;G<=y;G++)e.data[((f-D)*e.width+G)*4+3]>160&&(F===0&&(U=G),P=G,F++);if(F>=4){E[w]=Math.max(0,D-1)/m;const G=f-D-Math.ceil(m*.012);for(let C=g;C<=y;C++)e.data[(G*e.width+C)*4+3]>160&&(U=Math.min(U,C),P=Math.max(P,C));A.push([((U+P)*.5-u)/m,(P-U)/m,E[w]]);break}}}for(let w=0;w<=s;w++){const g=i.pair?Math.max(4,w):w,{mid:y,radius:U}=r[h][g],P=T[g],D=P.mid*(S>a?1:-1);for(let F=0;F<=n;F++){const G=o-4+(l-o+8)*F/n,C=f+4-(f-c+8)*w/s,k=(G-u)/m,X=(f-C)/m,z=Oe((k-y)/(U+.022),-1,1),j=Math.sqrt(1-z*z),W=(i.seated?D:Oe(D,-.025,.025))*.68+Math.min(.19,P.radius)*(.48*j+.22),Q=(E[0]+(E[1]-E[0])*Oe(k*29+.5,0,1))*Oe(1-X*6,0,1);if(_.push(k,X-Q,W-Q*1.68),v.push(G/e.width,C/e.height),w<s&&F<n){const ee=w*(n+1)+F;p.push(ee,ee+1,ee+n+2,ee,ee+n+2,ee+n+1)}}}return d.setAttribute("position",new bt(_,3)),d.setAttribute("uv",new bt(v,2)),d.setIndex(p),d.userData.contacts=A.map(([w,g,y])=>{const U=Oe(Math.round((w*m+u-o+4)/(l-o+8)*n),0,n);return{x:w,width:Oe(g*.76,.045,.12),z:_[3*U+2]-.38*y}}),d})}function Og(i,e){const t=new xn,n=new bt(new Float32Array(e*24),3),s=[],r=[];for(let c=0;c<e*2;c++){const f=c*4;s.push(-1,-1,1,-1,1,1,-1,1),r.push(f,f+1,f+2,f,f+2,f+3)}t.setAttribute("position",n),t.setAttribute("uv",new bt(s,2)),t.setIndex(r);const a=new Ut(t,new qt({side:ln,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,blending:Aa,vertexShader:`varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;
      void main(){
        float d=dot(v,v);
        float contact=(1.-smoothstep(.002,.34,d))*.47+(1.-smoothstep(.0,.92,d))*.39;
        gl_FragColor=vec4(1.-contact,1.,1.,1.);
      }`}));a.frustumCulled=!1,a.renderOrder=1,a.name="Ink at foot level";const o=new cn;o.add(a),i.add(o);let l=0;return{add(c){const f=Math.cos(c.rotation.y),u=Math.sin(c.rotation.y),h=c.scale.x;for(const d of c.geometry.userData.contacts){const _=d.x*h,v=d.z*c.scale.z;for(let p=0;p<4;p++){const m=_+(p===1||p===2?1:-1)*(d.width*Math.abs(h)+.022),S=v+(p>1?.107:-.135);n.setXYZ(l++,c.position.x+m*f+S*u,.003,c.position.z-m*u+S*f)}}},commit(){t.setDrawRange(0,l/4*6),n.needsUpdate=!0,l=0}}}function Bg(i,e){return new qt({side:ln,uniforms:{portrait:{value:i},passing:e},vertexShader:`
      varying vec2 page;
      varying vec3 worldPos;
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        page=uv;
        worldPos=w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      uniform sampler2D portrait;
      uniform float passing;
      varying vec2 page;
      varying vec3 worldPos;
      void main(){
        vec4 color=texture2D(portrait,page);
        if(color.g<.46)discard;
        float wash=clamp((color.r-.38)*1.057+.403,0.,1.);
        float z=distance(worldPos,cameraPosition);
        if(passing> -68.&&worldPos.x<4.5){
          // The approaching headlamps pick out inked folds closest to the
          // rails. Window light sweeps past as each carriage goes by.
          float ahead=passing-worldPos.z;
          float falloff=exp(-.52*max(.0,worldPos.x));
          float glare=exp(-.56*abs(ahead+1.4));
          float glass=.5+.5*cos(3.401*ahead);
          float windows=smoothstep(.0,1.,ahead)*(1.-smoothstep(106.,110.,ahead))*glass;
          float facing=clamp(.47-.45*normalize(cross(dFdx(worldPos),dFdy(worldPos))).x,.15,1.);
          float glints=clamp(fwidth(wash)*.48,0.,.19);
          wash+=falloff*(glare*(.092+glints+.38*facing*wash)+windows*.088*wash);
        }
        wash=mix(wash,.28,smoothstep(22.,77.,z)*.53);
        gl_FragColor=vec4(wash,.5,.48,.5);
      }`})}function zg(i){const e=Si(2048,256),t="#343434";de(e,"#cfcfcf",0,0,2048,256);for(let r=0;r<8;r++){const a=r*256;de(e,"#272727",a+6,36,244,188,7),de(e,"#888",a+10,41,236,178,6),de(e,"#999",a+12,46,231,70),de(e,"#383838",a+13,117,230,5),de(e,"#272727",a+116,41,5,180),r%3===0&&de(e,"#e7e7e7",a+46,75,112,33)}de(e,"#151515",0,211,2048,38);const s=["clerk","raincoat","headphones","phone","glasses","elderly","clerk","phone"];for(const[r,a]of[173,384,561,813,1101,1232,1520,1685].entries()){const{uri:o,frames:l}=Ur[s[r]],[c,f,u,h]=l[[3,1,4,2,0,1,4,0][r]],d=356+r%3*14,_=d*(f-c)/(h-u);e.drawImage(i.get(o),c,u,f-c,h-u,a-_*.5,40+r%2*13,_,d)}for(let r=0;r<4;r++){const a=r*512+32;de(e,"#161616",a-2,0,13,256),de(e,"#ececec",a,0,7,256)}for(let r=83;r<2048;r+=89){de(e,t,r-5,0,10,39),de(e,"#b3b3b3",r-3,0,6,38);for(const[a,o]of[["#111",7],["#f5f5f5",4]])In(e,a,o,r,39,r+14,63,r-14,63,r,39)}return Ms(e)}function kg(i){const e=Si(576,450);return de(e,"#797979",0,0,576,450),de(e,"#303030",-11,69,192,327,28),de(e,"#cecece",-5,81,172,301,18),de(e,"#bdbdbd",195,29,235,321,8),de(e,"#545454",216,89,199,141,14),de(e,"#313131",268,172,211,222,51),de(e,"#dedede",32,0,450,29),de(e,"#222",0,43,576,8),de(e,"#393939",515,0,8,390),e.drawImage(i.get(Eo),22,568,355,374,143,121,356,375),de(e,"#505050",0,395,576,55),de(e,"#ccc",0,395,576,4),Ms(e)}async function Hg(i,e){const t=new Yc,n={value:-100},s=new Map,r=Object.values(Ur),a=new Map,o=new Set([dh,ph,Ir]),l=async m=>{const S=await t.loadAsync(m);o.has(m)||a.set(m,S.image);const T=document.createElement("canvas"),{width:E,height:A}=S.image;T.width=E,T.height=A;const w=T.getContext("2d",{willReadFrequently:!0});w.drawImage(S.image,0,0);const g=w.getImageData(0,0,E,A);T.width=T.height=0;const y=new Uint8Array(E*A*2);for(let D=0;D<E*A;D++)y[D*2]=g.data[D*4],y[D*2+1]=g.data[D*4+3];const U=new Bo(y,E,A,ni);U.generateMipmaps=!0,U.minFilter=Ln,U.magFilter=zt,U.anisotropy=4,U.needsUpdate=!0,S.dispose();const P=Bg(U,n);for(const[D,F]of Object.entries(Ur))F.uri===m&&s.set(D,Fg(F,g).map(G=>({geometry:G,material:P})))},c=[...new Set(r.map(m=>m.uri))].filter(m=>!o.has(m));let f=0;await Promise.all(c.map(async m=>{await l(m),i(++f,c.length)}));let u,h=!1;const d=()=>u||(u=Promise.all([...o].map(l)).then(()=>{const[m,S,T]=s.get("pair"),[E,A]=s.get("pairAngles");s.set("pair",[m,E,S,A,T]);const[w,g,y]=s.get("crouched"),[U,P]=s.get("kneeling");s.set("observer",[w,U,g,P,y]),h=!0}).catch(m=>{throw u=void 0,m}),u);e&&await d();const _=zg(a),v=kg(a);return a.clear(),{place:(m,S)=>{const T=Og(m,S.length),E=S.map(g=>{const y=s.get(g.role),U=s.get(g.role+"Reverse"),P=new Ut(y[0].geometry,y[0].material);P.name=g.role,P.position.set(g.x,g.foot,g.z),m.add(P);const D=Xe/(y.length-1);let F=99;return G=>{const C=G.x-g.x,k=G.z-g.z,z=(Xm(Math.atan2(C,k)-g.facing+Xe,2*Xe)-Xe)/D,j=Math.abs(F-z)>.55?Math.round(z):F;F=j;const W=Oe(Math.abs(j),0,y.length-1),Q=j<0&&W!==y.length-1,ee=Q&&U,we=ee?ee[W-1]:y[W];P.geometry=we.geometry,P.material=we.material,P.userData.rotation=j,P.rotation.y=g.facing+j*D+(z-j)*D*(y.length===3?.86:.46),P.scale.set(Q&&!ee?-g.height:g.height,g.height,g.height),T.add(P)}});let A=1/0,w=1/0;return g=>{if(!(Math.abs(A-g.x)+Math.abs(w-g.z)<.002)){A=g.x,w=g.z;for(const y of E)y(g);T.commit()}}},interior:_,driver:v,pass:n,prepareRescue:d,get rescueReady(){return h}}}const Hn=it(Qe.steel,.856),lc=it(Qe.lamp,1.08),wo=it(Qe.glass,.995),cc=it(Qe.aluminium,.97),mn=17.9,hc=6,ya=15.8,Ea=1.52,ba=82,Gg=1.42,Vg=-1.71,_i=mn/2;function Wg(i,e,t){const n=e===0;i.box(0,-.144,0,2.966,.279,mn,.417),i.box(0,2.192,0,2.89,.24,mn,.83),i.box(0,2.342,-.04,2.548,.154,mn-.25,.56),i.box(0,-.481,0,1.968,.4,mn*.718,.166);for(const s of Ve){const r=s*(_i-2.411);i.box(0,-.645,r,2.27,.379,3.145,.144);for(const a of Ve){const o=r+a*1.045;i.rod([-.919,-.862,o],[.919,-.862,o],.087,.21);for(const l of[-.59,.59])i.rod([l-.069,-.858,o],[l+.082,-.858,o],.237,.252,12),i.rod([l-.015,-.858,o],[l+.027,-.858,o],.28,Hn,12)}}i.box(0,1,-_i,2.954,2.36,.094,.375),i.box(0,1,-_i-.196,1.51,2.09,.36,.062),n||i.box(0,1,_i,2.98,2.4,.078,.343);for(const s of Ve)i.at(1.476*s,0,0,Xe/2*s,()=>{i.box(0,.384,0,mn,.991,.1,.889),i.box(0,1.989,0,mn,.48,.1,1.005);for(const r of[.589,1.946])i.box(0,r,.053,mn,.147,.014,.239);for(const r of[.21,.247,.284,.811,1.833,2.12])i.box(0,r,.057,mn,.014,.017,Hn);i.box(0,.011,.055,mn,.048,.021,Hn);for(let r=0;r<3;r++){const a=(r-1)*5.547;i.box(a,1,.044,1.579,2.05,.067,.082);for(const o of Ve){const l=a+.369*o;i.box(l,1.002,.079,.724,1.967,.02,.966),i.box(l,1.268,.097,.526,.883,.021,.155),i.panel(l,1.268,.109,.479,.817,wo),i.panel(l,.587,.092,.725,.146,.29)}for(const o of Ve){const l=a+o*1.785;i.box(l,1.298,0,2.007,.993,.1,.91),i.box(l,1.296,.056,1.763,.883,.018,.114),i.panel(l,1.296,.069,1.697,.819,wo),i.box(l,1.416,.073,1.72,.034,.016,Hn),i.box(l+.21,1.294,.074,.029,.838,.015,.248),i.box(l+.083,1.63,.078,.61,.102,.012,.95)}}for(const r of Ve){const a=(_i-.307)*r;i.box(a,1.29,0,.623,1.08,.112,.916),i.panel(a,.693,.061,.53,.209,t.get("car"))}i.box(2.475,2.016,.077,1.145,.391,.032,.121),i.panel(2.475,2.016,.095,1.044,.344,t.get("front"))})}function Xg(i,e){i.at(0,0,_i,0,()=>{i.box(0,.997,0,3.019,2.532,.29,cc),i.box(0,1.49,.145,2.992,1.383,.068,.058),i.box(0,.437,.168,3.02,.383,.046,.137),i.box(0,.724,.174,3.02,.239,.047,.271),i.box(0,-.211,.058,2.946,.22,.3,.536),i.box(0,-.481,-.214,2.41,.453,.56,.124),i.box(0,-.743,-.224,2.23,.116,.46,.302),i.box(0,-.503,.101,.59,.21,.413,.155),i.rod([0,-.508,.124],[0,-.508,.388],.114,.058,16);for(const t of Ve)i.beam([t*.333,-.336,.061],[t*.895,-.643,.079],.076,.077,Hn),i.rod([t*.89,-.68,.085],[t*.89,-.284,.085],.055,.113),i.box(t*1.08,-.503,.071,.057,.378,.077,.345);for(const[t,n]of[[-1.052,.775],[-.288,.622],[.773,1.3]])i.panel(t,1.402,.191,n,1.032,t>.7?it(Qe.cab):wo),i.panel(t,1.887,.198,n-.035,.052,.94),i.panel(t,.931,.198,n-.08,.033,.25);for(const t of[-.65,.064])i.box(t,1,.196,.031,2.158,.046,.049);i.box(-.291,-.061,.201,.713,.027,.019,.041),i.box(.128,1.255,.219,.022,.271,.022,Hn),i.box(-.286,1.265,.213,.021,.775,.026,.117),i.panel(.791,2.031,.189,1.183,.251,e.get("front")),i.panel(.975,.047,.181,.476,.241,e.get("car"));for(const t of Ve){i.box(1.279*t,.66,.204,.39,.259,.037,Hn),i.box(1.279*t,.66,.226,.342,.24,.06,.047),i.box(1.29*t,.095,.155,.347,.195,.022,cc);for(const n of Ve)i.rod([1.28*t+.156*n,.755,.251],[1.28*t+.156*n,.755,.259],.009,Hn,6),i.rod([1.28*t+.156*n,.568,.251],[1.28*t+.156*n,.568,.259],.009,Hn,6);i.box(1.279*t,.66,.267,.293,.175,.02,lc);for(const n of[.194,.384,.59,.778])i.rod([t*n,.685,.2],[t*n,.685,.215],.055,n===.384?lc:.19,16);i.beam([t*.927,.852,.234],[t*.314,1.22,.227],.023,.033,.071),i.beam([t*.317,1.137,.239],[t*.317,1.65,.239],.02,.036,.074),i.box(t*1.45,-.173,.205,.177,.195,.046,Hn)}})}class qg{group=new cn;elapsed=-1;held=!1;finished=!1;run=0;material;get active(){return this.elapsed>=0}get nose(){return this.group.position.z}get length(){return hc*(mn+.45)}get duration(){return Ea+(2*ba+this.length)/ya}get progress(){return this.active?this.elapsed/this.duration:0}get moving(){return this.active&&!this.held}seek(e,t=!0){this.finished=!1,this.held=t,this.elapsed=Math.max(0,Math.min(this.duration,e)),this.tick(0)}mark(){this.seek(Ea+(Gg+ba)/ya)}gust(e,t){if(!this.active)return 0;const n=this.nose-e;return n<-8||n>this.length+12?0:(.52*Math.min(1,Math.max(0,(n+2)/6),Math.max(0,(this.length-n+12)/12))+.76*Math.exp(-Math.abs(n-1.3)*.48)+.38*Math.exp(-Math.abs(n-this.length-3)*.44))*Math.exp(-Math.abs(t)*.38)}constructor(e,t,n){this.material=t,this.group.name="Express",this.group.visible=!1;for(let s=0;s<2;s++){const r=new Xn;Wg(r,s,n),s||Xg(r,n);const a=r.build(this.group,t,"Car "+(s+1));if(a.position.z=-_i-s*(mn+.45),s===1)for(let o=2;o<hc;o++){const l=a.clone();l.name="Car "+(o+1),l.position.z=-_i-o*(mn+.45),this.group.add(l)}}this.group.position.set(Vg,0,-83),e.add(this.group)}start(){this.active||(this.run++,this.seek(0,!1))}stop(e=!1){this.finished=e,this.elapsed=-1,this.held=!1,this.group.visible=!1,this.material.uniforms.arrival.value=0,this.material.uniforms.trainOn.value=0}tick(e){if(!this.active)return;this.held||(this.elapsed+=e);const t=-ba+Math.max(0,this.elapsed-Ea)*ya;if(this.elapsed>this.duration){this.stop(!0);return}this.group.position.z=t,this.group.visible=t>-76,this.material.uniforms.trainOn.value=1,this.material.uniforms.trainZ.value=t,this.material.uniforms.arrival.value=t<61&&this.elapsed%1.2<.88?1:0}}function Yg(){const i=document.createElement("canvas");i.width=1300,i.height=336;const e=i.getContext("2d",{willReadFrequently:!0}),t=["ゴ","オ","オ","ォ","ォ","ッ"];e.lineJoin="round",e.lineCap="round",e.textBaseline="middle",e.textAlign="center";for(const[n,s]of[[68,"#060606"],[58,"#fff"],[19,"#050505"]])t.forEach((r,a)=>{e.save(),e.translate(197+198*a,179-a*5),e.transform(.84,-.039,-.42,1,0,0),e.font="900 "+(244-a*5)+"px "+Gr,e.strokeStyle=s,e.lineWidth=n,e.strokeText(r,0,0),n===19&&(e.fillStyle=s,e.fillText(r,0,0)),e.restore()});return Ms(e,!0,!0)}class Kg{word=new Ut(new ii(1,1),new qt({uniforms:{print:{value:Yg()}},vertexShader:`
      varying vec2 t;
      void main(){
        t=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D print;
      varying vec2 t;
      void main(){
        vec4 ink=texture2D(print,t);
        if(ink.g<.72)discard;
        gl_FragColor=vec4(ink.r,.5,.48,.5);
      }`}));enabled=!0;local=new H;get mesh(){return this.word}pose(e,t,n){const s=this.word;s.visible=!1;const r=e.position.z-t;if(!n||!this.enabled||e.position.y>3.05||r<.4||r>31||e.position.x>7||(s.position.set(-1.97,2.428,t+.82),this.local.copy(s.position).applyMatrix4(e.matrixWorldInverse),this.local.z>=0))return;const a=-this.local.z*2*Math.tan(e.fov*Math.PI/360),l=Math.min(3.89,a*.59,e.aspect*a*.65)*Oe((31-r)/3,0,1)*Oe((r-.4)/1.73,0,1),c=a*e.aspect*.5;if(e.aspect<1&&Math.abs(this.local.x)<c*1.12){const f=.88*c-l/2;this.local.x=Oe(this.local.x,-f,f),s.position.copy(this.local).applyMatrix4(e.matrixWorld)}s.scale.set(l,l*336/1300,1),s.quaternion.copy(e.quaternion),s.rotateZ(.207),s.visible=l>.09}}function Zg(){const i=[],e=[],t=Wo(271);for(let a=0;a<6;a++)for(let o=0;o<36;o++){const l=-.092-t()*.025,c=.18+t()*1.915,f=-a*18.35-t()*14.2,u=(t()*.0059+.0029)*(o%4===0?1.5:1),h=1.15+t()*4.16,d=o%5===0?.98:.008;i.push(l,c,f,l,c-u,f-h*.65,l,c,f-h,l,c,f-h,l,c+u*.42,f-h*.65,l,c,f);for(let _=0;_<6;_++)e.push(d)}const n=new xn;n.setAttribute("position",new bt(i,3)),n.setAttribute("tone",new bt(e,1));const s=new qt({side:ln,depthWrite:!1,transparent:!0,vertexShader:`
    attribute float tone; varying float c,alpha;
    void main(){
      c=tone;
      vec4 eye=modelViewMatrix*vec4(position,1.);
      alpha=.63*smoothstep(.5,3.,-eye.z)*(1.-smoothstep(9.,24.,-eye.z));
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`
      varying float c,alpha;
      void main(){gl_FragColor=vec4(c,.97,.5,alpha);}
    `}),r=new Ut(n,s);return r.renderOrder=2,r.name="Express · speed ink",r}function $g(){const i=Wo(111),e=[],t=[],n=[],s=[];for(let l=0;l<21;l++){const c=l===0?1.16:-54+l*5.38+i()*1.27,f=.19+i()*.61,u=l===0?.7:i(),h=l===0?1.37:i()*.55+.77,d=e.length/3;for(let _=0;_<=5;_++)for(const v of Ve){const p=_/5,m=(v+1)*.5;e.push((p-.5)*.145*h,.016*Math.abs(p-.5)*h,v*.033*h),n.push(p,m),t.push(f,c,u);const S=d+_*2;_&&v<0&&s.push(S-2,S-1,S,S-1,S+1,S)}}const r=new xn;r.setAttribute("position",new bt(e,3)),r.setAttribute("origin",new bt(t,3)),r.setAttribute("uv",new bt(n,2)),r.setIndex(s);const a=new qt({side:ln,uniforms:{head:{value:-80}},vertexShader:`
      attribute vec3 origin;
      uniform float head;
      varying vec2 v;
      varying float value,visible;
      mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      void main(){
        v=uv;
        float phase=head-origin.y;
        float seed=origin.z;
        float t=clamp((phase+3.)/(25.+seed*13.),0.,1.);
        float lift=sin(3.14159*t)*exp(-t*.67);
        float height=lift*(.25+.85*seed)*(.864+.18*sin(18.*t+seed*4.));
        float pitch=t*12.5663 + lift*.32*sin(t*24.);
        vec3 p=position;
        p.y+=.013*lift*sin(uv.x*5.+21.*t);
        p.zy=rotate(pitch)*p.zy;
        p.xz=rotate(seed*6.28+t*8.5)*p.xz;
        p+=vec3(origin.x+lift*(.58+.22*sin(17.*t+seed)),.008+height,origin.y+t*(2.+seed*3.6));
        value=.74+.2*cos(pitch)+.068*sign(uv.x-.5);
        visible=step(.001,t)*step(t,.999);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float value,visible;
      varying vec2 v;
      void main(){
        if(visible<.5)discard;
        float stripe=step(.84,v.x)*step(v.x,.903);
        float code=step(.125,v.x)*step(v.x,.40)*step(.59,v.y)*step(v.y,.87)*step(.38,fract(v.x*33.));
        gl_FragColor=vec4(value-.65*stripe-.51*code,.5,.9,.47);
      }
    `}),o=new Ut(r,a);return o.frustumCulled=!1,o.name="Express · tickets",o}class Jg{group=new cn;strokes=Zg();tickets=$g();constructor(){this.group.add(this.tickets,this.strokes),this.group.visible=!1}position(e,t,n){this.group.visible=e.group.visible,this.group.visible&&(this.strokes.position.z=e.nose,this.strokes.visible=t&&(!n||e.held),this.tickets.visible=!n||e.held,this.tickets.material.uniforms.head.value=e.nose)}}class Qg{all=new Lr;populations=new Map;moment="wait";elapsed=0;frustum=new zs;clip=new St;belts=[];seats=[];candidates=[];intersection=new H;belt;wardrobe;contacts=ag();structure=new cn;print;train;lettering=new Kg;wake=new Jg;minimalMotion=!1;constructor(e,t,n){this.wardrobe=t,this.print=new fg(e,n,this.contacts.map,t.interior,t.driver);const s=this.print.ink;this.all.add(this.structure),Mg(this.structure,s,n),Ag(this.structure,s,n),this.belt=Dg(this.structure,s,n),this.structure.updateMatrixWorld(),this.structure.traverse(a=>{if(!(a instanceof Ut))return;a.name==="Escalator"&&this.belts.push(a),a.userData.alternate&&this.seats.push(a);const o=new Vi().setFromObject(a);a.name==="Escalator"&&o.expandByScalar(.4),this.candidates.push({mesh:a,bounds:o,distance:0})});const r=new cn;this.train=new qg(r,s,n),this.all.add(r,this.lettering.mesh,this.wake.group),this.select("wait")}select(e){if(this.moment===e&&this.populations.has(e))return;const t=this.populations.get(this.moment);t&&(t.group.visible=!1),this.moment=e;let n=this.populations.get(e);const s=this.print.ink.uniforms,r=mh(e);if(this.contacts.paint(r),this.print.invalidate(),!n){const a=new cn;n={group:a,project:this.wardrobe.place(a,r)},(Gn(e)||e==="express")&&Ug(a,this.print.ink),this.all.add(a),this.populations.set(e,n)}n.group.visible=!0,s.arrival.value=Gn(e)?1:0}needsIdleFrame(e){return this.minimalMotion?!1:(this.frustum.setFromProjectionMatrix(this.clip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.belts.some(t=>this.frustum.intersectsObject(t)))}pick(e){const t=this.intersection,n=this.candidates.filter(r=>r.bounds.containsPoint(e.ray.origin)?(r.distance=0,!0):e.ray.intersectBox(r.bounds,t)?(r.distance=t.distanceTo(e.ray.origin),r.distance<=e.far):!1);n.sort((r,a)=>r.distance-a.distance);let s;for(const r of n){if(s&&r.distance>s.distance+1e-4)break;const a=e.intersectObject(r.mesh,!1)[0];a&&(!s||a.distance<s.distance)&&(s=a)}return s}advance(e){this.elapsed+=e,this.belt(this.elapsed),this.train.tick(e)}draw(e,t=!1){if(this.print.reuseBackdrop(e,t&&!this.train.active,this.elapsed))return;for(const l of this.seats)l.geometry=Math.abs(e.position.z-l.position.z)<13?l.userData.original:l.userData.alternate;const n=this.populations.get(this.moment);this.wardrobe.pass.value=this.train.active?this.train.nose:-100,n.project(e.position);const s=n.group.getObjectByName("reader");s&&(s.visible=!t);const r=this.train.moving&&!t&&!this.minimalMotion&&e.position.y>0&&e.position.y<3?this.train.gust(e.position.z,e.position.x):0,a=e.position.y,o=e.rotation.z;r>0&&(e.position.y+=.006*r*Math.sin(this.train.elapsed*62),e.rotation.z+=.0026*r*Math.cos(this.train.elapsed*29.5)),this.wake.position(this.train,this.lettering.enabled,this.minimalMotion),e.updateMatrixWorld(),this.lettering.pose(e,this.train.nose,this.train.group.visible),this.print.render(this.all,e),r>0&&(e.position.y=a,e.rotation.z=o,e.updateMatrixWorld()),s&&(s.visible=!0)}inspect(e,t){const n=this.populations.get(this.moment).group;for(const v of e.intersectObjects(n.children,!1)){if(v.distance>Math.min(t?.distance??9,9))break;if(!(v.object instanceof Ut)||!v.uv||v.object.material===this.print.ink)continue;const p=v.object.material.uniforms.portrait.value.image,m=Math.floor(v.uv.x*p.width)+Math.floor(v.uv.y*p.height)*p.width;if(p.data[2*m+1]<122)continue;const S=v.object.position,T=v.object.scale.y,E=(v.point.y-S.y)/T;if(E<.46)continue;const A=S.clone();if(A.y+=T*(v.object.name==="pair"?.728:.797),v.object.name==="reader"&&E>.633&&E<.851){const w=v.uv.x*p.width,g=v.object.userData.rotation,y=g>=0||g===-4?[[108,326],[418,609],[725,880],[1054,1200],[1431,1681]][Math.abs(g)]:[[154,328],[526,671],[885,1001]][-g-1];if(w>=y[0]&&w<=y[1]&&!(Math.abs(g)===4&&w>1497&&w<1621))return{center:A,height:T*.45,magazine:!0}}return{center:A,height:T*.572}}if(!t?.face||!(t.object instanceof Ut))return;const{object:s,face:r}=t,a=s.geometry.getAttribute("ink").getY(r.a);if(a!==Qe.print&&a!==Qe.board)return;const o=s.geometry.getAttribute("position"),l=Math.floor(t.faceIndex/2)*6,c=v=>new H().fromBufferAttribute(o,s.geometry.index.getX(l+v)),f=c(0),u=c(1),h=c(2),d=h.distanceTo(u),_=u.distanceTo(f);return _<.15?{center:t.point.clone(),height:Math.max(d+.1,.64)}:{center:f.lerp(h,.5).applyMatrix4(s.matrixWorld),height:Math.max(.55,d*1.54,_*.76)}}}const ui=.204,Rs=.2,fc=1e-5,us=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Nr=(i,e)=>i>It&&i<Fe-It&&Math.abs(e)>Je&&Math.abs(e)<mt;function di(i,e,t){return i.zone==="tracks"?"tracks":i.zone==="steps"?Math.abs(t)<=Je?"platform":Math.abs(t)>=mt?"hall":"steps":Nr(e,t)?"steps":i.zone}function uc(i,e,t,n){const s=t.radius+n,r=Math.abs(i-t.x)-t.halfW;if(r>=s)return!1;const a=Math.abs(e-t.z)-t.halfL;return a<s&&(r<0||a<0||r*r+a*a<s*s)}function jg(i,e,t,n){const s=Math.abs(e);if(t==="tracks"){const r=Math.min(i,Fe-i);return s<st-.18&&r<-n-.081&&r>-zn+n+.35}return t==="steps"?Nr(i,e):Nr(i,e)?!1:t==="hall"?i>=.48+n&&i<=Fe-.48-n&&s<=Ot-n-.25:i>=.085&&i<=Fe-.085&&s<=st-n-.125}class e_{bins=[];costs=new Float64Array(96*608*2);visited=new Uint8Array(this.costs.length);constructor(){this.setPeople([])}nearby(e){return this.bins[Oe(Math.floor((e+st)/2),0,st-1)]}inside(e,t,n,s=ui){if(!jg(e,t,n,s))return!1;if(n==="steps"){const r=Vo(t,e);return r>It+.245+s&&r<Fe-It-.11-s&&Math.abs(r-xi)>.152+s}for(const r of this.nearby(t))if(r.hall===(n==="hall")&&uc(e,t,r,s))return!1;return!0}fits(e,t=0){return this.inside(e.x,e.z,e.zone,ui+t)}setPeople(e){this.bins=Array.from({length:st},()=>[]);for(const t of Km().concat(e)){const n=t.halfL+t.radius+ui+.2,s=Math.max(0,Math.floor((t.z-n+st)/2)),r=Math.min(st-1,Math.floor((t.z+n+st)/2));for(let a=s;a<=r;a++)this.bins[a].push(t)}}nearest(e,t=1.7){if(this.fits(e))return{...e};for(let n=.11;n<=t;n+=.11)for(let s=0;s<24;s++){const r=s*Math.PI/12,a={x:e.x+Math.cos(r)*n,z:e.z+Math.sin(r)*n,zone:e.zone};if(this.fits(a,.012))return a}return null}step(e,t,n){if(t===0&&n===0)return;const s=Math.ceil(Math.hypot(t,n)/.056);t/=s,n/=s;for(let r=0;r<s;r++){let a=e.x+t,o=e.z+n;const l=di(e,a,o);if(this.inside(a,o,l)){e.x=a,e.z=o,e.zone=l;continue}if(e.zone!=="tracks"){for(const u of this.nearby(o)){if(u.hall!==(l==="hall")||!uc(a,o,u,ui))continue;const h=a-Oe(a,u.x-u.halfW,u.x+u.halfW),d=o-Oe(o,u.z-u.halfL,u.z+u.halfL),_=Math.hypot(h,d);if(_<fc)continue;const v=(ui+u.radius+fc-_)/_;a+=h*v,o+=d*v}if(this.inside(a,o,di(e,a,o))){e.zone=di(e,a,o),e.x=a,e.z=o;continue}}const c=di(e,e.x+t,e.z);this.inside(e.x+t,e.z,c)&&(e.x+=t,e.zone=c);const f=di(e,e.x,e.z+n);this.inside(e.x,e.z+n,f)&&(e.z+=n,e.zone=f)}}travel(e,t,n,s){fs(e)&&(n+=Math.sign(e.z)*.4824*s),this.step(e,t,n)}edge(e){if(e.zone!=="platform"&&e.zone!=="tracks")return null;const t=e.zone==="tracks",n=e.x<me;if(Math.abs(n?e.x:Fe-e.x)>(t?1.23:.835))return null;const s=t?.673:-.752;for(const r of[s,s+(t?.49:-.37),t?.27:-1.31])for(let a=0;a<13;a++){const o={x:n?r:Fe-r,z:e.z+.21*Math.ceil(a/2)*(a%2?1:-1),zone:t?"platform":"tracks"};if(this.fits(o,.045))return o}return null}approachEdge(e,t){if(e.zone!=="platform"&&e.zone!=="tracks")return[];const n=e.zone==="tracks",s=(n?e:t).x<me;let r=0;for(let a=0;a<19&&r<3;a++){const o=Oe(t.z+.25*Math.ceil(a/2)*(a%2?1:-1),-st+.55,st-.55),l=n?-.77:.318,c={x:s?l:Fe-l,z:o,zone:e.zone};if(!this.fits(c,.056)||!this.edge(c))continue;r++;const f=this.route(e,{...c,y:kn(c)});if(f.length)return f}return[]}route(e,t){if(us(e,t)>42)return[];const n=e.zone==="tracks"?"tracks":Nr(t.x,t.z)?"steps":t.y>2.2?"hall":"platform",s={x:t.x,z:t.z,zone:n};if(Math.abs(t.y-kn(s))>.42)return[];const r=this.nearest(s,1.2);if(!r)return[];if(this.straight(e,r))return[r];if(n==="tracks"&&r.x<me!=e.x<me)return[];const a=[],o=this.costs,l=this.visited;o.fill(1/0),l.fill(0);const c=Math.round((e.x+4)/Rs),f=Math.round((e.z+st)/Rs)+3,u=(p,m,S)=>((p+c)*608+m+f)*2+ +(S==="hall"),h=(p,m)=>Math.max(p,m)+.41421356*Math.min(p,m);function d(p){const m=Math.abs(p.x-r.x),S=Math.abs(p.z-r.z);if(p.zone==="hall"&&r.zone==="platform"||p.zone==="platform"&&r.zone==="hall"){const T=Oe(p.x,It,Fe-It),E=Oe(r.x,It,Fe-It),A=p.zone==="hall"?mt:Je,w=p.zone==="hall"?Je:mt,g=y=>h(Math.abs(p.x-T),Math.abs(p.z-y*A))+_n+h(Math.abs(r.x-E),Math.abs(r.z-y*w));return Math.max(h(m,S),Math.min(g(1),g(-1)))*1.1}return h(m,S)*1.12}const _={x:e.x,z:e.z,zone:e.zone,g:0,f:0,i:0,j:0,id:u(0,0,e.zone),parent:null};dc(a,_);let v=0;for(;a.length&&v<14e3;){const p=t_(a);if(!l[p.id]){if(l[p.id]=1,v++,us(p,r)<.27&&Math.abs(kn(p)-kn(r))<.27&&this.straight(p,r)){const m=[r];for(let E=p;E?.parent;E=E.parent)m.push({x:E.x,z:E.z,zone:E.zone});m.push(e);const S=[];let T=m.length-1;for(;T>0;){let E=T-1,A=2;for(;E>0;){const w=Math.max(0,T-A);if(!this.straight(m[T],m[w])){let g=w;for(;E-g>1;){const y=g+E>>1;this.straight(m[T],m[y])?E=y:g=y}break}E=w,A*=2}S.push(m[E]),T=E}return S}for(let m=-1;m<=1;m++)for(let S=-1;S<=1;S++){if(m===0&&S===0)continue;const T=p.i+m,E=p.j+S,A=e.x+T*Rs,w=e.z+E*Rs,g=di(p,A,w),y=u(T,E,g);if(l[y])continue;const U=p.g+(m&&S?Math.SQRT2:1)*Rs;if(U>=o[y])continue;if(o[y]===1/0&&!this.inside(A,w,g,ui+.028)){l[y]=1;continue}const P=(A+p.x)*.5,D=(w+p.z)*.5;if(!this.inside(P,D,di(p,P,D),ui+.015))continue;const F={x:A,z:w,zone:g};Math.abs(kn(F)-kn(p))>.21||(o[y]=U,dc(a,{...F,g:U,f:U+d(F),i:T,j:E,id:y,parent:p}))}}}return[]}straight(e,t){const n=Math.max(1,Math.ceil(us(e,t)/.066)),s={...e};for(let r=1;r<=n;r++){const a=e.x+(t.x-e.x)*(r/n),o=e.z+(t.z-e.z)*(r/n),l=di(s,a,o);if(!this.inside(a,o,l,ui+.003))return!1;s.x=a,s.z=o,s.zone=l}return s.zone===t.zone}}function dc(i,e){let t=i.length;for(i.push(e);t>0;){const n=t-1>>1;if(i[n].f<=e.f)break;i[t]=i[n],t=n}i[t]=e}function t_(i){const e=i[0],t=i.pop();if(i.length){let n=0;for(;2*n+1<i.length;){let s=2*n+1;if(s+1<i.length&&i[s+1].f<i[s].f&&s++,i[s].f>=t.f)break;i[n]=i[s],n=s}i[n]=t}return e}const gr=1.595,Pi=(i,e,t)=>i+(e-i)*(1-Math.exp(-t));class n_{nav=new e_;camera=new gn(52,16/9,.045,170);place={...Et[0]};yaw=0;pitch=0;fov=51;seat=null;current=0;above=!1;get framing(){const e=Et[this.current];return this.above&&e.platformView?e.platformView:e}moment="wait";change=null;path=[];controlHeight=gr;eye=gr;vx=0;vz=0;ray=new Wf;lastTapDistance=0;stuck=0;targetFov=51;zoomRatio=1;inspectStart=null;inspectFov=45;walkTime=0;phase=0;pace=0;step=0;actionTarget=null;nearby=null;taken=[];free=!1;turned=!1;following=!1;smoothPitch=0;smoothYaw=0;action="";forbidDescent=!1;minimalMotion=!1;sway=!0;sensitivity=1;onFootstep=()=>{};onMiss=()=>{};onBook=()=>{};focusDistance=0;get travelling(){return!!(this.vx||this.vz||this.path.length||this.change)}get destination(){return this.path.at(-1)}get isAtView(){return!this.free}get examining(){return this.inspectStart!==null}setCast(e){if(e===this.moment&&this.taken.length)return;this.change&&(this.place=this.change.t>.5?this.change.target:this.change.start,this.change=null),this.moment=e,this.taken=mh(e),this.nav.setPeople(Ig(this.taken,e)),this.clearMotion(),this.seat&&this.stand();const t=this.nav.nearest(this.place);t&&(this.place=t)}go(e,t,n=!1){const s=Et[e];if(!s)return;this.seat=null,this.inspectStart=null,this.focusDistance=0,this.change=null,this.setCast(t??s.mode),this.current=e,this.above=n&&!!s.platformView;const r=this.framing;this.clearMotion();const a={x:r.x,z:r.z,zone:r.zone};this.place=this.nav.nearest(a)??a,this.free=!1,this.turned=!1,this.following=!1,this.frame(r)}frame(e){const t=this.camera.aspect,n=Oe((.96-t)/.49,0,1);if(this.yaw=this.smoothYaw=e.yaw+(e.portrait[0]-e.yaw)*n,this.pitch=this.smoothPitch=e.pitch+(e.portrait[1]-e.pitch)*n,this.eye=this.controlHeight=e.height,e.portraitOrigin){const[s,r,a]=e.portraitOrigin;this.place={zone:e.zone,x:e.x+(s-e.x)*n,z:e.z+(r-e.z)*n},this.eye=this.controlHeight=e.height+(a-e.height)*n}this.zoomRatio=1,this.targetFov=this.fov=this.restFov(),this.pose(0)}restFov(){const e=this.free?60:this.framing.fov,t=this.camera.aspect,n=Oe((1.38-t)/.9,0,1),s=this.free?84:this.framing.portrait[2],r=(e+(s-e)*n)*Math.min(1,Math.pow(2.2/t,.55));if(this.free||!this.framing.minHorizontalFov)return r;const a=Math.tan(this.framing.minHorizontalFov*Xe/360);return Math.min(108,Math.max(r,360*Math.atan(a/t)/Xe))}resize(e){this.camera.aspect=e,this.isAtView&&!this.turned&&!this.examining&&this.zoomRatio===1?this.frame(this.framing):(this.targetFov=this.restFov(),this.fov=this.examining?this.inspectFov:this.targetFov*this.zoomRatio,this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}leaveFrame(){this.free||(this.interruptPan(),this.free=!0,this.targetFov=this.restFov(),this.controlHeight=gr)}interruptPan(){this.following&&(this.turned=!0,this.following=!1,this.yaw=this.smoothYaw,this.pitch=this.smoothPitch)}followExpress(e){if(this.free||this.turned||this.examining||this.change||this.zoomRatio!==1)return;const t=this.framing,n=Oe((1.12-this.camera.aspect)/.64,0,1),s=Oe((.96-this.camera.aspect)/.49,0,1),r=t.yaw+(t.portrait[0]-t.yaw)*s,a=t.pitch+(t.portrait[1]-t.pitch)*s,o=Et[this.current].mode==="express";if(!o&&(!["wait","directions","opening"].includes(this.moment)||this.minimalMotion||n===0)){this.following&&this.frame(t),this.following=!1;return}if(e<0||this.minimalMotion){this.following&&this.frame(t),this.following=!1;return}const l=(v,p)=>Li(Oe((e-v)/p,0,1)),c=o?1:l(1.65,2.85)*n,f=o?l(5.8,1):l(5.88,1.28),u=l(10.5,3.6),h=o?r+(-.242-r)*(1-f):-.14-.6*f,d=c*(1-u),_=o?r+(h-r)*(.32+.68*n)*d:r+(h-r)*d;this.yaw=this.smoothYaw=_,this.pitch=this.smoothPitch=o?a:a+(-.114-a)*d,this.following=!0,this.pose(0)}clearMotion(){this.path=[],this.vx=0,this.vz=0,this.walkTime=this.phase=this.pace=this.stuck=this.step=0}look(e,t){this.interruptPan(),this.change&&(e||t)&&(this.change.anchor=void 0),this.examining&&this.leaveCloseup(!1),this.turned=!0;const n=.00235*(this.fov/56)*this.sensitivity;if(this.yaw+=e*n,this.pitch=Oe(this.pitch-t*n,-1.43,1.4),this.seat){const s=this.seat.angle;this.yaw=Oe(this.yaw,s-1.66,s+1.66)}}zoom(e){this.interruptPan(),this.examining?this.inspectFov=Oe(this.inspectFov*e,8,65):this.zoomRatio=Oe(this.zoomRatio*e,.47,1.39)}leaveCloseup(e=!0){this.inspectStart&&(e&&(this.yaw=this.inspectStart.yaw,this.pitch=this.inspectStart.pitch),this.zoomRatio=this.inspectStart.zoom,this.inspectStart=null,this.focusDistance=0,this.action="")}closeup({center:e,height:t}){this.interruptPan();const n=e.sub(this.camera.position);if(n.length()<.29)return;this.focusDistance=n.length(),this.clearMotion(),this.inspectStart={yaw:this.yaw,pitch:this.pitch,zoom:this.zoomRatio};const s=Math.atan2(n.x,-n.z)-this.yaw;this.yaw+=Math.atan2(Math.sin(s),Math.cos(s)),this.pitch=Math.atan2(n.y,Math.hypot(n.x,n.z));const r=2*Math.atan(t/(n.length()*2))*180/Xe;this.inspectFov=Oe(r*Math.max(1,1.22/this.camera.aspect),9,this.fov*.86),this.minimalMotion&&(this.fov=this.inspectFov,this.smoothYaw=this.yaw,this.smoothPitch=this.pitch)}aim(e,t,n,s){if(this.change)return;const r=n.getBoundingClientRect(),a=new je((e-r.left)*2/r.width-1,1-(t-r.top)*2/r.height);this.ray.setFromCamera(a,this.camera),this.ray.far=42;const o=s.pick(this.ray),l=s.inspect(this.ray,o);if(l?.magazine&&!fs(this.place)){this.onBook();return}if(this.examining){this.leaveCloseup();return}if(l&&!fs(this.place)&&!(s.train.active&&l.center.x<0)){this.closeup(l);return}if(this.seat){this.stand();return}if(!o){this.onMiss();return}const c=o.point,u=this.place.zone==="platform"&&c.y<-.6&&(c.x<0||c.x>Fe)||this.place.zone==="tracks"&&c.y>-.39&&c.y<.3&&c.x>=0&&c.x<=Fe?this.nav.approachEdge(this.place,c):this.nav.route(this.place,c);if(!u.length){this.onMiss();return}this.path=u,this.lastTapDistance=us(this.place,u[u.length-1]),this.stuck=0}findSeat(){const e=this.place;if(e.zone!=="platform")return null;const t=e.x<me?-1:1,n=me+t*.468,s=n-e.x;if(Math.abs(s)>1.7||t*s>-.32)return null;let r=2,a=null;for(const o of Vs)if(!(Math.abs(o-e.z)>3))for(let l=-2;l<=2;l++){const c=o+.51*l,f=c-e.z,u=Math.hypot(s,f);if(u>1.86)continue;const h=(Math.sin(this.yaw)*s-Math.cos(this.yaw)*f)/u,d=u+1.45*(1-h);h<.54||d>=r||this.taken.some(_=>_.seated&&Math.abs(_.x-n)<.21&&Math.abs(_.z-c)<.27)||(r=d,a={x:n,z:c,angle:t*Xe/2,returnTo:{...this.place}})}return a}stand(){this.seat&&(this.place={...this.seat.returnTo},this.seat=null,this.eye=1.18,this.controlHeight=gr,this.pitch=0,this.action="")}actions(){if(this.action="",this.actionTarget=this.nearby=null,this.change)return;if(this.examining){this.action="Look away";return}if(this.seat){this.action="Stand up";return}if(this.place.zone==="platform"&&Math.min(this.place.x,Fe-this.place.x)<.86&&(this.forbidDescent||Math.sin(this.yaw)*Math.sign(this.place.x-me)<.37&&this.pitch>-.43))return;const e=this.nav.edge(this.place);e?(this.actionTarget=e,this.action=e.zone==="platform"?"Back to platform":"Track level"):(this.nearby=this.findSeat(),this.nearby&&(this.action="Sit down"))}rescueSightline(){const e=this.taken.find(o=>o.role==="pair");if(!e)return;const t=this.camera.position,n=this.camera.getWorldDirection(new H),s=n.x**2+n.z**2;if(s<.04)return;const r=((e.x-t.x)*n.x+(e.z-t.z)*n.z)/s;if(r<.5||r>7)return;const a=n.multiplyScalar(r).add(t);if(!(Math.hypot(a.x-e.x,a.z-e.z)>.34)&&!(a.y<e.foot+.07||a.y>e.foot+e.height))return a}interact(){if(this.examining){this.leaveCloseup();return}if(this.actions(),!!this.action){if(this.clearMotion(),this.leaveFrame(),this.seat){this.stand();return}this.actionTarget?this.change={start:{...this.place},target:this.actionTarget,t:0,anchor:this.rescueSightline()}:this.nearby&&(this.seat=this.nearby,this.place={x:this.seat.x,z:this.seat.z,zone:"platform"},this.yaw=this.smoothYaw=this.seat.angle,this.pitch=0,this.controlHeight=1.152)}}tick(e,t){t.zoom&&this.interruptPan();const n=this.place;if(this.examining&&(t.right||t.forward||t.crouch)&&this.leaveCloseup(!1),this.seat&&(t.right||t.forward)){this.stand();return}(t.pan||t.tilt)&&this.look(t.pan*e*755,t.tilt*e*570);const s=this.change?.anchor;if(this.change){const a=this.change;a.t=Math.min(1,a.t+e*(this.minimalMotion?7:1.87));const o=Li(a.t);n.x=a.start.x*(1-o)+a.target.x*o,n.z=a.start.z*(1-o)+a.target.z*o,a.t>=1&&(this.place=a.target,this.change=null,this.onFootstep(2))}else if(!this.seat){let a=t.right*Math.cos(this.yaw)+t.forward*Math.sin(this.yaw),o=t.right*Math.sin(this.yaw)-t.forward*Math.cos(this.yaw);const l=Math.hypot(a,o);l>.01&&(this.path=[],this.stuck=0),l>1&&(a/=l,o/=l);const c=t.crouch;let f=(t.run?3.88:1.82)*(n.zone==="steps"?.716:1)*(c?.52:1);if(this.path.length){const v=this.path[0],p=us(v,n);if(p<.06)this.path.shift(),this.stuck=0,this.path.length||(this.vx=this.vz=0);else{const m=this.path.length>1?2.45:Math.min(p*5.5,2.45);f=Math.min(Math.max(f,this.lastTapDistance>7?2.85:1.93),m),a=(v.x-n.x)/p,o=(v.z-n.z)/p}}(a||o||c)&&this.leaveFrame();const u=e*(this.path.length?32:18);this.vx=Pi(this.vx,a*f,u),this.vz=Pi(this.vz,o*f,u),Math.abs(this.vx)<.003&&(this.vx=0),Math.abs(this.vz)<.003&&(this.vz=0);const h={...n};this.nav.travel(n,this.vx*e,this.vz*e,e);let d=us(h,n);this.path.length&&(this.stuck=d<.001?this.stuck+e:0,this.stuck>.47&&(this.path=[],this.onMiss())),fs(n)&&!a&&!o&&(d=0),this.walkTime+=d,this.pace=Pi(this.pace,Math.min(1,d/e*.52),e*12);const _=this.walkTime/.726;_>this.step+.47&&(this.onFootstep(f),this.step++),this.phase=_*Xe}this.actions(),this.eye=Pi(this.eye,t.crouch&&!this.seat?.91:this.controlHeight,e*7.3),this.fov=Pi(this.fov,this.examining?this.inspectFov:this.targetFov*(t.zoom?.47:this.zoomRatio),e*10);const r=e*(this.examining?10:42);this.smoothYaw=Pi(this.smoothYaw,this.yaw,r),this.smoothPitch=Pi(this.smoothPitch,this.pitch,r),this.pose(this.minimalMotion||!this.sway?0:this.pace,s)}pose(e,t){const n=this.place,s=this.camera,r=this.change,a=r?kn(r.start)*(1-Li(r.t))+kn(r.target)*Li(r.t)+Math.sin(r.t*Xe)*.046:kn(n),o=e*.012*Math.sin(this.phase);if(s.position.set(n.x+Math.cos(this.yaw)*o,a+this.eye+e*.014*Math.cos(2*this.phase),n.z+Math.sin(this.yaw)*o),t){const l=t.x-s.position.x,c=t.z-s.position.z,f=Math.atan2(l,-c)-this.yaw;this.yaw+=Math.atan2(Math.sin(f),Math.cos(f)),this.smoothYaw=this.yaw,this.smoothPitch=this.pitch=Math.atan2(t.y-s.position.y,Math.hypot(l,c))}s.rotation.set(this.smoothPitch,this.smoothYaw*-1,0,"YXZ"),s.fov=this.fov,s.updateProjectionMatrix(),s.updateMatrixWorld()}}const i_=""+new URL("arrival-Bn3iBAMC.mp3",import.meta.url).href;function Rt(i,e,t){const n=i.createGain();return n.gain.value=e,n.connect(t),n}const pc=new WeakMap;function Sn(i,e,t,n=.09){const s=pc.get(i);s===e||e!==0&&s!==void 0&&Math.abs(s-e)<1e-4||(pc.set(i,e),i.setTargetAtTime(e,t.currentTime,n))}class s_{ctx;standby;prepare(){if(!(this.ctx||this.standby))try{const e=this.standby=new AudioContext;e.state==="running"&&e.suspend().catch(()=>{})}catch{}}master;room;hiss;wind;motor;rumble;pulse;grind;slipstream;driver;lastNoseDistance=1/0;carPan;whine;chatter;left=!1;enabled=!0;paused=!1;lastRail=-1;wasActive=!1;rustle;rolling=[];buildingTrain=!1;lastUpdate=-1;lastRun=-1;voice;speaker;announcedRun=-1;lastPlayhead=-1;suspended=0;isReading=!1;onChange=()=>{};start(){if(!this.enabled)return;if(!this.ctx)try{this.mount(),this.adjust()}catch{this.enabled=!1,this.onChange();return}const e=this.ctx;window.clearTimeout(this.suspended),e.state!=="running"&&e.state!=="closed"&&e.resume().catch(()=>{})}toggle(){this.enabled=!this.enabled,this.start(),this.adjust(),this.onChange()}pause(e){this.paused=e,this.adjust()}adjust(){const e=this.ctx;if(!e||!this.master)return;window.clearTimeout(this.suspended);const t=this.enabled&&!this.paused;Sn(this.master.gain,t?.55:0,e,.028),t?e.state!=="running"&&e.state!=="closed"&&e.resume().catch(()=>{}):(this.stopAnnouncement(),this.suspended=window.setTimeout(()=>{(!this.enabled||this.paused)&&e.state==="running"&&e.suspend().catch(()=>{})},160))}stopAnnouncement(){this.speaker?.stop(),this.speaker=void 0,this.announcedRun=-1}announce(e){const t=this.ctx,n=e.elapsed-1.03;if((!e.moving||n<0||e.elapsed<this.lastPlayhead||e.elapsed-this.lastPlayhead>.2)&&this.speaker&&this.stopAnnouncement(),this.lastPlayhead=e.elapsed,!this.voice||!e.moving||n<0||n>=this.voice.duration||this.announcedRun===e.run)return;this.announcedRun=e.run;const s=t.createBufferSource();s.buffer=this.voice;const r=Rt(t,.68,this.room);s.connect(r),this.speaker=s,s.onended=()=>{this.speaker===s&&(this.speaker=void 0),s.disconnect(),r.disconnect()},s.start(0,n)}mount(){const e=this.ctx=this.standby??new AudioContext;this.standby=void 0,fetch(i_).then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l)).then(l=>{this.voice=l}).catch(()=>{});const t=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=6,t.connect(e.destination),this.master=Rt(e,.55,t),this.room=Rt(e,this.isReading?.67:.93,this.master);const n=e.createBuffer(1,Math.round(e.sampleRate*3.81),e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=2*Math.random()-1;this.hiss=n;for(const[l,c]of[[.042,-.72],[.077,.65],[.125,.21]]){const f=e.createDelay(.3);f.delayTime.value=l;const u=e.createBiquadFilter();u.frequency.value=3100-l*9200;const h=e.createStereoPanner();h.pan.value=c,this.room.connect(f),f.connect(u),u.connect(Rt(e,.36,f)),u.connect(h),h.connect(Rt(e,.18,this.master))}this.rustle=e.createBuffer(1,Math.round(e.sampleRate*.35),e.sampleRate);const r=this.rustle.getChannelData(0);let a=0,o=0;for(let l=0;l<r.length;l++){const c=l/r.length,f=Math.sin(Math.PI*c);a+=(s[l]-a)*(.22+.54*f),o+=(a-o)*.12;const u=.18+.82*Math.pow(Math.sin(42*c+4*Math.sin(7*c)),4);r[l]=(a-o)*(.165*f*u+.116*Math.exp(-Math.abs(c-.81)*45))}this.wind=Rt(e,.09,this.room),this.noise("lowpass",430,.37,this.wind),this.noise("bandpass",1580,.22,this.wind);for(const[l,c]of[[49.92,.014],[99.84,.019],[149.85,.004],[201.8,.004],[400.3,.002]])this.note(l,Rt(e,c,this.room));this.motor=Rt(e,0,this.room),this.noise("bandpass",194,1.35,this.motor),this.noise("bandpass",1050,.67,this.motor),this.chatter=Rt(e,.018,this.room);for(const l of[245,346,446,780]){const c=this.noise("bandpass",l,8,this.chatter),f=e.createGain();f.gain.value=15,f.connect(c.frequency),this.note(.47+Math.random()*.8,f)}}startRolling(){const e=this.ctx;this.buildingTrain=!0,this.carPan=e.createStereoPanner(),this.carPan.connect(this.room),this.rumble=Rt(e,0,this.carPan),this.noise("lowpass",241,.9,this.rumble),this.noise("bandpass",650,.73,this.rumble),this.whine=this.note(95,Rt(e,.163,this.rumble)),this.grind=Rt(e,0,this.carPan),this.noise("bandpass",3453,3.1,this.grind),this.noise("highpass",3940,.73,this.grind),this.pulse=Rt(e,0,this.room),this.noise("bandpass",127.6,.8,this.pulse),this.slipstream=Rt(e,0,this.carPan),this.noise("lowpass",425,.63,this.slipstream),this.noise("bandpass",1520,1.67,Rt(e,.295,this.slipstream)),this.driver=Rt(e,1,this.carPan),this.note(52.44,Rt(e,.084,this.rumble)),this.note(67.8,Rt(e,.046,this.rumble)),this.buildingTrain=!1}stopRolling(){if(!this.rolling.length)return;const e=this.ctx.currentTime;this.driver.gain.setTargetAtTime(0,e,.018);for(const s of this.rolling)s.stop(e+.21);this.rolling=[];const t=this.carPan,n=this.pulse;window.setTimeout(()=>{t.disconnect(),n.disconnect()},300)}note(e,t){const n=this.ctx.createOscillator();return n.frequency.value=e,n.connect(t),n.start(),this.buildingTrain&&this.rolling.push(n),n}noise(e,t,n,s){const r=this.ctx,a=r.createBufferSource();a.buffer=this.hiss,a.loop=!0;const o=r.createBiquadFilter();return o.type=e,o.frequency.value=t,o.Q.value=n,a.connect(o),o.connect(s),a.start(0,Math.random()*3),this.buildingTrain&&this.rolling.push(a),o}burst(e,t,n,s,r){const a=this.ctx,o=a.createBufferSource();o.buffer=this.hiss;const l=a.createBiquadFilter();l.type="lowpass",l.frequency.value=e,l.Q.value=.8;const c=a.createStereoPanner();c.pan.value=r,c.connect(this.room);const f=Rt(a,0,c);f.gain.setValueAtTime(0,s),f.gain.linearRampToValueAtTime(t,s+.004),f.gain.exponentialRampToValueAtTime(1e-5,s+n),o.connect(l),l.connect(f),o.start(s,Math.random()*2.8,n+.015),o.onended=()=>{o.disconnect(),l.disconnect(),f.disconnect(),c.disconnect()}}footstep(e,t){const n=this.ctx;if(!n||!this.enabled||this.paused)return;const s=this.left?-.15:.15;this.left=!this.left;const r=Oe(e/2,.55,1.42),a=t.zone==="tracks"?1050:t.zone==="steps"?648:370;this.burst(a+Math.random()*110,.46*r,.153,n.currentTime,s),this.burst(2670,.091*r,.094,n.currentTime+.022,s),this.burst(680,.09*r,.143,n.currentTime+.09,s);const o=Math.min(t.x,10.4-t.x);t.zone==="steps"||t.zone==="tracks"?(this.burst(1960,.065*r,.155,n.currentTime+.041,s),this.strike(310+Math.random()*59,.025*r,.144,s)):t.zone==="platform"&&o<1.2&&this.burst(3140,.062*r,.082,n.currentTime+.061,-s)}strike(e,t,n,s){const r=this.ctx,a=r.currentTime,o=r.createStereoPanner();o.pan.value=s,o.connect(this.room);const l=Rt(r,0,o),c=this.note(e,l);c.frequency.exponentialRampToValueAtTime(e*.75,a+n),l.gain.linearRampToValueAtTime(t,a+.006),l.gain.exponentialRampToValueAtTime(1e-4,a+n),c.stop(a+n+.01),c.onended=()=>{c.disconnect(),l.disconnect(),o.disconnect()}}horn(e){const t=this.ctx,n=t.currentTime;for(const[s,r]of[[315,.047],[395,.042],[631,.015],[793,.012],[943,.005],[1183,.004]]){const a=Rt(t,1e-4,this.driver),o=this.note(s*.975,a);o.frequency.linearRampToValueAtTime(s,n+.072),o.frequency.setValueAtTime(s,n+.53),o.frequency.exponentialRampToValueAtTime(s*.962,n+.704),a.gain.linearRampToValueAtTime(r*e,n+.064),a.gain.linearRampToValueAtTime(r*e*.81,n+.557),a.gain.exponentialRampToValueAtTime(1e-4,n+.767),o.stop(n+.78),o.onended=()=>{o.disconnect(),a.disconnect()}}}chime(){if(!this.enabled)return;const e=this.ctx,t=e.currentTime;for(const[n,s]of[587.33,739.99,880,659.26].entries()){const r=t+n*.21;for(const[a,o]of[[1,.064],[2.002,.012]]){const l=Rt(e,0,this.room),c=e.createOscillator();c.frequency.value=s*a,c.connect(l),l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(o,r+.015),l.gain.exponentialRampToValueAtTime(1e-5,r+1.88),c.start(r),c.stop(r+1.9),c.onended=()=>{c.disconnect(),l.disconnect()}}}}paper(e,t){const n=this.ctx;if(!this.enabled||this.paused||!n)return;const s=n.createBufferSource(),r=n.createStereoPanner(),a=Rt(n,e*.87,r);s.buffer=this.rustle,s.playbackRate.value=.96+Math.random()*.1,r.pan.setValueAtTime(-t*.24,n.currentTime),r.pan.linearRampToValueAtTime(t*.24,n.currentTime+.29),s.connect(a),r.connect(this.room),s.start(),s.onended=()=>{s.disconnect(),a.disconnect(),r.disconnect()}}reading(e){this.isReading=e;const t=this.ctx;t&&Sn(this.room.gain,e?.67:.93,t,.124)}update(e,t,n,s){const r=this.ctx;if(!r||!this.enabled||this.paused)return;const a=n.moving;if(a===this.wasActive&&this.lastRun===n.run&&r.currentTime-this.lastUpdate<.042)return;this.lastUpdate=r.currentTime,a&&!this.rolling.length&&this.startRolling(),a&&this.lastRun!==n.run&&(n.elapsed<.55&&this.chime(),this.lastRun=n.run,this.lastRail=-1,this.wasActive=!1),this.announce(n),a||(this.lastRun=n.run);const o=e.z-n.nose;this.wasActive&&a&&this.lastNoseDistance>26&&o<=26&&o>22&&this.horn(e.zone==="hall"?.08:e.zone==="steps"?.35:1),this.lastNoseDistance=o,this.wasActive=a;const l=e.zone==="steps"?1:Math.max(0,1-Math.abs(Math.abs(e.z)-14)/7);if(Sn(this.motor.gain,l*.067,r),Sn(this.chatter.gain,s&&e.zone==="platform"?.057*(1-.66*Math.min(1,Math.abs(e.z)/23)):0,r),Sn(this.wind.gain,e.zone==="tracks"?.108:e.zone==="hall"?.054:.077,r),!a){if(this.rolling.length){for(const p of[this.slipstream,this.rumble,this.grind,this.pulse])Sn(p.gain,0,r,.034);this.stopRolling()}return}const c=n.nose-e.z,f=Oe(c,0,n.length),u=Math.hypot(1.62+e.x,c-f),h=e.zone==="hall"?.096:e.zone==="steps"?.24:1,d=a&&n.elapsed>.65?h/(1+.133*u):0;Sn(this.slipstream.gain,a?n.gust(e.z,e.x)*h*.5:0,r,.057),Sn(this.rumble.gain,d*.84,r,.117),Sn(this.grind.gain,d*.178,r,.085),Sn(this.pulse.gain,d*.743,r),Sn(this.whine.frequency,c<0?123:88,r,.36);const _=(-(e.x+1.62)*Math.cos(t)+(c-f)*Math.sin(t))/Math.max(u,.1);Sn(this.carPan.pan,Oe(_*.94,-1,1),r,.071);const v=Math.round(f/4.65);a&&v!==this.lastRail&&f>0&&f<n.length&&(this.burst(534,d*.61,.211,r.currentTime,_*.68),this.burst(721,d*.46,.165,r.currentTime+.061,_*.68)),this.lastRail=v}dispose(){this.standby?.close(),this.ctx?.close()}}const r_=""+new URL("10-C59n_5Tq.webp",import.meta.url).href,a_=""+new URL("11-DtZVwkbc.webp",import.meta.url).href,o_=""+new URL("12-BlFM6Ubs.webp",import.meta.url).href,l_=""+new URL("15-CdHZ8O-W.webp",import.meta.url).href,c_=""+new URL("16-Dnah_Ksn.webp",import.meta.url).href,h_=""+new URL("22-BZClmVUK.webp",import.meta.url).href,f_=""+new URL("24-CxCNiosA.webp",import.meta.url).href,u_=""+new URL("25-UkHC5tuu.webp",import.meta.url).href,d_=""+new URL("30-D-GQ5ISC.webp",import.meta.url).href,p_=""+new URL("44-BtYQr1LY.webp",import.meta.url).href,Se=i=>document.getElementById(i),dt=i=>Se(i),m_=Object.assign({"../panels/10.webp":r_,"../panels/11.webp":a_,"../panels/12.webp":o_,"../panels/15.webp":l_,"../panels/16.webp":c_,"../panels/22.webp":h_,"../panels/24.webp":f_,"../panels/25.webp":u_,"../panels/30.webp":d_,"../panels/44.webp":p_}),g_={angle:"M4 9a8.5 8.5 0 0 1 14-3l2 2m0-5v5h-5M20 15a8.5 8.5 0 0 1-14 3l-2-2m0 5v-5h5M12 9.5a2.5 2.5 0 1 1-0.01 0",pause:"M8 4v16M16 4v16",frame:"M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M7 12h10m-5-5v10",book:"M12 6.8C10 5.1 6.2 4.5 2.3 5V19c4.7-.6 7.4.2 9.7 1.65C14.3 19.2 17 18.4 21.7 19V5C18 4.5 14.2 5.1 12 6.8ZM12 7v13.6 M5.1 9h3.5 M5.1 12.2h3.5",more:"M17.8 10a7.8 7.8 0 1 1-15.6 0 7.8 7.8 0 1 1 15.6 0ZM16 16l5.5 5.5M6.5 10h7M10 6.5v7",less:"M17.8 10a7.8 7.8 0 1 1-15.6 0 7.8 7.8 0 1 1 15.6 0ZM16 16l5.5 5.5M6.5 10h7",left:"M15 5 8 12l7 7",right:"m9 5 7 7-7 7",expand:"M8.5 3.7H3.7v4.8M15.5 3.7h4.8v4.8m0 7v4.8h-4.8m-7 0H3.7v-4.8",contract:"M3.7 8.5H8.5V3.7m7 0v4.8h4.8m0 7h-4.8v4.8m-7 0v-4.8H3.7",photo:"M8 6 10 3.5h4L16 6h4.5Q22 6 22 7.5V19q0 1-1.5 1h-17Q2 20 2 19V7.5Q2 6 3.5 6ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM18.8 9h-.4",menu:"M3 6h18M3 12h18M3 18h18",mute:"M11 4 5.7 9H2.2v6h3.5l5.3 5ZM16.5 9l5.4 6M21.9 9l-5.4 6",sound:"M10.5 4 5 9H2v6h3l5.5 5ZM14.5 8.5a5.3 5.3 0 0 1 0 7m3.5-11a10 10 0 0 1 0 15",panels:"M2.8 2.8h18.4v18.4H2.8ZM2.8 12h18.4m-9.4-9.2L9 12",close:"m5 5 14 14M19 5 5 19",drag:"M12 2C8 2 5.5 4.7 5.5 8.4v7.2C5.5 19.3 8 22 12 22s6.5-2.7 6.5-6.4V8.4C18.5 4.7 16 2 12 2Zm0 4v4",touch:"M8 12V4a1.7 1.7 0 0 1 3.4 0v7-3a1.65 1.65 0 0 1 3.3 0v3-2a1.6 1.6 0 0 1 3.2 0v3-1a1.65 1.65 0 0 1 3.3 0v4c-.5 6-2.8 7-7 7-5.3 0-6.9-2.2-11-8.5-1.6-2.7 1.2-4 3.1-2L8 14Z",train:"M5 14.5V6c0-2 2-3 7-3s7 1 7 3v8.5c0 2.25-1.3 3.5-3.5 3.5h-7C6.3 18 5 16.8 5 14.5ZM5 11h14M5.4 6h13.2M8 14.4h1m6 0h1M8 18l-3 3m11-3 3 3M8 20h8",play:"M6 3.5V21l14-9Z",reset:"M3 5v6h6m-6 0a9 9 0 1 1 2.5 7",show:"M2 12s3.3-7 10-7 10 7 10 7-3.3 7-10 7S2 12 2 12Zm13.2 0a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0Z"};function Fi(i,e){i.dataset.icon=e,i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+g_[e]+'"/></svg>'}class __{menu=Se("menu");panels=Se("panels");snapshot=Se("snapshot");action=Se("action");hints=Se("hints");marker=Se("target");hud=Se("hud");position=dt("position");timecode=Se("timecode");verb=Se("action-text");shownAt=-1;markerPos=new H;notice=Se("notice");noticeTimer=0;angleSeen=!1;angleNotice=!1;angleHint(){this.angleSeen||this.hidden||(this.angleSeen=!0,this.flash(matchMedia("(pointer:fine)").matches?"Press Q to see the other angle.":"Tap the circular arrows for the other angle.",3500),this.angleNotice=!0)}cells=[];hintTimer=0;playState="off";actionLabel="";get open(){return this.menu.open||this.panels.open||this.snapshot.open}get hidden(){return this.hud.classList.contains("gone")}constructor(e){for(const n of document.querySelectorAll("[data-icon]"))Fi(n,n.dataset.icon);const t=Se("stills");this.cells=Et.map((n,s)=>{const r=document.createElement("button");r.className="still",r.dataset.panel=n.panel,r.setAttribute("aria-keyshortcuts",String(oh.indexOf(n.panel))),r.setAttribute("aria-label","Panel "+n.panel+" · "+n.title),r.innerHTML='<picture></picture><span class="tile-caption"><b>'+n.panel+"</b><span>"+n.title+"</span></span>";const a=new Image;if(a.loading="lazy",a.alt="",a.decoding="async",a.src=m_["../panels/"+n.panel+".webp"],r.querySelector("picture").append(a),["10","30"].includes(n.panel)){const o=document.createElement("i");o.className="kind",Fi(o,n.panel==="10"?"book":"train"),r.append(o)}return r.addEventListener("click",()=>e(s)),t.append(r),r}),this.hintTimer=window.setTimeout(()=>this.activity(),12e3)}activity(){this.guideVisible&&(Se("guide").hidden=!0,this.guideVisible=!1),this.hintTimer&&(this.hints.classList.add("fade"),clearTimeout(this.hintTimer),this.hintTimer=0)}guideVisible=!1;introduce(){this.guideVisible=!0,Se("guide").hidden=!1,window.setTimeout(()=>{this.guideVisible&&this.activity()},12e3)}loading(e){const t=Se("load-moment");if(t.hidden&&!e)return;const n=this.panels.open?this.panels:Se("game");e&&t.parentElement!==n&&n.append(t),t.hidden=!e,t.textContent=e}flash(e,t=1950){this.angleNotice=!1,clearTimeout(this.noticeTimer),this.notice.textContent=e,this.notice.hidden=!1,this.noticeTimer=window.setTimeout(()=>{this.notice.hidden=!0},t)}clean(e){dt("clean").checked=e,this.hud.classList.toggle("gone",e),document.querySelector(".frame").classList.toggle("gone",e),Se("restore").hidden=!e,e?(Se("restore").classList.add("peek"),this.flash("Tap the top right corner or press H to restore controls.",2650),window.setTimeout(()=>Se("restore").classList.remove("peek"),2650)):this.notice.hidden=!0}syncPanel(e,t=!1){const n=Et[e];this.angleNotice&&(this.notice.hidden=!0,this.angleNotice=!1);const s=Se("angle");s.hidden=!n.platformView,s.setAttribute("aria-label",t?"View from the tracks":"View from the platform"),this.hud.classList.toggle("has-angle",!!n.platformView),Se("panel-no").textContent="Panel "+n.panel,Se("panel-name").textContent=t&&n.platformView?n.platformView.title:n.title,this.cells.forEach((r,a)=>r.setAttribute("aria-current",String(e===a)))}departure="-";lastCue="";playback(e,t,n,s){const r=e.active?"":n?"blocked":(e.finished?"replay":"idle")+(t??"");if(r!==this.departure){this.departure=r;const u=Se("depart-now");Se("depart").hidden=e.active,Se("depart-time").textContent=n?"Panel 30":t===null?"Platform 2":"In "+t+" s",Se("depart-label").textContent=e.finished&&!n?"Replay":"Express",u.setAttribute("aria-keyshortcuts",n?"9":"T"),Se("depart-key").textContent=n?"9":"T",u.setAttribute("aria-label",n?"Open the express panel":e.finished?"Replay express":"Run express now")}const a=e.moving&&e.elapsed<6.24?s?"approach":"watch":"";a!==this.lastCue&&(this.lastCue=a,Se("pa").hidden=!a,Se("watch").hidden=a!=="watch");const o=e.active?e.held?"held":"running":"off";if(o!==this.playState){this.playState=o,Se("express-bar").hidden=!e.active,this.hud.classList.toggle("passing",e.active);const u=Se("express-play");u.setAttribute("aria-label",e.held?"Resume express":"Freeze express"),Fi(u,e.held?"play":"pause"),Se("play-state").textContent=e.held?"Frame held":"Express"}if(!e.active||e.moving&&e.elapsed>=this.shownAt&&e.elapsed-this.shownAt<.065)return;this.shownAt=e.elapsed;const l=this.position,c=Math.round(e.progress*1e4);l.valueAsNumber!==c&&(l.valueAsNumber=c);const f=e.elapsed.toFixed(2).padStart(5,"0")+" s";this.timecode.textContent!==f&&(this.timecode.textContent=f)}update(e,t,n){if(this.actionLabel!==e&&(this.actionLabel=e,this.hud.classList.toggle("closeup",e==="Look away"),this.action.hidden=!e,this.verb.textContent=e),t&&!this.hidden){const s=this.markerPos.set(t.x,kn(t)+.019,t.z),r=s.distanceTo(n.position);if(s.project(n),this.marker.hidden=s.z>=1||s.z<=-1||Math.abs(s.x)>.96||Math.abs(s.y)>.96,!this.marker.hidden){const a=Oe(178/r,21,69),o=Oe(n.position.y/r,.3,.88);this.marker.style.transform="translate3d("+s.x*.5*innerWidth+"px,"+-s.y*.5*innerHeight+"px,0) translate(-50%,-50%) scale("+a/48+","+a/48*o+")"}}else this.marker.hidden||(this.marker.hidden=!0)}}const mc=new Set(["KeyW","KeyS","KeyA","KeyD","KeyC","KeyZ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight","PageUp","PageDown"]),v_=new Set(["KeyL","KeyE","KeyB","KeyQ","KeyH","KeyM","KeyF","KeyT","KeyV","KeyR","KeyX","KeyP","KeyK","Space","Escape","BracketLeft","BracketRight","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0"]);class x_{keys=new Set;pointers=new Map;x=0;y=0;pinching=!1;pinchSeparation=0;focusing=!1;view;pad;constructor(e,t,n){this.view=e,document.addEventListener("pointerlockchange",()=>{this.clear(),document.getElementById("game").classList.toggle("mouse-look",this.locked),this.locked&&e.focus({preventScroll:!0})}),document.addEventListener("mousemove",l=>{!this.locked||n.pause()||(n.activity(),t.look(l.movementX,l.movementY))});const s=this.pad=document.getElementById("stick"),r=s.firstElementChild,a=()=>{const[l,c]=[...this.pointers.values()];return Math.max(1,Math.hypot(l.x-c.x,l.y-c.y))},o=l=>{l.button===2&&(this.focusing=!1);const c=this.pointers.get(l.pointerId);c&&(c.thumb&&(s.hidden=!0,this.x=this.y=0),this.pointers.delete(l.pointerId),this.pointers.size||(this.pinching=!1),!c.cancelled&&!c.drag&&l.type==="pointerup"&&!n.pause()&&(n.activity(),n.tap(l.clientX,l.clientY)))};e.addEventListener("pointerdown",l=>{if(n.pause())return;if(n.gesture(),e.focus({preventScroll:!0}),this.locked){l.preventDefault(),l.button===2&&(this.focusing=!0),l.button===0&&(n.activity(),n.tap(e.clientWidth/2,e.clientHeight/2));return}if(e.setPointerCapture(l.pointerId),l.button===2){this.focusing=!0;return}if(l.button!==0||this.pointers.size>=2)return;const c=l.clientX,f=l.clientY,u=[...this.pointers.values()],h=l.pointerType!=="mouse"&&c<Math.min(innerWidth*.28,190)&&f>Math.min(innerHeight*.7,innerHeight-132)&&!u.some(d=>d.thumb);if(this.pointers.set(l.pointerId,{x:c,y:f,ox:c,oy:f,thumb:h,drag:!1,cancelled:!1}),this.pointers.size===2&&!u[0].drag){this.pinching=!0,this.pinchSeparation=a();for(const d of this.pointers.values())d.cancelled=!0}}),e.addEventListener("pointermove",l=>{const c=this.pointers.get(l.pointerId);if(!c||n.pause())return;const f=l.clientX-c.x,u=l.clientY-c.y;if(c.x=l.clientX,c.y=l.clientY,this.pinching){if(this.pointers.size===2){const p=a();t.zoom(this.pinchSeparation/p),this.pinchSeparation=p,n.activity()}return}const h=c.x-c.ox,d=c.y-c.oy,_=Math.hypot(h,d);if(!c.drag&&_<(l.pointerType==="mouse"?4:10))return;n.activity();const v=!c.drag;if(c.drag=!0,c.thumb){s.hidden=!1,s.style.left=c.ox+"px",s.style.top=c.oy+"px";const p=Math.max(48,_);this.x=h/p,this.y=-d/p,r.style.transform="translate("+this.x*36+"px,"+-this.y*36+"px)"}else{const p=l.pointerType==="mouse"?1.32:Oe(881/Math.min(innerWidth,innerHeight),1.42,2.4);t.look((v?h:f)*p,(v?d:u)*p)}}),e.addEventListener("lostpointercapture",o),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("wheel",l=>{l.preventDefault(),!n.pause()&&(n.activity(),t.zoom(Math.exp(Oe(l.deltaY*(l.deltaMode?15:1),-150,150)*.00105)))},{passive:!1}),e.addEventListener("contextmenu",l=>l.preventDefault()),e.addEventListener("gesturestart",l=>l.preventDefault()),window.addEventListener("blur",()=>this.clear()),window.addEventListener("keydown",l=>{n.pause()||l.ctrlKey||l.altKey||l.metaKey||l.target instanceof HTMLInputElement&&l.code.startsWith("Arrow")||l.code==="Space"&&l.target instanceof HTMLButtonElement||!mc.has(l.code)&&!v_.has(l.code)||(l.preventDefault(),mc.has(l.code)?(n.gesture(),this.keys.add(l.code),n.activity()):l.repeat||(l.code!=="KeyM"&&n.gesture(),n.hotkey(l.code)))}),window.addEventListener("keyup",l=>this.keys.delete(l.code))}get busy(){return this.keys.size>0||this.focusing||this.pointers.size>0}get locked(){return document.pointerLockElement===this.view}get canLock(){return typeof this.view.requestPointerLock=="function"&&matchMedia("(pointer:fine)").matches}releaseMouse(){this.locked&&document.exitPointerLock()}async toggleMouse(){if(this.locked){this.releaseMouse();return}if(!this.canLock)throw new Error("No pointer lock");await this.view.requestPointerLock()}read(){const e=t=>+this.keys.has(t);return{right:this.x+e("KeyD")-e("KeyA"),forward:this.y+e("KeyW")+e("ArrowUp")-e("KeyS")-e("ArrowDown"),pan:e("ArrowRight")-e("ArrowLeft"),tilt:e("PageDown")-e("PageUp"),zoom:this.focusing||!!e("KeyZ"),crouch:!!e("KeyC"),run:!!(e("ShiftLeft")||e("ShiftRight"))}}clear(){this.x=this.y=0,this.keys.clear(),this.pointers.clear(),this.focusing=this.pinching=!1,this.pad.hidden=!0}}const M_=""+new URL("editorial-C8PL3oX8.webp",import.meta.url).href,S_=""+new URL("seaside-CGDepgQV.webp",import.meta.url).href,y_=""+new URL("grip-BakP6nI9.webp",import.meta.url).href,To={width:832,height:1176},{width:Lt,height:nn}=To,Pn='"Archivo Black", sans-serif',E_='"Barlow Condensed",sans-serif',Fr='"IBM Plex Mono",monospace';function Un(i,e,t,n,s,r,a=be,o=Ee,l=6,c="left"){i.font=`${r===Pn?400:700} ${s}px ${r}`,i.textAlign=c,i.textBaseline="middle",i.lineJoin="round",i.lineWidth=l,i.strokeStyle=o,i.strokeText(e,t,n),i.fillStyle=a,i.fillText(e,t,n)}function _s(i,e,t,n,s,r){for(const[a,o]of Array.from(e).entries())Un(i,o,t,n+a*(s+r),s,Gr,be,Ee,5,"center")}function Ws(i){return Ms(i)}function qo(i,e){const t=Si(Lt,nn);return t.imageSmoothingQuality="high",t.drawImage(i,e*608+2,2,604,858,0,0,Lt,nn),t}function b_(i){const e=qo(i,0);return de(e,be,0,0,Lt,52),Be(e,"週刊ジョルト",28,24,28,Ee,700,"left",332),Be(e,"W E E K L Y      J O L T",Lt-27,26,20,Ee,600,"right",429,Fr),e.save(),e.translate(55,188),e.transform(1.15,-.052,-.102,1,0,0),Un(e,"JOLT",6,12,223,Pn,be,Ee,21),Un(e,"JOLT",0,0,223,Pn,Ee,be,16),e.restore(),gs(e,Ee,90,339,62),gs(e,be,90,339,56),Be(e,"No.",93,309,20,Ee,700,"center",63,Fr),Be(e,"7",89,354,78,Ee,400,"center",70,Pn),_s(e,"巻頭グラビア",Lt-59,316,35,7),_s(e,"鮎川もも",Lt-60,615,64,5),e.save(),e.translate(35,982),e.rotate(-.093),de(e,be,-4,-27,246,45),Be(e,"夏 の 特 別 企 画",118,-7,25,Ee,700,"center",219),Un(e,"MOMO",-3,73,146,Pn,be,Ee,13),Un(e,"AYUKAWA",4,158,67,Pn,Ee,be,9),e.restore(),de(e,Ee,634,1034,168,107),Be(e,"特別定価",716,1060,20,be,700,"center"),Be(e,"280円",716,1105,44,be,800,"center"),Ws(e)}function w_(i){const e=qo(i,1);return de(e,be,28,29,207,42),Be(e,"巻頭  ・  12 P",131,50,24,Ee,700,"center"),_s(e,"鮎川もも",Lt-61,112,70,1),e.save(),e.translate(31,nn-80),e.rotate(-Math.PI/2),Un(e,"MOMO  AYUKAWA",0,21,46,E_,be,Ee,5),e.restore(),de(e,Ee,126,nn-68,585,41),Be(e,"P H O T O   /   A Y A T O  K A J I M O T O",418,nn-48,18,be,600,"center",538,Fr),Ws(e)}function T_(i){const e=qo(i,2);return e.save(),e.translate(94,76),Un(e,"夏",0,0,95,Gr,Ee,be,6,"center"),_s(e,"の光をあつめて",1,94,37,10),e.restore(),e.save(),e.translate(Lt-25,nn-195),e.rotate(-.092),Un(e,"MOMO",0,0,104,Pn,Ee,be,9,"right"),Un(e,"AYUKAWA",0,80,69,Pn,Ee,be,9,"right"),e.restore(),de(e,be,Lt-232,nn-66,202,40),Be(e,"折り込み特集",Lt-131,nn-47,23,Ee,700,"center"),Ws(e)}function gc(i,e){const t=Si(Lt,nn);return t.drawImage(i,e*i.width/2,0,i.width/2,i.height,0,0,Lt,nn),e?(de(t,Ee,Lt-273,nn-65,243,36),Be(t,"WEEKLY JOLT   •   07",Lt-152,nn-47,18,be,600,"center",220,Fr)):(_s(t,"夏の記憶",86,129,82,10),_s(t,"海辺の一日",179,130,33,4),t.save(),t.translate(50,999),t.rotate(-.046),Un(t,"MOMO",0,0,95,Pn,be,Ee,9),Un(t,"AYUKAWA",3,70,56,Pn,be,Ee,6),t.restore()),Ws(t)}function A_(i){const e=Si(Lt,nn);return de(e,be,0,0,Lt,nn),e.drawImage(i,0,0,i.width*.5,i.height,0,0,Lt,nn),de(e,"rgba(0,0,0,.47)",0,0,Lt,nn),Be(e,"imagination",Lt/2,174,90,Ee,400,"center",Lt-118,Pn),In(e,Ee,3,151,235,Lt-151,235),Be(e,"海へ。",Lt/2,292,27,Ee,700,"center"),Ws(e)}async function R_(){const i=new Yc,[e,t,n]=await Promise.all([M_,S_,y_].map(o=>i.loadAsync(o)));await Promise.all([document.fonts.load("700 32px Station","鮎川もも"),document.fonts.load('400 32px "Archivo Black"'),document.fonts.load('700 32px "Barlow Condensed"'),document.fonts.load('600 32px "IBM Plex Mono"')]);const s=document.createElement("canvas");s.width=n.image.width,s.height=n.image.height;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n.image,0,0);const a={front:b_(e.image),back:A_(t.image),left:w_(e.image),folded:T_(e.image),middle:gc(t.image,0),outside:gc(t.image,1),grip:Ms(r,!0,!0)};return n.dispose(),e.dispose(),t.dispose(),a}const En=48,Ii=12,pi=1/En,gh=To.height/To.width,Oi=Math.PI,C_=`
  varying vec2 paperUv;
  varying vec3 eye;
  varying vec3 n;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    eye=p.xyz;
    n=normalMatrix*normal;
    paperUv=vec2(uv.x,1.-uv.y);
    gl_Position=projectionMatrix*p;
  }`,P_=`
  varying vec2 paperUv;
  varying vec3 eye,n;
  uniform sampler2D fore,verso;
  uniform float kind, cover, fold, dots;
  uniform vec2 size;
  float fiber(vec2 p){
    vec3 t=fract(vec3(p.xyx)*vec3(.087,.097,.129));
    t+=dot(t,t.yzx+36.91);
    return fract((t.x+t.y)*t.z);
  }
  void main(){
    vec2 uv=paperUv;
    vec2 printUV=gl_FrontFacing?uv:vec2(1.-uv.x,uv.y);
    vec3 normalV=normalize(gl_FrontFacing?n:-n);
    vec3 view=normalize(-eye);
    float ink=gl_FrontFacing?texture2D(fore,printUV).r:texture2D(verso,printUV).r;
    float gutter=kind==2.?1.-smoothstep(.0,.045,uv.x):exp(-uv.x*17.);
    float curl=sin(cover*3.14159);
    float bend=sin(fold*3.14159);
    vec3 ray=normalize(vec3(-.35,.58,.92));
    vec3 r=reflect(-view,normalV);
    float light=dot(normalV,ray);
    float lit=.866+.21*light;
    float glossy=pow(clamp(1.-abs(r.y-.38)*1.7,0.,1.),12.);
    lit*=1.-(.34+.14*curl)*gutter;
    if(kind==0.){
      lit-=.41*exp(-3.4*cover-3.1*uv.x);
      lit-=.23*curl*(1.-smoothstep(.0,.93,uv.x));
    }
    if(kind==1.)lit-=.32*bend*smoothstep(.06,1.,uv.x);
    if(kind==2.)lit-=.12*bend;
    float edgeDistance=kind==1.&&cover<.5?min(uv.x,1.-uv.x):uv.x;
    if(kind==0.||kind==1.&&cover<.5||kind==2.&&fold>.6) edgeDistance=1.-edgeDistance;
    float pressure=exp(-15.*max(0.,edgeDistance-.055)-26.*pow(abs(uv.y-.62),2.));
    lit-=.09*pressure;
    // The folded insert leaves a light crease just inside the trimmed edge.
    float crease=1.-smoothstep(.0,.0027,abs(uv.y-.505));
    float mark=mix(.027,.001,ink)*crease;
    float gray=clamp(ink*lit+.098*glossy*(1.-ink)+mark,0.,1.);
    float pitch=clamp(size.y/279.,3.1,5.);
    vec2 screen=mat2(.8,.6,-.6,.8)*gl_FragCoord.xy/pitch;
    float dotMask=cos(6.2831853*screen.x)*cos(6.2831853*screen.y);
    float density=smoothstep(.06,.36,min(gray,1.-gray));
    gray+=dotMask*dots*.27*density;
    gray+=(fiber(gl_FragCoord.xy)-.5)*.028;
    vec2 edge=min(uv,1.-uv)/max(fwidth(uv),vec2(.00001));
    float border=smoothstep(.30,1.38,min(edge.x,edge.y));
    gray=mix(.043,gray,border);
    gl_FragColor=vec4(vec3(gray),1.);
  }`;function _r(i,e,t,n){const s=new qt({side:ln,uniforms:{fore:{value:i},verso:{value:e},kind:{value:t},cover:{value:1},fold:{value:0},size:{value:n.size},dots:{value:n.dots}},vertexShader:C_,fragmentShader:P_}),r=new Ut(new ii(1,gh,En,Ii),s);return r.frustumCulled=!1,r}function L_(){const i=[],e=[],t=[],n=[];for(let o=0;o<=En;o++)n.push(o);for(let o=1;o<=Ii;o++)n.push(o*(En+1)+En);for(let o=En-1;o>=0;o--)n.push(Ii*(En+1)+o);for(let o=Ii-1;o>=0;o--)n.push(o*(En+1));for(let o=0;o<n.length;o++){t.push(0,0,0,0,0,0),e.push(o,0,o,1);const l=o*2;o>0&&i.push(l-2,l-1,l,l-1,l+1,l)}const s=new xn;s.setAttribute("position",new bt(t,3)),s.setAttribute("uv",new bt(e,2)),s.setIndex(i);const r=new qt({side:ln,uniforms:{binding:{value:n.length-Ii-1}},vertexShader:"varying vec2 v;void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      varying vec2 v;
      uniform float binding;
      void main(){
        float px=fwidth(v.y);
        float grain=fract(sin(dot(floor(v*vec2(.4,72.)),vec2(.653,.781)))*4327.61);
        float paper=.68+.17*cos(v.y*164.)*(1.-smoothstep(.01,.08,px))+.17*grain;
        paper*=smoothstep(0.,.052,min(v.y,1.-v.y));
        if(v.x>binding)paper=.12+.16*sin(v.y*3.14159);
        gl_FragColor=vec4(vec3(paper),1.);
      }`}),a=new Ut(s,r);return a.frustumCulled=!1,{mesh:a,update:(o,l)=>{const c=s.attributes.position;n.forEach((f,u)=>{const h=f*3;c.setXYZ(u*2,o[h],o[h+1],o[h+2]),c.setXYZ(u*2+1,l[h],l[h+1],l[h+2])}),c.needsUpdate=!0}}}function wa(i,e,t,n){const s=Math.sin(Oi*t),r=.096+.48*Math.exp(-6.8*i)-.175*i+n*i*i*(e+.45);return Oi*(1-t)-Math.cos(Oi*t)*r+s*(1.23*(i-.51)+.31*(e-.5))}class D_{stage={size:new je,dots:.49};leaves;sides=L_();last={cover:-1,fold:-1,flutter:-1};constructor(e,t){this.leaves=[_r(t.back,t.left,0,this.stage),_r(t.middle,t.front,1,this.stage),_r(t.outside,t.folded,2,this.stage),_r(t.back,t.back,3,this.stage)],e.add(...this.leaves,this.sides.mesh)}tone(e){if(e!==this.stage.dots){this.stage.dots=e;for(const t of this.leaves)t.material.uniforms.dots.value=e}}arrange(e){const{cover:t,fold:n,flutter:s}=e;if(this.last.cover===t&&this.last.fold===n&&this.last.flutter===s)return;const r=this.last.flutter!==s||this.last.cover<0,a=r||this.last.cover!==t;this.last={...e};const[o,l,c,f]=this.leaves.map(u=>u.geometry.attributes.position.array);for(let u=0;u<=Ii;u++){const h=u/Ii,d=gh*(.5-h),_=u*(En+1);let v=0,p=0,m=0,S=.015;for(let A=0;A<=En;A++){const w=(_+A)*3,g=(A-.5)*pi;if(A){const y=wa(g,h,0,s*.21),U=wa(g,h,t,s);v+=Math.cos(y)*pi,p+=Math.sin(y)*pi,m+=Math.cos(U)*pi,S+=Math.sin(U)*pi}o[w]=v,o[w+1]=d,o[w+2]=p,f[w]=v*.997,f[w+1]=d,f[w+2]=p-.097,l[w]=m,l[w+1]=d,l[w+2]=S}let T=m,E=S;for(let A=0;A<=En;A++){const w=(_+A)*3,g=(A-.5)*pi,y=(_+En-A)*3;if(A){const U=wa(1-g,h,1,s),P=(Oi+U)*(1-n)+n*(.14-.19*g+s*g*(h+.6))+Math.sin(Oi*n)*(1.33*(g-.5)+.265*(h-.5));T+=Math.cos(P)*pi,E+=Math.sin(P)*pi}c[w]=t<1?l[y]:T,c[w+1]=d,c[w+2]=(t<1?l[y+2]:E)-.0055*Math.cos(Oi*t)*(1-n)}}for(const[u,h]of this.leaves.entries())h.material.uniforms.cover.value=t,h.material.uniforms.fold.value=n,!((u===0||u===3)&&!r)&&(u===1&&!a||(h.geometry.attributes.position.needsUpdate=!0,h.geometry.computeVertexNormals()));r&&this.sides.update(o,f)}}function I_(i,e){const t=[-1,1].map(n=>{const s=new cn,r=new ii(2.35,3.4);r.translate(n*.8025,-.95,0);const a=new qt({transparent:!0,depthWrite:!1,uniforms:{art:{value:e},side:{value:n}},vertexShader:`
        varying vec2 pixel;
        varying float behind;
        uniform float side;
        void main(){
          pixel=vec2(.5-side*position.x/.745,.5-position.y/1.5)*vec2(459.,935.);
          vec4 p=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*p;
          p.z-=.61;
          vec4 rear=projectionMatrix*p;
          behind=.5+.5*(rear.z/rear.w);
        }`,fragmentShader:`
        varying vec2 pixel;
        varying float behind;
        uniform sampler2D art;
        uniform float side;
        void main(){
          float x=pixel.x,y=pixel.y;
          float edge=side<0.?0.:1.;
          vec2 uv=vec2(edge-side*x/1683.,1.-y/935.);
          if(x>458.)discard;
          vec4 color=texture2D(art,clamp(uv,vec2(.0001),vec2(.9999)));
          color.a=color.g;
          // Continue the jacket cuff off the frame on narrow screens.
          if(x<0.||y>880.){
            float k=side<0.?825.:725.;
            float end=side<0.?254.:259.;
            float l=max(0.,y-919.);
            float outside=(k-y)*.78;
            float inside=end-.24*l-.00041*l*l;
            if(x<outside||x>inside||y<k)discard;
            float glint=.092*(1.-smoothstep(14.,95.,abs(x-inside+41.-.073*l)));
            float ink=mix(.016,.052+glint,smoothstep(.0,3.,min(x-outside,inside-x)));
            vec4 extension=vec4(vec3(ink),1.);
            color=x<0.?extension:mix(color,extension,smoothstep(880.,932.,y));
          }
          if(color.a<.075)discard;
          float end=side<0.?458.-.58*clamp(y-124.,0.,355.):451.-.54*clamp(y-73.,0.,377.);
          if(x>end||y>468.) gl_FragDepth=behind;
          else gl_FragDepth=gl_FragCoord.z;
          gl_FragColor=vec4(color.rrr,color.a);
        }`}),o=new Ut(r,a);return o.renderOrder=4,o.frustumCulled=!1,s.add(o),i.add(s),s});return(n,s)=>{const r=Oe(n+s,0,2),a=Math.sin(Oi*r)**2;t[0].position.set(-1.105,-.452-.149*(1-n),.191),t[0].rotation.set(.008,-.05,-.046),t[1].position.set(.117+r*.975-.095*a,-.497-.188*(1-n)-.143*a,.198+.029*s-.048*a),t[1].rotation.set(-.006,.026,.054+.25*a)}}const U_=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-14*n)),N_=["Cover","Feature","Foldout"];class F_{scene=new Lr;paper;grip;pivot=new cn;book=new cn;lens=new gn(30,1,.04,40);size=new je;pov=new gn(57,1,.045,170);opening=0;viewTime=0;angle=1;angularRate=0;scale=1;aimZoom=1;aim=new je;pan=new je;pointer=new je;look=new je;width=0;height=0;lastTarget=1;autoFrame=!0;dragging=!1;grabStart=1;click=!1;active=!1;page=1;minimal=!1;onPaper=()=>{};onChange=()=>{};get magnified(){return this.aimZoom>1.05}get phase(){return this.angle}preparing;get ready(){return!!this.paper}prepare(){return this.preparing?this.preparing:(this.preparing=R_().then(e=>{this.paper=new D_(this.book,e),this.grip=I_(this.book,e.grip),this.pivot.add(this.book),this.scene.add(this.pivot)}).catch(e=>{throw this.preparing=void 0,e}),this.preparing)}show(e=1,t=!1){this.active=!0,this.opening=t||this.minimal?1:0,this.viewTime=0,this.angularRate=0,this.page=this.lastTarget=this.angle=e,this.scale=this.aimZoom=1,this.dragging=!1,this.pan.set(0,0),this.aim.set(0,0),this.look.set(0,0),this.pointer.set(0,0),this.autoFrame=!0,this.fitPage(!0),this.onChange(),t||this.onPaper(.65,1)}hide(){this.active=!1,this.onPaper(.42,-1),this.onChange()}resize(e,t){const n=e/t;this.pov.aspect=this.lens.aspect=n,this.pov.fov=n<1?78:59,this.pov.updateProjectionMatrix(),this.lens.updateProjectionMatrix(),this.width=e,this.height=t,this.active&&(this.fitPage(!0),this.onChange()),this.limitPan()}fitPage(e=!1){const t=1-Oe((this.lens.aspect-.48)/.25,0,1),n=[1.075,1.96,2.735][this.page];this.autoFrame?(this.aimZoom=1+t*(n-1),this.aim.set(this.width*t*[0,.404,-.8][this.page],0)):(this.aimZoom=1,this.aim.set(0,0)),this.limitPan(),(e||this.minimal)&&(this.scale=this.aimZoom,this.pan.copy(this.aim))}turnTo(e){const t=Oe(e,0,2);this.dragging=!1;const n=t-this.angle;Math.abs(n)>.01&&this.onPaper(.8+.17*Math.abs(n),Math.sign(n)),this.lastTarget=t,this.page=t,this.fitPage(),this.minimal&&(this.angle=t),this.onChange()}zoomBy(e,t=this.width/2,n=this.height/2){const s=this.aimZoom;this.aimZoom=Oe(s*e,1,3.3),this.autoFrame=this.magnified;const r=this.aimZoom/s;this.aim.x=(this.aim.x-t+this.width/2)*r+t-this.width/2,this.aim.y=(this.aim.y-n+this.height/2)*r+n-this.height/2,this.limitPan(),this.onChange()}toggleZoom(){if(this.magnified)this.zoomBy(.01);else{const e=this.lens.aspect<.85?[1.65,2.06,2.95][this.page]:1.74;this.zoomBy(e),this.lens.aspect<.85&&this.page!==0&&(this.aim.x=(this.page===1?.44:-.874)*this.width,this.limitPan())}}limitPan(){const e=this.aimZoom-1;this.aim.x=Oe(this.aim.x,-this.width*.54*e,this.width*.54*e),this.aim.y=Oe(this.aim.y,-this.height*.48*e,this.height*.48*e)}follow(e,t){this.pointer.set(Oe(e/this.width*2-1,-1,1),Oe(t/this.height*2-1,-1,1))}grab(){this.grabStart=this.angle,this.dragging=!0,this.angularRate=0,this.click=!0}move(e,t,n){if(this.dragging)if(this.magnified)this.aim.x+=e,this.aim.y+=t,this.limitPan();else{const s=n/Math.max(100,Math.min(this.width*.44,this.height*.57));this.angle=Oe(this.grabStart+Oe(s,-1,1),0,2),this.click&&Math.abs(this.angle-this.grabStart)>.08&&(this.click=!1,this.onPaper(.36,Math.sign(e)))}}release(e,t,n=!1){if(this.dragging){if(this.dragging=!1,n){this.lastTarget=this.page;return}if(e){if(this.magnified){this.toggleZoom();return}this.page===1?this.turnTo(t<this.width*.47?0:2):this.turnTo(1)}else if(!this.magnified){const s=this.angle-this.grabStart;this.turnTo(Math.abs(s)>.25?Math.round(this.grabStart)+Math.sign(s):Math.round(this.angle))}}}update(e,t,n){if(this.viewTime+=e,this.opening=this.minimal?1:Math.min(1,this.opening+e*2.24),!this.dragging)if(this.minimal)this.angle=this.page,this.angularRate=0;else{const m=this.angle+Oe(this.lastTarget-this.angle,-1,1),S=Math.max(1,Math.ceil(e/.008));for(let T=0;T<S;T++){const E=218*(m-this.angle)-27*this.angularRate;this.angularRate+=E*e/S,this.angle=Oe(this.angle+this.angularRate*e/S,0,2)}Math.abs(this.page-this.angle)<7e-4&&Math.abs(this.angularRate)<.04&&(this.angle=this.page,this.angularRate=0)}const s=this.minimal?1:1-Math.exp(-e*13);this.look.lerp(this.minimal?this.look.set(0,0):this.pointer,s),this.scale=this.minimal?this.aimZoom:U_(this.scale,this.aimZoom,14,e),this.pan.lerp(this.aim,s);const r=Oe(this.angle,0,1),a=Oe(this.angle-1,0,1),o=Li(this.opening),l=this.lens.aspect,c=this.viewTime,f=this.minimal?0:Math.sin(1.19*c),u=this.minimal?0:Math.sin(.76*c-.55)*.011,h=this.minimal?0:t*(.041*Math.sin(c*15)+.025*Math.sin(c*31+.3)),d=1+Li(r)+Li(a),_=Math.sin(Xe*this.angle)**2,v=1-_,p=Math.max(l>2.15?2.33:2.045,(d+(l<.88?.36:.67))/l)/(1+(this.scale-1)*v);this.lens.position.z=p*.5/Math.tan(this.lens.fov*Xe/360)+.19+.19*_,this.book.position.x=(2-d)*.495,this.pivot.rotation.set(-.17-.096*this.look.y-.48*(1-o)+.009*f+.17*_,-.064+this.look.x*.112+.016*f-.08*_,-.052+.025*this.look.x+u-.013*_),this.pivot.position.set(this.pan.x/this.width*p*l*v+.026*(1-o),-this.pan.y/this.height*p*v+.017+u-(1-o)*p*.865,0),this.grip(r,a),this.pov.position.set(2.22,1.547+u,1.55),this.pov.rotation.set(-.31-.054*this.look.y+.096*(1-o),-n-this.look.x*.086,0,"YXZ"),this.pov.updateMatrixWorld(),this.paper.arrange({cover:r,fold:a,flutter:h})}render(e,t){const n=e.autoClear;e.getDrawingBufferSize(this.size),this.paper.stage.size.copy(this.size),this.paper.tone(t),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.lens),e.autoClear=n}}class O_{constructor(e,t,n){this.book=e;const s=()=>e.active&&!n.paused(),r=()=>{const[o,l]=this.hands.values();return Math.max(1,Math.hypot(o.x-l.x,o.y-l.y))};t.addEventListener("pointerdown",o=>{if(o.defaultPrevented||!s()||this.hands.size>1)return;if(n.gesture(),o.preventDefault(),t.focus({preventScroll:!0}),o.button===2){e.toggleZoom();return}t.setPointerCapture(o.pointerId);const l=o.clientX,c=o.clientY;this.hands.set(o.pointerId,{x:l,y:c,startX:l,startY:c}),this.hands.size===2?(this.pinching=!0,this.moved=!0,this.span=r(),e.release(!1,l,!0)):(this.moved=this.pinching=!1,e.grab())}),t.addEventListener("pointermove",o=>{if(!s())return;const l=this.hands.get(o.pointerId),c=o.clientX,f=o.clientY;if(!l){o.pointerType==="mouse"&&!e.magnified&&e.follow(c,f);return}const u=c-l.x,h=f-l.y;if(l.x=c,l.y=f,this.pinching){if(this.hands.size===2){const d=r(),[_,v]=this.hands.values();e.zoomBy(d/this.span,(_.x+v.x)/2,(_.y+v.y)/2),this.span=d}return}Math.hypot(c-l.startX,f-l.startY)>6&&(this.moved=!0),this.moved&&e.move(u,h,c-l.startX)});const a=o=>{this.hands.delete(o.pointerId)&&(!this.pinching&&s()&&e.release(!this.moved,o.clientX,o.type!=="pointerup"),this.hands.size||(this.pinching=!1))};t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a),t.addEventListener("pointerup",a),t.addEventListener("wheel",o=>{s()&&(o.preventDefault(),e.zoomBy(Math.exp(-Math.min(245,Math.max(-245,o.deltaY))*.00177),o.clientX,o.clientY))},{passive:!1}),window.addEventListener("blur",()=>this.reset()),window.addEventListener("keydown",o=>{if(!(o.defaultPrevented||!s()||o.altKey||o.metaKey||o.ctrlKey)&&!(o.code==="Space"&&o.target instanceof HTMLButtonElement)&&!o.repeat){switch(n.gesture(),o.code){case"KeyB":case"Escape":case"KeyE":n.toggle();break;case"KeyZ":e.toggleZoom();break;case"ArrowRight":case"BracketRight":e.turnTo(e.page+1);break;case"ArrowLeft":case"BracketLeft":e.turnTo(e.page-1);break;case"Space":e.turnTo(e.page===2?0:e.page+1);break;case"KeyF":case"KeyX":case"KeyH":case"KeyM":case"KeyV":case"KeyP":n.hotkey(o.code);break;default:if(!/^Digit[0-9]$/.test(o.code))return;n.hotkey(o.code)}o.preventDefault()}});for(const o of document.querySelectorAll("[data-leaf]"))o.addEventListener("click",()=>{n.gesture(),e.turnTo(Number(o.dataset.leaf)),t.focus({preventScroll:!0})});Se("book-back").addEventListener("click",n.toggle),Se("book-zoom").addEventListener("click",()=>{e.toggleZoom(),t.focus({preventScroll:!0})}),e.onChange=()=>this.sync(),this.sync()}book;hands=new Map;span=0;moved=!1;pinching=!1;reset(){this.hands.size&&this.book.release(!1,0,!0),this.hands.clear(),this.pinching=!1}sync(){const e=this.book.active;Se("game").classList.toggle("reading",e),Se("leaf-strip").hidden=Se("book-back").hidden=!e;const t=Se("options"),n=e?"panels":"menu";if(t.dataset.icon!==n&&(Fi(t,n),t.setAttribute("aria-label",e?"Open panel index":"Open menu")),!e){this.reset();return}for(const r of document.querySelectorAll("[data-leaf]"))r.setAttribute("aria-pressed",String(Number(r.dataset.leaf)===this.book.page));Se("leaf-strip").setAttribute("aria-label","Magazine · "+N_[this.book.page]);const s=Se("book-zoom");s.setAttribute("aria-label",this.book.magnified?"Fit pages":"Magnify pages"),Fi(s,this.book.magnified?"less":"more")}}class B_{constructor(e){this.game=e,this.layer.className="gutter",this.layer.setAttribute("aria-hidden","true"),this.layer.hidden=!0,this.layer.append(this.old,this.bar),e.after(this.layer)}game;layer=document.createElement("div");old=document.createElement("canvas");bar=document.createElement("i");animation;pending=0;end(){this.pending&&cancelAnimationFrame(this.pending),this.pending=0;const e=this.animation;this.animation=void 0,e?.cancel();for(const t of[this.old,this.bar])for(const n of t.getAnimations())n.cancel();this.layer.hidden=!0,this.old.width>1&&(this.old.width=this.old.height=1)}start(e,t){if(this.end(),!this.old.animate)return;const n=matchMedia("(pointer:coarse)").matches?960:1450,s=Math.min(1,n/Math.max(this.game.width,this.game.height));this.old.width=Math.ceil(this.game.width*s),this.old.height=Math.ceil(this.game.height*s);const r=this.old.getContext("2d",{alpha:!1});if(!r)return;e(),r.drawImage(this.game,0,0,this.old.width,this.old.height);const a=t<0,o=Math.min(.17*innerHeight,innerWidth*.19),l=Math.atan2(o,innerHeight),c=a?-o-14:innerWidth+o+14,f=a?innerWidth+o+14:-o-14,u=d=>{const _=d+(a?-1:1)*o*.5,v=d-(a?-1:1)*o*.5,p=a?"100%":"0%";return"polygon("+p+" 0%, "+_+"px 0%, "+v+"px 100%, "+p+" 100%)"},h=d=>"translate3d("+d+"px, 0px, 0px) rotate("+(a?-l:l)+"rad)";this.layer.hidden=!1,this.bar.style.transform=h(c),this.pending=requestAnimationFrame(()=>{this.pending=0;const d={duration:245,easing:"cubic-bezier(.23,.59,.36,.99)",fill:"both"};this.old.animate([{clipPath:u(c)},{clipPath:u(f)}],d),this.animation=this.bar.animate([{transform:h(c)},{transform:h(f)}],d),this.animation.onfinish=()=>this.end()})}}const Ta=[1,.86,.72,.58,.48];class z_{index=0;total=0;frames=0;severe=0;headroom=0;cooldown=0;touch;constructor(e){this.touch=e}get scale(){return Ta[this.index]}reset(){this.frames=this.severe=this.total=this.headroom=0}sample(e){if(e<=0)return!1;this.total+=Math.min(250,e),this.frames++,this.cooldown=Math.max(0,this.cooldown-e),this.severe=e>72?this.severe+1:0;const t=this.index;if(this.severe>=2)this.index=Math.min(Ta.length-1,t+2);else if(this.total>=1350){const n=this.total/this.frames;n>(this.touch?36:24)?(this.index=Math.min(Ta.length-1,t+1),this.headroom=0):n<17.6&&!this.cooldown?(this.headroom+=this.total,this.headroom>=6500&&(this.index=Math.max(0,t-1))):this.headroom=0,this.total=this.frames=0}return t===this.index?!1:(this.cooldown=1e4,this.reset(),!0)}}function k_(i){return i==="wait"||i==="opening"||i==="directions"||i==="friends"}class H_{enabled=!0;seconds=25;reset(){this.seconds=100}setEnabled(e){this.enabled=e,e&&(this.seconds=25)}eligible(e,t,n){return this.enabled&&k_(e)&&t==="platform"&&n<me}tick(e,t){return!this.enabled||!t||e<=0||(this.seconds=Math.max(0,this.seconds-e),this.seconds>1e-5)?!1:(this.reset(),!0)}}async function G_(){const i=Se("station"),e=new URLSearchParams(location.search),t=e.get("panel")==="10",n=Et.findIndex(ne=>ne.panel===(t?"11":e.get("panel"))),s=n<0?qm:n,r=new F_,a=new s_,o=(ne,ie)=>{Se("progress").style.width=ne+"%",Se("gauge").setAttribute("aria-valuenow",String(ne)),Se("load-note").textContent=ie};o(11,"Drawing the passengers…");const l=Promise.all([Hg((ne,ie)=>o(12+Math.round(ne/ie*58),"Drawing the passengers… "+ne+" / "+ie),Gn(Et[s].mode)),document.fonts.load("700 20px Station").then(sg),t?r.prepare():void 0]);a.prepare();const[c,f]=await l;o(78,"Lighting Platform 2…");const u=new Qg(i,c,f),h=new n_,d=new H_,_=Et.findIndex(ne=>ne.panel==="30"),v=new __(Ae),p=new B_(i),m=u.print.gl,S=h.camera;let T=!1,E=0,A=!0,w=!1,g=0,y=0;const U=matchMedia("(pointer:fine)"),P=new z_(!U.matches);let D=performance.now(),F=!1,G=!1;const C=()=>v.open||T||document.hidden||G;function k(){const ne=!C();ne!==F&&(F=ne,E=0,P.reset(),D=performance.now(),m.setAnimationLoop(ne?ge:null))}function X(){D=performance.now()}function z(){X(),v.activity()}window.addEventListener("keydown",X),window.addEventListener("keyup",X),window.addEventListener("pointerdown",X,{passive:!0});const j=new x_(i,h,{pause:()=>C()||r.active,gesture:()=>a.start(),activity:z,hotkey:rn,tap:(ne,ie)=>{h.aim(ne,ie,i,u)}}),W=new O_(r,i,{toggle:fe,hotkey:rn,paused:C,gesture:()=>a.start()});r.onPaper=(ne,ie)=>a.paper(ne,ie),h.onBook=fe;const Q=()=>["opening","directions","wait"].includes(h.moment);function ee(){const ne=Q();Se("book").hidden=!ne,Se("hud").classList.toggle("has-book",ne)}let we=0;function ze(ne,ie,ye){const b=++we;v.loading(ne),ie.then(()=>{b===we&&(v.loading(""),ye())}).catch(()=>{b===we&&v.loading("Could not load this moment. Try again.")})}function Z(){we++,v.loading("")}function fe(ne=1){if(!h.change){if(!r.active&&!Q()){v.flash("Kei is reading in panels 11, 12 and 15.");return}if(!r.active&&!r.ready){a.start(),ze("Opening the magazine…",r.prepare(),()=>fe(ne));return}!r.active&&v.hidden&&v.clean(!1),j.releaseMouse(),a.start(),v.activity(),h.clearMotion(),j.clear(),W.reset(),r.active?r.hide():r.show(ne),v.syncPanel(r.active?0:h.current,h.above),a.reading(r.active),i.focus({preventScroll:!0})}}function Te(){u.train.active&&Gn(Et[h.current].mode)&&u.train.stop(),h.leaveCloseup(),h.setCast(dt("people").checked?Et[h.current].mode:"empty"),u.select(h.moment),ee(),v.menu.open&&Ct()}function Ae(ne,ie=!1,ye="start"){const b=(ne+Et.length)%Et.length;X(),Z();const x=Et[b];if(x.panel==="10"&&!r.ready||Gn(x.mode)&&!c.rescueReady){const se=x.panel==="10";ze(se?"Opening the magazine…":"Drawing the crowd…",se?r.prepare():c.prepareRescue(),()=>Ae(ne,ie,ye));return}const N=ie&&!!Et[b].platformView;if(!h.minimalMotion&&!r.active&&(b!==h.current||N!==h.above)&&!A){const se=ne-h.current||(N?1:-1);p.start(()=>qe(0),se),a.paper(.22,Math.sign(se))}else p.end();r.active&&fe(),ye!=="watch"&&u.train.stop();const te=Et[b].panel==="10",Y=te?1:b;te&&(dt("people").checked=!0),h.go(Y,dt("people").checked?Et[Y].mode:"empty",N),u.select(h.moment),u.print.ink.uniforms.arrival.value=Gn(h.moment)?1:0,Y===_&&(ye==="mark"?u.train.mark():ye==="start"&&$t()),v.syncPanel(Y,h.above),ee(),v.panels.close(),v.menu.close(),v.activity(),j.clear(),i.focus({preventScroll:!0}),te&&fe(0),Et[Y].platformView&&ye==="start"&&!ie&&v.angleHint(),u.print.focus(0,te,0,!0),qe(0)}function _e(){Et[h.current].platformView&&Ae(h.current,!h.above)}function ke(){Ae(h.current,h.above)}function wt(){const ne=h.place;return!h.change&&!r.active&&!h.examining&&d.eligible(Et[h.current].mode,ne.zone,ne.x)}function Ue(ne=!0,ie=!1){g=Math.max(1,i.clientWidth),y=Math.max(1,i.clientHeight),u.print.resize(g,y,P.scale,!1,ie),r.resize(g,y),ne&&h.resize(g/y)}function qe(ne,ie=!1){if(!T&&(u.advance(ne),v.playback(u.train,wt()?Math.ceil(d.seconds):null,!!gt(),h.current===_),!(ie&&!u.needsIdleFrame(S))))if(u.print.focus(h.focusDistance,r.active,ne,h.minimalMotion||A),r.active){const ye=h.moment==="opening"?-Math.PI/2:-77*Math.PI/180,b=u.train,x=b.moving?b.gust(1.55,2.22):0;r.update(ne,x,ye),u.draw(r.pov,!0),r.render(m,u.print.dots)}else h.followExpress(u.train.elapsed),u.draw(S),v.update(h.action,h.destination,S)}h.onFootstep=ne=>a.footstep(ne,h.place),h.onMiss=()=>v.flash(U.matches?"Click the floor to walk. Drag to look.":"Tap the floor to walk. Swipe on the right to look.",1580),h.minimalMotion=dt("steady").checked=matchMedia("(prefers-reduced-motion:reduce)").matches;let lt=!1;function et(){if(lt||T)return;const ne=r.active?"10-"+r.page:Et[h.current].panel+(h.above?"-above":""),ie=Se("photo");ie.disabled=lt=!0;let ye=!1;const b=window.setTimeout(()=>x(null),8e3);function x(N){if(ye)return;if(ye=!0,window.clearTimeout(b),ie.disabled=lt=!1,E=0,T||(Ue(!1),qe(0)),!N||!N.size){v.flash("Could not capture this frame. Try again.");return}const te=URL.createObjectURL(N),Y=Se("download-frame");Y.href=te,Y.download="GANTZ-0001-"+ne+"-"+Date.now()+".png",U.matches?(Y.click(),window.setTimeout(()=>URL.revokeObjectURL(te),6e4),v.flash("PNG download requested")):(Se("preview-frame").src=te,Pt("snapshot"),v.snapshot.addEventListener("close",()=>{Se("preview-frame").removeAttribute("src"),Y.removeAttribute("href"),window.setTimeout(()=>URL.revokeObjectURL(te),6e4)},{once:!0}))}try{u.print.resize(g,y,1,!0),qe(0),i.toBlob(x,"image/png")}catch{x(null)}}function kt(){j.releaseMouse(),j.clear(),h.clearMotion()}function Ct(){const[ne,ie]=Ym(h.place);Se("location").textContent=ne+"   /   "+ie,Zm(Se("floor-map"),{...h.place,yaw:h.yaw});const ye=Se("train-note"),b=gt();ye.textContent=b,ye.hidden=!b,Se("train").disabled=!!b,Se("train-text").textContent=u.train.active?u.train.held?"Resume express":"Freeze express":"Run express"}function Pt(ne){Z(),v.activity(),kt(),W.reset(),a.pause(!0),w=!0,v.menu.close(),v.panels.close(),ne==="snapshot"?v.snapshot.showModal():ne==="panels"?v.panels.showModal():(Ct(),v.menu.showModal()),v[ne].scrollTop=0,w=!1,k()}function gt(){return Gn(Et[h.current].mode)?"The track is occupied here. Choose Express in the panel index to see the train.":h.place.zone==="tracks"||h.change?"Return to the platform for an express train pass.":""}function $t(){d.reset(),u.train.start(),h.forbidDescent=!0,h.action="",v.activity()}function Tt(){const ne=gt();if(ne){v.flash(ne);return}v.menu.close(),u.train.active?u.train.held=!u.train.held:$t(),h.forbidDescent=!0,h.action="",v.activity()}function hn(){gt()?Ae(_):Tt()}function sn(){if(!document.fullscreenEnabled){v.clean(!v.hidden);return}(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{v.clean(!v.hidden)})}function Jt(){a.toggle(),dt("sound-toggle").checked=a.enabled}function I(){v.menu.close(),v.activity(),j.toggleMouse().catch(()=>v.flash("Mouse look unavailable. Drag to look around."))}document.addEventListener("pointerlockchange",()=>{j.locked&&v.flash("Mouse look on  ·  Esc to release",1550)}),Se("look-mode").hidden=!j.canLock,Se("look-mode").addEventListener("click",I);function rn(ne){switch(ne){case"KeyL":I();break;case"KeyB":fe();break;case"KeyQ":_e();break;case"KeyH":v.clean(!v.hidden);break;case"KeyM":Jt();break;case"Escape":j.locked?j.releaseMouse():h.examining?h.leaveCloseup():Pt("menu");break;case"KeyP":case"KeyV":Pt("panels");break;case"KeyF":sn();break;case"KeyX":et();break;case"KeyR":ke();break;case"KeyK":dt("people").checked=!dt("people").checked,Te();break;case"KeyT":Tt();break;case"KeyE":case"Space":h.interact();break;case"BracketLeft":Ae(h.current-1);break;case"BracketRight":Ae(h.current+1);break;default:ne.startsWith("Digit")&&Ae(Et.findIndex(ie=>ie.panel===oh[+ne.slice(-1)]))}}dt("position").addEventListener("input",()=>{u.train.seek(u.train.duration*dt("position").valueAsNumber/1e4),qe(0)});for(const[ne,ie]of Object.entries({"express-play":Tt,"express-mark":()=>Ae(_,!1,"mark"),"express-replay":()=>{u.train.stop(),$t()},"express-stop":()=>u.train.stop(),"depart-now":hn,watch:()=>Ae(_,!1,"watch"),options:()=>Pt(r.active?"panels":"menu"),reframe:ke,angle:_e,"open-panels":()=>Pt("panels"),"guide-panels":()=>Pt("panels"),"guide-close":z,gallery:()=>Pt("panels"),book:fe,prev:()=>Ae(h.current-1),next:()=>Ae(h.current+1),audio:Jt,photo:et,fullscreen:sn,train:Tt,restore:()=>v.clean(!1),action:()=>h.interact()}))Se(ne).addEventListener("click",()=>{ne!=="audio"&&a.start(),ie(),v.open||i.focus({preventScroll:!0})});a.onChange=()=>{Fi(Se("audio"),a.enabled?"sound":"mute"),Se("audio").setAttribute("aria-label",a.enabled?"Mute sound":"Enable sound"),Se("audio").setAttribute("aria-pressed",String(a.enabled)),dt("sound-toggle").checked=a.enabled},document.fullscreenEnabled||(Se("fullscreen").hidden=!0),document.addEventListener("fullscreenchange",()=>{Fi(Se("fullscreen"),document.fullscreenElement?"contract":"expand"),Se("fullscreen").setAttribute("aria-label",document.fullscreenElement?"Exit fullscreen":"Enter fullscreen")}),Se("notices").addEventListener("toggle",()=>{const ne=document.querySelector("#third-party-notices");Se("license-copy").textContent=ne?.content.textContent||"Licenses are embedded in the release build."},{once:!0});for(const ne of[v.menu,v.panels,v.snapshot]){ne.addEventListener("close",()=>{w||v.open||(Z(),E=0,k(),a.pause(C()),document.hidden||a.start(),i.focus({preventScroll:!0}))}),ne.addEventListener("click",ie=>{if(ie.target!==ne)return;const ye=ne.getBoundingClientRect();(ie.clientX<ye.left||ie.clientX>ye.right||ie.clientY<ye.top||ie.clientY>ye.bottom)&&ne.close()});for(const ie of ne.querySelectorAll("[data-close]"))ie.addEventListener("click",()=>ne.close())}dt("sound-toggle").addEventListener("change",Jt),dt("auto-trains").addEventListener("change",()=>d.setEnabled(dt("auto-trains").checked)),dt("people").addEventListener("change",()=>{Te(),qe(0)}),dt("lettering").addEventListener("change",()=>{u.lettering.enabled=dt("lettering").checked,qe(0)});function _t(){h.minimalMotion=dt("steady").checked,r.minimal=h.minimalMotion,u.minimalMotion=h.minimalMotion,dt("sway").disabled=h.minimalMotion,h.sway=dt("sway").checked}_t(),dt("steady").addEventListener("change",_t),dt("sway").addEventListener("change",_t),dt("clean").addEventListener("change",()=>{v.clean(dt("clean").checked),v.menu.close()}),dt("ink").addEventListener("input",()=>{u.print.setDots(dt("ink").valueAsNumber/100),qe(0)}),dt("speed").addEventListener("input",()=>{h.sensitivity=dt("speed").valueAsNumber/100});function xt(){T||(X(),p.end(),Ue(),qe(0))}window.addEventListener("resize",xt),document.addEventListener("visibilitychange",()=>{j.clear(),W.reset(),E=0,k(),a.pause(C())}),window.addEventListener("pagehide",()=>{G=!0,k(),a.pause(!0)}),window.addEventListener("pageshow",()=>{G=!1,k(),a.pause(C())}),i.addEventListener("webglcontextlost",ne=>{ne.preventDefault(),p.end(),T=!0,k(),j.clear(),W.reset(),a.pause(!0),v.flash("Restoring the station…",8e3)}),i.addEventListener("webglcontextrestored",()=>{T=!1,Ue(!0,!0),k(),v.flash("View restored",1200),a.pause(C()),qe(0)});function ge(ne){if(C()||lt)return;const ie=E?ne-E:16.67,ye=ne-D>1500&&!r.active&&!u.train.moving&&!h.travelling&&!j.busy&&!fs(h.place)&&!u.print.focusing;if(ie<(ye?58:12))return;const b=!ye&&E>0&&!A;E=ne;const x=Math.min(.066,Math.max(.001,ie/1e3));if(h.forbidDescent=u.train.active,r.active||h.tick(x,j.read()),!u.train.active&&d.tick(Math.min(.5,ie/1e3),wt())&&$t(),a.update(r.active?{x:2.22,z:1.55,zone:"platform"}:h.place,r.active?-1.4:h.yaw,u.train,h.moment!=="empty"),qe(x,ye&&!u.train.moving),A){if(A=!1,o(100,"Platform 2 is ready"),!navigator.connection?.saveData){const Y=(se,le)=>window.setTimeout(()=>{const K=()=>{document.hidden||se().catch(()=>{})};window.requestIdleCallback?window.requestIdleCallback(K,{timeout:3e3}):K()},le);Y(()=>r.prepare(),1350),Y(c.prepareRescue,2900)}const te=Se("loading");te.classList.add("out"),window.setTimeout(()=>{te.hidden=!0},350),Se("game").dataset.ready="true",e.has("panel")?Et[s].platformView&&!h.above&&v.angleHint():v.introduce()}b&&P.sample(ie)&&(Ue(!1),X())}Ue(),h.go(s,void 0,e.get("view")==="platform"),u.select(h.moment),s===_&&(e.get("frame")==="held"?u.train.mark():$t()),v.syncPanel(t?0:s,h.above),ee(),t&&(r.show(e.get("leaf")==="feature"?1:e.get("leaf")==="foldout"?2:0,!0),a.reading(!0)),o(93,"Printing the first frame…"),k()}function V_(i){console.error(i),Se("loading").hidden=!1,Se("loading").classList.remove("out"),Se("load-note").textContent=navigator.onLine===!1?"This connection went offline. Reconnect and try again.":"The station could not load. Check your connection and WebGL 2 support.";const e=Se("retry");e.hidden=!1,e.onclick=()=>location.reload()}G_().catch(V_);
