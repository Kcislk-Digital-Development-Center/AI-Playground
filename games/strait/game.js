/* 《黑水溝》由 製作來源/遊戲原始碼/strait 打包。內含 three.js r180（MIT，見 THREE-LICENSE.txt）。文字請改 data.js，不要改這個檔。 */
(()=>{var Q0=Object.defineProperty;var Go=(n,t)=>{for(var e in t)Q0(n,e,{get:t[e],enumerable:!0})};var qd=0,Ou=1,Yd=2;var Bu=1,jl=2,Bi=3,os=0,wn=1,yn=2,hs=0,Cs=1,Ql=2,zu=3,Vu=4,Zd=5,Rs=100,$d=101,Jd=102,Kd=103,jd=104,Qd=200,tp=201,ep=202,np=203,Pl=204,Il=205,ip=206,sp=207,rp=208,op=209,ap=210,lp=211,cp=212,hp=213,up=214,tc=0,ec=1,nc=2,nr=3,ic=4,sc=5,rc=6,oc=7,ac=0,fp=1,dp=2,Di=0,pp=1,mp=2,gp=3,xp=4,vp=5,_p=6,yp=7,Tu="attached",bp="detached",Hu=300,lr=301,cr=302,lc=303,cc=304,Sa=306,$r=1e3,As=1001,Ll=1002,Dn=1003,Mp=1004;var wa=1005;var hn=1006,hc=1007;var zi=1008;var Xn=1009,Gu=1010,Wu=1011,ho=1012,uc=1013,Vi=1014,si=1015,Ui=1016,fc=1017,dc=1018,uo=1020,Xu=35902,qu=35899,Yu=1021,Zu=1022,ri=1023,Jr=1026,fo=1027,hr=1028,pc=1029,$u=1030,mc=1031;var gc=1033,Ta=33776,Ea=33777,Aa=33778,Ca=33779,xc=35840,vc=35841,_c=35842,yc=35843,bc=36196,Mc=37492,Sc=37496,wc=37808,Tc=37809,Ec=37810,Ac=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,Fc=37820,kc=37821,Oc=36492,Bc=36494,zc=36495,Vc=36283,Hc=36284,Gc=36285,Wc=36286;var Jo=2300,Dl=2301,Rl=2302,Eu=2400,Au=2401,Cu=2402;var Sp=3200,Xc=3201;var qc=0,wp=1,us="",kn="srgb",as="srgb-linear",Ko="linear",Ce="srgb";var er=7680;var Ru=519,Tp=512,Ep=513,Ap=514,Ju=515,Cp=516,Rp=517,Pp=518,Ip=519,Pu=35044;var Ra="300 es",Ii=2e3,jo=2001;var ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,Ul=180/Math.PI;function po(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function tg(n,t){return(n%t+t)%t}function tu(n,t,e){return(1-e)*n+e*t}function Wo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*v);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let _=a*v;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new N,gd=new gi,ee=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],b=s[2],E=s[5],R=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*y+l*E,r[6]=o*p+a*_+l*R,r[1]=c*x+h*v+f*b,r[4]=c*m+h*y+f*E,r[7]=c*p+h*_+f*R,r[2]=u*x+d*v+g*b,r[5]=u*m+d*y+g*E,r[8]=u*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nu.makeScale(t,e)),this}rotate(t){return this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nu=new ee;function Ku(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lp(){let n=Qo("canvas");return n.style.display="block",n}var xd={};function Kr(n){n in xd||(xd[n]=!0,console.warn(n))}function Dp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var vd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:t,whitePoint:i,transfer:Ko,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:vd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var ve=eg();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fr,Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fr===void 0&&(Fr=Qo("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ig=0,su=new N,On=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=As,s=As,r=hn,o=zi,a=ri,l=Xn,c=n.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=po(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case Ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case Ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Hu;On.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,b=(p+1)/2,E=(h+u)/4,R=(f+x)/4,I=(g+m)/4;return y>_&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=R/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=I/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=R/r,s=I/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new On(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ta=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ll.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ll.copy(i.boundingBox)),ll.applyMatrix4(t.matrixWorld),this.union(ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),cl.subVectors(this.max,Xo),kr.subVectors(t.a,Xo),Or.subVectors(t.b,Xo),Br.subVectors(t.c,Xo),ys.subVectors(Or,kr),bs.subVectors(Br,Or),Ks.subVectors(kr,Br);let e=[0,-ys.z,ys.y,0,-bs.z,bs.y,0,-Ks.z,Ks.y,ys.z,0,-ys.x,bs.z,0,-bs.x,Ks.z,0,-Ks.x,-ys.y,ys.x,0,-bs.y,bs.x,0,-Ks.y,Ks.x,0];return!ru(e,kr,Or,Br,cl)||(e=[1,0,0,0,1,0,0,0,1],!ru(e,kr,Or,Br,cl))?!1:(hl.crossVectors(ys,bs),e=[hl.x,hl.y,hl.z],ru(e,kr,Or,Br,cl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new N,new N,new N,new N,new N,new N,new N,new N],Ci=new N,ll=new Li,kr=new N,Or=new N,Br=new N,ys=new N,bs=new N,Ks=new N,Xo=new N,cl=new N,hl=new N,js=new N;function ru(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){js.fromArray(n,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),h=i.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sg=new Li,qo=new N,ou=new N,xi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let e=qo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(ou)),this.expandByPoint(qo.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ts=new N,au=new N,ul=new N,Ms=new N,lu=new N,fl=new N,cu=new N,Qr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){au.copy(t).add(e).multiplyScalar(.5),ul.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ul),a=Ms.dot(this.direction),l=-Ms.dot(ul),c=Ms.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(au).addScaledVector(ul,u),d}intersectSphere(t,e){ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,s,r){lu.subVectors(e,t),fl.subVectors(i,t),cu.crossVectors(lu,fl);let o=this.direction.dot(cu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,t);let l=a*this.direction.dot(fl.crossVectors(Ms,fl));if(l<0)return null;let c=a*this.direction.dot(lu.cross(Ms));if(c<0||l+c>o)return null;let h=-a*Ms.dot(cu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,og)}lookAt(t,e,i){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ss.crossVectors(i,ti),Ss.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ss.crossVectors(i,ti)),Ss.normalize(),dl.crossVectors(ti,Ss),s[0]=Ss.x,s[4]=dl.x,s[8]=ti.x,s[1]=Ss.y,s[5]=dl.y,s[9]=ti.y,s[2]=Ss.z,s[6]=dl.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],_=i[11],b=i[15],E=s[0],R=s[4],I=s[8],M=s[12],w=s[1],L=s[5],O=s[9],H=s[13],q=s[2],$=s[6],X=s[10],st=s[14],V=s[3],dt=s[7],_t=s[11],Ut=s[15];return r[0]=o*E+a*w+l*q+c*V,r[4]=o*R+a*L+l*$+c*dt,r[8]=o*I+a*O+l*X+c*_t,r[12]=o*M+a*H+l*st+c*Ut,r[1]=h*E+f*w+u*q+d*V,r[5]=h*R+f*L+u*$+d*dt,r[9]=h*I+f*O+u*X+d*_t,r[13]=h*M+f*H+u*st+d*Ut,r[2]=g*E+x*w+m*q+p*V,r[6]=g*R+x*L+m*$+p*dt,r[10]=g*I+x*O+m*X+p*_t,r[14]=g*M+x*H+m*st+p*Ut,r[3]=v*E+y*w+_*q+b*V,r[7]=v*R+y*L+_*$+b*dt,r[11]=v*I+y*O+_*X+b*_t,r[15]=v*M+y*H+_*st+b*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,y=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,_=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,b=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,E=e*v+i*y+s*_+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=v*R,t[1]=(x*u*r-f*m*r-x*s*d+i*m*d+f*s*p-i*u*p)*R,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*R,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*R,t[4]=y*R,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*R,t[8]=_*R,t[9]=(g*f*r-h*x*r-g*i*d+e*x*d+h*i*p-e*f*p)*R,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*R,t[12]=b*R,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*m+e*f*m)*R,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*R,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,v=l*c,y=l*h,_=l*f,b=i.x,E=i.y,R=i.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(u+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let c=1/r,h=1/o,f=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ii,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ii)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ii,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ii)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===jo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new N,Ri=new ae,rg=new N(0,0,0),og=new N(1,1,1),Ss=new N,dl=new N,ti=new N,yd=new ae,bd=new gi,Bn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ag=0,Md=new N,Vr=new gi,es=new ae,pl=new N,Yo=new N,lg=new N,cg=new gi,Sd=new N(1,0,0),wd=new N(0,1,0),Td=new N(0,0,1),Ed={type:"added"},hg={type:"removed"},Hr={type:"childadded",child:null},hu={type:"childremoved",child:null},pn=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Bn,i=new gi,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ee}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(Sd,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sd,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?pl.copy(t):pl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Yo,pl,this.up):es.lookAt(pl,Yo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(es),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new N(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new N,ns=new N,uu=new N,is=new N,Gr=new N,Wr=new N,Ad=new N,fu=new N,du=new N,pu=new N,mu=new he,gu=new he,xu=new he,Es=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pi.subVectors(s,e),ns.subVectors(i,e),uu.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(ns),l=Pi.dot(uu),c=ns.dot(ns),h=ns.dot(uu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(t,e),gu.fromBufferAttribute(t,i),xu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(t,e,i,s){return Pi.subVectors(i,e),ns.subVectors(t,e),Pi.cross(ns).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Pi.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Gr.subVectors(s,i),Wr.subVectors(r,i),fu.subVectors(t,i);let l=Gr.dot(fu),c=Wr.dot(fu);if(l<=0&&c<=0)return e.copy(i);du.subVectors(t,s);let h=Gr.dot(du),f=Wr.dot(du);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Gr,o);pu.subVectors(t,r);let d=Gr.dot(pu),g=Wr.dot(pu);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Wr,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Ad.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Ad,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},ml={h:0,s:0,l:0};function vu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=tg(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vu(o,r,t+1/3),this.g=vu(o,r,t),this.b=vu(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ve.workingToColorSpace(In.copy(this),t),Math.round(de(In.r*255,0,255))*65536+Math.round(de(In.g*255,0,255))*256+Math.round(de(In.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=kn){ve.workingToColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(ml);let i=tu(ws.h,ml.h,e),s=tu(ws.s,ml.s,e),r=tu(ws.l,ml.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ht;ht.NAMES=Up;var ug=0,cs=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=po(),this.name="",this.type="Material",this.blending=Cs,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},to=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ss=fg();function fg(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function dg(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=de(n,-65504,65504),ss.floatView[0]=n;let t=ss.uint32View[0],e=t>>23&511;return ss.baseTable[e]+((t&8388607)>>ss.shiftTable[e])}function pg(n){let t=n>>10;return ss.uint32View[0]=ss.mantissaTable[ss.offsetTable[t]+(n&1023)]+ss.exponentTable[t],ss.floatView[0]}var ea=class{static toHalfFloat(t){return dg(t)}static fromHalfFloat(t){return pg(t)}},ln=new N,gl=new Xt,mg=0,cn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pu,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gl.fromBufferAttribute(this,e),gl.applyMatrix3(t),this.setXY(e,gl.x,gl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),i=Wn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),i=Wn(i,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pu&&(t.usage=this.usage),t}};var ir=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var na=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},gg=0,pi=new ae,_u=new pn,Xr=new N,ei=new Li,Zo=new Li,_n=new N,sn=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?na:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return _u.lookAt(t),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ei.min,Zo.min),ei.expandByPoint(_n),_n.addVectors(ei.max,Zo.max),ei.expandByPoint(_n)):(ei.expandByPoint(Zo.min),ei.expandByPoint(Zo.max))}ei.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(t,c),_n.add(Xr)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new N,l[I]=new N;let c=new N,h=new N,f=new N,u=new Xt,d=new Xt,g=new Xt,x=new N,m=new N;function p(I,M,w){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,w),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(x),a[M].add(x),a[w].add(x),l[I].add(m),l[M].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,M=v.length;I<M;++I){let w=v[I],L=w.start,O=w.count;for(let H=L,q=L+O;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new N,_=new N,b=new N,E=new N;function R(I){b.fromBufferAttribute(s,I),E.copy(b);let M=a[I];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(E,M);let L=_.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,M=v.length;I<M;++I){let w=v[I],L=w.start,O=w.count;for(let H=L,q=L+O;H<q;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new cn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new ae,Qs=new Qr,xl=new xi,Rd=new N,vl=new N,_l=new N,yl=new N,yu=new N,bl=new N,Pd=new N,Ml=new N,Ie=class extends pn{constructor(t=new sn,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(yu.fromBufferAttribute(f,t),o?bl.addScaledVector(yu,h):bl.addScaledVector(yu.sub(e),h))}e.add(bl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(xl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(xl,Rd)===null||Qs.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Cd.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let E=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);s=Sl(this,p,t,i,c,h,f,E,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Sl(this,o,t,i,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let E=_,R=_+1,I=_+2;s=Sl(this,p,t,i,c,h,f,E,R,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Sl(this,o,t,i,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xg(n,t,e,i,s,r,o,a){let l;if(t.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===os,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ml);return c<e.near||c>e.far?null:{distance:c,point:Ml.clone(),object:n}}function Sl(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,vl),n.getVertexPosition(l,_l),n.getVertexPosition(c,yl);let h=xg(n,t,e,i,vl,_l,yl,Pd);if(h){let f=new N;Es.getBarycoord(Pd,vl,_l,yl,f),s&&(h.uv=Es.getInterpolatedAttribute(s,a,l,c,f,new Xt)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,l,c,f,new Xt)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Es.getNormal(vl,_l,yl,u.normal),h.face=u,h.barycoord=f}return h}var eo=class n extends sn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function g(x,m,p,v,y,_,b,E,R,I,M){let w=_/R,L=b/I,O=_/2,H=b/2,q=E/2,$=R+1,X=I+1,st=0,V=0,dt=new N;for(let _t=0;_t<X;_t++){let Ut=_t*L-H;for(let ce=0;ce<$;ce++){let Ue=ce*w-O;dt[x]=Ue*v,dt[m]=Ut*y,dt[p]=q,c.push(dt.x,dt.y,dt.z),dt[x]=0,dt[m]=0,dt[p]=E>0?1:-1,h.push(dt.x,dt.y,dt.z),f.push(ce/R),f.push(1-_t/I),st+=1}}for(let _t=0;_t<I;_t++)for(let Ut=0;Ut<R;Ut++){let ce=u+Ut+$*_t,Ue=u+Ut+$*(_t+1),Ve=u+(Ut+1)+$*(_t+1),we=u+(Ut+1)+$*_t;l.push(ce,Ue,we),l.push(Ue,Ve,we),V+=6}a.addGroup(d,V,M),d+=V,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ur(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=ur(n[e]);for(let s in i)t[s]=i[s]}return t}function vg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Pa={clone:ur,merge:Un},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ia=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new N,Id=new Xt,Ld=new Xt,Ln=class extends ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,Id,Ld),e.subVectors(Ld,Id)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qr=-90,Yr=1,Ol=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(qr,Yr,t,e);r.layers=this.layers,this.add(r);let o=new Ln(qr,Yr,t,e);o.layers=this.layers,this.add(o);let a=new Ln(qr,Yr,t,e);a.layers=this.layers,this.add(a);let l=new Ln(qr,Yr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(qr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sa=class extends On{constructor(t=[],e=lr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new eo(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:hs});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=hn),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},re=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ra=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var io=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Dd=new N,Ud=new he,Nd=new he,Mg=new N,Fd=new ae,wl=new N,bu=new xi,kd=new ae,Mu=new Qr,oa=class extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,wl),this.boundingBox.expandByPoint(wl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,wl),this.boundingSphere.expandByPoint(wl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(s),t.ray.intersectsSphere(bu)!==!1&&(kd.copy(s).invert(),Mu.copy(t.ray).applyMatrix4(kd),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Mu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,t),Nd.fromBufferAttribute(s.attributes.skinWeight,t),Dd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Nd.getComponent(r);if(o!==0){let a=Ud.getComponent(r);Fd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(Mg.copy(Dd).applyMatrix4(Fd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},zl=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ni=class extends On{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Dn,h=Dn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=new ae,Sg=new ae,aa=class n{constructor(t=[],e=[]){this.uuid=po(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ae;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Sg;Od.multiplyMatrices(a,e[r]),Od.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ni(e,t,t,ri,si);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zl),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Is=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Su=new N,wg=new N,Tg=new ee,mi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Su.subVectors(i,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new xi,Eg=new Xt(.5,.5),Tl=new N,so=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-g,b-v).normalize(),s[1].setComponents(c+o,d+h,p+g,b+v).normalize(),s[2].setComponents(c+a,d+f,p+x,b+y).normalize(),s[3].setComponents(c-a,d-f,p-x,b-y).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,d-u,p-m,b-_).normalize();else if(s[4].setComponents(c-l,d-u,p-m,b-_).normalize(),e===Ii)s[5].setComponents(c+l,d+u,p+m,b+_).normalize();else if(e===jo)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=Eg.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Tl.x=s.normal.x>0?t.max.x:t.min.x,Tl.y=s.normal.y>0?t.max.y:t.min.y,Tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var la=class extends On{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sr=class extends On{constructor(t,e,i=Vi,s,r,o,a=Dn,l=Dn,c,h=Jr,f=1){if(h!==Jr&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ca=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ha=class n extends sn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function Ag(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Np(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Lg(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ua(r,o,e,a,l,c,0),o}function Np(n,t,e,i,s){let r;if(s===Gg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Bd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Bd(o/i|0,n[o],n[o+1],r);return r&&ro(r,r.next)&&(da(r),r=r.next),r}function rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ro(e,e.next)||Je(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ua(n,t,e,i,s,r,o){if(!n)return;!o&&r&&kg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Rg(n,i,s,r):Cg(n)){t.push(l.i,n.i,c.i),da(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Pg(rr(n),t),ua(n,t,e,i,s,r,2)):o===2&&Ig(n,t,e,i,s,r):ua(rr(n),t,e,i,s,r,1);break}}}function Cg(n){let t=n.prev,e=n,i=n.next;if(Je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&$o(s,a,r,l,o,c,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),x=Math.max(a,l,c),m=Math.max(h,f,u),p=Iu(d,g,t,e,i),v=Iu(x,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$o(a,h,l,f,c,u,y.x,y.y)&&Je(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&$o(a,h,l,f,c,u,_.x,_.y)&&Je(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$o(a,h,l,f,c,u,y.x,y.y)&&Je(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&$o(a,h,l,f,c,u,_.x,_.y)&&Je(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ro(i,s)&&kp(i,e,e.next,s)&&fa(i,s)&&fa(s,i)&&(t.push(i.i,e.i,s.i),da(e),da(e.next),e=n=s),e=e.next}while(e!==n);return rr(e)}function Ig(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zg(o,a)){let l=Op(o,a);o=rr(o,o.next),l=rr(l,l.next),ua(o,t,e,i,s,r,0),ua(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Lg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Np(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Bg(c))}s.sort(Dg);for(let r=0;r<s.length;r++)e=Ug(s[r],e);return e}function Dg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ug(n,t){let e=Ng(n,t);if(!e)return t;let i=Op(e,n);return rr(i,i.next),rr(e,e.next)}function Ng(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ro(n,e))return e;do{if(ro(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Fp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);fa(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Fg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Fg(n,t){return Je(n.prev,n,t.prev)<0&&Je(t.next,n,n.next)<0}function kg(n,t,e,i){let s=n;do s.z===0&&(s.z=Iu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Iu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Bg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Fp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function $o(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Fp(n,t,e,i,s,r,o,a)}function zg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vg(n,t)&&(fa(n,t)&&fa(t,n)&&Hg(n,t)&&(Je(n.prev,n,t.prev)||Je(n,t.prev,t))||ro(n,t)&&Je(n.prev,n,n.next)>0&&Je(t.prev,t,t.next)>0)}function Je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ro(n,t){return n.x===t.x&&n.y===t.y}function kp(n,t,e,i){let s=Al(Je(n,t,e)),r=Al(Je(n,t,i)),o=Al(Je(e,i,n)),a=Al(Je(e,i,t));return!!(s!==r&&o!==a||s===0&&El(n,e,t)||r===0&&El(n,i,t)||o===0&&El(e,n,i)||a===0&&El(e,t,i))}function El(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Al(n){return n>0?1:n<0?-1:0}function Vg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fa(n,t){return Je(n.prev,n,n.next)<0?Je(n,t,n.next)>=0&&Je(n,n.prev,t)>=0:Je(n,t,n.prev)<0||Je(n,n.next,t)<0}function Hg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Op(n,t){let e=Lu(n.i,n.x,n.y),i=Lu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bd(n,t,e,i){let s=Lu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Du=class{static triangulate(t,e,i=2){return Ag(t,e,i)}},pa=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];zd(t),Vd(i,t);let o=t.length;e.forEach(zd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vd(i,e[l]);let a=Du.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ma=class n extends sn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),b=v+1+c*(p+1),E=v+1+c*p;d.push(y,_,E),d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ga=class n extends sn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let E=b/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(E+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],b=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,E),(p!==i-1||l<Math.PI)&&d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xa=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oo=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vi=class extends cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ao=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Au:r=t,a=2*e-i;break;case Cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Au:o=t,l=2*i-e;break;case Cu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+y*o[l+b]+_*o[f+b];return r}},Gl=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Wl=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cl(e,this.TimeBufferType),this.values=Cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cl(t.times,Array),values:Cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Dl;var Ls=class extends ii{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Jo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};Xl.prototype.ValueTypeName="color";var ql=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};ql.prototype.ValueTypeName="number";var Yl=class extends or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},va=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ii{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Jo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bp=new $l,Jl=class{constructor(t){this.manager=t!==void 0?t:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_a=class extends lo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wu=new ae,Hd=new N,Gd=new N,Uu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gd),e.updateMatrixWorld(),wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ar=class extends ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nu=class extends Uu{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ba=class extends lo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var co=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Kl=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Qu="\\[\\]\\.:\\/",Xg=new RegExp("["+Qu+"]","g"),tf="[^"+Qu+"]",qg="[^"+Qu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",tf),Zg=/(WCOD+)?/.source.replace("WCOD",qg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),Kg=new RegExp("^"+Yg+Zg+$g+Jg+"$"),jg=["material","materials","bones","map"],Fu=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Fu;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);var Wd=new ae,Ma=class{constructor(t,e,i=0,s=1/0){this.ray=new Qr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(t,e=!0,i=[]){return ku(t,this,i,e),i.sort(Xd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ku(t[s],this,i,e);return i.sort(Xd),i}};function Xd(n,t){return n.distance-t.distance}function ku(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ku(r[o],t,e,!0)}}function ef(n,t,e,i){let s=Qg(i);switch(e){case Yu:return n*t;case hr:return n*t/s.components*s.byteLength;case pc:return n*t/s.components*s.byteLength;case $u:return n*t*2/s.components*s.byteLength;case mc:return n*t*2/s.components*s.byteLength;case Zu:return n*t*3/s.components*s.byteLength;case ri:return n*t*4/s.components*s.byteLength;case gc:return n*t*4/s.components*s.byteLength;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case yc:return Math.max(n,16)*Math.max(t,8)/4;case xc:case _c:return Math.max(n,8)*Math.max(t,8)/2;case bc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Oc:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(n){switch(n){case Xn:case Gu:return{byteLength:1,components:1};case ho:case Wu:case Ui:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case Vi:case uc:case si:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ax(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`struct PhysicalMaterial {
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
}`,a1=`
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Uv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Ov=`uniform vec3 color;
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
}`,Bv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:fx,alphatest_pars_fragment:dx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:vx,beginnormal_vertex:_x,bsdfs:yx,iridescence_fragment:bx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ex,color_fragment:Ax,color_pars_fragment:Cx,color_pars_vertex:Rx,color_vertex:Px,common:Ix,cube_uv_reflection_fragment:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Nx,emissivemap_fragment:Fx,emissivemap_pars_fragment:kx,colorspace_fragment:Ox,colorspace_pars_fragment:Bx,envmap_fragment:zx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Hx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:t1,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:e1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:l1,lights_fragment_end:c1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:_1,morphinstance_vertex:y1,morphcolor_vertex:b1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:w1,normal_fragment_begin:T1,normal_fragment_maps:E1,normal_pars_fragment:A1,normal_pars_vertex:C1,normal_vertex:R1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:U1,opaque_fragment:N1,packing:F1,premultiplied_alpha_fragment:k1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:$1,skinnormal_vertex:J1,specularmap_fragment:K1,specularmap_pars_fragment:j1,tonemapping_fragment:Q1,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:xv,equirect_frag:vv,linedashed_vert:_v,linedashed_frag:yv,meshbasic_vert:bv,meshbasic_frag:Mv,meshlambert_vert:Sv,meshlambert_frag:wv,meshmatcap_vert:Tv,meshmatcap_frag:Ev,meshnormal_vert:Av,meshnormal_frag:Cv,meshphong_vert:Rv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Uv,points_vert:Nv,points_frag:Fv,shadow_vert:kv,shadow_frag:Ov,sprite_vert:Bv,sprite_frag:zv},ut={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Un([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ht(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Un([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Un([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Un([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new ht(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Un([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Un([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Un([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Un([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Un([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Un([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Un([ut.common,ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Un([ut.lights,ut.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Yc={r:0,b:0,g:0},fr=new Bn,Vv=new ae;function Hv(n,t,e,i,s,r,o){let a=new ht(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,b=g(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===Sa)?(h===void 0&&(h=new Ie(new eo(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ur(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fr.copy(_.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(fr)),h.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ce,(f!==b||u!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ie(new ma(2,2),new tn({name:"BackgroundMaterial",uniforms:ur(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Yc,ju(n)),i.buffers.color.setClear(Yc.r,Yc.g,Yc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function Gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(w,L,O,H,q){let $=!1,X=f(H,O,L);r!==X&&(r=X,c(r.object)),$=d(w,H,O,q),$&&g(w,H,O,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(w,L,O,H),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,L,O){let H=O.wireframe===!0,q=i[w.id];q===void 0&&(q={},i[w.id]=q);let $=q[L.id];$===void 0&&($={},q[L.id]=$);let X=$[H];return X===void 0&&(X=u(l()),$[H]=X),X}function u(w){let L=[],O=[],H=[];for(let q=0;q<e;q++)L[q]=0,O[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:H,object:w,attributes:{},index:null}}function d(w,L,O,H){let q=r.attributes,$=L.attributes,X=0,st=O.getAttributes();for(let V in st)if(st[V].location>=0){let _t=q[V],Ut=$[V];if(Ut===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Ut=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Ut=w.instanceColor)),_t===void 0||_t.attribute!==Ut||Ut&&_t.data!==Ut.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(w,L,O,H){let q={},$=L.attributes,X=0,st=O.getAttributes();for(let V in st)if(st[V].location>=0){let _t=$[V];_t===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor));let Ut={};Ut.attribute=_t,_t&&_t.data&&(Ut.data=_t.data),q[V]=Ut,X++}r.attributes=q,r.attributesNum=X,r.index=H}function x(){let w=r.newAttributes;for(let L=0,O=w.length;L<O;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){let O=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;O[w]=1,H[w]===0&&(n.enableVertexAttribArray(w),H[w]=1),q[w]!==L&&(n.vertexAttribDivisor(w,L),q[w]=L)}function v(){let w=r.newAttributes,L=r.enabledAttributes;for(let O=0,H=L.length;O<H;O++)L[O]!==w[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function y(w,L,O,H,q,$,X){X===!0?n.vertexAttribIPointer(w,L,O,q,$):n.vertexAttribPointer(w,L,O,H,q,$)}function _(w,L,O,H){x();let q=H.attributes,$=O.getAttributes(),X=L.defaultAttributeValues;for(let st in $){let V=$[st];if(V.location>=0){let dt=q[st];if(dt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor)),dt!==void 0){let _t=dt.normalized,Ut=dt.itemSize,ce=t.get(dt);if(ce===void 0)continue;let Ue=ce.buffer,Ve=ce.type,we=ce.bytesPerElement,Z=Ve===n.INT||Ve===n.UNSIGNED_INT||dt.gpuType===uc;if(dt.isInterleavedBufferAttribute){let Q=dt.data,St=Q.stride,Yt=dt.offset;if(Q.isInstancedInterleavedBuffer){for(let Dt=0;Dt<V.locationSize;Dt++)p(V.location+Dt,Q.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)m(V.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let Dt=0;Dt<V.locationSize;Dt++)y(V.location+Dt,Ut/V.locationSize,Ve,_t,St*we,(Yt+Ut/V.locationSize*Dt)*we,Z)}else{if(dt.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,dt.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let Q=0;Q<V.locationSize;Q++)y(V.location+Q,Ut/V.locationSize,Ve,_t,Ut*we,Ut/V.locationSize*Q*we,Z)}}else if(X!==void 0){let _t=X[st];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(V.location,_t);break;case 3:n.vertexAttrib3fv(V.location,_t);break;case 4:n.vertexAttrib4fv(V.location,_t);break;default:n.vertexAttrib1fv(V.location,_t)}}}}v()}function b(){I();for(let w in i){let L=i[w];for(let O in L){let H=L[O];for(let q in H)h(H[q].object),delete H[q];delete L[O]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;let L=i[w.id];for(let O in L){let H=L[O];for(let q in H)h(H[q].object),delete H[q];delete L[O]}delete i[w.id]}function R(w){for(let L in i){let O=i[L];if(O[w.id]===void 0)continue;let H=O[w.id];for(let q in H)h(H[q].object),delete H[q];delete O[w.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Wv(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Xn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==si&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:E}}function qv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new mi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,u,y,d);for(let b=0;b!==y;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Yv(n){let t=new WeakMap;function e(o,a){return a===lc?o.mapping=lr:a===cc&&(o.mapping=cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===lc||a===cc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var go=4,zp=[.125,.215,.35,.446,.526,.582],mr=20,nf=new ar,Vp=new ht,sf=null,rf=0,of=0,af=!1,pr=(1+Math.sqrt(5))/2,mo=1/pr,Hp=[new N(-pr,mo,0),new N(pr,mo,0),new N(-mo,0,pr),new N(mo,0,pr),new N(0,pr,-mo),new N(0,pr,mo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Zv=new N,Jc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Zv}=r;sf=this._renderer.getRenderTarget(),rf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sf,rf,of),this._renderer.xr.enabled=af,t.scissorTest=!1,Zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sf=this._renderer.getRenderTarget(),rf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Ui,format:ri,colorSpace:as,depthBuffer:!1},s=Gp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(r)),this._blurMaterial=Jv(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,nf)}_sceneToCubeUV(t,e,i,s,r){let l=new Ln(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Vp),f.toneMapping=Di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new to({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new Ie(new eo,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(Vp),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;Zc(s,_*b,y>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===lr||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Zc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,nf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hp[(s-r-1)%Hp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ie(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);let p=[],v=0;for(let R=0;R<mr;++R){let I=R/x,M=Math.exp(-I*I/2);p.push(M),R===0?v+=M:R<m&&(v+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let _=this._sizeLods[s],b=3*_*(s>y-go?s-y+go:0),E=4*(this._cubeSize-_);Zc(e,b,E,3*_,2*_),l.setRenderTarget(e),l.render(f,nf)}};function $v(n){let t=[],e=[],i=[],s=n,r=n-go+1+zp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-go?l=zp[o-n+go-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,I=E>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(M,x*g*E),y.set(u,m*g*E);let w=[E,E,E,E,E,E];_.set(w,p*g*E)}let b=new sn;b.setAttribute("position",new cn(v,x)),b.setAttribute("uv",new cn(y,m)),b.setAttribute("faceIndex",new cn(_,p)),t.push(b),s>go&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gp(n,t,e){let i=new Sn(n,t,e);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Jv(n,t,e){let i=new Float32Array(mr),s=new N(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xf(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Wp(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Xp(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function Kv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===lc||l===cc,h=l===lr||l===cr;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Jc(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jc(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Qv(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],E=v[y+1],R=v[y+2];u.push(b,E,E,R,R,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,E=y+1,R=y+2;u.push(b,E,E,R,R,b)}}else return;let m=new(Ku(u)?na:ir)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function t_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function e_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n_(n,t,e){let i=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*b*4*f),R=new ta(E,_,b,f);R.type=si,R.needsUpdate=!0;let I=y*4;for(let w=0;w<f;w++){let L=m[w],O=p[w],H=v[w],q=_*b*4*w;for(let $=0;$<L.count;$++){let X=$*I;d===!0&&(s.fromBufferAttribute(L,$),E[q+X+0]=s.x,E[q+X+1]=s.y,E[q+X+2]=s.z,E[q+X+3]=0),g===!0&&(s.fromBufferAttribute(O,$),E[q+X+4]=s.x,E[q+X+5]=s.y,E[q+X+6]=s.z,E[q+X+7]=0),x===!0&&(s.fromBufferAttribute(H,$),E[q+X+8]=s.x,E[q+X+9]=s.y,E[q+X+10]=s.z,E[q+X+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new Xt(_,b)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function i_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var hm=new On,qp=new sr(1,1),um=new ta,fm=new kl,dm=new sa,Yp=[],Zp=[],$p=new Float32Array(16),Jp=new Float32Array(9),Kp=new Float32Array(4);function vo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jc(n,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Kp.set(i),n.uniformMatrix2fv(this.addr,!1,Kp),gn(e,i)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;Jp.set(i),n.uniformMatrix3fv(this.addr,!1,Jp),gn(e,i)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;$p.set(i),n.uniformMatrix4fv(this.addr,!1,$p),gn(e,i)}}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function __(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qp.compareFunction=Ju,r=qp):r=hm,e.setTexture2D(t||r,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fm,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||dm,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||um,s)}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return M_}}function w_(n,t){n.uniform1fv(this.addr,t)}function T_(n,t){let e=vo(t,this.size,2);n.uniform2fv(this.addr,e)}function E_(n,t){let e=vo(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){let e=vo(t,this.size,4);n.uniform4fv(this.addr,e)}function C_(n,t){let e=vo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function R_(n,t){let e=vo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P_(n,t){let e=vo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I_(n,t){n.uniform1iv(this.addr,t)}function L_(n,t){n.uniform2iv(this.addr,t)}function D_(n,t){n.uniform3iv(this.addr,t)}function U_(n,t){n.uniform4iv(this.addr,t)}function N_(n,t){n.uniform1uiv(this.addr,t)}function F_(n,t){n.uniform2uiv(this.addr,t)}function k_(n,t){n.uniform3uiv(this.addr,t)}function O_(n,t){n.uniform4uiv(this.addr,t)}function B_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hm,r[o])}function z_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fm,r[o])}function V_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dm,r[o])}function H_(n,t,e){let i=this.cache,s=t.length,r=jc(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||um,r[o])}function G_(n){switch(n){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return k_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return H_}}var cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G_(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},lf=/(\w+)(\])?(\[|\.)?/g;function jp(n,t){n.seq.push(t),n.map[t.id]=t}function W_(n,t,e){let i=n.name,s=i.length;for(lf.lastIndex=0;;){let r=lf.exec(i),o=lf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jp(e,c===void 0?new cf(a,n,t):new hf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new uf(a),jp(e,f)),e=f}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Qp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var X_=37297,q_=0;function Y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var tm=new ee;function Z_(n){ve._getMatrix(tm,ve.workingColorSpace,n);let t=`mat3( ${tm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case Ko:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function em(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y_(n.getShaderSource(t),a)}else return r}function $_(n,t){let e=Z_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J_(n,t){let e;switch(t){case pp:e="Linear";break;case mp:e="Reinhard";break;case gp:e="Cineon";break;case xp:e="ACESFilmic";break;case _p:e="AgX";break;case yp:e="Neutral";break;case vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new N;function K_(){ve.getLuminanceCoefficients($c);let n=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function Q_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ty(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ia(n){return n!==""}function nm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function im(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(n){return n.replace(ey,iy)}var ny=new Map;function iy(n,t){let e=Zt[t];if(e===void 0){let i=ny.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ff(e)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(n){return n.replace(sy,ry)}function ry(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function oy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function ay(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case cr:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ly(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cr&&(t="ENVMAP_MODE_REFRACTION"),t}function cy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function hy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function uy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=oy(e),c=ay(e),h=ly(e),f=cy(e),u=hy(e),d=j_(e),g=Q_(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(m=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Di?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),K_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),o=ff(o),o=nm(o,e),o=im(o,e),a=ff(a),a=nm(a,e),a=im(a,e),o=sm(o),a=sm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ra?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ra?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,b=Qp(s,s.VERTEX_SHADER,y),E=Qp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(L){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(E)||"",$=O.trim(),X=H.trim(),st=q.trim(),V=!0,dt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,E);else{let _t=em(s,b,"vertex"),Ut=em(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+_t+`
`+Ut)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||st==="")&&(dt=!1);dt&&(L.diagnostics={runnable:V,programLog:$,vertexShader:{log:X,prefix:m},fragmentShader:{log:st,prefix:p}})}s.deleteShader(b),s.deleteShader(E),I=new xo(s,x),M=ty(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,X_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var fy=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pf(t),e.set(t,i)),i}},pf=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function dy(n,t,e,i,s,r,o){let a=new Ps,l=new df,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,L,O,H){let q=O.fog,$=H.geometry,X=M.isMeshStandardMaterial?O.environment:null,st=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),V=st&&st.mapping===Sa?st.image.height:null,dt=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ut=_t!==void 0?_t.length:0,ce=0;$.morphAttributes.position!==void 0&&(ce=1),$.morphAttributes.normal!==void 0&&(ce=2),$.morphAttributes.color!==void 0&&(ce=3);let Ue,Ve,we,Z;if(dt){let Te=Hi[dt];Ue=Te.vertexShader,Ve=Te.fragmentShader}else Ue=M.vertexShader,Ve=M.fragmentShader,l.update(M),we=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let Q=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Yt=H.isInstancedMesh===!0,Dt=H.isBatchedMesh===!0,me=!!M.map,Rn=!!M.matcap,P=!!st,He=!!M.aoMap,te=!!M.lightMap,Ht=!!M.bumpMap,Et=!!M.normalMap,Ge=!!M.displacementMap,At=!!M.emissiveMap,se=!!M.metalnessMap,vn=!!M.roughnessMap,nn=M.anisotropy>0,A=M.clearcoat>0,S=M.dispersion>0,k=M.iridescence>0,W=M.sheen>0,j=M.transmission>0,G=nn&&!!M.anisotropyMap,It=A&&!!M.clearcoatMap,rt=A&&!!M.clearcoatNormalMap,Ct=A&&!!M.clearcoatRoughnessMap,Rt=k&&!!M.iridescenceMap,nt=k&&!!M.iridescenceThicknessMap,xt=W&&!!M.sheenColorMap,zt=W&&!!M.sheenRoughnessMap,Pt=!!M.specularMap,mt=!!M.specularColorMap,ie=!!M.specularIntensityMap,D=j&&!!M.transmissionMap,it=j&&!!M.thicknessMap,at=!!M.gradientMap,bt=!!M.alphaMap,tt=M.alphaTest>0,J=!!M.alphaHash,Tt=!!M.extensions,jt=Di;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(jt=n.toneMapping);let Ne={shaderID:dt,shaderType:M.type,shaderName:M.name,vertexShader:Ue,fragmentShader:Ve,defines:M.defines,customVertexShaderID:we,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&H._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&H.instanceColor!==null,instancingMorph:Yt&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:as,alphaToCoverage:!!M.alphaToCoverage,map:me,matcap:Rn,envMap:P,envMapMode:P&&st.mapping,envMapCubeUVHeight:V,aoMap:He,lightMap:te,bumpMap:Ht,normalMap:Et,displacementMap:u&&Ge,emissiveMap:At,normalMapObjectSpace:Et&&M.normalMapType===wp,normalMapTangentSpace:Et&&M.normalMapType===qc,metalnessMap:se,roughnessMap:vn,anisotropy:nn,anisotropyMap:G,clearcoat:A,clearcoatMap:It,clearcoatNormalMap:rt,clearcoatRoughnessMap:Ct,dispersion:S,iridescence:k,iridescenceMap:Rt,iridescenceThicknessMap:nt,sheen:W,sheenColorMap:xt,sheenRoughnessMap:zt,specularMap:Pt,specularColorMap:mt,specularIntensityMap:ie,transmission:j,transmissionMap:D,thicknessMap:it,gradientMap:at,opaque:M.transparent===!1&&M.blending===Cs&&M.alphaToCoverage===!1,alphaMap:bt,alphaTest:tt,alphaHash:J,combine:M.combine,mapUv:me&&x(M.map.channel),aoMapUv:He&&x(M.aoMap.channel),lightMapUv:te&&x(M.lightMap.channel),bumpMapUv:Ht&&x(M.bumpMap.channel),normalMapUv:Et&&x(M.normalMap.channel),displacementMapUv:Ge&&x(M.displacementMap.channel),emissiveMapUv:At&&x(M.emissiveMap.channel),metalnessMapUv:se&&x(M.metalnessMap.channel),roughnessMapUv:vn&&x(M.roughnessMap.channel),anisotropyMapUv:G&&x(M.anisotropyMap.channel),clearcoatMapUv:It&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(M.sheenRoughnessMap.channel),specularMapUv:Pt&&x(M.specularMap.channel),specularColorMapUv:mt&&x(M.specularColorMap.channel),specularIntensityMapUv:ie&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:it&&x(M.thicknessMap.channel),alphaMapUv:bt&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Et||nn),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(me||bt),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:At&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yn,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Tt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&M.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(w,M),y(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function v(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let w=g[M.type],L;if(w){let O=Hi[w];L=Pa.clone(O.uniforms)}else L=M.uniforms;return L}function b(M,w){let L;for(let O=0,H=h.length;O<H;O++){let q=h[O];if(q.cacheKey===w){L=q,++L.usedTimes;break}}return L===void 0&&(L=new uy(n,w,M,r),h.push(L)),L}function E(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function py(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function my(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function om(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function am(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||my),i.length>1&&i.sort(u||om),s.length>1&&s.sort(u||om)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new am,n.set(i,[o])):s>=r.length?(o=new am,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ht};break;case"SpotLight":e={position:new N,direction:new N,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _y=0;function yy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function by(n){let t=new xy,e=vy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new ae,o=new ae;function a(c){let h=0,f=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,b=0,E=0,R=0;c.sort(yy);for(let M=0,w=c.length;M<w;M++){let L=c[M],O=L.color,H=L.intensity,q=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*H,f+=O.g*H,u+=O.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],H);R++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,V=e.get(L);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=L.shadow.matrix,v++}i.directional[d]=X,d++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(O).multiplyScalar(H),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[x]=X;let st=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,st.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=st.matrix,L.castShadow){let V=e.get(L);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=$,_++}x++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(O).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=X,m++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let st=L.shadow,V=e.get(L);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,V.shadowCameraNear=st.camera.near,V.shadowCameraFar=st.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=X,g++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=R,i.version=_y++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function lm(n){let t=new by(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function My(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lm(n),t.set(s,[a])):r>=o.length?(a=new lm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function Ty(n,t,e){let i=new so,s=new Xt,r=new Xt,o=new he,a=new ao({depthPacking:Xc}),l=new Vl,c={},h=e.maxTextureSize,f={[os]:wn,[wn]:os,[yn]:yn},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let p=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(hs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==Bi&&this.type===Bi,q=p===Bi&&this.type!==Bi;for(let $=0,X=E.length;$<X;$++){let st=E[$],V=st.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let dt=V.getFrameExtents();if(s.multiply(dt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,V.mapSize.y=r.y)),V.map===null||H===!0||q===!0){let Ut=this.type!==Bi?{minFilter:Dn,magFilter:Dn}:{};V.map!==null&&V.map.dispose(),V.map=new Sn(s.x,s.y,Ut),V.map.texture.name=st.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let _t=V.getViewportCount();for(let Ut=0;Ut<_t;Ut++){let ce=V.getViewport(Ut);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),O.viewport(o),V.updateMatrices(st,Ut),i=V.getFrustum(),_(R,I,V.camera,st,this.type)}V.isPointLightShadow!==!0&&this.type===Bi&&v(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,w,L)};function v(E,R){let I=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Sn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,I,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,I,d,x,null)}function y(E,R,I,M){let w=null,L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)w=L;else if(w=I.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=w.uuid,H=R.uuid,q=c[O];q===void 0&&(q={},c[O]=q);let $=q[H];$===void 0&&($=w.clone(),q[H]=$,R.addEventListener("dispose",b)),w=$}if(w.visible=R.visible,w.wireframe=R.wireframe,M===Bi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:f[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=n.properties.get(w);O.light=I}return w}function _(E,R,I,M,w){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Bi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let H=t.update(E),q=E.material;if(Array.isArray(q)){let $=H.groups;for(let X=0,st=$.length;X<st;X++){let V=$[X],dt=q[V.materialIndex];if(dt&&dt.visible){let _t=y(E,dt,M,w);E.onBeforeShadow(n,E,R,I,H,_t,V),n.renderBufferDirect(I,null,H,_t,E,V),E.onAfterShadow(n,E,R,I,H,_t,V)}}}else if(q.visible){let $=y(E,q,M,w);E.onBeforeShadow(n,E,R,I,H,$,null),n.renderBufferDirect(I,null,H,$,E,null),E.onAfterShadow(n,E,R,I,H,$,null)}}let O=E.children;for(let H=0,q=O.length;H<q;H++)_(O[H],R,I,M,w)}function b(E){E.target.removeEventListener("dispose",b);for(let I in c){let M=c[I],w=E.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Ey={[tc]:ec,[nc]:rc,[ic]:oc,[nr]:sc,[ec]:tc,[rc]:nc,[oc]:ic,[sc]:nr};function Ay(n,t){function e(){let D=!1,it=new he,at=null,bt=new he(0,0,0,0);return{setMask:function(tt){at!==tt&&!D&&(n.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){D=tt},setClear:function(tt,J,Tt,jt,Ne){Ne===!0&&(tt*=jt,J*=jt,Tt*=jt),it.set(tt,J,Tt,jt),bt.equals(it)===!1&&(n.clearColor(tt,J,Tt,jt),bt.copy(it))},reset:function(){D=!1,at=null,bt.set(-1,0,0,0)}}}function i(){let D=!1,it=!1,at=null,bt=null,tt=null;return{setReversed:function(J){if(it!==J){let Tt=t.get("EXT_clip_control");J?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),it=J;let jt=tt;tt=null,this.setClear(jt)}},getReversed:function(){return it},setTest:function(J){J?Q(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(J){at!==J&&!D&&(n.depthMask(J),at=J)},setFunc:function(J){if(it&&(J=Ey[J]),bt!==J){switch(J){case tc:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=J}},setLocked:function(J){D=J},setClear:function(J){tt!==J&&(it&&(J=1-J),n.clearDepth(J),tt=J)},reset:function(){D=!1,at=null,bt=null,tt=null,it=!1}}}function s(){let D=!1,it=null,at=null,bt=null,tt=null,J=null,Tt=null,jt=null,Ne=null;return{setTest:function(Te){D||(Te?Q(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Te){it!==Te&&!D&&(n.stencilMask(Te),it=Te)},setFunc:function(Te,ji,Oi){(at!==Te||bt!==ji||tt!==Oi)&&(n.stencilFunc(Te,ji,Oi),at=Te,bt=ji,tt=Oi)},setOp:function(Te,ji,Oi){(J!==Te||Tt!==ji||jt!==Oi)&&(n.stencilOp(Te,ji,Oi),J=Te,Tt=ji,jt=Oi)},setLocked:function(Te){D=Te},setClear:function(Te){Ne!==Te&&(n.clearStencil(Te),Ne=Te)},reset:function(){D=!1,it=null,at=null,bt=null,tt=null,J=null,Tt=null,jt=null,Ne=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,b=null,E=null,R=new ht(0,0,0),I=0,M=!1,w=null,L=null,O=null,H=null,q=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=st>=1):V.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=st>=2);let dt=null,_t={},Ut=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Ue=new he().fromArray(Ut),Ve=new he().fromArray(ce);function we(D,it,at,bt){let tt=new Uint8Array(4),J=n.createTexture();n.bindTexture(D,J),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<at;Tt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(it+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return J}let Z={};Z[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(nr),Ht(!1),Et(Ou),Q(n.CULL_FACE),He(hs);function Q(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Yt(D,it){return f[D]!==it?(n.bindFramebuffer(D,it),f[D]=it,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=it),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Dt(D,it){let at=d,bt=!1;if(D){at=u.get(it),at===void 0&&(at=[],u.set(it,at));let tt=D.textures;if(at.length!==tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Tt=tt.length;J<Tt;J++)at[J]=n.COLOR_ATTACHMENT0+J;at.length=tt.length,bt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,bt=!0);bt&&n.drawBuffers(at)}function me(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Rn={[Rs]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};Rn[Kd]=n.MIN,Rn[jd]=n.MAX;let P={[Qd]:n.ZERO,[tp]:n.ONE,[ep]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[rp]:n.DST_COLOR,[ip]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[op]:n.ONE_MINUS_DST_COLOR,[sp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[cp]:n.ONE_MINUS_CONSTANT_COLOR,[hp]:n.CONSTANT_ALPHA,[up]:n.ONE_MINUS_CONSTANT_ALPHA};function He(D,it,at,bt,tt,J,Tt,jt,Ne,Te){if(D===hs){x===!0&&(St(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),D!==Zd){if(D!==m||Te!==M){if((p!==Rs||_!==Rs)&&(n.blendEquation(n.FUNC_ADD),p=Rs,_=Rs),Te)switch(D){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,b=null,E=null,R.set(0,0,0),I=0,m=D,M=Te}return}tt=tt||it,J=J||at,Tt=Tt||bt,(it!==p||tt!==_)&&(n.blendEquationSeparate(Rn[it],Rn[tt]),p=it,_=tt),(at!==v||bt!==y||J!==b||Tt!==E)&&(n.blendFuncSeparate(P[at],P[bt],P[J],P[Tt]),v=at,y=bt,b=J,E=Tt),(jt.equals(R)===!1||Ne!==I)&&(n.blendColor(jt.r,jt.g,jt.b,Ne),R.copy(jt),I=Ne),m=D,M=!1}function te(D,it){D.side===yn?St(n.CULL_FACE):Q(n.CULL_FACE);let at=D.side===wn;it&&(at=!at),Ht(at),D.blending===Cs&&D.transparent===!1?He(hs):He(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let bt=D.stencilWrite;a.setTest(bt),bt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),At(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){w!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),w=D)}function Et(D){D!==qd?(Q(n.CULL_FACE),D!==L&&(D===Ou?n.cullFace(n.BACK):D===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),L=D}function Ge(D){D!==O&&(X&&n.lineWidth(D),O=D)}function At(D,it,at){D?(Q(n.POLYGON_OFFSET_FILL),(H!==it||q!==at)&&(n.polygonOffset(it,at),H=it,q=at)):St(n.POLYGON_OFFSET_FILL)}function se(D){D?Q(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function vn(D){D===void 0&&(D=n.TEXTURE0+$-1),dt!==D&&(n.activeTexture(D),dt=D)}function nn(D,it,at){at===void 0&&(dt===null?at=n.TEXTURE0+$-1:at=dt);let bt=_t[at];bt===void 0&&(bt={type:void 0,texture:void 0},_t[at]=bt),(bt.type!==D||bt.texture!==it)&&(dt!==at&&(n.activeTexture(at),dt=at),n.bindTexture(D,it||Z[D]),bt.type=D,bt.texture=it)}function A(){let D=_t[dt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(D){Ue.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Ue.copy(D))}function zt(D){Ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ve.copy(D))}function Pt(D,it){let at=c.get(it);at===void 0&&(at=new WeakMap,c.set(it,at));let bt=at.get(D);bt===void 0&&(bt=n.getUniformBlockIndex(it,D.name),at.set(D,bt))}function mt(D,it){let bt=c.get(it).get(D);l.get(it)!==bt&&(n.uniformBlockBinding(it,bt,D.__bindingPointIndex),l.set(it,bt))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},dt=null,_t={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,b=null,E=null,R=new ht(0,0,0),I=0,M=!1,w=null,L=null,O=null,H=null,q=null,Ue.set(0,0,n.canvas.width,n.canvas.height),Ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:St,bindFramebuffer:Yt,drawBuffers:Dt,useProgram:me,setBlending:He,setMaterial:te,setFlipSided:Ht,setCullFace:Et,setLineWidth:Ge,setPolygonOffset:At,setScissorTest:se,activeTexture:vn,bindTexture:nn,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:Rt,texImage3D:nt,updateUBOMapping:Pt,uniformBlockBinding:mt,texStorage2D:rt,texStorage3D:Ct,texSubImage2D:W,texSubImage3D:j,compressedTexSubImage2D:G,compressedTexSubImage3D:It,scissor:xt,viewport:zt,reset:ie}}function Cy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return d?new OffscreenCanvas(A,S):Qo("canvas")}function x(A,S,k){let W=1,j=nn(A);if((j.width>k||j.height>k)&&(W=k/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let G=Math.floor(W*j.width),It=Math.floor(W*j.height);f===void 0&&(f=g(G,It));let rt=S?g(G,It):f;return rt.width=G,rt.height=It,rt.getContext("2d").drawImage(A,0,0,G,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+G+"x"+It+")."),rt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,S,k,W,j=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G=S;if(S===n.RED&&(k===n.FLOAT&&(G=n.R32F),k===n.HALF_FLOAT&&(G=n.R16F),k===n.UNSIGNED_BYTE&&(G=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(G=n.R8UI),k===n.UNSIGNED_SHORT&&(G=n.R16UI),k===n.UNSIGNED_INT&&(G=n.R32UI),k===n.BYTE&&(G=n.R8I),k===n.SHORT&&(G=n.R16I),k===n.INT&&(G=n.R32I)),S===n.RG&&(k===n.FLOAT&&(G=n.RG32F),k===n.HALF_FLOAT&&(G=n.RG16F),k===n.UNSIGNED_BYTE&&(G=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(G=n.RG8UI),k===n.UNSIGNED_SHORT&&(G=n.RG16UI),k===n.UNSIGNED_INT&&(G=n.RG32UI),k===n.BYTE&&(G=n.RG8I),k===n.SHORT&&(G=n.RG16I),k===n.INT&&(G=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(G=n.RGB8UI),k===n.UNSIGNED_SHORT&&(G=n.RGB16UI),k===n.UNSIGNED_INT&&(G=n.RGB32UI),k===n.BYTE&&(G=n.RGB8I),k===n.SHORT&&(G=n.RGB16I),k===n.INT&&(G=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),k===n.UNSIGNED_INT&&(G=n.RGBA32UI),k===n.BYTE&&(G=n.RGBA8I),k===n.SHORT&&(G=n.RGBA16I),k===n.INT&&(G=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),S===n.RGBA){let It=j?Ko:ve.getTransfer(W);k===n.FLOAT&&(G=n.RGBA32F),k===n.HALF_FLOAT&&(G=n.RGBA16F),k===n.UNSIGNED_BYTE&&(G=It===Ce?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(A,S){let k;return A?S===null||S===Vi||S===uo?k=n.DEPTH24_STENCIL8:S===si?k=n.DEPTH32F_STENCIL8:S===ho&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vi||S===uo?k=n.DEPTH_COMPONENT24:S===si?k=n.DEPTH_COMPONENT32F:S===ho&&(k=n.DEPTH_COMPONENT16),k}function b(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Dn&&A.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){let S=A.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&h.delete(S)}function R(A){let S=A.target;S.removeEventListener("dispose",R),w(S)}function I(A){let S=i.get(A);if(S.__webglInit===void 0)return;let k=A.source,W=u.get(k);if(W){let j=W[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(A),Object.keys(W).length===0&&u.delete(k)}i.remove(A)}function M(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let k=A.source,W=u.get(k);delete W[S.__cacheKey],o.memory.textures--}function w(A){let S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(S.__webglFramebuffer[W]))for(let j=0;j<S.__webglFramebuffer[W].length;j++)n.deleteFramebuffer(S.__webglFramebuffer[W][j]);else n.deleteFramebuffer(S.__webglFramebuffer[W]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[W])}else{if(Array.isArray(S.__webglFramebuffer))for(let W=0;W<S.__webglFramebuffer.length;W++)n.deleteFramebuffer(S.__webglFramebuffer[W]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let W=0;W<S.__webglColorRenderbuffer.length;W++)S.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[W]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=A.textures;for(let W=0,j=k.length;W<j;W++){let G=i.get(k[W]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(k[W])}i.remove(A)}let L=0;function O(){L=0}function H(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function q(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function $(A,S){let k=i.get(A);if(A.isVideoTexture&&se(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,A,S);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function X(A,S){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Z(k,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function st(A,S){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Z(k,A,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function V(A,S){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Q(k,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let dt={[$r]:n.REPEAT,[As]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},_t={[Dn]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},Ut={[Tp]:n.NEVER,[Ip]:n.ALWAYS,[Ep]:n.LESS,[Ju]:n.LEQUAL,[Ap]:n.EQUAL,[Pp]:n.GEQUAL,[Cp]:n.GREATER,[Rp]:n.NOTEQUAL};function ce(A,S){if(S.type===si&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===hc||S.magFilter===wa||S.magFilter===zi||S.minFilter===hn||S.minFilter===hc||S.minFilter===wa||S.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,dt[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,dt[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,dt[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,_t[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,_t[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Dn||S.minFilter!==wa&&S.minFilter!==zi||S.type===si&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let W=S.source,j=u.get(W);j===void 0&&(j={},u.set(W,j));let G=q(S);if(G!==A.__cacheKey){j[G]===void 0&&(j[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[G].usedTimes++;let It=j[A.__cacheKey];It!==void 0&&(j[A.__cacheKey].usedTimes--,It.usedTimes===0&&M(S)),A.__cacheKey=G,A.__webglTexture=j[G].texture}return k}function Ve(A,S,k){return Math.floor(Math.floor(A/k)/S)}function we(A,S,k,W){let G=A.updateRanges;if(G.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,W,S.data);else{G.sort((nt,xt)=>nt.start-xt.start);let It=0;for(let nt=1;nt<G.length;nt++){let xt=G[It],zt=G[nt],Pt=xt.start+xt.count,mt=Ve(zt.start,S.width,4),ie=Ve(xt.start,S.width,4);zt.start<=Pt+1&&mt===ie&&Ve(zt.start+zt.count-1,S.width,4)===mt?xt.count=Math.max(xt.count,zt.start+zt.count-xt.start):(++It,G[It]=zt)}G.length=It+1;let rt=n.getParameter(n.UNPACK_ROW_LENGTH),Ct=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let nt=0,xt=G.length;nt<xt;nt++){let zt=G[nt],Pt=Math.floor(zt.start/4),mt=Math.ceil(zt.count/4),ie=Pt%S.width,D=Math.floor(Pt/S.width),it=mt,at=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,ie,D,it,at,k,W,S.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Z(A,S,k){let W=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(W=n.TEXTURE_3D);let j=Ue(A,S),G=S.source;e.bindTexture(W,A.__webglTexture,n.TEXTURE0+k);let It=i.get(G);if(G.version!==It.__version||j===!0){e.activeTexture(n.TEXTURE0+k);let rt=ve.getPrimaries(ve.workingColorSpace),Ct=S.colorSpace===us?null:ve.getPrimaries(S.colorSpace),Rt=S.colorSpace===us||rt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let nt=x(S.image,!1,s.maxTextureSize);nt=vn(S,nt);let xt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Pt=y(S.internalFormat,xt,zt,S.colorSpace,S.isVideoTexture);ce(W,S);let mt,ie=S.mipmaps,D=S.isVideoTexture!==!0,it=It.__version===void 0||j===!0,at=G.dataReady,bt=b(S,nt);if(S.isDepthTexture)Pt=_(S.format===fo,S.type),it&&(D?e.texStorage2D(n.TEXTURE_2D,1,Pt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,nt.width,nt.height,0,xt,zt,null));else if(S.isDataTexture)if(ie.length>0){D&&it&&e.texStorage2D(n.TEXTURE_2D,bt,Pt,ie[0].width,ie[0].height);for(let tt=0,J=ie.length;tt<J;tt++)mt=ie[tt],D?at&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,mt.width,mt.height,xt,zt,mt.data):e.texImage2D(n.TEXTURE_2D,tt,Pt,mt.width,mt.height,0,xt,zt,mt.data);S.generateMipmaps=!1}else D?(it&&e.texStorage2D(n.TEXTURE_2D,bt,Pt,nt.width,nt.height),at&&we(S,nt,xt,zt)):e.texImage2D(n.TEXTURE_2D,0,Pt,nt.width,nt.height,0,xt,zt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Pt,ie[0].width,ie[0].height,nt.depth);for(let tt=0,J=ie.length;tt<J;tt++)if(mt=ie[tt],S.format!==ri)if(xt!==null)if(D){if(at)if(S.layerUpdates.size>0){let Tt=ef(mt.width,mt.height,S.format,S.type);for(let jt of S.layerUpdates){let Ne=mt.data.subarray(jt*Tt/mt.data.BYTES_PER_ELEMENT,(jt+1)*Tt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,jt,mt.width,mt.height,1,xt,Ne)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,mt.width,mt.height,nt.depth,xt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Pt,mt.width,mt.height,nt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?at&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,mt.width,mt.height,nt.depth,xt,zt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Pt,mt.width,mt.height,nt.depth,0,xt,zt,mt.data)}else{D&&it&&e.texStorage2D(n.TEXTURE_2D,bt,Pt,ie[0].width,ie[0].height);for(let tt=0,J=ie.length;tt<J;tt++)mt=ie[tt],S.format!==ri?xt!==null?D?at&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?at&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,mt.width,mt.height,xt,zt,mt.data):e.texImage2D(n.TEXTURE_2D,tt,Pt,mt.width,mt.height,0,xt,zt,mt.data)}else if(S.isDataArrayTexture)if(D){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Pt,nt.width,nt.height,nt.depth),at)if(S.layerUpdates.size>0){let tt=ef(nt.width,nt.height,S.format,S.type);for(let J of S.layerUpdates){let Tt=nt.data.subarray(J*tt/nt.data.BYTES_PER_ELEMENT,(J+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,xt,zt,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,zt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,nt.width,nt.height,nt.depth,0,xt,zt,nt.data);else if(S.isData3DTexture)D?(it&&e.texStorage3D(n.TEXTURE_3D,bt,Pt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,zt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,nt.width,nt.height,nt.depth,0,xt,zt,nt.data);else if(S.isFramebufferTexture){if(it)if(D)e.texStorage2D(n.TEXTURE_2D,bt,Pt,nt.width,nt.height);else{let tt=nt.width,J=nt.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Pt,tt,J,0,xt,zt,null),tt>>=1,J>>=1}}else if(ie.length>0){if(D&&it){let tt=nn(ie[0]);e.texStorage2D(n.TEXTURE_2D,bt,Pt,tt.width,tt.height)}for(let tt=0,J=ie.length;tt<J;tt++)mt=ie[tt],D?at&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,xt,zt,mt):e.texImage2D(n.TEXTURE_2D,tt,Pt,xt,zt,mt);S.generateMipmaps=!1}else if(D){if(it){let tt=nn(nt);e.texStorage2D(n.TEXTURE_2D,bt,Pt,tt.width,tt.height)}at&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,zt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,xt,zt,nt);m(S)&&p(W),It.__version=G.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Q(A,S,k){if(S.image.length!==6)return;let W=Ue(A,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let G=i.get(j);if(j.version!==G.__version||W===!0){e.activeTexture(n.TEXTURE0+k);let It=ve.getPrimaries(ve.workingColorSpace),rt=S.colorSpace===us?null:ve.getPrimaries(S.colorSpace),Ct=S.colorSpace===us||It===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let J=0;J<6;J++)!Rt&&!nt?xt[J]=x(S.image[J],!0,s.maxCubemapSize):xt[J]=nt?S.image[J].image:S.image[J],xt[J]=vn(S,xt[J]);let zt=xt[0],Pt=r.convert(S.format,S.colorSpace),mt=r.convert(S.type),ie=y(S.internalFormat,Pt,mt,S.colorSpace),D=S.isVideoTexture!==!0,it=G.__version===void 0||W===!0,at=j.dataReady,bt=b(S,zt);ce(n.TEXTURE_CUBE_MAP,S);let tt;if(Rt){D&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,ie,zt.width,zt.height);for(let J=0;J<6;J++){tt=xt[J].mipmaps;for(let Tt=0;Tt<tt.length;Tt++){let jt=tt[Tt];S.format!==ri?Pt!==null?D?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,jt.width,jt.height,Pt,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,ie,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,jt.width,jt.height,Pt,mt,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,ie,jt.width,jt.height,0,Pt,mt,jt.data)}}}else{if(tt=S.mipmaps,D&&it){tt.length>0&&bt++;let J=nn(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,ie,J.width,J.height)}for(let J=0;J<6;J++)if(nt){D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xt[J].width,xt[J].height,Pt,mt,xt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ie,xt[J].width,xt[J].height,0,Pt,mt,xt[J].data);for(let Tt=0;Tt<tt.length;Tt++){let Ne=tt[Tt].image[J].image;D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,Ne.width,Ne.height,Pt,mt,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,ie,Ne.width,Ne.height,0,Pt,mt,Ne.data)}}else{D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,mt,xt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ie,Pt,mt,xt[J]);for(let Tt=0;Tt<tt.length;Tt++){let jt=tt[Tt];D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,Pt,mt,jt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,ie,Pt,mt,jt.image[J])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),G.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function St(A,S,k,W,j,G){let It=r.convert(k.format,k.colorSpace),rt=r.convert(k.type),Ct=y(k.internalFormat,It,rt,k.colorSpace),Rt=i.get(S),nt=i.get(k);if(nt.__renderTarget=S,!Rt.__hasExternalTextures){let xt=Math.max(1,S.width>>G),zt=Math.max(1,S.height>>G);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,G,Ct,xt,zt,S.depth,0,It,rt,null):e.texImage2D(j,G,Ct,xt,zt,0,It,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),At(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,j,nt.__webglTexture,0,Ge(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,j,nt.__webglTexture,G),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(A,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let W=S.depthTexture,j=W&&W.isDepthTexture?W.type:null,G=_(S.stencilBuffer,j),It=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=Ge(S);At(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,G,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,G,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,G,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,A)}else{let W=S.textures;for(let j=0;j<W.length;j++){let G=W[j],It=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),Ct=y(G.internalFormat,It,rt,G.colorSpace),Rt=Ge(S);k&&At(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Ct,S.width,S.height):At(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Ct,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(S.depthTexture);W.__renderTarget=S,(!W.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let j=W.__webglTexture,G=Ge(S);if(S.depthTexture.format===Jr)At(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(S.depthTexture.format===fo)At(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function me(A){let S=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),W){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=W}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?Dt(S.__webglFramebuffer[0],A):Dt(S.__webglFramebuffer,A)}else if(k){S.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[W]),S.__webglDepthbuffer[W]===void 0)S.__webglDepthbuffer[W]=n.createRenderbuffer(),Yt(S.__webglDepthbuffer[W],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=S.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,G)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Yt(S.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,G)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rn(A,S,k){let W=i.get(A);S!==void 0&&St(W.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&me(A)}function P(A){let S=A.texture,k=i.get(A),W=i.get(S);A.addEventListener("dispose",R);let j=A.textures,G=A.isWebGLCubeRenderTarget===!0,It=j.length>1;if(It||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=S.version,o.memory.textures++),G){k.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[rt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)k.__webglFramebuffer[rt][Ct]=n.createFramebuffer()}else k.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)k.__webglFramebuffer[rt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(It)for(let rt=0,Ct=j.length;rt<Ct;rt++){let Rt=i.get(j[rt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&At(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let Ct=j[rt];k.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[rt]);let Rt=r.convert(Ct.format,Ct.colorSpace),nt=r.convert(Ct.type),xt=y(Ct.internalFormat,Rt,nt,Ct.colorSpace,A.isXRRenderTarget===!0),zt=Ge(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,xt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,k.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ce(n.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)St(k.__webglFramebuffer[rt][Ct],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ct);else St(k.__webglFramebuffer[rt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let rt=0,Ct=j.length;rt<Ct;rt++){let Rt=j[rt],nt=i.get(Rt),xt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,nt.__webglTexture),ce(xt,Rt),St(k.__webglFramebuffer,A,Rt,n.COLOR_ATTACHMENT0+rt,xt,0),m(Rt)&&p(xt)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,W.__webglTexture),ce(rt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)St(k.__webglFramebuffer[Ct],A,S,n.COLOR_ATTACHMENT0,rt,Ct);else St(k.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,rt,0);m(S)&&p(rt),e.unbindTexture()}A.depthBuffer&&me(A)}function He(A){let S=A.textures;for(let k=0,W=S.length;k<W;k++){let j=S[k];if(m(j)){let G=v(A),It=i.get(j).__webglTexture;e.bindTexture(G,It),p(G),e.unbindTexture()}}}let te=[],Ht=[];function Et(A){if(A.samples>0){if(At(A)===!1){let S=A.textures,k=A.width,W=A.height,j=n.COLOR_BUFFER_BIT,G=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(A),rt=S.length>1;if(rt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Ct=A.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let nt=i.get(S[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,k,W,0,0,k,W,j,n.NEAREST),l===!0&&(te.length=0,Ht.length=0,te.push(n.COLOR_ATTACHMENT0+Rt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push(G),Ht.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ht)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let nt=i.get(S[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ge(A){return Math.min(s.maxSamples,A.samples)}function At(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function se(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function vn(A,S){let k=A.colorSpace,W=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==as&&k!==us&&(ve.getTransfer(k)===Ce?(W!==ri||j!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function nn(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=V,this.rebindTextures=Rn,this.setupRenderTarget=P,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=St,this.useMultisampledRTT=At}function Ry(n,t){function e(i,s=us){let r,o=ve.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Wu)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===ri)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===hr)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===$u)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===Ta||i===Ea||i===Aa||i===Ca)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===vc||i===_c||i===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===Mc||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bc||i===Mc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc||i===kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oc||i===Bc||i===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Oc)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vc||i===Hc||i===Gc||i===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:Py,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new ma(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new mf,p={},v=e.getContextAttributes(),y=null,_=null,b=[],E=[],R=new Xt,I=null,M=new Ln;M.viewport=new he;let w=new Ln;w.viewport=new he;let L=[M,w],O=new Kl,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=b[Z];return Q===void 0&&(Q=new no,b[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=b[Z];return Q===void 0&&(Q=new no,b[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=b[Z];return Q===void 0&&(Q=new no,b[Z]=Q),Q.getHandSpace()};function $(Z){let Q=E.indexOf(Z.inputSource);if(Q===-1)return;let St=b[Q];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",st);for(let Z=0;Z<b.length;Z++){let Q=E[Z];Q!==null&&(E[Z]=null,b[Z].disconnect(Q))}H=null,q=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(y),d=null,u=null,f=null,s=null,_=null,we.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Yt=null,Dt=null;v.depth&&(Dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?fo:Jr,Yt=v.stencil?uo:Vi);let me={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(me),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Sn(u.textureWidth,u.textureHeight,{format:ri,type:Xn,depthTexture:new sr(u.textureWidth,u.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Sn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(Z){for(let Q=0;Q<Z.removed.length;Q++){let St=Z.removed[Q],Yt=E.indexOf(St);Yt>=0&&(E[Yt]=null,b[Yt].disconnect(St))}for(let Q=0;Q<Z.added.length;Q++){let St=Z.added[Q],Yt=E.indexOf(St);if(Yt===-1){for(let me=0;me<b.length;me++)if(me>=E.length){E.push(St),Yt=me;break}else if(E[me]===null){E[me]=St,Yt=me;break}if(Yt===-1)break}let Dt=b[Yt];Dt&&Dt.connect(St)}}let V=new N,dt=new N;function _t(Z,Q,St){V.setFromMatrixPosition(Q.matrixWorld),dt.setFromMatrixPosition(St.matrixWorld);let Yt=V.distanceTo(dt),Dt=Q.projectionMatrix.elements,me=St.projectionMatrix.elements,Rn=Dt[14]/(Dt[10]-1),P=Dt[14]/(Dt[10]+1),He=(Dt[9]+1)/Dt[5],te=(Dt[9]-1)/Dt[5],Ht=(Dt[8]-1)/Dt[0],Et=(me[8]+1)/me[0],Ge=Rn*Ht,At=Rn*Et,se=Yt/(-Ht+Et),vn=se*-Ht;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(vn),Z.translateZ(se),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let nn=Rn+se,A=P+se,S=Ge-vn,k=At+(Yt-vn),W=He*P/A*nn,j=te*P/A*nn;Z.projectionMatrix.makePerspective(S,k,W,j,nn,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Ut(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(St=m.depthFar)),O.near=w.near=M.near=Q,O.far=w.far=M.far=St,(H!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,q=O.far),O.layers.mask=Z.layers.mask|6,M.layers.mask=O.layers.mask&3,w.layers.mask=O.layers.mask&5;let Yt=Z.parent,Dt=O.cameras;Ut(O,Yt);for(let me=0;me<Dt.length;me++)Ut(Dt[me],Yt);Dt.length===2?_t(O,M,w):O.projectionMatrix.copy(M.projectionMatrix),ce(Z,O,Yt)};function ce(Z,Q,St){St===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ul*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let Ue=null;function Ve(Z,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Yt=!1;St.length!==O.cameras.length&&(O.cameras.length=0,Yt=!0);for(let P=0;P<St.length;P++){let He=St[P],te=null;if(d!==null)te=d.getViewport(He);else{let Et=f.getViewSubImage(u,He);te=Et.viewport,P===0&&(t.setRenderTargetTextures(_,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(_))}let Ht=L[P];Ht===void 0&&(Ht=new Ln,Ht.layers.enable(P),Ht.viewport=new he,L[P]=Ht),Ht.matrix.fromArray(He.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(He.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(te.x,te.y,te.width,te.height),P===0&&(O.matrix.copy(Ht.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Yt===!0&&O.cameras.push(Ht)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let P=f.getDepthInformation(St[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let P=0;P<St.length;P++){let He=St[P].camera;if(He){let te=p[He];te||(te=new ca,p[He]=te);let Ht=f.getCameraImage(He);te.sourceTexture=Ht}}}}for(let St=0;St<b.length;St++){let Yt=E[St],Dt=b[St];Yt!==null&&Dt!==void 0&&Dt.update(Yt,Q,c||o)}Ue&&Ue(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let we=new cm;we.setAnimationLoop(Ve),this.setAnimationLoop=function(Z){Ue=Z},this.dispose=function(){}}},dr=new Bn,Ly=new ae;function Dy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ju(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,dr.copy(_),dr.x*=-1,dr.y*=-1,dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(dr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(v,b);let E=t.render.frame;r[v.id]!==E&&(u(v),r[v.id]=E)}function h(v){let y=f();v.__bindingPointIndex=y;let _=n.createBuffer(),b=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,R=_.length;E<R;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,w=I.length;M<w;M++){let L=I[M];if(d(L,E,M,b)===!0){let O=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],q=0;for(let $=0;$<H.length;$++){let X=H[$],st=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,O+q,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,q),q+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,b){let E=v.value,R=y+"_"+_;if(b[R]===void 0)return typeof E=="number"||typeof E=="boolean"?b[R]=E:b[R]=E.clone(),!0;{let I=b[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return b[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(v){let y=v.uniforms,_=0,b=16;for(let R=0,I=y.length;R<I;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,L=M.length;w<L;w++){let O=M[w],H=Array.isArray(O.value)?O.value:[O.value];for(let q=0,$=H.length;q<$;q++){let X=H[q],st=x(X),V=_%b,dt=V%st.boundary,_t=V+dt;_+=dt,_t!==0&&b-_t<st.storage&&(_+=b-_t),O.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=st.storage}}}let E=_%b;return E>0&&(_+=b-E),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Kc=class{constructor(t={}){let{canvas:e=Lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=kn;let E=0,R=0,I=null,M=-1,w=null,L=new he,O=new he,H=null,q=new ht(0),$=0,X=e.width,st=e.height,V=1,dt=null,_t=null,Ut=new he(0,0,X,st),ce=new he(0,0,X,st),Ue=!1,Ve=new so,we=!1,Z=!1,Q=new ae,St=new N,Yt=new he,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Rn(){return I===null?V:1}let P=i;function He(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),P===null){let U="webgl2";if(P=He(U,T),P===null)throw He(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let te,Ht,Et,Ge,At,se,vn,nn,A,S,k,W,j,G,It,rt,Ct,Rt,nt,xt,zt,Pt,mt,ie;function D(){te=new jv(P),te.init(),Pt=new Ry(P,te),Ht=new Xv(P,te,t,Pt),Et=new Ay(P,te),Ht.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),Ge=new e_(P),At=new py,se=new Cy(P,te,Et,At,Ht,Pt,Ge),vn=new Yv(_),nn=new Kv(_),A=new ax(P),mt=new Gv(P,A),S=new Qv(P,A,Ge,mt),k=new i_(P,S,A,Ge),nt=new n_(P,Ht,se),rt=new qv(At),W=new dy(_,vn,nn,te,Ht,mt,rt),j=new Dy(_,At),G=new gy,It=new My(te),Rt=new Hv(_,vn,nn,Et,k,d,l),Ct=new Ty(_,k,Ht),ie=new Uy(P,Ge,Ht,Et),xt=new Wv(P,te,Ge),zt=new t_(P,te,Ge),Ge.programs=W.programs,_.capabilities=Ht,_.extensions=te,_.properties=At,_.renderLists=G,_.shadowMap=Ct,_.state=Et,_.info=Ge}D();let it=new gf(_,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(X,st,!1))},this.getSize=function(T){return T.set(X,st)},this.setSize=function(T,U,B=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,st=U,e.width=Math.floor(T*V),e.height=Math.floor(U*V),B===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(X*V,st*V).floor()},this.setDrawingBufferSize=function(T,U,B){X=T,st=U,V=B,e.width=Math.floor(T*B),e.height=Math.floor(U*B),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,U,B,z){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,U,B,z),Et.viewport(L.copy(Ut).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,U,B,z){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,U,B,z),Et.scissor(O.copy(ce).multiplyScalar(V).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){Et.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){dt=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,B=!0){let z=0;if(T){let F=!1;if(I!==null){let et=I.texture.format;F=et===gc||et===mc||et===pc}if(F){let et=I.texture.type,gt=et===Xn||et===Vi||et===ho||et===uo||et===fc||et===dc,wt=Rt.getClearColor(),yt=Rt.getClearAlpha(),Bt=wt.r,Gt=wt.g,Nt=wt.b;gt?(g[0]=Bt,g[1]=Gt,g[2]=Nt,g[3]=yt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Bt,x[1]=Gt,x[2]=Nt,x[3]=yt,P.clearBufferiv(P.COLOR,0,x))}else z|=P.COLOR_BUFFER_BIT}U&&(z|=P.DEPTH_BUFFER_BIT),B&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Rt.dispose(),G.dispose(),It.dispose(),At.dispose(),vn.dispose(),nn.dispose(),k.dispose(),mt.dispose(),ie.dispose(),W.dispose(),it.dispose(),it.removeEventListener("sessionstart",Oi),it.removeEventListener("sessionend",hd),$s.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=Ge.autoReset,U=Ct.enabled,B=Ct.autoUpdate,z=Ct.needsUpdate,F=Ct.type;D(),Ge.autoReset=T,Ct.enabled=U,Ct.autoUpdate=B,Ct.needsUpdate=z,Ct.type=F}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let U=T.target;U.removeEventListener("dispose",J),Tt(U)}function Tt(T){jt(T),At.remove(T)}function jt(T){let U=At.get(T).programs;U!==void 0&&(U.forEach(function(B){W.releaseProgram(B)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,B,z,F,et){U===null&&(U=Dt);let gt=F.isMesh&&F.matrixWorld.determinant()<0,wt=Y0(T,U,B,z,F);Et.setMaterial(z,gt);let yt=B.index,Bt=1;if(z.wireframe===!0){if(yt=S.getWireframeAttribute(B),yt===void 0)return;Bt=2}let Gt=B.drawRange,Nt=B.attributes.position,fe=Gt.start*Bt,Pe=(Gt.start+Gt.count)*Bt;et!==null&&(fe=Math.max(fe,et.start*Bt),Pe=Math.min(Pe,(et.start+et.count)*Bt)),yt!==null?(fe=Math.max(fe,0),Pe=Math.min(Pe,yt.count)):Nt!=null&&(fe=Math.max(fe,0),Pe=Math.min(Pe,Nt.count));let Qe=Pe-fe;if(Qe<0||Qe===1/0)return;mt.setup(F,z,wt,B,yt);let ke,Le=xt;if(yt!==null&&(ke=A.get(yt),Le=zt,Le.setIndex(ke)),F.isMesh)z.wireframe===!0?(Et.setLineWidth(z.wireframeLinewidth*Rn()),Le.setMode(P.LINES)):Le.setMode(P.TRIANGLES);else if(F.isLine){let kt=z.linewidth;kt===void 0&&(kt=1),Et.setLineWidth(kt*Rn()),F.isLineSegments?Le.setMode(P.LINES):F.isLineLoop?Le.setMode(P.LINE_LOOP):Le.setMode(P.LINE_STRIP)}else F.isPoints?Le.setMode(P.POINTS):F.isSprite&&Le.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Le.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let kt=F._multiDrawStarts,Ze=F._multiDrawCounts,_e=F._multiDrawCount,jn=yt?A.get(yt).bytesPerElement:1,Nr=At.get(z).currentProgram.getUniforms();for(let Qn=0;Qn<_e;Qn++)Nr.setValue(P,"_gl_DrawID",Qn),Le.render(kt[Qn]/jn,Ze[Qn])}else if(F.isInstancedMesh)Le.renderInstances(fe,Qe,F.count);else if(B.isInstancedBufferGeometry){let kt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ze=Math.min(B.instanceCount,kt);Le.renderInstances(fe,Qe,Ze)}else Le.render(fe,Qe)};function Ne(T,U,B){T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,al(T,U,B),T.side=os,T.needsUpdate=!0,al(T,U,B),T.side=yn):al(T,U,B)}this.compile=function(T,U,B=null){B===null&&(B=T),p=It.get(B),p.init(U),y.push(p),B.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==B&&T.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let z=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let et=F.material;if(et)if(Array.isArray(et))for(let gt=0;gt<et.length;gt++){let wt=et[gt];Ne(wt,B,F),z.add(wt)}else Ne(et,B,F),z.add(et)}),p=y.pop(),z},this.compileAsync=function(T,U,B=null){let z=this.compile(T,U,B);return new Promise(F=>{function et(){if(z.forEach(function(gt){At.get(gt).currentProgram.isReady()&&z.delete(gt)}),z.size===0){F(T);return}setTimeout(et,10)}te.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Te=null;function ji(T){Te&&Te(T)}function Oi(){$s.stop()}function hd(){$s.start()}let $s=new cm;$s.setAnimationLoop(ji),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(T){Te=T,it.setAnimationLoop(T),T===null?$s.stop():$s.start()},it.addEventListener("sessionstart",Oi),it.addEventListener("sessionend",hd),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,U,I),p=It.get(T,y.length),p.init(U),y.push(p),Q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ve.setFromProjectionMatrix(Q,Ii,U.reversedDepth),Z=this.localClippingEnabled,we=rt.init(this.clippingPlanes,Z),m=G.get(T,v.length),m.init(),v.push(m),it.enabled===!0&&it.isPresenting===!0){let et=_.xr.getDepthSensingMesh();et!==null&&Kh(et,U,-1/0,_.sortObjects)}Kh(T,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(dt,_t),me=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,me&&Rt.addToRenderList(m,T),this.info.render.frame++,we===!0&&rt.beginShadows();let B=p.state.shadowsArray;Ct.render(B,T,U),we===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){let et=U.cameras;if(F.length>0)for(let gt=0,wt=et.length;gt<wt;gt++){let yt=et[gt];fd(z,F,T,yt)}me&&Rt.render(T);for(let gt=0,wt=et.length;gt<wt;gt++){let yt=et[gt];ud(m,T,yt,yt.viewport)}}else F.length>0&&fd(z,F,T,U),me&&Rt.render(T),ud(m,T,U);I!==null&&R===0&&(se.updateMultisampleRenderTarget(I),se.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,U),mt.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],we===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Kh(T,U,B,z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ve.intersectsSprite(T)){z&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let gt=k.update(T),wt=T.material;wt.visible&&m.push(T,gt,wt,B,Yt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ve.intersectsObject(T))){let gt=k.update(T),wt=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Yt.copy(gt.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(wt)){let yt=gt.groups;for(let Bt=0,Gt=yt.length;Bt<Gt;Bt++){let Nt=yt[Bt],fe=wt[Nt.materialIndex];fe&&fe.visible&&m.push(T,gt,fe,B,Yt.z,Nt)}}else wt.visible&&m.push(T,gt,wt,B,Yt.z,null)}}let et=T.children;for(let gt=0,wt=et.length;gt<wt;gt++)Kh(et[gt],U,B,z)}function ud(T,U,B,z){let F=T.opaque,et=T.transmissive,gt=T.transparent;p.setupLightsView(B),we===!0&&rt.setGlobalState(_.clippingPlanes,B),z&&Et.viewport(L.copy(z)),F.length>0&&ol(F,U,B),et.length>0&&ol(et,U,B),gt.length>0&&ol(gt,U,B),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function fd(T,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Sn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ui:Xn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let et=p.state.transmissionRenderTarget[z.id],gt=z.viewport||L;et.setSize(gt.z*_.transmissionResolutionScale,gt.w*_.transmissionResolutionScale);let wt=_.getRenderTarget(),yt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(q),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),me&&Rt.render(B);let Gt=_.toneMapping;_.toneMapping=Di;let Nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),we===!0&&rt.setGlobalState(_.clippingPlanes,z),ol(T,B,z),se.updateMultisampleRenderTarget(et),se.updateRenderTargetMipmap(et),te.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Pe=0,Qe=U.length;Pe<Qe;Pe++){let ke=U[Pe],Le=ke.object,kt=ke.geometry,Ze=ke.material,_e=ke.group;if(Ze.side===yn&&Le.layers.test(z.layers)){let jn=Ze.side;Ze.side=wn,Ze.needsUpdate=!0,dd(Le,B,z,kt,Ze,_e),Ze.side=jn,Ze.needsUpdate=!0,fe=!0}}fe===!0&&(se.updateMultisampleRenderTarget(et),se.updateRenderTargetMipmap(et))}_.setRenderTarget(wt,yt,Bt),_.setClearColor(q,$),Nt!==void 0&&(z.viewport=Nt),_.toneMapping=Gt}function ol(T,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,et=T.length;F<et;F++){let gt=T[F],wt=gt.object,yt=gt.geometry,Bt=gt.group,Gt=gt.material;Gt.allowOverride===!0&&z!==null&&(Gt=z),wt.layers.test(B.layers)&&dd(wt,U,B,yt,Gt,Bt)}}function dd(T,U,B,z,F,et){T.onBeforeRender(_,U,B,z,F,et),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(_,U,B,z,T,et),F.transparent===!0&&F.side===yn&&F.forceSinglePass===!1?(F.side=wn,F.needsUpdate=!0,_.renderBufferDirect(B,U,z,F,T,et),F.side=os,F.needsUpdate=!0,_.renderBufferDirect(B,U,z,F,T,et),F.side=yn):_.renderBufferDirect(B,U,z,F,T,et),T.onAfterRender(_,U,B,z,F,et)}function al(T,U,B){U.isScene!==!0&&(U=Dt);let z=At.get(T),F=p.state.lights,et=p.state.shadowsArray,gt=F.state.version,wt=W.getParameters(T,F.state,et,U,B),yt=W.getProgramCacheKey(wt),Bt=z.programs;z.environment=T.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(T.isMeshStandardMaterial?nn:vn).get(T.envMap||z.environment),z.envMapRotation=z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",J),Bt=new Map,z.programs=Bt);let Gt=Bt.get(yt);if(Gt!==void 0){if(z.currentProgram===Gt&&z.lightsStateVersion===gt)return md(T,wt),Gt}else wt.uniforms=W.getUniforms(T),T.onBeforeCompile(wt,_),Gt=W.acquireProgram(wt,yt),Bt.set(yt,Gt),z.uniforms=wt.uniforms;let Nt=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=rt.uniform),md(T,wt),z.needsLights=$0(T),z.lightsStateVersion=gt,z.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Gt,z.uniformsList=null,Gt}function pd(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function md(T,U){let B=At.get(T);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Y0(T,U,B,z,F){U.isScene!==!0&&(U=Dt),se.resetTextureUnits();let et=U.fog,gt=z.isMeshStandardMaterial?U.environment:null,wt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:as,yt=(z.isMeshStandardMaterial?nn:vn).get(z.envMap||gt),Bt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Gt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Nt=!!B.morphAttributes.position,fe=!!B.morphAttributes.normal,Pe=!!B.morphAttributes.color,Qe=Di;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Qe=_.toneMapping);let ke=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Le=ke!==void 0?ke.length:0,kt=At.get(z),Ze=p.state.lights;if(we===!0&&(Z===!0||T!==w)){let Fn=T===w&&z.id===M;rt.setState(z,T,Fn)}let _e=!1;z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ze.state.version||kt.outputColorSpace!==wt||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isBatchedMesh&&kt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&kt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&kt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&kt.instancingMorph===!1&&F.morphTexture!==null||kt.envMap!==yt||z.fog===!0&&kt.fog!==et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==rt.numPlanes||kt.numIntersection!==rt.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==Gt||kt.morphTargets!==Nt||kt.morphNormals!==fe||kt.morphColors!==Pe||kt.toneMapping!==Qe||kt.morphTargetsCount!==Le)&&(_e=!0):(_e=!0,kt.__version=z.version);let jn=kt.currentProgram;_e===!0&&(jn=al(z,U,F));let Nr=!1,Qn=!1,Ho=!1,$e=jn.getUniforms(),fi=kt.uniforms;if(Et.useProgram(jn.program)&&(Nr=!0,Qn=!0,Ho=!0),z.id!==M&&(M=z.id,Qn=!0),Nr||w!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),$e.setValue(P,"projectionMatrix",T.projectionMatrix),$e.setValue(P,"viewMatrix",T.matrixWorldInverse);let Gn=$e.map.cameraPosition;Gn!==void 0&&Gn.setValue(P,St.setFromMatrixPosition(T.matrixWorld)),Ht.logarithmicDepthBuffer&&$e.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&$e.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,Qn=!0,Ho=!0)}if(F.isSkinnedMesh){$e.setOptional(P,F,"bindMatrix"),$e.setOptional(P,F,"bindMatrixInverse");let Fn=F.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),$e.setValue(P,"boneTexture",Fn.boneTexture,se))}F.isBatchedMesh&&($e.setOptional(P,F,"batchingTexture"),$e.setValue(P,"batchingTexture",F._matricesTexture,se),$e.setOptional(P,F,"batchingIdTexture"),$e.setValue(P,"batchingIdTexture",F._indirectTexture,se),$e.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&$e.setValue(P,"batchingColorTexture",F._colorsTexture,se));let di=B.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&nt.update(F,B,jn),(Qn||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,$e.setValue(P,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(fi.envMap.value=yt,fi.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(fi.envMapIntensity.value=U.environmentIntensity),Qn&&($e.setValue(P,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&Z0(fi,Ho),et&&z.fog===!0&&j.refreshFogUniforms(fi,et),j.refreshMaterialUniforms(fi,z,V,st,p.state.transmissionRenderTarget[T.id]),xo.upload(P,pd(kt),fi,se)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(xo.upload(P,pd(kt),fi,se),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&$e.setValue(P,"center",F.center),$e.setValue(P,"modelViewMatrix",F.modelViewMatrix),$e.setValue(P,"normalMatrix",F.normalMatrix),$e.setValue(P,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Fn=z.uniformsGroups;for(let Gn=0,jh=Fn.length;Gn<jh;Gn++){let Js=Fn[Gn];ie.update(Js,jn),ie.bind(Js,jn)}}return jn}function Z0(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function $0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,U,B){let z=At.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),At.get(T.texture).__webglTexture=U,At.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let B=At.get(T);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let J0=P.createFramebuffer();this.setRenderTarget=function(T,U=0,B=0){I=T,E=U,R=B;let z=!0,F=null,et=!1,gt=!1;if(T){let yt=At.get(T);if(yt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(yt.__webglFramebuffer===void 0)se.setupRenderTarget(T);else if(yt.__hasExternalTextures)se.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Nt=T.depthTexture;if(yt.__boundDepthTexture!==Nt){if(Nt!==null&&At.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(T)}}let Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);let Gt=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?F=Gt[U][B]:F=Gt[U],et=!0):T.samples>0&&se.useMultisampledRTT(T)===!1?F=At.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?F=Gt[B]:F=Gt,L.copy(T.viewport),O.copy(T.scissor),H=T.scissorTest}else L.copy(Ut).multiplyScalar(V).floor(),O.copy(ce).multiplyScalar(V).floor(),H=Ue;if(B!==0&&(F=J0),Et.bindFramebuffer(P.FRAMEBUFFER,F)&&z&&Et.drawBuffers(T,F),Et.viewport(L),Et.scissor(O),Et.setScissorTest(H),et){let yt=At.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,B)}else if(gt){let yt=U;for(let Bt=0;Bt<T.textures.length;Bt++){let Gt=At.get(T.textures[Bt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Bt,Gt.__webglTexture,B,yt)}}else if(T!==null&&B!==0){let yt=At.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(T,U,B,z,F,et,gt,wt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Et.bindFramebuffer(P.FRAMEBUFFER,yt);try{let Bt=T.textures[wt],Gt=Bt.format,Nt=Bt.type;if(!Ht.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-z&&B>=0&&B<=T.height-F&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt),P.readPixels(U,B,z,F,Pt.convert(Gt),Pt.convert(Nt),et))}finally{let Bt=I!==null?At.get(I).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,U,B,z,F,et,gt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt)if(U>=0&&U<=T.width-z&&B>=0&&B<=T.height-F){Et.bindFramebuffer(P.FRAMEBUFFER,yt);let Bt=T.textures[wt],Gt=Bt.format,Nt=Bt.type;if(!Ht.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,fe),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt),P.readPixels(U,B,z,F,Pt.convert(Gt),Pt.convert(Nt),0);let Pe=I!==null?At.get(I).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,Pe);let Qe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Dp(P,Qe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,fe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(fe),P.deleteSync(Qe),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,B=0){let z=Math.pow(2,-B),F=Math.floor(T.image.width*z),et=Math.floor(T.image.height*z),gt=U!==null?U.x:0,wt=U!==null?U.y:0;se.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,gt,wt,F,et),Et.unbindTexture()};let K0=P.createFramebuffer(),j0=P.createFramebuffer();this.copyTextureToTexture=function(T,U,B=null,z=null,F=0,et=null){et===null&&(F!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let gt,wt,yt,Bt,Gt,Nt,fe,Pe,Qe,ke=T.isCompressedTexture?T.mipmaps[et]:T.image;if(B!==null)gt=B.max.x-B.min.x,wt=B.max.y-B.min.y,yt=B.isBox3?B.max.z-B.min.z:1,Bt=B.min.x,Gt=B.min.y,Nt=B.isBox3?B.min.z:0;else{let di=Math.pow(2,-F);gt=Math.floor(ke.width*di),wt=Math.floor(ke.height*di),T.isDataArrayTexture?yt=ke.depth:T.isData3DTexture?yt=Math.floor(ke.depth*di):yt=1,Bt=0,Gt=0,Nt=0}z!==null?(fe=z.x,Pe=z.y,Qe=z.z):(fe=0,Pe=0,Qe=0);let Le=Pt.convert(U.format),kt=Pt.convert(U.type),Ze;U.isData3DTexture?(se.setTexture3D(U,0),Ze=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(se.setTexture2DArray(U,0),Ze=P.TEXTURE_2D_ARRAY):(se.setTexture2D(U,0),Ze=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let _e=P.getParameter(P.UNPACK_ROW_LENGTH),jn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Nr=P.getParameter(P.UNPACK_SKIP_PIXELS),Qn=P.getParameter(P.UNPACK_SKIP_ROWS),Ho=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ke.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ke.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nt);let $e=T.isDataArrayTexture||T.isData3DTexture,fi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let di=At.get(T),Fn=At.get(U),Gn=At.get(di.__renderTarget),jh=At.get(Fn.__renderTarget);Et.bindFramebuffer(P.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,jh.__webglFramebuffer);for(let Js=0;Js<yt;Js++)$e&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.get(T).__webglTexture,F,Nt+Js),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,At.get(U).__webglTexture,et,Qe+Js)),P.blitFramebuffer(Bt,Gt,gt,wt,fe,Pe,gt,wt,P.DEPTH_BUFFER_BIT,P.NEAREST);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||At.has(T)){let di=At.get(T),Fn=At.get(U);Et.bindFramebuffer(P.READ_FRAMEBUFFER,K0),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,j0);for(let Gn=0;Gn<yt;Gn++)$e?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,di.__webglTexture,F,Nt+Gn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,di.__webglTexture,F),fi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fn.__webglTexture,et,Qe+Gn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Fn.__webglTexture,et),F!==0?P.blitFramebuffer(Bt,Gt,gt,wt,fe,Pe,gt,wt,P.COLOR_BUFFER_BIT,P.NEAREST):fi?P.copyTexSubImage3D(Ze,et,fe,Pe,Qe+Gn,Bt,Gt,gt,wt):P.copyTexSubImage2D(Ze,et,fe,Pe,Bt,Gt,gt,wt);Et.bindFramebuffer(P.READ_FRAMEBUFFER,null),Et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fi?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ze,et,fe,Pe,Qe,gt,wt,yt,Le,kt,ke.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ze,et,fe,Pe,Qe,gt,wt,yt,Le,ke.data):P.texSubImage3D(Ze,et,fe,Pe,Qe,gt,wt,yt,Le,kt,ke):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,fe,Pe,gt,wt,Le,kt,ke.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,fe,Pe,ke.width,ke.height,Le,ke.data):P.texSubImage2D(P.TEXTURE_2D,et,fe,Pe,gt,wt,Le,kt,ke);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ho),et===0&&U.generateMipmaps&&P.generateMipmap(Ze),Et.unbindTexture()},this.initRenderTarget=function(T){At.get(T).__webglFramebuffer===void 0&&se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?se.setTextureCube(T,0):T.isData3DTexture?se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?se.setTexture2DArray(T,0):se.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,Et.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Ny=`uniform vec3 headP,headD,headX,headCol; uniform vec2 headK; uniform vec4 lampP[2]; uniform vec3 lampC[2]; uniform float idm,ir;
 vec3 beam(vec3 w,vec3 n){ vec3 o=vec3(0.); if(headK.x>.5){ vec3 L=w-headP; float d=length(L); vec3 l=L/d; float nd=max(dot(n,-l),0.),s=1.; if(headK.x<1.5){ float f=dot(L,headD); vec3 up=cross(headX,headD); float a=dot(L,headX)/max(f,.1),e=dot(L,up)/max(f,.1); s=step(.3,f)*(exp(-a*a*2.6)*.55+exp(-a*a*26.)*1.1)*mix(.10,1.,smoothstep(.045,-.012,e))*smoothstep(-.75,-.16,e); nd=nd*.75+.25*step(.001,nd); } if(headK.x<1.5) s*=smoothstep(1.5,11.,d); o+=headCol*s*nd/(1.+d*d*headK.y); }
  for(int i=0;i<2;i++){ vec3 L=lampP[i].xyz-w; float d2=dot(L,L); if(d2<lampP[i].w*lampP[i].w){ float k=1.-d2/(lampP[i].w*lampP[i].w); o+=lampC[i]*max(dot(n,L/sqrt(d2)),0.)*k*k/(1.+d2*.16); } } return o; }`,Fy=n=>{for(let t of["headP","headD","headX","headCol","headK","lampP","lampC","idm","ir"])n.uniforms[t]=lt[t]},lt={time:{value:0},wind:{value:1},sunDir:{value:new N(0,1,0)},sunCol:{value:new ht(1,.95,.84)},sky0:{value:new ht("#cfe0ea")},sky1:{value:new ht("#2f6db3")},glowK:{value:1},bounce:{value:new ht("#e2b987")},dust:{value:.5},night:{value:0},moonDir:{value:new N(.5,.5,.6).normalize()},wet:{value:0},ir:{value:0},idm:{value:0},headP:{value:new N},headD:{value:new N(0,0,.01)},headX:{value:new N(1,0,0)},headCol:{value:new ht(0,0,0)},headK:{value:new Xt(0,.01)},lampP:{value:[new he(0,-99,0,1),new he(0,-99,0,1)]},lampC:{value:[new ht(0,0,0),new ht(0,0,0)]}},ky=(()=>{let t=new Uint8Array(65536),e=(r,o)=>{let a=new Float32Array(r*r).map(()=>(o=o*16807%2147483647,o/2147483647));return(l,c)=>{let h=l*r,f=c*r,u=Math.floor(h),d=Math.floor(f),g=h-u,x=f-d,m=g*g*(3-2*g),p=x*x*(3-2*x),v=(y,_)=>a[(_%r+r)%r*r+(y%r+r)%r];return(v(u,d)*(1-m)+v(u+1,d)*m)*(1-p)+(v(u,d+1)*(1-m)+v(u+1,d+1)*m)*p}},i=[e(4,11),e(8,23),e(16,37),e(32,41),e(64,53),e(128,61),e(6,71),e(12,83),e(24,97)];for(let r=0;r<128;r++)for(let o=0;o<128;o++){let a=o/128,l=r/128,c=(r*128+o)*4;t[c]=255*(i[0](a,l)*.45+i[1](a,l)*.28+i[2](a,l)*.17+i[3](a,l)*.1),t[c+1]=255*(i[3](a,l)*.35+i[4](a,l)*.4+i[5](a,l)*.25),t[c+2]=255*(i[6](a,l)*.5+i[7](a,l)*.3+i[8](a,l)*.2),t[c+3]=255*i[5](a,l)}let s=new ni(t,128,128);return s.wrapS=s.wrapT=$r,s.magFilter=hn,s.minFilter=zi,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s})();lt.noise={value:ky};var pm=`
 attribute vec4 aux; uniform float time; uniform float wind;
 vec3 windy(vec3 p, vec3 w){ float a = aux.y; if(a<=0.) return p; float t=time; vec3 o=vec3(sin(t*1.3+w.x*.35+w.z*.21)*.6+sin(t*2.9+w.x*1.1+w.y*.8)*.25, sin(t*1.9+w.x*.7-w.z*.6)*.35, cos(t*1.1+w.z*.4+w.x*.15)*.5+sin(t*3.3+w.z*1.3)*.2); return p+o*a*wind; }`,Oy=pm+" varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN;",By=`
 varying vec3 vW; varying vec3 vWN; varying vec4 vAux; varying vec3 vP; varying vec3 vPN; uniform sampler2D noise; uniform float time; uniform float glowK; uniform vec3 sunDir,sunCol,sky0,sky1; uniform float dust,night;
 float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
 ${Ny}
 // 接縫：回傳 (縫的暗度, 每塊的隨機值)
 // 條件式裡直接 texture2D，顯示卡會把每一種紋路都算一遍。先在外面量好變化率（gX gY fW），裡面用 nz 取，才會真的只算用到的那一種
 vec2 gX,gY,fW; vec4 nz(vec2 p,vec2 k){ return textureGrad(noise,p,gX*k,gY*k); }
 vec3 blocks(vec2 uv, vec2 sz, float gap, float shift){ float row=floor(uv.y/sz.y); float o=fract(row*shift+h1(vec2(row,3.))*.35)*sz.x; vec2 q=vec2(uv.x+o,uv.y)/sz; vec2 id=vec2(floor(q.x),row); vec2 f=fract(q); vec2 d=min(f,1.-f)*sz; float aa=max(fW.x,fW.y)+1e-4; float e=min(d.x,d.y); gap*=.45+h1(id+7.)*1.1; float line=1.-smoothstep(gap*.5,gap*.5+aa*1.4+.008,e); float fade=1.-smoothstep(.04,.30,aa/min(sz.x,sz.y)*2.2); float lip=smoothstep(gap+.08,gap,e)*(1.-line); return vec3(line*fade, h1(id), lip*fade*sign(f.y-.5)); }`,zy=`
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
   else if(pat<20.5){ vec2 q=uv*13.; float a=(q.x+q.y)*.7071,b=(q.x-q.y)*.7071; float aa=clamp((fW.x+fW.y)*13.*.9,0.,1.); vec2 id=floor(vec2(a,b)); float ck=mod(id.x+id.y,2.); vec2 f=fract(vec2(a,b)); float st=mix(sin((ck>.5?f.x:f.y)*18.85)*.5+.5,.5,clamp(aa*3.,0.,1.)); float ed=smoothstep(.0,.16,min(min(f.x,1.-f.x),min(f.y,1.-f.y))); c*=mix(1.,(.72+.22*st+.16*(ck-.5))*(.72+.30*ed),1.-aa); float w=nz(uv*vec2(.5,.07),vec2(.5,.07)).b; c*=1.+big*.45+(w-.5)*.35; c=mix(c,c*vec3(.62,.55,.48),smoothstep(.62,.8,n1.g+fine*.3)*.6); }
   else if(pat<21.5){ vec4 q=textureGrad(noise,vW.xz*1.7,wX.xz*1.7,wY.xz*1.7),q2=textureGrad(noise,vW.xz*.45,wX.xz*.45,wY.xz*.45); float ds=1.-smoothstep(6.,34.,length(cameraPosition-vW)); c*=1.+((q.a-.5)*.75+(q.g-.5)*.5)*ds+big*.22; float cr=smoothstep(.030,.0,abs(q2.b-.52))*smoothstep(.55,.66,n1.r); c*=1.-.42*cr*ds; }
   else if(pat<22.5){ float ds=length(cameraPosition-vW),nr=1.-smoothstep(7.,30.,ds),br=smoothstep(-.02,.09,c.r-c.g); vec2 u=vW.xz; vec4 a=textureGrad(noise,u*.9,wX.xz*.9,wY.xz*.9),b=textureGrad(noise,u*3.1+.3,wX.xz*3.1,wY.xz*3.1); c*=1.+big*.35+(a.g-.5)*.55*(.3+.7*nr);
    if(nr>.01){ vec3 lc=c; float cov=0.; vec2 q=u*6.2+(a.rb-.5)*1.6; vec2 id=floor(q); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 k=id+vec2(i,j); float r=h1(k),r2=h1(k+41.3); vec2 o=k+.5+(vec2(r,r2)-.5)*.9; vec2 dd=q-o; float th=r*6.283; dd=mat2(cos(th),sin(th),-sin(th),cos(th))*dd; float e=length(dd*vec2(1.05,mix(3.4,2.0,r2))); float sz=.40+.42*h1(k+7.7); float m=smoothstep(sz,sz-.10,e)*step(r2,.74); if(m>cov){ cov=m; float rib=smoothstep(.10,.0,abs(dd.y)); lc=mix(mix(vec3(.19,.115,.055),vec3(.30,.215,.12),r2*r2*1.8),vec3(.10,.065,.038),step(.62,r))*(1.-.3*rib)*(1.1-.5*e); } } c=mix(c,mix(c*.66,lc,cov*.9),nr*br); c=mix(c,c*(1.+(b.g-.5)*1.5),nr*(1.-br)); } }
   else if(pat<23.5){ vec4 q=nz(uv*1.3,vec2(1.3)); float st=smoothstep(.55,.75,nz(uv*.13+.2,vec2(.13)).b); c*=1.+big*.22+(q.g-.5)*.26+(q.a-.5)*.14; c*=1.-.20*st; float s=min(abs(fract(uv.x/3.)-.5),abs(fract(uv.y/3.)-.5))*3.; c*=1.-.45*smoothstep(.018,.004,s)*step(.5,float(flat_)); }
   else { float g=nz(vec2(uv.x*3.6,uv.y*.55),vec2(3.6,.55)).g-.5; float k=smoothstep(.60,.76,nz(uv*vec2(.8,.5),vec2(.8,.5)).b); c*=1.+g*.95+fine*.3; c=mix(c,vec3(.42,.46,.36),k*.35); } }
  else { vec4 g=nz(uv*1.9+.3,vec2(1.9)),g2=nz(uv*4.1,vec2(4.1)); c*=1.+big*.22; c=mix(c,c*vec3(1.5,1.35,1.3),smoothstep(.62,.72,g.a)*.45); c=mix(c,c*.35,smoothstep(.70,.80,g2.a)*.6); c*=1.+(g.g-.5)*.22; }
  diffuseColor.rgb=max(c,0.); }`,_o=(n,t)=>(n.onBeforeCompile=e=>{Object.assign(e.uniforms,{time:lt.time,wind:lt.wind,noise:lt.noise,glowK:lt.glowK,sunDir:lt.sunDir,sunCol:lt.sunCol,sky0:lt.sky0,sky1:lt.sky1,dust:lt.dust,night:lt.night}),Fy(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Oy).replace("#include <begin_vertex>",`#include <begin_vertex>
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
`+By).replace("#include <color_fragment>",`#include <color_fragment>
`+zy).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vAux.w*glowK; { vec3 bn=normalize(vWN); if(!gl_FrontFacing) bn=-bn; totalEmissiveRadiance+=diffuseColor.rgb*beam(vW,bn); } if(abs(vAux.x-10.)<.4){ vec3 vv=normalize(cameraPosition-vW),nn=normalize(vWN); if(dot(nn,vv)<0.) nn=-nn; vec3 rr=reflect(-vv,nn); float up=rr.y*.5+.5; vec3 env=mix(vec3(.30,.22,.15)*(1.-night*.8),mix(sky0,sky1,smoothstep(.5,1.,up)),smoothstep(.42,.60,up)); totalEmissiveRadiance+=diffuseColor.rgb*env*.62*(1.-night*.45)+sunCol*diffuseColor.rgb*(pow(max(dot(rr,sunDir),0.),26.)*2.4+pow(max(dot(rr,sunDir),0.),160.)*6.)*(1.-night*.7); }`),e.fragmentShader=e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(idm>.5){ float k=floor(vAux.x+.5); float q=k==21.||k==23.?8.:k==20.?10.:k==22.?(diffuseColor.r>diffuseColor.g+.01?5.:6.):k==7.?7.:k==24.||k==4.||k==17.?11.:11.; gl_FragColor=vec4(q/16.,0.,0.,1.); }`),n.userData.leaf&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { float tr=max(0.,dot(normalize(vWN)*-1.,sunDir)); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.2,.45)*tr*.42; }`)),t?.(e)},n),rn=_o(new vi({vertexColors:!0})),Gi=_o(new vi({vertexColors:!0,side:yn})),Vy=(()=>{let n=new vi({vertexColors:!0,side:yn});return n.userData.leaf=1,_o(n)})();Vy.customProgramCacheKey=()=>"leaf";var vf=(()=>{let n=new vi({vertexColors:!0,side:yn});return _o(n,t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
   { vec3 sn=normalize(vWN); if(dot(sn,cameraPosition-vW)<0.) sn=-sn; float tr=max(0.,-dot(sn,sunDir)); reflectedLight.directDiffuse+=diffuseColor.rgb*sunCol*vec3(1.12,.92,.62)*tr*.95*(1.-night*.9); }`)})})();vf.customProgramCacheKey=()=>"sail";var b2=_o(new oo({vertexColors:!0,roughness:.34,metalness:.75,envMapIntensity:1})),M2=_o(new oo({vertexColors:!0,roughness:.42,metalness:0})),Qc=new ao({depthPacking:Xc,side:yn});Qc.onBeforeCompile=n=>{n.uniforms.time=lt.time,n.uniforms.wind=lt.wind,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+pm).replace("#include <begin_vertex>",`#include <begin_vertex>
   vec4 w0=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   w0=instanceMatrix*w0;
   #endif
   transformed=windy(transformed,(modelMatrix*w0).xyz);`)};var oe=(n,t=rn,{cast:e=!0,receive:i=!0,wind:s=!1}={})=>{let r=new Ie(n.build?n.build():n,t);return r.castShadow=e,r.receiveShadow=i,s&&(r.customDepthMaterial=Qc),r};Zt.shadowmap_pars_fragment=Zt.shadowmap_pars_fragment.replace("texture2D( depths, uv )","textureLod( depths, uv, 0. )");Zt.lights_fragment_begin=Zt.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*\)) : 1\.0;/,"if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= $1;");var ct=(n,t,e)=>n+(t-n)*e,Ft=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Me=(n,t,e)=>(e=Ft((e-n)/(t-n)),e*e*(3-2*e)),$t=(n=0,t=0,e=0)=>new N(n,t,e),rh=[{dpr:.7,msaa:0,sh:1024,ao:0,bloom:1,rays:0},{dpr:.85,msaa:2,sh:2048,ao:0,bloom:1,rays:0},{dpr:1,msaa:2,sh:2048,ao:1,bloom:1,rays:1},{dpr:1.5,msaa:4,sh:4096,ao:1,bloom:1,rays:1},{dpr:.86,msaa:2,sh:2048,ao:1,bloom:1,rays:1}],ot={q:2,auto:!0,exposure:1,look:{bloom:.55,ao:1,aoR:1.1,rays:.5,haze:0,sat:1.08,vig:.28,fade:0,fadeCol:new ht("#f7ecd2"),warm:0},w:1,h:1,fps:60};ot.Q=rh;var We,Ns,ps,nh,qn=[],ih,Tn,vm=new sn;vm.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));var oh=new Ie(vm),Sf=new io,_m=new ar(-1,1,1,-1,0,1);oh.frustumCulled=!1;Sf.add(oh);var xr=(n,t)=>new xa({glslVersion:Ra,uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position,1.); }",fragmentShader:`precision highp float; in vec2 uv; out vec4 o; ${n}`}),oi=()=>({value:null}),Fs=()=>({value:new Xt}),Us=(n,t)=>{oh.material=n,We.setRenderTarget(t),We.render(Sf,_m)},Hy="uniform sampler2D tD; uniform vec4 P; /* near far tanX tanY */ float lin(float d){ return P.x*P.y/(P.y-d*(P.y-P.x)); } vec3 vp(vec2 u){ float z=lin(textureLod(tD,u,0.).r); return vec3((u*2.-1.)*P.zw*z,-z); }",_f=xr(`${Hy} uniform vec2 px; uniform float rad; uniform float t;
 void main(){ float d0=textureLod(tD,uv,0.).r; if(d0>.99999){ o=vec4(1.); return; } vec3 p=vp(uv); vec3 l=p-vp(uv-vec2(px.x,0.)),r=vp(uv+vec2(px.x,0.))-p,d=p-vp(uv-vec2(0.,px.y)),u=vp(uv+vec2(0.,px.y))-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(d.z)<abs(u.z)?d:u)); float R=rad*(1.+-p.z*.012); float rs=min(R/(-p.z*P.w*2.),.22); float phi=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831; float s=0.; const int N=11;
  for(int i=0;i<N;i++){ float a=(float(i)+.5)/float(N); float th=a*7.*6.2831+phi; vec2 q=uv+vec2(cos(th)*P.w/P.z,sin(th))*rs*a; vec3 v=vp(q)-p; float vv=dot(v,v),vn=dot(v,n)-.004*-p.z-.012; float f=max(R*R-vv,0.); s+=f*f*f*max(vn/(.02+vv),0.); }
  float R6=R*R*R; R6*=R6; float ao=max(0.,1.-s/R6*R*3.4/float(N)); o=vec4(ao,clamp(-p.z/400.,0.,1.),0.,1.); }`,{tD:oi(),P:{value:new he},px:Fs(),rad:{value:1},t:{value:0}}),gr=xr("uniform sampler2D tA; uniform vec2 dir; void main(){ vec4 c=texture(tA,uv); float s=c.r,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture(tA,uv+dir*float(i)); float k=exp(-float(i*i)*.16)*max(0.,1.-abs(q.g-c.g)*400./(1.+c.g*40.)); s+=q.r*k; w+=k; } o=vec4(s/w,c.g,0.,1.); }",{tA:oi(),dir:Fs()}),La=xr("uniform sampler2D tA; uniform vec2 px; uniform float ex; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=0;i<4;i++){ vec2 q=vec2(i&1,i>>1)*2.-1.; vec3 s=min(texture(tA,uv+q*px).rgb*ex,vec3(40.)); float k=1./(1.+max(s.r,max(s.g,s.b))); c+=s*k; w+=k; } c/=w; float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,2.2,l); o=vec4(c,1.); }",{tA:oi(),px:Fs(),ex:{value:1}}),eh=xr("uniform sampler2D tA; uniform vec2 px; void main(){ vec3 c=texture(tA,uv).rgb*4.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/8.,1.); }",{tA:oi(),px:Fs()}),Da=xr("uniform sampler2D tA; uniform sampler2D tB; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture(tA,uv+px*vec2(-1.,0.)).rgb*2.+texture(tA,uv+px*vec2(1.,0.)).rgb*2.+texture(tA,uv+px*vec2(0.,1.)).rgb*2.+texture(tA,uv+px*vec2(0.,-1.)).rgb*2.; c+=texture(tA,uv+px*vec2(-1.,-1.)).rgb+texture(tA,uv+px*vec2(1.,-1.)).rgb+texture(tA,uv+px*vec2(-1.,1.)).rgb+texture(tA,uv+px).rgb; o=vec4(c/12.*k+texture(tB,uv).rgb,1.); }",{tA:oi(),tB:oi(),px:Fs(),k:{value:.85}}),Ua=xr("uniform sampler2D tD; uniform sampler2D tA; uniform vec2 sun; uniform float asp; uniform float ex; void main(){ vec2 d=(sun-uv)/22.; vec2 u=uv+d*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))); float s=0.,w=1.; for(int i=0;i<22;i++){ vec2 q=(u-sun)*vec2(asp,1.); float m=step(.99999,textureLod(tD,u,0.).r)*exp(-dot(q,q)*9.); s+=m*w; w*=.955; u+=d; } o=vec4(vec3(s/16.),1.); }",{tD:oi(),tA:oi(),sun:Fs(),asp:{value:1},ex:{value:1}}),ds=xr(`uniform sampler2D tC,tAO,tB,tR,tD,noise; uniform float ex,kB,kA,kR,sat,vig,fade,time,haze,asp,warm; uniform vec3 fadeCol,rayCol; uniform vec2 near_; uniform vec2 res;
 vec3 tone(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o_=x<.08?x-6.25*x*x:.04; c-=o_; float p=max(c.r,max(c.g,c.b)); const float s=.70; if(p>=s){ float d=1.-s; float np=1.-d*d/(p+d-s); c*=np/p; float g=1.-1./(.12*(p-np)+1.); c=mix(c,vec3(np),g); } c=clamp(c,0.,1.); return mix(c,c*c*(3.-2.*c),.16); }
 void main(){ vec2 u=uv; float d=textureLod(tD,uv,0.).r; float z=near_.x*near_.y/(near_.y-d*(near_.y-near_.x)); if(haze>0.){ float k=haze*smoothstep(18.,110.,z)*(1.-smoothstep(.62,.8,uv.y))*step(d,.99999); u+=(texture(noise,uv*vec2(2.2*asp,3.4)+vec2(time*.02,-time*.16)).rg-.5)*.0075*k; }
  vec3 c=texture(tC,u).rgb; float ao=texture(tAO,u).r; ao=mix(1.,ao,kA*(1.-smoothstep(60.,220.,z))); c*=mix(vec3(.42,.36,.42),vec3(1.),ao); c*=ex; c+=texture(tB,u).rgb*kB; c+=texture(tR,u).r*kR*rayCol;
  float L=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(L),c,sat)); c=mix(c,c*vec3(1.08,1.,.86),warm); c=tone(c); vec2 q=(uv-.5)*vec2(min(asp,1.4),1.); c*=1.-vig*smoothstep(.12,.95,dot(q,q)*1.9); c=mix(c,fadeCol,fade); c=pow(c,vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; o=vec4(c,1.); }`,{tC:oi(),tAO:oi(),tB:oi(),tR:oi(),tD:oi(),noise:lt.noise,ex:{value:1},kB:{value:0},kA:{value:0},kR:{value:0},sat:{value:1},vig:{value:0},fade:{value:0},time:lt.time,haze:{value:0},asp:{value:1},warm:{value:0},fadeCol:{value:new ht},rayCol:{value:new ht(1,.86,.6)},near_:Fs(),res:Fs()}),ym=new ni(new Uint8Array([255,255,255,255]),1,1),yf=new ni(new Uint8Array([0,0,0,255]),1,1);ym.needsUpdate=yf.needsUpdate=!0;function bm(n){We=new Kc({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),We.shadowMap.enabled=!0,We.shadowMap.type=jl,We.toneMapping=Di,We.outputColorSpace=as,We.info.autoReset=!1,ot.R=We,Tn=ot.cam=new Ln(50,1,.15,5e3);let t=+localStorage.getItem("strait.q");if(localStorage.getItem("strait.q")!==null&&t>=0&&t<4)ot.q=t,ot.auto=!1;else{let e=localStorage.getItem("strait.lv");e!==null&&bf.includes(+e)&&(ot.q=Math.min(+e,4))}return Mf(),addEventListener("resize",Mf),We}function Gy(n,t=!1){ot.q=Ft(n,0,4),ot.auto=t;try{t?localStorage.removeItem("strait.q"):localStorage.setItem("strait.q",ot.q)}catch{}Mf(),ot.stage?.fitShadow()}var bf=[0,1,4,2,3],Ee={n:0,t:0,bad:0,good:0,from:-1,f0:0,up:!1,lock:!1,hold:2};function yo(n=1.2){Ee.hold=Math.max(Ee.hold,n),Ee.n=Ee.t=0}function Mm(n){if(n>200)return yo();if(Ee.hold>0){Ee.hold-=n/1e3;return}if(Ee.n++,Ee.t+=n,Ee.t<800)return;let t=ot.fps=1e3*Ee.n/Ee.t;if(Ee.n=Ee.t=0,!ot.auto||Ee.lock)return;let e=bf.indexOf(ot.q),i=s=>{Gy(bf[s],!0);try{localStorage.setItem("strait.lv",ot.q)}catch{}yo(.8)};if(t>52){Ee.bad=0,t>57&&!Ee.up&&++Ee.good>14&&(e<3||e<4&&devicePixelRatio>1)&&(Ee.good=0,Ee.up=!0,Ee.from=-1,i(e+1));return}if(Ee.good=0,!(++Ee.bad<2)){if(Ee.bad=0,Ee.from<0)Ee.from=e,Ee.f0=t;else if(Ee.from-e>=2&&t<Ee.f0*1.08)return Ee.lock=!0,i(Ee.from);e>0&&i(Math.max(0,e-(t<34?2:1)))}}function Mf(){let n=innerWidth,t=innerHeight,e=rh[ot.q],i=n*t,s=Math.min(devicePixelRatio||1,e.dpr);e.dpr<1&&(s=e.dpr*Math.min(1.5,devicePixelRatio||1));let r=[1e6,14e5,155e4,37e5,13e5][ot.q];s=Math.min(s,Math.sqrt(r/i)),ot.w=n,ot.h=t,We.setPixelRatio(s),We.setSize(n,t,!1);let o=Math.max(2,Math.round(n*s)),a=Math.max(2,Math.round(t*s));ot.W=o,ot.H=a;for(let f of[Ns,ps,nh,ih,...qn])f?.dispose();let l={type:Ui,depthBuffer:!1,minFilter:hn,magFilter:hn};Ns=new Sn(o,a,{...l,depthBuffer:!0,samples:e.msaa,depthTexture:new sr(o,a,Vi)}),Ns.depthTexture.minFilter=Ns.depthTexture.magFilter=Dn,ps=new Sn(o>>1,a>>1,{...l,type:Xn}),nh=ps.clone(),ih=new Sn(o>>2,a>>2,{...l,type:Xn}),qn=[];let c=o>>1,h=a>>1;for(let f=0;f<6&&h>6;f++)qn.push(new Sn(c,h,l),f?new Sn(c,h,l):null),c>>=1,h>>=1;Tn.aspect=n/t,ot.portrait=n/t<.8,ot.onResize?.()}var fs=$t(),mm=!1,gm=null;function Na(n,t=null){if(ot.mute)return;let e=rh[ot.q],i=ot.look;Tn.updateMatrixWorld(),We.info.reset(),n.pre?.(),We.shadowMap.autoUpdate=(mm=!mm)||n!==gm||!n.sun.shadow.map,gm=n,We.setRenderTarget(Ns),We.clear(),We.render(n.scene,Tn);let s=Math.tan(Tn.fov*Math.PI/360)/Tn.zoom,r=s*Tn.aspect,o=Ns.depthTexture;if(ds.uniforms.tAO.value=ym,ds.uniforms.tB.value=yf,ds.uniforms.tR.value=yf,e.ao&&i.ao>.01&&lt.night.value<.5){let c=_f.uniforms;c.tD.value=o,c.P.value.set(Tn.near,Tn.far,r,s),c.px.value.set(1/ot.W,1/ot.H),c.rad.value=i.aoR,Us(_f,ps),gr.uniforms.tA.value=ps.texture,gr.uniforms.dir.value.set(1.2/ps.width,0),Us(gr,nh),gr.uniforms.tA.value=nh.texture,gr.uniforms.dir.value.set(0,1.2/ps.height),Us(gr,ps),ds.uniforms.tAO.value=ps.texture}if(e.bloom){La.uniforms.tA.value=Ns.texture,La.uniforms.px.value.set(.5/ot.W,.5/ot.H),La.uniforms.ex.value=ot.exposure,Us(La,qn[0]);let c=qn.length/2;for(let f=1;f<c;f++){let u=qn[(f-1)*2];eh.uniforms.tA.value=u.texture,eh.uniforms.px.value.set(1/u.width,1/u.height),Us(eh,qn[f*2])}let h=qn[(c-1)*2];for(let f=c-2;f>=0;f--){let u=f?qn[f*2+1]:ot._b0&&ot._b0.width===qn[0].width&&ot._b0.height===qn[0].height?ot._b0:(ot._b0?.dispose(),ot._b0=new Sn(qn[0].width,qn[0].height,{type:Ui,depthBuffer:!1,minFilter:hn,magFilter:hn}));Da.uniforms.tA.value=h.texture,Da.uniforms.tB.value=qn[f*2].texture,Da.uniforms.px.value.set(1/h.width,1/h.height),Us(Da,u),h=u}ds.uniforms.tB.value=h.texture}let a=0;if(e.rays&&i.rays>.01&&n.sunVisible!==!1){fs.copy(lt.sunDir.value).multiplyScalar(1e3).add(Tn.position);let c=fs.clone().applyMatrix4(Tn.matrixWorldInverse).z;if(fs.project(Tn),c<0&&Math.abs(fs.x)<1.6&&Math.abs(fs.y)<1.6){let h=Math.max(Math.abs(fs.x),Math.abs(fs.y));a=i.rays*Me(1.6,.95,h),Ua.uniforms.tD.value=o,Ua.uniforms.sun.value.set(fs.x*.5+.5,fs.y*.5+.5),Ua.uniforms.asp.value=Tn.aspect,Us(Ua,ih),ds.uniforms.tR.value=ih.texture}}let l=ds.uniforms;l.tC.value=Ns.texture,l.tD.value=o,l.ex.value=ot.exposure,l.kB.value=i.bloom*.32,l.kA.value=i.ao,l.kR.value=a,l.sat.value=i.sat,l.vig.value=i.vig,l.fade.value=i.fade,l.fadeCol.value.copy(i.fadeCol),l.haze.value=i.haze,l.asp.value=Tn.aspect,l.warm.value=i.warm,l.near_.value.set(Tn.near,Tn.far),l.rayCol.value.copy(lt.sunCol.value).multiplyScalar(1.1),Us(ds,t),We.setRenderTarget(null)}var xm=!1,Wy=n=>new Promise(t=>setTimeout(t,n));ot.prep=async n=>{if(!xm){xm=!0;for(let t of[_f,gr,La,eh,Da,Ua,ds])oh.material=t,We.compile(Sf,_m)}for(let t of n.tries||[()=>{}]){let e=t(),i=[...We.compile(n.scene,Tn)];e?.();for(let s=0;s<400&&i.some(r=>We.properties.get(r).currentProgram?.isReady()===!1);s++)await Wy(15)}};var Xy=()=>new tn({side:wn,depthWrite:!1,fog:!1,uniforms:{sky0:lt.sky0,sky1:lt.sky1,sunDir:lt.sunDir,sunCol:lt.sunCol,noise:lt.noise,time:lt.time,night:lt.night,moonDir:lt.moonDir,cloud:{value:.5},disc:{value:1},size:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 sky0,sky1,sunDir,sunCol; uniform sampler2D noise; uniform float time,cloud,disc,night,size; uniform vec3 moonDir; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 mid=mix(sky1,mix(vec3(.62,.83,.98),sky0,.35),.52*(1.-night)); vec3 c=mix(sky0,mid,smoothstep(0.,.26,y)); c=mix(c,sky1,smoothstep(.12,.62,y)); c=mix(c,sky1*.62,smoothstep(.5,1.,y)*.7); float s=max(dot(d,sunDir),0.);
   vec2 q=d.xz/(d.y+.16); float n=texture2D(noise,q*vec2(.055,.16)+vec2(time*.0006,0.)).r*.6+texture2D(noise,q*vec2(.15,.5)+.3).b*.4; float cl=smoothstep(.50,.80,n)*smoothstep(.015,.22,d.y)*cloud; c=mix(c,mix(sky0*1.05,sunCol,.35)*1.08,cl*.62);
   c+=sunCol*(pow(s,6.)*.10+pow(s,48.)*.26+pow(s,420.)*1.1)*(.6+.4*disc); float w0=.00045*size; c+=sunCol*smoothstep(1.-w0,1.-w0*.45,s)*46.*disc;
   if(night>.01){ vec2 g=vec2(atan(d.z,d.x)*46.,asin(clamp(d.y,-1.,1.))*52.); vec2 id=floor(g),f=fract(g)-.5; float r=hs(id); vec2 o=(vec2(hs(id+3.),hs(id+7.))-.5)*.7; float st=smoothstep(.055,.0,length(f-o))*step(.62,r)*(.35+.65*hs(id+11.))*(.7+.3*sin(time*(1.+r*3.)+r*40.)); c+=vec3(.9,.95,1.)*st*night*smoothstep(.02,.25,d.y)*(1.-cl)*1.3; float m=dot(d,moonDir); c+=vec3(.86,.92,1.)*(smoothstep(.99955,.99968,m)*3.2+pow(max(m,0.),900.)*.35+pow(max(m,0.),40.)*.10)*night; }
   gl_FragColor=vec4(c,1.); }`}),th=[[0,"#ffa95c","#3a7ec4","#ffa851",3.1,.9,.1,1.28],[14,"#ffd08f","#2a80d0","#ffc079",4.2,1.05,.14,1.16],[32,"#fff0c9","#1c78d2","#ffdfae",4.4,1.3,.18,1.02],[60,"#f7f6ea","#1468c6","#fff0d4",4.4,1.6,.24,.92],[90,"#f8f5e6","#0c57b4","#fff6e2",4.4,2,.34,.86]].map(n=>[n[0],new ht(n[1]),new ht(n[2]),new ht(n[3]),...n.slice(4)]),sh=class{constructor({fog:t=.0026,shadow:e=46,focus:i=[0,0,0],hemi:s=["#a9c6ff","#e9b982"],hemiK:r=1,cloud:o=.55,tint:a=null}={}){let l=this.scene=new io;l.fog=new ra("#fff",t),this.fogBase=t,this.sun=new ya("#fff",3),this.sun.castShadow=!0,l.add(this.sun,this.sun.target),this.hemi=new _a(s[0],s[1],1),this.fill=new ba("#b9cdf5",0),l.add(this.hemi,this.fill),this.hemiK=r,this.sR=e,this.focus=$t(...i),this.tint=a,this.sky=new Ie(new ga(1,48,24),Xy()),this.sky.frustumCulled=!1,this.sky.renderOrder=50,this.sky.material.uniforms.cloud.value=o,l.add(this.sky),this.dir=$t(0,1,0),this.fitShadow(),this.ups=[]}fitShadow(){let t=this.sun.shadow,e=this.sR,i=t.camera,s=rh[ot.q].sh;t.mapSize.x!==s&&(t.mapSize.set(s,s),t.map?.dispose(),t.map=null),i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=420,i.updateProjectionMatrix(),t.bias=-25e-5,t.normalBias=e/s*2.2,t.radius=1.6}setSun(t){this.dir.copy(t).normalize()}light(){if(this.lightFn)return this.lightFn();let t=this.dir;lt.sunDir.value.copy(t);let e=Math.asin(Ft(t.y,-1,1))*57.2958,i=0;for(;i<th.length-2&&e>th[i+1][0];)i++;let s=th[i],r=th[i+1],o=Ft((e-s[0])/(r[0]-s[0]));lt.sky0.value.lerpColors(s[1],r[1],o),lt.sky1.value.lerpColors(s[2],r[2],o),this.tint&&(lt.sky0.value.lerp(this.tint[0],this.tint[2]),lt.sky1.value.lerp(this.tint[1],this.tint[2])),lt.sunCol.value.lerpColors(s[3],r[3],o),this.sun.color.copy(lt.sunCol.value),this.sun.intensity=ct(s[4],r[4],o)*(this.sunK??1),this.hemi.intensity=ct(s[5],r[5],o)*this.hemiK,this.fill.intensity=ct(s[6],r[6],o)*(this.fillK??1),ot.exposure=ct(s[7],r[7],o)*(this.exK??1),this.scene.fog.color.copy(lt.sky0.value),this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).addScaledVector(t,200)}on(t){return this.ups.push(t),t}update(t,e){for(let i of this.ups)i(t,e)}};ot.stats=()=>({calls:We.info.render.calls,tris:We.info.render.triangles,geos:We.info.memory.geometries});var Sm=Math.PI/180;var wm=matchMedia("(prefers-reduced-motion: reduce)").matches;var xn=(n,t,e,i)=>ct(n,t,1-Math.exp(-e*i)),Tm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;var bo=$t(),Mo=$t(),ah=$t(),qy=$t(0,1,0),lh=class{constructor(t){this.cam=t,this.pos=$t(0,3,10),this.look=$t(),this.fov=50,this.yaw=0,this.pitch=.3,this.dist=6.2,this.mode="free",this.boxes=[],this.t=1,this.dur=1,this.shake=0,this.dyaw=0,this.dpitch=0,this.roll=0}shot(t,e=1.6,i=Tm){return this.f=t,this.mode="shot",this._go(e,i),new Promise(s=>{this.done?.(),this.done=s})}follow(t,e=1.2,i=Tm){this.get=t,this.mode="follow",this._go(e,i)}_go(t,e){this.p0=this.pos.clone(),this.l0=this.look.clone(),this.f0=this.fov,this.t=0,this.dur=Math.max(.001,wm?Math.min(t,.8):t),this.e=e}cut(){this.t=1,this.tick(0)}want(){if(this.mode==="follow"){let t=this.get(),e=ot.portrait;Mo.copy(t),Mo.y+=e?1.7:1.55;let i=Math.cos(this.pitch),s=this.dist*(e?1.25:1);ah.set(Math.sin(this.yaw)*i,Math.sin(this.pitch),Math.cos(this.yaw)*i);let r=this.clip(Mo,ah,s);bo.copy(Mo).addScaledVector(ah,r);let o=(this.floor?.(bo.x,bo.z)??0)+.5;return bo.y<o&&(bo.y=o),Mo.addScaledVector(ah,-1.5),{p:bo,l:Mo,f:50}}return this.f()}clip(t,e,i){let s=i;for(let r of this.boxes){let o=0,a=s;for(let l of["x","y","z"]){let c=1/(e[l]||1e-9),h=(r.min[l]-.25-t[l])*c,f=(r.max[l]+.25-t[l])*c;if(h>f&&([h,f]=[f,h]),o=Math.max(o,h),a=Math.min(a,f),o>a)break}o<=a&&o>.01&&(s=Math.min(s,o))}return this.kd=this.kd===void 0||s<this.kd?s:ct(this.kd,s,.06),Math.max(1.2,this.kd)}tick(t){let e=this.f||this.get?this.want():{p:this.pos,l:this.look,f:this.fov};if(this.t<1){this.t=Math.min(1,this.t+t/this.dur);let l=this.e(this.t);if(this.pos.lerpVectors(this.p0,e.p,l),this.look.lerpVectors(this.l0,e.l,l),this.fov=ct(this.f0,e.f||50,l),this.t>=1){let c=this.done;this.done=null,c?.()}}else{let l=this.mode==="follow"?9:e.k||14;if(this.pos.lerp(e.p,t?1-Math.exp(-l*t):1),this.look.lerp(e.l,t?1-Math.exp(-l*t):1),this.fov=t?xn(this.fov,e.f||50,6,t):e.f||50,this.done){let c=this.done;this.done=null,c()}}let i=this.cam;if(i.position.copy(this.pos),this.shake>.001&&!wm){let l=this.shake;i.position.x+=(Math.random()-.5)*l,i.position.y+=(Math.random()-.5)*l,this.shake*=Math.exp(-7*t)}i.up.copy(e.up||qy),i.lookAt(this.look);let s=i.aspect,r=Math.tan(this.fov*Sm/2),o=1.55,a=r;s<o&&(a=ct(r,r*o/s,e.keep??.62)),i.fov=Math.min(e.maxf||86,Math.atan(a)*2/Sm),i.updateProjectionMatrix()}};var on={keys:new Set,stack:[],ray:new Ma,v:new Xt,axis:{x:0,y:0}};function Am(n){let t=null,e=0,i=0,s=0,r=0,o=0,a=0,l=null,c=()=>on.stack.at(-1)||{},h=u=>(on.v.set(u.clientX/innerWidth*2-1,1-u.clientY/innerHeight*2),{x:u.clientX,y:u.clientY,dx:u.clientX-s,dy:u.clientY-r,touch:u.pointerType==="touch"});n.addEventListener("pointerdown",u=>{if(t!==null){if(u.pointerId!==t)return;f(u)}t=u.pointerId;try{n.setPointerCapture(t)}catch{}s=e=u.clientX,r=i=u.clientY,o=0,a=performance.now();let d=c();l=d.down?.(h(u))?d:null,on.any?.()}),n.addEventListener("pointermove",u=>{let d=h(u);if(t===null){c().hover?.(d);return}u.pointerId===t&&(o=Math.max(o,Math.hypot(u.clientX-e,u.clientY-i)),l?l.drag?.(d):o>(d.touch?9:4)&&c().orbit?.(d),s=u.clientX,r=u.clientY)});let f=u=>{if(u.pointerId!==t)return;let d=h(u);t=null;let g=c();l?(l.up?.(d,o),l=null):o<9&&performance.now()-a<600&&u.type==="pointerup"&&g.tap?.(d)};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),addEventListener("blur",()=>{if(t!==null){t=null;let u=l;l=null,u?.up?.({x:s,y:r,dx:0,dy:0},o)}}),n.addEventListener("contextmenu",u=>u.preventDefault()),n.addEventListener("wheel",u=>{u.preventDefault(),c().wheel?.(u.deltaY)},{passive:!1}),addEventListener("keydown",u=>{if(u.ctrlKey||u.metaKey||u.altKey||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||""))return;let d=u.key.length===1?u.key.toLowerCase():u.key;if(on.any?.(),!u.repeat&&(on.keys.add(d),on.onKey?.(d,u)===!0))return u.preventDefault();["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(u.key)&&document.activeElement?.tagName!=="BUTTON"&&u.preventDefault()}),addEventListener("keyup",u=>on.keys.delete(u.key.length===1?u.key.toLowerCase():u.key)),addEventListener("blur",()=>on.keys.clear())}var Fa=n=>(on.stack.push(n),n),ka=n=>{let t=on.stack.indexOf(n);t>=0&&on.stack.splice(t,1)},So=(...n)=>n.some(t=>on.keys.has(t)),Em=new mi;function ch(n,t,e=$t()){return on.ray.setFromCamera(on.v,ot.cam),Em.setFromNormalAndCoplanarPoint(n,t),on.ray.ray.intersectPlane(Em,e)}var hh=$t(0,1,0);var Oa=(n,t=$t())=>(t.copy(n).project(ot.cam),{x:(t.x*.5+.5)*innerWidth,y:(.5-t.y*.5)*innerHeight,z:t.z});var Y={plain:0,ashlar:1,brick:2,pave:3,wood:4,sand:5,drum:6,leaf:7,tile:8,cloth:9,metal:10,marble:11,mosaic:12,scroll:13,granite:14,plankZ:15,plankX:16,rock:17,scale:18,thatch:19,mat:20,road:21,soil:22,conc:23,bark:24},dh=7,Fe=(n=1,t)=>{dh=dh*16807%2147483647;let e=(dh-1)/2147483646;return t===void 0?e*n:n+e*(t-n)},vr=n=>{dh=n},Rm=n=>n[Math.floor(Fe()*n.length)],Yn=(n,t,e)=>new N(n,t,e),Ba=Math.PI*2,za=Yn(),uh=Yn(),fh=Yn(),wo=Yn(),Yy=Yn(),Cm=new ae,be=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[],this.m=new ae,this.st=[],this.col=new ht(1,1,1),this.pat=0,this.wind=0,this.glow=0,this.vary=.035,this.flip=!1}at(t=0,e=0,i=0,s=0,r=0,o=0,a=1){return this.st.push(this.m.clone()),Cm.compose(Yn(t,e,i),new gi().setFromEuler(new Bn(r,s,o,"YXZ")),typeof a=="number"?Yn(a,a,a):Yn(...a)),this.m.multiply(Cm),this}end(){return this.m=this.st.pop(),this}in(t,e){return this.at(...t),e(this),this.end()}ink(t,e=0,{wind:i=0,glow:s=0,vary:r=.035}={}){return this.col=new ht(t),this.pat=e,this.wind=i,this.glow=s,this.vary=r,this}_v(t,e,i,s,r){let o=this.vcf?this.vcf(t):this.col;this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(o.r*i,o.g*i,o.b*i),this.a.push(this.pat,r??this.wind,s,this.glow)}tri(t,e,i,s,r,o){za.set(...t).applyMatrix4(this.m),uh.set(...e).applyMatrix4(this.m),fh.set(...i).applyMatrix4(this.m),wo.copy(uh).sub(za).cross(Yy.copy(fh).sub(za));let a=wo.length();if(a<1e-9)return this;wo.divideScalar(a);let l=o??1+(Fe()-.5)*2*this.vary,c=Fe();if(s){let h=s.map(f=>Yn(...f).transformDirection(this.m));this._v(za,h[0],l,c,r?.[0]),this._v(uh,h[1],l,c,r?.[1]),this._v(fh,h[2],l,c,r?.[2])}else this._v(za,wo,l,c,r?.[0]),this._v(uh,wo,l,c,r?.[1]),this._v(fh,wo,l,c,r?.[2]);return this}quad(t,e,i,s,r,o){let a=1+(Fe()-.5)*2*this.vary;return this.tri(t,e,i,r&&[r[0],r[1],r[2]],o&&[o[0],o[1],o[2]],a),this.tri(t,i,s,r&&[r[0],r[2],r[3]],o&&[o[0],o[2],o[3]],a)}box(t,e,i,{x:s=0,y:r=0,z:o=0,tx:a=0,tz:l=0,b:c=0,top:h=!0,bottom:f=!1}={}){let u=t/2,d=i/2,g=u-a,x=d-l;if(c)return this._bev(u,d,g,x,e,s,r,o,Math.min(c,e/3,u/2,d/2),f);let m=[[-u,0,d],[u,0,d],[u,0,-d],[-u,0,-d],[-g,e,x],[g,e,x],[g,e,-x],[-g,e,-x]].map(p=>[p[0]+s,p[1]+r,p[2]+o]);return this.quad(m[0],m[1],m[5],m[4]).quad(m[1],m[2],m[6],m[5]).quad(m[2],m[3],m[7],m[6]).quad(m[3],m[0],m[4],m[7]),h&&this.quad(m[4],m[5],m[6],m[7]),f&&this.quad(m[3],m[2],m[1],m[0]),this}_bev(t,e,i,s,r,o,a,l,c,h){let f=(x,m,p,v)=>[[-x+v,p,m],[x-v,p,m],[x,p,m-v],[x,p,-m+v],[x-v,p,-m],[-x+v,p,-m],[-x,p,-m+v],[-x,p,m-v]].map(y=>[y[0]+o,y[1]+0,y[2]+l]),u=f(t,e,a,c),d=f(i,s,a+r-c,c),g=f(i-c,s-c,a+r,c*.6);for(let x=0;x<8;x++){let m=(x+1)%8;this.quad(u[x],u[m],d[m],d[x]).quad(d[x],d[m],g[m],g[x])}return this.poly(g),h&&this.poly([...u].reverse()),this}poly(t){for(let e=1;e<t.length-1;e++)this.tri(t[0],t[e],t[e+1],null,null,1);return this}cyl(t,e,i,s=12,{x:r=0,y:o=0,z:a=0,cap:l=!0,bottom:c=!1,smooth:h=!1,flute:f=0,a0:u=0}={}){return this.lathe([[t,o],[e,o+i]],s,{x:r,z:a,cap:l,bottom:c,smooth:h,flute:f,a0:u})}lathe(t,e=12,{x:i=0,z:s=0,cap:r=!1,bottom:o=!1,smooth:a=!1,flute:l=0,a0:c=0,inside:h=!1}={}){let f=(d,g,x)=>{let m=c+x/e*Ba,p=l&&x%2?1-l:1;return[i+Math.cos(m)*d*p,g,s-Math.sin(m)*d*p]},u=d=>{let g=c+d/e*Ba;return[Math.cos(g),0,-Math.sin(g)]};for(let d=0;d<t.length-1;d++){let[g,x,m]=t[d],[p,v]=t[d+1];m&&(this.col=new ht(m));let y=(g-p)/Math.max(1e-6,Math.hypot(v-x,g-p)),_=b=>{let E=u(b),R=Math.sqrt(Math.max(0,1-y*y));return[E[0]*R,y,E[2]*R]};for(let b=0;b<e;b++){let E=f(g,x,b),R=f(g,x,b+1),I=f(p,v,b+1),M=f(p,v,b);h?this.quad(R,E,M,I):this.quad(E,R,I,M,a?[_(b),_(b+1),_(b+1),_(b)]:null)}}if(r){let[d,g]=t.at(-1);if(d>.001)for(let x=0;x<e;x++)this.tri([i,g,s],f(d,g,x),f(d,g,x+1),null,null,1)}if(o){let[d,g]=t[0];for(let x=0;x<e;x++)this.tri([i,g,s],f(d,g,x+1),f(d,g,x),null,null,1)}return this}ball(t,e=10,i=7,{x:s=0,y:r=0,z:o=0,sx:a=1,sy:l=1,sz:c=1,smooth:h=!1,from:f=0,to:u=1}={}){let d=(x,m)=>{let p=x/e*Ba,v=(f+(u-f)*m/i)*Math.PI;return[s+Math.sin(v)*Math.cos(p)*t*a,r-Math.cos(v)*t*l,o-Math.sin(v)*Math.sin(p)*t*c]},g=(x,m)=>{let p=x/e*Ba,v=(f+(u-f)*m/i)*Math.PI;return[Math.sin(v)*Math.cos(p)/a,-Math.cos(v)/l,-Math.sin(v)*Math.sin(p)/c]};for(let x=0;x<i;x++)for(let m=0;m<e;m++)this.quad(d(m,x),d(m+1,x),d(m+1,x+1),d(m,x+1),h?[g(m,x),g(m+1,x),g(m+1,x+1),g(m,x+1)]:null);return this}tube(t,e,i=6,{cap:s=!0,wind:r}={}){let o=t.map(u=>Yn(...u)),a=o.length,l=[],c=Yn(0,1,0);for(let u=0;u<a;u++){let d=o[Math.min(a-1,u+1)].clone().sub(o[Math.max(0,u-1)]).normalize();Math.abs(d.dot(c))>.95&&(c=Math.abs(d.x)<.9?Yn(1,0,0):Yn(0,0,1));let g=d.clone().cross(c).normalize(),x=g.clone().cross(d).normalize();c=x,l.push([g,x])}let h=u=>Array.isArray(e)?e[u]:e,f=(u,d)=>{let g=d/i*Ba,[x,m]=l[u],p=h(u);return o[u].clone().addScaledVector(x,Math.cos(g)*p).addScaledVector(m,Math.sin(g)*p).toArray()};for(let u=0;u<a-1;u++)for(let d=0;d<i;d++)this.quad(f(u,d+1),f(u,d),f(u+1,d),f(u+1,d+1),null,r&&[r[u],r[u],r[u+1],r[u+1]]);if(s)for(let[u,d]of[[0,1],[a-1,-1]])for(let g=0;g<i;g++)d>0?this.tri(o[u].toArray(),f(u,g),f(u,g+1)):this.tri(o[u].toArray(),f(u,g+1),f(u,g));return this}prism(t,e,{z:i=0,caps:s=!0}={}){let r=t.length,o=t.map(l=>[l[0],l[1],i+e/2]),a=t.map(l=>[l[0],l[1],i-e/2]);for(let l=0;l<r;l++){let c=(l+1)%r;this.quad(a[l],a[c],o[c],o[l])}if(s)for(let l of pa.triangulateShape(t.map(c=>new Xt(c[0],c[1])),[]))this.tri(o[l[0]],o[l[1]],o[l[2]],null,null,1),this.tri(a[l[2]],a[l[1]],a[l[0]],null,null,1);return this}grid(t,e,i,s,r,{x:o=0,z:a=0,smooth:l=!1,colf:c,vcf:h}={}){this.vcf=h;let f=(g,x)=>{let m=o-t/2+t*g/i,p=a-e/2+e*x/s;return[m,r(m,p),p]},u=.5,d=(g,x)=>{let m=f(g,x),p=r(m[0]+u,m[2])-r(m[0]-u,m[2]),v=r(m[0],m[2]+u)-r(m[0],m[2]-u),y=Yn(-p,2*u,-v).normalize();return[y.x,y.y,y.z]};for(let g=0;g<s;g++)for(let x=0;x<i;x++){let m=f(x,g+1),p=f(x+1,g+1),v=f(x+1,g),y=f(x,g);if(c){let _=c((m[0]+v[0])/2,(m[2]+v[2])/2,(m[1]+v[1])/2);if(!_)continue;this.col=new ht(_)}this.quad(m,p,v,y,l?[d(x,g+1),d(x+1,g+1),d(x+1,g),d(x,g)]:null)}return this.vcf=null,this}build(){let t=new sn;return t.setAttribute("position",new ye(this.p,3)),t.setAttribute("normal",new ye(this.n,3)),t.setAttribute("color",new ye(this.c,3)),t.setAttribute("aux",new ye(this.a,4)),t.computeBoundingSphere(),this.p=this.n=this.c=this.a=null,t}tiles(){let t=new Map,{p:e,n:i,c:s,a:r}=this,o=e.length/9;for(let a=0;a<o;a++){let l=a*9,c=(e[l]+e[l+3]+e[l+6])/3,h=(e[l+2]+e[l+5]+e[l+8])/3,f=Math.max(Math.abs(c),Math.abs(h)),u=f<72?24:f<288?96:384,d=u+","+Math.floor(c/u)+","+Math.floor(h/u);t.get(d)?.push(a)??t.set(d,[a])}return this.p=this.n=this.c=this.a=null,[...t.values()].map(a=>{let l=new sn,c=(h,f,u)=>{let d=u*3,g=new Float32Array(a.length*d);for(let x=0;x<a.length;x++)for(let m=0,p=a[x]*d;m<d;m++)g[x*d+m]=f[p+m];l.setAttribute(h,new cn(g,u))};return c("position",e,3),c("normal",i,3),c("color",s,3),c("aux",r,4),l.computeBoundingSphere(),l.boundingSphere.radius+=.6,l})}get tris(){return this.p.length/9}};var gh=n=>new ht(n),ph=Math.PI/180,mh=[[0,"#121d30","#04070f","#9fb8ea",.42,.34,.06,1.7,1,.0011,0],[4.4,"#141f33","#050811","#9fb8ea",.42,.34,.06,1.7,1,.0011,0],[5.4,"#8d8aa0","#28406e","#c9b6c8",.55,.8,.08,1.35,.35,8e-4,0],[6.3,"#ffc79a","#4d86bd","#ffb274",2.6,1,.1,1.16,0,5e-4,.8],[7.6,"#f4e6cc","#3a86c6","#ffdca6",3.7,1.2,.13,1.04,0,4e-4,.6],[11.5,"#dce9ee","#2a78c4","#fff3da",4,1.4,.17,.97,0,32e-5,.2],[15,"#efe6cf","#2f7cc2","#ffe6bb",3.9,1.25,.15,1,0,34e-5,.4],[17.3,"#ffb77f","#4a78b0","#ffa262",2.6,.95,.1,1.14,0,5e-4,.9],[18.3,"#8b6f8c","#1f3563","#b58aa6",.6,.7,.08,1.4,.4,8e-4,0],[19.2,"#141f33","#050912","#9fb8ea",.46,.36,.06,1.7,1,.0011,0],[24,"#121d30","#04070f","#9fb8ea",.42,.34,.06,1.7,1,.0011,0]].map(n=>[n[0],gh(n[1]),gh(n[2]),gh(n[3]),...n.slice(4)]),_r={h:12,fog:1};function To(n,t){_r.h=t=(t%24+24)%24;let e=0;for(;e<mh.length-2&&t>mh[e+1][0];)e++;let i=mh[e],s=mh[e+1],r=Ft((t-i[0])/(s[0]-i[0])),o=f=>ct(i[f],s[f],r);lt.sky0.value.lerpColors(i[1],s[1],r),lt.sky1.value.lerpColors(i[2],s[2],r);let a=t>5.5&&t<18.2,l=(t-5.9)/12.1,c=a?Math.max(3.5,Math.sin(Ft(l)*Math.PI)*62)*ph:44*ph,h=a?ct(-82,82,Ft(l))*ph:118*ph;n.dir.set(-Math.sin(h)*Math.cos(c),Math.sin(c),Math.cos(h)*Math.cos(c)).normalize(),lt.sunDir.value.copy(n.dir),lt.moonDir.value.copy(n.dir),lt.sunCol.value.lerpColors(i[3],s[3],r),n.sun.color.copy(lt.sunCol.value),n.sun.intensity=o(4),n.hemi.intensity=o(5)*1.1,n.hemi.color.copy(lt.sky1.value).lerp(gh("#ffffff"),.6*(1-o(8))),n.hemi.groundColor.set("#5f8a92").multiplyScalar(ct(1,.14,o(8))),o(8)>.5&&n.hemi.color.set("#5f7db8"),n.fill.intensity=o(6),ot.exposure=o(7),lt.night.value=o(8),n.scene.fog.color.copy(lt.sky0.value),n.scene.fog.density=o(9)*_r.fog,ot.look.rays=o(10)*.35,n.sky.material.uniforms.disc.value=a?1:0,n.sun.target.position.copy(n.focus),n.sun.position.copy(n.focus).addScaledVector(n.dir,200)}var ne={};Go(ne,{HUE:()=>Va,S:()=>pe,build:()=>Tf,height:()=>Eo,hue:()=>Ky,sea:()=>zn,setWind:()=>vh,splash:()=>Jy,tick:()=>Ef});var Zy=9.81,Im=Math.PI*2,wf=[[0,52,.5],[.42,31,.3],[-.55,19,.19],[.9,11.5,.1],[-.25,7.2,.055]],pe={px:0,pz:0,rough:.5,wind:225,t:0,w:[]},Lm=wf.map(()=>new he),Dm={value:wf.map(()=>0)};function vh(n){pe.wind=n;let t=n*Math.PI/180;pe.w=wf.map(([e,i,s],r)=>{let o=t+e,a=Im/i,l=Math.sin(o)*a,c=-Math.cos(o)*a,h=Math.sqrt(Zy*a);return Lm[r].set(l,c,h,r*1.7),[l,c,h,r*1.7,s]})}vh(225);var Eo=(n,t,e=pe.t)=>{let i=0,s=n+pe.px,r=t+pe.pz;for(let[o,a,l,c,h]of pe.w)i+=h*pe.rough*Math.sin(o*s+a*r-l*e+c);return i},$y=()=>{let t=[0],e=1.4;for(;e<4700;)t.push(e),e*=e<60?1.052:e<300?1.075:1.13;t.push(4700);let i=[],s=[];i.push(0,0,0);for(let o=1;o<t.length;o++)for(let a=0;a<176;a++){let l=a/176*Im;i.push(Math.sin(l)*t[o],0,Math.cos(l)*t[o])}for(let o=0;o<176;o++)s.push(0,1+o,1+(o+1)%176);for(let o=1;o<t.length-1;o++)for(let a=0;a<176;a++){let l=1+(o-1)*176+a,c=1+(o-1)*176+(a+1)%176,h=l+176,f=c+176;s.push(l,h,c,c,h,f)}let r=new sn;return r.setAttribute("position",new ye(i,3)),r.setIndex(s),r.boundingSphere=new xi(new N,5e3),r},xh=10,zn={u:{sea0:{value:new ht("#0e5a66")},sea1:{value:new ht("#0e5a66")},lit0:{value:new ht("#2f9c94")},lit1:{value:new ht("#2f9c94")},front:{value:new he(0,1,9e5,1)},scroll:{value:new Xt},W:{value:Lm},A:Dm,ship:{value:new he(0,1,0,1)},foamK:{value:1},glow:{value:Array.from({length:xh},()=>new he(0,0,0,0))},plank:{value:0},sailC:{value:new ht("#a87a42")},sailH:{value:new Xt(1,0)},bed:{value:null},bedR:{value:new he(0,0,1,1)},bedOn:{value:0},tide:{value:0},sand:{value:new ht("#c9b078")},ink:{value:new Xt}}};{let n=new ni(new Float32Array(4),1,1,hr,si);n.needsUpdate=!0,zn.u.bed.value=n}function Tf(){let n=new tn({fog:!0,uniforms:{...Pa.clone(ut.fog),...zn.u,noise:lt.noise,time:lt.time,sunDir:lt.sunDir,sunCol:lt.sunCol,sky0:lt.sky0,sky1:lt.sky1,night:lt.night,moonDir:lt.moonDir,lampP:lt.lampP,lampC:lt.lampC},vertexShader:`uniform vec4 W[5]; uniform float A[5]; uniform vec2 scroll; uniform float time; varying vec3 vW; varying float vH;
     #include <fog_pars_vertex>
     void main(){ vec4 w=modelMatrix*vec4(position,1.); float r=length(w.xz-cameraPosition.xz); vec2 q=w.xz+scroll; float h=0.; vec2 off=vec2(0.); for(int i=0;i<5;i++){ float k=length(W[i].xy); float L=6.2832/k; float damp=1.-smoothstep(L*7.,L*22.,r); float ph=dot(W[i].xy,q)-W[i].z*time+W[i].w; h+=A[i]*damp*sin(ph); off+=W[i].xy/k*A[i]*damp*cos(ph)*.75; } w.xz+=off*smoothstep(9.,22.,length(w.xz)); w.y+=h; vH=h; vW=w.xyz; vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition;
     #include <fog_vertex>
     }`,fragmentShader:`precision highp float; uniform vec4 W[5]; uniform float A[5]; uniform vec2 scroll; uniform sampler2D noise,bed; uniform float time,night,foamK,bedOn,tide,plank; uniform vec3 sea0,sea1,lit0,lit1,sunDir,sunCol,sky0,sky1,moonDir,sailC,sand; uniform vec2 ink; uniform vec4 front,ship,bedR; uniform vec4 glow[${xh}]; uniform vec2 sailH; uniform vec4 lampP[2]; uniform vec3 lampC[2]; varying vec3 vW; varying float vH;
     #include <common>
     #include <fog_pars_fragment>
     // 船擋到的光：從水面往某個方向看，會不會碰到船身或帆。x=船身 y=帆
     vec2 hull(vec3 p,vec3 d){ if(ship.w<.5||d.y<.02) return vec2(0.); vec2 f=ship.xy,s=vec2(-f.y,f.x); vec2 o=vec2(0.); for(int i=0;i<4;i++){ float h=.6+float(i)*.95; vec2 q=p.xz+d.xz/d.y*h; float a=dot(q,f),b=dot(q,s); float hw=3.8*(1.-smoothstep(5.,16.5,abs(a))*.72); float top=2.1+pow(abs(a)/15.,2.)*2.1; o.x=max(o.x,(1.-smoothstep(12.6,15.8,abs(a)))*(1.-smoothstep(hw-.9,hw+.3,abs(b)))*(1.-smoothstep(top-.8,top+.4,h))); }
      for(int i=0;i<5;i++){ float h=4.+float(i)*3.2; vec2 q=p.xz+d.xz/d.y*h; float a=dot(q,f),b=dot(q,s); float w=(1.-smoothstep(1.4,2.4,abs(b-sailH.y*2.4)+sin(b*3.+a)*.3)); float k=step(abs(a+2.5),4.6)*step(h,3.+14.*sailH.x)+step(abs(a-9.6),2.6)*step(h,3.+9.*sailH.x); o.y+=w*min(k,1.)*.28; } o.y=min(o.y,1.); return o; }
     vec3 skyC(vec3 d){ float y=clamp(d.y,0.,1.); vec3 mid=mix(sky1,mix(vec3(.62,.83,.98),sky0,.35),.52*(1.-night)); vec3 c=mix(sky0,mid,smoothstep(0.,.26,y)); return mix(c,sky1,smoothstep(.12,.62,y)); }
     void main(){ vec3 V=cameraPosition-vW; float dist=length(V); V/=dist; vec2 q=vW.xz+scroll; vec2 g=vec2(0.); float steep=0.; for(int i=0;i<5;i++){ float k=length(W[i].xy),L=6.2832/k; float lod=1.-smoothstep(L*10.,L*60.,dist); float ph=dot(W[i].xy,q)-W[i].z*time+W[i].w; g+=W[i].xy*A[i]*cos(ph)*lod; }
      float R1=.35+.65*foamK; vec2 fl=normalize(W[0].xy); vec2 sd=vec2(-fl.y,fl.x); vec2 uvw=vec2(dot(q,fl),dot(q,sd)*.55); vec4 n1=texture2D(noise,uvw*.021-vec2(time*.012,0.)),n2=texture2D(noise,uvw.yx*.083+vec2(time*.017,-time*.031)),n3=texture2D(noise,uvw*.29-vec2(time*.09,time*.02)),n4=texture2D(noise,q*.0031+vec2(time*.0015,0.));
      float l2=1./(1.+dist*.010),l3=1./(1.+dist*.035); g+=((n1.rg-.5)*.15*(1./(1.+dist*.002))+(n2.gr-.5)*.42*l2+(n3.gb-.5)*.55*l3)*R1; g+=(n4.rb-.5)*.05;
      vec3 N=normalize(vec3(-g.x,1.,-g.y)); float nv=max(dot(N,V),.001); float F=.02+.98*pow(1.-nv,5.); F=mix(F,min(F,.55),smoothstep(60.,900.,dist)*.6+.2); 
      float fd=dot(q,front.xy)-front.z; float wob=(n4.r-.5)*46.+(n1.r-.5)*16.+(texture2D(noise,q*.0009).b-.5)*110.; float k=smoothstep(-5.,5.,fd+wob)*front.w; vec3 body=mix(sea0,sea1,k),lit=mix(lit0,lit1,k); float ik=mix(ink.x,ink.y,k); F*=1.-.70*ik; F=mix(F,min(F,.10),ik*smoothstep(25.,140.,dist)*(1.-night)); 
      float day=mix(.42+.72*clamp(sunDir.y*1.25,0.,1.),.085,night); float shoal=0.,dep=30.; if(bedOn>.5){ vec2 b=(q-bedR.xy)*bedR.zw; if(b.x>0.&&b.x<1.&&b.y>0.&&b.y<1.){ float e=min(min(b.x,1.-b.x),min(b.y,1.-b.y)); dep=mix(30.,tide+vH*.4-texture2D(bed,b).r,smoothstep(0.,.05,e)); shoal=exp(-max(dep,0.)*.62); } }
      vec2 sh=hull(vW,sunDir); float shade=1.-.55*max(sh.x,sh.y*.75)*(1.-night);
      float up=clamp(vH*.55+.42+(n1.g-.5)*.5,0.,1.); vec3 c=mix(body,lit,up*up*.62*(1.-shoal)); float back=pow(max(dot(-V,normalize(vec3(sunDir.x,.02,sunDir.z))),0.),3.); c+=lit*max(vH,0.)*back*.55*(1.-night); c=mix(c,mix(sand*vec3(.55,.74,.66),sand,smoothstep(.5,1.,shoal)),smoothstep(.05,.9,shoal)); c*=day*shade;
      vec3 R=reflect(-V,N); R.y=abs(R.y)+.015; R=normalize(R); vec3 sk=skyC(R); vec2 hr=hull(vW,normalize(vec3(R.x,max(R.y,.05),R.z))); sk=mix(sk,vec3(.075,.045,.028)*(.5+day),hr.x*.85); sk=mix(sk,sailC*(.25+.5*day)*(1.-night*.85),hr.y*.30); vec3 col=mix(c,sk,F);
      float rs=max(dot(R,sunDir),0.); float gl=(1.-max(hr.x,hr.y))*shade; col+=sunCol*(pow(rs,90.)*.5+pow(rs,700.)*9.*(.35+n3.a*1.3))*gl*(1.-night*.86);
      // 白浪：浪頭又高又陡的地方才破
      float br=vH*1.15+length(g)*1.5+(n1.b-.5)*1.1+(n2.r-.5)*.7; float cap=smoothstep(1.22,1.85,br*R1*1.25)*foamK; float tex=smoothstep(.38,.72,n2.g*.6+n3.r*.55); float foam=cap*tex*.9; 
      // 兩道水交界：碎浪和泡沫排成一線
      float e=abs(fd+wob); foam+=front.w*smoothstep(15.,1.,e)*smoothstep(.47,.66,n2.r*.5+n3.g*.55)*.75;
      // 船頭浪、船尾的航跡
      if(ship.w>.5){ vec2 f=ship.xy,s=vec2(-f.y,f.x); float a=dot(vW.xz,f),b=dot(vW.xz,s),v=ship.z; float ab=abs(b); float hw=3.6*(1.-smoothstep(5.,16.,abs(a))*.5); float side=smoothstep(1.7,.0,abs(ab-hw-.35))*smoothstep(-16.,-12.,a)*smoothstep(16.2,13.,a); float ff=side*(.35+.65*smoothstep(-6.,14.,a)); float be=(15.-a); float arm=hw*.3+be*.30+1.2; ff+=smoothstep(1.4+be*.05,.0,abs(ab-arm))*smoothstep(0.,3.,be)*exp(-be*.045)*.9; float st=-14.-a; if(st>0.){ float w=2.6+st*.085; ff+=smoothstep(w,w*.35,ab)*exp(-st*.028)*.95; } float nz=n2.g*.5+n3.r*.6; foam+=ff*v*smoothstep(.46,.74,nz+ff*v*.10); col=mix(col,col*1.12+lit*.02*day,clamp(ff*v,0.,1.)*.5);
       if(night>.3){ float sp=smoothstep(.60,.80,n3.a*.55+n3.r*.55)*clamp(ff*v,0.,1.); col+=vec3(.10,.85,.95)*sp*night*plank; } }
      if(bedOn>.5){ float wv=sin(dep*5.2+time*1.15+(n1.r-.5)*5.); foam+=smoothstep(1.7,.25,dep)*smoothstep(.35,1.,wv*.5+.5+(n2.g-.5)*.7)*.62+smoothstep(.30,.02,dep)*.7; }
      vec3 fc=mix(sky0,vec3(1.),.62)*(.30+.80*clamp(sunDir.y+.28,0.,1.))*shade; fc=mix(fc,vec3(.07,.095,.14),night); col=mix(col,fc,clamp(foam,0.,.92));
      // 夜光：水被打到的地方亮起來，慢慢暗掉。亮點跟著水走
      if(night>.05) for(int i=0;i<${xh};i++){ vec4 o=glow[i]; if(o.w<=0.) continue; float d=length(q-o.xy); float r=.3+1.75*(1.-exp(-o.z*1.1)); float ring=smoothstep(.42,.0,abs(d-r+(n3.r-.5)*.5))*exp(-o.z*1.1); float in_=smoothstep(r+.2,r*.1,d+(n3.g-.5)*.9)*exp(-o.z*.6); float dots=smoothstep(.50,.78,texture2D(noise,q*.55+float(i)*.13).a*.6+n3.a*.5); col+=vec3(.12,.95,1.05)*o.w*night*(ring*(.25+dots)+in_*(.05+dots*1.35)); }
      for(int i=0;i<2;i++){ vec3 L=lampP[i].xyz-vW; float d2=dot(L,L),rr=lampP[i].w*2.4; if(d2<rr*rr){ vec3 l=L/sqrt(d2); float kk=1.-d2/(rr*rr); vec3 hv=normalize(l+V); col+=lampC[i]*kk*kk*(1.-.86*mix(ink.x,ink.y,k))*(body*.9*max(dot(N,l),0.)+pow(max(dot(N,hv),0.),420.)*.55)/(1.+d2*.02); } }
      gl_FragColor=vec4(col,1.);
      #include <fog_fragment>
     }`}),t=new Ie($y(),n);return t.frustumCulled=!1,t.renderOrder=5,zn.mesh=t,t}var Pm=0;function Jy(n,t,e=1){zn.u.glow.value[Pm=(Pm+1)%xh].set(n+pe.px,t+pe.pz,0,e)}function Ef(n,t){pe.t=t,zn.u.scroll.value.set(pe.px,pe.pz);for(let e=0;e<5;e++)Dm.value[e]=pe.w[e][4]*pe.rough;zn.u.foamK.value=Ft(pe.rough*1.15,.15,1.25);for(let e of zn.u.glow.value)e.w>0&&(e.z+=n,e.z>7&&(e.w=0))}var Va={green:["#0a5560","#2b9a90"],red:["#5a3a30","#a06a50"],black:["#03080d","#0d2229"],pale:["#2d8a80","#78c4ac"],deep:["#0a3f55","#1f7f8c"]};function Ky(n,t=n,e=9e5,i=0,s=1){let r=zn.u;r.sea0.value.set(Va[n][0]),r.lit0.value.set(Va[n][1]),r.sea1.value.set(Va[t][0]),r.lit1.value.set(Va[t][1]),r.ink.value.set(+(n==="black"),+(t==="black")),r.front.value.set(i,s,e+pe.px*i+pe.pz*s,t===n?0:1)}var En={};Go(En,{PLACES:()=>bh,fbm:()=>en,init:()=>Pf,isles:()=>yi,noise2:()=>tb,outline:()=>rb,peak:()=>ab,place:()=>sb,rock:()=>Ga,veil:()=>ob});var Se=Math.PI/180,Ao=1852,yr=1.852,ms=(n,t)=>[(t[1]-n[1])*60*Math.cos((n[0]+t[0])/2*Se),(t[0]-n[0])*60],Ha=n=>Math.hypot(n[0],n[1]),ks=(n,t)=>Ha(ms(n,t)),br=(n,t,e)=>[n[0]+e/60,n[1]+t/(60*Math.cos(n[0]*Se))],jy=n=>(Math.atan2(n[0],n[1])/Se+360)%360,Wi=(n,t)=>jy(ms(n,t)),ai=(n,t)=>((n-t)%360+540)%360-180,bn=(n,t,e,i=[0,0])=>br(n,Math.sin(t*Se)*e+i[0],Math.cos(t*Se)*e+i[1]);var le={from:[24.385,118.165],deg:142.5,geng:7,speed:12.15,drift:[.57,1.8]},un=[23.555,119.555],Xe=[23.04,120.05],Zn={from:un,to:Xe,speed:8.68,west:[.6,1.9],ditch:[.75,3.15]},_h=(n,t,e,i,s,r=10)=>{let o=[[...n]],a=[...n];for(let l=0;l<Math.round(e*r);l++){let c=typeof s=="function"?s(a):s||[0,0];a=bn(a,t,i/r,[c[0]/r,c[1]/r]),o.push(a)}return o},Um=_h(le.from,le.deg,7,le.speed).at(-1),Nn=_h(le.from,le.deg,7,le.speed,le.drift).at(-1);var{sin:Nm,cos:Fm,abs:Os,max:Co,min:Qy,pow:Cf,hypot:$n}=Math,yh=(()=>{let n=new Float32Array(4096),t=9;for(let s=0;s<4096;s++)t=t*16807%2147483647,n[s]=t/2147483647;let e=(s,r)=>n[(s&63)<<6|r&63],i=s=>s*s*(3-2*s);return(s,r)=>{let o=Math.floor(s),a=Math.floor(r),l=i(s-o),c=i(r-a);return ct(ct(e(o,a),e(o+1,a),l),ct(e(o,a+1),e(o+1,a+1),l),c)}})(),tb=yh,en=(n,t)=>yh(n,t)*.55+yh(n*2.1+7,t*2.1)*.28+yh(n*4.3,t*4.3+3)*.17,Mr=(n,t=.16)=>Me(1,1-t,n),Sr=n=>Cf(Co(0,1-n*n),.8),Rf={huayu:(n,t)=>{let e=$n(n,t*1.05)+(en(n*3+4,t*3)-.5)*.34;return Mr(e,.3)*(.62+.38*Sr($n(n+.28,t)*1.25))+Sr($n(n-.42,t+.1)*2.6)*.34},maoyu:(n,t)=>Co(Sr($n(n+.42,t)*1.75)*1*(.8+.4*en(n*5,t*5)),Sr($n(n-.52,t-.1)*2.6)*.56),xiyu:(n,t)=>{let e=.62+.34*en(t*2.2+3,1);return Mr(Co(Os(n)/e,Os(t)*1)+(en(n*4,t*6)-.5)*.2,.14)*(.72+.28*en(n*1.4+9,t*2.6))},huiji:(n,t)=>Co(Mr($n((n+.55)*2.1,t*1.15),.16)*1,Mr($n((n-.55)*2.1,t*1.05),.16)*.92,Mr($n(n*1.05,t*3.4),.4)*.18),dongji:(n,t)=>Mr($n(n,t*1.2)+(en(n*3,t*3+8)-.5)*.2,.22)*(.7+.3*Sr($n(n-.3,t)*1.1)),flat:(n,t)=>Mr($n(n,t)+(en(n*3+1,t*3+5)-.5)*.3,.3)*(.7+.3*en(n*2,t*2)),rock:(n,t)=>Sr($n(n,t)*1.02+(en(n*2.4+2,t*2.4)-.5)*.5)*(.72+.5*en(n*4,t*4+2)),range:(n,t)=>{let e=1-Cf(Os(t),3),i=Cf(Co(0,1-Os(n)*.95),1.15);return e*i*(.34+.78*en(t*6+2,n*2.4))}},bh={huayu:{at:[23.404,119.314],w:1.9,d:1.3,h:54,s:"huayu"},maoyu:{at:[23.321,119.316],w:1.25,d:.62,h:72,s:"maoyu"},xiyu:{at:[23.605,119.49],w:3.4,d:9.6,h:56,s:"xiyu"},huiji:{at:[23.491,119.517],w:2.6,d:1.3,h:62,s:"huiji"},dongji:{at:[23.256,119.664],w:2.2,d:1.5,h:48,s:"dongji"},magong:{at:[23.57,119.6],w:13,d:7,h:44,s:"flat"},wangan:{at:[23.365,119.5],w:4.4,d:3.6,h:50,s:"flat"},cimei:{at:[23.207,119.43],w:3.4,d:2.8,h:58,s:"flat"},yushan:{at:[23.47,120.957],w:62,d:210,h:3300,s:"range",far:1},taimu:{at:[24.455,118.41],w:16,d:9,h:250,s:"rock"},xiamen:{at:[24.46,118.09],w:14,d:11,h:330,s:"rock"}},km=new ht,Af=new ht,eb=()=>new tn({fog:!1,uniforms:{noise:lt.noise,sunDir:lt.sunDir,sunCol:lt.sunCol,sky0:lt.sky0,sky1:lt.sky1,night:lt.night,haze:{value:.3},k:{value:1},col:{value:new ht("#ffffff")}},vertexShader:"attribute vec3 color; varying vec3 vC,vN,vP; void main(){ vC=color; vN=normalize(mat3(modelMatrix)*normal); vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vC,vN,vP; uniform sampler2D noise; uniform vec3 sunDir,sunCol,sky0,sky1,col; uniform float night,haze,k; void main(){ vec3 n=normalize(vN); float col_=texture2D(noise,vec2((vP.x+vP.z)*.011*k,vP.y*.0016*k)).a; float g=texture2D(noise,vP.xz*.0021*k).r; vec3 c=vC*mix(.72,1.18,mix(g,col_,step(n.y,.75)*.8))*col; vec3 L=sunCol*max(dot(n,sunDir),0.)*2.1*(1.-night*.88)+mix(sky1,vec3(1.),.45)*(.55+.35*n.y)*mix(1.,.06,night); c=c*L*.62; vec3 hz=mix(sky0,sky1,.10); c=mix(c,hz,clamp(haze,0.,1.)); gl_FragColor=vec4(c,1.); }"});function nb(n){let t=Rf[n.s],e=new be,i=n.far?60:44,s=n.w*1e3,r=n.d*1e3,o=n.far?18:i,a=n.far?90:i,l=n.far?["#4f6f74","#5b7b7c"]:null,c="#6a5a49",h="#7f8a4c",f="#c8b68a";e.grid(s*2.1,r*2.1,o,a,(d,g)=>t(d/s*2,g/r*2)*n.h-3,{smooth:!n.far,vcf:d=>{let g=d.y,x=d.x/s*2,m=d.z/r*2,p=.05,v=Os(t(x+p,m)-t(x-p,m))+Os(t(x,m+p)-t(x,m-p)),y=n.s==="maoyu"?.85:Me(.14,.4,v);return n.far?km.set(l[0]).lerp(Af.set(l[1]),Ft(g/n.h)):km.set(h).lerp(Af.set(c),y).lerp(Af.set(f),Me(n.h*.1,n.h*.02,g)*.8)}});let u=new Ie(e.build(),eb());return u.renderOrder=2,u}var yi={g:new re,m:{},geo:[24.3,118.2],ve:4};function Pf(){for(let[n,t]of Object.entries(bh)){vr(11+n.length);let e=yi.m[n]=nb(t);e.visible=!1,yi.g.add(e)}return yi.g}var ib=3700;function sb(n,t,e=6){yi.geo=n,t&&(yi.show=t);for(let[i,s]of Object.entries(yi.m)){let r=bh[i],o=yi.show?.includes(i);if(s.visible=!!o,!o)continue;let a=ms(n,r.at),l=Ha(a)*Ao,c=Qy(1,ib/l),h=ct(1,r.far?2.6:yi.ve,Me(1500,9e3,l));s.position.set(a[0]*Ao*c,-1.2*c,-a[1]*Ao*c),s.scale.set(c,c*h,c),s.userData.d=l,s.userData.hz=r.far?.66:Ft(1-Math.exp(-l/26e3),0,.82),s.material.uniforms.k.value=1,s.material.uniforms.haze.value=ct(s.userData.hz,1,yi.veil||0),s.userData.top=$t(s.position.x,r.h*c*h,s.position.z)}}function rb(n,t,e=90){let i=bh[n],s=Rf[i.s],r=t*Math.PI/180,o=i.w*1e3,a=i.d*1e3,l=$n(o,a)*.55,c=[];for(let h=0;h<e;h++){let f=(h/(e-1)*2-1)*l,u=0;for(let d=0;d<=44;d++){let g=(d/44*2-1)*l,x=Fm(r)*f+Nm(r)*g,m=Nm(r)*f-Fm(r)*g;u=Co(u,s(x/o*2,m/a*2)*i.h)}c.push(u)}return{R:l,h:c}}var ob=n=>{yi.veil=n},ab=n=>yi.m[n].userData.top;function Ga(n,t,e,i=3,s="#5f7a48"){vr(i);let r=Rf.rock,o=new be,a=i*3.7,l=(h,f)=>(Sr($n(h/n*2,f/t*2)+(en(h/n*4+a,f/t*4)-.5)*.62)*(.62+.62*en(h/n*9+a,f/t*9))+(en(h/9,f/9+a)-.5)*.06)*e-2;o.grid(n*1.3,t*1.3,46,46,l,{colf:(h,f,u)=>{if(u<-1.9)return null;let d=Os(l(h+2,f)-l(h-2,f))+Os(l(h,f+2)-l(h,f-2));return u<2.2?"#8b8069":d>4.2?"#8a7a64":s}});for(let h=0;h<46;h++){let f=(Fe()-.5)*n*.8,u=(Fe()-.5)*t*.8,d=l(f,u);d<e*.2||o.ink(["#42603c","#4d6e42","#3b5638"][h%3],Y.leaf,{wind:.03}).ball(Fe(1.4,3.2),7,5,{x:f,y:d+.8,z:u,sy:.75})}let c=oe(o,rn);return c.castShadow=!1,c.userData.H=l,c}var{sin:Xi,cos:Uf,abs:Nf,min:lb,PI:Mi,pow:Mn,sqrt:K2}=Math,Df=Mi*2,Re={hull:"#5a3520",hullD:"#45281a",deck:"#a07a4e",lime:"#d8d2bd",red:"#a5301f",green:"#2f6f58",rope:"#b99a66",mast:"#7a5230",gold:"#d9a441",cab:"#7b4c2c",ink:"#1d1613"},wr=n=>ct(14.6,-15,n),Tr=n=>3.72*Mn(Xi(Ft(.16+n*.74)*Mi),.62)*(n>.78?ct(1,.74,Mn((n-.78)/.22,1.6)):1)*(n<.12?ct(.82,1,n/.12):1),Po=n=>2.05+2.75*Mn(Ft((.42-n)/.42),2.1)+2.35*Mn(Ft((n-.56)/.44),2),Bm=n=>-2.35*Mn(Xi(Ft(.1+n*.82)*Mi),.55)+1.1*Mn(Ft((n-.8)/.2),2)+.4*Mn(Ft((.14-n)/.14),1.4),Vt=1.28,Ot=3.62,an=2.35,bi=n=>Tr((14.6-n)/29.6),Xa=n=>Po((14.6-n)/29.6),Er=(n,t)=>{let e=Tr(n),i=Po(n),s=Bm(n),r=Xi(t),o=Math.max(0,Uf(t));return[e*Mn(r,.72),ct(i,s,Mn(o,1.5)),wr(n)-(n>.9?(i-s)*0:0)-(1-Mn(o,1.5))*Me(.8,1,n)*1.3+(1-Mn(o,1.5))*Me(.2,0,n)*1.1]};function cb(n,t=0){let e=t?14:48,i=t?4:11,s=i+(t?1:3),r=(o,a)=>{let l=Po(o),c=Bm(o),h=Math.max(.24,c+.02),f=a<=i?ct(l,h,a/i):ct(h,c,Mn((a-i)/(s-i),.8));return Math.acos(Ft(Mn(Ft((l-f)/(l-c)),1/1.5)))};for(let o of[1,-1])for(let a=0;a<e;a++)for(let l=0;l<s;l++){let c=a/e,h=(a+1)/e,f=y=>[y[0]*o,y[1],y[2]],u=f(Er(c,Mi/2-(Mi/2-r(c,l)))),d=f(Er(h,r(h,l))),g=f(Er(c,r(c,l+1))),x=f(Er(h,r(h,l+1))),m=(c+h)/2,p=t?l*3:l,v=l>=i?Re.lime:p===0?Re.red:p===1?Re.ink:l%2?Re.hull:Re.hullD;m>.855&&p>1&&p<8&&(v=Re.green),m>.845&&m<.856&&p>1&&p<8&&(v="#d8c9a0"),n.ink(v,Y.plankZ,{vary:.05}),o>0?n.quad(g,x,d,u):n.quad(x,g,u,d)}for(let o of[0,1]){let a=s,l=[];for(let c=0;c<=a;c++)l.push(Er(o,r(o,c)));for(let c=0;c<a;c++){let h=l[c],f=l[c+1],u=(h[1]+f[1])/2;n.ink(u<.24?Re.lime:o?c<1?Re.red:Re.green:c<3?Re.red:Re.hullD,Y.plankX);let d=[[-h[0],h[1],h[2]],[h[0],h[1],h[2]],[f[0],f[1],f[2]],[-f[0],f[1],f[2]]];o?n.quad(...d):n.quad(d[1],d[0],d[3],d[2])}}return n}var hb=(n,t)=>{let i=Er(.905,1.05),s=Er(.905+.04,1.05),r=Math.atan2(s[0]-i[0],s[2]-i[2]);n.at(i[0]*t*1,i[1]+.18,i[2],0,0,0);let o=t,a=(c,h,f,u=.72,d=0,g=0)=>{n.ink(f,0,{glow:g});let x=20;for(let m=0;m<x;m++){let p=m/x*Df,v=(m+1)/x*Df,y=b=>{let E=Uf(b)*c+d,R=Xi(b)*c*u;return[o*(h-E*l),R,E]},_=[o*(h-d*l),0,d];o>0?n.tri(_,y(v),y(p)):n.tri(_,y(p),y(v))}},l=-(s[0]-i[0])/(s[2]-i[2]);a(.62,.07,Re.ink),a(.54,.09,"#f3ead2",.72,0,.05),a(.27,.115,Re.ink,1,-.1),a(.09,.13,"#f3ead2",1,-.2,.1),n.end()};function ub(n){for(let e of[1,-1]){for(let i=0;i<44;i++){let s=i/44,r=(i+1)/44,o=(b,E,R)=>[(Tr(b)+E)*e,Po(b)+R,wr(b)];n.ink("#6f4527",Y.plankZ);let a=o(s,.1,.1),l=o(r,.1,.1),c=o(s,-.2,.1),h=o(r,-.2,.1),f=o(s,.1,-.04),u=o(r,.1,-.04),d=o(s,-.2,-.04),g=o(r,-.2,-.04);e>0?n.quad(c,a,l,h).quad(f,u,l,a).quad(d,c,h,g):n.quad(a,c,h,l).quad(u,f,a,l).quad(c,d,g,h);let m=(b=>{let E=wr(b);return E>7?Ot:E<-10.6?an:Vt})((s+r)/2);n.ink("#80522f",Y.plankZ);let p=[(Tr(s)-.2)*e,Po(s),wr(s)],v=[(Tr(r)-.2)*e,Po(r),wr(r)],y=[(Tr(r)-.2)*e,m,wr(r)],_=[(Tr(s)-.2)*e,m,wr(s)];e>0?n.quad(p,_,y,v):n.quad(v,y,_,p)}for(let i=6.4;i>-10.4;i-=1.7)n.ink("#5b371f",Y.wood).box(.15,Xa(i)-Vt,.13,{x:(bi(i)-.29)*e,y:Vt,z:i})}}var If=(n,t,e,i,s=Re.deck)=>{let r=Math.max(2,Math.round(Nf(e-t)/.9));n.ink(s,Y.plankZ,{vary:.06});let o=9;for(let a=0;a<r;a++){let l=ct(t,e,a/r),c=ct(t,e,(a+1)/r),h=bi(l)-.15,f=bi(c)-.15;for(let u=0;u<o;u++){let d=u/o*2-1,g=(u+1)/o*2-1;n.quad([d*h,i,l],[g*h,i,l],[g*f,i,c],[d*f,i,c])}}},Mh=(n,t,e,i,s=.34,r=4)=>{n.ink(Re.rope,Y.wood);for(let o=0;o<r;o++){let a=[];for(let l=0;l<=14;l++){let c=l/14*Df;a.push([t+Uf(c)*(s-o*.035),e+.045+o*.075,i+Xi(c)*(s-o*.035)])}n.tube(a,.042,5,{cap:!1})}},fb=(n,t,e,i,s=1,r="#7c4a2e")=>n.ink(r).at(t,e,i,0,0,0,s).lathe([[.13,0],[.24,.16],[.27,.34],[.17,.52],[.13,.56],[.16,.61]],12,{smooth:!0}).ink("#c9b78e",Y.cloth).lathe([[.165,.58],[.15,.66],[.001,.69]],10).end(),Ro=(n,t,e,i=0,s=.022,r=6)=>{let o=[];for(let a=0;a<=r;a++){let l=a/r;o.push([ct(t[0],e[0],l),ct(t[1],e[1],l)-i*4*l*(1-l),ct(t[2],e[2],l)])}n.ink(Re.rope,Y.wood).tube(o,s,4,{cap:!1})},db=n=>{let e=r=>.78*Mn(Xi((.12+r*.76)*Mi),.7),i=r=>.35+1.1*Mn(Nf(r-.5)*2,2.4)*.55,s=r=>ct(2.6,-2.6,r);for(let r of[1,-1])for(let o=0;o<12;o++){let a=o/12,l=(o+1)/12;n.ink("#8a5c34",Y.plankZ);let c=[e(a)*r,i(a)+.35,s(a)],h=[e(l)*r,i(l)+.35,s(l)],f=[e(l)*.62*r,i(l)-.28,s(l)],u=[e(a)*.62*r,i(a)-.28,s(a)];r>0?n.quad(c,u,f,h).quad(h,f,u,c):n.quad(h,f,u,c).quad(c,u,f,h),n.ink("#6b4425",Y.plankZ).quad(u,[0,i(a)-.3,s(a)],[0,i(l)-.3,s(l)],f).quad(f,[0,i(l)-.3,s(l)],[0,i(a)-.3,s(a)],u)}n.ink("#7a5230",Y.plankX);for(let r of[.25,.5,.75])n.box(e(r)*1.9,.05,.26,{y:i(r)+.18,z:s(r)})},Om=n=>{n.ink("#4a2f1c",Y.wood).box(.24,3.7,.22,{y:0}).box(1.9,.17,.17,{y:2.9});for(let t of[1,-1])n.ink("#4a2f1c",Y.wood).tube([[0,.12,0],[.5*t,.62,0],[.86*t,1.35,0]],[.15,.12,.05],6);n.ink(Re.rope,Y.wood).lathe([[.17,.9],[.19,1],[.17,1.1]],8).lathe([[.17,2.6],[.19,2.75],[.17,2.9]],8)};function pb(n,t,e,{fore:i=.24,rake:s=0,col:r="#c9b692"}={}){let a=new be,l=new be,c=m=>-n*i+.25*Xi(m*Mi)-m*n*.02,h=m=>n*(1-i)*(1-.34*Mn(m,2.6))+.12*Xi(m*9),f=(m,p)=>m*t+(p-.3)*Mn(m,1.4)*t*.13*(m>.02?1:0),u=(m,p)=>[ct(c(m),h(m),p),f(m,p),-(Xi(Mn(Math.max(p,0),.8)*Mi)*.55+p*.18)*n*.16*(.35+.65*Xi(Ft(m*.9+.08)*Mi))];for(let m=0;m<e;m++)for(let p=0;p<2;p++)for(let v=0;v<9;v++){let y=(m+p/2)/e,_=(m+(p+1)/2)/e,b=v/9,E=(v+1)/9,R=v===8?.035*n*(p?1:0):0,I=new ht(r).multiplyScalar(.9+.16*Fe());a.ink(I,Y.mat,{vary:.02}),a.quad(u(y,b),u(y,E),u(_,E),u(_,b))}for(let m=0;m<=e;m++){let p=m/e,v=[];for(let y=0;y<=8;y++){let _=u(p,y/8*1.03-.015);v.push([_[0],_[1],_[2]+.045])}l.ink(m&&m<e?"#7d5a2c":"#5d3d20",Y.wood).tube(v,m&&m<e?.04:.075,5)}let d=new re,g=oe(a,vf);g.receiveShadow=!0,d.add(g,oe(l,rn));let x=[];for(let m=0;m<=e;m++)x.push(u(m/e,1));return{G:d,pts:x,M:g}}var Lf=(n,t,e,i,s,r,o,a=0)=>{let l=[];for(let c=0;c<=6;c++){let h=c/6;l.push([t,i+s*h,e+a*h])}n.ink(Re.mast,Y.wood).tube(l,l.map((c,h)=>ct(r,o,h/6)),10);for(let c=1;c<5;c++){let h=c/5.2;n.ink("#3b2716",Y.wood).at(t,i+s*h,e+a*h).cyl(ct(r,o,h)+.02,ct(r,o,h)+.02,.14,10).end()}},Wa=(n,t,e,i=14)=>oe((()=>{let s=new be;s.ink(e,Y.cloth);for(let r=0;r<i;r++){let o=r/i,a=(r+1)/i,l=h=>t*(1-h*.75),c=h=>-h*h*n*.1;s.quad([0,c(o)-l(o)/2,o*n],[0,c(a)-l(a)/2,a*n],[0,c(a)+l(a)/2,a*n],[0,c(o)+l(o)/2,o*n],null,[o*.55,a*.55,a*.55,o*.55])}return s})(),Gi,{wind:!0});function Sh({lod:n=0}={}){vr(41+n);let t=new re,e=new be;cb(e,n);let i=[];if(!n){for(let o of[1,-1])hb(e,o);ub(e)}If(e,7.05,-10.6,Vt),If(e,14.55,7,Ot,"#96704a"),If(e,-10.6,-14.7,an,"#96704a");{let o=bi(7)-.15;if(e.ink(Re.cab,Y.wood).quad([-o,Vt,7],[-o,Ot,7],[o,Ot,7],[o,Vt,7]),!n){for(let[l,c]of[[-1.7,"#2a1a12"],[1.7,"#2a1a12"]])e.ink(c).box(1,1.75,.06,{x:l,y:Vt+.1,z:6.98});for(let l of[-2.25,-1.15,1.15,2.25])e.ink(Re.red,Y.wood).box(.1,1.95,.12,{x:l,y:Vt+.02,z:6.94});for(let l of[-1.7,1.7])e.ink(Re.red,Y.wood).box(1.3,.12,.14,{x:l,y:Vt+1.9,z:6.94});e.ink("#c9a45c",Y.wood);for(let l=0;l<5;l++)e.box(.045,.62,.05,{x:-.44+l*.22,y:Vt+1.1,z:6.95});e.box(1.05,.06,.07,{y:Vt+1.06,z:6.95}).box(1.05,.06,.07,{y:Vt+1.72,z:6.95}),e.ink("#6f4527",Y.plankX).box(o*2,.16,.3,{y:Ot-.1,z:6.95})}let a=bi(-10.6)-.15;e.ink(Re.cab,Y.wood).quad([a,Vt,-10.6],[a,an,-10.6],[-a,an,-10.6],[-a,Vt,-10.6])}for(let o of[1,-1]){let l=7;for(;Xa(l)<Ot+.02&&l<14;)l+=.1;for(let c=0;c<9;c++){let h=ct(7,l,c/9),f=ct(7,l,(c+1)/9),u=(bi(h)-.1)*o,d=(bi(f)-.1)*o,g=(x,m)=>ct(lb(Xa(x),Ot)-.06,Ot+.06,m);for(let[x,m,p]of[[0,.74,Re.cab],[.74,1,Re.red]]){e.ink(p,Y.plankZ);let v=[u,g(h,x),h],y=[d,g(f,x),f],_=[d,g(f,m),f],b=[u,g(h,m),h];o>0?e.quad(y,v,b,_):e.quad(v,y,_,b)}}}if(Lf(e,0,-1.6,-.5,19.8,.4,.17,.35),Lf(e,.15,-10.9,1.5,12.6,.28,.12,-2),Lf(e,2.35,12.4,3,8.4,.17,.08,.7),!n){e.ink("#8a6238",Y.wood);for(let l=0;l<6;l++)e.box(.95,.06,.24,{x:-2.55,y:Vt+.35+l*.4,z:5.2+l*.3});for(let l of[-2.05,-3.05])e.tube([[l,Vt,5],[l,Ot+.1,6.95]],.055,5);e.ink("#6f4a2b",Y.plankX).box(1.75,1.25,1.5,{x:2,y:Vt,z:4.6}).ink("#8a6238",Y.plankZ).box(1.9,.1,1.66,{x:2,y:Vt+1.25,z:4.6}).ink("#3b2716").box(.7,.05,.6,{x:2,y:Vt+1.35,z:4.6});for(let l of[.25,.95])e.ink(Re.rope,Y.wood).box(1.8,.07,1.55,{x:2,y:Vt+l,z:4.6});for(let l of[1.6,-5.2,-8]){e.ink("#6b4527",Y.plankX).box(2.5,.3,1.7,{y:Vt,z:l}).ink("#a98557",Y.plankX).box(2.3,.06,1.5,{y:Vt+.3,z:l});for(let c=0;c<4;c++)e.ink("#7d5a35").box(2.34,.03,.05,{y:Vt+.36,z:l-.6+c*.4})}e.ink("#5b371f",Y.wood).box(.24,1.1,.3,{x:-1.9,y:an,z:-11.7}).box(.24,1.1,.3,{x:1.9,y:an,z:-11.7}).at(-1.9,an+.78,-11.7,0,0,-Mi/2).cyl(.17,.17,3.8,10).end();for(let l=0;l<4;l++)e.ink("#8a6238",Y.wood).at(-1.2+l*.8,an+.78,-11.7,0,l*.8).box(.07,1.3,.07,{y:-.65}).end();for(let l=0;l<8;l++)e.ink(Re.rope,Y.wood).at(-.5+l*.09,an+.78,-11.7,0,0,-Mi/2).lathe([[.2,0],[.22,.045],[.2,.09]],10).end();e.at(2.35,Vt+.36,-4.6,.02),db(e),e.end(),e.at(2.9,an+.25,-12.2,0,-1.25,.12),Om(e),e.end(),e.at(-2.6,an+.22,-11.6,0,-1.3,-.16),Om(e),e.end(),Mh(e,1,Vt,3.4),Mh(e,.9,Vt,-2.9,.4,5),Mh(e,-1,an,-13.4,.4,5),Mh(e,1.6,Ot,8.1,.32,3);for(let[l,c,h]of[[2.9,3.4,1.2],[2.7,2.7,1],[2.95,2.1,.9],[2.2,3.1,.8]])fb(e,l,Vt,c,h,h>1?"#6e4128":"#8b5a36");for(let[l,c]of[[2.6,.9],[2.75,.1]])e.ink("#b48d52",Y.thatch).at(l,Vt,c).lathe([[.28,0],[.4,.28],[.42,.46]],12,{cap:!0}).end();e.ink("#9a7444",Y.cloth).box(.8,.45,.6,{x:2.2,y:Vt,z:1.2,b:.12}).box(.75,.4,.55,{x:2.3,y:Vt+.42,z:1.15,b:.12}),e.ink(Re.red,Y.wood).box(1.5,.5,.7,{x:0,y:Ot,z:13.4}).box(1.4,1.1,.1,{y:Ot+.5,z:13.7}).box(.1,1.1,.6,{x:-.68,y:Ot+.5,z:13.45}).box(.1,1.1,.6,{x:.68,y:Ot+.5,z:13.45}).ink(Re.gold,Y.wood).box(1.7,.09,.85,{y:Ot+1.6,z:13.45}).ink("#5b1e16",Y.tile).box(1.9,.34,1.05,{y:Ot+1.69,z:13.45,tx:.3,tz:.42}).ink("#e8c46a",0,{glow:.5}).box(.3,.42,.16,{y:Ot+.52,z:13.5,tx:.06}).ink("#f0d9b0",0,{glow:.25}).ball(.1,9,6,{y:Ot+1.02,z:13.48});for(let l of[-.4,.4])e.ink("#d8452f",0,{glow:.7}).ball(.1,9,6,{x:l,y:Ot+1.38,z:13.15});e.ink("#6f4527",Y.wood);for(let l=0;l<=6;l++){let c=ct(-3.05,3.05,l/6);Nf(c+2.55)>.7&&e.box(.08,.82,.08,{x:c,y:Ot,z:7.12})}e.box(5,.09,.12,{x:.62,y:Ot+.82,z:7.12}).box(5,.05,.07,{x:.62,y:Ot+.42,z:7.12});let o=[0,19.2,-1.25],a=[.15,13.9,-12.8];for(let l of[1,-1])Ro(e,o,[l*(bi(1.4)-.1),Xa(1.4)+.1,1.4],.15),Ro(e,o,[l*(bi(2.8)-.1),Xa(2.8)+.1,2.8],.15);Ro(e,o,[0,an+.6,-13.9],.5),Ro(e,a,[0,an+.4,-14.4],.1),Ro(e,[2.35,11.2,13],[2.2,Ot+.6,14.5],.1),Ro(e,[.35,19,-1.3],[.75,Vt+.2,-1],.1,.026),e.ink("#5b371f",Y.wood).box(.5,1,.5,{x:.75,y:Vt,z:-1,b:.05})}let s=oe(e,rn);s.castShadow=!0,t.add(s);for(let[o,a,l,c,h,f,u,d]of[[-.42,3.1,-1.5,9.4,14.2,n?6:10,.2,0],[-.25,3.9,-11.6,5.8,8.6,n?4:7,.24,0],[2,5.3,12.7,4,5.2,n?3:5,.22,0]]){let g=pb(c,h,f,{fore:u}),x=new re;x.position.set(o,a,l);let m=new re;x.add(m),g.G.rotation.y=-Mi/2,m.add(g.G),t.add(x),i.push({p:x,yaw:m,G:g.G,h,w:c,pts:g.pts,up:1})}if(n){let o=Wa(4,.5,"#c23a26",6);o.position.set(0,19.5,-1.25),t.add(o),t.userData.flags=[o]}else{let o=Wa(4.6,.42,"#c23a26");o.position.set(0,19.5,-1.25);let a=Wa(2.6,.3,"#d9a441");a.position.set(.15,14.2,-12.9);let l=Wa(2,1.15,"#c23a26",8);l.position.set(-1.6,Ot+3.3,14.2);let c=Wa(2,1.15,"#e3c25a",8);c.position.set(1.6,Ot+3.3,14.2),t.add(o,a,l,c),t.userData.flags=[o,a,l,c];let h=new be;for(let f of[-1.6,1.6])h.ink("#6f4527",Y.wood).cyl(.045,.03,4,6,{x:f,y:Ot,z:14.15});t.add(oe(h))}let r={g:t,sails:i,H:s};return r.trim=(o,a=1)=>{for(let l of i)l.yaw.rotation.y=o,l.up=a,l.G.scale.y=ct(.16,1,a),l.G.scale.x=1},r.wind=o=>{for(let a of t.userData.flags)a.rotation.y=o},r.trim(.5),r}function zm(){let n=new re,t=new be;return t.ink("#4a2f1c",Y.wood).tube([[0,-2,.55],[0,5,0]],[.15,.17],9).box(.14,2.5,1.5,{y:-2.6,z:1.2}).ink("#6b4527",Y.wood).tube([[0,4.72,.1],[0,4.62,-1.6],[0,4.55,-3.6]],[.12,.1,.07],8).ink(Re.rope,Y.wood).lathe([[.19,4.55],[.21,4.7],[.19,4.85]],9),n.add(oe(t)),n.position.set(0,0,14.3),n}function Vm(){let n=new be;n.ink("#7b4c2c",Y.wood).box(1.5,.08,.82,{y:.84,b:.02}).ink("#5b371f",Y.wood);for(let t of[-.64,.64])for(let e of[-.32,.32])n.box(.08,.84,.08,{x:t,z:e});return n.box(1.3,.07,.06,{y:.3,z:-.32}).box(1.3,.07,.06,{y:.3,z:.32}),oe(n)}var{sin:Jn,cos:Io,PI:Lo}=Math,mb=Lo*2;function Hm(n=16){let t=new co,e=[],i=[],s=(h,f,u,d)=>{e.push(...h,...f,...u),i.push(d,d,d)};s([0,0,-.42],[-.09,.02,.1],[.09,.02,.1],.95),s([-.09,.02,.1],[0,0,.5],[.09,.02,.1],.9);for(let h of[1,-1])s([h*.05,.03,-.16],[h*.05,.03,.14],[h*.62,.05,-.02],1),s([h*.05,.03,.14],[h*.62,.05,.1],[h*.62,.05,-.02],.93),s([h*.62,.05,-.02],[h*.62,.05,.1],[h*1.18,0,.14],.55);t.setAttribute("position",new ye(e,3)),t.setAttribute("k",new ye(i,1));let r=new Float32Array(n*4),o=new Float32Array(n*2);t.setAttribute("at",new Is(r,4)),t.setAttribute("ph",new Is(o,2)),t.instanceCount=n;for(let h=0;h<n;h++)o[h*2]=h*2.7,o[h*2+1]=.8+h*.37%1*.5;let a=new tn({side:yn,fog:!1,uniforms:{time:lt.time,night:lt.night,sunCol:lt.sunCol,sky0:lt.sky0},vertexShader:"attribute float k; attribute vec4 at; attribute vec2 ph; uniform float time; varying float vK; void main(){ vec3 p=position; float f=sin(time*7.*ph.y+ph.x); float gl=smoothstep(-.2,.5,sin(time*.7+ph.x*3.)); float w=abs(p.x); p.y+=w*w*.55*f*gl+w*.12; float s=sin(at.w),c=cos(at.w); p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)*1.15; vK=k*(.8+.2*f); gl_Position=projectionMatrix*modelViewMatrix*vec4(p+at.xyz,1.); }",fragmentShader:"varying float vK; uniform vec3 sunCol,sky0; uniform float night; void main(){ gl_FragColor=vec4(mix(sky0,vec3(1.),.7)*vK*(1.-night*.85),1.); }"}),l=new Ie(t,a);l.frustumCulled=!1,l.visible=!1;let c={m:l,mode:"ring",c:$t(0,14,0),r:22,dir:0,go:0};return c.tick=(h,f)=>{if(l.visible){c.go+=h;for(let u=0;u<n;u++){let d=u/n*mb+f*(.1+u%3*.025)*(u%2?1:.85),g=c.r*(.7+u*.29%.6),x=u*4;if(c.mode==="ring")r[x]=c.c.x+Jn(d)*g,r[x+1]=c.c.y+Jn(f*.5+u)*2.4+u%5*1.3,r[x+2]=c.c.z+Io(d)*g,r[x+3]=d+Lo/2+Lo;else{let m=(u*.37+f*.035)%1,p=ct(10,330,m),v=Jn(c.dir),y=Io(c.dir),_=(u%7-3)*6+Jn(f*.4+u)*4;r[x]=v*p+y*_,r[x+1]=c.c.y+u%4*2-m*6+Jn(f*.8+u)*.8,r[x+2]=-y*p+v*_,r[x+3]=-c.dir}}t.attributes.at.needsUpdate=!0}},c}function Gm(n=5){let t=new re,e=[];for(let i=0;i<n;i++){let s=new be,r=1.5+i%3*.35,o=26;for(let h=0;h<o;h++){let f=h/o,u=(h+1)/o,d=g=>.058*Math.pow(Jn((.06+g*.9)*Lo),.5)*(g<.08?1.2:1);s.ink(h%4<2?"#1b1714":i%2?"#c8452a":"#d9c08a",0,{vary:.05}),s.tube([[0,0,f*r],[0,0,u*r]],[d(f),d(u)],6,{cap:!1})}let a=new vi({vertexColors:!0}),l={value:i*2};a.onBeforeCompile=h=>{h.uniforms.time=lt.time,h.uniforms.ph=l,h.vertexShader=`uniform float time,ph;
`+h.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position; transformed.x+=sin(position.z*5.2-time*6.5+ph)*.17*(.35+position.z*.55); transformed.y+=sin(position.z*3.-time*3.+ph)*.035;")},a.customProgramCacheKey=()=>"snake";let c=new Ie(s.build(),a);c.frustumCulled=!1,t.add(c),e.push({o:c,a:i*1.3,r:7+i*1.6,s:i%2?1:-1})}return t.visible=!1,{g:t,tick(i,s){if(t.visible)for(let r of e){r.a+=i*.1*r.s;let o=-r.r-1+Jn(r.a*3)*1.4,a=Jn(r.a)*9-4,l=t.userData.yaw||0,c=o*Io(l)-a*Jn(l),h=o*Jn(l)+a*Io(l);r.o.position.set(c,Eo(c,h)+.02,h),r.o.rotation.y=-l+(r.s*Io(r.a)>0?Lo:0)+Jn(r.a*3)*.4}}}}function Wm(n=70){let t=new co;t.setAttribute("position",new ye([-.1,-.14,0,.1,-.14,0,.1,.14,0,-.1,-.14,0,.1,.14,0,-.1,.14,0],3));let e=new Float32Array(n*4);for(let o=0;o<n*4;o++)e[o]=Math.sin(o*91.7)*4375.5%1;t.setAttribute("sd",new Is(e,4)),t.instanceCount=n;let i={t:{value:99},o:{value:$t()},w:{value:$t()},night:lt.night,sunCol:lt.sunCol},s=new tn({side:yn,uniforms:i,vertexShader:"attribute vec4 sd; uniform float t; uniform vec3 o,w; varying vec2 vU; varying float vL; void main(){ float T=max(0.,t-abs(sd.w)*.7); vec3 v=vec3(sd.x*1.6,2.2+sd.y*1.2,sd.z*1.6)+w*.9; vec3 p=o+v*(1.-exp(-T*1.3))/1.3+vec3(w.x*T*1.1,-T*1.15,w.z*T*1.1)+vec3(sin(T*3.+sd.x*9.),0.,cos(T*2.6+sd.z*9.))*.35; p.y=max(p.y,.12); float a=T*(3.+sd.x*3.)*step(.13,p.y),b=T*2.5+sd.y*6.; vec3 q=position; q=vec3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a)); float bb=p.y>.13?b:1.57; q=vec3(q.x,q.y*cos(bb)-q.z*sin(bb),q.y*sin(bb)+q.z*cos(bb)); vU=position.xy; vL=.75+.25*sin(a+b); gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(.01,t),1.); }",fragmentShader:"varying vec2 vU; varying float vL; uniform vec3 sunCol; uniform float night; void main(){ vec3 c=vec3(.90,.80,.55); if(length(vU)<.055) c=vec3(.86,.62,.16); gl_FragColor=vec4(c*vL*(.35+sunCol*.6)*(1.-night*.8),1.); }"}),r=new Ie(t,s);return r.frustumCulled=!1,r.visible=!1,{m:r,go(o,a){i.o.value.copy(o),i.w.value.copy(a),i.t.value=0,r.visible=!0},tick(o,a){r.visible&&(i.t.value+=o,i.o.value.addScaledVector(a,-o),i.t.value>9&&(r.visible=!1))}}}var Xm=()=>oe(new be().ink("#e2c48a",Y.wood).box(1.5,.13,.5,{y:-.04,b:.02}).ink("#a8332a").box(.2,.014,.51,{y:.09}).box(.2,.014,.51,{x:.5,y:.09}).box(.2,.014,.51,{x:-.5,y:.09}),rn);function qm(n=5){let t=new re,e=[];for(let i=0;i<n;i++){let s=Sh({lod:1});s.g.traverse(r=>{r.isMesh&&(r.castShadow=!1)}),t.add(s.g),e.push({J:s,x:0,z:0,h:140,v:0,on:!1}),s.g.visible=!1}return{g:t,L:e,set(i,s){Object.assign(e[i],{on:!0,up:1,a:.5},s),e[i].J.g.visible=!0,e[i].J.trim(e[i].a,e[i].up)},clear(){for(let i of e)i.on=!1,i.J.g.visible=!1},tick(i){for(let s of e)if(s.on){let r=s.h*Lo/180;s.x+=Jn(r)*s.v*i,s.z-=Io(r)*s.v*i;let o=s.x-pe.px,a=s.z-pe.pz;s.J.g.position.set(o,Eo(o,a)*.7-.1,a),s.J.g.rotation.set(Jn(pe.t*.8+o)*.012,-r,Jn(pe.t*.7+a)*.02)}}}}function Ym(n,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,s=[new N,new N,new N],r=new N,o=new N,a=new N,l=new N;function c(x){let m=~~(x.x*i),p=~~(x.y*i),v=~~(x.z*i);return`${m},${p},${v}`}let h=n.index?n.toNonIndexed():n,f=h.attributes.position,u={};for(let x=0,m=f.count/3;x<m;x++){let p=3*x,v=s[0].fromBufferAttribute(f,p+0),y=s[1].fromBufferAttribute(f,p+1),_=s[2].fromBufferAttribute(f,p+2);r.subVectors(_,y),o.subVectors(v,y);let b=new N().crossVectors(r,o).normalize();for(let E=0;E<3;E++){let R=s[E],I=c(R);I in u||(u[I]=[]),u[I].push(b)}}let d=new Float32Array(f.count*3),g=new cn(d,3,!1);for(let x=0,m=f.count/3;x<m;x++){let p=3*x,v=s[0].fromBufferAttribute(f,p+0),y=s[1].fromBufferAttribute(f,p+1),_=s[2].fromBufferAttribute(f,p+2);r.subVectors(_,y),o.subVectors(v,y),a.crossVectors(r,o).normalize();for(let b=0;b<3;b++){let E=s[b],R=c(E),I=u[R];l.set(0,0,0);for(let M=0,w=I.length;M<w;M++){let L=I[M];a.dot(L)>e&&l.add(L)}l.normalize(),g.setXYZ(p+b,l.x,l.y,l.z)}}return h.setAttribute("normal",g),h}var Si=n=>{let t=new be;return n(t),t},Jt=Math.sin,An=Math.cos,Ni=Math.PI,Do=Ni*2,Ff="#c98d3a",kf="#e0ab43",xb=["#b9805a","#a56c48","#c89268","#976040","#b27650"];function Ar(n={}){let t={skin:Rm(xb),hair:"#2a1c15",robe:"#e9dcc0",pants:"#4a5568",trim:"#a23a28",sash:null,cape:null,long:!1,bald:!1,bare:!1,beard:null,helmet:null,armor:null,belt:"#7a4a28",s:1,lite:!1,hood:null,hat:null,crown:!1,wreath:!1,hairLong:!1,slim:1,child:!1,old:0,shieldBack:!1,greaves:!1,female:!1,...n},e={o:t},i=new re,s=new re;i.add(s),i.scale.setScalar(t.s);let r=.88,o=t.female?.9:1,a=[-1,1].map(v=>{let y=new re;y.position.set(.088*v,r,0);let _=new re;return _.position.set(0,-.41,.006),y.add(oe(Si(b=>b.ink(t.pants,Y.cloth).tube([[0,.06,0],[0,-.2,.012],[0,-.43,.006]],[.1,.088,.074],9)))),_.add(oe(Si(b=>{b.ink(t.pants,Y.cloth).tube([[0,.02,0],[0,-.13,-.008],[0,t.boots?-.26:-.42,-.002]],[.072,.07,.062],9),t.boots?b.ink(t.boots).tube([[0,-.17,-.004],[0,-.3,-.004],[0,-.43,0]],[.082,.076,.064],9).box(.105,.075,.27,{y:-.468,z:.045,b:.02}):b.ink("#e8e4da").box(.1,.03,.27,{y:-.468,z:.045,b:.008}).ink(t.shoes||"#3b4a5a").box(.095,.06,.25,{y:-.44,z:.042,tx:.012,tz:.04,b:.012}),t.greaves&&b.ink(Ff,Y.metal).tube([[0,.04,.014],[0,-.13,.01],[0,-.36,.008]],[.06,.064,.044],8)}))),y.add(_),s.add(y),y.shin=_,y}),l=t.long?.12:t.hem||.8,c=oe(Si(v=>{let y=t.long?[[.275*o,l],[.245*o,.4],[.215*o,.72],[.186*o,.93],[.166*o,.99]]:l<.8?[[.232*o,l],[.205*o,.82],[.186*o,.93],[.166*o,.99]]:[[.206*o,l],[.202*o,.86],[.186*o,.93],[.166*o,.99]];if(v.at(0,0,0,0,0,0,[1.05,1,.8]),t.armor){v.ink(t.robe,Y.cloth).lathe(y.map(([_,b])=>[_*.94,b]),16,{flute:.06});for(let _=0;_<12;_++){let b=_/12*Do;v.ink(_%2?"#6b3a22":"#7f4728").at(Jt(b)*.185,.6,An(b)*.185,b,.1).box(.082,.32,.022).end(),v.ink(Ff,Y.metal).at(Jt(b)*.2,.61,An(b)*.2,b).box(.05,.03,.02).end()}}else v.ink(t.robe,Y.cloth,{vary:.03}).lathe(y,18,{flute:.075});v.end()}),Gi);s.add(c);let h=new re;h.position.y=.94,s.add(h);let f=oe(Si(v=>{let y=t.bare?t.skin:t.robe,_=[[.15*o,-.02],[.158*o,.07],[.186*o,.22],[.2*o,.34],[.172*o,.44],[.075,.5]];if(v.at(0,0,0,0,0,0,[1.04,1,.7]).ink(y,t.bare?0:Y.cloth).lathe(_,14,{smooth:!0}),t.armor&&v.ink(t.armor,Y.metal).lathe([[.17,-.02],[.176,.07],[.2,.22],[.212,.33],[.186,.43],[.09,.47]],16,{smooth:!0}),v.end(),t.vest){let b=[[.222*o,-.13],[.192*o,.02],[.198*o,.22],[.211*o,.34],[.182*o,.435],[.1,.475]];v.at(0,0,0,0,0,0,[1.05,1,.8]).ink(t.vest,Y.cloth);let E=18,R=.34;for(let I=0;I<b.length-1;I++)for(let M=0;M<E;M++){let w=(O,[H,q])=>{let $=Ni/2+R+O/E*(Do-R*2);return[An($)*H,q,Jt($)*H]},L=t.tape&&(I===1||I===0);if(v.ink(L&&I===1?"#e9efe6":t.vest,Y.cloth,{glow:L&&I===1?.12:0}),I===1){let O=[b[1][0]*.55+b[2][0]*.45,.14];v.ink(t.vest,Y.cloth).quad(w(M+1,b[1]),w(M,b[1]),w(M,O),w(M+1,O)),v.ink(t.tape?"#eef2e6":t.vest,Y.cloth,{glow:t.tape?.12:0}).quad(w(M+1,O),w(M,O),w(M,b[2]),w(M+1,b[2]))}else v.quad(w(M+1,b[I]),w(M,b[I]),w(M,b[I+1]),w(M+1,b[I+1]))}v.end()}if(t.towel&&v.ink(t.towel,Y.cloth).tube([[-.1,.2,.135],[-.115,.4,.085],[-.09,.5,-.02],[0,.515,-.07],[.09,.5,-.02],[.115,.4,.085],[.1,.24,.135]],[.026,.032,.036,.038,.036,.032,.026],6),t.armor){v.ink(t.armor,Y.metal);for(let b of[-1,1])v.ball(.085,9,5,{x:b*.205,y:.415,sy:.7,from:.4});v.ink("#a23a28").box(.24,.03,.02,{y:.3,z:.146})}t.sash&&(v.ink(t.sash,Y.cloth,{vary:.04}).tube([[-.17,.47,.02],[-.06,.39,.145],[.1,.18,.155],[.2,0,.06],[.19,.02,-.09],[.02,.26,-.16],[-.14,.45,-.09],[-.17,.47,.02]],[.05,.062,.07,.066,.062,.068,.058,.05],7),v.quad([.21,.04,.11],[.25,-.46,.15],[.28,-.46,-.05],[.22,.04,-.05]).quad([.13,.02,.15],[.15,-.5,.18],[.25,-.46,.15],[.21,.04,.11])),v.ink(t.skin).cyl(.056,.052,.12,9,{y:.455}),t.female&&v.ink(t.skin).ball(.1,9,5,{y:.43,z:.03,sx:1.5,sy:.35,sz:.9})}),Gi);if(h.add(f),t.cape){let v=oe(Si(y=>{let E=t.capeLen||1.02,R=(I,M)=>{let w=I/7*2-1,L=M/6;return[w*(.19+L*.13),.46-L*E,-.1-L*.16-(1-w*w)*(.05+L*.05)+Jt(I*2.1)*.018*L]};for(let I=0;I<7;I++)for(let M=0;M<6;M++){y.ink(M===5?t.trim:t.cape,Y.cloth,{vary:.03});let w=(L,O)=>(O/6)**2*.06;y.quad(R(I,M+1),R(I+1,M+1),R(I+1,M),R(I,M),null,[w(I,M+1),w(I+1,M+1),w(I+1,M),w(I,M)])}y.ink(t.cape,Y.cloth).tube([[-.19,.455,-.09],[-.17,.47,.07],[0,.435,.125],[.17,.47,.07],[.19,.455,-.09]],[.03,.035,.03,.035,.03],6),y.ink(kf,Y.metal).ball(.028,7,5,{x:-.13,y:.465,z:.115})}),Gi,{wind:!0});h.add(v),e.capeM=v}let u=new re;u.position.set(0,.575,0);let d=t.child?1.22:1.06;if(u.scale.setScalar(d),h.add(u),u.add(oe(Si(v=>{v.ink(t.skin,0,{vary:.012}).ball(.112,14,10,{y:.1,z:-.006,sx:.92,sy:1.06,sz:1.05}),v.ball(.082,12,7,{y:.022,z:.026,sx:.92,sy:.82,sz:.92}),v.box(.03,.058,.036,{y:.045,z:.104,tx:.008,tz:.013,b:.005}),v.box(.018,.05,.036,{x:-.105,y:.05,z:-.005}).box(.018,.05,.036,{x:.105,y:.05,z:-.005}),v.ink(new ht(t.skin).multiplyScalar(.93)).box(.14,.014,.02,{y:.122,z:.094,tz:.004});let y=t.hair,_=(b=15,E=.15)=>{if(t.cap||t.hat||t.queue)return v.ink(y,Y.wood,{vary:.1}).ball(.119,14,8,{y:.092,z:-.04,sx:.97,sy:.86,sz:.96});v.ink(y,Y.wood,{vary:.12}).ball(.122,12,7,{y:.112,z:-.016,sx:.97,sy:1.08,sz:1.04,from:.5}).ball(.11,10,6,{y:.07,z:-.036,sx:.98,sy:1});for(let R=0;R<b;R++){let I=R/b*Do;An(I)>.55&&t.hairLong||v.ball(.032,5,4,{x:Jt(I)*.103,y:E+(An(I)>.3?.035:-.01)+Fe(-.012,.02),z:An(I)*.104-.014})}};if(!t.bald)_();else{v.ink(y,Y.wood);for(let b=0;b<9;b++){let E=Ni*.5+b/8*Ni;v.ball(.032,5,4,{x:An(E-Ni/2)*0+Jt(E)*.104,y:.075,z:An(E)*.1-.012})}}if(t.queue&&(v.ink(y,Y.wood,{vary:.1}).tube([[0,.1,-.135],[0,-.02,-.155],[.008,-.2,-.165],[-.004,-.4,-.17],[0,-.6,-.165],[0,-.68,-.16]],[.03,.028,.026,.023,.018,.006],7),t.band&&v.ink(t.band,Y.cloth).lathe([[.124,.118],[.13,.14],[.126,.172],[.1,.2]],18,{x:0,z:-.008}).ball(.03,7,5,{x:.02,y:.14,z:-.135}),t.skull&&v.ink(t.skull,Y.cloth).ball(.13,14,7,{y:.118,z:-.01,sx:.98,sy:.92,sz:1.04,from:.5}).ink("#1c1a18").lathe([[.131,.108],[.132,.13]],18,{z:-.008}).ink("#b8301f").ball(.018,8,6,{y:.245,z:-.01})),t.hairLong){v.ink(y,Y.wood,{vary:.1});for(let b=0;b<11;b++){let E=Ni*.42+b/10*Ni*1.16,R=Jt(E)*.108,I=An(E)*.104-.02;v.tube([[R,.13,I],[R*1.16,0,I*1.1],[R*1.18,-.16,I*1.25-.02],[R*.95,-.32-b%3*.04,I*1.3-.03]],[.04,.042,.036,.012],6)}}if(t.beard){v.ink(t.beard,Y.wood,{vary:.1});let b=t.beardLen||1;v.ball(.075,10,6,{y:-.02*b,z:.04,sx:1.05,sy:1.05*b,sz:.95,to:.78});for(let E of[-1,1])v.tube([[E*.092,.085,.02],[E*.088,.03,.045],[E*.05,-.03*b,.085]],[.022,.032,.028],5);v.tube([[-.045,.026,.104],[0,.036,.118],[.045,.026,.104]],[.008,.015,.008],5)}if(t.crown){v.ink(kf,Y.metal).lathe([[.128,.15],[.134,.165],[.13,.21]],18);for(let b=0;b<9;b++){let E=b/9*Do;v.at(Jt(E)*.13,.2,An(E)*.13-.008,E).box(.05,.075,.014,{tx:.018}).end()}}if(t.wreath){for(let b=0;b<16;b++){let E=b/16*Do;v.ink(b%2?"#6f8f45":"#86a653",Y.leaf).at(Jt(E)*.126,.158,An(E)*.126-.008,E+.5,-.4).box(.03,.065,.012,{tx:.008}).end()}v.ink("#efe6d2",Y.cloth).tube([[-.11,.14,-.06],[-.135,0,-.05],[-.13,-.14,-.02]],[.012,.014,.012],4).tube([[.11,.14,-.06],[.135,0,-.05],[.13,-.14,-.02]],[.012,.014,.012],4)}if(t.hood&&v.ink(t.hood,Y.cloth).ball(.142,13,7,{y:.105,z:-.024,sy:1.08,from:.42}).tube([[-.125,.12,.03],[-.14,0,0],[-.11,-.12,-.02]],[.03,.045,.05],6).tube([[.125,.12,.03],[.14,0,0],[.11,-.12,-.02]],[.03,.045,.05],6).ball(.13,10,6,{y:-.02,z:-.05,sy:1.2}),t.hat&&v.ink(t.hat,Y.thatch).lathe([[.285,.125],[.275,.135],[.14,.215],[.03,.3],[.001,.305]],22).ink("#6b4a2a").lathe([[.283,.118],[.12,.2],[.001,.22]],22,{inside:!0}).ink("#c9554a",Y.cloth).tube([[-.115,.13,.02],[-.1,0,.03],[0,-.055,.055],[.1,0,.03],[.115,.13,.02]],.009,5),t.cap){v.ink(t.cap,Y.cloth).ball(.128,14,7,{y:.115,z:-.012,sx:.98,sy:1.02,sz:1.06,from:.5}).lathe([[.13,.112],[.131,.128]],16);let b=[];for(let E=0;E<=10;E++){let R=-Ni/2+(E/10-.5)*2;b.push([Jt(R+Ni/2)*.122,-.1-An(R+Ni/2)*.115])}v.at(0,.118,0,0,-Ni/2-.12).prism([...b.map(([E,R])=>[E,R]),[.112,-.045],[0,-.105],[-.112,-.045]].map(([E,R])=>[E,R]),.012).end()}if(t.glass){v.ink("#26282c");for(let b of[-1,1]){let E=[];for(let R=0;R<=14;R++){let I=R/14*Do;E.push([b*.041+An(I)*.031,.092+Jt(I)*.025,.122])}v.tube(E,.0036,4,{cap:!1}),v.tube([[b*.071,.096,.12],[b*.108,.1,.02]],.0034,4)}v.tube([[-.011,.096,.123],[.011,.096,.123]],.0036,4)}}),Gi)),t.lite)u.add(oe(Si(v=>{v.ink("#2b1a12");for(let y of[-1,1])v.ball(.0145,6,4,{x:y*.04,y:.092,z:.1,sy:.8,sz:.4});v.ink(t.hair).box(.04,.01,.012,{x:-.04,y:.114,z:.1}).box(.04,.01,.012,{x:.04,y:.114,z:.1}),v.ink("#7c2f26").ball(.017,6,4,{y:.012,z:.102,sy:.4,sz:.35})}),rn,{cast:!1}));else{let v=new re;v.position.set(0,.092,.098),v.add(oe(Si(_=>{for(let b of[-1,1])_.ink("#fbf5e6").ball(.021,9,6,{x:b*.04,sx:1.05,sy:.74,sz:.42}),_.ink("#2b1a12").ball(.0112,8,5,{x:b*.039,y:-.001,z:.0075,sz:.35})}),rn,{cast:!1})),u.add(v),e.eyes=v;let y=t.bald&&t.beard?t.beard:t.hair;e.brows=[-1,1].map(_=>{let b=oe(Si(E=>E.ink(y,Y.wood).box(.046,.012,.014,{x:0,y:-.006,tx:.004})),rn,{cast:!1});return b.position.set(_*.041,.121,.108),u.add(b),b}),e.mouth=oe(Si(_=>{_.ink("#7c2f26").ball(.021,8,5,{sy:.55,sz:.35})}),rn,{cast:!1}),e.mouth.position.set(0,.012,.1035),u.add(e.mouth)}let g=[-1,1].map(v=>{let y=new re;y.position.set(.205*v*o,.4,0),y.add(oe(Si(E=>{E.ink(t.skin).tube([[0,0,0],[.012*v,-.27,0]],[.052,.042],7),E.ink(t.robe,Y.cloth).tube([[-.01*v,.035,0],[.004*v,-.05,0],[.013*v,t.sleeve?-.29:-.175,0]],t.sleeve?[.06,.068,.055]:[.062,.072,.07],9),t.armor&&E.ink(t.robe,Y.cloth).tube([[0,0,0],[.012*v,-.12,0]],[.066,.07],8)})));let _=new re;_.position.set(.012*v,-.27,0),_.add(oe(Si(E=>{t.sleeve&&E.ink(t.robe,Y.cloth).tube([[0,.02,0],[0,-.205,0]],[.054,.042],8),E.ink(t.skin).tube([[0,0,0],[0,-.23,0]],[.042,.03],7).ball(.034,8,6,{y:-.262,sy:1.15,sz:.8,sx:.75}),E.tube([[-0*v,-.245,.018],[-.004*v,-.285,.038]],[.014,.01],5),(t.greaves||t.crown)&&E.ink(t.crown?kf:Ff,Y.metal).cyl(.036,.038,.05,8,{y:-.205})})));let b=new re;return b.position.set(0,-.262,.005),_.add(b),y.add(_),h.add(y),y.fore=_,y.hand=b,y});Object.assign(e,{g:i,root:s,spine:h,head:u,arms:g,legs:a,skirt:c,x:0,y:0,z:0,yaw:0,v:0,ph:Fe(6),t:Fe(20),act:"idle",mood:"calm",talking:!1,look:null,blink:Fe(4),faceTo:null,path:null,sp:0});let x=e.J={y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:0,hy:0,hz:0,R:[0,-.07,-.18],L:[0,.07,-.18],tR:[0,0],tL:[0,0],lsR:0,lsL:0},m={},p=()=>({y:0,bx:0,bz:0,tx:t.old*.22,ty:0,tz:0,hx:-t.old*.12,hy:0,hz:0,R:[.02,-.09,-.2],L:[.02,.09,-.2],tR:[0,0],tL:[0,0],lsR:0,lsL:0});return e.kick=0,e.tick=v=>{e.t+=v;let y=e.t,_=e.v>.08,b=Math.min(1,e.v/5);e.v=xn(e.v,e.sp,12,v),e.ph+=v*(1.4+e.v*2.05);let E=Object.assign(m,p()),R=$m[e.act];if(R?.(E,y,e,t),e.talking&&!e.noTalkArms&&(e.act==="idle"||e.act==="talk")&&$m.talk(E,y,e,t),_){let M=Jt(e.ph),w=.3+b*.55;E.tR=[M*w,Math.max(0,An(e.ph))*(.5+b*.9)+.08],E.tL=[-M*w,Math.max(0,-An(e.ph))*(.5+b*.9)+.08],E.bx+=b*.13,E.y+=Math.abs(An(e.ph))*.045*b-.015,E.ty+=M*.1*b,!e.armsBusy&&!yb.has(e.act)&&(E.R=[-M*w*.9,-.1,-.35-b*.8],E.L=[M*w*.9,.1,-.35-b*.8])}else{let M=Jt(y*1.6)*.012;E.tx+=M,E.R[0]+=M,E.L[0]+=M,E.bz+=Jt(y*.55+e.ph*0)*.008}if(e.look!=null){let M=e.look-e.yaw;M=Math.atan2(Jt(M),An(M)),E.hy+=Ft(M,-1,1)*.8,E.ty+=Ft(M,-1,1)*.16}e.lookY!=null&&(E.hx+=e.lookY),e.nod&&(E.hx+=Jt(y*7)*.12*e.nod);let I=1-Math.exp(-(e.snap||9)*v);for(let M of["y","bx","bz","tx","ty","tz","hx","hy","hz"])x[M]+=(E[M]-x[M])*I;for(let M of["R","L","tR","tL"])for(let w=0;w<x[M].length;w++)x[M][w]+=(E[M][w]-x[M][w])*(_&&M[0]==="t"?1:I);s.position.y=x.y,s.rotation.set(x.bx,0,x.bz),h.rotation.set(x.tx,x.ty,x.tz),u.rotation.set(x.hx,x.hy,x.hz);for(let[M,w]of[[0,"R"],[1,"L"]]){g[M].rotation.set(x[w][0],0,x[w][1]),g[M].fore.rotation.x=x[w][2];let L=x["t"+w],O=t.long&&!_b.has(e.act)?.55:1;a[M].rotation.x=-L[0]*O,a[M].shin.rotation.x=L[1]*O}if(c.scale.z=1+Math.abs(x.tR[0]-x.tL[0])*.42+Math.max(0,x.tR[0],x.tL[0])*(t.long?.3:.55),c.position.z=Math.max(0,x.tR[0],x.tL[0])*.07,e.capeM&&(e.capeM.rotation.x=b*.55+Jt(y*1.7)*.03,e.capeM.scale.x=1+b*.1),e.eyes){e.blink-=v,e.blink<0&&(e.blink=1.6+Math.random()*3.4);let M=Zm[e.mood]||Zm.calm;e.eyes.scale.y=e.blink<.11?.12:xn(e.eyes.scale.y,M.eye,10,v),e.brows.forEach((L,O)=>{L.rotation.z=xn(L.rotation.z,(O?1:-1)*M.brow,8,v),L.position.y=xn(L.position.y,.121+M.up,8,v)});let w=e.talking?.5+Math.abs(Jt(y*11))*Math.abs(Jt(y*4.3+1))*2:M.open;e.mouth.scale.y=xn(e.mouth.scale.y,w,18,v),e.mouth.scale.x=xn(e.mouth.scale.x,M.wide,10,v)}},e.g.updateMatrixWorld(!0),vb(e),e.hold=(v,y=0,_=rn)=>{let b=v.isObject3D?v:oe(v,_);return g[y].hand.add(b),b},e.place=(v,y,_=0,b)=>(e.x=v,e.z=y,e.yaw=_,b!=null&&(e.y=b),e.path=null,e.sp=0,i.position.set(v,e.y,y),i.rotation.y=_,e),e}var Jm=new Ps;Jm.mask=0;function vb(n){let t=[],e={position:[],normal:[],color:[],aux:[]},i=[],s=!1;n.g.traverse(c=>{if(!c.isMesh)return;let h=Ym(c.geometry,1),f=t.length;t.push(c);for(let u in e){let d=h.attributes[u].array,g=e[u];for(let x=0;x<d.length;x++)g.push(d[x])}for(let u=h.attributes.position.count;u--;)i.push(f,0,0,0);c.customDepthMaterial&&(s=!0),h.dispose(),c.layers=Jm,c.castShadow=!1});let r=new sn,o=i.length/4;for(let c in e)r.setAttribute(c,new ye(e[c],c==="aux"?4:3));r.setAttribute("skinIndex",new ir(i,4));let a=new Float32Array(o*4);for(let c=0;c<o;c++)a[c*4]=1;r.setAttribute("skinWeight",new cn(a,4));let l=new oa(r,Gi);l.castShadow=l.receiveShadow=!0,l.bind(new aa(t,t.map(()=>new ae)),new ae),l.boundingSphere=new xi(new N(0,1,0),1.7),l.boundingBox=new Li(new N(-1,0,-1),new N(1,2.2,1)),s&&(l.customDepthMaterial=Qc),n.g.add(l),n.skin=l}var Zm={calm:{brow:0,up:0,eye:1,open:.45,wide:1},worry:{brow:.38,up:.006,eye:1.1,open:.5,wide:.85},angry:{brow:-.45,up:-.007,eye:.82,open:.5,wide:1.1},scared:{brow:.42,up:.014,eye:1.35,open:1.3,wide:.8},sad:{brow:.5,up:0,eye:.75,open:.35,wide:.8},happy:{brow:.08,up:.01,eye:.85,open:.9,wide:1.45},sly:{brow:-.18,up:.004,eye:.62,open:.35,wide:1.25}},_b=new Set(["sit","kneel","dig","burn","lie"]),yb=new Set(["bound","carry","cheerwalk","torch","spear","pull","cross"]),$m={idle(){},talk(n,t){n.R=[-.62+.28*Jt(t*2.9),-.18-.1*Jt(t*1.7),-1.15+.35*Jt(t*2.3)],n.L=[-.32+.16*Jt(t*2.4+1),.14,-.95+.2*Jt(t*1.9)],n.hx+=.05*Jt(t*2.6),n.hz+=.05*Jt(t*1.3)},point(n,t){n.R=[-1.52,-.1,-.06],n.L=[-.1,.1,-.3],n.hx=-.03},pointUp(n){n.R=[-2,-.12,-.1]},cheer(n,t,e){let i=t*6.5;n.R=[-2.75+.22*Jt(i),-.22,-.35],n.L=[-2.75+.22*Jt(i+.6),.22,-.35],n.y=Math.max(0,Jt(i))*.07,n.hx=-.16},wave(n,t){n.R=[-2.6,-.35+.25*Jt(t*8),-.3]},bound(n,t){n.R=[-.42,.3,-.8],n.L=[-.42,-.3,-.8],n.tx=.16,n.hx=.12,n.ty=.03*Jt(t*13)},tremble(n,t){let e=.035*Jt(t*31);n.R=[-.85+e,.34,-1.75],n.L=[-.85-e,-.34,-1.75],n.tx=.13,n.hz=.06+e,n.ty=e},reach(n,t){let e=.03*Jt(t*29);n.R=[-1.2+e,.05,-.35],n.L=[-1.12-e,-.05,-.45],n.tx=.14,n.hx=-.05},kneel(n){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.18,n.L=[-.75,.02,-.5],n.R=[-.15,-.1,-.4],n.hx=.28},dig(n,t){n.y=-.42,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=.52,n.R=[-1+.22*Jt(t*6),.12*Jt(t*3),-.35],n.L=[-.9,.02,-.3],n.hx=.12},burn(n,t){n.y=-.36,n.tR=[-.1,1.62],n.tL=[1.45,1.42],n.tx=-.05,n.R=[-1,.3,-2+.1*Jt(t*24)],n.L=[-1,-.35,-1.8]},shade(n){n.R=[-1.55,-.62,-2.15],n.L=[-.1,.16,-.5],n.tx=.05,n.hx=-.02},listen(n){n.tx=.22,n.hz=-.28,n.R=[-1.5,-.15,-.9],n.L=[-1.35,.15,-.6],n.bx=.06,n.tL=[.35,.3],n.tR=[-.12,.1]},up(n,t){n.R=[-2.75,-.1,-.2+.05*Jt(t*5)],n.L=[-.3,.1,-.6],n.hx=-.55,n.tx=-.06},aim(n){n.R=[.55,-.35,-1.75],n.L=[-1.45,.1,-.05],n.ty=-.55,n.hy=.5,n.tL=[.35,.1],n.tR=[-.3,.15],n.tx=-.1},throwR(n){n.R=[-1.9,-.1,-.1],n.L=[.3,.15,-.4],n.ty=.4,n.tx=.28,n.tL=[.5,.35],n.tR=[-.45,.1]},pull(n,t,e){n.bx=-.16,n.R=[-1.15,.1,-.3],n.L=[-1,-.1,-.45],n.tx=-.12},drag(n,t){n.bx=.42,n.R=[.5,-.05,-.4],n.L=[.35,.05,-.5],n.hx=-.2},cross(n){n.R=[-.78,.5,-1.55],n.L=[-.82,-.46,-1.5],n.hx=.02},shrug(n,t){n.R=[-.35,-.3,-1.55],n.L=[-.35,.3,-1.55],n.hz=.12,n.y=0},down(n){n.hx=.48,n.tx=.14,n.R=[-.1,.02,-.2],n.L=[-.1,-.02,-.2]},away(n){n.hx=.3,n.tx=.1},fear(n,t){n.R=[-1.5,.2,-1.7+.06*Jt(t*20)],n.L=[-1.6,-.2,-1.6],n.tx=-.22,n.bx=-.06,n.tR=[-.3,.25],n.hx=-.05},carry(n){n.R=[-2.85,-.32,-.55],n.L=[-2.85,.32,-.55]},torch(n,t){n.R=[-1.05,-.12,-1.05+.03*Jt(t*3)]},torchUp(n,t){n.R=[-2.3,-.14,-.35+.04*Jt(t*4)],n.hx=-.1},spear(n){n.R=[-.55,-.16,-1.35]},guard(n){n.R=[-1.2,-.05,-.75],n.L=[-.6,.1,-1.1],n.tL=[.28,.28],n.tR=[-.28,.2],n.tx=.12},sit(n){n.y=-.4,n.tR=[1.5,1.45],n.tL=[1.42,1.5],n.R=[-.55,0,-.55],n.L=[-.55,0,-.6]},scepter(n){n.R=[-.75,-.28,-1.2]},axe(n,t){let e=t*1.25%1,i=e<.55?e/.55:1-(e-.55)/.45*1,s=e<.55?-2.9*i:-2.9+2.2*((e-.55)/.45);n.R=[s,.12,-.4],n.L=[s,-.12,-.5],n.tx=e<.55?-.15:.3},climb(n,t){let e=Jt(t*5);n.R=[-2.6+e*.35,.08,-.5],n.L=[-2.6-e*.35,-.08,-.5],n.tR=[.5+e*.3,.9],n.tL=[.5-e*.3,.9]},lie(n){n.bx=-1.45,n.y=-.72,n.R=[-.4,-.5,-.3],n.L=[-.2,.6,-.3]},writhe(n,t){n.R=[-2.3+.4*Jt(t*4),-.55,-.7],n.L=[-2.2+.4*Jt(t*4.7),.55,-.8],n.tx=-.22+.1*Jt(t*3),n.tz=.15*Jt(t*3.4),n.hx=-.35},ear(n){n.R=[-1.9,-.35,-2.2],n.tx=.2,n.hz=-.2}};var vt=window.STRAIT,ft=vt.ui,Mt=window.SND,pt=n=>document.querySelector(n),ge=(n,t=!0)=>{pt(n).hidden=!t},Qt=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ae=(n,t)=>String(n??"").replace(/\{(\w+)\}/g,(e,i)=>t&&i in t?t[i]:e),De=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),e!=null&&(s.innerHTML=e),i&&(s.onclick=i),s},Km=matchMedia("(prefers-reduced-motion: reduce)").matches,wi=()=>innerWidth<760,Uo=[],Be=n=>{let t={f:n};return Uo.push(t),()=>{Uo=Uo.filter(e=>e!==t)}},jm=n=>{for(let t of[...Uo])Uo.includes(t)&&t.f(n)},Qm=()=>{Uo=[]},Ke=n=>new Promise(t=>{let e=0,i=Be(s=>{e+=s,e>=n&&(i(),t())})}),bb=n=>n*n*(3-2*n),qe=(n,t,e=bb)=>new Promise(i=>{let s=0,r=Be(o=>{s=Math.min(1,s+o/n),t(e(s)),s>=1&&(r(),i())})});function qt(n,t){let e=n&&vt.guide[n],i=pt("#guide");i.hidden=!e,e&&(pt("#g-do").textContent=Ae(e.do,t),pt("#g-why").textContent=Ae(e.why,t),i.classList.remove("new"),i.offsetWidth,i.classList.add("new"))}var zf={},qa=null,Za=null;function Vf(){if(Za)return Za(),!0;if(qa){let n=qa;return qa=null,Mt.tick(),n(),!0}return!pt("#act").hidden&&!pt("#act").disabled?(pt("#act").click(),!0):!1}async function xe(n){let t=pt("#say");t.hidden=!1,document.body.classList.add("talking");for(let[e,i]of n){t.dataset.who=e,pt("#who").textContent=vt.cast[e];let s=pt("#face"),r=zf[e];s.hidden=!r,r&&s.getContext("2d").drawImage(r,0,0,s.width,s.height),t.classList.remove("ready"),ot.speak?.(e);let o=pt("#text"),a=[...i];o.innerHTML=`<span></span><i>${Qt(i)}</i>`;let l=o.firstChild,c=o.lastChild;await new Promise(h=>{let f=0,u=()=>{d(),Za=null,l.textContent=i,c.textContent="",h()},d=Be(g=>{f+=g*34;let x=Math.min(a.length,Math.floor(f));l.textContent=a.slice(0,x).join(""),c.textContent=a.slice(x).join(""),x>=a.length&&u()});Za=u}),ot.speak?.(null),t.classList.add("ready"),await new Promise(h=>{qa=h})}t.hidden=!0,document.body.classList.remove("talking")}var t0=()=>{Za=qa=null,ge("#say",!1),document.body.classList.remove("talking")},No=(n,t)=>new Promise(e=>{let i=pt("#act");i.hidden=!1,i.disabled=!!t,i.textContent=n,i.onclick=()=>{i.hidden=!0,i.onclick=null,Mt.wood(),e()}});function e0(n){let t=pt("#skip");t.hidden=!n,t.textContent=ft.skip,t.onclick=n?()=>{t.hidden=!0,n()}:null}var Of;function Ti(n,t=1.7){let e=pt("#big");e.textContent=n,e.style.setProperty("--n",n.length),e.hidden=!1,e.style.animation="none",e.offsetWidth,e.style.animation="",Of?.();let i=0;return Of=Be(s=>{(i+=s)>t&&(e.hidden=!0,Of())}),Ke(t)}function wh(n,t){let e=pt("#act");return e.hidden=!1,e.disabled=!1,e.textContent=n,e.onclick=()=>t(e),()=>{e.hidden=!0,e.onclick=null,e.classList.remove("hit")}}var Ya=!1;{let n=pt("#act"),t=()=>{Ya=!1};n.addEventListener("pointerdown",e=>{Ya=!0;try{n.setPointerCapture(e.pointerId)}catch{}});for(let e of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(e,t);n.addEventListener("contextmenu",e=>e.preventDefault())}function n0(n){let t=pt("#act");return t.hidden=!1,t.disabled=!1,t.textContent=n,t.onclick=null,Ya=!1,{on:()=>Ya||on.keys.has(" ")||on.keys.has("Enter"),text:e=>{t.textContent!==e&&(t.textContent=e)},off(){t.hidden=!0,Ya=!1}}}function qi(...n){let t=pt("#tray");return t.replaceChildren(...n),t.hidden=!n.length,t}var Bs=(n,t,e="btn")=>De("button",e,Qt(n),i=>{Mt.wood(),t(i)});function zs(n,t){let e=De("p","mark",Qt(n));document.body.append(e);let i=()=>{let r=t();e.style.left=Ft(r.x,90,innerWidth-90)+"px",e.style.top=Ft(r.y-18,110,innerHeight-20)+"px"};i();let s=Be(i);return Object.assign(()=>{s(),e.remove()},{text(r){e.textContent!==r&&(e.textContent=r)}})}var Bf="〇一二三四五六七八九",li=n=>n<10?Bf[n]:(n<20?"":Bf[Math.floor(n/10)])+"十"+(n%10?Bf[n%10]:"");var Gf=Math.PI/180,{sin:Fo,cos:Ah}=Math,C={t:0,h:142.5,v:0,turn:0,up:1,run:!0,heel:0};function i0(){bm(document.querySelector("#cv"));let n=C.S=ot.S=new sh({fog:36e-5,shadow:24,cloud:.7});ot.look.bloom=.4,ot.look.fadeCol.set("#0a0f12"),n.scene.add(Tf(),Pf()),C.rig=new lh(ot.cam),C.ship=new re,n.scene.add(C.ship),C.J=Sh(),C.ship.add(C.J.g),C.rud=zm(),C.ship.add(C.rud);let t=Vm();t.position.set(0,Ot,8.35),C.ship.add(t),C.comp=Mb(),C.comp.g.position.set(-.18,Ot+.92,8.32),C.ship.add(C.comp.g),C.inc=Tb(),C.inc.g.position.set(.5,Ot+.92,8.32),C.ship.add(C.inc.g),C.lan=Eb(),C.lan.position.set(2,Ot+1.55,7.25),C.ship.add(oe(new be().ink("#5b371f",Y.wood).box(.07,2.05,.07,{x:2.18,y:Ot,z:7.2}).box(.34,.05,.05,{x:2.03,y:Ot+1.92,z:7.2}))),C.ship.add(C.lan),C.cab=new pn,C.cab.rotation.order=C.ship.rotation.order="YXZ",C.world=new re,n.scene.add(C.world);let e={skin:"#b9805a",hair:"#1c1512",queue:!0,band:"#2f4a66",robe:"#4b6478",pants:"#c9bd9f",hem:.66,sleeve:!1,shoes:"#b9805a"};{let i=Ga(210,150,46,3),s=Ga(150,120,30,5),r=Ga(60,46,12,8);i.position.set(215,0,-135),s.position.set(-10,0,245),r.position.set(330,0,40),C.rocks=new re,C.rocks.add(i,s,r),C.rocks.visible=!1,C.world.add(C.rocks)}C.p={h:Ar({...e,hair:"#a59a88",robe:"#6b4a33",pants:"#4a4038",beard:"#a39b8c",beardLen:.8,band:"#26313a",sleeve:!0,old:.5,s:.97,skin:"#a56c48"}),t:Ar({...e,robe:"#8f4a34",band:"#c9b98f",s:.95,skin:"#b0744e"}),y:Ar({...e,long:!0,robe:"#5b7487",sleeve:!0,skull:"#23282c",band:null,skin:"#d9a883",beard:"#2a211c",beardLen:.55}),d:Ar({...e,robe:"#5b6b4a",band:"#7a3a2a",skin:"#a56c48"}),c1:Ar({...e,bare:!0,band:"#9a8a62",lite:!0}),c2:Ar({...e,robe:"#7b6a4c",lite:!0,skin:"#a56c48"})};for(let i of Object.values(C.p))C.ship.add(i.g);return C.bird=Hm(),C.snake=Gm(),C.paper=Wm(),C.fleet=qm(),C.plank=Xm(),C.plank.visible=!1,n.scene.add(C.bird.m,C.snake.g,C.paper.m,C.fleet.g,C.plank),ot.speak=i=>{for(let[s,r]of Object.entries(C.p))r.talking=s===i},n.tries=[()=>{}],Ch(),To(n,8),C}function Ch(){let n=C.p;for(let t of Object.values(n))t.act="idle",t.mood="calm",t.look=null,t.lookY=null,t.sp=0,t.g.visible=!0,t.armsBusy=!1,t.noTalkArms=!1;n.h.place(-1.35,8.5,2.2,Ot),n.t.place(-2.2,3.2,1.2,Vt),n.y.place(1.75,9.1,-2.4,Ot),n.d.place(.66,11.35,-Math.PI/2-.25,Ot),n.d.act="pull",n.d.look=-Math.PI*.8,n.c1.place(1.6,-2.4,-1.2,Vt),n.c2.place(-1.1,-8.9,2.6,Vt),n.t.g.scale.setScalar(n.t.o.s)}function Mb(){let n=new re,t=new be;t.ink("#3a2415",Y.wood).lathe([[.2,0],[.215,.03],[.205,.075],[.17,.078]],26).ink("#d9c48e").lathe([[.17,.072],[.001,.072]],26),n.add(oe(t));let e=new la(wb(256));e.colorSpace=kn,e.anisotropy=8;let i=new Ie(new ha(.168,30).rotateX(-Math.PI/2),new vi({map:e}));return i.position.y=.076,n.add(i),{g:n,f:i}}var Sb="子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬";function wb(n){let t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=n/2;e.fillStyle="#efe0b8",e.fillRect(0,0,n,n),e.translate(i,i),e.strokeStyle="#1d1712",e.lineWidth=2;for(let s of[.97,.68,.3])e.beginPath(),e.arc(0,0,i*s,0,7),e.stroke();e.font=`${n*.085}px Kai,"DFKai-SB",serif`,e.textAlign="center",e.textBaseline="middle";for(let s=0;s<24;s++)e.save(),e.rotate(s*Math.PI/12),e.fillStyle=s%6?"#1d1712":"#a8332a",e.fillText(Sb[s],0,-i*.83),e.restore();return e.strokeStyle="#a8332a",e.lineWidth=5,e.beginPath(),e.moveTo(0,i*.55),e.lineTo(0,0),e.stroke(),e.strokeStyle="#1d1712",e.beginPath(),e.moveTo(0,0),e.lineTo(0,-i*.55),e.stroke(),t}var s0=()=>{let n=new re,t=oe(new be().ink("#c2a35c",Y.wood).tube([[0,0,0],[.02,.5,0],[0,1,0]],[.034,.03,.016],6),rn,{cast:!1}),e=$t(),i=$t(0,1,0);return n.add(t),n.visible=!1,n.aim=(s,r)=>{e.copy(r).sub(s);let o=e.length();n.position.copy(s),n.quaternion.setFromUnitVectors(i,e.multiplyScalar(1/o)),t.scale.set(1,o,1)},n},r0=()=>{let n=oe(new be().ink("#d9c48e").tube([[-3.55,2.62,-7.6],[-3.95,2.1,-7.6],[-4.05,-1.5,-7.5]],.022,5),rn,{cast:!1});return n.visible=!1,n};function Tb(){let n=new re,t=new be;t.ink("#6d4a2a",Y.wood).lathe([[.085,0],[.1,.03],[.095,.1],[.075,.11]],16).ink("#cfc5b0",Y.sand).lathe([[.08,.095],[.001,.1]],16),n.add(oe(t));let e=oe(new be().ink("#7a5a3a").cyl(.006,.006,.34,6));e.position.y=.09;let i=oe(new be().ink("#ff7a3a",0,{glow:2.4}).ball(.011,7,5));return n.add(e,i),{g:n,set(s){e.scale.y=Math.max(.02,s),i.position.y=.09+.34*s}}}function Eb(){let n=new re,t=new be;return t.ink("#f3d9a0",Y.cloth,{glow:.55}).lathe([[.07,-.18],[.12,-.12],[.13,0],[.12,.12],[.07,.18]],14,{smooth:!0}).ink("#5b2a1c").lathe([[.075,-.2],[.075,-.17]],12).lathe([[.075,.17],[.075,.2]],12),n.add(oe(t)),n}var Cr=(n,t,e,i=$t())=>C.cab.localToWorld(i.set(n,t,e)),Yi=(n,t,e,i=$t())=>C.ship.localToWorld(i.set(n,t,e)),Ye=(n,t,e=45,i=0,s={})=>{let r=$t(),o=$t(),a={p:r,l:o,f:e,k:12,...s},l=C.rig.shot(()=>{let c=typeof n=="function"?n():n,h=typeof t=="function"?t():t;return s.w?(r.set(...c),o.set(...h)):(Cr(...c,r),Cr(...h,o)),a},i||.001);return i||C.rig.cut(),l},ko=(n,t)=>{if(!t)return To(C.S,n),Promise.resolve();let e=_r.h,i=((n-e)%24+24)%24;return qe(t,s=>To(C.S,e+i*s),s=>s)},Xf=0,Eh=1,Wf=1.6,ze=(n,t=.5)=>(Xf=n,Wf=1/Math.max(.01,t),new Promise(e=>{let i=0,s=Be(r=>{i+=r,i>=t&&(s(),e())})})),Rh=n=>{Xf=Eh=n},o0=(n,t)=>{vh(n),t!=null&&(pe.rough=t),a0()},a0=()=>{let n=ai(pe.wind,C.h)*Gf;C.J.trim((Math.abs(n)>.15&&Math.sign(Fo(n))||1)*(.3+.42*Math.abs(Ah(n/2))),C.up),C.J.wind(Math.PI-n),zn.u.sailH.value.set(C.up,0)},Ab=n=>{let t=lt.lampC.value;Cr(1.9,Ot+1.5,7.3,Vs),lt.lampP.value[0].set(Vs.x,Vs.y,Vs.z,12),t[0].setRGB(2.6*n,1.55*n,.62*n),C.lamp2?(Cr(...C.lamp2,Vs),lt.lampP.value[1].set(Vs.x,Vs.y,Vs.z,9),t[1].setRGB(2.4*n,1.4*n,.56*n)):t[1].setRGB(0,0,0)},Vs=$t(),Th=$t(),Hf=0;function Ph(n){let t=C.t+=n;if(lt.time.value=t,jm(n),C.run){C.h=(C.h+C.turn*n+360)%360;let u=C.h*Gf;Th.set(Fo(u)*C.v,0,-Ah(u)*C.v),pe.px+=Th.x*n,pe.pz+=Th.z*n}Ef(n,t),C.world.position.set(-pe.px,0,-pe.pz);let e=C.h*Gf,i=Fo(e),s=-Ah(e),r=(u,d)=>Eo(i*u-s*d,s*u+i*d,t),o=r(11,0),a=r(-11,0),l=r(0,-4),c=r(0,4),h=C.steady??1;C.y=xn(C.y||0,(o+a+l+c)/4*.85,3,n),C.pit=xn(C.pit||0,Math.atan((o-a)/22)*.9,2.6,n),C.rol=xn(C.rol||0,Math.atan((l-c)/8)*.55+(C.heel||0),1.8,n),C.ship.position.y=C.y,C.ship.rotation.set(C.pit,-e,-C.rol),C.ship.updateMatrixWorld(!0),C.cab.position.y=C.y*.75*h,C.cab.rotation.set(C.pit*.42*h,-e,-C.rol*.38*h),C.cab.updateMatrixWorld(!0);let f=zn.u;f.ship.value.set(i,s,C.v/2.6,1),f.plank.value=1,C.comp.f.rotation.y=e,(Math.abs(ai(C.h,C._h??999))>1.5||C.up!==C._u)&&(C._h=C.h,C._u=C.up,a0()),(lt.night.value>.02||Hf)&&(Hf=lt.night.value,Ab(Hf*(.92+.08*Fo(t*9)*Fo(t*5.3)))),C.bird.tick(n,t),C.snake.g.userData.yaw=e,C.snake.tick(n,t),C.paper.tick(n,Th),C.fleet.tick(n);for(let u of Object.values(C.p))u.g.visible&&u.tick(n);C.hook?.(n),!C.chart&&(C.S.update(n,t),Eh+=Ft(Xf-Eh,-n*Wf,n*Wf),ot.look.fade=Eh,C.rig.tick(n),Na(C.S))}function l0(){let n=_r.h,t=document.createElement("canvas");To(C.S,9);let e=ot.R.domElement,i=[C.h,C.rig.pos.clone(),C.rig.look.clone(),C.rig.fov];for(let s of["h","t","y","d"]){let r=C.p[s];r.tick(.016),C.ship.updateMatrixWorld(!0);let o=Fo(r.yaw+.25),a=Ah(r.yaw+.25),l=r.y+1.56*r.o.s,c=C.ship.localToWorld($t(r.x+o*1.2,l+.02,r.z+a*1.2)),h=C.ship.localToWorld($t(r.x,l-.02,r.z));ot.cam.position.copy(c),ot.cam.up.set(0,1,0),ot.cam.lookAt(h);let f=ot.cam.aspect;ot.cam.fov=24,ot.cam.updateProjectionMatrix();let u=ot.look.fade;ot.look.fade=0;let d=ot.mute;ot.mute=!1,Na(C.S),ot.mute=d,ot.look.fade=u;let g=Math.min(e.width,e.height),x=document.createElement("canvas");x.width=x.height=200,x.getContext("2d").drawImage(e,(e.width-g)/2,(e.height-g)/2,g,g,0,0,200,200),zf[s]=x}To(C.S,n)}var Ja={};Go(Ja,{H:()=>je,close:()=>gs,dial:()=>Uh,hold:()=>kh,input:()=>Nh,label:()=>$a,name:()=>Rr,open:()=>Pr,steer:()=>Fh,stick:()=>u0});var Dh="子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬",Ih=Math.PI*2,je={on:!1,tgt:null,tol:5,press:0,gust:1,k:1,err:[],t:0},Oo,ci=440;function Cb(){Oo=document.createElement("canvas"),Oo.width=Oo.height=ci;let n=Oo.getContext("2d"),t=ci/2-6;n.translate(ci/2,ci/2);let e=(s,r,o,a)=>{n.beginPath(),n.arc(0,0,s,0,Ih),r&&(n.fillStyle=r,n.fill()),o&&(n.strokeStyle=o,n.lineWidth=a,n.stroke())},i=n.createRadialGradient(0,0,t*.8,0,0,t);i.addColorStop(0,"#6d4527"),i.addColorStop(1,"#2f1a0d"),e(t,i,"#1d1007",4),e(t*.93,"#f0e2ba","#1d1712",3),e(t*.6,"#e4d2a0","#1d1712",2.5),n.textAlign="center",n.textBaseline="middle";for(let s=0;s<24;s++)n.save(),n.rotate(s*Ih/24),n.fillStyle=s%6?"#1d1712":"#a8332a",n.font=`${t*(s%6?.175:.205)}px Kai,"DFKai-SB",serif`,n.fillText(Dh[s],0,-t*.765),n.rotate(Ih/48),n.strokeStyle="#1d1712",n.lineWidth=1.6,n.beginPath(),n.moveTo(0,-t*.6),n.lineTo(0,-t*.93),n.stroke(),n.restore();for(let s=0;s<72;s++)n.save(),n.rotate(s*Ih/72),n.lineWidth=1.2,n.beginPath(),n.moveTo(0,-t*.6),n.lineTo(0,-t*(s%3?.575:.55)),n.stroke(),n.restore();n.fillStyle="#a8332a",n.beginPath(),n.moveTo(0,t*.5),n.lineTo(-t*.045,0),n.lineTo(t*.045,0),n.fill(),n.fillStyle="#1d1712",n.beginPath(),n.moveTo(0,-t*.5),n.lineTo(-t*.045,0),n.lineTo(t*.045,0),n.fill(),e(t*.06,"#d9a441","#1d1712",2)}function Uh(n,t,e){Oo||Cb();let i=pt("#dial"),s=i.getContext("2d"),r=ci/2-6;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,ci,ci),s.translate(ci/2,ci/2),s.rotate(-n*Se),s.drawImage(Oo,-ci/2,-ci/2),t!=null&&(s.save(),s.rotate(t*Se),s.beginPath(),s.arc(0,0,r*.765,-Math.PI/2-7.5*Se,-Math.PI/2+7.5*Se),s.lineWidth=r*.33,s.strokeStyle="#a8332a59",s.stroke(),s.fillStyle="#c22f22",s.beginPath(),s.moveTo(0,-r*.6),s.lineTo(-13,-r*.48),s.lineTo(13,-r*.48),s.fill(),s.restore()),s.setTransform(1,0,0,1,ci/2,ci/2),s.fillStyle="#fff6df",s.strokeStyle="#1d1712",s.lineWidth=3,s.beginPath(),s.moveTo(0,-r*.56),s.lineTo(-15,-r-5),s.lineTo(15,-r-5),s.closePath(),s.fill(),s.stroke()}var Rr=n=>{n=(n%360+360)%360;let t=Math.round(n/7.5);return t%2?Dh[(t-1)/2%24]+Dh[(t+1)/2%24]:Dh[t/2%24]};for(let[n,t]of[["#h-l",-1],["#h-r",1]]){let e=pt(n);e.textContent=t<0?ft.left:ft.right;let i=()=>{je.press=0,e.classList.remove("dn")};e.addEventListener("pointerdown",s=>{e.setPointerCapture(s.pointerId),je.press=t,e.classList.add("dn")});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,i);e.addEventListener("contextmenu",s=>s.preventDefault())}var Nh=()=>Ft(je.press+(So("ArrowRight","d")?1:0)-(So("ArrowLeft","a")?1:0),-1,1),Lh=0,h0=0,qf="";function Fh(n){let t=je.bot?je.bot():Nh(),e=C.t,i=ai(pe.wind+180,C.h);Lh=xn(Lh,t,7,n),C.rud.rotation.y=-Lh*.5;let s=je.gust*pe.rough*(Math.sin(e*.62)*2.4+Math.sin(e*1.37+1)*1.7)+je.gust*Math.sign(i)*.8;C.turn=xn(C.turn,Lh*15*je.k+s,1.7,n),t&&t!==h0&&Mt.creak?.(),h0=t}function Pr(n={}){Object.assign(je,{on:!0,tgt:null,tol:5,gust:1,k:1,press:0,view:null},n),ge("#helm"),pt("#helm").classList.toggle("view",!!n.view),pt("#helm").classList.toggle("bare",!!n.bare),document.body.classList.add("helm"),document.body.classList.toggle("bare",!!n.bare),ge("#stick",!!n.stick),pt("#stick small").textContent=ft.incense,qf=""}function gs(){je.on=!1,je.bot=null,je.press=0,ge("#helm",!1),ge("#line",!1),document.body.classList.remove("helm","bare"),C.turn=0}var u0=n=>{pt("#stick i").style.height=`calc(${Math.max(.03,n)} * 100%)`,C.inc.set(Math.max(.05,n))};function $a(n,t){let e=n+t;if(e===qf)return;qf=e;let i=pt("#h-say");i.textContent=n,i.classList.toggle("ok",!!t)}function kh(n,t,{from:e=1,to:i=0,tol:s=5,onT:r}={}){je.tgt=n,je.tol=s;let o=0,a=!1,l=[];return new Promise(c=>{let h=Be(f=>{Fh(f);let u=ai(C.h,n),d=Math.abs(u)<=s;Uh(C.h,n),$a(d?ft.onIt:u<0?ft.offL:ft.offR,d),d?(o+=f,l.push(u),a||Mt.tick()):o>.5&&(o+=f*.12,l.push(u)),a=d;let g=Math.min(1,o/t);if(u0(ct(e,i,g)),r?.(g),g>=1){h(),je.tgt=null;let x=l.length||1;c({abs:l.reduce((m,p)=>m+Math.abs(p),0)/x,bias:l.reduce((m,p)=>m+p,0)/x})}})})}var zo={};Go(zo,{P:()=>Kt,U:()=>Fi,V:()=>ue,arrow:()=>Bo,close:()=>ki,cut:()=>Lr,dot:()=>Vn,frame:()=>Qa,kmOf:()=>Nb,line:()=>Cn,open:()=>vs,ping:()=>Gs,prep:()=>Vh,px:()=>Pb,ring:()=>tl,ship:()=>_s,st:()=>Wt,tag:()=>hi,tick:()=>$f,unP:()=>Bh});var fn=window.ART,f0=window.L,ZT=window.COAST,Ir=Math.PI*2,xs,d0,K,zh,ja=1,ue={s:400,x:0,y:0,w:1,h:1,t:0},Wt={on:!1,draw:null,tap:null,drag:null,labels:!0,wind:null,flow:null},Fi=()=>innerWidth>=1700?1.32:wi()?.82:1,Vh=()=>d0||(d0=fn.baseMap(Ft(Math.max(innerWidth,innerHeight*1.2)*.52*Math.min(devicePixelRatio||1,1.5),420,820)));function Rb(){xs=f0.map("map",{zoomSnap:0,zoomControl:!1,attributionControl:!1,dragging:!1,scrollWheelZoom:!1,doubleClickZoom:!1,boxZoom:!1,keyboard:!1,touchZoom:!1,tapHold:!1,minZoom:5,maxZoom:12,fadeAnimation:!1}).setView([23.7,119.2],8);let n=fn.BOUNDS,t=f0.ImageOverlay.extend({_initImage(){this._image=this._url,this._image.classList.add("leaflet-image-layer"),this._image.style.pointerEvents="none"}});new t(Vh(),[[n.s,n.w],[n.n,n.e]]).addTo(xs),zh=pt("#ink"),K=zh.getContext("2d"),addEventListener("resize",m0);let e=pt("#map"),i=null,s=r=>{let o=e.getBoundingClientRect();return[r.clientX-o.left,r.clientY-o.top]};e.addEventListener("pointerdown",r=>{i=s(r),Wt.moved=0;try{e.setPointerCapture(r.pointerId)}catch{}Wt.drag?.(Bh(...i),i,1)}),e.addEventListener("pointermove",r=>{let o=s(r);Wt.hover=o,i&&(Wt.moved=Math.max(Wt.moved,Math.hypot(o[0]-i[0],o[1]-i[1])),Wt.drag?.(Bh(...o),o,0))}),e.addEventListener("pointerup",r=>{let o=s(r);i&&Wt.moved<12&&Wt.tap?.(Bh(...o),o),i=null}),e.addEventListener("pointercancel",()=>{i=null})}function m0(){xs&&(ja=Math.min(devicePixelRatio||1,1.5),zh.width=innerWidth*ja,zh.height=innerHeight*ja,xs.invalidateSize({animate:!1}),Wt.fit?.())}var Zf=()=>{let n=xs.getCenter(),t=xs.getZoom();ue.s=256*2**t/360,ue.x=n.lng,ue.y=fn.my(n.lat),ue.w=innerWidth,ue.h=innerHeight},Kt=n=>[(n[1]-ue.x)*ue.s+ue.w/2,(ue.y-fn.my(n[0]))*ue.s+ue.h/2],Bh=(n,t)=>{let e=ue.y-(t-ue.h/2)/ue.s;return[Math.atan(Math.exp(e*Se))*360/Math.PI-90,(n-ue.w/2)/ue.s+ue.x]},Pb=n=>n*ue.s/60/Math.cos(23.6*Se);function Qa(n,t={}){Wt.fit=()=>Qa(n,{...t,now:1});let e=wi(),i=t.top??(e?210:70),s=t.bot??(e?150:130),r=t.l??(e?40:innerWidth>=1e3?Math.min(560,innerWidth*.36):60),o=t.r??(e?40:90),a=1e9,l=-1e9,c=1e9,h=-1e9;for(let b of n)a=Math.min(a,b[1]),l=Math.max(l,b[1]),c=Math.min(c,fn.my(b[0])),h=Math.max(h,fn.my(b[0]));let f=innerWidth-r-o,u=innerHeight-i-s,d=fn.BOUNDS,g=Ft(Math.min(f/Math.max(.05,l-a),u/Math.max(.05,h-c)),Math.max(innerWidth/(d.e-d.w),innerHeight/(fn.my(d.n)-fn.my(d.s)))*1.002,t.max||1500),x=Math.log2(g*360/256),m=innerWidth/2/g,p=innerHeight/2/g,v=Ft((a+l)/2-(r-o)/2/g,d.w+m,d.e-m),y=Ft((c+h)/2+(i-s)/2/g,fn.my(d.s)+p,fn.my(d.n)-p),_=[Math.atan(Math.exp(y*Se))*360/Math.PI-90,v];t.now||Km||window.__skip?xs.setView(_,x,{animate:!1}):xs.flyTo(_,x,{duration:t.t||1.2,easeLinearity:.3}),t.now&&Zf()}function vs(n,t={}){ge("#chart"),xs||Rb(),m0(),Wt.on=C.chart=!0,document.body.classList.add("chart"),Object.assign(Wt,{draw:null,tap:null,drag:null,wind:null,flow:null}),ue.t=0,Qa(n,{now:1,...t}),Zf()}function ki(){Wt.on=C.chart=!1,Wt.fit=null,Object.assign(Wt,{draw:null,tap:null,drag:null,wind:null,flow:null}),ge("#chart",!1),document.body.classList.remove("chart")}var Oh={};function Ib(n,t){let e=Fi(),i=n+t+e;if(Oh[i])return Oh[i];let s=Math.round(({port:25,portH:25,isle:20,sea:34,red:24}[t]||20)*e),r=fn.FONT;if(t==="portH"){let g=fn.mk(2,2).getContext("2d");g.font=`${s}px ${r}`;let x=g.measureText(n).width+s*.6,m=s*1.55,p=fn.mk(Math.ceil(x*2),Math.ceil(m*2)),v=p.getContext("2d");return v.scale(2,2),v.fillStyle="#f3e7c3",v.fillRect(1,1,x-2,m-2),v.strokeStyle="#a8332a",v.lineWidth=2.4,v.strokeRect(1.5,1.5,x-3,m-3),v.font=`${s}px ${r}`,v.fillStyle="#1d1712",v.textAlign="center",v.textBaseline="middle",v.fillText(n,x/2,m/2+1),Oh[i]={c:p,w:x,h:m}}let o=[...n].length,a=t==="sea"||t==="red",l=s*(a?1.5:1.04),c=a?8:s*.3,h=s+c*2,f=l*o+c*2,u=fn.mk(Math.ceil(h*2),Math.ceil(f*2)),d=u.getContext("2d");return d.scale(2,2),a||(d.fillStyle=t==="port"?"#f3e7c3":"#efe2bbdd",d.fillRect(1,1,h-2,f-2),d.strokeStyle=t==="port"?"#a8332a":"#1d171299",d.lineWidth=t==="port"?2.4:1.2,d.strokeRect(1.5,1.5,h-3,f-3)),d.font=`${s}px ${r}`,d.textAlign="center",d.textBaseline="middle",[...n].forEach((g,x)=>{let m=c+l*(x+.5);a&&(d.strokeStyle=t==="red"?"#4a2a1ccc":"#081318aa",d.lineWidth=4,d.strokeText(g,h/2,m)),d.fillStyle=t==="red"?"#f3d9b8":a?"#e4ecd8":"#1d1712",d.fillText(g,h/2,m)}),Oh[i]={c:u,w:h,h:f}}var Lb=()=>{for(let n of vt.labels){if(ue.s<(n.min||0)||ue.s>(n.max||1e9)||Wt.hide?.includes(n.t))continue;let[t,e]=Kt(n.at),i=Ib(n.t,n.k),s=n.side||0;t<-80||t>ue.w+80||e<-140||e>ue.h+140||(K.globalAlpha=n.k==="sea"?.92:1,K.drawImage(i.c,t+(n.k==="portH"?18:s>0?8:s<0?-8-i.w:-i.w/2),e-i.h/2,i.w,i.h))}K.globalAlpha=1},p0=(n,t)=>{K.beginPath(),n.forEach((e,i)=>{let s=t.px?e:Kt(e);i?K.lineTo(...s):K.moveTo(...s)})},Cn=(n,t,e,i={})=>{if(n.length<2)return;let s=Fi();K.lineJoin=K.lineCap="round",K.setLineDash([]),i.under!==0&&(K.strokeStyle=i.under||"#f6ecd0cc",K.lineWidth=(e+4)*s,p0(n,i),K.stroke()),K.setLineDash((i.dash||[]).map(r=>r*s)),K.strokeStyle=t,K.lineWidth=e*s,p0(n,i),K.stroke(),K.setLineDash([])},Lr=(n,t)=>{if(t>=1)return n;let e=(n.length-1)*Ft(t,0,1),i=Math.floor(e),s=e-i,r=n.slice(0,i+1);return s&&n[i+1]&&r.push([ct(n[i][0],n[i+1][0],s),ct(n[i][1],n[i+1][1],s)]),r},Bo=(n,t,e,i)=>{let s=Fi(),r=t[0]-n[0],o=t[1]-n[1],a=Math.hypot(r,o);if(a<5)return;let l=r/a,c=o/a,h=Math.min(a*.5,13*s+i),f=[t[0]-l*h*.7,t[1]-c*h*.7];for(let[u,d]of[["#f6ecd0dd",4],[e,0]]){K.strokeStyle=K.fillStyle=u,K.lineWidth=(i+d)*s,K.lineCap="round",K.beginPath(),K.moveTo(...n),K.lineTo(...f),K.stroke(),K.beginPath();let g=h+d*.7*s,x=h*.5+d*.6*s,m=t[0]+l*d*.5,p=t[1]+c*d*.5;K.moveTo(m,p),K.lineTo(m-l*g-c*x,p-c*g+l*x),K.lineTo(m-l*g*.75,p-c*g*.75),K.lineTo(m-l*g+c*x,p-c*g-l*x),K.closePath(),K.fill()}},Vn=(n,t,e,i)=>{K.beginPath(),K.arc(n[0],n[1],t*Fi(),0,Ir),K.fillStyle=e,K.fill(),i&&(K.strokeStyle=i,K.lineWidth=1.8*Fi(),K.stroke())},Gs=(n,t=15,e="#a8332a")=>{let i=ue.t*.7%1,s=Fi();K.strokeStyle=e;for(let[r,o]of[[t,1],[t+22*i,1-i]])K.globalAlpha=o,K.lineWidth=3*s,K.beginPath(),K.arc(n[0],n[1],r*s,0,Ir),K.stroke();K.globalAlpha=1},hi=(n,t,e,i="#1d1712",s=22,r="#f3e7c3f2")=>{let o=s*Fi();K.font=`${o}px ${fn.FONT}`;let a=K.measureText(n).width+o*.9;t=Ft(t,a/2+14,ue.w-a/2-14),e=Ft(e,o+12,ue.h-o-12),K.fillStyle=r,K.strokeStyle=i,K.lineWidth=1.6,K.fillRect(t-a/2,e-o*.74,a,o*1.48),K.strokeRect(t-a/2,e-o*.74,a,o*1.48),K.fillStyle=i,K.textAlign="center",K.textBaseline="middle",K.fillText(n,t,e+1)};function _s(n,t=120,e={}){let[i,s]=e.px?n:Kt(n),r=(wi()?.34:.44)*Fi()*(e.k||1),o=Math.sin(t*Se)>=0;K.save(),K.globalAlpha=e.a??1,K.translate(i,s+Math.sin(ue.t*2.1)*1.6),K.rotate(Math.sin(ue.t*1.6)*.03),K.scale(o?r:-r,r),K.fillStyle="rgba(10,25,28,.28)",K.beginPath(),K.ellipse(0,24,98,10,0,0,Ir),K.fill(),fn.junkC(K,e.slot||"map",{t:ue.t,wind:.7,lamp:0,furl:e.furl??0}),K.restore()}var Hs;function tl(n,t){let e=Fi(),i=(wi()?72:104)*e,[s,r]=Kt(n);if(!Hs||Hs.R!==i){let o=Math.ceil(i*2.1),a=fn.mk(o*2,o*2),l=a.getContext("2d");l.scale(2,2),l.translate(o/2,o/2),l.beginPath(),l.arc(0,0,i,0,Ir),l.arc(0,0,i*.74,0,Ir,!0),l.fillStyle="#efe2bbd8",l.fill(),l.strokeStyle="#1d1712";for(let[c,h]of[[1,2],[.965,.7],[.74,1.3]])l.lineWidth=h,l.beginPath(),l.arc(0,0,i*c,0,Ir),l.stroke();for(let c=0;c<24;c++)l.save(),l.rotate(c*Ir/24),l.font=`${i*.185}px ${fn.FONT}`,l.textAlign="center",l.textBaseline="middle",l.fillStyle=c%6?"#1d1712":"#a8332a",l.fillText(fn.Z24[c],0,-i*.85),l.restore();Hs={c:a,R:i,s:o}}K.drawImage(Hs.c,s-Hs.s/2,r-Hs.s/2,Hs.s,Hs.s),t!=null&&(K.save(),K.translate(s,r),K.rotate(t*Se),K.strokeStyle="#a8332a",K.globalAlpha=.28,K.lineWidth=i*.24,K.beginPath(),K.arc(0,0,i*.87,-Math.PI/2-.13,-Math.PI/2+.13),K.stroke(),K.restore())}var Ka=[],Yf=[],Ei=Math.random;function Db(n,t){let e=(t.from+180)*Se,i=Math.sin(e),s=-Math.cos(e),r=Math.round((wi()?16:34)*(.55+t.power*.7));for(;Ka.length<r;)Ka.push({l:9});Ka.length=Math.min(Ka.length,r);let o=70+170*t.power;K.lineCap="round";for(let a of Ka){a.l+=n/a.d,a.l<1||Object.assign(a,{l:0,d:2.2+Ei()*2.6,x:Ei()*ue.w-i*o,y:Ei()*ue.h-s*o,n:70+Ei()*130,w:1.4+Ei()*2.4,ph:Ei()*9,a:.35+Ei()*.5}),a.x+=i*o*n,a.y+=s*o*n;let l=Math.sin(a.l*Math.PI)*a.a,c,h;K.strokeStyle="#fbf3da";for(let f=0;f<=9;f++){let u=f/9,d=-a.n*(1-u),g=Math.sin(a.ph+u*3.6+ue.t*.8)*8,x=a.x+i*d-s*g,m=a.y+s*d+i*g;f&&(K.globalAlpha=l*u,K.lineWidth=a.w*(.35+u*.9),K.beginPath(),K.moveTo(c,h),K.lineTo(x,m),K.stroke()),c=x,h=m}}K.globalAlpha=1}function Ub(n,t){let e=wi()?70:150;for(;Yf.length<e;)Yf.push({l:9,tr:[]});K.lineCap="round";for(let i of Yf){if(i.l+=n/i.d,!(i.l<1)){let r=t.at[Math.floor(Ei()*t.at.length)];Object.assign(i,{p:[r[0]+(Ei()-.5)*(t.w||.5),r[1]+(Ei()-.5)*(t.w||.5)],l:0,d:2.2+Ei()*2.2,tr:[],w:1.4+Ei()*2})}let s=t.v(i.p);i.p=br(i.p,s[0]*n*2.6,s[1]*n*2.6),(i.k=(i.k||0)+n)>.045&&(i.k=0,i.tr.push([...i.p]),i.tr.length>28&&i.tr.shift()),K.strokeStyle="#0f3036";for(let r=4;r<i.tr.length;r+=4){let o=Kt(i.tr[r-4]),a=Kt(i.tr[r]);K.globalAlpha=Math.sin(i.l*Math.PI)*.75*r/i.tr.length,K.lineWidth=i.w*(.4+r/i.tr.length)*Fi(),K.beginPath(),K.moveTo(...o),K.lineTo(...a),K.stroke()}}K.globalAlpha=1}function $f(n){Wt.on&&(ue.t+=n,Zf(),K.setTransform(ja,0,0,ja,0,0),K.clearRect(0,0,ue.w,ue.h),Wt.flow&&Ub(n,Wt.flow),Lb(),Wt.wind&&Db(n,Wt.wind),Wt.draw?.(ue.t,n))}var Nb=(n,t)=>ks(n,t)*1.852;var Lt={},Gh=()=>{for(let n in Lt)delete Lt[n];Object.assign(Lt,{err:2.4,bias:1.2,m1:le.drift,tries:0,stuck:0,needle:null,m2:null})};Gh();function $i(n={}){Ch(),C.p.h.place(-2.55,8.7,2.5,Ot),C.snake.g.visible=C.bird.m.visible=C.plank.visible=C.rocks.visible=!1,C.fleet.clear(),n.at0!==!1&&(ne.S.px=ne.S.pz=0),C.h=n.head??142.5,C.turn=0,C.v=n.v??2,C.up=n.up??.7,C.steady=n.steady??1,C.run=!0,C.hook=null,_r.fog=n.fog??1,En.veil(0),ko(n.h??9),ne.hue(...[].concat(n.hue||"green")),o0(n.wind??225,n.rough??.5),En.place(n.geo||le.from,n.show||[]),C.rud.position.y=0,C.lamp2=null,C.G?.on(!1),Mt.amb?.(.3+(n.rough??.5)*.35,.2+(n.rough??.5)*.3)}var Ws=()=>Ye([-.1,Ot+1.95,5.2],[-.55,Ot+1.08,9.4],42),x0=(n=0,t=52)=>Ye([-2,Ot+3.1,14.2],[-1.9,Ot+1.35,-6],t,n),Fb=(n,t,e)=>()=>Oa(Yi(n,t,e));async function v0(){$i({head:92,h:8.4,v:0,up:0,rough:.28,show:["xiamen","taimu"]}),C.rocks.visible=!0,C.fleet.set(0,{x:95,z:-46,h:128,v:1.5,up:.9}),C.fleet.set(1,{x:150,z:60,h:140,v:1.7,up:1}),C.fleet.set(2,{x:-70,z:-80,h:96,v:.5,up:.3}),C.fleet.set(3,{x:-120,z:60,h:90,v:.2,up:0}),Lt.quick?ze(0,.8):(Ye([-27,7.5,-25],[0,4.6,0],42),ze(0,1.2),Ye([-22,5.5,-20],[0,4.6,0],42,5),await Ke(2.6)),Ws(),await xe(vt.say.a1),await kb(),await Ke(.7),qe(4,t=>{C.v=2.1*t}),Ch(),C.p.h.place(-2.55,8.7,2.5,Ot),x0(),await xe(vt.say.a1b),qt("steer"),Pr({stick:!0});let n=await kh(142.5,15,{from:1,to:0,onT:t=>{t>.5&&!Lt._g1&&(Lt._g1=1,je.gust=1.35)}});delete Lt._g1,gs(),qt(null),Lt.err=n.abs,Lt.bias=n.bias,Mt.bell(),Ws(),await xe(n.abs<2.6?Xs("a1c",{e:n.abs.toFixed(1)}):Xs("a1d",{e:n.abs.toFixed(1)})),await ze(1,.5)}var Xs=(n,t)=>vt.say[n].map(([e,i])=>[e,Ae(i,t)]);async function kb(){let n=C.p;n.c1.place(.85,.35,Math.PI,Vt),n.c2.place(1.15,1.35,Math.PI,Vt),n.t.place(-.05,1,Math.PI,Vt);for(let o of["c1","c2","t"])n[o].act="pull";Ye([-10.5,5.2,-11.5],[0,5.4,-.8],46,1.3),qt("hoist");let t=0,e=0,i=0,s=-1,r=zs(Ae(ft.leaf,{n:li(0)}),Fb(0,4,-1.5));await new Promise(o=>{let l=wh(ft.pull,h=>{let f=Math.abs((i/1.1+.5)%1-.5),u=f<.24;e=Math.min(5,e+(u?.8:.4)),Mt.rope?.(u);for(let d of["c1","c2","t"]){let g=n[d];g.J.bx=-.42,g.J.R[0]=-.5,g.J.L[0]=-.45}h.classList.remove("ok","hit"),h.offsetWidth,h.classList.add("ok")}),c=Be(h=>{i+=h;let f=Math.floor(i/1.1+.02);if(f!==s){s=f,Mt.drum?.();let u=pt("#act");u.classList.remove("hit"),u.offsetWidth,u.classList.add("hit")}t+=Ft(e-t,0,h*1.6),C.up=t/10,r.text(Ae(ft.leaf,{n:li(Math.floor(t+.05))})),t>=4.98&&(c(),l(),r(),C.up=.5,o())})}),Ti(Ae(vt.big.hoist,{n:li(5)})),Mt.gong(),qt(null);for(let o of["c1","c2","t"])n[o].act="idle";await Ke(1)}var _0=n=>.372*n,Zi=-11.7,Jf=12.3,Ob=24,Bb=2.6,zb=n=>n<-10.5?an:n<-10.1?ct(an,Vt,(n+10.5)/.4):n<5?Vt:n<6.95?ct(Vt,Ot,(n-5)/1.95):Ot,Dr=n=>-(n<3?Math.min(1.72,bi(n)-.8):n<4.8?ct(1.72,2.5,(n-3)/1.8):n<7?2.5:ct(2.5,2.1,Math.min(1,(n-7)/3)));async function y0(){$i({h:10.4,v:_0(5),up:.5,rough:.3,hue:"green",geo:[24.2,118.3],show:["taimu"]}),C.fleet.set(0,{x:160,z:210,h:142,v:2.2,up:1}),C.fleet.set(1,{x:260,z:120,h:142,v:2.5,up:1}),Ws(),await ze(0,.6),await xe(vt.say.a2);let n=C.p;n.y.place(2.2,8.9,-2,Ot),n.t.place(Dr(Zi),Zi,-Math.PI/2,an);let t=5,e=0,i=null;for((r=>Ye([-21.5,11.6,.8],[-1.4,1.5,.4],47,r))(1.4),qt("chip");;){e?(qt("sails"),await new Promise(o=>{let a=De("p","leaf"),l=c=>{t=Ft(t+c,3,10),Mt.rope?.(1),a.textContent=Ae(ft.leaf,{n:li(t)}),qe(.8,h=>{C.up=ct(C.up,t/10,h)})};qi(Bs(ft.less,()=>l(-1)),a,Bs(ft.more,()=>l(1)),Bs(ft.redrop,()=>{qi(),o()},"go")),l(0)})):await No(ft.drop),e++;let r=await Vb(t);if(Math.abs(r)<1){Ti(vt.big.ok,2.4),Mt.gong(),Lt.leaf=t;break}Ti(r>0?vt.big.slow:vt.big.fast,1.8),Mt.wood(),await Ke(1.9)}qt(null),await Ke(1.3),C.run=!0,C.plank.visible=!1,Lt.races=e,Kf(),await xe(vt.say.a2q),await ze(1,.4),await Gb(),await ze(1,.3)}var Hh=[],Kf=()=>{for(let n of Hh)n();Hh=[]};async function Vb(n){Kf();let t=C.p.t,e=C.plank,i=_0(n);C.run=!0,qe(.8,g=>{C.v=ct(C.v,i,g)}),t.place(Dr(Zi),Zi,-Math.PI/2,an),t.act="throwR",await Ke(.55),C.v=i;let s=Yi(Dr(Zi)-.3,an+1.5,Zi),r=Yi(-bi(Zi)-1.5,0,Zi),o=$t(),a={x:0,z:0};e.visible=!0,e.rotation.set(0,1,0),Mt.swish?.(),await qe(.6,g=>{o.lerpVectors(s,r,g),o.y+=Math.sin(g*Math.PI)*1.1,e.position.copy(o),e.rotation.x=g*7},g=>g),e.rotation.x=0,Mt.plop?.(),a.x=r.x+ne.S.px,a.z=r.z+ne.S.pz,t.act="idle",t.sp=Bb;let l=Zi,c=0,h=0,f=$t();Hh=[zs(vt.cast.t,()=>Oa(Yi(t.x,t.y+1.9,t.z))),zs(ft.wood,()=>Oa(f.copy(e.position).setY(e.position.y+.3)))],await new Promise(g=>{let x=Be(m=>{c+=m,l=Zi+Ob*Math.min(1,c/9.23),t.x=Dr(l),t.z=l,t.y=zb(l),t.yaw=-.02,t.g.position.set(t.x,t.y,t.z),t.g.rotation.y=Math.atan2(Dr(l+.4)-Dr(l),.4);let p=a.x-ne.S.px,v=a.z-ne.S.pz;e.position.set(p,ne.height(p,v)+.06,v),e.rotation.y+=m*.05,(h+=m)>.5&&(h=0,Mt.step?.()),c>=9.23&&(x(),g())})}),t.sp=0,t.place(Dr(Jf),Jf,-Math.PI/2,Ot),C.run=!1;let u=$t().copy(e.position);C.ship.worldToLocal(u);let d=Jf-u.z;return Kf(),Hh=[zs(Math.abs(d)<1?ft.even:Ae(d>0?ft.short:ft.over,{m:Math.abs(d).toFixed(0)}),()=>Oa(f.copy(e.position).setY(e.position.y+.3)))],Mt.bell(),d}var Hb=(n,t,e,i)=>Array.from({length:i+1},(s,r)=>bn(n,t,e*r));async function Gb(){let n=Hb(le.from,le.deg,le.speed,9),t=0,e=null;vs([le.from,n[9],un]),Wt.hide=["八罩","貓嶼","花嶼"],Wt.draw=i=>{Cn([n[0],n[9]],"#1d1712",2,{dash:[3,8],under:0});for(let r=1;r<10;r++){let[o,a]=Kt(n[r]),l=t>=r;Vn([o,a],l?7:6,l?"#1d1712":"#f6ecd0","#1d1712")}t&&Cn(Lr([n[0],n[7]],t/7),"#1d1712",5);let s=Kt(t?bn(le.from,le.deg,le.speed*t):n[0]);if(_s([s[0]-4,s[1]-30],140,{px:1,k:.8}),e){let r=Kt(n[e]);hi(Ae(ft.count,{n:li(e)}),r[0]+40,r[1]-34)}if(t>=7){let r=Kt(n[7]);Gs(r,14,"#1d1712"),hi(ft.est,r[0]-30,r[1]+42)}},await ze(0,.4),qt("count"),await new Promise(i=>{Wt.tap=(s,r)=>{let o=0,a=38;for(let l=1;l<10;l++){let c=Kt(n[l]),h=Math.hypot(c[0]-r[0],c[1]-r[1]);h<a&&(a=h,o=l)}o&&(Mt.tick(),o===7?(Wt.tap=null,e=null,i()):e=o)}});for(let i=1;i<=7;i++)Ti(Ae(vt.big.tick,{n:li(i)}),.5),Mt.pluck(i),await qe(.42,s=>{t=i-1+s});t=7,qt(null),await xe(vt.say.a2d),ki()}async function b0(){$i({h:.4,v:2.2,up:.7,rough:.5,hue:"green"}),Ws(),await ze(0,.9),await xe(vt.say.a3),await jf("lead",21,60),Ti(vt.big.bottom,2),await Ke(1.4),await xe(vt.say.a3b),x0(1),qt("night"),Pr({stick:!0,gust:1.5});let n=await kh(142.5,14,{onT:t=>ko(ct(.6,5.5,t))});gs(),qt(null),Lt.err=(Lt.err+n.abs)/2,Lt.bias=(Lt.bias+n.bias)/2,Ws(),await xe(vt.say.a3c),await Wb(),await Xb(),await xe([vt.say.a3d[0]]),C.snake.g.visible=!0,Ye([-1.5,5.4,1.5],[-9.5,0,-4.5],44,1.4),await xe(vt.say.a3d.slice(1)),await qb(),Ws(),await xe(vt.say.a3e),await ze(1,.6)}async function Wb(){C.v=1.6;let n=(C.h-24)*Se;ne.hue("green","black",150,Math.sin(n),-Math.cos(n)),await qe(1.2,i=>ko(ct(5.5,7.4,i))),Ye([0,11.5,-21],[4,0,-88],50),qt("line"),await Ke(1.2);let t=null,e={down:null};await new Promise(i=>{e.tap=r=>{let o=ch(hh,$t());if(!o)return s(r);let a=ne.sea.u.front.value,l=(o.x+ne.S.px)*a.x+(o.z+ne.S.pz)*a.y-a.z,c=Math.hypot(o.x,o.z);Math.abs(l)<34+c*.16?(ka(e),t?.(),Mt.gong(),i()):s(r)};let s=r=>{Mt.wood(),t?.();let o=zs(ft.noLine,()=>({x:r.x,y:r.y})),a=0,l=Be(c=>{(a+=c)>2&&(l(),o(),t=null)});t=()=>{l(),o()}};Fa(e)}),qt(null)}async function Xb(){Ye([-24,15,6],[6,0,-34],48,1.8),await qe(1.2,t=>{C.v=ct(1.6,15,t)});let n=ne.sea.u.front.value;await new Promise(t=>{let e=Be(()=>{n.z-ne.S.px*n.x-ne.S.pz*n.y<-70&&(e(),t())})}),qe(1.4,t=>{C.v=ct(15,2.4,t)}),ne.S.rough=.5,qe(4,t=>{ne.S.rough=ct(.5,.85,t)}),await Ke(.6)}async function qb(){qt("paper");let n=C.p;n.h.place(-2.7,8.8,-Math.PI/2,Ot),n.y.place(-2.75,10.4,-Math.PI/2,Ot),n.t.place(-2.6,3,-Math.PI/2,Vt),Ye([-13.5,5.8,1.6],[-2,3.4,8.2],44,1.4),await No(ft.paper);for(let t of["h","y","t"])n[t].act="throwR";Mt.bell(),C.paper.go(Yi(-3.2,Ot+1.5,9.4),$t(-1.6,.4,1.2)),await Ke(1.3);for(let t of["h","y","t"])n[t].act="down";await Ke(2.6);for(let t of["h","y","t"])n[t].act="idle";qt(null)}var el=null;async function jf(n,t,e){let i=C.p.t;i.place(-2.7,-7.6,-Math.PI/2,Vt),i.act="reach",C.lamp2=[-2.2,3.5,-5.9],el||(el=r0(),C.ship.add(el)),el.visible=!0,C.v=.4,Ye([-7.4,3.9,-3.4],[-2.7,1.9,-7.9],44,1.3),qt(n),ge("#gauge");let s=pt("#gauge canvas"),r=s.getContext("2d"),o=0,a=0,l=0,c=0,h=0,f=n0(ft.pay);if(await new Promise(u=>{let d=Be(g=>{l+=g;let x=f.on()||window.__auto;x&&(h=1,o<t&&o<e?(o=Math.min(o+g*(e>60?9:t>e?15:5.2),t,e),Math.floor(o)%2===0&&Mt.rope?.(0),o>=t&&(Mt.plop?.(),C.rig.shake=.06)):a+=g),c=x?0:c+g;let m=o>=t;i.J.R[0]=-1.2+(x&&!m?Math.sin(l*13)*.22:0),g0(r,o,t,e,Math.min(1,a*1.2+(m?.25:0)),l),(m&&(a>.9||c>.35&&h)||o>=e&&!m&&a>.5)&&(d(),u())})}),f.off(),Mt.gong(),o>=t||o>=e){let u=Be(d=>{l+=d,g0(r,o,t,e,1,l)});Ke(2.2).then(()=>{u(),ge("#gauge",!1),el.visible=!1,i.act="idle"})}qt(null)}function g0(n,t,e,i,s,r){let h=4.666666666666667,f=p=>78+p*h;n.clearRect(0,0,260,420),n.fillStyle="#efe2bd",n.fillRect(0,0,260,420);let u=n.createLinearGradient(0,78,0,420);u.addColorStop(0,"#2f7f7c"),u.addColorStop(.35,"#154a52"),u.addColorStop(1,"#07161d"),n.fillStyle=u,n.beginPath(),n.moveTo(0,78);for(let p=0;p<=26;p++)n.lineTo(p*10,78+Math.sin(p*.9+r*2)*2.4);if(n.lineTo(260,420),n.lineTo(0,420),n.fill(),t>=e){n.fillStyle="#c9ad74",n.beginPath(),n.moveTo(0,420);for(let p=0;p<=26;p++)n.lineTo(p*10,f(e)+6+Math.sin(p*.5)*4);n.lineTo(260,420),n.fill()}n.font='20px Kai,"DFKai-SB",serif',n.textBaseline="middle",n.textAlign="right";for(let p=10;p<=60;p+=10)n.fillStyle=t>=e&&p>e?"#6b5533":"#dfe8dc",n.fillText(Ae(ft.zhang,{n:li(p)}),250,f(p)),n.fillRect(0,f(p)-1,14,2);n.save(),n.translate(118,81),n.scale(.42,.42),window.ART.junkC(n,"map",{t:r,wind:.6,lamp:0,furl:0}),n.restore();let d=74,g=f(t);n.strokeStyle="#f0dfae",n.lineWidth=3,n.beginPath(),n.moveTo(d,62),s>0?n.bezierCurveTo(d+26*s,ct(78,g,.3),d-30*s,ct(78,g,.7),d,g):n.lineTo(d,g),n.stroke(),n.fillStyle="#2b2622",n.strokeStyle="#f0dfae",n.lineWidth=1.5,n.beginPath(),n.moveTo(d,g-6),n.lineTo(d+8,g+10),n.lineTo(d-8,g+10),n.closePath(),n.fill(),n.stroke();let x=Ae(ft.zhang,{n:li(Math.floor(t))});n.font='30px Kai,"DFKai-SB",serif',n.textAlign="left";let m=n.measureText(x).width;n.fillStyle="#f6ecd0",n.fillRect(d+18,Ft(g,104,394)-21,m+18,42),n.fillStyle="#a8332a",n.fillText(x,d+27,Ft(g,104,394)+1),n.strokeStyle="#1d1712",n.lineWidth=6,n.strokeRect(3,3,254,414)}var{sin:qs,cos:Vo,abs:M0,max:S0,min:Yb,exp:w0,pow:T0,hypot:_E}=Math,Ai=n=>34*qs((n-40)*.0098)*Me(30,170,n)*Me(700,560,n)+14*qs(n*.021)*Me(90,200,n)*Me(660,520,n),Wh=n=>ct(46,21,Me(20,170,n))+34*Me(560,690,n);var Ur=330,Ji=(n,t)=>{let e=Ai(n),i=Wh(n),s=(M0(t-e)-i)/15,r=en(n*.014+5,t*.014)-.5,o=en(n*.05,t*.05+9)-.5,a=-9+5.4*Me(-40,200,n)-2.2*Me(600,740,n),l=1.05*w0(-T0((n-Ur)/34,2)),c=Yb(a+l,-2.4),h=ct(-1.55,1.7,Me(120,330,n))+r*2.7+o*.6-2.6*Me(520,720,n)+1.7*w0(-T0((M0(t-e)-i-42)/30,2))*Me(110,210,n)*Me(640,540,n);return h=ct(-9+r*2,h,Me(-70,130,n+r*90)),ct(c+o*.35,h,Me(-.55,1.1,s))},Kn={x0:-160,z0:-330,w:1120,d:660};function E0(){let n=new re,t=new be;vr(77);let e={g:n,tide:-.9};{let h=new Float32Array(86784);for(let d=0;d<226;d++)for(let g=0;g<384;g++)h[d*384+g]=Ji(Kn.x0+(g+.5)/384*Kn.w,Kn.z0+(d+.5)/226*Kn.d);let f=new Uint16Array(384*226);for(let d=0;d<h.length;d++)f[d]=ea.toHalfFloat(h[d]);let u=new ni(f,384,226,hr,Ui);u.magFilter=u.minFilter=hn,u.needsUpdate=!0,e.tex=u}{let l=new ht,c=new ht;t.grid(Kn.w,Kn.d,224,132,(h,f)=>Ji(h,f)+S0(0,Ji(h,f)-1.3)*(en(h*.06,f*.06+3)-.3)*1.1,{x:Kn.x0+Kn.w/2,z:Kn.z0+Kn.d/2,smooth:!0,colf:(h,f,u)=>u<-1.7?null:"#cbbd98",vcf:h=>{let f=en(h.x*.021,h.z*.021+4),u=Me(.9,-.4,h.y);return l.set("#cfc4a4").lerp(c.set("#b5a781"),Me(.35,.65,f)*.7).lerp(c.set("#8f9160"),Me(1.6,2.7,h.y)*Me(.42,.62,en(h.x*.03+9,h.z*.03))*.75).lerp(c.set("#9b8658"),u*.75),l}})}let i=oe(t,rn);i.castShadow=!1,n.add(i);let s=new be,r=(l,c,h)=>{let f=Ji(l,c);if(!(f<1.25))for(let u=0;u<6;u++){let d=Fe()*6.28,g=Fe(.5,1.2)*h;s.ink(["#7f8d4e","#93995a","#6d7f48"][u%3],Y.leaf,{wind:.1}).tri([l+Vo(d)*.1,f,c+qs(d)*.1],[l+Vo(d)*.55,f,c+qs(d)*.55],[l+Vo(d)*.7,f+g,c+qs(d)*.7]).tri([l+Vo(d)*.55,f,c+qs(d)*.55],[l+Vo(d)*.1,f,c+qs(d)*.1],[l+Vo(d)*.7,f+g,c+qs(d)*.7])}};for(let l=0,c=0;l<9e3&&c<2600;l++){let h=Fe(150,640),f=Fe(-210,240);Ji(h,f)<1.35||en(h*.03+9,f*.03)<.47||(c++,r(h,f,Fe(.7,1.6)))}e.flags=[];for(let l of[40,125,205,285,365,445,530,610])for(let c of[-1,1]){let h=Ai(l)+c*(Wh(l)-1.5),f=Ji(l,h);s.ink("#a98d4e",Y.wood).tube([[l,f-1,h],[l+.1,f+5,h+.1],[l+.35,8.4,h+.2]],[.11,.09,.055],6),e.flags.push([l,h,c]);let u=c<0?"#17181a":"#ffffff",d=new be;d.ink(u,Y.cloth,{vary:.02,glow:c<0?0:.75});for(let x=0;x<6;x++){let m=x/6,p=(x+1)/6,v=y=>1.9*(1-y*.55);d.quad([0,-v(m)/2,m*3.3],[0,-v(p)/2,p*3.3],[0,v(p)/2,p*3.3],[0,v(m)/2,m*3.3],null,[m*.5,p*.5,p*.5,m*.5])}let g=oe(d,Gi,{wind:!0});g.position.set(l+.35,7.4,h+.2),g.rotation.y=2.4,n.add(g)}{let c=Ai(14)-24,h=Ji(14,c);s.ink("#7a5a34",Y.wood).box(.34,10,.34,{x:14,y:h,z:c}),e.gauge=[14,c]}for(let[l,c,h]of[[250,92,.4],[262,98,1.1],[402,-96,2]]){let f=S0(Ji(l,c),.4);s.at(l,f,c,h);for(let u=0;u<9;u++)s.ink(u%2?"#b9a05c":"#a88f4e",Y.wood).tube([[-3,.15,u*.24-1],[2.4,.15,u*.24-1],[3.4,.5,u*.24-1]],.11,6);s.ink("#6b4a2a",Y.wood).box(.1,2.6,.1,{x:.4,y:.2}).end()}for(let[l,c,h,f]of[[318,118,.3,1],[336,128,1.4,.9],[470,-118,2.4,1],[488,-128,.8,.85]]){let u=Ji(l,c)-.1;u<.5||s.at(l,u,c,h,0,0,f).ink("#b9955a",Y.thatch).box(4.4,1.9,3.4,{y:0}).ink("#8d7142",Y.thatch).prism([[-3.1,1.7],[3.1,1.7],[0,3.9]],4.6).ink("#3a2a1a").box(.9,1.5,.1,{y:0,z:1.72}).end()}n.add(oe(s,rn,{wind:!0}));let o=new be;for(let l=0;l<190;l++){let c=Fe(-1500,1500),h=2300+Fe(-120,160),f=Fe(14,30);o.ink(["#4a6a48","#577750","#40604a"][l%3],Y.leaf).ball(f,7,5,{x:h,y:f*.35,z:c,sy:.8})}o.ink("#8a9a64").box(420,6,3400,{x:2460,y:-2});for(let l=0;l<34;l++){let c=120+Fe(-260,260),h=2230+Fe(-20,60);o.ink("#d9c7a4",Y.plain).box(18,9,14,{x:h,y:4,z:c}).ink("#9a4c38").box(21,6,17,{x:h,y:13,z:c,tx:7,tz:1})}o.ink("#b4563e",Y.brick).box(44,26,40,{x:2225,y:4,z:60}).ink("#7a3a2a").box(50,14,46,{x:2225,y:30,z:60,tx:17,tz:4});let a=oe(o,rn);return a.castShadow=!1,n.add(a),n.visible=!1,e.on=l=>{n.visible=l;let c=zn.u;c.bedOn.value=l?1:0,l&&(c.bed.value=e.tex,c.bedR.value.set(Kn.x0,Kn.z0,1/Kn.w,1/Kn.d))},e.tick=()=>{n.visible&&(n.position.set(-pe.px,-e.tide,-pe.pz),zn.u.tide.value=e.tide)},e.depth=(l,c)=>e.tide-Ji(l,c),e}var{max:Zb,min:td,abs:Ki,sin:il,cos:P0,hypot:I0,round:ui}=Math,Ys="#1d1712",Hn="#c22f22",Xh=(n,t)=>ks(n,t)*yr,qh=n=>n.toFixed(1),Yh=["huayu","maoyu","xiyu"];async function L0(){$i({h:9.4,v:1.6,up:.8,rough:.45,hue:"deep",geo:Nn,show:[...Yh,"wangan","cimei"],fog:.7}),En.veil(1),Ws(),await ze(0,.7),await xe(vt.say.a4),await $b(),C.bird.m.visible=!0,Object.assign(C.bird,{mode:"go",dir:Wi(Nn,En.PLACES.huayu.at)*Se}),C.bird.c.set(0,24,0),await xe(vt.say.a4b);let n=[],t=C.h,e=!0;for(;n.length<2;){let i=await Jb(t,n.map(s=>s.k),e);e=!1,t=i.yaw,n.push(i),n.length===1&&await xe(vt.say.a4d)}Lt.sight=n,await xe(vt.say.a4e),await ze(1,.5),C.bird.m.visible=!1,await jb(n)}async function $b(){let n=4.2,t=4.2,e=0,i=C.p.t;i.place(-.55,-1.15,Math.PI/2,Vt),i.act="climb",qt("climb"),Ye(()=>[-3.6+il(e)*.12,n+1,3.4],()=>[-.2,n+.5,-4],52,1.3);let s=()=>Ae(ft.high,{h:ui(n),km:ui(3.57*Math.sqrt(n))}),r=zs(s(),()=>({x:innerWidth/2,y:innerHeight*.3}));await new Promise(o=>{let a=wh(ft.climb,()=>{t=td(20.6,t+2.1),Mt.rope?.(1),e+=1.4}),l=Be(c=>{n=xn(n,t,5,c),i.y=n-.9,i.g.position.y=i.y,r.text(s()),En.veil(1-Me(7,18.5,n)),En.place(Nn),n>20.2&&(l(),a(),r(),o())})}),i.g.visible=!1,qt(null)}var A0=(n,t=-.012,e=34,i=0)=>Ye(()=>{let s=Cr(0,21.4,-1.2,$t());return[s.x,s.y,s.z]},()=>{let s=Cr(0,21.4,-1.2,$t()),r=n()*Se,o=typeof t=="function"?t():t;return[s.x+il(r)*100,s.y+o*100,s.z-P0(r)*100]},e,i,{w:1});async function Jb(n,t,e){let i=n,s=0,r=null,o=Object.fromEntries(Yh.map(d=>[d,Wi(Nn,En.PLACES[d].at)])),a=Yh.filter(d=>!t.includes(d));C.steady=.25,A0(()=>i,-.03,34,e?1.2:.6),C.fovT=34,qt(e?"look":"sight"),Pr({view:!0}),ge("#line");let l=!1,c=0,h={down:()=>!0,drag:d=>{i-=d.dx*(ot.cam.fov*ot.cam.aspect)/innerWidth,s=0}};Fa(h),pt("#helm").dataset.y=1;let f=pt("#act");f.hidden=!0;let u=await new Promise(d=>{let g=Be(x=>{c+=x;let m=Nh();window.__aim&&(i+=Ft(ai(o[a[0]],i),-30*x,30*x)),i=(i+m*x*(Ki(ai(i,o[a[0]]))<9?9:26)+360)%360;let p=null,v=9;for(let E of a){let R=Ki(ai(i,o[E]));R<v&&(v=R,p=E)}let y=p?21:34;C.rig.f&&(C.zoom=xn(C.zoom||34,y,2.4,x));let _=C.rig.want();_.f=C.zoom,Uh(i,null);let b=p&&v<1.1;$a(b?ft.onIt:p?ft.aim:Ae(ft.view,{d:ui(i)}),b),p&&!l&&(l=!0,Mt.bird?.(),e&&qt("sight")),f.hidden===!!b&&(f.hidden=!b,f.disabled=!1,f.textContent=ft.mark,b&&Mt.tick()),f.onclick=()=>{g(),f.hidden=!0,f.onclick=null,Mt.wood(),d({k:p,yaw:o[p]})}})});return ka(h),ge("#line",!1),gs(),i=u.yaw,A0(()=>i,-.03,21,.3),e&&await xe(vt.say.a4c),await Kb(u.k),C.steady=1,{...u,deg:o[u.k]}}async function Kb(n){qt("shape"),await new Promise(t=>{qi(...Yh.map(e=>{let i=De("button","shape"),s=De("canvas");s.width=460,s.height=168;let r=En.PLACES[e],o=Wi(Nn,r.at),a=ks(Nn,r.at)*Ao,l=En.outline(e,o),c=s.getContext("2d"),h=27/Se;c.fillStyle="#d8e0cc",c.fillRect(0,0,460,168),c.fillStyle="#7fa39a",c.fillRect(0,138,460,30),c.fillStyle="#4b5a46",c.strokeStyle=Ys,c.lineWidth=3,c.beginPath();let f=l.h.length,u=g=>230+(g/(f-1)*2-1)*l.R/a*h,d=230/Math.max(230,l.R/a*h*1.04);return c.moveTo(230+(u(0)-230)*d,138),l.h.forEach((g,x)=>c.lineTo(230+(u(x)-230)*d,138-g*6/a*h*1.35)),c.lineTo(230+(u(f-1)-230)*d,138),c.closePath(),c.fill(),c.stroke(),i.append(s,De("span","",Qt(ft.isle?.[e]||vt.isle[e])),De("small","",Qt(vt.shapeNote[e]))),i.onclick=()=>{e===n?(qi(),t()):(i.classList.add("no"),Mt.wood())},i}))}),Mt.gong(),qt(null),await Ti(vt.isle[n],1.5)}async function jb(n){let t=n.map(g=>En.PLACES[g.k].at),e=n.map((g,x)=>bn(t[x],g.deg+180,ks(t[x],Nn)*1.45)),i=Lt.est||Um,s=0,r=0,o=0,a=0,l=null,c="",h=0,f=0;vs([Nn,i,...t],{max:1100}),Wt.hide=["黑水溝","紅水溝"],await ze(0,.3),Wt.draw=g=>{Cn([f?le.from:bn(le.from,le.deg,le.speed*5),i],Ys,4),Vn(Kt(i),9,Ys,"#f6ecd0");for(let[p,v]of[[0,s],[1,r]])if(v){let y=Kt(t[p]);if(Cn([t[p],[ct(t[p][0],e[p][0],v),ct(t[p][1],e[p][1],v)]],Hn,3.5),Vn(y,6,Hn,"#f6ecd0"),v>=1&&!o){let _=Kt(t[p]),b=Kt(t[1-p]),E=_[1]>b[1]?1:-1;hi(Ae(ft.bearing,{m:vt.isle[n[p].k],d:ui(n[p].deg)}),_[0]+30,_[1]+E*44,Hn,20)}}let x=Kt(Nn),m=Kt(i);if(l&&hi(ft.tapCross,l[0],l[1]-40),h){let p=Lt.bias*Se*7*le.speed,v=bn(i,le.deg+90,p);Cn([bn(le.from,le.deg+Lt.bias,le.speed*5),v],"#6b5a44",3,{dash:[8,7]}),Vn(Kt(v),7,"#6b5a44","#f6ecd0")}if(f)for(let p=0;p<7;p++){let v=p/6,y=td(1,f*3-v*2);if(y<=0)continue;let _=bn(le.from,le.deg,le.speed*(p+1)),b=br(_,le.drift[0]*(p+1)*y,le.drift[1]*(p+1)*y);Bo(Kt(_),Kt(b),Hn,3)}a&&Bo([ct(m[0],x[0],.06),ct(m[1],x[1],.06)],[ct(m[0],x[0],.06+.84*a),ct(m[1],x[1],.06+.84*a)],Hn,6),o&&(_s([x[0],x[1]-26],142,{px:1,k:.8}),Vn(x,10,Hn,"#f6ecd0"),hi(ft.real,x[0]+(wi()?40:130),x[1]+4,Hn),hi(ft.est,m[0]-20,m[1]+40))},await qe(1.2,g=>{s=g}),Mt.snap(),await Ke(.3),await qe(1.2,g=>{r=g}),Mt.snap(),qt("fix"),await new Promise(g=>{Wt.tap=(x,m)=>{let p=Kt(Nn);I0(m[0]-p[0],m[1]-p[1])<34?(Wt.tap=null,l=null,g()):(l=m,Mt.wood())}}),o=1,Mt.gong(),qt(null),await qe(1.1,g=>{a=g});let u=Xh(i,Nn);Ti(Ae(vt.big.off,{km:ui(u)}),2.2),await Ke(2.3),await xe(Xs("a4f",{km:ui(u)})),qt("suspect",{km:ui(u)});let d=new Set;await new Promise(g=>{let x=(p,v)=>async()=>{v.dataset.busy||d.has(p)||(pt("#tray").hidden=!0,qt(null),p==="needle"?(h=1,await xe(Xs("s_needle",{e:qh(Ki(Lt.bias)),k:ui(7*le.speed*yr*il(Ki(Lt.bias)*Se))})),h=0,v.classList.add("no")):p==="chip"?(await xe(vt.say.s_chip),v.classList.add("no")):(Wt.flow={at:Array.from({length:24},(y,_)=>bn(le.from,le.deg,le.speed*(1+_*.27))),w:.5,v:()=>le.drift},Qa([le.from,i,Nn],{max:700}),await qe(2.2,y=>{f=y}),await xe(Xs("s_water",{k:qh(u/7)})),v.classList.add("on")),d.add(p),d.size===3?(qi(),g()):(pt("#tray").hidden=!1,qt("suspect",{km:ui(u)})))},m=(p,v)=>{let y=De("button","sus",Qt(v));return y.dataset.k=p,y.onclick=()=>{Mt.wood(),x(p,y)()},y};qi(m("needle",ft.needle),m("chip",ft.chip),m("water",ft.water))}),Lt.m1=ms(i,Nn).map(g=>g/7),await ze(1,.4),ki()}var D0=(n,t,e)=>{let i=ms(n,Xe),s=[il(t*Se)*Zn.speed+e[0],P0(t*Se)*Zn.speed+e[1]],r=(i[0]*s[0]+i[1]*s[1])/(s[0]**2+s[1]**2),o=bn(n,t,Zn.speed*r);return{n:r,a:o,b:br(o,e[0]*r,e[1]*r),off:0}},ed=n=>Wi(n,Xe),nd=(n,t)=>{let e=ed(n)-30,i=e+60,s=o=>{let a=D0(n,o,t),l=ms(a.b,Xe),c=ms(n,Xe);return l[0]*c[1]-l[1]*c[0]},r=Math.sign(s(e));for(let o=0;o<40;o++){let a=(e+i)/2;Math.sign(s(a))===r?e=a:i=a}return(e+i)/2};async function Qf(n,t,e){let i=t,s=e.dr||null,r=0,o=null,a=e.dr?1:0,l=De("p","leaf"),c=De("p","hint","<span></span>"),h=Bs(ft.turnL,()=>{}),f=Bs(ft.turnR,()=>{}),u=Bs(s?ft.go:ft.attach,()=>o?.(i),"go"),d=0;for(let[v,y]of[[h,-1],[f,1]]){v.addEventListener("pointerdown",_=>{d=y,i+=y*.5;try{v.setPointerCapture(_.pointerId)}catch{}});for(let _ of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(_,()=>{d=0});v.addEventListener("keydown",_=>{(_.key===" "||_.key==="Enter")&&(i+=y,_.preventDefault())})}qi(c,h,l,f,u);let g=()=>{let v=D0(n,i,s||[0,0]),y=Xh(v.b,Xe);return{t:v,k:y,ok:y<(s?2.6:2)}};Wt.drag=v=>{ks(v,n)>2&&(i=Wi(n,v))};let x=!1;Wt.draw=v=>{e.under?.(v);let{t:y,ok:_}=g(),b=Kt(n),E=Kt(Xe);if(Gs(E,15,_?"#2f6f58":Hn),tl(n,i),Cn([n,y.a],Ys,5),s){Bo(Kt(y.a),Kt(y.b),Hn,6);for(let R=1;R<y.n;R++){let I=bn(n,i,Zn.speed*R),M=br(I,s[0]*R,s[1]*R);Bo(Kt(I),Kt(M),"#c22f2299",2.4)}Vn(Kt(y.b),7,Hn,"#f6ecd0")}else{let R=Kt(y.a);Vn(R,7,Ys,"#f6ecd0")}e.over?.(v)},qt(e.guide,e.vars);let m=Be(v=>{let y=Ft(d+(So("ArrowRight")?1:0)-(So("ArrowLeft")?1:0),-1,1);r=y?td(9,Zb(4,Ki(r))+v*6)*y:0,i+=r*v,window.__aim&&(i+=Ft(ai(s?nd(n,s):ed(n),i),-20*v,20*v)),i=Ft((i+360)%360,70,215);let{k:_,ok:b}=g();l.textContent=`${Rr(i)}　${ui(i)}°`,c.firstChild.textContent=b?s?ft.hit:ft.onIt:s?Ae(ft.offBy,{k:ui(_)}):ft.target+"？",c.classList.toggle("ok",b),s||(u.disabled=!b),b&&!x&&Mt.tick(),x=b}),p=await new Promise(v=>{o=v});return m(),qi(),qt(null),Wt.drag=null,p}var Qb=n=>n[1]<119.63?Zn.west:Zn.ditch;async function U0(){Object.assign(Lt,{tries:0});let n=wi()?[[23.62,119.42],[22.7,120.34]]:[[23.6,119.5],[22.76,120.12]],t={top:wi()?280:150,bot:wi()?190:170,max:1300};vs(n,t),Wt.hide=["大嶼","吉貝嶼"];let e=()=>{_s([Kt(un)[0]-8,Kt(un)[1]-32],140,{px:1,k:.8})};Wt.draw=e,await ze(0,.4),await xe(vt.say.a5);let i=ed(un);Lt.straight=i;let s=await Qf(un,112,{guide:"aim",under:e});await xe(vt.say.a5b),Mt.snap(),s=await Qf(un,s,{guide:"slip",dr:Lt.m1,under:e}),Lt.first=s,Mt.gong(),await xe(vt.say.a5c),await ze(1,.4),ki(),$i({head:s,h:22.4,v:1.9,up:.5,rough:.62,hue:"black"}),C.p.t.place(-2.65,1.2,-Math.PI/2,Vt),Ye([-3.4,5.6,5.4],[-7.2,0,-.8],48),await ze(0,.8),await xe(vt.say.a5d),await tM(),await jf("deep",999,60),Ti(vt.big.deep,2.4),await Ke(2.2),await xe(vt.say.a5e),await qe(1.6,g=>ko(22.4+g*8.3)),await ze(1,.5);let o=2.4,a=bn(un,s,Zn.speed*o,[Lt.m1[0]*o,Lt.m1[1]*o]),l=_h(un,s,o,Zn.speed,Qb),c=l.at(-1);Lt.m2=Zn.ditch;let h=["dongji","huiji"].map(g=>En.PLACES[g].at),f=0;vs(n,t),Wt.hide=["大嶼","吉貝嶼"];let u=()=>{Cn([un,a],Ys,3,{dash:[9,7]}),Vn(Kt(a),7,Ys,"#f6ecd0"),Cn(l,"#8a5a3a",3);for(let g of h)Cn([g,[ct(g[0],c[0],f*1.12),ct(g[1],c[1],f*1.12)]],Hn,2.6)},d=()=>{let g=Kt(a),x=Kt(c);hi(ft.planned,g[0]-70,g[1]+28,Ys,18),hi(ft.nowAt,x[0]+74,x[1]-24,Hn,18)};Wt.draw=()=>{u(),f>=1&&(Vn(Kt(c),8,Hn,"#f6ecd0"),d())},await ze(0,.4),await qe(1.3,g=>{f=g}),Mt.snap(),await xe(Xs("a5f",{k:qh(Xh(a,c))}));for(let g=s;;){g=await Qf(c,g,{guide:"again",vars:{km:qh(Ha(Lt.m2)*yr)},dr:Lt.m2,under:u,over:d}),Lt.needle=g,await xe(vt.say.a5g);let x=[];{let b=c;x.push(b);for(let E=0;E<90&&(b=bn(b,g,Zn.speed*.05,Lt.m2.map(R=>R*.05)),x.push(b),!(b[1]>Xe[1]-.004||ks(b,Xe)<.5));E++);}let m=0,p=x;Wt.draw=b=>{u(),Vn(Kt(c),8,Hn,"#f6ecd0"),Gs(Kt(Xe),15);let E=Lr(p,m);Cn(E,Hn,4);let R=Kt(E.at(-1));_s([R[0],R[1]-26],g,{px:1,k:.8})},await qe(3,b=>{m=b});let v=x.at(-1),y=(v[0]-Xe[0])*60*yr,_=Xh(v,Xe);if(_<5)break;Lt.tries++,Mt.scrape(),await xe(Xs("miss",{d:ft.dirs[y>0?0:4],k:ui(_)}))}await ze(1,.5),ki()}async function tM(){qt("glow"),C.p.t.act="guard";let n=0,t=null;await new Promise(e=>{var u;let i=(u=C).pole||(u.pole=s0()),s=$t(),r=$t(),o=$t(),a=$t();i.parent||C.S.scene.add(i),i.visible=!0;let l=0,c=0,h=!1;t=Be(d=>{Yi(-2.75,2.55,.9,s),Yi(-6.6,3.6,-.9,o),l=Ft(l+(h?d*5.5:-d*2.2)),h&&l>=1&&(h=!1,c=1,ne.splash(a.x-ne.S.px,a.z-ne.S.pz,1.1),Mt.splash?.(),++n>=3&&(ka(f),e())),r.set(a.x-ne.S.px,.1,a.z-ne.S.pz).sub(s).clampLength(0,7.5).add(s),i.aim(s,o.lerp(r,l))});let f={tap:d=>{let g=ch(hh,$t());if(!g||h||I0(g.x,g.z)>60)return;let x=Yi(-2.75,0,.9,$t());x.y=0,g.sub(x).clampLength(1.5,6.6).add(x),a.set(g.x+ne.S.px,0,g.z+ne.S.pz),h=!0}};Fa(f)}),qt(null),await Ke(2.2),t(),C.pole.visible=!1,C.p.t.act="idle"}var C0=9,eM=14.5,nl=11.5,nM=n=>C0+(n+.9)/1.4*(eM-C0),R0=n=>{let t=ui(n*2)/2,e=Math.floor(t/10),i=Math.floor(t-e*10);return(e?li(e)+ft.chi[0]:"")+(i||t%1?li(i)+ft.chi[1]:"")+(t%1?li(5):"")};async function N0(){C.G||(C.G=E0(),C.S.scene.add(C.G.g));let n=C.G;$i({head:90,h:9.2,v:0,up:.45,rough:.22,hue:"pale",geo:Xe,show:["yushan"],wind:60}),n.on(!0),n.tide=-.9,ne.S.px=-70,ne.S.pz=Ai(-70),n.tick(),Lt.stuck=0;let t=0,e=1,i=0,s=()=>nM(n.tide),r=x=>{t+=x*e,n.tide=ct(-.9,.5,Me(0,84,t)),n.tick()};C.hook=r;let o=pt("#gauge canvas").getContext("2d"),a=Be(()=>iM(o,s(),C.t));Ye([-30,25,58],[14,-6,-120],46),await ze(0,.9),Ye([-19,15,42],[12,-1,-120],46,5),await xe(vt.say.a6),ge("#gauge"),qt("tide"),t=0,e=5,await No(ft.enter),e=1,ge("#gauge",!1),((x=0)=>Ye([0,18,33],[0,1,-44],50,x))(1.6),qt("gate"),Pr({gust:.5,k:1.15,bare:!0});let c=0,h=!1,f=!1,u=0,d=()=>{let x=ne.S.px+46,m=Math.atan2(Ai(x)-ne.S.pz,46)/Se+90;return Ft(ai(m,C.h)/7,-1,1)};await new Promise(x=>{let m=Be(p=>{let v=ne.S.px,y=ne.S.pz,_=Ai(v),b=Wh(v);window.__aim&&(je.bot=d),Fh(p),C.v=xn(C.v,h?0:12.5,1.1,p);let E=v>60&&Ki(y-_)>b-4,R=Ki(v-Ur)<26&&(s()<nl||!c);$a(Ki(y-_)<b*.55?ft.onIt:y>_?ft.offR:ft.offL,Ki(y-_)<b*.55),!f&&v>Ur-125&&(f=!0,qt("rudder"),No(ft.lift).then(()=>{g()})),c&&v>Ur+60&&c!==2&&(c=2,qe(1,I=>{C.rud.position.y=1.5*(1-I)}),je.k=1.15,qt("gate")),!h&&(E||R&&v<Ur+4)&&(h=!0,C.rig.shake=.5,Mt.scrape(),Lt.stuck++,C.heel=.05*(y>_?1:-1),(async()=>{for(Ti(vt.big.stuck,1.6),qt(null),je.press=0,await Ke(.9),await xe(vt.say.a6stuck),ge("#gauge"),e=9;s()<nl+1.2;)await Ke(.3);!c&&Ki(v-Ur)<60&&(ge("#act",!1),g());let I=ne.S.pz,M=C.h,w=ne.S.px,L=90+Math.atan2(Ai(w+30)-Ai(w),30)/Se;await qe(1.8,O=>{ne.S.pz=ct(I,Ai(w),O),C.h=M+ai(L,M)*O}),e=1,C.heel=0,ge("#gauge",!1),qt(f&&!c?"rudder":"gate"),C.turn=0,h=!1})()),v>580&&(m(),x())})}),gs(),qt(null),C.heel=0,Ti(vt.big.in,2.6),Mt.gong(),Ye([-46,16,-40],[6,3,4],44,3),await qe(2.4,x=>{C.v=ct(12.5,2,x)}),await xe(vt.say.a6end),a();function g(){c||(c=1,Mt.rope?.(1),je.k=.7,qe(1,x=>{C.rud.position.y=1.5*x}),h||qt("gate"))}}function iM(n,t,e){let r=h=>374-h*19.5;n.clearRect(0,0,260,420),n.fillStyle="#efe2bd",n.fillRect(0,0,260,420);let o=r(t);n.fillStyle="#5fae9d",n.beginPath(),n.moveTo(0,420),n.lineTo(0,o);for(let h=0;h<=26;h++)n.lineTo(h*10,o+il(h*.8+e*2.2)*2.6);n.lineTo(260,420),n.fill(),n.fillStyle="#c9ad74",n.beginPath(),n.moveTo(0,420),n.lineTo(0,r(0)+16),n.quadraticCurveTo(260*.5,r(0)-14,260,r(0)+16),n.lineTo(260,420),n.fill();let a=o+nl*19.5,l=a>r(0);n.fillStyle=l?"#a8332a":"#5a3520",n.beginPath(),n.moveTo(66,o-34),n.quadraticCurveTo(76,a,128,a),n.quadraticCurveTo(180,a,190,o-34),n.closePath(),n.fill(),n.strokeStyle="#1d1712",n.lineWidth=3,n.stroke(),n.fillStyle="#e8dcbc",n.fillRect(208,r(16),26,16*19.5),n.strokeRect(208,r(16),26,16*19.5);for(let h=0;h<=16;h++)n.fillStyle=h%5?"#1d1712":"#a8332a",n.fillRect(208,r(h)-1,h%5?11:26,2);n.font='21px Kai,"DFKai-SB",serif',n.textBaseline="middle",n.textAlign="left";let c=(h,f,u,d)=>{let g=n.measureText(h).width+14;n.fillStyle="#f6ecd0",n.fillRect(f,u-17,g,34),n.fillStyle=d,n.fillText(h,f+7,u+1)};c(`${ft.depth} ${R0(t)}`,10,30,t>nl?"#2f6f58":"#a8332a"),c(`${ft.draft} ${R0(nl)}`,10,66,"#1d1712"),n.strokeStyle="#1d1712",n.lineWidth=6,n.strokeRect(3,3,254,414)}var F0=()=>({id:Lt.tries>0?"late":"same",o:{n:Lt.tries}});var od={};Go(od,{go:()=>rd,mend:()=>z0,open:()=>sl,straight:()=>sd});var dn=vt.compare,id="#c22f22",k0="#1d1712",sM=n=>120.062+(n-23.04)*(n>23.04?.12:-.02)+(n>23.3?(n-23.3)*.55:0)+(n<22.8?(22.8-n)*.85:0),O0=n=>{let t=(n.wind.from+180)*Se,e=n.wind.power*dn.wind;return[Math.sin(t)*e,Math.cos(t)*e]},rM=(n,t)=>t[1]<119.63?n.drift.west:n.drift.east,B0=(n,t)=>{let e=rM(n,t),i=O0(n);return[e[0]-i[0],e[1]-i[1]]},sd=()=>Wi(un,Xe);function rd(n,t,e={w:1,c:1}){let i=[...un],s=[i],r=[0,0];for(let a=0;a<260;a++){let l=e.w?O0(n):[0,0],c=e.c?B0(n,i):[0,0],h=[(l[0]+c[0])*.05,(l[1]+c[1])*.05];if(i=bn(i,t,Zn.speed*.05,h),s.push(i),r[0]+=h[0],r[1]+=h[1],i[1]>=sM(i[0])||i[0]<22.05||i[0]>25.2)break}let o=Math.abs(i[0]-Xe[0])*60*yr<4.5;return{m:n,deg:t,way:s,end:i,hit:o,side:o?1:i[0]>Xe[0]?0:2,port:o?vt.goal.name:(vt.ports.find(a=>i[0]>=a.min)||vt.ports.at(-1)).name}}var z0=n=>{let t=100,e=190;for(let i=0;i<40;i++){let s=(t+e)/2;rd(n,s).end[0]>Xe[0]?t=s:e=s}return(t+e)/2};function sl(n,t){qt(null),ge("#end",!1);let e=vt.months[2],i={w:1,c:1},s=!1,r=null,o=0,a=null,l=!1,c=null,h={};vs([[23.72,119.5],[22.45,120.35]],{max:1200}),Wt.hide=["大嶼","花嶼","貓嶼","八罩","黑水溝"],pt("#cmp")?.remove();let f=De("section");f.id="cmp",f.innerHTML=`<h2>${Qt(dn.title)}</h2><p>${Qt(dn.lead)}</p><div class="r m"></div><div class="r t"></div><p class="say"></p><div class="r p"></div>`,document.body.append(f);let u=_=>f.querySelector(_),d=()=>{a?.(),f.remove(),ki(),n()},g=()=>s?z0(e):sd();Wt.draw=()=>{let _=g(),b=r?r.way.length/20:5,E=bn(un,_,Math.min(Zn.speed*b,60)),R=Kt(Xe);if(Gs(R,15,k0),tl(un,_),Cn([un,E],k0,4),c&&Cn(c.way,"#8a7a66",3,{dash:[6,7]}),r){let I=Lr(r.way,o),M=Kt(I.at(-1));Cn(I,id,5),_s([M[0],M[1]-26],_,{px:1,k:.8}),o>=1&&(Vn(M,8,id,"#f6ecd0"),hi(r.port,M[0]-70,M[1]+6,id,24))}};let x=()=>{Wt.wind=i.w?e.wind:null,Wt.flow=i.c?{at:Array.from({length:40},(_,b)=>[22.55+b%8*.15,119.45+Math.floor(b/8)*.13]),w:.16,v:_=>B0(e,_)}:null},m=_=>{l=!0,a?.(),c=s&&r?r:null,r=rd(e,g(),i),o=0,v();let b=0,E=window.__fast?.3:2.6;a=Be(R=>{b+=R,o=Math.min(1,b/E),o>=1&&(a(),a=null,Mt[r.hit?"gong":"bell"](),u(".say").textContent=(_!=null?_===r.side?dn.right:dn.wrong:"")+(s?Ae(dn.fixed,{n:Rr(r.deg),d:ft.dirs[r.deg>sd()?4:0]}):!i.w&&!i.c?dn.none:Ae(i.w&&i.c?r.hit?dn.hit:dn.land:dn.only,{m:e.name,p:r.port,x:i.w?dn.w:dn.c})+(i.w&&i.c?e.say:"")),p())})},p=()=>{u(".p").replaceChildren(De("button","btn",Qt(s?dn.unfix:dn.fix),()=>{Mt.wood(),s=!s,i={w:1,c:1},x(),m()}),De("button","btn",Qt(t?dn.home:dn.back),()=>{Mt.wood(),d()}))},v=()=>{u(".m").replaceChildren(...vt.months.map(_=>De("button",_===e?"on":"",Qt(_.name),()=>{Mt.wood(),e=_,s=!1,i={w:1,c:1},r=c=null,x(),y()}))),u(".t").hidden=!l||!r,u(".t").replaceChildren(...[["w",dn.w],["c",dn.c]].map(([_,b])=>De("button",i[_]?"on":"",Qt(b),()=>{Mt.wood(),i={...i,[_]:i[_]?0:1},s=!1,x(),m()})))},y=()=>{a?.(),a=null,v(),u(".say").textContent=Ae(dn.ask,{m:e.name}),u(".p").replaceChildren(...dn.pick.map((_,b)=>De("button","",Qt(_),()=>{Mt.wood(),m(b)})))};x(),y(),Object.assign(h,{run:m,ask:y,close:d,res:()=>r}),sl.S=h}var Zs=vt.title;document.title=Zs.name+"｜AI 教學遊樂場";var Zh=!1,rl=0;for(let[n,t]of[["#b-sound",ft.sound],["#b-again",ft.again],["#b-teacher",ft.teacher],["#b-home",ft.home]])pt(n).querySelector("span").textContent=t,pt(n).title=t;pt("#g-now").textContent=ft.now;pt("#g-ask").textContent=ft.why;pt("#title h1").textContent=Zs.name;pt("#t-intro").innerHTML=Zs.intro.map(n=>`<p>${Qt(n)}</p>`).join("")+`<p><b>${Qt(Zs.question)}</b></p>`;pt("#start").textContent=Zs.start;pt("#t-why").textContent=Zs.why;pt("#t-from").textContent=Zs.from;pt("#t-part").textContent=Zs.part;vt.parts.forEach((n,t)=>pt("#parts").append(De("button","",`<b>${Qt(n.name)}</b><small>${Qt(n.sub)}</small>`,()=>$h(t))));function ad(){Zh||(Zh=!0,i0(),Am(pt("#cv")),on.onKey=uM,pt("#cv").addEventListener("webglcontextlost",n=>{n.preventDefault(),location.reload()}),H0(),ot.prep(C.S).catch(()=>{}))}function H0(){$i({head:142.5,h:17.1,v:2.4,up:1,rough:.62,hue:"deep",show:[],wind:205}),C.fleet.set(0,{x:120,z:40,h:142.5,v:2.4,up:1}),C.fleet.set(1,{x:-46,z:-92,h:142.5,v:2.4,up:1}),C.fleet.set(2,{x:210,z:190,h:142.5,v:2.4,up:.9});let n=innerWidth<innerHeight;Ye(n?[-34,7,-26]:[-26,4.2,-31],n?[0,3,0]:[-11,7.2,7],n?50:42),Rh(0)}function ld(){rl++,Qm(),t0(),qt(null),e0(null),window.__skip=0,gs(),ki(),on.stack.length=0,document.querySelector("#cmp")?.remove();for(let n of["#gauge","#tray","#act","#end","#big","#sheet","#step"])ge(n,!1);for(let n of document.querySelectorAll(".mark"))n.remove();pt("#tray").replaceChildren(),pt("#act").disabled=!1,Zh&&(C.hook=null,C.heel=0,C.plank.visible=!1)}var oM=[v0,y0,b0,L0,U0,N0];async function $h(n=0){ad(),ld();let t=rl;if(Gh(),Mt.start(),ge("#title",!1),document.body.classList.add("play"),Rh(1),Lt.quick=n>0,await Ke(.05),t===rl){Lt.shot||(l0(),Lt.shot=1),yo(3),Vh();try{for(let e=n;e<6;e++){if(aM(e),await oM[e](),t!==rl)return;Lt.quick=!1}await cM()}catch(e){console.error(e)}}}var aM=n=>{pt("#step").innerHTML=vt.parts.map((t,e)=>`<i class="${e<n?"done":e===n?"on":""}"></i>`).join("")+`<b>${Qt(vt.parts[n].name)}</b>`,ge("#step")},lM='<svg viewBox="0 0 44 46" aria-hidden="true"><path d="M3 31c5 3 33 3 39-2l-3 9c-1 3-4 5-8 5H14c-5 0-8-3-9-6z"/><path d="M20 29V4l12 5 1 19zM18 29V8L6 26z"/></svg>';async function cM(){ge("#step",!1),ge("#gauge",!1);let n=Lt.end=F0(),t=vt.endings[n.id],e=vt.record,i=n.id==="late";window.PG?.stamp("strait",{ending:n.id}),await ze(1,.5),$i({head:70,h:16.9,v:0,up:.1,rough:.12,hue:"pale",geo:Xe,show:["yushan"],wind:60}),C.fleet.set(0,{x:60,z:-20,h:110,up:0}),C.fleet.set(1,{x:95,z:30,h:60,up:.05}),C.fleet.set(2,{x:130,z:-60,h:90,up:0}),C.fleet.set(3,{x:40,z:75,h:20,up:0}),Ye([-16,6.6,27],[-2,4.5,-12],44);let s=pt("#end .in"),r=[[e.day,6],[e.later,5],[e.last,1]];s.innerHTML=`<h2>${Qt(t.name)}</h2><p>${Qt(Ae(t.text,n.o))}</p><h3>${Qt(e.title)}</h3><div class="ships">${r.map(([c,h],f)=>`<div>${Array.from({length:h},(u,d)=>`<span${d===h-1&&f===(i?1:0)?` class="me" title="${Qt(e.you)}"`:""}>${lM}</span>`).join("")}<small>${Qt(c)}</small></div>`).join("")}</div><p>${Qt(e.text)}</p><div class="sum"></div><div class="acts"></div>`;let o=vt.sum,a=c=>Math.hypot(...c)*1.852,l=c=>c.toFixed(1);for(let[c,h]of[[o.leg1,Ae(o.unit,{k:l(a(Lt.m1))})],[o.leg2,Ae(o.unit,{k:l(a(Lt.m2||[.75,3.15]))})],...Lt.needle?[[o.needle,`${Rr(Lt.needle)}　${Math.round(Lt.needle)}°`]]:[],...Lt.tries?[[o.tries,Ae(o.times,{n:Lt.tries})]]:[]])s.querySelector(".sum").append(De("p","",`<small>${Qt(c)}</small><b>${Qt(h)}</b>`));Lt.needle&&s.querySelector(".sum").after(De("p","",Qt(Ae(o.straight,{a:Math.round(Wi(un,Xe)),b:Math.round(Lt.first||Lt.needle)})))),s.querySelector(".acts").append(De("button","go",Qt(ft.compare),()=>sl(()=>ge("#end"))),De("button","btn",Qt(ft.make),()=>W0()),De("button","btn",Qt(ft.story),()=>hM()),De("button","lnk",Qt(ft.replay),Jh)),pt("#end").scrollTop=0,ge("#end"),Mt.gong(),await ze(0,.9)}function Jh(){ld(),Gh(),document.body.classList.remove("play"),ge("#title"),H0()}function G0(n){let t=pt("#sheet"),e=t.querySelector(".in");return e.innerHTML=`<button class="x">${Qt(ft.close)}</button>`+n,t.hidden=!1,t.scrollTop=0,e.querySelector(".x").onclick=()=>{t.hidden=!0},e}pt("#sheet").onclick=n=>{n.target.id==="sheet"&&ge("#sheet",!1)};var hM=()=>G0(`<h2>${Qt(vt.real.title)}</h2>`+vt.real.rows.map(([n,t])=>`<h3>${Qt(n)}</h3><p>${Qt(t)}</p>`).join(""));function W0(n=0){let t=vt.make,e=t.swaps[n],i=G0(`<h2>${Qt(t.title)}</h2><p>${Qt(t.lead)}</p><div class="tabs">${t.swaps.map((s,r)=>`<button class="${r===n?"on":""}" data-i="${r}">${Qt(s.subject)}</button>`).join("")}</div><ol>${t.steps.map(s=>`<li>${Qt(Ae(s,e))}</li>`).join("")}</ol>`);for(let s of i.querySelectorAll(".tabs button"))s.onclick=()=>W0(+s.dataset.i)}function uM(n){if(!pt("#sheet").hidden)return n==="Escape"?(ge("#sheet",!1),!0):void 0;let t=document.activeElement?.closest?.("button,a,summary"),e=t&&t.offsetParent&&t.id!=="start"&&t.id!=="act";if((n===" "||n==="Enter")&&!e)return pt("#title").hidden?Vf():($h(0),!0)}pt("#start").onclick=()=>$h(0);pt("#t-why").onclick=cd;pt("#b-again").onclick=Jh;pt("#b-teacher").onclick=()=>PG.openTeacher("strait");var X0=()=>pt("#b-sound").setAttribute("aria-pressed",Mt.on);X0();pt("#b-sound").onclick=()=>{Mt.toggle(),X0()};pt("#say").onclick=()=>Vf();addEventListener("pg:teacher",n=>{ot.reading=n.detail});function cd(){ad(),ld(),ge("#title",!1),document.body.classList.add("play"),Mt.start(),Rh(0),sl(Jh,!0)}var V0=performance.now(),q0=()=>{requestAnimationFrame(q0);let n=performance.now(),t=n-V0;if(V0=n,document.hidden||ot.reading||!Zh||window.__pause)return;let e=Math.min(.05,t/1e3),i=window.__fast||window.__skip||1;if(i>1){ot.mute=!0;for(let s=1;s<i;s++)Ph(.05);ot.mute=!1,Ph(.05),yo()}else Ph(e),C.chart?yo():Mm(t);$f(i>1?.05*i:e),Mt.music?.(n/1e3)};{let n=!1;try{n=!!document.createElement("canvas").getContext("webgl2")}catch{}n?(requestAnimationFrame(q0),setTimeout(()=>{ad(),location.hash==="#why"&&(history.replaceState(null,"",location.pathname+location.search),cd()),window.__ready=!0},60)):(pt("#t-intro").innerHTML=`<p>${Qt(vt.noGL)}</p>`,pt("#start").hidden=pt("#parts").hidden=pt("#t-why").hidden=!0)}window.__test={shot:Ye,GATEmid:Ai,render:Na,G:C,E:ot,P:Lt,D:vt,H:Ja,C:zo,CMP:od,SEA:ne,ISLE:En,REAL:Nn,GATE:Xe,fixDeg:nd,begin:$h,home:Jh,why:cd,get run(){return rl}};})();
