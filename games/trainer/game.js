/* 《誰教壞了AI》由 製作來源/遊戲原始碼/trainer 打包。內含 three.js r180（MIT，見 THREE-LICENSE.txt）。文字請改 data.js，不要改這個檔。 */
(()=>{var g0=Object.defineProperty;var Pf=(n,t)=>{for(var e in t)g0(n,e,{get:t[e],enumerable:!0})};var hd=0,Jh=1,ud=2;var Kh=1,gc=2,Ci=3,Oi=0,un=1,fn=2,qi=0,us=1,xc=2,jh=3,Qh=4,fd=5,fs=100,dd=101,pd=102,md=103,gd=104,xd=200,vd=201,yd=202,_d=203,$a=204,Za=205,bd=206,Md=207,Sd=208,wd=209,Td=210,Ad=211,Ed=212,Cd=213,Rd=214,vc=0,yc=1,_c=2,zs=3,bc=4,Mc=5,Sc=6,wc=7,Tc=0,Id=1,Pd=2,gi=0,Ld=1,Dd=2,Ud=3,Nd=4,Fd=5,kd=6,Bd=7,kh="attached",Od="detached",tu=300,Ys=301,$s=302,Ac=303,Ec=304,Xo=306,Ir=1e3,hs=1001,Ja=1002,je=1003,zd=1004;var qo=1005;var Ve=1006,Cc=1007;var ii=1008;var On=1009,eu=1010,nu=1011,Hr=1012,Rc=1013,si=1014,zn=1015,xi=1016,Ic=1017,Pc=1018,Gr=1020,iu=35902,su=35899,ru=1021,ou=1022,Pn=1023,Pr=1026,Wr=1027,Lc=1028,Dc=1029,au=1030,Uc=1031;var Nc=1033,Yo=33776,$o=33777,Zo=33778,Jo=33779,Fc=35840,kc=35841,Bc=35842,Oc=35843,zc=36196,Vc=37492,Hc=37496,Gc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,$c=37813,Zc=37814,Jc=37815,Kc=37816,jc=37817,Qc=37818,tl=37819,el=37820,nl=37821,il=36492,sl=36494,rl=36495,ol=36283,al=36284,cl=36285,ll=36286;var wo=2300,Ka=2301,Ya=2302,Bh=2400,Oh=2401,zh=2402;var Vd=3200,Xr=3201;var hl=0,Hd=1,Yi="",Cn="srgb",zi="srgb-linear",To="linear",xe="srgb";var Os=7680;var Vh=519,Gd=512,Wd=513,Xd=514,cu=515,qd=516,Yd=517,$d=518,Zd=519,Hh=35044;var Zs="300 es",pi=2e3,Ao=2001;var Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uh=Math.PI/180,ja=180/Math.PI;function qr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function x0(n,t){return(n%t+t)%t}function fh(n,t,e){return(1-e)*n+e*t}function go(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==h||l!==p||u!==g){let m=1-a,d=c*h+l*p+u*g+f*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,d*v);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let _=a*v;if(c=c*m+h*_,l=l*m+p*_,u=u*m+g*_,f=f*m+x*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*p-l*h,t[e+1]=c*g+u*h+l*f-a*p,t[e+2]=l*g+u*p+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),h=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new U,Lf=new an,Jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],v=s[1],y=s[4],_=s[7],M=s[2],S=s[5],A=s[8];return r[0]=o*x+a*v+c*M,r[3]=o*m+a*y+c*S,r[6]=o*d+a*_+c*A,r[1]=l*x+u*v+f*M,r[4]=l*m+u*y+f*S,r[7]=l*d+u*_+f*A,r[2]=h*x+p*v+g*M,r[5]=h*m+p*y+g*S,r[8]=h*d+p*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,g=e*f+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ph.makeScale(t,e)),this}rotate(t){return this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new Jt;function lu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jd(){let n=Eo("canvas");return n.style.display="block",n}var Df={};function Lr(n){n in Df||(Df[n]=!0,console.warn(n))}function Kd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Uf=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v0(){let n={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zi]:{primaries:t,whitePoint:i,transfer:To,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var ce=v0();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Eo("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y0=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _0=0,gh=new U,Rn=class n extends Vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hs,s=hs,r=Ve,o=ii,a=Pn,c=On,l=n.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=qr(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=tu;Rn.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(p+1)/2,M=(d+1)/2,S=(u+h)/4,A=(f+x)/4,C=(g+m)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Rn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Co=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),Aa.subVectors(this.max,xo),xr.subVectors(t.a,xo),vr.subVectors(t.b,xo),yr.subVectors(t.c,xo),is.subVectors(vr,xr),ss.subVectors(yr,vr),Ns.subVectors(xr,yr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ns.z,Ns.y,is.z,0,-is.x,ss.z,0,-ss.x,Ns.z,0,-Ns.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ns.y,Ns.x,0];return!xh(e,xr,vr,yr,Aa)||(e=[1,0,0,0,1,0,0,0,1],!xh(e,xr,vr,yr,Aa))?!1:(Ea.crossVectors(is,ss),e=[Ea.x,Ea.y,Ea.z],xh(e,xr,vr,yr,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,Ta=new In,xr=new U,vr=new U,yr=new U,is=new U,ss=new U,Ns=new U,xo=new U,Aa=new U,Ea=new U,Fs=new U;function xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=t.dot(Fs),l=e.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var b0=new In,vo=new U,vh=new U,kn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(vh)),this.expandByPoint(vo.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ui=new U,yh=new U,Ca=new U,rs=new U,_h=new U,Ra=new U,bh=new U,Ur=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){yh.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ca),a=rs.dot(this.direction),c=-rs.dot(Ca),l=rs.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yh).addScaledVector(Ca,h),p}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){_h.subVectors(e,t),Ra.subVectors(i,t),bh.crossVectors(_h,Ra);let o=this.direction.dot(bh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);let c=a*this.direction.dot(Ra.crossVectors(rs,Ra));if(c<0)return null;let l=a*this.direction.dot(_h.cross(rs));if(l<0||c+l>o)return null;let u=-a*rs.dot(bh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,h,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,h,p,g,x,m)}set(t,e,i,s,r,o,a,c,l,u,f,h,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,p=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,p=c*f,g=l*u,x=l*f;e[0]=h+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,p=c*f,g=l*u,x=l*f;e[0]=h-x*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,p=o*f,g=a*u,x=a*f;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+x,e[1]=c*f,e[5]=x*l+h,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-h*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+g,e[10]=h-x*f}else if(t.order==="XZY"){let h=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+x,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M0,t,S0)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),os.crossVectors(i,$n),os.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),os.crossVectors(i,$n)),os.normalize(),Ia.crossVectors($n,os),s[0]=os.x,s[4]=Ia.x,s[8]=$n.x,s[1]=os.y,s[5]=Ia.y,s[9]=$n.y,s[2]=os.z,s[6]=Ia.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],v=i[3],y=i[7],_=i[11],M=i[15],S=s[0],A=s[4],C=s[8],b=s[12],w=s[1],R=s[5],L=s[9],k=s[13],z=s[2],W=s[6],G=s[10],K=s[14],O=s[3],ht=s[7],_t=s[11],At=s[15];return r[0]=o*S+a*w+c*z+l*O,r[4]=o*A+a*R+c*W+l*ht,r[8]=o*C+a*L+c*G+l*_t,r[12]=o*b+a*k+c*K+l*At,r[1]=u*S+f*w+h*z+p*O,r[5]=u*A+f*R+h*W+p*ht,r[9]=u*C+f*L+h*G+p*_t,r[13]=u*b+f*k+h*K+p*At,r[2]=g*S+x*w+m*z+d*O,r[6]=g*A+x*R+m*W+d*ht,r[10]=g*C+x*L+m*G+d*_t,r[14]=g*b+x*k+m*K+d*At,r[3]=v*S+y*w+_*z+M*O,r[7]=v*A+y*R+_*W+M*ht,r[11]=v*C+y*L+_*G+M*_t,r[15]=v*b+y*k+_*K+M*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*a*h+i*l*h+s*a*p-i*c*p)+x*(+e*c*p-e*l*h+r*o*h-s*o*p+s*l*u-r*c*u)+m*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*u-i*l*u)+d*(-s*a*u-e*c*f+e*a*h+s*o*f-i*o*h+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],v=f*m*l-x*h*l+x*c*p-a*m*p-f*c*d+a*h*d,y=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,_=u*x*l-g*f*l+g*a*p-o*x*p-u*a*d+o*f*d,M=g*f*c-u*x*c-g*a*h+o*x*h+u*a*m-o*f*m,S=e*v+i*y+s*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=v*A,t[1]=(x*h*r-f*m*r-x*s*p+i*m*p+f*s*d-i*h*d)*A,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*d+i*c*d)*A,t[3]=(f*c*r-a*h*r-f*s*l+i*h*l+a*s*p-i*c*p)*A,t[4]=y*A,t[5]=(u*m*r-g*h*r+g*s*p-e*m*p-u*s*d+e*h*d)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*A,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*p+e*c*p)*A,t[8]=_*A,t[9]=(g*f*r-u*x*r-g*i*p+e*x*p+u*i*d-e*f*d)*A,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*d+e*a*d)*A,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*p-e*a*p)*A,t[12]=M*A,t[13]=(u*x*s-g*f*s+g*i*h-e*x*h-u*i*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*A,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*h+e*a*h)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,g=r*f,x=o*u,m=o*f,d=a*f,v=c*l,y=c*u,_=c*f,M=i.x,S=i.y,A=i.z;return s[0]=(1-(x+d))*M,s[1]=(p+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(h+d))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+y)*A,s[9]=(m-v)*A,s[10]=(1-(h+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);let l=1/r,u=1/o,f=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=pi,c=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===pi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ao)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=pi,c=!1){let l=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===pi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ao)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_r=new U,fi=new zt,M0=new U(0,0,0),S0=new U(1,1,1),os=new U,Ia=new U,$n=new U,Ff=new zt,kf=new an,_n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w0=0,Bf=new U,br=new an,Ni=new zt,Pa=new U,yo=new U,T0=new U,A0=new an,Of=new U(1,0,0),zf=new U(0,1,0),Vf=new U(0,0,1),Hf={type:"added"},E0={type:"removed"},Mr={type:"childadded",child:null},Mh={type:"childremoved",child:null},hn=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new _n,i=new an,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new Jt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pa.copy(t):Pa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(yo,Pa,this.up):Ni.lookAt(Pa,yo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Ni),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E0),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,T0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,A0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new U,Fi=new U,Sh=new U,ki=new U,Sr=new U,wr=new U,Gf=new U,wh=new U,Th=new U,Ah=new U,Eh=new ue,Ch=new ue,Rh=new ue,ls=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Fi.subVectors(i,e),Sh.subVectors(t,e);let o=di.dot(di),a=di.dot(Fi),c=di.dot(Sh),l=Fi.dot(Fi),u=Fi.dot(Sh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Eh.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Eh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,i),Rh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Fi.subVectors(t,e),di.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),di.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,i),wr.subVectors(r,i),wh.subVectors(t,i);let c=Sr.dot(wh),l=wr.dot(wh);if(c<=0&&l<=0)return e.copy(i);Th.subVectors(t,s);let u=Sr.dot(Th),f=wr.dot(Th);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Sr,o);Ah.subVectors(t,r);let p=Sr.dot(Ah),g=wr.dot(Ah);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(wr,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Gf.subVectors(r,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(Gf,a);let d=1/(m+x+h);return o=x*d,a=h*d,e.copy(i).addScaledVector(Sr,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},La={h:0,s:0,l:0};function Ih(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=x0(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ih(o,r,t+1/3),this.g=Ih(o,r,t),this.b=Ih(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let i=jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return ce.workingToColorSpace(yn.copy(this),t),Math.round(se(yn.r*255,0,255))*65536+Math.round(se(yn.g*255,0,255))*256+Math.round(se(yn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Cn){ce.workingToColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(La);let i=fh(as.h,La.h,e),s=fh(as.s,La.s,e),r=fh(as.l,La.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new bt;bt.NAMES=jd;var C0=0,Hi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=us,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$a&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ps=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new U,Da=new Wt,R0=0,Me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hh,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=go(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=go(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=go(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=go(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=go(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hh&&(t.usage=this.usage),t}};var Vs=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ro=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Se=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},I0=0,ei=new zt,Ph=new hn,Tr=new U,Zn=new In,_o=new In,rn=new U,Be=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?Ro:Vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Ph.lookAt(t),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Zn.min,_o.min),Zn.expandByPoint(rn),rn.addVectors(Zn.max,_o.max),Zn.expandByPoint(rn)):(Zn.expandByPoint(_o.min),Zn.expandByPoint(_o.max))}Zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(t,l),rn.add(Tr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new U,c[C]=new U;let l=new U,u=new U,f=new U,h=new Wt,p=new Wt,g=new Wt,x=new U,m=new U;function d(C,b,w){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),u.sub(l),f.sub(l),p.sub(h),g.sub(h);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),a[C].add(x),a[b].add(x),a[w].add(x),c[C].add(m),c[b].add(m),c[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,b=v.length;C<b;++C){let w=v[C],R=w.start,L=w.count;for(let k=R,z=R+L;k<z;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new U,_=new U,M=new U,S=new U;function A(C){M.fromBufferAttribute(s,C),S.copy(M);let b=a[C];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(S,b);let R=_.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,b=v.length;C<b;++C){let w=v[C],R=w.start,L=w.count;for(let k=R,z=R+L;k<z;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,f=new U;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new Me(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=t(h,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new zt,ks=new Ur,Ua=new kn,Xf=new U,Na=new U,Fa=new U,ka=new U,Lh=new U,Ba=new U,qf=new U,Oa=new U,Ee=class extends hn{constructor(t=new Be,e=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ba.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Lh.fromBufferAttribute(f,t),o?Ba.addScaledVector(Lh,u):Ba.addScaledVector(Lh.sub(e),u))}e.add(Ba)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Ua.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Ua,Xf)===null||ks.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let S=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);s=za(this,d,t,i,l,u,f,S,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=za(this,o,t,i,l,u,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,M=y;_<M;_+=3){let S=_,A=_+1,C=_+2;s=za(this,d,t,i,l,u,f,S,A,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,_=m+2;s=za(this,o,t,i,l,u,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function P0(n,t,e,i,s,r,o,a){let c;if(t.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;Oa.copy(a),Oa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Oa);return l<e.near||l>e.far?null:{distance:l,point:Oa.clone(),object:n}}function za(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Na),n.getVertexPosition(c,Fa),n.getVertexPosition(l,ka);let u=P0(n,t,e,i,Na,Fa,ka,qf);if(u){let f=new U;ls.getBarycoord(qf,Na,Fa,ka,f),s&&(u.uv=ls.getInterpolatedAttribute(s,a,c,l,f,new Wt)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,c,l,f,new Wt)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,c,l,f,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new U,materialIndex:0};ls.getNormal(Na,Fa,ka,h.normal),u.face=h,u.barycoord=f}return u}var Nr=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function g(x,m,d,v,y,_,M,S,A,C,b){let w=_/A,R=M/C,L=_/2,k=M/2,z=S/2,W=A+1,G=C+1,K=0,O=0,ht=new U;for(let _t=0;_t<G;_t++){let At=_t*R-k;for(let jt=0;jt<W;jt++){let fe=jt*w-L;ht[x]=fe*v,ht[m]=At*y,ht[d]=z,l.push(ht.x,ht.y,ht.z),ht[x]=0,ht[m]=0,ht[d]=S>0?1:-1,u.push(ht.x,ht.y,ht.z),f.push(jt/A),f.push(1-_t/C),K+=1}}for(let _t=0;_t<C;_t++)for(let At=0;At<A;At++){let jt=h+At+W*_t,fe=h+At+W*(_t+1),te=h+(At+1)+W*(_t+1),ae=h+(At+1)+W*_t;c.push(jt,fe,ae),c.push(fe,te,ae),O+=6}a.addGroup(p,O,b),p+=O,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=Js(n[e]);for(let s in i)t[s]=i[s]}return t}function L0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var ul={clone:Js,merge:bn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Io=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new U,Yf=new Wt,$f=new Wt,on=class extends Io{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,$f),e.subVectors($f,Yf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ar=-90,Er=1,nc=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ar,Er,t,e);s.layers=this.layers,this.add(s);let r=new on(Ar,Er,t,e);r.layers=this.layers,this.add(r);let o=new on(Ar,Er,t,e);o.layers=this.layers,this.add(o);let a=new on(Ar,Er,t,e);a.layers=this.layers,this.add(a);let c=new on(Ar,Er,t,e);c.layers=this.layers,this.add(c);let l=new on(Ar,Er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ao)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Po=class extends Rn{constructor(t=[],e=Ys,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ic=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:qi});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=Ve),new nc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ge=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Lo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ms=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Zf=new U,Jf=new ue,Kf=new ue,F0=new U,jf=new zt,Va=new U,Dh=new kn,Qf=new zt,Uh=new Ur,Hs=class extends Ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kh,this.bindMatrix=new zt,this.bindMatrixInverse=new zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Va),this.boundingSphere.expandByPoint(Va)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dh.copy(this.boundingSphere),Dh.applyMatrix4(s),t.ray.intersectsSphere(Dh)!==!1&&(Qf.copy(s).invert(),Uh.copy(t.ray).applyMatrix4(Qf),!(this.boundingBox!==null&&Uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Uh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Od?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Jf.fromBufferAttribute(s.attributes.skinIndex,t),Kf.fromBufferAttribute(s.attributes.skinWeight,t),Zf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Kf.getComponent(r);if(o!==0){let a=Jf.getComponent(r);jf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(F0.copy(Zf).applyMatrix4(jf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},sc=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends Rn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=je,u=je,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},td=new zt,k0=new zt,Do=class n{constructor(t=[],e=[]){this.uuid=qr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:k0;td.multiplyMatrices(a,e[r]),td.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Bn(e,t,t,Pn,zn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new sc),this.bones.push(o),this.boneInverses.push(new zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},kr=class extends Me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new zt,ed=new zt,Ha=[],nd=new In,B0=new zt,bo=new Ee,Mo=new kn,gs=class extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,B0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),nd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Mo.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),ed.multiplyMatrices(i,Cr),bo.matrixWorld=ed,bo.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let c=Ha[o];c.instanceId=r,c.object=this,e.push(c)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,Lc,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nh=new U,O0=new U,z0=new Jt,ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nh.subVectors(i,e).cross(O0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Nh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||z0.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new kn,V0=new Wt(.5,.5),Ga=new U,Br=class{constructor(t=new ni,e=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,p-u,d-g,M-v).normalize(),s[1].setComponents(l+o,p+u,d+g,M+v).normalize(),s[2].setComponents(l+a,p+f,d+x,M+y).normalize(),s[3].setComponents(l-a,p-f,d-x,M-y).normalize(),i)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,p-h,d-m,M-_).normalize();else if(s[4].setComponents(l-c,p-h,d-m,M-_).normalize(),e===pi)s[5].setComponents(l+c,p+h,d+m,M+_).normalize();else if(e===Ao)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=V0.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gs=class extends Rn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends Rn{constructor(t,e,i=si,s,r,o,a=je,c=je,l,u=Pr,f=1){if(u!==Pr&&u!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uo=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function H0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Qd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Y0(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=e;h<s;h+=e){let p=n[h],g=n[h+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return No(r,o,e,a,c,l,0),o}function Qd(n,t,e,i,s){let r;if(s===sg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=id(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=id(o/i|0,n[o],n[o+1],r);return r&&Or(r,r.next)&&(ko(r),r=r.next),r}function Ws(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Or(e,e.next)||ke(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(n,t,e,i,s,r,o){if(!n)return;!o&&r&&j0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?W0(n,i,s,r):G0(n)){t.push(c.i,n.i,l.i),ko(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=X0(Ws(n),t),No(n,t,e,i,s,r,2)):o===2&&q0(n,t,e,i,s,r):No(Ws(n),t,e,i,s,r,1);break}}}function G0(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),p=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&So(s,a,r,c,o,l,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,p=Math.min(a,c,l),g=Math.min(u,f,h),x=Math.max(a,c,l),m=Math.max(u,f,h),d=Gh(p,g,t,e,i),v=Gh(x,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&So(a,u,c,f,l,h,y.x,y.y)&&ke(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&So(a,u,c,f,l,h,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&So(a,u,c,f,l,h,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&So(a,u,c,f,l,h,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function X0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Or(i,s)&&ep(i,e,e.next,s)&&Fo(i,s)&&Fo(s,i)&&(t.push(i.i,e.i,s.i),ko(e),ko(e.next),e=n=s),e=e.next}while(e!==n);return Ws(e)}function q0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eg(o,a)){let c=np(o,a);o=Ws(o,o.next),c=Ws(c,c.next),No(o,t,e,i,s,r,0),No(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Y0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Qd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(tg(l))}s.sort($0);for(let r=0;r<s.length;r++)e=Z0(s[r],e);return e}function $0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Z0(n,t){let e=J0(n,t);if(!e)return t;let i=np(e,n);return Ws(i,i.next),Ws(e,e.next)}function J0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Or(n,e))return e;do{if(Or(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&tp(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Fo(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&K0(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function K0(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function j0(n,t,e,i){let s=n;do s.z===0&&(s.z=Gh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Gh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function tp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function So(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&tp(n,t,e,i,s,r,o,a)}function eg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ng(n,t)&&(Fo(n,t)&&Fo(t,n)&&ig(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Or(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Or(n,t){return n.x===t.x&&n.y===t.y}function ep(n,t,e,i){let s=Xa(ke(n,t,e)),r=Xa(ke(n,t,i)),o=Xa(ke(e,i,n)),a=Xa(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Wa(n,e,t)||r===0&&Wa(n,i,t)||o===0&&Wa(e,n,i)||a===0&&Wa(e,t,i))}function Wa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Xa(n){return n>0?1:n<0?-1:0}function ng(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ep(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fo(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function ig(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function np(n,t){let e=Wh(n.i,n.x,n.y),i=Wh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function id(n,t,e,i){let s=Wh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Xh=class{static triangulate(t,e,i=2){return H0(t,e,i)}},Bo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];sd(t),rd(i,t);let o=t.length;e.forEach(sd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,rd(i,e[c]);let a=Xh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function sd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wi=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*h-o;for(let y=0;y<l;y++){let _=y*f-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let y=v+l*d,_=v+l*(d+1),M=v+1+l*(d+1),S=v+1+l*d;p.push(y,_,S),p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Oo=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new U,h=new U,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let S=M/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(S+_,1-y),v.push(l++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let y=u[d][v+1],_=u[d][v],M=u[d+1][v],S=u[d+1][v+1];(d!==0||o>0)&&p.push(y,_,S),(d!==i-1||c<Math.PI)&&p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xs=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zr=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mi=class extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xs=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,a=2*e-i;break;case zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Oh:o=t,c=2*i-e;break;case zh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,d=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let M=0;M!==a;++M)r[M]=d*o[u+M]+v*o[l+M]+y*o[c+M]+_*o[f+M];return r}},ac=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},cc=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,h=f-i,p=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[h+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)e[h+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ka;var vs=class extends Jn{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=wo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};lc.prototype.ValueTypeName="color";var hc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="number";var uc=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},zo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Jn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=wo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};fc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ip=new dc,pc=class{constructor(t){this.manager=t!==void 0?t:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vo=class extends Vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fh=new zt,od=new U,ad=new U,qh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xi=class extends Io{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends qh{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Go=class extends Vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var mc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var uu="\\[\\]\\.:\\/",og=new RegExp("["+uu+"]","g"),fu="[^"+uu+"]",ag="[^"+uu.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",fu),lg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),fg=new RegExp("^"+cg+lg+hg+ug+"$"),dg=["material","materials","bones","map"],$h=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=$h;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lb=new Float32Array(1);var cd=new zt,Wo=class{constructor(t,e,i=0,s=1/0){this.ray=new Ur(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(t,e=!0,i=[]){return Zh(t,this,i,e),i.sort(ld),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zh(t[s],this,i,e);return i.sort(ld),i}};function ld(n,t){return n.distance-t.distance}function Zh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zh(r[o],t,e,!0)}}function du(n,t,e,i){let s=pg(i);switch(e){case ru:return n*t;case Lc:return n*t/s.components*s.byteLength;case Dc:return n*t/s.components*s.byteLength;case au:return n*t*2/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case Yo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Fc:case Bc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case il:case sl:case rl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ol:case al:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(n){switch(n){case On:case eu:return{byteLength:1,components:1};case Hr:case nu:case xi:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case si:case Rc:case zn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ep(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bg(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,_x=`struct PhysicalMaterial {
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
}`,bx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,kv=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,Ov=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Hv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,$v=`#define TOON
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
}`,Zv=`uniform float size;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Mg,alphahash_pars_fragment:Sg,alphamap_fragment:wg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Eg,aomap_fragment:Cg,aomap_pars_fragment:Rg,batching_pars_vertex:Ig,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:Ng,bumpmap_pars_fragment:Fg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Og,clipping_planes_vertex:zg,color_fragment:Vg,color_pars_fragment:Hg,color_pars_vertex:Gg,color_vertex:Wg,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:$g,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:tx,envmap_common_pars_fragment:ex,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:cx,gradientmap_pars_fragment:lx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:fx,lights_pars_begin:dx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:_x,lights_fragment_begin:bx,lights_fragment_maps:Mx,lights_fragment_end:Sx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Ex,map_fragment:Cx,map_pars_fragment:Rx,map_particle_fragment:Ix,map_particle_pars_fragment:Px,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Ux,morphcolor_vertex:Nx,morphnormal_vertex:Fx,morphtarget_pars_vertex:kx,morphtarget_vertex:Bx,normal_fragment_begin:Ox,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:$x,opaque_fragment:Zx,packing:Jx,premultiplied_alpha_fragment:Kx,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:tv,roughnessmap_fragment:ev,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:fv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:vv,uv_vertex:yv,worldpos_vertex:_v,background_vert:bv,background_frag:Mv,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:Tv,cube_frag:Av,depth_vert:Ev,depth_frag:Cv,distanceRGBA_vert:Rv,distanceRGBA_frag:Iv,equirect_vert:Pv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:Fv,meshlambert_vert:kv,meshlambert_frag:Bv,meshmatcap_vert:Ov,meshmatcap_frag:zv,meshnormal_vert:Vv,meshnormal_frag:Hv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:qv,meshtoon_vert:Yv,meshtoon_frag:$v,points_vert:Zv,points_frag:Jv,shadow_vert:Kv,shadow_frag:jv,sprite_vert:Qv,sprite_frag:t1},gt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ri={basic:{uniforms:bn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:bn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:bn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:bn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:bn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:bn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:bn([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:bn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:bn([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:bn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:bn([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:bn([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:bn([gt.lights,gt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Ri.physical={uniforms:bn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var fl={r:0,b:0,g:0},Ks=new _n,e1=new zt;function n1(n,t,e,i,s,r,o){let a=new bt(0),c=r===!0?0:1,l,u,f=null,h=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,M=g(y);M===null?d(a,c):M&&M.isColor&&(d(M,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Xo)?(u===void 0&&(u=new Ee(new Nr(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Js(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ks.copy(_.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Ks)),u.material.toneMapped=ce.getTransfer(M.colorSpace)!==xe,(f!==M||h!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ee(new Wi(2,2),new cn({name:"BackgroundMaterial",uniforms:Js(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(M.colorSpace)!==xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,_){y.getRGB(fl,hu(n)),i.buffers.color.setClear(fl.r,fl.g,fl.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:m,dispose:v}}function i1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(w,R,L,k,z){let W=!1,G=f(k,L,R);r!==G&&(r=G,l(r.object)),W=p(w,k,L,z),W&&g(w,k,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(w,R,L,k),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function f(w,R,L){let k=L.wireframe===!0,z=i[w.id];z===void 0&&(z={},i[w.id]=z);let W=z[R.id];W===void 0&&(W={},z[R.id]=W);let G=W[k];return G===void 0&&(G=h(c()),W[k]=G),G}function h(w){let R=[],L=[],k=[];for(let z=0;z<e;z++)R[z]=0,L[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:w,attributes:{},index:null}}function p(w,R,L,k){let z=r.attributes,W=R.attributes,G=0,K=L.getAttributes();for(let O in K)if(K[O].location>=0){let _t=z[O],At=W[O];if(At===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(At=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(At=w.instanceColor)),_t===void 0||_t.attribute!==At||At&&_t.data!==At.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(w,R,L,k){let z={},W=R.attributes,G=0,K=L.getAttributes();for(let O in K)if(K[O].location>=0){let _t=W[O];_t===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor));let At={};At.attribute=_t,_t&&_t.data&&(At.data=_t.data),z[O]=At,G++}r.attributes=z,r.attributesNum=G,r.index=k}function x(){let w=r.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function m(w){d(w,0)}function d(w,R){let L=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;L[w]=1,k[w]===0&&(n.enableVertexAttribArray(w),k[w]=1),z[w]!==R&&(n.vertexAttribDivisor(w,R),z[w]=R)}function v(){let w=r.newAttributes,R=r.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==w[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function y(w,R,L,k,z,W,G){G===!0?n.vertexAttribIPointer(w,R,L,z,W):n.vertexAttribPointer(w,R,L,k,z,W)}function _(w,R,L,k){x();let z=k.attributes,W=L.getAttributes(),G=R.defaultAttributeValues;for(let K in W){let O=W[K];if(O.location>=0){let ht=z[K];if(ht===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),ht!==void 0){let _t=ht.normalized,At=ht.itemSize,jt=t.get(ht);if(jt===void 0)continue;let fe=jt.buffer,te=jt.type,ae=jt.bytesPerElement,$=te===n.INT||te===n.UNSIGNED_INT||ht.gpuType===Rc;if(ht.isInterleavedBufferAttribute){let it=ht.data,wt=it.stride,Gt=ht.offset;if(it.isInstancedInterleavedBuffer){for(let Ut=0;Ut<O.locationSize;Ut++)d(O.location+Ut,it.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ut=0;Ut<O.locationSize;Ut++)m(O.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Ut=0;Ut<O.locationSize;Ut++)y(O.location+Ut,At/O.locationSize,te,_t,wt*ae,(Gt+At/O.locationSize*Ut)*ae,$)}else{if(ht.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)d(O.location+it,ht.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let it=0;it<O.locationSize;it++)m(O.location+it);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let it=0;it<O.locationSize;it++)y(O.location+it,At/O.locationSize,te,_t,At*ae,At/O.locationSize*it*ae,$)}}else if(G!==void 0){let _t=G[K];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(O.location,_t);break;case 3:n.vertexAttrib3fv(O.location,_t);break;case 4:n.vertexAttrib4fv(O.location,_t);break;default:n.vertexAttrib1fv(O.location,_t)}}}}v()}function M(){C();for(let w in i){let R=i[w];for(let L in R){let k=R[L];for(let z in k)u(k[z].object),delete k[z];delete R[L]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let L in R){let k=R[L];for(let z in k)u(k[z].object),delete k[z];delete R[L]}delete i[w.id]}function A(w){for(let R in i){let L=i[R];if(L[w.id]===void 0)continue;let k=L[w.id];for(let z in k)u(k[z].object),delete k[z];delete L[w.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function s1(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,i,1)}function c(l,u,f,h){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function r1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Pn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==On&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:S}}function o1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ni,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,y=v*4,_=d.clippingState||null;c.value=_,_=u(g,h,y,p);for(let M=0;M!==y;++M)_[M]=e[M];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function a1(n){let t=new WeakMap;function e(o,a){return a===Ac?o.mapping=Ys:a===Ec&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ac||a===Ec)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ic(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $r=4,sp=[.125,.215,.35,.446,.526,.582],tr=20,pu=new Xi,rp=new bt,mu=null,gu=0,xu=0,vu=!1,Qs=(1+Math.sqrt(5))/2,Yr=1/Qs,op=[new U(-Qs,Yr,0),new U(Qs,Yr,0),new U(-Yr,0,Qs),new U(Yr,0,Qs),new U(0,Qs,-Yr),new U(0,Qs,Yr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],c1=new U,ml=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=c1}=r;mu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mu,gu,xu),this._renderer.xr.enabled=vu,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:xi,format:Pn,colorSpace:zi,depthBuffer:!1},s=ap(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(r)),this._blurMaterial=h1(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,pu)}_sceneToCubeUV(t,e,i,s,r){let c=new on(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(rp),f.toneMapping=gi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ps({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new Ee(new Nr,x),d=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,d=!0):(x.color.copy(rp),d=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;dl(s,_*M,y>2?M:0,M,M),f.setRenderTarget(s),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ys||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;dl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,pu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=op[(s-r-1)%op.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ee(this._lodPlanes[s],l),h=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*tr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):tr;m>tr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${tr}`);let d=[],v=0;for(let A=0;A<tr;++A){let C=A/x,b=Math.exp(-C*C/2);d.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;let _=this._sizeLods[s],M=3*_*(s>y-$r?s-y+$r:0),S=4*(this._cubeSize-_);dl(e,M,S,3*_,2*_),c.setRenderTarget(e),c.render(f,pu)}};function l1(n){let t=[],e=[],i=[],s=n,r=n-$r+1+sp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-$r?c=sp[o-n+$r-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,C=S>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];v.set(b,x*g*S),y.set(h,m*g*S);let w=[S,S,S,S,S,S];_.set(w,d*g*S)}let M=new Be;M.setAttribute("position",new Me(v,x)),M.setAttribute("uv",new Me(y,m)),M.setAttribute("faceIndex",new Me(_,d)),t.push(M),s>$r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ap(n,t,e){let i=new Ye(n,t,e);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function h1(n,t,e){let i=new Float32Array(tr),s=new U(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function cp(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function lp(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Cu(){return`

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
	`}function u1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ac||c===Ec,u=c===Ys||c===$s;if(l||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ml(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new ml(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function f1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d1(n,t,e,i){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let p in h)t.update(h[p],n.ARRAY_BUFFER)}function l(f){let h=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],S=v[y+1],A=v[y+2];h.push(M,S,S,A,A,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,S=y+1,A=y+2;h.push(M,S,S,A,A,M)}}else return;let m=new(lu(h)?Ro:Vs)(h,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function p1(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){n.drawElements(i,p,r,h*o),e.update(p,i,1)}function l(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*o,g),e.update(p,i,g))}function u(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function f(h,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function m1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function g1(n,t,e){let i=new WeakMap,s=new ue;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*f),A=new Co(S,_,M,f);A.type=zn,A.needsUpdate=!0;let C=y*4;for(let w=0;w<f;w++){let R=m[w],L=d[w],k=v[w],z=_*M*4*w;for(let W=0;W<R.count;W++){let G=W*C;p===!0&&(s.fromBufferAttribute(R,W),S[z+G+0]=s.x,S[z+G+1]=s.y,S[z+G+2]=s.z,S[z+G+3]=0),g===!0&&(s.fromBufferAttribute(L,W),S[z+G+4]=s.x,S[z+G+5]=s.y,S[z+G+6]=s.z,S[z+G+7]=0),x===!0&&(s.fromBufferAttribute(k,W),S[z+G+8]=s.x,S[z+G+9]=s.y,S[z+G+10]=s.z,S[z+G+11]=k.itemSize===4?s.w:1)}}h={count:f,texture:A,size:new Wt(_,M)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function x1(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Cp=new Rn,hp=new Gi(1,1),Rp=new Co,Ip=new ec,Pp=new Po,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xl(n,t){let e=fp[t];e===void 0&&(e=new Int32Array(t),fp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function v1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function M1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),tn(e,i)}}function S1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),tn(e,i)}}function w1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),tn(e,i)}}function T1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function C1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function R1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function D1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hp.compareFunction=cu,r=hp):r=Cp,e.setTexture2D(t||r,s)}function U1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ip,s)}function N1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Pp,s)}function F1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rp,s)}function k1(n){switch(n){case 5126:return v1;case 35664:return y1;case 35665:return _1;case 35666:return b1;case 35674:return M1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return E1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return I1;case 36295:return P1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}function B1(n,t){n.uniform1fv(this.addr,t)}function O1(n,t){let e=Jr(t,this.size,2);n.uniform2fv(this.addr,e)}function z1(n,t){let e=Jr(t,this.size,3);n.uniform3fv(this.addr,e)}function V1(n,t){let e=Jr(t,this.size,4);n.uniform4fv(this.addr,e)}function H1(n,t){let e=Jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function G1(n,t){let e=Jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W1(n,t){let e=Jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X1(n,t){n.uniform1iv(this.addr,t)}function q1(n,t){n.uniform2iv(this.addr,t)}function Y1(n,t){n.uniform3iv(this.addr,t)}function $1(n,t){n.uniform4iv(this.addr,t)}function Z1(n,t){n.uniform1uiv(this.addr,t)}function J1(n,t){n.uniform2uiv(this.addr,t)}function K1(n,t){n.uniform3uiv(this.addr,t)}function j1(n,t){n.uniform4uiv(this.addr,t)}function Q1(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cp,r[o])}function ty(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ip,r[o])}function ey(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pp,r[o])}function ny(n,t,e){let i=this.cache,s=t.length,r=xl(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rp,r[o])}function iy(n){switch(n){case 5126:return B1;case 35664:return O1;case 35665:return z1;case 35666:return V1;case 35674:return H1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return $1;case 5125:return Z1;case 36294:return J1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}var _u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iy(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function gp(n,t){n.seq.push(t),n.map[t.id]=t}function sy(n,t,e){let i=n.name,s=i.length;for(yu.lastIndex=0;;){let r=yu.exec(i),o=yu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gp(e,l===void 0?new _u(a,n,t):new bu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Mu(a),gp(e,f)),e=f}}}var Zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function xp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ry=37297,oy=0;function ay(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var vp=new Jt;function cy(n){ce._getMatrix(vp,ce.workingColorSpace,n);let t=`mat3( ${vp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case To:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ay(n.getShaderSource(t),a)}else return r}function ly(n,t){let e=cy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hy(n,t){let e;switch(t){case Ld:e="Linear";break;case Dd:e="Reinhard";break;case Ud:e="Cineon";break;case Nd:e="ACESFilmic";break;case kd:e="AgX";break;case Bd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new U;function uy(){ce.getLuminanceCoefficients(pl);let n=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function dy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function py(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ko(n){return n!==""}function _p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var my=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(my,xy)}var gy=new Map;function xy(n,t){let e=Xt[t];if(e===void 0){let i=gy.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Su(e)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(vy,yy)}function yy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function _y(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function by(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case $s:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function My(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function Sy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tc:t="ENVMAP_BLENDING_MULTIPLY";break;case Id:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function wy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ty(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_y(e),l=by(e),u=My(e),f=Sy(e),h=wy(e),p=fy(e),g=dy(r),x=s.createProgram(),m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ko).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ko).join(`
`),d.length>0&&(d+=`
`)):(m=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),d=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==gi?hy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ly("linearToOutputTexel",e.outputColorSpace),uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=Su(o),o=_p(o,e),o=bp(o,e),a=Su(a),a=_p(a,e),a=bp(a,e),o=Mp(o),a=Mp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Zs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,_=v+d+a,M=xp(s,s.VERTEX_SHADER,y),S=xp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(S)||"",W=L.trim(),G=k.trim(),K=z.trim(),O=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let _t=yp(s,M,"vertex"),At=yp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+_t+`
`+At)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||K==="")&&(ht=!1);ht&&(R.diagnostics={runnable:O,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:K,prefix:d}})}s.deleteShader(M),s.deleteShader(S),C=new Zr(s,x),b=py(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,ry)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var Ay=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tu(t),e.set(t,i)),i}},Tu=class{constructor(t){this.id=Ay++,this.code=t,this.usedTimes=0}};function Ey(n,t,e,i,s,r,o){let a=new ds,c=new wu,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,w,R,L,k){let z=L.fog,W=k.geometry,G=b.isMeshStandardMaterial?L.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),O=K&&K.mapping===Xo?K.image.height:null,ht=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,At=_t!==void 0?_t.length:0,jt=0;W.morphAttributes.position!==void 0&&(jt=1),W.morphAttributes.normal!==void 0&&(jt=2),W.morphAttributes.color!==void 0&&(jt=3);let fe,te,ae,$;if(ht){let de=Ri[ht];fe=de.vertexShader,te=de.fragmentShader}else fe=b.vertexShader,te=b.fragmentShader,c.update(b),ae=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let it=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Gt=k.isInstancedMesh===!0,Ut=k.isBatchedMesh===!0,oe=!!b.map,xn=!!b.matcap,P=!!K,Pe=!!b.aoMap,Zt=!!b.lightMap,Vt=!!b.bumpMap,Ct=!!b.normalMap,Le=!!b.displacementMap,Rt=!!b.emissiveMap,Qt=!!b.metalnessMap,sn=!!b.roughnessMap,qe=b.anisotropy>0,I=b.clearcoat>0,T=b.dispersion>0,B=b.iridescence>0,q=b.sheen>0,nt=b.transmission>0,X=qe&&!!b.anisotropyMap,Dt=I&&!!b.clearcoatMap,dt=I&&!!b.clearcoatNormalMap,It=I&&!!b.clearcoatRoughnessMap,Pt=B&&!!b.iridescenceMap,ct=B&&!!b.iridescenceThicknessMap,yt=q&&!!b.sheenColorMap,Ot=q&&!!b.sheenRoughnessMap,Lt=!!b.specularMap,xt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,D=nt&&!!b.transmissionMap,lt=nt&&!!b.thicknessMap,mt=!!b.gradientMap,St=!!b.alphaMap,ot=b.alphaTest>0,Z=!!b.alphaHash,Et=!!b.extensions,$t=gi;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&($t=n.toneMapping);let Ae={shaderID:ht,shaderType:b.type,shaderName:b.name,vertexShader:fe,fragmentShader:te,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&k._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&k.instanceColor!==null,instancingMorph:Gt&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:zi,alphaToCoverage:!!b.alphaToCoverage,map:oe,matcap:xn,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:O,aoMap:Pe,lightMap:Zt,bumpMap:Vt,normalMap:Ct,displacementMap:h&&Le,emissiveMap:Rt,normalMapObjectSpace:Ct&&b.normalMapType===Hd,normalMapTangentSpace:Ct&&b.normalMapType===hl,metalnessMap:Qt,roughnessMap:sn,anisotropy:qe,anisotropyMap:X,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:dt,clearcoatRoughnessMap:It,dispersion:T,iridescence:B,iridescenceMap:Pt,iridescenceThicknessMap:ct,sheen:q,sheenColorMap:yt,sheenRoughnessMap:Ot,specularMap:Lt,specularColorMap:xt,specularIntensityMap:Kt,transmission:nt,transmissionMap:D,thicknessMap:lt,gradientMap:mt,opaque:b.transparent===!1&&b.blending===us&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:ot,alphaHash:Z,combine:b.combine,mapUv:oe&&x(b.map.channel),aoMapUv:Pe&&x(b.aoMap.channel),lightMapUv:Zt&&x(b.lightMap.channel),bumpMapUv:Vt&&x(b.bumpMap.channel),normalMapUv:Ct&&x(b.normalMap.channel),displacementMapUv:Le&&x(b.displacementMap.channel),emissiveMapUv:Rt&&x(b.emissiveMap.channel),metalnessMapUv:Qt&&x(b.metalnessMap.channel),roughnessMapUv:sn&&x(b.roughnessMap.channel),anisotropyMapUv:X&&x(b.anisotropyMap.channel),clearcoatMapUv:Dt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(b.sheenRoughnessMap.channel),specularMapUv:Lt&&x(b.specularMap.channel),specularColorMapUv:xt&&x(b.specularColorMap.channel),specularIntensityMapUv:Kt&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:lt&&x(b.thicknessMap.channel),alphaMapUv:St&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ct||qe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(oe||St),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:jt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:oe&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Et&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&b.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function d(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let w=g[b.type],R;if(w){let L=Ri[w];R=ul.clone(L.uniforms)}else R=b.uniforms;return R}function M(b,w){let R;for(let L=0,k=u.length;L<k;L++){let z=u[L];if(z.cacheKey===w){R=z,++R.usedTimes;break}}return R===void 0&&(R=new Ty(n,w,b,r),u.push(R)),R}function S(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:C}}function Cy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ry(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,h,p,g,x,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function a(f,h,p,g,x,m){let d=o(f,h,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,h,p,g,x,m){let d=o(f,h,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,h){e.length>1&&e.sort(f||Ry),i.length>1&&i.sort(h||wp),s.length>1&&s.sort(h||wp)}function u(){for(let f=t,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Iy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tp,n.set(i,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Ly(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dy=0;function Uy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ny(n){let t=new Py,e=Ly(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new zt,o=new zt;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,y=0,_=0,M=0,S=0,A=0;l.sort(Uy);for(let b=0,w=l.length;b<w;b++){let R=l[b],L=R.color,k=R.intensity,z=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*k,f+=L.g*k,h+=L.b*k;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],k);A++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,O=e.get(R);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=R.shadow.matrix,v++}i.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(L).multiplyScalar(k),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[x]=G;let K=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,K.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[x]=K.matrix,R.castShadow){let O=e.get(R);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=W,_++}x++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(L).multiplyScalar(k),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let K=R.shadow,O=e.get(R);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(k),G.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=A,i.version=Dy++)}function c(l,u){let f=0,h=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let y=l[d];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Ap(n){let t=new Ny(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Fy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ap(n),t.set(s,[a])):r>=o.length?(a=new Ap(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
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
}`;function Oy(n,t,e){let i=new Br,s=new Wt,r=new Wt,o=new ue,a=new xs({depthPacking:Xr}),c=new rc,l={},u=e.maxTextureSize,f={[Oi]:un,[un]:Oi,[fn]:fn},h=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:ky,fragmentShader:By}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let d=this.type;this.render=function(S,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(qi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=d!==Ci&&this.type===Ci,z=d===Ci&&this.type!==Ci;for(let W=0,G=S.length;W<G;W++){let K=S[W],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ht=O.getFrameExtents();if(s.multiply(ht),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ht.x),s.x=r.x*ht.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ht.y),s.y=r.y*ht.y,O.mapSize.y=r.y)),O.map===null||k===!0||z===!0){let At=this.type!==Ci?{minFilter:je,magFilter:je}:{};O.map!==null&&O.map.dispose(),O.map=new Ye(s.x,s.y,At),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let _t=O.getViewportCount();for(let At=0;At<_t;At++){let jt=O.getViewport(At);o.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),L.viewport(o),O.updateMatrices(K,At),i=O.getFrustum(),_(A,C,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===Ci&&v(O,C),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,w,R)};function v(S,A){let C=t.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ye(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,C,h,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,C,p,x,null)}function y(S,A,C,b){let w=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=w.uuid,k=A.uuid,z=l[L];z===void 0&&(z={},l[L]=z);let W=z[k];W===void 0&&(W=w.clone(),z[k]=W,A.addEventListener("dispose",M)),w=W}if(w.visible=A.visible,w.wireframe=A.wireframe,b===Ci?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=C}return w}function _(S,A,C,b,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ci)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let k=t.update(S),z=S.material;if(Array.isArray(z)){let W=k.groups;for(let G=0,K=W.length;G<K;G++){let O=W[G],ht=z[O.materialIndex];if(ht&&ht.visible){let _t=y(S,ht,b,w);S.onBeforeShadow(n,S,A,C,k,_t,O),n.renderBufferDirect(C,null,k,_t,S,O),S.onAfterShadow(n,S,A,C,k,_t,O)}}}else if(z.visible){let W=y(S,z,b,w);S.onBeforeShadow(n,S,A,C,k,W,null),n.renderBufferDirect(C,null,k,W,S,null),S.onAfterShadow(n,S,A,C,k,W,null)}}let L=S.children;for(let k=0,z=L.length;k<z;k++)_(L[k],A,C,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let C in l){let b=l[C],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var zy={[vc]:yc,[_c]:Sc,[bc]:wc,[zs]:Mc,[yc]:vc,[Sc]:_c,[wc]:bc,[Mc]:zs};function Vy(n,t){function e(){let D=!1,lt=new ue,mt=null,St=new ue(0,0,0,0);return{setMask:function(ot){mt!==ot&&!D&&(n.colorMask(ot,ot,ot,ot),mt=ot)},setLocked:function(ot){D=ot},setClear:function(ot,Z,Et,$t,Ae){Ae===!0&&(ot*=$t,Z*=$t,Et*=$t),lt.set(ot,Z,Et,$t),St.equals(lt)===!1&&(n.clearColor(ot,Z,Et,$t),St.copy(lt))},reset:function(){D=!1,mt=null,St.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,mt=null,St=null,ot=null;return{setReversed:function(Z){if(lt!==Z){let Et=t.get("EXT_clip_control");Z?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),lt=Z;let $t=ot;ot=null,this.setClear($t)}},getReversed:function(){return lt},setTest:function(Z){Z?it(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(Z){mt!==Z&&!D&&(n.depthMask(Z),mt=Z)},setFunc:function(Z){if(lt&&(Z=zy[Z]),St!==Z){switch(Z){case vc:n.depthFunc(n.NEVER);break;case yc:n.depthFunc(n.ALWAYS);break;case _c:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case bc:n.depthFunc(n.EQUAL);break;case Mc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Z}},setLocked:function(Z){D=Z},setClear:function(Z){ot!==Z&&(lt&&(Z=1-Z),n.clearDepth(Z),ot=Z)},reset:function(){D=!1,mt=null,St=null,ot=null,lt=!1}}}function s(){let D=!1,lt=null,mt=null,St=null,ot=null,Z=null,Et=null,$t=null,Ae=null;return{setTest:function(de){D||(de?it(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(de){lt!==de&&!D&&(n.stencilMask(de),lt=de)},setFunc:function(de,Li,Ei){(mt!==de||St!==Li||ot!==Ei)&&(n.stencilFunc(de,Li,Ei),mt=de,St=Li,ot=Ei)},setOp:function(de,Li,Ei){(Z!==de||Et!==Li||$t!==Ei)&&(n.stencilOp(de,Li,Ei),Z=de,Et=Li,$t=Ei)},setLocked:function(de){D=de},setClear:function(de){Ae!==de&&(n.clearStencil(de),Ae=de)},reset:function(){D=!1,lt=null,mt=null,St=null,ot=null,Z=null,Et=null,$t=null,Ae=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,M=null,S=null,A=new bt(0,0,0),C=0,b=!1,w=null,R=null,L=null,k=null,z=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=K>=2);let ht=null,_t={},At=n.getParameter(n.SCISSOR_BOX),jt=n.getParameter(n.VIEWPORT),fe=new ue().fromArray(At),te=new ue().fromArray(jt);function ae(D,lt,mt,St){let ot=new Uint8Array(4),Z=n.createTexture();n.bindTexture(D,Z),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<mt;Et++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(lt+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return Z}let $={};$[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(zs),Vt(!1),Ct(Jh),it(n.CULL_FACE),Pe(qi);function it(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function wt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Gt(D,lt){return f[D]!==lt?(n.bindFramebuffer(D,lt),f[D]=lt,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ut(D,lt){let mt=p,St=!1;if(D){mt=h.get(lt),mt===void 0&&(mt=[],h.set(lt,mt));let ot=D.textures;if(mt.length!==ot.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,Et=ot.length;Z<Et;Z++)mt[Z]=n.COLOR_ATTACHMENT0+Z;mt.length=ot.length,St=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,St=!0);St&&n.drawBuffers(mt)}function oe(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let xn={[fs]:n.FUNC_ADD,[dd]:n.FUNC_SUBTRACT,[pd]:n.FUNC_REVERSE_SUBTRACT};xn[md]=n.MIN,xn[gd]=n.MAX;let P={[xd]:n.ZERO,[vd]:n.ONE,[yd]:n.SRC_COLOR,[$a]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[Sd]:n.DST_COLOR,[bd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[wd]:n.ONE_MINUS_DST_COLOR,[Md]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(D,lt,mt,St,ot,Z,Et,$t,Ae,de){if(D===qi){x===!0&&(wt(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),D!==fd){if(D!==m||de!==b){if((d!==fs||_!==fs)&&(n.blendEquation(n.FUNC_ADD),d=fs,_=fs),de)switch(D){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,M=null,S=null,A.set(0,0,0),C=0,m=D,b=de}return}ot=ot||lt,Z=Z||mt,Et=Et||St,(lt!==d||ot!==_)&&(n.blendEquationSeparate(xn[lt],xn[ot]),d=lt,_=ot),(mt!==v||St!==y||Z!==M||Et!==S)&&(n.blendFuncSeparate(P[mt],P[St],P[Z],P[Et]),v=mt,y=St,M=Z,S=Et),($t.equals(A)===!1||Ae!==C)&&(n.blendColor($t.r,$t.g,$t.b,Ae),A.copy($t),C=Ae),m=D,b=!1}function Zt(D,lt){D.side===fn?wt(n.CULL_FACE):it(n.CULL_FACE);let mt=D.side===un;lt&&(mt=!mt),Vt(mt),D.blending===us&&D.transparent===!1?Pe(qi):Pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let St=D.stencilWrite;a.setTest(St),St&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){w!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),w=D)}function Ct(D){D!==hd?(it(n.CULL_FACE),D!==R&&(D===Jh?n.cullFace(n.BACK):D===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),R=D}function Le(D){D!==L&&(G&&n.lineWidth(D),L=D)}function Rt(D,lt,mt){D?(it(n.POLYGON_OFFSET_FILL),(k!==lt||z!==mt)&&(n.polygonOffset(lt,mt),k=lt,z=mt)):wt(n.POLYGON_OFFSET_FILL)}function Qt(D){D?it(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function sn(D){D===void 0&&(D=n.TEXTURE0+W-1),ht!==D&&(n.activeTexture(D),ht=D)}function qe(D,lt,mt){mt===void 0&&(ht===null?mt=n.TEXTURE0+W-1:mt=ht);let St=_t[mt];St===void 0&&(St={type:void 0,texture:void 0},_t[mt]=St),(St.type!==D||St.texture!==lt)&&(ht!==mt&&(n.activeTexture(mt),ht=mt),n.bindTexture(D,lt||$[D]),St.type=D,St.texture=lt)}function I(){let D=_t[ht];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(D){fe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),fe.copy(D))}function Ot(D){te.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),te.copy(D))}function Lt(D,lt){let mt=l.get(lt);mt===void 0&&(mt=new WeakMap,l.set(lt,mt));let St=mt.get(D);St===void 0&&(St=n.getUniformBlockIndex(lt,D.name),mt.set(D,St))}function xt(D,lt){let St=l.get(lt).get(D);c.get(lt)!==St&&(n.uniformBlockBinding(lt,St,D.__bindingPointIndex),c.set(lt,St))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ht=null,_t={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,M=null,S=null,A=new bt(0,0,0),C=0,b=!1,w=null,R=null,L=null,k=null,z=null,fe.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:wt,bindFramebuffer:Gt,drawBuffers:Ut,useProgram:oe,setBlending:Pe,setMaterial:Zt,setFlipSided:Vt,setCullFace:Ct,setLineWidth:Le,setPolygonOffset:Rt,setScissorTest:Qt,activeTexture:sn,bindTexture:qe,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:B,texImage2D:Pt,texImage3D:ct,updateUBOMapping:Lt,uniformBlockBinding:xt,texStorage2D:dt,texStorage3D:It,texSubImage2D:q,texSubImage3D:nt,compressedTexSubImage2D:X,compressedTexSubImage3D:Dt,scissor:yt,viewport:Ot,reset:Kt}}function Hy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):Eo("canvas")}function x(I,T,B){let q=1,nt=qe(I);if((nt.width>B||nt.height>B)&&(q=B/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let X=Math.floor(q*nt.width),Dt=Math.floor(q*nt.height);f===void 0&&(f=g(X,Dt));let dt=T?g(X,Dt):f;return dt.width=X,dt.height=Dt,dt.getContext("2d").drawImage(I,0,0,X,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+X+"x"+Dt+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,B,q,nt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=T;if(T===n.RED&&(B===n.FLOAT&&(X=n.R32F),B===n.HALF_FLOAT&&(X=n.R16F),B===n.UNSIGNED_BYTE&&(X=n.R8)),T===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.R8UI),B===n.UNSIGNED_SHORT&&(X=n.R16UI),B===n.UNSIGNED_INT&&(X=n.R32UI),B===n.BYTE&&(X=n.R8I),B===n.SHORT&&(X=n.R16I),B===n.INT&&(X=n.R32I)),T===n.RG&&(B===n.FLOAT&&(X=n.RG32F),B===n.HALF_FLOAT&&(X=n.RG16F),B===n.UNSIGNED_BYTE&&(X=n.RG8)),T===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RG8UI),B===n.UNSIGNED_SHORT&&(X=n.RG16UI),B===n.UNSIGNED_INT&&(X=n.RG32UI),B===n.BYTE&&(X=n.RG8I),B===n.SHORT&&(X=n.RG16I),B===n.INT&&(X=n.RG32I)),T===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGB8UI),B===n.UNSIGNED_SHORT&&(X=n.RGB16UI),B===n.UNSIGNED_INT&&(X=n.RGB32UI),B===n.BYTE&&(X=n.RGB8I),B===n.SHORT&&(X=n.RGB16I),B===n.INT&&(X=n.RGB32I)),T===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),B===n.UNSIGNED_INT&&(X=n.RGBA32UI),B===n.BYTE&&(X=n.RGBA8I),B===n.SHORT&&(X=n.RGBA16I),B===n.INT&&(X=n.RGBA32I)),T===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),T===n.RGBA){let Dt=nt?To:ce.getTransfer(q);B===n.FLOAT&&(X=n.RGBA32F),B===n.HALF_FLOAT&&(X=n.RGBA16F),B===n.UNSIGNED_BYTE&&(X=Dt===xe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(I,T){let B;return I?T===null||T===si||T===Gr?B=n.DEPTH24_STENCIL8:T===zn?B=n.DEPTH32F_STENCIL8:T===Hr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===si||T===Gr?B=n.DEPTH_COMPONENT24:T===zn?B=n.DEPTH_COMPONENT32F:T===Hr&&(B=n.DEPTH_COMPONENT16),B}function M(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==je&&I.minFilter!==Ve?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&u.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),w(T)}function C(I){let T=i.get(I);if(T.__webglInit===void 0)return;let B=I.source,q=h.get(B);if(q){let nt=q[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(I),Object.keys(q).length===0&&h.delete(B)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let B=I.source,q=h.get(B);delete q[T.__cacheKey],o.memory.textures--}function w(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let nt=0;nt<T.__webglFramebuffer[q].length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[q][nt]);else n.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)n.deleteFramebuffer(T.__webglFramebuffer[q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let B=I.textures;for(let q=0,nt=B.length;q<nt;q++){let X=i.get(B[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(B[q])}i.remove(I)}let R=0;function L(){R=0}function k(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function W(I,T){let B=i.get(I);if(I.isVideoTexture&&Qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,I,T);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+T)}function G(I,T){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){$(B,I,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+T)}function K(I,T){let B=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){$(B,I,T);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+T)}function O(I,T){let B=i.get(I);if(I.version>0&&B.__version!==I.version){it(B,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+T)}let ht={[Ir]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},_t={[je]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},At={[Gd]:n.NEVER,[Zd]:n.ALWAYS,[Wd]:n.LESS,[cu]:n.LEQUAL,[Xd]:n.EQUAL,[$d]:n.GEQUAL,[qd]:n.GREATER,[Yd]:n.NOTEQUAL};function jt(I,T){if(T.type===zn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ve||T.magFilter===Cc||T.magFilter===qo||T.magFilter===ii||T.minFilter===Ve||T.minFilter===Cc||T.minFilter===qo||T.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ht[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ht[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ht[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,_t[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,_t[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===je||T.minFilter!==qo&&T.minFilter!==ii||T.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function fe(I,T){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let q=T.source,nt=h.get(q);nt===void 0&&(nt={},h.set(q,nt));let X=z(T);if(X!==I.__cacheKey){nt[X]===void 0&&(nt[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[X].usedTimes++;let Dt=nt[I.__cacheKey];Dt!==void 0&&(nt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(T)),I.__cacheKey=X,I.__webglTexture=nt[X].texture}return B}function te(I,T,B){return Math.floor(Math.floor(I/B)/T)}function ae(I,T,B,q){let X=I.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,B,q,T.data);else{X.sort((ct,yt)=>ct.start-yt.start);let Dt=0;for(let ct=1;ct<X.length;ct++){let yt=X[Dt],Ot=X[ct],Lt=yt.start+yt.count,xt=te(Ot.start,T.width,4),Kt=te(yt.start,T.width,4);Ot.start<=Lt+1&&xt===Kt&&te(Ot.start+Ot.count-1,T.width,4)===xt?yt.count=Math.max(yt.count,Ot.start+Ot.count-yt.start):(++Dt,X[Dt]=Ot)}X.length=Dt+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ct=0,yt=X.length;ct<yt;ct++){let Ot=X[ct],Lt=Math.floor(Ot.start/4),xt=Math.ceil(Ot.count/4),Kt=Lt%T.width,D=Math.floor(Lt/T.width),lt=xt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Kt,D,lt,mt,B,q,T.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function $(I,T,B){let q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=n.TEXTURE_3D);let nt=fe(I,T),X=T.source;e.bindTexture(q,I.__webglTexture,n.TEXTURE0+B);let Dt=i.get(X);if(X.version!==Dt.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);let dt=ce.getPrimaries(ce.workingColorSpace),It=T.colorSpace===Yi?null:ce.getPrimaries(T.colorSpace),Pt=T.colorSpace===Yi||dt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ct=x(T.image,!1,s.maxTextureSize);ct=sn(T,ct);let yt=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),Lt=y(T.internalFormat,yt,Ot,T.colorSpace,T.isVideoTexture);jt(q,T);let xt,Kt=T.mipmaps,D=T.isVideoTexture!==!0,lt=Dt.__version===void 0||nt===!0,mt=X.dataReady,St=M(T,ct);if(T.isDepthTexture)Lt=_(T.format===Wr,T.type),lt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Lt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Lt,ct.width,ct.height,0,yt,Ot,null));else if(T.isDataTexture)if(Kt.length>0){D&&lt&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Kt[0].width,Kt[0].height);for(let ot=0,Z=Kt.length;ot<Z;ot++)xt=Kt[ot],D?mt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt.width,xt.height,yt,Ot,xt.data):e.texImage2D(n.TEXTURE_2D,ot,Lt,xt.width,xt.height,0,yt,Ot,xt.data);T.generateMipmaps=!1}else D?(lt&&e.texStorage2D(n.TEXTURE_2D,St,Lt,ct.width,ct.height),mt&&ae(T,ct,yt,Ot)):e.texImage2D(n.TEXTURE_2D,0,Lt,ct.width,ct.height,0,yt,Ot,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){D&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,Kt[0].width,Kt[0].height,ct.depth);for(let ot=0,Z=Kt.length;ot<Z;ot++)if(xt=Kt[ot],T.format!==Pn)if(yt!==null)if(D){if(mt)if(T.layerUpdates.size>0){let Et=du(xt.width,xt.height,T.format,T.type);for(let $t of T.layerUpdates){let Ae=xt.data.subarray($t*Et/xt.data.BYTES_PER_ELEMENT,($t+1)*Et/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,$t,xt.width,xt.height,1,yt,Ae)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,ct.depth,yt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Lt,xt.width,xt.height,ct.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,ct.depth,yt,Ot,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Lt,xt.width,xt.height,ct.depth,0,yt,Ot,xt.data)}else{D&&lt&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Kt[0].width,Kt[0].height);for(let ot=0,Z=Kt.length;ot<Z;ot++)xt=Kt[ot],T.format!==Pn?yt!==null?D?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?mt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt.width,xt.height,yt,Ot,xt.data):e.texImage2D(n.TEXTURE_2D,ot,Lt,xt.width,xt.height,0,yt,Ot,xt.data)}else if(T.isDataArrayTexture)if(D){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,ct.width,ct.height,ct.depth),mt)if(T.layerUpdates.size>0){let ot=du(ct.width,ct.height,T.format,T.type);for(let Z of T.layerUpdates){let Et=ct.data.subarray(Z*ot/ct.data.BYTES_PER_ELEMENT,(Z+1)*ot/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,ct.width,ct.height,1,yt,Ot,Et)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,yt,Ot,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,ct.width,ct.height,ct.depth,0,yt,Ot,ct.data);else if(T.isData3DTexture)D?(lt&&e.texStorage3D(n.TEXTURE_3D,St,Lt,ct.width,ct.height,ct.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,yt,Ot,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,ct.width,ct.height,ct.depth,0,yt,Ot,ct.data);else if(T.isFramebufferTexture){if(lt)if(D)e.texStorage2D(n.TEXTURE_2D,St,Lt,ct.width,ct.height);else{let ot=ct.width,Z=ct.height;for(let Et=0;Et<St;Et++)e.texImage2D(n.TEXTURE_2D,Et,Lt,ot,Z,0,yt,Ot,null),ot>>=1,Z>>=1}}else if(Kt.length>0){if(D&&lt){let ot=qe(Kt[0]);e.texStorage2D(n.TEXTURE_2D,St,Lt,ot.width,ot.height)}for(let ot=0,Z=Kt.length;ot<Z;ot++)xt=Kt[ot],D?mt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,yt,Ot,xt):e.texImage2D(n.TEXTURE_2D,ot,Lt,yt,Ot,xt);T.generateMipmaps=!1}else if(D){if(lt){let ot=qe(ct);e.texStorage2D(n.TEXTURE_2D,St,Lt,ot.width,ot.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ot,ct)}else e.texImage2D(n.TEXTURE_2D,0,Lt,yt,Ot,ct);m(T)&&d(q),Dt.__version=X.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function it(I,T,B){if(T.image.length!==6)return;let q=fe(I,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+B);let X=i.get(nt);if(nt.version!==X.__version||q===!0){e.activeTexture(n.TEXTURE0+B);let Dt=ce.getPrimaries(ce.workingColorSpace),dt=T.colorSpace===Yi?null:ce.getPrimaries(T.colorSpace),It=T.colorSpace===Yi||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,ct=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let Z=0;Z<6;Z++)!Pt&&!ct?yt[Z]=x(T.image[Z],!0,s.maxCubemapSize):yt[Z]=ct?T.image[Z].image:T.image[Z],yt[Z]=sn(T,yt[Z]);let Ot=yt[0],Lt=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Kt=y(T.internalFormat,Lt,xt,T.colorSpace),D=T.isVideoTexture!==!0,lt=X.__version===void 0||q===!0,mt=nt.dataReady,St=M(T,Ot);jt(n.TEXTURE_CUBE_MAP,T);let ot;if(Pt){D&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Kt,Ot.width,Ot.height);for(let Z=0;Z<6;Z++){ot=yt[Z].mipmaps;for(let Et=0;Et<ot.length;Et++){let $t=ot[Et];T.format!==Pn?Lt!==null?D?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,0,0,$t.width,$t.height,Lt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,Kt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,0,0,$t.width,$t.height,Lt,xt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,Kt,$t.width,$t.height,0,Lt,xt,$t.data)}}}else{if(ot=T.mipmaps,D&&lt){ot.length>0&&St++;let Z=qe(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Kt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ct){D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,yt[Z].width,yt[Z].height,Lt,xt,yt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Kt,yt[Z].width,yt[Z].height,0,Lt,xt,yt[Z].data);for(let Et=0;Et<ot.length;Et++){let Ae=ot[Et].image[Z].image;D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,0,0,Ae.width,Ae.height,Lt,xt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,Kt,Ae.width,Ae.height,0,Lt,xt,Ae.data)}}else{D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Lt,xt,yt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Kt,Lt,xt,yt[Z]);for(let Et=0;Et<ot.length;Et++){let $t=ot[Et];D?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,0,0,Lt,xt,$t.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,Kt,Lt,xt,$t.image[Z])}}}m(T)&&d(n.TEXTURE_CUBE_MAP),X.__version=nt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function wt(I,T,B,q,nt,X){let Dt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),It=y(B.internalFormat,Dt,dt,B.colorSpace),Pt=i.get(T),ct=i.get(B);if(ct.__renderTarget=T,!Pt.__hasExternalTextures){let yt=Math.max(1,T.width>>X),Ot=Math.max(1,T.height>>X);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,X,It,yt,Ot,T.depth,0,Dt,dt,null):e.texImage2D(nt,X,It,yt,Ot,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Rt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,nt,ct.__webglTexture,0,Le(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,nt,ct.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(I,T,B){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let q=T.depthTexture,nt=q&&q.isDepthTexture?q.type:null,X=_(T.stencilBuffer,nt),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Le(T);Rt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,X,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,X,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,X,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,I)}else{let q=T.textures;for(let nt=0;nt<q.length;nt++){let X=q[nt],Dt=r.convert(X.format,X.colorSpace),dt=r.convert(X.type),It=y(X.internalFormat,Dt,dt,X.colorSpace),Pt=Le(T);B&&Rt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,It,T.width,T.height):Rt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let nt=q.__webglTexture,X=Le(T);if(T.depthTexture.format===Pr)Rt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(T.depthTexture.format===Wr)Rt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function oe(I){let T=i.get(I),B=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Ut(T.__webglFramebuffer[0],I):Ut(T.__webglFramebuffer,I)}else if(B){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=n.createRenderbuffer(),Gt(T.__webglDepthbuffer[q],I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,X)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Gt(T.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(I,T,B){let q=i.get(I);T!==void 0&&wt(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&oe(I)}function P(I){let T=I.texture,B=i.get(I),q=i.get(T);I.addEventListener("dispose",A);let nt=I.textures,X=I.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=T.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let It=0;It<T.mipmaps.length;It++)B.__webglFramebuffer[dt][It]=n.createFramebuffer()}else B.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)B.__webglFramebuffer[dt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,It=nt.length;dt<It;dt++){let Pt=i.get(nt[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Rt(I)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){let It=nt[dt];B.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);let Pt=r.convert(It.format,It.colorSpace),ct=r.convert(It.type),yt=y(It.internalFormat,Pt,ct,It.colorSpace,I.isXRRenderTarget===!0),Ot=Le(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,yt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(B.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),jt(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)wt(B.__webglFramebuffer[dt][It],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It);else wt(B.__webglFramebuffer[dt],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(T)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let dt=0,It=nt.length;dt<It;dt++){let Pt=nt[dt],ct=i.get(Pt),yt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,ct.__webglTexture),jt(yt,Pt),wt(B.__webglFramebuffer,I,Pt,n.COLOR_ATTACHMENT0+dt,yt,0),m(Pt)&&d(yt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),jt(dt,T),T.mipmaps&&T.mipmaps.length>0)for(let It=0;It<T.mipmaps.length;It++)wt(B.__webglFramebuffer[It],I,T,n.COLOR_ATTACHMENT0,dt,It);else wt(B.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,dt,0);m(T)&&d(dt),e.unbindTexture()}I.depthBuffer&&oe(I)}function Pe(I){let T=I.textures;for(let B=0,q=T.length;B<q;B++){let nt=T[B];if(m(nt)){let X=v(I),Dt=i.get(nt).__webglTexture;e.bindTexture(X,Dt),d(X),e.unbindTexture()}}}let Zt=[],Vt=[];function Ct(I){if(I.samples>0){if(Rt(I)===!1){let T=I.textures,B=I.width,q=I.height,nt=n.COLOR_BUFFER_BIT,X=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(I),dt=T.length>1;if(dt)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let It=I.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let ct=i.get(T[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,B,q,0,0,B,q,nt,n.NEAREST),c===!0&&(Zt.length=0,Vt.length=0,Zt.push(n.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Zt.push(X),Vt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let ct=i.get(T[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Le(I){return Math.min(s.maxSamples,I.samples)}function Rt(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qt(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function sn(I,T){let B=I.colorSpace,q=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==zi&&B!==Yi&&(ce.getTransfer(B)===xe?(q!==Pn||nt!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=xn,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Rt}function Gy(n,t){function e(i,s=Yi){let r,o=ce.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===nu)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===Rc)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===ou)return n.RGB;if(i===Pn)return n.RGBA;if(i===Pr)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===au)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Yo||i===$o||i===Zo||i===Jo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===kc||i===Bc||i===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Vc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Zc||i===Jc||i===Kc||i===jc||i===Qc||i===tl||i===el||i===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===il||i===sl||i===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===il)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ol||i===al||i===cl||i===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xy=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new cn({vertexShader:Wy,fragmentShader:Xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Vi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Au,d={},v=e.getContextAttributes(),y=null,_=null,M=[],S=[],A=new Wt,C=null,b=new on;b.viewport=new ue;let w=new on;w.viewport=new ue;let R=[b,w],L=new mc,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=M[$];return it===void 0&&(it=new Fr,M[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=M[$];return it===void 0&&(it=new Fr,M[$]=it),it.getGripSpace()},this.getHand=function($){let it=M[$];return it===void 0&&(it=new Fr,M[$]=it),it.getHandSpace()};function W($){let it=S.indexOf($.inputSource);if(it===-1)return;let wt=M[it];wt!==void 0&&(wt.update($.inputSource,$.frame,l||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let $=0;$<M.length;$++){let it=S[$];it!==null&&(S[$]=null,M[$].disconnect(it))}k=null,z=null,m.reset();for(let $ in d)delete d[$];t.setRenderTarget(y),p=null,h=null,f=null,s=null,_=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Gt=null,Ut=null;v.depth&&(Ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Wr:Pr,Gt=v.stencil?Gr:si);let oe={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Ye(h.textureWidth,h.textureHeight,{format:Pn,type:On,depthTexture:new Gi(h.textureWidth,h.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ye(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let it=0;it<$.removed.length;it++){let wt=$.removed[it],Gt=S.indexOf(wt);Gt>=0&&(S[Gt]=null,M[Gt].disconnect(wt))}for(let it=0;it<$.added.length;it++){let wt=$.added[it],Gt=S.indexOf(wt);if(Gt===-1){for(let oe=0;oe<M.length;oe++)if(oe>=S.length){S.push(wt),Gt=oe;break}else if(S[oe]===null){S[oe]=wt,Gt=oe;break}if(Gt===-1)break}let Ut=M[Gt];Ut&&Ut.connect(wt)}}let O=new U,ht=new U;function _t($,it,wt){O.setFromMatrixPosition(it.matrixWorld),ht.setFromMatrixPosition(wt.matrixWorld);let Gt=O.distanceTo(ht),Ut=it.projectionMatrix.elements,oe=wt.projectionMatrix.elements,xn=Ut[14]/(Ut[10]-1),P=Ut[14]/(Ut[10]+1),Pe=(Ut[9]+1)/Ut[5],Zt=(Ut[9]-1)/Ut[5],Vt=(Ut[8]-1)/Ut[0],Ct=(oe[8]+1)/oe[0],Le=xn*Vt,Rt=xn*Ct,Qt=Gt/(-Vt+Ct),sn=Qt*-Vt;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(sn),$.translateZ(Qt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ut[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let qe=xn+Qt,I=P+Qt,T=Le-sn,B=Rt+(Gt-sn),q=Pe*P/I*qe,nt=Zt*P/I*qe;$.projectionMatrix.makePerspective(T,B,q,nt,qe,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function At($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),L.near=w.near=b.near=it,L.far=w.far=b.far=wt,(k!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,z=L.far),L.layers.mask=$.layers.mask|6,b.layers.mask=L.layers.mask&3,w.layers.mask=L.layers.mask&5;let Gt=$.parent,Ut=L.cameras;At(L,Gt);for(let oe=0;oe<Ut.length;oe++)At(Ut[oe],Gt);Ut.length===2?_t(L,b,w):L.projectionMatrix.copy(b.projectionMatrix),jt($,L,Gt)};function jt($,it,wt){wt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return d[$]};let fe=null;function te($,it){if(u=it.getViewerPose(l||o),g=it,u!==null){let wt=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Gt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let P=0;P<wt.length;P++){let Pe=wt[P],Zt=null;if(p!==null)Zt=p.getViewport(Pe);else{let Ct=f.getViewSubImage(h,Pe);Zt=Ct.viewport,P===0&&(t.setRenderTargetTextures(_,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(_))}let Vt=R[P];Vt===void 0&&(Vt=new on,Vt.layers.enable(P),Vt.viewport=new ue,R[P]=Vt),Vt.matrix.fromArray(Pe.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Pe.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),P===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(Vt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let P=f.getDepthInformation(wt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Ut&&Ut.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let P=0;P<wt.length;P++){let Pe=wt[P].camera;if(Pe){let Zt=d[Pe];Zt||(Zt=new Uo,d[Pe]=Zt);let Vt=f.getCameraImage(Pe);Zt.sourceTexture=Vt}}}}for(let wt=0;wt<M.length;wt++){let Gt=S[wt],Ut=M[wt];Gt!==null&&Ut!==void 0&&Ut.update(Gt,it,l||o)}fe&&fe($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let ae=new Ep;ae.setAnimationLoop(te),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}},js=new _n,qy=new zt;function Yy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,hu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,v,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,js.copy(_),js.x*=-1,js.y*=-1,js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),m.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(js)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $y(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let M=y.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(h(v),r[v.id]=S)}function u(v){let y=f();v.__bindingPointIndex=y;let _=n.createBuffer(),M=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=s[v.id],_=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,A=_.length;S<A;S++){let C=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,w=C.length;b<w;b++){let R=C[b];if(p(R,S,b,M)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],z=0;for(let W=0;W<k.length;W++){let G=k[W],K=x(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,L+z,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,_,M){let S=v.value,A=y+"_"+_;if(M[A]===void 0)return typeof S=="number"||typeof S=="boolean"?M[A]=S:M[A]=S.clone(),!0;{let C=M[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(v){let y=v.uniforms,_=0,M=16;for(let A=0,C=y.length;A<C;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,R=b.length;w<R;w++){let L=b[w],k=Array.isArray(L.value)?L.value:[L.value];for(let z=0,W=k.length;z<W;z++){let G=k[z],K=x(G),O=_%M,ht=O%K.boundary,_t=O+ht;_+=ht,_t!==0&&M-_t<K.storage&&(_+=M-_t),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=K.storage}}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var gl=class{constructor(t={}){let{canvas:e=Jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Cn;let S=0,A=0,C=null,b=-1,w=null,R=new ue,L=new ue,k=null,z=new bt(0),W=0,G=e.width,K=e.height,O=1,ht=null,_t=null,At=new ue(0,0,G,K),jt=new ue(0,0,G,K),fe=!1,te=new Br,ae=!1,$=!1,it=new zt,wt=new U,Gt=new ue,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function xn(){return C===null?O:1}let P=i;function Pe(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",ot,!1),P===null){let N="webgl2";if(P=Pe(N,E),P===null)throw Pe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Zt,Vt,Ct,Le,Rt,Qt,sn,qe,I,T,B,q,nt,X,Dt,dt,It,Pt,ct,yt,Ot,Lt,xt,Kt;function D(){Zt=new f1(P),Zt.init(),Lt=new Gy(P,Zt),Vt=new r1(P,Zt,t,Lt),Ct=new Vy(P,Zt),Vt.reversedDepthBuffer&&h&&Ct.buffers.depth.setReversed(!0),Le=new m1(P),Rt=new Cy,Qt=new Hy(P,Zt,Ct,Rt,Vt,Lt,Le),sn=new a1(_),qe=new u1(_),I=new bg(P),xt=new i1(P,I),T=new d1(P,I,Le,xt),B=new x1(P,T,I,Le),ct=new g1(P,Vt,Qt),dt=new o1(Rt),q=new Ey(_,sn,qe,Zt,Vt,xt,dt),nt=new Yy(_,Rt),X=new Iy,Dt=new Fy(Zt),Pt=new n1(_,sn,qe,Ct,B,p,c),It=new Oy(_,B,Vt),Kt=new $y(P,Le,Vt,Ct),yt=new s1(P,Zt,Le),Ot=new p1(P,Zt,Le),Le.programs=q.programs,_.capabilities=Vt,_.extensions=Zt,_.properties=Rt,_.renderLists=X,_.shadowMap=It,_.state=Ct,_.info=Le}D();let lt=new Eu(_,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=Zt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Zt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(G,K,!1))},this.getSize=function(E){return E.set(G,K)},this.setSize=function(E,N,V=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,K=N,e.width=Math.floor(E*O),e.height=Math.floor(N*O),V===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(G*O,K*O).floor()},this.setDrawingBufferSize=function(E,N,V){G=E,K=N,O=V,e.width=Math.floor(E*V),e.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(At)},this.setViewport=function(E,N,V,H){E.isVector4?At.set(E.x,E.y,E.z,E.w):At.set(E,N,V,H),Ct.viewport(R.copy(At).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,N,V,H){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,N,V,H),Ct.scissor(L.copy(jt).multiplyScalar(O).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){Ct.setScissorTest(fe=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){_t=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,V=!0){let H=0;if(E){let F=!1;if(C!==null){let at=C.texture.format;F=at===Nc||at===Uc||at===Dc}if(F){let at=C.texture.type,vt=at===On||at===si||at===Hr||at===Gr||at===Ic||at===Pc,Tt=Pt.getClearColor(),Mt=Pt.getClearAlpha(),Bt=Tt.r,Ht=Tt.g,Nt=Tt.b;vt?(g[0]=Bt,g[1]=Ht,g[2]=Nt,g[3]=Mt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Bt,x[1]=Ht,x[2]=Nt,x[3]=Mt,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),V&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Pt.dispose(),X.dispose(),Dt.dispose(),Rt.dispose(),sn.dispose(),qe.dispose(),B.dispose(),xt.dispose(),Kt.dispose(),q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ei),lt.removeEventListener("sessionend",Tf),Ds.stop()};function mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=Le.autoReset,N=It.enabled,V=It.autoUpdate,H=It.needsUpdate,F=It.type;D(),Le.autoReset=E,It.enabled=N,It.autoUpdate=V,It.needsUpdate=H,It.type=F}function ot(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){let N=E.target;N.removeEventListener("dispose",Z),Et(N)}function Et(E){$t(E),Rt.remove(E)}function $t(E){let N=Rt.get(E).programs;N!==void 0&&(N.forEach(function(V){q.releaseProgram(V)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,H,F,at){N===null&&(N=Ut);let vt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=h0(E,N,V,H,F);Ct.setMaterial(H,vt);let Mt=V.index,Bt=1;if(H.wireframe===!0){if(Mt=T.getWireframeAttribute(V),Mt===void 0)return;Bt=2}let Ht=V.drawRange,Nt=V.attributes.position,ee=Ht.start*Bt,ve=(Ht.start+Ht.count)*Bt;at!==null&&(ee=Math.max(ee,at.start*Bt),ve=Math.min(ve,(at.start+at.count)*Bt)),Mt!==null?(ee=Math.max(ee,0),ve=Math.min(ve,Mt.count)):Nt!=null&&(ee=Math.max(ee,0),ve=Math.min(ve,Nt.count));let ze=ve-ee;if(ze<0||ze===1/0)return;xt.setup(F,H,Tt,V,Mt);let Ce,be=yt;if(Mt!==null&&(Ce=I.get(Mt),be=Ot,be.setIndex(Ce)),F.isMesh)H.wireframe===!0?(Ct.setLineWidth(H.wireframeLinewidth*xn()),be.setMode(P.LINES)):be.setMode(P.TRIANGLES);else if(F.isLine){let kt=H.linewidth;kt===void 0&&(kt=1),Ct.setLineWidth(kt*xn()),F.isLineSegments?be.setMode(P.LINES):F.isLineLoop?be.setMode(P.LINE_LOOP):be.setMode(P.LINE_STRIP)}else F.isPoints?be.setMode(P.POINTS):F.isSprite&&be.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))be.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let kt=F._multiDrawStarts,Ne=F._multiDrawCounts,le=F._multiDrawCount,qn=Mt?I.get(Mt).bytesPerElement:1,mr=Rt.get(H).currentProgram.getUniforms();for(let Yn=0;Yn<le;Yn++)mr.setValue(P,"_gl_DrawID",Yn),be.render(kt[Yn]/qn,Ne[Yn])}else if(F.isInstancedMesh)be.renderInstances(ee,ze,F.count);else if(V.isInstancedBufferGeometry){let kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ne=Math.min(V.instanceCount,kt);be.renderInstances(ee,ze,Ne)}else be.render(ee,ze)};function Ae(E,N,V){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,wa(E,N,V),E.side=Oi,E.needsUpdate=!0,wa(E,N,V),E.side=fn):wa(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),d=Dt.get(V),d.init(N),y.push(d),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),E!==V&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let H=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let at=F.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){let Tt=at[vt];Ae(Tt,V,F),H.add(Tt)}else Ae(at,V,F),H.add(at)}),d=y.pop(),H},this.compileAsync=function(E,N,V=null){let H=this.compile(E,N,V);return new Promise(F=>{function at(){if(H.forEach(function(vt){Rt.get(vt).currentProgram.isReady()&&H.delete(vt)}),H.size===0){F(E);return}setTimeout(at,10)}Zt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let de=null;function Li(E){de&&de(E)}function Ei(){Ds.stop()}function Tf(){Ds.start()}let Ds=new Ep;Ds.setAnimationLoop(Li),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(E){de=E,lt.setAnimationLoop(E),E===null?Ds.stop():Ds.start()},lt.addEventListener("sessionstart",Ei),lt.addEventListener("sessionend",Tf),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(N),N=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,C),d=Dt.get(E,y.length),d.init(N),y.push(d),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(it,pi,N.reversedDepth),$=this.localClippingEnabled,ae=dt.init(this.clippingPlanes,$),m=X.get(E,v.length),m.init(),v.push(m),lt.enabled===!0&&lt.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&lh(at,N,-1/0,_.sortObjects)}lh(E,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ht,_t),oe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,oe&&Pt.addToRenderList(m,E),this.info.render.frame++,ae===!0&&dt.beginShadows();let V=d.state.shadowsArray;It.render(V,E,N),ae===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){let at=N.cameras;if(F.length>0)for(let vt=0,Tt=at.length;vt<Tt;vt++){let Mt=at[vt];Ef(H,F,E,Mt)}oe&&Pt.render(E);for(let vt=0,Tt=at.length;vt<Tt;vt++){let Mt=at[vt];Af(m,E,Mt,Mt.viewport)}}else F.length>0&&Ef(H,F,E,N),oe&&Pt.render(E),Af(m,E,N);C!==null&&A===0&&(Qt.updateMultisampleRenderTarget(C),Qt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(_,E,N),xt.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(d=y[y.length-1],ae===!0&&dt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function lh(E,N,V,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||te.intersectsSprite(E)){H&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(it);let vt=B.update(E),Tt=E.material;Tt.visible&&m.push(E,vt,Tt,V,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||te.intersectsObject(E))){let vt=B.update(E),Tt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Gt.copy(vt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(it)),Array.isArray(Tt)){let Mt=vt.groups;for(let Bt=0,Ht=Mt.length;Bt<Ht;Bt++){let Nt=Mt[Bt],ee=Tt[Nt.materialIndex];ee&&ee.visible&&m.push(E,vt,ee,V,Gt.z,Nt)}}else Tt.visible&&m.push(E,vt,Tt,V,Gt.z,null)}}let at=E.children;for(let vt=0,Tt=at.length;vt<Tt;vt++)lh(at[vt],N,V,H)}function Af(E,N,V,H){let F=E.opaque,at=E.transmissive,vt=E.transparent;d.setupLightsView(V),ae===!0&&dt.setGlobalState(_.clippingPlanes,V),H&&Ct.viewport(R.copy(H)),F.length>0&&Sa(F,N,V),at.length>0&&Sa(at,N,V),vt.length>0&&Sa(vt,N,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ef(E,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new Ye(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?xi:On,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let at=d.state.transmissionRenderTarget[H.id],vt=H.viewport||R;at.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);let Tt=_.getRenderTarget(),Mt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(z),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Pt.render(V);let Ht=_.toneMapping;_.toneMapping=gi;let Nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),ae===!0&&dt.setGlobalState(_.clippingPlanes,H),Sa(E,V,H),Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ve=0,ze=N.length;ve<ze;ve++){let Ce=N[ve],be=Ce.object,kt=Ce.geometry,Ne=Ce.material,le=Ce.group;if(Ne.side===fn&&be.layers.test(H.layers)){let qn=Ne.side;Ne.side=un,Ne.needsUpdate=!0,Cf(be,V,H,kt,Ne,le),Ne.side=qn,Ne.needsUpdate=!0,ee=!0}}ee===!0&&(Qt.updateMultisampleRenderTarget(at),Qt.updateRenderTargetMipmap(at))}_.setRenderTarget(Tt,Mt,Bt),_.setClearColor(z,W),Nt!==void 0&&(H.viewport=Nt),_.toneMapping=Ht}function Sa(E,N,V){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,at=E.length;F<at;F++){let vt=E[F],Tt=vt.object,Mt=vt.geometry,Bt=vt.group,Ht=vt.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),Tt.layers.test(V.layers)&&Cf(Tt,N,V,Mt,Ht,Bt)}}function Cf(E,N,V,H,F,at){E.onBeforeRender(_,N,V,H,F,at),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,N,V,H,E,at),F.transparent===!0&&F.side===fn&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,_.renderBufferDirect(V,N,H,F,E,at),F.side=Oi,F.needsUpdate=!0,_.renderBufferDirect(V,N,H,F,E,at),F.side=fn):_.renderBufferDirect(V,N,H,F,E,at),E.onAfterRender(_,N,V,H,F,at)}function wa(E,N,V){N.isScene!==!0&&(N=Ut);let H=Rt.get(E),F=d.state.lights,at=d.state.shadowsArray,vt=F.state.version,Tt=q.getParameters(E,F.state,at,N,V),Mt=q.getProgramCacheKey(Tt),Bt=H.programs;H.environment=E.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(E.isMeshStandardMaterial?qe:sn).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Z),Bt=new Map,H.programs=Bt);let Ht=Bt.get(Mt);if(Ht!==void 0){if(H.currentProgram===Ht&&H.lightsStateVersion===vt)return If(E,Tt),Ht}else Tt.uniforms=q.getUniforms(E),E.onBeforeCompile(Tt,_),Ht=q.acquireProgram(Tt,Mt),Bt.set(Mt,Ht),H.uniforms=Tt.uniforms;let Nt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=dt.uniform),If(E,Tt),H.needsLights=f0(E),H.lightsStateVersion=vt,H.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ht,H.uniformsList=null,Ht}function Rf(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Zr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function If(E,N){let V=Rt.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function h0(E,N,V,H,F){N.isScene!==!0&&(N=Ut),Qt.resetTextureUnits();let at=N.fog,vt=H.isMeshStandardMaterial?N.environment:null,Tt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zi,Mt=(H.isMeshStandardMaterial?qe:sn).get(H.envMap||vt),Bt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,ve=!!V.morphAttributes.color,ze=gi;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=_.toneMapping);let Ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=Ce!==void 0?Ce.length:0,kt=Rt.get(H),Ne=d.state.lights;if(ae===!0&&($===!0||E!==w)){let En=E===w&&H.id===b;dt.setState(H,E,En)}let le=!1;H.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ne.state.version||kt.outputColorSpace!==Tt||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isBatchedMesh&&kt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&kt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&kt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&kt.instancingMorph===!1&&F.morphTexture!==null||kt.envMap!==Mt||H.fog===!0&&kt.fog!==at||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==dt.numPlanes||kt.numIntersection!==dt.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==Ht||kt.morphTargets!==Nt||kt.morphNormals!==ee||kt.morphColors!==ve||kt.toneMapping!==ze||kt.morphTargetsCount!==be)&&(le=!0):(le=!0,kt.__version=H.version);let qn=kt.currentProgram;le===!0&&(qn=wa(H,N,F));let mr=!1,Yn=!1,mo=!1,Fe=qn.getUniforms(),Qn=kt.uniforms;if(Ct.useProgram(qn.program)&&(mr=!0,Yn=!0,mo=!0),H.id!==b&&(b=H.id,Yn=!0),mr||w!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Fe.setValue(P,"projectionMatrix",E.projectionMatrix),Fe.setValue(P,"viewMatrix",E.matrixWorldInverse);let Nn=Fe.map.cameraPosition;Nn!==void 0&&Nn.setValue(P,wt.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&Fe.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Fe.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,Yn=!0,mo=!0)}if(F.isSkinnedMesh){Fe.setOptional(P,F,"bindMatrix"),Fe.setOptional(P,F,"bindMatrixInverse");let En=F.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Fe.setValue(P,"boneTexture",En.boneTexture,Qt))}F.isBatchedMesh&&(Fe.setOptional(P,F,"batchingTexture"),Fe.setValue(P,"batchingTexture",F._matricesTexture,Qt),Fe.setOptional(P,F,"batchingIdTexture"),Fe.setValue(P,"batchingIdTexture",F._indirectTexture,Qt),Fe.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Fe.setValue(P,"batchingColorTexture",F._colorsTexture,Qt));let ti=V.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ct.update(F,V,qn),(Yn||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,Fe.setValue(P,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Qn.envMap.value=Mt,Qn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Qn.envMapIntensity.value=N.environmentIntensity),Yn&&(Fe.setValue(P,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&u0(Qn,mo),at&&H.fog===!0&&nt.refreshFogUniforms(Qn,at),nt.refreshMaterialUniforms(Qn,H,O,K,d.state.transmissionRenderTarget[E.id]),Zr.upload(P,Rf(kt),Qn,Qt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Zr.upload(P,Rf(kt),Qn,Qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Fe.setValue(P,"center",F.center),Fe.setValue(P,"modelViewMatrix",F.modelViewMatrix),Fe.setValue(P,"normalMatrix",F.normalMatrix),Fe.setValue(P,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let En=H.uniformsGroups;for(let Nn=0,hh=En.length;Nn<hh;Nn++){let Us=En[Nn];Kt.update(Us,qn),Kt.bind(Us,qn)}}return qn}function u0(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function f0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,V){let H=Rt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Rt.get(E.texture).__webglTexture=N,Rt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let V=Rt.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let d0=P.createFramebuffer();this.setRenderTarget=function(E,N=0,V=0){C=E,S=N,A=V;let H=!0,F=null,at=!1,vt=!1;if(E){let Mt=Rt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Mt.__webglFramebuffer===void 0)Qt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Qt.rebindTextures(E,Rt.get(E.texture).__webglTexture,Rt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Nt=E.depthTexture;if(Mt.__boundDepthTexture!==Nt){if(Nt!==null&&Rt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(E)}}let Bt=E.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(vt=!0);let Ht=Rt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?F=Ht[N][V]:F=Ht[N],at=!0):E.samples>0&&Qt.useMultisampledRTT(E)===!1?F=Rt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?F=Ht[V]:F=Ht,R.copy(E.viewport),L.copy(E.scissor),k=E.scissorTest}else R.copy(At).multiplyScalar(O).floor(),L.copy(jt).multiplyScalar(O).floor(),k=fe;if(V!==0&&(F=d0),Ct.bindFramebuffer(P.FRAMEBUFFER,F)&&H&&Ct.drawBuffers(E,F),Ct.viewport(R),Ct.scissor(L),Ct.setScissorTest(k),at){let Mt=Rt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,V)}else if(vt){let Mt=N;for(let Bt=0;Bt<E.textures.length;Bt++){let Ht=Rt.get(E.textures[Bt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,V,Mt)}}else if(E!==null&&V!==0){let Mt=Rt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(E,N,V,H,F,at,vt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt){Ct.bindFramebuffer(P.FRAMEBUFFER,Mt);try{let Bt=E.textures[Tt],Ht=Bt.format,Nt=Bt.type;if(!Vt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&V>=0&&V<=E.height-F&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(N,V,H,F,Lt.convert(Ht),Lt.convert(Nt),at))}finally{let Bt=C!==null?Rt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,H,F,at,vt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Rt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt)if(N>=0&&N<=E.width-H&&V>=0&&V<=E.height-F){Ct.bindFramebuffer(P.FRAMEBUFFER,Mt);let Bt=E.textures[Tt],Ht=Bt.format,Nt=Bt.type;if(!Vt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.bufferData(P.PIXEL_PACK_BUFFER,at.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(N,V,H,F,Lt.convert(Ht),Lt.convert(Nt),0);let ve=C!==null?Rt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(P.FRAMEBUFFER,ve);let ze=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Kd(P,ze,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,at),P.deleteBuffer(ee),P.deleteSync(ze),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,V=0){let H=Math.pow(2,-V),F=Math.floor(E.image.width*H),at=Math.floor(E.image.height*H),vt=N!==null?N.x:0,Tt=N!==null?N.y:0;Qt.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,vt,Tt,F,at),Ct.unbindTexture()};let p0=P.createFramebuffer(),m0=P.createFramebuffer();this.copyTextureToTexture=function(E,N,V=null,H=null,F=0,at=null){at===null&&(F!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let vt,Tt,Mt,Bt,Ht,Nt,ee,ve,ze,Ce=E.isCompressedTexture?E.mipmaps[at]:E.image;if(V!==null)vt=V.max.x-V.min.x,Tt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Bt=V.min.x,Ht=V.min.y,Nt=V.isBox3?V.min.z:0;else{let ti=Math.pow(2,-F);vt=Math.floor(Ce.width*ti),Tt=Math.floor(Ce.height*ti),E.isDataArrayTexture?Mt=Ce.depth:E.isData3DTexture?Mt=Math.floor(Ce.depth*ti):Mt=1,Bt=0,Ht=0,Nt=0}H!==null?(ee=H.x,ve=H.y,ze=H.z):(ee=0,ve=0,ze=0);let be=Lt.convert(N.format),kt=Lt.convert(N.type),Ne;N.isData3DTexture?(Qt.setTexture3D(N,0),Ne=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qt.setTexture2DArray(N,0),Ne=P.TEXTURE_2D_ARRAY):(Qt.setTexture2D(N,0),Ne=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let le=P.getParameter(P.UNPACK_ROW_LENGTH),qn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mr=P.getParameter(P.UNPACK_SKIP_PIXELS),Yn=P.getParameter(P.UNPACK_SKIP_ROWS),mo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nt);let Fe=E.isDataArrayTexture||E.isData3DTexture,Qn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let ti=Rt.get(E),En=Rt.get(N),Nn=Rt.get(ti.__renderTarget),hh=Rt.get(En.__renderTarget);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,hh.__webglFramebuffer);for(let Us=0;Us<Mt;Us++)Fe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(E).__webglTexture,F,Nt+Us),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,at,ze+Us)),P.blitFramebuffer(Bt,Ht,vt,Tt,ee,ve,vt,Tt,P.DEPTH_BUFFER_BIT,P.NEAREST);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Rt.has(E)){let ti=Rt.get(E),En=Rt.get(N);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,p0),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,m0);for(let Nn=0;Nn<Mt;Nn++)Fe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ti.__webglTexture,F,Nt+Nn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ti.__webglTexture,F),Qn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,En.__webglTexture,at,ze+Nn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,En.__webglTexture,at),F!==0?P.blitFramebuffer(Bt,Ht,vt,Tt,ee,ve,vt,Tt,P.COLOR_BUFFER_BIT,P.NEAREST):Qn?P.copyTexSubImage3D(Ne,at,ee,ve,ze+Nn,Bt,Ht,vt,Tt):P.copyTexSubImage2D(Ne,at,ee,ve,Bt,Ht,vt,Tt);Ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ne,at,ee,ve,ze,vt,Tt,Mt,be,kt,Ce.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ne,at,ee,ve,ze,vt,Tt,Mt,be,Ce.data):P.texSubImage3D(Ne,at,ee,ve,ze,vt,Tt,Mt,be,kt,Ce):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,at,ee,ve,vt,Tt,be,kt,Ce.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,at,ee,ve,Ce.width,Ce.height,be,Ce.data):P.texSubImage2D(P.TEXTURE_2D,at,ee,ve,vt,Tt,be,kt,Ce);P.pixelStorei(P.UNPACK_ROW_LENGTH,le),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Yn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,mo),at===0&&N.generateMipmaps&&P.generateMipmap(Ne),Ct.unbindTexture()},this.initRenderTarget=function(E){Rt.get(E).__webglFramebuffer===void 0&&Qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,Ct.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var jo=`uniform vec3 headP,headD,headX,headCol; uniform vec2 headK; uniform vec4 lampP[2]; uniform vec3 lampC[2]; uniform float idm,ir;
 vec3 beam(vec3 w,vec3 n){ vec3 o=vec3(0.); if(headK.x>.5){ vec3 L=w-headP; float d=length(L); vec3 l=L/d; float nd=max(dot(n,-l),0.),s=1.; if(headK.x<1.5){ float f=dot(L,headD); vec3 up=cross(headX,headD); float a=dot(L,headX)/max(f,.1),e=dot(L,up)/max(f,.1); s=step(.3,f)*(exp(-a*a*2.6)*.55+exp(-a*a*26.)*1.1)*mix(.10,1.,smoothstep(.045,-.012,e))*smoothstep(-.75,-.16,e); nd=nd*.75+.25*step(.001,nd); } if(headK.x<1.5) s*=smoothstep(1.5,11.,d); o+=headCol*s*nd/(1.+d*d*headK.y); }
  for(int i=0;i<2;i++){ vec3 L=lampP[i].xyz-w; float d2=dot(L,L); if(d2<lampP[i].w*lampP[i].w){ float k=1.-d2/(lampP[i].w*lampP[i].w); o+=lampC[i]*max(dot(n,L/sqrt(d2)),0.)*k*k/(1.+d2*.16); } } return o; }`,Qo=n=>{for(let t of["headP","headD","headX","headCol","headK","lampP","lampC","idm","ir"])n.uniforms[t]=tt[t]},tt={time:{value:0},wind:{value:1},sunDir:{value:new U(0,1,0)},sunCol:{value:new bt(1,.95,.84)},sky0:{value:new bt("#cfe0ea")},sky1:{value:new bt("#2f6db3")},glowK:{value:1},bounce:{value:new bt("#e2b987")},dust:{value:.5},night:{value:0},moonDir:{value:new U(.5,.5,.6).normalize()},wet:{value:0},ir:{value:0},idm:{value:0},headP:{value:new U},headD:{value:new U(0,0,.01)},headX:{value:new U(1,0,0)},headCol:{value:new bt(0,0,0)},headK:{value:new Wt(0,.01)},lampP:{value:[new ue(0,-99,0,1),new ue(0,-99,0,1)]},lampC:{value:[new bt(0,0,0),new bt(0,0,0)]}},Zy=(()=>{let t=new Uint8Array(65536),e=(r,o)=>{let a=new Float32Array(r*r).map(()=>(o=o*16807%2147483647,o/2147483647));return(c,l)=>{let u=c*r,f=l*r,h=Math.floor(u),p=Math.floor(f),g=u-h,x=f-p,m=g*g*(3-2*g),d=x*x*(3-2*x),v=(y,_)=>a[(_%r+r)%r*r+(y%r+r)%r];return(v(h,p)*(1-m)+v(h+1,p)*m)*(1-d)+(v(h,p+1)*(1-m)+v(h+1,p+1)*m)*d}},i=[e(4,11),e(8,23),e(16,37),e(32,41),e(64,53),e(128,61),e(6,71),e(12,83),e(24,97)];for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,c=r/128,l=(r*128+o)*4;t[l]=255*(i[0](a,c)*.45+i[1](a,c)*.28+i[2](a,c)*.17+i[3](a,c)*.1),t[l+1]=255*(i[3](a,c)*.35+i[4](a,c)*.4+i[5](a,c)*.25),t[l+2]=255*(i[6](a,c)*.5+i[7](a,c)*.3+i[8](a,c)*.2),t[l+3]=255*i[5](a,c)}let s=new Bn(t,128,128);return s.wrapS=s.wrapT=Ir,s.magFilter=Ve,s.minFilter=ii,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s})();tt.noise={value:Zy};var Lp=`
 attribute vec4 aux; uniform float time; uniform float wind;
 vec3 windy(vec3 p, vec3 w){ float a = aux.y; if(a<=0.) return p; float t=time; vec3 o=vec3(sin(t*1.3+w.x*.35+w.z*.21)*.6+sin(t*2.9+w.x*1.1+w.y*.8)*.25, sin(t*1.9+w.x*.7-w.z*.6)*.35, cos(t*1.1+w.z*.4+w.x*.15)*.5+sin(t*3.3+w.z*1.3)*.2); return p+o*a*wind; }`,Jy=Lp+" varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN;",Ky=`
 varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN; uniform sampler2D noise; uniform float time; uniform float glowK; uniform vec3 sunDir,sunCol,sky0,sky1; uniform float dust,night;
 float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
 ${jo}
 // 接縫：回傳 (縫的暗度, 每塊的隨機值)
 // 條件式裡直接 texture2D，顯示卡會把每一種紋路都算一遍。先在外面量好變化率（gX gY fW），裡面用 nz 取，才會真的只算用到的那一種
 vec2 gX,gY,fW; vec4 nz(vec2 p,vec2 k){ return textureGrad(noise,p,gX*k,gY*k); }
 vec3 blocks(vec2 uv, vec2 sz, float gap, float shift){ float row=floor(uv.y/sz.y); float o=fract(row*shift+h1(vec2(row,3.))*.35)*sz.x; vec2 q=vec2(uv.x+o,uv.y)/sz; vec2 id=vec2(floor(q.x),row); vec2 f=fract(q); vec2 d=min(f,1.-f)*sz; float aa=max(fW.x,fW.y)+1e-4; float e=min(d.x,d.y); gap*=.45+h1(id+7.)*1.1; float line=1.-smoothstep(gap*.5,gap*.5+aa*1.4+.008,e); float fade=1.-smoothstep(.04,.30,aa/min(sz.x,sz.y)*2.2); float lip=smoothstep(gap+.08,gap,e)*(1.-line); return vec3(line*fade, h1(id), lip*fade*sign(f.y-.5)); }`,jy=`
 { float pat=floor(vAux.x+.5); vec3 N=normalize(vPN); bool flat_=abs(N.y)>.72; vec3 tg=normalize(vec3(N.z,0.,-N.x)+1e-5); vec2 uv=flat_?vP.xz:vec2(dot(vP,tg),vP.y); gX=dFdx(uv); gY=dFdy(uv); fW=abs(gX)+abs(gY); float fY=fwidth(vW.y); vec3 wX=dFdx(vW),wY=dFdy(vW),pX=dFdx(vP),pY=dFdy(vP);
  vec4 n1=texture2D(noise,uv*.043+vec2(vP.y*.013,.3)); vec4 n2=texture2D(noise,uv*.31+.17); float big=n1.r-.5, fine=n2.g-.5, blot=n1.b-.5; vec3 c=diffuseColor.rgb;
  if(pat<.5){ c*=1.+big*.16+fine*.10; }
  else if(pat<1.5){ vec3 b=flat_?blocks(uv,vec2(1.3,1.3),.012,.5):blocks(uv,vec2(1.7,.78),.012,.5); c*=1.+(b.y-.5)*.16+big*.26+fine*.15; c=mix(c,c*vec3(.62,.54,.48),b.x*.8); c*=1.+b.z*.10; if(!flat_){ float s=smoothstep(.62,.9,nz(vec2(uv.x*.09,uv.y*.012),vec2(.09,.012)).b); c*=1.-s*.16; } }
  else if(pat<2.5){ float worn=smoothstep(.50,.60,n1.b+fine*.22); vec3 b=blocks(uv,vec2(.46,.16),.02,.5); c*=1.+big*.30+fine*.16; vec3 br=c*vec3(.80,.72,.66)*(1.+(b.y-.5)*.26); br=mix(br,br*.62,b.x); if(!flat_) c=mix(c,br,worn*.85); else c*=1.+fine*.1; }
  else if(pat<3.5){ vec3 b=blocks(uv,vec2(1.7,1.25),.018,.5); c*=1.+(b.y-.5)*.15+big*.24+fine*.12; c=mix(c,c*vec3(.66,.57,.48),b.x*.75); float sand=smoothstep(.55,.72,n1.r+fine*.25); c=mix(c,vec3(.80,.60,.36),sand*.5*dust); }
  else if(pat<4.5){ float g=nz(vec2(uv.x*2.6,uv.y*.10),vec2(2.6,.10)).g-.5; c*=1.+g*.5+fine*.1; }
  else if(pat<5.5){ float w=sin(uv.y*2.1+n1.r*11.+uv.x*.35)*.5+.5; float fd=1.-smoothstep(40.,130.,length(cameraPosition-vW)); float ds=length(cameraPosition-vW); vec4 n3=textureGrad(noise,vW.xz*1.35,wX.xz*1.35,wY.xz*1.35); float nr=1.-smoothstep(4.,26.,ds); c*=1.+big*.26+fine*.15+(w-.5)*.10*fd+((n3.g-.5)*.34+(n3.a-.5)*.10)*nr; float peb=smoothstep(.74,.80,textureGrad(noise,vW.xz*.62+.4,wX.xz*.62,wY.xz*.62).a)*nr; c=mix(c,c*vec3(.72,.66,.62),peb*.55); }
  else if(pat<6.5){ float y=vW.y/1.35; float f=fract(y); float d=min(f,1.-f)*1.35; float aa=fY+1e-4; float l=1.-smoothstep(.012,.012+aa*1.5,d); l*=1.-smoothstep(.1,.4,aa); c*=1.+(h1(vec2(floor(y),1.))-.5)*.10+big*.18+fine*.10; c=mix(c,c*.55,l*.7); }
  else if(pat<7.5){ c*=1.+(vAux.z-.5)*.42+fine*.1; }
  else if(pat<8.5){ float k=fract(uv.x/.34); float row=fract((flat_?uv.y:vW.y)/.5); c*=(.74+.36*sin(k*3.14159))*(.86+.18*row)*(1.+big*.3); }
  else if(pat<9.5){ c*=1.+fine*.10; }
  else if(pat<10.5){ c*=1.+fine*.18+big*.12; }
  else if(pat<11.5){ vec3 b=flat_?blocks(uv,vec2(2.1,1.05),.012,.5):blocks(uv,vec2(1.9,.82),.014,.5); float v=abs(nz(uv*.11+n2.rg*.12,vec2(.11)).b-.5); float vein=smoothstep(.055,.0,v)*.12; c*=1.+(b.y-.5)*.085+big*.10+fine*.05-vein; c=mix(c,c*vec3(.60,.57,.55),b.x*.65); }
  else if(pat<12.5){ vec2 q=uv/.16; vec2 f=fract(q); float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float aa=(fW.x+fW.y)/.16; float l=(1.-smoothstep(.05,.05+aa,e))*(1.-smoothstep(.4,1.2,aa)); c*=1.+(h1(floor(q))-.5)*.34*(1.-smoothstep(.4,1.5,aa))+big*.1; c=mix(c,c*.5,l*.7); }
  else if(pat<13.5){ c*=1.+fine*.2+(vAux.z-.5)*.35; }
  else if(pat>14.5){
   if(pat<15.5){ float g=textureGrad(noise,vec2(vP.x*1.7+vP.y*2.3,vP.z*.09),vec2(pX.x*1.7+pX.y*2.3,pX.z*.09),vec2(pY.x*1.7+pY.y*2.3,pY.z*.09)).g-.5; float k=smoothstep(.62,.8,textureGrad(noise,vec2(vP.x*.9+vP.y*1.1,vP.z*.6),vec2(pX.x*.9+pX.y*1.1,pX.z*.6),vec2(pY.x*.9+pY.y*1.1,pY.z*.6)).b); c*=1.+g*.55+fine*.10; c=mix(c,c*.62,k*.35); }
   else if(pat<16.5){ float g=textureGrad(noise,vec2(vP.z*1.7+vP.y*2.3,vP.x*.09),vec2(pX.z*1.7+pX.y*2.3,pX.x*.09),vec2(pY.z*1.7+pY.y*2.3,pY.x*.09)).g-.5; c*=1.+g*.55+fine*.10; }
   else if(pat<17.5){ float w=textureGrad(noise,vec2((vP.x+vP.z)*.02,vP.y*.21+n1.r*.5),vec2((pX.x+pX.z)*.02,pX.y*.21),vec2((pY.x+pY.z)*.02,pY.y*.21)).r; float cr=smoothstep(.56,.70,textureGrad(noise,vec2((vP.x-vP.z)*.10,vP.y*.035)+n2.rg*.08,vec2((pX.x-pX.z)*.10,pX.y*.035),vec2((pY.x-pY.z)*.10,pY.y*.035)).b); c*=1.+(w-.5)*.62+big*.25+fine*.22; c=mix(c,c*.55,cr*.55); }
   else if(pat<18.5){ vec2 q=vec2(uv.x/.14,vP.y/.30); q.x+=floor(q.y)*.5; vec2 f=fract(q)-.5; float d=length(f*vec2(1.,.8)); c*=.72+.5*smoothstep(.52,.12,d); }
   else if(pat<19.5){ float g=nz(uv*vec2(3.2,.35),vec2(3.2,.35)).g-.5; float r=fract(uv.y/.42); c*=(1.+g*.7)*(.72+.36*r); }
   else if(pat<20.5){ float w=uv.x*6.2832/.19; float aa=clamp(fW.x*9.,0.,1.); float rib=mix(sin(w),0.,aa); c*=.90+.20*rib; float rust=smoothstep(.56,.74,n1.b+fine*.35)*(flat_?.5:smoothstep(2.6,.0,vP.y)*.9+.12); c=mix(c,vec3(.30,.125,.05)*(1.+fine*.9),rust*.75); float sm=nz(vec2(uv.x*.7,uv.y*.03),vec2(.7,.03)).g-.5; c*=1.+sm*.45+big*.2; float jn=smoothstep(.03,.0,abs(fract(uv.y/2.4)-.5)*2.4-1.17); c*=1.-.25*jn; }
   else if(pat<21.5){ vec4 q=textureGrad(noise,vW.xz*1.7,wX.xz*1.7,wY.xz*1.7),q2=textureGrad(noise,vW.xz*.45,wX.xz*.45,wY.xz*.45); float ds=1.-smoothstep(6.,34.,length(cameraPosition-vW)); c*=1.+((q.a-.5)*.75+(q.g-.5)*.5)*ds+big*.22; float cr=smoothstep(.030,.0,abs(q2.b-.52))*smoothstep(.55,.66,n1.r); c*=1.-.42*cr*ds; }
   else if(pat<22.5){ float ds=length(cameraPosition-vW),nr=1.-smoothstep(7.,30.,ds),br=smoothstep(-.02,.09,c.r-c.g); vec2 u=vW.xz; vec4 a=textureGrad(noise,u*.9,wX.xz*.9,wY.xz*.9),b=textureGrad(noise,u*3.1+.3,wX.xz*3.1,wY.xz*3.1); c*=1.+big*.35+(a.g-.5)*.55*(.3+.7*nr);
    if(nr>.01){ vec3 lc=c; float cov=0.; vec2 q=u*6.2+(a.rb-.5)*1.6; vec2 id=floor(q); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 k=id+vec2(i,j); float r=h1(k),r2=h1(k+41.3); vec2 o=k+.5+(vec2(r,r2)-.5)*.9; vec2 dd=q-o; float th=r*6.283; dd=mat2(cos(th),sin(th),-sin(th),cos(th))*dd; float e=length(dd*vec2(1.05,mix(3.4,2.0,r2))); float sz=.40+.42*h1(k+7.7); float m=smoothstep(sz,sz-.10,e)*step(r2,.74); if(m>cov){ cov=m; float rib=smoothstep(.10,.0,abs(dd.y)); lc=mix(mix(vec3(.19,.115,.055),vec3(.30,.215,.12),r2*r2*1.8),vec3(.10,.065,.038),step(.62,r))*(1.-.3*rib)*(1.1-.5*e); } } c=mix(c,mix(c*.66,lc,cov*.9),nr*br); c=mix(c,c*(1.+(b.g-.5)*1.5),nr*(1.-br)); } }
   else if(pat<23.5){ vec4 q=nz(uv*1.3,vec2(1.3)); float st=smoothstep(.55,.75,nz(uv*.13+.2,vec2(.13)).b); c*=1.+big*.22+(q.g-.5)*.26+(q.a-.5)*.14; c*=1.-.20*st; float s=min(abs(fract(uv.x/3.)-.5),abs(fract(uv.y/3.)-.5))*3.; c*=1.-.45*smoothstep(.018,.004,s)*step(.5,float(flat_)); }
   else { float g=nz(vec2(uv.x*3.6,uv.y*.55),vec2(3.6,.55)).g-.5; float k=smoothstep(.60,.76,nz(uv*vec2(.8,.5),vec2(.8,.5)).b); c*=1.+g*.95+fine*.3; c=mix(c,vec3(.42,.46,.36),k*.35); } }
  else { vec4 g=nz(uv*1.9+.3,vec2(1.9)),g2=nz(uv*4.1,vec2(4.1)); c*=1.+big*.22; c=mix(c,c*vec3(1.5,1.35,1.3),smoothstep(.62,.72,g.a)*.45); c=mix(c,c*.35,smoothstep(.70,.80,g2.a)*.6); c*=1.+(g.g-.5)*.22; }
  diffuseColor.rgb=max(c,0.); }`,ta=(n,t)=>(n.onBeforeCompile=e=>{Object.assign(e.uniforms,{time:tt.time,wind:tt.wind,noise:tt.noise,glowK:tt.glowK,sunDir:tt.sunDir,sunCol:tt.sunCol,sky0:tt.sky0,sky1:tt.sky1,dust:tt.dust,night:tt.night}),Qo(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Jy).replace("#include <begin_vertex>",`#include <begin_vertex>
   vec4 w0=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   w0=instanceMatrix*w0;
   #endif
   vec3 wp0=(modelMatrix*w0).xyz; transformed=windy(transformed,wp0);`).replace("#include <fog_vertex>",`#include <fog_vertex>
   { vec4 ww=vec4(transformed,1.); vec3 nn=objectNormal;
   #ifdef USE_INSTANCING
   ww=instanceMatrix*ww; nn=mat3(instanceMatrix)*nn;
   #endif
   vW=(modelMatrix*ww).xyz; vWN=mat3(modelMatrix)*nn; vAux=aux; vP=position; vPN=normal; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Ky).replace("#include <color_fragment>",`#include <color_fragment>
`+jy).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vAux.w*glowK; { vec3 bn=normalize(vWN); if(!gl_FrontFacing) bn=-bn; totalEmissiveRadiance+=diffuseColor.rgb*beam(vW,bn); } if(abs(vAux.x-10.)<.4){ vec3 vv=normalize(cameraPosition-vW),nn=normalize(vWN); if(dot(nn,vv)<0.) nn=-nn; vec3 rr=reflect(-vv,nn); float up=rr.y*.5+.5; vec3 env=mix(vec3(.30,.22,.15)*(1.-night*.8),mix(sky0,sky1,smoothstep(.5,1.,up)),smoothstep(.42,.60,up)); totalEmissiveRadiance+=diffuseColor.rgb*env*.62*(1.-night*.45)+sunCol*diffuseColor.rgb*(pow(max(dot(rr,sunDir),0.),26.)*2.4+pow(max(dot(rr,sunDir),0.),160.)*6.)*(1.-night*.7); }`),e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(idm>.5){ float k=floor(vAux.x+.5); float q=k==21.||k==23.?8.:k==20.?10.:k==22.?(diffuseColor.r>diffuseColor.g+.01?5.:6.):k==7.?7.:k==24.||k==4.||k==17.?11.:11.; gl_FragColor=vec4(q/16.,0.,0.,1.); }`),n.userData.leaf&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { float tr=max(0.,dot(normalize(vWN)*-1.,sunDir)); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*.42; }`)),t?.(e)},n),Mn=ta(new mi({vertexColors:!0})),oi=ta(new mi({vertexColors:!0,side:fn})),Qy=(()=>{let n=new mi({vertexColors:!0,side:fn});return n.userData.leaf=1,ta(n)})();Qy.customProgramCacheKey=()=>"leaf";var _S=ta(new zr({vertexColors:!0,roughness:.34,metalness:.75,envMapIntensity:1})),bS=ta(new zr({vertexColors:!0,roughness:.42,metalness:0})),vl=new xs({depthPacking:Xr,side:fn});vl.onBeforeCompile=n=>{n.uniforms.time=tt.time,n.uniforms.wind=tt.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Lp).replace("#include <begin_vertex>",`#include <begin_vertex>
   vec4 w0=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   w0=instanceMatrix*w0;
   #endif
   transformed=windy(transformed,(modelMatrix*w0).xyz);`)};var ye=(n,t=Mn,{cast:e=!0,receive:i=!0,wind:s=!1}={})=>{let r=new Ee(n.build?n.build():n,t);return r.castShadow=e,r.receiveShadow=i,s&&(r.customDepthMaterial=vl),r},Ru=(n,t,e)=>{let i=new ge;for(let s of n.tiles())i.add(ye(s,t,e));return i};var $i=(n,t,e,i=0,s=1,r=0,o=0)=>new zt().compose(new U(n,t,e),new an().setFromEuler(new _n(r,i,o,"YXZ")),typeof s=="number"?new U(s,s,s):new U(...s));function Dp({deep:n="#0f4f63",shallow:t="#3f9c95",rough:e=1,scale:i=1,curve:s=0,flow:r=[0,0]}={}){let o=new cn({transparent:!0,fog:!0,uniforms:ul.merge([gt.fog,{deep:{value:new bt(n)},shal:{value:new bt(t)},rough:{value:e},sc:{value:i},curve:{value:s},center:{value:new Wt},flow:{value:new Wt(...r)},alpha:{value:1}}]),vertexShader:`attribute vec4 aux; varying vec3 vW; varying float vS; uniform float curve; uniform vec2 center; uniform float time;
      #include <fog_pars_vertex>
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vS=aux.z; if(curve>0.){ vec2 d=w.xz-center; w.y-=dot(d,d)*curve; } w.y+=(sin(w.x*.35+time*1.1)+sin(w.z*.41-time*.9))*.035; vW=w.xyz; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition; 
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 vW; varying float vS; uniform sampler2D noise; uniform float time; uniform vec3 deep,shal,sunDir,sunCol,sky0,sky1; uniform float rough,sc,alpha,night,idm; uniform vec2 flow,headK; uniform vec3 headP,headCol;
      #include <common>
      #include <fog_pars_fragment>
      void main(){ vec3 V=normalize(cameraPosition-vW); float dist=length(cameraPosition-vW); vec2 p=vW.xz*sc+flow*time; float lod=1./(1.+dist*.012);
       mat2 r1=mat2(.80,.60,-.60,.80),r2=mat2(.28,.96,-.96,.28); vec4 a=texture2D(noise,r1*p*.0113+vec2(time*.004,time*.003)),b=texture2D(noise,r2*p*.047-vec2(time*.010,-time*.006)),c=texture2D(noise,r1*p.yx*.163+vec2(-time*.03,time*.021));
       float lo2=1./(1.+dist*.004); vec2 g=((a.rg-.5)*.16+(b.gr-.5)*.40*lo2+(c.gb-.5)*.62*lod)*rough; vec3 N=normalize(vec3(g.x*.55,1.,g.y*.55)); float nv=max(dot(N,V),.0); float F=.03+.97*pow(1.-nv,5.); F=min(F,.62);
       vec3 R=reflect(-V,N); float up=clamp(R.y,0.,1.); vec3 mid=mix(sky1,vec3(.62,.83,.98),.45); vec3 sky=mix(mix(sky0,mid,.55),sky1,pow(up,.5)); vec3 body=mix(deep,shal,clamp(vS,0.,1.)); body*=mix(.55+.85*clamp(sunDir.y,0.,1.),.16,night); body*=1.+(a.r-.5)*.30;
       float sp=pow(max(dot(R,sunDir),0.),220.)*9.+pow(max(dot(R,sunDir),0.),1400.)*60.; float tw=step(.62,c.a)*.7+.5; vec3 col=mix(body,sky,F)+sunCol*sp*tw;
       float fn=(b.r-.5)*.30+(c.r-.5)*.26; float wv=sin(vS*19.-time*.95+(a.b-.5)*5.); float foam=smoothstep(.66,.98,wv*.5+.5+fn)*smoothstep(.60,.90,vS)*.75+smoothstep(.90,.985,vS+fn*.35+sin(time*.95)*.02); vec3 fc=mix(sky0,vec3(1.),.55)*(.30+.85*clamp(sunDir.y+.25,0.,1.)); fc=mix(fc,vec3(.20,.26,.40),night); col=mix(col,fc,clamp(foam,0.,1.)*.85);
       if(headK.x>.5){ vec3 L=headP-vW; float hd=dot(L,L); col+=headCol*vec3(.10,.12,.11)*(.5+(c.r-.4)*1.6)/(1.+hd*headK.y)*step(1.5,headK.x); } gl_FragColor=vec4(col,alpha*mix(.97,.72,smoothstep(.55,1.,vS))); if(idm>.5) gl_FragColor=vec4(11./16.,0.,0.,1.);
       #include <fog_fragment>
      }`});return Object.assign(o.uniforms,{idm:tt.idm,headP:tt.headP,headK:tt.headK,headCol:tt.headCol,time:tt.time,night:tt.night,noise:tt.noise,sunDir:tt.sunDir,sunCol:tt.sunCol,sky0:tt.sky0,sky1:tt.sky1}),o}Xt.shadowmap_pars_fragment=Xt.shadowmap_pars_fragment.replace("texture2D( depths, uv )","textureLod( depths, uv, 0. )");Xt.lights_fragment_begin=Xt.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*\)) : 1\.0;/,"if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= $1;");var we=(n,t,e)=>n+(t-n)*e,ne=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),He=(n,t,e)=>(e=ne((e-n)/(t-n)),e*e*(3-2*e)),he=(n=0,t=0,e=0)=>new U(n,t,e),wl=[{dpr:.7,msaa:0,sh:1024,ao:0,bloom:1,rays:0},{dpr:.85,msaa:2,sh:2048,ao:0,bloom:1,rays:0},{dpr:1,msaa:2,sh:2048,ao:1,bloom:1,rays:1},{dpr:1.5,msaa:4,sh:4096,ao:1,bloom:1,rays:1},{dpr:.86,msaa:2,sh:2048,ao:1,bloom:1,rays:1}],st={q:2,auto:!0,exposure:1,look:{bloom:.55,ao:1,aoR:1.1,rays:.5,haze:0,sat:1.08,vig:.28,fade:0,fadeCol:new bt("#f7ecd2"),warm:0},w:1,h:1,fps:60};st.Q=wl;var De,bs,Ki,bl,Vn=[],Ml,dn,kp=new Be;kp.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));var Tl=new Ee(kp),Uu=new ms,Bp=new Xi(-1,1,1,-1,0,1);Tl.frustumCulled=!1;Uu.add(Tl);var nr=(n,t)=>new Xs({glslVersion:Zs,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position,1.); }",fragmentShader:`precision highp float; in vec2 uv; out vec4 o; ${n}`}),Kn=()=>({value:null}),Ms=()=>({value:new Wt}),_s=(n,t)=>{Tl.material=n,De.setRenderTarget(t),De.render(Uu,Bp)},t_="uniform sampler2D tD; uniform vec4 P; /* near far tanX tanY */ float lin(float d){ return P.x*P.y/(P.y-d*(P.y-P.x)); } vec3 vp(vec2 u){ float z=lin(textureLod(tD,u,0.).r); return vec3((u*2.-1.)*P.zw*z,-z); }",Iu=nr(`${t_} uniform vec2 px; uniform float rad; uniform float t;
 void main(){ float d0=textureLod(tD,uv,0.).r; if(d0>.99999){ o=vec4(1.); return; } vec3 p=vp(uv); vec3 l=p-vp(uv-vec2(px.x,0.)),r=vp(uv+vec2(px.x,0.))-p,d=p-vp(uv-vec2(0.,px.y)),u=vp(uv+vec2(0.,px.y))-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u)); float R=rad*(1.+-p.z*.012); float rs=min(R/(-p.z*P.w*2.),.22); float phi=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float s=0.; const int N=11;
  for(int i=0;i<N;i++){ float a=(float(i)+.5)/float(N); float th=a*7.*6.2831+phi; vec2 q=uv+vec2(cos(th)*P.w/P.z,sin(th))*rs*a; vec3 v=vp(q)-p; float vv=dot(v,v),vn=dot(v,n)-.004*-p.z-.012; float f=max(R*R-vv,0.); s+=f*f*f*max(vn/(.02+vv),0.); }
  float R6=R*R*R; R6*=R6; float ao=max(0.,1.-s/R6*R*3.4/float(N)); o=vec4(ao,clamp(-p.z/400.,0.,1.),0.,1.); }`,{tD:Kn(),P:{value:new ue},px:Ms(),rad:{value:1},t:{value:0}}),er=nr("uniform sampler2D tA; uniform vec2 dir; void main(){ vec4 c=texture(tA,uv); float s=c.r,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture(tA,uv+dir*float(i)); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)*400./(1.+c.g*40.)); s+=q.r*k; w+=k; } o=vec4(s/w,c.g,0.,1.); }",{tA:Kn(),dir:Ms()}),ea=nr("uniform sampler2D tA; uniform vec2 px; uniform float ex; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=0;i<4;i++){ vec2 q=vec2(i&1,i>>1)*2.-1.; vec3 s=min(texture(tA,uv+q*px).rgb*ex,vec3(40.)); float k=1./(1.+max(s.r,max(s.g,s.b))); c+=s*k; w+=k; } c/=w; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,l); o=vec4(c,1.); }",{tA:Kn(),px:Ms(),ex:{value:1}}),_l=nr("uniform sampler2D tA; uniform vec2 px; void main(){ vec3 c=texture(tA,uv).rgb*4.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/8.,1.); }",{tA:Kn(),px:Ms()}),na=nr("uniform sampler2D tA; uniform sampler2D tB; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture(tA,uv+px*vec2(-1.,0.)).rgb*2.+texture(tA,uv+px*vec2(1.,0.)).rgb*2.+texture(tA,uv+px*vec2(0.,1.)).rgb*2.+texture(tA,uv+px*vec2(0.,-1.)).rgb*2.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/12.*k+texture(tB,uv).rgb,1.); }",{tA:Kn(),tB:Kn(),px:Ms(),k:{value:.85}}),ia=nr("uniform sampler2D tD; uniform sampler2D tA; uniform vec2 sun; uniform float asp; uniform float ex; void main(){ vec2 d=(sun-uv)/22.; vec2 u=uv+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); float s=0.,w=1.; for(int i=0;i<22;i++){ vec2 q=(u-sun)*vec2(asp,1.); float m=step(.99999,textureLod(tD,u,0.).r)*exp(-dot(q,q)*9.); s+=m*w; w*=.955; u+=d; } o=vec4(vec3(s/16.),1.); }",{tD:Kn(),tA:Kn(),sun:Ms(),asp:{value:1},ex:{value:1}}),Ji=nr(`uniform sampler2D tC,tAO,tB,tR,tD,noise; uniform float ex,kB,kA,kR,sat,vig,fade,time,haze,asp,warm; uniform vec3 fadeCol,rayCol; uniform vec2 near_; uniform vec2 res;
 vec3 tone(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o_=x<.08?x-6.25*x*x:.04; c-=o_; float p=max(c.r,max(c.g,c.b)); const float s=.70; if(p>=s){ float d=1.-s; float np=1.-d*d/(p+d-s); c*=np/p; float g=1.-1./(.12*(p-np)+1.); c=mix(c,vec3(np),g); } c=clamp(c,0.,1.); return mix(c,c*c*(3.-2.*c),.16); }
 void main(){ vec2 u=uv; float d=textureLod(tD,uv,0.).r; float z=near_.x*near_.y/(near_.y-d*(near_.y-near_.x)); if(haze>0.){ float k=haze*smoothstep(18.,110.,z)*(1.-smoothstep(.62,.8,uv.y))*step(d,.99999); u+=(texture(noise,uv*vec2(2.2*asp,3.4)+vec2(time*.02,-time*.16)).rg-.5)*.0075*k; }
  vec3 c=texture(tC,u).rgb; float ao=texture(tAO,u).r; ao=mix(1.,ao,kA*(1.-smoothstep(60.,220.,z))); c*=mix(vec3(.42,.36,.42),vec3(1.),ao); c*=ex; c+=texture(tB,u).rgb*kB; c+=texture(tR,u).r*kR*rayCol;
  float L=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(L),c,sat)); c=mix(c,c*vec3(1.08,1.,.86),warm); c=tone(c); vec2 q=(uv-.5)*vec2(min(asp,1.4),1.); c*=1.-vig*smoothstep(.12,.95,dot(q,q)*1.9); c=mix(c,fadeCol,fade); c=pow(c,vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; o=vec4(c,1.); }`,{tC:Kn(),tAO:Kn(),tB:Kn(),tR:Kn(),tD:Kn(),noise:tt.noise,ex:{value:1},kB:{value:0},kA:{value:0},kR:{value:0},sat:{value:1},vig:{value:0},fade:{value:0},time:tt.time,haze:{value:0},asp:{value:1},warm:{value:0},fadeCol:{value:new bt},rayCol:{value:new bt(1,.86,.6)},near_:Ms(),res:Ms()}),Op=new Bn(new Uint8Array([255,255,255,255]),1,1),Pu=new Bn(new Uint8Array([0,0,0,255]),1,1);Op.needsUpdate=Pu.needsUpdate=!0;function zp(n){De=new gl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),De.shadowMap.enabled=!0,De.shadowMap.type=gc,De.toneMapping=gi,De.outputColorSpace=zi,De.info.autoReset=!1,st.R=De,dn=st.cam=new on(50,1,.15,5e3);let t=+localStorage.getItem("trainer.q");if(localStorage.getItem("trainer.q")!==null&&t>=0&&t<4)st.q=t,st.auto=!1;else{let e=localStorage.getItem("trainer.lv");e!==null&&Lu.includes(+e)&&(st.q=Math.min(+e,4))}return Du(),addEventListener("resize",Du),De}function e_(n,t=!1){st.q=ne(n,0,4),st.auto=t;try{t?localStorage.removeItem("trainer.q"):localStorage.setItem("trainer.q",st.q)}catch{}Du(),st.stage?.fitShadow()}var Lu=[0,1,4,2,3],pe={n:0,t:0,bad:0,good:0,from:-1,f0:0,up:!1,lock:!1,hold:2};function sa(n=1.2){pe.hold=Math.max(pe.hold,n),pe.n=pe.t=0}function Vp(n){if(n>200)return sa();if(pe.hold>0){pe.hold-=n/1e3;return}if(pe.n++,pe.t+=n,pe.t<800)return;let t=st.fps=1e3*pe.n/pe.t;if(pe.n=pe.t=0,!st.auto||pe.lock)return;let e=Lu.indexOf(st.q),i=s=>{e_(Lu[s],!0);try{localStorage.setItem("trainer.lv",st.q)}catch{}sa(.8)};if(t>52){pe.bad=0,t>57&&!pe.up&&++pe.good>14&&(e<3||e<4&&devicePixelRatio>1)&&(pe.good=0,pe.up=!0,pe.from=-1,i(e+1));return}if(pe.good=0,!(++pe.bad<2)){if(pe.bad=0,pe.from<0)pe.from=e,pe.f0=t;else if(pe.from-e>=2&&t<pe.f0*1.08)return pe.lock=!0,i(pe.from);e>0&&i(Math.max(0,e-(t<34?2:1)))}}function Du(){let n=innerWidth,t=innerHeight,e=wl[st.q],i=n*t,s=Math.min(devicePixelRatio||1,e.dpr);e.dpr<1&&(s=e.dpr*Math.min(1.5,devicePixelRatio||1));let r=[1e6,14e5,155e4,37e5,13e5][st.q];s=Math.min(s,Math.sqrt(r/i)),st.w=n,st.h=t,De.setPixelRatio(s),De.setSize(n,t,!1);let o=Math.max(2,Math.round(n*s)),a=Math.max(2,Math.round(t*s));st.W=o,st.H=a;for(let f of[bs,Ki,bl,Ml,...Vn])f?.dispose();let c={type:xi,depthBuffer:!1,minFilter:Ve,magFilter:Ve};bs=new Ye(o,a,{...c,depthBuffer:!0,samples:e.msaa,depthTexture:new Gi(o,a,si)}),bs.depthTexture.minFilter=bs.depthTexture.magFilter=je,Ki=new Ye(o>>1,a>>1,{...c,type:On}),bl=Ki.clone(),Ml=new Ye(o>>2,a>>2,{...c,type:On}),Vn=[];let l=o>>1,u=a>>1;for(let f=0;f<6&&u>6;f++)Vn.push(new Ye(l,u,c),f?new Ye(l,u,c):null),l>>=1,u>>=1;dn.aspect=n/t,st.portrait=n/t<.8,st.onResize?.()}var Zi=he(),Up=!1,Np=null;function Al(n,t=null){if(st.mute)return;let e=wl[st.q],i=st.look;dn.updateMatrixWorld(),De.info.reset(),n.pre?.(),De.shadowMap.autoUpdate=(Up=!Up)||n!==Np||!n.sun.shadow.map,Np=n,De.setRenderTarget(bs),De.clear(),De.render(n.scene,dn);let s=Math.tan(dn.fov*Math.PI/360)/dn.zoom,r=s*dn.aspect,o=bs.depthTexture;if(Ji.uniforms.tAO.value=Op,Ji.uniforms.tB.value=Pu,Ji.uniforms.tR.value=Pu,e.ao&&i.ao>.01&&tt.night.value<.5){let l=Iu.uniforms;l.tD.value=o,l.P.value.set(dn.near,dn.far,r,s),l.px.value.set(1/st.W,1/st.H),l.rad.value=i.aoR,_s(Iu,Ki),er.uniforms.tA.value=Ki.texture,er.uniforms.dir.value.set(1.2/Ki.width,0),_s(er,bl),er.uniforms.tA.value=bl.texture,er.uniforms.dir.value.set(0,1.2/Ki.height),_s(er,Ki),Ji.uniforms.tAO.value=Ki.texture}if(e.bloom){ea.uniforms.tA.value=bs.texture,ea.uniforms.px.value.set(.5/st.W,.5/st.H),ea.uniforms.ex.value=st.exposure,_s(ea,Vn[0]);let l=Vn.length/2;for(let f=1;f<l;f++){let h=Vn[(f-1)*2];_l.uniforms.tA.value=h.texture,_l.uniforms.px.value.set(1/h.width,1/h.height),_s(_l,Vn[f*2])}let u=Vn[(l-1)*2];for(let f=l-2;f>=0;f--){let h=f?Vn[f*2+1]:st._b0&&st._b0.width===Vn[0].width&&st._b0.height===Vn[0].height?st._b0:(st._b0?.dispose(),st._b0=new Ye(Vn[0].width,Vn[0].height,{type:xi,depthBuffer:!1,minFilter:Ve,magFilter:Ve}));na.uniforms.tA.value=u.texture,na.uniforms.tB.value=Vn[f*2].texture,na.uniforms.px.value.set(1/u.width,1/u.height),_s(na,h),u=h}Ji.uniforms.tB.value=u.texture}let a=0;if(e.rays&&i.rays>.01&&n.sunVisible!==!1){Zi.copy(tt.sunDir.value).multiplyScalar(1e3).add(dn.position);let l=Zi.clone().applyMatrix4(dn.matrixWorldInverse).z;if(Zi.project(dn),l<0&&Math.abs(Zi.x)<1.6&&Math.abs(Zi.y)<1.6){let u=Math.max(Math.abs(Zi.x),Math.abs(Zi.y));a=i.rays*He(1.6,.95,u),ia.uniforms.tD.value=o,ia.uniforms.sun.value.set(Zi.x*.5+.5,Zi.y*.5+.5),ia.uniforms.asp.value=dn.aspect,_s(ia,Ml),Ji.uniforms.tR.value=Ml.texture}}let c=Ji.uniforms;c.tC.value=bs.texture,c.tD.value=o,c.ex.value=st.exposure,c.kB.value=i.bloom*.32,c.kA.value=i.ao,c.kR.value=a,c.sat.value=i.sat,c.vig.value=i.vig,c.fade.value=i.fade,c.fadeCol.value.copy(i.fadeCol),c.haze.value=i.haze,c.asp.value=dn.aspect,c.warm.value=i.warm,c.near_.value.set(dn.near,dn.far),c.rayCol.value.copy(tt.sunCol.value).multiplyScalar(1.1),_s(Ji,t),De.setRenderTarget(null)}var Fp=!1,n_=n=>new Promise(t=>setTimeout(t,n));st.prep=async n=>{if(!Fp){Fp=!0;for(let t of[Iu,er,ea,_l,na,ia,Ji])Tl.material=t,De.compile(Uu,Bp)}for(let t of n.tries||[()=>{}]){let e=t(),i=[...De.compile(n.scene,dn)];e?.();for(let s=0;s<400&&i.some(r=>De.properties.get(r).currentProgram?.isReady()===!1);s++)await n_(15)}};var i_=()=>new cn({side:un,depthWrite:!1,fog:!1,uniforms:{sky0:tt.sky0,sky1:tt.sky1,sunDir:tt.sunDir,sunCol:tt.sunCol,noise:tt.noise,time:tt.time,night:tt.night,moonDir:tt.moonDir,cloud:{value:.5},disc:{value:1},size:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 sky0,sky1,sunDir,sunCol; uniform sampler2D noise; uniform float time,cloud,disc,night,size; uniform vec3 moonDir; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 mid=mix(sky1,mix(vec3(.62,.83,.98),sky0,.35),.52*(1.-night)); vec3 c=mix(sky0,mid,smoothstep(0.,.26,y)); c=mix(c,sky1,smoothstep(.12,.62,y)); c=mix(c,sky1*.62,smoothstep(.5,1.,y)*.7); float s=max(dot(d,sunDir),0.);
   vec2 q=d.xz/(d.y+.16); float n=texture2D(noise,q*vec2(.055,.16)+vec2(time*.0006,0.)).r*.6+texture2D(noise,q*vec2(.15,.5)+.3).b*.4; float cl=smoothstep(.50,.80,n)*smoothstep(.015,.22,d.y)*cloud; c=mix(c,mix(sky0*1.05,sunCol,.35)*1.08,cl*.62);
   c+=sunCol*(pow(s,6.)*.10+pow(s,48.)*.26+pow(s,420.)*1.1)*(.6+.4*disc); float w0=.00045*size; c+=sunCol*smoothstep(1.-w0,1.-w0*.45,s)*46.*disc;
   if(night>.01){ vec2 g=vec2(atan(d.z,d.x)*46.,asin(clamp(d.y,-1.,1.))*52.); vec2 id=floor(g),f=fract(g)-.5; float r=hs(id); vec2 o=(vec2(hs(id+3.),hs(id+7.))-.5)*.7; float st=smoothstep(.055,.0,length(f-o))*step(.62,r)*(.35+.65*hs(id+11.))*(.7+.3*sin(time*(1.+r*3.)+r*40.)); c+=vec3(.9,.95,1.)*st*night*smoothstep(.02,.25,d.y)*(1.-cl)*1.3; float m=dot(d,moonDir); c+=vec3(.86,.92,1.)*(smoothstep(.99955,.99968,m)*3.2+pow(max(m,0.),900.)*.35+pow(max(m,0.),40.)*.10)*night; }
   gl_FragColor=vec4(c,1.); }`}),yl=[[0,"#ffa95c","#3a7ec4","#ffa851",3.1,.9,.1,1.28],[14,"#ffd08f","#2a80d0","#ffc079",4.2,1.05,.14,1.16],[32,"#fff0c9","#1c78d2","#ffdfae",4.4,1.3,.18,1.02],[60,"#f7f6ea","#1468c6","#fff0d4",4.4,1.6,.24,.92],[90,"#f8f5e6","#0c57b4","#fff6e2",4.4,2,.34,.86]].map(n=>[n[0],new bt(n[1]),new bt(n[2]),new bt(n[3]),...n.slice(4)]),Sl=class{constructor({fog:t=.0026,shadow:e=46,focus:i=[0,0,0],hemi:s=["#a9c6ff","#e9b982"],hemiK:r=1,cloud:o=.55,tint:a=null}={}){let c=this.scene=new ms;c.fog=new Lo("#fff",t),this.fogBase=t,this.sun=new Ho("#fff",3),this.sun.castShadow=!0,c.add(this.sun,this.sun.target),this.hemi=new Vo(s[0],s[1],1),this.fill=new Go("#b9cdf5",0),c.add(this.hemi,this.fill),this.hemiK=r,this.sR=e,this.focus=he(...i),this.tint=a,this.sky=new Ee(new Oo(1,48,24),i_()),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.sky.material.uniforms.cloud.value=o,c.add(this.sky),this.dir=he(0,1,0),this.fitShadow(),this.ups=[]}fitShadow(){let t=this.sun.shadow,e=this.sR,i=t.camera,s=wl[st.q].sh;t.mapSize.x!==s&&(t.mapSize.set(s,s),t.map?.dispose(),t.map=null),i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=420,i.updateProjectionMatrix(),t.bias=-25e-5,t.normalBias=e/s*2.2,t.radius=1.6}setSun(t){this.dir.copy(t).normalize()}light(){if(this.lightFn)return this.lightFn();let t=this.dir;tt.sunDir.value.copy(t);let e=Math.asin(ne(t.y,-1,1))*57.2958,i=0;for(;i<yl.length-2&&e>yl[i+1][0];)i++;let s=yl[i],r=yl[i+1],o=ne((e-s[0])/(r[0]-s[0]));tt.sky0.value.lerpColors(s[1],r[1],o),tt.sky1.value.lerpColors(s[2],r[2],o),this.tint&&(tt.sky0.value.lerp(this.tint[0],this.tint[2]),tt.sky1.value.lerp(this.tint[1],this.tint[2])),tt.sunCol.value.lerpColors(s[3],r[3],o),this.sun.color.copy(tt.sunCol.value),this.sun.intensity=we(s[4],r[4],o)*(this.sunK??1),this.hemi.intensity=we(s[5],r[5],o)*this.hemiK,this.fill.intensity=we(s[6],r[6],o)*(this.fillK??1),st.exposure=we(s[7],r[7],o)*(this.exK??1),this.scene.fog.color.copy(tt.sky0.value),this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).addScaledVector(t,200)}on(t){return this.ups.push(t),t}update(t,e){for(let i of this.ups)i(t,e)}};st.stats=()=>({calls:De.info.render.calls,tris:De.info.render.triangles,geos:De.info.memory.geometries});var Hp=Math.PI/180;var Gp=matchMedia("(prefers-reduced-motion: reduce)").matches;var vi=(n,t,e,i)=>we(n,t,1-Math.exp(-e*i)),Wp=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var Kr=he(),jr=he(),El=he(),s_=he(0,1,0),Cl=class{constructor(t){this.cam=t,this.pos=he(0,3,10),this.look=he(),this.fov=50,this.yaw=0,this.pitch=.3,this.dist=6.2,this.mode="free",this.boxes=[],this.t=1,this.dur=1,this.shake=0,this.dyaw=0,this.dpitch=0,this.roll=0}shot(t,e=1.6,i=Wp){return this.f=t,this.mode="shot",this._go(e,i),new Promise(s=>{this.done?.(),this.done=s})}follow(t,e=1.2,i=Wp){this.get=t,this.mode="follow",this._go(e,i)}_go(t,e){this.p0=this.pos.clone(),this.l0=this.look.clone(),this.f0=this.fov,this.t=0,this.dur=Math.max(.001,Gp?Math.min(t,.8):t),this.e=e}cut(){this.t=1,this.tick(0)}want(){if(this.mode==="follow"){let t=this.get(),e=st.portrait;jr.copy(t),jr.y+=e?1.7:1.55;let i=Math.cos(this.pitch),s=this.dist*(e?1.25:1);El.set(Math.sin(this.yaw)*i,Math.sin(this.pitch),Math.cos(this.yaw)*i);let r=this.clip(jr,El,s);Kr.copy(jr).addScaledVector(El,r);let o=(this.floor?.(Kr.x,Kr.z)??0)+.5;return Kr.y<o&&(Kr.y=o),jr.addScaledVector(El,-1.5),{p:Kr,l:jr,f:50}}return this.f()}clip(t,e,i){let s=i;for(let r of this.boxes){let o=0,a=s;for(let c of["x","y","z"]){let l=1/(e[c]||1e-9),u=(r.min[c]-.25-t[c])*l,f=(r.max[c]+.25-t[c])*l;if(u>f&&([u,f]=[f,u]),o=Math.max(o,u),a=Math.min(a,f),o>a)break}o<=a&&o>.01&&(s=Math.min(s,o))}return this.kd=this.kd===void 0||s<this.kd?s:we(this.kd,s,.06),Math.max(1.2,this.kd)}tick(t){let e=this.f||this.get?this.want():{p:this.pos,l:this.look,f:this.fov};if(this.t<1){this.t=Math.min(1,this.t+t/this.dur);let c=this.e(this.t);if(this.pos.lerpVectors(this.p0,e.p,c),this.look.lerpVectors(this.l0,e.l,c),this.fov=we(this.f0,e.f||50,c),this.t>=1){let l=this.done;this.done=null,l?.()}}else{let c=this.mode==="follow"?9:e.k||14;if(this.pos.lerp(e.p,t?1-Math.exp(-c*t):1),this.look.lerp(e.l,t?1-Math.exp(-c*t):1),this.fov=t?vi(this.fov,e.f||50,6,t):e.f||50,this.done){let l=this.done;this.done=null,l()}}let i=this.cam;if(i.position.copy(this.pos),this.shake>.001&&!Gp){let c=this.shake;i.position.x+=(Math.random()-.5)*c,i.position.y+=(Math.random()-.5)*c,this.shake*=Math.exp(-7*t)}i.up.copy(e.up||s_),i.lookAt(this.look);let s=i.aspect,r=Math.tan(this.fov*Hp/2),o=1.55,a=r;s<o&&(a=we(r,r*o/s,e.keep??.62)),i.fov=Math.min(e.maxf||86,Math.atan(a)*2/Hp),i.updateProjectionMatrix()}};var Ln={keys:new Set,stack:[],ray:new Wo,v:new Wt,axis:{x:0,y:0}};function Xp(n){let t=null,e=0,i=0,s=0,r=0,o=0,a=0,c=null,l=()=>Ln.stack.at(-1)||{},u=h=>(Ln.v.set(h.clientX/innerWidth*2-1,1-h.clientY/innerHeight*2),{x:h.clientX,y:h.clientY,dx:h.clientX-s,dy:h.clientY-r,touch:h.pointerType==="touch"});n.addEventListener("pointerdown",h=>{if(t!==null){if(h.pointerId!==t)return;f(h)}t=h.pointerId;try{n.setPointerCapture(t)}catch{}s=e=h.clientX,r=i=h.clientY,o=0,a=performance.now();let p=l();c=p.down?.(u(h))?p:null,Ln.any?.()}),n.addEventListener("pointermove",h=>{let p=u(h);if(t===null){l().hover?.(p);return}h.pointerId===t&&(o=Math.max(o,Math.hypot(h.clientX-e,h.clientY-i)),c?c.drag?.(p):o>(p.touch?9:4)&&l().orbit?.(p),s=h.clientX,r=h.clientY)});let f=h=>{if(h.pointerId!==t)return;let p=u(h);t=null;let g=l();c?(c.up?.(p,o),c=null):o<9&&performance.now()-a<600&&h.type==="pointerup"&&g.tap?.(p)};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),addEventListener("blur",()=>{if(t!==null){t=null;let h=c;c=null,h?.up?.({x:s,y:r,dx:0,dy:0},o)}}),n.addEventListener("contextmenu",h=>h.preventDefault()),n.addEventListener("wheel",h=>{h.preventDefault(),l().wheel?.(h.deltaY)},{passive:!1}),addEventListener("keydown",h=>{if(h.ctrlKey||h.metaKey||h.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||""))return;let p=h.key.length===1?h.key.toLowerCase():h.key;if(Ln.any?.(),!h.repeat&&(Ln.keys.add(p),Ln.onKey?.(p,h)===!0))return h.preventDefault();["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(h.key)&&document.activeElement?.tagName!=="BUTTON"&&h.preventDefault()}),addEventListener("keyup",h=>Ln.keys.delete(h.key.length===1?h.key.toLowerCase():h.key)),addEventListener("blur",()=>Ln.keys.clear())}var qp=n=>(Ln.stack.push(n),n),Yp=n=>{let t=Ln.stack.indexOf(n);t>=0&&Ln.stack.splice(t,1)};var CS=new ni;var RS=he(0,1,0);var ut={plain:0,ashlar:1,brick:2,pave:3,wood:4,sand:5,drum:6,leaf:7,tile:8,cloth:9,metal:10,marble:11,mosaic:12,scroll:13,granite:14,plankZ:15,plankX:16,rock:17,scale:18,thatch:19,sheet:20,road:21,soil:22,conc:23,bark:24},Pl=7,Y=(n=1,t)=>{Pl=Pl*16807%2147483647;let e=(Pl-1)/2147483646;return t===void 0?e*n:n+e*(t-n)},Zp=n=>{Pl=n},ir=n=>n[Math.floor(Y()*n.length)],Hn=(n,t,e)=>new U(n,t,e),ra=Math.PI*2,oa=Hn(),Rl=Hn(),Il=Hn(),Qr=Hn(),r_=Hn(),$p=new zt,$e=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.m=new zt,this.st=[],this.col=new bt(1,1,1),this.pat=0,this.wind=0,this.glow=0,this.vary=.035,this.flip=!1}at(t=0,e=0,i=0,s=0,r=0,o=0,a=1){return this.st.push(this.m.clone()),$p.compose(Hn(t,e,i),new an().setFromEuler(new _n(r,s,o,"YXZ")),typeof a=="number"?Hn(a,a,a):Hn(...a)),this.m.multiply($p),this}end(){return this.m=this.st.pop(),this}in(t,e){return this.at(...t),e(this),this.end()}ink(t,e=0,{wind:i=0,glow:s=0,vary:r=.035}={}){return this.col=new bt(t),this.pat=e,this.wind=i,this.glow=s,this.vary=r,this}_v(t,e,i,s,r){let o=this.vcf?this.vcf(t):this.col;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(o.r*i,o.g*i,o.b*i),this.a.push(this.pat,r??this.wind,s,this.glow)}tri(t,e,i,s,r,o){oa.set(...t).applyMatrix4(this.m),Rl.set(...e).applyMatrix4(this.m),Il.set(...i).applyMatrix4(this.m),Qr.copy(Rl).sub(oa).cross(r_.copy(Il).sub(oa));let a=Qr.length();if(a<1e-9)return this;Qr.divideScalar(a);let c=o??1+(Y()-.5)*2*this.vary,l=Y();if(s){let u=s.map(f=>Hn(...f).transformDirection(this.m));this._v(oa,u[0],c,l,r?.[0]),this._v(Rl,u[1],c,l,r?.[1]),this._v(Il,u[2],c,l,r?.[2])}else this._v(oa,Qr,c,l,r?.[0]),this._v(Rl,Qr,c,l,r?.[1]),this._v(Il,Qr,c,l,r?.[2]);return this}quad(t,e,i,s,r,o){let a=1+(Y()-.5)*2*this.vary;return this.tri(t,e,i,r&&[r[0],r[1],r[2]],o&&[o[0],o[1],o[2]],a),this.tri(t,i,s,r&&[r[0],r[2],r[3]],o&&[o[0],o[2],o[3]],a)}box(t,e,i,{x:s=0,y:r=0,z:o=0,tx:a=0,tz:c=0,b:l=0,top:u=!0,bottom:f=!1}={}){let h=t/2,p=i/2,g=h-a,x=p-c;if(l)return this._bev(h,p,g,x,e,s,r,o,Math.min(l,e/3,h/2,p/2),f);let m=[[-h,0,p],[h,0,p],[h,0,-p],[-h,0,-p],[-g,e,x],[g,e,x],[g,e,-x],[-g,e,-x]].map(d=>[d[0]+s,d[1]+r,d[2]+o]);return this.quad(m[0],m[1],m[5],m[4]).quad(m[1],m[2],m[6],m[5]).quad(m[2],m[3],m[7],m[6]).quad(m[3],m[0],m[4],m[7]),u&&this.quad(m[4],m[5],m[6],m[7]),f&&this.quad(m[3],m[2],m[1],m[0]),this}_bev(t,e,i,s,r,o,a,c,l,u){let f=(x,m,d,v)=>[[-x+v,d,m],[x-v,d,m],[x,d,m-v],[x,d,-m+v],[x-v,d,-m],[-x+v,d,-m],[-x,d,-m+v],[-x,d,m-v]].map(y=>[y[0]+o,y[1]+0,y[2]+c]),h=f(t,e,a,l),p=f(i,s,a+r-l,l),g=f(i-l,s-l,a+r,l*.6);for(let x=0;x<8;x++){let m=(x+1)%8;this.quad(h[x],h[m],p[m],p[x]).quad(p[x],p[m],g[m],g[x])}return this.poly(g),u&&this.poly([...h].reverse()),this}poly(t){for(let e=1;e<t.length-1;e++)this.tri(t[0],t[e],t[e+1],null,null,1);return this}cyl(t,e,i,s=12,{x:r=0,y:o=0,z:a=0,cap:c=!0,bottom:l=!1,smooth:u=!1,flute:f=0,a0:h=0}={}){return this.lathe([[t,o],[e,o+i]],s,{x:r,z:a,cap:c,bottom:l,smooth:u,flute:f,a0:h})}lathe(t,e=12,{x:i=0,z:s=0,cap:r=!1,bottom:o=!1,smooth:a=!1,flute:c=0,a0:l=0,inside:u=!1}={}){let f=(p,g,x)=>{let m=l+x/e*ra,d=c&&x%2?1-c:1;return[i+Math.cos(m)*p*d,g,s-Math.sin(m)*p*d]},h=p=>{let g=l+p/e*ra;return[Math.cos(g),0,-Math.sin(g)]};for(let p=0;p<t.length-1;p++){let[g,x,m]=t[p],[d,v]=t[p+1];m&&(this.col=new bt(m));let y=(g-d)/Math.max(1e-6,Math.hypot(v-x,g-d)),_=M=>{let S=h(M),A=Math.sqrt(Math.max(0,1-y*y));return[S[0]*A,y,S[2]*A]};for(let M=0;M<e;M++){let S=f(g,x,M),A=f(g,x,M+1),C=f(d,v,M+1),b=f(d,v,M);u?this.quad(A,S,b,C):this.quad(S,A,C,b,a?[_(M),_(M+1),_(M+1),_(M)]:null)}}if(r){let[p,g]=t.at(-1);if(p>.001)for(let x=0;x<e;x++)this.tri([i,g,s],f(p,g,x),f(p,g,x+1),null,null,1)}if(o){let[p,g]=t[0];for(let x=0;x<e;x++)this.tri([i,g,s],f(p,g,x+1),f(p,g,x),null,null,1)}return this}ball(t,e=10,i=7,{x:s=0,y:r=0,z:o=0,sx:a=1,sy:c=1,sz:l=1,smooth:u=!1,from:f=0,to:h=1}={}){let p=(x,m)=>{let d=x/e*ra,v=(f+(h-f)*m/i)*Math.PI;return[s+Math.sin(v)*Math.cos(d)*t*a,r-Math.cos(v)*t*c,o-Math.sin(v)*Math.sin(d)*t*l]},g=(x,m)=>{let d=x/e*ra,v=(f+(h-f)*m/i)*Math.PI;return[Math.sin(v)*Math.cos(d)/a,-Math.cos(v)/c,-Math.sin(v)*Math.sin(d)/l]};for(let x=0;x<i;x++)for(let m=0;m<e;m++)this.quad(p(m,x),p(m+1,x),p(m+1,x+1),p(m,x+1),u?[g(m,x),g(m+1,x),g(m+1,x+1),g(m,x+1)]:null);return this}tube(t,e,i=6,{cap:s=!0,wind:r}={}){let o=t.map(h=>Hn(...h)),a=o.length,c=[],l=Hn(0,1,0);for(let h=0;h<a;h++){let p=o[Math.min(a-1,h+1)].clone().sub(o[Math.max(0,h-1)]).normalize();Math.abs(p.dot(l))>.95&&(l=Math.abs(p.x)<.9?Hn(1,0,0):Hn(0,0,1));let g=p.clone().cross(l).normalize(),x=g.clone().cross(p).normalize();l=x,c.push([g,x])}let u=h=>Array.isArray(e)?e[h]:e,f=(h,p)=>{let g=p/i*ra,[x,m]=c[h],d=u(h);return o[h].clone().addScaledVector(x,Math.cos(g)*d).addScaledVector(m,Math.sin(g)*d).toArray()};for(let h=0;h<a-1;h++)for(let p=0;p<i;p++)this.quad(f(h,p+1),f(h,p),f(h+1,p),f(h+1,p+1),null,r&&[r[h],r[h],r[h+1],r[h+1]]);if(s)for(let[h,p]of[[0,1],[a-1,-1]])for(let g=0;g<i;g++)p>0?this.tri(o[h].toArray(),f(h,g),f(h,g+1)):this.tri(o[h].toArray(),f(h,g+1),f(h,g));return this}prism(t,e,{z:i=0,caps:s=!0}={}){let r=t.length,o=t.map(c=>[c[0],c[1],i+e/2]),a=t.map(c=>[c[0],c[1],i-e/2]);for(let c=0;c<r;c++){let l=(c+1)%r;this.quad(a[c],a[l],o[l],o[c])}if(s)for(let c of Bo.triangulateShape(t.map(l=>new Wt(l[0],l[1])),[]))this.tri(o[c[0]],o[c[1]],o[c[2]],null,null,1),this.tri(a[c[2]],a[c[1]],a[c[0]],null,null,1);return this}grid(t,e,i,s,r,{x:o=0,z:a=0,smooth:c=!1,colf:l,vcf:u}={}){this.vcf=u;let f=(g,x)=>{let m=o-t/2+t*g/i,d=a-e/2+e*x/s;return[m,r(m,d),d]},h=.5,p=(g,x)=>{let m=f(g,x),d=r(m[0]+h,m[2])-r(m[0]-h,m[2]),v=r(m[0],m[2]+h)-r(m[0],m[2]-h),y=Hn(-d,2*h,-v).normalize();return[y.x,y.y,y.z]};for(let g=0;g<s;g++)for(let x=0;x<i;x++){let m=f(x,g+1),d=f(x+1,g+1),v=f(x+1,g),y=f(x,g);if(l){let _=l((m[0]+v[0])/2,(m[2]+v[2])/2,(m[1]+v[1])/2);if(!_)continue;this.col=new bt(_)}this.quad(m,d,v,y,c?[p(x,g+1),p(x+1,g+1),p(x+1,g),p(x,g)]:null)}return this.vcf=null,this}build(){let t=new Be;return t.setAttribute("position",new Se(this.p,3)),t.setAttribute("normal",new Se(this.n,3)),t.setAttribute("color",new Se(this.c,3)),t.setAttribute("aux",new Se(this.a,4)),t.computeBoundingSphere(),this.p=this.n=this.c=this.a=null,t}tiles(){let t=new Map,{p:e,n:i,c:s,a:r}=this,o=e.length/9;for(let a=0;a<o;a++){let c=a*9,l=(e[c]+e[c+3]+e[c+6])/3,u=(e[c+2]+e[c+5]+e[c+8])/3,f=Math.max(Math.abs(l),Math.abs(u)),h=f<72?24:f<288?96:384,p=h+","+Math.floor(l/h)+","+Math.floor(u/h);t.get(p)?.push(a)??t.set(p,[a])}return this.p=this.n=this.c=this.a=null,[...t.values()].map(a=>{let c=new Be,l=(u,f,h)=>{let p=h*3,g=new Float32Array(a.length*p);for(let x=0;x<a.length;x++)for(let m=0,d=a[x]*p;m<p;m++)g[x*p+m]=f[d+m];c.setAttribute(u,new Me(g,h))};return l("position",e,3),l("normal",i,3),l("color",s,3),l("aux",r,4),c.computeBoundingSphere(),c.boundingSphere.radius+=.6,c})}get tris(){return this.p.length/9}};var Jp=Math.PI*2,ai=Math.sin,ji=Math.cos,Ss=256,yi=4,Nu=2;function o_(){let n=document.createElement("canvas");n.width=Ss*yi,n.height=Ss*Nu;let t=n.getContext("2d",{willReadFrequently:!0}),e=99,i=(h=1,p)=>{e=e*16807%2147483647;let g=e/2147483647;return p===void 0?g*h:h+g*(p-h)},s=(h,p)=>{t.save(),t.beginPath(),t.rect(h%yi*Ss,(h/yi|0)*Ss,Ss,Ss),t.clip(),t.translate(h%yi*Ss,(h/yi|0)*Ss),p(),t.restore()},r=(h,p,g)=>`hsl(${h},${p}%,${g}%)`,o=(h,p,g,x,m,d,v,y=0)=>{t.save(),t.translate(h,p),t.rotate(g),t.fillStyle=d,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(x*.5,-m+y,x,y*1.6),t.quadraticCurveTo(x*.5,m+y,0,0),t.fill(),v&&(t.strokeStyle=v,t.lineWidth=1,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(x*.5,y,x*.95,y*1.5),t.stroke()),t.restore()};s(0,()=>{for(let h=0;h<9;h++){let p=-Math.PI/2+i(-1.25,1.25),g=i(70,118),x=128+i(-20,20),m=150+i(-10,60);t.strokeStyle="#4b3b24",t.lineWidth=2;for(let d=0;d<11;d++){let v=p+ai(d*.5+h)*.22;x+=ji(v)*g/11,m+=ai(v)*g/11;for(let y of[-1,1])o(x,m,v+y*i(.5,1.1),i(26,44),i(3.4,5.4),r(i(74,100),i(24,38),i(20,38)),d%3?null:"rgba(210,220,150,.35)",y*i(2,7))}}}),s(1,()=>{for(let h=0;h<8;h++){let p=i(60,196),g=i(30,150),x=i(.4,2.7);for(let m=0;m<6;m++){let d=x+i(-.8,.8);o(p,g,d,i(58,96),i(5,8),r(i(74,100),i(34,52),i(28,48)),"rgba(230,235,170,.4)",i(-5,5)),p+=i(-12,12),g+=i(4,14)}}}),s(2,()=>{for(let[h,p]of[[-1.57,205],[-1.05,165],[-2.1,165],[-.62,120],[-2.52,120]]){let g=128,x=250,m=26;for(let d=0;d<m;d++){let v=h+(h+1.57)*d/m*.8;g+=ji(v)*p/m,x+=ai(v)*p/m;let y=Math.pow(ai(Math.PI*(d+2)/(m+3)),.7)*34;for(let _ of[-1,1])o(g,x,v+_*1.25,y,4.4,r(i(80,102),i(26,40),i(20,34)))}}}),s(3,()=>{for(let h=0;h<74;h++){let p=128+i(-66,66),g=i(110,238),x=(p-128)*i(.4,1.3)+i(-26,26),m=i(1.8,3.8);t.fillStyle=r(i(60,92),i(20,36),i(22,46)),t.beginPath(),t.moveTo(p-m,256),t.quadraticCurveTo(p-m*.6+x*.25,256-g*.6,p+x,256-g),t.quadraticCurveTo(p+m+x*.25,256-g*.55,p+m,256),t.fill()}}),s(4,()=>{for(let h=0;h<34;h++){let p=i(Jp),g=Math.sqrt(i())*86,x=128+ji(p)*g,m=132+ai(p)*g;o(x,m,p+i(-.7,.7),i(34,56),i(11,17),r(i(82,106),i(24,38),i(18,36)),"rgba(215,225,170,.35)")}}),s(5,()=>{for(let h=0;h<40;h++)o(i(30,226),i(30,226),i(Jp),i(26,50),i(5,9),r(i(22,44),i(30,55),i(22,46)),"rgba(60,34,16,.5)",i(-6,6))}),s(6,()=>{for(let h=0;h<40;h++){let p=h/40,g=250-p*240,x=Math.pow(ai(Math.PI*Math.min(1,p*.92+.08)),.55)*122;for(let m of[-1,1])o(128,g,m>0?-.55+i(-.05,.05):Math.PI+.55+i(-.05,.05),x,3.6,r(i(82,100),i(34,48),i(26,42)),null,m*5)}t.strokeStyle="#8f9a4e",t.lineWidth=5,t.beginPath(),t.moveTo(128,256),t.lineTo(128,12),t.stroke()}),s(7,()=>{for(let h=0;h<24;h++){let p=-1.57+i(-1,1),g=i(100,220),x=128+i(-18,18),m=254;t.strokeStyle=r(i(40,60),24,i(34,56)),t.lineWidth=i(1.4,2.6),t.beginPath(),t.moveTo(x,m),t.quadraticCurveTo(x+ji(p)*g*.4,m+ai(p)*g*.7,x+ji(p)*g,m+ai(p)*g*.86),t.stroke(),o(x+ji(p)*g*.93,m+ai(p)*g*.82,p+.5,44,5,r(i(42,58),30,i(54,70)))}});let a=n.width,c=n.height,l=t.getImageData(0,0,a,c),u=l.data;for(let h=0;h<24;h++){let p=new Uint8ClampedArray(u),g=0;for(let x=0;x<c;x++)for(let m=0;m<a;m++){let d=(x*a+m)*4;if(p[d+3]||p[d]|p[d+1]|p[d+2])continue;let v=0,y=0,_=0,M=0;for(let[S,A]of[[-1,0],[1,0],[0,-1],[0,1]]){let C=m+S,b=x+A;if(C<0||b<0||C>=a||b>=c)continue;let w=(b*a+C)*4;p[w]|p[w+1]|p[w+2]&&(v+=p[w],y+=p[w+1],_+=p[w+2],M++)}M?(u[d]=v/M,u[d+1]=y/M,u[d+2]=_/M):g++}if(!g)break}let f=new Bn(new Uint8Array(u.buffer),a,c);return f.colorSpace=Cn,f.flipY=!1,f.minFilter=ii,f.magFilter=Ve,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,f}var Kp,jp=()=>Kp||(Kp=o_()),Qp="attribute vec4 aux; uniform float time,wind; varying vec4 vAux; varying vec3 vW,vWN; vec3 windy(vec3 p,vec3 w){ float t=time; return p+vec3(sin(t*1.3+w.x*.35+w.z*.21)*.6+sin(t*2.9+w.x*1.1+w.y*.8)*.25,sin(t*1.9+w.x*.7-w.z*.6)*.3,cos(t*1.1+w.z*.4)*.5+sin(t*3.3+w.z*1.3)*.2)*aux.y*wind; }",tm=`#include <begin_vertex>
 vec4 w0=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 w0=instanceMatrix*w0;
 #endif
 transformed=windy(transformed,(modelMatrix*w0).xyz);`,a_=jo.replace("max(dot(n,-l),0.)","abs(dot(n,l))").replace("max(dot(n,L/sqrt(d2)),0.)","abs(dot(n,L))/sqrt(d2)"),aa,ca;function Ll(){return aa||(aa=new mi({map:jp(),vertexColors:!0,side:fn,alphaToCoverage:!0}),aa.onBeforeCompile=n=>{Qo(n),Object.assign(n.uniforms,{time:tt.time,wind:tt.wind,sunDir:tt.sunDir,sunCol:tt.sunCol,night:tt.night}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Qp).replace("#include <begin_vertex>",tm).replace("#include <fog_vertex>",`#include <fog_vertex>
   { vec4 ww=vec4(transformed,1.); vec3 nn=objectNormal;
   #ifdef USE_INSTANCING
   ww=instanceMatrix*ww; nn=mat3(instanceMatrix)*nn;
   #endif
   vW=(modelMatrix*ww).xyz; vWN=normalize(nn); vAux=aux; }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vAux; varying vec3 vW,vWN; uniform vec3 sunDir,sunCol; uniform float night;
${a_}`).replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv); float al=tx.a; al=(al-.42)/max(fwidth(al),.0001)+.5; if(al<.25) discard; diffuseColor*=vec4(tx.rgb,clamp(al,0.,1.));").replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { vec3 V=normalize(cameraPosition-vW); float tr=pow(max(dot(-V,sunDir),0.),3.)*.8+.22; reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.15,.4)*sunCol*tr*vAux.w*(1.-night); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 { vec3 bn=normalize(vWN); vec3 q=beam(vW,bn); totalEmissiveRadiance+=diffuseColor.rgb*q*.8; }`).replace("#include <opaque_fragment>","gl_FragColor=vec4(outgoingLight,diffuseColor.a);").replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(idm>.5) gl_FragColor=vec4((vAux.x<5.5&&vAux.x>4.5?5.:vAux.x>6.5||vAux.x>2.5&&vAux.x<3.5?6.:7.)/16.,0.,0.,1.);`)},aa)}function la(){return ca||(ca=new xs({depthPacking:Xr,side:fn,map:jp(),alphaTest:.4}),ca.onBeforeCompile=n=>{n.uniforms.time=tt.time,n.uniforms.wind=tt.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Qp.replace(" varying vec4 vAux; varying vec3 vW,vWN;","")).replace("#include <begin_vertex>",tm)},ca)}var sr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.a=[],this.i=[]}card(t,[e,i,s],r,o,a,c,l,u=1,f=.03,h=0,p=.5,g=0){let x=ji(a),m=ai(a),d=ji(c),v=ai(c),y=ji(g),_=ai(g),M=(G,K)=>{let O=G*r,ht=K*o;[O,ht]=[O*y-ht*_,O*_+ht*y];let _t=ht*d,At=ht*v;return[e+O*x+At*m,i+_t,s-O*m+At*x]},S=[[-.5,-h],[.5,-h],[.5,1-h],[-.5,1-h]].map(([G,K])=>M(G,K)),A=(t%yi+.008)/yi,C=(t%yi+.992)/yi,b=((t/yi|0)+.992)/Nu,w=((t/yi|0)+.008)/Nu,R=[[A,b],[C,b],[C,w],[A,w]],L=Math.hypot(...l)||1,k=Array.isArray(u)?u:[u,u,u],z=Y(),W=this.p.length/3;for(let G of[0,1,2,0,2,3])this.i.push(W+G);for(let G=0;G<4;G++)this.p.push(...S[G]),this.n.push(l[0]/L,l[1]/L,l[2]/L),this.u.push(...R[G]),this.c.push(...k),this.a.push(t,h>.01||G>1?f:0,z,p);return this}build(){let t=new Be;for(let[e,i,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3],["aux",this.a,4]])t.setAttribute(e,new Se(i,s));return t.setIndex(this.i),t.computeBoundingSphere(),t.boundingSphere.radius+=.4,t}};var Fu=[],Dl=()=>{for(let n of Fu)n.visible=!0},em=(n,t,e,i=1e9)=>{for(let s of Fu){let r=s.boundingSphere.center,o=s.boundingSphere.radius;s.visible=Math.hypot(r.x-n,r.z-t)-o<e&&t-r.z-o<i}};function _i(n,t,e,{cast:i=!1,cell:s=26,depth:r}={}){let o=new ge,a=new Map;for(let c of e){let l=Math.floor(c.elements[12]/s)+","+Math.floor(c.elements[14]/s);a.get(l)?.push(c)??a.set(l,[c])}for(let c of a.values()){let l=new gs(n,t,c.length);c.forEach((u,f)=>l.setMatrixAt(f,u)),l.castShadow=i,l.receiveShadow=!0,r&&(l.customDepthMaterial=r),l.computeBoundingSphere(),Fu.push(l),o.add(l)}return o}var{sin:ws,cos:nm,abs:ha,exp:c_,hypot:FS,sqrt:kS}=Math,Sn=n=>7*ws(n/46),Ts=n=>Math.atan(7/46*nm(n/46)),Un=(n,t)=>(t-Sn(n))*nm(Ts(n)),Ul=(n,t)=>{let e=ws(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Qi=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return we(we(Ul(e,i),Ul(e+1,i),o),we(Ul(e,i+1),Ul(e+1,i+1),o),a)},rr=n=>1.4*ws(n*.16)+.35*ws(n*.5),Dn=n=>41+3.2*ws(n/15)+1.5*ws(n/7+1),bi={x:27,z:21,y:-.72},ku=(n,t)=>(Qi(n*.13,t*.13)-.5)*1.5+(Qi(n*.5+9,t*.5)-.5)*.34;function Je(n,t){let e=Un(n,t),i=ha(e);if(i<4.5)return-.02-.02*i*.2;if(e<0){let u=-.3*He(3.2,5.2,ha(n))*He(4.5,4.9,i)*(1-He(5.3,5.9,i)),f=Math.max(0,i-5.6),h=c_(-((n-rr(i))**2)/(2*3.4**2)),p=Math.min(f*.46,9+f*.2)+He(0,14,f)*ku(n,t)*1.3,g=f*.2+.06*ws(i*.9);return u+we(p,Math.min(g,p+.5),h*(1-He(26,44,i)))}let s=-.08*Math.max(0,i-5)*(1-He(20,30,i))-He(20,30,i)*1.6+He(5,9,i)*ku(n,t)*.2,r=ne((ha(n-bi.x)-11)/5),o=ne((ha(t-bi.z)-9.5)/4),a=1-He(0,1,Math.max(r,o));s=we(s,bi.y-.03,a);let c=ha(t-Dn(n)),l=-3.5+.12*ws(n*.8);return s=we(l+He(0,3,c)*.5+(Qi(n*.7,t*.7)-.5)*.3,s,He(2.6,8.5,c)),t>Dn(n)&&(s+=Math.max(0,t-Dn(n)-6)*.3+He(6,20,t-Dn(n))*ku(n,t)*1.5),s}var im=-3.12,Gn={forest:{u:[.36,.6],p:[2.36,-17.18],up:.55,t:[-.1,-18.3],ty:.34,way:[[-3.6,-21.6],[-1.3,-19.2],[.1,-18.2],[1.1,-16.6],[2,-13.4]]},shed:{u:[.4,.62],p:[23.9,23],up:.55,t:[26.2,21.3],ty:.3,way:[[30.6,18.3],[28.2,20.2],[26.2,21.3],[24.4,22.9],[20.4,25.4]]},creek:{u:[.42,.62],p:[-15.35,30.2],up:.6,t:[-17.3,32.2],ty:.22,way:[[-23,27.6],[-19.6,31.4],[-17.3,32.4],[-15.4,33.6],[-11.4,33.4]]},grove:{u:[.36,.56],p:[-3.1,19.1],up:.58,t:[-5.6,17.8],ty:.32,way:[[-10.2,15.6],[-7.4,17.1],[-5.6,17.8],[-3.7,18.4],[.6,20.6]]},verge:{u:[.3,.42],p:[-2.57,-7.03],up:.72,t:[.1,-5.9],ty:.28,way:[[1.6,-13.5],[.8,-9.2],[.1,-6],[-.1,-3.6],[.1,3.4],[-.6,9]]}},wn=(n,t)=>Un(n,t)>-4.5&&Un(n,t)<4.5?0:Math.max(Je(n,t),-99);var{sin:Te,cos:Ie,abs:ln,PI:Ii,hypot:Bu}=Math,_e=Ii*2,l_=(n,t,e)=>Math.min(...e.map(([i,s])=>Bu(n-i,t-s))),Nl=(n,t,e=1.5)=>{for(let i in Gn){let s=Gn[i],[r,o]=s.p,[a,c]=s.t,l=a-r,u=c-o,f=l*l+u*u,h=ne(((n-r)*l+(t-o)*u)/f,0,1.35);if(Bu(n-r-l*h,t-o-u*h)<e)return!1}return!0};function sm(){Zp(77);let n=new Sl({shadow:34,cloud:.5}),t=n.scene,e={S:n};return n.lightFn=()=>{},h_(t),u_(t,e),f_(t,e),d_(t,e),p_(t),m_(t),g_(t,e),x_(t),e}function h_(n){let t=new $e,e=new bt,i=new bt,s=g=>new bt(g),r=s("#5f6b38"),o=s("#7d7a4a"),a=s("#57462f"),c=s("#6b5439"),l=s("#9a8a6e"),u=s("#8d8576"),f=g=>{let x=Un(g.x,g.z),m=ln(x),d=Qi(g.x*.21,g.z*.21),v=Qi(g.x*.8+5,g.z*.8);if(x<0){e.copy(r).lerp(o,d);let y=He(6.2,9.5,m+(v-.5)*3);e.lerp(a,y*.96);let _=Math.exp(-((g.x-rr(m))**2)/.5)*He(4.6,6,m);e.lerp(c,_*.8)}else{e.copy(r).lerp(o,d*.9+v*.25);let y=ln(g.z-Dn(g.x));e.lerp(l,1-He(3.2,6.4,y+(v-.5)*2));let _=Math.max(ln(g.x-bi.x)-9,ln(g.z-bi.z)-8);e.lerp(u,(1-He(-1,3,_+(v-.5)*2))*.9);let M=Math.exp(-((g.x-14.5-(g.z-8)*.55)**2)/1.6)*He(5,6,m)*(1-He(20,23,g.z));e.lerp(c,M*.7)}return m<5.4&&m>3.4&&e.lerp(s("#8d8a80"),.75),e.multiplyScalar(.86+.28*v)};t.ink("#fff",ut.soil,{vary:0});let h=(g,x)=>Je(g,x);t.grid(150,120,150,120,h,{x:0,z:6,smooth:!0,vcf:f});let p=(g,x,m,d,v)=>t.grid(x-g,d-m,Math.ceil((x-g)/v),Math.ceil((d-m)/v),h,{x:(g+x)/2,z:(m+d)/2,smooth:!0,vcf:f});p(-235,-75,-54,66,3),p(75,175,-54,66,3),p(-235,175,-140,-54,6),p(-235,175,66,150,6),n.add(Ru(t,Mn,{cast:!1}))}function u_(n,t){let e=new $e,i=(o,a,c,l,u,f=2)=>{for(let h=l;h<u;h+=f){let p=(x,m)=>{let d=Ts(x);return[x-Te(d)*m,c,Sn(x)+Ie(d)*m]},g=[0,1,0];e.quad(p(h,a),p(Math.min(u,h+f),a),p(Math.min(u,h+f),o),p(h,o),[g,g,g,g])}};e.ink("#5d5c5b",ut.road,{vary:.02}),i(-3.75,3.75,.012,-235,175),e.ink("#d9a62e",ut.road,{vary:.05}),i(-.2,-.08,.02,-235,175,2.5),i(.08,.2,.02,-235,175,2.5),e.ink("#dcd9cf",ut.road,{vary:.05}),i(-3.38,-3.24,.02,-235,175,2.5),i(3.24,3.38,.02,-235,175,2.5),e.ink("#7b463a",ut.road),i(-3.2,-.24,.017,-26,-14),i(.24,3.2,.017,14,26),e.ink("#dcd9cf",ut.road);for(let o=0;o<5;o++)i(-3.2,-.24,.021,-34-o*1.6,-33.55-o*1.6,.5);e.ink("#8f8d86",ut.conc),i(-4.75,-4.45,.03,-235,175,4);let s=(o,a,c)=>{let l=Ts(o);e.in([o-Te(l)*a,0,Sn(o)+Ie(l)*a,-l],c)};for(let o=-232;o<172;o+=2)ln(o)>5&&!(o>9&&o<20)&&s(o,4.25,a=>{a.ink("#a9adab",ut.plain).box(.1,.72,.1),a.ink("#9da3a2",ut.plain,{vary:.02}).at(1,.5,-.07).box(2,.085,.05,{y:.125}).box(2,.085,.05,{y:-.04}).ink("#7f8584").box(2,.09,.02,{y:.04,z:.02}).end(),Math.round(o)%8===0&&a.ink("#f2a33a",0,{glow:.15}).box(.09,.06,.03,{y:.56,z:-.11})});for(let o=-224;o<172;o+=14)ln(o+3)>7&&s(o+3,-4.15,a=>{a.ink("#e8e6df").cyl(.045,.045,.8,7).ink("#c8452f").cyl(.047,.047,.12,7,{y:.6})});s(-9,-4.35,o=>o.ink("#2f7a4a").box(.42,.3,.03,{y:1.05}).ink("#e8e6df").box(.34,.03,.034,{y:1.27}).box(.1,.1,.034,{x:-.08,y:1.12}).box(.1,.1,.034,{x:.08,y:1.12}).ink("#9aa09d",ut.metal).cyl(.03,.03,1.1,6));for(let[o,a,c]of[[-46,-4.7,-Ii/2],[38,4.9,Ii/2]])s(o,a,l=>{l.ink("#9aa09d",ut.metal).cyl(.035,.035,2.5,7),l.at(0,2.35,0,c+.12);let u=(f,h,p)=>l.ink(p).poly([[-.52*f,-.3*f,h],[.52*f,-.3*f,h],[0,.6*f,h]]);u(1,.03,"#c23b2c"),u(.76,.034,"#f1e7c4"),l.ink("#1f1b18").box(.26,.09,.01,{x:0,y:-.1,z:.04}).box(.03,.1,.01,{x:-.1,y:-.18,z:.04}).box(.03,.1,.01,{x:.09,y:-.18,z:.04}).box(.09,.09,.01,{x:.16,y:-.02,z:.04}).box(.18,.03,.01,{x:-.2,y:-.03,z:.04}),l.ink("#8c8f8d",ut.metal).poly([[-.52,-.3,-0],[0,.6,-0],[.52,-.3,-0]]),l.end()});let r=[];for(let o=-220;o<175;o+=33){let a=Ts(o),c=6.1,l=o-Te(a)*c,u=Sn(o)+Ie(a)*c,f=Je(l,u);r.push([l,f,u,a]),e.in([l,f,u,-a],h=>{h.ink("#a19b8f",ut.conc).cyl(.15,.1,8.4,9).ink("#6e6a62").box(.09,.1,1.7,{y:7.7}).box(.09,.1,1.2,{y:6.9});for(let p of[-.75,0,.75])h.ink("#7b3f2a").cyl(.05,.03,.16,6,{y:7.8,z:p});h.ink("#e4c02d").cyl(.156,.15,.7,9,{y:.8}).ink("#24211d").cyl(.158,.156,.14,9,{y:.94}).cyl(.156,.154,.14,9,{y:1.22})})}for(let o=0;o<r.length-1;o++)for(let a of[-.75,0,.75]){let c=r[o],l=r[o+1],u=h=>[we(c[0],l[0],h)-Te(c[3])*a,we(c[1],l[1],h)+7.95-1.1*4*h*(1-h),we(c[2],l[2],h)+Ie(c[3])*a],f=[];for(let h=0;h<=8;h++)f.push(u(h/8));e.ink("#23211f").tube(f,.014,3,{cap:!1})}{let[o,a]=Gn.verge.p,c=Je(o,a);e.in([o,c,a,0],l=>{l.ink("#7d8482",ut.metal).cyl(.05,.045,2.7,8),l.ink("#2c4a3a").box(.26,.34,.2,{y:.8,b:.02}).ink("#0f1412").box(.12,.12,.02,{y:.92,z:.105}).ink("#e9e4d4").box(.24,.3,.16,{y:1.5,b:.02}),l.at(0,2.7,0,.2,.7).ink("#1c2c4a").box(.72,.04,.52,{y:0}).ink("#7d8482",ut.metal).box(.76,.03,.56,{y:-.03}).end(),l.ink("#d8d4c6").cyl(.1,.03,.14,10,{y:1.95,z:.1})})}{let a=Ts(-30);for(let c of[-5.8,5.8]){let l=-30-Te(a)*c,u=Sn(-30)+Ie(a)*c;e.in([l,-1.6,u,-a+(c<0?Ii:0)],f=>{f.ink("#8e8a80",ut.conc).box(3,.32,.5,{y:1.55}).box(.32,1.7,.5,{x:-1.35}).box(.32,1.7,.5,{x:1.35}).ink("#0b0c0c",0,{vary:0}).box(2.4,1.5,.05,{z:-.18})})}}n.add(Ru(e,Mn))}function f_(n,t){let e=new $e,{x:i,z:s,y:r}=bi;e.at(i,r,s),e.ink("#9c988d",ut.conc,{vary:.01}).box(17,.1,13.5,{y:-.05,x:1}),e.at(6,.05,-.4);let o="#7f9a94",a=9.4,c=9,l=3.5;e.ink(o,ut.sheet,{vary:.01}),e.box(.06,l,c,{x:a/2}).box(a,l,.06,{z:-c/2}),e.box(.06,l,2.2,{x:-a/2,z:-c/2+1.1}).box(.06,l,2.6,{x:-a/2,z:c/2-1.3}).box(.06,.8,c-4.8,{x:-a/2,y:l-.8,z:-.2}),e.box(a,l,.06,{z:c/2}),e.ink("#6b7f7a",ut.sheet).prism([[-a/2,l],[a/2,l],[0,l+1.5]],.06,{z:c/2}).prism([[-a/2,l],[a/2,l],[0,l+1.5]],.06,{z:-c/2});for(let f of[-1,1])e.ink("#5b7f8e",ut.sheet).at(f*2.55,l+.72,0,0,0,-f*.305).box(5.5,.06,c+1.4).end();e.ink("#4a5a58",ut.metal).box(.3,.1,c+1.4,{y:l+1.52}),e.ink("#4d5250",ut.metal);for(let f of[-4.3,-2.35,1.95,4.3])e.box(.12,l,.12,{x:-a/2+.1,z:f});e.box(.1,.12,c,{x:-a/2+.1,y:l-.85}),e.ink("#8a9490",ut.sheet).box(.05,2.6,2.4,{x:-a/2-.1,z:3.1}),e.ink("#2a2725").box(a-.3,.03,c-.3,{y:.01});let u=(f,h,p,g,x=0)=>e.in([f,h,p,x],m=>{m.ink(g,0,{vary:.05});for(let d=0;d<4;d++)m.box(.6,.055,.02,{y:.02+d*.078,z:.2}).box(.6,.055,.02,{y:.02+d*.078,z:-.2}).box(.02,.055,.4,{x:.3,y:.02+d*.078}).box(.02,.055,.4,{x:-.3,y:.02+d*.078});for(let d of[-1,1])for(let v of[-1,1])m.box(.05,.34,.05,{x:d*.28,z:v*.18});m.box(.58,.02,.38)});for(let[f,h,p]of[[-3.7,-3.4,5],[-3,-3.4,4],[-3.7,-2.9,3],[-2.3,-3.5,5],[2,2,4],[2.7,2,5],[2,2.6,3]])for(let g=0;g<p;g++)u(f,.02+g*.35,h,(g+p)%3?"#2f63a8":"#c0483a",Y(-.05,.05));e.ink("#8a6b46",ut.wood).box(2.2,.06,.8,{x:1.2,y:.82,z:-3.8});for(let f of[-1,1])e.box(.06,.82,.7,{x:1.2+f*1,z:-3.8});e.end(),e.at(1.1,.05,3.9,2.6).ink("#b8402f",0,{vary:.02}).box(.36,.035,.36,{y:.42}).box(.36,.42,.03,{y:.46,z:-.17,tx:.03});for(let f of[-1,1])for(let h of[-1,1])e.box(.035,.42,.035,{x:f*.15,z:h*.15});e.end(),e.at(-.55,.05,-.35).ink("#cfd6d8",ut.metal).lathe([[.07,0],[.105,.045],[.095,.045],[.06,.012]],14).ink("#8a5a34").cyl(.085,.08,.02,12,{y:.02}).end(),e.at(-.28,.05,-.18).ink("#4f86b8").lathe([[.075,0],[.1,.05],[.09,.05],[.06,.015]],14).end();for(let f=0;f<3;f++)e.at(3.4,.05+f*.19,5.3,f).ink("#1f1e1e",ut.cloth).tube(Array.from({length:13},(h,p)=>[Ie(p/12*_e)*.26,.1,Te(p/12*_e)*.26]),.095,7,{cap:!1}).end();e.at(-5.4,.05,-4.2).ink("#7f8f8a",ut.plain).cyl(.3,.3,.75,14).ink("#2f6fa3").cyl(.31,.31,.06,14,{y:.74}).end(),e.ink("#3f8f62").tube(Array.from({length:60},(f,h)=>[-4.3+Ie(h/15*_e)*(.22+h*.0012),.07+(h/15|0)*.035,-3.9+Te(h/15*_e)*(.22+h*.0012)]),.018,5),e.at(1.05,.05,-3.6,0,0,.14).ink("#b08a52",ut.wood).cyl(.016,.016,1.4,6).ink("#8d9a4e",ut.thatch).box(.32,.3,.08,{tx:.1}).end(),e.end(),n.add(ye(e,oi));{let f=ye(new $e().ink("#ffe6b0",0,{glow:1.6}).ball(.09,10,7));f.position.set(i+1.1,r+3.15,s-.6),f.castShadow=!1,n.add(f),t.bulb=f}}function d_(n,t){let i=Ts(-58),s=-6.4,r=new $e,o=-58-Te(i)*s,a=Sn(-58)+Ie(i)*s;r.in([o,0,a,-i-Ii/2+.16],h=>{h.ink("#8d9492",ut.metal).cyl(.11,.1,3.1,10,{x:-1}).cyl(.11,.1,3.1,10,{x:1}),h.ink("#2a2f2d").box(3.5,1.7,.2,{y:2.7,b:.03}).ink("#d7b431").box(3.5,.06,.22,{y:2.66}).box(3.5,.06,.22,{y:4.38}),h.at(0,4.45,-.1,0,.6).ink("#1c2c4a").box(1.6,.05,.8).end()}),n.add(ye(r));let c=document.createElement("canvas");c.width=192,c.height=96;let l=new Gs(c);l.minFilter=Ve,l.generateMipmaps=!1;let u=new cn({uniforms:{map:{value:l},on:{value:0},time:tt.time},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform sampler2D map; uniform float on; void main(){ vec2 g=v*vec2(96.,48.),c=(floor(g)+.5)/vec2(96.,48.); vec3 t=texture2D(map,c).rgb; float aa=max(fwidth(g.x),fwidth(g.y)); float d=length(fract(g)-.5); float dot_=mix(smoothstep(.46,.30,d),.55,smoothstep(.35,.9,aa)); gl_FragColor=vec4(vec3(.012,.013,.012)+t*t*dot_*on*5.5,1.); }"}),f=new Ee(new Wi(3.3,1.5),u);f.position.set(o+Te(-i-Ii/2+.16)*.115,3.55,a+Ie(-i-Ii/2+.16)*.115),f.rotation.y=-i-Ii/2+.16,n.add(f),t.sign={x:o,z:a,on:0,face:f,set(h,p="#ffab2e"){let g=c.getContext("2d");g.fillStyle="#000",g.fillRect(0,0,192,96),h&&(g.fillStyle=p,g.textAlign="center",g.textBaseline="middle",g.font='700 42px "Noto Sans TC","Microsoft JhengHei",sans-serif',h.forEach((x,m)=>g.fillText(x,96,h.length>1?27+m*44:50,184))),l.needsUpdate=!0,u.uniforms.on.value=h?1:0,t.sign.on=h?1:0}},t.sign.set(null)}function rm(n){let t=new $e,e=new sr,i=(s,[r,o,a],c,l,u,f,h)=>{for(let p=0;p<l;p++){let g=Y(_e),x=Math.acos(Y(-1,1)),m=c*(.55+.45*Math.cbrt(Y())),d=[r+Te(x)*Ie(g)*m,o+Ie(x)*m*.72,a+Te(x)*Te(g)*m],v=[d[0]*.9+(d[0]-r),d[1]-f+1.2,d[2]*.9+(d[2]-a)],y=ne(.5+(d[1]-f)*.16+m/c*.22,.42,1.06),_=h*y;e.card(s,d,u*Y(.8,1.2),u*Y(.8,1.2),Y(_e),Y(-.5,.5),v,[_,_*Y(.94,1.04),_*.92],.05,.5,.5,Y(_e))}};if(n<3){let s=[6.4,7.6,5.6][n],r=[],o=Y(-.5,.5);t.ink("#6f6353",ut.bark).tube([[0,-.5,0],[.05,0,0],[o*.3,s*.3,.08],[o,s*.55,-.1]],[.24,.19,.15,.11],8);for(let a=0;a<6;a++){let c=a/6*_e+Y(.7),l=s*Y(.3,.55),u=s*Y(.24,.36),f=[o*l/(s*.55)+Ie(c)*u,l+u*Y(.5,1),Te(c)*u];t.tube([[o*l/(s*.55),l,0],[o*.6+Ie(c)*u*.5,l+u*.32,Te(c)*u*.5],f],[.085,.06,.03],5),r.push(f)}r.push([o,s*.86,0]);for(let a of r)i(0,a,s*.23,15,1.75,s*.7,1.12)}else if(n===3)for(let s=0;s<15;s++){let r=Y(_e),o=Y(.1,.8),a=Y(6.5,9.5),c=Ie(r)*o,l=Te(r)*o,u=Ie(r)*Y(.8,2.6),f=Te(r)*Y(.8,2.6),h=g=>[c+u*g*g,a*g-(u*u+f*f)*.05*g*g,l+f*g*g],p=[];for(let g=0;g<=7;g++)p.push(h(g/7));t.ink(ir(["#8f9a48","#a3a552","#77853c"]),ut.drum).tube(p,p.map((g,x)=>.052*(1-x*.11)),6,{cap:!1});for(let g=0;g<9;g++){let x=Y(.38,1),m=h(x);e.card(1,m,Y(1,1.5),Y(1,1.5),Y(_e),Y(-.4,.4),[m[0],2,m[2]],.9+x*.35,.1,.45,.6,Y(-.6,.6))}}else if(n===4){t.ink("#a7a292",ut.drum).tube([[0,-.3,0],[.05,8.5*.5,0],[0,8.5,0]],[.11,.085,.07],8).ink("#6f8f45").tube([[0,8.5,0],[0,8.5+.9,0]],[.09,.05],8);for(let r=0;r<9;r++){let o=r/9*_e+Y(.3);e.card(6,[0,8.5+.8,0],1.5,2.5,o,.85+Y(-.25,.45),[Ie(o),1.5,Te(o)],Y(.9,1.15),.05,0,.6)}}else{t.ink("#6b5a48",ut.bark).tube([[0,-.2,0],[0,.55,0],[.1,1.35,0]],[.1,.085,.06],7);let r=[];for(let o=0;o<6;o++){let a=o/6*_e+Y(.4),c=Y(1.1,1.5),l=[Ie(a)*c,1.35+Y(.45,.8),Te(a)*c];t.tube([[0,.7+o*.06,0],[Ie(a)*c*.5,1.35+.1,Te(a)*c*.5],l],[.05,.038,.02],5),r.push(l)}r.push([0,1.35+.9,0]);for(let o of r)i(4,o,.62,12,.78,1.35+.4,1.05);for(let o=0;o<11;o++){let a=ir(r),c=a[0]+Y(-.45,.45),l=a[1]-Y(.1,.5),u=a[2]+Y(-.45,.45);t.ink("#efe9da",ut.cloth,{vary:.03}).at(c,l,u).lathe([[.01,.12],[.045,.08],[.075,-.02],[.055,-.1],[.01,-.11]],7).end()}}return{g:t.build(),c:e.build()}}function p_(n){let t=[0,1,2,3,4].map(rm),e=t.map(()=>[]),i=[],s=(M,S,A,C,b=2.1)=>{l_(S,A,i.length?i.slice(-220):[[999,999]])<b||(i.push([S,A]),e[M].push($i(S,Je(S,A)-.08,A,Y(_e),C)))};for(let M=0;M<1500;M++){let S=Y(-120,90),A=Y(-62,0),C=Un(S,A),b=-C;if(b<8.2||ln(S-rr(b))<2||!Nl(S,A,1.9))continue;let w=Qi(S*.06+3,A*.06)>.64;s(w?3:Y()*3|0,S,A,Y(.8,1.35),w?2.6:b<34?2.5:3.4)}for(let M=0;M<520;M++){let S=Y(-110,90),A=Y(47,96);A<Dn(S)+7||s(Y()<.25?3:Y()*3|0,S,A,Y(.9,1.5),3.4)}for(let M=0;M<90;M++){let S=Y(40,62),A=Y(6,34);Un(S,A)>9&&A<Dn(S)-6&&s(4,S,A,Y(.85,1.15),2.3)}for(let M=0;M<130;M++){let S=Y(-120,-26),A=Y(4,34);Un(S,A)>10&&A<Dn(S)-5&&!(S>-40&&S<-22)&&s(Y()<.4?4:Y()*3|0,S,A,Y(.8,1.2),3.6)}t.forEach((M,S)=>{n.add(_i(M.g,Mn,e[S],{cast:!0,cell:30}),_i(M.c,Ll(),e[S],{cast:!0,cell:30,depth:la()}))});let r=(M,S,A,C,b,w=.2,R=.5)=>{let L=new sr;for(let k=0;k<S;k++){let z=k/S*Ii+Y(.3);L.card(M,[Ie(z)*Y(w),0,Te(z)*Y(w)],A,C,z,Y(-.2,.2),[Ie(z)*.3,1,Te(z)*.3],Y(.86,1.08),b,.02,R)}return L.build()},o=r(2,3,.95,.75,.03),a=r(3,3,.62,.42,.05,.12),c=r(3,3,.9,.75,.07,.15),l=r(7,4,1.5,2.1,.16,.3),u=(()=>{let M=new sr;for(let S=0;S<16;S++){let A=Y(_e),C=Y(.1,.42),b=Y(.15,.8);M.card(4,[Ie(A)*C,b,Te(A)*C],.62,.62,Y(_e),Y(-.5,.5),[Ie(A)*C,b+.2,Te(A)*C],.55+b*.55,.03,.5,.5,Y(_e))}return M.build()})(),f=(()=>{let M=new sr;for(let S=0;S<4;S++)M.card(5,[Y(-.5,.5),.012+S*.006,Y(-.5,.5)],.85,.85,Y(_e),Ii/2-Y(.05),[0,1,0],Y(.8,1.15),0,.5,0);return M.build()})(),h=[],p=[],g=[],x=[],m=[],d=[],v=(M,S,A)=>Nl(M,S,A);for(let M=0;M<5200;M++){let S=Y(-60,48),A=Y(-46,2),C=-Un(S,A);if(C<6.6)continue;let b=ln(S-rr(C));if(b<.75)continue;let w=Je(S,A),R=Y();if(R<.42){if(b<1.2||!v(S,A,.5))continue;h.push($i(S,w-.03,A,Y(_e),Y(.55,1.15)))}else if(R<.52){if(b<1.6||!v(S,A,1.15))continue;m.push($i(S,w-.05,A,Y(_e),Y(.7,1.5)))}else C>7.5&&d.push($i(S,w+.01,A,Y(_e),Y(.7,1.3)))}for(let M=0;M<26e3;M++){let S=Y(-74,60),A=Y(-14,40),C=Un(S,A),b=ln(C);if(b<4.9||C<0&&b>9.5||C>0&&(S>bi.x-9&&S<bi.x+12.5&&ln(A-bi.z)<7.9||ln(A-Dn(S))<5.2)||ln(S-rr(b))<.7&&C<0)continue;let w=Je(S,A),R=v(S,A,.95);Y()<.82?p.push($i(S,w-.02,A,Y(_e),Y(.4,1.05)*(R?1:.42))):R&&b>5.6&&g.push($i(S,w-.02,A,Y(_e),Y(.6,1.2)))}for(let M=0;M<520;M++){let S=Y(-120,90),A=Y(-14,44),C=Un(S,A),b=ln(C);b<5.7||b>8.5&&(C<0||ln(A-Dn(S))>7.5||ln(A-Dn(S))<4.6)||!v(S,A,1.4)||ln(S)<3.2&&b<12||C>0&&ln(S-bi.x)<11&&A<30||x.push($i(S,Je(S,A)-.05,A,Y(_e),Y(.65,1.1)))}let y=Ll();n.add(_i(o,y,h,{cell:20}),_i(a,y,p,{cell:20}),_i(c,y,g,{cell:20}),_i(l,y,x,{cell:40,cast:!0,depth:la()}),_i(u,y,m,{cell:20,cast:!0,depth:la()}),_i(f,y,d,{cell:20}));let _=new $e;for(let[M,S,A,C]of[[-6.2,-22.4,.5,4.4],[8.6,-20.5,-.9,3.6],[-9,-13.6,.2,3]])_.in([M,Je(M,S)+.14,S,A],b=>b.ink("#5b4c3a",ut.bark).tube([[-C/2,.02,0],[0,.08,.1],[C/2,0,0]],[.2,.17,.11],8));for(let M=0;M<46;M++){let S=Y(-30,30),A=Y(-40,-9);if(!v(S,A,1.1)||ln(S-rr(-Un(S,A)))<1)continue;let C=Y(.12,.5);_.ink(ir(["#77736a","#8a857a","#6a675f"]),ut.rock).ball(C,7,5,{x:S,y:Je(S,A)+C*.2,z:A,sy:.62,sx:Y(.8,1.3)})}n.add(ye(_))}function m_(n){let t=rm(5),e=[];for(let i=0;i<4;i++)for(let s=0;s<9;s++){let r=-21+s*3.7+i%2*.4,o=12.6+i*4.1+Sn(r)*.6;Un(r,o)<8.4||o>Dn(r)-9||!Nl(r,o,1.35)||r>12||e.push($i(r,Je(r,o)-.05,o,Y(_e),Y(.95,1.2)))}n.add(_i(t.g,Mn,e,{cast:!0}),_i(t.c,Ll(),e,{cast:!0,depth:la()}))}function g_(n,t){let e=new $e,i=new $e;for(let a=-110;a<90;a+=2){let c=(l,u)=>[l,im,Dn(l)+u];i.quad(c(a,5),c(a+2,5),c(a+2,-5),c(a,-5),[[0,1,0],[0,1,0],[0,1,0],[0,1,0]])}let s=i.build(),r=s.attributes.aux;for(let a=0;a<r.count;a++)r.setZ(a,.35);let o=new Ee(s,Dp({deep:"#24443c",shallow:"#5c7a62",rough:.8,scale:3.4,flow:[.35,.05]}));o.receiveShadow=!1,n.add(o),t.water=o;for(let a=0;a<260;a++){let c=Y(-60,60),l=Y(-6.2,6.2),u=Dn(c)+l;if(!Nl(c,u,.75)||Bu(c+17.3,u-32.3)<1.5)continue;let f=Y()<.16?Y(.4,.95):Y(.08,.34);e.ink(ir(["#8f8b80","#a19b8d","#7b776d","#6d6f68"]),ut.rock,{vary:.06}).in([c,Je(c,u)+f*.16,u,Y(_e),Y(-.2,.2)],h=>h.ball(f,8,6,{sy:Y(.45,.7),sx:Y(.9,1.4)}))}n.add(ye(e))}function x_(n){let t=(e,i,s,r,o,a)=>{let c=new $e;c.ink(s,ut.plain,{vary:.05});let l=f=>{let h=f/r*_e;return a+i*(.45+.75*Qi(Ie(h)*3.2+o,Te(h)*3.2+o)+.22*Qi(Ie(h)*13+o,Te(h)*13))*(1-.35*Math.exp(-(Te(h)**2)*9))};for(let f=0;f<r;f++){let h=f/r*_e,p=(f+1)/r*_e,g=(d,v,y)=>[Ie(d)*v,y,Te(d)*v],x=l(f),m=l(f+1);c.quad(g(h,e,-20),g(h,e*1.12,x*.62),g(p,e*1.12,m*.62),g(p,e,-20)).quad(g(h,e*1.12,x*.62),g(h,e*1.35,x),g(p,e*1.35,m),g(p,e*1.12,m*.62))}let u=ye(c,oi,{cast:!1,receive:!1});return u.material=u.material,u};n.add(t(190,46,"#4d6136",150,3,0),t(420,120,"#57705a",130,11,0),t(900,300,"#63808a",110,23,0))}var Bl=n=>new bt(n),Fl=Math.PI/180,kl=[[0,"#101a2c","#04070f","#9fb8ea",.5,.34,.05,1.75,1,.0085,0],[4.6,"#121d30","#050811","#9fb8ea",.46,.34,.05,1.7,1,.01,0],[5.6,"#7d7f94","#26406e","#c9b6c8",.55,.75,.08,1.35,.35,.0115,0],[6.4,"#ffc48f","#4d86bd","#ffb06a",2.6,.95,.1,1.16,0,.0062,.8],[8,"#f3e4c4","#3a86c6","#ffdca6",3.7,1.15,.12,1.06,0,.0022,.6],[12,"#dfe9ea","#2a77c0","#fff3da",4,1.35,.16,.98,0,.0013,.2],[15.5,"#f1e4c6","#2f79bd","#ffe2b2",3.8,1.2,.14,1.02,0,.0015,.5],[17.4,"#ffb277","#4a78b0","#ff9d58",2.6,.95,.1,1.16,0,.0024,.9],[18.3,"#8b6f8c","#1f3563","#b58aa6",.6,.7,.08,1.4,.4,.0062,0],[19.2,"#141f33","#050912","#9fb8ea",.5,.36,.05,1.75,1,.008,0],[24,"#101a2c","#04070f","#9fb8ea",.5,.34,.05,1.75,1,.0085,0]].map(n=>[n[0],Bl(n[1]),Bl(n[2]),Bl(n[3]),...n.slice(4)]),or={h:12};function As(n,t){or.h=t=(t%24+24)%24;let e=0;for(;e<kl.length-2&&t>kl[e+1][0];)e++;let i=kl[e],s=kl[e+1],r=ne((t-i[0])/(s[0]-i[0])),o=f=>we(i[f],s[f],r);tt.sky0.value.lerpColors(i[1],s[1],r),tt.sky1.value.lerpColors(i[2],s[2],r);let a=t>5.7&&t<18.2,c=(t-6)/12,l=a?Math.max(4,Math.sin(ne(c)*Math.PI)*58)*Fl:47*Fl,u=a?we(-82,82,ne(c))*Fl:-28*Fl;n.dir.set(-Math.sin(u)*Math.cos(l),Math.sin(l),Math.cos(u)*Math.cos(l)*(a?1:.8)).normalize(),tt.sunDir.value.copy(n.dir),tt.moonDir.value.copy(n.dir),tt.sunCol.value.lerpColors(i[3],s[3],r),n.sun.color.copy(tt.sunCol.value),n.sun.intensity=o(4),n.hemi.intensity=o(5)*1.15,n.hemi.color.copy(tt.sky1.value).lerp(Bl("#ffffff"),.55*(1-o(8))),n.hemi.groundColor.set("#8f8a62").multiplyScalar(we(1,.16,o(8))),o(8)>.5&&n.hemi.color.set("#5f7db8"),n.fill.intensity=o(6),st.exposure=o(7),tt.night.value=o(8),n.scene.fog.color.copy(tt.sky0.value),n.scene.fog.density=o(9),st.look.rays=o(10)*.55,n.sky.material.uniforms.disc.value=a?1:0,n.sun.target.position.copy(n.focus),n.sun.position.copy(n.focus).addScaledVector(n.dir,200)}var ie=(n,t,e=0)=>[n,t,e],en=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],am=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Mi=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Ou=n=>Math.hypot(n[0],n[1],n[2]),zu=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e),cm={pelvis:0,spine:1,chest:2,neck:3,head:4,hl1:5,hl2:6,hl3:7,hr1:8,hr2:9,hr3:10,fl1:11,fl2:12,fl3:13,fr1:14,fr2:15,fr3:16,t0:17,t1:18,t2:19,t3:20,t4:21},Vu=22;function om(n,t,e,i,s){let r=am(t,n),o=Math.min(Ou(r),(e+i)*.995),a=Mi(r,1/(Ou(r)||1)),c=(e*e-i*i+o*o)/(2*o),l=Math.sqrt(Math.max(e*e-c*c,0)),u=[-a[1],a[0],0];return u[0]*s<0&&(u=Mi(u,-1)),en(en(n,Mi(a,c)),Mi(u,l))}function v_(n,t,e){let i=Math.cos,s=Math.sin,r=[i(t)*i(n),s(t),i(t)*s(n)],o=[-s(t)*i(n),i(t),-s(t)*s(n)],a=[-s(n),0,i(n)];return{X:r,Y:en(Mi(o,i(e)),Mi(a,s(e))),Z:en(Mi(a,i(e)),Mi(o,-s(e)))}}function Hu(n,t){let e=t===0,i=e?1:.95,s=n.hip||ie(-.28,.44),r=n.chest||ie(.19,.45),o=[],a=cm,c=(d,v,y,_,M,S)=>o.push({a:d,b:v,r1:y,r2:_,kind:M,bone:S});for(let[d,v,y]of[[0,1,"hl"],[1,-1,"hr"]]){let _=n.hind[d],M=v*(_[2]??.055),S=en(s,ie(-.005,-.03,v*.05)),A=ie(_[0],_[1],M),C=n.sit?zu(en(A,ie(-.062-(_[3]||0),.105-(_[3]||0)*.6,0)),ie(_[0]-.15,_[1]+.035,M),n.sit):en(A,ie(-.062-(_[3]||0),.105-(_[3]||0)*.6,0)),b=om([S[0],S[1],M],C,.185,.175,1);c([S[0],S[1],M*.9],[b[0],b[1],M],.085,.047*i,1,a[y+1]),c([b[0],b[1],M],C,.045*i,.0235*i,1,a[y+2]),c(C,en(A,ie(0,.024,0)),.0225*i,.0215*i,1,a[y+3]),c(en(A,ie(-.008,.021,0)),en(A,ie(.036,.017,0)),.0225,.021,4,a[y+3])}for(let[d,v,y]of[[0,1,"fl"],[1,-1,"fr"]]){let _=n.front[d],M=v*(_[2]??.045),S=en(r,ie(.055,-.03,v*.045)),A=ie(_[0],_[1],M),C=en(A,ie(-.012-(_[3]||0),.055,0)),b=om([S[0],S[1],M],C,.155,.175,-1);c([S[0],S[1],M*.95],[b[0],b[1],M],.062,.038*i,0,a[y+1]),c([b[0],b[1],M],C,.0345*i,.0225*i,0,a[y+2]),c(C,en(A,ie(.004,.022,0)),.022*i,.022*i,0,a[y+3]),c(en(A,ie(-.002,.021,0)),en(A,ie(.036,.017,0)),.0228,.021,4,a[y+3])}let l=n.head,u=ie(...l.p),f=v_(l.yaw||0,l.pitch||0,l.roll||0);c(en(r,ie(.07,.03,0)),en(u,en(Mi(f.X,-.045),Mi(f.Y,-.02))),.092,.062,3,a.neck);let h=en(s,ie(-.115,n.sit?.035-.055*n.sit:.035,0)),p=(e?.46:.5)*(n.tailK||1),g=n.tail.map(d=>ie(h[0]+d[0]*p,Math.max(h[1]+d[1]*p,n.tailMin??.035),(d[2]||0)*p)),x=d=>{let v=[h,...g];for(;v.length>1;)v=v.slice(1).map((y,_)=>zu(v[_],y,d));return v[0]},m=d=>e?.03+.014*Math.sin(Math.PI*Math.min(d*1.05,1)*.62):.026-.007*d;for(let d=0;d<10;d++)c(x(d/10),x((d+1)/10),m(d/10),m((d+1)/10),2,a["t"+(d>>1)]);return{segs:o,hip:s,chest:r,head:{p:u,R:f},tl:p}}function Gu(n){let t=new Array(Vu),e=c=>Mi(c,1/(Ou(c)||1)),i=(c,l)=>[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],s=(c,l)=>{let u=e(am(l,c)),f=Math.abs(u[2])>.9?[-1,0,0]:[0,0,1],h=e(i(f,u));return f=i(u,h),{o:c,X:u,Y:h,Z:f}},r=s(n.hip,n.chest),o=zu(n.hip,n.chest,.5);t[0]={...r,o:n.hip},t[1]={...r,o},t[2]={...r,o:n.chest},t[4]={o:n.head.p,...n.head.R};let a=new Set;for(let c of n.segs){if(a.has(c.bone))continue;a.add(c.bone);let l=c.kind===2?n.segs[n.segs.indexOf(c)+1].b:c.b;t[c.bone]=s(c.a,l)}for(let c of[7,10,13,16]){let l=t[c];l.X=e(l.X)}return t}var lm={hind:[[-.3,0,.058],[-.3,0,.058]],front:[[.27,0,.05],[.27,0,.05]],head:{p:[.44,.6],pitch:0},tail:[[-.33,-.02],[-.66,-.06],[-1,-.08]]},pn={stand:{hind:[[-.33,0],[-.25,0]],front:[[.25,0],[.31,0]],head:{p:[.44,.6],pitch:-.05},tail:[[-.35,-.05],[-.65,-.45],[-1,-.42]]},look:{hind:[[-.4,0,.05,.01],[-.22,0]],front:[[.28,0],[.17,0]],head:{p:[.43,.6],pitch:-.02,yaw:1.05},tail:[[-.35,-.1],[-.62,-.5],[-1,-.38]]},away:{hind:[[-.36,0],[-.24,0]],front:[[.22,0],[.3,0]],head:{p:[.43,.605],pitch:.02,yaw:-.35},tail:[[-.3,-.2],[-.45,-.62],[-.8,-.8]]},sit:{sit:1,hip:ie(-.13,.155),chest:ie(.075,.4),hind:[[.075,0,.085],[.075,0,.085]],front:[[.165,0,.035],[.185,0,.03]],head:{p:[.205,.605],pitch:-.02,yaw:.55},tail:[[-.45,-.25,.25],[-.35,-.3,.75],[.35,-.3,.75]],tailMin:.035},crouch:{hip:ie(-.27,.255),chest:ie(.18,.235),hind:[[-.16,0,.075,0],[-.12,0,.075]],front:[[.3,0,.05],[.38,0,.05]],head:{p:[.44,.32],pitch:-.05,yaw:.3},tail:[[-.35,-.25],[-.75,-.42],[-1,-.4]],tailMin:.035},drink:{hind:[[-.38,0],[-.24,0]],front:[[.2,0],[.33,0]],hip:ie(-.28,.445),chest:ie(.18,.35),head:{p:[.455,.2],pitch:-.95,yaw:.1},tail:[[-.35,.05],[-.7,-.25],[-1,-.55]]},sniff:{hind:[[-.38,0],[-.24,0]],front:[[.2,0],[.33,0]],hip:ie(-.28,.445),chest:ie(.18,.42),head:{p:[.455,.33],pitch:-.95,yaw:.15},tail:[[-.35,.05],[-.7,-.25],[-1,-.55]]},up:{hind:[[-.34,0],[-.24,0]],front:[[.24,0],[.3,0]],head:{p:[.42,.625],pitch:.1,yaw:.5},tail:[[-.18,.45],[-.1,.85],[-.32,1.1]]},lick:{sit:1,hip:ie(-.13,.155),chest:ie(.075,.39),hind:[[.075,0,.085],[.075,0,.085]],front:[[.165,0,.035],[.255,.33,.02,.02]],head:{p:[.215,.53],pitch:-.6,yaw:.1},tail:[[-.45,-.25,.25],[-.35,-.3,.75],[.35,-.3,.75]],tailMin:.035},leap:{hip:ie(-.25,.5),chest:ie(.17,.6),hind:[[-.42,.12],[-.36,.08]],front:[[.36,.42,.05,-.02],[.3,.36,.05,-.02]],head:{p:[.4,.76],pitch:.1,yaw:.3},tail:[[-.3,.25],[-.7,.35],[-1,.05]],tailMin:-1}};function ts(n,t=0){let e=o=>{let a=((n+o)%1+1)%1,c=.62-t*.14,l=.15+t*.11;if(a<c){let f=a/c;return[l-2*l*f,0,.05,f>.7?(f-.7)*.1:0]}let u=(a-c)/(1-c);return[-l+2*l*(u*u*(3-2*u)),Math.sin(Math.PI*u)*(.055+t*.07),.05,.05*(1-u)]},i=(o,a)=>[o[0]+a,o[1],o[2],o[3]],s=Math.sin(n*Math.PI*4)*(.006+t*.02),r=t?[0,.1,.5,.6]:[0,.5,.25,.75];return{hip:ie(-.28,.44+s-t*.03),chest:ie(.19,.45-s-t*.03),hind:[i(e(r[0]),-.29),i(e(r[1]),-.29)],front:[i(e(r[2]),.235),i(e(r[3]),.235)],head:{p:[.47+t*.03,.575+s-t*.06],pitch:-.1,yaw:.04},tail:[[-.35,-.12+t*.1],[-.62,-.5+t*.45+Math.sin(n*6.283)*.06],[-1,-.34+t*.35+Math.cos(n*6.283)*.06]]}}var Es=(n,t,e)=>n===void 0?t:t===void 0?n:typeof n=="number"?n+(t-n)*e:n.map((i,s)=>Es(i,t[s],e));function ua(n,t,e){let i={sit:0,hip:ie(-.28,.44),chest:ie(.19,.45),tailMin:.035},s={...i,...n},r={...i,...t},o={};for(let c of["hip","chest","sit","tailMin"])o[c]=Es(s[c],r[c],e);let a=(c,l)=>[c[0],c[1],c[2]??l,c[3]||0];return o.hind=[0,1].map(c=>Es(a(s.hind[c],.055),a(r.hind[c],.055),e)),o.front=[0,1].map(c=>Es(a(s.front[c],.045),a(r.front[c],.045),e)),o.head={p:Es(s.head.p,r.head.p,e),pitch:Es(s.head.pitch||0,r.head.pitch||0,e),yaw:Es(s.head.yaw||0,r.head.yaw||0,e),roll:0},o.tail=[0,1,2].map(c=>Es([s.tail[c][0],s.tail[c][1],s.tail[c][2]||0],[r.tail[c][0],r.tail[c][1],r.tail[c][2]||0],e)),o}var hm=`uniform int uSp; uniform float uSeed;
const int uNB=27; const int uKind[27]=int[27](1,1,1,4,1,1,1,4,0,0,0,4,0,0,0,4,3,2,2,2,2,2,2,2,2,2,2);
const vec4 SA0[27]=vec4[27](vec4(-0.285,0.41,0.0522,0.085),vec4(-0.24008,0.23054,0.058,0.045),vec4(-0.362,0.105,0.058,0.0225),vec4(-0.308,0.021,0.058,0.0225),vec4(-0.285,0.41,-0.0522,0.085),vec4(-0.24008,0.23054,-0.058,0.045),vec4(-0.362,0.105,-0.058,0.0225),vec4(-0.308,0.021,-0.058,0.0225),vec4(0.245,0.42,0.0475,0.062),vec4(0.23405,0.26539,0.05,0.0345),vec4(0.258,0.055,0.05,0.022),vec4(0.268,0.021,0.05,0.0228),vec4(0.245,0.42,-0.0475,0.062),vec4(0.23405,0.26539,-0.05,0.0345),vec4(0.258,0.055,-0.05,0.022),vec4(0.268,0.021,-0.05,0.0228),vec4(0.26,0.48,0.,0.092),vec4(-0.395,0.475,0.,0.03),vec4(-0.44054,0.47198,0.,0.03284),vec4(-0.48612,0.46852,0.,0.03557),vec4(-0.53174,0.46473,0.,0.03806),vec4(-0.57745,0.46072,0.,0.04022),vec4(-0.62328,0.4566,0.,0.04195),vec4(-0.66923,0.45248,0.,0.04318),vec4(-0.71536,0.44847,0.,0.04386),vec4(-0.76168,0.44468,0.,0.04397),vec4(-0.80821,0.44122,0.,0.04349));
const vec4 SA1[27]=vec4[27](vec4(-0.285,0.41,0.0522,0.085),vec4(-0.24008,0.23054,0.058,0.04275),vec4(-0.362,0.105,0.058,0.02137),vec4(-0.308,0.021,0.058,0.0225),vec4(-0.285,0.41,-0.0522,0.085),vec4(-0.24008,0.23054,-0.058,0.04275),vec4(-0.362,0.105,-0.058,0.02137),vec4(-0.308,0.021,-0.058,0.0225),vec4(0.245,0.42,0.0475,0.062),vec4(0.23405,0.26539,0.05,0.03277),vec4(0.258,0.055,0.05,0.0209),vec4(0.268,0.021,0.05,0.0228),vec4(0.245,0.42,-0.0475,0.062),vec4(0.23405,0.26539,-0.05,0.03277),vec4(0.258,0.055,-0.05,0.0209),vec4(0.268,0.021,-0.05,0.0228),vec4(0.26,0.48,0.,0.092),vec4(-0.395,0.475,0.,0.026),vec4(-0.44451,0.47172,0.,0.0253),vec4(-0.49404,0.46796,0.,0.0246),vec4(-0.54363,0.46384,0.,0.0239),vec4(-0.59332,0.45948,0.,0.0232),vec4(-0.64313,0.455,0.,0.0225),vec4(-0.69308,0.45052,0.,0.0218),vec4(-0.74322,0.44616,0.,0.0211),vec4(-0.79356,0.44204,0.,0.0204),vec4(-0.84415,0.43828,0.,0.0197));
const vec4 SB0[27]=vec4[27](vec4(-0.24008,0.23054,0.058,0.047),vec4(-0.362,0.105,0.058,0.0235),vec4(-0.3,0.024,0.058,0.0215),vec4(-0.264,0.017,0.058,0.021),vec4(-0.24008,0.23054,-0.058,0.047),vec4(-0.362,0.105,-0.058,0.0235),vec4(-0.3,0.024,-0.058,0.0215),vec4(-0.264,0.017,-0.058,0.021),vec4(0.23405,0.26539,0.05,0.038),vec4(0.258,0.055,0.05,0.0225),vec4(0.274,0.022,0.05,0.022),vec4(0.306,0.017,0.05,0.021),vec4(0.23405,0.26539,-0.05,0.038),vec4(0.258,0.055,-0.05,0.0225),vec4(0.274,0.022,-0.05,0.022),vec4(0.306,0.017,-0.05,0.021),vec4(0.395,0.58,0.,0.062),vec4(-0.44054,0.47198,0.,0.03284),vec4(-0.48612,0.46852,0.,0.03557),vec4(-0.53174,0.46473,0.,0.03806),vec4(-0.57745,0.46072,0.,0.04022),vec4(-0.62328,0.4566,0.,0.04195),vec4(-0.66923,0.45248,0.,0.04318),vec4(-0.71536,0.44847,0.,0.04386),vec4(-0.76168,0.44468,0.,0.04397),vec4(-0.80821,0.44122,0.,0.04349),vec4(-0.855,0.4382,0.,0.04302));
const vec4 SB1[27]=vec4[27](vec4(-0.24008,0.23054,0.058,0.04465),vec4(-0.362,0.105,0.058,0.02232),vec4(-0.3,0.024,0.058,0.02042),vec4(-0.264,0.017,0.058,0.021),vec4(-0.24008,0.23054,-0.058,0.04465),vec4(-0.362,0.105,-0.058,0.02232),vec4(-0.3,0.024,-0.058,0.02042),vec4(-0.264,0.017,-0.058,0.021),vec4(0.23405,0.26539,0.05,0.0361),vec4(0.258,0.055,0.05,0.02137),vec4(0.274,0.022,0.05,0.0209),vec4(0.306,0.017,0.05,0.021),vec4(0.23405,0.26539,-0.05,0.0361),vec4(0.258,0.055,-0.05,0.02137),vec4(0.274,0.022,-0.05,0.0209),vec4(0.306,0.017,-0.05,0.021),vec4(0.395,0.58,0.,0.062),vec4(-0.44451,0.47172,0.,0.0253),vec4(-0.49404,0.46796,0.,0.0246),vec4(-0.54363,0.46384,0.,0.0239),vec4(-0.59332,0.45948,0.,0.0232),vec4(-0.64313,0.455,0.,0.0225),vec4(-0.69308,0.45052,0.,0.0218),vec4(-0.74322,0.44616,0.,0.0211),vec4(-0.79356,0.44204,0.,0.0204),vec4(-0.84415,0.43828,0.,0.0197),vec4(-0.895,0.435,0.,0.019));
const vec3 uHip=vec3(-0.28,0.44,0.),uChest=vec3(0.19,0.45,0.),uHead=vec3(0.44,0.6,0.); // 原始姿勢的頭沒有轉，所以頭的方向就是世界方向
#define HK 1.14
vec3 hq(vec3 p){return (p-uHead)/HK;}
vec3 trunkL(vec3 p){vec3 A=normalize(uChest-uHip);vec3 U=normalize(vec3(-A.y,A.x,0.));vec3 q=p-uHip;return vec3(dot(q,A),dot(q,U),q.z);}
float h1(float n){return fract(sin(n)*43758.5453);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec2 h22(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1+3.)*.3+vn(p*4.3+7.)*.15;}
float spots(vec2 u,float dens,float sz,float el,out float core){ // 不規則塊斑；core＝斑塊中心較淡
 vec2 g=u*dens;g.x/=el;vec2 i=floor(g);float m=9.;vec2 w=vec2(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);vec2 r=h22(c+uSeed);vec2 o=c+.5+(r-.5)*.62+vec2(mod(c.y,2.)*.5,0.);vec2 d=g-o;d.x*=mix(.8,1.35,r.x);float l=length(d)/(.75+r.y*.45);if(l<m){m=l;w=d;}}
 m+= (vn(vec3(u*dens*2.6,uSeed))-.5)*.30;core=smoothstep(sz*.62,sz*.15,m);return smoothstep(sz+.07,sz-.05,m);}

vec3 base,mark,pale;void pal(){
 if(uSp==0){base=vec3(.60,.45,.27);mark=vec3(.10,.065,.04);pale=vec3(.90,.84,.74);}
 else if(uSp==1){base=vec3(.45,.365,.27);mark=vec3(.065,.05,.04);pale=vec3(.76,.69,.58);}
 else if(uSp==2){base=vec3(.82,.50,.23);mark=vec3(.60,.28,.09);pale=vec3(.95,.84,.68);}
 else if(uSp==3){base=vec3(.055,.052,.055);mark=vec3(.03);pale=vec3(.92,.90,.87);}
 else {base=vec3(.90,.87,.82);mark=vec3(.07,.06,.055);pale=vec3(.93,.90,.86);}
 }

#define FIN col*=.80+.34*strand;col*=.92+.16*nz;return col;
vec3 pHead(vec3 p,vec3 n,float nz){vec3 col;float strand;
  vec3 q=hq(p);float az=abs(q.z);col=base;
  bool ear=q.y>.066&&az>.02&&q.x<.03;
  if(ear){vec3 e=q-vec3(-.018,.058,sign(q.z)*.052);vec3 nh=n;float back=nh.x; // 耳背：石虎黑底白斑
   float yy=(q.y-.066)/.07;
   if(back<.12){ if(uSp==0){float sp=length(vec2((q.y-.102)/.021,(az-.0735)/.0205));col=mix(vec3(.93,.90,.85),vec3(.045,.035,.03),smoothstep(.85,1.12,sp));col=mix(base,col,smoothstep(.02,.20,yy+(nz-.5)*.2));}
     else if(uSp==4)col=q.z>0.?mark:vec3(.80,.46,.20);else col=mix(base,mark,uSp<=2?.35:0.); }
   else {vec3 inn=mix(uSp==3?vec3(.25,.18,.17):vec3(.66,.47,.40),pale,.35+.3*nz);col=mix(base,inn,smoothstep(.0,.22,yy));}
  } else {
   if(uSp==0){ // 額頭兩條白線、臉頰兩道黑紋、白嘴
    float up=smoothstep(.004,.03,q.y);float fr=smoothstep(-.075,-.03,q.x);
    float c1=.0165+max(q.y-.02,0.)*.14;float wl=smoothstep(.0085,.0050,abs(az-c1));
    float dk=smoothstep(.0055,.003,abs(az-(c1+.0125)))*smoothstep(.02,.04,q.y)+smoothstep(.0058,.0034,abs(az-.0052))*smoothstep(.028,.045,q.y);
    float top=smoothstep(.02,.055,q.y)*smoothstep(.05,.0,q.x);dk=max(dk,top*smoothstep(.45,.62,sin(az*230.+nz*2.)*.5+.5)*.85);
    col=mix(col,mark,clamp(dk,0.,1.)*.92);col=mix(col,vec3(.96,.93,.87),wl*up*fr);
    float ch=smoothstep(.004,-.012,q.y)*smoothstep(.02,.045,az+q.x*.35);col=mix(col,pale,ch*.95);
    float s1=smoothstep(.0065,.0035,abs(q.y-(-.004-(.06-q.x)*.10)))*step(.040,az)*step(q.x,.062);float s2=smoothstep(.006,.0032,abs(q.y-(-.031-(.05-q.x)*.12)))*step(.044,az)*step(q.x,.055);
    col=mix(col,mark,max(s1,s2)*.95);
    float under=smoothstep(.006,.0,q.y)*smoothstep(.055,.07,q.x);col=mix(col,vec3(.96,.93,.88),under);
    float rim=smoothstep(.0275,.0235,length(q-vec3(.0665,.0135,sign(q.z)*.0375)));col=mix(col,vec3(.05,.035,.03),rim);
   } else {
    float M=smoothstep(.35,.62,sin(az*250.+1.2+q.x*20.+nz*1.5)*.5+.5)*smoothstep(.022,.05,q.y);
    if(uSp<=2)col=mix(col,mark,M*.75);
    if(uSp<=2){float s1=smoothstep(.007,.004,abs(q.y-(-.002-(.06-q.x)*.18)))*step(.042,az)*step(q.x,.06);float s2=smoothstep(.006,.0035,abs(q.y-(-.03-(.05-q.x)*.2)))*step(.044,az)*step(q.x,.05);col=mix(col,mark,max(s1,s2)*.8);}
    float muz=smoothstep(-.006,-.022,q.y)*smoothstep(.035,.065,q.x);if(uSp==3)muz=max(muz,smoothstep(.013+q.x*.02,.006+q.x*.02,az)*step(.03,q.x)*.98);col=mix(col,pale,muz*.92);
    if(uSp==4){if(q.z>.004)col=mix(col,mark,smoothstep(.0,.02,q.y+q.z*.2));else col=mix(col,vec3(.80,.46,.20),smoothstep(-.005,.015,q.y));}
    float rim=smoothstep(.0262,.0232,length(q-vec3(.0665,.0135,sign(q.z)*.0375)));col=mix(col,uSp==3?vec3(.02):vec3(.10,.07,.06),rim*.9);
   }
   if(q.x>.075&&q.y<-.005){float dots=smoothstep(.4,.2,length(fract(vec2(q.x*160.,q.y*150.))-.5))*step(.008,az);col*=1.-.35*dots;}
  }
  strand=vn(vec3(q.x*70.,q.y*210.,q.z*210.));
  FIN}

vec3 pLimb(vec3 p,vec3 n,float nz,int bi){vec3 col;float strand;
  vec4 B4=uSp==0?SA0[bi]:SA1[bi],C4=uSp==0?SB0[bi]:SB1[bi];vec3 a=B4.xyz,b=C4.xyz;float uTailLen=uSp==0?0.46:0.5;vec3 ax=normalize(b-a);float t=dot(p-a,ax);vec3 r=p-a-ax*t;int k=uKind[bi];
  vec3 rf=normalize(cross(ax,abs(ax.z)>.9?vec3(1,0,0):vec3(0,0,1)));vec3 rf2=cross(ax,rf);float ang=atan(dot(r,rf2),dot(r,rf));float rad=length(r);col=base;float core;
  if(k==2){ float T=(float(bi)*.0)+B4.w; // 尾
    float s=t+C4.w*0.;float idx=h1(float(bi)*3.1+uSeed);float tt=float(bi-(uNB-10))/10.+t/length(b-a)/10.; // 尾巴固定放最後 10 節
    if(uSp==0){float sp=spots(vec2(tt*uTailLen,ang*.030),30.,.42,1.1,core);float ring=smoothstep(.50,.66,sin(tt*uTailLen*150.+nz*1.6)*.5+.5);float f=smoothstep(.45,.75,tt);col=mix(col,mark,max(sp*(1.-f),ring*f)*.95);col=mix(col,mark,smoothstep(.95,1.,tt));}
    else if(uSp<=2){float ring=smoothstep(.40,.60,sin(tt*uTailLen*115.+nz*1.5)*.5+.5);col=mix(col,mark,ring*.85);col=mix(col,mark,smoothstep(.9,.97,tt));}
    else if(uSp==4)col=mix(mark,vec3(.80,.46,.20),smoothstep(.4,.6,vn(p*18.)));
  } else if(k==3){ // 頸
    if(uSp==0){float st=smoothstep(.52,.66,sin(ang*7.+nz*1.8)*.5+.5);float upn=smoothstep(-.2,.3,n.y);float sp=spots(vec2(t*1.2,ang*.07),17.,.36,1.5,core);col=mix(col,mark,max(st*upn*.8,sp*(1.-upn)*.9));col=mix(col,pale,smoothstep(-.15,-.6,n.y)*.9);}
    else if(uSp<=2){float st=smoothstep(.45,.62,sin(t*70.+nz*2.)*.5+.5);col=mix(col,mark,st*.65);col=mix(col,pale,smoothstep(-.2,-.7,n.y)*.7);}
    else if(uSp==3)col=mix(col,pale,smoothstep(.0,-.35,n.y-n.x*.8));else col=mix(col,mark,smoothstep(.5,.6,vn(p*9.+uSeed))*smoothstep(0.,.4,n.y));
  } else { // 腳
    float ys=p.y;if(uSp==0){float sp=spots(vec2(t,ang*rad*1.05)+float(bi)*.37,(B4.w>.05?28.:38.),.37,1.12,core);float inn=smoothstep(.0,.8,abs(n.z)*sign(n.z*(a.z)));col=mix(col,mark,sp*.92*smoothstep(.02,.05,p.y));col=mix(col,pale,.35*smoothstep(.12,.0,p.y));}
    else if(uSp<=2){float bd=smoothstep(.50,.68,sin(t*92.+nz*2.2+float(bi))*.5+.5);col=mix(col,mark,bd*.72*smoothstep(.02,.06,p.y));if(uSp==2)col=mix(col,pale,.5*smoothstep(.07,.03,p.y));}
    else if(uSp==3)col=mix(pale,col,smoothstep(.07,.10,p.y+nz*.03));else col=mix(col,vec3(.80,.46,.20),smoothstep(.55,.62,vn(p*8.+uSeed+4.)));
  }
  strand=vn(vec3(t*55.,ang*24.,rad*30.)+float(bi)*2.);
  FIN}

vec3 pTrunk(vec3 p,vec3 n,float nz){vec3 col;float strand;
  vec3 q=trunkL(p);float ph=atan(abs(q.z)*1.12,q.y);float s=q.x;float side=sign(q.z);float r=.115;vec2 u=vec2(s,ph*r);float core;col=base;
  float bel=smoothstep(1.95,2.45,ph+(nz-.5)*.3);
  if(uSp==0){float wx=(vn(p*7.+uSeed)-.5)*.02;
   float sp=spots(u+vec2(wx,side*3.7),24.5,.385,1.36,core);float ds=smoothstep(.55,.68,sin(ph*r*175.+wx*60.)*.5+.5)*smoothstep(.16,.27,vn(vec3(s*13.,ph*3.,side+uSeed)))*smoothstep(.62,.42,ph);
   sp*=smoothstep(.34,.52,ph);col=mix(col,vec3(.70,.56,.38),smoothstep(.7,1.7,ph)*.55);vec3 mk=mix(mark,vec3(.30,.17,.08),core*.55);col=mix(col,mk,max(sp*(1.-bel*.35),ds)*.95);col=mix(col,pale,bel*.85*(1.-sp*.8));}
  else if(uSp<=2){float wp=(vn(vec3(s*9.,ph*2.2,uSeed+side))-.5)*3.6+(vn(vec3(s*26.,ph*6.,uSeed))-.5)*1.5;float st=sin(s*98.+wp+ph*.9*(s-.2)*6.);float brk=smoothstep(.20,.42,vn(vec3(s*17.,ph*3.6,side*2.+uSeed)));
   float b=smoothstep(.10,.52,st)*mix(1.,brk,.75)*smoothstep(2.35,1.8,ph);float dor=smoothstep(.30,.16,ph);col=mix(col,mark,max(b*.93,dor*.85));col=mix(col,pale,bel*.7);}
  else if(uSp==3){float ch=smoothstep(.16,.26,s-(ph-1.6)*.12-.12);col=mix(col,pale,max(bel,ch*smoothstep(1.35,1.75,ph)));}
  else {float a=vn(vec3(s*7.,ph*2.4,uSeed+side)),b=vn(vec3(s*6.+9.,ph*2.2,uSeed+3.+side));float t2=smoothstep(2.,1.4,ph);col=mix(col,vec3(.80,.46,.20),smoothstep(.52,.57,a)*t2);col=mix(col,mark,smoothstep(.56,.60,b)*t2);}
  strand=vn(vec3(s*50.,ph*30.,q.y*20.));
 FIN}
`;var y_=(n,t=0,e=1)=>Math.min(e,Math.max(t,n));var Wu={};function __(n){if(Wu[n])return Wu[n];let t=window.TR_CATS[n],e=Uint8Array.from(atob(t.b),R=>R.charCodeAt(0)),i=new DataView(e.buffer),s=t.n,r=new Float32Array(s*3),o=new Float32Array(s*3),a=[-1,-.1,-.25],c=[1.8,1,.5],l=0;for(let R=0;R<s*3;R++,l+=2)r[R]=a[R%3]+i.getUint16(l,!0)/65535*c[R%3];for(let R=0;R<s;R++){for(let L=0;L<3;L++)o[R*3+L]=i.getInt8(l++)/127;l++}let u=e.slice(l,l+=s*4),f=e.slice(l,l+=s*4),h=new Uint16Array(e.buffer.slice(l,l+t.t*2)),p=n==="L"?0:1,g=Hu(lm,p),x=g.segs.map(R=>R.bone),m=new Float32Array(s*4),d=(R,L)=>{let k=[0,1,2].map(W=>L.b[W]-L.a[W]),z=y_(((R[0]-L.a[0])*k[0]+(R[1]-L.a[1])*k[1]+(R[2]-L.a[2])*k[2])/(k[0]**2+k[1]**2+k[2]**2));return Math.hypot(R[0]-L.a[0]-k[0]*z,R[1]-L.a[1]-k[1]*z,R[2]-L.a[2]-k[2]*z)-L.r1-(L.r2-L.r1)*z};for(let R=0;R<s;R++){let L=[r[R*3],r[R*3+1],r[R*3+2]],k=[0,0,0];for(let K=0;K<4;K++){let O=u[R*4+K],ht=f[R*4+K]/255;k[O<=2?0:O===4?1:2]+=ht}let z=0,W=9;g.segs.forEach((K,O)=>{let ht=d(L,K);ht<W&&(W=ht,z=O)}),Math.hypot(L[0]-g.head.p[0],L[1]-g.head.p[1],L[2])<.1&&(k=[0,1,0]),m.set([...k,z],R*4)}let v=R=>m[h[R]*4+3],y=new Map,_=[],M=new Uint16Array(h.length);for(let R=0;R<h.length;R+=3){let L=v(R+1)===v(R+2)?v(R+1):v(R);for(let k=R;k<R+3;k++){let z=h[k]*256+L,W=y.get(z);W===void 0&&(y.set(z,W=_.length),_.push([h[k],L])),M[k]=W}}let S=_.length,A=new Be,C=(R,L,k)=>{let z=new k(S*L);for(let W=0;W<S;W++)for(let G=0;G<L;G++)z[W*L+G]=R[_[W][0]*L+G];return z},b=C(m,4,Float32Array);for(let R=0;R<S;R++)b[R*4+3]=_[R][1];A.setIndex(new Me(M,1)),A.setAttribute("position",new Me(C(r,3,Float32Array),3)),A.setAttribute("normal",new Me(C(o,3,Float32Array),3)),A.setAttribute("skinIndex",new Me(C(u,4,Uint8Array),4)),A.setAttribute("skinWeight",new Me(C(f,4,Uint8Array),4,!0)),A.setAttribute("part",new Me(b,4)),A.boundingSphere=new kn(new U(0,.35,0),1.3),A.boundingBox=new In(new U(-1.1,0,-.4),new U(.8,.9,.4));let w=Gu(g).map(R=>um(R).invert());return Wu[n]={g:A,inv:w}}var um=n=>new zt().set(n.X[0],n.Y[0],n.Z[0],n.o[0],n.X[1],n.Y[1],n.Z[1],n.o[1],n.X[2],n.Y[2],n.Z[2],n.o[2],0,0,0,1),Ol=5;function b_(n,t,e){let i=new mi({color:"#fff"});return n&&(i.alphaToCoverage=!0),i.onBeforeCompile=s=>{n&&(s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>","gl_FragColor=vec4(outgoingLight,diffuseColor.a);")),Qo(s),Object.assign(s.uniforms,{sky0:tt.sky0,night:tt.night,uSp:{value:t},uSeed:e,uShell:{value:n/Ol},uFur:{value:1}}),i.userData.u=s.uniforms,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 part; varying vec3 vR,vRN,vW,vWN; varying vec3 vPt; flat varying int vB; uniform float uShell;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vR=position; vRN=normal; vPt=part.xyz; vB=int(part.w+.5); { float L=.0105*(1.-.66*smoothstep(.02,.0,length(position-vec3(.44,.60,0.))-.13))*smoothstep(.015,.14,position.y); if(position.y>.672) L*=.35; transformed+=(objectNormal+vec3(-.85,-.25,0.)*uShell)*L*uShell; }`).replace("#include <fog_vertex>",`#include <fog_vertex>
 vW=(modelMatrix*vec4(transformed,1.)).xyz; vWN=normalize(mat3(modelMatrix)*objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR,vRN,vW,vWN; varying vec3 vPt; flat varying int vB; uniform float uShell,night; uniform vec3 sky0;
${jo}
${hm}`).replace("#include <color_fragment>",`
 float fa=1.; vec3 rn=normalize(vRN); float eyeS=0.; float id_=1.; {
  vec3 q=hq(vR); vec3 ec=vec3(.0665,.0135,sign(q.z)*.0375); float de=length(q-ec),dn=length((vec3(q.x,q.y,abs(q.z))-vec3(.1235,-.0165,.004))*vec3(1.,1.25,.8));
  if(uShell>0.){ if(de<.024||dn<.012) discard; float st=vn(vR*vec3(120.,330.,330.)+3.)*.62+vn(vR*vec3(230.,640.,640.))*.45; fa=smoothstep(-.07,.07,st-.34-uShell*.44); if(fa<.2) discard; }
  pal(); float nz=fbm(vR*38.+uSeed); vec3 c=vec3(0.); float w=0.;
  if(de<.0208){ vec3 d=normalize(q-ec),f=normalize(vec3(.90,.06,sign(q.z)*.42)); float a=acos(clamp(dot(d,f),-1.,1.)); vec3 iris=uSp==0?vec3(.52,.36,.13):uSp==3?vec3(.62,.62,.18):vec3(.55,.52,.20); float lat=abs(dot(d,normalize(cross(f,vec3(0.,1.,0.))))); float pup=night>.5?smoothstep(.66,.52,a):smoothstep(.19,.11,lat)*smoothstep(.66,.48,a); c=mix(iris*(1.15-a*.5),vec3(.012),max(pup,smoothstep(.84,1.0,a))); eyeS=smoothstep(.95,.55,a); w=1.; }
  else if(dn<.0098){ c=uSp==0?vec3(.42,.20,.16):uSp==3?vec3(.08):vec3(.55,.28,.24); w=1.; }
  else { if(vPt.x>.01){ c+=pTrunk(vR,rn,nz)*vPt.x; w+=vPt.x; } if(vPt.y>.01){ c+=pHead(vR,rn,nz)*vPt.y; w+=vPt.y; } if(vPt.z>.01){ c+=pLimb(vR,rn,nz,vB)*vPt.z; w+=vPt.z; } }
  c/=max(w,.001); c*=.86+.28*uShell; diffuseColor.rgb=c; diffuseColor.a=fa; }`).replace("#include <emissivemap_fragment>",`
 { vec3 V=normalize(cameraPosition-vW),fn_=normalize(vWN); totalEmissiveRadiance+=diffuseColor.rgb*beam(vW,normalize(fn_+V*.25))*1.05; if(headK.x>.5){ vec3 L=headP-vW; float d=length(L); L/=d; float bk=smoothstep(.965,.998,dot(V,L)); totalEmissiveRadiance+=vec3(.72,1.,.60)*eyeS*bk*min(headCol.r/(1.+d*d*headK.y),3.)*1.8; }
   float rim=pow(1.-max(dot(normalize(vWN),V),0.),3.); totalEmissiveRadiance+=diffuseColor.rgb*sky0*rim*.55*(1.-night); }`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(idm>.5) gl_FragColor=vec4((uSp==0?1.:uSp<=2?2.:3.)/16.,1.,0.,1.);`)},i.customProgramCacheKey=()=>"fur"+(n?1:0),i}var Xu=class{constructor(){this.boneMatrices=new Float32Array(1024),this.boneTexture=null,this.bones=[],this.previousBoneMatrices=null}update(){}computeBoneTexture(){let t=new Bn(this.boneMatrices,16,16,Pn,zn);return t.needsUpdate=!0,this.boneTexture=t,this}dispose(){this.boneTexture?.dispose()}},M_={L:{sp:0},T:{sp:1},O:{sp:2},B:{sp:3},C:{sp:4}},S_=0,fm=[],zl=n=>{for(let t of fm){if(!n){t.fur(Ol);continue}if(!t.g.visible)continue;let e=.45/(Math.hypot(t.x-n.position.x,t.y-n.position.y,t.z-n.position.z)*Math.tan(n.fov*Math.PI/360)*2/n.zoom);t.fur(e>.3?Ol:e>.09?3:1)}};function Vl(n="L",t=1,{shells:e=Ol}={}){let i={value:t},s=M_[n].sp,r=__(s?"C":"L"),o=new Xu,a=new ge,c={g:a,kind:n,sp:s,seed:t,meshes:[],pose:pn.stand,x:0,y:0,z:0,yaw:0,id:++S_},l=new zt,u=new zt,f=new an;for(let p=0;p<=e;p++){let g=new Hs(r.g,b_(p,s,i));g.skeleton=o,g.bindMode="detached",g.bindMatrix=l,g.bindMatrixInverse=l,g.castShadow=!p,g.receiveShadow=!0,g.frustumCulled=!0,g.boundingSphere=r.g.boundingSphere,g.boundingBox=r.g.boundingBox,a.add(g),c.meshes.push(g)}c.reseed=p=>(i.value=c.seed=p,c),c.fur=p=>c.meshes.forEach((g,x)=>{g.visible=x<=p}),c.set=p=>{c.pose=p;let g=Gu(Hu(p,s));for(let x=0;x<Vu;x++)u.copy(um(g[x])).multiply(r.inv[x]),u.toArray(o.boneMatrices,x*16);return o.boneTexture&&(o.boneTexture.needsUpdate=!0),c},c.at=(p,g,x,m=0,d=0)=>(c.x=p,c.y=g,c.z=x,c.yaw=m,a.position.set(p,g,x),a.rotation.set(0,m,d,"YZX"),c);let h={L:.92,T:1,O:1.02,B:.98,C:.95}[n];return a.scale.setScalar(h),c.scale=h,fm.push(c),c.set(pn.stand)}function dm(n,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,s=[new U,new U,new U],r=new U,o=new U,a=new U,c=new U;function l(x){let m=~~(x.x*i),d=~~(x.y*i),v=~~(x.z*i);return`${m},${d},${v}`}let u=n.index?n.toNonIndexed():n,f=u.attributes.position,h={};for(let x=0,m=f.count/3;x<m;x++){let d=3*x,v=s[0].fromBufferAttribute(f,d+0),y=s[1].fromBufferAttribute(f,d+1),_=s[2].fromBufferAttribute(f,d+2);r.subVectors(_,y),o.subVectors(v,y);let M=new U().crossVectors(r,o).normalize();for(let S=0;S<3;S++){let A=s[S],C=l(A);C in h||(h[C]=[]),h[C].push(M)}}let p=new Float32Array(f.count*3),g=new Me(p,3,!1);for(let x=0,m=f.count/3;x<m;x++){let d=3*x,v=s[0].fromBufferAttribute(f,d+0),y=s[1].fromBufferAttribute(f,d+1),_=s[2].fromBufferAttribute(f,d+2);r.subVectors(_,y),o.subVectors(v,y),a.crossVectors(r,o).normalize();for(let M=0;M<3;M++){let S=s[M],A=l(S),C=h[A];c.set(0,0,0);for(let b=0,w=C.length;b<w;b++){let R=C[b];a.dot(R)>e&&c.add(R)}c.normalize(),g.setXYZ(d+M,c.x,c.y,c.z)}}return u.setAttribute("normal",g),u}var ci=n=>{let t=new $e;return n(t),t},qt=Math.sin,mn=Math.cos,Si=Math.PI,to=Si*2,qu="#c98d3a",Yu="#e0ab43",w_=["#b9805a","#a56c48","#c89268","#976040","#b27650"];function $u(n={}){let t={skin:ir(w_),hair:"#2a1c15",robe:"#e9dcc0",pants:"#4a5568",trim:"#a23a28",sash:null,cape:null,long:!1,bald:!1,bare:!1,beard:null,helmet:null,armor:null,belt:"#7a4a28",s:1,lite:!1,hood:null,hat:null,crown:!1,wreath:!1,hairLong:!1,slim:1,child:!1,old:0,shieldBack:!1,greaves:!1,female:!1,...n},e={o:t},i=new ge,s=new ge;i.add(s),i.scale.setScalar(t.s);let r=.88,o=t.female?.9:1,a=[-1,1].map(v=>{let y=new ge;y.position.set(.088*v,r,0);let _=new ge;return _.position.set(0,-.41,.006),y.add(ye(ci(M=>M.ink(t.pants,ut.cloth).tube([[0,.06,0],[0,-.2,.012],[0,-.43,.006]],[.1,.088,.074],9)))),_.add(ye(ci(M=>{M.ink(t.pants,ut.cloth).tube([[0,.02,0],[0,-.13,-.008],[0,t.boots?-.26:-.42,-.002]],[.072,.07,.062],9),t.boots?M.ink(t.boots).tube([[0,-.17,-.004],[0,-.3,-.004],[0,-.43,0]],[.082,.076,.064],9).box(.105,.075,.27,{y:-.468,z:.045,b:.02}):M.ink("#e8e4da").box(.1,.03,.27,{y:-.468,z:.045,b:.008}).ink(t.shoes||"#3b4a5a").box(.095,.06,.25,{y:-.44,z:.042,tx:.012,tz:.04,b:.012}),t.greaves&&M.ink(qu,ut.metal).tube([[0,.04,.014],[0,-.13,.01],[0,-.36,.008]],[.06,.064,.044],8)}))),y.add(_),s.add(y),y.shin=_,y}),c=.8,l=ye(ci(v=>{let y=[[.206*o,c],[.202*o,.86],[.186*o,.93],[.166*o,.99]];if(v.at(0,0,0,0,0,0,[1.05,1,.8]),t.armor){v.ink(t.robe,ut.cloth).lathe(y.map(([_,M])=>[_*.94,M]),16,{flute:.06});for(let _=0;_<12;_++){let M=_/12*to;v.ink(_%2?"#6b3a22":"#7f4728").at(qt(M)*.185,.6,mn(M)*.185,M,.1).box(.082,.32,.022).end(),v.ink(qu,ut.metal).at(qt(M)*.2,.61,mn(M)*.2,M).box(.05,.03,.02).end()}}else v.ink(t.robe,ut.cloth,{vary:.03}).lathe(y,18,{flute:.075});v.end()}),oi);s.add(l);let u=new ge;u.position.y=.94,s.add(u);let f=ye(ci(v=>{let y=t.bare?t.skin:t.robe,_=[[.15*o,-.02],[.158*o,.07],[.186*o,.22],[.2*o,.34],[.172*o,.44],[.075,.5]];if(v.at(0,0,0,0,0,0,[1.04,1,.7]).ink(y,t.bare?0:ut.cloth).lathe(_,14,{smooth:!0}),t.armor&&v.ink(t.armor,ut.metal).lathe([[.17,-.02],[.176,.07],[.2,.22],[.212,.33],[.186,.43],[.09,.47]],16,{smooth:!0}),v.end(),t.vest){let M=[[.222*o,-.13],[.192*o,.02],[.198*o,.22],[.211*o,.34],[.182*o,.435],[.1,.475]];v.at(0,0,0,0,0,0,[1.05,1,.8]).ink(t.vest,ut.cloth);let S=18,A=.34;for(let C=0;C<M.length-1;C++)for(let b=0;b<S;b++){let w=(L,[k,z])=>{let W=Si/2+A+L/S*(to-A*2);return[mn(W)*k,z,qt(W)*k]},R=t.tape&&(C===1||C===0);if(v.ink(R&&C===1?"#e9efe6":t.vest,ut.cloth,{glow:R&&C===1?.12:0}),C===1){let L=[M[1][0]*.55+M[2][0]*.45,.14];v.ink(t.vest,ut.cloth).quad(w(b+1,M[1]),w(b,M[1]),w(b,L),w(b+1,L)),v.ink(t.tape?"#eef2e6":t.vest,ut.cloth,{glow:t.tape?.12:0}).quad(w(b+1,L),w(b,L),w(b,M[2]),w(b+1,M[2]))}else v.quad(w(b+1,M[C]),w(b,M[C]),w(b,M[C+1]),w(b+1,M[C+1]))}v.end()}if(t.towel&&v.ink(t.towel,ut.cloth).tube([[-.1,.2,.135],[-.115,.4,.085],[-.09,.5,-.02],[0,.515,-.07],[.09,.5,-.02],[.115,.4,.085],[.1,.24,.135]],[.026,.032,.036,.038,.036,.032,.026],6),t.armor){v.ink(t.armor,ut.metal);for(let M of[-1,1])v.ball(.085,9,5,{x:M*.205,y:.415,sy:.7,from:.4});v.ink("#a23a28").box(.24,.03,.02,{y:.3,z:.146})}t.sash&&(v.ink(t.sash,ut.cloth,{vary:.04}).tube([[-.17,.47,.02],[-.06,.39,.145],[.1,.18,.155],[.2,0,.06],[.19,.02,-.09],[.02,.26,-.16],[-.14,.45,-.09],[-.17,.47,.02]],[.05,.062,.07,.066,.062,.068,.058,.05],7),v.quad([.21,.04,.11],[.25,-.46,.15],[.28,-.46,-.05],[.22,.04,-.05]).quad([.13,.02,.15],[.15,-.5,.18],[.25,-.46,.15],[.21,.04,.11])),v.ink(t.skin).cyl(.056,.052,.12,9,{y:.455}),t.female&&v.ink(t.skin).ball(.1,9,5,{y:.43,z:.03,sx:1.5,sy:.35,sz:.9})}),oi);if(u.add(f),t.cape){let v=ye(ci(y=>{let S=t.capeLen||1.02,A=(C,b)=>{let w=C/7*2-1,R=b/6;return[w*(.19+R*.13),.46-R*S,-.1-R*.16-(1-w*w)*(.05+R*.05)+qt(C*2.1)*.018*R]};for(let C=0;C<7;C++)for(let b=0;b<6;b++){y.ink(b===5?t.trim:t.cape,ut.cloth,{vary:.03});let w=(R,L)=>(L/6)**2*.06;y.quad(A(C,b+1),A(C+1,b+1),A(C+1,b),A(C,b),null,[w(C,b+1),w(C+1,b+1),w(C+1,b),w(C,b)])}y.ink(t.cape,ut.cloth).tube([[-.19,.455,-.09],[-.17,.47,.07],[0,.435,.125],[.17,.47,.07],[.19,.455,-.09]],[.03,.035,.03,.035,.03],6),y.ink(Yu,ut.metal).ball(.028,7,5,{x:-.13,y:.465,z:.115})}),oi,{wind:!0});u.add(v),e.capeM=v}let h=new ge;h.position.set(0,.575,0);let p=t.child?1.22:1.06;if(h.scale.setScalar(p),u.add(h),h.add(ye(ci(v=>{v.ink(t.skin,0,{vary:.012}).ball(.112,14,10,{y:.1,z:-.006,sx:.92,sy:1.06,sz:1.05}),v.ball(.082,12,7,{y:.022,z:.026,sx:.92,sy:.82,sz:.92}),v.box(.03,.058,.036,{y:.045,z:.104,tx:.008,tz:.013,b:.005}),v.box(.018,.05,.036,{x:-.105,y:.05,z:-.005}).box(.018,.05,.036,{x:.105,y:.05,z:-.005}),v.ink(new bt(t.skin).multiplyScalar(.93)).box(.14,.014,.02,{y:.122,z:.094,tz:.004});let y=t.hair,_=(M=15,S=.15)=>{if(t.cap||t.hat)return v.ink(y,ut.wood,{vary:.1}).ball(.119,14,8,{y:.092,z:-.04,sx:.97,sy:.86,sz:.96});v.ink(y,ut.wood,{vary:.12}).ball(.122,12,7,{y:.112,z:-.016,sx:.97,sy:1.08,sz:1.04,from:.5}).ball(.11,10,6,{y:.07,z:-.036,sx:.98,sy:1});for(let A=0;A<M;A++){let C=A/M*to;mn(C)>.55&&t.hairLong||v.ball(.032,5,4,{x:qt(C)*.103,y:S+(mn(C)>.3?.035:-.01)+Y(-.012,.02),z:mn(C)*.104-.014})}};if(!t.bald)_();else{v.ink(y,ut.wood);for(let M=0;M<9;M++){let S=Si*.5+M/8*Si;v.ball(.032,5,4,{x:mn(S-Si/2)*0+qt(S)*.104,y:.075,z:mn(S)*.1-.012})}}if(t.hairLong){v.ink(y,ut.wood,{vary:.1});for(let M=0;M<11;M++){let S=Si*.42+M/10*Si*1.16,A=qt(S)*.108,C=mn(S)*.104-.02;v.tube([[A,.13,C],[A*1.16,0,C*1.1],[A*1.18,-.16,C*1.25-.02],[A*.95,-.32-M%3*.04,C*1.3-.03]],[.04,.042,.036,.012],6)}}if(t.beard){v.ink(t.beard,ut.wood,{vary:.1});let M=t.beardLen||1;v.ball(.075,10,6,{y:-.02*M,z:.04,sx:1.05,sy:1.05*M,sz:.95,to:.78});for(let S of[-1,1])v.tube([[S*.092,.085,.02],[S*.088,.03,.045],[S*.05,-.03*M,.085]],[.022,.032,.028],5);v.tube([[-.045,.026,.104],[0,.036,.118],[.045,.026,.104]],[.008,.015,.008],5)}if(t.crown){v.ink(Yu,ut.metal).lathe([[.128,.15],[.134,.165],[.13,.21]],18);for(let M=0;M<9;M++){let S=M/9*to;v.at(qt(S)*.13,.2,mn(S)*.13-.008,S).box(.05,.075,.014,{tx:.018}).end()}}if(t.wreath){for(let M=0;M<16;M++){let S=M/16*to;v.ink(M%2?"#6f8f45":"#86a653",ut.leaf).at(qt(S)*.126,.158,mn(S)*.126-.008,S+.5,-.4).box(.03,.065,.012,{tx:.008}).end()}v.ink("#efe6d2",ut.cloth).tube([[-.11,.14,-.06],[-.135,0,-.05],[-.13,-.14,-.02]],[.012,.014,.012],4).tube([[.11,.14,-.06],[.135,0,-.05],[.13,-.14,-.02]],[.012,.014,.012],4)}if(t.hood&&v.ink(t.hood,ut.cloth).ball(.142,13,7,{y:.105,z:-.024,sy:1.08,from:.42}).tube([[-.125,.12,.03],[-.14,0,0],[-.11,-.12,-.02]],[.03,.045,.05],6).tube([[.125,.12,.03],[.14,0,0],[.11,-.12,-.02]],[.03,.045,.05],6).ball(.13,10,6,{y:-.02,z:-.05,sy:1.2}),t.hat&&v.ink(t.hat,ut.thatch).lathe([[.285,.125],[.275,.135],[.14,.215],[.03,.3],[.001,.305]],22).ink("#6b4a2a").lathe([[.283,.118],[.12,.2],[.001,.22]],22,{inside:!0}).ink("#c9554a",ut.cloth).tube([[-.115,.13,.02],[-.1,0,.03],[0,-.055,.055],[.1,0,.03],[.115,.13,.02]],.009,5),t.cap){v.ink(t.cap,ut.cloth).ball(.128,14,7,{y:.115,z:-.012,sx:.98,sy:1.02,sz:1.06,from:.5}).lathe([[.13,.112],[.131,.128]],16);let M=[];for(let S=0;S<=10;S++){let A=-Si/2+(S/10-.5)*2;M.push([qt(A+Si/2)*.122,-.1-mn(A+Si/2)*.115])}v.at(0,.118,0,0,-Si/2-.12).prism([...M.map(([S,A])=>[S,A]),[.112,-.045],[0,-.105],[-.112,-.045]].map(([S,A])=>[S,A]),.012).end()}if(t.glass){v.ink("#26282c");for(let M of[-1,1]){let S=[];for(let A=0;A<=14;A++){let C=A/14*to;S.push([M*.041+mn(C)*.031,.092+qt(C)*.025,.122])}v.tube(S,.0036,4,{cap:!1}),v.tube([[M*.071,.096,.12],[M*.108,.1,.02]],.0034,4)}v.tube([[-.011,.096,.123],[.011,.096,.123]],.0036,4)}}),oi)),t.lite)h.add(ye(ci(v=>{v.ink("#2b1a12");for(let y of[-1,1])v.ball(.0145,6,4,{x:y*.04,y:.092,z:.1,sy:.8,sz:.4});v.ink(t.hair).box(.04,.01,.012,{x:-.04,y:.114,z:.1}).box(.04,.01,.012,{x:.04,y:.114,z:.1}),v.ink("#7c2f26").ball(.017,6,4,{y:.012,z:.102,sy:.4,sz:.35})}),Mn,{cast:!1}));else{let v=new ge;v.position.set(0,.092,.098),v.add(ye(ci(_=>{for(let M of[-1,1])_.ink("#fbf5e6").ball(.021,9,6,{x:M*.04,sx:1.05,sy:.74,sz:.42}),_.ink("#2b1a12").ball(.0112,8,5,{x:M*.039,y:-.001,z:.0075,sz:.35})}),Mn,{cast:!1})),h.add(v),e.eyes=v;let y=t.bald&&t.beard?t.beard:t.hair;e.brows=[-1,1].map(_=>{let M=ye(ci(S=>S.ink(y,ut.wood).box(.046,.012,.014,{x:0,y:-.006,tx:.004})),Mn,{cast:!1});return M.position.set(_*.041,.121,.108),h.add(M),M}),e.mouth=ye(ci(_=>{_.ink("#7c2f26").ball(.021,8,5,{sy:.55,sz:.35})}),Mn,{cast:!1}),e.mouth.position.set(0,.012,.1035),h.add(e.mouth)}let g=[-1,1].map(v=>{let y=new ge;y.position.set(.205*v*o,.4,0),y.add(ye(ci(S=>{S.ink(t.skin).tube([[0,0,0],[.012*v,-.27,0]],[.052,.042],7),S.ink(t.robe,ut.cloth).tube([[-.01*v,.035,0],[.004*v,-.05,0],[.013*v,t.sleeve?-.29:-.175,0]],t.sleeve?[.06,.068,.055]:[.062,.072,.07],9),t.armor&&S.ink(t.robe,ut.cloth).tube([[0,0,0],[.012*v,-.12,0]],[.066,.07],8)})));let _=new ge;_.position.set(.012*v,-.27,0),_.add(ye(ci(S=>{t.sleeve&&S.ink(t.robe,ut.cloth).tube([[0,.02,0],[0,-.205,0]],[.054,.042],8),S.ink(t.skin).tube([[0,0,0],[0,-.23,0]],[.042,.03],7).ball(.034,8,6,{y:-.262,sy:1.15,sz:.8,sx:.75}),S.tube([[-0*v,-.245,.018],[-.004*v,-.285,.038]],[.014,.01],5),(t.greaves||t.crown)&&S.ink(t.crown?Yu:qu,ut.metal).cyl(.036,.038,.05,8,{y:-.205})})));let M=new ge;return M.position.set(0,-.262,.005),_.add(M),y.add(_),u.add(y),y.fore=_,y.hand=M,y});Object.assign(e,{g:i,root:s,spine:u,head:h,arms:g,legs:a,skirt:l,x:0,y:0,z:0,yaw:0,v:0,ph:Y(6),t:Y(20),act:"idle",mood:"calm",talking:!1,look:null,blink:Y(4),faceTo:null,path:null,sp:0});let x=e.J={y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:0,hy:0,hz:0,R:[0,-.07,-.18],L:[0,.07,-.18],tR:[0,0],tL:[0,0],lsR:0,lsL:0},m={},d=()=>({y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:-t.old*.12,hy:0,hz:0,R:[.02,-.09,-.2],L:[.02,.09,-.2],tR:[0,0],tL:[0,0],lsR:0,lsL:0});return e.kick=0,e.tick=v=>{e.t+=v;let y=e.t,_=e.v>.08,M=Math.min(1,e.v/5);e.v=vi(e.v,e.sp,12,v),e.ph+=v*(1.4+e.v*2.05);let S=Object.assign(m,d()),A=mm[e.act];if(A?.(S,y,e,t),e.talking&&!e.noTalkArms&&(e.act==="idle"||e.act==="talk")&&mm.talk(S,y,e,t),_){let b=qt(e.ph),w=.3+M*.55;S.tR=[b*w,Math.max(0,mn(e.ph))*(.5+M*.9)+.08],S.tL=[-b*w,Math.max(0,-mn(e.ph))*(.5+M*.9)+.08],S.bx+=M*.13,S.y+=Math.abs(mn(e.ph))*.045*M-.015,S.ty+=b*.1*M,!e.armsBusy&&!E_.has(e.act)&&(S.R=[-b*w*.9,-.1,-.35-M*.8],S.L=[b*w*.9,.1,-.35-M*.8])}else{let b=qt(y*1.6)*.012;S.tx+=b,S.R[0]+=b,S.L[0]+=b,S.bz+=qt(y*.55+e.ph*0)*.008}if(e.look!=null){let b=e.look-e.yaw;b=Math.atan2(qt(b),mn(b)),S.hy+=ne(b,-1,1)*.8,S.ty+=ne(b,-1,1)*.16}e.lookY!=null&&(S.hx+=e.lookY),e.nod&&(S.hx+=qt(y*7)*.12*e.nod);let C=1-Math.exp(-(e.snap||9)*v);for(let b of["y","bx","bz","tx","ty","tz","hx","hy","hz"])x[b]+=(S[b]-x[b])*C;for(let b of["R","L","tR","tL"])for(let w=0;w<x[b].length;w++)x[b][w]+=(S[b][w]-x[b][w])*(_&&b[0]==="t"?1:C);s.position.y=x.y,s.rotation.set(x.bx,0,x.bz),u.rotation.set(x.tx,x.ty,x.tz),h.rotation.set(x.hx,x.hy,x.hz);for(let[b,w]of[[0,"R"],[1,"L"]]){g[b].rotation.set(x[w][0],0,x[w][1]),g[b].fore.rotation.x=x[w][2];let R=x["t"+w],L=t.long&&!A_.has(e.act)?.55:1;a[b].rotation.x=-R[0]*L,a[b].shin.rotation.x=R[1]*L}if(l.scale.z=1+Math.abs(x.tR[0]-x.tL[0])*.42+Math.max(0,x.tR[0],x.tL[0])*(t.long?.3:.55),l.position.z=Math.max(0,x.tR[0],x.tL[0])*.07,e.capeM&&(e.capeM.rotation.x=M*.55+qt(y*1.7)*.03,e.capeM.scale.x=1+M*.1),e.eyes){e.blink-=v,e.blink<0&&(e.blink=1.6+Math.random()*3.4);let b=pm[e.mood]||pm.calm;e.eyes.scale.y=e.blink<.11?.12:vi(e.eyes.scale.y,b.eye,10,v),e.brows.forEach((R,L)=>{R.rotation.z=vi(R.rotation.z,(L?1:-1)*b.brow,8,v),R.position.y=vi(R.position.y,.121+b.up,8,v)});let w=e.talking?.5+Math.abs(qt(y*11))*Math.abs(qt(y*4.3+1))*2:b.open;e.mouth.scale.y=vi(e.mouth.scale.y,w,18,v),e.mouth.scale.x=vi(e.mouth.scale.x,b.wide,10,v)}},e.g.updateMatrixWorld(!0),T_(e),e.hold=(v,y=0,_=Mn)=>{let M=v.isObject3D?v:ye(v,_);return g[y].hand.add(M),M},e.place=(v,y,_=0,M)=>(e.x=v,e.z=y,e.yaw=_,M!=null&&(e.y=M),e.path=null,e.sp=0,i.position.set(v,e.y,y),i.rotation.y=_,e),e}var gm=new ds;gm.mask=0;function T_(n){let t=[],e={position:[],normal:[],color:[],aux:[]},i=[],s=!1;n.g.traverse(l=>{if(!l.isMesh)return;let u=dm(l.geometry,1),f=t.length;t.push(l);for(let h in e){let p=u.attributes[h].array,g=e[h];for(let x=0;x<p.length;x++)g.push(p[x])}for(let h=u.attributes.position.count;h--;)i.push(f,0,0,0);l.customDepthMaterial&&(s=!0),u.dispose(),l.layers=gm,l.castShadow=!1});let r=new Be,o=i.length/4;for(let l in e)r.setAttribute(l,new Se(e[l],l==="aux"?4:3));r.setAttribute("skinIndex",new Vs(i,4));let a=new Float32Array(o*4);for(let l=0;l<o;l++)a[l*4]=1;r.setAttribute("skinWeight",new Me(a,4));let c=new Hs(r,oi);c.castShadow=c.receiveShadow=!0,c.bind(new Do(t,t.map(()=>new zt)),new zt),c.boundingSphere=new kn(new U(0,1,0),1.7),c.boundingBox=new In(new U(-1,0,-1),new U(1,2.2,1)),s&&(c.customDepthMaterial=vl),n.g.add(c),n.skin=c}var pm={calm:{brow:0,up:0,eye:1,open:.45,wide:1},worry:{brow:.38,up:.006,eye:1.1,open:.5,wide:.85},angry:{brow:-.45,up:-.007,eye:.82,open:.5,wide:1.1},scared:{brow:.42,up:.014,eye:1.35,open:1.3,wide:.8},sad:{brow:.5,up:0,eye:.75,open:.35,wide:.8},happy:{brow:.08,up:.01,eye:.85,open:.9,wide:1.45},sly:{brow:-.18,up:.004,eye:.62,open:.35,wide:1.25}},A_=new Set(["sit","kneel","dig","burn","lie"]),E_=new Set(["bound","carry","cheerwalk","torch","spear","pull","cross"]),mm={idle(){},talk(n,t){n.R=[-.62+.28*qt(t*2.9),-.18-.1*qt(t*1.7),-1.15+.35*qt(t*2.3)],n.L=[-.32+.16*qt(t*2.4+1),.14,-.95+.2*qt(t*1.9)],n.hx+=.05*qt(t*2.6),n.hz+=.05*qt(t*1.3)},point(n,t){n.R=[-1.52,-.1,-.06],n.L=[-.1,.1,-.3],n.hx=-.03},pointUp(n){n.R=[-2,-.12,-.1]},cheer(n,t,e){let i=t*6.5;n.R=[-2.75+.22*qt(i),-.22,-.35],n.L=[-2.75+.22*qt(i+.6),.22,-.35],n.y=Math.max(0,qt(i))*.07,n.hx=-.16},wave(n,t){n.R=[-2.6,-.35+.25*qt(t*8),-.3]},bound(n,t){n.R=[-.42,.3,-.8],n.L=[-.42,-.3,-.8],n.tx=.16,n.hx=.12,n.ty=.03*qt(t*13)},tremble(n,t){let e=.035*qt(t*31);n.R=[-.85+e,.34,-1.75],n.L=[-.85-e,-.34,-1.75],n.tx=.13,n.hz=.06+e,n.ty=e},reach(n,t){let e=.03*qt(t*29);n.R=[-1.2+e,.05,-.35],n.L=[-1.12-e,-.05,-.45],n.tx=.14,n.hx=-.05},kneel(n){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.18,n.L=[-.75,.02,-.5],n.R=[-.15,-.1,-.4],n.hx=.28},dig(n,t){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.52,n.R=[-1+.22*qt(t*6),.12*qt(t*3),-.35],n.L=[-.9,.02,-.3],n.hx=.12},burn(n,t){n.y=-.36,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=-.05,n.R=[-1,.3,-2+.1*qt(t*24)],n.L=[-1,-.35,-1.8]},shade(n){n.R=[-1.55,-.62,-2.15],n.L=[-.1,.16,-.5],n.tx=.05,n.hx=-.02},listen(n){n.tx=.22,n.hz=-.28,n.R=[-1.5,-.15,-.9],n.L=[-1.35,.15,-.6],n.bx=.06,n.tL=[.35,.3],n.tR=[-.12,.1]},up(n,t){n.R=[-2.75,-.1,-.2+.05*qt(t*5)],n.L=[-.3,.1,-.6],n.hx=-.55,n.tx=-.06},aim(n){n.R=[.55,-.35,-1.75],n.L=[-1.45,.1,-.05],n.ty=-.55,n.hy=.5,n.tL=[.35,.1],n.tR=[-.3,.15],n.tx=-.1},throwR(n){n.R=[-1.9,-.1,-.1],n.L=[.3,.15,-.4],n.ty=.4,n.tx=.28,n.tL=[.5,.35],n.tR=[-.45,.1]},pull(n,t,e){n.bx=-.16,n.R=[-1.15,.1,-.3],n.L=[-1,-.1,-.45],n.tx=-.12},drag(n,t){n.bx=.42,n.R=[.5,-.05,-.4],n.L=[.35,.05,-.5],n.hx=-.2},cross(n){n.R=[-.78,.5,-1.55],n.L=[-.82,-.46,-1.5],n.hx=.02},shrug(n,t){n.R=[-.35,-.3,-1.55],n.L=[-.35,.3,-1.55],n.hz=.12,n.y=0},down(n){n.hx=.48,n.tx=.14,n.R=[-.1,.02,-.2],n.L=[-.1,-.02,-.2]},away(n){n.hx=.3,n.tx=.1},fear(n,t){n.R=[-1.5,.2,-1.7+.06*qt(t*20)],n.L=[-1.6,-.2,-1.6],n.tx=-.22,n.bx=-.06,n.tR=[-.3,.25],n.hx=-.05},carry(n){n.R=[-2.85,-.32,-.55],n.L=[-2.85,.32,-.55]},torch(n,t){n.R=[-1.05,-.12,-1.05+.03*qt(t*3)]},torchUp(n,t){n.R=[-2.3,-.14,-.35+.04*qt(t*4)],n.hx=-.1},spear(n){n.R=[-.55,-.16,-1.35]},guard(n){n.R=[-1.2,-.05,-.75],n.L=[-.6,.1,-1.1],n.tL=[.28,.28],n.tR=[-.28,.2],n.tx=.12},sit(n){n.y=-.4,n.tR=[1.5,1.45],n.tL=[1.42,1.5],n.R=[-.55,0,-.55],n.L=[-.55,0,-.6]},scepter(n){n.R=[-.75,-.28,-1.2]},axe(n,t){let e=t*1.25%1,i=e<.55?e/.55:1-(e-.55)/.45*1,s=e<.55?-2.9*i:-2.9+2.2*((e-.55)/.45);n.R=[s,.12,-.4],n.L=[s,-.12,-.5],n.tx=e<.55?-.15:.3},climb(n,t){let e=qt(t*5);n.R=[-2.6+e*.35,.08,-.5],n.L=[-2.6-e*.35,-.08,-.5],n.tR=[.5+e*.3,.9],n.tL=[.5-e*.3,.9]},lie(n){n.bx=-1.45,n.y=-.72,n.R=[-.4,-.5,-.3],n.L=[-.2,.6,-.3]},writhe(n,t){n.R=[-2.3+.4*qt(t*4),-.55,-.7],n.L=[-2.2+.4*qt(t*4.7),.55,-.8],n.tx=-.22+.1*qt(t*3),n.tz=.15*qt(t*3.4),n.hx=-.35},ear(n){n.R=[-1.9,-.35,-2.2],n.tx=.2,n.hz=-.2}};var{sin:Zu,cos:C_,PI:xm}=Math,R_=xm*2,Ju="#2a5a9c",I_=n=>{n.ink("#1b1b1c",ut.plain).at(0,0,0,0,xm/2).cyl(.31,.31,.2,18,{y:-.1,bottom:!0}).ink("#a7acae",ut.metal).cyl(.18,.16,.02,14,{y:.1}).cyl(.16,.18,.02,14,{y:-.12,bottom:!0}).end()};function vm(){let n=new $e;for(let e of[1.35,-1.15])for(let i of[-.66,.66])n.in([e,.31,i],I_);n.ink("#2a2b2d").box(3.6,.16,.9,{y:.42,x:-.1}),n.ink(Ju,0,{vary:.01}).box(1.42,.72,1.52,{x:1.18,y:.46,b:.05}).prism([[.52,1.16],[1.88,1.16],[1.6,1.86],[.56,1.9]],1.46,{z:0}).box(1.12,.05,1.42,{x:1.07,y:1.87}),n.ink("#1a242c",ut.metal).prism([[1.875,1.2],[1.915,1.2],[1.64,1.8],[1.6,1.8]],1.28).prism([[.74,1.22],[1.66,1.22],[1.46,1.78],[.76,1.78]],1.475),n.ink("#e9e6d8",0,{glow:.25}).box(.05,.16,.26,{x:1.885,y:.74,z:.52}).box(.05,.16,.26,{x:1.885,y:.74,z:-.52}).ink("#e8852e",0,{glow:.15}).box(.05,.08,.16,{x:1.88,y:.62,z:.6}).box(.05,.08,.16,{x:1.88,y:.62,z:-.6}).ink("#25282b").box(.1,.16,1.5,{x:1.9,y:.4}).ink("#e9e7de").box(.02,.13,.34,{x:1.96,y:.43}),n.ink("#23262a").box(.05,.2,.12,{x:1.62,y:1.25,z:.92}).box(.05,.2,.12,{x:1.62,y:1.25,z:-.92}),n.ink("#3b66a0",ut.plankX).box(2.5,.06,1.62,{x:-.8,y:.74});for(let e of[-.8,.8])n.ink(Ju).box(2.5,.34,.04,{x:-.8,y:.8,z:e}).ink("#214a82").box(2.5,.04,.055,{x:-.8,y:.96,z:e});n.ink(Ju).box(.04,.34,1.62,{x:-2.05,y:.8}).box(.05,1.12,1.5,{x:.44,y:.78}),n.ink("#b02a20",0,{glow:.3}).box(.03,.1,.16,{x:-2.08,y:.6,z:.62}).box(.03,.1,.16,{x:-2.08,y:.6,z:-.62});for(let[e,i,s,r]of[[-.3,-.35,.8,"#c0483a"],[-.3,.35,.8,"#c0483a"],[-1,-.35,.8,"#2f63a8"],[-1,.35,.8,"#c0483a"],[-.3,-.35,1.16,"#2f63a8"],[-1.6,.2,.8,"#c0483a"]])n.ink(r).box(.62,.32,.52,{x:e,y:s,z:i}),n.ink("#d8c27a").box(.54,.05,.44,{x:e,y:s+.3,z:i});return ye(n,oi)}function ym(){let n=new ge,t=new $e;t.ink("#262a2e",ut.plain,{vary:.02}),t.poly([[-1.5,-.44,-.62],[1.7,-.44,-.62],[1.7,-.36,-1.02],[-1.5,-.36,-1.02]]).box(3.2,.5,.12,{x:.1,y:-.94,z:-.62}),t.ink("#1d2023").box(3.2,.05,.34,{x:.1,y:-.42,z:-.94}),t.ink("#30363c").at(0,-.4,-.8).box(.52,.13,.16,{b:.03}).end(),t.ink("#1c1f22"),t.tube([[-.98,-.4,-1.02],[-.8,.6,-.74]],.045,6).tube([[1.62,-.4,-1.02],[1.36,.6,-.74]],.045,6),t.box(2.6,.1,.5,{x:.3,y:.56,z:-.6}),t.ink("#111416").at(.36,.4,-.7,-.22).box(.3,.085,.025,{b:.01}).end().tube([[.36,.47,-.7],[.36,.58,-.68]],.008,5),t.ink("#0d1012").tube([[-.55,-.36,-1],[.05,-.31,-1.02]],.01,4).tube([[.45,-.36,-1],[1.05,-.31,-1.02]],.01,4);let e=ye(t,oi,{cast:!1,receive:!1});n.add(e);let i=new $e,s=[];for(let l=0;l<=26;l++){let u=l/26*R_;s.push([C_(u)*.205,Zu(u)*.205,0])}i.ink("#17191b").tube(s,.016,7,{cap:!1}).ink("#22262a").ball(.055,10,6,{sz:.4}).box(.36,.03,.02,{y:-.03}).box(.03,.17,.02,{y:-.19});let r=ye(i,Mn,{cast:!1,receive:!1});r.position.set(0,-.4,-.52),r.rotation.x=-.42,n.add(r);let o=new $e;o.ink("#c43a2c",ut.cloth).box(.044,.062,.008,{y:-.13}).ink("#e7b84a").box(.036,.01,.01,{y:-.085}).box(.02,.024,.01,{y:-.115}).ink("#c43a2c").tube([[0,0,0],[0,-.07,0]],.002,4).tube([[0,-.13,0],[0,-.19,0]],.004,4);let a=ye(o,Mn,{cast:!1,receive:!1});a.position.set(.36,.39,-.69),n.add(a);let c=new $e;return c.ink("#7fd6a8",0,{glow:1.1,vary:0}).box(.05,.012,.004,{x:-.12,y:-.3,z:-.715}).ink("#ffb14a",0,{glow:1.1,vary:0}).box(.03,.012,.004,{x:.12,y:-.3,z:-.715}),n.add(ye(c,Mn,{cast:!1})),n.traverse(l=>{l.frustumCulled=!1}),n.sway=(l,u,f)=>{a.rotation.z=Zu(l*2.6)*.05*(u/16)+f*.02,a.rotation.x=-f*.055,r.rotation.z=Zu(l*.7)*.04*(u/16)},n}var We=480,Ge=320,Ku=216,ju=144,da,Hl,Cs,tf,ef,_m,fa,P_=n=>n<5.6||n>18.6;function L_(){da=new Ye(We,Ge,{type:xi,samples:4,depthTexture:new Gi(We,Ge,si)}),Hl=new Ye(We,Ge,{depthBuffer:!1}),Cs=new on(42,We/Ge,.1,1400),fa=new Uint8Array(We*Ge*4),tf=new Xs({glslVersion:Zs,depthTest:!1,depthWrite:!1,uniforms:{t:{value:da.texture},d:{value:da.depthTexture},ex:{value:1},ir:{value:0},seed:{value:0},nf:{value:new Wt}},vertexShader:"in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position,1.); }",fragmentShader:`precision highp float; in vec2 uv; out vec4 o; uniform sampler2D t,d; uniform float ex,ir,seed; uniform vec2 nf; float h(vec2 p){ return fract(sin(dot(p+seed,vec2(12.9898,78.233)))*43758.5453); }
   void main(){ vec2 px=1./vec2(${We}.,${Ge}.); vec3 c=texture(t,uv).rgb; vec3 bl=(texture(t,uv+px*vec2(1.2,0.)).rgb+texture(t,uv-px*vec2(1.2,0.)).rgb+texture(t,uv+px*vec2(0.,1.2)).rgb+texture(t,uv-px*vec2(0.,1.2)).rgb)*.25; c=mix(c,bl,.35); c*=ex; vec2 q=uv-.5; float v=1.-dot(q,q)*(ir>.5?1.35:.55);
    if(ir>.5){ float g=dot(c,vec3(.50,.62,.10)); vec3 hot=max(bl*ex-.9,0.); g+=dot(hot,vec3(.3)); g=g/(1.+g*.62)*1.35; g=pow(clamp(g*v,0.,1.),1./2.1); float n=(h(gl_FragCoord.xy)-.5)*.055+(h(floor(gl_FragCoord.xy*.5))-.5)*.03; o=vec4(vec3(clamp(g+n+.018,0.,1.))*vec3(.98,1.,.99),1.); }
    else { float p=max(c.r,max(c.g,c.b)); if(p>.72) c*=(1.-.0784/(p-.44))/p; float L=dot(c,vec3(.21,.72,.07)); c=mix(vec3(L),c,.90); c=clamp(c*v,0.,1.); c=mix(c,c*c*(3.-2.*c),.22); c=pow(c,vec3(1./2.2)); o=vec4(clamp(c+(h(gl_FragCoord.xy)-.5)*.022,0.,1.),1.); } }`});let n=new Be;n.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));let t=new Ee(n,tf);t.frustumCulled=!1,ef=new ms,ef.add(t),_m=new Xi(-1,1,1,-1,0,1)}var D_=()=>({h:or.h,k:tt.headK.value.clone(),c:tt.headCol.value.clone(),p:tt.headP.value.clone(),f:st.S.focus.clone(),s:st.S.sky.visible,l:[tt.lampC.value[0].clone(),tt.lampC.value[1].clone()]});function bm(n,t,{seed:e=7,wind:i=0}={}){da||L_(),Dl(),zl(null);let s=st.S,r=st.R,o=D_(),a=P_(t),c=tt.time.value;tt.time.value=11+e*.37+i,s.focus.set(n.l[0],0,n.l[2]),As(s,t),Cs.position.set(...n.p),Cs.lookAt(...n.l),Cs.fov=n.fov||42,Cs.updateProjectionMatrix(),Cs.updateMatrixWorld(),a?(s.sun.intensity=.015,s.hemi.intensity=.02,s.fill.intensity=0,s.scene.fog.density=0,s.sky.visible=!1,tt.headK.value.set(2,.085),tt.headP.value.set(n.p[0]+.03,n.p[1]+.12,n.p[2]),tt.headCol.value.setRGB(3.1,3.1,3.1),tt.lampC.value[0].setScalar(0),tt.lampC.value[1].setScalar(0),st.exposure=1):tt.headK.value.x=0;let l=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!0,r.setRenderTarget(da),r.setClearColor(0,1),r.clear(),r.render(s.scene,Cs);let u=tf.uniforms;return u.ex.value=st.exposure,u.ir.value=a?1:0,u.seed.value=e,r.setRenderTarget(Hl),r.render(ef,_m),{ir:a,back(){tt.time.value=c,r.setRenderTarget(null),r.shadowMap.autoUpdate=l,tt.headK.value.copy(o.k),tt.headCol.value.copy(o.c),tt.headP.value.copy(o.p),s.focus.copy(o.f),s.sky.visible=o.s,tt.lampC.value[0].copy(o.l[0]),tt.lampC.value[1].copy(o.l[1]),As(s,o.h)}}}function Mm(n,t,e){let i=document.createElement("canvas");i.width=We,i.height=Ge;let s=i.getContext("2d",{willReadFrequently:!0}),r=s.createImageData(We,Ge),o=r.data;for(let a=0;a<Ge;a++)o.set(n.subarray((Ge-1-a)*We*4,(Ge-a)*We*4),a*We*4);return s.putImageData(r,0,0),s.fillStyle="#101010",s.fillRect(0,Ge-22,We,22),s.fillStyle="#e9e6da",s.font='600 13px Consolas,"Noto Sans TC","Microsoft JhengHei",monospace',s.textBaseline="middle",s.fillText(e,10,Ge-10.5),s.textAlign="right",s.fillText(t?"IR ●":"☀",We-10,Ge-10.5),{cv:i,px:U_(i),ir:t,ans:null}}function eo(n,t,e={}){var a;let i=bm(n,t,e),s=st.S,r=st.R;r.readRenderTargetPixels(Hl,0,0,We,Ge,fa);let o=Mm(fa,i.ir,e.bar||"");if(e.id){tt.idm.value=1,s.sky.visible=!1;let c=(a=st)._idr||(a._idr=new Ye(We,Ge,{minFilter:je,magFilter:je}));r.setRenderTarget(c),r.setClearColor(0,1),r.clear(),r.render(s.scene,Cs),r.readRenderTargetPixels(c,0,0,We,Ge,fa),tt.idm.value=0;let l=o.ans=new Uint8Array(We*Ge);for(let u=0;u<Ge;u++)for(let f=0;f<We;f++)l[u*We+f]=Math.round(fa[((Ge-1-u)*We+f)*4]/255*16)}return i.back(),o}function Sm(n,t,e={}){let i=bm(n,t,e),s=new Uint8Array(We*Ge*4),r=st.R.readRenderTargetPixelsAsync(Hl,0,0,We,Ge,s),o=st.R.getContext();return o.bindBuffer(o.PIXEL_PACK_BUFFER,null),i.back(),r.then(()=>Mm(s,i.ir,e.bar||""))}var Qu,U_=n=>{Qu||(Qu=Object.assign(document.createElement("canvas"),{width:Ku,height:ju}));let t=Qu.getContext("2d",{willReadFrequently:!0});return t.imageSmoothingQuality="high",t.drawImage(n,0,0,Ku,ju),t.getImageData(0,0,Ku,ju).data};var wm=()=>window.TRBrain,nf=new Map,N_=[];function sf(n,t){if(!nf.has(n)){let e=Vl(n,t);e.g.visible=!1,st.S.scene.add(e.g),nf.set(n,e),N_.push(e)}return nf.get(n).reseed(t)}function no(n,t){let e=Gn[n].way,i=[0];for(let x=1;x<e.length;x++)i.push(i[x-1]+Math.hypot(e[x][0]-e[x-1][0],e[x][1]-e[x-1][1]));let s=ne(t)*i.at(-1),r=1;for(;r<e.length-1&&s>i[r];)r++;let o=(s-i[r-1])/(i[r]-i[r-1]),a=x=>{let m=ne(x,0,e.length-1),d=Math.min(e.length-2,Math.floor(m)),v=m-d,y=e[Math.max(0,d-1)],_=e[d],M=e[d+1],S=e[Math.min(e.length-1,d+2)],A=C=>.5*(2*_[C]+(M[C]-y[C])*v+(2*y[C]-5*_[C]+4*M[C]-S[C])*v*v+(3*_[C]-y[C]-3*M[C]+S[C])*v*v*v);return[A(0),A(1)]},c=r-1+o,[l,u]=a(c),[f,h]=a(c+.02),[p,g]=a(c-.02);return{x:l,z:u,yaw:Math.atan2(-(h-g),f-p),len:i.at(-1)}}var wi=(n,t,e,i,s=0)=>{let r=wn(t,e),o=Math.cos(i),a=-Math.sin(i),c=wn(t+o*.25,e+a*.25),l=wn(t-o*.28,e-a*.28);return n.at(t,(c+l)/2,e,i,Math.atan2(c-l,.53)*.9)},Gl={n:[21.2,22.6,23.7,1.3,2.8,4.1],d:[7.4,9.2,10.6,12.3,13.8,15.2]},F_=n=>{let t=Math.floor(n%1*60);return String(Math.floor(n)).padStart(2,"0")+":"+String(t).padStart(2,"0")};function io(n,t=[0,0],e=38){let i=Gn[n],s=he(i.p[0],wn(...i.p)+i.up,i.p[1]),r=he(i.t[0],wn(...i.t)+i.ty,i.t[1]),o=r.clone().sub(s),a=o.length(),c=Math.atan2(o.x,o.z)-t[0],l=Math.asin(o.y/a)+t[1];return{p:s.toArray(),l:[s.x+Math.sin(c)*Math.cos(l)*a,s.y+Math.sin(l)*a,s.z+Math.cos(c)*Math.cos(l)*a],fov:e}}var rf={wind:0};function Tm(n,t){let e=st.live?.visible;st.live&&(st.live.visible=!1);let i;if(n.k){i=sf(n.k,n.seed);let o=no(n.where,n.u??.5),a=n.pose||"walk";i.set(a==="walk"?ts(n.ph??.1):pn[a]),wi(i,o.x,o.z,o.yaw+(n.turn||0)),i.g.visible=!0}let s=n.hour??Gl[n.when][0],r=t(s,{bar:`${n.day||"2027/01/04"}  ${F_(s)}   ${n.when==="n"?11:19}°C   ${n.label||""}`,wind:rf.wind,seed:(n.seed||1)*7.3+(n.u||0)*31+s});return i&&(i.g.visible=!1),st.live&&(st.live.visible=e),r}var Am=(n,t)=>{let e={...n,y:n.k==="L"?1:0,cv:t.cv,px:t.px,ir:t.ir,ans:t.ans};return window.TR_EYE&&wm()&&(e.map=wm().look(e.px)),e},Em=(n,{id:t=!1,cam:e}={})=>Am(n,Tm(n,(i,s)=>eo(e||io(n.where,n.aim),i,{...s,id:t}))),Cm=async n=>Am(n,await Tm(n,(t,e)=>Sm(io(n.where,n.aim),t,e)));var Q=window.TR_DATA,pt=Q.ui,Ft=window.TRSound,me=window.TRBrain,ft=n=>document.querySelector(n),Yt=(n,t=!0)=>{ft(n).hidden=!t},et=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Oe=(n,t)=>String(n??"").replace(/\{(\w+)\}/g,(e,i)=>t&&i in t?t[i]:e),rt=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),e!=null&&(s.innerHTML=e),i&&(s.onclick=i),s},of=matchMedia("(prefers-reduced-motion: reduce)").matches,Wl=()=>innerWidth<760,so=[],Tn=n=>{let t={f:n};return so.push(t),()=>{so=so.filter(e=>e!==t)}},Rm=n=>{for(let t of[...so])so.includes(t)&&t.f(n)},Im=()=>{so=[]},An=n=>new Promise(t=>{let e=0,i=Tn(s=>{e+=s,e>=n&&(i(),t())})}),k_=n=>n*n*(3-2*n),ro=(n,t,e=k_)=>new Promise(i=>{let s=0,r=Tn(o=>{s=Math.min(1,s+o/n),t(e(s)),s>=1&&(r(),i())})});function re(n,t){let e=n&&Q.guide[n],i=ft("#guide");i.hidden=!e,e&&(ft("#g-do").textContent=Oe(e.do,t),ft("#g-why").textContent=Oe(e.why,t),i.classList.remove("new"),i.offsetWidth,i.classList.add("new"))}var af={},pa=null,ma=null;function cf(){if(ma)return ma(),!0;if(pa){let n=pa;return pa=null,Ft.play("tick",.4),n(),!0}return!ft("#act").hidden&&!ft("#act").disabled?(ft("#act").click(),!0):!1}async function Ue(n){let t=ft("#say");t.hidden=!1,document.body.classList.add("talking");for(let[e,i]of n){t.dataset.who=e,ft("#who").textContent=Q.cast[e];let s=ft("#face"),r=af[e];s.hidden=!r,r&&s.getContext("2d").drawImage(r,0,0,s.width,s.height),t.classList.remove("ready"),st.speak?.(e);let o=ft("#text"),a=[...i];o.innerHTML=`<span></span><i>${et(i)}</i>`;let c=o.firstChild,l=o.lastChild;await new Promise(u=>{let f=0,h=()=>{p(),ma=null,c.textContent=i,l.textContent="",u()},p=Tn(g=>{f+=g*34;let x=Math.min(a.length,Math.floor(f));c.textContent=a.slice(0,x).join(""),l.textContent=a.slice(x).join(""),x>=a.length&&h()});ma=h}),st.speak?.(null),t.classList.add("ready"),await new Promise(u=>{pa=u})}t.hidden=!0,document.body.classList.remove("talking")}var Pm=()=>{ma=pa=null,Yt("#say",!1),document.body.classList.remove("talking")},Rs=(n,t)=>new Promise(e=>{let i=ft("#act");i.hidden=!1,i.disabled=!!t,i.textContent=n,i.onclick=()=>{i.hidden=!0,i.onclick=null,Ft.play("tick",.6),e()}});function ar(n){let t=ft("#skip");t.hidden=!n,t.textContent=pt.skip,t.onclick=n?()=>{t.hidden=!0,n()}:null}function Wn(n,t=240,e=""){let i=rt("canvas",e);i.width=t,i.height=Math.round(t*2/3);let s=i.getContext("2d");return s.imageSmoothingQuality="high",s.drawImage(n.cv||n,0,0,i.width,i.height),i}var lf=n=>Q.classes[n?"L":"C"],oo=(n,t="")=>rt("span","tape "+(n?"L":"C"),et(lf(n))+t);function Xl(n,t,e=1){let i=n.getContext("2d"),s=n.width/me.GX,r=n.height/me.GY,o=0,a=[...t].map(Math.abs).sort((c,l)=>l-c);o=Math.max(a[8]||.001,.012),i.save(),i.lineCap="round";for(let c=0;c<me.NP;c++){let l=ne(t[c]/o,-1,1),u=Math.abs(l);if(u<.16)continue;let f=(c%me.GX+.5)*s,h=(Math.floor(c/me.GX)+.5)*r;i.globalAlpha=Math.min(.92,.25+u*.7)*e,i.strokeStyle=l>0?"#ff7a1f":"#28a0e0",i.lineWidth=r*(.18+u*.42),i.beginPath(),i.moveTo(f-s*.3,h+r*.2),i.lineTo(f+s*.3,h-r*.2),i.stroke()}return i.restore(),n}var ao=n=>Math.round(n*100)+"%",Lm=()=>{let n=ft("#flash");n.style.animation="none",n.offsetWidth,n.style.animation=""};var j={live:new ge,t:0,lift:0};function Um(){zp(document.querySelector("#cv"));let n=j.W=sm(),t=j.S=st.S=n.S;st.live=j.live,t.scene.add(j.live),st.look.bloom=.45,st.look.fadeCol.set("#070a08"),j.rig=new Cl(st.cam),j.actors=[];let e=j.a=$u({skin:"#dda883",hair:"#1f1a18",robe:"#5f7f96",pants:"#3a4350",vest:"#e2702a",tape:!0,cap:"#2f4d3c",glass:!0,shoes:"#6a5a3a"}),i=j.j=$u({skin:"#c78f66",hair:"#b9b4aa",robe:"#d9d3c2",pants:"#5a5648",hat:"#cfae6a",boots:"#2f3b34",sleeve:!0,towel:"#e9e4d6",old:.5,s:.96});return j.live.add(e.g,i.g),j.truck=vm(),j.live.add(j.truck),j.cock=ym(),j.cock.visible=!1,t.scene.add(j.cock),j.prints=B_(),j.live.add(j.prints.g),st.speak=s=>{e.talking=s==="a",i.talking=s==="j"},t.pre=()=>{j.cock.visible&&(j.cock.position.copy(st.cam.position),j.cock.quaternion.copy(st.cam.quaternion))},Xn(),n}function Xn(){let n=Je(24,18.6);j.a.place(24.5,18.4,.1,n),j.j.place(23.2,18.7,.42,n),j.a.g.visible=j.j.g.visible=!0,j.truck.visible=!0,j.truck.position.set(19.6,Je(20,14),13.2),j.truck.rotation.y=-2.75,Is()}var Is=()=>{for(let n of j.actors)n.g.visible=!1};function es(n,t=1){let e=j.actors.find(i=>i.kind===n&&!i.g.visible);return e||(e=Vl(n,t),j.live.add(e.g),j.actors.push(e)),e.reseed(t),e.g.visible=!0,e.ph=0,e.pitch=0,e}var Yl=(n,t,e,i,s,r=0)=>(n.ph+=s/(r?1.08:.484),n.set(r?ts(n.ph,r):ts(n.ph)),wi(n,t,e,i));function Nm(n,t,e,i,s,r=[],o){return new Promise(a=>{let c=e,l=no(t,0).len,u=[...r],f=Math.sign(i-e),h=Tn(p=>{let g=s*p/l*f;c+=g;let x=no(t,ne(c));Yl(n,x.x,x.z,x.yaw+(f<0?Math.PI:0),s*p),u.length&&(c-u[0])*f>=0&&o?.(u.shift(),n),(c-i)*f>=0&&(h(),a())})})}function B_(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");t.fillStyle="#fff";let e=(h,p,g,x,m=0)=>{t.beginPath(),t.ellipse(h,p,g,x,m,0,7),t.fill()};e(32,42,13,10),e(15,28,5,7,-.4),e(26,17,5.2,7.5,-.1),e(39,17,5.2,7.5,.1),e(50,28,5,7,.4);let i=new Gs(n);i.anisotropy=8;let s=new ps({map:i,color:"#1c1109",transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),r=new gs(new Wi(.085,.085).rotateX(-Math.PI/2).rotateY(-Math.PI/2),s,90),o=new ge;r.frustumCulled=!1,r.renderOrder=2,o.add(r);let a=new zt,c=new an,l=he(),u=he(0,1,0),f=new an;return{g:o,on(h){let p=0;if(h){let g=no(h,0).len;for(let x=.2;x<g&&p<90;x+=.235){let m=no(h,x/g),d=(p%2?1:-1)*.055,v=m.x+Math.sin(m.yaw)*d,y=m.z+Math.cos(m.yaw)*d,_=wn(v,y);l.set(wn(v-.1,y)-wn(v+.1,y),.2,wn(v,y-.1)-wn(v,y+.1)).normalize(),c.setFromUnitVectors(u,l).multiply(f.setFromAxisAngle(u,m.yaw)),r.setMatrixAt(p++,a.compose(he(v,_+.012,y),c,he(1.15,1.15,1.15)))}r.instanceMatrix.needsUpdate=!0}r.count=p,o.visible=p>0}}}var Dm=n=>he(...n),jn=(n,t,e=45,i=0,s={})=>{let r={p:Dm(n),l:Dm(t),f:e,k:6,...s},o=j.rig.shot(()=>r,i||.001);return i||j.rig.cut(),o},nn=(n,t)=>j.S.focus.set(n,0,t),gn=(n,t)=>{if(!t)return As(j.S,n),Promise.resolve();let e=or.h,i=((n-e)%24+24)%24;return ro(t,s=>As(j.S,e+i*s),s=>s)},uf=0,ql=1,hf=1.6,Xe=(n,t=.5)=>(uf=n,hf=1/Math.max(.01,t),new Promise(e=>{let i=0,s=Tn(r=>{i+=r,i>=t&&(s(),e())})})),co=n=>{uf=ql=n};function Ti(n,t,e,i,s,r=9){let o=Math.hypot(i,s);if(!r){tt.headK.value.x=0;return}tt.headK.value.set(1,.0035),tt.headP.value.set(n,t,e),tt.headD.value.set(i/o,-.045,s/o).normalize(),tt.headX.value.set(-s/o,0,i/o),tt.headCol.value.setRGB(r,r*.93,r*.78)}function Fm(){let n=(e,i)=>{e.tick(.016);let s=e.g.position,r=Math.sin(e.yaw+.22),o=Math.cos(e.yaw+.22),a=s.y+(e.H||1.56)*(e===j.j?.955:1);return eo({p:[s.x+r*1.25,a+.02,s.z+o*1.25],l:[s.x,a-.035,s.z],fov:25},9.6,{bar:""}).cv},t=j.S.focus.clone();nn(24,18.5);for(let[e,i]of[["a",j.a],["j",j.j]]){let s=n(i),r=document.createElement("canvas");r.width=r.height=200,r.getContext("2d").drawImage(s,90,0,298,298,0,0,200,200),af[e]=r}j.S.focus.copy(t)}var O_=0;function $l(n){j.t+=n,tt.time.value=j.t,Rm(n);for(let t of[j.a,j.j])t.g.visible&&t.tick(n);j.S.update(n,j.t),j.rig.tick(n),ql+=ne(uf-ql,-n*hf,n*hf),st.look.fade=ql,j.S.sun.target.position.copy(j.S.focus),j.S.sun.position.copy(j.S.focus).addScaledVector(j.S.dir,200);{let t=st.cam.position,e=Un(t.x,t.z);t.y>12?Dl():em(t.x,t.z,tt.night.value>.5?62:e>-7?120:46,e>-7?34+Math.max(0,e):1e9)}++O_%(j.desk||1)===0&&(zl(st.cam),Al(j.S))}var ff={};Pf(ff,{FIRST:()=>Zl,HITS:()=>Jl,ask:()=>li,bake:()=>Ai,conf:()=>lr,exam:()=>hr,examSpec:()=>xa,firstSpec:()=>Kl,learn:()=>ns,moreSpec:()=>jl,says:()=>Ql,take:()=>lo,takeA:()=>va,verge:()=>cr});var ga=(n,t,e,i,s,r,o="walk",a={})=>({k:n,seed:t,where:e,when:i,hour:s,u:r,pose:o,ph:(t*.37+r*5)%1,turn:0,aim:[0,0],...a}),Zl={L:[["L",3,21.2],["L",8,23.7],["L",14,2.8]],C:[["T",1,11.4],["O",2,12.3],["C",5,13.2]]},Jl={forest:[.42,.54],shed:[.45,.56]},Kl=(n,t,e,i)=>{let[s,r,o]=Zl[n?"L":"C"][t],a=n?"forest":"shed";return ga(s,r,a,n?"n":"d",o+e*.02,Jl[a][e],"walk",i)},z_={forest:{d:[["T",1,8.4,.42,"walk"],["B",6,10.2,.5,"look"],["T",11,14.1,.56,"walk"]],n:[["L",5,22.6,.42,"walk"],["L",9,1.3,.5,"look"],["L",9,1.4,.57,"walk"]]},shed:{d:[["T",1,12.4,.45,"walk"],["O",2,12.6,.52,"sit"],["B",6,13.4,.57,"walk"]],n:[["L",17,23.1,.44,"walk"],["L",17,23.2,.55,"sniff"],["L",4,3.4,.5,"walk"]]},creek:{d:[["L",3,6.9,.46,"walk"],["L",12,7.6,.52,"drink"],["L",12,7.7,.58,"walk"]]},grove:{n:[["T",1,22.2,.44,"walk"],["T",1,22.3,.48,"walk"],["B",6,3.1,.46,"walk"]]}},jl=(n,t,e=3)=>{let i=z_[n][t];return Array.from({length:e},(s,r)=>i?ga(i[r][0],i[r][1],n,t,i[r][2],i[r][3],i[r][4]):ga(null,0,n,t,Gl[t][r*2],.5))},V_=["walk","walk","look","walk","stand","sniff","walk","look","walk","walk","stand","walk"],H_=["T","O","B","T","C","O","T","B","O","C","B","T"],xa=(n=12,t=100)=>["Ln","Cn","Ld","Cd"].flatMap((e,i)=>Array.from({length:n},(s,r)=>ga(e[0]==="L"?"L":H_[(r+i)%12],t+i*31+r,"verge",e[1],Gl[e[1]][r%6]+r%3*.1,.29+(r*5+i*3)%12/12*.13,V_[(r*5+i)%12],{turn:((r*7+i)%11-5)*.06,cell:e}))),cr=(n,t,e,i,s,r="walk",o=0)=>ga(n,t,"verge",e,i,s,r,{turn:o});function lo(n,t){let e=Em(n,t);return e.v=me.pool(e.map),e}var va=async n=>{let t=await Cm(n);return t.v=me.pool(t.map),t},Ai=(n,t)=>new Promise((e,i)=>{let s=[],r=0,o=0,a=0;if(!n.length)return e(s);let c=Tn(()=>{if(r>=n.length||a>2)return;let l=r++;a++,va(n[l]).then(u=>{s[l]=u,a--,t?.(u,l),++o>=n.length&&(c(),e(s))},u=>{c(),i(u)})})}),ns=n=>me.train(n),li=(n,t)=>me.logitV(n,t.v),Ql=(n,t)=>li(n,t)>0?1:0,lr=n=>Math.min(.99,me.sig(Math.abs(n))),hr=(n,t)=>{let e={},i=0;return t.forEach(s=>{let r=s.cell,o=e[r]||(e[r]=[0,0]);o[1]++,s.ok=Ql(n,s)===s.y,s.ok&&(o[0]++,i++)}),{cells:e,a:i,n:t.length,pass:Object.values(e).every(([s,r])=>s/r>=Q.passRate)}};var G_=1.55,ur={on:!1},ho=n=>{ur.on!==n&&(ur.on=n,ft("#pedal").classList.toggle("on",n),n&&ur.hit?.())};{let n=ft("#pedal");n.onpointerdown=t=>{t.preventDefault(),ho(!0)},addEventListener("pointerup",()=>ho(!1)),addEventListener("pointercancel",()=>ho(!1)),addEventListener("blur",()=>ho(!1))}var df=(n,t)=>ft("#drive").hidden?!1:n===" "||n==="ArrowDown"||n==="s"?(ho(t),!0):!1;function Ps(n){j.cock.visible=n,Yt("#drive",n),Yt("#d-speed",n),j.truck.visible=!n,j.a.g.visible=j.j.g.visible=!n,n||(Ti(0,0,0,1,0,0),j.W.sign.set(null),Ft.engine?.(0),ho(!1))}var km=n=>{j.W.sign.set(n?Q.sign:null);let t=ft("#d-sign");t.classList.toggle("on",n),t.textContent=n?pt.signOn:pt.signOff};function W_(n,t){let e=n.w.x,i=Sn(e)+n.w.off,s=wn(e,i),r=innerWidth<innerHeight;j.cock.visible=!1,Yt("#drive",!1),Ft.speed?.(.1),n.set(pn[n.w.pose||"look"]),wi(n,e,i,-2.2),t&&Ti(e-8,.9,i+3.4,8,-3.2,.85),nn(e,i),j.rig.shot(()=>({p:he(e-2.1,s+.62,i+1.75),l:he(e+(r?0:.12),s+(r?.52:.1),i),f:r?50:40,k:400,keep:.5,maxf:80}),.001),j.rig.cut()}async function uo(n){co(1),Is(),Ps(!0),As(j.S,n.hour),km(!1);let t=n.hour<6||n.hour>18.4,e={x:n.x0??-150,v:16.7,a:0,t:0,lit:0,brakeAt:null,held:0,stop:!1,done:!1};ur.hit=()=>{e.lit&&e.brakeAt===null&&(e.brakeAt=e.t-e.lit)};let i=n.who.map((c,l)=>{let u=es(c.k,c.seed);return c.size&&u.g.scale.setScalar(u.scale*c.size),u.w={x:c.x??-1+l,off:c.off??-5.4,u:0,mode:"go",t:0,...c},u}),s=c=>{let l=c.w;return[l.x,Sn(l.x)+l.off]};for(let c of i){let[l,u]=s(c);Yl(c,l,u,n.cross?-Math.PI/2:0,0)}let r={p:he(),l:he(),f:55,k:400,keep:.5,maxf:80},o=c=>{let l=g=>Sn(g)+G_,u=e.a*.0045,f=Math.sin(e.x*1.3)*.006+Math.sin(e.x*.37)*.01;r.p.set(e.x,1.42+f,l(e.x));let h=l(e.x+20);if(r.l.set(e.x+20,1.1+u*20*-1,h),e.look){let g=e.look.k=Math.min(1,e.look.k+c*1.4),x=g*g*(3-2*g),[m,d]=s(e.look.b);r.l.lerp(he(m,.35,d),x*.85),r.f=we(55,34,x)}let p=h-l(e.x);t?Ti(e.x+1.6-(e.look?e.look.k*5:0),.75,l(e.x)+.25,20,p,e.look?9-e.look.k*5.6:9):Ti(0,0,0,1,0,0),nn(e.x+24,l(e.x+24)),j.cock.sway(e.t,e.v,e.a)};o(0),j.rig.shot(()=>r,.001),j.rig.cut(),Xe(0,.5),Ft.engine?.(1),Yt("#pedal",!0);let a;await new Promise(c=>{a=Tn(l=>{e.t+=l;let u=i[0].w,f=u.x-3.2-e.x,h=n.cross&&!e.free;n.lit&&!e.lit&&e.x>(n.litX??-122)&&(e.lit=e.t,km(!0),Ft.play("ding"),n.onLit?.());let p=0;h&&f<e.v*e.v/(2*(n.gentle?4.2:8.8))+1.2&&!e.stop&&(e.stop=!0,n.gentle||(Ft.play("screech"),j.rig.shake=.1,e.hard=!0,n.onHard?.(ur.on))),e.stop?p=n.gentle?-4.2:-8.8:ur.on?(p=-5.5,e.held+=l):p=e.v<16.7?2.4:0;let x=e.stop?0:5.6;p<0&&e.v+p*l<=x?(p=0,e.v=Math.max(x,Math.min(e.v,x))):e.v=Math.min(16.7,e.v+p*l),e.a=vi(e.a,p,7,l),e.x+=e.v*l,Ft.speed?.(e.v/16.7),ft("#d-kmh").textContent=Math.round(e.v*3.6);for(let m of i){let d=m.w;d.t+=l;let v=0;if(n.cross?e.x>(n.startX??-64)&&(v=d.v??1.35,d.mode==="stare"&&(v=0,d.stare=(d.stare||0)+l,m.set(ua(ts(m.ph),pn.look,Math.min(1,d.stare*3))),d.stare>1.9&&!n.hold&&(d.mode=d.back?"run":"go2")),d.mode==="run"&&(v=-4.6),d.off+=v*l*(v?1:0),d.mode==="go"&&d.stopAt!=null&&d.off>=d.stopAt&&(d.off=d.stopAt,d.mode="stare",m.ph=.1)):(d.x-e.x<30&&d.mode==="go"&&(d.mode="sit",d.t=0),d.mode==="go"?(v=.65,d.x+=v*l):m.set(ua(ts(m.ph),pn[d.pose||"look"],Math.min(1,d.t*1.8)))),v){let[y,_]=s(m);Yl(m,y,_,n.cross?v>0?-Math.PI/2:Math.PI/2:0,Math.abs(v)*l,v<-2?1:0)}}e.stop&&e.v<.05&&!e.look&&(e.look={b:i[0],k:0},Ft.speed?.(.12),Yt("#pedal",!1),n.onStop?.(n)),e.stop&&i.every(m=>Math.abs(m.w.off)>7.2)&&(e.free=!0),o(l),n.near&&!e.near&&u.x-e.x<9&&(e.near=!0,n.near()),!e.over&&(e.free?(e.wait=(e.wait||0)+l)>.5:e.x>u.x+(n.beyond??13))&&(e.over=!0,c())})}),Yt("#pedal",!1),n.reveal?(await Xe(1,.35),a(),W_(i[0],t),Xe(0,.4)):a(),await n.end?.(i,e),Yt("#d-tag",!1),await Xe(1,.4);for(let c of i)c.g.scale.setScalar(c.scale);return Is(),ur.hit=null,e}var J={},gf=()=>{for(let n in J)delete J[n];J.first=[],J.packs=[],J.slots=[],J.react=[]},Ke=(n,t=!0)=>{let e=ft("#desk");e.hidden=!t,e.className=n||"";let i=e.querySelector(".in");return i.innerHTML="",i.scrollTop=0,document.body.classList.toggle("desked",t),j.desk=t?/place/.test(n||"")?2:4:1,i},pf=(n=0)=>(nn(24,18),jn([25.5,1.55,22.7],[23.35,.92,17.4],40,n));async function Hm(){Xn(),gn(16.4);let n=es("T",1);n.set(pn.sit),wi(n,25.55,19.5,-.9),jn([-26,17,40],[12,0,6],44),nn(0,8),Xe(0,.9),await X_(jn([25.5,1.55,22.7],[23.35,.92,17.4],40,of?.8:4.2),Q.say.open),Is(),await Bm("forest",Q.say.cam1,Q.say.cam1ok,14.2),await Bm("shed",Q.say.cam2,Q.say.cam2ok,10.6),Yt("#clock",!1),Yt("#tray",!1)}async function X_(n,t){nn(24,18),await n,await Ue(t)}async function Bm(n,t,e,i){let s=n==="forest";await Xe(1,.35),j.a.g.visible=j.j.g.visible=!1,gn(i);let r=Gn[n],o=s?[.62,-.16]:[-.66,.13];nn(r.t[0],r.t[1]),j.prints.on(n),th(!0);let a={p:he(),l:he(),f:50,k:60,keep:0,maxf:118},c=()=>{let y=io(n,o);a.p.set(...y.p),a.l.set(...y.l),a.f=Math.atan(Math.tan(19*Math.PI/180)/mf())*360/Math.PI};c(),j.rig.shot(()=>(c(),a),.001),j.rig.cut(),Xe(0,.5),J.solo,await Ue(t),re("aim"),Yt("#tray",!1);let l=!1,u=ft("#act"),f=ft("#mark");f.textContent=pt.prints;let h=qp({down:()=>!0,drag:y=>{let _=a.f/innerHeight*Math.PI/180;o[0]=ne(o[0]-y.dx*_,-.95,.95),o[1]=ne(o[1]+y.dy*_,-.4,.4)}}),p=Tn(y=>{let _=y*.7,M=Ln.keys;M.has("ArrowLeft")&&(o[0]=ne(o[0]-_,-.95,.95)),M.has("ArrowRight")&&(o[0]=ne(o[0]+_,-.95,.95)),M.has("ArrowUp")&&(o[1]=ne(o[1]+_*.6,-.4,.4)),M.has("ArrowDown")&&(o[1]=ne(o[1]-_*.6,-.4,.4));let S=he(r.t[0],wn(...r.t)+.05,r.t[1]).project(st.cam),A=mf(),C=A*innerHeight*1.5/innerWidth,b=S.z<1&&Math.abs(S.x)<C*.82&&S.y<A*.6&&S.y>-A*.85;b!==l&&(l=b,u.disabled=!b,ft("#finder").classList.toggle("good",b),ft("#f-msg").textContent=b?pt.aimed:pt.off,Ft.play(b?"ok":"tick",.5));let w=ne((S.x*.5+.5)*innerWidth,60,innerWidth-60),R=ne((.5-S.y*.5)*innerHeight,90,innerHeight-130),L=Math.abs(S.x)>.96||S.z>1;f.hidden=!1,f.classList.toggle("edge",L),f.style.transform=`translate(${L?o[0]>0?70:innerWidth-70:w}px,${L?innerHeight*.45:R}px)`,f.dataset.dir=o[0]>0?"l":"r"});ft("#f-msg").textContent=pt.off,await Rs(pt.mount,!0),p(),Yp(h),f.hidden=!0;let g=[...o];Ft.play("drop"),await ro(.45,y=>{o[0]=g[0]*(1-y),o[1]=g[1]*(1-y)}),re("wait"),await Ue(e),j.prints.on(null);let x=ft("#tray");Yt("#tray");let m=x.querySelector("."+n);m||(m=rt("div",n,`<b>${et(s?pt.trayN:pt.trayD)}</b><p></p>`),x.append(m)),Yt("#clock");let d=[],v=!1;if(ar(()=>{v=!0,window.__skip=5}),ft("#finder").classList.add("rec"),s){let y=io(n,[0,0]);Ti(y.p[0],y.p[1]+.1,y.p[2],y.l[0]-y.p[0],y.l[2]-y.p[2],2.1)}for(let y=0;y<3;y++){let[_,M,S]=Zl[s?"L":"C"][y];await gn(S-.02,y?1.1:1.5);let A=es(_,M),C=0;await Nm(A,n,.16,s?.8:.63,_==="L"?.95:.85,Jl[n],(b,w)=>{let R=J.first.length;J.first.push(null),Lm(),Ft.play("shutter"),d.push(va(Kl(s,y,C++)).then(L=>{L.pack=(s?0:3)+y,J.first[R]=L,m.querySelector("p").append(Wn(L,150))}))}),A.g.visible=!1}ar(null),window.__skip=0,await Promise.all(d),await An(.5),th(!1),Ti(0,0,0,1,0,0),ft("#finder").classList.remove("rec","good"),re(null)}var mf=()=>Math.min(innerWidth*.92,innerHeight*(Wl()?.5:.66)*1.5)/1.5/innerHeight;function th(n){if(Yt("#finder",n),n){let t=mf(),e=ft("#f-box");e.style.height=t*100+"vh",e.style.width=t*innerHeight*1.5+"px"}}async function nh(){if(J.first.length===12)return;J.first=[];let n=[];for(let t of[1,0])for(let e=0;e<3;e++)for(let i=0;i<2;i++)n.push({...Kl(t,e,i),pack:(t?0:3)+e});J.first=await Ai(n)}function Gm(){if(J.close)return J.close;let n={},t=st.live.visible;st.live.visible=!1;let e=j.S.focus.clone();nn(23,19);for(let i of["L","T"]){let s=sf(i,i==="L"?3:1),r=Je(23,19),o=.5,a=s.scale;s.set(pn.stand).at(23,r,19,o),s.g.visible=!0;let c=(u,f,h)=>[23+(u*Math.cos(o)+h*Math.sin(o))*a,r+f*a,19+(-u*Math.sin(o)+h*Math.cos(o))*a],l={};for(let[u,f,h,p]of[["ear",[.02,.98,.24],[.42,.69,0],20],["brow",[1.1,.86,.1],[.47,.625,0],16],["body",[-.1,.66,1.35],[-.04,.43,0],26]]){let g=eo({p:c(...f),l:c(...h),fov:p},10.2,{}).cv,x=rt("canvas");x.width=x.height=220,x.getContext("2d").drawImage(g,91,0,298,298,0,0,220,220),l[u]=x}s.g.visible=!1,n[i==="L"?"L":"C"]=l}return j.S.focus.copy(e),st.live.visible=t,J.close=n}var Om=n=>{let t=rt("canvas");return t.width=n.width,t.height=n.height,t.getContext("2d").drawImage(n,0,0),t};function q_(){let n=Gm(),t=rt("aside","feat",`<h3>${et(pt.look)}</h3>`),e=rt("div","rows",`<span></span><b class="L">${et(Q.classes.L)}</b><b class="C">${et(Q.classes.C)}</b>`);for(let[i,s]of[["ear",pt.ear],["brow",pt.brow],["body",pt.body]])e.append(rt("span","",et(s)),Om(n.L[i]),Om(n.C[i]));return t.append(e),t}async function ih(n,t,e){let i=Ke("sort"),s=rt("div","main"),r=rt("p","step"),o=rt("div","pack"),a=rt("div","ask"),c=rt("p","note"),l=rt("div","piles"),u=rt("button","pick L",et(pt.isL)),f=rt("button","pick C",et(pt.isC)),h=rt("button","pick N",et(pt.none));a.append(u,f),e&&a.append(h),s.append(r,o,c,a,l),i.append(s,q_());let p={1:rt("div","pile L",`<b>${et(Q.classes.L)}</b><p></p>`),0:rt("div","pile C",`<b>${et(Q.classes.C)}</b><p></p>`)};l.append(p[1],p[0]);let g=rt("button","lnk",et(pt.undo)),x=0;await new Promise(m=>{let d=()=>{if(x>=n.length)return m();let y=n[x];c.textContent="",c.className="note",r.textContent=Oe(pt.stack,{a:x+1,b:n.length}),!t&&x&&r.append(g),o.innerHTML="",o.dataset.n=y.ps.length,y.ps.forEach((_,M)=>{let S=Wn(_,480);S.style.setProperty("--r",(M-(y.ps.length-1)/2)*1.6+"deg"),o.append(S)}),o.classList.remove("in"),o.offsetWidth,o.classList.add("in"),Ft.play("paper")},v=y=>{if(x>=n.length)return;let _=n[x],M=_.ps[0].k?_.ps[0].y:2;if(t&&y!==M){c.textContent=M?Q.say.sortNoL:Q.say.sortNoC,c.className="note bad",Ft.play("no");return}_.y=y,_.tag=[],Ft.play("stamp"),y<2&&_.ps.forEach(S=>{let A=Wn(S,120);_.tag.push(A),p[y].querySelector("p").append(A)}),x++,d()};g.onclick=()=>{x--,n[x].tag?.forEach(y=>y.remove()),delete n[x].y,d()},u.onclick=()=>v(1),f.onclick=()=>v(0),h.onclick=()=>v(2),d()})}async function sh(n,t,e=4.2){let i=Ke("train"),s=rt("div","head","<b></b><span></span>"),r=rt("div","grid");r.dataset.n=n.length;let o=n.map(f=>{let h=rt("figure"),p=Wn(f.p,240);return h.append(p,rt("div","bar","<i></i>"),oo(f.y)),h.classList.add(f.y?"L":"C"),r.append(h),{c:h,i:h.querySelector("i"),t:p}});i.append(s,r);let a=t.hist,c=a.length-1;re("train");let l=!1;ar(()=>{l=!0}),Ft.play("card");let u=-1;await new Promise(f=>{let h=0,p=Tn(g=>{h=l?1:Math.min(1,h+g/e);let x=Math.round(Math.pow(h,2.4)*c);if(x===u&&h<1)return;x!==u&&Ft.play("tick",x/c),u=x;let m=0,d=a[x];n.forEach((v,y)=>{let _=me.logitV(d,v.p.v),M=me.sig(_),S=(_>0?1:0)===v.y&&Math.abs(_)>.02;S&&m++,o[y].i.style.cssText=_>0?`left:50%;width:${(M-.5)*100}%;background:var(--L)`:`left:${M*100}%;width:${(.5-M)*100}%;background:var(--C)`,o[y].c.classList.toggle("ok",S)}),s.firstChild.textContent=Oe(pt.round,{n:x}),s.lastChild.textContent=Oe(pt.right,{a:m,b:n.length}),s.classList.toggle("full",m===n.length),h>=1&&(p(),f())})}),ar(null),Ft.play("good"),await An(.5)}async function Wm(){await nh(),Xn(),gn(15.2),pf();let n=2;Gm(),Xe(0,.5),await Ue(Q.say.sort),re("sort");let t=[0,3,4,1,5,2].map(e=>({ps:J.first.filter(i=>i.pack===e)}));await ih(t,!0),re(null),Yt("#desk",!1),await Ue(Q.say.sorted),Xm(),await sh(J.data1,J.m1),re(null),await Ue(Q.say.trained),await Rs(pt.upload),Ke("",!1)}function Xm(){J.data1=J.first.map(n=>({p:n,v:n.v,y:n.y})),J.m1=ns(J.data1)}var eh=[["T",1],["O",2],["T",1]],Y_=(n,t,e,i)=>i.flatMap(s=>[.36,.33,.39,.3,.42].flatMap(r=>["walk","look"].map(o=>cr(n,t,e,s,r,o))));async function zm(n,t,e,i,s){let r=null;for(let o of Y_(n,t,e,i)){let a=await va(o),c=li(J.m1,a)*(s?1:-1);if((!r||c>r.z)&&(r={p:a,z:c}),c>.6)break}return r.p.z1=li(J.m1,r.p),r.p}async function fr(){if(await nh(),J.m1||Xm(),!J.road){J.road=[];for(let[n,t]of[[0,21.2],[1,22.6],[2,1.3]])J.road.push(await zm(eh[n][0],eh[n][1],"n",[t],1));J.road.push(await zm("L",3,"d",[7.2],0))}}var Vm=(n,t)=>{let e=ft("#report");e.hidden=!1,e.innerHTML=`<p>${et(pt.camSaw)}</p>`,e.append(Wn(n,300)),e.append(rt("p","said",`${et(pt.says)}　${oo(t>0).outerHTML}　<b>${ao(lr(t))}</b>`)),e.classList.remove("in"),e.offsetWidth,e.classList.add("in")},xf=n=>{ft("#d-tag").innerHTML=`<b>${et(Q.classes.C)}</b>${n?et(Q.boss):""}`,Yt("#d-tag")};async function qm(){Yt("#desk",!1),J.quick||(Xn(),gn(19),pf(),Xe(0,.5),await Ue(Q.say.drive0)),await Xe(1,.4),await fr(),re("drive"),J.react=[];let n=ft("#d-cap");for(let e=0;e<3;e++){n.textContent=Oe(pt.night,{n:"一二三"[e]}),re("drive"),Yt("#report",!1);let i=J.road[e];await uo({hour:[21.4,22.8,1.5][e],x0:[-150,-128,-122][e],litX:[-122,-112,-110][e],lit:i.z1>0,who:[{k:eh[e][0],seed:eh[e][1],x:[-3,1,-1][e],pose:"look"}],beyond:9,reveal:!0,onLit:()=>Vm(i,i.z1),end:async(s,r)=>{J.react.push(r.brakeAt),re(null),$_(),await An(.4),xf(e!==1),Ft.play("low"),await Ue(e===2&&J.react.every(o=>o!==null)?Q.say.night3slow:Q.say["night"+(e+1)]),Yt("#report",!1),Yt("#d-react",!1)}})}n.textContent=pt.morning,Yt("#report",!1),re("drive");let t=J.road[3];await uo({hour:8,x0:-118,lit:t.z1>0,cross:!0,who:[{k:"L",seed:3,x:0,off:-6.6,stopAt:1.2,back:!0,v:1.55}],startX:-72,onHard:()=>{ft("#big").hidden=!1,ft("#big").textContent=Q.close,setTimeout(()=>{ft("#big").hidden=!0},1500)},hold:!0,onStop:async e=>{re(null),Vm(t,t.z1),await An(1),await Ue(Q.say.day),e.hold=!1}}),Ps(!1),Yt("#d-react",!1),Yt("#report",!1),Xn(),gn(8.2),pf(),await Xe(0,.5),await Ue(Q.say.dayAfter)}var $_=()=>{let n=ft("#d-react");n.hidden=!1,n.innerHTML=`<b>${et(pt.react)}</b>`+J.react.map((t,e)=>`<p><span>${et(Oe(pt.night,{n:"一二三"[e]}))}</span><i style="width:${t===null?0:Math.min(100,t*26)}%"></i><em>${et(t===null?pt.noBrake:Oe(pt.sec,{s:t.toFixed(1)}))}</em></p>`).join("")};function $m(){let n=rt("div","meter",`<svg viewBox="0 0 200 118" aria-hidden="true"><path class="bg" d="M14 104a86 86 0 0 1 172 0z"/><path class="c" d="M24 104a76 76 0 0 1 60-74"/><path class="l" d="M176 104a76 76 0 0 0-60-74"/><g class="tk"></g><path class="nd" d="M97 104l3-80 3 80z"/><circle cx="100" cy="104" r="9"/></svg><div><b class="C">${et(Q.classes.C)}</b><strong></strong><b class="L">${et(Q.classes.L)}</b></div>`),t=n.querySelector(".nd"),e=n.querySelector("strong"),i=0,s=0,r=Tn(o=>{i+=(s-i)*(1-Math.exp(-9*o)),t.setAttribute("transform",`rotate(${i.toFixed(2)} 100 104)`)});return{e:n,stop:r,set(o){s=ne(Math.tanh(o/2.6),-1,1)*78;let a=me.sig(o);e.textContent=Math.abs(o)<.45?Q.unsure:`${lf(o>0)} ${ao(lr(o))}`,e.className=Math.abs(o)<.45?"":o>0?"L":"C"}}}async function Zm(){await fr(),J.quick&&(Xn(),gn(8.2),nn(24,18),jn([25.5,1.62,22.5],[23.35,1.12,17.4],40),Xe(0,.4));let n={},t=[100,0,110,10,101,1,111,11].map(e=>String(e).padStart(3,"0"));Ai(t.map(Jm),(e,i)=>{var s;n[s=t[i]]||(n[s]=e)}).catch(()=>{}),await Ue(Q.say.probe),await Z_(),await J_(n)}var Jm=n=>{let[t,e,i]=[...n].map(Number);return{k:t?"L":"T",seed:t?8:1,where:["forest","shed"][e],when:"nd"[i],hour:i?12.3:23.7,u:e?.5:.46,pose:"walk",ph:.14,turn:0,aim:[0,0]}};async function Z_(){let n=J.road[0],t=lo(n,{id:!0}),e=Ke("paper"),i=rt("div","main"),s=rt("div","photo"),r=Wn(t,960),o=rt("canvas","ov"),a=rt("aside","side"),c=$m(),l=rt("div","log");o.width=960,o.height=640,s.append(r,o),i.append(s),a.append(c.e,l),e.append(i,a);let u=new Float32Array(me.NP),f=480*320/me.NP;for(let b=0;b<t.ans.length;b++){let w=t.ans[b];w>0&&w<4&&(u[Math.floor(Math.floor(b/480)*12/320)*18+Math.floor(b%480*18/480)]+=1/f)}let h=u.map(b=>b>.1?1:0),p=new Float32Array(me.NP),g=o.getContext("2d"),x=960/18,m=640/12,d=()=>me.judge(J.m1,t.map,p).z,v=()=>{g.clearRect(0,0,960,640),g.fillStyle="#8d8f8b";for(let b=0;b<me.NP;b++)p[b]&&g.fillRect(b%18*x-.5,Math.floor(b/18)*m-.5,x+1,m+1);g.strokeStyle="#ffffff55",g.lineWidth=2},y=(b,w)=>{let R=rt("p","",`<span>${et(b)}</span>${Math.abs(w)<.45?`<em>${et(Q.unsure)}</em>`:oo(w>0).outerHTML+`<em>${ao(lr(w))}</em>`}`);return l.append(R),R},_=d();c.set(_),y(pt.before,_);let M=rt("p","cover");i.append(M);let S=async(b,w,R)=>{re(b),p.fill(0),v(),c.set(d());let L=0;for(let k=0;k<me.NP;k++)w(k)&&L++;return M.textContent=Oe(pt.covered,{p:0}),await new Promise(k=>{let z=!1,W=K=>{let O=o.getBoundingClientRect(),ht=(K.clientX-O.left)/O.width*18,_t=(K.clientY-O.top)/O.height*12,At=!1;for(let te=0;te<me.NP;te++){let ae=te%18+.5-ht,$=Math.floor(te/18)+.5-_t;!p[te]&&w(te)&&ae*ae+$*$<3.4&&(p[te]=1,At=!0)}if(!At)return;v(),Ft.play("card");let jt=d();c.set(jt);let fe=0;for(let te=0;te<me.NP;te++)p[te]&&fe++;M.textContent=Oe(pt.covered,{p:Math.round(fe/L*100)}),R(fe/L,jt)&&(z=!1,o.onpointerdown=o.onpointermove=null,removeEventListener("pointerup",G),k())},G=()=>{z=!1};o.onpointerdown=K=>{K.preventDefault();try{o.setPointerCapture(K.pointerId)}catch{}z=!0,W(K)},o.onpointermove=K=>{z&&W(K)},addEventListener("pointerup",G)}),d()},A=await S("cover1",b=>h[b],b=>b>=.93);y(pt.cat,A),Ft.play("stamp"),await An(.7),await Ue(Q.say.covered1),await Rs(pt.tear),Ft.play("paper");let C=await S("cover2",b=>!h[b],(b,w)=>b>.3&&Math.abs(w)<.45||b>=.93);y(pt.ground,C),Ft.play("aha"),await An(.7),J.gray=[_,A,C],await Ue(Q.say.covered2),c.stop(),re(null)}async function J_(n){let t=Ke("swap"),e=rt("div","main"),i=rt("div","photo"),s=rt("aside","side"),r=$m(),o=rt("div","sw"),a=rt("div","log");e.append(i,o),s.append(r.e,a),t.append(e,s);let c={who:1,where:0,when:0},l={},u=null,f=0,h=()=>{let x=`${c.who}${c.where}${c.when}`;return n[x]||(n[x]=lo(Jm(x)))},p=x=>{let m=h(),d=li(J.m1,m),v=d>0;if(i.innerHTML="",i.append(Wn(m,720)),r.set(d),x){let y=v!==u;for(l[x]=l[x]||y,l[x+"n"]=1,a.prepend(rt("p",y?"ch":"",`<span>${et(Oe(Q.swapped,{x:Q.sw[x]}))}</span><em>${et(y?pt.changed:pt.same)}</em>`));a.children.length>6;)a.lastChild.remove();Ft.play(y?"aha":"tick",.4)}u=v};p(),await Ue(Q.say.swap),re("swap");let g={who:[Q.classes.C,Q.classes.L],where:[Q.places.forest,Q.places.shed],when:[Q.times.n,Q.times.d]};await new Promise(x=>{let m={};for(let v of["who","where","when"]){let y=m[v]=rt("button","",""),_=()=>{y.innerHTML=`<small>${et(Q.sw[v])}</small>`+g[v].map((M,S)=>`<b class="${c[v]===S?"on":""}">${et(M)}</b>`).join("")};_(),y.onclick=()=>{c[v]^=1,_(),p(v),["who","where","when"].every(M=>l[M+"n"])&&++f&&!e.querySelector(".which")&&d()},o.append(y)}let d=()=>{let v=rt("div","which",`<p>${et(pt.whichAsk)}</p>`),y=rt("p","note");for(let _ of["who","where","when"])v.append(rt("button","pick",et(Q.sw[_]),()=>{l[_]?(Ft.play("good"),v.remove(),x()):(Ft.play("no"),y.textContent=Oe(Q.say.swapNo,{x:Q.sw[_]}),y.className="note bad")}));v.append(y),e.append(v),v.scrollIntoView?.({block:"nearest"})}}),re(null),await Ue(Q.say.swapYes),r.stop(),Ke("",!1)}var dr={d:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4M4.600 4.600l2.800 2.800M16.600 16.600l2.800 2.800M4.600 19.400l2.800-2.800M16.600 7.400l2.800-2.800"/></svg>',n:'<svg viewBox="0 0 24 24"><path class="f" d="M15 2.500A9.800 9.800 0 1 0 21.500 15 8.200 8.200 0 0 1 15 2.500z"/></svg>'},Ym='<svg viewBox="0 0 34 16"><rect x="1" y="1" width="28" height="14" rx="2"/><path d="M31 5v6"/><path class="f" d="M4 4h22v8H4z"/></svg>';async function Km(n){await fr(),Yt("#end",!1),Xn(),j.a.g.visible=j.j.g.visible=!1,gn(10),nn(4,4),j.S.sR=78,j.S.fitShadow();let t=Wl();jn(t?[5,102,78]:[8,34,96],t?[5,0,30]:[8,0,30],t?62:42,0,{keep:0,maxf:90}),await Xe(0,.5),n||await Ue(Q.say.place);let e=Ke("place"),i=rt("div","pins"),s=rt("div","cards"),r=rt("div","pbar"),o=rt("p","bat"),a=rt("button","go",et(pt.go)),c=new Set(J.slots);n&&e.append(rt("p","tip",et(Q.say.placeTip))),e.append(i,s,r),r.append(o,a),re("place");let l={};for(let g in Q.slots){let x=Gn[g],m=l[g]=rt("p","pin",`<b>${et(Q.places[g])}</b><span></span>`);m.v=he(x.t[0],Je(...x.t)+3.4,x.t[1]),i.append(m);let d=rt("div","card",`<h3>${et(Q.places[g])}</h3>`);d.onpointerenter=()=>{for(let v in l)l[v].classList.toggle("hot",v===g)};for(let v of["d","n"]){let y=Q.slots[g][v],_=g+"."+v,M=rt("div","slot "+v,`<i>${dr[v]}${et(Q.times[v])}</i><p>${et(y.clue)}</p>`);y.have&&M.append(rt("span","have "+y.who,`${et(Q.classes[y.who])} ${et(Oe(pt.count,{n:y.have}))}`));let S=rt("button","put");M.append(S),S.onclick=()=>{if(c.has(_))c.delete(_);else if(c.size<Q.batteries)c.add(_),Ft.play("drop");else return Ft.play("no");u()},M.b=S,M.id_=_,d.append(M),s.append(d)}}let u=()=>{let g=Q.batteries-c.size;o.innerHTML=Ym.repeat(g)+`<span>${et(Oe(pt.left,{n:g}))}</span>`,a.disabled=g>0;for(let x of s.querySelectorAll(".slot")){let m=c.has(x.id_);x.classList.toggle("on",m),x.b.innerHTML=m?Ym+et(pt.take):et(pt.put),x.b.disabled=!m&&!g}for(let x in l)l[x].querySelector("span").innerHTML=["d","n"].map(m=>c.has(x+"."+m)?`<i class="${m}">${dr[m]}</i>`:"").join("")};u();let f=Tn(()=>{let g=t?1e4:s.getBoundingClientRect().top-6;for(let x in l){let m=l[x].v.clone().project(st.cam);l[x].style.transform=`translate(${(m.x*.5+.5)*innerWidth}px,${Math.min(g,(.5-m.y*.5)*innerHeight)}px)`}});await new Promise(g=>{a.onclick=()=>{a.onclick=null,g()}}),f(),J.slots=[...c],Ft.play("drop"),re(null),Ke("",!1),Yt("#clock");let h=gn(22,1.5);await An(1),await Xe(1,.5),await h,j.S.sR=46,j.S.fitShadow();let p=[];for(let g of J.slots){let[x,m]=g.split("."),d=await Ai(jl(x,m,Q.perBattery));d.forEach((v,y)=>{v.y=v.k==="L"?1:0,v.id=g}),p.push({ps:d,id:g})}Yt("#clock",!1),Xn(),gn(7.8),nn(24,18),jn([25.5,1.62,22.5],[23.35,1.12,17.4],40),await Xe(0,.5),await Ue(Q.say.back),re("label"),await ih(p,!1,!0),J.packs=p,re(null),J.data2=[...J.data1,...p.flatMap(g=>g.y===2?[]:g.ps.map(x=>({p:x,v:x.v,y:g.y})))],J.m2=ns(J.data2),re("again"),await sh(J.data2,J.m2,4.6),await jm(),await Ue(Q.say.retrained),Ke("",!1)}async function jm(){re("again");let n=[...J.road.slice(0,3),...await Ai([["T",1,22.4,.33],["T",1,3.1,.4],["O",2,21.6,.38],["B",6,23.2,.34],["C",5,2.2,.37]].map(([i,s,r,o])=>cr(i,s,"n",r,o)))].map(i=>{let s=me.parts(J.m2,i.map),r=0,o=0;for(let a of s)r+=Math.abs(a),a<0&&(o-=a);return{p:i,s:(li(J.m1,i)>0?1:0)+(li(J.m2,i)<0?1:0)+o/r}}).sort((i,s)=>s.s-i.s)[0],t=Ke("see"),e=n.p;for(let[i,s]of[[J.m1,pt.sawOld],[J.m2,pt.saw]]){let r=li(i,e),o=rt("figure","",`<figcaption>${et(s)}</figcaption>`),a=Wn(e,720);Xl(a,me.parts(i,e.map)),o.append(a,rt("p","",`${et(pt.says)}　${oo(r>0).outerHTML}　<b>${ao(lr(r))}</b>`)),t.append(o)}Ft.play("aha"),await Rs(pt.next),re(null)}async function vf(){if(await fr(),J.m2)return;J.slots=["shed.n","forest.d","creek.d","grove.n"];let n=[];for(let t of J.slots){let[e,i]=t.split(".");n.push({id:t,ps:await Ai(jl(e,i,Q.perBattery))})}n.forEach(t=>{t.y=t.ps[0].k==="L"?1:0,t.ps.forEach(e=>{e.y=t.y})}),J.packs=n,J.data2=[...J.data1,...n.flatMap(t=>t.ps.map(e=>({p:e,v:e.v,y:t.y})))],J.m2=ns(J.data2)}var pr=[["Ln","n","L"],["Cn","n","C"],["Ld","d","L"],["Cd","d","C"]],ya=n=>Q.times[n[1]]+Q.classes[n[0]];async function Qm(){await vf(),J.quick&&(Xn(),gn(7.8),nn(24,18),jn([25.5,1.62,22.5],[23.35,1.12,17.4],40),Xe(0,.4)),re("exam");let n=Ke("exam"),t=rt("div","head"),e=rt("div","quad");n.append(t,e);let i={};for(let[x,m,d]of pr){let v=rt("div","q",`<h3>${dr[m]}${et(ya(x))}<b></b></h3><p></p>`);e.append(v),i[x]=v}let s=J.exam?.length?J.exam:null,r=[],o=(x,m)=>{let d=Wn(x,150);r[m]=d,i[x.cell].querySelector("p").append(d),m%4===0&&Ft.play("card")};s?s.forEach(o):J.exam=await Ai(xa(),o);let a=hr(J.m1,J.exam),c=hr(J.m2,J.exam);J.r1=a,J.r2=c;let l=2,u=(x,m,d)=>`<button class="ver${d===l?" on":""}" data-k="${d}"><small>${et(x)}</small><b>${m.a}<i>/ ${m.n}</i></b></button>`,f=x=>{if(t.innerHTML=`<h2>${et(pt.total)}</h2><div>${u(pt.v1,a,1)}${u(pt.v2,c,2)}</div>${x?`<p>${et(pt.pass)}</p>`:""}`,x)for(let m of t.querySelectorAll(".ver"))m.onclick=()=>{l=+m.dataset.k,Ft.play("tick",.4),f(!0),h()}},h=()=>{let x=hr(l===1?J.m1:J.m2,J.exam);J.exam.forEach((m,d)=>r[d].classList.toggle("bad",!m.ok));for(let[m]of pr){let[d,v]=x.cells[m];i[m].querySelector("b").textContent=Oe(pt.hit,{a:d,b:v}),i[m].classList.toggle("fail",d/v<Q.passRate)}};f(!1),Ft.play("stamp"),await Rs(pt.split),e.classList.add("open"),l=2,f(!0),h(),Ft.play(c.pass?"good":"low"),await An(.8),re(null);let p=J.packs.some(x=>(x.ps[0].k?x.ps[0].y:2)!==x.y);if(c.pass)return await Ue(p?Q.say.examLucky:Q.say.examOk),await Rs(pt.goLive),Ke("",!1),J.pass=!0,"live";await Ue(p?Q.say.badLabel:Q.say.badPlace);let g=await new Promise(x=>{let m=rt("div","two");m.append(rt("button","go",et(pt.retry),()=>x("retry")),rt("button","lnk",et(pt.goLive),()=>x("live"))),t.append(m)});return Ke("",!1),g==="retry"?p?"relabel":"place":"live"}async function t0(){re("label"),await ih(J.packs,!1,!0),re(null),J.data2=[...J.data1,...J.packs.flatMap(n=>n.y===2?[]:n.ps.map(t=>({p:t,v:t.v,y:n.y})))],J.m2=ns(J.data2),await sh(J.data2,J.m2,3),await jm(),Ke("",!1)}async function e0(){if(!J.pass)return;await Xe(1,.4),Yt("#d-react",!1);let n=i=>J.exam.find(s=>s.cell===i&&Ql(J.m2,s)===s.y),t=n("Ln"),e=n("Cn");ft("#d-cap").textContent=Q.after,await uo({hour:21.6,x0:-132,lit:li(J.m2,t)>0,litX:-116,cross:!0,gentle:!0,startX:-84,who:[{k:"L",seed:3,x:0,off:-6.8,v:1.25,stopAt:.2},{k:"L",seed:20,x:-.55,off:-7.7,v:1.25,stopAt:-.75,size:.58}],hold:!0,onStop:async i=>{re(null),Ft.play("good"),await An(.9),await Ue(Q.say.finalL),i.hold=!1}}),await uo({hour:1.2,x0:-112,lit:li(J.m2,e)>0,litX:-104,who:[{k:"T",seed:1,x:0,pose:"look"}],beyond:9,reveal:!0,end:async()=>{re(null),xf(!0),await Ue(Q.say.finalC)}}),Ps(!1)}function n0(){let n=J.r2,t=Object.entries(n.cells).filter(([,[r,o]])=>r/o<Q.passRate).map(([r,[o,a]])=>({c:r,a:o,b:a,w:a-o})).sort((r,o)=>o.w-r.w),e=t.filter(r=>r.c[0]==="L"),i=t.filter(r=>r.c[0]==="C");if(!t.length)return{id:"good",o:{}};if(n.a<=J.r1.a+3&&i.some(r=>r.c==="Cn"))return{id:"both",o:{}};let s=(e[0]?.w||0)>=(i[0]?.w||0)?e[0]:i[0];return{id:s.c[0]==="L"?"missL":"falseC",o:{cell:Q.times[s.c[1]],n:s.b,a:s.a?Q.ui.gotSome.replace("{a}",s.a):Q.ui.gotNone,c:s.w===s.b?Q.ui.allC:Q.ui.someC.replace("{n}",s.b).replace("{b}",s.w)}}}var bf={};Pf(bf,{mixes:()=>_f,open:()=>rh,pool:()=>j_,pool_:()=>j_,stock:()=>i0,variant:()=>K_});var fo=(n,t,e,i,s,r,o)=>({k:n,seed:t,where:e,when:i,hour:s,u:r,pose:["walk","walk","look","stand"][o%4],ph:o*.29%1,turn:(o*7%9-4)*.05,aim:[(o*5%7-3)*.012,(o*3%5-2)*.008]}),_a={n:[21.2,22.6,23.7,1.3,2.8,4.1],d:[9.2,10.6,11.4,12.3,13.1,14.2]},yf=["T","O","B","T","C","O"],Pi=null,hi=8,po=n=>(n*5+hi*3)%8/8,K_=n=>{hi=n,Pi=null};async function i0(n){if(Pi)return Pi;let t=[],e=(a,c)=>{let l=t.length;for(let u=0;u<a;u++)t.push(c(u));return[l,a]},i={L:e(24,a=>fo("L",1+hi+a%12,"forest","n",_a.n[a%6],.37+po(a)*.22,a)),C:e(24,a=>fo(yf[(a+hi)%6],1+hi+a%5,"shed","d",_a.d[a%6],.41+po(a)*.18,a)),L2:e(6,a=>a%2?fo("L",13+hi*7+a,"creek","d",7+a*.4,.44+po(a)*.16,a):fo("L",13+hi*7+a,"shed","n",_a.n[a],.42+po(a)*.16,a)),C2:e(6,a=>a%2?fo(yf[(a+hi)%6],3+hi+a,"forest","d",_a.d[a],.4+po(a)*.18,a):fo(yf[(a+hi)%6],3+hi+a,"grove","n",_a.n[a],.38+po(a)*.16,a))},s=xa(10,400+hi*50),r=await Ai([...t,...s],(a,c)=>n?.((c+1)/(t.length+s.length))),o={};for(let a in i)o[a]=r.slice(i[a][0],i[a][0]+i[a][1]);return o.exam=r.slice(t.length),o.show=lo(cr("T",1,"n",21.2,.36)),Pi=o}var j_=()=>Pi;function _f(n,t){let e=Pi,i=a=>a.map(c=>({p:c,v:c.v,y:1})),s=a=>a.map(c=>({p:c,v:c.v,y:0}));if(n==="mix"){let a=[0,2,6][t];return[...i([...e.L.slice(0,12-a),...e.L2.slice(0,a)]),...s([...e.C.slice(0,12-a),...e.C2.slice(0,a)])]}if(n==="more"){let a=[6,12,24][t];return[...i(e.L.slice(0,a)),...s(e.C.slice(0,a))]}let r=_f("mix",2),o=[0,1,3][t];for(let a=0;a<o;a++)for(let c of[a*4+1,12+a*4+1])r[c].y^=1,r[c].wrong=!0;return r}async function rh(n,t){let e=Q.compare;re(null),Yt("#end",!1);let i=Ke("cmp"),s=rt("div","head",`<h2>${et(e.title)}</h2><p>${et(e.lead)}</p>`),r=rt("div","tabs"),o=rt("div","body"),a=rt("button","lnk",et(t?e.home:e.back),()=>{Ke("",!1),n()});if(s.append(a),i.append(s,r,o),!Pi){let l=rt("p","load",`<i></i><span>${et(Q.shooting)}</span>`);o.append(l),await i0(u=>{l.firstChild.style.width=u*100+"%"}),l.remove()}let c=l=>{[...r.children].forEach((u,f)=>u.classList.toggle("on",f===l)),Q_(o,e.sets[l],l<e.sets.length-1?()=>c(l+1):null)};e.sets.forEach((l,u)=>r.append(rt("button","",et(l.name),()=>{Ft.play("tick",.4),c(u)}))),c(0)}var ba=0;async function Q_(n,t,e){let i=Q.compare,s=++ba;n.innerHTML="",n.append(rt("p","q",`${et(t.ask)}<b>${et(i.guess)}</b>`));let r=rt("div","rows");n.append(r);let o=t.rows.map((l,u)=>{let f=rt("button","row",`<h3>${et(l.name)}<small>${et(l.sub)}</small></h3>`);return r.append(f),f}),a=await new Promise(l=>o.forEach((u,f)=>{u.onclick=()=>l(f)}));if(s!==ba)return;Ft.play("stamp"),o.forEach(l=>{l.onclick=null,l.disabled=!0}),o[a].classList.add("mine"),o[a].querySelector("h3").append(rt("em","",et(i.yours)));for(let l=0;l<o.length;l++){let u=_f(t.id,l),f=ns(u),h=hr(f,Pi.exam),p=o[l];p.classList.add("go_");let g=rt("div","tr");g.append(rt("small","",et(Oe(i.trainOn,{n:u.length}))));let x=rt("p",u.length>24?"xs":u.length>12?"s":"");if(u.forEach(M=>{let S=Wn(M.p,90,M.y?"L":"C");M.wrong&&S.classList.add("wrong"),x.append(S)}),g.append(x),p.append(g),await An(.45),s!==ba)return;let m=rt("div","sc",`<small>${et(Oe(i.exam,{n:h.n}))}</small>`);for(let[M,S]of pr){let[A,C]=h.cells[M];m.append(rt("p",A/C<Q.passRate?"fail":"",`<span>${dr[S]}${et(ya(M))}</span><i><u style="width:0"></u></i><b>${A} / ${C}</b>`))}p.append(m);let d=[...m.querySelectorAll("u")],v=pr.map(([M])=>h.cells[M][0]/h.cells[M][1]);if(await ro(.9,M=>d.forEach((S,A)=>{S.style.width=v[A]*M*100+"%"})),s!==ba)return;let y=rt("div","sh"),_=Wn(Pi.show,360);if(Xl(_,me.parts(f,Pi.show.map)),y.append(_),p.append(rt("p","tx",et(t.rows[l].text)),y),Ft.play("card"),await An(.5),s!==ba)return}Ft.play("good");let c=rt("details","whyw",`<summary>${et(i.why)}</summary><p>${et(t.why)}</p>`);n.append(c),e&&n.append(rt("button","go",et(i.next),()=>{e(),ft("#desk").scrollTop=0}))}var tb=n=>[...n.title.big,n.title.start,n.title.part,...Object.values(n.ui),...n.parts.map(t=>t.name),...Object.values(n.endings).map(t=>t.name),n.compare.title,n.compare.next,n.compare.back,n.compare.home,n.compare.why,n.real.title,n.make.open].join("");{let n=getComputedStyle(document.documentElement).getPropertyValue("--title-chars");document.documentElement.classList.toggle("sys",[...tb(Q)].some(t=>t>"~"&&!n.includes(t)))}var Ls=Q.title;document.title=Ls.name+"｜AI 教學遊樂場";var oh=!1,ah=0;for(let[n,t]of[["#b-sound",pt.sound],["#b-again",pt.again],["#b-teacher",pt.teacher],["#b-home",pt.home]])ft(n).querySelector("span").textContent=t,ft(n).title=t;ft("#g-now").textContent=pt.now;ft("#g-ask").textContent=pt.why;ft("#d-unit").textContent=pt.kmh;ft("#pedal").innerHTML=`<b>${et(pt.brake)}</b><small>${et(matchMedia("(pointer:coarse)").matches?pt.brakeTouch:pt.brakeKey)}</small>`;ft("#title h1").innerHTML=Ls.big.map(n=>`<span>${et(n)}</span>`).join(""),ft("#t-intro").innerHTML=Ls.intro.map(n=>`<p>${et(n)}</p>`).join("")+`<p><b>${et(Ls.question)}</b></p>`,ft("#start").textContent=Ls.start,ft("#t-why").textContent=Ls.why,ft("#t-from").textContent=Ls.from,ft("#t-part").textContent=Ls.part,Q.parts.forEach((n,t)=>ft("#parts").append(rt("button","",`<b>${et(n.name)}</b><small>${et(n.sub)}</small>`,()=>Ma(t))));function Mf(){oh||(oh=!0,Um(),Xp(ft("#cv")),Ln.onKey=ob,addEventListener("keyup",n=>df(n.key===" "?" ":n.key,!1)),ft("#cv").addEventListener("webglcontextlost",n=>{n.preventDefault(),location.reload()}),r0(),st.prep(j.S).catch(()=>{}))}function r0(){Xn(),j.truck.visible=!1,j.a.g.visible=j.j.g.visible=!1,gn(22.4),j.W.sign.set(Q.sign);let n=-65.6,t=Sn(n)-2.5,e=es("L",3);e.set(pn.look),wi(e,n,t,-.55),Ti(-79,.9,Sn(-79)+1.6,13,-3.6,1.45),nn(-62,0);let i=innerWidth<innerHeight;jn(i?[-69.6,.62,t+1.7]:[-69.6,.62,t+1.5],i?[-65.6,.95,t-.1]:[-64.7,.92,t-1.75],i?46:40),co(0)}function Sf(){ah++,Im(),Pm(),th(!1),re(null),ar(null),window.__skip=0;for(let n of["#clock","#tray","#act","#end","#report","#d-react","#d-tag","#big","#mark","#sheet"])Yt(n,!1);ft("#tray").innerHTML="",Ke("",!1),oh&&(Ps(!1),Is(),Ti(0,0,0,1,0,0),j.W.sign.set(null),j.prints.on(null),j.S.sR!==46&&(j.S.sR=46,j.S.fitShadow()))}var eb=[Hm,Wm,qm,Zm,Km,Qm];async function Ma(n=0){Mf(),Sf();let t=ah;gf(),Ft.start(),Yt("#title",!1),document.body.classList.add("play"),co(1),J.quick=n>0,await An(.05),Fm(),sa(3);let e=n;try{for(n>4?await vf():n>2?await fr():n>0&&await nh();e<6;){nb(e),Ft.ambience(e===2?"n":"d");let i=await eb[e](e===4&&J.tried);if(t!==ah)return;if(J.quick=!1,e===5){if(i==="place"){J.tried=!0,e=4;continue}if(i==="relabel"){await t0();continue}}e++}await e0(),await ib()}catch(i){console.error(i)}}var nb=n=>{ft("#step").innerHTML=Q.parts.map((t,e)=>`<i class="${e<n?"done":e===n?"on":""}"></i>`).join("")+`<b>${et(Q.parts[n].name)}</b>`,Yt("#step")};async function ib(){Yt("#step",!1);let n=J.end=n0(),t=Q.endings[n.id];window.PG?.stamp("trainer",{ending:n.id}),Ps(!1),j.truck.visible=j.a.g.visible=j.j.g.visible=!1,sb(n.id),await Xe(0,.8);let e=ft("#end .in");e.innerHTML=`<h2>${et(t.name)}</h2><p>${et(Oe(t.text,n.o))}</p><div class="cells"></div><div class="acts"></div>`;for(let[s,r]of pr){let[o,a]=J.r2.cells[s],[c]=J.r1.cells[s];e.querySelector(".cells").append(rt("p",o/a<Q.passRate?"fail":"",`<span>${dr[r]}${et(ya(s))}</span><small>${et(pt.v1)} ${c}</small><b>${o} / ${a}</b>`))}let i=e.querySelector(".acts");n.id!=="good"&&i.append(rt("button","go",et(pt.retry),()=>Ma(4))),i.append(rt("button",n.id==="good"?"go":"btn",et(pt.compare),()=>rh(()=>Yt("#end"))),rt("button","btn",et(pt.make),()=>a0()),rt("button","btn",et(pt.story),()=>rb()),rt("button","lnk",et(pt.replay),ch)),Yt("#end"),Ft.play(n.id==="good"?"good":"low"),Ft.ambience("d")}function sb(n){gn(n==="good"?7.8:17.2);let t=Gn.verge.t,e=es("L",3);if(e.set(pn.look),wi(e,.5,-7.7,-.95),n==="good"){let s=es("L",20);s.g.scale.setScalar(s.scale*.58),s.set(pn.stand),wi(s,-.5,-8.2,-.75)}nn(0,-8);let i=innerWidth<innerHeight;jn(i?[2.4,1.25,-5]:[3.5,.66,-4.6],i?[-.2,-1.15,-7.9]:[-.95,.52,-7.1],i?48:40),j.W.sign.set(n==="good"?Q.sign:null)}function ch(){Sf(),gf(),document.body.classList.remove("play"),Yt("#step",!1),Yt("#title"),Ft.ambience(null),r0()}function o0(n){let t=ft("#sheet"),e=t.querySelector(".in");return e.innerHTML=`<button class="x" title="${et(pt.close)}">${et(pt.close)}</button>`+n,t.hidden=!1,t.scrollTop=0,e.querySelector(".x").onclick=()=>{t.hidden=!0},e}ft("#sheet").onclick=n=>{n.target.id==="sheet"&&Yt("#sheet",!1)};var rb=()=>o0(`<h2>${et(Q.real.title)}</h2>`+Q.real.rows.map(([n,t])=>`<h3>${et(n)}</h3><p>${et(t)}</p>`).join(""));function a0(n=0){let t=Q.make,e=t.swaps[n],i=o0(`<h2>${et(pt.make)}</h2><p>${et(t.lead)}</p><div class="tabs">${t.swaps.map((s,r)=>`<button class="${r===n?"on":""}" data-i="${r}">${et(s.subject)}</button>`).join("")}</div><ol>${t.steps.map(s=>`<li>${et(Oe(s,e))}</li>`).join("")}</ol><a class="go" href="${et(t.url)}" target="_blank" rel="noopener">${et(t.open)}</a>`);for(let s of i.querySelectorAll(".tabs button"))s.onclick=()=>a0(+s.dataset.i)}function ob(n,t){if(!ft("#sheet").hidden)return n==="Escape"?(Yt("#sheet",!1),!0):void 0;if(df(n,!0)&&!ft("#pedal").hidden)return!0;let e=document.activeElement?.closest?.("button,a,summary"),i=e&&e.offsetParent&&e.id!=="start"&&e.id!=="act";if(ft("#desk").classList.contains("sort")&&!ft("#desk").hidden){let s={ArrowLeft:".pick.L",ArrowRight:".pick.C"}[n];if(s)return ft("#desk "+s)?.click(),!0}if((n===" "||n==="Enter")&&!i)return ft("#title").hidden?cf():(Ma(0),!0)}ft("#start").onclick=()=>Ma(0);ft("#t-why").onclick=wf;ft("#b-again").onclick=ch;ft("#b-teacher").onclick=()=>PG.openTeacher("trainer");var c0=()=>ft("#b-sound").setAttribute("aria-pressed",Ft.on);c0();ft("#b-sound").onclick=()=>{Ft.toggle(),c0()};ft("#say").onclick=()=>cf();addEventListener("pg:teacher",n=>{st.reading=n.detail});function wf(){Mf(),Sf(),Yt("#title",!1),document.body.classList.add("play"),Ft.start(),Xn(),gn(8.2),nn(24,18),jn([25.5,1.62,22.5],[23.35,1.12,17.4],40),co(0),rh(ch,!0)}var s0=performance.now(),ab=n=>String(Math.floor(n)).padStart(2,"0")+":"+String(Math.floor(n%1*60)).padStart(2,"0"),l0=()=>{requestAnimationFrame(l0);let n=performance.now(),t=n-s0;if(s0=n,document.hidden||st.reading||!oh||window.__pause)return;let e=Math.min(.05,t/1e3),i=window.__fast||window.__skip||1;if(i>1){st.mute=!0;for(let s=1;s<i;s++)$l(.05);st.mute=!1,$l(.05),sa()}else $l(e),Vp(t);if(!ft("#clock").hidden){let s=ab(or.h);ft("#clock").textContent!==s&&(ft("#clock").textContent=s)}};{let n=!1;try{n=!!document.createElement("canvas").getContext("webgl2")}catch{}n?(requestAnimationFrame(l0),setTimeout(()=>{Mf(),location.hash==="#why"&&(history.replaceState(null,"",location.pathname+location.search),wf()),window.__ready=!0},60)):(ft("#t-intro").innerHTML=`<p>${et(Q.noGL)}</p>`,ft("#start").hidden=ft("#parts").hidden=ft("#t-why").hidden=!0)}window.__test={render:Al,G:j,E:st,P:J,B:me,D:Q,CMP:bf,A:ff,JIT:rf,begin:Ma,home:ch,why:wf,get run(){return ah}};})();
